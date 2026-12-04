import type { PrismaClient } from '@prisma/client';
import { Router } from 'express';
import { HelplineController } from '../controllers/helpline.controller.js';
import { HelplineService } from '../services/helpline.service.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export function createHelplineRouter(prisma: PrismaClient): Router {
  const router = Router();
  const service = new HelplineService(prisma);
  const controller = new HelplineController(service);

  router.get('/helplines', asyncHandler(controller.list));
  // Register /helplines/export before /helplines/:slug so "export" is never captured as a slug.
  router.get('/helplines/export', asyncHandler(controller.exportSnapshot));
  router.get('/helplines/:slug', asyncHandler(controller.getBySlug));

  return router;
}
