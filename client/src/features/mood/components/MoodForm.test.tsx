import 'fake-indexeddb/auto';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import '@/i18n';
import {
  clearAllMoodEntries,
  getLocalDateString,
  listMoodEntries,
  saveMoodEntry,
  serializeMoodExport,
} from '@/features/mood/lib/moodDb';
import { MoodPage } from '@/features/mood/pages/MoodPage';

describe('MoodPage & IndexedDB privacy', () => {
  beforeEach(async () => {
    await clearAllMoodEntries();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('saves check-in to IndexedDB with zero network calls and deletes all cleanly', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');

    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <MoodPage />
      </MemoryRouter>,
    );

    expect(screen.getByText(/Not a replacement for professional help/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Good/i }));
    fireEvent.click(screen.getByRole('button', { name: /Exams/i }));
    fireEvent.change(screen.getByLabelText(/Short note/i), {
      target: { value: 'Finished revision calmly' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Save check-in/i }));

    await waitFor(async () => {
      const entries = await listMoodEntries();
      expect(entries).toHaveLength(1);
    });
    expect(await screen.findByRole('button', { name: /Delete all/i })).toBeInTheDocument();

    const stored = await listMoodEntries();
    expect(stored).toHaveLength(1);
    expect(stored[0]?.tags).toEqual(['exam']);
    expect(fetchSpy).not.toHaveBeenCalled();

    const exportedJson = serializeMoodExport(stored);
    expect(exportedJson).toContain('Finished revision calmly');

    fireEvent.click(screen.getByRole('button', { name: /Delete all/i }));
    const confirmBtn = screen.getByRole('button', { name: /Yes, delete all/i });
    fireEvent.click(confirmBtn);

    await waitFor(() => {
      expect(screen.getByText(/No check-ins yet/i)).toBeInTheDocument();
    });
    expect(await listMoodEntries()).toHaveLength(0);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('shows gentle support card when 3 recent low-mood days are logged and switches 7/30 days', async () => {
    const today = new Date();
    for (let i = 0; i < 3; i += 1) {
      const dt = new Date(today);
      dt.setDate(today.getDate() - i);
      await saveMoodEntry({ mood: 2, tags: [], note: '', date: getLocalDateString(dt) });
    }

    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <MoodPage />
      </MemoryRouter>,
    );

    expect(
      await screen.findByRole('heading', { name: /It might help to talk to someone/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Checked in 3 days in a row/i)).toBeInTheDocument();

    const btn30 = screen.getByRole('button', { name: /30 days/i });
    fireEvent.click(btn30);
    expect(btn30).toHaveAttribute('aria-pressed', 'true');
  });
});
