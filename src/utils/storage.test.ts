/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import assert from 'node:assert/strict';
import test from 'node:test';
import type { UserStats } from '../types';
import { removeHistoryEvents } from './storage';

const BASE_TIME = new Date('2026-06-19T00:00:00.000Z').getTime();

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
