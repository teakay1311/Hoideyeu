/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { AuthIdentity } from './auth';
import { supabase } from '../lib/supabase';
import {
  DEFAULT_LOVE_COUNTER,
  DEFAULT_SETTINGS,
  DEFAULT_STATS,
  createDefaultProfile,
  UserDataSnapshot,
} from './storage';

const APP_DATA_TABLE = 'user_app_data';

type CloudRow = {
  settings: unknown;
  profile: unknown;
  stats: unknown;
  love_counter: unknown;
  updated_at: string | null;
};

type CloudSyncResult<T> =
  | { ok: true; data: T }
  | { ok: false; message: string };

function canSyncCloud(identity: AuthIdentity | null): identity is Extract<AuthIdentity, { kind: 'authenticated' }> {
  return Boolean(supabase && identity?.kind === 'authenticated');
}

function normalizeCloudSnapshot(
  identity: Extract<AuthIdentity, { kind: 'authenticated' }>,
  row: CloudRow
): UserDataSnapshot {
  return {
    settings: { ...DEFAULT_SETTINGS, ...(row.settings as object) },
    profile: {
      ...createDefaultProfile(identity.storageUserId, identity.email, identity.displayName),
      ...(row.profile as object),
      userId: identity.storageUserId,
      email: identity.email || (row.profile as { email?: string } | null)?.email,
    },
    stats: { ...DEFAULT_STATS, ...(row.stats as object) },
    loveCounter: { ...DEFAULT_LOVE_COUNTER, ...(row.love_counter as object) },
    updatedAt: row.updated_at || new Date(0).toISOString(),
  };
}

export async function loadCloudSnapshot(
  identity: AuthIdentity | null
): Promise<CloudSyncResult<UserDataSnapshot | null>> {
  if (!canSyncCloud(identity)) {
    return { ok: false, message: 'Cloud sync is only available for signed-in users.' };
  }

  const { data, error } = await supabase
    .from(APP_DATA_TABLE)
    .select('settings, profile, stats, love_counter, updated_at')
    .eq('user_id', identity.supabaseUserId)
    .maybeSingle<CloudRow>();

  if (error) {
    return { ok: false, message: error.message };
  }

  return { ok: true, data: data ? normalizeCloudSnapshot(identity, data) : null };
}

export async function saveCloudSnapshot(
  identity: AuthIdentity | null,
  snapshot: UserDataSnapshot
): Promise<CloudSyncResult<null>> {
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
        love_counter: snapshot.loveCounter,
        updated_at: snapshot.updatedAt,
      },
      { onConflict: 'user_id' }
    );

  if (error) {
    return { ok: false, message: error.message };
  }

  return { ok: true, data: null };
}

export async function deleteCloudSnapshot(identity: AuthIdentity | null): Promise<CloudSyncResult<null>> {
  if (!canSyncCloud(identity)) {
    return { ok: false, message: 'Cloud sync is only available for signed-in users.' };
  }

  const { error } = await supabase
    .from(APP_DATA_TABLE)
    .delete()
    .eq('user_id', identity.supabaseUserId);

  if (error) {
    return { ok: false, message: error.message };
  }

  return { ok: true, data: null };
}
