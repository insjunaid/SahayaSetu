import { z } from 'zod';

export const localizedTextSchema = z.object({
  en: z.string().min(1),
  hi: z.string().optional(),
  kn: z.string().optional(),
});

export type LocalizedText = z.infer<typeof localizedTextSchema>;

export const helplineCategorySchema = z.enum([
  'GENERAL',
  'STUDENT',
  'SUICIDE_PREVENTION',
  'WOMEN',
  'CHILD',
  'SUBSTANCE',
  'ELDERLY',
  'EMERGENCY',
]);

export type HelplineCategory = z.infer<typeof helplineCategorySchema>;

export const helplineStatusSchema = z.enum(['ACTIVE', 'INACTIVE', 'NEEDS_REVIEW']);

export type HelplineStatus = z.infer<typeof helplineStatusSchema>;

export const helplineSchema = z.object({
  id: z.string().uuid(),
  slug: z.string().min(1),
  name: localizedTextSchema,
  description: localizedTextSchema,
  phonePrimary: z.string().min(1),
  phoneAlt: z.array(z.string()),
  whatsapp: z.string().nullable().optional(),
  website: z.string().nullable().optional(),
  email: z.string().nullable().optional(),
  category: helplineCategorySchema,
  is24x7: z.boolean(),
  hoursText: z.string().nullable().optional(),
  languages: z.array(z.string()),
  states: z.array(z.string()),
  operatedBy: z.string(),
  sourceUrl: z.string().url(),
  lastVerifiedAt: z.string().min(1),
  verifiedBy: z.string(),
  status: helplineStatusSchema,
  priority: z.number().int(),
});

export type HelplineDto = z.infer<typeof helplineSchema>;

export const helplineFilterQuerySchema = z.object({
  state: z.string().trim().max(80).optional(),
  lang: z.string().trim().max(16).optional(),
  is247: z.enum(['true', 'false']).optional(),
  category: helplineCategorySchema.optional(),
  q: z.string().trim().max(100).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
});

export type HelplineFilterQuery = z.infer<typeof helplineFilterQuerySchema>;

export const helplineExportSnapshotSchema = z.object({
  generatedAt: z.string(),
  helplines: z.array(helplineSchema),
});

export type HelplineExportSnapshot = z.infer<typeof helplineExportSnapshotSchema>;

export const helplineListSchema = z.array(helplineSchema);

export const helplineListResponseSchema = z.object({
  data: helplineListSchema,
});

export const STALE_AFTER_DAYS = 180;

export function isHelplineStale(lastVerifiedAt: string | Date, now: Date = new Date()): boolean {
  const verifiedDate =
    typeof lastVerifiedAt === 'string' ? new Date(lastVerifiedAt) : lastVerifiedAt;
  if (Number.isNaN(verifiedDate.getTime())) {
    return true;
  }
  const diffMs = now.getTime() - verifiedDate.getTime();
  const diffDays = diffMs / (1000 * 60 * 60 * 24);
  return diffDays > STALE_AFTER_DAYS;
}

export function pickLocalizedText(text: LocalizedText, lang: string): string {
  const baseLang = lang.slice(0, 2).toLowerCase();
  if (baseLang === 'hi' && text.hi && text.hi.trim().length > 0) {
    return text.hi;
  }
  if (baseLang === 'kn' && text.kn && text.kn.trim().length > 0) {
    return text.kn;
  }
  return text.en;
}
