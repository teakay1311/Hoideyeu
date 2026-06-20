import type { CustomAnniversary, LoveCounterData } from '../types';

export const MAX_CUSTOM_ANNIVERSARIES = 20;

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

export function normalizeCustomAnniversaries(value: unknown): CustomAnniversary[] {
  if (!Array.isArray(value)) return [];

  const seenIds = new Set<string>();
  const normalized: CustomAnniversary[] = [];
  for (const item of value) {
    if (!item || typeof item !== 'object') continue;
    const candidate = item as Partial<CustomAnniversary>;
    const id = typeof candidate.id === 'string' ? candidate.id.trim() : '';
    const title = typeof candidate.title === 'string' ? candidate.title.trim().slice(0, 40) : '';
    const date = typeof candidate.date === 'string' ? candidate.date : '';
    const createdAt = typeof candidate.createdAt === 'string' && !Number.isNaN(Date.parse(candidate.createdAt))
      ? candidate.createdAt
      : new Date(0).toISOString();

    if (!id || seenIds.has(id) || !title || !parseLocalDate(date)) continue;
    seenIds.add(id);
    normalized.push({ id, title, date, createdAt });
    if (normalized.length >= MAX_CUSTOM_ANNIVERSARIES) break;
  }
  return normalized;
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
  };
}
