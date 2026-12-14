/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type CloudMutationType =
  | 'replace_settings'
  | 'replace_profile'
  | 'replace_stats'
  | 'replace_love_counter'
  | 'stats_event'
  | 'reset_question_progress'
  | 'delete_history_events'
  | 'clear_history'
  | 'reset_all';

export interface CloudMutation {
  id: string;
  type: CloudMutationType;
  payload: Record<string, unknown>;
  createdAt: string;
}

const QUEUE_PREFIX = 'hoideyeu:cloud_mutations:';
const CALENDAR_SYNC_PREFIX = 'hoideyeu:calendar_sync:';

export interface CalendarSync {
  id: string;
  attemptId?: string;
  status: 'pending' | 'error';
  message?: string;
}

function getQueueKey(userId: string) {
  return `${QUEUE_PREFIX}${userId}`;
}

export function createMutationId() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `mutation_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

// Only synchronous storage changes belong inside this lock. Network requests can outlive a tab.
export function withCloudStorageLock<T>(userId: string, edit: () => T): Promise<T> {
  return navigator.locks.request(getQueueKey(userId), edit);
}

export function isCloudStorageChange(userId: string, key: string | null) {
  return key === null || key === getQueueKey(userId) || key === CALENDAR_SYNC_PREFIX + userId;
}

export function loadCalendarSync(userId: string): CalendarSync | null {
  const raw = localStorage.getItem(CALENDAR_SYNC_PREFIX + userId);
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as CalendarSync | null;
    return typeof value?.id === 'string' && (value.status === 'pending' || value.status === 'error') ? value : null;
  } catch {
    return null;
  }
}

export function saveCalendarSync(userId: string, value: CalendarSync | null) {
  const key = CALENDAR_SYNC_PREFIX + userId;
  if (value) localStorage.setItem(key, JSON.stringify(value));
  else localStorage.removeItem(key);
}

export function createCloudMutation(
  type: CloudMutationType,
  payload: Record<string, unknown>
): CloudMutation {
  return {
    id: createMutationId(),
    type,
    payload,
    createdAt: new Date().toISOString(),
  };
}

export function loadCloudMutationQueue(userId: string): CloudMutation[] {
  try {
    const stored = localStorage.getItem(getQueueKey(userId));
    if (!stored) return [];
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCloudMutationQueue(userId: string, mutations: CloudMutation[]) {
  if (mutations.length === 0) {
    localStorage.removeItem(getQueueKey(userId));
  } else {
    localStorage.setItem(getQueueKey(userId), JSON.stringify(mutations));
  }
}

export function appendCloudMutation(userId: string, mutation: CloudMutation) {
  const queue = loadCloudMutationQueue(userId);
  if (queue.some(item => item.id === mutation.id)) return;
  saveCloudMutationQueue(userId, [...queue, mutation]);
}

export function removeCloudMutation(userId: string, mutationId: string) {
  saveCloudMutationQueue(
    userId,
    loadCloudMutationQueue(userId).filter(mutation => mutation.id !== mutationId)
  );
}

export function replaceCloudMutationQueue(userId: string, mutations: CloudMutation[]) {
  saveCloudMutationQueue(userId, mutations);
}
