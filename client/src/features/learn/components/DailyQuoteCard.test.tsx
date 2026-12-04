import { pickDailyQuoteIndex } from '@sahayasetu/shared';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import '@/i18n';
import { getFallbackDailyQuote } from '@/features/learn/api/useDailyQuoteQuery';
import { DailyQuoteCard } from '@/features/learn/components/DailyQuoteCard';

describe('DailyQuoteCard & deterministic selection', () => {
  it('picks deterministic quote index per date', () => {
    const idxA = pickDailyQuoteIndex(30, '2026-12-03');
    const idxB = pickDailyQuoteIndex(30, '2026-12-03');
    const idxNext = pickDailyQuoteIndex(30, '2026-12-04');
    expect(idxA).toBe(idxB);
    expect(idxNext).toBe((idxA + 1) % 30);

    const quote = getFallbackDailyQuote('2026-12-03');
    expect(quote.text.en.length).toBeLessThanOrEqual(140);
  });

  it('renders DailyQuoteCard from offline fallback without errors', () => {
    const client = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    render(
      <QueryClientProvider client={client}>
        <DailyQuoteCard />
      </QueryClientProvider>,
    );

    expect(screen.getByText(/Daily gentle reminder/i)).toBeInTheDocument();
  });
});
