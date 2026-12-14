/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  RotateCcw, 
  Heart, 
  Check, 
  ChevronRight, 
  Share2, 
  RotateCw,
  Eye,
  Activity
} from 'lucide-react';
import { StageId, LevelId, Question, UserStats, UserSettings } from '../types';
import { QUESTIONS, STAGES, CATEGORIES } from '../data/questions';
import { audioSynth } from '../utils/audio';
import { buildQuestionQueue, filterQuestionPool } from '../utils/questionPool';
import { TRANSLATIONS, getQuestionText, TRANSLATE_CATEGORY, TRANSLATE_STAGE } from '../utils/language';

interface QuestionScreenProps {
  stageId: StageId | 'all' | 'date_night';
  levelFilter: LevelId | 'all';
  initialQuestionId?: string;
  contextStage?: StageId | 'all';
  stats: UserStats;
  settings: UserSettings;
  onUpdateStats: (questionId: string, type: 'answered' | 'skipped' | 'favorite_added' | 'favorite_removed' | 'viewed') => void;
  onResetFilteredHistory: (questionIds: string[]) => void;
  onBack: () => void;
}

export default function QuestionScreen({
  stageId,
  levelFilter,
  initialQuestionId,
  contextStage = 'all',
  stats,
  settings,
  onUpdateStats,
  onResetFilteredHistory,
  onBack
}: QuestionScreenProps) {
  // Mode selection state within screen (can toggle skip filter, favorite filter, or regular)
  const [filterMode, setFilterMode] = useState<'normal' | 'only_skipped' | 'only_favorites'>('normal');

  // Let's create the dynamic questions queue for this game session
  const [sessionQuestions, setSessionQuestions] = useState<Question[]>([]);
  const [currIndex, setCurrIndex] = useState(0);
  const [resetTrigger, setResetTrigger] = useState(0);
  const [dragX, setDragX] = useState(0);
  const shortcutLockRef = useRef(false);
  const shortcutTimerRef = useRef<number | null>(null);
  const shortcutUnlockTimerRef = useRef<number | null>(null);
  const shortcutHandlersRef = useRef({
    skip: () => {},
    markAnswered: () => {},
    back: () => {},
    next: () => {},
    favorite: () => {},
    copy: () => {},
    leave: () => {}
  });

  const lang = settings.language;
  const t = (key: keyof typeof TRANSLATIONS['vi']) => {
    return TRANSLATIONS[lang][key] || TRANSLATIONS['vi'][key];
  };

  const baseQuestions = useMemo(
    () => filterQuestionPool(QUESTIONS, stageId, levelFilter, contextStage),
    [stageId, levelFilter, contextStage],
  );
  const openingRequestRef = useRef({
    id: initialQuestionId,
    pool: baseQuestions,
    mode: filterMode,
    reset: resetTrigger,
    consumed: false,
  });

  useEffect(() => {
    if (openingRequestRef.current.id !== initialQuestionId) {
      openingRequestRef.current = {
        id: initialQuestionId, pool: baseQuestions, mode: filterMode, reset: resetTrigger, consumed: false,
      };
    }
    const opening = openingRequestRef.current;
    if (opening.pool !== baseQuestions || opening.mode !== filterMode || opening.reset !== resetTrigger) {
      opening.consumed = true;
    }
    const requestedId = opening.consumed ? undefined : initialQuestionId;
    const list = buildQuestionQueue(baseQuestions, stats, filterMode, requestedId, QUESTIONS);

    setSessionQuestions(list);
    setCurrIndex(0);
  }, [baseQuestions, filterMode, initialQuestionId, resetTrigger]); // decoupled from stats.answeredIds.length to avoid resets on playing questions

  // Navigation references
  const currentQuestion = useMemo<Question | undefined>(() => {
    return sessionQuestions[currIndex];
  }, [sessionQuestions, currIndex]);

  // Log "viewed" of the current question on load
  useEffect(() => {
    if (currentQuestion) {
      if (!stats.viewedIds.includes(currentQuestion.id)) {
        onUpdateStats(currentQuestion.id, 'viewed');
      }
    }
  }, [currentQuestion]);

  // Checks
  const isFavorited = useMemo(() => {
    return currentQuestion ? stats.favoriteIds.includes(currentQuestion.id) : false;
  }, [currentQuestion, stats.favoriteIds]);

  const isAnswered = useMemo(() => {
    return currentQuestion ? stats.answeredIds.includes(currentQuestion.id) : false;
  }, [currentQuestion, stats.answeredIds]);

  const isSkipped = useMemo(() => {
    return currentQuestion ? stats.skippedIds.includes(currentQuestion.id) : false;
  }, [currentQuestion, stats.skippedIds]);

  // Button commands
  const handleNext = () => {
    audioSynth.playPop();
    if (currIndex < sessionQuestions.length - 1) {
      setCurrIndex(prev => prev + 1);
    } else {
      // Reached the end! Let setting trigger finish panel
      setCurrIndex(sessionQuestions.length);
    }
  };

  const handleSkip = () => {
    if (!currentQuestion) return;
    audioSynth.playSwipe();
    onUpdateStats(currentQuestion.id, 'skipped');
    
    // Automatically go next
    if (currIndex < sessionQuestions.length - 1) {
      setCurrIndex(prev => prev + 1);
    } else {
      setCurrIndex(sessionQuestions.length);
    }
  };

  const handleBack = () => {
    if (currIndex > 0) {
      audioSynth.playBack();
      setCurrIndex(prev => prev - 1);
    }
  };

  const handleToggleFavorite = () => {
    if (!currentQuestion) return;
    audioSynth.playHeart();
    if (isFavorited) {
      onUpdateStats(currentQuestion.id, 'favorite_removed');
    } else {
      onUpdateStats(currentQuestion.id, 'favorite_added');
    }
  };

  const handleMarkAnswered = () => {
    if (!currentQuestion) return;
    audioSynth.playSuccess();
    onUpdateStats(currentQuestion.id, 'answered');

    // Sweet micro vibration simulation check
    if (settings.vibrationEnabled && navigator.vibrate) {
      navigator.vibrate([40, 40]);
    }

    // Automatically go next
    if (currIndex < sessionQuestions.length - 1) {
      setCurrIndex(prev => prev + 1);
    } else {
      setCurrIndex(sessionQuestions.length);
    }
  };

  const handleShareQuestion = async () => {
    if (!currentQuestion) return;
    audioSynth.playPop();
    const translatedText = getQuestionText(currentQuestion, lang);
    const shareText = lang === 'en' 
      ? `“${translatedText}” - A meaningful question from Ask to Love application. Deep conversations await! ❤️`
      : `“${translatedText}” - Câu hỏi ý nghĩa trong ứng dụng Hỏi Để Yêu. Trò chuyện sâu hơn cùng tụi mình nhé! ❤️`;
    
    if (!navigator.clipboard) {
      alert(shareText);
      return;
    }

    try {
      await navigator.clipboard.writeText(shareText);
      alert(lang === 'en' ? 'Question copied! You can paste and send it to your partner now. 🥰' : 'Đã sao chép nội dung câu hỏi! Bạn có thể dán để gửi ngay cho đối phương. 🥰');
    } catch {
      alert(lang === 'en' ? `Could not copy automatically. Here is the question:\n\n${shareText}` : `Chưa thể tự sao chép. Đây là nội dung câu hỏi:\n\n${shareText}`);
    }
  };

  // Completion commands
  const handleResetProgress = () => {
    const confirmation = lang === 'en'
      ? `Reset answered and skipped progress for all ${baseQuestions.length} questions matching this stage and depth, including duplicate and paused questions? Favorites will be kept.`
      : `Đặt lại trạng thái đã trả lời và bỏ qua của toàn bộ ${baseQuestions.length} câu thuộc bộ và mức đang chọn, gồm cả câu trùng và câu tạm ngừng rút? Các câu đã lưu vẫn được giữ.`;
    if (!confirm(confirmation)) return;
    audioSynth.playSuccess();
    // Reset answers/skips on ALL base questions within this stage
    const idsToReset = baseQuestions.map(q => q.id);
    onResetFilteredHistory(idsToReset);
    setFilterMode('normal');
    setResetTrigger(prev => prev + 1);
    setCurrIndex(0);
  };

  const handleViewSkippedOnly = () => {
    audioSynth.playPop();
    setFilterMode('only_skipped');
  };

  const handleViewFavoritesOnly = () => {
    audioSynth.playPop();
    setFilterMode('only_favorites');
  };

  const handleResetToNormal = () => {
    audioSynth.playPop();
    setFilterMode('normal');
  };

  useEffect(() => {
    shortcutHandlersRef.current = {
      skip: handleSkip,
      markAnswered: handleMarkAnswered,
      back: handleBack,
      next: handleNext,
      favorite: handleToggleFavorite,
      copy: handleShareQuestion,
      leave: () => {
        audioSynth.playPop();
        onBack();
      }
    };
  });

  useEffect(() => {
    const isTextEntryTarget = (target: EventTarget | null) => {
      if (!(target instanceof HTMLElement)) return false;
      const tagName = target.tagName.toLowerCase();
      return target.isContentEditable || tagName === 'input' || tagName === 'textarea' || tagName === 'select';
    };

    const shouldLetFocusedControlHandleKey = (event: KeyboardEvent) => {
      if (!(event.target instanceof HTMLElement)) return false;
      const tagName = event.target.tagName.toLowerCase();
      return (tagName === 'button' || tagName === 'a') && (event.key === 'Enter' || event.key === ' ');
    };

    const unlockShortcuts = () => {
      if (shortcutUnlockTimerRef.current) {
        window.clearTimeout(shortcutUnlockTimerRef.current);
      }
      shortcutUnlockTimerRef.current = window.setTimeout(() => {
        shortcutLockRef.current = false;
      }, 160);
    };

    const triggerSwipeShortcut = (direction: 'left' | 'right') => {
      if (shortcutLockRef.current) return;
      shortcutLockRef.current = true;
      setDragX(direction === 'left' ? -96 : 96);

      if (shortcutTimerRef.current) {
        window.clearTimeout(shortcutTimerRef.current);
      }

      shortcutTimerRef.current = window.setTimeout(() => {
        if (direction === 'left') {
          shortcutHandlersRef.current.skip();
        } else {
          shortcutHandlersRef.current.markAnswered();
        }
        setDragX(0);
        unlockShortcuts();
      }, 140);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return;
      if (isTextEntryTarget(event.target) || shouldLetFocusedControlHandleKey(event)) return;

      const key = event.key.toLowerCase();

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        triggerSwipeShortcut('left');
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        triggerSwipeShortcut('right');
      } else if (event.key === 'ArrowUp' || event.key === 'Backspace') {
        event.preventDefault();
        shortcutHandlersRef.current.back();
      } else if (event.key === 'ArrowDown' || event.key === 'Enter') {
        event.preventDefault();
        shortcutHandlersRef.current.next();
      } else if (key === 'f') {
        event.preventDefault();
        shortcutHandlersRef.current.favorite();
      } else if (key === 'c') {
        event.preventDefault();
        shortcutHandlersRef.current.copy();
      } else if (event.key === 'Escape') {
        event.preventDefault();
        shortcutHandlersRef.current.leave();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (shortcutTimerRef.current) {
        window.clearTimeout(shortcutTimerRef.current);
      }
      if (shortcutUnlockTimerRef.current) {
        window.clearTimeout(shortcutUnlockTimerRef.current);
      }
    };
  }, []);

  // Render info
  const activeStageDetails = useMemo(() => {
    if (stageId === 'all') {
      const title = TRANSLATE_STAGE[lang][contextStage].title;
      return { title, color: 'from-amber-400 to-rose-500' };
    }
    if (stageId === 'date_night') {
      const contextTitle = contextStage === 'all' ? '' : ` · ${TRANSLATE_STAGE[lang][contextStage].title}`;
      return { title: `${TRANSLATE_STAGE[lang].date_night.title}${contextTitle} 🥂`, color: 'from-purple-500 to-pink-500' };
    }
    const matching = STAGES.find(s => s.id === stageId);
    const titleText = matching ? (TRANSLATE_STAGE[lang][matching.id]?.title || matching.title) : 'Questions';
    return { title: titleText, color: 'from-rose-400 to-rose-500' };
  }, [stageId, contextStage, lang]);

  const activeCategoryDetails = useMemo(() => {
    if (!currentQuestion) return null;
    return CATEGORIES.find(c => c.id === currentQuestion.category) || CATEGORIES[0];
  }, [currentQuestion]);

  return (
    <div id="question-screen" className="min-h-full flex flex-col space-y-3 sm:space-y-4 pb-6 lg:pb-4 select-none">
      {/* Header bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => {
            audioSynth.playPop();
            onBack();
          }}
          className="flex items-center gap-1.5 text-sm font-semibold text-zinc-500 hover:text-zinc-700 px-3 py-1.5 border border-zinc-200 dark:border-zinc-800 rounded-full bg-white dark:bg-zinc-900 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          {t('leave_room')}
        </button>

        <span className="text-sm font-bold text-red-500 bg-red-50/10 dark:bg-red-950/40 px-3 py-1 rounded-full border border-red-100/40 dark:border-red-900/40 font-serif">
          {activeStageDetails.title}
        </span>
      </div>

      {currentQuestion?.stage === 'cau_hoi_sau' && (
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          {lang === 'en'
            ? 'Share only what you feel ready to share. You can skip any question.'
            : 'Chỉ chia sẻ điều bạn thấy sẵn sàng. Bạn có thể bỏ qua bất kỳ câu nào.'}
        </p>
      )}
      <div className="hidden lg:flex flex-wrap items-center justify-end gap-2 -mt-1 text-xs font-bold text-zinc-400 dark:text-zinc-500">
        <span className="px-2 py-1 rounded-lg border border-zinc-100 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/70">← {lang === 'en' ? 'Skip' : 'Bỏ qua'}</span>
        <span className="px-2 py-1 rounded-lg border border-zinc-100 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/70">→ {lang === 'en' ? 'Answered' : 'Đã trả lời'}</span>
        <span className="px-2 py-1 rounded-lg border border-zinc-100 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/70">F {lang === 'en' ? 'Favorite' : 'Lưu'}</span>
        <span className="px-2 py-1 rounded-lg border border-zinc-100 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/70">C {lang === 'en' ? 'Copy' : 'Sao chép'}</span>
      </div>

      <>
        {/* State 1: Active gameplay screen */}
        {currentQuestion && currIndex < sessionQuestions.length ? (
          <div
            key={currentQuestion.id}
            className="flex min-h-0 flex-col gap-3 lg:gap-4 animate-fade-in"
          >
            {/* The main Question Card layout */}
            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.6}
              onDrag={(e, info) => setDragX(info.offset.x)}
              onDragEnd={(e, info) => {
                const swipeThreshold = 80;
                if (info.offset.x < -swipeThreshold) {
                  handleSkip();
                } else if (info.offset.x > swipeThreshold) {
                  handleMarkAnswered();
                }
                setDragX(0);
              }}
              style={{ x: dragX, rotate: dragX * 0.04 }}
              className="relative p-5 sm:p-7 lg:p-8 min-h-[300px] sm:min-h-[330px] lg:min-h-[360px] lg:h-[46vh] lg:max-h-[430px] bg-white dark:bg-zinc-900 border border-zinc-200/65 dark:border-zinc-800/80 rounded-[28px] lg:rounded-[32px] shadow-soft dark:shadow-soft-dark flex flex-col justify-between overflow-hidden cursor-grab active:cursor-grabbing select-none touch-pan-y"
            >
              {/* Swipe Indicators */}
              {dragX > 15 && (
                <div 
                  className="absolute inset-0 bg-emerald-500/10 border-l-[6px] border-emerald-500 pointer-events-none flex items-center justify-start pl-8 z-25"
                  style={{ opacity: Math.min(Math.abs(dragX) / 80, 1) }}
                >
                  <div className="bg-emerald-500 text-white font-extrabold px-4 py-2 rounded-2xl flex items-center gap-1 shadow-md text-xs sm:text-sm">
                    <Check className="w-4 h-4 text-white" />
                    {lang === 'en' ? "Answered ✓" : "Đã trả lời ✓"}
                  </div>
                </div>
              )}
              {dragX < -15 && (
                <div 
                  className="absolute inset-0 bg-amber-500/10 border-r-[6px] border-amber-500 pointer-events-none flex items-center justify-end pr-8 z-25"
                  style={{ opacity: Math.min(Math.abs(dragX) / 80, 1) }}
                >
                  <div className="bg-amber-500 text-white font-extrabold px-4 py-2 rounded-2xl flex items-center gap-1 shadow-md text-xs sm:text-sm">
                    {lang === 'en' ? "Skip 👀" : "Bỏ qua 👀"}
                  </div>
                </div>
              )}

              {/* Card visual elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-300/[0.04] dark:bg-red-500/[0.03] rounded-full blur-xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-rose-300/[0.04] dark:bg-rose-500/[0.03] rounded-full blur-xl pointer-events-none" />

              <div className="space-y-3">
                {/* Badges indicators */}
                <div className="flex flex-wrap items-center gap-2">
                  {/* Category Pill tag */}
                  {activeCategoryDetails && (
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border flex items-center gap-1 ${activeCategoryDetails.bgColor} ${activeCategoryDetails.textColor}`}>
                      <span>{activeCategoryDetails.emoji}</span>
                      <span>{TRANSLATE_CATEGORY[lang][activeCategoryDetails.id] || activeCategoryDetails.label}</span>
                    </span>
                  )}

                  {/* Level Pill Badge */}
                  <span className={`px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider border border-dashed ${
                    currentQuestion.level === 'sau_sac'
                      ? 'border-purple-300 text-purple-600 bg-purple-50/20'
                      : 'border-zinc-200 text-zinc-500 dark:border-zinc-800 dark:text-zinc-500'
                  }`}>
                    {currentQuestion.level === 'sau_sac' ? `${t('type_deep')} 🌌` : `${t('type_light')} 🧸`}
                  </span>

                  {/* Answered indicator badge */}
                  {isAnswered && (
                    <span className="px-2.5 py-1 text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/45 border border-emerald-100 rounded-full flex items-center gap-0.5">
                      {lang === 'en' ? 'Answered ✓' : 'Đã trả lời ✓'}
                    </span>
                  )}
                  {isSkipped && (
                    <span className="px-2.5 py-1 text-xs font-bold text-amber-600 bg-amber-50 dark:bg-amber-950/45 border border-amber-100 rounded-full flex items-center gap-0.5 font-mono">
                      {lang === 'en' ? 'Skipped 👀' : 'Bỏ qua 👀'}
                    </span>
                  )}
                </div>

                <div className="border-t border-zinc-100 dark:border-zinc-800 pt-4">
                  {/* Progress tracker */}
                  <span className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 uppercase tracking-widest font-black font-mono leading-none">
                    {lang === 'en' ? 'Question' : 'Câu hỏi'} {currIndex + 1} / {sessionQuestions.length}
                  </span>
                </div>
              </div>

              {/* Central Text Question */}
              <div className="py-4 sm:py-6 my-auto">
                <p className="font-serif text-2xl sm:text-3xl lg:text-[34px] xl:text-4xl font-black text-zinc-900 dark:text-zinc-100 leading-snug tracking-tight text-center max-w-4xl mx-auto">
                  “ {getQuestionText(currentQuestion, lang)} ”
                </p>
              </div>

              {/* Bottom Utilities row */}
              <div className="flex items-center justify-between gap-3 border-t border-zinc-100 dark:border-zinc-800 pt-4">
                <span className="text-xs text-zinc-400 dark:text-zinc-500 font-mono flex items-center gap-1">
                  <Activity className="w-3.5 h-3.5 text-zinc-400" />
                  {lang === 'en' ? 'Category: ' : 'Chủ đề: '}{TRANSLATE_CATEGORY[lang][currentQuestion.category] || (activeCategoryDetails?.label)}
                </span>

                <button
                  onClick={handleShareQuestion}
                  title={t('share_question')}
                  className="p-2 border border-zinc-200 dark:border-zinc-800 rounded-xl text-zinc-500 hover:text-red-400 hover:bg-red-50/10 dark:hover:bg-red-950/10 transition-colors flex items-center gap-1 text-xs font-bold cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  {lang === 'en' ? 'Copy Question' : 'Sao chép câu hỏi'}
                </button>
              </div>
            </motion.div>

            {/* Core Action buttons row as requested:
                Nút Câu tiếp theo, Nút Bỏ qua, Nút Quay lại, Nút Đã trả lời, Nút Lưu câu hỏi */}
            <div className="font-sans">
              <div className="grid grid-cols-2 sm:grid-cols-[auto_minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,1fr)_auto] items-center gap-2.5 lg:gap-3">
                {/* 1. Quay lại previous index */}
                <button
                  onClick={handleBack}
                  disabled={currIndex === 0}
                  className={`min-h-12 min-w-0 p-3 border rounded-[18px] flex items-center justify-center transition-all cursor-pointer ${
                    currIndex === 0
                      ? 'border-zinc-100 text-zinc-300 opacity-40 cursor-not-allowed dark:border-zinc-900 dark:text-zinc-700'
                      : 'border-zinc-200 bg-white hover:bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 shadow-soft'
                  }`}
                  title={lang === 'en' ? "Back" : "Quay lại câu trước"}
                >
                  <RotateCcw className="w-5 h-5" />
                </button>

                {/* 2. Bỏ qua option */}
                <button
                  onClick={handleSkip}
                  className="min-h-12 min-w-0 py-3 px-3 border border-zinc-200 bg-white hover:bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 text-center text-sm font-extrabold rounded-[18px] transition-all shadow-soft cursor-pointer"
                >
                  {lang === 'en' ? "Skip Question 👀" : "Bỏ qua câu này 👀"}
                </button>

                {/* 3. Đã trả lời Check button */}
                <button
                  onClick={handleMarkAnswered}
                  className="min-h-12 min-w-0 py-3 px-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 focus:ring-2 focus:ring-emerald-200 text-white text-center text-sm font-extrabold rounded-[18px] transition-all shadow-soft flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Check className="w-4 h-4 text-white" />
                  {lang === 'en' ? "Answered ✓" : "Đã trả lời! ✓"}
                </button>

                {/* 4. Câu tiếp theo trigger if you just want to progress without marking */}
                <button
                  onClick={handleNext}
                  className="min-h-12 min-w-0 py-3 px-3 bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-900 dark:hover:bg-zinc-800 select-none text-zinc-600 dark:text-zinc-300 text-sm font-bold rounded-[18px] border border-zinc-200 dark:border-zinc-800 flex items-center justify-center gap-1 transition-colors cursor-pointer col-span-2 sm:col-span-1"
                >
                  {lang === 'en' ? 'Next Question' : 'Câu tiếp theo'}
                  <ChevronRight className="w-4 h-4" />
                </button>

                {/* 5. Lưu câu hỏi bookmark hearts toggle */}
                <button
                  onClick={handleToggleFavorite}
                  className={`min-h-12 min-w-0 p-3 border rounded-[18px] flex items-center justify-center transition-all cursor-pointer col-span-2 sm:col-span-1 ${
                    isFavorited
                      ? 'bg-rose-500 border-rose-500 text-white shadow-soft'
                      : 'border-zinc-200 bg-white hover:bg-red-50/50 text-red-400 dark:border-zinc-800 dark:bg-zinc-900'
                  }`}
                  title={
                    isFavorited
                      ? (lang === 'en' ? 'Remove from favorites' : 'Bỏ lưu')
                      : (lang === 'en' ? 'Save to favorites' : 'Lưu yêu thích')
                  }
                >
                  <Heart className={`w-5 h-5 ${isFavorited ? 'fill-white' : 'fill-none'}`} />
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* State 2: Reach the end boundary menu */
          <div
            key="completion-card"
            className="p-8 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[32px] shadow-soft text-center space-y-6 animate-fade-in"
          >
            <div className="flex justify-center">
              <div className="w-16 h-16 bg-red-50/50 dark:bg-red-950/40 rounded-full flex items-center justify-center text-4xl animate-bounce">
                🎉
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-serif text-xl font-bold text-zinc-900 dark:text-zinc-100">
                {sessionQuestions.length === 0
                  ? (lang === 'en' ? 'No matching questions' : 'Chưa có câu phù hợp')
                  : (lang === 'en' ? 'You have reached the end of this session' : 'Hai bạn đã xem hết lượt này')}
              </h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 px-6 leading-relaxed">
                {sessionQuestions.length === 0
                  ? (lang === 'en' ? 'Try another stage or depth on the home screen, or review your saved and skipped questions.' : 'Bạn có thể về Trang chủ để đổi bộ hoặc mức, hoặc xem lại các câu đã lưu và bỏ qua.')
                  : (lang === 'en'
                    ? 'You have seen every question in this session. Full catalog progress also includes duplicate questions that you can reopen from history and favorites.'
                    : 'Bạn đã xem hết các câu trong lượt này. Tiến trình kho câu hỏi vẫn tính theo toàn bộ câu, gồm cả những câu trùng có thể mở lại từ nhật ký và mục đã lưu.')}
              </p>
            </div>

            {/* List of active results indicators */}
            <div className="grid grid-cols-2 gap-3 p-4 bg-zinc-50 dark:bg-zinc-950/50 rounded-2xl border border-zinc-200 dark:border-zinc-800">
              <div className="text-center">
                <span className="block text-xl font-black text-zinc-800 dark:text-zinc-200">
                  {sessionQuestions.filter(q => stats.answeredIds.includes(q.id)).length}
                </span>
                <span className="text-xs text-zinc-400 font-bold uppercase tracking-wider">{lang === 'en' ? 'Answered in this session' : 'Đã trả lời trong lượt'}</span>
              </div>
              <div className="text-center">
                <span className="block text-xl font-black text-red-500">
                  {sessionQuestions.filter(q => stats.favoriteIds.includes(q.id)).length}
                </span>
                <span className="text-xs text-zinc-400 font-bold uppercase tracking-wider">{lang === 'en' ? 'Favorites in this session' : 'Yêu thích trong lượt'}</span>
              </div>
            </div>

            {/* Selection list options inside completion panel */}
            <div className="space-y-2 pt-4">
              {filterMode !== 'normal' && (
                <button
                  onClick={handleResetToNormal}
                  className="w-full py-3 bg-red-400 text-white text-sm font-bold rounded-xl flex items-center justify-center gap-1 shadow-soft hover:bg-red-500 cursor-pointer"
                >
                  <RotateCw className="w-3.5 h-3.5 text-white" />
                  {lang === 'en' ? "See Entire Initial List" : "Xem danh sách đầy đủ ban đầu"}
                </button>
              )}

              {/* 1. Chơi lại từ đầu */}
              <button
                onClick={handleResetProgress}
                className="w-full py-3 bg-white hover:bg-zinc-50 dark:bg-zinc-950 dark:hover:bg-zinc-900 text-zinc-700 dark:text-zinc-300 text-sm font-bold rounded-xl border border-zinc-200 dark:border-zinc-800 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <RotateCw className="w-3.5 h-3.5" />
                {lang === 'en' ? "Restart & Reset Progress" : "Chơi lại từ đầu (Hoàn tác trả lời)"}
              </button>

              {/* 2. Chỉ xem câu đã bỏ qua */}
              <button
                onClick={handleViewSkippedOnly}
                disabled={baseQuestions.filter(q => stats.skippedIds.includes(q.id)).length === 0}
                className={`w-full py-3 text-sm font-bold rounded-xl border flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  baseQuestions.filter(q => stats.skippedIds.includes(q.id)).length === 0
                    ? 'border-zinc-100 text-zinc-400 bg-zinc-50 opacity-50 dark:border-zinc-900 dark:text-zinc-700 cursor-not-allowed'
                    : 'bg-white hover:bg-amber-50 dark:bg-zinc-950 dark:hover:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                {lang === 'en' ? "Only View Skipped" : "Chỉ xem câu đã bỏ qua"} ({baseQuestions.filter(q => stats.skippedIds.includes(q.id)).length})
              </button>

              {/* 3. Chỉ xem câu đã lưu */}
              <button
                onClick={handleViewFavoritesOnly}
                disabled={baseQuestions.filter(q => stats.favoriteIds.includes(q.id)).length === 0}
                className={`w-full py-3 text-sm font-bold rounded-xl border flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  baseQuestions.filter(q => stats.favoriteIds.includes(q.id)).length === 0
                    ? 'border-zinc-100 text-zinc-400 bg-zinc-50 opacity-50 dark:border-zinc-900 dark:text-zinc-700 cursor-not-allowed'
                    : 'bg-white hover:bg-red-50 dark:bg-zinc-950 dark:hover:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300'
                }`}
              >
                <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
                {lang === 'en' ? "Only View Bookmarked" : "Chỉ xem câu đã lưu"} ({baseQuestions.filter(q => stats.favoriteIds.includes(q.id)).length})
              </button>
            </div>

            <div className="border-t border-zinc-100 dark:border-zinc-800 pt-4 flex flex-wrap justify-center gap-4">
              <button
                onClick={() => {
                  audioSynth.playPop();
                  onBack();
                }}
                className="text-sm font-bold text-red-500 hover:underline cursor-pointer"
              >
                {lang === 'en' ? "Return to Homepage" : "Quay lại Trang Chủ"}
              </button>
            </div>
          </div>
        )}
      </>
    </div>
  );
}
