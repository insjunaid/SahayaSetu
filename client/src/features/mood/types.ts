export type MoodLevel = 1 | 2 | 3 | 4 | 5;

export const MOOD_OPTIONS: readonly { level: MoodLevel; emoji: string }[] = [
  { level: 1, emoji: '😔' },
  { level: 2, emoji: '😕' },
  { level: 3, emoji: '😐' },
  { level: 4, emoji: '🙂' },
  { level: 5, emoji: '😌' },
];

export const MOOD_TAGS = [
  'exam',
  'sleep',
  'family',
  'friends',
  'study',
  'health',
  'other',
] as const;

export type MoodTag = (typeof MOOD_TAGS)[number];

export interface MoodEntry {
  id: string;
  date: string;
  mood: MoodLevel;
  tags: MoodTag[];
  note: string;
  createdAt: string;
}

export interface NewMoodEntryInput {
  mood: MoodLevel;
  tags: MoodTag[];
  note: string;
  date?: string;
}
