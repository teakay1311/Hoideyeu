import type {
  AnniversaryMode,
  CustomAnniversary,
  LoveCounterData,
  MilestoneSettings,
} from '../types';

export const MAX_CUSTOM_ANNIVERSARIES = 20;
export const MAX_RELATIONSHIP_DAYS = 10000;
export const MAX_RELATIONSHIP_YEARS = 100;
export const MAX_SUGGEST_BEFORE_DAYS = 10000;

export function parseLocalDate(dateValue: string): Date | null {
  const match = dateValue.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const date = new Date(year, month, day);
  return date.getFullYear() === year && date.getMonth() === month && date.getDate() === day
    ? date
    : null;
}

function getClampedAnnualDate(source: Date, year: number) {
  const lastDay = new Date(year, source.getMonth() + 1, 0).getDate();
  return new Date(year, source.getMonth(), Math.min(source.getDate(), lastDay));
}

function normalizeInteger(value: unknown, minimum: number, maximum: number): number | null {
  if (value === null || value === undefined || (typeof value === 'string' && value.trim() === '')) {
    return null;
  }
  const parsed = typeof value === 'number' ? value : Number(value);
  return Number.isInteger(parsed) && parsed >= minimum && parsed <= maximum ? parsed : null;
}

function parseAnnualDateValue(dateValue: string) {
  const isoDate = parseLocalDate(dateValue);
  if (isoDate) return isoDate;

  const displayMatch = dateValue.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (!displayMatch) return null;
  return parseLocalDate(
    `${displayMatch[3]}-${displayMatch[2].padStart(2, '0')}-${displayMatch[1].padStart(2, '0')}`
  );
}

export function getNextAnniversaryOccurrence(
  dateValue: string,
  now = new Date(),
  minimumYears = 0
): Date | null {
  const source = parseAnnualDateValue(dateValue);
  if (!source) return null;

  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let occurrenceYear = Math.max(today.getFullYear(), source.getFullYear() + minimumYears);
  let occurrence = getClampedAnnualDate(source, occurrenceYear);
  if (occurrence.getTime() < today.getTime()) {
    occurrenceYear += 1;
    occurrence = getClampedAnnualDate(source, occurrenceYear);
  }
  return occurrence;
}

export function getRelationshipMilestoneDate(
  startDateValue: string,
  mode: Extract<AnniversaryMode, 'relationship_days' | 'relationship_years'>,
  amount: number
): Date | null {
  const start = parseAnnualDateValue(startDateValue);
  if (!start) return null;

  if (mode === 'relationship_days') {
    const safeAmount = normalizeInteger(amount, 1, MAX_RELATIONSHIP_DAYS);
    if (safeAmount === null) return null;
    return new Date(start.getFullYear(), start.getMonth(), start.getDate() + safeAmount);
  }

  const safeAmount = normalizeInteger(amount, 1, MAX_RELATIONSHIP_YEARS);
  if (safeAmount === null) return null;
  return getClampedAnnualDate(start, start.getFullYear() + safeAmount);
}

export function getCustomAnniversaryOccurrence(
  anniversary: CustomAnniversary,
  relationshipStartDate: string,
  now = new Date()
): Date | null {
  if (anniversary.mode === 'annual_date') {
    return getNextAnniversaryOccurrence(anniversary.date, now);
  }
  return getRelationshipMilestoneDate(
    relationshipStartDate,
    anniversary.mode,
    anniversary.amount || 0
  );
}

export function getAnniversaryIdentity(
  anniversary: Pick<CustomAnniversary, 'mode' | 'date' | 'amount' | 'title'>
): string {
  if (anniversary.mode === 'annual_date') {
    return `annual:${anniversary.date}:${anniversary.title.trim().toLocaleLowerCase()}`;
  }
  return `${anniversary.mode}:${anniversary.amount || 0}`;
}

export function normalizeCustomAnniversaries(value: unknown): CustomAnniversary[] {
  if (!Array.isArray(value)) return [];

  const seenIds = new Set<string>();
  const seenIdentities = new Set<string>();
  const normalized: CustomAnniversary[] = [];
  for (const item of value) {
    if (!item || typeof item !== 'object') continue;
    const candidate = item as Partial<CustomAnniversary>;
    const id = typeof candidate.id === 'string' ? candidate.id.trim() : '';
    const title = typeof candidate.title === 'string' ? candidate.title.trim().slice(0, 40) : '';
    const date = typeof candidate.date === 'string' ? candidate.date : '';
    const mode: AnniversaryMode = candidate.mode === 'relationship_days'
      || candidate.mode === 'relationship_years'
      || candidate.mode === 'annual_date'
      ? candidate.mode
      : 'annual_date';
    const amount = mode === 'relationship_days'
      ? normalizeInteger(candidate.amount, 1, MAX_RELATIONSHIP_DAYS)
      : mode === 'relationship_years'
        ? normalizeInteger(candidate.amount, 1, MAX_RELATIONSHIP_YEARS)
        : null;
    const suggestBeforeDays = normalizeInteger(
      candidate.suggestBeforeDays,
      0,
      MAX_SUGGEST_BEFORE_DAYS
    ) ?? MAX_SUGGEST_BEFORE_DAYS;
    const enabled = typeof candidate.enabled === 'boolean' ? candidate.enabled : true;
    const createdAt = typeof candidate.createdAt === 'string' && !Number.isNaN(Date.parse(candidate.createdAt))
      ? candidate.createdAt
      : new Date(0).toISOString();

    const identity = mode === 'annual_date'
      ? `annual:${date}:${title.toLocaleLowerCase()}`
      : `${mode}:${amount}`;
    if (
      !id
      || seenIds.has(id)
      || seenIdentities.has(identity)
      || !title
      || (mode === 'annual_date' && !parseLocalDate(date))
      || (mode !== 'annual_date' && amount === null)
    ) continue;
    seenIds.add(id);
    seenIdentities.add(identity);
    normalized.push({
      id,
      title,
      date: mode === 'annual_date' ? date : '',
      createdAt,
      mode,
      ...(amount === null ? {} : { amount }),
      suggestBeforeDays,
      enabled,
    });
    if (normalized.length >= MAX_CUSTOM_ANNIVERSARIES) break;
  }
  return normalized;
}

export function normalizeMilestoneSettings(
  value: unknown,
  defaults: MilestoneSettings
): MilestoneSettings {
  const candidate = value && typeof value === 'object' ? value as Partial<MilestoneSettings> : {};
  const dayMilestones = Array.isArray(candidate.dayMilestones)
    ? [...new Set(candidate.dayMilestones.flatMap(item => {
        const normalized = normalizeInteger(item, 1, MAX_RELATIONSHIP_DAYS);
        return normalized === null ? [] : [normalized];
      }))].sort((a, b) => a - b).slice(0, 30)
    : defaults.dayMilestones;

  return {
    dayMilestones,
    yearlyEnabled: typeof candidate.yearlyEnabled === 'boolean'
      ? candidate.yearlyEnabled
      : defaults.yearlyEnabled,
    suggestBeforeDays: normalizeInteger(
      candidate.suggestBeforeDays,
      0,
      MAX_SUGGEST_BEFORE_DAYS
    ) ?? defaults.suggestBeforeDays,
  };
}

export function normalizeLoveCounterData(
  value: unknown,
  defaults: LoveCounterData
): LoveCounterData {
  const candidate = value && typeof value === 'object' ? value as Partial<LoveCounterData> : {};
  const readString = <K extends keyof LoveCounterData>(key: K) => (
    typeof candidate[key] === 'string' ? candidate[key] as string : defaults[key] as string
  );

  return {
    partnerAName: readString('partnerAName'),
    partnerBName: readString('partnerBName'),
    partnerAAvatar: readString('partnerAAvatar'),
    partnerBAvatar: readString('partnerBAvatar'),
    partnerABirthday: readString('partnerABirthday'),
    partnerBBirthday: readString('partnerBBirthday'),
    startDate: readString('startDate'),
    customAnniversaries: normalizeCustomAnniversaries(candidate.customAnniversaries),
    milestoneSettings: normalizeMilestoneSettings(
      candidate.milestoneSettings,
      defaults.milestoneSettings
    ),
  };
}
