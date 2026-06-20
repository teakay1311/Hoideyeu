import test from 'node:test';
import assert from 'node:assert/strict';
import {
  appendCloudMutation,
  createCloudMutation,
  loadCloudMutationQueue,
  removeCloudMutation,
  replaceCloudMutationQueue,
} from './cloudMutations';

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

test('cloud mutation queue preserves order and removes only acknowledged entries', () => {
  Object.defineProperty(globalThis, 'localStorage', {
    value: new MemoryStorage(),
    configurable: true,
  });

  const first = createCloudMutation('replace_settings', { settings: { theme: 'dark' } });
  const second = createCloudMutation('clear_history', {});
  appendCloudMutation('user-a', first);
  appendCloudMutation('user-a', second);

  assert.deepEqual(loadCloudMutationQueue('user-a').map(item => item.id), [first.id, second.id]);
  removeCloudMutation('user-a', first.id);
  assert.deepEqual(loadCloudMutationQueue('user-a').map(item => item.id), [second.id]);
});

test('reset can replace stale pending mutations with one barrier mutation', () => {
  Object.defineProperty(globalThis, 'localStorage', {
    value: new MemoryStorage(),
    configurable: true,
  });

  const reset = createCloudMutation('reset_all', { snapshot: {} });
  replaceCloudMutationQueue('user-b', [reset]);
  assert.deepEqual(loadCloudMutationQueue('user-b'), [reset]);
});
