/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import assert from 'node:assert/strict';
import test from 'node:test';
import type { UserStats } from '../types';
import {
  DEFAULT_LOVE_COUNTER,
  DEFAULT_SETTINGS,
  DEFAULT_STATS,
  createDefaultProfile,
  loadUserDataSnapshot,
  normalizeUserStats,
  removeHistoryEvents,
  saveUserDataSnapshot,
} from './storage';

const BASE_TIME = new Date('2026-06-19T00:00:00.000Z').getTime();

class MemoryStorage {
  private values = new Map<string, string>();

  getItem(key: string) {
    return this.values.get(key) ?? null;
  }

  setItem(key: string, value: string) {
    this.values.set(key, value);
  }

  removeItem(key: string) {
    this.values.delete(key);
  }
}

function makeStats(overrides: Partial<UserStats> = {}): UserStats {
  return {
    answeredIds: [],
    skippedIds: [],
    favoriteIds: [],
    viewedIds: [],
    history: [],
    ...overrides,
  };
}

test('deleting a favorite log does not erase progress reconstructed outside retained history', () => {
  const stats = makeStats({
    answeredIds: ['q1'],
    favoriteIds: ['q1'],
    viewedIds: ['q1'],
    history: [{
      id: 'favorite-log',
      questionId: 'q1',
      type: 'favorite_added',
      timestamp: new Date(BASE_TIME).toISOString(),
    }],
  });

  const next = removeHistoryEvents(stats, ['favorite-log']);

  assert.deepEqual(next.answeredIds, ['q1']);
  assert.deepEqual(next.favoriteIds, ['q1']);
  assert.deepEqual(next.viewedIds, ['q1']);
  assert.deepEqual(next.history, []);
});

test('deleting the latest progress log restores the previous progress state', () => {
  const stats = makeStats({
    answeredIds: ['q1'],
    viewedIds: ['q1'],
    history: [{
      id: 'answered-log',
      questionId: 'q1',
      type: 'answered',
      timestamp: new Date(BASE_TIME + 1000).toISOString(),
    }, {
      id: 'skipped-log',
      questionId: 'q1',
      type: 'skipped',
      timestamp: new Date(BASE_TIME).toISOString(),
    }],
  });

  const next = removeHistoryEvents(stats, ['answered-log']);

  assert.deepEqual(next.answeredIds, []);
  assert.deepEqual(next.skippedIds, ['q1']);
  assert.deepEqual(next.viewedIds, ['q1']);
});

test('deleting the last viewed log clears viewed state when no activity remains', () => {
  const stats = makeStats({
    viewedIds: ['q1'],
    history: [{
      id: 'viewed-log',
      questionId: 'q1',
      type: 'viewed',
      timestamp: new Date(BASE_TIME).toISOString(),
    }],
  });

  const next = removeHistoryEvents(stats, ['viewed-log']);

  assert.deepEqual(next.viewedIds, []);
  assert.deepEqual(next.history, []);
});

test('normalizes malformed stats without crashing linked screens', () => {
  assert.deepEqual(
    normalizeUserStats({
      answeredIds: ['q1', 'q1', 42],
      skippedIds: null,
      favoriteIds: {},
      viewedIds: [' q2 '],
      history: [{
        id: 'valid-event',
        questionId: 'q1',
        type: 'answered',
        timestamp: new Date(BASE_TIME).toISOString(),
      }, {
        id: 'invalid-event',
        questionId: '',
        type: 'answered',
        timestamp: 'not-a-date',
      }],
    }),
    {
      answeredIds: ['q1'],
      skippedIds: [],
      favoriteIds: [],
      viewedIds: ['q2'],
      history: [{
        id: 'valid-event',
        questionId: 'q1',
        type: 'answered',
        timestamp: new Date(BASE_TIME).toISOString(),
      }],
    }
  );
});

test('snapshot storage preserves independent section timestamps', () => {
  Object.defineProperty(globalThis, 'localStorage', {
    value: new MemoryStorage(),
    configurable: true,
  });
  const snapshot = {
    settings: DEFAULT_SETTINGS,
    profile: createDefaultProfile('user-clock'),
    stats: DEFAULT_STATS,
    loveCounter: DEFAULT_LOVE_COUNTER,
    settingsUpdatedAt: '2026-06-19T01:00:00.000Z',
    profileUpdatedAt: '2026-06-19T02:00:00.000Z',
    statsUpdatedAt: '2026-06-19T03:00:00.000Z',
    loveCounterUpdatedAt: '2026-06-19T04:00:00.000Z',
    updatedAt: '2026-06-19T05:00:00.000Z',
  };

  saveUserDataSnapshot('user-clock', snapshot);
  const loaded = loadUserDataSnapshot('user-clock');

  assert.equal(loaded.settingsUpdatedAt, snapshot.settingsUpdatedAt);
  assert.equal(loaded.profileUpdatedAt, snapshot.profileUpdatedAt);
  assert.equal(loaded.statsUpdatedAt, snapshot.statsUpdatedAt);
  assert.equal(loaded.loveCounterUpdatedAt, snapshot.loveCounterUpdatedAt);
});
