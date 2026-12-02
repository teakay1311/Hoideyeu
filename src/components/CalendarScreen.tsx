/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertCircle,
  ArrowLeft,
  CalendarDays,
  Check,
  CheckSquare,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Edit3,
  List,
  ListChecks,
  Mail,
  Palette,
  Plus,
  RefreshCcw,
  Search,
  Star,
  Trash2,
  UserPlus,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import type {
  CalendarEvent,
  CalendarEventKind,
  CalendarEventInput,
  CalendarInvite,
  CalendarMember,
  CalendarRecurrence,
  UserProfile,
  UserSettings,
} from '../types';
import type { AuthIdentity } from '../utils/auth';
import {
  acceptCalendarInvite,
  type CalendarSpaceSummary,
  createCalendarEvent,
  createCalendarInvite,
  deleteCalendarEvent,
  deleteCalendarEvents,
  loadCalendarEvents,
  loadOrCreateCalendarBundle,
  loadPendingCalendarInvites,
  selectActiveCalendarSpace,
  subscribeToCalendar,
  updateCalendarEvent,
  updateCalendarMemberColors,
} from '../utils/calendarSync';
import { audioSynth } from '../utils/audio';
import {
  calendarEventOccursOn,
  filterCalendarEvents,
  findCalendarConflicts,
  getCalendarMonthGridDayCount,
  getUniqueOwnedCalendarEvents,
  MAX_BULK_DELETE_EVENTS,
  moveCalendarDateKey,
  shiftCalendarDateKey,
  sortCalendarEvents,
  type CalendarOwnerFilter,
} from '../utils/calendarFeatures';
import {
  areCalendarMemberColorsUnique,
  CALENDAR_BRIGHT_MEMBER_COLORS,
  CALENDAR_DEEP_MEMBER_COLORS,
  getCalendarColorErrorMessage,
  getReadableTextColor,
  isHexColor,
} from '../utils/calendarAppearance';

const DEFAULT_START = '09:00';
const DEFAULT_END = '10:00';
const WEEKDAY_LABELS = {
  vi: ['Th 2', 'Th 3', 'Th 4', 'Th 5', 'Th 6', 'Th 7', 'CN'],
  en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
};
const WEEKDAY_VALUES = [1, 2, 3, 4, 5, 6, 7] as const;

type ViewMode = 'calendar' | 'list';
type EventModalMode = 'create' | 'edit' | 'duplicate';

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
  endDate: string;
  startTime: string;
  endTime: string;
  allDay: boolean;
  kind: CalendarEventKind;
  isImportant: boolean;
  recurrence: CalendarRecurrence;
  recurrenceUntil: string;
  recurrenceWeekdays: number[];
}

interface CalendarOccurrence {
  event: CalendarEvent;
  dateKey: string;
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

function addDateKeyDays(dateKey: string, amount: number) {
  const date = parseDateKey(dateKey);
  date.setDate(date.getDate() + amount);
  return toDateKey(date);
}

function addDays(date: Date, amount: number) {
  const next = new Date(date);
  next.setDate(next.getDate() + amount);
  return next;
}

function getMonthStart(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function getWeekStart(date: Date) {
  const next = new Date(date);
  next.setHours(0, 0, 0, 0);
  const day = next.getDay();
  next.setDate(next.getDate() + (day === 0 ? -6 : 1 - day));
  return next;
}

function getDaysInMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
}

function getMonthGridDays(monthStart: Date) {
  const gridStart = getWeekStart(monthStart);
  return Array.from({ length: getCalendarMonthGridDayCount(monthStart) }, (_, index) => {
    const date = addDays(gridStart, index);
    return {
      date,
      key: toDateKey(date),
      inCurrentMonth: date.getMonth() === monthStart.getMonth(),
      isWeekend: date.getDay() === 0 || date.getDay() === 6,
    };
  });
}

function formatMonthTitle(date: Date, lang: 'vi' | 'en') {
  if (lang === 'en') {
    return new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(date);
  }
  return `tháng ${date.getMonth() + 1} năm ${date.getFullYear()}`;
}

function formatLongDate(dateKey: string, lang: 'vi' | 'en') {
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'vi-VN', {
    weekday: 'long',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(parseDateKey(dateKey));
}

function isSameDate(a: Date, b: Date) {
  return toDateKey(a) === toDateKey(b);
}

function getDateRangeLength(startDate: string, endDate: string) {
  const start = parseDateKey(startDate);
  const end = parseDateKey(endDate);
  return Math.round((
    Date.UTC(end.getFullYear(), end.getMonth(), end.getDate())
    - Date.UTC(start.getFullYear(), start.getMonth(), start.getDate())
  ) / (24 * 60 * 60 * 1000));
}

function formatEventDateRange(event: CalendarEvent, lang: 'vi' | 'en') {
  if (event.date === event.endDate) return formatLongDate(event.date, lang);
  const formatter = new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
  return `${formatter.format(parseDateKey(event.date))} - ${formatter.format(parseDateKey(event.endDate))}`;
}

function getOccurrenceTimeLabel(event: CalendarEvent, dateKey: string, lang: 'vi' | 'en') {
  if (event.allDay) return lang === 'en' ? 'All day' : 'Cả ngày';
  if (event.date === event.endDate) return `${event.startTime} - ${event.endTime}`;
  if (dateKey === event.date) return `${event.startTime} →`;
  if (dateKey === event.endDate) return `→ ${event.endTime}`;
  return lang === 'en' ? 'In progress' : 'Đang diễn ra';
}

function getIsoWeekday(dateKey: string) {
  const day = parseDateKey(dateKey).getDay();
  return day === 0 ? 7 : day;
}

function formatWeekdayList(weekdays: number[], lang: 'vi' | 'en') {
  const labels = WEEKDAY_LABELS[lang];
  return [...new Set(weekdays)]
    .sort((a, b) => a - b)
    .map(day => labels[day - 1])
    .filter(Boolean)
    .join(', ');
}

function sortOccurrences(a: CalendarOccurrence, b: CalendarOccurrence) {
  if (a.dateKey !== b.dateKey) return a.dateKey.localeCompare(b.dateKey);
  return sortCalendarEvents(a.event, b.event);
}

function createEmptyDraft(date: string): EventDraft {
  return {
    title: '',
    note: '',
    date,
    endDate: date,
    startTime: DEFAULT_START,
    endTime: DEFAULT_END,
    allDay: false,
    kind: 'busy',
    isImportant: false,
    recurrence: 'none',
    recurrenceUntil: '',
    recurrenceWeekdays: [],
  };
}

function eventToDraft(event: CalendarEvent): EventDraft {
  const recurrence = event.recurrence === 'weekly' ? 'custom' : event.recurrence;
  const recurrenceWeekdays =
    event.recurrence === 'custom'
      ? event.recurrenceWeekdays
      : event.recurrence === 'weekly'
        ? [getIsoWeekday(event.date)]
        : [];

  return {
    title: event.title,
    note: event.note,
    date: event.date,
    endDate: event.endDate,
    startTime: event.startTime,
    endTime: event.endTime,
    allDay: event.allDay,
    kind: event.kind,
    isImportant: event.isImportant,
    recurrence,
    recurrenceUntil: event.recurrenceUntil || '',
    recurrenceWeekdays,
  };
}

function getRecurrenceText(recurrence: CalendarRecurrence, lang: 'vi' | 'en') {
  if (recurrence === 'daily') return lang === 'en' ? 'Daily' : 'Hàng ngày';
  if (recurrence === 'weekly') return lang === 'en' ? 'Weekly' : 'Hàng tuần';
  if (recurrence === 'custom') return lang === 'en' ? 'Custom days' : 'Theo thứ';
  return lang === 'en' ? 'No repeat' : 'Không lặp';
}

function getRecurrenceDetail(event: CalendarEvent, lang: 'vi' | 'en') {
  if (event.recurrence === 'none') return '';
  const base = getRecurrenceText(event.recurrence, lang);
  if (event.recurrence === 'custom' && event.recurrenceWeekdays.length > 0) {
    return `${base}: ${formatWeekdayList(event.recurrenceWeekdays, lang)}`;
  }
  return base;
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
  const today = new Date();
  const todayKey = toDateKey(today);

  const [viewMode, setViewMode] = useState<ViewMode>('calendar');
  const [ownerFilter, setOwnerFilter] = useState<CalendarOwnerFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [monthCursor, setMonthCursor] = useState(() => getMonthStart(today));
  const [selectedDate, setSelectedDate] = useState(todayKey);
  const [spaceId, setSpaceId] = useState<string | null>(null);
  const [spaces, setSpaces] = useState<CalendarSpaceSummary[]>([]);
  const [members, setMembers] = useState<CalendarMember[]>([]);
  const [invites, setInvites] = useState<CalendarInvite[]>([]);
  const [pendingInvites, setPendingInvites] = useState<CalendarInvite[]>([]);
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [status, setStatus] = useState<'loading' | 'syncing' | 'synced' | 'offline' | 'error'>(
    isAuthenticated ? 'loading' : 'offline'
  );
  const [error, setError] = useState('');
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [eventModalError, setEventModalError] = useState('');
  const [eventModalMode, setEventModalMode] = useState<EventModalMode>('create');
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);
  const [selectedOccurrenceDetail, setSelectedOccurrenceDetail] = useState<CalendarOccurrence | null>(null);
  const [draft, setDraft] = useState<EventDraft>(() => createEmptyDraft(todayKey));
  const [conflicts, setConflicts] = useState<CalendarEvent[]>([]);
  const [isCheckingConflicts, setIsCheckingConflicts] = useState(false);
  const [isSavingEvent, setIsSavingEvent] = useState(false);
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [inviteModalError, setInviteModalError] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [isInviting, setIsInviting] = useState(false);
  const [isMonthPickerOpen, setIsMonthPickerOpen] = useState(false);
  const [monthPickerYear, setMonthPickerYear] = useState(() => today.getFullYear());
  const [isColorModalOpen, setIsColorModalOpen] = useState(false);
  const [colorDrafts, setColorDrafts] = useState<Record<string, string>>({});
  const [colorError, setColorError] = useState('');
  const [isSavingColors, setIsSavingColors] = useState(false);
  const [isSelectionMode, setIsSelectionMode] = useState(false);
  const [selectedEventIds, setSelectedEventIds] = useState<string[]>([]);
  const [isDeletingSelected, setIsDeletingSelected] = useState(false);
  const bundleRequestIdRef = useRef(0);
  const eventsRequestIdRef = useRef(0);
  const pendingInvitesRequestIdRef = useRef(0);

  const visibleDays = useMemo(() => getMonthGridDays(monthCursor), [monthCursor]);
  const visibleWeekCount = visibleDays.length / 7;
  const rangeStart = visibleDays[0].key;
  const rangeEnd = visibleDays[visibleDays.length - 1].key;

  const monthDateKeys = useMemo(() => {
    return Array.from({ length: getDaysInMonth(monthCursor) }, (_, index) => {
      return toDateKey(new Date(monthCursor.getFullYear(), monthCursor.getMonth(), index + 1));
    });
  }, [monthCursor]);

  const memberById = useMemo(() => {
    return members.reduce<Record<string, CalendarMember>>((map, member) => {
      map[member.userId] = member;
      return map;
    }, {});
  }, [members]);

  const currentMember = isAuthenticated ? memberById[authIdentity.userId] : undefined;
  const currentColor = currentMember?.color || '#f43f5e';
  const getEventDisplayColor = (event: CalendarEvent) => memberById[event.ownerUserId]?.color || event.color;
  const currentUserId = isAuthenticated ? authIdentity.userId : '';
  const filteredEvents = useMemo(
    () => filterCalendarEvents(events, ownerFilter, currentUserId, searchQuery),
    [currentUserId, events, ownerFilter, searchQuery]
  );
  const hasActiveCalendarFilters = ownerFilter !== 'all' || searchQuery.trim().length > 0;

  const occurrencesByDate = useMemo(() => {
    const map: Record<string, CalendarOccurrence[]> = {};
    visibleDays.forEach(day => {
      map[day.key] = filteredEvents
        .filter(event => calendarEventOccursOn(event, day.key))
        .sort(sortCalendarEvents)
        .map(event => ({ event, dateKey: day.key }));
    });
    return map;
  }, [filteredEvents, visibleDays]);

  const selectedOccurrences = useMemo(() => {
    return filteredEvents
      .filter(event => calendarEventOccursOn(event, selectedDate))
      .sort(sortCalendarEvents)
      .map(event => ({ event, dateKey: selectedDate }));
  }, [filteredEvents, selectedDate]);

  const monthOccurrences = useMemo(() => {
    const monthStartKey = monthDateKeys[0];
    const monthEndKey = monthDateKeys[monthDateKeys.length - 1];
    return filteredEvents
      .flatMap(event => {
        if (event.recurrence === 'none' && event.endDate > event.date) {
          if (event.date > monthEndKey || event.endDate < monthStartKey) return [];
          return [{ event, dateKey: event.date < monthStartKey ? monthStartKey : event.date }];
        }
        return monthDateKeys
          .filter(dateKey => calendarEventOccursOn(event, dateKey))
          .map(dateKey => ({ event, dateKey }));
      })
      .sort(sortOccurrences);
  }, [filteredEvents, monthDateKeys]);

  const selectableMonthEvents = useMemo(() => {
    return getUniqueOwnedCalendarEvents(
      monthOccurrences.map(({ event }) => event),
      currentUserId
    ).sort(sortCalendarEvents);
  }, [currentUserId, monthOccurrences]);
  const selectableBatchEventIds = useMemo(
    () => selectableMonthEvents.slice(0, MAX_BULK_DELETE_EVENTS).map(event => event.id),
    [selectableMonthEvents]
  );

  const refreshBundle = useCallback(async (preferredSpaceId?: string) => {
    const requestId = ++bundleRequestIdRef.current;
    if (!isAuthenticated) return;
    const result = await loadOrCreateCalendarBundle(authIdentity, profile, preferredSpaceId);
    if (requestId !== bundleRequestIdRef.current) return;
    if (result.ok === false) {
      setError(result.message);
      setStatus('error');
      return;
    }
    setSpaceId(result.data.space.id);
    setSpaces(result.data.spaces);
    setMembers(result.data.members);
    setInvites(result.data.invites);
  }, [authIdentity, isAuthenticated, profile]);

  const refreshEvents = useCallback(async () => {
    const requestId = ++eventsRequestIdRef.current;
    if (!isAuthenticated || !spaceId) return;
    setStatus(prev => (prev === 'offline' ? 'offline' : 'syncing'));
    const result = await loadCalendarEvents(authIdentity, spaceId, rangeStart, rangeEnd);
    if (requestId !== eventsRequestIdRef.current) return;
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
    const requestId = ++pendingInvitesRequestIdRef.current;
    if (!isAuthenticated) return;
    const result = await loadPendingCalendarInvites(authIdentity);
    if (requestId !== pendingInvitesRequestIdRef.current) return;
    if (result.ok === true) {
      setPendingInvites(result.data);
    }
  }, [authIdentity, isAuthenticated]);

  useEffect(() => {
    return () => {
      bundleRequestIdRef.current += 1;
      eventsRequestIdRef.current += 1;
      pendingInvitesRequestIdRef.current += 1;
    };
  }, []);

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
    setSelectedEventIds(current => current.filter(id => (
      events.some(event => event.id === id && event.ownerUserId === currentUserId)
    )));
  }, [currentUserId, events]);

  useEffect(() => {
    setIsSelectionMode(false);
    setSelectedEventIds([]);
  }, [spaceId, rangeStart, rangeEnd, ownerFilter, searchQuery]);

  useEffect(() => {
    if (!spaceId) return;
    const unsubscribe = subscribeToCalendar(
      authIdentity,
      spaceId,
      () => {
        void refreshBundle(spaceId);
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
  }, [authIdentity, refreshBundle, refreshEvents, spaceId]);

  useEffect(() => {
    if (!isEventModalOpen && !isInviteModalOpen && !selectedOccurrenceDetail && !isMonthPickerOpen && !isColorModalOpen) return;

    const body = document.body;
    const scrollY = window.scrollY;
    const previousStyles = {
      overflow: body.style.overflow,
      position: body.style.position,
      top: body.style.top,
      width: body.style.width,
    };

    body.style.overflow = 'hidden';
    body.style.position = 'fixed';
    body.style.top = `-${scrollY}px`;
    body.style.width = '100%';

    return () => {
      body.style.overflow = previousStyles.overflow;
      body.style.position = previousStyles.position;
      body.style.top = previousStyles.top;
      body.style.width = previousStyles.width;
      window.scrollTo(0, scrollY);
    };
  }, [isColorModalOpen, isEventModalOpen, isInviteModalOpen, isMonthPickerOpen, selectedOccurrenceDetail]);

  useEffect(() => {
    if (!isMonthPickerOpen && !isColorModalOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMonthPickerOpen(false);
        setIsColorModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isColorModalOpen, isMonthPickerOpen]);

  useEffect(() => {
    if (!isEventModalOpen) return;

    const root = document.documentElement;
    const visualViewport = window.visualViewport;
    const updateModalViewport = () => {
      root.style.setProperty(
        '--calendar-modal-height',
        `${visualViewport?.height || window.innerHeight}px`
      );
      root.style.setProperty(
        '--calendar-modal-top',
        `${visualViewport?.offsetTop || 0}px`
      );
    };

    updateModalViewport();
    visualViewport?.addEventListener('resize', updateModalViewport);
    visualViewport?.addEventListener('scroll', updateModalViewport);
    window.addEventListener('orientationchange', updateModalViewport);

    return () => {
      visualViewport?.removeEventListener('resize', updateModalViewport);
      visualViewport?.removeEventListener('scroll', updateModalViewport);
      window.removeEventListener('orientationchange', updateModalViewport);
      root.style.removeProperty('--calendar-modal-height');
      root.style.removeProperty('--calendar-modal-top');
    };
  }, [isEventModalOpen]);

  useEffect(() => {
    if (
      !isEventModalOpen
      || !isAuthenticated
      || !spaceId
      || !draft.date
      || !draft.endDate
      || draft.endDate < draft.date
      || (!draft.allDay && draft.date === draft.endDate && draft.endTime <= draft.startTime)
    ) {
      setConflicts([]);
      setIsCheckingConflicts(false);
      return;
    }

    let isActive = true;
    const timer = window.setTimeout(async () => {
      setIsCheckingConflicts(true);
      let candidates = events;
      let conflictRangeStart = draft.date;
      let conflictRangeEnd = draft.endDate;

      if (draft.recurrence !== 'none') {
        conflictRangeEnd = draft.recurrenceUntil || addDateKeyDays(draft.date, 370);
      }

      if (
        draft.recurrence !== 'none'
        || conflictRangeStart < rangeStart
        || conflictRangeEnd > rangeEnd
      ) {
        const result = await loadCalendarEvents(authIdentity, spaceId, conflictRangeStart, conflictRangeEnd);
        if (!isActive) return;
        candidates = result.ok ? result.data : [];
      }

      if (!isActive) return;
      setConflicts(findCalendarConflicts(
        candidates,
        {
          date: draft.date,
          endDate: draft.endDate,
          startTime: draft.startTime,
          endTime: draft.endTime,
          allDay: draft.allDay,
          kind: draft.kind,
          recurrence: draft.recurrence,
          recurrenceUntil: draft.recurrence === 'none' ? null : draft.recurrenceUntil || null,
          recurrenceWeekdays: draft.recurrence === 'custom' ? draft.recurrenceWeekdays : [],
        },
        eventModalMode === 'edit' ? editingEvent?.id : undefined
      ));
      setIsCheckingConflicts(false);
    }, 180);

    return () => {
      isActive = false;
      window.clearTimeout(timer);
    };
  }, [
    authIdentity,
    draft.allDay,
    draft.date,
    draft.endTime,
    draft.endDate,
    draft.kind,
    draft.recurrence,
    draft.recurrenceUntil,
    draft.recurrenceWeekdays,
    draft.startTime,
    editingEvent?.id,
    eventModalMode,
    events,
    isAuthenticated,
    isEventModalOpen,
    rangeEnd,
    rangeStart,
    spaceId,
  ]);

  const openCreateModal = (dateKey = selectedDate) => {
    audioSynth.playPop();
    setEventModalError('');
    setEventModalMode('create');
    setEditingEvent(null);
    setDraft(createEmptyDraft(dateKey));
    setConflicts([]);
    setIsEventModalOpen(true);
  };

  const openEditModal = (event: CalendarEvent) => {
    audioSynth.playPop();
    setEventModalError('');
    setSelectedOccurrenceDetail(null);
    setEventModalMode('edit');
    setEditingEvent(event);
    setDraft(eventToDraft(event));
    setConflicts([]);
    setIsEventModalOpen(true);
  };

  const openDuplicateModal = (event: CalendarEvent, occurrenceDate: string) => {
    audioSynth.playPop();
    setEventModalError('');
    setSelectedOccurrenceDetail(null);
    setEventModalMode('duplicate');
    setEditingEvent(null);
    setDraft({
      ...eventToDraft(event),
      date: occurrenceDate,
      endDate: shiftCalendarDateKey(event.endDate, event.date, occurrenceDate),
      recurrenceUntil: event.recurrenceUntil
        ? shiftCalendarDateKey(event.recurrenceUntil, event.date, occurrenceDate)
        : '',
    });
    setConflicts([]);
    setIsEventModalOpen(true);
  };

  const closeEventModal = () => {
    setIsEventModalOpen(false);
    setEventModalError('');
    setEventModalMode('create');
    setEditingEvent(null);
    setConflicts([]);
    setIsCheckingConflicts(false);
    setDraft(createEmptyDraft(selectedDate));
  };

  const openOccurrenceDetail = (event: CalendarEvent, dateKey: string) => {
    audioSynth.playPop();
    setSelectedOccurrenceDetail({ event, dateKey });
  };

  const closeOccurrenceDetail = () => {
    setSelectedOccurrenceDetail(null);
  };

  const handleSelectDate = (dateKey: string) => {
    audioSynth.playPop();
    setSelectedDate(dateKey);
    const date = parseDateKey(dateKey);
    if (date.getMonth() !== monthCursor.getMonth() || date.getFullYear() !== monthCursor.getFullYear()) {
      setMonthCursor(getMonthStart(date));
    }
  };

  const handleMoveSelectedDay = (amount: number) => {
    audioSynth.playPop();
    const nextDateKey = moveCalendarDateKey(selectedDate, amount);
    const nextSelected = parseDateKey(nextDateKey);
    setSelectedDate(nextDateKey);
    if (
      nextSelected.getMonth() !== monthCursor.getMonth()
      || nextSelected.getFullYear() !== monthCursor.getFullYear()
    ) {
      setMonthCursor(getMonthStart(nextSelected));
    }
  };

  const handleToday = () => {
    audioSynth.playPop();
    const now = new Date();
    setMonthCursor(getMonthStart(now));
    setSelectedDate(toDateKey(now));
  };

  const openMonthPicker = () => {
    audioSynth.playPop();
    setMonthPickerYear(monthCursor.getFullYear());
    setIsMonthPickerOpen(true);
  };

  const handleSelectMonth = (monthIndex: number) => {
    const current = parseDateKey(selectedDate);
    const targetMonth = new Date(monthPickerYear, monthIndex, 1);
    const safeDay = Math.min(current.getDate(), getDaysInMonth(targetMonth));
    const nextSelected = new Date(monthPickerYear, monthIndex, safeDay);
    audioSynth.playPop();
    setMonthCursor(targetMonth);
    setSelectedDate(toDateKey(nextSelected));
    setIsMonthPickerOpen(false);
  };

  const openColorModal = () => {
    audioSynth.playPop();
    setColorDrafts(Object.fromEntries(members.map(member => [member.userId, member.color])));
    setColorError('');
    setIsColorModalOpen(true);
  };

  const handleChooseMemberColor = (userId: string, color: string) => {
    setColorDrafts(current => {
      const previousColor = current[userId];
      const next = { ...current, [userId]: color };
      const memberWithColor = (Object.entries(current) as Array<[string, string]>).find(([otherUserId, otherColor]) => (
        otherUserId !== userId && otherColor.toLowerCase() === color.toLowerCase()
      ));
      if (memberWithColor && previousColor) next[memberWithColor[0]] = previousColor;
      return next;
    });
    setColorError('');
  };

  const handleSaveMemberColors = async () => {
    if (!isAuthenticated || !spaceId) return;
    const selectedColors = members.map(member => colorDrafts[member.userId]);
    if (selectedColors.some(color => !color || !isHexColor(color)) || !areCalendarMemberColorsUnique(selectedColors)) {
      setColorError(isEnglish ? 'Each person needs a different color.' : 'Mỗi người cần có một màu khác nhau.');
      return;
    }

    setIsSavingColors(true);
    const result = await updateCalendarMemberColors(authIdentity, spaceId, colorDrafts);
    setIsSavingColors(false);
    if (result.ok === false) {
      console.warn('Failed to update calendar member colors:', result.message);
      setColorError(getCalendarColorErrorMessage(result.message, lang));
      return;
    }

    setMembers(current => current.map(member => ({ ...member, color: colorDrafts[member.userId] || member.color })));
    setIsColorModalOpen(false);
    audioSynth.playSuccess();
    void refreshBundle();
  };

  const handleDraftDateChange = (date: string) => {
    setDraft(prev => ({
      ...prev,
      date,
      endDate: prev.endDate < date || prev.endDate === prev.date ? date : prev.endDate,
      recurrenceWeekdays:
        prev.recurrence === 'custom' && prev.recurrenceWeekdays.length === 0
          ? [getIsoWeekday(date)]
          : prev.recurrenceWeekdays,
    }));
  };

  const handleDraftEndDateChange = (endDate: string) => {
    setDraft(prev => ({
      ...prev,
      endDate,
      recurrence: endDate > prev.date ? 'none' : prev.recurrence,
      recurrenceUntil: endDate > prev.date ? '' : prev.recurrenceUntil,
      recurrenceWeekdays: endDate > prev.date ? [] : prev.recurrenceWeekdays,
    }));
  };

  const handleRecurrenceChange = (recurrence: CalendarRecurrence) => {
    if (draft.endDate > draft.date && recurrence !== 'none') return;
    audioSynth.playPop();
    setDraft(prev => ({
      ...prev,
      recurrence,
      recurrenceWeekdays: recurrence === 'custom' ? (prev.recurrenceWeekdays.length > 0 ? prev.recurrenceWeekdays : [getIsoWeekday(prev.date)]) : [],
      recurrenceUntil: recurrence === 'none' ? '' : prev.recurrenceUntil,
    }));
  };

  const handleToggleWeekday = (weekday: number) => {
    audioSynth.playPop();
    setDraft(prev => {
      const nextWeekdays = prev.recurrenceWeekdays.includes(weekday)
        ? prev.recurrenceWeekdays.filter(day => day !== weekday)
        : [...prev.recurrenceWeekdays, weekday].sort((a, b) => a - b);
      return { ...prev, recurrenceWeekdays: nextWeekdays };
    });
  };

  const handleSaveEvent = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!isAuthenticated || !spaceId || !draft.title.trim()) return;
    setEventModalError('');
    if (draft.endDate < draft.date) {
      setEventModalError(isEnglish ? 'End date must not be before start date.' : 'Ngày kết thúc không được trước ngày bắt đầu.');
      return;
    }
    if (getDateRangeLength(draft.date, draft.endDate) > 366) {
      setEventModalError(isEnglish ? 'A schedule can span up to 366 days.' : 'Một lịch có thể kéo dài tối đa 366 ngày.');
      return;
    }
    if (!draft.allDay && draft.date === draft.endDate && draft.endTime <= draft.startTime) {
      setEventModalError(isEnglish ? 'End time must be after start time.' : 'Giờ kết thúc cần sau giờ bắt đầu.');
      return;
    }
    if (draft.endDate > draft.date && draft.recurrence !== 'none') {
      setEventModalError(isEnglish ? 'Multi-day schedules cannot repeat.' : 'Lịch nhiều ngày không thể đặt lặp lại.');
      return;
    }
    if (draft.recurrence !== 'none' && draft.recurrenceUntil && draft.recurrenceUntil < draft.date) {
      setEventModalError(isEnglish ? 'Repeat end date is invalid.' : 'Ngày kết thúc lặp chưa hợp lệ.');
      return;
    }
    if (draft.recurrence === 'custom' && draft.recurrenceWeekdays.length === 0) {
      setEventModalError(isEnglish ? 'Choose at least one weekday.' : 'Chọn ít nhất một thứ trong tuần.');
      return;
    }

    setIsSavingEvent(true);
    const input: CalendarEventInput = {
      title: draft.title,
      note: draft.note,
      date: draft.date,
      endDate: draft.endDate,
      startTime: draft.startTime,
      endTime: draft.endTime,
      allDay: draft.allDay,
      kind: draft.kind,
      color: currentColor,
      isImportant: draft.isImportant,
      recurrence: draft.recurrence,
      recurrenceUntil: draft.recurrence === 'none' ? null : draft.recurrenceUntil || null,
      recurrenceWeekdays: draft.recurrence === 'custom' ? draft.recurrenceWeekdays : [],
    };

    const result = editingEvent
      ? await updateCalendarEvent(authIdentity, editingEvent.id, input)
      : await createCalendarEvent(authIdentity, spaceId, input);

    setIsSavingEvent(false);
    if (result.ok === false) {
      setEventModalError(result.message);
      setError(result.message);
      setStatus('error');
      return;
    }

    audioSynth.playSuccess();
    closeEventModal();
    setSelectedOccurrenceDetail(null);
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
    setSelectedOccurrenceDetail(null);
    void refreshEvents();
  };

  const exitSelectionMode = () => {
    setIsSelectionMode(false);
    setSelectedEventIds([]);
  };

  const handleToggleSelectionMode = () => {
    audioSynth.playPop();
    if (isSelectionMode) {
      exitSelectionMode();
      return;
    }
    setViewMode('list');
    setIsSelectionMode(true);
    setSelectedEventIds([]);
  };

  const handleToggleSelectedEvent = (eventId: string) => {
    audioSynth.playPop();
    setSelectedEventIds(current => {
      if (current.includes(eventId)) return current.filter(id => id !== eventId);
      if (current.length >= MAX_BULK_DELETE_EVENTS) {
        setError(
          isEnglish
            ? `You can delete up to ${MAX_BULK_DELETE_EVENTS} schedules at once.`
            : `Bạn có thể xóa tối đa ${MAX_BULK_DELETE_EVENTS} lịch mỗi lần.`
        );
        return current;
      }
      return [...current, eventId];
    });
  };

  const handleToggleSelectAll = () => {
    audioSynth.playPop();
    const allSelected = selectableBatchEventIds.length > 0
      && selectableBatchEventIds.every(id => selectedEventIds.includes(id));
    setSelectedEventIds(allSelected ? [] : selectableBatchEventIds);
  };

  const handleDeleteSelectedEvents = async () => {
    if (!isAuthenticated || selectedEventIds.length === 0 || isDeletingSelected) return;
    const selectedEvents = events.filter(event => selectedEventIds.includes(event.id));
    const recurringCount = selectedEvents.filter(event => event.recurrence !== 'none').length;
    const confirmText = isEnglish
      ? `Delete ${selectedEventIds.length} schedules?${recurringCount > 0 ? ` ${recurringCount} repeating series will be removed entirely.` : ''}`
      : `Xóa ${selectedEventIds.length} lịch trình?${recurringCount > 0 ? ` ${recurringCount} chuỗi lịch lặp sẽ bị xóa toàn bộ.` : ''}`;
    if (!confirm(confirmText)) return;

    setIsDeletingSelected(true);
    const result = await deleteCalendarEvents(authIdentity, selectedEventIds);
    setIsDeletingSelected(false);
    if (result.ok === false) {
      setError(result.message);
      setStatus('error');
      return;
    }

    const deletedIds = new Set(selectedEventIds);
    setEvents(current => current.filter(event => !deletedIds.has(event.id)));
    exitSelectionMode();
    audioSynth.playSwipe();
    void refreshEvents();
  };

  const handleCreateInvite = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!spaceId) return;
    setInviteModalError('');
    setIsInviting(true);
    const result = await createCalendarInvite(authIdentity, spaceId, inviteEmail);
    setIsInviting(false);
    if (result.ok === false) {
      setInviteModalError(result.message);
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
    setPendingInvites(prev => prev.filter(item => item.id !== invite.id));
    eventsRequestIdRef.current += 1;
    setEvents([]);
    setMembers([]);
    setInvites([]);
    setSelectedOccurrenceDetail(null);
    setSpaceId(result.data);
    setStatus('loading');
    void refreshBundle(result.data);
    void refreshPendingInvites();
  };

  const handleSwitchCalendarSpace = (nextSpaceId: string) => {
    if (!isAuthenticated || nextSpaceId === spaceId) return;
    audioSynth.playPop();
    selectActiveCalendarSpace(authIdentity, nextSpaceId);
    eventsRequestIdRef.current += 1;
    setEvents([]);
    setMembers([]);
    setInvites([]);
    setSelectedOccurrenceDetail(null);
    setError('');
    setStatus('loading');
    setSpaceId(nextSpaceId);
    void refreshBundle(nextSpaceId);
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
    <div id="calendar-screen" className="flex min-h-0 flex-col gap-3 pb-20 lg:pb-6 animate-fade-in">
      <div className="flex flex-col gap-3 xl:flex-row xl:items-start xl:justify-between">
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
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-100">
              {isEnglish ? 'Shared Calendar' : 'Lịch của chúng mình'}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
              {isEnglish ? 'A clean monthly view for both schedules.' : 'Xem lịch cả tháng của cả hai thật gọn.'}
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
              setInviteModalError('');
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
          <button
            type="button"
            onClick={handleToggleSelectionMode}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-sm font-black transition-colors cursor-pointer ${
              isSelectionMode
                ? 'border-rose-200 bg-rose-50 text-rose-500 dark:border-rose-900/50 dark:bg-rose-950/25'
                : 'border-zinc-200 text-zinc-600 hover:border-rose-200 hover:bg-rose-50/60 hover:text-rose-500 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900'
            }`}
            aria-pressed={isSelectionMode}
          >
            <ListChecks className="h-4 w-4" />
            {isSelectionMode ? (isEnglish ? 'Cancel' : 'Hủy') : (isEnglish ? 'Select' : 'Chọn')}
          </button>
          <button
            type="button"
            onClick={openColorModal}
            disabled={members.length === 0}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 text-zinc-500 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-500 disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-rose-950/25"
            title={isEnglish ? 'Customize calendar colors' : 'Tùy chỉnh màu lịch'}
            aria-label={isEnglish ? 'Customize calendar colors' : 'Tùy chỉnh màu lịch'}
          >
            <Palette className="h-4 w-4" />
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

      <section
        className={`calendar-month-panel calendar-month-panel--${viewMode} flex min-h-0 flex-col overflow-hidden rounded-[24px] border border-zinc-200/70 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-soft`}
      >
        <div className="shrink-0 flex flex-col gap-3 border-b border-zinc-200/70 dark:border-zinc-800 p-3 lg:p-4">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-start xl:justify-between">
            <div className="min-w-0">
              {spaces.length > 1 && (
                <label className="mb-2 flex max-w-full items-center gap-2 text-xs font-black text-zinc-500 dark:text-zinc-400">
                  <CalendarDays className="h-4 w-4 shrink-0 text-rose-500" />
                  <span className="sr-only">{isEnglish ? 'Shared calendar' : 'Lịch dùng chung'}</span>
                  <select
                    value={spaceId || ''}
                    onChange={(event) => handleSwitchCalendarSpace(event.target.value)}
                    className="min-w-0 max-w-full cursor-pointer rounded-lg border border-zinc-200 bg-white px-2 py-1.5 text-xs font-black text-zinc-700 outline-none focus:border-rose-300 focus:ring-2 focus:ring-rose-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:focus:ring-rose-950"
                    aria-label={isEnglish ? 'Choose shared calendar' : 'Chọn lịch dùng chung'}
                  >
                    {spaces.map(item => {
                      const names = item.memberNames.join(' & ');
                      const label = names || item.space.name;
                      return (
                        <option key={item.space.id} value={item.space.id}>
                          {label}
                        </option>
                      );
                    })}
                  </select>
                </label>
              )}
              <button
                type="button"
                onClick={openMonthPicker}
                className="group inline-flex min-w-0 items-center gap-2 self-start whitespace-nowrap rounded-xl text-left font-serif font-black leading-none text-zinc-900 outline-none transition-colors hover:text-rose-500 focus-visible:ring-2 focus-visible:ring-rose-300 dark:text-zinc-100"
                style={{ fontSize: 'clamp(1.65rem, 3.2vw, 3.35rem)' }}
                title={isEnglish ? 'Choose month and year' : 'Chọn tháng và năm'}
                aria-haspopup="dialog"
                aria-expanded={isMonthPickerOpen}
              >
                <span className="truncate">{formatMonthTitle(monthCursor, lang)}</span>
                <ChevronDown className="h-5 w-5 shrink-0 text-zinc-400 transition-transform group-hover:text-rose-500 sm:h-6 sm:w-6" />
              </button>
            </div>

            <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-stretch gap-1.5 sm:flex sm:flex-wrap sm:items-center sm:gap-2 xl:justify-end">
              <div className="grid min-w-0 grid-cols-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50 p-0.5">
                {([
                  ['calendar', isEnglish ? 'Calendar' : 'Cuốn lịch', CalendarDays],
                  ['list', isEnglish ? 'List' : 'Danh sách', List],
                ] as Array<[ViewMode, string, typeof CalendarDays]>).map(([mode, label, Icon]) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => {
                      audioSynth.playPop();
                      if (isSelectionMode && mode === 'calendar') exitSelectionMode();
                      setViewMode(mode);
                    }}
                    aria-label={label}
                    title={label}
                    className={`inline-flex min-h-10 min-w-0 items-center justify-center gap-1 rounded-md px-1.5 py-2 text-xs font-black transition-all cursor-pointer sm:min-h-0 sm:gap-1.5 sm:px-2.5 sm:py-1.5 ${
                      viewMode === mode
                        ? 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 shadow-soft'
                        : 'text-zinc-500 dark:text-zinc-400 hover:text-rose-500'
                    }`}
                  >
                    <Icon className="hidden h-3.5 w-3.5 shrink-0 sm:block" />
                    <span className="min-w-0 truncate max-[359px]:hidden sm:hidden">
                      {mode === 'calendar' && !isEnglish ? 'Lịch' : label}
                    </span>
                    <span className="hidden max-[359px]:inline">
                      {mode === 'calendar' ? (isEnglish ? 'Cal' : 'Lịch') : (isEnglish ? 'List' : 'DS')}
                    </span>
                    <span className="hidden sm:inline">{label}</span>
                  </button>
                ))}
              </div>

              <div className="flex min-h-10 shrink-0 items-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950/50 shadow-2xs">
                <button
                  type="button"
                  onClick={() => handleMoveSelectedDay(-1)}
                  className="flex h-10 w-9 items-center justify-center text-zinc-500 hover:text-rose-500 cursor-pointer sm:h-auto sm:w-auto sm:p-1.5"
                  title={isEnglish ? 'Previous day' : 'Ngày trước'}
                  aria-label={isEnglish ? 'Previous day' : 'Ngày trước'}
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleToday}
                  className="min-h-10 whitespace-nowrap border-x border-zinc-200 dark:border-zinc-800 px-2 py-2 text-xs font-black text-zinc-700 dark:text-zinc-200 hover:text-rose-500 cursor-pointer sm:min-h-0 sm:px-3 sm:py-1.5"
                >
                  {isEnglish ? 'Today' : 'Hôm nay'}
                </button>
                <button
                  type="button"
                  onClick={() => handleMoveSelectedDay(1)}
                  className="flex h-10 w-9 items-center justify-center text-zinc-500 hover:text-rose-500 cursor-pointer sm:h-auto sm:w-auto sm:p-1.5"
                  title={isEnglish ? 'Next day' : 'Ngày sau'}
                  aria-label={isEnglish ? 'Next day' : 'Ngày sau'}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="grid min-w-0 grid-cols-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50 p-0.5">
              {([
                ['all', isEnglish ? 'All' : 'Tất cả'],
                ['mine', isEnglish ? 'Mine' : 'Của tôi'],
                ['others', isEnglish ? 'Partner' : 'Người ấy'],
              ] as Array<[CalendarOwnerFilter, string]>).map(([filter, label]) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => {
                    audioSynth.playPop();
                    setOwnerFilter(filter);
                  }}
                  className={`min-h-10 min-w-0 rounded-lg px-3 py-2 text-sm font-black transition-colors cursor-pointer sm:min-h-0 sm:px-2.5 sm:py-1.5 sm:text-xs ${
                    ownerFilter === filter
                      ? 'bg-white dark:bg-zinc-900 text-rose-500 shadow-2xs'
                      : 'text-zinc-500 dark:text-zinc-400 hover:text-rose-500'
                  }`}
                >
                  <span className="block truncate">{label}</span>
                </button>
              ))}
            </div>

            <label className="relative block min-w-0 flex-1 sm:max-w-xs">
              <span className="sr-only">{isEnglish ? 'Search schedules' : 'Tìm kiếm lịch'}</span>
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder={isEnglish ? 'Search this month...' : 'Tìm lịch trong tháng...'}
                className="block w-full min-w-0 rounded-xl border border-zinc-200 bg-white py-2 pl-9 pr-9 text-base sm:text-sm font-semibold text-zinc-700 outline-none focus:border-rose-300 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-zinc-400 hover:text-rose-500 cursor-pointer"
                  title={isEnglish ? 'Clear search' : 'Xóa tìm kiếm'}
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </label>
          </div>

          <div className="flex min-h-7 flex-wrap items-center gap-1.5">
            {members.map(member => (
              <span
                key={member.id}
                className="inline-flex min-w-0 items-center gap-1.5 rounded-full border border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60 px-2.5 py-1 text-[11px] font-black text-zinc-600 dark:text-zinc-300"
              >
                <span className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: member.color }} />
                <span className="truncate max-w-[160px]">{member.displayName}</span>
                {member.role === 'owner' && <span className="text-zinc-400">{isEnglish ? 'Owner' : 'Chủ'}</span>}
              </span>
            ))}
            {invites.map(invite => (
              <span
                key={invite.id}
                className="inline-flex min-w-0 items-center gap-1.5 rounded-full border border-zinc-100 dark:border-zinc-800 px-2.5 py-1 text-[11px] font-bold text-zinc-400"
              >
                <Mail className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate max-w-[180px]">{invite.email}</span>
                <span>{isEnglish ? 'invited' : 'đã mời'}</span>
              </span>
            ))}
          </div>
        </div>

        {viewMode === 'calendar' ? (
          <div className="calendar-month-view flex flex-none flex-col">
            <div className="grid shrink-0 grid-cols-7 border-b border-zinc-200/70 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/40">
              {WEEKDAY_LABELS[lang].map((label, index) => (
                <div
                  key={label}
                  className={`px-1 py-2.5 text-center text-xs font-black sm:px-1.5 sm:py-2 ${
                    index >= 5 ? 'text-zinc-400' : 'text-zinc-700 dark:text-zinc-300'
                  }`}
                >
                  {label}
                </div>
              ))}
            </div>

            <div className={`calendar-month-grid calendar-month-grid--${visibleWeekCount} grid flex-none grid-cols-7`}>
              {visibleDays.map((day, index) => {
                const dayOccurrences = occurrencesByDate[day.key] || [];
                const hasImportantOccurrence = dayOccurrences.some(({ event }) => event.isImportant);
                const selected = selectedDate === day.key;
                const isToday = isSameDate(day.date, today);
                const rightEdge = (index + 1) % 7 === 0;
                const bottomEdge = index >= visibleDays.length - 7;
                return (
                  <button
                    key={day.key}
                    type="button"
                    onClick={() => handleSelectDate(day.key)}
                    onDoubleClick={() => openCreateModal(day.key)}
                    className={`group min-h-0 min-w-0 overflow-hidden p-1 text-left align-top transition-colors cursor-pointer sm:p-1.5 lg:p-2 ${
                      rightEdge ? '' : 'border-r border-zinc-200/70 dark:border-zinc-800'
                    } ${bottomEdge ? '' : 'border-b border-zinc-200/70 dark:border-zinc-800'} ${
                      day.isWeekend ? 'bg-zinc-50/55 dark:bg-zinc-950/20' : 'bg-white dark:bg-zinc-900'
                    } ${selected ? 'ring-2 ring-inset ring-rose-400/80 bg-rose-50/60 dark:bg-rose-950/20' : 'hover:bg-rose-50/35 dark:hover:bg-zinc-950/50'}`}
                  >
                    <div className="flex items-start justify-between gap-0.5 sm:gap-1">
                      <span
                        className={`inline-flex h-6 min-w-6 items-center justify-center rounded-full px-1 text-xs font-black sm:text-sm lg:h-7 lg:min-w-7 lg:text-base ${
                          isToday
                            ? 'bg-rose-500 text-white'
                            : day.inCurrentMonth
                              ? 'text-zinc-900 dark:text-zinc-100'
                              : 'text-zinc-300 dark:text-zinc-600'
                        }`}
                      >
                        {day.date.getDate() === 1 ? (
                          <>
                            <span className="hidden sm:inline">
                              {lang === 'vi'
                                ? `1 thg ${day.date.getMonth() + 1}`
                                : new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(day.date)}
                            </span>
                            <span className="sm:hidden">1</span>
                          </>
                        ) : (
                          day.date.getDate()
                        )}
                      </span>
                      <span className="hidden shrink-0 items-center gap-1 md:flex">
                        {hasImportantOccurrence && (
                          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        )}
                        {dayOccurrences.length > 0 && (
                          <span className="rounded-full bg-zinc-100 dark:bg-zinc-950 px-1.5 py-0.5 text-[11px] font-black text-zinc-500 sm:text-[10px]">
                            {dayOccurrences.length}
                          </span>
                        )}
                      </span>
                    </div>

                    <div className="mt-1 hidden md:block space-y-0.5">
                      {dayOccurrences.slice(0, 2).map(({ event, dateKey }) => (
                        <span
                          key={`${event.id}-${dateKey}`}
                          className="block truncate rounded-md px-1.5 py-0.5 text-[10px] font-black leading-tight text-white shadow-2xs"
                          style={{
                            backgroundColor: getEventDisplayColor(event),
                            color: getReadableTextColor(getEventDisplayColor(event)),
                          }}
                        >
                          {event.isImportant ? '★ ' : ''}
                          {getOccurrenceTimeLabel(event, dateKey, lang)}{' '}
                          {event.title}
                        </span>
                      ))}
                      {dayOccurrences.length > 2 && (
                        <span className="block text-[10px] font-black text-zinc-400">
                          +{dayOccurrences.length - 2}
                        </span>
                      )}
                    </div>

                    <div className="mt-1 flex md:hidden flex-wrap gap-1">
                      {dayOccurrences.slice(0, 4).map(({ event, dateKey }) => (
                        <span
                          key={`${event.id}-${dateKey}-dot`}
                          className={`h-1.5 w-1.5 rounded-full sm:h-2 sm:w-2 ${event.isImportant ? 'ring-1 ring-amber-400 ring-offset-1 dark:ring-offset-zinc-900' : ''}`}
                          style={{ backgroundColor: getEventDisplayColor(event) }}
                        />
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="min-h-0 flex-1 overflow-y-auto divide-y divide-zinc-100 dark:divide-zinc-800 scrollbar-none">
            {isSelectionMode ? (
              selectableMonthEvents.length === 0 ? (
                <div className="p-8 text-center">
                  <ListChecks className="mx-auto h-8 w-8 text-zinc-300" />
                  <p className="mt-3 text-sm font-black text-zinc-500 dark:text-zinc-400">
                    {isEnglish
                      ? 'No schedules of yours are available under the current filters.'
                      : 'Không có lịch của bạn trong bộ lọc hiện tại.'}
                  </p>
                </div>
              ) : (
                selectableMonthEvents.map(event => {
                  const selected = selectedEventIds.includes(event.id);
                  return (
                    <button
                      key={`${event.id}-select`}
                      type="button"
                      onClick={() => handleToggleSelectedEvent(event.id)}
                      aria-pressed={selected}
                      className={`flex w-full items-start gap-3 p-4 text-left transition-colors cursor-pointer ${
                        selected
                          ? 'bg-rose-50/70 dark:bg-rose-950/20'
                          : 'hover:bg-zinc-50/80 dark:hover:bg-zinc-950/30'
                      }`}
                    >
                      <span className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border ${
                        selected
                          ? 'border-rose-500 bg-rose-500 text-white'
                          : 'border-zinc-300 bg-white text-transparent dark:border-zinc-700 dark:bg-zinc-900'
                      }`}>
                        <Check className="h-4 w-4" />
                      </span>
                      <span className="mt-1 h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: getEventDisplayColor(event) }} />
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-1.5">
                          {event.isImportant && <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />}
                          <span className="break-words text-sm font-black text-zinc-900 dark:text-zinc-100">{event.title}</span>
                        </span>
                        <span className="mt-1 flex flex-wrap items-center gap-1.5 text-xs font-bold text-zinc-500 dark:text-zinc-400">
                          <CalendarDays className="h-3.5 w-3.5" />
                          <span>{formatEventDateRange(event, lang)}</span>
                          {event.recurrence !== 'none' && (
                            <>
                              <span>•</span>
                              <span>{getRecurrenceDetail(event, lang)}</span>
                            </>
                          )}
                        </span>
                      </span>
                    </button>
                  );
                })
              )
            ) : monthOccurrences.length === 0 ? (
              <div className="p-8 text-center">
                <div className="mx-auto w-12 h-12 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 flex items-center justify-center text-zinc-400">
                  <List className="w-5 h-5" />
                </div>
                <p className="mt-3 text-sm font-black text-zinc-500 dark:text-zinc-400">
                  {hasActiveCalendarFilters
                    ? (isEnglish ? 'No matching schedules this month.' : 'Không tìm thấy lịch phù hợp trong tháng này.')
                    : (isEnglish ? 'No schedules this month.' : 'Tháng này chưa có lịch.')}
                </p>
              </div>
            ) : (
              monthOccurrences.map(({ event, dateKey }) => {
                const owner = memberById[event.ownerUserId];
                return (
                  <button
                    key={`${event.id}-${dateKey}-list`}
                    type="button"
                    onClick={() => openOccurrenceDetail(event, dateKey)}
                    className="w-full p-4 flex items-start gap-3 text-left hover:bg-zinc-50/80 dark:hover:bg-zinc-950/30 cursor-pointer transition-colors"
                  >
                    <div className="w-20 shrink-0 text-right">
                      <span className="block text-xs font-black uppercase text-zinc-400">
                        {new Intl.DateTimeFormat(isEnglish ? 'en-US' : 'vi-VN', { weekday: 'short' }).format(parseDateKey(dateKey))}
                      </span>
                      <span className="block font-serif text-3xl font-black text-zinc-900 dark:text-zinc-100">
                        {parseDateKey(dateKey).getDate()}
                      </span>
                    </div>
                    <span className="mt-2 h-3 w-3 rounded-full shrink-0" style={{ backgroundColor: getEventDisplayColor(event) }} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {event.isImportant && <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />}
                        <h4 className="min-w-0 text-sm font-black text-zinc-900 [overflow-wrap:anywhere] dark:text-zinc-100">{event.title}</h4>
                      </div>
                      <p className="mt-1 text-xs font-bold text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5 flex-wrap">
                        <Clock className="w-3.5 h-3.5" />
                        {getOccurrenceTimeLabel(event, dateKey, lang)}
                        <span>•</span>
                        <span>{owner?.displayName || (isEnglish ? 'Partner' : 'Người ấy')}</span>
                        {event.recurrence !== 'none' && (
                          <>
                            <span>•</span>
                            <span>{getRecurrenceDetail(event, lang)}</span>
                          </>
                        )}
                      </p>
                      {event.note && (
                        <p className="mt-2 text-sm font-medium leading-relaxed text-zinc-600 [overflow-wrap:anywhere] dark:text-zinc-300">{event.note}</p>
                      )}
                    </div>
                    <ChevronRight className="mt-3 h-4 w-4 shrink-0 text-zinc-300" />
                  </button>
                );
              })
            )}
          </div>
        )}

        {viewMode === 'calendar' && (
          <div className="calendar-selected-day-panel shrink-0 border-t border-zinc-200/70 dark:border-zinc-800 bg-white/95 dark:bg-zinc-900/95 px-3 py-2 lg:px-4">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <h3 className="truncate text-sm font-black text-zinc-900 dark:text-zinc-100">
                  {formatLongDate(selectedDate, lang)}
                </h3>
                <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                  {selectedOccurrences.length > 0
                    ? (isEnglish ? `${selectedOccurrences.length} schedules` : `${selectedOccurrences.length} lịch`)
                    : (isEnglish ? 'No schedules yet' : 'Chưa có lịch')}
                </p>
              </div>
              <button
                onClick={() => openCreateModal(selectedDate)}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-rose-500 text-white shadow-2xs cursor-pointer"
                title={isEnglish ? 'Add schedule' : 'Thêm lịch'}
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

          {selectedOccurrences.length === 0 ? (
            <div className="mt-2 rounded-xl border border-dashed border-zinc-200 dark:border-zinc-800 px-3 py-2 text-center text-xs font-semibold text-zinc-400">
              {hasActiveCalendarFilters
                ? (isEnglish ? 'No matching schedules on this day.' : 'Ngày này không có lịch phù hợp bộ lọc.')
                : (isEnglish ? 'Tap add to make a simple plan.' : 'Bấm thêm để ghi nhanh lịch nhé.')}
            </div>
          ) : (
            <div className="mt-2 flex gap-2 overflow-x-auto pb-1 scrollbar-none">
              {selectedOccurrences.slice(0, 4).map(({ event, dateKey }) => {
                const owner = memberById[event.ownerUserId];
                return (
                  <button
                    key={`${event.id}-${dateKey}-detail`}
                    type="button"
                    onClick={() => openOccurrenceDetail(event, dateKey)}
                    className="min-h-[68px] min-w-[236px] max-w-[340px] flex-1 rounded-xl border border-zinc-100 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/40 px-3 py-3 text-left transition-colors hover:border-rose-100 hover:bg-rose-50/40 dark:hover:bg-zinc-950 cursor-pointer"
                  >
                    <div className="flex items-start gap-2">
                      <span className="mt-1 h-2.5 w-2.5 rounded-full shrink-0" style={{ backgroundColor: getEventDisplayColor(event) }} />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          {event.isImportant && <Star className="h-3 w-3 shrink-0 fill-amber-400 text-amber-400" />}
                          <h4 className="truncate text-xs font-black text-zinc-900 dark:text-zinc-100">{event.title}</h4>
                        </div>
                        <p className="mt-1 truncate text-[11px] font-bold text-zinc-500 dark:text-zinc-400">
                          {getOccurrenceTimeLabel(event, dateKey, lang)}
                          {' • '}
                          {owner?.displayName || (isEnglish ? 'Partner' : 'Người ấy')}
                          {event.recurrence !== 'none' ? ` • ${getRecurrenceDetail(event, lang)}` : ''}
                        </p>
                        {event.note && (
                          <p className="mt-1 line-clamp-1 text-[11px] font-medium text-zinc-600 dark:text-zinc-300">{event.note}</p>
                        )}
                      </div>
                      <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-zinc-300" />
                    </div>
                  </button>
                );
              })}
              {selectedOccurrences.length > 4 && (
                <div className="flex min-w-16 items-center justify-center rounded-xl border border-dashed border-zinc-200 dark:border-zinc-800 px-3 text-xs font-black text-zinc-400">
                  +{selectedOccurrences.length - 4}
                </div>
              )}
            </div>
          )}
          </div>
        )}
      </section>

      {selectedOccurrenceDetail && typeof document !== 'undefined' && createPortal(
        <div
          id="calendar-event-detail-modal-overlay"
          className="fixed inset-0 z-[78] flex min-w-0 items-end justify-center overflow-hidden overscroll-none bg-zinc-950/45 pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-sm sm:items-center"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="calendar-event-detail-title"
            className="w-full max-w-md min-w-0 overflow-hidden rounded-3xl border border-zinc-100 bg-white shadow-soft dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-soft-dark"
          >
            {(() => {
              const { event, dateKey } = selectedOccurrenceDetail;
              const owner = memberById[event.ownerUserId];
              const isMine = event.ownerUserId === authIdentity.userId;
              const recurrenceDetail = getRecurrenceDetail(event, lang);

              return (
                <>
                  <div className="flex min-w-0 items-start justify-between gap-4 border-b border-zinc-100 p-4 dark:border-zinc-800">
                    <div className="min-w-0">
                      <div className="flex min-w-0 items-center gap-2">
                        <span className="h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: getEventDisplayColor(event) }} />
                        {event.isImportant && <Star className="h-4 w-4 shrink-0 fill-amber-400 text-amber-400" />}
                        <h3 id="calendar-event-detail-title" className="truncate font-serif text-xl font-black text-zinc-900 dark:text-zinc-100">
                          {event.title}
                        </h3>
                      </div>
                      <p className="mt-1 text-sm font-semibold text-zinc-500 dark:text-zinc-400">
                        {formatEventDateRange(event, lang)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={closeOccurrenceDetail}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-zinc-400 hover:bg-zinc-50 hover:text-rose-500 dark:hover:bg-zinc-900 cursor-pointer"
                      title={isEnglish ? 'Close' : 'Đóng'}
                      aria-label={isEnglish ? 'Close event details' : 'Đóng chi tiết lịch'}
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="space-y-3 p-4">
                    <div className="rounded-2xl border border-zinc-100 bg-zinc-50/70 p-3 dark:border-zinc-800 dark:bg-zinc-900/70">
                      <p className="flex items-center gap-2 text-sm font-black text-zinc-800 dark:text-zinc-100">
                        <Clock className="h-4 w-4 text-rose-500" />
                        {event.allDay ? (isEnglish ? 'All day' : 'Cả ngày') : `${event.startTime} - ${event.endTime}`}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-zinc-500 dark:text-zinc-400">
                        {owner?.displayName || (isEnglish ? 'Partner' : 'Người ấy')}
                        {recurrenceDetail ? ` • ${recurrenceDetail}` : ''}
                      </p>
                    </div>

                    {event.note && (
                      <p className="rounded-2xl border border-zinc-100 bg-white p-3 text-sm font-medium leading-relaxed text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                        {event.note}
                      </p>
                    )}

                    <div className={`grid gap-2 ${isMine ? 'grid-cols-3' : 'grid-cols-1'}`}>
                      <button
                        type="button"
                        onClick={() => openDuplicateModal(event, dateKey)}
                        className="flex min-h-12 items-center justify-center gap-1.5 rounded-2xl border border-teal-100 bg-teal-50/70 px-3 text-sm font-black text-teal-600 transition-colors hover:bg-teal-100 dark:border-teal-900/50 dark:bg-teal-950/25 dark:text-teal-200 cursor-pointer"
                      >
                        <Copy className="h-4 w-4" />
                        {isEnglish ? 'Duplicate' : 'Nhân bản'}
                      </button>

                      {isMine && (
                        <>
                          <button
                            type="button"
                            onClick={() => openEditModal(event)}
                            className="flex min-h-12 items-center justify-center gap-1.5 rounded-2xl border border-rose-100 bg-rose-50/70 px-3 text-sm font-black text-rose-500 transition-colors hover:bg-rose-100 dark:border-rose-900/50 dark:bg-rose-950/25 dark:text-rose-200 cursor-pointer"
                          >
                            <Edit3 className="h-4 w-4" />
                            {isEnglish ? 'Edit' : 'Sửa'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteEvent(event)}
                            className="flex min-h-12 items-center justify-center gap-1.5 rounded-2xl border border-zinc-200 bg-white px-3 text-sm font-black text-zinc-500 transition-colors hover:border-rose-200 hover:text-rose-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                            {isEnglish ? 'Delete' : 'Xóa'}
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </>
              );
            })()}
          </div>
        </div>,
        document.body
      )}

      {isEventModalOpen && typeof document !== 'undefined' && createPortal(
        <div
          id="calendar-event-modal-overlay"
          style={{
            top: 'var(--calendar-modal-top, 0px)',
            height: 'var(--calendar-modal-height, 100dvh)',
          }}
          className="fixed inset-x-0 z-[80] flex w-full min-w-0 items-center justify-center overflow-hidden overscroll-none touch-pan-y bg-zinc-950/45 pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-sm"
        >
          <form
            id="calendar-event-modal-form"
            onSubmit={handleSaveEvent}
            role="dialog"
            aria-modal="true"
            aria-labelledby="calendar-event-modal-title"
            className="flex max-h-full w-full max-w-[720px] min-w-0 flex-col overflow-hidden rounded-3xl border border-zinc-100 bg-white shadow-soft dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-soft-dark"
          >
            <div className="flex min-w-0 shrink-0 items-start justify-between gap-4 border-b border-zinc-100 p-4 dark:border-zinc-800">
              <div className="min-w-0">
                <h3 id="calendar-event-modal-title" className="font-serif text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-100">
                  {eventModalMode === 'edit'
                    ? (isEnglish ? 'Edit schedule' : 'Sửa lịch')
                    : eventModalMode === 'duplicate'
                      ? (isEnglish ? 'Duplicate schedule' : 'Nhân bản lịch')
                      : (isEnglish ? 'Add schedule' : 'Thêm lịch')}
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-zinc-500 dark:text-zinc-400">
                  {isEnglish ? 'Keep it short and easy to read.' : 'Ghi ngắn gọn để cả hai dễ nhìn.'}
                </p>
              </div>
              <button
                type="button"
                onClick={closeEventModal}
                className="shrink-0 p-2 rounded-full text-zinc-400 hover:text-rose-500 cursor-pointer"
                title={isEnglish ? 'Close' : 'Đóng'}
                aria-label={isEnglish ? 'Close schedule dialog' : 'Đóng bảng lịch'}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              id="calendar-event-modal-scroll"
              className="min-h-0 min-w-0 flex-1 space-y-3 overflow-x-hidden overflow-y-auto overscroll-contain scroll-pb-28 p-4 [-webkit-overflow-scrolling:touch] scrollbar-none"
            >
              {eventModalError && (
                <div className="flex gap-2 rounded-xl border border-rose-100 bg-rose-50 px-3 py-2.5 text-sm font-semibold text-rose-600 dark:border-rose-900/50 dark:bg-rose-950/25 dark:text-rose-300">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{eventModalError}</span>
                </div>
              )}

              <label className="block min-w-0 space-y-1.5">
                <span className="text-[11px] font-black uppercase tracking-wider text-zinc-500">{isEnglish ? 'Title' : 'Nội dung'}</span>
                <input
                  value={draft.title}
                  onChange={(event) => setDraft(prev => ({ ...prev, title: event.target.value }))}
                  maxLength={80}
                  required
                  placeholder={isEnglish ? 'Class, work, date night...' : 'Đi học, đi làm, hẹn hò...'}
                  className="block w-full min-w-0 max-w-full box-border px-3 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-base sm:text-sm font-semibold focus:outline-none focus:border-rose-400"
                />
              </label>

              <button
                type="button"
                aria-pressed={draft.isImportant}
                onClick={() => {
                  audioSynth.playPop();
                  setDraft(prev => ({ ...prev, isImportant: !prev.isImportant }));
                }}
                className={`flex min-w-0 w-full items-center gap-2 rounded-xl border px-3 py-2.5 text-left transition-colors cursor-pointer ${
                  draft.isImportant
                    ? 'border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-800 dark:bg-amber-950/25 dark:text-amber-200'
                    : 'border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
                }`}
              >
                <Star className={`h-4 w-4 shrink-0 ${draft.isImportant ? 'fill-amber-400 text-amber-400' : 'text-zinc-400'}`} />
                <span className="min-w-0 text-sm font-black">
                  {draft.isImportant
                    ? (isEnglish ? 'Important schedule' : 'Lịch quan trọng')
                    : (isEnglish ? 'Mark as important' : 'Đánh dấu quan trọng')}
                </span>
              </button>

              <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                <label className="block min-w-0 max-w-full space-y-1.5">
                  <span className="text-[11px] font-black uppercase tracking-wider text-zinc-500">{isEnglish ? 'Start date' : 'Ngày bắt đầu'}</span>
                  <div className="native-picker-shell rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-900 focus-within:border-rose-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100">
                    <input
                      type="date"
                      value={draft.date}
                      onChange={(event) => handleDraftDateChange(event.target.value)}
                      required
                      className="native-picker-control px-3 py-2.5 text-base font-semibold focus:outline-none sm:text-sm"
                    />
                  </div>
                </label>
                <label className="block min-w-0 max-w-full space-y-1.5">
                  <span className="text-[11px] font-black uppercase tracking-wider text-zinc-500">{isEnglish ? 'End date' : 'Ngày kết thúc'}</span>
                  <div className="native-picker-shell rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-900 focus-within:border-rose-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100">
                    <input
                      type="date"
                      value={draft.endDate}
                      min={draft.date}
                      onChange={(event) => handleDraftEndDateChange(event.target.value)}
                      required
                      className="native-picker-control px-3 py-2.5 text-base font-semibold focus:outline-none sm:text-sm"
                    />
                  </div>
                </label>
              </div>

              {!draft.allDay && (
                <div className="grid min-w-0 grid-cols-1 gap-3 min-[360px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                  <label className="block min-w-0 max-w-full space-y-1.5">
                    <span className="text-[11px] font-black uppercase tracking-wider text-zinc-500">{isEnglish ? 'Start' : 'Bắt đầu'}</span>
                    <div className="native-picker-shell rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-900 focus-within:border-rose-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100">
                      <input
                        type="time"
                        value={draft.startTime}
                        onChange={(event) => setDraft(prev => ({ ...prev, startTime: event.target.value }))}
                        className="native-picker-control px-3 py-2.5 text-base font-semibold focus:outline-none sm:text-sm"
                      />
                    </div>
                  </label>
                  <label className="block min-w-0 max-w-full space-y-1.5">
                    <span className="text-[11px] font-black uppercase tracking-wider text-zinc-500">{isEnglish ? 'End' : 'Kết thúc'}</span>
                    <div className="native-picker-shell rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-900 focus-within:border-rose-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100">
                      <input
                        type="time"
                        value={draft.endTime}
                        onChange={(event) => setDraft(prev => ({ ...prev, endTime: event.target.value }))}
                        className="native-picker-control px-3 py-2.5 text-base font-semibold focus:outline-none sm:text-sm"
                      />
                    </div>
                  </label>
                </div>
              )}

              {(isCheckingConflicts || conflicts.length > 0) && (
                <div className="min-w-0 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2.5 text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/25 dark:text-amber-200">
                  {isCheckingConflicts ? (
                    <p className="text-xs font-bold">
                      {isEnglish ? 'Checking overlapping schedules...' : 'Đang kiểm tra lịch trùng...'}
                    </p>
                  ) : (
                    <>
                      <div className="flex items-start gap-2">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        <div className="min-w-0">
                          <p className="text-xs font-black">
                            {isEnglish ? 'This time overlaps with:' : 'Thời gian này đang trùng với:'}
                          </p>
                          <ul className="mt-1 space-y-0.5 text-xs font-semibold">
                            {conflicts.slice(0, 2).map(conflict => {
                              const owner = memberById[conflict.ownerUserId];
                              return (
                                <li key={conflict.id} className="truncate">
                                  “{conflict.title}” · {conflict.allDay
                                    ? (isEnglish ? 'All day' : 'Cả ngày')
                                    : `${conflict.startTime}–${conflict.endTime}`}
                                  {' · '}
                                  {owner?.displayName || (isEnglish ? 'Partner' : 'Người ấy')}
                                </li>
                              );
                            })}
                          </ul>
                          {conflicts.length > 2 && (
                            <p className="mt-1 text-[11px] font-bold opacity-75">
                              {isEnglish
                                ? `And ${conflicts.length - 2} more.`
                                : `Và ${conflicts.length - 2} lịch khác.`}
                            </p>
                          )}
                          <p className="mt-1 text-[11px] font-bold opacity-75">
                            {isEnglish ? 'You can still save this schedule.' : 'Bạn vẫn có thể lưu lịch này.'}
                          </p>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              )}

              <div className="min-w-0 space-y-2">
                <span className="text-[11px] font-black uppercase tracking-wider text-zinc-500">{isEnglish ? 'Repeat' : 'Lặp lại'}</span>
                <div className="grid min-w-0 grid-cols-[repeat(3,minmax(0,1fr))] gap-2">
                  {(['none', 'daily', 'custom'] as CalendarRecurrence[]).map(recurrence => (
                    <button
                      key={recurrence}
                      type="button"
                      disabled={draft.endDate > draft.date && recurrence !== 'none'}
                      onClick={() => handleRecurrenceChange(recurrence)}
                      className={`min-h-10 min-w-0 rounded-xl border px-1.5 text-xs sm:text-sm leading-tight font-black cursor-pointer transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${
                        draft.recurrence === recurrence
                          ? 'border-rose-300 bg-rose-50 text-rose-500 dark:bg-rose-950/20 dark:border-rose-900/50'
                          : 'border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:border-zinc-300 dark:hover:border-zinc-700'
                      }`}
                    >
                      {getRecurrenceText(recurrence, lang)}
                    </button>
                  ))}
                </div>
              </div>

              {draft.recurrence === 'custom' && (
                <div className="min-w-0 max-w-full overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/70 p-3 space-y-2">
                  <div className="flex min-w-0 items-center justify-between gap-3">
                    <span className="shrink-0 text-[11px] font-black uppercase tracking-wider text-zinc-500">
                      {isEnglish ? 'Weekdays' : 'Thứ trong tuần'}
                    </span>
                    <span className="min-w-0 max-w-[58%] truncate text-right text-[11px] font-bold text-zinc-400">
                      {draft.recurrenceWeekdays.length > 0
                        ? formatWeekdayList(draft.recurrenceWeekdays, lang)
                        : (isEnglish ? 'Pick days' : 'Chọn thứ')}
                    </span>
                  </div>
                  <div className="grid min-w-0 grid-cols-[repeat(7,minmax(0,1fr))] gap-1 sm:gap-1.5">
                    {WEEKDAY_VALUES.map((weekday, index) => {
                      const selected = draft.recurrenceWeekdays.includes(weekday);
                      return (
                        <button
                          key={weekday}
                          type="button"
                          onClick={() => handleToggleWeekday(weekday)}
                          className={`h-9 min-w-0 overflow-hidden rounded-xl border px-0.5 text-[10px] min-[360px]:text-[11px] sm:text-xs font-black cursor-pointer transition-colors ${
                            selected
                              ? 'border-rose-400 bg-rose-500 text-white shadow-2xs'
                              : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-500 hover:border-rose-200'
                          }`}
                        >
                          {WEEKDAY_LABELS[lang][index]}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {draft.recurrence !== 'none' && (
                <label className="block min-w-0 max-w-full space-y-1.5">
                  <span className="text-[11px] font-black uppercase tracking-wider text-zinc-500">{isEnglish ? 'Until' : 'Đến ngày'}</span>
                  <div className="native-picker-shell rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-900 focus-within:border-rose-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100">
                    <input
                      type="date"
                      value={draft.recurrenceUntil}
                      onChange={(event) => setDraft(prev => ({ ...prev, recurrenceUntil: event.target.value }))}
                      className="native-picker-control px-3 py-2.5 text-base font-semibold focus:outline-none sm:text-sm"
                    />
                  </div>
                </label>
              )}

              <label className="block min-w-0 space-y-1.5">
                <span className="text-[11px] font-black uppercase tracking-wider text-zinc-500">{isEnglish ? 'Note' : 'Ghi chú'}</span>
                <textarea
                  value={draft.note}
                  onChange={(event) => setDraft(prev => ({ ...prev, note: event.target.value }))}
                  rows={2}
                  maxLength={240}
                  className="block w-full min-w-0 max-w-full box-border px-3 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-base sm:text-sm font-semibold focus:outline-none focus:border-rose-400 resize-none"
                />
              </label>
            </div>

            <div className="min-w-0 shrink-0 border-t border-zinc-100 dark:border-zinc-800 p-3">
              <button
                type="submit"
                disabled={isSavingEvent}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 text-white text-sm font-black shadow-lg disabled:opacity-60 cursor-pointer flex items-center justify-center gap-2"
              >
                {isSavingEvent ? (isEnglish ? 'Saving...' : 'Đang lưu...') : (isEnglish ? 'Save' : 'Lưu lịch')}
                {!isSavingEvent && <Check className="w-4 h-4" />}
              </button>
            </div>
          </form>
        </div>,
        document.body
      )}

      {isInviteModalOpen && typeof document !== 'undefined' && createPortal(
        <div
          id="calendar-invite-modal-overlay"
          className="fixed inset-0 z-[80] flex min-w-0 items-center justify-center overflow-hidden overscroll-none bg-zinc-950/45 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-sm"
        >
          <form
            onSubmit={handleCreateInvite}
            role="dialog"
            aria-modal="true"
            aria-labelledby="calendar-invite-modal-title"
            className="w-full max-w-md min-w-0 max-h-full overflow-y-auto overscroll-contain rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 p-5 shadow-soft dark:shadow-soft-dark space-y-4"
          >
            <div className="flex min-w-0 items-start justify-between gap-4">
              <div className="min-w-0">
                <h3 id="calendar-invite-modal-title" className="font-serif text-2xl font-black text-zinc-900 dark:text-zinc-100">
                  {isEnglish ? 'Invite partner' : 'Mời người ấy'}
                </h3>
                <p className="text-sm font-semibold text-zinc-500 dark:text-zinc-400">
                  {isEnglish ? 'They can accept after signing in with this email.' : 'Người ấy đăng nhập bằng email này để nhận lời mời.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setInviteModalError('');
                  setIsInviteModalOpen(false);
                }}
                className="shrink-0 p-2 rounded-full text-zinc-400 hover:text-rose-500 cursor-pointer"
                title={isEnglish ? 'Close' : 'Đóng'}
                aria-label={isEnglish ? 'Close invite dialog' : 'Đóng bảng mời'}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {inviteModalError && (
              <div className="flex gap-2 rounded-xl border border-rose-100 bg-rose-50 px-3 py-2.5 text-sm font-semibold text-rose-600 dark:border-rose-900/50 dark:bg-rose-950/25 dark:text-rose-300">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{inviteModalError}</span>
              </div>
            )}

            <label className="block min-w-0 space-y-1.5">
              <span className="text-xs font-black uppercase tracking-wider text-zinc-500">Email</span>
              <span className="relative block min-w-0">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                <input
                  type="email"
                  value={inviteEmail}
                  onChange={(event) => setInviteEmail(event.target.value)}
                  required
                  className="block w-full min-w-0 max-w-full box-border pl-10 pr-4 py-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-base sm:text-sm font-semibold focus:outline-none focus:border-rose-400"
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
        </div>,
        document.body
      )}

      {isColorModalOpen && typeof document !== 'undefined' && createPortal(
        <div
          className="fixed inset-0 z-[90] flex items-end justify-center bg-zinc-950/45 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !isSavingColors) setIsColorModalOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="calendar-color-modal-title"
            className="w-full max-w-lg overflow-hidden rounded-t-3xl border border-zinc-100 bg-white shadow-2xl animate-fade-in dark:border-zinc-800 dark:bg-zinc-950 sm:rounded-3xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-zinc-100 px-5 py-4 dark:border-zinc-800">
              <div className="flex min-w-0 items-center gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-500 dark:bg-rose-950/30">
                  <Palette className="h-5 w-5" />
                </span>
                <h3 id="calendar-color-modal-title" className="truncate font-serif text-xl font-black text-zinc-900 dark:text-zinc-100">
                  {isEnglish ? 'Calendar colors' : 'Màu lịch của hai bạn'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsColorModalOpen(false)}
                disabled={isSavingColors}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 disabled:opacity-40 dark:hover:bg-zinc-800"
                title={isEnglish ? 'Close' : 'Đóng'}
                aria-label={isEnglish ? 'Close color dialog' : 'Đóng bảng màu'}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[60dvh] space-y-4 overflow-y-auto p-5">
              {members.map(member => {
                const selectedColor = colorDrafts[member.userId] || member.color;
                const isCurrentUser = isAuthenticated && member.userId === authIdentity.userId;
                return (
                  <fieldset key={member.userId} className="space-y-3 rounded-2xl border border-zinc-100 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-900/60">
                    <legend className="sr-only">{member.displayName}</legend>
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: selectedColor }} />
                      <span className="truncate text-sm font-black text-zinc-900 dark:text-zinc-100">{member.displayName}</span>
                      <span className="shrink-0 text-xs font-bold text-zinc-400">
                        {isCurrentUser ? (isEnglish ? 'You' : 'Bạn') : (isEnglish ? 'Partner' : 'Người ấy')}
                      </span>
                    </div>
                    {([
                      [isEnglish ? 'Bright' : 'Tươi sáng', CALENDAR_BRIGHT_MEMBER_COLORS],
                      [isEnglish ? 'Deep' : 'Đậm', CALENDAR_DEEP_MEMBER_COLORS],
                    ] as const).map(([groupLabel, colors]) => (
                      <div key={groupLabel} className="space-y-2">
                        <span className="block text-[11px] font-black uppercase text-zinc-400">{groupLabel}</span>
                        <div className={`grid gap-2 ${colors.length <= 9 ? 'grid-cols-5 sm:grid-cols-9' : 'grid-cols-5 sm:grid-cols-10'}`}>
                          {colors.map(color => {
                            const isSelected = selectedColor.toLowerCase() === color.toLowerCase();
                            return (
                              <button
                                key={color}
                                type="button"
                                onClick={() => {
                                  audioSynth.playPop();
                                  handleChooseMemberColor(member.userId, color);
                                }}
                                className={`relative aspect-square min-h-9 rounded-full border-2 transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 ${
                                  isSelected ? 'border-zinc-900 ring-2 ring-white dark:border-white dark:ring-zinc-950' : 'border-transparent'
                                }`}
                                style={{ backgroundColor: color }}
                                aria-label={`${member.displayName}: ${color}`}
                                aria-pressed={isSelected}
                              >
                                {isSelected && <Check className="absolute inset-0 m-auto h-4 w-4" style={{ color: getReadableTextColor(color) }} />}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </fieldset>
                );
              })}
              {colorError && <p className="text-sm font-semibold text-rose-500">{colorError}</p>}
            </div>

            <div className="border-t border-zinc-100 p-4 dark:border-zinc-800">
              <button
                type="button"
                onClick={handleSaveMemberColors}
                disabled={isSavingColors}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-rose-500 px-4 text-sm font-black text-white shadow-soft hover:bg-rose-600 disabled:cursor-wait disabled:opacity-60"
              >
                {!isSavingColors && <Check className="h-4 w-4" />}
                {isSavingColors
                  ? (isEnglish ? 'Saving...' : 'Đang lưu...')
                  : (isEnglish ? 'Save colors' : 'Lưu bảng màu')}
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {isSelectionMode && typeof document !== 'undefined' && createPortal(
        <div className="fixed inset-x-0 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] z-[75] px-3 lg:bottom-6 lg:left-1/2 lg:right-auto lg:w-auto lg:-translate-x-1/2">
          <div className="mx-auto flex w-full max-w-xl items-center gap-2 rounded-2xl border border-zinc-200 bg-white/95 p-2 shadow-2xl backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/95">
            <button
              type="button"
              onClick={handleToggleSelectAll}
              disabled={selectableMonthEvents.length === 0 || isDeletingSelected}
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-xl border border-zinc-200 px-3 text-sm font-black text-zinc-600 transition-colors hover:border-rose-200 hover:text-rose-500 disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-800 dark:text-zinc-300"
            >
              <CheckSquare className="h-4 w-4" />
              {selectableBatchEventIds.length > 0
                && selectableBatchEventIds.every(id => selectedEventIds.includes(id))
                ? (isEnglish ? 'Clear' : 'Bỏ chọn')
                : (isEnglish ? 'Select all' : 'Chọn tất cả')}
            </button>
            <div className="min-w-0 flex-1 text-center text-sm font-black text-zinc-600 dark:text-zinc-300">
              {isEnglish ? `${selectedEventIds.length} selected` : `Đã chọn ${selectedEventIds.length}`}
            </div>
            <button
              type="button"
              onClick={handleDeleteSelectedEvents}
              disabled={selectedEventIds.length === 0 || isDeletingSelected}
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-xl bg-rose-500 px-3 text-sm font-black text-white shadow-soft transition-colors hover:bg-rose-600 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Trash2 className="h-4 w-4" />
              {isDeletingSelected
                ? (isEnglish ? 'Deleting...' : 'Đang xóa...')
                : (isEnglish ? `Delete (${selectedEventIds.length})` : `Xóa (${selectedEventIds.length})`)}
            </button>
          </div>
        </div>,
        document.body
      )}

      {isMonthPickerOpen && typeof document !== 'undefined' && createPortal(
        <div
          className="fixed inset-0 z-[90] flex items-end justify-center bg-zinc-950/45 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsMonthPickerOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="calendar-month-picker-title"
            className="w-full max-w-md rounded-t-3xl border border-zinc-100 bg-white p-5 shadow-2xl animate-fade-in dark:border-zinc-800 dark:bg-zinc-950 sm:rounded-3xl"
          >
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  audioSynth.playPop();
                  setMonthPickerYear(year => year - 1);
                }}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 text-zinc-500 hover:border-rose-200 hover:text-rose-500 dark:border-zinc-800"
                title={isEnglish ? 'Previous year' : 'Năm trước'}
                aria-label={isEnglish ? 'Previous year' : 'Năm trước'}
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <h3 id="calendar-month-picker-title" className="font-serif text-2xl font-black text-zinc-900 dark:text-zinc-100">
                {monthPickerYear}
              </h3>
              <button
                type="button"
                onClick={() => {
                  audioSynth.playPop();
                  setMonthPickerYear(year => year + 1);
                }}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 text-zinc-500 hover:border-rose-200 hover:text-rose-500 dark:border-zinc-800"
                title={isEnglish ? 'Next year' : 'Năm sau'}
                aria-label={isEnglish ? 'Next year' : 'Năm sau'}
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2">
              {Array.from({ length: 12 }, (_, monthIndex) => {
                const isSelected = monthPickerYear === monthCursor.getFullYear() && monthIndex === monthCursor.getMonth();
                const label = new Intl.DateTimeFormat(isEnglish ? 'en-US' : 'vi-VN', { month: 'short' })
                  .format(new Date(2024, monthIndex, 1));
                return (
                  <button
                    key={monthIndex}
                    type="button"
                    onClick={() => handleSelectMonth(monthIndex)}
                    className={`min-h-11 rounded-xl border px-2 py-2.5 text-sm font-black capitalize transition-colors ${
                      isSelected
                        ? 'border-rose-500 bg-rose-500 text-white shadow-soft'
                        : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-rose-950/25'
                    }`}
                    aria-pressed={isSelected}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setIsMonthPickerOpen(false)}
              className="mt-4 w-full rounded-xl px-4 py-2.5 text-sm font-black text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
            >
              {isEnglish ? 'Close' : 'Đóng'}
            </button>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
