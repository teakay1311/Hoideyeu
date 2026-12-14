/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { UserSettings, UserProfile, UserStats, HistoryEvent, LoveCounterData } from '../types';
import { normalizeLoveCounterData } from './loveCounter';

const LEGACY_STORAGE_KEYS = {
  SETTINGS: 'hoideyeu_settings',
  PROFILE: 'hoideyeu_profile',
  STATS: 'hoideyeu_stats',
  LOVE_COUNTER: 'hoideyeu_love_counter',
};

const USER_DATA_KEYS = {
  SETTINGS: 'settings',
  PROFILE: 'profile',
  STATS: 'stats',
  LOVE_COUNTER: 'love_counter',
  SETTINGS_UPDATED_AT: 'settings_updated_at',
  PROFILE_UPDATED_AT: 'profile_updated_at',
  STATS_UPDATED_AT: 'stats_updated_at',
  LOVE_COUNTER_UPDATED_AT: 'love_counter_updated_at',
  UPDATED_AT: 'updated_at',
};

const GUEST_USER_ID_KEY = 'hoideyeu_guest_user_id';
const GUEST_LEGACY_MIGRATION_KEY = 'hoideyeu_guest_legacy_migrated';

export const DEFAULT_SETTINGS: UserSettings = {
  theme: 'light',
  soundEnabled: true,
  vibrationEnabled: true,
  notificationEnabled: false,
  dailyReminderTime: '20:00',
  language: 'vi',
  syncEnabled: false,
};

export function createDefaultProfile(userId: string, email?: string, displayName?: string): UserProfile {
  const emailName = email?.split('@')[0]?.trim();
  const profileName = displayName?.trim() || emailName || 'Người Thương';

  return {
    userId,
    name: profileName,
    email,
    avatar: '💖',
    createdAt: new Date().toISOString(),
  };
}

export const DEFAULT_PROFILE: UserProfile = createDefaultProfile('guest:default');

export const DEFAULT_LOVE_COUNTER: LoveCounterData = {
  partnerAName: 'Cậu',
  partnerBName: 'Tớ',
  partnerAAvatar: '🧸',
  partnerBAvatar: '🦢',
  partnerABirthday: '2000-01-01',
  partnerBBirthday: '2000-01-01',
  startDate: '2025-01-01',
  customAnniversaries: [],
  milestoneSettings: {
    dayMilestones: [100, 200, 300, 500, 1000, 1500, 2000, 3000, 5000],
    yearlyEnabled: true,
    suggestBeforeDays: 10000,
  },
};

export const DEFAULT_STATS: UserStats = {
  answeredIds: [],
  skippedIds: [],
  favoriteIds: [],
  viewedIds: [],
  history: [],
};

const HISTORY_EVENT_TYPES = new Set<HistoryEvent['type']>([
  'answered',
  'skipped',
  'viewed',
  'favorite_added',
  'favorite_removed',
]);

function normalizeIdList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return [...new Set(
    value
      .filter((item): item is string => typeof item === 'string')
      .map(item => item.trim())
      .filter(Boolean)
  )];
}

export function normalizeUserStats(value: unknown): UserStats {
  const candidate = value && typeof value === 'object'
    ? value as Partial<Record<keyof UserStats, unknown>>
    : {};
  const seenEventIds = new Set<string>();
  const history = Array.isArray(candidate.history)
    ? candidate.history.flatMap(item => {
        if (!item || typeof item !== 'object') return [];
        const event = item as Partial<HistoryEvent>;
        const id = typeof event.id === 'string' ? event.id.trim() : '';
        const questionId = typeof event.questionId === 'string' ? event.questionId.trim() : '';
        const timestamp = typeof event.timestamp === 'string' ? event.timestamp : '';
        if (
          !id
          || seenEventIds.has(id)
          || !questionId
          || !event.type
          || !HISTORY_EVENT_TYPES.has(event.type)
          || Number.isNaN(Date.parse(timestamp))
        ) {
          return [];
        }
        seenEventIds.add(id);
        return [{ id, questionId, type: event.type, timestamp }];
      }).slice(0, 200)
    : [];

  return {
    answeredIds: normalizeIdList(candidate.answeredIds),
    skippedIds: normalizeIdList(candidate.skippedIds),
    favoriteIds: normalizeIdList(candidate.favoriteIds),
    viewedIds: normalizeIdList(candidate.viewedIds),
    history,
  };
}

export interface UserDataSnapshot {
  settings: UserSettings;
  profile: UserProfile;
  stats: UserStats;
  loveCounter: LoveCounterData;
  settingsUpdatedAt: string;
  profileUpdatedAt: string;
  statsUpdatedAt: string;
  loveCounterUpdatedAt: string;
  updatedAt: string;
}

function createGuestUserId(): string {
  return 'guest:' + Math.random().toString(36).slice(2, 11);
}

export function getOrCreateGuestUserId(): string {
  try {
    const existing = localStorage.getItem(GUEST_USER_ID_KEY);
    if (existing) return existing;

    const guestUserId = createGuestUserId();
    localStorage.setItem(GUEST_USER_ID_KEY, guestUserId);
    return guestUserId;
  } catch {
    return 'guest:fallback';
  }
}

function getUserStorageKey(userId: string, key: string): string {
  return `hoideyeu:${userId}:${key}`;
}

export function isProfileStorageChange(userId: string, key: string | null) {
  return key === getUserStorageKey(userId, USER_DATA_KEYS.PROFILE);
}

function getLegacyMigrationDecisionKey(userId: string): string {
  return getUserStorageKey(userId, 'legacy_migration_decision');
}

function getLocalUpdatedAtKey(userId: string): string {
  return getUserStorageKey(userId, USER_DATA_KEYS.UPDATED_AT);
}

function getLoveCounterUpdatedAtKey(userId: string): string {
  return getUserStorageKey(userId, USER_DATA_KEYS.LOVE_COUNTER_UPDATED_AT);
}

function getSectionUpdatedAtKey(
  userId: string,
  key: 'SETTINGS_UPDATED_AT' | 'PROFILE_UPDATED_AT' | 'STATS_UPDATED_AT'
): string {
  return getUserStorageKey(userId, USER_DATA_KEYS[key]);
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const data = localStorage.getItem(key);
    return data ? { ...fallback, ...JSON.parse(data) } : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('Failed to save local data:', e);
  }
}

export function getLocalUpdatedAt(userId: string): string | null {
  try {
    return localStorage.getItem(getLocalUpdatedAtKey(userId));
  } catch {
    return null;
  }
}

export function getLoveCounterUpdatedAt(userId: string): string | null {
  try {
    return localStorage.getItem(getLoveCounterUpdatedAtKey(userId));
  } catch {
    return null;
  }
}

function setLocalUpdatedAt(userId: string, updatedAt = new Date().toISOString()) {
  try {
    localStorage.setItem(getLocalUpdatedAtKey(userId), updatedAt);
  } catch {
    // Non-critical. Data itself is still written by callers.
  }
}

function setLoveCounterUpdatedAt(userId: string, updatedAt = new Date().toISOString()) {
  try {
    localStorage.setItem(getLoveCounterUpdatedAtKey(userId), updatedAt);
  } catch {
    // Non-critical. The counter data itself is still written.
  }
}

function getSectionUpdatedAt(
  userId: string,
  key: 'SETTINGS_UPDATED_AT' | 'PROFILE_UPDATED_AT' | 'STATS_UPDATED_AT'
): string | null {
  try {
    return localStorage.getItem(getSectionUpdatedAtKey(userId, key));
  } catch {
    return null;
  }
}

function setSectionUpdatedAt(
  userId: string,
  key: 'SETTINGS_UPDATED_AT' | 'PROFILE_UPDATED_AT' | 'STATS_UPDATED_AT',
  updatedAt = new Date().toISOString()
) {
  try {
    localStorage.setItem(getSectionUpdatedAtKey(userId, key), updatedAt);
  } catch {
    // Non-critical. Data itself is still written by callers.
  }
}

function removeKey(key: string) {
  try {
    localStorage.removeItem(key);
  } catch (e) {
    console.error('Failed to remove local data:', e);
  }
}

function hasAnyKey(keys: string[]): boolean {
  try {
    return keys.some(key => localStorage.getItem(key) !== null);
  } catch {
    return false;
  }
}

export function hasLegacyData(): boolean {
  return hasAnyKey(Object.values(LEGACY_STORAGE_KEYS));
}

export function hasUserScopedData(userId: string): boolean {
  return hasAnyKey([
    getUserStorageKey(userId, USER_DATA_KEYS.SETTINGS),
    getUserStorageKey(userId, USER_DATA_KEYS.PROFILE),
    getUserStorageKey(userId, USER_DATA_KEYS.STATS),
    getUserStorageKey(userId, USER_DATA_KEYS.LOVE_COUNTER),
  ]);
}

export function hasLoveCounterData(userId: string): boolean {
  return hasAnyKey([getUserStorageKey(userId, USER_DATA_KEYS.LOVE_COUNTER)]);
}

export function isDefaultLoveCounter(data: LoveCounterData): boolean {
  return (
    data.partnerAName === DEFAULT_LOVE_COUNTER.partnerAName &&
    data.partnerBName === DEFAULT_LOVE_COUNTER.partnerBName &&
    data.partnerAAvatar === DEFAULT_LOVE_COUNTER.partnerAAvatar &&
    data.partnerBAvatar === DEFAULT_LOVE_COUNTER.partnerBAvatar &&
    data.partnerABirthday === DEFAULT_LOVE_COUNTER.partnerABirthday &&
    data.partnerBBirthday === DEFAULT_LOVE_COUNTER.partnerBBirthday &&
    data.startDate === DEFAULT_LOVE_COUNTER.startDate &&
    (data.customAnniversaries || []).length === 0 &&
    JSON.stringify(data.milestoneSettings) === JSON.stringify(DEFAULT_LOVE_COUNTER.milestoneSettings)
  );
}

export function hasMeaningfulLoveCounterData(data: LoveCounterData): boolean {
  return !isDefaultLoveCounter(data);
}

export function shouldOfferLegacyMigration(userId: string): boolean {
  try {
    return (
      hasLegacyData() &&
      !hasUserScopedData(userId) &&
      localStorage.getItem(getLegacyMigrationDecisionKey(userId)) === null
    );
  } catch {
    return false;
  }
}

export function markLegacyMigrationDecision(userId: string) {
  try {
    localStorage.setItem(getLegacyMigrationDecisionKey(userId), new Date().toISOString());
  } catch {
    // Non-critical. The app can still load isolated user data.
  }
}

export function copyLegacyDataToUser(userId: string, email?: string) {
  if (!hasLegacyData()) return;

  const legacySettings = readJson<UserSettings>(LEGACY_STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS);
  const legacyProfile = readJson<UserProfile>(
    LEGACY_STORAGE_KEYS.PROFILE,
    createDefaultProfile(userId, email)
  );
  const legacyStats = normalizeUserStats(readJson<unknown>(LEGACY_STORAGE_KEYS.STATS, DEFAULT_STATS));
  const legacyLoveCounter = normalizeLoveCounterData(
    readJson<unknown>(LEGACY_STORAGE_KEYS.LOVE_COUNTER, DEFAULT_LOVE_COUNTER),
    DEFAULT_LOVE_COUNTER
  );

  saveSettings(legacySettings, userId);
  saveProfile({ ...legacyProfile, userId, email: email || legacyProfile.email }, userId);
  saveStats(legacyStats, userId);
  saveLoveCounter(legacyLoveCounter, userId);
  markLegacyMigrationDecision(userId);
}

export function migrateLegacyDataToGuestIfNeeded(guestUserId: string) {
  try {
    if (localStorage.getItem(GUEST_LEGACY_MIGRATION_KEY) !== null) return;

    if (hasLegacyData() && !hasUserScopedData(guestUserId)) {
      copyLegacyDataToUser(guestUserId);
    }

    localStorage.setItem(GUEST_LEGACY_MIGRATION_KEY, new Date().toISOString());
  } catch {
    // Keep going with scoped defaults if localStorage cannot be read.
  }
}

export function loadSettings(userId: string): UserSettings {
  return readJson<UserSettings>(getUserStorageKey(userId, USER_DATA_KEYS.SETTINGS), DEFAULT_SETTINGS);
}

export function saveSettings(settings: UserSettings, userId: string) {
  const updatedAt = new Date().toISOString();
  writeJson(getUserStorageKey(userId, USER_DATA_KEYS.SETTINGS), settings);
  setSectionUpdatedAt(userId, 'SETTINGS_UPDATED_AT', updatedAt);
  setLocalUpdatedAt(userId, updatedAt);
}

export function loadProfile(userId: string, email?: string, displayName?: string): UserProfile {
  const fallback = createDefaultProfile(userId, email, displayName);
  const profile = readJson<UserProfile>(getUserStorageKey(userId, USER_DATA_KEYS.PROFILE), fallback);
  return { ...fallback, ...profile, userId, email: email || profile.email };
}

export function saveProfile(profile: UserProfile, userId: string) {
  const updatedAt = new Date().toISOString();
  writeJson(getUserStorageKey(userId, USER_DATA_KEYS.PROFILE), { ...profile, userId });
  setSectionUpdatedAt(userId, 'PROFILE_UPDATED_AT', updatedAt);
  setLocalUpdatedAt(userId, updatedAt);
}

export function loadStats(userId: string): UserStats {
  return normalizeUserStats(
    readJson<unknown>(getUserStorageKey(userId, USER_DATA_KEYS.STATS), DEFAULT_STATS)
  );
}

export function saveStats(stats: UserStats, userId: string) {
  const updatedAt = new Date().toISOString();
  writeJson(getUserStorageKey(userId, USER_DATA_KEYS.STATS), stats);
  setSectionUpdatedAt(userId, 'STATS_UPDATED_AT', updatedAt);
  setLocalUpdatedAt(userId, updatedAt);
}

export function appendHistoryEvent(
  stats: UserStats,
  questionId: string,
  type: HistoryEvent['type'],
  userId: string
): UserStats {
  const newEvent = createHistoryEvent(questionId, type);
  const newStats = applyHistoryEvent(stats, newEvent);
  saveStats(newStats, userId);
  return newStats;
}

export function createHistoryEvent(
  questionId: string,
  type: HistoryEvent['type']
): HistoryEvent {
  return {
    id: 'evt_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
    questionId,
    type,
    timestamp: new Date().toISOString(),
  };
}

export function applyHistoryEvent(stats: UserStats, event: HistoryEvent): UserStats {
  const updatedHistory = [event, ...stats.history.filter(item => item.id !== event.id)].slice(0, 200);

  let updatedAnswered = [...stats.answeredIds];
  let updatedSkipped = [...stats.skippedIds];
  let updatedFavorite = [...stats.favoriteIds];
  let updatedViewed = [...stats.viewedIds];

  if (!updatedViewed.includes(event.questionId)) {
    updatedViewed.push(event.questionId);
  }

  if (event.type === 'answered') {
    if (!updatedAnswered.includes(event.questionId)) updatedAnswered.push(event.questionId);
    updatedSkipped = updatedSkipped.filter(id => id !== event.questionId);
  } else if (event.type === 'skipped') {
    if (!updatedSkipped.includes(event.questionId)) updatedSkipped.push(event.questionId);
    updatedAnswered = updatedAnswered.filter(id => id !== event.questionId);
  } else if (event.type === 'favorite_added') {
    if (!updatedFavorite.includes(event.questionId)) updatedFavorite.push(event.questionId);
  } else if (event.type === 'favorite_removed') {
    updatedFavorite = updatedFavorite.filter(id => id !== event.questionId);
  }

  return {
    answeredIds: updatedAnswered,
    skippedIds: updatedSkipped,
    favoriteIds: updatedFavorite,
    viewedIds: updatedViewed,
    history: updatedHistory,
  };
}

export function removeHistoryEvents(stats: UserStats, eventIds: string[]): UserStats {
  const eventIdSet = new Set(eventIds);
  const itemsToDelete = stats.history.filter(event => eventIdSet.has(event.id));
  if (itemsToDelete.length === 0) return stats;

  const nextHistory = stats.history.filter(event => !eventIdSet.has(event.id));
  const progressQuestionIds = new Set(
    itemsToDelete
      .filter(event => event.type === 'answered' || event.type === 'skipped')
      .map(event => event.questionId)
  );
  const viewedQuestionIds = new Set(
    itemsToDelete
      .filter(event => event.type === 'viewed')
      .map(event => event.questionId)
  );

  const nextAnswered = stats.answeredIds.filter(id => !progressQuestionIds.has(id));
  const nextSkipped = stats.skippedIds.filter(id => !progressQuestionIds.has(id));
  const nextViewed = stats.viewedIds.filter(id => !viewedQuestionIds.has(id));

  progressQuestionIds.forEach(questionId => {
    const latestProgressEvent = nextHistory
      .filter(event => (
        event.questionId === questionId
        && (event.type === 'answered' || event.type === 'skipped')
      ))
      .sort(
        (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      )[0];

    if (latestProgressEvent?.type === 'answered') {
      nextAnswered.push(questionId);
    } else if (latestProgressEvent?.type === 'skipped') {
      nextSkipped.push(questionId);
    }
  });

  viewedQuestionIds.forEach(questionId => {
    if (nextHistory.some(event => event.questionId === questionId)) {
      nextViewed.push(questionId);
    }
  });

  return {
    ...stats,
    answeredIds: [...new Set(nextAnswered)],
    skippedIds: [...new Set(nextSkipped)],
    favoriteIds: stats.favoriteIds,
    viewedIds: [...new Set(nextViewed)],
    history: nextHistory,
  };
}

export function loadLoveCounter(userId: string): LoveCounterData {
  const stored = readJson<unknown>(getUserStorageKey(userId, USER_DATA_KEYS.LOVE_COUNTER), DEFAULT_LOVE_COUNTER);
  return normalizeLoveCounterData(stored, DEFAULT_LOVE_COUNTER);
}

export function saveLoveCounter(data: LoveCounterData, userId: string) {
  const updatedAt = new Date().toISOString();
  writeJson(getUserStorageKey(userId, USER_DATA_KEYS.LOVE_COUNTER), data);
  setLoveCounterUpdatedAt(userId, updatedAt);
  setLocalUpdatedAt(userId, updatedAt);
}

export function loadUserDataSnapshot(userId: string, email?: string, displayName?: string): UserDataSnapshot {
  const updatedAt = getLocalUpdatedAt(userId) || new Date(0).toISOString();
  const epoch = new Date(0).toISOString();
  return {
    settings: loadSettings(userId),
    profile: loadProfile(userId, email, displayName),
    stats: loadStats(userId),
    loveCounter: loadLoveCounter(userId),
    settingsUpdatedAt: getSectionUpdatedAt(userId, 'SETTINGS_UPDATED_AT')
      || (hasAnyKey([getUserStorageKey(userId, USER_DATA_KEYS.SETTINGS)]) ? updatedAt : epoch),
    profileUpdatedAt: getSectionUpdatedAt(userId, 'PROFILE_UPDATED_AT')
      || (hasAnyKey([getUserStorageKey(userId, USER_DATA_KEYS.PROFILE)]) ? updatedAt : epoch),
    statsUpdatedAt: getSectionUpdatedAt(userId, 'STATS_UPDATED_AT')
      || (hasAnyKey([getUserStorageKey(userId, USER_DATA_KEYS.STATS)]) ? updatedAt : epoch),
    loveCounterUpdatedAt: getLoveCounterUpdatedAt(userId) || (hasLoveCounterData(userId) ? updatedAt : epoch),
    updatedAt,
  };
}

export function saveUserDataSnapshot(
  userId: string,
  snapshot: Omit<UserDataSnapshot, 'updatedAt'> & { updatedAt?: string },
  sections: readonly (keyof Pick<UserDataSnapshot, 'settings' | 'profile' | 'stats' | 'loveCounter'>)[] = ['settings', 'profile', 'stats', 'loveCounter'],
) {
  const updatedAt = snapshot.updatedAt || new Date().toISOString();
  const settingsUpdatedAt = snapshot.settingsUpdatedAt || updatedAt;
  const profileUpdatedAt = snapshot.profileUpdatedAt || updatedAt;
  const statsUpdatedAt = snapshot.statsUpdatedAt || updatedAt;
  const loveCounterUpdatedAt = snapshot.loveCounterUpdatedAt || updatedAt;
  if (sections.includes('settings')) {
    writeJson(getUserStorageKey(userId, USER_DATA_KEYS.SETTINGS), snapshot.settings);
    setSectionUpdatedAt(userId, 'SETTINGS_UPDATED_AT', settingsUpdatedAt);
  }
  if (sections.includes('profile')) {
    writeJson(getUserStorageKey(userId, USER_DATA_KEYS.PROFILE), { ...snapshot.profile, userId });
    setSectionUpdatedAt(userId, 'PROFILE_UPDATED_AT', profileUpdatedAt);
  }
  if (sections.includes('stats')) {
    writeJson(getUserStorageKey(userId, USER_DATA_KEYS.STATS), snapshot.stats);
    setSectionUpdatedAt(userId, 'STATS_UPDATED_AT', statsUpdatedAt);
  }
  if (sections.includes('loveCounter')) {
    writeJson(getUserStorageKey(userId, USER_DATA_KEYS.LOVE_COUNTER), snapshot.loveCounter);
    setLoveCounterUpdatedAt(userId, loveCounterUpdatedAt);
  }
  const previousUpdatedAt = getLocalUpdatedAt(userId);
  if (!previousUpdatedAt || !(Date.parse(previousUpdatedAt) > Date.parse(updatedAt))) setLocalUpdatedAt(userId, updatedAt);
}

export function saveConfirmedLocalProfile(userId: string, profile: UserProfile, updatedAt: string) {
  // The queued mutation is the recovery record if any of these writes fails.
  localStorage.setItem(getUserStorageKey(userId, USER_DATA_KEYS.PROFILE), JSON.stringify({ ...profile, userId }));
  localStorage.setItem(getSectionUpdatedAtKey(userId, 'PROFILE_UPDATED_AT'), updatedAt);
  const previous = getLocalUpdatedAt(userId);
  if (!previous || Date.parse(updatedAt) > Date.parse(previous)) {
    localStorage.setItem(getLocalUpdatedAtKey(userId), updatedAt);
  }
}

export function resetAllData(userId: string) {
  removeKey(getUserStorageKey(userId, USER_DATA_KEYS.SETTINGS));
  removeKey(getUserStorageKey(userId, USER_DATA_KEYS.PROFILE));
  removeKey(getUserStorageKey(userId, USER_DATA_KEYS.STATS));
  removeKey(getUserStorageKey(userId, USER_DATA_KEYS.LOVE_COUNTER));
  removeKey(getSectionUpdatedAtKey(userId, 'SETTINGS_UPDATED_AT'));
  removeKey(getSectionUpdatedAtKey(userId, 'PROFILE_UPDATED_AT'));
  removeKey(getSectionUpdatedAtKey(userId, 'STATS_UPDATED_AT'));
  removeKey(getLoveCounterUpdatedAtKey(userId));
  removeKey(getLocalUpdatedAtKey(userId));
}
