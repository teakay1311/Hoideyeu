/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { CalendarEvent, CalendarEventKind, CalendarRecurrence } from '../types';

export type CalendarOwnerFilter = 'all' | 'mine' | 'others';
export const MAX_BULK_DELETE_EVENTS = 100;

export function normalizeCalendarEventIds(eventIds: string[]): string[] {
  return [...new Set(
    eventIds
      .filter(id => typeof id === 'string')
      .map(id => id.trim())
      .filter(Boolean)
  )];
}

export function getUniqueOwnedCalendarEvents(
  events: CalendarEvent[],
  currentUserId: string
): CalendarEvent[] {
  const uniqueEvents = new Map<string, CalendarEvent>();
  events.forEach(event => {
    if (event.ownerUserId === currentUserId) uniqueEvents.set(event.id, event);
  });
  return [...uniqueEvents.values()];
}

export interface CalendarConflictDraft {
  date: string;
  endDate: string;
  startTime: string;
  endTime: string;
  allDay: boolean;
  kind?: CalendarEventKind;
  recurrence?: CalendarRecurrence;
  recurrenceUntil?: string | null;
  recurrenceWeekdays?: number[];
}

function pad(value: number) {
  return String(value).padStart(2, '0');
}

export function toCalendarDateKey(date: Date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function getCalendarMonthGridDayCount(monthStart: Date) {
  const firstDay = new Date(monthStart.getFullYear(), monthStart.getMonth(), 1);
  const leadingDays = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1;
  const daysInMonth = new Date(firstDay.getFullYear(), firstDay.getMonth() + 1, 0).getDate();
  return Math.max(35, Math.ceil((leadingDays + daysInMonth) / 7) * 7);
}

function parseCalendarDateKey(dateKey: string) {
  const [year, month, day] = dateKey.split('-').map(Number);
  return new Date(year, month - 1, day);
}

function addCalendarDays(date: Date, amount: number) {
  const next = new Date(date);
  next.setDate(next.getDate() + amount);
  return next;
}

export function moveCalendarDateKey(dateKey: string, amount: number) {
  return toCalendarDateKey(addCalendarDays(parseCalendarDateKey(dateKey), amount));
}

export function shiftCalendarDateKey(dateKey: string, fromDateKey: string, toDateKey: string) {
  const from = parseCalendarDateKey(fromDateKey);
  const to = parseCalendarDateKey(toDateKey);
  const offsetDays = Math.round((
    Date.UTC(to.getFullYear(), to.getMonth(), to.getDate())
    - Date.UTC(from.getFullYear(), from.getMonth(), from.getDate())
  ) / (24 * 60 * 60 * 1000));
  return moveCalendarDateKey(dateKey, offsetDays);
}

function getIsoWeekday(dateKey: string) {
  const day = parseCalendarDateKey(dateKey).getDay();
  return day === 0 ? 7 : day;
}

export function normalizeCalendarSearch(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim();
}

export function calendarEventOccursOn(event: CalendarEvent, dateKey: string) {
  if (event.deletedAt) return false;
  if (event.recurrence === 'none') return event.date <= dateKey && event.endDate >= dateKey;
  if (dateKey < event.date) return false;
  if (event.recurrenceUntil && dateKey > event.recurrenceUntil) return false;
  if (event.recurrence === 'daily') return true;
  if (event.recurrence === 'custom') {
    return event.recurrenceWeekdays.includes(getIsoWeekday(dateKey));
  }

  return getIsoWeekday(event.date) === getIsoWeekday(dateKey);
}

function calendarDraftOccursOn(draft: CalendarConflictDraft, dateKey: string) {
  const recurrence = draft.recurrence || 'none';
  if (recurrence === 'none') return draft.date <= dateKey && draft.endDate >= dateKey;
  if (dateKey < draft.date) return false;
  if (draft.recurrenceUntil && dateKey > draft.recurrenceUntil) return false;
  if (recurrence === 'daily') return true;
  if (recurrence === 'custom') {
    return (draft.recurrenceWeekdays || []).includes(getIsoWeekday(dateKey));
  }

  return getIsoWeekday(draft.date) === getIsoWeekday(dateKey);
}

function getConflictSearchEnd(event: CalendarEvent, draft: CalendarConflictDraft, startDateKey: string) {
  const draftRecurrence = draft.recurrence || 'none';
  const eventEnd = event.recurrence === 'none' ? event.endDate : event.recurrenceUntil;
  const draftEnd = draftRecurrence === 'none' ? draft.endDate : draft.recurrenceUntil;
  const finiteEnds = [eventEnd, draftEnd].filter((value): value is string => Boolean(value));

  if (finiteEnds.length > 0) {
    return finiteEnds.reduce((earliest, dateKey) => dateKey < earliest ? dateKey : earliest);
  }

  const fallbackEnd = parseCalendarDateKey(startDateKey);
  fallbackEnd.setDate(fallbackEnd.getDate() + 370);
  return toCalendarDateKey(fallbackEnd);
}

function getEventTimeRangeForDate(event: CalendarEvent, dateKey: string): [string, string] {
  if (event.allDay) return ['00:00', '24:00'];
  if (event.date === event.endDate) return [event.startTime, event.endTime];
  if (dateKey === event.date) return [event.startTime, '24:00'];
  if (dateKey === event.endDate) return ['00:00', event.endTime];
  return ['00:00', '24:00'];
}

function getDraftTimeRangeForDate(draft: CalendarConflictDraft, dateKey: string): [string, string] {
  if (draft.allDay) return ['00:00', '24:00'];
  if (draft.date === draft.endDate) return [draft.startTime, draft.endTime];
  if (dateKey === draft.date) return [draft.startTime, '24:00'];
  if (dateKey === draft.endDate) return ['00:00', draft.endTime];
  return ['00:00', '24:00'];
}

function schedulesOverlapOnAnyDate(event: CalendarEvent, draft: CalendarConflictDraft) {
  const startDateKey = event.date > draft.date ? event.date : draft.date;
  const endDateKey = getConflictSearchEnd(event, draft, startDateKey);
  if (endDateKey < startDateKey) return false;

  const cursor = parseCalendarDateKey(startDateKey);
  const endDate = parseCalendarDateKey(endDateKey);
  let checkedDays = 0;

  while (cursor.getTime() <= endDate.getTime() && checkedDays <= 370) {
    const dateKey = toCalendarDateKey(cursor);
    if (calendarEventOccursOn(event, dateKey) && calendarDraftOccursOn(draft, dateKey)) {
      const [eventStart, eventEnd] = getEventTimeRangeForDate(event, dateKey);
      const [draftStart, draftEnd] = getDraftTimeRangeForDate(draft, dateKey);
      if (timeRangesOverlap(eventStart, eventEnd, draftStart, draftEnd)) return true;
    }
    cursor.setDate(cursor.getDate() + 1);
    checkedDays += 1;
  }

  return false;
}

export function sortCalendarEvents(a: CalendarEvent, b: CalendarEvent) {
  if (a.isImportant !== b.isImportant) return a.isImportant ? -1 : 1;
  if (a.allDay !== b.allDay) return a.allDay ? -1 : 1;
  if (a.startTime !== b.startTime) return a.startTime.localeCompare(b.startTime);
  return a.title.localeCompare(b.title);
}

export function filterCalendarEvents(
  events: CalendarEvent[],
  ownerFilter: CalendarOwnerFilter,
  currentUserId: string,
  searchQuery: string
) {
  const normalizedQuery = normalizeCalendarSearch(searchQuery);

  return events.filter(event => {
    const matchesOwner =
      ownerFilter === 'all'
      || (ownerFilter === 'mine' && event.ownerUserId === currentUserId)
      || (ownerFilter === 'others' && event.ownerUserId !== currentUserId);
    if (!matchesOwner) return false;
    if (!normalizedQuery) return true;

    return normalizeCalendarSearch(`${event.title} ${event.note}`).includes(normalizedQuery);
  });
}

export function timeRangesOverlap(
  startTime: string,
  endTime: string,
  otherStartTime: string,
  otherEndTime: string
) {
  return startTime < otherEndTime && endTime > otherStartTime;
}

export function findCalendarConflicts(
  events: CalendarEvent[],
  draft: CalendarConflictDraft,
  excludedEventId?: string
) {
  if ((draft.kind || 'busy') !== 'busy') return [];

  return events
    .filter(event => {
      if (event.id === excludedEventId || event.kind !== 'busy') return false;
      return schedulesOverlapOnAnyDate(event, draft);
    })
    .sort(sortCalendarEvents);
}
