import test from 'node:test';
import assert from 'node:assert/strict';
import type { LoveCounterData } from '../types';
import {
  getCustomAnniversaryOccurrence,
  getNextAnniversaryOccurrence,
  getRelationshipMilestoneDate,
  normalizeCustomAnniversaries,
  normalizeLoveCounterData,
  normalizeMilestoneSettings,
} from './loveCounter';

const defaults: LoveCounterData = {
  partnerAName: 'A',
  partnerBName: 'B',
  partnerAAvatar: 'A',
  partnerBAvatar: 'B',
  partnerABirthday: '2000-01-01',
  partnerBBirthday: '2000-01-01',
  startDate: '2025-01-01',
  customAnniversaries: [],
  milestoneSettings: {
    dayMilestones: [100, 200],
    yearlyEnabled: true,
    suggestBeforeDays: 10000,
  },
};

test('normalizes old love-counter records without custom anniversaries', () => {
  const normalized = normalizeLoveCounterData({ ...defaults, customAnniversaries: undefined }, defaults);
  assert.deepEqual(normalized.customAnniversaries, []);
  assert.deepEqual(normalized.milestoneSettings, defaults.milestoneSettings);
  assert.equal(normalized.partnerAName, 'A');
});

test('filters malformed and duplicate custom anniversaries', () => {
  const normalized = normalizeCustomAnniversaries([
    { id: 'one', title: 'Lần đầu gặp nhau', date: '2024-06-20', createdAt: '2026-06-20T00:00:00.000Z' },
    { id: 'one', title: 'Trùng ID', date: '2024-07-20', createdAt: '2026-06-20T00:00:00.000Z' },
    { id: 'duplicate-date', title: 'Lần đầu gặp nhau', date: '2024-06-20', createdAt: '2026-06-20T00:00:00.000Z' },
    { id: 'two', title: '', date: '2024-08-20', createdAt: 'invalid' },
    { id: 'three', title: 'Ngày sai', date: '2024-02-31', createdAt: '2026-06-20T00:00:00.000Z' },
  ]);
  assert.deepEqual(normalized.map(item => item.id), ['one']);
  assert.equal(normalized[0].mode, 'annual_date');
  assert.equal(normalized[0].enabled, true);
});

test('returns today or the next yearly anniversary occurrence', () => {
  assert.equal(
    getNextAnniversaryOccurrence('2020-06-20', new Date(2026, 5, 20))?.getTime(),
    new Date(2026, 5, 20).getTime()
  );
  assert.equal(
    getNextAnniversaryOccurrence('2020-06-19', new Date(2026, 5, 20))?.getTime(),
    new Date(2027, 5, 19).getTime()
  );
});

test('uses February 28 for leap-day anniversaries in non-leap years', () => {
  assert.equal(
    getNextAnniversaryOccurrence('2020-02-29', new Date(2026, 0, 1))?.getTime(),
    new Date(2026, 1, 28).getTime()
  );
});

test('does not show a future anniversary before its original date', () => {
  assert.equal(
    getNextAnniversaryOccurrence('2030-06-20', new Date(2026, 5, 20))?.getTime(),
    new Date(2030, 5, 20).getTime()
  );
});

test('can require the first full-year relationship anniversary', () => {
  assert.equal(
    getNextAnniversaryOccurrence('2026-06-20', new Date(2026, 5, 20), 1)?.getTime(),
    new Date(2027, 5, 20).getTime()
  );
  assert.equal(
    getNextAnniversaryOccurrence('2020-02-29', new Date(2026, 0, 1), 1)?.getTime(),
    new Date(2026, 1, 28).getTime()
  );
});

test('keeps legacy display-formatted dates working for annual reminders', () => {
  assert.equal(
    getNextAnniversaryOccurrence('29/02/2020', new Date(2026, 0, 1))?.getTime(),
    new Date(2026, 1, 28).getTime()
  );
});

test('calculates relationship milestones in days and clamped years', () => {
  assert.equal(
    getRelationshipMilestoneDate('2025-01-01', 'relationship_days', 100)?.getTime(),
    new Date(2025, 3, 11).getTime()
  );
  assert.equal(
    getRelationshipMilestoneDate('2024-02-29', 'relationship_years', 1)?.getTime(),
    new Date(2025, 1, 28).getTime()
  );
});

test('normalizes configurable milestones and custom relationship anniversaries', () => {
  assert.deepEqual(
    normalizeMilestoneSettings({
      dayMilestones: [500, 100, 100, -1, '200'],
      yearlyEnabled: false,
      suggestBeforeDays: 30,
    }, defaults.milestoneSettings),
    {
      dayMilestones: [100, 200, 500],
      yearlyEnabled: false,
      suggestBeforeDays: 30,
    }
  );

  const [anniversary] = normalizeCustomAnniversaries([{
    id: 'days-100',
    title: '100 ngày',
    date: 'ignored',
    mode: 'relationship_days',
    amount: 100,
    suggestBeforeDays: 14,
    enabled: false,
    createdAt: '2026-06-20T00:00:00.000Z',
  }]);
  assert.equal(anniversary.date, '');
  assert.equal(anniversary.amount, 100);
  assert.equal(anniversary.enabled, false);
  assert.equal(
    getCustomAnniversaryOccurrence(anniversary, '2025-01-01')?.getTime(),
    new Date(2025, 3, 11).getTime()
  );

  assert.equal(
    normalizeMilestoneSettings(
      { suggestBeforeDays: '' },
      defaults.milestoneSettings
    ).suggestBeforeDays,
    defaults.milestoneSettings.suggestBeforeDays
  );
});
