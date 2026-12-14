/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { 
  HeartHandshake, 
  Sparkles, 
  Flame, 
  UserCheck, 
  Compass, 
  Shuffle, 
  Wine
} from 'lucide-react';
import { UserProfile, UserStats, StageId, LevelId, UserSettings } from '../types';
import { STAGES, QUESTIONS } from '../data/questions';
import { filterQuestionPool, selectNewQuestions } from '../utils/questionPool';
import { audioSynth } from '../utils/audio';
import { TRANSLATIONS, TRANSLATE_STAGE } from '../utils/language';

// Custom Mapper for dynamic Lucide icons to prevent bundling issues
function getStageIcon(iconName: string, className: string) {
  switch (iconName) {
    case 'HeartHandshake': return <HeartHandshake className={className} />;
    case 'Sparkles': return <Sparkles className={className} />;
    case 'Flame': return <Flame className={className} />;
    case 'UserCheck': return <UserCheck className={className} />;
    case 'Compass': return <Compass className={className} />;
    default: return <Sparkles className={className} />;
  }
}

// Romantic quotes in both languages
const ROMANTIC_QUOTES = {
  vi: [
    "Hỏi đúng câu, thấu hiểu nhau sâu, tình yêu bền lâu.",
    "Một câu hỏi nhỏ có thể mở ra một cuộc trò chuyện lớn.",
    "Để hiểu một người, không chỉ cần nhìn ngắm, mà cần lắng nghe từ chiều sâu tâm tư.",
    "Tình yêu không chỉ là tìm kiếm một người phù hợp, mà còn là lắng nghe và bao dung.",
    "Nói chuyện sâu sắc là chất keo kết dính ngọt ngào nhất giữa hai tâm hồn.",
    "Hôm nay, hãy để đối phương nói cho bạn nghe về những góc khuất lấp lánh trong tim họ.",
    "Dành một chút thời gian tĩnh lặng tối nay để nghe nhịp tim người thương qua từng câu chữ."
  ],
  en: [
    "Ask the right questions, touch their soul, keep love forever.",
    "A single tiny question can spark an incredibly huge conversation.",
    "To understand someone, love is not just watching, but listening with empathy.",
    "Love is not merely finding the perfect partner, but understanding and embracing.",
    "Deep conversations are the sweetest glue that binds two hearts together.",
    "Today, let your partner tell you about the shiny hidden corners of their heart.",
    "Take a quiet moment tonight to listen to your partner's heartbeat through words."
  ]
};

const QUESTION_IDS = new Set(QUESTIONS.map(question => question.id));

interface HomeScreenProps {
  profile: UserProfile;
  stats: UserStats;
  settings: UserSettings;
  onSelectStage: (stageId: StageId | 'all' | 'date_night', level: LevelId | 'all', contextStage?: StageId | 'all') => void;
  onNavigate: (screen: 'favorites' | 'history' | 'settings' | 'love_counter') => void;
  onEditProfile: () => void;
}

export default function HomeScreen({ 
  profile, 
  stats, 
  settings, 
  onSelectStage, 
  onNavigate, 
  onEditProfile 
}: HomeScreenProps) {
  const [selectedLevel, setSelectedLevel] = useState<LevelId | 'all'>('all');
  const [quickStage, setQuickStage] = useState<StageId | 'all'>('all');
  const lang = settings.language;
  const t = (key: keyof typeof TRANSLATIONS['vi']) => {
    return TRANSLATIONS[lang][key] || TRANSLATIONS['vi'][key];
  };

  // Get dynamic greeting based on Vietnam time
  const greetingText = useMemo(() => {
    const hours = new Date().getHours();
    if (hours >= 5 && hours < 11) return t('morning_greet');
    if (hours >= 11 && hours < 15) return t('noon_greet');
    if (hours >= 15 && hours < 18) return t('afternoon_greet');
    return t('evening_greet');
  }, [lang]);

  // Pick a single quote deterministically or by length
  const answeredCount = useMemo(
    () => stats.answeredIds.filter(id => QUESTION_IDS.has(id)).length,
    [stats.answeredIds]
  );
  const favoriteCount = useMemo(
    () => stats.favoriteIds.filter(id => QUESTION_IDS.has(id)).length,
    [stats.favoriteIds]
  );
  const randomQuote = useMemo(() => {
    const quotesPool = ROMANTIC_QUOTES[lang] || ROMANTIC_QUOTES['vi'];
    const idx = (profile.name.length + answeredCount) % quotesPool.length;
    return quotesPool[idx];
  }, [profile.name.length, answeredCount, lang]);

  // Statistics calculation
  const totalQuestionsCount = QUESTIONS.length;
  const answeredPercentage = useMemo(() => {
    if (totalQuestionsCount === 0) return 0;
    return Math.round((answeredCount / totalQuestionsCount) * 100);
  }, [answeredCount, totalQuestionsCount]);

  // Calculations of completion counts by stage ID
  const stageStatsMap = useMemo(() => {
    const map: Record<string, { total: number; answered: number }> = {};
    STAGES.forEach(stage => {
      const totalInStage = QUESTIONS.filter(q => q.stage === stage.id).length;
      const answeredInStage = QUESTIONS.filter(q => q.stage === stage.id && stats.answeredIds.includes(q.id)).length;
      map[stage.id] = { total: totalInStage, answered: answeredInStage };
    });
    return map;
  }, [stats.answeredIds]);

  return (
    <div id="home-screen" className="space-y-6 pb-20 lg:pb-10 animate-fade-in min-w-0">
      {/* Upper Brand Card */}
      <div className="relative p-6 lg:p-8 bg-gradient-to-br from-red-400 to-rose-500 rounded-[32px] text-white shadow-soft dark:shadow-soft-dark overflow-hidden">
        {/* Abstract decorative SVG bubbles overlay */}
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -left-10 -bottom-10 w-48 h-48 bg-red-400/20 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 relative z-10">
          <div className="space-y-1.5 min-w-0">
            <span className="text-red-100 text-base font-black tracking-wider uppercase">{greetingText}</span>
            <div className="flex items-center gap-2.5 min-w-0">
              <h2 className="min-w-0 font-serif text-3xl lg:text-5xl font-black leading-tight tracking-tight [overflow-wrap:anywhere]">{profile.name}</h2>
              <span className="shrink-0 text-3xl filter drop-shadow animate-bounce cursor-pointer" onClick={onEditProfile} title={t('edit_profile')}>
                {profile.avatar}
              </span>
            </div>
          </div>
          <button
            onClick={() => {
              audioSynth.playPop();
              onEditProfile();
            }}
            className="self-start px-4 py-2 bg-white/20 backdrop-blur-md text-sm font-bold rounded-full hover:bg-white/35 transition-colors border border-white/20 cursor-pointer"
          >
            {t('edit_profile')}
          </button>
        </div>

        {/* Dynamic Quote bar */}
        <div className="mt-6 p-4 lg:p-5 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 text-sm lg:text-base relative z-10">
          <p className="font-serif italic leading-relaxed text-red-50/95 max-w-3xl">“ {randomQuote} ”</p>
        </div>

        {/* Progress summary block */}
        <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/15 pt-5 text-center relative z-10 min-w-0">
          <div className="min-w-0">
            <span className="block text-3xl lg:text-4xl font-serif font-black text-rose-50">{answeredCount}</span>
            <span className="text-xs sm:text-sm text-red-100 font-extrabold uppercase tracking-wider">{t('answered')}</span>
          </div>
          <button
            onClick={() => {
              audioSynth.playPop();
              onNavigate('favorites');
            }}
            className="border-x border-white/15 min-w-0 cursor-pointer rounded-xl hover:bg-white/10 transition-colors"
            title={t('tab_favorites')}
          >
            <span className="block text-3xl lg:text-4xl font-serif font-black text-rose-50">{favoriteCount}</span>
            <span className="text-xs sm:text-sm text-red-100 font-extrabold uppercase tracking-wider">{lang === 'en' ? 'Favorites 💖' : 'Yêu Thích 💖'}</span>
          </button>
          <div className="min-w-0">
            <span className="block text-3xl lg:text-4xl font-serif font-black text-rose-50">{answeredPercentage}%</span>
            <span className="text-xs sm:text-sm text-red-100 font-extrabold uppercase tracking-wider">{t('connection_stat')}</span>
            <span className="block text-xs text-red-100">{answeredCount} / {totalQuestionsCount} {lang === 'en' ? 'questions in the full catalog' : 'câu trong kho đầy đủ'}</span>
          </div>
        </div>
      </div>

      {/* Main launch triggers */}
      <div className="space-y-3">
        <div className="flex flex-col gap-3 px-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h3 className="font-serif text-lg font-bold text-zinc-900 dark:text-zinc-100">{t('relationship_stages')}</h3>
            <p className="text-sm font-semibold text-zinc-500 dark:text-zinc-400">{t('deep_filter_desc')}</p>
          </div>
          <div className="grid grid-cols-3 gap-1.5 rounded-2xl border border-zinc-100 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/60 p-1">
            {([
              ['all', t('tab_all')],
              ['nhe_nhang', t('type_light')],
              ['sau_sac', t('type_deep')]
            ] as Array<[LevelId | 'all', string]>).map(([level, label]) => (
              <button
                key={level}
                onClick={() => {
                  audioSynth.playPop();
                  setSelectedLevel(level);
                }}
                className={`min-w-0 px-1.5 py-2 text-xs leading-tight sm:px-3 sm:text-sm font-black rounded-xl transition-all cursor-pointer ${
                  selectedLevel === level
                    ? 'bg-white dark:bg-zinc-950 text-rose-500 shadow-soft'
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-rose-500'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Stage Bento row carousel */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 min-w-0">
          {STAGES.map((stage) => {
            const progress = stageStatsMap[stage.id] || { total: 100, answered: 0 };
            const percentage = Math.round((progress.answered / progress.total) * 100);
            const drawCount = selectNewQuestions(filterQuestionPool(QUESTIONS, stage.id, selectedLevel)).length;
            
            // Localized titles
            const localizedStage = TRANSLATE_STAGE[lang][stage.id] || TRANSLATE_STAGE['vi'][stage.id];

            return (
              <motion.button
                key={stage.id}
                whileHover={{ y: -2 }}
                onClick={() => {
                  audioSynth.playPop();
                  onSelectStage(stage.id, selectedLevel);
                }}
                className="min-w-0 p-4 lg:p-5 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl text-left hover:shadow-md transition-all active:scale-[0.98] flex flex-col justify-between h-[155px] lg:h-[190px] relative group overflow-hidden cursor-pointer"
              >
                {/* Visual hover background glow */}
                <div className={`absolute inset-0 bg-gradient-to-br ${stage.color} opacity-0 group-hover:opacity-[0.025] transition-opacity duration-300`} />

                <div className="space-y-2 relative z-10 w-full">
                  <div className={`w-8.5 h-8.5 lg:w-10 lg:h-10 rounded-2xl bg-gradient-to-br ${stage.color} text-white flex items-center justify-center p-2 shadow-xs group-hover:scale-105 transition-transform`}>
                    {getStageIcon(stage.icon, "w-4.5 h-4.5")}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-serif font-black text-[15px] sm:text-[16px] lg:text-lg text-zinc-900 dark:text-zinc-50 leading-tight group-hover:text-rose-500 transition-colors">
                      {localizedStage.title}
                    </h4>
                    <span className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-medium leading-none">
                      {progress.answered} / {progress.total} {t('questions_count')}
                    </span>
                  </div>
                </div>

                {/* Micro progress line inside card bottom */}
                <div className="w-full space-y-1 relative z-10 pt-2">
                  <div className="w-full h-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                    <div 
                      className={`h-full bg-gradient-to-r ${stage.color} rounded-full transition-all`} 
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-zinc-500 group-hover:text-zinc-700 dark:group-hover:text-zinc-200">
                    {drawCount} {lang === 'en' ? 'topics / session' : 'ý / lượt mới'}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      <label className="flex flex-wrap items-center justify-between gap-2 text-sm text-zinc-600 dark:text-zinc-300">
        <span>{lang === 'en' ? 'Stage for Quick Play and Date Night' : 'Giai đoạn cho Chọn nhanh và Hẹn hò'}</span>
        <select
          value={quickStage}
          onChange={event => setQuickStage(event.target.value as StageId | 'all')}
          className="max-w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-zinc-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
        >
          <option value="all">{lang === 'en' ? 'All stages' : 'Tất cả giai đoạn'}</option>
          {STAGES.map(stage => (
            <option key={stage.id} value={stage.id}>{TRANSLATE_STAGE[lang][stage.id].title}</option>
          ))}
        </select>
      </label>
      {quickStage === 'all' && (
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          {lang === 'en' ? 'These modes will mix questions from all stages.' : 'Hai chế độ này sẽ trộn câu hỏi từ tất cả giai đoạn.'}
        </p>
      )}

      {/* Special extra options: Random Selection & Romantic Date mode */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 pt-2">
        <div className="p-4 bg-gradient-to-r from-orange-400/10 via-rose-500/10 to-pink-500/10 dark:from-orange-950/20 dark:via-rose-950/20 dark:to-pink-950/20 rounded-[28px] border border-orange-100/50 dark:border-pink-900/30 flex items-center justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <h4 className="font-serif text-sm sm:text-[15px] font-black text-orange-600 dark:text-orange-300 flex items-center gap-1.5">
              <Shuffle className="w-4.5 h-4.5 text-orange-500 animate-spin-slow" />
              {t('quick_play')}
            </h4>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed truncate lg:whitespace-normal lg:overflow-visible">
              {t('quick_play_desc')}
            </p>
          </div>
          <button
            onClick={() => {
              audioSynth.playPop();
              onSelectStage('all', selectedLevel, quickStage);
            }}
            className="px-4 py-2.5 bg-gradient-to-r from-orange-400 to-rose-500 text-white text-sm font-black uppercase rounded-xl shadow-md hover:from-orange-500 hover:to-rose-500 transition-all active:scale-95 whitespace-nowrap cursor-pointer"
          >
            {t('play_now')} ⚡
          </button>
        </div>

        <div className="p-4 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-fuchsia-500/10 dark:from-indigo-950/20 dark:via-purple-950/20 dark:to-fuchsia-950/20 rounded-[28px] border border-indigo-100/50 dark:border-purple-900/30 flex items-center justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <h4 className="font-serif text-sm sm:text-[15px] font-black text-indigo-600 dark:text-indigo-300 flex items-center gap-1.5">
              <Wine className="w-4.5 h-4.5 text-indigo-500 animate-pulse" />
              {t('date_night_mode')}
            </h4>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed truncate lg:whitespace-normal lg:overflow-visible">
              {t('date_night_desc')}
            </p>
          </div>
          <button
            onClick={() => {
              audioSynth.playPop();
              onSelectStage('date_night', selectedLevel, quickStage);
            }}
            className="px-4 py-2.5 bg-gradient-to-r from-indigo-500 to-fuchsia-500 text-white text-sm font-black uppercase rounded-xl shadow-md hover:from-indigo-600 hover:to-fuchsia-600 transition-all active:scale-95 whitespace-nowrap cursor-pointer"
          >
            {t('play_now')} 👑
          </button>
        </div>
      </div>
    </div>
  );
}
