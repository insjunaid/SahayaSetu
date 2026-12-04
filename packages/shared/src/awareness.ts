import { z } from 'zod';
import { localizedTextSchema } from './helpline.js';

export const contentStatusSchema = z.enum(['DRAFT', 'PUBLISHED', 'ARCHIVED']);

export const mythFactSchema = z.object({
  id: z.string().uuid(),
  myth: localizedTextSchema,
  fact: localizedTextSchema,
  sourceUrl: z.string().nullable().optional(),
  order: z.number().int(),
  status: contentStatusSchema,
});

export type MythFactDto = z.infer<typeof mythFactSchema>;

export const mythListResponseSchema = z.object({
  data: z.array(mythFactSchema),
});

export const storySchema = z.object({
  id: z.string().uuid(),
  title: localizedTextSchema,
  bodyMd: localizedTextSchema,
  contentWarning: z.boolean(),
  reviewedBy: z.string(),
  status: contentStatusSchema,
  publishedAt: z.string().nullable().optional(),
});

export type StoryDto = z.infer<typeof storySchema>;

export const storyListResponseSchema = z.object({
  data: z.array(storySchema),
});

export const articleSchema = z.object({
  id: z.string().uuid(),
  slug: z.string().min(1),
  title: localizedTextSchema,
  bodyMd: localizedTextSchema,
  type: z.string(),
  status: contentStatusSchema,
});

export type ArticleDto = z.infer<typeof articleSchema>;

export const articleResponseSchema = z.object({
  data: articleSchema,
});

export const quoteSchema = z.object({
  id: z.string().uuid(),
  text: localizedTextSchema,
  author: z.string().nullable().optional(),
  status: contentStatusSchema,
});

export type QuoteDto = z.infer<typeof quoteSchema>;

export const quoteResponseSchema = z.object({
  data: quoteSchema,
});

export function pickDailyQuoteIndex(total: number, dateIso?: string): number {
  if (total <= 0) {
    return 0;
  }
  const iso = dateIso ?? new Date().toISOString().slice(0, 10);
  const [y, m, d] = iso.split('-').map(Number);
  const utcDays = Math.floor(Date.UTC(y ?? 2026, (m ?? 1) - 1, d ?? 1) / 86_400_000);
  return ((utcDays % total) + total) % total;
}
