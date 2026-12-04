import { tipListResponseSchema, tipSchema, type TipDto } from '@sahayasetu/shared';
import { useQuery } from '@tanstack/react-query';
import fallbackTipsRaw from '@/data/fallback-tips.json';
import { apiFetch } from '@/lib/api';

const tipArraySchema = tipSchema.array();

export function getFallbackTips(): TipDto[] {
  return tipArraySchema.parse(fallbackTipsRaw);
}

export function useTipsQuery() {
  return useQuery<TipDto[]>({
    queryKey: ['tips'],
    queryFn: async () => {
      try {
        const json = await apiFetch<unknown>('/tips');
        const parsed = tipListResponseSchema.parse(json);
        return parsed.data.length > 0 ? parsed.data : getFallbackTips();
      } catch {
        return getFallbackTips();
      }
    },
    initialData: getFallbackTips,
  });
}
