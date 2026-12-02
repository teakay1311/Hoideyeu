/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { apiAction, openCalendarSocket } from '../lib/backend';
import type { AuthIdentity } from './auth';
import type {
  CalendarEvent,
  CalendarEventInput,
  CalendarInvite,
  CalendarMember,
  CalendarSpace,
  UserProfile,
} from '../types';
import { CALENDAR_MEMBER_COLORS } from './calendarAppearance';
import { chooseActiveCalendarSpaceId } from './calendarSpaces';
import { MAX_BULK_DELETE_EVENTS, normalizeCalendarEventIds } from './calendarFeatures';

const ACTIVE_SPACE_PREFIX = 'hoideyeu:calendar:active_space:';

type CalendarResult<T> =
  | { ok: true; data: T }
  | { ok: false; message: string };

type CalendarSpaceRow = {
  id: string;
  name: string;
  created_by: string;
  created_at: string;
  updated_at: string;
};

type CalendarMemberRow = {
  id: string;
  space_id: string;
  user_id: string;
  email: string | null;
  display_name: string | null;
  color: string | null;
  role: 'owner' | 'member';
  joined_at: string;
};

type CalendarInviteRow = {
  id: string;
  space_id: string;
  email: string;
  invited_by: string;
  status: 'pending' | 'accepted' | 'declined' | 'revoked';
  token: string;
  created_at: string;
  expires_at: string;
};

type CalendarEventRow = {
  id: string;
  space_id: string;
  owner_user_id: string;
  title: string;
  note: string | null;
  date: string;
  end_date: string | null;
  start_time: string | null;
  end_time: string | null;
  all_day: boolean;
  kind: 'busy' | 'free' | 'note';
  color: string | null;
  is_important: boolean;
  recurrence: 'none' | 'daily' | 'weekly' | 'custom';
  recurrence_until: string | null;
  recurrence_weekdays: number[] | null;
  recurrence_group_id: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
};

export interface CalendarBundle {
  space: CalendarSpace;
  members: CalendarMember[];
  invites: CalendarInvite[];
  spaces: CalendarSpaceSummary[];
}

export interface CalendarSpaceSummary {
  space: CalendarSpace;
  memberNames: string[];
  memberCount: number;
  role: CalendarMember['role'];
}

function canUseCalendar(identity: AuthIdentity | null): identity is Extract<AuthIdentity, { kind: 'authenticated' }> {
  return identity?.kind === 'authenticated';
}

function normalizeEmail(email?: string) {
  return email?.trim().toLowerCase() || '';
}

function getActiveSpaceKey(identity: Extract<AuthIdentity, { kind: 'authenticated' }>) {
  return `${ACTIVE_SPACE_PREFIX}${identity.userId}`;
}

function readActiveSpaceId(identity: Extract<AuthIdentity, { kind: 'authenticated' }>) {
  try {
    return localStorage.getItem(getActiveSpaceKey(identity));
  } catch {
    return null;
  }
}

function rememberActiveSpaceId(identity: Extract<AuthIdentity, { kind: 'authenticated' }>, spaceId: string) {
  try {
    localStorage.setItem(getActiveSpaceKey(identity), spaceId);
  } catch {
    // Non-critical convenience state.
  }
}

export function selectActiveCalendarSpace(identity: AuthIdentity | null, spaceId: string) {
  if (identity?.kind !== 'authenticated') return;
  rememberActiveSpaceId(identity, spaceId);
}

function mapSpace(row: CalendarSpaceRow): CalendarSpace {
  return {
    id: row.id,
    name: row.name,
    createdBy: row.created_by,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapMember(row: CalendarMemberRow): CalendarMember {
  return {
    id: row.id,
    spaceId: row.space_id,
    userId: row.user_id,
    email: row.email || undefined,
    displayName: row.display_name || row.email || 'Người thương',
    color: row.color || CALENDAR_MEMBER_COLORS[0],
    role: row.role,
    joinedAt: row.joined_at,
  };
}

function mapInvite(row: CalendarInviteRow): CalendarInvite {
  return {
    id: row.id,
    spaceId: row.space_id,
    email: row.email,
    invitedBy: row.invited_by,
    status: row.status,
    token: row.token,
    createdAt: row.created_at,
    expiresAt: row.expires_at,
  };
}

function mapEvent(row: CalendarEventRow): CalendarEvent {
  return {
    id: row.id,
    spaceId: row.space_id,
    ownerUserId: row.owner_user_id,
    title: row.title,
    note: row.note || '',
    date: row.date,
    endDate: row.end_date || row.date,
    startTime: row.start_time || '09:00',
    endTime: row.end_time || '10:00',
    allDay: row.all_day,
    kind: row.kind,
    color: row.color || CALENDAR_MEMBER_COLORS[0],
    isImportant: row.is_important,
    recurrence: row.recurrence,
    recurrenceUntil: row.recurrence_until,
    recurrenceWeekdays: Array.isArray(row.recurrence_weekdays) ? row.recurrence_weekdays : [],
    recurrenceGroupId: row.recurrence_group_id,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    deletedAt: row.deleted_at,
  };
}

function eventInputToRow(input: CalendarEventInput) {
  return {
    title: input.title.trim(),
    note: input.note.trim(),
    date: input.date,
    end_date: input.endDate,
    start_time: input.allDay ? null : input.startTime,
    end_time: input.allDay ? null : input.endTime,
    all_day: input.allDay,
    kind: input.kind,
    color: input.color,
    is_important: input.isImportant,
    recurrence: input.recurrence,
    recurrence_until: input.recurrence === 'none' ? null : input.recurrenceUntil,
    recurrence_weekdays: input.recurrence === 'custom' ? input.recurrenceWeekdays : [],
  };
}

const signInRequired = { ok: false, message: 'Lịch chung cần tài khoản đã đăng nhập.' } as const;

export async function loadPendingCalendarInvites(identity: AuthIdentity | null): Promise<CalendarResult<CalendarInvite[]>> {
  if (!canUseCalendar(identity)) return signInRequired;
  const { data, error } = await apiAction<CalendarInviteRow[]>('calendar.pending', {}, identity.userId);
  return error ? { ok: false, message: error.message } : { ok: true, data: (data ?? []).map(mapInvite) };
}

export async function loadOrCreateCalendarBundle(
  identity: AuthIdentity | null,
  profile: UserProfile,
  preferredSpaceId?: string,
): Promise<CalendarResult<CalendarBundle>> {
  if (!canUseCalendar(identity)) return signInRequired;
  type SummaryRow = CalendarSpaceRow & { member_names: string[]; role: CalendarMember['role'] };
  const listSpaces = () => apiAction<SummaryRow[]>('calendar.spaces', {}, identity.userId);
  let result = await listSpaces();
  if (result.error) return { ok: false, message: result.error.message };
  if (!result.data?.length) {
    const created = await apiAction('calendar.create', { displayName: profile.name }, identity.userId);
    if (created.error) return { ok: false, message: created.error.message };
    result = await listSpaces();
    if (result.error) return { ok: false, message: result.error.message };
  }
  const spaces = (result.data ?? []).map(row => ({
    space: mapSpace(row), memberNames: row.member_names, memberCount: row.member_names.length, role: row.role,
  }));
  const spaceId = chooseActiveCalendarSpaceId(spaces.map(entry => entry.space.id), preferredSpaceId, readActiveSpaceId(identity));
  const selected = spaces.find(entry => entry.space.id === spaceId);
  if (!spaceId || !selected) return { ok: false, message: 'Không tìm thấy lịch có thể truy cập.' };
  const [members, invites] = await Promise.all([
    apiAction<CalendarMemberRow[]>('calendar.members', { spaceId }, identity.userId),
    apiAction<CalendarInviteRow[]>('calendar.invites', { spaceId }, identity.userId),
  ]);
  if (members.error || invites.error) return { ok: false, message: (members.error ?? invites.error)!.message };
  rememberActiveSpaceId(identity, spaceId);
  return { ok: true, data: { space: selected.space, members: (members.data ?? []).map(mapMember), invites: (invites.data ?? []).map(mapInvite), spaces } };
}

export async function acceptCalendarInvite(identity: AuthIdentity | null, profile: UserProfile, invite: CalendarInvite): Promise<CalendarResult<string>> {
  if (!canUseCalendar(identity)) return signInRequired;
  const { data, error } = await apiAction<string>('calendar.accept', { inviteId: invite.id, displayName: profile.name }, identity.userId);
  if (error || !data) return { ok: false, message: error?.message ?? 'Không tìm thấy lịch được mời.' };
  rememberActiveSpaceId(identity, data);
  return { ok: true, data };
}

export async function createCalendarInvite(identity: AuthIdentity | null, spaceId: string, emailValue: string): Promise<CalendarResult<CalendarInvite>> {
  if (!canUseCalendar(identity)) return signInRequired;
  const email = normalizeEmail(emailValue);
  if (!email || email === normalizeEmail(identity.email)) return { ok: false, message: 'Hãy nhập email khác của người được mời.' };
  const { data, error } = await apiAction<CalendarInviteRow>('calendar.invite', { spaceId, email }, identity.userId);
  return error || !data ? { ok: false, message: error?.message ?? 'Không thể tạo lời mời.' } : { ok: true, data: mapInvite(data) };
}

export async function syncCalendarMemberProfile(identity: AuthIdentity | null, profile: UserProfile): Promise<CalendarResult<null>> {
  if (!canUseCalendar(identity)) return signInRequired;
  const { error } = await apiAction('calendar.profile', { displayName: profile.name }, identity.userId);
  return error ? { ok: false, message: error.message } : { ok: true, data: null };
}

export async function updateCalendarMemberColors(identity: AuthIdentity | null, spaceId: string, colors: Record<string, string>): Promise<CalendarResult<null>> {
  if (!canUseCalendar(identity)) return signInRequired;
  const { error } = await apiAction('calendar.colors', { spaceId, colors }, identity.userId);
  return error ? { ok: false, message: error.message } : { ok: true, data: null };
}

export async function loadCalendarEvents(identity: AuthIdentity | null, spaceId: string, startDate: string, endDate: string): Promise<CalendarResult<CalendarEvent[]>> {
  if (!canUseCalendar(identity)) return signInRequired;
  const { data, error } = await apiAction<CalendarEventRow[]>('calendar.events', { spaceId, startDate, endDate }, identity.userId);
  return error ? { ok: false, message: error.message } : { ok: true, data: (data ?? []).map(mapEvent) };
}

export async function createCalendarEvent(identity: AuthIdentity | null, spaceId: string, input: CalendarEventInput): Promise<CalendarResult<CalendarEvent>> {
  if (!canUseCalendar(identity)) return signInRequired;
  const { data, error } = await apiAction<CalendarEventRow>('calendar.event.add', { spaceId, event: eventInputToRow(input) }, identity.userId);
  return error || !data ? { ok: false, message: error?.message ?? 'Không thể tạo sự kiện.' } : { ok: true, data: mapEvent(data) };
}

export async function updateCalendarEvent(identity: AuthIdentity | null, eventId: string, input: CalendarEventInput): Promise<CalendarResult<CalendarEvent>> {
  if (!canUseCalendar(identity)) return signInRequired;
  const { data, error } = await apiAction<CalendarEventRow>('calendar.event.edit', { eventId, event: eventInputToRow(input) }, identity.userId);
  return error || !data ? { ok: false, message: error?.message ?? 'Không thể cập nhật sự kiện này.' } : { ok: true, data: mapEvent(data) };
}

export async function deleteCalendarEvent(identity: AuthIdentity | null, eventId: string): Promise<CalendarResult<null>> {
  if (!canUseCalendar(identity)) return signInRequired;
  const { data, error } = await apiAction<object[]>('calendar.event.delete', { eventId }, identity.userId);
  return error || !data?.length ? { ok: false, message: error?.message ?? 'Không thể xóa sự kiện này.' } : { ok: true, data: null };
}

export async function deleteCalendarEvents(identity: AuthIdentity | null, eventIds: string[]): Promise<CalendarResult<number>> {
  if (!canUseCalendar(identity)) return signInRequired;
  const normalizedIds = normalizeCalendarEventIds(eventIds);
  if (!normalizedIds.length || normalizedIds.length > MAX_BULK_DELETE_EVENTS) {
    return { ok: false, message: `Hãy chọn từ 1 đến ${MAX_BULK_DELETE_EVENTS} sự kiện.` };
  }
  const { data, error } = await apiAction<number>('calendar.events.delete', { eventIds: normalizedIds }, identity.userId);
  return error ? { ok: false, message: error.message } : { ok: true, data: Number(data ?? 0) };
}

export function subscribeToCalendar(
  identity: AuthIdentity | null,
  spaceId: string,
  onChange: () => void,
  onStatus?: (status: 'SUBSCRIBED' | 'CHANNEL_ERROR' | 'TIMED_OUT' | 'CLOSED') => void,
): (() => void) | null {
  if (!canUseCalendar(identity)) return null;
  const userId = identity.userId;
  let stopped = false;
  let socket: WebSocket | undefined;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let connectDeadline: ReturnType<typeof setTimeout> | undefined;

  function retry() {
    if (stopped || timer) return;
    onStatus?.('CLOSED');
    onChange();
    timer = setTimeout(() => { timer = undefined; void connect(); }, 30_000);
  }

  async function connect() {
    try {
      const current = await openCalendarSocket(spaceId, userId);
      if (stopped) { current.close(); return; }
      socket = current;
      connectDeadline = setTimeout(() => current.close(), 10_000);
      current.addEventListener('open', () => {
        clearTimeout(connectDeadline);
        onStatus?.('SUBSCRIBED');
        onChange();
      });
      current.addEventListener('message', event => { if (event.data === 'changed') onChange(); });
      current.addEventListener('close', () => { clearTimeout(connectDeadline); retry(); });
    } catch { retry(); }
  }

  void connect();
  return () => {
    stopped = true;
    clearTimeout(timer);
    clearTimeout(connectDeadline);
    socket?.close();
  };
}
