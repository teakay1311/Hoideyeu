import test from 'node:test';
import assert from 'node:assert/strict';
import {
  areCalendarMemberColorsUnique,
  CALENDAR_BRIGHT_MEMBER_COLORS,
  CALENDAR_DEEP_MEMBER_COLORS,
  getCalendarColorErrorMessage,
  getContrastRatio,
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
  for (const color of [...CALENDAR_DEEP_MEMBER_COLORS, ...CALENDAR_BRIGHT_MEMBER_COLORS]) {
    assert.ok(getContrastRatio(color, getReadableTextColor(color)) >= 4.5);
  }
});

test('keeps deep colors and offers a separate bright palette', () => {
  const allColors = [...CALENDAR_DEEP_MEMBER_COLORS, ...CALENDAR_BRIGHT_MEMBER_COLORS];
  assert.equal(CALENDAR_DEEP_MEMBER_COLORS.includes('#e11d48'), true);
  assert.equal(CALENDAR_BRIGHT_MEMBER_COLORS.includes('#38bdf8'), true);
  assert.equal(CALENDAR_BRIGHT_MEMBER_COLORS.includes('#f43f5e'), true);
  assert.equal(new Set(allColors.map(color => color.toLowerCase())).size, allColors.length);
});

test('turns calendar color RPC errors into user-facing messages', () => {
  assert.equal(
    getCalendarColorErrorMessage('Calendar colors must include every member exactly once', 'vi'),
    'Thành viên lịch vừa thay đổi. Hãy tải lại lịch rồi thử lại.'
  );
  assert.equal(
    getCalendarColorErrorMessage('function jsonb_object_length(jsonb) does not exist', 'en'),
    'Could not save the calendar palette. Please try again.'
  );
});
