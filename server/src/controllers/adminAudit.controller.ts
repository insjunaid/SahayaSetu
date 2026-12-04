import { verificationReportInputSchema } from '@sahayasetu/shared';
import type { Request, Response } from 'express';
import type { AdminAuditService } from '../services/adminAudit.service.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export class AdminAuditController {
  constructor(private readonly service: AdminAuditService) {}

  createReport = asyncHandler(async (req: Request, res: Response) => {
    const parsed = verificationReportInputSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new AppError(
        400,
        'VALIDATION_ERROR',
        'Please provide a valid helpline ID and short issue note.',
        parsed.error.flatten(),
      );
    }

    const report = await this.service.createAnonymousReport(parsed.data);
    res.setHeader('Cache-Control', 'no-store');
    res.status(201).json({ data: report });
  });

  listAuditLogs = asyncHandler(async (_req: Request, res: Response) => {
    const logs = await this.service.listAuditLogs();
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({ data: logs });
  });

  listReports = asyncHandler(async (_req: Request, res: Response) => {
    const reports = await this.service.listVerificationReports();
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({ data: reports });
  });
}
