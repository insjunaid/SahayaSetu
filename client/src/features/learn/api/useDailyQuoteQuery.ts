import {
  pickDailyQuoteIndex,
  quoteResponseSchema,
  quoteSchema,
  type QuoteDto,
} from '@sahayasetu/shared';
import { useQuery } from '@tanstack/react-query';
import fallbackQuotesRaw from '@/data/fallback-quotes.json';
import { apiFetch } from '@/lib/api';

const quoteArraySchema = quoteSchema.array();

export function getFallbackDailyQuote(dateIso?: string): QuoteDto {
  const quotes = quoteArraySchema.parse(fallbackQuotesRaw);
  const index = pickDailyQuoteIndex(quotes.length, dateIso);
  return (
    quotes[index] ?? {
      id: '40000000-0000-4000-8000-000000000001',
      text: { en: 'Take one slow breath. You do not have to solve everything tonight.' },
      author: null,
      status: 'PUBLISHED',
    }
  );
}

export function useDailyQuoteQuery() {
  return useQuery<QuoteDto>({
    queryKey: ['quotes', 'daily'],
    queryFn: async () => {
      try {
        const json = await apiFetch<unknown>('/quotes/daily');
        const parsed = quoteResponseSchema.parse(json);
        return parsed.data;
      } catch {
        return getFallbackDailyQuote();
      }
    },
    initialData: () => getFallbackDailyQuote(),
  });
}
