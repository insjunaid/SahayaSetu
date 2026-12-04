import { z } from 'zod';

/** Official platform name for the SahayaSetu mental health helpline directory website. */
export const APP_NAME = 'SahayaSetu';

/** National emergency number in India, always visible on every screen. */
export const EMERGENCY_NUMBER = '112';

/** National 24/7 Tele-MANAS mental health helpline number in India. */
export const TELE_MANAS_NUMBER = '14416';

export const apiErrorSchema = z.object({
  error: z.object({
    code: z.string(),
    message: z.string(),
    details: z.unknown().optional(),
  }),
});

export type ApiError = z.infer<typeof apiErrorSchema>;

export * from './admin.js';
export * from './awareness.js';
export * from './helpline.js';
export * from './tip.js';
