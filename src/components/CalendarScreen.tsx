/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Edit3,
  Mail,
  Plus,
  RefreshCcw,
  Star,
  Trash2,
  UserPlus,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import type {
  CalendarEvent,
  CalendarEventInput,
  CalendarEventKind,
  CalendarInvite,
  CalendarMember,
  CalendarRecurrence,
  UserProfile,
  UserSettings,
} from '../types';
import type { AuthIdentity } from '../utils/auth';
import {
  acceptCalendarInvite,
  createCalendarEvent,
  createCalendarInvite,
  deleteCalendarEvent,
  loadCalendarEvents,
  loadOrCreateCalendarBundle,
  loadPendingCalendarInvites,
  subscribeToCalendar,
  updateCalendarEvent,
} from '../utils/calendarSync';
import { audioSynth } from '../utils/audio';

const DEFAULT_START = '09:00';
const DEFAULT_END = '10:00';
const WEEKDAY_LABELS = {
  vi: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'],
  en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
};

interface CalendarScreenProps {
  authIdentity: AuthIdentity;
  profile: UserProfile;
  settings: UserSettings;
  onShowAuth: () => void;
  onBack: () => void;
}

interface EventDraft {
  title: string;
  note: string;
  date: string;
  startTime: string;
  endTime: string;
  allDay: boolean;
  kind: CalendarEventKind;
  recurrence: CalendarRecurrence;
  recurrenceUntil: string;
  isImportant: boolean;
}

function pad(value: number) {
  return String(value).padStart(2, '0');
}

function toDateKey(date: Date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function parseDateKey(dateKey: string) {
  const [year, month, day] = dateKey.split('-').map(Number);
  return new Date(year, month - 1, day);
}

function addDays(date: Date, amount: number) {
  const next = new Date(date);
  next.setDate(next.getDate() + amount);
  return next;
}

function getWeekStart(date: Date) {
  const next = new Date(date);
  next.setHours(0, 0, 0, 0);
  const day = next.getDay();
  const mondayOffset = day === 0 ? -6 : 1 - day;
  next.setDate(next.getDate() + mondayOffset);
  return next;
}

function formatLongDate(dateKey: string, lang: 'vi' | 'en') {
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'vi-VN', {
    weekday: 'long',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(parseDateKey(dateKey));
}

function formatShortRange(start: Date, lang: 'vi' | 'en') {
  const end = addDays(start, 6);
  const locale = lang === 'en' ? 'en-US' : 'vi-VN';
  const startText = new Intl.DateTimeFormat(locale, { day: '2-digit', month: '2-digit' }).format(start);
  const endText = new Intl.DateTimeFormat(locale, { day: '2-digit', month: '2-digit', year: 'numeric' }).format(end);
  return `${startText} - ${endText}`;
}

function isSameDate(a: Date, b: Date) {
  return toDateKey(a) === toDateKey(b);
}

function eventOccursOn(event: CalendarEvent, dateKey: string) {
  if (event.deletedAt) return false;
  if (event.recurrence === 'none') return event.date === dateKey;
  if (dateKey < event.date) return false;
  if (event.recurrenceUntil && dateKey > event.recurrenceUntil) return false;
  if (event.recurrence === 'daily') return true;

  const start = parseDateKey(event.date);
  const current = parseDateKey(dateKey);
  return start.getDay() === current.getDay();
}

function sortEvents(a: CalendarEvent, b: CalendarEvent) {
  if (a.allDay !== b.allDay) return a.allDay ? -1 : 1;
  if (a.startTime !== b.startTime) return a.startTime.localeCompare(b.startTime);
  return a.title.localeCompare(b.title);
}

function createEmptyDraft(date: string): EventDraft {
  return {
    title: '',
    note: '',
    date,
    startTime: DEFAULT_START,
    endTime: DEFAULT_END,
    allDay: false,
    kind: 'busy',
    recurrence: 'none',
    recurrenceUntil: '',
    isImportant: false,
  };
}

function eventToDraft(event: CalendarEvent): EventDraft {
  return {
    title: event.title,
    note: event.note,
    date: event.date,
    startTime: event.startTime,
    endTime: event.endTime,
    allDay: event.allDay,
    kind: event.kind,
    recurrence: event.recurrence,
    recurrenceUntil: event.recurrenceUntil || '',
    isImportant: event.isImportant,
  };
}

function getKindText(kind: CalendarEventKind, lang: 'vi' | 'en') {
  if (kind === 'free') return lang === 'en' ? 'Free' : 'Rảnh';
  if (kind === 'note') return lang === 'en' ? 'Note' : 'Ghi chú';
  return lang === 'en' ? 'Busy' : 'Bận';
}

function getRecurrenceText(recurrence: CalendarRecurrence, lang: 'vi' | 'en') {
  if (recurrence === 'daily') return lang === 'en' ? 'Daily' : 'Hàng ngày';
  if (recurrence === 'weekly') return lang === 'en' ? 'Weekly' : 'Hàng tuần';
  return lang === 'en' ? 'No repeat' : 'Không lặp';
}

export default function CalendarScreen({
  authIdentity,
  profile,
  settings,
  onShowAuth,
  onBack,
}: CalendarScreenProps) {
  const lang = settings.language;
  const isEnglish = lang === 'en';
  const isAuthenticated = authIdentity.kind === 'authenticated';
  const todayKey = toDateKey(new Date());
  const [weekStart, setWeekStart] = useState(() => getWeekStart(new Date()));
  const [selectedDate, setSelectedDate] = useState(todayKey);
  const [spaceId, setSpaceId] = useState<string | null>(null);
  const [members, setMembers] = useState<CalendarMember[]>([]);
  const [invites, setInvites] = useState<CalendarInvite[]>([]);
  const [pendingInvites, setPendingInvites] = useState<CalendarInvite[]>([]);
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [status, setStatus] = useState<'loading' | 'syncing' | 'synced' | 'offline' | 'error'>(
    isAuthenticated ? 'loading' : 'offline'
  );
  const [error, setError] = useState('');
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);
  const [draft, setDraft] = useState<EventDraft>(() => createEmptyDraft(todayKey));
  const [isSavingEvent, setIsSavingEvent] = useState(false);
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [isInviting, setIsInviting] = useState(false);

  const weekDays = useMemo(() => {
    return Array.from({ length: 7 }, (_, index) => {
      const date = addDays(weekStart, index);
      return {
        date,
        key: toDateKey(date),
        label: WEEKDAY_LABELS[lang][index],
      };
    });
  }, [weekStart, lang]);

  const rangeStart = weekDays[0].key;
  const rangeEnd = weekDays[6].key;

  const memberById = useMemo(() => {
    return members.reduce<Record<string, CalendarMember>>((map, member) => {
      map[member.userId] = member;
      return map;
    }, {});
  }, [members]);

  const currentMember = isAuthenticated ? memberById[authIdentity.supabaseUserId] : undefined;
  const currentColor = currentMember?.color || '#f43f5e';

  const expandedEventsByDate = useMemo(() => {
    const map: Record<string, CalendarEvent[]> = {};
    weekDays.forEach(day => {
      map[day.key] = events.filter(event => eventOccursOn(event, day.key)).sort(sortEvents);
    });
    return map;
  }, [events, weekDays]);

  const selectedEvents = useMemo(() => {
    return events.filter(event => eventOccursOn(event, selectedDate)).sort(sortEvents);
  }, [events, selectedDate]);

  const refreshBundle = useCallback(async () => {
    if (!isAuthenticated) return;
    const result = await loadOrCreateCalendarBundle(authIdentity, profile);
    if (result.ok === false) {
      setError(result.message);
      setStatus('error');
      return;
    }
    setSpaceId(result.data.space.id);
    setMembers(result.data.members);
    setInvites(result.data.invites);
  }, [authIdentity, isAuthenticated, profile]);

  const refreshEvents = useCallback(async () => {
    if (!isAuthenticated || !spaceId) return;
    setStatus(prev => (prev === 'offline' ? 'offline' : 'syncing'));
    const result = await loadCalendarEvents(authIdentity, spaceId, rangeStart, rangeEnd);
    if (result.ok === false) {
      setError(result.message);
      setStatus('error');
      return;
    }
    setEvents(result.data);
    setError('');
    setStatus('synced');
  }, [authIdentity, isAuthenticated, rangeEnd, rangeStart, spaceId]);

  const refreshPendingInvites = useCallback(async () => {
    if (!isAuthenticated) return;
    const result = await loadPendingCalendarInvites(authIdentity);
    if (result.ok === true) {
      setPendingInvites(result.data);
    }
  }, [authIdentity, isAuthenticated]);

  useEffect(() => {
    if (!isAuthenticated) {
      setStatus('offline');
      return;
    }

    setStatus('loading');
    void refreshBundle();
    void refreshPendingInvites();
  }, [isAuthenticated, refreshBundle, refreshPendingInvites]);

  useEffect(() => {
    void refreshEvents();
  }, [refreshEvents]);

  useEffect(() => {
    if (!spaceId) return;
    const unsubscribe = subscribeToCalendar(
      spaceId,
      () => {
        void refreshBundle();
        void refreshEvents();
      },
      (nextStatus) => {
        if (nextStatus === 'SUBSCRIBED') setStatus('synced');
        if (nextStatus === 'CHANNEL_ERROR' || nextStatus === 'TIMED_OUT' || nextStatus === 'CLOSED') {
          setStatus('offline');
        }
      }
    );
    return () => {
      unsubscribe?.();
    };
  }, [refreshBundle, refreshEvents, spaceId]);

  const openCreateModal = (dateKey = selectedDate) => {
    audioSynth.playPop();
    setEditingEvent(null);
    setDraft(createEmptyDraft(dateKey));
    setIsEventModalOpen(true);
  };

  const openEditModal = (event: CalendarEvent) => {
    audioSynth.playPop();
    setEditingEvent(event);
    setDraft(eventToDraft(event));
    setIsEventModalOpen(true);
  };

  const closeEventModal = () => {
    setIsEventModalOpen(false);
    setEditingEvent(null);
    setDraft(createEmptyDraft(selectedDate));
  };

  const handleSaveEvent = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!isAuthenticated || !spaceId || !draft.title.trim()) return;
    if (!draft.allDay && draft.endTime <= draft.startTime) {
      setError(isEnglish ? 'End time must be after start time.' : 'Giờ kết thúc cần sau giờ bắt đầu.');
      return;
    }
    if (draft.recurrence !== 'none' && draft.recurrenceUntil && draft.recurrenceUntil < draft.date) {
      setError(isEnglish ? 'Repeat end date is invalid.' : 'Ngày kết thúc lặp chưa hợp lệ.');
      return;
    }

    setIsSavingEvent(true);
    const input: CalendarEventInput = {
      title: draft.title,
      note: draft.note,
      date: draft.date,
      startTime: draft.startTime,
      endTime: draft.endTime,
      allDay: draft.allDay,
      kind: draft.kind,
      color: currentColor,
      isImportant: draft.isImportant,
      recurrence: draft.recurrence,
      recurrenceUntil: draft.recurrence === 'none' ? null : draft.recurrenceUntil || null,
    };

    const result = editingEvent
      ? await updateCalendarEvent(authIdentity, editingEvent.id, input)
      : await createCalendarEvent(authIdentity, spaceId, input);

    setIsSavingEvent(false);
    if (result.ok === false) {
      setError(result.message);
      setStatus('error');
      return;
    }

    audioSynth.playSuccess();
    closeEventModal();
    void refreshEvents();
  };

  const handleDeleteEvent = async (event: CalendarEvent) => {
    if (!isAuthenticated) return;
    const confirmText = isEnglish
      ? 'Delete this schedule? Repeating schedules will be removed as one series.'
      : 'Xóa lịch này? Lịch lặp sẽ được xóa như một chuỗi.';
    if (!confirm(confirmText)) return;

    const result = await deleteCalendarEvent(authIdentity, event.id);
    if (result.ok === false) {
      setError(result.message);
      setStatus('error');
      return;
    }
    audioSynth.playSwipe();
    void refreshEvents();
  };

  const handleCreateInvite = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!spaceId) return;
    setIsInviting(true);
    const result = await createCalendarInvite(authIdentity, spaceId, inviteEmail);
    setIsInviting(false);
    if (result.ok === false) {
      setError(result.message);
      setStatus('error');
      return;
    }
    audioSynth.playSuccess();
    setInviteEmail('');
    setIsInviteModalOpen(false);
    void refreshBundle();
  };

  const handleAcceptInvite = async (invite: CalendarInvite) => {
    const result = await acceptCalendarInvite(authIdentity, profile, invite);
    if (result.ok === false) {
      setError(result.message);
      setStatus('error');
      return;
    }
    audioSynth.playSuccess();
    setPendingInvites([]);
    void refreshBundle();
  };

  const statusContent = (() => {
    if (status === 'syncing' || status === 'loading') {
      return {
        icon: <RefreshCcw className="w-3.5 h-3.5 animate-spin" />,
        text: isEnglish ? 'Syncing' : 'Đang đồng bộ',
        className: 'text-amber-600 bg-amber-50 border-amber-100 dark:bg-amber-950/20 dark:border-amber-900/40',
      };
    }
    if (status === 'synced') {
      return {
        icon: <Wifi className="w-3.5 h-3.5" />,
        text: isEnglish ? 'Synced' : 'Đã đồng bộ',
        className: 'text-emerald-600 bg-emerald-50 border-emerald-100 dark:bg-emerald-950/20 dark:border-emerald-900/40',
      };
    }
    return {
      icon: <WifiOff className="w-3.5 h-3.5" />,
      text: isEnglish ? 'Offline' : 'Mất kết nối',
      className: 'text-zinc-500 bg-zinc-50 border-zinc-100 dark:bg-zinc-900 dark:border-zinc-800',
    };
  })();

  if (!isAuthenticated) {
    return (
      <div id="calendar-screen" className="space-y-6 pb-20 lg:pb-10 animate-fade-in">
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
            <h2 className="font-serif text-2xl font-bold text-zinc-900 dark:text-zinc-100">
              {isEnglish ? 'Shared Calendar' : 'Lịch của chúng mình'}
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              {isEnglish ? 'Sign in to sync schedules with your partner.' : 'Đăng nhập để đồng bộ lịch với người ấy.'}
            </p>
          </div>
        </div>

        <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-rose-50 dark:bg-rose-950/25 border border-rose-100 dark:border-rose-900/40 text-rose-500 flex items-center justify-center">
            <CalendarDays className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-serif text-xl font-black text-zinc-900 dark:text-zinc-100">
              {isEnglish ? 'Online calendar needs an account' : 'Lịch online cần tài khoản'}
            </h3>
            <p className="mt-1 text-sm font-semibold text-zinc-500 dark:text-zinc-400 leading-relaxed">
              {isEnglish
                ? 'Both of you can add schedules at the same time after signing in.'
                : 'Sau khi đăng nhập, cả hai có thể thêm lịch cùng lúc và thấy thay đổi ngay.'}
            </p>
          </div>
          <button
            onClick={() => {
              audioSynth.playPop();
              onShowAuth();
            }}
            className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-500 text-white text-sm font-black shadow-lg cursor-pointer"
          >
            {isEnglish ? 'Sign in' : 'Đăng nhập'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div id="calendar-screen" className="space-y-5 pb-20 lg:pb-10 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={() => {
              audioSynth.playPop();
              onBack();
            }}
            className="p-2 border border-zinc-100 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-full text-zinc-600 dark:text-zinc-400 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <h2 className="font-serif text-2xl font-bold text-zinc-900 dark:text-zinc-100">
              {isEnglish ? 'Shared Calendar' : 'Lịch của chúng mình'}
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              {isEnglish ? 'This week, side by side.' : 'Tuần này, nhìn lịch của nhau thật nhanh.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-black ${statusContent.className}`}>
            {statusContent.icon}
            {statusContent.text}
          </span>
          <button
            onClick={() => {
              audioSynth.playPop();
              setIsInviteModalOpen(true);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm font-black text-zinc-600 dark:text-zinc-300 hover:text-rose-500 hover:bg-rose-50/60 dark:hover:bg-zinc-900 cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            {isEnglish ? 'Invite' : 'Mời'}
          </button>
          <button
            onClick={() => openCreateModal(selectedDate)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-500 text-white text-sm font-black shadow-soft cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            {isEnglish ? 'Add' : 'Thêm'}
          </button>
        </div>
      </div>

      {error && (
        <div className="p-3 rounded-2xl border border-rose-100 dark:border-rose-900/50 bg-rose-50 dark:bg-rose-950/25 text-rose-600 dark:text-rose-300 text-sm font-semibold flex gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {pendingInvites.length > 0 && (
        <div className="p-4 rounded-3xl border border-teal-100 dark:border-teal-900/40 bg-teal-50/70 dark:bg-teal-950/20 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-sm font-black text-teal-700 dark:text-teal-200">
              {isEnglish ? 'You have a calendar invitation' : 'Bạn có lời mời dùng chung lịch'}
            </h3>
            <p className="text-sm font-semibold text-teal-700/75 dark:text-teal-200/80">
              {pendingInvites[0].email}
            </p>
          </div>
          <button
            onClick={() => handleAcceptInvite(pendingInvites[0])}
            className="px-4 py-2 rounded-xl bg-teal-500 text-white text-sm font-black cursor-pointer"
          >
            {isEnglish ? 'Accept' : 'Nhận lời'}
          </button>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              audioSynth.playPop();
              setWeekStart(prev => addDays(prev, -7));
            }}
            className="p-2 rounded-xl border border-zinc-100 dark:border-zinc-800 text-zinc-500 hover:text-rose-500 hover:bg-zinc-50 dark:hover:bg-zinc-900 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="min-w-[170px] text-center">
            <span className="block text-sm font-black text-zinc-800 dark:text-zinc-100">{formatShortRange(weekStart, lang)}</span>
            <span className="block text-xs font-semibold text-zinc-400">{isEnglish ? 'Week view' : 'Xem theo tuần'}</span>
          </div>
          <button
            onClick={() => {
              audioSynth.playPop();
              setWeekStart(prev => addDays(prev, 7));
            }}
            className="p-2 rounded-xl border border-zinc-100 dark:border-zinc-800 text-zinc-500 hover:text-rose-500 hover:bg-zinc-50 dark:hover:bg-zinc-900 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <button
          onClick={() => {
            audioSynth.playPop();
            const now = new Date();
            setWeekStart(getWeekStart(now));
            setSelectedDate(toDateKey(now));
          }}
          className="px-3 py-2 rounded-xl border border-zinc-100 dark:border-zinc-800 text-sm font-black text-zinc-500 dark:text-zinc-400 hover:text-rose-500 cursor-pointer"
        >
          {isEnglish ? 'Today' : 'Hôm nay'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px] gap-5">
        <div className="grid grid-cols-7 gap-2 min-w-0">
          {weekDays.map((day) => {
            const dayEvents = expandedEventsByDate[day.key] || [];
            const isSelected = selectedDate === day.key;
            const isToday = isSameDate(day.date, new Date());
            return (
              <button
                key={day.key}
                onClick={() => {
                  audioSynth.playPop();
                  setSelectedDate(day.key);
                }}
                className={`min-h-[138px] lg:min-h-[190px] rounded-2xl border p-2 text-left transition-all cursor-pointer min-w-0 ${
                  isSelected
                    ? 'border-rose-300 bg-rose-50/50 dark:bg-rose-950/20 dark:border-rose-900/50 shadow-soft'
                    : 'border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-rose-200'
                }`}
              >
                <div className="flex items-start justify-between gap-1">
                  <div>
                    <span className="block text-[11px] sm:text-xs font-black uppercase text-zinc-400">{day.label}</span>
                    <span className={`block text-lg font-serif font-black ${isToday ? 'text-rose-500' : 'text-zinc-900 dark:text-zinc-100'}`}>
                      {day.date.getDate()}
                    </span>
                  </div>
                  {dayEvents.length > 0 && (
                    <span className="rounded-full bg-zinc-100 dark:bg-zinc-950 px-1.5 py-0.5 text-[10px] font-black text-zinc-500">
                      {dayEvents.length}
                    </span>
                  )}
                </div>

                <div className="mt-2 space-y-1">
                  {dayEvents.slice(0, 3).map(event => {
                    const owner = memberById[event.ownerUserId];
                    return (
                      <div
                        key={`${event.id}-${day.key}`}
                        className="rounded-lg border bg-white/80 dark:bg-zinc-950/60 px-2 py-1 overflow-hidden"
                        style={{ borderColor: event.color }}
                      >
                        <span className="block truncate text-[11px] font-black text-zinc-800 dark:text-zinc-100">
                          {event.isImportant && '★ '}
                          {event.allDay ? (isEnglish ? 'All day' : 'Cả ngày') : event.startTime}
                        </span>
                        <span className="block truncate text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
                          {event.title}
                        </span>
                        {owner && (
                          <span className="block truncate text-[10px] font-bold text-zinc-400">{owner.displayName}</span>
                        )}
                      </div>
                    );
                  })}
                  {dayEvents.length > 3 && (
                    <span className="block text-[11px] font-black text-zinc-400">
                      +{dayEvents.length - 3}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        <aside className="space-y-3">
          <div className="rounded-3xl border border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-serif text-xl font-black text-zinc-900 dark:text-zinc-100">
                  {formatLongDate(selectedDate, lang)}
                </h3>
                <p className="text-sm font-semibold text-zinc-500 dark:text-zinc-400">
                  {selectedEvents.length > 0
                    ? (isEnglish ? `${selectedEvents.length} schedules` : `${selectedEvents.length} lịch`)
                    : (isEnglish ? 'No schedules yet' : 'Chưa có lịch')}
                </p>
              </div>
              <button
                onClick={() => openCreateModal(selectedDate)}
                className="p-2 rounded-xl bg-rose-500 text-white cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 space-y-2">
              {selectedEvents.length === 0 ? (
                <div className="py-10 text-center rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 text-sm font-semibold text-zinc-400">
                  {isEnglish ? 'Tap add to make a simple plan.' : 'Bấm thêm để ghi nhanh lịch nhé.'}
                </div>
              ) : (
                selectedEvents.map(event => {
                  const owner = memberById[event.ownerUserId];
                  const isMine = event.ownerUserId === authIdentity.supabaseUserId;
                  return (
                    <div
                      key={`${event.id}-${selectedDate}-detail`}
                      className="rounded-2xl border border-zinc-100 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/40 p-3"
                    >
                      <div className="flex items-start gap-3">
                        <span className="mt-1 h-3 w-3 rounded-full shrink-0" style={{ backgroundColor: event.color }} />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <h4 className="text-sm font-black text-zinc-900 dark:text-zinc-100 leading-snug">
                              {event.title}
                            </h4>
                            {event.isImportant && <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />}
                          </div>
                          <p className="mt-1 text-xs font-bold text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5 flex-wrap">
                            <Clock className="w-3.5 h-3.5" />
                            {event.allDay ? (isEnglish ? 'All day' : 'Cả ngày') : `${event.startTime} - ${event.endTime}`}
                            <span>•</span>
                            <span>{owner?.displayName || (isEnglish ? 'Partner' : 'Người ấy')}</span>
                            <span>•</span>
                            <span>{getKindText(event.kind, lang)}</span>
                            {event.recurrence !== 'none' && (
                              <>
                                <span>•</span>
                                <span>{getRecurrenceText(event.recurrence, lang)}</span>
                              </>
                            )}
                          </p>
                          {event.note && (
                            <p className="mt-2 text-sm font-medium text-zinc-600 dark:text-zinc-300 leading-relaxed">
                              {event.note}
                            </p>
                          )}
                        </div>
                        {isMine && (
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              onClick={() => openEditModal(event)}
                              className="p-1.5 rounded-lg text-zinc-400 hover:text-rose-500 hover:bg-white dark:hover:bg-zinc-900 cursor-pointer"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteEvent(event)}
                              className="p-1.5 rounded-lg text-zinc-400 hover:text-rose-500 hover:bg-white dark:hover:bg-zinc-900 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="rounded-3xl border border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
            <h3 className="text-sm font-black text-zinc-800 dark:text-zinc-100">
              {isEnglish ? 'People' : 'Hai người'}
            </h3>
            <div className="mt-3 space-y-2">
              {members.map(member => (
                <div key={member.id} className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="h-3 w-3 rounded-full shrink-0" style={{ backgroundColor: member.color }} />
                    <span className="truncate text-sm font-bold text-zinc-700 dark:text-zinc-200">{member.displayName}</span>
                  </div>
                  <span className="text-xs font-black text-zinc-400">{member.role === 'owner' ? (isEnglish ? 'Owner' : 'Chủ') : (isEnglish ? 'Member' : 'Thành viên')}</span>
                </div>
              ))}
              {invites.length > 0 && (
                <div className="border-t border-zinc-100 dark:border-zinc-800 pt-2 space-y-1">
                  {invites.map(invite => (
                    <div key={invite.id} className="flex items-center gap-2 text-xs font-bold text-zinc-400">
                      <Mail className="w-3.5 h-3.5" />
                      <span className="truncate">{invite.email}</span>
                      <span>{isEnglish ? 'invited' : 'đã mời'}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>

      {isEventModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/45 backdrop-blur-sm p-4">
          <form
            onSubmit={handleSaveEvent}
            className="w-full max-w-lg max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 p-5 shadow-soft dark:shadow-soft-dark space-y-4"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-serif text-2xl font-black text-zinc-900 dark:text-zinc-100">
                  {editingEvent ? (isEnglish ? 'Edit schedule' : 'Sửa lịch') : (isEnglish ? 'Add schedule' : 'Thêm lịch')}
                </h3>
                <p className="text-sm font-semibold text-zinc-500 dark:text-zinc-400">
                  {isEnglish ? 'Keep it short and easy to read.' : 'Ghi ngắn gọn để cả hai dễ nhìn.'}
                </p>
              </div>
              <button type="button" onClick={closeEventModal} className="p-2 rounded-full text-zinc-400 hover:text-rose-500 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <label className="block space-y-1.5">
              <span className="text-xs font-black uppercase tracking-wider text-zinc-500">{isEnglish ? 'Title' : 'Nội dung'}</span>
              <input
                value={draft.title}
                onChange={(event) => setDraft(prev => ({ ...prev, title: event.target.value }))}
                maxLength={80}
                required
                placeholder={isEnglish ? 'Class, work, date night...' : 'Đi học, đi làm, hẹn hò...'}
                className="w-full px-4 py-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm font-semibold focus:outline-none focus:border-rose-400"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block space-y-1.5">
                <span className="text-xs font-black uppercase tracking-wider text-zinc-500">{isEnglish ? 'Date' : 'Ngày'}</span>
                <input
                  type="date"
                  value={draft.date}
                  onChange={(event) => setDraft(prev => ({ ...prev, date: event.target.value }))}
                  required
                  className="w-full px-4 py-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm font-semibold focus:outline-none focus:border-rose-400"
                />
              </label>
              <label className="flex items-center gap-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-4 py-3 mt-5 sm:mt-6 cursor-pointer">
                <input
                  type="checkbox"
                  checked={draft.allDay}
                  onChange={(event) => setDraft(prev => ({ ...prev, allDay: event.target.checked }))}
                  className="accent-rose-500"
                />
                <span className="text-sm font-black text-zinc-700 dark:text-zinc-200">{isEnglish ? 'All day' : 'Cả ngày'}</span>
              </label>
            </div>

            {!draft.allDay && (
              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1.5">
                  <span className="text-xs font-black uppercase tracking-wider text-zinc-500">{isEnglish ? 'Start' : 'Bắt đầu'}</span>
                  <input
                    type="time"
                    value={draft.startTime}
                    onChange={(event) => setDraft(prev => ({ ...prev, startTime: event.target.value }))}
                    className="w-full px-4 py-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm font-semibold focus:outline-none focus:border-rose-400"
                  />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs font-black uppercase tracking-wider text-zinc-500">{isEnglish ? 'End' : 'Kết thúc'}</span>
                  <input
                    type="time"
                    value={draft.endTime}
                    onChange={(event) => setDraft(prev => ({ ...prev, endTime: event.target.value }))}
                    className="w-full px-4 py-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm font-semibold focus:outline-none focus:border-rose-400"
                  />
                </label>
              </div>
            )}

            <div className="grid grid-cols-3 gap-2">
              {(['busy', 'free', 'note'] as CalendarEventKind[]).map(kind => (
                <button
                  key={kind}
                  type="button"
                  onClick={() => {
                    audioSynth.playPop();
                    setDraft(prev => ({ ...prev, kind }));
                  }}
                  className={`py-2.5 rounded-xl border text-sm font-black cursor-pointer ${
                    draft.kind === kind
                      ? 'border-rose-300 bg-rose-50 text-rose-500 dark:bg-rose-950/20 dark:border-rose-900/50'
                      : 'border-zinc-200 dark:border-zinc-800 text-zinc-500'
                  }`}
                >
                  {getKindText(kind, lang)}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block space-y-1.5">
                <span className="text-xs font-black uppercase tracking-wider text-zinc-500">{isEnglish ? 'Repeat' : 'Lặp lại'}</span>
                <select
                  value={draft.recurrence}
                  onChange={(event) => setDraft(prev => ({ ...prev, recurrence: event.target.value as CalendarRecurrence }))}
                  className="w-full px-4 py-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm font-semibold focus:outline-none focus:border-rose-400"
                >
                  <option value="none">{getRecurrenceText('none', lang)}</option>
                  <option value="daily">{getRecurrenceText('daily', lang)}</option>
                  <option value="weekly">{getRecurrenceText('weekly', lang)}</option>
                </select>
              </label>
              {draft.recurrence !== 'none' && (
                <label className="block space-y-1.5">
                  <span className="text-xs font-black uppercase tracking-wider text-zinc-500">{isEnglish ? 'Until' : 'Đến ngày'}</span>
                  <input
                    type="date"
                    value={draft.recurrenceUntil}
                    onChange={(event) => setDraft(prev => ({ ...prev, recurrenceUntil: event.target.value }))}
                    className="w-full px-4 py-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm font-semibold focus:outline-none focus:border-rose-400"
                  />
                </label>
              )}
            </div>

            <label className="flex items-center gap-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 px-4 py-3 cursor-pointer">
              <input
                type="checkbox"
                checked={draft.isImportant}
                onChange={(event) => setDraft(prev => ({ ...prev, isImportant: event.target.checked }))}
                className="accent-rose-500"
              />
              <span className="text-sm font-black text-zinc-700 dark:text-zinc-200">{isEnglish ? 'Important' : 'Quan trọng'}</span>
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-black uppercase tracking-wider text-zinc-500">{isEnglish ? 'Note' : 'Ghi chú'}</span>
              <textarea
                value={draft.note}
                onChange={(event) => setDraft(prev => ({ ...prev, note: event.target.value }))}
                rows={3}
                maxLength={240}
                className="w-full px-4 py-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm font-semibold focus:outline-none focus:border-rose-400 resize-none"
              />
            </label>

            <button
              type="submit"
              disabled={isSavingEvent}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-500 text-white text-sm font-black shadow-lg disabled:opacity-60 cursor-pointer flex items-center justify-center gap-2"
            >
              {isSavingEvent ? (isEnglish ? 'Saving...' : 'Đang lưu...') : (isEnglish ? 'Save' : 'Lưu lịch')}
              {!isSavingEvent && <Check className="w-4 h-4" />}
            </button>
          </form>
        </div>
      )}

      {isInviteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/45 backdrop-blur-sm p-4">
          <form
            onSubmit={handleCreateInvite}
            className="w-full max-w-md rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 p-5 shadow-soft dark:shadow-soft-dark space-y-4"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-serif text-2xl font-black text-zinc-900 dark:text-zinc-100">
                  {isEnglish ? 'Invite partner' : 'Mời người ấy'}
                </h3>
                <p className="text-sm font-semibold text-zinc-500 dark:text-zinc-400">
                  {isEnglish ? 'They can accept after signing in with this email.' : 'Người ấy đăng nhập bằng email này để nhận lời mời.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsInviteModalOpen(false)}
                className="p-2 rounded-full text-zinc-400 hover:text-rose-500 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <label className="block space-y-1.5">
              <span className="text-xs font-black uppercase tracking-wider text-zinc-500">Email</span>
              <span className="relative block">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                <input
                  type="email"
                  value={inviteEmail}
                  onChange={(event) => setInviteEmail(event.target.value)}
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm font-semibold focus:outline-none focus:border-rose-400"
                />
              </span>
            </label>

            <button
              type="submit"
              disabled={isInviting}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-500 text-white text-sm font-black shadow-lg disabled:opacity-60 cursor-pointer"
            >
              {isInviting ? (isEnglish ? 'Inviting...' : 'Đang mời...') : (isEnglish ? 'Send invitation' : 'Gửi lời mời')}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
