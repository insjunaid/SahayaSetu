import type { PrismaClient } from '@prisma/client';
import { Router } from 'express';
import { TipController } from '../controllers/tip.controller.js';
import { TipService } from '../services/tip.service.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export function createTipRouter(prisma: PrismaClient): Router {
  const router = Router();
  const service = new TipService(prisma);
  const controller = new TipController(service);

  router.get('/tips', asyncHandler(controller.list));

  return router;
}
