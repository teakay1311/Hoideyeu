/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Lock, X } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { audioSynth } from '../utils/audio';

interface PasswordResetModalProps {
  language: 'vi' | 'en';
  onClose: () => void;
}

export default function PasswordResetModal({ language, onClose }: PasswordResetModalProps) {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const isEnglish = language === 'en';

  const text = {
    title: isEnglish ? 'Choose a new password' : 'Chọn mật khẩu mới',
    subtitle: isEnglish
      ? 'This form appears after you open the reset link from your email.'
      : 'Bảng này hiện sau khi bạn mở link đặt lại mật khẩu từ email.',
    password: isEnglish ? 'New password' : 'Mật khẩu mới',
    confirm: isEnglish ? 'Confirm password' : 'Nhập lại mật khẩu',
    submit: isEnglish ? 'Update password' : 'Đổi mật khẩu',
    done: isEnglish ? 'Done' : 'Hoàn tất',
    mismatch: isEnglish ? 'Passwords do not match.' : 'Hai mật khẩu chưa khớp.',
    short: isEnglish ? 'Password must be at least 6 characters.' : 'Mật khẩu cần tối thiểu 6 ký tự.',
    success: isEnglish ? 'Password updated successfully.' : 'Đã đổi mật khẩu thành công.',
    unavailable: isEnglish ? 'Supabase Auth is not available.' : 'Supabase Auth chưa khả dụng.',
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (!supabase) {
      setError(text.unavailable);
      return;
    }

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
      const { error: updateError } = await supabase.auth.updateUser({ password });
      if (updateError) throw updateError;
      audioSynth.playSuccess();
      setSuccess(text.success);
      setPassword('');
      setConfirmPassword('');
    } catch (resetError) {
      setError(resetError instanceof Error ? resetError.message : text.unavailable);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-zinc-950/40 backdrop-blur-sm p-4 animate-fade-in">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="password-reset-modal-title"
        className="w-full max-w-md max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 rounded-3xl shadow-soft dark:shadow-soft-dark p-5 sm:p-6 scrollbar-none"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h2 id="password-reset-modal-title" className="font-serif text-2xl font-black text-zinc-900 dark:text-zinc-100">{text.title}</h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 font-semibold leading-relaxed">{text.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 p-2 rounded-full border border-zinc-100 dark:border-zinc-800 text-zinc-500 hover:text-rose-500 cursor-pointer"
            aria-label={isEnglish ? 'Close password reset dialog' : 'Đóng bảng đặt lại mật khẩu'}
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
              autoComplete: 'new-password',
            }, {
              label: text.confirm,
              value: confirmPassword,
              onChange: setConfirmPassword,
              autoComplete: 'new-password',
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
                    autoComplete={field.autoComplete}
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
              {isSubmitting ? (isEnglish ? 'Updating...' : 'Đang đổi...') : text.submit}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
