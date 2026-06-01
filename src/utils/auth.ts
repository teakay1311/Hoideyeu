/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { User } from '@supabase/supabase-js';
import { getOrCreateGuestUserId } from './storage';

const AUTH_MODE_KEY = 'hoideyeu_auth_mode';

export type AuthIdentity =
  | {
      kind: 'guest';
      storageUserId: string;
      label: string;
    }
  | {
      kind: 'authenticated';
      storageUserId: string;
      supabaseUserId: string;
      email?: string;
      displayName?: string;
      label: string;
    };

export function createGuestIdentity(): AuthIdentity {
  return {
    kind: 'guest',
    storageUserId: getOrCreateGuestUserId(),
    label: 'Guest',
  };
}

export function createAuthenticatedIdentity(user: User): AuthIdentity {
  const email = user.email || undefined;
  const metadataName = typeof user.user_metadata?.full_name === 'string'
    ? user.user_metadata.full_name.trim()
    : undefined;
  const displayName = metadataName || undefined;

  return {
    kind: 'authenticated',
    storageUserId: `auth:${user.id}`,
    supabaseUserId: user.id,
    email,
    displayName,
    label: displayName || email || 'Authenticated user',
  };
}

export function rememberGuestMode() {
  try {
    localStorage.setItem(AUTH_MODE_KEY, 'guest');
  } catch {
    // Auth choice is convenience state only.
  }
}

export function clearRememberedAuthMode() {
  try {
    localStorage.removeItem(AUTH_MODE_KEY);
  } catch {
    // Auth choice is convenience state only.
  }
}

export function isGuestModeRemembered(): boolean {
  try {
    return localStorage.getItem(AUTH_MODE_KEY) === 'guest';
  } catch {
    return false;
  }
}
