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

function getQueueKey(userId: string) {
  return `${QUEUE_PREFIX}${userId}`;
}

function createMutationId() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `mutation_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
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
  try {
    if (mutations.length === 0) {
      localStorage.removeItem(getQueueKey(userId));
    } else {
      localStorage.setItem(getQueueKey(userId), JSON.stringify(mutations));
    }
  } catch (error) {
    console.error('Failed to save cloud mutation queue:', error);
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
