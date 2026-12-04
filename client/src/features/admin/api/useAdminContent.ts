import {
  adminArticleListResponseSchema,
  adminArticleResponseSchema,
  adminMythResponseSchema,
  adminQuoteListResponseSchema,
  adminQuoteResponseSchema,
  adminStoryResponseSchema,
  adminTipResponseSchema,
  mythListResponseSchema,
  storyListResponseSchema,
  tipListResponseSchema,
  type AdminArticleInput,
  type AdminMythInput,
  type AdminQuoteInput,
  type AdminStoryInput,
  type AdminTipInput,
  type ArticleDto,
  type MythFactDto,
  type QuoteDto,
  type StoryDto,
  type TipDto,
} from '@sahayasetu/shared';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api';

export type ContentKind = 'myths' | 'tips' | 'stories' | 'articles' | 'quotes';

export type ContentInputMap = {
  myths: AdminMythInput;
  tips: AdminTipInput;
  stories: AdminStoryInput;
  articles: AdminArticleInput;
  quotes: AdminQuoteInput;
};

export type ContentDtoMap = {
  myths: MythFactDto;
  tips: TipDto;
  stories: StoryDto;
  articles: ArticleDto;
  quotes: QuoteDto;
};

export function useAdminContentListQuery<K extends ContentKind>(kind: K, enabled: boolean) {
  return useQuery<ContentDtoMap[K][]>({
    queryKey: ['admin', 'content', kind],
    enabled,
    queryFn: async () => {
      const json = await apiFetch<unknown>(`/admin/${kind}`);
      switch (kind) {
        case 'myths':
          return mythListResponseSchema.parse(json).data as ContentDtoMap[K][];
        case 'tips':
          return tipListResponseSchema.parse(json).data as ContentDtoMap[K][];
        case 'stories':
          return storyListResponseSchema.parse(json).data as ContentDtoMap[K][];
        case 'articles':
          return adminArticleListResponseSchema.parse(json).data as ContentDtoMap[K][];
        case 'quotes':
          return adminQuoteListResponseSchema.parse(json).data as ContentDtoMap[K][];
      }
    },
  });
}

function parseSingleContentResponse<K extends ContentKind>(
  kind: K,
  json: unknown,
): ContentDtoMap[K] {
  switch (kind) {
    case 'myths':
      return adminMythResponseSchema.parse(json).data as ContentDtoMap[K];
    case 'tips':
      return adminTipResponseSchema.parse(json).data as ContentDtoMap[K];
    case 'stories':
      return adminStoryResponseSchema.parse(json).data as ContentDtoMap[K];
    case 'articles':
      return adminArticleResponseSchema.parse(json).data as ContentDtoMap[K];
    case 'quotes':
      return adminQuoteResponseSchema.parse(json).data as ContentDtoMap[K];
  }
}

export function useCreateContentMutation<K extends ContentKind>(kind: K) {
  const queryClient = useQueryClient();
  return useMutation<ContentDtoMap[K], Error, ContentInputMap[K]>({
    mutationFn: async (input) => {
      const json = await apiFetch<unknown>(`/admin/${kind}`, {
        method: 'POST',
        body: JSON.stringify(input),
      });
      return parseSingleContentResponse(kind, json);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['admin', 'content', kind] });
    },
  });
}

export function useUpdateContentMutation<K extends ContentKind>(kind: K) {
  const queryClient = useQueryClient();
  return useMutation<ContentDtoMap[K], Error, { id: string; input: Partial<ContentInputMap[K]> }>({
    mutationFn: async ({ id, input }) => {
      const json = await apiFetch<unknown>(`/admin/${kind}/${id}`, {
        method: 'PUT',
        body: JSON.stringify(input),
      });
      return parseSingleContentResponse(kind, json);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['admin', 'content', kind] });
    },
  });
}

export function useArchiveContentMutation<K extends ContentKind>(kind: K) {
  const queryClient = useQueryClient();
  return useMutation<ContentDtoMap[K], Error, string>({
    mutationFn: async (id) => {
      const json = await apiFetch<unknown>(`/admin/${kind}/${id}`, {
        method: 'DELETE',
      });
      return parseSingleContentResponse(kind, json);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['admin', 'content', kind] });
    },
  });
}
