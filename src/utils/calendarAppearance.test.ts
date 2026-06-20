import test from 'node:test';
import assert from 'node:assert/strict';
import {
  areCalendarMemberColorsUnique,
  getNextAvailableCalendarColor,
  getReadableTextColor,
  isHexColor,
} from './calendarAppearance';

test('validates and compares calendar member colors case-insensitively', () => {
  assert.equal(isHexColor('#e11d48'), true);
  assert.equal(isHexColor('rose'), false);
  assert.equal(areCalendarMemberColorsUnique(['#e11d48', '#0f766e']), true);
  assert.equal(areCalendarMemberColorsUnique(['#E11D48', '#e11d48']), false);
});

test('chooses the first unused calendar color', () => {
  assert.equal(getNextAvailableCalendarColor(['#e11d48']), '#0f766e');
});

test('chooses readable text for light and dark event colors', () => {
  assert.equal(getReadableTextColor('#fef08a'), '#18181b');
  assert.equal(getReadableTextColor('#4f46e5'), '#ffffff');
});
