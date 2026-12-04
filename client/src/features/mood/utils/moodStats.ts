import { getLocalDateString } from '@/features/mood/lib/moodDb';
import type { MoodEntry } from '@/features/mood/types';

export interface MoodSeriesPoint {
  date: string;
  label: string;
  value: number | null;
}

function parseLocalDate(isoDate: string): Date {
  const [y, m, d] = isoDate.split('-').map(Number);
  return new Date(y ?? 2026, (m ?? 1) - 1, d ?? 1);
}

function addDays(isoDate: string, deltaDays: number): string {
  const dt = parseLocalDate(isoDate);
  dt.setDate(dt.getDate() + deltaDays);
  return getLocalDateString(dt);
}

export function buildMoodSeries(
  entries: readonly MoodEntry[],
  days: 7 | 30,
  locale = 'en',
  todayIso: string = getLocalDateString(),
): MoodSeriesPoint[] {
  const byDate = new Map<string, number[]>();
  for (const entry of entries) {
    const existing = byDate.get(entry.date);
    if (existing) {
      existing.push(entry.mood);
    } else {
      byDate.set(entry.date, [entry.mood]);
    }
  }

  const resolvedLocale = locale === 'hi' ? 'hi-IN' : locale === 'kn' ? 'kn-IN' : 'en-IN';
  const formatter = new Intl.DateTimeFormat(resolvedLocale, {
    day: 'numeric',
    month: 'short',
  });

  const points: MoodSeriesPoint[] = [];
  for (let offset = days - 1; offset >= 0; offset -= 1) {
    const date = addDays(todayIso, -offset);
    const values = byDate.get(date);
    const average =
      values && values.length > 0
        ? values.reduce((sum, val) => sum + val, 0) / values.length
        : null;

    points.push({
      date,
      label: formatter.format(parseLocalDate(date)),
      value: average,
    });
  }
  return points;
}

export function calculateGentleStreak(
  entries: readonly MoodEntry[],
  todayIso: string = getLocalDateString(),
): number {
  const dates = new Set(entries.map((entry) => entry.date));
  if (dates.size === 0) {
    return 0;
  }

  const yesterdayIso = addDays(todayIso, -1);
  let cursor: string;
  if (dates.has(todayIso)) {
    cursor = todayIso;
  } else if (dates.has(yesterdayIso)) {
    cursor = yesterdayIso;
  } else {
    return 0;
  }

  let streak = 0;
  while (dates.has(cursor)) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

/**
 * Checks whether the user logged low mood (<= 2) on at least 3 distinct days
 * within the recent 7-day window. Never scores or diagnoses; used only to
 * show a calm, optional helpline suggestion card.
 */
export function shouldSuggestSupport(
  entries: readonly MoodEntry[],
  todayIso: string = getLocalDateString(),
): boolean {
  const windowDates = new Set<string>();
  for (let offset = 0; offset < 7; offset += 1) {
    windowDates.add(addDays(todayIso, -offset));
  }

  const lowDays = new Set<string>();
  for (const entry of entries) {
    if (windowDates.has(entry.date) && entry.mood <= 2) {
      lowDays.add(entry.date);
    }
  }
  return lowDays.size >= 3;
}
