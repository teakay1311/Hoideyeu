/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy, useState, useEffect, useLayoutEffect, useRef } from 'react';
import { 
  Home, 
  CalendarDays,
  Heart, 
  BookMarked,
  History as HistoryIcon, 
  Settings as SettingsIcon
} from 'lucide-react';

import { StageId, LevelId, UserStats, UserProfile, UserSettings, Question, LoveCounterData } from './types';
import { 
  applyHistoryEvent,
  createHistoryEvent,
  resetAllData,
  DEFAULT_PROFILE,
  DEFAULT_SETTINGS,
  DEFAULT_STATS,
  DEFAULT_LOVE_COUNTER,
  copyLegacyDataToUser,
  createDefaultProfile,
  hasUserScopedData,
  isProfileStorageChange,
  loadUserDataSnapshot,
  markLegacyMigrationDecision,
  migrateLegacyDataToGuestIfNeeded,
  normalizeUserStats as normalizeImportedStats,
  removeHistoryEvents,
  saveUserDataSnapshot,
  saveConfirmedLocalProfile,
  shouldOfferLegacyMigration,
  UserDataSnapshot
} from './utils/storage';
import {
  AuthIdentity,
  clearRememberedAuthMode,
  createAuthenticatedIdentity,
  createGuestIdentity,
  rememberGuestMode
} from './utils/auth';
import { audioSynth } from './utils/audio';
import { TRANSLATIONS } from './utils/language';
import { restoreAccount, signOut } from './lib/backend';
import { readLocalTransfer } from './utils/localTransfer';
import { isDailyReminderTime } from './utils/reminderTime';
import {
  applyCloudMutation,
  initializeCloudSnapshot,
  loadCloudSnapshot,
  type VersionedCloudSnapshot,
} from './utils/cloudSync';
import {
  appendCloudMutation,
  createCloudMutation,
  createMutationId,
  isCloudStorageChange,
  loadCalendarSync,
  loadCloudMutationQueue,
  removeCloudMutation,
  replaceCloudMutationQueue,
  saveCalendarSync,
  withCloudStorageLock,
  type CloudMutationType,
  type CloudMutation,
} from './utils/cloudMutations';

// Screens
const HomeScreen = lazy(() => import('./components/HomeScreen'));
const QuestionScreen = lazy(() => import('./components/QuestionScreen'));
const FavoritesScreen = lazy(() => import('./components/FavoritesScreen'));
const HistoryScreen = lazy(() => import('./components/HistoryScreen'));
const SettingsScreen = lazy(() => import('./components/SettingsScreen'));
const LoveCounterScreen = lazy(() => import('./components/LoveCounterScreen'));
const CalendarScreen = lazy(() => import('./components/CalendarScreen'));
const ProfileModal = lazy(() => import('./components/ProfileModal'));
const AuthScreen = lazy(() => import('./components/AuthScreen'));
const LegacyMigrationModal = lazy(() => import('./components/LegacyMigrationModal'));

type ScreenId = 'home' | 'calendar' | 'game' | 'favorites' | 'history' | 'settings' | 'love_counter';
type AuthenticatedIdentity = Extract<AuthIdentity, { kind: 'authenticated' }>;
type ProfileRetry = { identity: AuthIdentity; changes: Partial<Pick<UserProfile, 'name' | 'avatar'>>; mutation: CloudMutation };
type CloudSyncMode = 'upload' | 'restore' | 'import' | 'manual';
type SyncState = {
  status: 'local_only' | 'syncing' | 'synced' | 'error';
  message?: string;
};
const INITIAL_SYNC_STATE: SyncState = { status: 'local_only' };
const EPOCH_ISO = new Date(0).toISOString();

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('home');
  const [authIdentity, setAuthIdentity] = useState<AuthIdentity | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [cloudSyncState, setCloudSyncState] = useState<SyncState>(INITIAL_SYNC_STATE);
  const [pendingLegacyMigration, setPendingLegacyMigration] = useState<AuthenticatedIdentity | null>(null);
  const [isLegacyMigrationWorking, setIsLegacyMigrationWorking] = useState(false);
  const isAuthScreenRequestedRef = useRef(false);
  const cloudMutationQueueRef = useRef<Promise<void>>(Promise.resolve());
  const profileWritesRef = useRef(new Set<Promise<void>>());
  const profileRetryRef = useRef<ProfileRetry | null>(null);
  const manualSyncRef = useRef<AuthenticatedIdentity | null>(null);
  const signingOutRef = useRef(false);
  const cloudSyncActivityRef = useRef<SyncState | null>(null);
  const mainScrollRef = useRef<HTMLElement>(null);
  const authIdentityRef = useRef<AuthIdentity | null>(null);
  
  // App primary states loaded from storage
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [settings, setSettings] = useState<UserSettings>(DEFAULT_SETTINGS);
  const [stats, setStats] = useState<UserStats>(DEFAULT_STATS);
  const [loveCounter, setLoveCounter] = useState<LoveCounterData>(DEFAULT_LOVE_COUNTER);
  const sectionUpdatedAtRef = useRef({
    settings: EPOCH_ISO,
    profile: EPOCH_ISO,
    stats: EPOCH_ISO,
    loveCounter: EPOCH_ISO,
  });
  const statsRef = useRef(stats);
  statsRef.current = stats;

  // Active playing stage configurations parameters
  const [activeGameParams, setActiveGameParams] = useState<{ stageId: StageId | 'all' | 'date_night'; level: LevelId | 'all'; initialQuestionId?: string; contextStage?: StageId | 'all' }>({
    stageId: 'moi_yeu',
    level: 'all'
  });

  // Modal open trigger
  const [profileOpening, setProfileOpening] = useState<{ identity: AuthIdentity; screen: ScreenId; retry: ProfileRetry | null } | null>(null);
  const isProfileModalOpen = Boolean(profileOpening && profileOpening.identity === authIdentity
    && profileOpening.screen === currentScreen && authIdentityRef.current === authIdentity);

  useEffect(() => {
    setProfileOpening(opening => opening && (opening.identity !== authIdentity || opening.screen !== currentScreen) ? null : opening);
  }, [authIdentity, currentScreen]);

  const lang = settings.language;
  const t = (key: keyof typeof TRANSLATIONS['vi']) => {
    return TRANSLATIONS[lang][key] || TRANSLATIONS['vi'][key];
  };
  const storageUserId = authIdentity?.storageUserId;
  const changeAuthIdentity = (identity: AuthIdentity | null) => {
    // Each sign-in creates a fresh identity even when returning to the same account.
    authIdentityRef.current = identity;
    setProfileOpening(null);
    profileRetryRef.current = null;
    manualSyncRef.current = null;
    cloudMutationQueueRef.current = Promise.resolve();
    const authenticated = identity?.kind === 'authenticated';
    cloudSyncActivityRef.current = authenticated ? { status: 'syncing' } : null;
    setCloudSyncState(authenticated ? { status: 'syncing' } : INITIAL_SYNC_STATE);
    setAuthIdentity(identity);
    setIsLegacyMigrationWorking(false);
  };

  const applyDataSnapshot = (snapshot: UserDataSnapshot) => {
    setProfile(snapshot.profile);
    setSettings(snapshot.settings);
    statsRef.current = snapshot.stats;
    setStats(snapshot.stats);
    setLoveCounter(snapshot.loveCounter);
    sectionUpdatedAtRef.current = {
      settings: snapshot.settingsUpdatedAt || snapshot.updatedAt || EPOCH_ISO,
      profile: snapshot.profileUpdatedAt || snapshot.updatedAt || EPOCH_ISO,
      stats: snapshot.statsUpdatedAt || snapshot.updatedAt || EPOCH_ISO,
      loveCounter: snapshot.loveCounterUpdatedAt || snapshot.updatedAt || EPOCH_ISO,
    };
    audioSynth.setMute(!snapshot.settings.soundEnabled);
  };

  const buildSnapshot = (overrides: Partial<Omit<UserDataSnapshot, 'updatedAt'>> = {}): UserDataSnapshot => {
    const now = new Date().toISOString();
    const hasSettingsOverride = Object.prototype.hasOwnProperty.call(overrides, 'settings');
    const hasProfileOverride = Object.prototype.hasOwnProperty.call(overrides, 'profile');
    const hasStatsOverride = Object.prototype.hasOwnProperty.call(overrides, 'stats');
    const hasLoveCounterOverride = Object.prototype.hasOwnProperty.call(overrides, 'loveCounter');

    return {
      settings: overrides.settings || settings,
      profile: overrides.profile || profile,
      stats: overrides.stats || stats,
      loveCounter: overrides.loveCounter || loveCounter,
      settingsUpdatedAt: hasSettingsOverride
        ? overrides.settingsUpdatedAt || now
        : overrides.settingsUpdatedAt || sectionUpdatedAtRef.current.settings,
      profileUpdatedAt: hasProfileOverride
        ? overrides.profileUpdatedAt || now
        : overrides.profileUpdatedAt || sectionUpdatedAtRef.current.profile,
      statsUpdatedAt: hasStatsOverride
        ? overrides.statsUpdatedAt || now
        : overrides.statsUpdatedAt || sectionUpdatedAtRef.current.stats,
      loveCounterUpdatedAt: hasLoveCounterOverride
        ? now
        : overrides.loveCounterUpdatedAt || sectionUpdatedAtRef.current.loveCounter,
      updatedAt: now,
    };
  };

  const getSnapshotTime = (dateValue?: string) => {
    const timestamp = new Date(dateValue || EPOCH_ISO).getTime();
    return Number.isFinite(timestamp) ? timestamp : 0;
  };

  const enqueueCloudOperation = <T,>(operation: () => Promise<T>): Promise<T> => {
    const result = cloudMutationQueueRef.current.then(operation, operation);
    cloudMutationQueueRef.current = result.then(
      () => undefined,
      () => undefined
    );
    return result;
  };

  const editCloudStorage = <T,>(identity: AuthenticatedIdentity, edit: () => T) =>
    withCloudStorageLock(identity.storageUserId, () => authIdentityRef.current === identity ? edit() : undefined);

  const reconcileProfileWrite = (identity: AuthIdentity, confirmed?: UserDataSnapshot, retry = profileRetryRef.current) => {
    if (!retry || profileRetryRef.current !== retry || retry.identity !== identity || authIdentityRef.current !== identity) return;
    const local = loadUserDataSnapshot(identity.storageUserId,
      identity.kind === 'authenticated' ? identity.email : undefined,
      identity.kind === 'authenticated' ? identity.displayName : undefined);
    const matches = (profile: UserProfile, stamp: string) =>
      getSnapshotTime(stamp) >= getSnapshotTime(String(retry.mutation.payload.profileUpdatedAt))
      && getSnapshotTime(stamp) === getSnapshotTime(local.profileUpdatedAt)
      && profile.name === local.profile.name && profile.avatar === local.profile.avatar;
    const queued = loadCloudMutationQueue(identity.storageUserId).some(mutation =>
      mutation.type === 'replace_profile' && matches(mutation.payload.profile as UserProfile, String(mutation.payload.profileUpdatedAt)));
    if (queued || (confirmed && matches(confirmed.profile, confirmed.profileUpdatedAt))) {
      profileRetryRef.current = null;
      setProfileOpening(opening => opening?.identity === identity && opening.retry === retry ? { ...opening, retry: null } : opening);
    }
  };

  const resolveProfileRetry = async (identity: AuthIdentity) => {
    const retry = profileRetryRef.current;
    if (!retry || retry.identity !== identity) return;
    if (identity.kind === 'guest') {
      reconcileProfileWrite(identity, undefined, retry);
      return;
    }
    await editCloudStorage(identity, () => reconcileProfileWrite(identity, undefined, retry));
    if (profileRetryRef.current === retry && authIdentityRef.current === identity) {
      const confirmed = await loadCloudSnapshot(identity);
      if (confirmed.ok && confirmed.data) {
        await editCloudStorage(identity, () => reconcileProfileWrite(identity, confirmed.data.snapshot, retry));
      }
    }
  };

  const openProfile = () => {
    const identity = authIdentityRef.current;
    if (!identity || signingOutRef.current) return;
    const retry = profileRetryRef.current?.identity === identity ? profileRetryRef.current : null;
    setProfileOpening({ identity, screen: currentScreen, retry });
    // Opening a local draft must never wait for cloud reconciliation.
    if (retry) {
      void resolveProfileRetry(identity).catch(error => {
        if (identity.kind === 'authenticated' && authIdentityRef.current === identity && profileRetryRef.current === retry) {
          reportCloudSyncError(identity, error instanceof Error ? error.message : undefined);
        }
      });
    }
  };

  const refreshCloudSyncStatus = (identity: AuthenticatedIdentity) => {
    if (authIdentityRef.current !== identity) return;
    const pending = loadCloudMutationQueue(identity.storageUserId);
    const calendar = loadCalendarSync(identity.storageUserId);
    const activity = cloudSyncActivityRef.current;
    if (activity?.status === 'error') setCloudSyncState(activity);
    else if (calendar?.status === 'error') setCloudSyncState({ status: 'error', message: calendar.message });
    else setCloudSyncState({ status: activity || calendar || pending.length ? 'syncing' : 'synced' });
  };

  const reportCloudSyncError = (identity: AuthenticatedIdentity, message?: string) => {
    if (authIdentityRef.current !== identity) return;
    const error: SyncState = { status: 'error', message };
    cloudSyncActivityRef.current = error;
    setCloudSyncState(error);
  };

  const flushPendingCloudMutations = async (
    identity: AuthenticatedIdentity,
    mode: CloudSyncMode,
  ): Promise<VersionedCloudSnapshot | null> => {
    const userId = identity.storageUserId;
    const isCurrentSession = () => authIdentityRef.current === identity;
    return enqueueCloudOperation(async () => {
      if (!isCurrentSession()) return null;
      const retryAtStart = profileRetryRef.current;
      cloudSyncActivityRef.current = { status: 'syncing' };
      refreshCloudSyncStatus(identity);
      let latest: VersionedCloudSnapshot | null = null;

      if (mode === 'manual') {
        let loaded = await loadCloudSnapshot(identity);
        if (!isCurrentSession()) return null;
        if (loaded.ok && !loaded.data) {
          const local = loadUserDataSnapshot(identity.storageUserId, identity.email, identity.displayName);
          loaded = await initializeCloudSnapshot(identity, local);
          if (!isCurrentSession()) return null;
        }
        if (loaded.ok === false) {
          reportCloudSyncError(identity, loaded.message);
          return null;
        }
        latest = loaded.data;
      }

      const pending = await editCloudStorage(identity, () => loadCloudMutationQueue(userId));
      if (!pending || !isCurrentSession()) return null;

      for (const mutation of pending) {
        const stillPending = await editCloudStorage(identity, () => {
          if (!loadCloudMutationQueue(userId).some(item => item.id === mutation.id)) return false;
          if (mutation.type === 'replace_profile') {
            const stamp = String(mutation.payload.profileUpdatedAt);
            const local = loadUserDataSnapshot(userId, identity.email, identity.displayName);
            if (getSnapshotTime(stamp) >= getSnapshotTime(local.profileUpdatedAt)) {
              saveConfirmedLocalProfile(userId, mutation.payload.profile as UserProfile, stamp);
            }
          }
          return true;
        });
        if (!isCurrentSession()) return null;
        if (!stillPending) continue;
        const retryAtRequest = profileRetryRef.current;
        const result = await applyCloudMutation(identity, mutation);
        if (!isCurrentSession()) return null;
        if (result.ok === false) {
          const unconfirmed = await editCloudStorage(identity, () => loadCloudMutationQueue(userId).some(item => item.id === mutation.id));
          if (!isCurrentSession()) return null;
          if (unconfirmed) {
            reportCloudSyncError(identity, result.message);
            return null;
          }
          continue;
        }
        latest = result.data;
        await editCloudStorage(identity, () => {
          reconcileProfileWrite(identity, result.data.snapshot, retryAtRequest);
          if (!loadCloudMutationQueue(userId).some(item => item.id === mutation.id)) return;
          if (mutation.type === 'replace_profile' || mutation.type === 'reset_all') {
            saveCalendarSync(userId, { id: mutation.id, status: 'pending' });
          }
          removeCloudMutation(userId, mutation.id);
        });
        if (!isCurrentSession()) return null;
      }

      const shared = loadCalendarSync(userId);
      if (!latest && (mode !== 'upload' || (shared?.status === 'pending' && !shared.attemptId))) {
        const loaded = await loadCloudSnapshot(identity);
        if (!isCurrentSession()) return null;
        if (loaded.ok === false) {
          reportCloudSyncError(identity, loaded.message);
          return null;
        }
        latest = loaded.data;
      }

      const snapshot = latest?.snapshot;
      const attempt = await editCloudStorage(identity, () => {
        const pending = loadCloudMutationQueue(userId);
        if (mode !== 'upload' && snapshot && pending.length === 0) {
          const local = loadUserDataSnapshot(userId, identity.email, identity.displayName);
          const merged = { ...snapshot };
          for (const section of ['settings', 'profile', 'stats', 'loveCounter'] as const) {
            const key = `${section}UpdatedAt` as const;
            if (getSnapshotTime(local[key]) > getSnapshotTime(snapshot[key])) {
              Object.assign(merged, { [section]: local[section], [key]: local[key] });
            }
          }
          saveUserDataSnapshot(userId, merged);
          applyDataSnapshot(merged);
          reconcileProfileWrite(identity, snapshot, retryAtStart);
        }
        const calendar = loadCalendarSync(userId);
        if (mode === 'upload' && (calendar?.status !== 'pending' || calendar.attemptId)) return;
        const next = { id: calendar?.id ?? createMutationId(), attemptId: createMutationId(), status: 'pending' } as const;
        saveCalendarSync(userId, next);
        return next;
      });
      if (!isCurrentSession()) return null;
      cloudSyncActivityRef.current = null;
      refreshCloudSyncStatus(identity);

      if (attempt) {
        let failure: { message?: string } | undefined;
        try {
          if (!snapshot) throw new Error('Không thể đọc Hồ sơ cloud.');
          const { syncCalendarMemberProfile } = await import('./utils/calendarSync');
          if (!isCurrentSession()) return null;
          const result = await syncCalendarMemberProfile(identity, snapshot.profile);
          if (result.ok === false) failure = { message: result.message };
        } catch (error) {
          failure = { message: error instanceof Error ? error.message : undefined };
        }
        await editCloudStorage(identity, () => {
          const current = loadCalendarSync(userId);
          if (current?.id === attempt.id && current.attemptId === attempt.attemptId) {
            saveCalendarSync(userId, failure ? { id: attempt.id, status: 'error', message: failure.message } : null);
          }
        });
      }

      if (!isCurrentSession()) return null;
      refreshCloudSyncStatus(identity);
      return loadCloudMutationQueue(userId).length || loadCalendarSync(userId) ? null : latest;
    }).catch(error => {
      reportCloudSyncError(identity, error instanceof Error ? error.message : undefined);
      return null;
    });
  };

  const persistSnapshot = async (
    snapshot: UserDataSnapshot,
    mutationType: Exclude<CloudMutationType, 'reset_all'>,
    mutationPayload: Record<string, unknown>,
  ) => {
    const identity = authIdentityRef.current;
    if (!identity) return;
    const userId = identity.storageUserId;
    const section = mutationType === 'replace_settings' ? 'settings'
      : mutationType === 'replace_profile' ? 'profile'
      : mutationType === 'replace_love_counter' ? 'loveCounter' : 'stats';
    const write = () => {
      const key = `${section}UpdatedAt` as const;
      const local = loadUserDataSnapshot(userId, identity.email, identity.displayName);
      const updatedAt = new Date(Math.max(getSnapshotTime(snapshot[key]), getSnapshotTime(local[key]) + 1)).toISOString();
      sectionUpdatedAtRef.current[section] = updatedAt;
      saveUserDataSnapshot(userId, { ...snapshot, [key]: updatedAt, updatedAt }, [section]);
      if (section === 'profile') setProfile(snapshot.profile);
      if (identity.kind === 'authenticated') {
        const payload = section === 'stats' ? mutationPayload : { ...mutationPayload, [key]: updatedAt };
        appendCloudMutation(userId, createCloudMutation(mutationType, payload));
      }
      return true;
    };
    if (identity.kind === 'guest') {
      write();
      setCloudSyncState({ status: 'local_only' });
      return;
    }
    try {
      cloudSyncActivityRef.current = { status: 'syncing' };
      refreshCloudSyncStatus(identity);
      const saved = await editCloudStorage(identity, write);
      if (saved) void flushPendingCloudMutations(identity, 'upload');
    } catch (error) {
      reportCloudSyncError(identity, error instanceof Error ? error.message : undefined);
    }
  };

  const queueSnapshotSections = (
    identity: AuthenticatedIdentity,
    snapshot: UserDataSnapshot,
    includeStats = false
  ) => {
    const mutations = [
      createCloudMutation('replace_settings', {
        settings: snapshot.settings,
        settingsUpdatedAt: snapshot.settingsUpdatedAt,
      }),
      createCloudMutation('replace_profile', {
        profile: snapshot.profile,
        profileUpdatedAt: snapshot.profileUpdatedAt,
      }),
      createCloudMutation('replace_love_counter', {
        loveCounter: snapshot.loveCounter,
        loveCounterUpdatedAt: snapshot.loveCounterUpdatedAt,
      }),
    ];
    if (includeStats) {
      mutations.push(createCloudMutation('replace_stats', {
        stats: snapshot.stats,
        statsUpdatedAt: snapshot.statsUpdatedAt,
      }));
    }
    mutations.forEach(mutation => appendCloudMutation(identity.storageUserId, mutation));
  };

  useEffect(() => {
    let cancelled = false;
    void restoreAccount().then(account => {
      if (cancelled) return;
      if (account) {
        clearRememberedAuthMode();
        changeAuthIdentity(createAuthenticatedIdentity(account));
      } else {
        rememberGuestMode();
        changeAuthIdentity(createGuestIdentity());
      }
      setIsAuthLoading(false);
    });
    return () => { cancelled = true; };
  }, []);

  // 1b. Load LocalStorage data from the active user namespace and cloud when signed in.
  useEffect(() => {
    if (!authIdentity) return;

    let cancelled = false;
    const isCurrentSession = () => !cancelled && authIdentityRef.current === authIdentity;
    const onStorageChange = (event: StorageEvent) => {
      if (authIdentity.kind !== 'authenticated' || !isCurrentSession()) return;
      const userId = authIdentity.storageUserId;
      const profileChanged = isProfileStorageChange(userId, event.key);
      if (!profileChanged && !isCloudStorageChange(userId, event.key)) return;
      void editCloudStorage(authIdentity, () => {
        if (profileChanged) {
          const snapshot = loadUserDataSnapshot(userId, authIdentity.email, authIdentity.displayName);
          sectionUpdatedAtRef.current.profile = snapshot.profileUpdatedAt;
          setProfile(snapshot.profile);
        }
        refreshCloudSyncStatus(authIdentity);
      }).catch(error => reportCloudSyncError(authIdentity, error instanceof Error ? error.message : undefined));
    };
    window.addEventListener('storage', onStorageChange);

    const loadActiveUserData = async () => {
      setCurrentScreen('home');
      setProfileOpening(null);
      if (authIdentity.kind === 'guest') {
        migrateLegacyDataToGuestIfNeeded(authIdentity.storageUserId);
        const localSnapshot = loadUserDataSnapshot(authIdentity.storageUserId);
        if (!isCurrentSession()) return;
        applyDataSnapshot(localSnapshot);
        setCloudSyncState({ status: 'local_only' });
      } else {
        const localSnapshot = loadUserDataSnapshot(
          authIdentity.storageUserId,
          authIdentity.email,
          authIdentity.displayName
        );
        const shouldPromptLegacyMigration = shouldOfferLegacyMigration(authIdentity.storageUserId);

        if (shouldPromptLegacyMigration) {
          setPendingLegacyMigration(authIdentity);
        } else {
          setPendingLegacyMigration(null);
        }

        applyDataSnapshot(localSnapshot);
        refreshCloudSyncStatus(authIdentity);

        const cloudResult = await loadCloudSnapshot(authIdentity);
        if (!isCurrentSession()) return;

        if (cloudResult.ok === false) {
          reportCloudSyncError(authIdentity, cloudResult.message);
          return;
        }

        const cloudRecord = cloudResult.data;
        if (cloudRecord) {
          await editCloudStorage(authIdentity, () => {
            const userId = authIdentity.storageUserId;
            if (!hasUserScopedData(userId) || loadCloudMutationQueue(userId).length) return;
            const local = loadUserDataSnapshot(userId, authIdentity.email, authIdentity.displayName);
            const newer = (section: 'settings' | 'profile' | 'stats' | 'loveCounter') => {
              const key = `${section}UpdatedAt` as const;
              return getSnapshotTime(local[key]) > getSnapshotTime(cloudRecord.snapshot[key]);
            };
            if (newer('settings') || newer('profile') || newer('stats') || newer('loveCounter')) {
              queueSnapshotSections(authIdentity, local, newer('stats'));
            }
          });
          if (!isCurrentSession()) return;

          await flushPendingCloudMutations(authIdentity, 'restore');
        } else {
          const current = loadUserDataSnapshot(authIdentity.storageUserId, authIdentity.email, authIdentity.displayName);
          const snapshotToUpload = current.updatedAt === EPOCH_ISO
            ? { ...current, updatedAt: new Date().toISOString() }
            : current;
          const saveResult = await initializeCloudSnapshot(authIdentity, snapshotToUpload);
          if (!isCurrentSession()) return;
          if (saveResult.ok === false) {
            reportCloudSyncError(authIdentity, saveResult.message);
          } else {
            await flushPendingCloudMutations(authIdentity, 'restore');
          }
        }
      }
    };

    void loadActiveUserData().catch(error => {
      if (authIdentity.kind === 'authenticated') reportCloudSyncError(authIdentity, error instanceof Error ? error.message : undefined);
    });
    return () => {
      cancelled = true;
      window.removeEventListener('storage', onStorageChange);
    };
  }, [authIdentity]);

  // 2. Dark Mode HTML class attachment
  useEffect(() => {
    const root = window.document.documentElement;
    const applyTheme = (t: 'light' | 'dark') => {
      if (t === 'dark') {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    };

    if (settings.theme === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      applyTheme(mediaQuery.matches ? 'dark' : 'light');

      const listener = (e: MediaQueryListEvent) => {
        applyTheme(e.matches ? 'dark' : 'light');
      };
      mediaQuery.addEventListener('change', listener);
      return () => mediaQuery.removeEventListener('change', listener);
    } else {
      applyTheme(settings.theme);
    }
  }, [settings.theme]);

  useEffect(() => {
    window.document.documentElement.lang = settings.language;
  }, [settings.language]);

  // 2b. Daily reminder while the app is open and browser permission is granted.
  useEffect(() => {
    if (!settings.notificationEnabled) return;
    if (typeof window === 'undefined' || !('Notification' in window)) return;
    if (Notification.permission !== 'granted') return;

    if (!isDailyReminderTime(settings.dailyReminderTime)) return;
    const [hourValue, minuteValue] = settings.dailyReminderTime.split(':').map(Number);

    let timerId: number | undefined;
    const scheduleNextReminder = () => {
      const now = new Date();
      const nextReminder = new Date(now);
      nextReminder.setHours(hourValue, minuteValue, 0, 0);
      if (nextReminder.getTime() <= now.getTime()) {
        nextReminder.setDate(nextReminder.getDate() + 1);
      }

      timerId = window.setTimeout(() => {
        try {
          if (Notification.permission === 'granted') {
            new Notification(lang === 'en' ? 'Time to reconnect' : 'Đến giờ kết nối', {
              body: lang === 'en'
                ? 'Open Ask to Love and share one question together.'
                : 'Mở Hỏi Để Yêu và cùng chia sẻ một câu hỏi nhé.',
            });
          }
        } catch (error) {
          console.warn('Failed to show reminder notification:', error);
        }
        scheduleNextReminder();
      }, nextReminder.getTime() - now.getTime());
    };

    scheduleNextReminder();
    return () => {
      if (timerId !== undefined) {
        window.clearTimeout(timerId);
      }
    };
  }, [settings.notificationEnabled, settings.dailyReminderTime, lang]);

  // 3. Status updates callback
  const handleUpdateStats = (
    questionId: string,
    type: 'answered' | 'skipped' | 'favorite_added' | 'favorite_removed' | 'viewed'
  ) => {
    if (!storageUserId) return;
    const event = createHistoryEvent(questionId, type);
    const updated = applyHistoryEvent(statsRef.current, event);
    statsRef.current = updated;
    setStats(updated);
    persistSnapshot(buildSnapshot({ stats: updated }), 'stats_event', { event });
  };

  const handleResetFilteredHistory = (questionIds: string[]) => {
    if (!storageUserId) return;
    const previous = statsRef.current;
    const questionIdSet = new Set(questionIds);
    const newStats: UserStats = {
      ...previous,
      answeredIds: previous.answeredIds.filter(id => !questionIdSet.has(id)),
      skippedIds: previous.skippedIds.filter(id => !questionIdSet.has(id)),
      history: previous.history.filter(evt => (
        !questionIdSet.has(evt.questionId) ||
        (evt.type !== 'answered' && evt.type !== 'skipped')
      ))
    };

    statsRef.current = newStats;
    setStats(newStats);
    persistSnapshot(
      buildSnapshot({ stats: newStats }),
      'reset_question_progress',
      { questionIds }
    );
  };

  const handleDeleteEvents = (eventIds: string[]) => {
    if (!storageUserId) return;
    const nextStats = removeHistoryEvents(statsRef.current, eventIds);
    statsRef.current = nextStats;
    setStats(nextStats);
    persistSnapshot(
      buildSnapshot({ stats: nextStats }),
      'delete_history_events',
      { eventIds }
    );
  };

  const handleClearHistory = () => {
    if (!storageUserId) return;
    const cleared: UserStats = {
      ...statsRef.current,
      answeredIds: [],
      skippedIds: [],
      viewedIds: [],
      history: []
    };
    statsRef.current = cleared;
    setStats(cleared);
    persistSnapshot(buildSnapshot({ stats: cleared }), 'clear_history', {});
  };

  const handleResetAllData = async () => {
    const identity = authIdentityRef.current;
    if (!identity) return;
    const userId = identity.storageUserId;
    const resetProfile = createDefaultProfile(
      userId, identity.email, identity.displayName
    );
    const resetAt = new Date().toISOString();
    const resetSnapshot: UserDataSnapshot = {
      profile: resetProfile,
      settings: DEFAULT_SETTINGS,
      stats: DEFAULT_STATS,
      loveCounter: DEFAULT_LOVE_COUNTER,
      settingsUpdatedAt: resetAt,
      profileUpdatedAt: resetAt,
      statsUpdatedAt: resetAt,
      loveCounterUpdatedAt: resetAt,
      updatedAt: resetAt,
    };
    const write = () => {
      resetAllData(userId);
      saveUserDataSnapshot(userId, resetSnapshot);
      if (identity.kind === 'authenticated') {
        const resetMutation = createCloudMutation('reset_all', { snapshot: resetSnapshot });
        replaceCloudMutationQueue(userId, [resetMutation]);
      }
      applyDataSnapshot(resetSnapshot);
      setCurrentScreen('home');
      return true;
    };
    if (identity.kind === 'authenticated') {
      try {
        if (await editCloudStorage(identity, write)) void flushPendingCloudMutations(identity, 'upload');
      } catch (error) {
        reportCloudSyncError(identity, error instanceof Error ? error.message : undefined);
      }
    } else {
      write();
      setCloudSyncState({ status: 'local_only' });
    }
  };

  const handleSaveProfile = (changes: Partial<Pick<UserProfile, 'name' | 'avatar'>>): Promise<void> => {
    const identity = authIdentityRef.current;
    if (!identity || signingOutRef.current) return Promise.reject(new Error('Phiên đăng nhập đã thay đổi.'));
    const write = () => {
      const userId = identity.storageUserId;
      const local = loadUserDataSnapshot(userId, identity.email, identity.displayName);
      const retry = profileRetryRef.current;
      const sameRetry = retry?.identity === identity && JSON.stringify(retry.changes) === JSON.stringify(changes);
      const stamp = new Date(Math.max(Date.now(), getSnapshotTime(local.profileUpdatedAt) + 1)).toISOString();
      const mutation = sameRetry ? retry.mutation : createCloudMutation('replace_profile', {
        profile: { ...local.profile, ...changes, userId }, profileUpdatedAt: stamp,
      });
      profileRetryRef.current = { identity, changes, mutation };
      if (identity.kind === 'authenticated') {
        appendCloudMutation(userId, mutation);
      }
      const updatedAt = String(mutation.payload.profileUpdatedAt);
      if (getSnapshotTime(updatedAt) >= getSnapshotTime(local.profileUpdatedAt)) {
        saveConfirmedLocalProfile(userId, mutation.payload.profile as UserProfile, updatedAt);
      }
      if (authIdentityRef.current === identity) {
        const saved = loadUserDataSnapshot(userId, identity.email, identity.displayName);
        sectionUpdatedAtRef.current.profile = saved.profileUpdatedAt;
        setProfile(saved.profile);
      }
      profileRetryRef.current = null;
    };
    const result = (identity.kind === 'authenticated'
      ? withCloudStorageLock(identity.storageUserId, write)
      : Promise.resolve().then(write)).then(() => {
      if (identity.kind === 'authenticated' && authIdentityRef.current === identity) {
        void flushPendingCloudMutations(identity, 'upload');
      }
    }).catch(error => {
      if (identity.kind === 'authenticated') reportCloudSyncError(identity, 'Chưa lưu được Hồ sơ. Vui lòng thử lại.');
      throw error;
    });
    profileWritesRef.current.add(result);
    void result.finally(() => profileWritesRef.current.delete(result)).catch(() => {});
    return result;
  };

  const handleSaveSettings = (newSettings: UserSettings) => {
    if (!storageUserId) return;
    const nextSnapshot = buildSnapshot({ settings: newSettings });
    setSettings(newSettings);
    persistSnapshot(nextSnapshot, 'replace_settings', {
      settings: newSettings,
      settingsUpdatedAt: nextSnapshot.settingsUpdatedAt,
    });
  };

  const handleSaveLoveCounter = (newData: LoveCounterData) => {
    if (!storageUserId) return;
    const nextSnapshot = buildSnapshot({ loveCounter: newData });
    setLoveCounter(newData);
    persistSnapshot(nextSnapshot, 'replace_love_counter', {
      loveCounter: newData,
      loveCounterUpdatedAt: nextSnapshot.loveCounterUpdatedAt,
    });
  };

  const handleAuthenticated = (identity: AuthIdentity) => {
    isAuthScreenRequestedRef.current = false;
    clearRememberedAuthMode();
    changeAuthIdentity(identity);
    setIsAuthLoading(false);
  };

  const handleContinueGuest = () => {
    isAuthScreenRequestedRef.current = false;
    rememberGuestMode();
    changeAuthIdentity(createGuestIdentity());
    setIsAuthLoading(false);
  };

  const finishProfileWrites = async () => {
    if (signingOutRef.current) return false;
    signingOutRef.current = true;
    try {
      await Promise.allSettled([...profileWritesRef.current]);
      const identity = authIdentityRef.current;
      if (!identity) return true;
      await resolveProfileRetry(identity);
      return authIdentityRef.current === identity && !profileRetryRef.current;
    } catch (error) {
      const identity = authIdentityRef.current;
      if (identity?.kind === 'authenticated') reportCloudSyncError(identity, error instanceof Error ? error.message : undefined);
      return false;
    } finally {
      signingOutRef.current = false;
    }
  };

  const handleShowAuth = async () => {
    if (!await finishProfileWrites()) return;
    authIdentityRef.current = null;
    isAuthScreenRequestedRef.current = true;
    clearRememberedAuthMode();
    await signOut();
    changeAuthIdentity(null);
    setCurrentScreen('home');
  };

  const handleSignOut = async () => {
    if (!await finishProfileWrites()) return;
    authIdentityRef.current = null;
    isAuthScreenRequestedRef.current = false;
    rememberGuestMode();
    await signOut();
    changeAuthIdentity(createGuestIdentity());
    setCurrentScreen('home');
  };

  const handleManualCloudSync = () => {
    const identity = authIdentityRef.current;
    if (identity?.kind !== 'authenticated' || manualSyncRef.current === identity) return;
    manualSyncRef.current = identity;
    setCloudSyncState({ status: 'syncing' });
    void flushPendingCloudMutations(identity, 'manual').finally(() => {
      if (manualSyncRef.current === identity) manualSyncRef.current = null;
    });
  };

  const importDeviceData = async (file: File) => {
    const identity = authIdentityRef.current;
    if (!identity) return false;
    const transfer = await readLocalTransfer(file, identity.storageUserId);
    if (authIdentityRef.current !== identity) return false;
    const write = () => {
      const local = loadUserDataSnapshot(identity.storageUserId, identity.email, identity.displayName);
      const imported = transfer.snapshot;
      const merged = { ...local };
      for (const section of ['settings', 'profile', 'stats', 'loveCounter'] as const) {
        const key = `${section}UpdatedAt` as const;
        if (getSnapshotTime(imported[key]) <= getSnapshotTime(local[key])) continue;
        Object.assign(merged, { [section]: imported[section], [key]: imported[key] });
      }
      merged.profile = { ...merged.profile, userId: identity.storageUserId, email: identity.email };
      merged.stats = normalizeImportedStats(merged.stats);
      merged.updatedAt = getSnapshotTime(imported.updatedAt) > getSnapshotTime(local.updatedAt) ? imported.updatedAt : local.updatedAt;
      saveUserDataSnapshot(identity.storageUserId, merged);
      if (identity.kind === 'authenticated') {
        if (transfer.mutations.length) {
          for (const mutation of transfer.mutations) appendCloudMutation(identity.storageUserId, mutation);
        } else {
          queueSnapshotSections(identity, merged, getSnapshotTime(imported.statsUpdatedAt) > getSnapshotTime(local.statsUpdatedAt));
        }
      }
      applyDataSnapshot(loadUserDataSnapshot(identity.storageUserId, identity.email, identity.displayName));
      return true;
    };
    if (identity.kind === 'authenticated') {
      if (!await editCloudStorage(identity, write)) return false;
      return Boolean(await flushPendingCloudMutations(identity, 'import'));
    }
    return write();
  };

  const handleImportLegacyData = async () => {
    const identity = pendingLegacyMigration;
    if (!identity) return;

    setIsLegacyMigrationWorking(true);
    try {
      const saved = await editCloudStorage(identity, () => {
        copyLegacyDataToUser(identity.storageUserId, identity.email);
        const importedSnapshot = loadUserDataSnapshot(identity.storageUserId, identity.email, identity.displayName);
        applyDataSnapshot(importedSnapshot);
        queueSnapshotSections(identity, importedSnapshot, true);
        return true;
      });
      if (saved) await flushPendingCloudMutations(identity, 'restore');
    } catch (error) {
      reportCloudSyncError(identity, error instanceof Error ? error.message : undefined);
    }
    if (authIdentityRef.current !== identity) return;
    setIsLegacyMigrationWorking(false);
    setPendingLegacyMigration(null);
    audioSynth.playSuccess();
  };

  const handleSkipLegacyData = () => {
    if (!pendingLegacyMigration) return;
    markLegacyMigrationDecision(pendingLegacyMigration.storageUserId);
    setPendingLegacyMigration(null);
    audioSynth.playPop();
  };

  // Launch a game directly from an item (History or Favorites)
  const handlePlaySingleQuestion = (question: Question) => {
    setActiveGameParams({ stageId: question.stage, level: 'all', initialQuestionId: question.id });
    setCurrentScreen('game');
  };

  const navButtonClass = (screen: ScreenId) => (
    currentScreen === screen
      ? 'text-red-500 scale-105 font-black'
      : 'text-zinc-500 dark:text-zinc-400 hover:text-red-500/85 dark:hover:text-zinc-300'
  );

  const desktopNavButtonClass = (screen: ScreenId) => (
    currentScreen === screen
      ? 'bg-rose-50 text-red-500 border-rose-100 shadow-soft dark:bg-[#25110f] dark:border-red-950/50'
      : 'text-zinc-500 border-transparent hover:bg-rose-50/60 hover:text-red-500 dark:text-zinc-400 dark:hover:bg-zinc-900/70 dark:hover:text-zinc-200'
  );

  useLayoutEffect(() => {
    if (!mainScrollRef.current) return;
    mainScrollRef.current.scrollTop = 0;
    mainScrollRef.current.scrollLeft = 0;
  }, [currentScreen]);

  // 4. Router rendering selection
  const renderActiveScreen = () => {
    switch (currentScreen) {
      case 'game':
        return (
          <QuestionScreen
            stageId={activeGameParams.stageId}
            levelFilter={activeGameParams.level}
            initialQuestionId={activeGameParams.initialQuestionId}
            contextStage={activeGameParams.contextStage}
            stats={stats}
            settings={settings}
            onUpdateStats={handleUpdateStats}
            onResetFilteredHistory={handleResetFilteredHistory}
            onBack={() => setCurrentScreen('home')}
          />
        );
      case 'calendar':
        return (
          <CalendarScreen
            authIdentity={authIdentity!}
            profile={profile}
            settings={settings}
            onShowAuth={handleShowAuth}
            onBack={() => setCurrentScreen('home')}
          />
        );
      case 'favorites':
        return (
          <FavoritesScreen
            favoriteIds={stats.favoriteIds}
            settings={settings}
            onToggleFavorite={(qId) => {
              const isFav = stats.favoriteIds.includes(qId);
              handleUpdateStats(qId, isFav ? 'favorite_removed' : 'favorite_added');
            }}
            onPlayQuestion={handlePlaySingleQuestion}
            onBack={() => setCurrentScreen('home')}
          />
        );
      case 'history':
        return (
          <HistoryScreen
            stats={stats}
            settings={settings}
            onClearHistory={handleClearHistory}
            onPlayQuestion={handlePlaySingleQuestion}
            onDeleteEvents={handleDeleteEvents}
            onBack={() => setCurrentScreen('home')}
          />
        );
      case 'love_counter':
        return (
          <LoveCounterScreen
            data={loveCounter}
            settings={settings}
            isLocalOnly={authIdentity?.kind !== 'authenticated'}
            onSave={handleSaveLoveCounter}
            onBack={() => setCurrentScreen('home')}
          />
        );
      case 'settings':
        return (
          <SettingsScreen
            settings={settings}
            profile={profile}
            authIdentity={authIdentity!}
            isCurrentSession={() => authIdentityRef.current === authIdentity}
            syncState={cloudSyncState}
            onUpdateSettings={handleSaveSettings}
            onEditProfile={openProfile}
            onShowAuth={handleShowAuth}
            onSignOut={handleSignOut}
            onSyncNow={handleManualCloudSync}
            onImportDeviceData={importDeviceData}
            onResetData={handleResetAllData}
            onBack={() => setCurrentScreen('home')}
          />
        );
      default:
        return (
          <HomeScreen
            profile={profile}
            stats={stats}
            settings={settings}
            onSelectStage={(stageId, level, contextStage) => {
              setActiveGameParams({ stageId, level, contextStage, initialQuestionId: undefined });
              setCurrentScreen('game');
            }}
            onNavigate={(screen) => setCurrentScreen(screen)}
            onEditProfile={openProfile}
          />
        );
    }
  };

  if (isAuthLoading) {
    return (
      <div className="w-full min-h-[100dvh] bg-warm-bg dark:bg-[#110a09] text-zinc-500 dark:text-zinc-300 font-sans flex items-center justify-center">
        <div className="text-sm font-black animate-pulse">
          {lang === 'en' ? 'Loading account...' : 'Đang tải tài khoản...'}
        </div>
      </div>
    );
  }

  if (!authIdentity) {
    return (
      <Suspense fallback={null}>
        <AuthScreen
          language={settings.language}
          onAuthenticated={handleAuthenticated}
          onContinueGuest={handleContinueGuest}
        />
      </Suspense>
    );
  }

  return (
    <div className="w-full h-[100dvh] min-h-[100dvh] overflow-hidden sm:h-auto sm:min-h-screen sm:overflow-visible bg-warm-bg dark:bg-[#110a09] text-text-main dark:text-zinc-200 transition-colors duration-300 font-sans flex items-stretch justify-center p-0 sm:p-6 lg:p-8">
      {/* Dynamic Shell Frame */}
      <div 
        id="applet-shell"
        className="w-full max-w-full sm:max-w-lg md:max-w-3xl lg:max-w-7xl min-w-0 h-[100dvh] max-h-[100dvh] sm:h-[calc(100dvh-3rem)] sm:max-h-[calc(100dvh-3rem)] lg:min-h-[calc(100dvh-4rem)] lg:max-h-[calc(100dvh-4rem)] sm:rounded-[40px] lg:rounded-[32px] bg-white dark:bg-[#140b0a] shadow-soft dark:shadow-soft-dark border-x sm:border border-red-100/40 dark:border-zinc-900/60 flex lg:grid lg:grid-cols-[280px_minmax(0,1fr)] flex-col justify-between overflow-hidden relative"
      >
        {/* Desktop Sidebar Navigation */}
        <aside className="hidden lg:flex flex-col justify-between border-r border-red-100/40 dark:border-zinc-900/80 bg-gradient-to-b from-rose-50/55 via-white to-white dark:from-[#1b0d0b] dark:via-[#140b0a] dark:to-[#140b0a] p-6 select-none">
          <div className="space-y-8">
            <button
              onClick={() => { audioSynth.playPop(); setCurrentScreen('home'); }}
              className="flex items-center gap-3 text-left cursor-pointer"
            >
              <span className="text-3xl animate-pulse">❤️</span>
              <div>
                <h1 className="font-serif text-2xl font-black tracking-tight text-red-500 leading-none">
                  {lang === 'en' ? "Ask to Love" : "Hỏi Để Yêu"}
                </h1>
                <p className="text-xs font-sans text-zinc-500 dark:text-zinc-400 uppercase tracking-wider font-bold mt-2 leading-snug">
                  {lang === 'en' ? "Right conversation, deep connection" : "Hỏi đúng câu, thấu sâu lòng nhau"}
                </p>
              </div>
            </button>

            <nav className="space-y-2">
              <button
                onClick={() => { audioSynth.playPop(); setCurrentScreen('home'); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl border text-[15px] font-black transition-all cursor-pointer ${desktopNavButtonClass('home')}`}
              >
                <Home className="w-5 h-5" />
                {t('tab_home')}
              </button>
              <button
                onClick={() => { audioSynth.playPop(); setCurrentScreen('calendar'); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl border text-[15px] font-black transition-all cursor-pointer ${desktopNavButtonClass('calendar')}`}
              >
                <CalendarDays className="w-5 h-5" />
                {t('tab_calendar')}
              </button>
              <button
                onClick={() => { audioSynth.playPop(); setCurrentScreen('love_counter'); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl border text-[15px] font-black transition-all cursor-pointer ${desktopNavButtonClass('love_counter')}`}
              >
                <Heart className="w-5 h-5 fill-current" />
                {t('tab_love')}
              </button>
              <button
                onClick={() => { audioSynth.playPop(); setCurrentScreen('favorites'); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl border text-[15px] font-black transition-all cursor-pointer ${desktopNavButtonClass('favorites')}`}
              >
                <BookMarked className="w-5 h-5" />
                {t('tab_favorites')}
              </button>
              <button
                onClick={() => { audioSynth.playPop(); setCurrentScreen('history'); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl border text-[15px] font-black transition-all cursor-pointer ${desktopNavButtonClass('history')}`}
              >
                <HistoryIcon className="w-5 h-5" />
                {t('tab_history')}
              </button>
              <button
                onClick={() => { audioSynth.playPop(); setCurrentScreen('settings'); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl border text-[15px] font-black transition-all cursor-pointer ${desktopNavButtonClass('settings')}`}
              >
                <SettingsIcon className="w-5 h-5" />
                {t('tab_settings')}
              </button>
            </nav>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-500 font-mono">
              <span className="w-2 h-2 bg-red-400 rounded-full animate-ping" />
              <span>{lang === 'en' ? "Offline Safety" : "Góc thấu cảm"}</span>
            </div>
          </div>
        </aside>

        <div className="flex min-w-0 min-h-0 h-full flex-col overflow-hidden bg-white dark:bg-[#140b0a]">
        {/* App Top Brand Header Bar */}
        <header className="p-5 flex lg:hidden items-center justify-between border-b border-red-100/25 dark:border-zinc-900 bg-white/70 dark:bg-[#140b0a]/70 backdrop-blur-md z-30 shrink-0 select-none">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl animate-pulse cursor-pointer" onClick={() => { audioSynth.playPop(); setCurrentScreen('home'); }}>❤️</span>
            <div className="text-left">
              <h1 className="font-serif text-[19px] sm:text-[20px] font-black tracking-tight text-red-500 flex items-center gap-1 leading-tight">
                {lang === 'en' ? "Ask to Love" : "Hỏi Để Yêu"}
              </h1>
              <p className="text-xs font-sans text-zinc-500 dark:text-zinc-400 uppercase tracking-wider font-bold leading-tight mt-1">
                {lang === 'en' ? "Right conversation, deep connection" : "Hỏi đúng câu, thấu sâu lòng nhau"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-xs sm:text-sm text-zinc-500 dark:text-zinc-500 font-mono">
            <span className="w-2 h-2 bg-red-400 rounded-full animate-ping" />
            <span className="hidden sm:inline">{lang === 'en' ? "Offline Safety" : "Góc thấu cảm"}</span>
          </div>
        </header>

        {/* Primary View Scrollable Area */}
        <main
          ref={mainScrollRef}
          className="flex-1 min-w-0 overflow-y-auto overflow-x-hidden px-5 md:px-8 lg:px-10 xl:px-12 pt-6 lg:pt-10 scrollbar-none relative"
        >
          <div
            key={currentScreen}
            className={`min-h-full mx-auto w-full min-w-0 animate-fade-in ${currentScreen === 'game' ? 'max-w-5xl' : 'max-w-6xl'}`}
          >
            <Suspense
              fallback={
                <div className="min-h-[240px] flex items-center justify-center text-sm font-bold text-zinc-400 dark:text-zinc-500">
                  {lang === 'en' ? 'Loading...' : 'Đang tải...'}
                </div>
              }
            >
              {renderActiveScreen()}
            </Suspense>
          </div>
        </main>

        {/* Global Bottom Navigation Bar floating - only shows when NOT actively in game screen, for single-view focus! */}
        {currentScreen !== 'game' && (
          <nav className="lg:hidden border-t border-red-100/50 dark:border-zinc-900 px-2 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] sm:p-4 bg-white/95 dark:bg-[#140b0a]/95 backdrop-blur-md flex items-center justify-around z-30 shrink-0 select-none">
            {/* 1. Home Toggle */}
            <button
              onClick={() => { audioSynth.playPop(); setCurrentScreen('home'); }}
              className={`flex flex-1 min-w-0 flex-col items-center gap-0.5 p-1.5 sm:p-2 rounded-xl transition-all cursor-pointer ${navButtonClass('home')}`}
            >
              <Home className="w-5 h-5 sm:w-5.5 sm:h-5.5" />
              <span className="text-[11px] sm:text-xs font-black tracking-wide leading-tight text-center">{t('tab_home')}</span>
            </button>

            {/* 2. Shared Calendar Toggle */}
            <button
              onClick={() => { audioSynth.playPop(); setCurrentScreen('calendar'); }}
              className={`flex flex-1 min-w-0 flex-col items-center gap-0.5 p-1.5 sm:p-2 rounded-xl transition-all cursor-pointer ${navButtonClass('calendar')}`}
            >
              <CalendarDays className="w-5 h-5 sm:w-5.5 sm:h-5.5" />
              <span className="text-[11px] sm:text-xs font-black tracking-wide leading-tight text-center">{t('tab_calendar')}</span>
            </button>

            {/* 3. Love Counter Toggle (NEW!) */}
            <button
              onClick={() => { audioSynth.playPop(); setCurrentScreen('love_counter'); }}
              className={`flex flex-1 min-w-0 flex-col items-center gap-0.5 p-1.5 sm:p-2 rounded-xl transition-all cursor-pointer ${navButtonClass('love_counter')}`}
            >
              <Heart className="w-5 h-5 sm:w-5.5 sm:h-5.5 fill-current" />
              <span className="text-[11px] sm:text-xs font-black tracking-wide leading-tight text-center">{t('tab_love')}</span>
            </button>

            {/* 4. History Logs Toggle */}
            <button
              onClick={() => { audioSynth.playPop(); setCurrentScreen('history'); }}
              className={`flex flex-1 min-w-0 flex-col items-center gap-0.5 p-1.5 sm:p-2 rounded-xl transition-all cursor-pointer ${navButtonClass('history')}`}
            >
              <HistoryIcon className="w-5 h-5 sm:w-5.5 sm:h-5.5" />
              <span className="text-[11px] sm:text-xs font-black tracking-wide leading-tight text-center">{t('tab_history')}</span>
            </button>

            {/* 5. Cài đặt Toggle */}
            <button
              onClick={() => { audioSynth.playPop(); setCurrentScreen('settings'); }}
              className={`flex flex-1 min-w-0 flex-col items-center gap-0.5 p-1.5 sm:p-2 rounded-xl transition-all cursor-pointer ${navButtonClass('settings')}`}
            >
              <SettingsIcon className="w-5 h-5 sm:w-5.5 sm:h-5.5" />
              <span className="text-[11px] sm:text-xs font-black tracking-wide leading-tight text-center">{t('tab_settings')}</span>
            </button>
          </nav>
        )}

        {/* Customized profile modal */}
        {isProfileModalOpen && (
          <Suspense fallback={null}>
            <ProfileModal
              isOpen={isProfileModalOpen}
              onClose={() => setProfileOpening(null)}
              currentProfile={profile}
              initialChanges={profileOpening?.retry?.changes}
              settings={settings}
              onSave={handleSaveProfile}
            />
          </Suspense>
        )}
        </div>
      </div>
      {pendingLegacyMigration && (
        <Suspense fallback={null}>
          <LegacyMigrationModal
            language={settings.language}
            isWorking={isLegacyMigrationWorking}
            onImport={handleImportLegacyData}
            onSkip={handleSkipLegacyData}
          />
        </Suspense>
      )}
    </div>
  );
}
