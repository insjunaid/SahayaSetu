import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import i18n from '@/i18n';
import { OfflineStatusBanner } from '@/components/layout/OfflineStatusBanner';

describe('OfflineStatusBanner', () => {
  const originalDescriptor = Object.getOwnPropertyDescriptor(Navigator.prototype, 'onLine');

  beforeEach(async () => {
    await i18n.changeLanguage('en');
  });

  afterEach(async () => {
    if (originalDescriptor) {
      Object.defineProperty(Navigator.prototype, 'onLine', originalDescriptor);
    }
    await i18n.changeLanguage('en');
  });

  it('hides banner when online and shows saved numbers date when offline', () => {
    Object.defineProperty(Navigator.prototype, 'onLine', {
      configurable: true,
      get: () => true,
    });

    render(<OfflineStatusBanner />);
    expect(screen.queryByRole('status')).not.toBeInTheDocument();

    Object.defineProperty(Navigator.prototype, 'onLine', {
      configurable: true,
      get: () => false,
    });

    act(() => {
      window.dispatchEvent(new Event('offline'));
    });

    expect(screen.getByRole('status')).toHaveTextContent(
      /Offline — showing saved numbers \(last updated 2026-12-03\)/i,
    );

    Object.defineProperty(Navigator.prototype, 'onLine', {
      configurable: true,
      get: () => true,
    });

    act(() => {
      window.dispatchEvent(new Event('online'));
    });

    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });
});
