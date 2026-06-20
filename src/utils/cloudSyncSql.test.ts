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

test('cloud sync drops the old RPC before changing its returned columns', () => {
  const dropIndex = cloudSyncSql.indexOf(
    'drop function if exists public.apply_user_app_mutation(text, text, jsonb, timestamptz)'
  );
  const createIndex = cloudSyncSql.indexOf(
    'create or replace function public.apply_user_app_mutation('
  );

  assert.ok(dropIndex >= 0);
  assert.ok(createIndex > dropIndex);
});

test('cloud sync keeps per-section and per-question clocks', () => {
  assert.match(cloudSyncSql, /settings_updated_at timestamptz/);
  assert.match(cloudSyncSql, /stats_clocks jsonb/);
  assert.match(cloudSyncSql, /create or replace function public\.user_stats_event_clock/);
  assert.match(cloudSyncSql, /event_at > dimension_clock_at/);
  assert.match(cloudSyncSql, /jsonb_agg\(value order by event_time desc, event_id desc\)/);
});

test('whole-section replacements only apply when their source is newer', () => {
  assert.match(cloudSyncSql, /incoming_updated_at > current_settings_updated_at/);
  assert.match(cloudSyncSql, /incoming_updated_at > current_profile_updated_at/);
  assert.match(cloudSyncSql, /incoming_updated_at > current_stats_updated_at/);
  assert.match(cloudSyncSql, /incoming_updated_at > current_love_counter_updated_at/);
});
