/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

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
      userId: string;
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

export function createAuthenticatedIdentity(user: { id: string; email: string; displayName?: string }): AuthIdentity {
  const email = user.email || undefined;
  const displayName = user.displayName?.trim() || undefined;

  return {
    kind: 'authenticated',
    storageUserId: `auth:${user.id}`,
    userId: user.id,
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
