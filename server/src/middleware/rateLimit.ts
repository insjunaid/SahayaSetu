import type { Request, Response } from 'express';
import rateLimit from 'express-rate-limit';

function createRateLimitHandler(message: string) {
  return (_req: Request, res: Response) => {
    res.status(429).json({
      error: {
        code: 'RATE_LIMITED',
        message,
      },
    });
  };
}

export function createPublicRateLimiter() {
  return rateLimit({
    windowMs: 60 * 1000,
    limit: 120,
    standardHeaders: true,
    legacyHeaders: false,
    handler: createRateLimitHandler('Too many requests. Please pause a moment and try again.'),
  });
}

export function createAdminLoginRateLimiter() {
  return rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: true,
    legacyHeaders: false,
    handler: createRateLimitHandler(
      'Too many sign-in attempts. Please wait 15 minutes before trying again.',
    ),
  });
}

export function createAdminRateLimiter() {
  return rateLimit({
    windowMs: 60 * 1000,
    limit: 60,
    standardHeaders: true,
    legacyHeaders: false,
    handler: createRateLimitHandler(
      'Too many admin requests. Please pause a moment and try again.',
    ),
  });
}
