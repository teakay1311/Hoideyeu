/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { 
  HeartHandshake, 
  Sparkles, 
  Flame, 
  UserCheck, 
  Compass, 
  ArrowLeft, 
  Play,
  Heart
} from 'lucide-react';
import { StageId, LevelId, UserSettings } from '../types';
import { STAGES, QUESTIONS } from '../data/questions';
import { audioSynth } from '../utils/audio';
import { TRANSLATIONS, TRANSLATE_STAGE } from '../utils/language';

// Custom Mapper for dynamic Lucide icons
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

interface StagesScreenProps {
  onBack: () => void;
  onLaunchGame: (stageId: StageId | 'all' | 'date_night', level: LevelId | 'all') => void;
  answeredIds: string[];
  settings: UserSettings;
}

export default function StagesScreen({ onBack, onLaunchGame, answeredIds, settings }: StagesScreenProps) {
  const [selectedStage, setSelectedStage] = useState<StageId>('moi_yeu');
  const [selectedLevel, setSelectedLevel] = useState<LevelId | 'all'>('all');

  const lang = settings.language;
  const t = (key: keyof typeof TRANSLATIONS['vi']) => {
    return TRANSLATIONS[lang][key] || TRANSLATIONS['vi'][key];
  };

  // Find info of the currently highlighted stage
  const currStageInfo = useMemo(() => {
    return STAGES.find(s => s.id === selectedStage) || STAGES[0];
  }, [selectedStage]);

  // Calculations of statistics of matching levels in target stage
  const levelCounts = useMemo(() => {
    const stageQuestions = QUESTIONS.filter(q => q.stage === selectedStage);
    return {
      total: stageQuestions.length,
      nheNhang: stageQuestions.filter(q => q.level === 'nhe_nhang').length,
      sauSac: stageQuestions.filter(q => q.level === 'sau_sac').length,
      answered: stageQuestions.filter(q => answeredIds.includes(q.id)).length
    };
  }, [selectedStage, answeredIds]);

  const handleStart = () => {
    audioSynth.playSuccess();
    onLaunchGame(selectedStage, selectedLevel);
  };

  return (
    <div id="stages-screen" className="space-y-6 pb-20 lg:pb-10">
      {/* Header bar with Back button */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => {
            audioSynth.playPop();
            onBack();
          }}
          className="p-2 border border-zinc-150 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-full text-zinc-650 dark:text-zinc-400 cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="font-serif text-xl font-bold text-zinc-900 dark:text-zinc-100">{t('relationship_stages')}</h2>
          <p className="text-xs text-zinc-400 dark:text-zinc-505">{t('stages_subtitle')}</p>
        </div>
      </div>

      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_360px] xl:grid-cols-[minmax(0,1fr)_400px] lg:gap-6 lg:items-start space-y-6 lg:space-y-0">
        {/* Grid of Stages with Descriptions */}
        <div className="space-y-3">
          {STAGES.map((s) => {
            const isSelected = s.id === selectedStage;
            const totalInStage = QUESTIONS.filter(q => q.stage === s.id).length;
            const answeredInStage = QUESTIONS.filter(q => q.stage === s.id && answeredIds.includes(q.id)).length;
            const progressPercent = totalInStage > 0 ? Math.round((answeredInStage / totalInStage) * 100) : 0;

            // Localized Stage info
            const localizedStageInfo = TRANSLATE_STAGE[lang][s.id] || TRANSLATE_STAGE['vi'][s.id];

            return (
              <motion.button
                key={s.id}
                whileTap={{ scale: 0.99 }}
                onClick={() => {
                  audioSynth.playPop();
                  setSelectedStage(s.id);
                }}
                className={`w-full p-4 border text-left rounded-[28px] transition-all relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer ${
                  isSelected 
                    ? 'bg-gradient-to-tr from-red-50/10 to-rose-50/15 dark:from-[#2e1917]/40 dark:to-zinc-900 border-red-400/80 dark:border-red-900/60 ring-2 ring-red-400/10 shadow-soft'
                    : 'bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800/60 border-zinc-150/60 dark:border-zinc-800'
                }`}
              >
                {/* Highlight bar inside card */}
                {isSelected && <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-red-400" />}

                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-2xl bg-gradient-to-tr ${s.color} text-white shadow-sm shrink-0`}>
                    {getStageIcon(s.icon, "w-5 h-5")}
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-serif text-base font-bold text-zinc-800 dark:text-zinc-100 flex items-center gap-2">
                      {localizedStageInfo.title}
                      {isSelected && <span className="text-red-450 text-[10px] px-2 py-0.5 rounded-full bg-red-50 dark:bg-red-950/40 border border-red-100/40 dark:border-red-900/50 font-bold">{lang === 'en' ? 'Selected' : 'Đang chọn'}</span>}
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed pr-2">
                      {localizedStageInfo.description}
                    </p>
                  </div>
                </div>

                {/* Progress details */}
                <div className="md:text-right flex items-center md:flex-col justify-between shrink-0 border-t md:border-t-0 border-zinc-100 dark:border-zinc-800/85 pt-3 md:pt-0">
                  <div className="text-left md:text-right">
                    <span className="block text-[10px] text-zinc-400 dark:text-zinc-550 uppercase tracking-widest font-bold leading-none">{t('answered')}</span>
                    <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300 font-mono mt-0.5 block leading-none">
                      {answeredInStage}/{totalInStage} {t('questions_count')}
                    </span>
                  </div>
                  {progressPercent > 0 && (
                    <span className="text-[9px] font-bold text-red-500 px-2 py-0.5 rounded-full bg-red-50 dark:bg-red-950/30 mt-1">
                      {progressPercent}% {lang === 'en' ? 'done' : 'hoàn thành'}
                    </span>
                  )}
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Options and Launch Settings */}
        <motion.div 
          key={selectedStage}
          initial={{ opacity: 0, y: 11 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-150 dark:border-zinc-800 rounded-[28px] space-y-6 shadow-soft lg:sticky lg:top-0"
        >
        <div className="space-y-1">
          <h4 className="text-xs font-bold text-red-400 uppercase tracking-wider font-sans">{t('deep_filter')}</h4>
          <p className="text-xs text-zinc-505 dark:text-zinc-450">{t('deep_filter_desc')}</p>
        </div>

        {/* Level Choice Options */}
        <div className="grid grid-cols-3 gap-2">
          {/* All */}
          <button
            onClick={() => {
              audioSynth.playPop();
              setSelectedLevel('all');
            }}
            className={`p-3.5 border rounded-2xl text-center flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
              selectedLevel === 'all'
                ? 'bg-white dark:bg-zinc-900 border-red-400 dark:border-red-900 text-red-500 font-bold shadow-soft'
                : 'bg-white/40 dark:bg-zinc-950/20 border-zinc-150/40 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-500 dark:text-zinc-400'
            }`}
          >
            <span className="text-xs font-semibold">{t('tab_all')}</span>
            <span className="text-[9px] font-mono opacity-80">{levelCounts.total} {t('questions_count')}</span>
          </button>

          {/* Light Mode */}
          <button
            onClick={() => {
              audioSynth.playPop();
              setSelectedLevel('nhe_nhang');
            }}
            className={`p-3.5 border rounded-2xl text-center flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
              selectedLevel === 'nhe_nhang'
                ? 'bg-white dark:bg-zinc-900 border-red-400 dark:border-red-900 text-red-500 font-bold shadow-soft'
                : 'bg-white/40 dark:bg-zinc-950/20 border-zinc-150/40 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-500 dark:text-zinc-400'
            }`}
          >
            <span className="text-xs font-semibold flex items-center gap-1">
              {t('type_light')} 🧸
            </span>
            <span className="text-[9px] font-mono opacity-80">{levelCounts.nheNhang} {t('questions_count')}</span>
          </button>

          {/* Deep Mode */}
          <button
            onClick={() => {
              audioSynth.playPop();
              setSelectedLevel('sau_sac');
            }}
            className={`p-3.5 border rounded-2xl text-center flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
              selectedLevel === 'sau_sac'
                ? 'bg-white dark:bg-zinc-900 border-red-400 dark:border-red-900 text-red-500 font-bold shadow-soft'
                : 'bg-white/40 dark:bg-zinc-950/20 border-zinc-150/40 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-500 dark:text-zinc-400'
            }`}
          >
            <span className="text-xs font-semibold flex items-center gap-1 text-purple-600 dark:text-purple-400">
              {t('type_deep')} 🌌
            </span>
            <span className="text-[9px] font-mono opacity-80">{levelCounts.sauSac} {t('questions_count')}</span>
          </button>
        </div>

        {/* Start Button */}
        <button
          onClick={handleStart}
          className={`w-full py-4 text-white text-xs font-semibold rounded-2xl bg-gradient-to-r ${currStageInfo.color} hover:shadow-lg transition-all flex items-center justify-center gap-2 transform active:scale-[0.98] cursor-pointer`}
        >
          <Play className="w-4 h-4 fill-white" />
          {t('start_chat')}
        </button>
        </motion.div>
      </div>
    </div>
  );
}
