import type { HelplineDto } from '@sahayasetu/shared';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import '@/i18n';
import { HelplineCard } from '@/features/helplines/components/HelplineCard';
import { useToastStore } from '@/store/useToastStore';

const SAMPLE_HELPLINE: HelplineDto = {
  id: '22222222-2222-4222-8222-222222222222',
  slug: 'tele-manas',
  name: { en: 'Tele-MANAS (Govt. of India)' },
  description: { en: 'Free, confidential 24/7 national mental health helpline.' },
  phonePrimary: '14416',
  phoneAlt: ['1800-891-4416'],
  website: 'https://telemanas.mohfw.gov.in/',
  category: 'GENERAL',
  is24x7: true,
  hoursText: '24/7',
  languages: ['en', 'hi', 'kn'],
  states: ['ALL'],
  operatedBy: 'MoHFW',
  sourceUrl: 'https://telemanas.mohfw.gov.in/',
  lastVerifiedAt: '2026-12-03',
  verifiedBy: 'admin',
  status: 'ACTIVE',
  priority: 2,
};

describe('HelplineCard', () => {
  beforeEach(() => {
    useToastStore.getState().clearToasts();
  });

  it('renders Call link, verified date, source link, and 24/7 badge', () => {
    render(<HelplineCard helpline={SAMPLE_HELPLINE} />);

    expect(screen.getByRole('heading', { name: /Tele-MANAS/i })).toBeInTheDocument();
    expect(screen.getByText('24/7')).toBeInTheDocument();
    expect(screen.getByText(/Last verified:/i)).toBeInTheDocument();

    const callLink = screen.getByRole('link', { name: /Call 14416/i });
    expect(callLink).toHaveAttribute('href', 'tel:14416');

    const sourceLink = screen.getByRole('link', { name: /Official source/i });
    expect(sourceLink).toHaveAttribute('href', 'https://telemanas.mohfw.gov.in/');
  });

  it('shows stale badge when lastVerifiedAt is older than 180 days', () => {
    render(
      <HelplineCard
        helpline={{
          ...SAMPLE_HELPLINE,
          lastVerifiedAt: '2025-01-01',
        }}
      />,
    );

    expect(screen.getByText(/Needs re-verification/i)).toBeInTheDocument();
  });

  it('copies primary number to clipboard and triggers toast', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, {
      clipboard: { writeText },
    });

    render(<HelplineCard helpline={SAMPLE_HELPLINE} />);

    fireEvent.click(screen.getByRole('button', { name: /Copy number 14416/i }));

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith('14416');
    });
    expect(useToastStore.getState().toasts[0]?.message).toContain('14416');
  });

  it('submits an anonymous verification report without personal data', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          data: {
            id: '33333333-3333-4333-8333-333333333333',
            helplineId: SAMPLE_HELPLINE.id,
            reason: 'Line did not ring at midnight',
            createdAt: '2026-12-03T00:00:00.000Z',
          },
        }),
        { status: 201, headers: { 'Content-Type': 'application/json' } },
      ),
    );
    const originalFetch = globalThis.fetch;
    globalThis.fetch = fetchMock as typeof fetch;

    try {
      render(<HelplineCard helpline={SAMPLE_HELPLINE} />);
      fireEvent.click(screen.getByRole('button', { name: /Report issue/i }));
      const textarea = await screen.findByLabelText(/What happened\?/i);
      fireEvent.change(textarea, { target: { value: 'Line did not ring at midnight' } });
      fireEvent.click(screen.getByRole('button', { name: /Send anonymous report/i }));

      await waitFor(() => {
        expect(fetchMock).toHaveBeenCalledTimes(1);
      });
      expect(
        useToastStore.getState().toasts.some((t) => /anonymous report sent/i.test(t.message)),
      ).toBe(true);
    } finally {
      globalThis.fetch = originalFetch;
    }
  });
});
