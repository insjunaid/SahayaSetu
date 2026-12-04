import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import '@/i18n';
import { AppProviders } from '@/app/providers';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { useSettingsStore } from '@/store/useSettingsStore';

describe('ThemeToggle', () => {
  beforeEach(() => {
    useSettingsStore.getState().resetSettings();
    document.documentElement.classList.remove('dark');
  });

  it('cycles theme preference and updates root dark class', () => {
    render(
      <AppProviders>
        <ThemeToggle variant="segmented" />
      </AppProviders>,
    );

    const darkBtn = screen.getByRole('button', { name: /Dark/i });
    fireEvent.click(darkBtn);
    expect(useSettingsStore.getState().theme).toBe('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);

    const lightBtn = screen.getByRole('button', { name: /Light/i });
    fireEvent.click(lightBtn);
    expect(useSettingsStore.getState().theme).toBe('light');
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });
});
