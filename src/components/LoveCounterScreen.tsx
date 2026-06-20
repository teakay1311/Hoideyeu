/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'motion/react';
import { 
  Heart, 
  Calendar, 
  Upload, 
  User, 
  Sparkles, 
  Gift, 
  Bell, 
  Check, 
  X, 
  Camera, 
  Plus, 
  Settings,
  ChevronDown,
  ChevronUp,
  Trash2
} from 'lucide-react';
import { CustomAnniversary, LoveCounterData, UserSettings } from '../types';
import { audioSynth } from '../utils/audio';
import { TRANSLATIONS } from '../utils/language';
import {
  getNextAnniversaryOccurrence,
  MAX_CUSTOM_ANNIVERSARIES,
  parseLocalDate,
} from '../utils/loveCounter';

const MS_PER_DAY = 1000 * 60 * 60 * 24;
const MAX_AVATAR_SOURCE_SIZE_BYTES = 5 * 1024 * 1024;
const MAX_AVATAR_DIMENSION = 512;
const AVATAR_JPEG_QUALITY = 0.82;

const parseDateValue = (dateVal: string | Date | null | undefined): Date | null => {
  if (!dateVal) return null;

  if (dateVal instanceof Date) {
    return isNaN(dateVal.getTime()) ? null : new Date(dateVal.getTime());
  }

  const isoDate = dateVal.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (isoDate) {
    const year = Number(isoDate[1]);
    const monthIndex = Number(isoDate[2]) - 1;
    const day = Number(isoDate[3]);
    const localDate = new Date(year, monthIndex, day);
    if (
      localDate.getFullYear() === year &&
      localDate.getMonth() === monthIndex &&
      localDate.getDate() === day
    ) {
      return localDate;
    }
    return null;
  }

  const displayDate = dateVal.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (displayDate) {
    const day = Number(displayDate[1]);
    const monthIndex = Number(displayDate[2]) - 1;
    const year = Number(displayDate[3]);
    const localDate = new Date(year, monthIndex, day);
    if (
      localDate.getFullYear() === year &&
      localDate.getMonth() === monthIndex &&
      localDate.getDate() === day
    ) {
      return localDate;
    }
    return null;
  }

  const parsed = new Date(dateVal);
  return isNaN(parsed.getTime()) ? null : parsed;
};

const getDateOnlyUtcTime = (dateVal: Date): number => {
  return Date.UTC(dateVal.getFullYear(), dateVal.getMonth(), dateVal.getDate());
};

const formatDateToDDMMYYYY = (dateVal: string | Date | null | undefined): string => {
  if (!dateVal) return '';
  try {
    let d: Date;
    if (typeof dateVal === 'string') {
      const matches = dateVal.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if (matches) {
        return `${matches[3]}/${matches[2]}/${matches[1]}`;
      }
      
      if (/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(dateVal)) {
        const parts = dateVal.split('/');
        const day = parts[0].padStart(2, '0');
        const month = parts[1].padStart(2, '0');
        return `${day}/${month}/${parts[2]}`;
      }

      d = new Date(dateVal);
    } else {
      d = dateVal;
    }
    
    if (isNaN(d.getTime())) {
      return typeof dateVal === 'string' ? dateVal : '';
    }
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  } catch {
    return typeof dateVal === 'string' ? dateVal : '';
  }
};

const isValidDateValue = (dateVal: string | Date | null | undefined): boolean => {
  return parseDateValue(dateVal) !== null;
};

const readFileAsDataUrl = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read image data.'));
      }
    };
    reader.onerror = () => reject(reader.error || new Error('Could not read image data.'));
    reader.readAsDataURL(file);
  });
};

const loadImageFromDataUrl = (dataUrl: string): Promise<HTMLImageElement> => {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('Could not load image.'));
    image.src = dataUrl;
  });
};

const createCompressedAvatarDataUrl = async (file: File): Promise<string> => {
  const sourceDataUrl = await readFileAsDataUrl(file);
  const image = await loadImageFromDataUrl(sourceDataUrl);
  const sourceWidth = image.naturalWidth || image.width;
  const sourceHeight = image.naturalHeight || image.height;

  if (!sourceWidth || !sourceHeight) {
    throw new Error('Invalid image dimensions.');
  }

  const scale = Math.min(1, MAX_AVATAR_DIMENSION / Math.max(sourceWidth, sourceHeight));
  const width = Math.max(1, Math.round(sourceWidth * scale));
  const height = Math.max(1, Math.round(sourceHeight * scale));
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const context = canvas.getContext('2d');
  if (!context) {
    throw new Error('Could not prepare image canvas.');
  }

  context.fillStyle = '#ffffff';
  context.fillRect(0, 0, width, height);
  context.drawImage(image, 0, 0, width, height);
  return canvas.toDataURL('image/jpeg', AVATAR_JPEG_QUALITY);
};

interface LoveCounterScreenProps {
  data: LoveCounterData;
  settings: UserSettings;
  isLocalOnly?: boolean;
  onSave: (data: LoveCounterData) => void;
  onBack: () => void;
}

export default function LoveCounterScreen({ data, settings, isLocalOnly = false, onSave, onBack }: LoveCounterScreenProps) {
  const lang = settings.language;
  const t = (key: keyof typeof TRANSLATIONS['vi']) => {
    return TRANSLATIONS[lang][key] || TRANSLATIONS['vi'][key];
  };

  // Local state for editing modal
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [partnerAName, setPartnerAName] = useState(data.partnerAName);
  const [partnerBName, setPartnerBName] = useState(data.partnerBName);
  const [partnerABirthday, setPartnerABirthday] = useState(data.partnerABirthday);
  const [partnerBBirthday, setPartnerBBirthday] = useState(data.partnerBBirthday);
  const [startDate, setStartDate] = useState(data.startDate);
  const [partnerAAvatar, setPartnerAAvatar] = useState(data.partnerAAvatar);
  const [partnerBAvatar, setPartnerBAvatar] = useState(data.partnerBAvatar);
  const [isAnniversaryModalOpen, setIsAnniversaryModalOpen] = useState(false);
  const [editingAnniversaryId, setEditingAnniversaryId] = useState<string | null>(null);
  const [anniversaryTitle, setAnniversaryTitle] = useState('');
  const [anniversaryDate, setAnniversaryDate] = useState('');
  const [anniversaryError, setAnniversaryError] = useState('');
  const [showAllMilestones, setShowAllMilestones] = useState(false);

  const fileInputRefA = useRef<HTMLInputElement>(null);
  const fileInputRefB = useRef<HTMLInputElement>(null);

  const resetDraftFromSavedData = () => {
    setPartnerAName(data.partnerAName);
    setPartnerBName(data.partnerBName);
    setPartnerABirthday(data.partnerABirthday);
    setPartnerBBirthday(data.partnerBBirthday);
    setStartDate(data.startDate);
    setPartnerAAvatar(data.partnerAAvatar);
    setPartnerBAvatar(data.partnerBAvatar);
  };

  useEffect(() => {
    resetDraftFromSavedData();
  }, [data]);

  useEffect(() => {
    if (!isAnniversaryModalOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isAnniversaryModalOpen]);

  const openEditModal = () => {
    resetDraftFromSavedData();
    setIsEditModalOpen(true);
  };

  const closeEditModal = () => {
    resetDraftFromSavedData();
    setIsEditModalOpen(false);
  };

  const openAnniversaryModal = (anniversary?: CustomAnniversary) => {
    audioSynth.playPop();
    setEditingAnniversaryId(anniversary?.id || null);
    setAnniversaryTitle(anniversary?.title || '');
    setAnniversaryDate(anniversary?.date || '');
    setAnniversaryError('');
    setIsAnniversaryModalOpen(true);
  };

  const closeAnniversaryModal = () => {
    setIsAnniversaryModalOpen(false);
    setEditingAnniversaryId(null);
    setAnniversaryTitle('');
    setAnniversaryDate('');
    setAnniversaryError('');
  };

  const createAnniversaryId = () => {
    if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
    return `anniversary_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
  };

  const handleSaveAnniversary = (event: React.FormEvent) => {
    event.preventDefault();
    const title = anniversaryTitle.trim();
    const currentAnniversaries = data.customAnniversaries || [];
    if (!title || !parseLocalDate(anniversaryDate)) {
      setAnniversaryError(lang === 'en' ? 'Enter a name and a valid date.' : 'Hãy nhập tên và ngày kỷ niệm hợp lệ.');
      return;
    }
    if (!editingAnniversaryId && currentAnniversaries.length >= MAX_CUSTOM_ANNIVERSARIES) {
      setAnniversaryError(lang === 'en' ? 'You can save up to 20 anniversaries.' : 'Bạn có thể lưu tối đa 20 ngày kỷ niệm.');
      return;
    }
    const duplicate = currentAnniversaries.some(item => (
      item.id !== editingAnniversaryId &&
      item.date === anniversaryDate &&
      item.title.trim().toLocaleLowerCase() === title.toLocaleLowerCase()
    ));
    if (duplicate) {
      setAnniversaryError(lang === 'en' ? 'This anniversary already exists.' : 'Ngày kỷ niệm này đã tồn tại.');
      return;
    }

    const nextAnniversaries = editingAnniversaryId
      ? currentAnniversaries.map(item => item.id === editingAnniversaryId ? { ...item, title, date: anniversaryDate } : item)
      : [...currentAnniversaries, {
          id: createAnniversaryId(),
          title,
          date: anniversaryDate,
          createdAt: new Date().toISOString(),
        }];
    onSave({ ...data, customAnniversaries: nextAnniversaries });
    setShowAllMilestones(true);
    audioSynth.playSuccess();
    closeAnniversaryModal();
  };

  const handleDeleteAnniversary = () => {
    if (!editingAnniversaryId) return;
    const confirmed = confirm(lang === 'en' ? 'Delete this anniversary?' : 'Xóa ngày kỷ niệm này?');
    if (!confirmed) return;
    onSave({
      ...data,
      customAnniversaries: (data.customAnniversaries || []).filter(item => item.id !== editingAnniversaryId),
    });
    audioSynth.playSwipe();
    closeAnniversaryModal();
  };

  // Parse start date and calculate days together
  const daysInLove = useMemo(() => {
    try {
      const start = parseDateValue(startDate);
      if (!start) return 0;
      const today = new Date();
      const diffMs = getDateOnlyUtcTime(today) - getDateOnlyUtcTime(start);
      const diffDays = Math.floor(diffMs / MS_PER_DAY);
      if (isNaN(diffDays)) return 0;
      return Math.max(0, diffDays);
    } catch {
      return 0;
    }
  }, [startDate]);

  // Handle image conversion to Base64
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, partner: 'A' | 'B') => {
    const input = e.currentTarget;
    const file = input.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/') || file.type === 'image/svg+xml') {
      alert(lang === 'en' ? 'Please choose a JPG, PNG, GIF, or WebP image.' : 'Vui lòng chọn ảnh JPG, PNG, GIF hoặc WebP.');
      input.value = '';
      return;
    }

    if (file.size > MAX_AVATAR_SOURCE_SIZE_BYTES) {
      alert(lang === 'en' ? 'Image should be smaller than 5MB.' : 'Ảnh tải lên cần có dung lượng dưới 5MB.');
      input.value = '';
      return;
    }

    try {
      const avatarDataUrl = await createCompressedAvatarDataUrl(file);
      audioSynth.playSuccess();
      if (partner === 'A') {
        setPartnerAAvatar(avatarDataUrl);
      } else {
        setPartnerBAvatar(avatarDataUrl);
      }
    } catch (error) {
      console.warn('Failed to process avatar image:', error);
      alert(lang === 'en' ? 'Could not use this image. Please try another one.' : 'Chưa thể dùng ảnh này. Bạn thử chọn ảnh khác nhé.');
    } finally {
      input.value = '';
    }
  };

  const handleSave = () => {
    if (!isValidDateValue(startDate)) {
      alert(lang === 'en' ? 'Please choose a valid relationship start date.' : 'Vui lòng chọn ngày bắt đầu yêu hợp lệ.');
      return;
    }

    if ((partnerABirthday && !isValidDateValue(partnerABirthday)) || (partnerBBirthday && !isValidDateValue(partnerBBirthday))) {
      alert(lang === 'en' ? 'Please check both birthday dates.' : 'Vui lòng kiểm tra lại ngày sinh nhật của hai bạn.');
      return;
    }

    const updatedData: LoveCounterData = {
      partnerAName: partnerAName.trim() || t('partner_a'),
      partnerBName: partnerBName.trim() || t('partner_b'),
      partnerABirthday,
      partnerBBirthday,
      startDate,
      partnerAAvatar,
      partnerBAvatar,
      customAnniversaries: data.customAnniversaries || [],
    };
    onSave(updatedData);
    audioSynth.playSuccess();
    setIsEditModalOpen(false);
  };

  // Celebrations / Milestones analyzer
  const milestones = useMemo(() => {
    const list: Array<{
      title: string;
      subtitle: string;
      remainingDays: number;
      type: 'birthday_a' | 'birthday_b' | 'anniversary' | 'milestone' | 'custom_anniversary';
      isToday: boolean;
      dateStr: string;
      sourceId?: string;
    }> = [];

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const getDaysUntil = (targetDate: Date) => {
      const diff = getDateOnlyUtcTime(targetDate) - getDateOnlyUtcTime(today);
      return Math.round(diff / MS_PER_DAY);
    };

    const getNextOccurrence = (birthStr: string) => {
      const next = getNextAnniversaryOccurrence(birthStr, today);
      if (!next) return { nextDate: null, isToday: false, daysLeft: 999 };
      const daysLeft = getDaysUntil(next);
      const isToday = next.getMonth() === today.getMonth() && next.getDate() === today.getDate();
      return { nextDate: next, isToday, daysLeft };
    };

    // 1. Birthday Partner A
    const birthA = getNextOccurrence(partnerABirthday);
    if (birthA.nextDate) {
      list.push({
        title: `${partnerAName} 🎂`,
        subtitle: birthA.isToday ? t('birthday_today') : t('until_birthday').replace('{count}', birthA.daysLeft.toString()),
        remainingDays: birthA.isToday ? 0 : birthA.daysLeft,
        type: 'birthday_a',
        isToday: birthA.isToday,
        dateStr: formatDateToDDMMYYYY(birthA.nextDate),
      });
    }

    // 2. Birthday Partner B
    const birthB = getNextOccurrence(partnerBBirthday);
    if (birthB.nextDate) {
      list.push({
        title: `${partnerBName} 🎂`,
        subtitle: birthB.isToday ? t('birthday_today') : t('until_birthday').replace('{count}', birthB.daysLeft.toString()),
        remainingDays: birthB.isToday ? 0 : birthB.daysLeft,
        type: 'birthday_b',
        isToday: birthB.isToday,
        dateStr: formatDateToDDMMYYYY(birthB.nextDate),
      });
    }

    // 3. Common milestones like 100, 200, 500, 1000 days
    const romanticDays = [100, 200, 300, 500, 1000, 1500, 2000, 3000, 5000];
    const start = parseDateValue(startDate);

    if (start) {
      romanticDays.forEach(dayCount => {
        if (daysInLove <= dayCount) {
          const milestoneDate = new Date(start.getFullYear(), start.getMonth(), start.getDate() + dayCount);
          milestoneDate.setHours(0, 0, 0, 0);
          const daysLeft = getDaysUntil(milestoneDate);
          if (daysLeft >= 0 && !isNaN(daysLeft)) {
            list.push({
              title: t('milestone_days').replace('{count}', dayCount.toString()),
              subtitle: daysLeft === 0 ? t('anniversary_today') : t('anniversary_remaining').replace('{count}', daysLeft.toString()),
              remainingDays: daysLeft,
              type: 'milestone',
              isToday: daysLeft === 0,
              dateStr: formatDateToDDMMYYYY(milestoneDate),
            });
          }
        }
      });

      // 4. Yearly Anniversary
      const anniversaryDate = getNextAnniversaryOccurrence(startDate, today, 1);
      if (anniversaryDate) {
        const nextYearCount = anniversaryDate.getFullYear() - start.getFullYear();
        const anniversaryDaysLeft = getDaysUntil(anniversaryDate);
        if (anniversaryDaysLeft >= 0 && !isNaN(anniversaryDaysLeft)) {
          list.push({
            title: t('milestone_years').replace('{count}', nextYearCount.toString()),
            subtitle: anniversaryDaysLeft === 0 ? t('anniversary_today') : t('anniversary_remaining').replace('{count}', anniversaryDaysLeft.toString()),
            remainingDays: anniversaryDaysLeft,
            type: 'anniversary',
            isToday: anniversaryDaysLeft === 0,
            dateStr: formatDateToDDMMYYYY(anniversaryDate),
          });
        }
      }
    }

    (data.customAnniversaries || []).forEach(anniversary => {
      const nextDate = getNextAnniversaryOccurrence(anniversary.date, today);
      if (!nextDate) return;
      const daysLeft = getDaysUntil(nextDate);
      list.push({
        title: anniversary.title,
        subtitle: daysLeft === 0 ? t('anniversary_today') : t('anniversary_remaining').replace('{count}', daysLeft.toString()),
        remainingDays: daysLeft,
        type: 'custom_anniversary',
        isToday: daysLeft === 0,
        dateStr: formatDateToDDMMYYYY(nextDate),
        sourceId: anniversary.id,
      });
    });

    // Sort by remaining days
    return list.sort((a, b) => a.remainingDays - b.remainingDays);
  }, [partnerABirthday, partnerBBirthday, startDate, daysInLove, partnerAName, partnerBName, data.customAnniversaries, lang]);

  // Check if today is any special celebration
  const activeCelebrations = useMemo(() => {
    return milestones.filter(m => m.isToday);
  }, [milestones]);

  return (
    <div id="love-counter-screen" className="space-y-6 pb-20 lg:pb-10 select-none">
      {/* Header Widget */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-serif text-2xl font-bold text-zinc-900 dark:text-zinc-100">{t('love_counter_title')}</h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">{t('love_counter_subtitle')}</p>
        </div>
        <button
          type="button"
          onClick={() => {
            audioSynth.playPop();
            openEditModal();
          }}
          className="p-2.5 bg-rose-50 dark:bg-[#1f1110] text-rose-500 hover:bg-rose-100 rounded-full transition-all border border-rose-100/30 font-bold active:scale-95"
          title={t('edit_counter')}
          aria-label={t('edit_counter')}
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>

      {isLocalOnly && (
        <div className="rounded-2xl border border-amber-100 bg-amber-50/80 px-4 py-3 text-sm font-semibold leading-relaxed text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/25 dark:text-amber-100">
          {lang === 'en'
            ? 'Guest mode only saves love days on this device. Sign in from Settings to keep a cloud backup.'
            : 'Chế độ khách chỉ lưu ngày yêu trên thiết bị này. Hãy đăng nhập trong Cài đặt để có bản sao lưu cloud.'}
        </div>
      )}

      {/* Celebratory Banner if active today */}
      {activeCelebrations.length > 0 && (
        <div className="p-4 bg-gradient-to-r from-amber-400 via-rose-500 to-pink-500 rounded-2xl text-white shadow-lg flex items-center gap-3 border border-amber-300/40 relative overflow-hidden animate-fade-in">
            {/* Ambient animating decor sparkles */}
            <div className="absolute right-2 -bottom-2 opacity-25 text-5xl">🎁</div>
            <Sparkles className="w-5 h-5 text-amber-200 animate-pulse shrink-0" />
            <div className="space-y-0.5">
              <span className="block text-sm uppercase tracking-wider font-extrabold text-amber-200 leading-none">
                {lang === 'en' ? 'CELEBRATE TODAY! 🎉' : 'HÔM NAY KỶ NIỆM! 🎉'}
              </span>
              {activeCelebrations.map((cel, idx) => (
                <p key={idx} className="text-sm font-black drop-shadow-sm font-sans">
                  {cel.title} : {cel.subtitle}
                </p>
              ))}
            </div>
        </div>
      )}

      {/* Main Counter Graphic Box */}
      <div className="relative p-8 lg:p-10 bg-gradient-to-br from-rose-500/90 to-pink-500/95 dark:from-[#35100f] dark:to-[#4e1518] rounded-[36px] text-white shadow-soft dark:shadow-soft-dark border border-rose-400/20 overflow-hidden flex flex-col items-center justify-center min-h-[260px] lg:min-h-[330px]">
        {/* Pulsing heart background halo */}
        <motion.div 
          animate={{ scale: [1, 1.15, 1] }} 
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute text-[160px] opacity-10 text-rose-100 dark:text-rose-950 pointer-events-none select-none z-0"
        >
          ❤️
        </motion.div>

        {/* Floating sparkles */}
        <div className="absolute top-6 left-8 text-rose-200 animate-bounce select-none">
          <Heart className="w-6 h-6 fill-rose-200 text-rose-200 filter drop-shadow-md" />
        </div>
        <div className="absolute bottom-6 right-8 text-amber-300 animate-pulse drop-shadow-[0_2px_8px_rgba(253,224,71,0.6)] select-none">
          <Sparkles className="w-6.5 h-6.5 fill-amber-300 text-amber-300" />
        </div>

        {/* Partner Avatars Inline Grid */}
        <div className="grid w-full max-w-sm grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-start gap-4 sm:gap-6 z-10 mb-5 relative">
          {/* Partner A representation */}
          <div className="flex min-w-0 flex-col items-center space-y-1">
            <div className="w-16 h-16 rounded-full border-2 border-white/60 shadow-md bg-white/20 overflow-hidden flex items-center justify-center bg-cover bg-center"
              style={partnerAAvatar.startsWith('data:') ? { backgroundImage: `url(${partnerAAvatar})` } : undefined}
            >
              {!partnerAAvatar.startsWith('data:') && (
                <span className="text-3xl">{partnerAAvatar || '🧸'}</span>
              )}
            </div>
            <span className="max-w-[116px] text-center text-base font-black leading-tight drop-shadow-xs whitespace-normal break-words">{partnerAName}</span>
          </div>

          {/* Central Heart Link */}
          <div className="flex flex-col items-center pt-2">
            <motion.div
              animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.05, 0.95, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="p-3 bg-white rounded-full shadow-lg border border-rose-100 flex items-center justify-center relative"
            >
              <Heart className="w-6 h-6 fill-red-500 text-red-500 drop-shadow-sm" />
              <span className="absolute inset-0 rounded-full bg-red-400/20 animate-ping -z-10" />
            </motion.div>
          </div>

          {/* Partner B representation */}
          <div className="flex min-w-0 flex-col items-center space-y-1">
            <div className="w-16 h-16 rounded-full border-2 border-white/60 shadow-md bg-white/20 overflow-hidden flex items-center justify-center bg-cover bg-center"
              style={partnerBAvatar.startsWith('data:') ? { backgroundImage: `url(${partnerBAvatar})` } : undefined}
            >
              {!partnerBAvatar.startsWith('data:') && (
                <span className="text-3xl">{partnerBAvatar || '🦢'}</span>
              )}
            </div>
            <span className="max-w-[116px] text-center text-base font-black leading-tight drop-shadow-xs whitespace-normal break-words">{partnerBName}</span>
          </div>
        </div>

        {/* The automatic total days counter readout */}
        <div className="text-center z-10 space-y-2">
          <div className="inline-flex min-h-[58px] sm:min-h-[66px] lg:min-h-[78px] items-center justify-center gap-2 bg-white/10 backdrop-blur-md px-6 sm:px-8 py-2 rounded-full border border-white/25 shadow-md">
            <span className="inline-block font-serif text-3xl sm:text-4xl lg:text-6xl font-black tracking-tight drop-shadow-md tabular-nums leading-[0.85] -translate-y-[0.08em]">
              {daysInLove}
            </span>
            <span className="text-sm sm:text-base font-black uppercase tracking-wider text-pink-50 leading-none">
              {t('days_in_love')}
            </span>
          </div>
          <p className="text-sm text-pink-50 drop-shadow-xs italic font-serif leading-none mt-2">
            {t('love_counter_desc')}
          </p>
        </div>
      </div>

      {/* Suggestions and Anniversary alerts list */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3 px-1">
          <div className="flex min-w-0 items-center gap-2">
            <Gift className="w-4.5 h-4.5 shrink-0 text-rose-500 stroke-[2.5]" />
            <h3 className="font-serif text-lg font-black text-zinc-900 dark:text-zinc-50">{t('anniversary_reminders')}</h3>
          </div>
          <button
            type="button"
            onClick={() => openAnniversaryModal()}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-rose-100 bg-rose-50 text-rose-500 transition-colors hover:bg-rose-100 dark:border-rose-900/40 dark:bg-rose-950/30 dark:hover:bg-rose-950/50"
            title={t('add_anniversary')}
            aria-label={t('add_anniversary')}
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
          {(showAllMilestones ? milestones : milestones.slice(0, 5)).map((milestone) => (
            <div
              key={`${milestone.type}-${milestone.sourceId || milestone.dateStr}-${milestone.title}`}
              role={milestone.sourceId ? 'button' : undefined}
              tabIndex={milestone.sourceId ? 0 : undefined}
              onClick={() => {
                if (!milestone.sourceId) return;
                const anniversary = (data.customAnniversaries || []).find(item => item.id === milestone.sourceId);
                if (anniversary) openAnniversaryModal(anniversary);
              }}
              onKeyDown={(event) => {
                if (!milestone.sourceId || (event.key !== 'Enter' && event.key !== ' ')) return;
                event.preventDefault();
                const anniversary = (data.customAnniversaries || []).find(item => item.id === milestone.sourceId);
                if (anniversary) openAnniversaryModal(anniversary);
              }}
              className={`min-w-0 p-4 bg-white dark:bg-zinc-900 border rounded-2xl flex items-center justify-between gap-4 transition-all hover:bg-zinc-50 dark:hover:bg-zinc-950/40 ${milestone.sourceId ? 'cursor-pointer focus:outline-none focus:ring-2 focus:ring-rose-300' : ''} ${
                milestone.isToday 
                  ? 'border-rose-400 bg-rose-500/[0.03] dark:border-rose-900/50' 
                  : 'border-zinc-100 dark:border-zinc-800'
              }`}
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className={`shrink-0 p-2.5 rounded-xl border ${
                  milestone.isToday 
                    ? 'bg-rose-500/15 text-rose-500 border-rose-300' 
                    : 'bg-rose-50/50 border-rose-100/20 text-rose-500 dark:bg-rose-950/25 dark:border-rose-900/30 dark:text-rose-400'
                }`}>
                  {milestone.type.startsWith('birthday') ? <Gift className="w-4.5 h-4.5" /> : <Sparkles className="w-4.5 h-4.5" />}
                </div>
                <div className="min-w-0 space-y-1">
                  <span className="block break-words text-base font-black text-zinc-900 dark:text-zinc-100 leading-tight">
                    {milestone.title}
                  </span>
                  <span className="block break-words text-sm text-zinc-500 dark:text-zinc-400 font-semibold leading-snug">
                    {milestone.subtitle}
                  </span>
                </div>
              </div>

              <div className="shrink-0 text-right">
                <span className={`text-sm font-mono font-bold leading-none block ${
                  milestone.isToday ? 'text-rose-500 font-extrabold animate-pulse' : 'text-zinc-600 dark:text-zinc-300'
                }`}>
                  {milestone.isToday ? t('today_badge') : milestone.dateStr}
                </span>
                <span className="text-xs text-rose-500/70 dark:text-rose-400/80 block pt-1 uppercase tracking-wider font-extrabold leading-none">
                  {milestone.type.startsWith('birthday')
                    ? t('birthday_badge')
                    : milestone.type === 'custom_anniversary'
                      ? t('custom_anniversary_badge')
                      : t('milestone_badge')}
                </span>
              </div>
            </div>
          ))}
        </div>
        {milestones.length > 5 && (
          <button
            type="button"
            onClick={() => {
              audioSynth.playPop();
              setShowAllMilestones(value => !value);
            }}
            className="mx-auto inline-flex min-h-9 items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-black text-rose-500 transition-colors hover:bg-rose-50 dark:hover:bg-rose-950/25"
          >
            {showAllMilestones ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            {showAllMilestones ? t('show_less_anniversaries') : t('show_all_anniversaries')}
          </button>
        )}
      </div>

      {isAnniversaryModalOpen && typeof document !== 'undefined' && createPortal((
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleSaveAnniversary}
            className="w-full max-w-sm max-h-[calc(100dvh-2rem)] overflow-x-hidden overflow-y-auto overscroll-contain rounded-3xl border border-zinc-100 bg-white shadow-2xl animate-fade-in dark:border-zinc-800 dark:bg-zinc-900"
            role="dialog"
            aria-modal="true"
            aria-labelledby="anniversary-modal-title"
          >
            <div className="flex items-center justify-between gap-4 border-b border-zinc-100 px-5 py-4 dark:border-zinc-800">
              <h4 id="anniversary-modal-title" className="font-serif text-xl font-black text-zinc-900 dark:text-zinc-100">
                {editingAnniversaryId ? t('edit_anniversary') : t('add_anniversary')}
              </h4>
              <button type="button" onClick={closeAnniversaryModal} className="rounded-full p-2 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800" aria-label={lang === 'en' ? 'Close' : 'Đóng'}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-4 p-5">
              <label className="block space-y-1.5" htmlFor="anniversary-title-input">
                <span className="text-xs font-black uppercase text-zinc-500">{t('anniversary_name')}</span>
                <input
                  id="anniversary-title-input"
                  type="text"
                  value={anniversaryTitle}
                  onChange={(event) => {
                    setAnniversaryTitle(event.target.value);
                    setAnniversaryError('');
                  }}
                  maxLength={40}
                  autoFocus
                  className="block w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-3 text-base font-semibold text-zinc-900 outline-none focus:border-rose-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                  placeholder={lang === 'en' ? 'Our first trip' : 'Chuyến đi đầu tiên'}
                />
              </label>
              <label className="block space-y-1.5" htmlFor="anniversary-date-input">
                <span className="text-xs font-black uppercase text-zinc-500">{t('anniversary_date')}</span>
                <div className="native-picker-shell rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-900 focus-within:border-rose-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100">
                  <input
                    id="anniversary-date-input"
                    type="date"
                    value={anniversaryDate}
                    onChange={(event) => {
                      setAnniversaryDate(event.target.value);
                      setAnniversaryError('');
                    }}
                    className="native-picker-control px-3 py-3 text-base font-semibold outline-none"
                  />
                </div>
              </label>
              <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                {lang === 'en' ? 'This anniversary repeats every year.' : 'Ngày kỷ niệm này sẽ được nhắc lại hằng năm.'}
              </p>
              {anniversaryError && <p className="text-sm font-semibold text-rose-500">{anniversaryError}</p>}
            </div>
            <div className="flex items-center gap-2 border-t border-zinc-100 p-4 dark:border-zinc-800">
              {editingAnniversaryId && (
                <button type="button" onClick={handleDeleteAnniversary} className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-rose-200 text-rose-500 hover:bg-rose-50 dark:border-rose-900/50 dark:hover:bg-rose-950/30" title={t('delete_anniversary')} aria-label={t('delete_anniversary')}>
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
              <button type="submit" className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-rose-500 px-4 text-sm font-black text-white shadow-soft hover:bg-rose-600">
                <Check className="h-4 w-4" />
                {t('save_settings')}
              </button>
            </div>
          </form>
        </div>
      ), document.body)}

      {/* Edit modal popup calendar form */}
      {isEditModalOpen && typeof document !== 'undefined' && createPortal((
        <div id="love-edit-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-hidden">
          <div
            id="love-edit-modal-box"
            role="dialog"
            aria-modal="true"
            aria-labelledby="love-edit-modal-title"
            className="w-[calc(100dvw-2rem)] max-w-md min-w-0 overflow-hidden bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl shadow-2xl flex flex-col max-h-[calc(100dvh-2rem)] animate-fade-in"
          >
              <div className="p-5 pb-4 border-b border-rose-50 dark:border-zinc-800 flex items-center justify-between gap-4 bg-gradient-to-r from-rose-50/20 to-pink-50/20 shrink-0">
                <h4 id="love-edit-modal-title" className="font-serif text-lg font-bold text-zinc-900 dark:text-zinc-100">
                  {t('edit_counter')}
                </h4>
                <button
                  type="button"
                  onClick={closeEditModal}
                  className="p-1.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-400 hover:text-zinc-600 transition"
                  aria-label={lang === 'en' ? 'Close edit counter dialog' : 'Đóng bảng chỉnh sửa đếm ngày'}
                  title={lang === 'en' ? 'Close' : 'Đóng'}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 sm:p-5 space-y-4 overflow-y-auto overflow-x-hidden flex-1 min-h-0 min-w-0 scrollbar-none">
                {/* Inputs for Partner A */}
                <div className="p-4 bg-zinc-50 dark:bg-zinc-950/60 rounded-2xl border border-zinc-100 dark:border-zinc-800/40 space-y-3 min-w-0 max-w-full overflow-hidden">
                  <span className="block text-xs font-extrabold uppercase tracking-wider text-[#d85e5d]">
                    {t('partner_a')}
                  </span>
                  
                  <div className="space-y-1">
                    <label htmlFor="partner-a-name-input" className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">{t('edit_name')}</label>
                    <input
                      id="partner-a-name-input"
                      type="text"
                      className="block w-full min-w-0 max-w-full box-border appearance-none px-3 py-2.5 text-sm font-semibold bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-800 rounded-xl outline-none focus:border-rose-400"
                      value={partnerAName}
                      onChange={(e) => setPartnerAName(e.target.value)}
                      maxLength={15}
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="partner-a-birthday-input" className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">{t('edit_birthday')}</label>
                    <div className="native-picker-shell rounded-xl border border-zinc-200 bg-white text-zinc-800 focus-within:border-rose-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100">
                      <input
                        id="partner-a-birthday-input"
                        type="date"
                        className="native-picker-control px-3 py-2.5 text-sm font-semibold outline-none"
                        value={partnerABirthday}
                        onChange={(e) => setPartnerABirthday(e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Upload photo representation */}
                  <div className="space-y-1">
                    <label htmlFor="partner-a-avatar-input" className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wide block">{t('upload_avatar')}</label>
                    <div className="grid grid-cols-[40px_minmax(0,1fr)] items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-full border border-dashed border-zinc-200 dark:border-zinc-800 flex items-center justify-center bg-cover bg-center overflow-hidden shrink-0 bg-white dark:bg-zinc-900"
                        style={partnerAAvatar.startsWith('data:') ? { backgroundImage: `url(${partnerAAvatar})` } : undefined}
                      >
                        {!partnerAAvatar.startsWith('data:') && (
                          <span className="text-lg">{partnerAAvatar || '🧸'}</span>
                        )}
                      </div>
                      <input 
                        id="partner-a-avatar-input"
                        type="file" 
                        accept="image/*" 
                        ref={fileInputRefA} 
                        onChange={(e) => handleImageUpload(e, 'A')}
                        className="hidden" 
                      />
                      <button
                        type="button"
                        onClick={() => fileInputRefA.current?.click()}
                        className="w-fit max-w-full min-w-0 px-3 py-2 bg-white dark:bg-zinc-900 hover:bg-zinc-100 text-xs font-bold border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 rounded-lg flex items-center gap-1 cursor-pointer"
                      >
                        <Camera className="w-3 h-3" />
                        <span className="truncate">{lang === 'en' ? 'Upload Image' : 'Chọn hình ảnh'}</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Inputs for Partner B */}
                <div className="p-4 bg-zinc-50 dark:bg-zinc-950/60 rounded-2xl border border-zinc-100 dark:border-zinc-800/40 space-y-3 min-w-0 max-w-full overflow-hidden">
                  <span className="block text-xs font-extrabold uppercase tracking-wider text-[#d85e5d]">
                    {t('partner_b')}
                  </span>
                  
                  <div className="space-y-1">
                    <label htmlFor="partner-b-name-input" className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">{t('edit_name')}</label>
                    <input
                      id="partner-b-name-input"
                      type="text"
                      className="block w-full min-w-0 max-w-full box-border appearance-none px-3 py-2.5 text-sm font-semibold bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-800 rounded-xl outline-none focus:border-rose-400"
                      value={partnerBName}
                      onChange={(e) => setPartnerBName(e.target.value)}
                      maxLength={15}
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="partner-b-birthday-input" className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">{t('edit_birthday')}</label>
                    <div className="native-picker-shell rounded-xl border border-zinc-200 bg-white text-zinc-800 focus-within:border-rose-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100">
                      <input
                        id="partner-b-birthday-input"
                        type="date"
                        className="native-picker-control px-3 py-2.5 text-sm font-semibold outline-none"
                        value={partnerBBirthday}
                        onChange={(e) => setPartnerBBirthday(e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Upload photo representation for B */}
                  <div className="space-y-1">
                    <label htmlFor="partner-b-avatar-input" className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wide block">{t('upload_avatar')}</label>
                    <div className="grid grid-cols-[40px_minmax(0,1fr)] items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-full border border-dashed border-zinc-200 dark:border-zinc-800 flex items-center justify-center bg-cover bg-center overflow-hidden shrink-0 bg-white dark:bg-zinc-900"
                        style={partnerBAvatar.startsWith('data:') ? { backgroundImage: `url(${partnerBAvatar})` } : undefined}
                      >
                        {!partnerBAvatar.startsWith('data:') && (
                          <span className="text-lg">{partnerBAvatar || '🦢'}</span>
                        )}
                      </div>
                      <input 
                        id="partner-b-avatar-input"
                        type="file" 
                        accept="image/*" 
                        ref={fileInputRefB} 
                        onChange={(e) => handleImageUpload(e, 'B')}
                        className="hidden" 
                      />
                      <button
                        type="button"
                        onClick={() => fileInputRefB.current?.click()}
                        className="w-fit max-w-full min-w-0 px-3 py-2 bg-white dark:bg-zinc-900 hover:bg-zinc-100 text-xs font-bold border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 rounded-lg flex items-center gap-1 cursor-pointer"
                      >
                        <Camera className="w-3 h-3" />
                        <span className="truncate">{lang === 'en' ? 'Upload Image' : 'Chọn hình ảnh'}</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Anniversary Start date field */}
                <div className="p-4 bg-rose-50/25 dark:bg-rose-950/15 border border-rose-100/30 rounded-2xl space-y-2 min-w-0 max-w-full overflow-hidden">
                  <label htmlFor="love-start-date-input" className="text-xs font-bold text-rose-500 uppercase tracking-wider block">
                    {t('start_love_date')}
                  </label>
                  <div className="native-picker-shell relative rounded-xl border border-rose-200 bg-white text-zinc-800 focus-within:border-rose-400 focus-within:ring-1 focus-within:ring-rose-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100">
                    <Calendar className="pointer-events-none absolute left-3 top-1/2 z-10 w-4 -translate-y-1/2 text-rose-400" />
                    <input
                      id="love-start-date-input"
                      type="date"
                      required
                      className="native-picker-control py-3 pl-9 pr-3 text-sm font-bold outline-none"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Submit Save button */}
              <div className="p-4 sm:p-5 border-t border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 shrink-0">
                <button
                  type="button"
                  onClick={handleSave}
                  className="w-full py-3 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 font-bold text-white text-sm rounded-2xl flex items-center justify-center gap-1.5 transition shadow-md active:scale-[0.98]"
                >
                  <Check className="w-4 h-4" />
                  {t('save_settings')}
                </button>
              </div>
          </div>
        </div>
      ), document.body)}
    </div>
  );
}
