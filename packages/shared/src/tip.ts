import { z } from 'zod';
import { localizedTextSchema } from './helpline.js';

export const tipCategorySchema = z.enum([
  'EXAM_STRESS',
  'SLEEP',
  'ANXIETY',
  'LONELINESS',
  'GENERAL',
]);

export type TipCategory = z.infer<typeof tipCategorySchema>;

export const tipSchema = z.object({
  id: z.string().uuid(),
  category: tipCategorySchema,
  title: localizedTextSchema,
  bodyMd: localizedTextSchema,
  whenToSeekHelp: localizedTextSchema.nullable().optional(),
  order: z.number().int(),
  status: z.enum(['DRAFT', 'PUBLISHED', 'ARCHIVED']),
});

export type TipDto = z.infer<typeof tipSchema>;

export const tipQuerySchema = z.object({
  category: tipCategorySchema.optional(),
});

export const tipListResponseSchema = z.object({
  data: z.array(tipSchema),
});
