import type { PrismaClient } from '@prisma/client';
import { Router } from 'express';
import { AwarenessController } from '../controllers/awareness.controller.js';
import { AwarenessService } from '../services/awareness.service.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export function createAwarenessRouter(prisma: PrismaClient): Router {
  const router = Router();
  const service = new AwarenessService(prisma);
  const controller = new AwarenessController(service);

  router.get('/myths', asyncHandler(controller.listMyths));
  router.get('/stories', asyncHandler(controller.listStories));
  router.get('/articles/:slug', asyncHandler(controller.getArticleBySlug));
  router.get('/quotes/daily', asyncHandler(controller.getDailyQuote));

  return router;
}
