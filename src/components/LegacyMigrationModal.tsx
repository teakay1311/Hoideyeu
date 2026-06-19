/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Database, ShieldCheck } from 'lucide-react';

interface LegacyMigrationModalProps {
  language: 'vi' | 'en';
  isWorking: boolean;
  onImport: () => void;
  onSkip: () => void;
}

export default function LegacyMigrationModal({
  language,
  isWorking,
  onImport,
  onSkip,
}: LegacyMigrationModalProps) {
  const isEnglish = language === 'en';

  const text = {
    title: isEnglish ? 'Use existing data?' : 'Dùng dữ liệu cũ?',
    copy: isEnglish
      ? 'We found data from before accounts were separated on this device. You can attach it to the signed-in account, or start this account with its own data.'
      : 'Tìm thấy dữ liệu cũ trên thiết bị này trước khi tách tài khoản. Bạn có thể gắn dữ liệu đó vào tài khoản hiện tại, hoặc bắt đầu tài khoản này với dữ liệu riêng.',
    import: isEnglish ? 'Attach to this account' : 'Gắn vào tài khoản này',
    skip: isEnglish ? 'Start separately' : 'Bắt đầu riêng',
    safety: isEnglish
      ? 'This only copies local app data. It does not upload spoken answers.'
      : 'Thao tác này chỉ sao chép dữ liệu app cục bộ, không tải câu trả lời trò chuyện lên.',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-zinc-950/40 backdrop-blur-sm p-4 animate-fade-in">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="legacy-migration-modal-title"
        className="w-full max-w-md max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 rounded-3xl shadow-soft dark:shadow-soft-dark p-5 sm:p-6 scrollbar-none"
      >
        <div className="w-12 h-12 rounded-2xl bg-rose-50 dark:bg-rose-950/30 text-rose-500 flex items-center justify-center border border-rose-100 dark:border-rose-900/40">
          <Database className="w-6 h-6" />
        </div>
        <h2 id="legacy-migration-modal-title" className="mt-4 font-serif text-2xl font-black text-zinc-900 dark:text-zinc-100">{text.title}</h2>
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400 font-semibold leading-relaxed">{text.copy}</p>

        <div className="mt-4 p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-900/70 border border-zinc-100 dark:border-zinc-800 flex gap-2 text-xs font-bold text-zinc-500 dark:text-zinc-400 leading-relaxed">
          <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-emerald-500" />
          <span>{text.safety}</span>
        </div>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onSkip}
            disabled={isWorking}
            className="px-4 py-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 text-sm font-black text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900 disabled:opacity-60 cursor-pointer"
          >
            {text.skip}
          </button>
          <button
            type="button"
            onClick={onImport}
            disabled={isWorking}
            className="px-4 py-3 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-500 text-white text-sm font-black shadow-lg disabled:opacity-60 cursor-pointer"
          >
            {isWorking ? (isEnglish ? 'Importing...' : 'Đang gắn...') : text.import}
          </button>
        </div>
      </div>
    </div>
  );
}
