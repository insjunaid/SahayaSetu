import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
import type { MoodEntry, NewMoodEntryInput } from '@/features/mood/types';

const DB_NAME = 'sahayasetu_local';
const DB_VERSION = 1;
const STORE_NAME = 'mood_entries';

interface SahayaSetuDbSchema extends DBSchema {
  mood_entries: {
    key: string;
    value: MoodEntry;
    indexes: {
      'by-date': string;
    };
  };
}

let dbPromise: Promise<IDBPDatabase<SahayaSetuDbSchema>> | null = null;

function getDb(): Promise<IDBPDatabase<SahayaSetuDbSchema>> {
  if (!dbPromise) {
    dbPromise = openDB<SahayaSetuDbSchema>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
          store.createIndex('by-date', 'date');
        }
      },
    });
  }
  return dbPromise;
}

export function getLocalDateString(date: Date = new Date()): string {
  const year = String(date.getFullYear());
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function createEntryId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `mood-${String(Date.now())}-${Math.random().toString(36).slice(2, 8)}`;
}

export async function saveMoodEntry(input: NewMoodEntryInput): Promise<MoodEntry> {
  const db = await getDb();
  const entry: MoodEntry = {
    id: createEntryId(),
    date: input.date ?? getLocalDateString(),
    mood: input.mood,
    tags: [...input.tags],
    note: input.note.trim().slice(0, 300),
    createdAt: new Date().toISOString(),
  };
  await db.put(STORE_NAME, entry);
  return entry;
}

export async function listMoodEntries(): Promise<MoodEntry[]> {
  const db = await getDb();
  const all = await db.getAll(STORE_NAME);
  return all.sort((a, b) => {
    if (a.date !== b.date) {
      return a.date > b.date ? -1 : 1;
    }
    return a.createdAt > b.createdAt ? -1 : 1;
  });
}

export async function deleteMoodEntry(id: string): Promise<void> {
  const db = await getDb();
  await db.delete(STORE_NAME, id);
}

export async function clearAllMoodEntries(): Promise<void> {
  const db = await getDb();
  await db.clear(STORE_NAME);
}

export function serializeMoodExport(entries: readonly MoodEntry[]): string {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      source: 'SahayaSetu (on-device mood check-ins)',
      entries,
    },
    null,
    2,
  );
}
