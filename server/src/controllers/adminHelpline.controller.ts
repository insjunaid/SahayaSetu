import { adminHelplineInputSchema, adminHelplineUpdateSchema } from '@sahayasetu/shared';
import type { Request, Response } from 'express';
import { z } from 'zod';
import type { RequestWithAdmin } from '../middleware/auth.js';
import type { AdminHelplineService } from '../services/adminHelpline.service.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const uuidParamSchema = z.string().uuid('Invalid helpline ID.');

function readAdminOrThrow(req: Request) {
  const adminUser = (req as RequestWithAdmin).adminUser;
  if (!adminUser) {
    throw new AppError(401, 'UNAUTHORIZED', 'Authentication required.');
  }
  return adminUser;
}

function readIdOrThrow(req: Request): string {
  const parsed = uuidParamSchema.safeParse(req.params.id);
  if (!parsed.success) {
    throw new AppError(400, 'VALIDATION_ERROR', 'Invalid helpline ID.');
  }
  return parsed.data;
}

export class AdminHelplineController {
  constructor(private readonly service: AdminHelplineService) {}

  listAll = asyncHandler(async (_req: Request, res: Response) => {
    const helplines = await this.service.listAll();
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({ data: helplines });
  });

  listStale = asyncHandler(async (_req: Request, res: Response) => {
    const stale = await this.service.listStale();
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({ data: stale });
  });

  create = asyncHandler(async (req: Request, res: Response) => {
    const admin = readAdminOrThrow(req);
    const parsed = adminHelplineInputSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new AppError(
        400,
        'VALIDATION_ERROR',
        'Please review helpline fields and verification source URL.',
        parsed.error.flatten(),
      );
    }
    const created = await this.service.create(parsed.data, admin);
    res.setHeader('Cache-Control', 'no-store');
    res.status(201).json({ data: created });
  });

  update = asyncHandler(async (req: Request, res: Response) => {
    const admin = readAdminOrThrow(req);
    const id = readIdOrThrow(req);
    const parsed = adminHelplineUpdateSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new AppError(
        400,
        'VALIDATION_ERROR',
        'Please review helpline fields and verification source URL.',
        parsed.error.flatten(),
      );
    }
    const updated = await this.service.update(id, parsed.data, admin);
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({ data: updated });
  });

  verifyToday = asyncHandler(async (req: Request, res: Response) => {
    const admin = readAdminOrThrow(req);
    const id = readIdOrThrow(req);
    const verified = await this.service.verifyToday(id, admin);
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({ data: verified });
  });

  deactivate = asyncHandler(async (req: Request, res: Response) => {
    const admin = readAdminOrThrow(req);
    const id = readIdOrThrow(req);
    const deactivated = await this.service.deactivate(id, admin);
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({ data: deactivated });
  });
}
