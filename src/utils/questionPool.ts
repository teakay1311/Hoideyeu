import type { LevelId, Question, StageId, UserStats } from '../types';

export function filterQuestionPool(
  questions: Question[],
  stageId: StageId | 'all' | 'date_night',
  level: LevelId | 'all',
  contextStage: StageId | 'all' = 'all',
): Question[] {
  const selectedStage = stageId === 'all' || stageId === 'date_night' ? contextStage : stageId;
  const dateCategories = ['than_mat', 'giao_tiep', 'tuong_lai', 'tinh_cach'];
  return questions.filter(question =>
    (selectedStage === 'all' || question.stage === selectedStage)
    && (level === 'all' || question.level === level)
    && (stageId !== 'date_night' || dateCategories.includes(question.category)),
  );
}

export function buildQuestionQueue(
  questions: Question[],
  stats: Pick<UserStats, 'answeredIds' | 'skippedIds' | 'favoriteIds'>,
  mode: 'normal' | 'only_skipped' | 'only_favorites',
  initialQuestionId?: string,
  catalog: Question[] = questions,
): Question[] {
  let list: Question[];
  if (mode === 'only_skipped') {
    list = questions.filter(question => stats.skippedIds.includes(question.id));
  } else if (mode === 'only_favorites') {
    list = questions.filter(question => stats.favoriteIds.includes(question.id));
  } else {
    const active = selectNewQuestions(questions);
    const answeredIds = new Set(stats.answeredIds);
    const answeredGroups = new Set(catalog
      .filter(question => answeredIds.has(question.id))
      .map(question => question.duplicateOf ?? question.id));
    const unanswered = active.filter(question => !answeredGroups.has(question.duplicateOf ?? question.id));
    const answered = active.filter(question => answeredGroups.has(question.duplicateOf ?? question.id));
    list = [...unanswered.sort(() => Math.random() - 0.5), ...answered];
  }

  const initial = list.find(question => question.id === initialQuestionId)
    ?? (mode === 'normal' ? catalog.find(question => question.id === initialQuestionId) : undefined);
  if (initial) {
    const initialGroup = initial.duplicateOf ?? initial.id;
    list = [initial, ...list.filter(question => mode === 'normal'
      ? (question.duplicateOf ?? question.id) !== initialGroup
      : question.id !== initial.id)];
  }
  return list;
}

export function selectNewQuestions(questions: Question[]): Question[] {
  const representatives = new Map<string, Question>();
  for (const question of questions) {
    if (question.drawDisabled) continue;
    const groupId = question.duplicateOf ?? question.id;
    if (!representatives.has(groupId) || question.id === groupId) {
      representatives.set(groupId, question);
    }
  }
  return [...representatives.values()];
}
