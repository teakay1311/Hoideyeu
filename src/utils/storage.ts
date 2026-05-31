/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { UserSettings, UserProfile, UserStats, HistoryEvent, LoveCounterData } from '../types';

const STORAGE_KEYS = {
  SETTINGS: 'hoideyeu_settings',
  PROFILE: 'hoideyeu_profile',
  STATS: 'hoideyeu_stats',
  LOVE_COUNTER: 'hoideyeu_love_counter',
};

export const DEFAULT_SETTINGS: UserSettings = {
  theme: 'light',
  soundEnabled: true,
  vibrationEnabled: true,
  notificationEnabled: false,
  dailyReminderTime: '20:00',
  language: 'vi',
  syncEnabled: false, // Turned off by default now that we removed custom logins
};

export const DEFAULT_PROFILE: UserProfile = {
  userId: 'guest_' + Math.random().toString(36).substr(2, 9),
  name: 'Người Thương',
  avatar: '💖',
  createdAt: new Date().toISOString(),
};

export const DEFAULT_LOVE_COUNTER: LoveCounterData = {
  partnerAName: 'Cậu',
  partnerBName: 'Tớ',
  partnerAAvatar: '🧸',
  partnerBAvatar: '🦢',
  partnerABirthday: '2000-01-01',
  partnerBBirthday: '2000-01-01',
  startDate: '2025-01-01',
};

export const DEFAULT_STATS: UserStats = {
  answeredIds: [],
  skippedIds: [],
  favoriteIds: [],
  viewedIds: [],
  history: [],
};

export function loadSettings(): UserSettings {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    return data ? { ...DEFAULT_SETTINGS, ...JSON.parse(data) } : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: UserSettings) {
  try {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  } catch (e) {
    console.error('Failed to save settings:', e);
  }
}

export function loadProfile(): UserProfile {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.PROFILE);
    return data ? JSON.parse(data) : DEFAULT_PROFILE;
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveProfile(profile: UserProfile) {
  try {
    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
  } catch (e) {
    console.error('Failed to save profile:', e);
  }
}

export function loadStats(): UserStats {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.STATS);
    return data ? { ...DEFAULT_STATS, ...JSON.parse(data) } : DEFAULT_STATS;
  } catch {
    return DEFAULT_STATS;
  }
}

export function saveStats(stats: UserStats) {
  try {
    localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(stats));
  } catch (e) {
    console.error('Failed to save stats:', e);
  }
}

export function appendHistoryEvent(
  stats: UserStats,
  questionId: string,
  type: HistoryEvent['type']
): UserStats {
  const newEvent: HistoryEvent = {
    id: 'evt_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
    questionId,
    type,
    timestamp: new Date().toISOString(),
  };

  const updatedHistory = [newEvent, ...stats.history].slice(0, 200); // Preserve last 200 items

  let updatedAnswered = [...stats.answeredIds];
  let updatedSkipped = [...stats.skippedIds];
  let updatedFavorite = [...stats.favoriteIds];
  let updatedViewed = [...stats.viewedIds];

  if (!updatedViewed.includes(questionId)) {
    updatedViewed.push(questionId);
  }

  if (type === 'answered') {
    if (!updatedAnswered.includes(questionId)) updatedAnswered.push(questionId);
    updatedSkipped = updatedSkipped.filter(id => id !== questionId);
  } else if (type === 'skipped') {
    if (!updatedSkipped.includes(questionId)) updatedSkipped.push(questionId);
    updatedAnswered = updatedAnswered.filter(id => id !== questionId);
  } else if (type === 'favorite_added') {
    if (!updatedFavorite.includes(questionId)) updatedFavorite.push(questionId);
  } else if (type === 'favorite_removed') {
    updatedFavorite = updatedFavorite.filter(id => id !== questionId);
  } else if (type === 'viewed') {
    // Just viewed
  }

  const newStats: UserStats = {
    answeredIds: updatedAnswered,
    skippedIds: updatedSkipped,
    favoriteIds: updatedFavorite,
    viewedIds: updatedViewed,
    history: updatedHistory,
  };

  saveStats(newStats);
  return newStats;
}

export function loadLoveCounter(): LoveCounterData {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.LOVE_COUNTER);
    return data ? { ...DEFAULT_LOVE_COUNTER, ...JSON.parse(data) } : DEFAULT_LOVE_COUNTER;
  } catch {
    return DEFAULT_LOVE_COUNTER;
  }
}

export function saveLoveCounter(data: LoveCounterData) {
  try {
    localStorage.setItem(STORAGE_KEYS.LOVE_COUNTER, JSON.stringify(data));
  } catch (e) {
    console.error('Failed to save love counter:', e);
  }
}

export function resetAllData() {
  try {
    localStorage.removeItem(STORAGE_KEYS.SETTINGS);
    localStorage.removeItem(STORAGE_KEYS.PROFILE);
    localStorage.removeItem(STORAGE_KEYS.STATS);
    localStorage.removeItem(STORAGE_KEYS.LOVE_COUNTER);
  } catch (e) {
    console.error('Failed to reset:', e);
  }
}
