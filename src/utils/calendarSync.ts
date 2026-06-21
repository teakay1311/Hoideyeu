/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { RealtimeChannel } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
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

const SPACES_TABLE = 'calendar_spaces';
const MEMBERS_TABLE = 'calendar_members';
const INVITES_TABLE = 'calendar_invites';
const EVENTS_TABLE = 'calendar_events';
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
  return Boolean(supabase && identity?.kind === 'authenticated');
}

function normalizeEmail(email?: string) {
  return email?.trim().toLowerCase() || '';
}

function createToken() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `invite_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

function getActiveSpaceKey(identity: Extract<AuthIdentity, { kind: 'authenticated' }>) {
  return `${ACTIVE_SPACE_PREFIX}${identity.supabaseUserId}`;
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

function eventInputToRow(identity: Extract<AuthIdentity, { kind: 'authenticated' }>, spaceId: string, input: CalendarEventInput) {
  return {
    space_id: spaceId,
    owner_user_id: identity.supabaseUserId,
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
    recurrence_group_id: input.recurrence === 'none' ? null : createToken(),
  };
}

async function loadMembers(spaceId: string): Promise<CalendarResult<CalendarMember[]>> {
  if (!supabase) return { ok: false, message: 'Supabase is not configured.' };
  const { data, error } = await supabase
    .from(MEMBERS_TABLE)
    .select('id, space_id, user_id, email, display_name, color, role, joined_at')
    .eq('space_id', spaceId)
    .order('joined_at', { ascending: true });

  if (error) return { ok: false, message: error.message };
  return { ok: true, data: (data || []).map(row => mapMember(row as CalendarMemberRow)) };
}

async function loadOpenInvites(spaceId: string): Promise<CalendarResult<CalendarInvite[]>> {
  if (!supabase) return { ok: false, message: 'Supabase is not configured.' };
  const { data, error } = await supabase
    .from(INVITES_TABLE)
    .select('id, space_id, email, invited_by, status, token, created_at, expires_at')
    .eq('space_id', spaceId)
    .eq('status', 'pending')
    .gte('expires_at', new Date().toISOString())
    .order('created_at', { ascending: false });

  if (error) return { ok: false, message: error.message };
  return { ok: true, data: (data || []).map(row => mapInvite(row as CalendarInviteRow)) };
}

async function loadCalendarSpaceSummaries(
  identity: Extract<AuthIdentity, { kind: 'authenticated' }>
): Promise<CalendarResult<CalendarSpaceSummary[]>> {
  const { data: membershipRows, error: membershipError } = await supabase
    .from(MEMBERS_TABLE)
    .select('space_id, role, joined_at')
    .eq('user_id', identity.supabaseUserId)
    .order('joined_at', { ascending: true });

  if (membershipError) return { ok: false, message: membershipError.message };

  const memberships = (membershipRows || []) as Array<{
    space_id: string;
    role: CalendarMember['role'];
    joined_at: string;
  }>;
  const spaceIds = memberships.map(item => item.space_id);
  if (spaceIds.length === 0) return { ok: true, data: [] };

  const [{ data: spaceRows, error: spacesError }, { data: memberRows, error: membersError }] = await Promise.all([
    supabase
      .from(SPACES_TABLE)
      .select('id, name, created_by, created_at, updated_at')
      .in('id', spaceIds),
    supabase
      .from(MEMBERS_TABLE)
      .select('id, space_id, user_id, email, display_name, color, role, joined_at')
      .in('space_id', spaceIds)
      .order('joined_at', { ascending: true }),
  ]);

  if (spacesError) return { ok: false, message: spacesError.message };
  if (membersError) return { ok: false, message: membersError.message };

  const spacesById = new Map(
    ((spaceRows || []) as CalendarSpaceRow[]).map(row => [row.id, mapSpace(row)])
  );
  const membersBySpaceId = ((memberRows || []) as CalendarMemberRow[]).reduce<Record<string, CalendarMember[]>>(
    (result, row) => {
      const member = mapMember(row);
      (result[member.spaceId] ||= []).push(member);
      return result;
    },
    {}
  );

  return {
    ok: true,
    data: memberships.flatMap(membership => {
      const space = spacesById.get(membership.space_id);
      if (!space) return [];
      const spaceMembers = membersBySpaceId[space.id] || [];
      return [{
        space,
        memberNames: spaceMembers.map(member => member.displayName),
        memberCount: spaceMembers.length,
        role: membership.role,
      }];
    }),
  };
}

export async function loadPendingCalendarInvites(identity: AuthIdentity | null): Promise<CalendarResult<CalendarInvite[]>> {
  if (!canUseCalendar(identity)) {
    return { ok: false, message: 'Calendar is only available for signed-in users.' };
  }

  const email = normalizeEmail(identity.email);
  if (!email) return { ok: true, data: [] };

  const { data, error } = await supabase
    .from(INVITES_TABLE)
    .select('id, space_id, email, invited_by, status, token, created_at, expires_at')
    .eq('email', email)
    .eq('status', 'pending')
    .gte('expires_at', new Date().toISOString())
    .order('created_at', { ascending: false });

  if (error) return { ok: false, message: error.message };
  return { ok: true, data: (data || []).map(row => mapInvite(row as CalendarInviteRow)) };
}

export async function loadOrCreateCalendarBundle(
  identity: AuthIdentity | null,
  profile: UserProfile,
  preferredSpaceId?: string
): Promise<CalendarResult<CalendarBundle>> {
  if (!canUseCalendar(identity)) {
    return { ok: false, message: 'Calendar is only available for signed-in users.' };
  }

  let spacesResult = await loadCalendarSpaceSummaries(identity);
  if (spacesResult.ok === false) return spacesResult;

  if (spacesResult.data.length === 0) {
    const { error } = await supabase.rpc('create_calendar_space', {
      member_display_name: profile.name,
    });
    if (error) return { ok: false, message: error.message };

    spacesResult = await loadCalendarSpaceSummaries(identity);
    if (spacesResult.ok === false) return spacesResult;
  }

  const spaceId = chooseActiveCalendarSpaceId(
    spacesResult.data.map(item => item.space.id),
    preferredSpaceId,
    readActiveSpaceId(identity)
  );
  const selectedSummary = spacesResult.data.find(item => item.space.id === spaceId);
  if (!selectedSummary) return { ok: false, message: 'No accessible calendar was found.' };
  const space = selectedSummary.space;
  rememberActiveSpaceId(identity, space.id);

  const [membersResult, invitesResult] = await Promise.all([
    loadMembers(space.id),
    loadOpenInvites(space.id),
  ]);

  if (membersResult.ok === false) return membersResult;
  if (invitesResult.ok === false) return invitesResult;

  return {
    ok: true,
    data: {
      space,
      members: membersResult.data,
      invites: invitesResult.data,
      spaces: spacesResult.data,
    },
  };
}

export async function acceptCalendarInvite(
  identity: AuthIdentity | null,
  profile: UserProfile,
  invite: CalendarInvite
): Promise<CalendarResult<string>> {
  if (!canUseCalendar(identity)) {
    return { ok: false, message: 'Calendar is only available for signed-in users.' };
  }

  const email = normalizeEmail(identity.email);
  if (!email || normalizeEmail(invite.email) !== email) {
    return { ok: false, message: 'This invitation belongs to another email.' };
  }

  const { data, error } = await supabase.rpc('accept_calendar_invite', {
    invite_id: invite.id,
    member_display_name: profile.name,
  });
  if (error) return { ok: false, message: error.message };

  const joinedSpaceId = typeof data === 'string' ? data : invite.spaceId;
  rememberActiveSpaceId(identity, joinedSpaceId);
  return { ok: true, data: joinedSpaceId };
}

export async function createCalendarInvite(
  identity: AuthIdentity | null,
  spaceId: string,
  emailValue: string
): Promise<CalendarResult<CalendarInvite>> {
  if (!canUseCalendar(identity)) {
    return { ok: false, message: 'Calendar is only available for signed-in users.' };
  }

  const email = normalizeEmail(emailValue);
  if (!email) return { ok: false, message: 'Please enter an email.' };
  if (email === normalizeEmail(identity.email)) {
    return { ok: false, message: 'Invite your partner with a different email.' };
  }

  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 14);

  const { data, error } = await supabase
    .from(INVITES_TABLE)
    .insert({
      space_id: spaceId,
      email,
      invited_by: identity.supabaseUserId,
      status: 'pending',
      token: createToken(),
      expires_at: expiresAt.toISOString(),
    })
    .select('id, space_id, email, invited_by, status, token, created_at, expires_at')
    .single();

  if (error) return { ok: false, message: error.message };
  return { ok: true, data: mapInvite(data as CalendarInviteRow) };
}

export async function syncCalendarMemberProfile(
  identity: AuthIdentity | null,
  profile: UserProfile
): Promise<CalendarResult<null>> {
  if (!canUseCalendar(identity)) {
    return { ok: false, message: 'Calendar is only available for signed-in users.' };
  }

  const { error } = await supabase
    .from(MEMBERS_TABLE)
    .update({
      email: normalizeEmail(identity.email),
      display_name: profile.name,
    })
    .eq('user_id', identity.supabaseUserId);

  if (error) return { ok: false, message: error.message };
  return { ok: true, data: null };
}

export async function updateCalendarMemberColors(
  identity: AuthIdentity | null,
  spaceId: string,
  colorsByUserId: Record<string, string>
): Promise<CalendarResult<null>> {
  if (!canUseCalendar(identity)) {
    return { ok: false, message: 'Calendar is only available for signed-in users.' };
  }

  const { error } = await supabase.rpc('update_calendar_member_colors', {
    target_space_id: spaceId,
    colors_by_user_id: colorsByUserId,
  });
  if (error) return { ok: false, message: error.message };
  return { ok: true, data: null };
}

export async function loadCalendarEvents(
  identity: AuthIdentity | null,
  spaceId: string,
  startDate: string,
  endDate: string
): Promise<CalendarResult<CalendarEvent[]>> {
  if (!canUseCalendar(identity)) {
    return { ok: false, message: 'Calendar is only available for signed-in users.' };
  }

  const { data, error } = await supabase
    .from(EVENTS_TABLE)
    .select('id, space_id, owner_user_id, title, note, date, end_date, start_time, end_time, all_day, kind, color, is_important, recurrence, recurrence_until, recurrence_weekdays, recurrence_group_id, created_at, updated_at, deleted_at')
    .eq('space_id', spaceId)
    .is('deleted_at', null)
    .lte('date', endDate)
    .or(`end_date.gte.${startDate},recurrence.neq.none`)
    .order('date', { ascending: true })
    .order('start_time', { ascending: true });

  if (error) return { ok: false, message: error.message };
  return { ok: true, data: (data || []).map(row => mapEvent(row as CalendarEventRow)) };
}

export async function createCalendarEvent(
  identity: AuthIdentity | null,
  spaceId: string,
  input: CalendarEventInput
): Promise<CalendarResult<CalendarEvent>> {
  if (!canUseCalendar(identity)) {
    return { ok: false, message: 'Calendar is only available for signed-in users.' };
  }

  const { data, error } = await supabase
    .from(EVENTS_TABLE)
    .insert(eventInputToRow(identity, spaceId, input))
    .select('id, space_id, owner_user_id, title, note, date, end_date, start_time, end_time, all_day, kind, color, is_important, recurrence, recurrence_until, recurrence_weekdays, recurrence_group_id, created_at, updated_at, deleted_at')
    .single();

  if (error) return { ok: false, message: error.message };
  return { ok: true, data: mapEvent(data as CalendarEventRow) };
}

export async function updateCalendarEvent(
  identity: AuthIdentity | null,
  eventId: string,
  input: CalendarEventInput
): Promise<CalendarResult<CalendarEvent>> {
  if (!canUseCalendar(identity)) {
    return { ok: false, message: 'Calendar is only available for signed-in users.' };
  }

  const { data, error } = await supabase
    .from(EVENTS_TABLE)
    .update({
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
      updated_at: new Date().toISOString(),
    })
    .eq('id', eventId)
    .eq('owner_user_id', identity.supabaseUserId)
    .select('id, space_id, owner_user_id, title, note, date, end_date, start_time, end_time, all_day, kind, color, is_important, recurrence, recurrence_until, recurrence_weekdays, recurrence_group_id, created_at, updated_at, deleted_at')
    .single();

  if (error) return { ok: false, message: error.message };
  return { ok: true, data: mapEvent(data as CalendarEventRow) };
}

export async function deleteCalendarEvent(
  identity: AuthIdentity | null,
  eventId: string
): Promise<CalendarResult<null>> {
  if (!canUseCalendar(identity)) {
    return { ok: false, message: 'Calendar is only available for signed-in users.' };
  }

  const { error } = await supabase
    .from(EVENTS_TABLE)
    .update({ deleted_at: new Date().toISOString(), updated_at: new Date().toISOString() })
    .eq('id', eventId)
    .eq('owner_user_id', identity.supabaseUserId);

  if (error) return { ok: false, message: error.message };
  return { ok: true, data: null };
}

export async function deleteCalendarEvents(
  identity: AuthIdentity | null,
  eventIds: string[]
): Promise<CalendarResult<number>> {
  if (!canUseCalendar(identity)) {
    return { ok: false, message: 'Calendar is only available for signed-in users.' };
  }

  const normalizedIds = normalizeCalendarEventIds(eventIds);
  if (normalizedIds.length === 0) {
    return { ok: false, message: 'Choose at least one schedule to delete.' };
  }
  if (normalizedIds.length > MAX_BULK_DELETE_EVENTS) {
    return { ok: false, message: `At most ${MAX_BULK_DELETE_EVENTS} schedules can be deleted at once.` };
  }

  const { data, error } = await supabase.rpc('soft_delete_calendar_events', {
    event_ids: normalizedIds,
  });

  if (error) return { ok: false, message: error.message };
  return { ok: true, data: Number(data || 0) };
}

export function subscribeToCalendar(
  spaceId: string,
  onChange: () => void,
  onStatus?: (status: 'SUBSCRIBED' | 'CHANNEL_ERROR' | 'TIMED_OUT' | 'CLOSED') => void
): (() => void) | null {
  if (!supabase) return null;

  let channel: RealtimeChannel | null = supabase
    .channel(`calendar-space-${spaceId}`)
    .on('postgres_changes', { event: '*', schema: 'public', table: EVENTS_TABLE, filter: `space_id=eq.${spaceId}` }, onChange)
    .on('postgres_changes', { event: '*', schema: 'public', table: MEMBERS_TABLE, filter: `space_id=eq.${spaceId}` }, onChange)
    .on('postgres_changes', { event: '*', schema: 'public', table: INVITES_TABLE, filter: `space_id=eq.${spaceId}` }, onChange)
    .subscribe((status) => {
      if (status === 'SUBSCRIBED' || status === 'CHANNEL_ERROR' || status === 'TIMED_OUT' || status === 'CLOSED') {
        onStatus?.(status);
      }
    });

  return () => {
    if (channel) {
      void supabase.removeChannel(channel);
      channel = null;
    }
  };
}
