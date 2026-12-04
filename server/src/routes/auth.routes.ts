import type { PrismaClient } from '@prisma/client';
import { Router } from 'express';
import type { AppEnv } from '../config/env.js';
import { AuthController } from '../controllers/auth.controller.js';
import { requireAdminAuth, requireRole } from '../middleware/auth.js';
import { createAdminLoginRateLimiter, createAdminRateLimiter } from '../middleware/rateLimit.js';
import { AuthService } from '../services/auth.service.js';

export function createAuthRouter(prisma: PrismaClient, env: AppEnv): Router {
  const router = Router();
  const controller = new AuthController(new AuthService(prisma, env), env);
  const loginLimiter = createAdminLoginRateLimiter();
  const adminLimiter = createAdminRateLimiter();

  router.use('/admin', adminLimiter);
  router.post('/admin/auth/login', loginLimiter, controller.login);
  router.post('/admin/auth/logout', controller.logout);
  router.get(
    '/admin/auth/me',
    requireAdminAuth(env),
    requireRole('ADMIN', 'EDITOR'),
    controller.me,
  );

  return router;
}
