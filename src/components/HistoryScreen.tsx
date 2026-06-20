/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  ArrowLeft, 
  CheckCircle, 
  HelpCircle, 
  Heart, 
  Eye, 
  Trash2, 
  History, 
  Award, 
  Play,
  RotateCw,
  Square,
  CheckSquare
} from 'lucide-react';
import { UserStats, HistoryEvent, Question, UserSettings } from '../types';
import { QUESTIONS, STAGES } from '../data/questions';
import { audioSynth } from '../utils/audio';
import { TRANSLATIONS, TRANSLATE_STAGE, getQuestionText } from '../utils/language';

interface HistoryScreenProps {
  stats: UserStats;
  settings: UserSettings;
  onClearHistory: () => void;
  onPlayQuestion: (question: Question) => void;
  onDeleteEvents: (eventIds: string[]) => void;
  onBack: () => void;
}

export default function HistoryScreen({ 
  stats, 
  settings, 
  onClearHistory, 
  onPlayQuestion, 
  onDeleteEvents, 
  onBack 
}: HistoryScreenProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'answered' | 'skipped' | 'viewed' | 'favorites'>('all');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const lang = settings.language;
  const t = (key: keyof typeof TRANSLATIONS['vi']) => {
    return TRANSLATIONS[lang][key] || TRANSLATIONS['vi'][key];
  };

  // Map history events to matching questions inside our database
  const mappedEvents = useMemo(() => {
    return stats.history.map(evt => {
      const q = QUESTIONS.find(question => question.id === evt.questionId);
      return {
        ...evt,
        question: q
      };
    }).filter(evt => evt.question !== undefined); // Exclude orphaned questions
  }, [stats.history]);

  // Filtered lists
  const filteredEvents = useMemo(() => {
    switch (activeTab) {
      case 'answered':
        return mappedEvents.filter(e => e.type === 'answered');
      case 'skipped':
        return mappedEvents.filter(e => e.type === 'skipped');
      case 'favorites':
        return mappedEvents.filter(e => e.type === 'favorite_added');
      case 'viewed':
        return mappedEvents.filter(e => e.type === 'viewed');
      default:
        return mappedEvents;
    }
  }, [mappedEvents, activeTab]);

  const historyEventCounts = useMemo(() => {
    return mappedEvents.reduce(
      (counts, event) => {
        if (event.type === 'answered') counts.answered += 1;
        if (event.type === 'skipped') counts.skipped += 1;
        if (event.type === 'viewed') counts.viewed += 1;
        if (event.type === 'favorite_added') counts.favorites += 1;
        return counts;
      },
      { answered: 0, skipped: 0, viewed: 0, favorites: 0 }
    );
  }, [mappedEvents]);

  // Calculations for custom SVG charts (Stage breakdown)
  const stageStats = useMemo(() => {
    const counts: Record<string, number> = {};
    const getStageTitle = (stageId: keyof typeof TRANSLATE_STAGE['vi']) => {
      return TRANSLATE_STAGE[lang][stageId]?.title || TRANSLATE_STAGE.vi[stageId].title;
    };

    STAGES.forEach(s => {
      const localizedTitle = getStageTitle(s.id);
      counts[localizedTitle] = 0; 
    });

    stats.answeredIds.forEach(ansId => {
      const q = QUESTIONS.find(item => item.id === ansId);
      if (q) {
        const sInfo = STAGES.find(st => st.id === q.stage);
        if (sInfo) {
          const localizedTitle = getStageTitle(sInfo.id);
          counts[localizedTitle] = (counts[localizedTitle] || 0) + 1;
        }
      }
    });

    const maxVal = Math.max(...Object.values(counts), 1);
    return Object.entries(counts).map(([title, val]) => ({
      title: title.charAt(0).toUpperCase() + title.slice(1),
      value: val,
      percentage: Math.round((val / maxVal) * 100)
    }));
  }, [stats.answeredIds, lang]);

  // Format Date/Time
  const formatTimeGap = (isoStr: string) => {
    try {
      const d = new Date(isoStr);
      if (isNaN(d.getTime())) return '';
      const day = String(d.getDate()).padStart(2, '0');
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const year = d.getFullYear();
      const hours = String(d.getHours()).padStart(2, '0');
      const minutes = String(d.getMinutes()).padStart(2, '0');
      return `${day}/${month}/${year} ${hours}:${minutes}`;
    } catch {
      return '';
    }
  };

  const getEventIcon = (type: HistoryEvent['type']) => {
    switch (type) {
      case 'answered':
        return <CheckCircle className="w-4 h-4 text-emerald-500 fill-emerald-50 dark:fill-[#0c2417]" />;
      case 'skipped':
        return <HelpCircle className="w-4 h-4 text-amber-500" />;
      case 'favorite_added':
        return <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />;
      case 'favorite_removed':
        return <Heart className="w-4 h-4 text-zinc-400 fill-none" />;
      default:
        return <Eye className="w-4 h-4 text-sky-500" />;
    }
  };

  const getEventLabel = (type: HistoryEvent['type']) => {
    switch (type) {
      case 'answered': return t('history_answered');
      case 'skipped': return t('history_skipped');
      case 'favorite_added': return t('history_favorite_added');
      case 'favorite_removed': return t('history_favorite_removed');
      default: return t('history_viewed');
    }
  };

  // Selection managers
  const handleToggleSelect = (id: string) => {
    audioSynth.playPop();
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    audioSynth.playPop();
    const allIds = filteredEvents.map(e => e.id);
    setSelectedIds(allIds);
  };

  const handleDeselectAll = () => {
    audioSynth.playPop();
    setSelectedIds([]);
  };

  const handleDeleteSelected = () => {
    if (selectedIds.length === 0) return;
    audioSynth.playSwipe();
    onDeleteEvents(selectedIds);
    setSelectedIds([]);
  };

  const handleDeleteSingle = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    audioSynth.playSwipe();
    onDeleteEvents([id]);
    setSelectedIds(prev => prev.filter(item => item !== id));
  };

  return (
    <div id="history-screen" className="space-y-6 pb-20 lg:pb-10 select-none">
      {/* Header with Back button */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              audioSynth.playPop();
              onBack();
            }}
            className="p-2 border border-zinc-100 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-full text-zinc-600 dark:text-zinc-400"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="font-serif text-2xl font-bold text-zinc-900 dark:text-zinc-100">{t('history_title')}</h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">{t('history_subtitle')}</p>
          </div>
        </div>

        {stats.history.length > 0 && (
          <button
            onClick={() => {
              if (confirm(t('clear_history_prompt'))) {
                audioSynth.playSwipe();
                onClearHistory();
              }
            }}
            className="inline-flex h-10 w-10 items-center justify-center text-zinc-400 hover:text-rose-500 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-950 transition-colors"
            title={lang === 'en' ? 'Clear history' : 'Dọn sạch lịch sử'}
            aria-label={lang === 'en' ? 'Clear history' : 'Dọn sạch lịch sử'}
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Statistics graph panel */}
      {stageStats.some(stage => stage.value > 0) && (
        <div className="p-5 bg-gradient-to-br from-zinc-50 to-rose-50/15 dark:from-zinc-900/60 dark:to-zinc-900/10 border border-zinc-100 dark:border-zinc-800 rounded-3xl space-y-4">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-rose-500" />
            <h3 className="text-sm font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider font-sans">
              {t('stages_stats_title')}
            </h3>
          </div>

          <div className="space-y-3">
            {stageStats.map(stat => (
              <div key={stat.title} className="space-y-1">
                <div className="flex items-center justify-between text-sm font-semibold text-zinc-600 dark:text-zinc-400">
                  <span>{stat.title}</span>
                  <span className="font-mono">{stat.value} {t('questions_count')}</span>
                </div>
                <div className="w-full h-2 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-rose-400 rounded-full transition-all duration-500" 
                    style={{ width: `${stat.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Selection Tool Bar when active */}
      {filteredEvents.length > 0 && (
        <div className="p-3 bg-zinc-50/60 dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-800 rounded-2xl flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <button
              onClick={handleSelectAll}
              className="px-3 py-2 bg-white dark:bg-zinc-900 text-xs font-extrabold border border-zinc-200 dark:border-zinc-800 rounded-lg text-zinc-700 dark:text-zinc-300 transition hover:bg-zinc-50 cursor-pointer"
            >
              {t('select_all')}
            </button>
            <button
              onClick={handleDeselectAll}
              className="px-3 py-2 bg-white dark:bg-zinc-900 text-xs font-extrabold border border-zinc-200 dark:border-zinc-800 rounded-lg text-zinc-700 dark:text-zinc-300 transition hover:bg-zinc-50 cursor-pointer"
            >
              {t('deselect_all')}
            </button>
          </div>

          {selectedIds.length > 0 && (
            <button
              onClick={handleDeleteSelected}
              className="px-3 py-2 bg-rose-500 text-white text-xs font-bold rounded-lg flex items-center gap-1 hover:bg-rose-600 transition shadow-xs cursor-pointer animate-fade-in"
            >
              <Trash2 className="w-3 h-3" />
              {t('delete_selected').replace('{count}', selectedIds.length.toString())}
            </button>
          )}
        </div>
      )}

      {/* Tabs selectors for filters */}
      <div className="flex flex-wrap items-center gap-1.5 pb-1 select-none">
        <button
          onClick={() => { audioSynth.playPop(); setActiveTab('all'); setSelectedIds([]); }}
          className={`px-3 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors ${
            activeTab === 'all'
              ? 'bg-rose-500 text-white'
              : 'bg-zinc-50 hover:bg-zinc-100 text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400'
          }`}
        >
          {t('tab_all')}
        </button>
        <button
          onClick={() => { audioSynth.playPop(); setActiveTab('answered'); setSelectedIds([]); }}
          className={`px-3 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors ${
            activeTab === 'answered'
              ? 'bg-rose-500 text-white'
              : 'bg-zinc-50 hover:bg-zinc-100 text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400'
          }`}
        >
          {t('tab_answered')} ({historyEventCounts.answered})
        </button>
        <button
          onClick={() => { audioSynth.playPop(); setActiveTab('skipped'); setSelectedIds([]); }}
          className={`px-3 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors ${
            activeTab === 'skipped'
              ? 'bg-rose-500 text-white'
              : 'bg-zinc-50 hover:bg-zinc-100 text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400'
          }`}
        >
          {t('tab_skipped')} ({historyEventCounts.skipped})
        </button>
        <button
          onClick={() => { audioSynth.playPop(); setActiveTab('viewed'); setSelectedIds([]); }}
          className={`px-3 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors ${
            activeTab === 'viewed'
              ? 'bg-rose-500 text-white'
              : 'bg-zinc-50 hover:bg-zinc-100 text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400'
          }`}
        >
          {t('tab_viewed')} ({historyEventCounts.viewed})
        </button>
        <button
          onClick={() => { audioSynth.playPop(); setActiveTab('favorites'); setSelectedIds([]); }}
          className={`px-3 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors ${
            activeTab === 'favorites'
              ? 'bg-rose-500 text-white'
              : 'bg-zinc-50 hover:bg-zinc-100 text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400'
          }`}
        >
          {t('tab_favorites')} ({historyEventCounts.favorites})
        </button>
      </div>

      {/* Activity stack log */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
        <>
          {filteredEvents.length > 0 ? (
            filteredEvents.map((evt) => {
              const isSelected = selectedIds.includes(evt.id);
              return (
                <div
                  key={evt.id}
                  onClick={() => handleToggleSelect(evt.id)}
                  className={`p-4 bg-white dark:bg-zinc-900 border rounded-2xl flex items-start justify-between gap-3 shadow-2xs hover:shadow-sm cursor-pointer select-none transition-all animate-fade-in ${
                    isSelected 
                      ? 'border-rose-400 bg-rose-500/[0.02] dark:border-rose-900/50' 
                      : 'border-zinc-100 dark:border-zinc-800'
                  }`}
                >
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    {/* Checkbox indicator wrapper */}
                    <div className="mt-1 transition-all">
                      {isSelected ? (
                        <CheckSquare className="w-4 h-4 text-rose-500 shrink-0" />
                      ) : (
                        <Square className="w-4 h-4 text-zinc-400 shrink-0 hover:text-rose-400" />
                      )}
                    </div>

                    <div className="p-2 bg-zinc-50 dark:bg-zinc-950 border border-zinc-100/50 dark:border-zinc-800 rounded-xl mt-0.5 shrink-0">
                      {getEventIcon(evt.type)}
                    </div>

                    <div className="space-y-1 min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider leading-none">
                          {getEventLabel(evt.type)}
                        </span>
                        <span className="text-xs text-zinc-400 dark:text-zinc-500 font-mono">
                          • {formatTimeGap(evt.timestamp)}
                        </span>
                      </div>
                      <p className="font-sans font-medium text-sm text-zinc-800 dark:text-zinc-200 pr-2 leading-relaxed">
                        {evt.question ? getQuestionText(evt.question, lang) : ''}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {/* Ask again play button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (evt.question) {
                          audioSynth.playSuccess();
                          onPlayQuestion(evt.question);
                        }
                      }}
                      title={t('ask_again')}
                      aria-label={t('ask_again')}
                      className="inline-flex h-10 w-10 items-center justify-center text-zinc-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-zinc-950 rounded-lg transition-colors"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                    </button>

                    {/* Trash icon for quick single deletion */}
                    <button
                      onClick={(e) => handleDeleteSingle(evt.id, e)}
                      title={lang === 'en' ? 'Delete this item' : 'Xóa mục này'}
                      aria-label={lang === 'en' ? 'Delete this item' : 'Xóa mục này'}
                      className="inline-flex h-10 w-10 items-center justify-center text-zinc-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-zinc-950 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <div
              className="py-12 bg-zinc-50/55 dark:bg-zinc-900/15 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-3xl text-center space-y-2.5 lg:col-span-2 animate-fade-in"
            >
              <div className="inline-flex p-4 bg-zinc-100 dark:bg-zinc-900 rounded-full text-zinc-400">
                <History className="w-6 h-6" />
              </div>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium">
                {t('no_activity')}
              </p>
            </div>
          )}
        </>
      </div>
    </div>
  );
}
