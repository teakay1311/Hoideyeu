/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Trash2, 
  Search, 
  Play, 
  ArrowLeft, 
  BookMarked
} from 'lucide-react';
import { Question, StageId, CategoryId, LevelId, UserSettings } from '../types';
import { QUESTIONS, STAGES, CATEGORIES } from '../data/questions';
import { audioSynth } from '../utils/audio';
import { TRANSLATIONS, getQuestionText, TRANSLATE_CATEGORY, TRANSLATE_STAGE } from '../utils/language';

interface FavoritesScreenProps {
  favoriteIds: string[];
  settings: UserSettings;
  onToggleFavorite: (questionId: string) => void;
  onPlayQuestion: (question: Question) => void;
  onBack: () => void;
}

export default function FavoritesScreen({ 
  favoriteIds, 
  settings, 
  onToggleFavorite, 
  onPlayQuestion, 
  onBack 
}: FavoritesScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStage, setSelectedStage] = useState<StageId | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [selectedLevel, setSelectedLevel] = useState<LevelId | 'all'>('all');

  const lang = settings.language;
  const t = (key: keyof typeof TRANSLATIONS['vi']) => {
    return TRANSLATIONS[lang][key] || TRANSLATIONS['vi'][key];
  };

  // Load actual favorited questions from dataset
  const favoritedQuestions = useMemo(() => {
    return QUESTIONS.filter(q => favoriteIds.includes(q.id));
  }, [favoriteIds]);

  // Filtered and searched result list
  const filteredQuestions = useMemo(() => {
    return favoritedQuestions.filter(q => {
      // Translate first to match search queries correctly in selected language too
      const translatedText = getQuestionText(q, lang);
      const matchesSearch = translatedText.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            q.question.toLowerCase().includes(searchQuery.toLowerCase());
      // Stage fit
      const matchesStage = selectedStage === 'all' || q.stage === selectedStage;
      // Category fit
      const matchesCategory = selectedCategory === 'all' || q.category === selectedCategory;
      // Level fit
      const matchesLevel = selectedLevel === 'all' || q.level === selectedLevel;

      return matchesSearch && matchesStage && matchesCategory && matchesLevel;
    });
  }, [favoritedQuestions, searchQuery, selectedStage, selectedCategory, selectedLevel, lang]);

  const handleRemoveFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    audioSynth.playSwipe();
    onToggleFavorite(id);
  };

  return (
    <div id="favorites-screen" className="space-y-6 pb-20 lg:pb-10 select-none animate-fade-in">
      {/* Header bar */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => {
            audioSynth.playPop();
            onBack();
          }}
          className="p-2 border border-zinc-150 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-full text-zinc-650 dark:text-zinc-400 cursor-pointer transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="font-serif text-xl font-bold text-zinc-900 dark:text-zinc-100">
            {lang === 'en' ? "Bookmarked Questions" : "Câu Hỏi Đã Lưu"}
          </h2>
          <p className="text-xs text-zinc-400 dark:text-zinc-505 font-sans">
            {lang === 'en' ? "Keeping specific intimate discussions close to you" : "Gìn giữ những khoảnh khắc thốt lên tâm sự"}
          </p>
        </div>
      </div>

      {/* Main search and filter bento cards */}
      <div className="p-5 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-805 rounded-[28px] space-y-4 shadow-soft">
        {/* Search bar input representation */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={lang === 'en' ? "Search question phrases..." : "Tìm kiếm nội dung câu hỏi..."}
            className="w-full pl-10 pr-4 py-2.5 bg-zinc-50 dark:bg-zinc-950/50 border border-zinc-200 dark:border-zinc-800 rounded-xl text-xs font-medium text-zinc-800 dark:text-zinc-200 focus:outline-none focus:border-rose-450 focus:ring-1 focus:ring-rose-400/20"
          />
        </div>

        {/* Categories selectors */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2">
          {/* Stage selector */}
          <div className="space-y-1.5 text-left">
            <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-405 dark:text-zinc-500">
              {lang === 'en' ? "Stage" : "Giai đoạn"}
            </label>
            <select
              value={selectedStage}
              onChange={(e) => setSelectedStage(e.target.value as StageId | 'all')}
              className="w-full text-xs p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 block text-zinc-700 dark:text-zinc-300 focus:outline-none focus:ring-1 focus:ring-rose-400/20 cursor-pointer"
            >
              <option value="all">{lang === 'en' ? "All Stages" : "Tất cả giai đoạn"}</option>
              {STAGES.map(s => {
                const localizedTitle = TRANSLATE_STAGE[lang][s.id]?.title || s.title;
                return (
                  <option key={s.id} value={s.id}>{localizedTitle}</option>
                );
              })}
            </select>
          </div>

          {/* Category selection */}
          <div className="space-y-1.5 text-left">
            <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-405 dark:text-zinc-500">
              {lang === 'en' ? "Topic" : "Chủ đề"}
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as CategoryId | 'all')}
              className="w-full text-xs p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 block text-zinc-700 dark:text-zinc-300 focus:outline-none focus:ring-1 focus:ring-rose-400/20 cursor-pointer"
            >
              <option value="all">{lang === 'en' ? "All Topics" : "Tất cả chủ đề"}</option>
              {CATEGORIES.map(c => {
                const localizedCat = TRANSLATE_CATEGORY[lang][c.id] || c.label;
                return (
                  <option key={c.id} value={c.id}>{c.emoji} {localizedCat}</option>
                );
              })}
            </select>
          </div>

          {/* Depth selection */}
          <div className="space-y-1.5 text-left">
            <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-455 dark:text-zinc-500">
              {t('deep_filter')}
            </label>
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value as LevelId | 'all')}
              className="w-full text-xs p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 block text-zinc-700 dark:text-zinc-300 focus:outline-none focus:ring-1 focus:ring-rose-400/20 cursor-pointer"
            >
              <option value="all">{lang === 'en' ? "All Depths" : "Mọi độ sâu"}</option>
              <option value="nhe_nhang">{t('type_light')} 🧸</option>
              <option value="sau_sac">{t('type_deep')} 🌌</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid List of favorites */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
        <AnimatePresence mode="popLayout">
          {filteredQuestions.length > 0 ? (
            filteredQuestions.map((q) => (
              <motion.div
                key={q.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="p-4 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl flex items-start justify-between gap-4 shadow-2xs hover:shadow-sm"
              >
                <div className="space-y-2 flex-1 min-w-0 text-left">
                  <div className="flex items-center gap-2 flex-wrap">
                    {/* Category Label badge */}
                    <span className="text-[9px] font-bold uppercase tracking-wider text-rose-500 bg-rose-50/60 dark:bg-rose-950/20 px-2 py-0.5 rounded-md">
                      {CATEGORIES.find(c => c.id === q.category)?.emoji} {TRANSLATE_CATEGORY[lang][q.category] || CATEGORIES.find(c => c.id === q.category)?.label}
                    </span>
                    {/* Level Label badge */}
                    <span className="text-[9px] text-zinc-400 dark:text-zinc-550 font-serif lowercase">
                      • {q.level === 'sau_sac' ? t('type_deep') : t('type_light')}
                    </span>
                  </div>

                  <p className="font-sans font-medium text-xs text-zinc-800 dark:text-zinc-100 pr-2 leading-relaxed">
                    {getQuestionText(q, lang)}
                  </p>
                </div>

                <div className="flex items-center gap-1 shrink-0 self-center">
                  <button
                    onClick={() => {
                      audioSynth.playSuccess();
                      onPlayQuestion(q);
                    }}
                    className="p-2 text-zinc-400 hover:text-rose-500 hover:bg-zinc-50 dark:hover:bg-zinc-950 rounded-lg transition-colors cursor-pointer"
                    title={lang === 'en' ? "Ask Question" : "Hỏi câu này"}
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                  </button>

                  <button
                    onClick={(e) => handleRemoveFavorite(q.id, e)}
                    className="p-2 text-zinc-400 hover:text-rose-500 hover:bg-zinc-50 dark:hover:bg-zinc-950 rounded-lg transition-colors cursor-pointer"
                    title={lang === 'en' ? "Remove Bookmark" : "Bỏ lưu"}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-16 bg-zinc-50/50 dark:bg-zinc-900/10 border border-dashed border-zinc-200 dark:border-zinc-850 rounded-3xl text-center space-y-3 lg:col-span-2"
            >
              <div className="inline-flex p-4 bg-zinc-100 dark:bg-zinc-900/50 rounded-full text-zinc-400">
                <BookMarked className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <p className="text-zinc-500 dark:text-zinc-400 text-xs font-semibold">
                  {lang === 'en' ? "No questions match your filter." : "Chưa tìm thấy câu hỏi yêu thích nào khớp bộ lọc."}
                </p>
                <p className="text-[10px] text-zinc-400">
                  {lang === 'en' ? "Bookmark questions with heart icon during chat!" : "Hãy bấm lưu trái tim khi trả lời câu hỏi nhé!"}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
