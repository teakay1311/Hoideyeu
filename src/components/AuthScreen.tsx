/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { AlertCircle, ArrowRight, Heart, Lock, Mail, User } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { AuthIdentity, createAuthenticatedIdentity } from '../utils/auth';
import { audioSynth } from '../utils/audio';

interface AuthScreenProps {
  language: 'vi' | 'en';
  initialSuccessMessage?: string;
  onAuthenticated: (identity: AuthIdentity) => void;
  onContinueGuest: () => void;
}

type AuthMode = 'sign_in' | 'sign_up' | 'forgot_password';

export default function AuthScreen({
  language,
  initialSuccessMessage = '',
  onAuthenticated,
  onContinueGuest
}: AuthScreenProps) {
  const [mode, setMode] = useState<AuthMode>('sign_in');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState(initialSuccessMessage);

  const isEnglish = language === 'en';
  const authAvailable = Boolean(supabase);

  const text = {
    signIn: isEnglish ? 'Sign in' : 'Đăng nhập',
    signUp: isEnglish ? 'Sign up' : 'Đăng ký',
    title: isEnglish ? 'Ask to Love' : 'Hỏi Để Yêu',
    subtitle: isEnglish
      ? 'Keep each couple profile separate and private on this device.'
      : 'Tách biệt dữ liệu từng người, giữ riêng hồ sơ và tiến trình trên thiết bị này.',
    email: isEnglish ? 'Email' : 'Email',
    password: isEnglish ? 'Password' : 'Mật khẩu',
    name: isEnglish ? 'Display name' : 'Tên hiển thị',
    continueGuest: isEnglish ? 'Continue without signing in' : 'Tiếp tục không đăng nhập',
    unavailable: isEnglish
      ? 'Supabase Auth is not configured. You can still use guest mode.'
      : 'Chưa cấu hình Supabase Auth. Bạn vẫn có thể dùng chế độ khách.',
    passwordHint: isEnglish ? 'At least 6 characters.' : 'Tối thiểu 6 ký tự.',
    forgotPassword: isEnglish ? 'Forgot password?' : 'Quên mật khẩu?',
    resetTitle: isEnglish ? 'Reset password' : 'Đặt lại mật khẩu',
    resetCopy: isEnglish
      ? 'Enter your account email. We will send a reset link that opens this app.'
      : 'Nhập email đã đăng ký. Ứng dụng sẽ gửi link đặt lại mật khẩu về email.',
    sendResetLink: isEnglish ? 'Send reset link' : 'Gửi link đặt lại',
    backToSignIn: isEnglish ? 'Back to sign in' : 'Quay lại đăng nhập',
    resetSent: isEnglish
      ? 'Reset link sent. Open it from your email to choose a new password.'
      : 'Đã gửi link đặt lại. Hãy mở link trong email để chọn mật khẩu mới.',
    emailConfirm: isEnglish
      ? 'Confirmation email sent. Please check your inbox and open the confirmation link before signing in.'
      : 'Đã gửi email xác nhận. Vui lòng kiểm tra hộp thư và bấm link xác nhận trước khi đăng nhập.',
    submitError: isEnglish
      ? 'Could not complete authentication. Please try again.'
      : 'Chưa thể xác thực. Vui lòng thử lại.',
  };

  useEffect(() => {
    if (!initialSuccessMessage) return;
    setMode('sign_in');
    setError('');
    setSuccessMessage(initialSuccessMessage);
  }, [initialSuccessMessage]);

  const switchMode = (nextMode: AuthMode) => {
    audioSynth.playPop();
    setMode(nextMode);
    setError('');
    setSuccessMessage('');
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setSuccessMessage('');

    if (!supabase) {
      setError(text.unavailable);
      return;
    }

    if (mode === 'forgot_password') {
      if (!email.trim()) {
        setError(isEnglish ? 'Please enter your email.' : 'Vui lòng nhập email.');
        return;
      }

      setIsSubmitting(true);
      try {
        const redirectUrl = new URL(window.location.href);
        redirectUrl.searchParams.set('reset_password', '1');
        redirectUrl.hash = '';
        const redirectTo = redirectUrl.toString();
        const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo });
        if (resetError) throw resetError;
        audioSynth.playSuccess();
        setSuccessMessage(text.resetSent);
        setMode('sign_in');
      } catch (authError) {
        const message = authError instanceof Error ? authError.message : text.submitError;
        setError(message || text.submitError);
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    if (password.length < 6) {
      setError(text.passwordHint);
      return;
    }

    setIsSubmitting(true);

    try {
      if (mode === 'sign_in') {
        const { data, error: signInError } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

        if (signInError) throw signInError;
        if (data.user) {
          audioSynth.playSuccess();
          onAuthenticated(createAuthenticatedIdentity(data.user));
        }
      } else {
        const redirectUrl = new URL(window.location.origin);
        redirectUrl.searchParams.set('email_confirmed', '1');

        const { data, error: signUpError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            emailRedirectTo: redirectUrl.toString(),
            data: {
              full_name: displayName.trim() || undefined,
            },
          },
        });

        if (signUpError) throw signUpError;
        if (data.session && data.user) {
          audioSynth.playSuccess();
          onAuthenticated(createAuthenticatedIdentity(data.user));
        } else {
          audioSynth.playSuccess();
          setSuccessMessage(text.emailConfirm);
          setMode('sign_in');
        }
      }
    } catch (authError) {
      const message = authError instanceof Error ? authError.message : text.submitError;
      setError(message || text.submitError);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full h-[100dvh] min-h-[100dvh] overflow-y-auto overscroll-contain bg-warm-bg dark:bg-[#110a09] text-text-main dark:text-zinc-100 font-sans">
      <div className="min-h-full w-full flex flex-col items-center p-4 sm:p-6">
        <div className="my-auto w-full max-w-md bg-white dark:bg-[#140b0a] border border-rose-100/70 dark:border-zinc-800 rounded-[32px] shadow-soft dark:shadow-soft-dark overflow-hidden animate-fade-in">
          <div className="p-6 sm:p-7 bg-gradient-to-br from-rose-500 to-pink-500 text-white relative overflow-hidden">
            <div className="absolute -right-10 -top-10 w-36 h-36 rounded-full bg-white/10 blur-2xl" />
            <div className="relative z-10 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/20">
                <Heart className="w-6 h-6 fill-white text-white" />
              </div>
              <div>
                <h1 className="font-serif text-3xl font-black tracking-tight leading-tight">{text.title}</h1>
                <p className="text-sm text-rose-50/95 font-semibold leading-relaxed mt-1">{text.subtitle}</p>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-6 space-y-5">
          <div className="grid grid-cols-2 gap-2 p-1 bg-zinc-50 dark:bg-zinc-950/60 rounded-2xl border border-zinc-100 dark:border-zinc-800">
            <button
              type="button"
              onClick={() => switchMode('sign_in')}
              className={`py-2.5 rounded-xl text-sm font-black transition-all cursor-pointer ${
                mode === 'sign_in'
                  ? 'bg-white dark:bg-zinc-900 text-rose-500 shadow-soft'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-rose-500'
              }`}
            >
              {text.signIn}
            </button>
            <button
              type="button"
              onClick={() => switchMode('sign_up')}
              className={`py-2.5 rounded-xl text-sm font-black transition-all cursor-pointer ${
                mode === 'sign_up'
                  ? 'bg-white dark:bg-zinc-900 text-rose-500 shadow-soft'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-rose-500'
              }`}
            >
              {text.signUp}
            </button>
          </div>

          {!authAvailable && (
            <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-100 dark:border-amber-900/50 text-amber-700 dark:text-amber-300 text-sm font-semibold flex gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{text.unavailable}</span>
            </div>
          )}

          {(error || successMessage) && (
            <div className={`p-3 rounded-2xl border text-sm font-semibold flex gap-2 ${
              error
                ? 'bg-rose-50 dark:bg-rose-950/25 border-rose-100 dark:border-rose-900/50 text-rose-600 dark:text-rose-300'
                : 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-100 dark:border-emerald-900/50 text-emerald-700 dark:text-emerald-300'
            }`}>
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error || successMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'forgot_password' && (
              <div className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-950/50 border border-zinc-100 dark:border-zinc-800">
                <h2 className="text-sm font-black text-zinc-800 dark:text-zinc-100">{text.resetTitle}</h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 font-semibold leading-relaxed mt-1">{text.resetCopy}</p>
              </div>
            )}

            {mode === 'sign_up' && (
              <label className="block space-y-1.5">
                <span className="text-xs font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400">{text.name}</span>
                <span className="relative block">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                  <input
                    type="text"
                    value={displayName}
                    onChange={(event) => setDisplayName(event.target.value)}
                    maxLength={40}
                    className="w-full pl-10 pr-4 py-3 bg-zinc-50 dark:bg-zinc-950/50 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm font-semibold text-zinc-800 dark:text-zinc-100 focus:outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-400/20"
                  />
                </span>
              </label>
            )}

            <label className="block space-y-1.5">
              <span className="text-xs font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400">{text.email}</span>
              <span className="relative block">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  autoComplete="email"
                  className="w-full pl-10 pr-4 py-3 bg-zinc-50 dark:bg-zinc-950/50 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm font-semibold text-zinc-800 dark:text-zinc-100 focus:outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-400/20"
                />
              </span>
            </label>

            {mode !== 'forgot_password' && (
              <label className="block space-y-1.5">
                <span className="text-xs font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400">{text.password}</span>
                <span className="relative block">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                    minLength={6}
                    autoComplete={mode === 'sign_in' ? 'current-password' : 'new-password'}
                    className="w-full pl-10 pr-4 py-3 bg-zinc-50 dark:bg-zinc-950/50 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm font-semibold text-zinc-800 dark:text-zinc-100 focus:outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-400/20"
                  />
                </span>
                <span className="block text-xs text-zinc-400 dark:text-zinc-500 font-medium">{text.passwordHint}</span>
              </label>
            )}

            <button
              type="submit"
              disabled={!authAvailable || isSubmitting}
              className={`w-full py-3.5 rounded-2xl text-sm font-black flex items-center justify-center gap-2 transition-all ${
                !authAvailable || isSubmitting
                  ? 'bg-zinc-100 text-zinc-400 cursor-not-allowed dark:bg-zinc-900'
                  : 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg hover:from-rose-600 hover:to-pink-600 active:scale-[0.98] cursor-pointer'
              }`}
            >
              {isSubmitting
                ? (isEnglish ? 'Please wait...' : 'Đang xử lý...')
                : (mode === 'forgot_password' ? text.sendResetLink : (mode === 'sign_in' ? text.signIn : text.signUp))}
              {!isSubmitting && <ArrowRight className="w-4 h-4" />}
            </button>

            {mode === 'sign_in' && (
              <button
                type="button"
                onClick={() => switchMode('forgot_password')}
                className="w-full min-h-10 py-2 text-xs font-black text-zinc-500 dark:text-zinc-400 hover:text-rose-500 transition-colors cursor-pointer"
              >
                {text.forgotPassword}
              </button>
            )}

            {mode === 'forgot_password' && (
              <button
                type="button"
                onClick={() => switchMode('sign_in')}
                className="w-full min-h-10 py-2 text-xs font-black text-zinc-500 dark:text-zinc-400 hover:text-rose-500 transition-colors cursor-pointer"
              >
                {text.backToSignIn}
              </button>
            )}
          </form>

          <button
            type="button"
            onClick={() => {
              audioSynth.playPop();
              onContinueGuest();
            }}
            className="w-full py-3 text-sm font-black text-zinc-500 dark:text-zinc-300 hover:text-rose-500 border border-zinc-100 dark:border-zinc-800 rounded-2xl hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
          >
            {text.continueGuest}
          </button>
          </div>
        </div>
      </div>
    </div>
  );
}
