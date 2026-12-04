import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import '@/i18n';
import { BreathePage } from '@/features/breathe/pages/BreathePage';
import {
  getBreathingPreset,
  getBreathingSnapshot,
} from '@/features/breathe/utils/breathingPresets';
import { useSettingsStore } from '@/store/useSettingsStore';

describe('Breathing presets & BreathePage', () => {
  beforeEach(() => {
    useSettingsStore.getState().resetSettings();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('computes phases and cycles accurately for Box 4-4-4-4 and 4-7-8', () => {
    const box = getBreathingPreset('box-4-4-4-4');
    expect(getBreathingSnapshot(box, 0).phase).toBe('inhale');
    expect(getBreathingSnapshot(box, 4).phase).toBe('holdIn');
    expect(getBreathingSnapshot(box, 8).phase).toBe('exhale');
    expect(getBreathingSnapshot(box, 12).phase).toBe('holdOut');
    expect(getBreathingSnapshot(box, 16).completedCycles).toBe(1);

    const relax = getBreathingPreset('4-7-8');
    expect(relax.cycleDurationSec).toBe(19);
    expect(getBreathingSnapshot(relax, 4).phase).toBe('holdIn');
    expect(getBreathingSnapshot(relax, 11).phase).toBe('exhale');
  });

  it('starts, advances phases, pauses, resets, and displays disclaimer', () => {
    vi.useFakeTimers();

    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <BreathePage />
      </MemoryRouter>,
    );

    expect(screen.getByText(/Not a replacement for professional help/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Ready when you are/i).length).toBeGreaterThanOrEqual(1);

    fireEvent.click(screen.getByRole('button', { name: /Start/i }));
    expect(screen.getAllByText(/Breathe in gently/i).length).toBeGreaterThanOrEqual(1);

    act(() => {
      vi.advanceTimersByTime(4000);
    });
    expect(screen.getAllByText(/Breathe out slowly/i).length).toBeGreaterThanOrEqual(1);

    fireEvent.click(screen.getByRole('button', { name: /Pause/i }));
    fireEvent.click(screen.getByRole('button', { name: /Reset/i }));
    expect(screen.getAllByText(/Ready when you are/i).length).toBeGreaterThanOrEqual(1);
  });

  it('renders accessible progressbar fallback when reduced motion is enabled', () => {
    useSettingsStore.getState().setReducedMotion('reduce');

    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <BreathePage />
      </MemoryRouter>,
    );

    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });
});
