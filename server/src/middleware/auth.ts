import { adminRoleSchema, type AdminRole } from '@sahayasetu/shared';
import type { NextFunction, Request, RequestHandler, Response } from 'express';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import type { AppEnv } from '../config/env.js';
import { AppError } from '../utils/AppError.js';

export const ADMIN_COOKIE_NAME = 'sahayasetu_admin_token';

export interface AuthenticatedAdmin {
  id: string;
  email: string;
  role: AdminRole;
}

const tokenPayloadSchema = z.object({
  sub: z.string().uuid(),
  email: z.string().email(),
  role: adminRoleSchema,
});

export interface RequestWithAdmin extends Request {
  adminUser?: AuthenticatedAdmin;
}

function readCookieToken(req: Request): string | null {
  const cookies: unknown = req.cookies;
  if (!cookies || typeof cookies !== 'object') {
    return null;
  }
  const value = (cookies as Record<string, unknown>)[ADMIN_COOKIE_NAME];
  return typeof value === 'string' && value.length > 0 ? value : null;
}

export function requireAdminAuth(env: AppEnv): RequestHandler {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!env.JWT_SECRET) {
      next(new AppError(500, 'AUTH_CONFIG_ERROR', 'Admin authentication is not configured.'));
      return;
    }

    const token = readCookieToken(req);
    if (!token) {
      next(new AppError(401, 'UNAUTHORIZED', 'Authentication required.'));
      return;
    }

    try {
      const decoded = jwt.verify(token, env.JWT_SECRET, { algorithms: ['HS256'] });
      const parsed = tokenPayloadSchema.safeParse(decoded);
      if (!parsed.success) {
        next(new AppError(401, 'UNAUTHORIZED', 'Invalid or expired session.'));
        return;
      }

      (req as RequestWithAdmin).adminUser = {
        id: parsed.data.sub,
        email: parsed.data.email,
        role: parsed.data.role,
      };
      next();
    } catch {
      next(new AppError(401, 'UNAUTHORIZED', 'Invalid or expired session.'));
    }
  };
}

export function requireRole(...allowedRoles: AdminRole[]): RequestHandler {
  return (req: Request, _res: Response, next: NextFunction) => {
    const adminUser = (req as RequestWithAdmin).adminUser;
    if (!adminUser) {
      next(new AppError(401, 'UNAUTHORIZED', 'Authentication required.'));
      return;
    }
    if (!allowedRoles.includes(adminUser.role)) {
      next(new AppError(403, 'FORBIDDEN', 'You do not have permission to perform this action.'));
      return;
    }
    next();
  };
}
