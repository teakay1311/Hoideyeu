import assert from 'node:assert/strict';
import test from 'node:test';
import { QUESTIONS, STAGES } from '../data/questions';
import type { UserStats } from '../types';
import { buildQuestionQueue, filterQuestionPool, selectNewQuestions } from './questionPool';
import { normalizeUserStats } from './storage';

const stats: UserStats = {
  answeredIds: ['my_055'],
  skippedIds: ['my_055', 'cs_142'],
  favoriteIds: ['my_055', 'my_050', 'cs_142'],
  viewedIds: ['my_055'],
  history: [{ id: 'old-event', questionId: 'my_055', type: 'favorite_added', timestamp: '2026-01-01T00:00:00.000Z' }],
};

const groupId = (question: typeof QUESTIONS[number]) => question.duplicateOf ?? question.id;

test('all 1,400 legacy IDs resolve in their original order and duplicate references are valid', () => {
  const expected = [['my', 300], ['yv', 300], ['yl', 300], ['dc', 300], ['cs', 200]] as const;
  const ids = expected.flatMap(([prefix, count]) =>
    Array.from({ length: count }, (_, index) => `${prefix}_${String(index + 1).padStart(3, '0')}`),
  );
  assert.deepEqual(QUESTIONS.map(question => question.id), ids);
  const catalog = new Map(QUESTIONS.map(question => [question.id, question]));
  for (const question of QUESTIONS.filter(item => item.duplicateOf)) {
    const representative = catalog.get(question.duplicateOf!);
    assert(representative, question.id);
    assert.notEqual(representative.id, question.id);
    assert.equal(representative.duplicateOf, undefined, question.id);
  }
  assert.deepEqual(QUESTIONS.filter(q => q.drawDisabled).map(q => q.id), ['cs_142', 'cs_168', 'cs_173', 'cs_179']);
});

test('every stage, depth and mixed mode chooses one eligible representative per group after filtering', () => {
  for (const stage of [...STAGES.map(item => item.id), 'all', 'date_night'] as const) {
    for (const depth of ['all', 'nhe_nhang', 'sau_sac'] as const) {
      for (const context of ['all', ...STAGES.map(item => item.id)] as const) {
        const pool = filterQuestionPool(QUESTIONS, stage, depth, context);
        const queue = buildQuestionQueue(pool, stats, 'normal', undefined, QUESTIONS);
        assert(queue.every(question => !question.drawDisabled && pool.includes(question)));
        assert.equal(new Set(queue.map(groupId)).size, queue.length);
        assert.equal(queue.length, new Set(pool.filter(q => !q.drawDisabled).map(groupId)).size);
        if (depth !== 'all') assert(queue.every(q => q.level === depth));
        const selectedStage = stage === 'all' || stage === 'date_night' ? context : stage;
        if (selectedStage !== 'all') assert(queue.every(q => q.stage === selectedStage));
      }
    }
  }
  const stageQueue = buildQuestionQueue(filterQuestionPool(QUESTIONS, 'yeu_mot_thoi_gian', 'all'), stats, 'normal');
  assert(stageQueue.some(q => q.id === 'yv_054'), 'a group must survive when its global representative is outside the stage');
  assert(selectNewQuestions(QUESTIONS).length < QUESTIONS.length);
});

test('representative choice is stable and answering any group member postpones that topic without changing IDs', () => {
  const before = structuredClone(stats);
  const queue = buildQuestionQueue(QUESTIONS, stats, 'normal');
  assert(queue.some(q => q.id === 'my_050'));
  assert(!queue.some(q => q.id === 'my_055'));
  assert(queue.findIndex(q => q.id === 'my_050') > queue.findIndex(q => q.id === 'my_002'));
  const empty = { answeredIds: [], favoriteIds: [], skippedIds: [] };
  assert.deepEqual(queue.map(q => q.id).sort(), buildQuestionQueue(QUESTIONS, empty, 'normal').map(q => q.id).sort());
  assert.deepEqual(stats, before);
});

test('explicit opening resolves the exact legacy ID even outside the pool or with an empty pool', () => {
  const pool = filterQuestionPool(QUESTIONS, 'da_cuoi', 'nhe_nhang');
  for (const id of ['my_055', 'cs_142']) {
    const queue = buildQuestionQueue(pool, stats, 'normal', id, QUESTIONS);
    assert.equal(queue[0].id, id);
    assert.equal(queue.filter(question => question.id === id).length, 1);
    assert.deepEqual(buildQuestionQueue([], stats, 'normal', id, QUESTIONS).map(q => q.id), [id]);
  }
  assert.equal(QUESTIONS.find(q => q.id === 'cs_142')?.question, 'Cậu thấy cần thời gian hay cần một câu trả lời khó hơn với mình?');
});

test('saved and skipped lists retain every matching legacy and paused ID', () => {
  const pool = filterQuestionPool(QUESTIONS, 'moi_yeu', 'all');
  assert.deepEqual(buildQuestionQueue(pool, stats, 'only_favorites').map(question => question.id), ['my_050', 'my_055']);
  assert.deepEqual(buildQuestionQueue(pool, stats, 'only_skipped').map(question => question.id), ['my_055']);
  assert(buildQuestionQueue(QUESTIONS, stats, 'only_favorites').some(q => q.id === 'cs_142'));
  assert(buildQuestionQueue(QUESTIONS, stats, 'only_skipped').some(q => q.id === 'cs_142'));
  assert.deepEqual(buildQuestionQueue(pool, stats, 'only_skipped', 'my_050').map(q => q.id), ['my_055']);
});

test('queue creation and legacy normalization preserve saved IDs, per-ID progress and historical events', () => {
  const before = structuredClone(stats);
  const restored = normalizeUserStats(stats);
  buildQuestionQueue(QUESTIONS, restored, 'normal', 'my_055');
  buildQuestionQueue(QUESTIONS, restored, 'only_favorites');
  assert.deepEqual(restored, before);
  assert.deepEqual(stats, before);
  for (const event of restored.history) assert(QUESTIONS.some(q => q.id === event.questionId));
  assert.equal(QUESTIONS.find(q => q.id === 'my_295')?.level, 'nhe_nhang');
  assert.equal(QUESTIONS.find(q => q.id === 'cs_126')?.level, 'sau_sac');
});

test('opening a saved member replaces its group representative only in normal play', () => {
  const pool = filterQuestionPool(QUESTIONS, 'moi_yeu', 'all');
  const progress = { answeredIds: pool.map(q => q.id), favoriteIds: ['my_050', 'my_055'], skippedIds: ['my_050', 'my_055'] };
  const original = structuredClone({ pool, progress });
  const representatives = selectNewQuestions(pool);
  for (const id of ['my_055', 'my_050']) {
    const queue = buildQuestionQueue(pool, progress, 'normal', id, QUESTIONS);
    assert.equal(queue[0].id, id);
    assert.deepEqual(queue.filter(q => groupId(q) === 'my_050').map(q => q.id), [id]);
    assert.equal(queue.length, representatives.length);
    assert.deepEqual(queue.slice(1).map(q => q.id), representatives.filter(q => groupId(q) !== 'my_050').map(q => q.id));
    assert.equal(new Set(queue.map(groupId)).size, queue.length);
  }
  for (const mode of ['only_favorites', 'only_skipped'] as const) {
    assert.deepEqual(buildQuestionQueue(pool, progress, mode, 'my_055', QUESTIONS).map(q => q.id), ['my_055', 'my_050']);
    assert.deepEqual(buildQuestionQueue(pool, progress, mode, 'cs_142', QUESTIONS).map(q => q.id), ['my_050', 'my_055']);
  }
  const noRequest = buildQuestionQueue(pool, progress, 'normal', undefined, QUESTIONS);
  assert.deepEqual(buildQuestionQueue(pool, progress, 'normal', 'missing-id', QUESTIONS), noRequest);
  assert.deepEqual(buildQuestionQueue([], progress, 'normal', 'missing-id', QUESTIONS), []);
  assert.deepEqual(buildQuestionQueue([], progress, 'normal', undefined, QUESTIONS), []);
  assert.deepEqual({ pool, progress }, original);
});

test('distinct conversation angles remain available together after mixed-pool filtering', () => {
  for (const [depth, ids] of [
    ['sau_sac', ['yv_043', 'cs_184']],
    ['nhe_nhang', ['yl_105', 'dc_299']],
    ['all', ['yl_214', 'dc_147']],
  ] as const) {
    const queue = buildQuestionQueue(filterQuestionPool(QUESTIONS, 'all', depth), stats, 'normal', undefined, QUESTIONS);
    for (const id of ids) assert(queue.some(q => q.id === id), id);
  }
});

test('restored questions preserve self-judgment and listening without correction in both languages', () => {
  const selfJudgment = QUESTIONS.find(q => q.id === 'cs_070')!;
  assert.equal(selfJudgment.question, 'Có cảm xúc nào cậu thường giấu vì chính cậu thấy nó không hợp lý không?');
  assert.equal(selfJudgment.questionEn, 'Is there a feeling you often hide because it does not seem reasonable to you?');
  const listening = QUESTIONS.find(q => q.id === 'dc_147')!;
  assert.equal(listening.question, 'Có lúc nào cậu muốn tớ lắng nghe mà đừng sửa lỗi không?');
  assert.equal(listening.questionEn, 'Are there times when you want me to listen without correcting you?');
  assert.equal(listening.duplicateOf, undefined);
});
