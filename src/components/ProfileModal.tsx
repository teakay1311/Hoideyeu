/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { User, X, ArrowRight } from 'lucide-react';
import { UserProfile, UserSettings } from '../types';
import { audioSynth } from '../utils/audio';
import { TRANSLATIONS } from '../utils/language';

const AVATARS = ['💖', '🦢', '🧸', '🌹', '☕', '🌅', '🥂', '🍿', '🛵', '🎸', '🐈', '🐕', '🪐', '🎐'];

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentProfile: UserProfile;
  settings: UserSettings;
  initialChanges?: Partial<Pick<UserProfile, 'name' | 'avatar'>>;
  onSave: (changes: Partial<Pick<UserProfile, 'name' | 'avatar'>>) => Promise<void>;
}

export default function ProfileModal({ isOpen, onClose, currentProfile, settings, initialChanges, onSave }: ProfileModalProps) {
  const [name, setName] = useState(initialChanges?.name ?? currentProfile.name);
  const [selectedAvatar, setSelectedAvatar] = useState(initialChanges?.avatar ?? currentProfile.avatar);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const edited = useRef({ name: false, avatar: false });
  const opening = useRef<object | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  const lang = settings.language;
  const t = (key: keyof typeof TRANSLATIONS['vi']) => {
    return TRANSLATIONS[lang][key] || TRANSLATIONS['vi'][key];
  };

  // Sync state if profile changes
  useEffect(() => {
    if (!edited.current.name) setName(initialChanges?.name ?? currentProfile.name);
    if (!edited.current.avatar) setSelectedAvatar(initialChanges?.avatar ?? currentProfile.avatar);
  }, [currentProfile, initialChanges, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    opening.current = {};
    closeButtonRef.current?.focus();
    return () => { opening.current = null; };
  }, [isOpen]);

  const close = () => {
    opening.current = null;
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || saving) return;
    // Confirming a restored draft makes these fields part of this save attempt.
    edited.current.name ||= initialChanges?.name !== undefined;
    edited.current.avatar ||= initialChanges?.avatar !== undefined;
    setSaving(true);
    setSaveError('');
    const instance = opening.current;
    try {
      await onSave({
        ...(edited.current.name ? { name: name.trim() } : {}),
        ...(edited.current.avatar ? { avatar: selectedAvatar } : {}),
      });
      if (!instance || opening.current !== instance) return;
      audioSynth.playSuccess();
      close();
    } catch {
      if (instance && opening.current === instance) {
        setSaveError(lang === 'en' ? 'Could not save. Please retry.' : 'Chưa lưu được. Vui lòng thử lại.');
      }
    } finally {
      if (instance && opening.current === instance) setSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div id="profile-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div
        id="profile-modal-box"
        role="dialog"
        aria-modal="true"
        aria-labelledby="profile-modal-title"
        className="w-full max-w-md max-h-[calc(100dvh-2rem)] overflow-hidden bg-white dark:bg-zinc-900 border border-rose-100 dark:border-zinc-800 rounded-3xl shadow-2xl animate-fade-in flex flex-col"
      >
        {/* Header */}
        <div className="relative p-6 pb-4 border-b border-rose-50 dark:border-zinc-800 flex items-center justify-between bg-gradient-to-r from-rose-50/50 to-pink-50/50 dark:from-[#2c1312]/30 dark:to-[#2c1312]/30">
          <div>
            <h3 id="profile-modal-title" className="font-serif text-2xl font-bold text-zinc-900 dark:text-zinc-100">
              {lang === 'en' ? "Couples Profile" : "Hồ sơ Cặp đôi"}
            </h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              {lang === 'en' ? "Customize your own loving nickname" : "Tùy biến góc yêu thương của riêng hai bạn"}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => {
              audioSynth.playPop();
              close();
            }}
            className="p-2 rounded-full text-zinc-400 hover:text-zinc-600 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            aria-label={lang === 'en' ? 'Close profile dialog' : 'Đóng bảng hồ sơ'}
            title={lang === 'en' ? 'Close' : 'Đóng'}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6 overflow-y-auto scrollbar-none">
          {/* Avatar Selector */}
          <div className="space-y-2">
            <span id="profile-avatar-label" className="text-sm font-semibold uppercase tracking-wider text-rose-500">
              {lang === 'en' ? "Select Icon Avatar" : "Biểu tượng yêu thích"}
            </span>
            <div className="flex justify-center py-4 bg-rose-50/30 dark:bg-zinc-950/40 rounded-2xl border border-dashed border-rose-100 dark:border-zinc-800">
              <span className="text-6xl animate-pulse filter drop-shadow-md">{selectedAvatar}</span>
            </div>
            <div className="grid grid-cols-6 sm:grid-cols-7 gap-2 pt-2" role="group" aria-labelledby="profile-avatar-label">
              {AVATARS.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  disabled={saving}
                  onClick={() => {
                    audioSynth.playPop();
                    edited.current.avatar = true;
                    setSelectedAvatar(emoji);
                  }}
                  className={`aspect-square min-w-0 rounded-xl border flex items-center justify-center text-lg sm:text-xl transition-all overflow-hidden ${
                    selectedAvatar === emoji
                      ? 'bg-rose-500 border-rose-500 shadow-md ring-2 ring-rose-100 text-white'
                      : 'border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 hover:scale-105 hover:bg-rose-50 dark:hover:bg-zinc-800'
                  }`}
                  aria-label={lang === 'en' ? `Use ${emoji} as avatar` : `Chọn ${emoji} làm biểu tượng`}
                  aria-pressed={selectedAvatar === emoji}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

            {/* Nickname field */}
            <div className="space-y-4">
              <div className="space-y-1">
                <label htmlFor="profile-name-input" className="text-sm font-semibold uppercase tracking-wider text-rose-500">
                  {t('edit_name')}
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                  <input
                    id="profile-name-input"
                    disabled={saving}
                    type="text"
                    required
                    maxLength={30}
                    value={name}
                    onChange={(e) => { edited.current.name = true; setName(e.target.value); }}
                    placeholder={lang === 'en' ? "Honey, Soulmate, Sweetheart..." : "Ví dụ: Anh xã, Bé hạt tiêu,..."}
                    className="w-full pl-10 pr-4 py-3 bg-zinc-50 dark:bg-zinc-950/50 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-base font-medium text-zinc-800 dark:text-zinc-100 focus:outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-400"
                  />
                </div>
              </div>
            </div>

            {/* Footer buttons */}
            <p role="status">{saveError}</p>
            <button
              type="submit"
              disabled={saving}
              className="w-full py-4 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 focus:ring-2 focus:ring-rose-300 text-white text-base font-semibold rounded-2xl shadow-lg transition-all transform active:scale-[0.98] flex items-center justify-center gap-2"
            >
              {lang === 'en' ? "Save Changes" : "Lưu thay đổi"}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
      </div>
    </div>
  );
}
