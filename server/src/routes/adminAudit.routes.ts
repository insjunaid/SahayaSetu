import type { PrismaClient } from '@prisma/client';
import { Router } from 'express';
import type { AppEnv } from '../config/env.js';
import { AdminAuditController } from '../controllers/adminAudit.controller.js';
import { requireAdminAuth, requireRole } from '../middleware/auth.js';
import { AdminAuditService } from '../services/adminAudit.service.js';

export function createAdminAuditRouter(prisma: PrismaClient, env: AppEnv): Router {
  const router = Router();
  const controller = new AdminAuditController(new AdminAuditService(prisma));
  const auth = requireAdminAuth(env);
  const editorOrAdmin = requireRole('ADMIN', 'EDITOR');

  // Public anonymous verification flag endpoint (stores no IP or PII).
  router.post('/reports', controller.createReport);

  // Admin audit logs and verification reports.
  router.get('/admin/audit-logs', auth, editorOrAdmin, controller.listAuditLogs);
  router.get('/admin/reports', auth, editorOrAdmin, controller.listReports);

  return router;
}
