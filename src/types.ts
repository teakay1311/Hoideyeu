/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type StageId = 'moi_yeu' | 'yeu_mot_thoi_gian' | 'yeu_lau' | 'da_cuoi' | 'cau_hoi_sau';

export type CategoryId = 
  | 'tinh_cach' 
  | 'qua_khu' 
  | 'giao_tiep' 
  | 'niem_tin' 
  | 'tuong_lai' 
  | 'tai_chinh' 
  | 'gia_dinh' 
  | 'hon_nhan' 
  | 'than_mat';

export type LevelId = 'nhe_nhang' | 'sau_sac';

export interface Question {
  id: string;
  stage: StageId;
  category: CategoryId;
  level: LevelId;
  question: string;
  questionEn?: string;
  duplicateOf?: string;
  drawDisabled?: boolean;
}

export interface UserStats {
  answeredIds: string[];
  skippedIds: string[];
  favoriteIds: string[];
  viewedIds: string[];
  history: HistoryEvent[];
}

export interface HistoryEvent {
  id: string;
  questionId: string;
  type: 'answered' | 'skipped' | 'viewed' | 'favorite_added' | 'favorite_removed';
  timestamp: string;
}

export interface UserProfile {
  userId: string;
  name: string;
  email?: string;
  avatar: string; // emoji or designator
  createdAt: string;
}

export interface UserSettings {
  theme: 'light' | 'dark' | 'system';
  soundEnabled: boolean;
  vibrationEnabled: boolean;
  notificationEnabled: boolean;
  dailyReminderTime: string;
  language: 'vi' | 'en';
  syncEnabled: boolean;
}

export interface StageInfo {
  id: StageId;
  title: string;
  description: string;
  color: string; // Gradient color values
  icon: string; // Lucide icon identifier
}

export interface CategoryInfo {
  id: CategoryId;
  label: string;
  emoji: string;
  textColor: string;
  bgColor: string;
}

export interface LoveCounterData {
  partnerAName: string;
  partnerBName: string;
  partnerAAvatar: string;
  partnerBAvatar: string;
  partnerABirthday: string;
  partnerBBirthday: string;
  startDate: string;
  customAnniversaries: CustomAnniversary[];
  milestoneSettings: MilestoneSettings;
}

export type AnniversaryMode = 'annual_date' | 'relationship_days' | 'relationship_years';

export interface CustomAnniversary {
  id: string;
  title: string;
  date: string;
  createdAt: string;
  mode: AnniversaryMode;
  amount?: number;
  suggestBeforeDays: number;
  enabled: boolean;
}

export interface MilestoneSettings {
  dayMilestones: number[];
  yearlyEnabled: boolean;
  suggestBeforeDays: number;
}

export type CalendarRecurrence = 'none' | 'daily' | 'weekly' | 'custom';
export type CalendarEventKind = 'busy' | 'free' | 'note';
export type CalendarMemberRole = 'owner' | 'member';
export type CalendarInviteStatus = 'pending' | 'accepted' | 'declined' | 'revoked';

export interface CalendarSpace {
  id: string;
  name: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface CalendarMember {
  id: string;
  spaceId: string;
  userId: string;
  email?: string;
  displayName: string;
  color: string;
  role: CalendarMemberRole;
  joinedAt: string;
}

export interface CalendarInvite {
  id: string;
  spaceId: string;
  email: string;
  invitedBy: string;
  status: CalendarInviteStatus;
  token: string;
  createdAt: string;
  expiresAt: string;
}

export interface CalendarEvent {
  id: string;
  spaceId: string;
  ownerUserId: string;
  title: string;
  note: string;
  date: string;
  endDate: string;
  startTime: string;
  endTime: string;
  allDay: boolean;
  kind: CalendarEventKind;
  color: string;
  isImportant: boolean;
  recurrence: CalendarRecurrence;
  recurrenceUntil: string | null;
  recurrenceWeekdays: number[];
  recurrenceGroupId: string | null;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}

export type CalendarEventInput = Pick<
  CalendarEvent,
  | 'title'
  | 'note'
  | 'date'
  | 'endDate'
  | 'startTime'
  | 'endTime'
  | 'allDay'
  | 'kind'
  | 'color'
  | 'isImportant'
  | 'recurrence'
  | 'recurrenceUntil'
  | 'recurrenceWeekdays'
>;
