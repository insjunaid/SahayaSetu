import type { PrismaClient } from '@prisma/client';
import { Router } from 'express';
import type { AppEnv } from '../config/env.js';
import { AdminHelplineController } from '../controllers/adminHelpline.controller.js';
import { requireAdminAuth, requireRole } from '../middleware/auth.js';
import { AdminHelplineService } from '../services/adminHelpline.service.js';

export function createAdminHelplineRouter(prisma: PrismaClient, env: AppEnv): Router {
  const router = Router();
  const controller = new AdminHelplineController(new AdminHelplineService(prisma));
  const auth = requireAdminAuth(env);
  const editorOrAdmin = requireRole('ADMIN', 'EDITOR');

  router.get('/admin/helplines', auth, editorOrAdmin, controller.listAll);
  router.get('/admin/helplines/stale', auth, editorOrAdmin, controller.listStale);
  router.post('/admin/helplines', auth, editorOrAdmin, controller.create);
  router.put('/admin/helplines/:id', auth, editorOrAdmin, controller.update);
  router.patch('/admin/helplines/:id', auth, editorOrAdmin, controller.update);
  router.post('/admin/helplines/:id/verify', auth, editorOrAdmin, controller.verifyToday);
  router.delete('/admin/helplines/:id', auth, editorOrAdmin, controller.deactivate);

  return router;
}
