import test from 'node:test';
import assert from 'node:assert/strict';
import { chooseActiveCalendarSpaceId } from './calendarSpaces';
import { normalizeCalendarEventIds } from './calendarFeatures';

test('preferred calendar takes precedence when it is accessible', () => {
  assert.equal(
    chooseActiveCalendarSpaceId(['first', 'preferred'], 'preferred', 'first'),
    'preferred'
  );
});

test('remembered calendar is used when the preferred calendar is unavailable', () => {
  assert.equal(
    chooseActiveCalendarSpaceId(['first', 'remembered'], 'missing', 'remembered'),
    'remembered'
  );
});

test('first accessible calendar is the final fallback', () => {
  assert.equal(chooseActiveCalendarSpaceId(['first', 'second']), 'first');
  assert.equal(chooseActiveCalendarSpaceId([]), null);
});

test('bulk calendar deletion normalizes duplicate and blank event IDs', () => {
  assert.deepEqual(
    normalizeCalendarEventIds([' event-a ', '', 'event-a', 'event-b']),
    ['event-a', 'event-b']
  );
});
