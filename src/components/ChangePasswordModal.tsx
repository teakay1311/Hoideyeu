/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AlertCircle, CheckCircle2, KeyRound, Lock, X } from 'lucide-react';
import { changePassword } from '../lib/backend';
import { audioSynth } from '../utils/audio';

interface ChangePasswordModalProps {
  language: 'vi' | 'en';
  onClose: () => void;
}

export default function ChangePasswordModal({ language, onClose }: ChangePasswordModalProps) {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const doneRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    closeRef.current?.focus({ preventScroll: true });

    const keepTabInDialog = (event: KeyboardEvent) => {
      if (event.key !== 'Tab' || event.defaultPrevented) return;

      const controls = dialog.querySelectorAll<HTMLElement>('button:enabled, input:enabled');
      const first = controls[0];
      const last = controls[controls.length - 1];
      const active = document.activeElement;
      const atBoundary = event.shiftKey ? active === first : active === last;
      if (!dialog.contains(active) || atBoundary) {
        event.preventDefault();
        (event.shiftKey ? last : first)?.focus();
      }
    };

    document.addEventListener('keydown', keepTabInDialog);
    return () => document.removeEventListener('keydown', keepTabInDialog);
  }, []);

  useLayoutEffect(() => {
    if (success) doneRef.current?.focus();
  }, [success]);

  const isEnglish = language === 'en';

  const text = {
    title: isEnglish ? 'Change password' : 'Đổi mật khẩu',
    subtitle: isEnglish
      ? 'Update the password for your signed-in account. Your app data will stay unchanged.'
      : 'Cập nhật mật khẩu cho tài khoản đang đăng nhập. Dữ liệu trong ứng dụng sẽ được giữ nguyên.',
    password: isEnglish ? 'New password' : 'Mật khẩu mới',
    confirm: isEnglish ? 'Confirm new password' : 'Nhập lại mật khẩu mới',
    submit: isEnglish ? 'Save new password' : 'Lưu mật khẩu mới',
    done: isEnglish ? 'Done' : 'Hoàn tất',
    mismatch: isEnglish ? 'Passwords do not match.' : 'Hai mật khẩu chưa khớp.',
    short: isEnglish ? 'Password must be at least 6 characters.' : 'Mật khẩu cần tối thiểu 6 ký tự.',
    success: isEnglish ? 'Password changed successfully.' : 'Đã đổi mật khẩu thành công.',
    unavailable: isEnglish ? 'Password change is only available for signed-in accounts.' : 'Chỉ tài khoản đã đăng nhập mới có thể đổi mật khẩu.',
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (password.length < 6) {
      setError(text.short);
      return;
    }

    if (password !== confirmPassword) {
      setError(text.mismatch);
      return;
    }

    setIsSubmitting(true);
    try {
      await changePassword(password);
      audioSynth.playSuccess();
      setSuccess(text.success);
      setPassword('');
      setConfirmPassword('');
    } catch (changeError) {
      setError(changeError instanceof Error ? changeError.message : text.unavailable);
    } finally {
      setIsSubmitting(false);
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden overscroll-none bg-zinc-950/40 backdrop-blur-sm p-4">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="change-password-modal-title"
        className="w-full max-w-md max-h-full overflow-y-auto overscroll-contain bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 rounded-3xl shadow-soft dark:shadow-soft-dark p-5 sm:p-6 scrollbar-none animate-fade-in"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex w-10 h-10 rounded-2xl bg-rose-50 dark:bg-rose-950/25 border border-rose-100 dark:border-rose-900/50 text-rose-500 items-center justify-center">
              <KeyRound className="w-5 h-5" />
            </div>
            <h2 id="change-password-modal-title" className="font-serif text-2xl font-black text-zinc-900 dark:text-zinc-100">{text.title}</h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 font-semibold leading-relaxed">{text.subtitle}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={() => {
              audioSynth.playPop();
              onClose();
            }}
            className="shrink-0 p-2 rounded-full border border-zinc-100 dark:border-zinc-800 text-zinc-500 hover:text-rose-500 cursor-pointer"
            aria-label={isEnglish ? 'Close change password dialog' : 'Đóng bảng đổi mật khẩu'}
            title={isEnglish ? 'Close' : 'Đóng'}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {(error || success) && (
          <div className={`mt-4 p-3 rounded-2xl border text-sm font-semibold flex gap-2 ${
            error
              ? 'bg-rose-50 dark:bg-rose-950/25 border-rose-100 dark:border-rose-900/50 text-rose-600 dark:text-rose-300'
              : 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-100 dark:border-emerald-900/50 text-emerald-700 dark:text-emerald-300'
          }`}>
            {error ? <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" /> : <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />}
            <span>{error || success}</span>
          </div>
        )}

        {success ? (
          <button
            ref={doneRef}
            type="button"
            onClick={onClose}
            className="mt-5 w-full py-3 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-500 text-white text-sm font-black shadow-lg active:scale-[0.98] cursor-pointer"
          >
            {text.done}
          </button>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {[{
              label: text.password,
              value: password,
              onChange: setPassword,
            }, {
              label: text.confirm,
              value: confirmPassword,
              onChange: setConfirmPassword,
            }].map((field) => (
              <label key={field.label} className="block space-y-1.5">
                <span className="text-xs font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400">{field.label}</span>
                <span className="relative block">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                  <input
                    type="password"
                    value={field.value}
                    onChange={(event) => field.onChange(event.target.value)}
                    minLength={6}
                    required
                    autoComplete="new-password"
                    className="w-full pl-10 pr-4 py-3 bg-zinc-50 dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm font-semibold text-zinc-800 dark:text-zinc-100 focus:outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-400/20"
                  />
                </span>
              </label>
            ))}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-500 text-white text-sm font-black shadow-lg disabled:opacity-60 active:scale-[0.98] cursor-pointer"
            >
              {isSubmitting ? (isEnglish ? 'Saving...' : 'Đang lưu...') : text.submit}
            </button>
          </form>
        )}
      </div>
    </div>,
    document.body,
  );
}
