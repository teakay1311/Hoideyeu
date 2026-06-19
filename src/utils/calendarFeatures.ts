/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { CalendarEvent, CalendarEventKind, CalendarRecurrence } from '../types';

export type CalendarOwnerFilter = 'all' | 'mine' | 'others';
export type CalendarQuickPreset = 'today' | 'tomorrow' | 'tonight' | 'weekend';

export interface CalendarConflictDraft {
  date: string;
  startTime: string;
  endTime: string;
  allDay: boolean;
  kind?: CalendarEventKind;
  recurrence?: CalendarRecurrence;
  recurrenceUntil?: string | null;
  recurrenceWeekdays?: number[];
}

export interface CalendarQuickPresetValue {
  date: string;
  startTime?: string;
  endTime?: string;
  allDay?: boolean;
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
  if (event.recurrence === 'none') return event.date === dateKey;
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
  if (recurrence === 'none') return draft.date === dateKey;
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
  const eventEnd = event.recurrence === 'none' ? event.date : event.recurrenceUntil;
  const draftEnd = draftRecurrence === 'none' ? draft.date : draft.recurrenceUntil;
  const finiteEnds = [eventEnd, draftEnd].filter((value): value is string => Boolean(value));

  if (finiteEnds.length > 0) {
    return finiteEnds.reduce((earliest, dateKey) => dateKey < earliest ? dateKey : earliest);
  }

  const fallbackEnd = parseCalendarDateKey(startDateKey);
  fallbackEnd.setDate(fallbackEnd.getDate() + 370);
  return toCalendarDateKey(fallbackEnd);
}

function recurringSchedulesOverlapOnAnyDate(event: CalendarEvent, draft: CalendarConflictDraft) {
  const startDateKey = event.date > draft.date ? event.date : draft.date;
  const endDateKey = getConflictSearchEnd(event, draft, startDateKey);
  if (endDateKey < startDateKey) return false;

  const cursor = parseCalendarDateKey(startDateKey);
  const endDate = parseCalendarDateKey(endDateKey);
  let checkedDays = 0;

  while (cursor.getTime() <= endDate.getTime() && checkedDays <= 370) {
    const dateKey = toCalendarDateKey(cursor);
    if (calendarEventOccursOn(event, dateKey) && calendarDraftOccursOn(draft, dateKey)) {
      return true;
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
      if (!recurringSchedulesOverlapOnAnyDate(event, draft)) return false;
      if (draft.allDay || event.allDay) return true;
      return timeRangesOverlap(draft.startTime, draft.endTime, event.startTime, event.endTime);
    })
    .sort(sortCalendarEvents);
}

export function getCalendarQuickPreset(
  preset: CalendarQuickPreset,
  now = new Date()
): CalendarQuickPresetValue {
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  if (preset === 'tomorrow') {
    return { date: toCalendarDateKey(addCalendarDays(startOfToday, 1)) };
  }

  if (preset === 'tonight') {
    return {
      date: toCalendarDateKey(startOfToday),
      startTime: '19:00',
      endTime: '20:00',
      allDay: false,
    };
  }

  if (preset === 'weekend') {
    const daysUntilSaturday = (6 - startOfToday.getDay() + 7) % 7;
    return { date: toCalendarDateKey(addCalendarDays(startOfToday, daysUntilSaturday)) };
  }

  return { date: toCalendarDateKey(startOfToday) };
}
