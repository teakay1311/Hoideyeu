/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Question, StageId } from '../types';
import { QUESTION_BANK } from './question_bank';

export function createQuestionIds(prefix: string, start: number, end: number): string[] {
  return Array.from({ length: end - start + 1 }, (_, index) => {
    return `${prefix}_${String(start + index).padStart(3, '0')}`;
  });
}

export function buildStageQuestions(stage: StageId, ids: string[]): Question[] {
  const bank = QUESTION_BANK[stage];

  if (bank.length !== ids.length) {
    throw new Error(`Question bank for ${stage} has ${bank.length} items, expected ${ids.length}.`);
  }

  return ids.map((id, index) => ({
    id,
    stage,
    category: bank[index].category,
    level: bank[index].level,
    question: bank[index].question,
    questionEn: bank[index].questionEn,
    duplicateOf: bank[index].duplicateOf,
    drawDisabled: bank[index].drawDisabled
  }));
}
