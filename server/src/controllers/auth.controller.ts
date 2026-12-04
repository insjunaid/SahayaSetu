import { adminLoginSchema } from '@sahayasetu/shared';
import type { CookieOptions, Request, Response } from 'express';
import type { AppEnv } from '../config/env.js';
import { ADMIN_COOKIE_NAME, type RequestWithAdmin } from '../middleware/auth.js';
import { type AuthService, SESSION_TTL_MS } from '../services/auth.service.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

function getAdminCookieOptions(env: AppEnv): CookieOptions {
  return {
    httpOnly: true,
    sameSite: 'lax',
    secure: env.NODE_ENV === 'production',
    path: '/',
  };
}

export class AuthController {
  constructor(
    private readonly service: AuthService,
    private readonly env: AppEnv,
  ) {}

  login = asyncHandler(async (req: Request, res: Response) => {
    const parsed = adminLoginSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new AppError(
        400,
        'VALIDATION_ERROR',
        'Please enter a valid email address and password.',
        parsed.error.flatten(),
      );
    }

    const { user, token } = await this.service.login(parsed.data.email, parsed.data.password);
    res.cookie(ADMIN_COOKIE_NAME, token, {
      ...getAdminCookieOptions(this.env),
      maxAge: SESSION_TTL_MS,
    });
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({ data: { user } });
  });

  logout = asyncHandler(async (_req: Request, res: Response) => {
    res.clearCookie(ADMIN_COOKIE_NAME, getAdminCookieOptions(this.env));
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({ data: { loggedOut: true } });
    await Promise.resolve();
  });

  me = asyncHandler(async (req: Request, res: Response) => {
    const adminUser = (req as RequestWithAdmin).adminUser;
    if (!adminUser) {
      throw new AppError(401, 'UNAUTHORIZED', 'Authentication required.');
    }

    const user = await this.service.getMe(adminUser.id);
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({ data: { user } });
  });
}
