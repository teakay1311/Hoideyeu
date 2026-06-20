/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { AuthIdentity } from './auth';
import { supabase } from '../lib/supabase';
import type { CloudMutation } from './cloudMutations';
import {
  DEFAULT_LOVE_COUNTER,
  DEFAULT_SETTINGS,
  DEFAULT_STATS,
  createDefaultProfile,
  isDefaultLoveCounter,
  type UserDataSnapshot,
} from './storage';
import { normalizeLoveCounterData } from './loveCounter';

const APP_DATA_TABLE = 'user_app_data';

type CloudRow = {
  settings: unknown;
  profile: unknown;
  stats: unknown;
  love_counter: unknown;
  settings_updated_at: string | null;
  profile_updated_at: string | null;
  stats_updated_at: string | null;
  love_counter_updated_at: string | null;
  revision: number | string | null;
  updated_at: string | null;
};

type CloudLoveCounterPayload = Partial<typeof DEFAULT_LOVE_COUNTER> & {
  _updatedAt?: string;
  updatedAt?: string;
};

export interface VersionedCloudSnapshot {
  snapshot: UserDataSnapshot;
  revision: number;
}

type CloudSyncResult<T> =
  | { ok: true; data: T }
  | { ok: false; message: string };

function canSyncCloud(identity: AuthIdentity | null): identity is Extract<AuthIdentity, { kind: 'authenticated' }> {
  return Boolean(supabase && identity?.kind === 'authenticated');
}

function normalizeCloudSnapshot(
  identity: Extract<AuthIdentity, { kind: 'authenticated' }>,
  row: CloudRow
): VersionedCloudSnapshot {
  const loveCounterPayload = (row.love_counter || {}) as CloudLoveCounterPayload;
  const { _updatedAt, updatedAt: embeddedUpdatedAt, ...loveCounterData } = loveCounterPayload;
  const rowUpdatedAt = row.updated_at || new Date(0).toISOString();
  const normalizedLoveCounter = normalizeLoveCounterData(loveCounterData, DEFAULT_LOVE_COUNTER);
  const loveCounterUpdatedAt =
    _updatedAt ||
    embeddedUpdatedAt ||
    (isDefaultLoveCounter(normalizedLoveCounter) ? new Date(0).toISOString() : rowUpdatedAt);

  return {
    revision: Number(row.revision || 0),
    snapshot: {
      settings: { ...DEFAULT_SETTINGS, ...(row.settings as object) },
      profile: {
        ...createDefaultProfile(identity.storageUserId, identity.email, identity.displayName),
        ...(row.profile as object),
        userId: identity.storageUserId,
        email: identity.email || (row.profile as { email?: string } | null)?.email,
      },
      stats: { ...DEFAULT_STATS, ...(row.stats as object) },
      loveCounter: normalizedLoveCounter,
      settingsUpdatedAt: row.settings_updated_at || rowUpdatedAt,
      profileUpdatedAt: row.profile_updated_at || rowUpdatedAt,
      statsUpdatedAt: row.stats_updated_at || rowUpdatedAt,
      loveCounterUpdatedAt: row.love_counter_updated_at || loveCounterUpdatedAt,
      updatedAt: rowUpdatedAt,
    },
  };
}

export async function loadCloudSnapshot(
  identity: AuthIdentity | null
): Promise<CloudSyncResult<VersionedCloudSnapshot | null>> {
  if (!canSyncCloud(identity)) {
    return { ok: false, message: 'Cloud sync is only available for signed-in users.' };
  }

  const { data, error } = await supabase
    .from(APP_DATA_TABLE)
    .select('settings, profile, stats, love_counter, settings_updated_at, profile_updated_at, stats_updated_at, love_counter_updated_at, revision, updated_at')
    .eq('user_id', identity.supabaseUserId)
    .maybeSingle<CloudRow>();

  if (error) return { ok: false, message: error.message };
  return { ok: true, data: data ? normalizeCloudSnapshot(identity, data) : null };
}

export async function initializeCloudSnapshot(
  identity: AuthIdentity | null,
  snapshot: UserDataSnapshot
): Promise<CloudSyncResult<VersionedCloudSnapshot>> {
  if (!canSyncCloud(identity)) {
    return { ok: false, message: 'Cloud sync is only available for signed-in users.' };
  }

  const { error } = await supabase
    .from(APP_DATA_TABLE)
    .upsert(
      {
        user_id: identity.supabaseUserId,
        settings: snapshot.settings,
        profile: snapshot.profile,
        stats: snapshot.stats,
        love_counter: {
          ...snapshot.loveCounter,
          _updatedAt: snapshot.loveCounterUpdatedAt || snapshot.updatedAt,
        },
        settings_updated_at: snapshot.settingsUpdatedAt,
        profile_updated_at: snapshot.profileUpdatedAt,
        stats_updated_at: snapshot.statsUpdatedAt,
        love_counter_updated_at: snapshot.loveCounterUpdatedAt,
        updated_at: snapshot.updatedAt,
      },
      { onConflict: 'user_id', ignoreDuplicates: true }
    );

  if (error) return { ok: false, message: error.message };
  const loaded = await loadCloudSnapshot(identity);
  if (loaded.ok === false) return loaded;
  if (!loaded.data) return { ok: false, message: 'Cloud data could not be initialized.' };
  return { ok: true, data: loaded.data };
}

export async function applyCloudMutation(
  identity: AuthIdentity | null,
  mutation: CloudMutation
): Promise<CloudSyncResult<VersionedCloudSnapshot>> {
  if (!canSyncCloud(identity)) {
    return { ok: false, message: 'Cloud sync is only available for signed-in users.' };
  }

  const { data, error } = await supabase.rpc('apply_user_app_mutation', {
    mutation_id: mutation.id,
    mutation_type: mutation.type,
    mutation_payload: mutation.payload,
    mutation_created_at: mutation.createdAt,
  });

  if (error) return { ok: false, message: error.message };
  const row = (Array.isArray(data) ? data[0] : data) as CloudRow | null;
  if (!row) return { ok: false, message: 'Cloud mutation returned no data.' };
  return { ok: true, data: normalizeCloudSnapshot(identity, row) };
}

export async function deleteCloudSnapshot(identity: AuthIdentity | null): Promise<CloudSyncResult<null>> {
  if (!canSyncCloud(identity)) {
    return { ok: false, message: 'Cloud sync is only available for signed-in users.' };
  }

  const { error } = await supabase
    .from(APP_DATA_TABLE)
    .delete()
    .eq('user_id', identity.supabaseUserId);

  if (error) return { ok: false, message: error.message };
  return { ok: true, data: null };
}
