import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const cloudSyncSql = readFileSync(
  new URL('../../supabase/cloud-sync.sql', import.meta.url),
  'utf8'
);

test('cloud sync migration adds revisions and idempotent mutation storage', () => {
  assert.match(cloudSyncSql, /revision bigint not null default 0/);
  assert.match(cloudSyncSql, /create table if not exists public\.user_app_mutations/);
  assert.match(cloudSyncSql, /primary key \(user_id, mutation_id\)/);
});

test('cloud mutations are serialized and reset blocks stale queued writes', () => {
  assert.match(cloudSyncSql, /pg_advisory_xact_lock/);
  assert.match(cloudSyncSql, /mutation_created_at <= current_reset_at/);
  assert.doesNotMatch(
    cloudSyncSql,
    /mutation_type <> 'reset_all'\s+and mutation_created_at <= current_reset_at/
  );
  assert.match(cloudSyncSql, /create or replace function public\.apply_user_app_mutation/);
});
