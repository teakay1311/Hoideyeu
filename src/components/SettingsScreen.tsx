/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import { 
  ArrowLeft, 
  Moon, 
  Sun, 
  Volume2, 
  VolumeX, 
  Bell, 
  Globe, 
  ShieldCheck, 
  Trash2, 
  FileText, 
  ChevronRight, 
  AlertTriangle,
  Smartphone,
  Vibrate,
  Database,
  LogIn,
  LogOut,
  Cloud,
  CloudOff,
  RefreshCcw,
  KeyRound
} from 'lucide-react';
import { UserSettings, UserProfile } from '../types';
import type { AuthIdentity } from '../utils/auth';
import { audioSynth } from '../utils/audio';
import { TRANSLATIONS } from '../utils/language';
import { isDailyReminderTime } from '../utils/reminderTime';
import ChangePasswordModal from './ChangePasswordModal';

interface SettingsScreenProps {
  settings: UserSettings;
  profile: UserProfile;
  authIdentity: AuthIdentity;
  isCurrentSession: () => boolean;
  syncState: {
    status: 'local_only' | 'syncing' | 'synced' | 'error';
    message?: string;
  };
  onUpdateSettings: (settings: UserSettings) => void;
  onEditProfile: () => void;
  onShowAuth: () => void;
  onSignOut: () => void;
  onSyncNow: () => void;
  onImportDeviceData: (file: File) => Promise<boolean>;
  onResetData: () => void;
  onBack: () => void;
}

export default function SettingsScreen({
  settings,
  profile,
  authIdentity,
  isCurrentSession,
  syncState,
  onUpdateSettings,
  onEditProfile,
  onShowAuth,
  onSignOut,
  onSyncNow,
  onImportDeviceData,
  onResetData,
  onBack,
}: SettingsScreenProps) {
  const [activeAccordion, setActiveAccordion] = useState<'none' | 'terms' | 'privacy'>('none');
  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission>('default');
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);
  const changePasswordButtonRef = useRef<HTMLButtonElement>(null);
  const [importStatus, setImportStatus] = useState('');
  const [isImporting, setIsImporting] = useState(false);

  const lang = settings.language;
  const t = (key: keyof typeof TRANSLATIONS['vi']) => {
    return TRANSLATIONS[lang][key] || TRANSLATIONS['vi'][key];
  };

  const isAuthenticated = authIdentity.kind === 'authenticated';
  const notificationSupported = typeof window !== 'undefined' && 'Notification' in window;
  const notificationActive =
    notificationSupported
    && notificationPermission === 'granted'
    && settings.notificationEnabled;
  const syncText = (() => {
    if (!isAuthenticated) return lang === 'en' ? 'Local only' : 'Chỉ lưu cục bộ';
    if (syncState.status === 'syncing') return lang === 'en' ? 'Syncing...' : 'Đang đồng bộ...';
    if (syncState.status === 'synced') return lang === 'en' ? 'Cloud synced' : 'Đã đồng bộ cloud';
    if (syncState.status === 'error') return lang === 'en' ? 'Cloud sync error' : 'Lỗi đồng bộ cloud';
    return lang === 'en' ? 'Local only' : 'Chỉ lưu cục bộ';
  })();

  useEffect(() => {
    if (notificationSupported) {
      setNotificationPermission(Notification.permission);
    }
  }, [notificationSupported, settings.notificationEnabled]);

  const closeChangePassword = () => {
    setIsChangePasswordOpen(false);
    const button = changePasswordButtonRef.current;
    if (button?.isConnected) button.focus({ preventScroll: true });
  };

  const handleToggleTheme = (themeValue: UserSettings['theme']) => {
    audioSynth.playPop();
    const newSettings = { ...settings, theme: themeValue };
    onUpdateSettings(newSettings);
  };

  const handleToggleSound = () => {
    const nextEnabled = !settings.soundEnabled;
    audioSynth.setMute(!nextEnabled);
    if (nextEnabled) {
      audioSynth.playSuccess();
    }
    onUpdateSettings({ ...settings, soundEnabled: nextEnabled });
  };

  const handleToggleVibration = () => {
    audioSynth.playPop();
    const nextEnabled = !settings.vibrationEnabled;
    if (nextEnabled && navigator.vibrate) {
      navigator.vibrate([100]);
    }
    onUpdateSettings({ ...settings, vibrationEnabled: nextEnabled });
  };

  const handleToggleNotifications = async () => {
    audioSynth.playPop();
    if (notificationActive) {
      onUpdateSettings({ ...settings, notificationEnabled: false });
      return;
    }

    if (!notificationSupported) {
      alert(lang === 'en' ? 'This browser does not support notifications.' : 'Trình duyệt này không hỗ trợ thông báo.');
      onUpdateSettings({ ...settings, notificationEnabled: false });
      return;
    }

    let permission = Notification.permission;
    if (permission === 'default') {
      permission = await Notification.requestPermission();
    }

    setNotificationPermission(permission);
    if (permission === 'granted') {
      onUpdateSettings({ ...settings, notificationEnabled: true });
    } else {
      alert(
        permission === 'denied'
          ? (lang === 'en'
            ? 'Notifications are blocked. Enable them in your browser settings to use reminders.'
            : 'Thông báo đang bị chặn. Hãy bật lại trong cài đặt trình duyệt để dùng nhắc nhở.')
          : (lang === 'en'
            ? 'Notification permission was not granted.'
            : 'Bạn chưa cấp quyền thông báo.')
      );
      onUpdateSettings({ ...settings, notificationEnabled: false });
    }
  };

  const handleChangeReminderTime = (timeStr: string) => {
    onUpdateSettings({ ...settings, dailyReminderTime: timeStr });
  };

  return (
    <div id="settings-screen" className="space-y-6 pb-20 lg:pb-10 select-none animate-fade-in">
      {/* Header bar */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => {
            audioSynth.playPop();
            onBack();
          }}
          className="p-2 border border-zinc-100 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-full text-zinc-600 dark:text-zinc-400 cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="font-serif text-2xl font-bold text-zinc-900 dark:text-zinc-100">{t('settings_title')}</h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">{t('settings_subtitle')}</p>
        </div>
      </div>

      {/* Account Settings profile launcher card */}
      <div className="p-5 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl space-y-4">
        <h3 className="text-sm font-bold text-rose-500 uppercase tracking-wider font-sans">{t('section_account')}</h3>
        <div className="space-y-4">
          <div className="flex items-start gap-3 min-w-0">
            <span className="shrink-0 text-4xl filter drop-shadow bg-rose-50 dark:bg-rose-950/20 p-2.5 rounded-2xl">
              {profile.avatar}
            </span>
            <div className="space-y-1 min-w-0 flex-1">
              <span className="block min-w-0 text-base font-bold leading-tight text-zinc-800 [overflow-wrap:anywhere] dark:text-zinc-100">{profile.name}</span>
              <span className={`block text-sm text-zinc-500 dark:text-zinc-400 font-mono leading-snug ${isAuthenticated ? 'break-all' : 'break-words'}`}>
                {isAuthenticated
                  ? (authIdentity.email || authIdentity.label)
                  : (lang === 'en' ? 'Guest data on this device' : 'Dữ liệu khách trên thiết bị này')}
              </span>
              <span className="inline-flex max-w-full items-center gap-1 rounded-full bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-100 dark:border-zinc-800 px-2 py-0.5 text-xs font-black text-zinc-500 dark:text-zinc-400">
                <Database className="w-3 h-3 shrink-0" />
                {isAuthenticated
                  ? (lang === 'en' ? 'Separate account data' : 'Dữ liệu riêng theo tài khoản')
                  : t('offline_mode')}
              </span>
              <button
                type="button"
                onClick={() => {
                  if (!isAuthenticated) return;
                  audioSynth.playPop();
                  onSyncNow();
                }}
                title={syncState.message}
                className={`inline-flex min-h-9 max-w-full items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-black ${
                  syncState.status === 'error'
                    ? 'bg-rose-50 dark:bg-rose-950/25 border-rose-100 dark:border-rose-900/50 text-rose-600 dark:text-rose-300'
                    : 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-100 dark:border-emerald-900/40 text-emerald-600 dark:text-emerald-300'
                } ${isAuthenticated ? 'cursor-pointer' : 'cursor-default'}`}
              >
                {syncState.status === 'syncing'
                  ? <RefreshCcw className="w-3 h-3 shrink-0 animate-spin" />
                  : syncState.status === 'error'
                    ? <CloudOff className="w-3 h-3 shrink-0" />
                    : <Cloud className="w-3 h-3 shrink-0" />}
                {syncText}
              </button>
            </div>
          </div>
          <div className={`grid grid-cols-1 ${isAuthenticated ? 'sm:grid-cols-3' : 'sm:grid-cols-2'} gap-2`}>
            <button
              onClick={() => {
                audioSynth.playPop();
                onEditProfile();
              }}
              className="px-4 py-2 border border-zinc-200 dark:border-zinc-800 hover:bg-rose-50 dark:hover:bg-zinc-800 hover:text-rose-500 hover:border-rose-200 text-sm font-bold text-zinc-600 dark:text-zinc-300 rounded-xl transition-all active:scale-95 cursor-pointer"
            >
              {t('edit_profile').replace(' ✏️', '')}
            </button>
            {isAuthenticated && (
              <button
                ref={changePasswordButtonRef}
                onClick={() => {
                  audioSynth.playPop();
                  setIsChangePasswordOpen(true);
                }}
                className="px-4 py-2 border border-zinc-200 dark:border-zinc-800 hover:bg-rose-50 dark:hover:bg-zinc-800 hover:text-rose-500 hover:border-rose-200 text-sm font-bold text-zinc-600 dark:text-zinc-300 rounded-xl transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-1.5"
              >
                <KeyRound className="w-3.5 h-3.5" />
                {lang === 'en' ? 'Change password' : 'Đổi mật khẩu'}
              </button>
            )}
            <button
              onClick={() => {
                audioSynth.playPop();
                if (isAuthenticated) {
                  onSignOut();
                } else {
                  onShowAuth();
                }
              }}
              className="px-4 py-2 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-sm font-bold text-zinc-600 dark:text-zinc-300 rounded-xl transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-1.5"
            >
              {isAuthenticated ? <LogOut className="w-3.5 h-3.5" /> : <LogIn className="w-3.5 h-3.5" />}
              {isAuthenticated
                ? (lang === 'en' ? 'Sign out' : 'Đăng xuất')
                : (lang === 'en' ? 'Sign in' : 'Đăng nhập')}
            </button>
          </div>
        </div>
      </div>

      <div className="p-5 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl">
        <label className="block text-sm font-bold" htmlFor="local-data-import">
          {lang === 'en' ? 'Import saved device data' : 'Nhập dữ liệu đã lưu'}
        </label>
        <input id="local-data-import" type="file" accept="application/json,.json" disabled={isImporting}
          className="block w-full mt-2 text-sm" onChange={async event => {
            const file = event.currentTarget.files?.[0];
            event.currentTarget.value = '';
            if (!file || !isCurrentSession()) return;
            setIsImporting(true);
            setImportStatus('');
            try {
              const completed = await onImportDeviceData(file);
              if (!isCurrentSession()) return;
              setImportStatus(completed
                ? (lang === 'en' ? 'Device data imported.' : 'Đã nhập dữ liệu vào thiết bị.')
                : (lang === 'en' ? 'Data saved on this device. Use the sync button to retry.' : 'Đã lưu trên thiết bị. Bấm nút đồng bộ để thử lại.'));
            } catch (error) {
              if (!isCurrentSession()) return;
              setImportStatus(error instanceof Error ? error.message : 'Chưa thể nhập dữ liệu.');
            } finally {
              if (isCurrentSession()) setIsImporting(false);
            }
          }} />
        <p role="status" className="text-sm mt-2">{importStatus}</p>
      </div>

      {/* Interface Appearance settings */}
      <div className="p-5 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl space-y-4">
        <h3 className="text-sm font-bold text-rose-500 uppercase tracking-wider font-sans">{t('section_interface')}</h3>
        <div className="grid grid-cols-3 gap-2">
          {/* Light */}
          <button
            onClick={() => handleToggleTheme('light')}
            className={`p-3 rounded-2xl border text-center flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
              settings.theme === 'light'
                ? 'border-rose-400 bg-rose-50/25 text-rose-500'
                : 'border-zinc-100 dark:border-zinc-800 text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-950/20'
            }`}
          >
            <Sun className="w-4 h-4" />
            <span className="text-xs sm:text-sm font-bold">{t('theme_light')}</span>
          </button>

          {/* Dark */}
          <button
            onClick={() => handleToggleTheme('dark')}
            className={`p-3 rounded-2xl border text-center flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
              settings.theme === 'dark'
                ? 'border-purple-400 bg-purple-500/[0.04] text-purple-400'
                : 'border-zinc-100 dark:border-zinc-800 text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-950/20'
            }`}
          >
            <Moon className="w-4 h-4" />
            <span className="text-xs sm:text-sm font-bold">{t('theme_dark')}</span>
          </button>

          {/* System */}
          <button
            onClick={() => handleToggleTheme('system')}
            className={`p-3 rounded-2xl border text-center flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
              settings.theme === 'system'
                ? 'border-zinc-300 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 bg-zinc-50 dark:bg-zinc-950'
                : 'border-zinc-100 dark:border-zinc-800 text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-950/20'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span className="text-xs sm:text-sm font-bold">{t('theme_system')}</span>
          </button>
        </div>
      </div>

      {/* Audio and Haptic feedback */}
      <div className="p-5 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl space-y-4">
        <h3 className="text-sm font-bold text-rose-500 uppercase tracking-wider font-sans">{t('section_sound')}</h3>
        
        {/* Sound FX */}
        <div className="flex items-center justify-between gap-6">
          <div className="space-y-0.5 min-w-0 flex-1">
            <span className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
              {settings.soundEnabled ? <Volume2 className="w-4 h-4 text-rose-500" /> : <VolumeX className="w-4 h-4 text-zinc-400" />}
              {t('chat_sound')}
            </span>
            <span className="block text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
              {t('chat_sound_desc')}
            </span>
          </div>
          <button
            type="button"
            onClick={handleToggleSound}
            role="switch"
            aria-checked={settings.soundEnabled}
            aria-label={t('chat_sound')}
            title={t('chat_sound')}
            className={`w-14 h-8 rounded-full transition-colors flex items-center p-1 cursor-pointer shrink-0 ${
              settings.soundEnabled ? 'bg-rose-500 justify-end' : 'bg-zinc-200 dark:bg-zinc-800 justify-start'
            }`}
          >
            <span className="w-6 h-6 bg-white rounded-full shadow-md shrink-0 block" />
          </button>
        </div>

        {/* Haptic Feedback vibration toggle */}
        <div className="border-t border-zinc-100 dark:border-zinc-800 pt-4 flex items-center justify-between gap-6">
          <div className="space-y-0.5 min-w-0 flex-1">
            <span className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
              <Vibrate className="w-4 h-4 text-rose-500" />
              {t('haptic_vibration')}
            </span>
            <span className="block text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
              {t('haptic_vibration_desc')}
            </span>
          </div>
          <button
            type="button"
            onClick={handleToggleVibration}
            role="switch"
            aria-checked={settings.vibrationEnabled}
            aria-label={t('haptic_vibration')}
            title={t('haptic_vibration')}
            className={`w-14 h-8 rounded-full transition-colors flex items-center p-1 cursor-pointer shrink-0 ${
              settings.vibrationEnabled ? 'bg-rose-500 justify-end' : 'bg-zinc-200 dark:bg-zinc-800 justify-start'
            }`}
          >
            <span className="w-6 h-6 bg-white rounded-full shadow-md shrink-0 block" />
          </button>
        </div>
      </div>

      {/* Notifications system configuration */}
      <div className="p-5 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl space-y-4">
        <h3 className="text-sm font-bold text-rose-500 uppercase tracking-wider font-sans">{t('section_notification')}</h3>
        
        <div className="flex items-center justify-between gap-6">
          <div className="space-y-0.5 min-w-0 flex-1">
            <span className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
              <Bell className="w-4 h-4 text-rose-500" />
              {t('reminder')}
            </span>
            <span className="block text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
              {t('reminder_desc')}
            </span>
            <span className="block text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed font-mono">
              {!notificationSupported
                ? (lang === 'en' ? 'Notifications unsupported in this browser.' : 'Trình duyệt chưa hỗ trợ thông báo.')
                : notificationPermission === 'granted'
                  ? (lang === 'en' ? 'Permission granted.' : 'Đã cấp quyền thông báo.')
                  : notificationPermission === 'denied'
                    ? (lang === 'en' ? 'Permission blocked in browser settings.' : 'Quyền thông báo đang bị chặn trong trình duyệt.')
                    : (lang === 'en' ? 'Permission will be requested when enabled.' : 'Ứng dụng sẽ xin quyền khi bạn bật nhắc nhở.')}
            </span>
          </div>
          <button
            type="button"
            onClick={handleToggleNotifications}
            role="switch"
            aria-checked={notificationActive}
            aria-label={t('reminder')}
            title={t('reminder')}
            className={`w-14 h-8 rounded-full transition-colors flex items-center p-1 cursor-pointer shrink-0 ${
              notificationActive ? 'bg-rose-500 justify-end' : 'bg-zinc-200 dark:bg-zinc-800 justify-start'
            }`}
          >
            <span className="w-6 h-6 bg-white rounded-full shadow-md shrink-0 block" />
          </button>
        </div>

        {notificationActive && (
          <div className="grid min-w-0 grid-cols-1 gap-2 rounded-2xl border border-zinc-100 bg-zinc-50 p-3 min-[360px]:grid-cols-[minmax(0,1fr)_9rem] min-[360px]:items-center dark:border-zinc-800/80 dark:bg-zinc-950/70">
            <span className="min-w-0 text-sm font-semibold text-zinc-600 dark:text-zinc-400">{t('reminder_time')}</span>
            <div className="native-picker-shell rounded-lg border border-zinc-200 bg-white text-zinc-800 focus-within:border-rose-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100">
              <input
                type="time"
                value={isDailyReminderTime(settings.dailyReminderTime) ? settings.dailyReminderTime : ''}
                onChange={(e) => handleChangeReminderTime(e.target.value)}
                className="native-picker-control px-3 py-1.5 text-sm font-black font-mono outline-none"
              />
            </div>
          </div>
        )}
      </div>

      {/* Languages preferences */}
      <div className="p-5 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl space-y-4">
        <h3 className="text-sm font-bold text-rose-500 uppercase tracking-wider font-sans">{t('section_language')}</h3>
        <div className="flex items-center justify-between flex-wrap gap-4">
          <span className="text-sm font-bold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
            <Globe className="w-4 h-4 text-rose-500" />
            {t('language_selection')}
          </span>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                audioSynth.playPop();
                onUpdateSettings({ ...settings, language: 'vi' });
              }}
              className={`px-3 py-2 text-sm font-semibold rounded-xl border transition-all cursor-pointer ${
                settings.language === 'vi'
                  ? 'text-rose-500 bg-rose-50/50 dark:bg-rose-950/20 border-rose-200 font-extrabold'
                  : 'text-zinc-400 border-zinc-100 dark:border-zinc-800 hover:bg-zinc-50/50'
              }`}
            >
              Tiếng Việt 🇻🇳
            </button>
            <button
              onClick={() => {
                audioSynth.playPop();
                onUpdateSettings({ ...settings, language: 'en' });
              }}
              className={`px-3 py-2 text-sm font-semibold rounded-xl border transition-all cursor-pointer ${
                settings.language === 'en'
                  ? 'text-rose-500 bg-rose-50/50 dark:bg-rose-950/20 border-rose-200 font-extrabold'
                  : 'text-zinc-400 border-zinc-100 dark:border-zinc-800 hover:bg-zinc-50/50'
              }`}
            >
              English 🇬🇧
            </button>
          </div>
        </div>
      </div>

      {/* Accordions for legal sections (Terms and Privacy policies) */}
      <div className="space-y-2.5">
        {/* Terms of usage */}
        <div className="p-4 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl">
          <button
            onClick={() => {
              audioSynth.playPop();
              setActiveAccordion(activeAccordion === 'terms' ? 'none' : 'terms');
            }}
            className="w-full min-h-10 py-1 flex items-center justify-between text-left cursor-pointer"
          >
            <span className="text-sm font-bold text-zinc-700 dark:text-zinc-300 flex items-center gap-2">
              <FileText className="w-4 h-4 text-zinc-400" />
              {lang === 'en' ? "Terms of Use" : "Điều khoản sử dụng"}
            </span>
            <ChevronRight className={`w-4 h-4 text-zinc-400 transition-transform ${activeAccordion === 'terms' ? 'rotate-90' : ''}`} />
          </button>
          
          {activeAccordion === 'terms' && (
            <div className="mt-4 text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed border-t border-zinc-50 dark:border-zinc-800 pt-3 space-y-2">
              {lang === 'en' ? (
                <>
                  <p>Welcome to <strong>Ask to Love</strong>. By accessing our application, both of you agree to these sweet sharing terms:</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>This offline applet is strictly non-profit and private.</li>
                    <li>Do not coerce or force your partner to answer sensitive questions when they are not ready.</li>
                    <li>We promote sincere deep conversations, active listening, and loving support.</li>
                  </ul>
                </>
              ) : (
                <>
                  <p>Chào mừng bạn đến với <strong>Hỏi Để Yêu</strong>. Bằng việc truy cập ứng dụng, hai bạn đồng ý với các điều khoản chia sẻ lãng mạn dưới đây:</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Ứng dụng cam kết hoàn toàn phi lợi nhuận cho giai đoạn đầu.</li>
                    <li>Không lạm dụng, ép buộc đối phương trả lời những câu hỏi nhạy cảm khi chưa sẵn sàng.</li>
                    <li>Hỏi Để Yêu khuyến khích đối thoại cởi mở, lắng nghe chân thành không phán xét.</li>
                  </ul>
                </>
              )}
              <p className="text-xs text-zinc-500 italic text-center font-mono pt-1">Updated: May 2026</p>
            </div>
          )}
        </div>

        {/* Privacy check policies */}
        <div className="p-4 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl">
          <button
            onClick={() => {
              audioSynth.playPop();
              setActiveAccordion(activeAccordion === 'privacy' ? 'none' : 'privacy');
            }}
            className="w-full min-h-10 py-1 flex items-center justify-between text-left cursor-pointer"
          >
            <span className="text-sm font-bold text-zinc-700 dark:text-zinc-300 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-zinc-400" />
              {lang === 'en' ? "Privacy Policy" : "Chính sách quyền riêng tư"}
            </span>
            <ChevronRight className={`w-4 h-4 text-zinc-400 transition-transform ${activeAccordion === 'privacy' ? 'rotate-90' : ''}`} />
          </button>
          
          {activeAccordion === 'privacy' && (
            <div className="mt-4 text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed border-t border-zinc-50 dark:border-zinc-800 pt-3 space-y-2">
              {lang === 'en' ? (
                <>
                  <p>The sacred privacy of your relationship is our highest protocol:</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li><strong>Conversation Privacy:</strong> Your spoken answers are not recorded or sent to a server by this app.</li>
                    <li><strong>Separated Account Data:</strong> Progress, favorites, profile details, and love counter data are separated per account. Signed-in accounts can sync this data to the app’s server.</li>
                  </ul>
                </>
              ) : (
                <>
                  <p>Sự riêng tư trong tình yêu của hai bạn là ranh giới bất khả xâm phạm đối với chúng tôi:</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li><strong>Không thu thập câu trả lời:</strong> Ứng dụng không ghi âm hoặc gửi câu trả lời trò chuyện của hai bạn lên máy chủ.</li>
                    <li><strong>Dữ liệu tách biệt theo tài khoản:</strong> Tiến trình, yêu thích, hồ sơ và ngày yêu được lưu riêng theo từng tài khoản. Tài khoản đã đăng nhập có thể đồng bộ dữ liệu này lên máy chủ của ứng dụng.</li>
                  </ul>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Security reset and storage management triggers */}
      <div className="p-5 bg-rose-50/20 dark:bg-rose-950/10 border border-rose-100/60 dark:border-rose-900/30 rounded-3xl space-y-4">
        <h3 className="text-sm font-bold text-rose-500 uppercase tracking-wider font-sans flex items-center gap-1">
          <AlertTriangle className="w-4 h-4 animate-bounce" />
          {t('section_security')}
        </h3>
        
        <div className="space-y-2.5">
          <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed font-sans">
            {t('security_desc')}
          </p>

          <button
            onClick={() => {
              audioSynth.playSwipe();
              if (confirm(t('reset_confirm'))) {
                onResetData();
              }
            }}
            className="w-full py-3 bg-rose-50 dark:bg-[#200e0b] hover:bg-rose-100/60 dark:hover:bg-[#3d120a] text-sm font-bold text-rose-600 rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer border border-rose-200"
          >
            <Trash2 className="w-3.5 h-3.5" />
            {t('reset_button')}
          </button>
        </div>
      </div>

      {isChangePasswordOpen && (
        <ChangePasswordModal
          language={settings.language}
          onClose={closeChangePassword}
        />
      )}
    </div>
  );
}
