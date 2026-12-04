import { mythFactSchema, mythListResponseSchema, type MythFactDto } from '@sahayasetu/shared';
import { useQuery } from '@tanstack/react-query';
import fallbackMythsRaw from '@/data/fallback-myths.json';
import { apiFetch } from '@/lib/api';

const mythArraySchema = mythFactSchema.array();

export function getFallbackMyths(): MythFactDto[] {
  return mythArraySchema.parse(fallbackMythsRaw);
}

export function useMythsQuery() {
  return useQuery<MythFactDto[]>({
    queryKey: ['myths'],
    queryFn: async () => {
      try {
        const json = await apiFetch<unknown>('/myths');
        const parsed = mythListResponseSchema.parse(json);
        return parsed.data.length > 0 ? parsed.data : getFallbackMyths();
      } catch {
        return getFallbackMyths();
      }
    },
    initialData: getFallbackMyths,
  });
}
