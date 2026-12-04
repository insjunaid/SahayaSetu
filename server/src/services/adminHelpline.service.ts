import type { Prisma, PrismaClient } from '@prisma/client';
import {
  STALE_AFTER_DAYS,
  type AdminHelplineInput,
  type AdminHelplineUpdateInput,
  type HelplineDto,
  type LocalizedText,
} from '@sahayasetu/shared';
import type { AuthenticatedAdmin } from '../middleware/auth.js';
import { AppError } from '../utils/AppError.js';
import { recordAuditLog } from './audit.service.js';
import { serializeHelpline } from './helpline.service.js';

function toLocalizedJson(text: LocalizedText): Prisma.InputJsonObject {
  return {
    en: text.en,
    ...(text.hi !== undefined ? { hi: text.hi } : {}),
    ...(text.kn !== undefined ? { kn: text.kn } : {}),
  };
}

export class AdminHelplineService {
  constructor(private readonly prisma: PrismaClient) {}

  async listAll(): Promise<HelplineDto[]> {
    const rows = await this.prisma.helpline.findMany({
      orderBy: [{ priority: 'asc' }, { slug: 'asc' }],
    });
    return rows.map(serializeHelpline);
  }

  async listStale(now: Date = new Date()): Promise<HelplineDto[]> {
    const cutoff = new Date(now.getTime() - STALE_AFTER_DAYS * 24 * 60 * 60 * 1000);
    const rows = await this.prisma.helpline.findMany({
      where: {
        status: { not: 'INACTIVE' },
        lastVerifiedAt: { lt: cutoff },
      },
      orderBy: [{ lastVerifiedAt: 'asc' }, { priority: 'asc' }],
    });
    return rows.map(serializeHelpline);
  }

  async create(input: AdminHelplineInput, admin: AuthenticatedAdmin): Promise<HelplineDto> {
    const existing = await this.prisma.helpline.findUnique({ where: { slug: input.slug } });
    if (existing) {
      throw new AppError(409, 'SLUG_EXISTS', `Helpline slug "${input.slug}" already exists.`);
    }

    const verifiedDate = new Date(input.lastVerifiedAt);
    const created = await this.prisma.helpline.create({
      data: {
        slug: input.slug,
        name: toLocalizedJson(input.name),
        description: toLocalizedJson(input.description),
        phonePrimary: input.phonePrimary,
        phoneAlt: input.phoneAlt,
        whatsapp: input.whatsapp ?? null,
        website: input.website ?? null,
        email: input.email ?? null,
        category: input.category,
        is24x7: input.is24x7,
        hoursText: input.hoursText ?? null,
        languages: input.languages,
        states: input.states,
        operatedBy: input.operatedBy,
        sourceUrl: input.sourceUrl,
        lastVerifiedAt: verifiedDate,
        verifiedBy: input.verifiedBy ?? admin.email,
        status: input.status,
        priority: input.priority,
      },
    });

    const serialized = serializeHelpline(created);
    await recordAuditLog(this.prisma, {
      adminId: admin.id,
      action: 'CREATE',
      entity: 'Helpline',
      entityId: created.id,
      diff: { after: serialized },
    });

    return serialized;
  }

  async update(
    id: string,
    input: AdminHelplineUpdateInput,
    admin: AuthenticatedAdmin,
  ): Promise<HelplineDto> {
    const existing = await this.prisma.helpline.findUnique({ where: { id } });
    if (!existing) {
      throw new AppError(404, 'NOT_FOUND', 'Helpline not found.');
    }

    if (input.slug && input.slug !== existing.slug) {
      const collision = await this.prisma.helpline.findUnique({ where: { slug: input.slug } });
      if (collision) {
        throw new AppError(409, 'SLUG_EXISTS', `Helpline slug "${input.slug}" already exists.`);
      }
    }

    const before = serializeHelpline(existing);
    const nextSourceUrl = input.sourceUrl ?? existing.sourceUrl;
    const nextVerifiedAt = input.lastVerifiedAt
      ? new Date(input.lastVerifiedAt)
      : existing.lastVerifiedAt;
    const nextStatus = input.status ?? existing.status;

    if (nextStatus === 'ACTIVE' && (!nextSourceUrl || Number.isNaN(nextVerifiedAt.getTime()))) {
      throw new AppError(
        400,
        'VERIFICATION_REQUIRED',
        'An ACTIVE helpline requires both sourceUrl and lastVerifiedAt.',
      );
    }

    const data: Prisma.HelplineUpdateInput = {};
    if (input.slug !== undefined) data.slug = input.slug;
    if (input.name !== undefined) data.name = toLocalizedJson(input.name);
    if (input.description !== undefined) data.description = toLocalizedJson(input.description);
    if (input.phonePrimary !== undefined) data.phonePrimary = input.phonePrimary;
    if (input.phoneAlt !== undefined) data.phoneAlt = input.phoneAlt;
    if (input.whatsapp !== undefined) data.whatsapp = input.whatsapp;
    if (input.website !== undefined) data.website = input.website;
    if (input.email !== undefined) data.email = input.email;
    if (input.category !== undefined) data.category = input.category;
    if (input.is24x7 !== undefined) data.is24x7 = input.is24x7;
    if (input.hoursText !== undefined) data.hoursText = input.hoursText;
    if (input.languages !== undefined) data.languages = input.languages;
    if (input.states !== undefined) data.states = input.states;
    if (input.operatedBy !== undefined) data.operatedBy = input.operatedBy;
    if (input.sourceUrl !== undefined) data.sourceUrl = input.sourceUrl;
    if (input.lastVerifiedAt !== undefined) data.lastVerifiedAt = nextVerifiedAt;
    if (input.verifiedBy !== undefined) data.verifiedBy = input.verifiedBy;
    if (input.status !== undefined) data.status = input.status;
    if (input.priority !== undefined) data.priority = input.priority;

    const updated = await this.prisma.helpline.update({
      where: { id },
      data,
    });

    const after = serializeHelpline(updated);
    await recordAuditLog(this.prisma, {
      adminId: admin.id,
      action: 'UPDATE',
      entity: 'Helpline',
      entityId: updated.id,
      diff: { before, after },
    });

    return after;
  }

  async verifyToday(
    id: string,
    admin: AuthenticatedAdmin,
    now: Date = new Date(),
  ): Promise<HelplineDto> {
    const existing = await this.prisma.helpline.findUnique({ where: { id } });
    if (!existing) {
      throw new AppError(404, 'NOT_FOUND', 'Helpline not found.');
    }
    if (!existing.sourceUrl) {
      throw new AppError(
        400,
        'VERIFICATION_REQUIRED',
        'Cannot mark a helpline verified without an official source URL.',
      );
    }

    const before = serializeHelpline(existing);
    const updated = await this.prisma.helpline.update({
      where: { id },
      data: {
        lastVerifiedAt: now,
        verifiedBy: admin.email,
        status: existing.status === 'NEEDS_REVIEW' ? 'ACTIVE' : existing.status,
      },
    });

    const after = serializeHelpline(updated);
    await recordAuditLog(this.prisma, {
      adminId: admin.id,
      action: 'VERIFY',
      entity: 'Helpline',
      entityId: updated.id,
      diff: { before, after },
    });

    return after;
  }

  async deactivate(id: string, admin: AuthenticatedAdmin): Promise<HelplineDto> {
    const existing = await this.prisma.helpline.findUnique({ where: { id } });
    if (!existing) {
      throw new AppError(404, 'NOT_FOUND', 'Helpline not found.');
    }

    const before = serializeHelpline(existing);
    const updated = await this.prisma.helpline.update({
      where: { id },
      data: { status: 'INACTIVE' },
    });

    const after = serializeHelpline(updated);
    await recordAuditLog(this.prisma, {
      adminId: admin.id,
      action: 'DEACTIVATE',
      entity: 'Helpline',
      entityId: updated.id,
      diff: { before, after },
    });

    return after;
  }
}
