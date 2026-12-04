import { storyListResponseSchema, storySchema, type StoryDto } from '@sahayasetu/shared';
import { useQuery } from '@tanstack/react-query';
import fallbackStoriesRaw from '@/data/fallback-stories.json';
import { apiFetch } from '@/lib/api';

const storyArraySchema = storySchema.array();

export function getFallbackStories(): StoryDto[] {
  return storyArraySchema.parse(fallbackStoriesRaw);
}

export function useStoriesQuery() {
  return useQuery<StoryDto[]>({
    queryKey: ['stories'],
    queryFn: async () => {
      try {
        const json = await apiFetch<unknown>('/stories');
        const parsed = storyListResponseSchema.parse(json);
        return parsed.data.length > 0 ? parsed.data : getFallbackStories();
      } catch {
        return getFallbackStories();
      }
    },
    initialData: getFallbackStories,
  });
}
