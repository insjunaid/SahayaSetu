import { z } from 'zod';
import {
  articleSchema,
  contentStatusSchema,
  mythFactSchema,
  quoteSchema,
  storySchema,
} from './awareness.js';
import {
  helplineCategorySchema,
  helplineSchema,
  helplineStatusSchema,
  localizedTextSchema,
} from './helpline.js';
import { tipCategorySchema, tipSchema } from './tip.js';

export const PHONE_FORMAT_REGEX = /^[0-9+\-\s]{3,20}$/;

const optionalNullableUrlSchema = z
  .union([z.string().trim().url('Please enter a valid URL (https://...)'), z.literal('')])
  .nullable()
  .optional()
  .transform((val) => (val && val.length > 0 ? val : null));

const optionalNullableEmailSchema = z
  .union([z.string().trim().email('Please enter a valid email'), z.literal('')])
  .nullable()
  .optional()
  .transform((val) => (val && val.length > 0 ? val : null));

const optionalNullablePhoneSchema = z
  .union([
    z.string().trim().regex(PHONE_FORMAT_REGEX, 'Use digits, +, -, or spaces (3-20 chars)'),
    z.literal(''),
  ])
  .nullable()
  .optional()
  .transform((val) => (val && val.length > 0 ? val : null));

const optionalNullableStringSchema = z
  .union([z.string().trim().max(120), z.literal('')])
  .nullable()
  .optional()
  .transform((val) => (val && val.length > 0 ? val : null));

export const isoDateStringSchema = z
  .string()
  .trim()
  .refine((val) => !Number.isNaN(new Date(val).getTime()), 'Please provide a valid verified date');

export const adminHelplineInputSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .regex(/^[a-z0-9-]+$/, 'Slug must use lowercase letters, numbers, and hyphens only'),
  name: localizedTextSchema,
  description: localizedTextSchema,
  phonePrimary: z
    .string()
    .trim()
    .regex(PHONE_FORMAT_REGEX, 'Phone number may contain only digits, +, -, and spaces'),
  phoneAlt: z
    .array(
      z
        .string()
        .trim()
        .regex(PHONE_FORMAT_REGEX, 'Alternate number may contain only digits, +, -, and spaces'),
    )
    .default([]),
  whatsapp: optionalNullablePhoneSchema,
  website: optionalNullableUrlSchema,
  email: optionalNullableEmailSchema,
  category: helplineCategorySchema,
  is24x7: z.boolean(),
  hoursText: optionalNullableStringSchema,
  languages: z.array(z.string().trim().min(2)).min(1, 'Select at least one language'),
  states: z.array(z.string().trim().min(2)).min(1, 'Select ALL or at least one state'),
  operatedBy: z.string().trim().min(2, 'Operator organization is required').max(180),
  sourceUrl: z.string().trim().url('An official source URL (https://...) is required'),
  lastVerifiedAt: isoDateStringSchema,
  verifiedBy: z.string().trim().min(1).max(120).optional(),
  status: helplineStatusSchema.default('NEEDS_REVIEW'),
  priority: z.coerce.number().int().min(0).max(1000).default(10),
});

export type AdminHelplineInput = z.infer<typeof adminHelplineInputSchema>;

export const adminHelplineUpdateSchema = adminHelplineInputSchema.partial();
export type AdminHelplineUpdateInput = z.infer<typeof adminHelplineUpdateSchema>;

export const adminHelplineResponseSchema = z.object({
  data: helplineSchema,
});

export const adminRoleSchema = z.enum(['ADMIN', 'EDITOR']);
export type AdminRole = z.infer<typeof adminRoleSchema>;

export const adminUserSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  role: adminRoleSchema,
  createdAt: z.string(),
});

export type AdminUserDto = z.infer<typeof adminUserSchema>;

export const adminLoginSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address.'),
  password: z.string().min(8, 'Password must be at least 8 characters.').max(128),
});

export type AdminLoginInput = z.infer<typeof adminLoginSchema>;

export const adminAuthResponseSchema = z.object({
  data: z.object({
    user: adminUserSchema,
  }),
});

export type AdminAuthResponse = z.infer<typeof adminAuthResponseSchema>;

export const adminLogoutResponseSchema = z.object({
  data: z.object({
    loggedOut: z.boolean(),
  }),
});

export type AdminLogoutResponse = z.infer<typeof adminLogoutResponseSchema>;

export const adminMythInputSchema = z.object({
  myth: localizedTextSchema,
  fact: localizedTextSchema,
  sourceUrl: optionalNullableUrlSchema,
  order: z.coerce.number().int().min(0).max(1000).default(0),
  status: contentStatusSchema.default('PUBLISHED'),
});
export const adminMythUpdateSchema = adminMythInputSchema.partial();
export const adminMythResponseSchema = z.object({ data: mythFactSchema });
export type AdminMythInput = z.infer<typeof adminMythInputSchema>;
export type AdminMythUpdateInput = z.infer<typeof adminMythUpdateSchema>;

export const adminTipInputSchema = z.object({
  category: tipCategorySchema,
  title: localizedTextSchema,
  bodyMd: localizedTextSchema,
  whenToSeekHelp: localizedTextSchema.nullable().optional(),
  order: z.coerce.number().int().min(0).max(1000).default(0),
  status: contentStatusSchema.default('PUBLISHED'),
});
export const adminTipUpdateSchema = adminTipInputSchema.partial();
export const adminTipResponseSchema = z.object({ data: tipSchema });
export type AdminTipInput = z.infer<typeof adminTipInputSchema>;
export type AdminTipUpdateInput = z.infer<typeof adminTipUpdateSchema>;

export const adminStoryInputSchema = z.object({
  title: localizedTextSchema,
  bodyMd: localizedTextSchema,
  contentWarning: z.boolean().default(false),
  reviewedBy: z.string().trim().min(2, 'Reviewer identifier is required').max(120),
  status: contentStatusSchema.default('DRAFT'),
});
export const adminStoryUpdateSchema = adminStoryInputSchema.partial();
export const adminStoryResponseSchema = z.object({ data: storySchema });
export type AdminStoryInput = z.infer<typeof adminStoryInputSchema>;
export type AdminStoryUpdateInput = z.infer<typeof adminStoryUpdateSchema>;

export const adminArticleInputSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .regex(/^[a-z0-9-]+$/, 'Slug must use lowercase letters, numbers, and hyphens only'),
  title: localizedTextSchema,
  bodyMd: localizedTextSchema,
  type: z.string().trim().min(2).max(40).default('GUIDE'),
  status: contentStatusSchema.default('PUBLISHED'),
});
export const adminArticleUpdateSchema = adminArticleInputSchema.partial();
export const adminArticleListResponseSchema = z.object({ data: z.array(articleSchema) });
export const adminArticleResponseSchema = z.object({ data: articleSchema });
export type AdminArticleInput = z.infer<typeof adminArticleInputSchema>;
export type AdminArticleUpdateInput = z.infer<typeof adminArticleUpdateSchema>;

export const adminQuoteInputSchema = z.object({
  text: localizedTextSchema,
  author: optionalNullableStringSchema,
  status: contentStatusSchema.default('PUBLISHED'),
});
export const adminQuoteUpdateSchema = adminQuoteInputSchema.partial();
export const adminQuoteListResponseSchema = z.object({ data: z.array(quoteSchema) });
export const adminQuoteResponseSchema = z.object({ data: quoteSchema });
export type AdminQuoteInput = z.infer<typeof adminQuoteInputSchema>;
export type AdminQuoteUpdateInput = z.infer<typeof adminQuoteUpdateSchema>;

export const verificationReportInputSchema = z.object({
  helplineId: z.string().uuid('Invalid helpline ID.'),
  reason: z
    .string()
    .trim()
    .min(3, 'Please describe the issue briefly (min 3 characters).')
    .max(240, 'Please keep the note under 240 characters.'),
});

export type VerificationReportInput = z.infer<typeof verificationReportInputSchema>;

export const verificationReportSchema = z.object({
  id: z.string().uuid(),
  helplineId: z.string().uuid(),
  reason: z.string(),
  createdAt: z.string(),
  helpline: z
    .object({
      slug: z.string(),
      phonePrimary: z.string(),
      name: localizedTextSchema,
    })
    .optional(),
});

export type VerificationReportDto = z.infer<typeof verificationReportSchema>;

export const verificationReportResponseSchema = z.object({
  data: verificationReportSchema,
});

export const verificationReportListResponseSchema = z.object({
  data: z.array(verificationReportSchema),
});

export const auditLogSchema = z.object({
  id: z.string().uuid(),
  adminId: z.string().uuid(),
  adminEmail: z.string().email(),
  action: z.string(),
  entity: z.string(),
  entityId: z.string(),
  diff: z.unknown(),
  createdAt: z.string(),
});

export type AuditLogDto = z.infer<typeof auditLogSchema>;

export const auditLogListResponseSchema = z.object({
  data: z.array(auditLogSchema),
});
