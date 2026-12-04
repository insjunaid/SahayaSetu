import 'fake-indexeddb/auto';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import i18n from '@/i18n';
import { AppProviders } from '@/app/providers';
import { listMoodEntries, saveMoodEntry } from '@/features/mood/lib/moodDb';
import { AboutPage } from '@/features/settings/pages/AboutPage';
import { PrivacyPage } from '@/features/settings/pages/PrivacyPage';
import { SettingsPage } from '@/features/settings/pages/SettingsPage';
import { useSettingsStore } from '@/store/useSettingsStore';

describe('SettingsPage, AboutPage, and PrivacyPage', () => {
  beforeEach(async () => {
    useSettingsStore.getState().resetSettings();
    await i18n.changeLanguage('en');
    document.documentElement.classList.remove('dark');
    document.documentElement.lang = 'en';
  });

  it('switches language, theme, reduced motion, and clears all local data', async () => {
    await saveMoodEntry({ mood: 4, tags: ['study'], note: 'Test entry' });
    expect(await listMoodEntries()).toHaveLength(1);

    render(
      <AppProviders>
        <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <SettingsPage />
        </MemoryRouter>
      </AppProviders>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'हिन्दी' }));
    expect(useSettingsStore.getState().language).toBe('hi');
    await waitFor(() => {
      expect(document.documentElement.lang).toBe('hi');
    });

    fireEvent.click(screen.getByRole('button', { name: /डार्क/i }));
    expect(useSettingsStore.getState().theme).toBe('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);

    fireEvent.click(screen.getByRole('button', { name: /^कम$/i }));
    expect(useSettingsStore.getState().reducedMotion).toBe('reduce');

    fireEvent.click(screen.getByRole('button', { name: /सभी स्थानीय डेटा साफ़ करें/i }));
    fireEvent.click(screen.getByRole('button', { name: /हां, सब साफ़ करें/i }));

    await waitFor(async () => {
      expect(await listMoodEntries()).toHaveLength(0);
    });
    expect(useSettingsStore.getState().language).toBe('en');
    expect(useSettingsStore.getState().theme).toBe('system');
  });

  it('renders AboutPage disclaimer & emergency links and PrivacyPage DPDP notice', () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <AboutPage />
        <PrivacyPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: /About SahayaSetu/i })).toBeInTheDocument();
    expect(screen.getByText(/Verified-only helpline policy/i)).toBeInTheDocument();
    expect(screen.getByText(/Important medical disclaimer/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Privacy Promise/i })).toBeInTheDocument();
    expect(screen.getByText(/Mood entries never leave your device/i)).toBeInTheDocument();
    expect(screen.getByText(/DPDP/i)).toBeInTheDocument();
  });
});
