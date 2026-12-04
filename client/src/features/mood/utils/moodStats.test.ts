import { describe, expect, it } from 'vitest';
import type { MoodEntry } from '@/features/mood/types';
import {
  buildMoodSeries,
  calculateGentleStreak,
  shouldSuggestSupport,
} from '@/features/mood/utils/moodStats';

function makeEntry(date: string, mood: 1 | 2 | 3 | 4 | 5): MoodEntry {
  return {
    id: `${date}-${String(mood)}`,
    date,
    mood,
    tags: [],
    note: '',
    createdAt: `${date}T10:00:00.000Z`,
  };
}

describe('moodStats utilities', () => {
  it('builds 7-day and 30-day series ending on todayIso', () => {
    const entries = [makeEntry('2026-12-03', 4), makeEntry('2026-12-01', 2)];

    const series7 = buildMoodSeries(entries, 7, 'en', '2026-12-03');
    expect(series7).toHaveLength(7);
    expect(series7[6]?.date).toBe('2026-12-03');
    expect(series7[6]?.value).toBe(4);
    expect(series7[4]?.value).toBe(2);
    expect(series7[5]?.value).toBeNull();

    const series30 = buildMoodSeries(entries, 30, 'en', '2026-12-03');
    expect(series30).toHaveLength(30);
  });

  it('calculates gentle consecutive-day streak without guilt', () => {
    expect(calculateGentleStreak([], '2026-12-03')).toBe(0);

    const activeToday = [
      makeEntry('2026-12-03', 4),
      makeEntry('2026-12-02', 3),
      makeEntry('2026-11-30', 5),
    ];
    expect(calculateGentleStreak(activeToday, '2026-12-03')).toBe(2);

    const activeYesterday = [makeEntry('2026-12-02', 4), makeEntry('2026-12-01', 4)];
    expect(calculateGentleStreak(activeYesterday, '2026-12-03')).toBe(2);
  });

  it('triggers gentle support suggestion only on 3+ recent low-mood days', () => {
    const twoLow = [makeEntry('2026-12-03', 2), makeEntry('2026-12-02', 1)];
    expect(shouldSuggestSupport(twoLow, '2026-12-03')).toBe(false);

    const threeLow = [
      makeEntry('2026-12-03', 2),
      makeEntry('2026-12-02', 1),
      makeEntry('2026-11-30', 2),
    ];
    expect(shouldSuggestSupport(threeLow, '2026-12-03')).toBe(true);

    const goodDays = [
      makeEntry('2026-12-03', 4),
      makeEntry('2026-12-02', 5),
      makeEntry('2026-12-01', 3),
    ];
    expect(shouldSuggestSupport(goodDays, '2026-12-03')).toBe(false);
  });
});
