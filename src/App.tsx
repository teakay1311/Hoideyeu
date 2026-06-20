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
  loadUserDataSnapshot,
  markLegacyMigrationDecision,
  migrateLegacyDataToGuestIfNeeded,
  removeHistoryEvents,
  saveUserDataSnapshot,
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
import { supabase } from './lib/supabase';
import {
  applyCloudMutation,
  initializeCloudSnapshot,
  loadCloudSnapshot,
  type VersionedCloudSnapshot,
} from './utils/cloudSync';
import {
  appendCloudMutation,
  createCloudMutation,
  loadCloudMutationQueue,
  removeCloudMutation,
  replaceCloudMutationQueue,
  type CloudMutationType,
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
const PasswordResetModal = lazy(() => import('./components/PasswordResetModal'));
const LegacyMigrationModal = lazy(() => import('./components/LegacyMigrationModal'));

type ScreenId = 'home' | 'calendar' | 'game' | 'favorites' | 'history' | 'settings' | 'love_counter';
type AuthenticatedIdentity = Extract<AuthIdentity, { kind: 'authenticated' }>;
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
  const [isPasswordResetOpen, setIsPasswordResetOpen] = useState(false);
  const [authSuccessMessage, setAuthSuccessMessage] = useState('');
  const isAuthScreenRequestedRef = useRef(false);
  const cloudMutationQueueRef = useRef<Promise<void>>(Promise.resolve());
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
  const [activeGameParams, setActiveGameParams] = useState<{ stageId: StageId | 'all' | 'date_night'; level: LevelId | 'all'; initialQuestionId?: string }>({
    stageId: 'moi_yeu',
    level: 'all'
  });

  // Modal open trigger
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  const lang = settings.language;
  const t = (key: keyof typeof TRANSLATIONS['vi']) => {
    return TRANSLATIONS[lang][key] || TRANSLATIONS['vi'][key];
  };
  const emailConfirmedMessage = lang === 'en'
    ? 'Email confirmed. You can now sign in to use the app.'
    : 'Email đã được xác nhận. Bạn có thể đăng nhập để sử dụng.';

  const storageUserId = authIdentity?.storageUserId;
  authIdentityRef.current = authIdentity;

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

  const syncCalendarProfile = (
    identity: AuthenticatedIdentity,
    nextProfile: UserProfile,
    warningContext: string
  ) => {
    void import('./utils/calendarSync')
      .then(({ syncCalendarMemberProfile }) => syncCalendarMemberProfile(identity, nextProfile))
      .then((result) => {
        if (result.ok === false) {
          console.warn(`${warningContext}:`, result.message);
        }
      })
      .catch((error) => {
        console.warn(`${warningContext}:`, error);
      });
  };

  const enqueueCloudOperation = <T,>(operation: () => Promise<T>): Promise<T> => {
    const result = cloudMutationQueueRef.current.then(operation, operation);
    cloudMutationQueueRef.current = result.then(
      () => undefined,
      () => undefined
    );
    return result;
  };

  const flushPendingCloudMutations = async (
    identity: AuthenticatedIdentity,
    applyRemoteSnapshot: boolean
  ): Promise<VersionedCloudSnapshot | null> => {
    return enqueueCloudOperation(async () => {
      setCloudSyncState({ status: 'syncing' });
      let latest: VersionedCloudSnapshot | null = null;
      const pending = loadCloudMutationQueue(identity.storageUserId);

      for (const mutation of pending) {
        const result = await applyCloudMutation(identity, mutation);
        if (result.ok === false) {
          setCloudSyncState({ status: 'error', message: result.message });
          return null;
        }
        latest = result.data;
        removeCloudMutation(identity.storageUserId, mutation.id);
      }

      if (!latest && applyRemoteSnapshot) {
        const loaded = await loadCloudSnapshot(identity);
        if (loaded.ok === false) {
          setCloudSyncState({ status: 'error', message: loaded.message });
          return null;
        }
        latest = loaded.data;
      }

      const isStillActive = authIdentityRef.current?.storageUserId === identity.storageUserId;
      if (applyRemoteSnapshot && latest && isStillActive) {
        saveUserDataSnapshot(identity.storageUserId, latest.snapshot);
        applyDataSnapshot(latest.snapshot);
      }
      if (isStillActive) {
        setCloudSyncState({ status: 'synced' });
      }
      return latest;
    });
  };

  const queueCloudChange = (
    identity: AuthIdentity | null,
    type: CloudMutationType,
    payload: Record<string, unknown>
  ) => {
    if (identity?.kind !== 'authenticated') {
      setCloudSyncState({ status: 'local_only' });
      return;
    }
    appendCloudMutation(identity.storageUserId, createCloudMutation(type, payload));
    void flushPendingCloudMutations(identity, false);
  };

  const persistSnapshot = (
    snapshot: UserDataSnapshot,
    mutationType: CloudMutationType,
    mutationPayload: Record<string, unknown>,
    identity = authIdentity
  ) => {
    if (!storageUserId) return;
    sectionUpdatedAtRef.current = {
      settings: snapshot.settingsUpdatedAt,
      profile: snapshot.profileUpdatedAt,
      stats: snapshot.statsUpdatedAt,
      loveCounter: snapshot.loveCounterUpdatedAt,
    };
    saveUserDataSnapshot(storageUserId, snapshot);
    queueCloudChange(identity, mutationType, mutationPayload);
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

  // 1. Initial auth state, either Supabase account, remembered guest, or auth screen.
  useEffect(() => {
    let cancelled = false;

    const resolveSignedOutIdentity = () => {
      if (isAuthScreenRequestedRef.current) {
        return null;
      }

      rememberGuestMode();
      return createGuestIdentity();
    };

    const consumeEmailConfirmationRedirect = () => {
      const url = new URL(window.location.href);
      if (!url.searchParams.has('email_confirmed')) {
        return false;
      }

      isAuthScreenRequestedRef.current = true;
      clearRememberedAuthMode();
      setAuthSuccessMessage(emailConfirmedMessage);
      url.searchParams.delete('email_confirmed');
      url.hash = '';
      window.history.replaceState(null, '', `${url.pathname}${url.search}`);
      return true;
    };

    const initializeAuth = async () => {
      const isEmailConfirmationRedirect = consumeEmailConfirmationRedirect();

      if (!supabase) {
        if (!cancelled) {
          if (isEmailConfirmationRedirect) {
            setAuthIdentity(null);
          } else {
            rememberGuestMode();
            setAuthIdentity(createGuestIdentity());
          }
          setIsAuthLoading(false);
        }
        return;
      }

      if (isEmailConfirmationRedirect) {
        await supabase.auth.signOut();
        if (!cancelled) {
          setAuthIdentity(null);
          setIsAuthLoading(false);
        }
        return;
      }

      const { data } = await supabase.auth.getSession();
      if (cancelled) return;

      if (data.session?.user) {
        isAuthScreenRequestedRef.current = false;
        clearRememberedAuthMode();
        setAuthIdentity(createAuthenticatedIdentity(data.session.user));
        if (
          window.location.hash.includes('type=recovery') ||
          new URLSearchParams(window.location.search).has('reset_password')
        ) {
          setIsPasswordResetOpen(true);
        }
      } else {
        setAuthIdentity(resolveSignedOutIdentity());
      }

      setIsAuthLoading(false);
    };

    const authListener = supabase?.auth.onAuthStateChange((event, session) => {
      if (cancelled) return;

      if (event === 'PASSWORD_RECOVERY') {
        setIsPasswordResetOpen(true);
      }

      if (session?.user) {
        isAuthScreenRequestedRef.current = false;
        clearRememberedAuthMode();
        setAuthIdentity(createAuthenticatedIdentity(session.user));
      } else {
        setAuthIdentity(resolveSignedOutIdentity());
      }

      setIsAuthLoading(false);
    });

    initializeAuth();

    return () => {
      cancelled = true;
      authListener?.data.subscription.unsubscribe();
    };
  }, []);

  // 1b. Load LocalStorage data from the active user namespace and cloud when signed in.
  useEffect(() => {
    if (!authIdentity) return;

    let cancelled = false;

    const loadActiveUserData = async () => {
      if (authIdentity.kind === 'guest') {
        migrateLegacyDataToGuestIfNeeded(authIdentity.storageUserId);
        const localSnapshot = loadUserDataSnapshot(authIdentity.storageUserId);
        if (cancelled) return;
        applyDataSnapshot(localSnapshot);
        setCloudSyncState({ status: 'local_only' });
      } else {
        const localSnapshot = loadUserDataSnapshot(
          authIdentity.storageUserId,
          authIdentity.email,
          authIdentity.displayName
        );
        const localHasData = hasUserScopedData(authIdentity.storageUserId);
        const shouldPromptLegacyMigration = shouldOfferLegacyMigration(authIdentity.storageUserId);

        if (shouldPromptLegacyMigration) {
          setPendingLegacyMigration(authIdentity);
        } else {
          setPendingLegacyMigration(null);
        }

        applyDataSnapshot(localSnapshot);
        setCloudSyncState({ status: 'syncing' });

        const cloudResult = await loadCloudSnapshot(authIdentity);
        if (cancelled) return;

        if (cloudResult.ok === false) {
          setCloudSyncState({ status: 'error', message: cloudResult.message });
          syncCalendarProfile(authIdentity, localSnapshot.profile, 'Failed to sync local calendar member profile');
          return;
        }

        const cloudRecord = cloudResult.data;
        if (cloudRecord) {
          const pendingMutations = loadCloudMutationQueue(authIdentity.storageUserId);
          const cloudSnapshot = cloudRecord.snapshot;
          const localSettingsIsNewer =
            getSnapshotTime(localSnapshot.settingsUpdatedAt) >
            getSnapshotTime(cloudSnapshot.settingsUpdatedAt);
          const localProfileIsNewer =
            getSnapshotTime(localSnapshot.profileUpdatedAt) >
            getSnapshotTime(cloudSnapshot.profileUpdatedAt);
          const localStatsIsNewer =
            getSnapshotTime(localSnapshot.statsUpdatedAt) >
            getSnapshotTime(cloudSnapshot.statsUpdatedAt);
          const localCounterIsNewer =
            getSnapshotTime(localSnapshot.loveCounterUpdatedAt) >
            getSnapshotTime(cloudSnapshot.loveCounterUpdatedAt);
          const hasNewerLocalSection =
            localHasData &&
            (
              localSettingsIsNewer
              || localProfileIsNewer
              || localStatsIsNewer
              || localCounterIsNewer
            );

          if (pendingMutations.length === 0 && hasNewerLocalSection) {
            queueSnapshotSections(authIdentity, localSnapshot, localStatsIsNewer);
          }

          if (loadCloudMutationQueue(authIdentity.storageUserId).length > 0) {
            const synced = await flushPendingCloudMutations(authIdentity, true);
            if (cancelled || !synced) return;
            syncCalendarProfile(authIdentity, synced.snapshot.profile, 'Failed to sync cloud calendar member profile');
          } else {
            saveUserDataSnapshot(authIdentity.storageUserId, cloudSnapshot);
            applyDataSnapshot(cloudSnapshot);
            syncCalendarProfile(authIdentity, cloudSnapshot.profile, 'Failed to sync cloud calendar member profile');
            setCloudSyncState({ status: 'synced' });
          }
        } else {
          const snapshotToUpload = localSnapshot.updatedAt === EPOCH_ISO
            ? { ...localSnapshot, updatedAt: new Date().toISOString() }
            : localSnapshot;
          saveUserDataSnapshot(authIdentity.storageUserId, snapshotToUpload);
          syncCalendarProfile(authIdentity, snapshotToUpload.profile, 'Failed to sync calendar member profile');
          const saveResult = await initializeCloudSnapshot(authIdentity, snapshotToUpload);
          if (cancelled) return;
          if (saveResult.ok === false) {
            setCloudSyncState({ status: 'error', message: saveResult.message });
          } else {
            const synced = await flushPendingCloudMutations(authIdentity, true);
            if (!cancelled && synced) {
              setCloudSyncState({ status: 'synced' });
            }
          }
        }
      }

      setCurrentScreen('home');
      setIsProfileModalOpen(false);
    };

    loadActiveUserData();
    return () => {
      cancelled = true;
    };
  }, [authIdentity?.storageUserId]);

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
    if (!storageUserId) return;
    if (!settings.notificationEnabled) return;
    if (
      typeof window === 'undefined' ||
      !('Notification' in window) ||
      Notification.permission !== 'granted'
    ) {
      const nextSettings = { ...settings, notificationEnabled: false };
      const nextSnapshot = buildSnapshot({ settings: nextSettings });
      setSettings(nextSettings);
      persistSnapshot(nextSnapshot, 'replace_settings', {
        settings: nextSettings,
        settingsUpdatedAt: nextSnapshot.settingsUpdatedAt,
      });
    }
  }, [settings, storageUserId]);

  // 2b. Daily reminder while the app is open and browser permission is granted.
  useEffect(() => {
    if (!settings.notificationEnabled) return;
    if (typeof window === 'undefined' || !('Notification' in window)) return;
    if (Notification.permission !== 'granted') return;

    const [hourValue, minuteValue] = settings.dailyReminderTime.split(':').map(Number);
    if (
      !Number.isInteger(hourValue) ||
      !Number.isInteger(minuteValue) ||
      hourValue < 0 ||
      hourValue > 23 ||
      minuteValue < 0 ||
      minuteValue > 59
    ) {
      return;
    }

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

  const handleResetAllData = () => {
    if (!authIdentity || !storageUserId) return;
    resetAllData(storageUserId);
    const resetProfile = createDefaultProfile(
      storageUserId,
      authIdentity.kind === 'authenticated' ? authIdentity.email : undefined,
      authIdentity.kind === 'authenticated' ? authIdentity.displayName : undefined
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
    if (authIdentity.kind === 'authenticated') {
      const resetMutation = createCloudMutation('reset_all', { snapshot: resetSnapshot });
      replaceCloudMutationQueue(authIdentity.storageUserId, [resetMutation]);
      void flushPendingCloudMutations(authIdentity, false);
    } else {
      setCloudSyncState({ status: 'local_only' });
    }
    setProfile(resetProfile);
    setSettings(DEFAULT_SETTINGS);
    statsRef.current = DEFAULT_STATS;
    setStats(DEFAULT_STATS);
    setLoveCounter(DEFAULT_LOVE_COUNTER);
    sectionUpdatedAtRef.current = {
      settings: resetSnapshot.settingsUpdatedAt,
      profile: resetSnapshot.profileUpdatedAt,
      stats: resetSnapshot.statsUpdatedAt,
      loveCounter: resetSnapshot.loveCounterUpdatedAt,
    };
    saveUserDataSnapshot(storageUserId, resetSnapshot);
    if (authIdentity.kind === 'authenticated') {
      syncCalendarProfile(authIdentity, resetProfile, 'Failed to reset calendar member profile');
    }
    audioSynth.setMute(false);
    setCurrentScreen('home');
  };

  const handleSaveProfile = (newProfile: UserProfile) => {
    if (!storageUserId) return;
    const profileToSave = { ...newProfile, userId: storageUserId };
    const nextSnapshot = buildSnapshot({ profile: profileToSave });
    setProfile(profileToSave);
    persistSnapshot(nextSnapshot, 'replace_profile', {
      profile: profileToSave,
      profileUpdatedAt: nextSnapshot.profileUpdatedAt,
    });
    if (authIdentity?.kind === 'authenticated') {
      syncCalendarProfile(authIdentity, profileToSave, 'Failed to sync calendar member profile');
    }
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
    setAuthSuccessMessage('');
    clearRememberedAuthMode();
    setAuthIdentity(identity);
    setIsAuthLoading(false);
  };

  const handleContinueGuest = () => {
    isAuthScreenRequestedRef.current = false;
    setAuthSuccessMessage('');
    rememberGuestMode();
    setAuthIdentity(createGuestIdentity());
    setIsAuthLoading(false);
  };

  const handleShowAuth = async () => {
    isAuthScreenRequestedRef.current = true;
    setAuthSuccessMessage('');
    clearRememberedAuthMode();
    if (supabase) {
      await supabase.auth.signOut();
    }
    setAuthIdentity(null);
    setCurrentScreen('home');
  };

  const handleSignOut = async () => {
    isAuthScreenRequestedRef.current = false;
    setAuthSuccessMessage('');
    rememberGuestMode();
    if (supabase) {
      await supabase.auth.signOut();
    }
    setAuthIdentity(createGuestIdentity());
    setCurrentScreen('home');
  };

  const handleManualCloudSync = () => {
    if (!storageUserId || authIdentity?.kind !== 'authenticated') return;
    const identity = authIdentity;
    const isStillActive = () => authIdentityRef.current?.storageUserId === identity.storageUserId;
    setCloudSyncState({ status: 'syncing' });

    void (async () => {
      const localSnapshot = loadUserDataSnapshot(
        identity.storageUserId,
        identity.email,
        identity.displayName
      );
      const cloudResult = await loadCloudSnapshot(identity);
      if (!isStillActive()) return;

      if (cloudResult.ok === false) {
        setCloudSyncState({ status: 'error', message: cloudResult.message });
        return;
      }

      if (!cloudResult.data) {
        const saveResult = await initializeCloudSnapshot(identity, localSnapshot);
        if (!isStillActive()) return;
        if (saveResult.ok === false) {
          setCloudSyncState({ status: 'error', message: saveResult.message });
          return;
        }
      }

      const synced = await flushPendingCloudMutations(identity, true);
      if (!isStillActive() || !synced) return;
      syncCalendarProfile(identity, synced.snapshot.profile, 'Failed to sync manual calendar member profile');
      setCloudSyncState({ status: 'synced' });
    })();
  };

  const handleClosePasswordReset = () => {
    setIsPasswordResetOpen(false);
    const url = new URL(window.location.href);
    if (window.location.hash.includes('type=recovery') || url.searchParams.has('reset_password')) {
      url.hash = '';
      url.searchParams.delete('reset_password');
      window.history.replaceState(null, '', `${url.pathname}${url.search}`);
    }
  };

  const handleImportLegacyData = async () => {
    if (!pendingLegacyMigration) return;

    setIsLegacyMigrationWorking(true);
    copyLegacyDataToUser(pendingLegacyMigration.storageUserId, pendingLegacyMigration.email);
    const importedSnapshot = loadUserDataSnapshot(
      pendingLegacyMigration.storageUserId,
      pendingLegacyMigration.email,
      pendingLegacyMigration.displayName
    );
    applyDataSnapshot(importedSnapshot);
    setCloudSyncState({ status: 'syncing' });

    queueSnapshotSections(pendingLegacyMigration, importedSnapshot, true);
    await flushPendingCloudMutations(pendingLegacyMigration, true);
    syncCalendarProfile(
      pendingLegacyMigration,
      importedSnapshot.profile,
      'Failed to sync imported calendar member profile'
    );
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
            syncState={cloudSyncState}
            onUpdateSettings={handleSaveSettings}
            onEditProfile={() => setIsProfileModalOpen(true)}
            onShowAuth={handleShowAuth}
            onSignOut={handleSignOut}
            onSyncNow={handleManualCloudSync}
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
            onSelectStage={(stageId, level) => {
              setActiveGameParams({ stageId, level, initialQuestionId: undefined });
              setCurrentScreen('game');
            }}
            onNavigate={(screen) => setCurrentScreen(screen)}
            onEditProfile={() => setIsProfileModalOpen(true)}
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
          initialSuccessMessage={authSuccessMessage}
          onAuthenticated={handleAuthenticated}
          onContinueGuest={handleContinueGuest}
        />
        {isPasswordResetOpen && (
          <PasswordResetModal
            language={settings.language}
            onClose={handleClosePasswordReset}
          />
        )}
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
              onClose={() => setIsProfileModalOpen(false)}
              currentProfile={profile}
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
      {isPasswordResetOpen && (
        <Suspense fallback={null}>
          <PasswordResetModal
            language={settings.language}
            onClose={handleClosePasswordReset}
          />
        </Suspense>
      )}
    </div>
  );
}
