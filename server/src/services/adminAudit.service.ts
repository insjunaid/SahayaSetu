import type { Prisma, PrismaClient } from '@prisma/client';
import {
  localizedTextSchema,
  type AuditLogDto,
  type LocalizedText,
  type VerificationReportDto,
  type VerificationReportInput,
} from '@sahayasetu/shared';
import { AppError } from '../utils/AppError.js';

function parseLocalizedJson(value: Prisma.JsonValue): LocalizedText {
  const parsed = localizedTextSchema.safeParse(value);
  return parsed.success ? parsed.data : { en: '' };
}

export class AdminAuditService {
  constructor(private readonly prisma: PrismaClient) {}

  async createAnonymousReport(input: VerificationReportInput): Promise<VerificationReportDto> {
    const helpline = await this.prisma.helpline.findUnique({
      where: { id: input.helplineId },
      select: { id: true, slug: true, phonePrimary: true, name: true },
    });
    if (!helpline) {
      throw new AppError(404, 'NOT_FOUND', 'Helpline not found.');
    }

    const created = await this.prisma.verificationReport.create({
      data: {
        helplineId: input.helplineId,
        reason: input.reason,
      },
    });

    return {
      id: created.id,
      helplineId: created.helplineId,
      reason: created.reason,
      createdAt: created.createdAt.toISOString(),
      helpline: {
        slug: helpline.slug,
        phonePrimary: helpline.phonePrimary,
        name: parseLocalizedJson(helpline.name),
      },
    };
  }

  async listAuditLogs(): Promise<AuditLogDto[]> {
    const rows = await this.prisma.auditLog.findMany({
      take: 100,
      orderBy: { createdAt: 'desc' },
      include: {
        admin: {
          select: { email: true },
        },
      },
    });

    return rows.map((row) => ({
      id: row.id,
      adminId: row.adminId,
      adminEmail: row.admin.email,
      action: row.action,
      entity: row.entity,
      entityId: row.entityId,
      diff: row.diff,
      createdAt: row.createdAt.toISOString(),
    }));
  }

  async listVerificationReports(): Promise<VerificationReportDto[]> {
    const rows = await this.prisma.verificationReport.findMany({
      take: 100,
      orderBy: { createdAt: 'desc' },
      include: {
        helpline: {
          select: { slug: true, phonePrimary: true, name: true },
        },
      },
    });

    return rows.map((row) => ({
      id: row.id,
      helplineId: row.helplineId,
      reason: row.reason,
      createdAt: row.createdAt.toISOString(),
      helpline: {
        slug: row.helpline.slug,
        phonePrimary: row.helpline.phonePrimary,
        name: parseLocalizedJson(row.helpline.name),
      },
    }));
  }
}
