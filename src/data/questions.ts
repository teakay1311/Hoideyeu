/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Question, StageInfo, CategoryInfo } from '../types';

import { QUESTIONS_MOI_YEU } from './questions/moi_yeu';
import { QUESTIONS_YEU_MOT_THOI_GIAN } from './questions/yeu_mot_thoi_gian';
import { QUESTIONS_YEU_LAU } from './questions/yeu_lau';
import { QUESTIONS_DA_CUOI } from './questions/da_cuoi';
import { QUESTIONS_CAU_HOI_SAU } from './questions/cau_hoi_sau';
import { QUESTIONS_EXTRA } from './questions_extra';

export const STAGES: StageInfo[] = [
  {
    id: 'moi_yeu',
    title: 'Mới yêu',
    description: 'Dành cho các cặp đôi đang tìm hiểu và bắt đầu xây dựng sự tin tưởng, gắn kết ban đầu.',
    color: 'from-pink-400 to-rose-500',
    icon: 'HeartHandshake'
  },
  {
    id: 'yeu_mot_thoi_gian',
    title: 'Yêu một thời gian',
    description: 'Dành cho các cặp đôi muốn tìm hiểu sâu sắc về cảm xúc, mong muốn ẩn kín và cách giao tiếp.',
    color: 'from-red-400 to-orange-500',
    icon: 'Sparkles'
  },
  {
    id: 'yeu_lau',
    title: 'Yêu lâu',
    description: 'Dành cho các cặp đôi cần làm mới mẻ tình yêu, vẽ ra tương lai vững vàng và cam kết lâu dài.',
    color: 'from-amber-400 to-pink-500',
    icon: 'Flame'
  },
  {
    id: 'da_cuoi',
    title: 'Đã cưới',
    description: 'Dành cho vợ chồng muốn trò chuyện về tổ ấm, con cái, tài chính chung và hâm nóng sự thân mật.',
    color: 'from-indigo-400 to-purple-600',
    icon: 'UserCheck'
  },
  {
    id: 'cau_hoi_sau',
    title: 'Câu hỏi sâu sắc',
    description: 'Dành cho mọi giai đoạn, đi thẳng vào thế giới nội tâm, nỗi sợ tổn thương và lòng biết ơn.',
    color: 'from-violet-500 to-fuchsia-600',
    icon: 'Compass'
  }
];

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'tinh_cach',
    label: 'Tính cách',
    emoji: '🧸',
    textColor: 'text-indigo-600 dark:text-indigo-300',
    bgColor: 'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-100 dark:border-indigo-900/50'
  },
  {
    id: 'qua_khu',
    label: 'Quá khứ',
    emoji: '⏳',
    textColor: 'text-amber-600 dark:text-amber-300',
    bgColor: 'bg-amber-50 dark:bg-amber-950/40 border-amber-100 dark:border-amber-900/50'
  },
  {
    id: 'giao_tiep',
    label: 'Giao tiếp',
    emoji: '💬',
    textColor: 'text-emerald-600 dark:text-emerald-300',
    bgColor: 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-100 dark:border-emerald-900/50'
  },
  {
    id: 'niem_tin',
    label: 'Niềm tin',
    emoji: '🛡️',
    textColor: 'text-sky-600 dark:text-sky-300',
    bgColor: 'bg-sky-50 dark:bg-sky-950/40 border-sky-100 dark:border-sky-900/50'
  },
  {
    id: 'tuong_lai',
    label: 'Tương lai',
    emoji: '🌅',
    textColor: 'text-rose-600 dark:text-rose-400',
    bgColor: 'bg-rose-50 dark:bg-rose-950/40 border-rose-100 dark:border-rose-900/50'
  },
  {
    id: 'tai_chinh',
    label: 'Tài chính',
    emoji: '🪙',
    textColor: 'text-teal-600 dark:text-teal-300',
    bgColor: 'bg-teal-50 dark:bg-teal-950/40 border-teal-100 dark:border-teal-900/50'
  },
  {
    id: 'gia_dinh',
    label: 'Gia đình',
    emoji: '🏡',
    textColor: 'text-cyan-600 dark:text-cyan-300',
    bgColor: 'bg-cyan-50 dark:bg-cyan-950/40 border-cyan-100 dark:border-cyan-900/50'
  },
  {
    id: 'hon_nhan',
    label: 'Hôn nhân',
    emoji: '💍',
    textColor: 'text-fuchsia-600 dark:text-fuchsia-300',
    bgColor: 'bg-fuchsia-50 dark:bg-fuchsia-950/40 border-fuchsia-100 dark:border-fuchsia-900/50'
  },
  {
    id: 'than_mat',
    label: 'Thân mật',
    emoji: '💖',
    textColor: 'text-pink-600 dark:text-pink-300',
    bgColor: 'bg-pink-50 dark:bg-pink-950/40 border-pink-100 dark:border-pink-900/50'
  }
];

export const QUESTIONS: Question[] = [
  ...QUESTIONS_MOI_YEU,
  ...QUESTIONS_YEU_MOT_THOI_GIAN,
  ...QUESTIONS_YEU_LAU,
  ...QUESTIONS_DA_CUOI,
  ...QUESTIONS_CAU_HOI_SAU,
  ...QUESTIONS_EXTRA
];
