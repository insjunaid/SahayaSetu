import type { PrismaClient } from '@prisma/client';
import { Router, type RequestHandler } from 'express';
import type { AppEnv } from '../config/env.js';
import { AdminContentController } from '../controllers/adminContent.controller.js';
import { requireAdminAuth, requireRole } from '../middleware/auth.js';
import { AdminContentService } from '../services/adminContent.service.js';

function registerCrudRoutes(
  router: Router,
  basePath: string,
  auth: RequestHandler,
  roleCheck: RequestHandler,
  handlers: {
    list: RequestHandler;
    create: RequestHandler;
    update: RequestHandler;
    archive: RequestHandler;
  },
): void {
  router.get(basePath, auth, roleCheck, handlers.list);
  router.post(basePath, auth, roleCheck, handlers.create);
  router.put(`${basePath}/:id`, auth, roleCheck, handlers.update);
  router.patch(`${basePath}/:id`, auth, roleCheck, handlers.update);
  router.delete(`${basePath}/:id`, auth, roleCheck, handlers.archive);
}

export function createAdminContentRouter(prisma: PrismaClient, env: AppEnv): Router {
  const router = Router();
  const controller = new AdminContentController(new AdminContentService(prisma));
  const auth = requireAdminAuth(env);
  const editorOrAdmin = requireRole('ADMIN', 'EDITOR');

  registerCrudRoutes(router, '/admin/myths', auth, editorOrAdmin, controller.myths);
  registerCrudRoutes(router, '/admin/tips', auth, editorOrAdmin, controller.tips);
  registerCrudRoutes(router, '/admin/stories', auth, editorOrAdmin, controller.stories);
  registerCrudRoutes(router, '/admin/articles', auth, editorOrAdmin, controller.articles);
  registerCrudRoutes(router, '/admin/quotes', auth, editorOrAdmin, controller.quotes);

  return router;
}
