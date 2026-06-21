/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import assert from 'node:assert/strict';
import test from 'node:test';
import type { CalendarEvent } from '../types';
import {
  calendarEventOccursOn,
  filterCalendarEvents,
  findCalendarConflicts,
  getCalendarMonthGridDayCount,
  getUniqueOwnedCalendarEvents,
  moveCalendarDateKey,
  shiftCalendarDateKey,
  normalizeCalendarSearch,
  sortCalendarEvents,
  timeRangesOverlap,
} from './calendarFeatures';

function makeEvent(overrides: Partial<CalendarEvent> = {}): CalendarEvent {
  const date = overrides.date || '2026-06-19';
  return {
    id: 'event-1',
    spaceId: 'space-1',
    ownerUserId: 'user-1',
    title: 'Hẹn hò',
    note: 'Ăn tối',
    date,
    startTime: '09:00',
    endTime: '10:00',
    allDay: false,
    kind: 'busy',
    color: '#f43f5e',
    isImportant: false,
    recurrence: 'none',
    recurrenceUntil: null,
    recurrenceWeekdays: [],
    recurrenceGroupId: null,
    createdAt: '2026-06-01T00:00:00.000Z',
    updatedAt: '2026-06-01T00:00:00.000Z',
    deletedAt: null,
    ...overrides,
    endDate: overrides.endDate || date,
  };
}

test('normalizes Vietnamese search text', () => {
  assert.equal(normalizeCalendarSearch('  Hẹn Hò Đêm  '), 'hen ho dem');
});

test('filters by owner and accent-insensitive text', () => {
  const events = [
    makeEvent(),
    makeEvent({ id: 'event-2', ownerUserId: 'user-2', title: 'Đi làm', note: '' }),
  ];

  assert.deepEqual(
    filterCalendarEvents(events, 'mine', 'user-1', 'hen ho').map(event => event.id),
    ['event-1']
  );
  assert.deepEqual(
    filterCalendarEvents(events, 'others', 'user-1', '').map(event => event.id),
    ['event-2']
  );
});

test('sorts important schedules before all-day and timed schedules', () => {
  const events = [
    makeEvent({ id: 'timed', title: 'Timed' }),
    makeEvent({ id: 'all-day', title: 'All day', allDay: true }),
    makeEvent({ id: 'important', title: 'Important', isImportant: true, startTime: '12:00' }),
  ];

  assert.deepEqual(events.sort(sortCalendarEvents).map(event => event.id), [
    'important',
    'all-day',
    'timed',
  ]);
});

test('treats touching time ranges as non-overlapping', () => {
  assert.equal(timeRangesOverlap('09:00', '10:00', '10:00', '11:00'), false);
  assert.equal(timeRangesOverlap('09:00', '10:00', '09:30', '10:30'), true);
});

test('finds conflicts for recurring and all-day schedules while excluding the edited event', () => {
  const events = [
    makeEvent({ id: 'edited' }),
    makeEvent({
      id: 'recurring',
      ownerUserId: 'user-2',
      date: '2026-06-01',
      recurrence: 'custom',
      recurrenceWeekdays: [5],
      startTime: '09:30',
      endTime: '10:30',
    }),
    makeEvent({ id: 'all-day', allDay: true }),
  ];

  assert.deepEqual(
    findCalendarConflicts(
      events,
      {
        date: '2026-06-19',
        endDate: '2026-06-19',
        startTime: '09:00',
        endTime: '10:00',
        allDay: false,
      },
      'edited'
    ).map(event => event.id),
    ['all-day', 'recurring']
  );
});

test('finds conflicts when the draft itself repeats on a later date', () => {
  const events = [
    makeEvent({
      id: 'tomorrow',
      date: '2026-06-20',
      startTime: '09:30',
      endTime: '10:30',
    }),
  ];

  assert.deepEqual(
    findCalendarConflicts(events, {
      date: '2026-06-19',
      endDate: '2026-06-19',
      startTime: '09:00',
      endTime: '10:00',
      allDay: false,
      recurrence: 'daily',
      recurrenceUntil: '2026-06-21',
    }).map(event => event.id),
    ['tomorrow']
  );
});

test('evaluates weekly and custom recurrence dates', () => {
  assert.equal(
    calendarEventOccursOn(
      makeEvent({ date: '2026-06-19', recurrence: 'weekly' }),
      '2026-06-26'
    ),
    true
  );
  assert.equal(
    calendarEventOccursOn(
      makeEvent({ date: '2026-06-19', recurrence: 'custom', recurrenceWeekdays: [1, 3] }),
      '2026-06-22'
    ),
    true
  );
});

test('moves the selected day across month and year boundaries', () => {
  assert.equal(moveCalendarDateKey('2026-06-20', -1), '2026-06-19');
  assert.equal(moveCalendarDateKey('2026-07-01', -1), '2026-06-30');
  assert.equal(moveCalendarDateKey('2026-12-31', 1), '2027-01-01');
  assert.equal(moveCalendarDateKey('2028-02-28', 1), '2028-02-29');
});

test('shifts duplicated schedule boundaries by the occurrence offset', () => {
  assert.equal(
    shiftCalendarDateKey('2026-06-22', '2026-06-19', '2026-06-20'),
    '2026-06-23'
  );
  assert.equal(
    shiftCalendarDateKey('2026-07-31', '2026-06-19', '2026-06-26'),
    '2026-08-07'
  );
});

test('shows a non-recurring event on every day in its range', () => {
  const event = makeEvent({ date: '2026-06-19', endDate: '2026-06-22' });
  assert.equal(calendarEventOccursOn(event, '2026-06-18'), false);
  assert.equal(calendarEventOccursOn(event, '2026-06-19'), true);
  assert.equal(calendarEventOccursOn(event, '2026-06-21'), true);
  assert.equal(calendarEventOccursOn(event, '2026-06-23'), false);
});

test('detects continuous multi-day conflicts but allows touching endpoints', () => {
  const events = [makeEvent({
    id: 'trip',
    date: '2026-06-19',
    endDate: '2026-06-21',
    startTime: '09:00',
    endTime: '10:00',
  })];

  assert.deepEqual(findCalendarConflicts(events, {
    date: '2026-06-20',
    endDate: '2026-06-20',
    startTime: '12:00',
    endTime: '13:00',
    allDay: false,
  }).map(event => event.id), ['trip']);

  assert.deepEqual(findCalendarConflicts(events, {
    date: '2026-06-21',
    endDate: '2026-06-21',
    startTime: '10:00',
    endTime: '11:00',
    allDay: false,
  }), []);
});

test('uses five or six complete weeks for the monthly calendar grid', () => {
  assert.equal(getCalendarMonthGridDayCount(new Date(2026, 5, 1)), 35);
  assert.equal(getCalendarMonthGridDayCount(new Date(2026, 7, 1)), 42);
  assert.equal(getCalendarMonthGridDayCount(new Date(2027, 1, 1)), 35);
});

test('bulk selection keeps one row per owned schedule and excludes partner schedules', () => {
  const mine = makeEvent({ id: 'mine', recurrence: 'daily' });
  const partner = makeEvent({ id: 'partner', ownerUserId: 'user-2' });
  assert.deepEqual(
    getUniqueOwnedCalendarEvents([mine, mine, partner], 'user-1').map(event => event.id),
    ['mine']
  );
});
