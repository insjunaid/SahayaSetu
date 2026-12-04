import {
  helplineListResponseSchema,
  helplineListSchema,
  type HelplineDto,
} from '@sahayasetu/shared';
import { useQuery } from '@tanstack/react-query';
import fallbackHelplinesRaw from '@/data/fallback-helplines.json';
import { apiFetch } from '@/lib/api';

export function getFallbackHelplines(): HelplineDto[] {
  return helplineListSchema.parse(fallbackHelplinesRaw);
}

export interface HelplinesQueryResult {
  helplines: HelplineDto[];
  isFallback: boolean;
}

export function useHelplinesQuery() {
  return useQuery<HelplinesQueryResult>({
    queryKey: ['helplines', 'directory'],
    queryFn: async () => {
      try {
        const json = await apiFetch<unknown>('/helplines?limit=100');
        const parsed = helplineListResponseSchema.parse(json);
        if (parsed.data.length > 0) {
          return { helplines: parsed.data, isFallback: false };
        }
        return { helplines: getFallbackHelplines(), isFallback: true };
      } catch {
        return { helplines: getFallbackHelplines(), isFallback: true };
      }
    },
    initialData: () => ({
      helplines: getFallbackHelplines(),
      isFallback: true,
    }),
  });
}
