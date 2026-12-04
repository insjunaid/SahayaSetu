import { Prisma, type PrismaClient } from '@prisma/client';
import type {
  AdminArticleInput,
  AdminArticleUpdateInput,
  AdminMythInput,
  AdminMythUpdateInput,
  AdminQuoteInput,
  AdminQuoteUpdateInput,
  AdminStoryInput,
  AdminStoryUpdateInput,
  AdminTipInput,
  AdminTipUpdateInput,
  ArticleDto,
  LocalizedText,
  MythFactDto,
  QuoteDto,
  StoryDto,
  TipDto,
} from '@sahayasetu/shared';
import type { AuthenticatedAdmin } from '../middleware/auth.js';
import { AppError } from '../utils/AppError.js';
import { recordAuditLog } from './audit.service.js';
import {
  serializeArticle,
  serializeMyth,
  serializeQuote,
  serializeStory,
} from './awareness.service.js';
import { serializeTip } from './tip.service.js';

function toLocalizedJson(text: LocalizedText): Prisma.InputJsonObject {
  return {
    en: text.en,
    ...(text.hi !== undefined ? { hi: text.hi } : {}),
    ...(text.kn !== undefined ? { kn: text.kn } : {}),
  };
}

export class AdminContentService {
  constructor(private readonly prisma: PrismaClient) {}

  // Myths
  async listMyths(): Promise<MythFactDto[]> {
    const rows = await this.prisma.mythFact.findMany({
      orderBy: [{ order: 'asc' }, { createdAt: 'asc' }],
    });
    return rows.map(serializeMyth);
  }

  async createMyth(input: AdminMythInput, admin: AuthenticatedAdmin): Promise<MythFactDto> {
    const created = await this.prisma.mythFact.create({
      data: {
        myth: toLocalizedJson(input.myth),
        fact: toLocalizedJson(input.fact),
        sourceUrl: input.sourceUrl ?? null,
        order: input.order,
        status: input.status,
      },
    });
    const dto = serializeMyth(created);
    await recordAuditLog(this.prisma, {
      adminId: admin.id,
      action: 'CREATE',
      entity: 'MythFact',
      entityId: created.id,
      diff: { after: dto },
    });
    return dto;
  }

  async updateMyth(
    id: string,
    input: AdminMythUpdateInput,
    admin: AuthenticatedAdmin,
  ): Promise<MythFactDto> {
    const existing = await this.prisma.mythFact.findUnique({ where: { id } });
    if (!existing) throw new AppError(404, 'NOT_FOUND', 'Myth entry not found.');

    const before = serializeMyth(existing);
    const updated = await this.prisma.mythFact.update({
      where: { id },
      data: {
        ...(input.myth !== undefined ? { myth: toLocalizedJson(input.myth) } : {}),
        ...(input.fact !== undefined ? { fact: toLocalizedJson(input.fact) } : {}),
        ...(input.sourceUrl !== undefined ? { sourceUrl: input.sourceUrl } : {}),
        ...(input.order !== undefined ? { order: input.order } : {}),
        ...(input.status !== undefined ? { status: input.status } : {}),
      },
    });
    const after = serializeMyth(updated);
    await recordAuditLog(this.prisma, {
      adminId: admin.id,
      action: input.status === 'PUBLISHED' && before.status !== 'PUBLISHED' ? 'PUBLISH' : 'UPDATE',
      entity: 'MythFact',
      entityId: updated.id,
      diff: { before, after },
    });
    return after;
  }

  async archiveMyth(id: string, admin: AuthenticatedAdmin): Promise<MythFactDto> {
    return this.updateMyth(id, { status: 'ARCHIVED' }, admin);
  }

  // Tips
  async listTips(): Promise<TipDto[]> {
    const rows = await this.prisma.tip.findMany({
      orderBy: [{ order: 'asc' }, { createdAt: 'asc' }],
    });
    return rows.map(serializeTip);
  }

  async createTip(input: AdminTipInput, admin: AuthenticatedAdmin): Promise<TipDto> {
    const created = await this.prisma.tip.create({
      data: {
        category: input.category,
        title: toLocalizedJson(input.title),
        bodyMd: toLocalizedJson(input.bodyMd),
        ...(input.whenToSeekHelp ? { whenToSeekHelp: toLocalizedJson(input.whenToSeekHelp) } : {}),
        order: input.order,
        status: input.status,
      },
    });
    const dto = serializeTip(created);
    await recordAuditLog(this.prisma, {
      adminId: admin.id,
      action: 'CREATE',
      entity: 'Tip',
      entityId: created.id,
      diff: { after: dto },
    });
    return dto;
  }

  async updateTip(
    id: string,
    input: AdminTipUpdateInput,
    admin: AuthenticatedAdmin,
  ): Promise<TipDto> {
    const existing = await this.prisma.tip.findUnique({ where: { id } });
    if (!existing) throw new AppError(404, 'NOT_FOUND', 'Tip entry not found.');

    const before = serializeTip(existing);
    const updated = await this.prisma.tip.update({
      where: { id },
      data: {
        ...(input.category !== undefined ? { category: input.category } : {}),
        ...(input.title !== undefined ? { title: toLocalizedJson(input.title) } : {}),
        ...(input.bodyMd !== undefined ? { bodyMd: toLocalizedJson(input.bodyMd) } : {}),
        ...(input.whenToSeekHelp !== undefined
          ? {
              whenToSeekHelp: input.whenToSeekHelp
                ? toLocalizedJson(input.whenToSeekHelp)
                : Prisma.DbNull,
            }
          : {}),
        ...(input.order !== undefined ? { order: input.order } : {}),
        ...(input.status !== undefined ? { status: input.status } : {}),
      },
    });
    const after = serializeTip(updated);
    await recordAuditLog(this.prisma, {
      adminId: admin.id,
      action: input.status === 'PUBLISHED' && before.status !== 'PUBLISHED' ? 'PUBLISH' : 'UPDATE',
      entity: 'Tip',
      entityId: updated.id,
      diff: { before, after },
    });
    return after;
  }

  async archiveTip(id: string, admin: AuthenticatedAdmin): Promise<TipDto> {
    return this.updateTip(id, { status: 'ARCHIVED' }, admin);
  }

  // Stories
  async listStories(): Promise<StoryDto[]> {
    const rows = await this.prisma.story.findMany({
      orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }],
    });
    return rows.map(serializeStory);
  }

  async createStory(input: AdminStoryInput, admin: AuthenticatedAdmin): Promise<StoryDto> {
    const publishedAt = input.status === 'PUBLISHED' ? new Date() : null;
    const created = await this.prisma.story.create({
      data: {
        title: toLocalizedJson(input.title),
        bodyMd: toLocalizedJson(input.bodyMd),
        contentWarning: input.contentWarning,
        reviewedBy: input.reviewedBy,
        status: input.status,
        publishedAt,
      },
    });
    const dto = serializeStory(created);
    await recordAuditLog(this.prisma, {
      adminId: admin.id,
      action: 'CREATE',
      entity: 'Story',
      entityId: created.id,
      diff: { after: dto },
    });
    return dto;
  }

  async updateStory(
    id: string,
    input: AdminStoryUpdateInput,
    admin: AuthenticatedAdmin,
  ): Promise<StoryDto> {
    const existing = await this.prisma.story.findUnique({ where: { id } });
    if (!existing) throw new AppError(404, 'NOT_FOUND', 'Story not found.');

    const before = serializeStory(existing);
    const becomingPublished = input.status === 'PUBLISHED' && !existing.publishedAt;
    const updated = await this.prisma.story.update({
      where: { id },
      data: {
        ...(input.title !== undefined ? { title: toLocalizedJson(input.title) } : {}),
        ...(input.bodyMd !== undefined ? { bodyMd: toLocalizedJson(input.bodyMd) } : {}),
        ...(input.contentWarning !== undefined ? { contentWarning: input.contentWarning } : {}),
        ...(input.reviewedBy !== undefined ? { reviewedBy: input.reviewedBy } : {}),
        ...(input.status !== undefined ? { status: input.status } : {}),
        ...(becomingPublished ? { publishedAt: new Date() } : {}),
      },
    });
    const after = serializeStory(updated);
    await recordAuditLog(this.prisma, {
      adminId: admin.id,
      action: input.status === 'PUBLISHED' && before.status !== 'PUBLISHED' ? 'PUBLISH' : 'UPDATE',
      entity: 'Story',
      entityId: updated.id,
      diff: { before, after },
    });
    return after;
  }

  async archiveStory(id: string, admin: AuthenticatedAdmin): Promise<StoryDto> {
    return this.updateStory(id, { status: 'ARCHIVED' }, admin);
  }

  // Articles
  async listArticles(): Promise<ArticleDto[]> {
    const rows = await this.prisma.article.findMany({
      orderBy: [{ createdAt: 'asc' }],
    });
    return rows.map(serializeArticle);
  }

  async createArticle(input: AdminArticleInput, admin: AuthenticatedAdmin): Promise<ArticleDto> {
    const existing = await this.prisma.article.findUnique({ where: { slug: input.slug } });
    if (existing) {
      throw new AppError(409, 'SLUG_EXISTS', `Article slug "${input.slug}" already exists.`);
    }
    const created = await this.prisma.article.create({
      data: {
        slug: input.slug,
        title: toLocalizedJson(input.title),
        bodyMd: toLocalizedJson(input.bodyMd),
        type: input.type,
        status: input.status,
      },
    });
    const dto = serializeArticle(created);
    await recordAuditLog(this.prisma, {
      adminId: admin.id,
      action: 'CREATE',
      entity: 'Article',
      entityId: created.id,
      diff: { after: dto },
    });
    return dto;
  }

  async updateArticle(
    id: string,
    input: AdminArticleUpdateInput,
    admin: AuthenticatedAdmin,
  ): Promise<ArticleDto> {
    const existing = await this.prisma.article.findUnique({ where: { id } });
    if (!existing) throw new AppError(404, 'NOT_FOUND', 'Article not found.');

    if (input.slug && input.slug !== existing.slug) {
      const collision = await this.prisma.article.findUnique({ where: { slug: input.slug } });
      if (collision) {
        throw new AppError(409, 'SLUG_EXISTS', `Article slug "${input.slug}" already exists.`);
      }
    }

    const before = serializeArticle(existing);
    const updated = await this.prisma.article.update({
      where: { id },
      data: {
        ...(input.slug !== undefined ? { slug: input.slug } : {}),
        ...(input.title !== undefined ? { title: toLocalizedJson(input.title) } : {}),
        ...(input.bodyMd !== undefined ? { bodyMd: toLocalizedJson(input.bodyMd) } : {}),
        ...(input.type !== undefined ? { type: input.type } : {}),
        ...(input.status !== undefined ? { status: input.status } : {}),
      },
    });
    const after = serializeArticle(updated);
    await recordAuditLog(this.prisma, {
      adminId: admin.id,
      action: input.status === 'PUBLISHED' && before.status !== 'PUBLISHED' ? 'PUBLISH' : 'UPDATE',
      entity: 'Article',
      entityId: updated.id,
      diff: { before, after },
    });
    return after;
  }

  async archiveArticle(id: string, admin: AuthenticatedAdmin): Promise<ArticleDto> {
    return this.updateArticle(id, { status: 'ARCHIVED' }, admin);
  }

  // Quotes
  async listQuotes(): Promise<QuoteDto[]> {
    const rows = await this.prisma.quote.findMany({
      orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
    });
    return rows.map(serializeQuote);
  }

  async createQuote(input: AdminQuoteInput, admin: AuthenticatedAdmin): Promise<QuoteDto> {
    const created = await this.prisma.quote.create({
      data: {
        text: toLocalizedJson(input.text),
        author: input.author ?? null,
        status: input.status,
      },
    });
    const dto = serializeQuote(created);
    await recordAuditLog(this.prisma, {
      adminId: admin.id,
      action: 'CREATE',
      entity: 'Quote',
      entityId: created.id,
      diff: { after: dto },
    });
    return dto;
  }

  async updateQuote(
    id: string,
    input: AdminQuoteUpdateInput,
    admin: AuthenticatedAdmin,
  ): Promise<QuoteDto> {
    const existing = await this.prisma.quote.findUnique({ where: { id } });
    if (!existing) throw new AppError(404, 'NOT_FOUND', 'Quote not found.');

    const before = serializeQuote(existing);
    const updated = await this.prisma.quote.update({
      where: { id },
      data: {
        ...(input.text !== undefined ? { text: toLocalizedJson(input.text) } : {}),
        ...(input.author !== undefined ? { author: input.author } : {}),
        ...(input.status !== undefined ? { status: input.status } : {}),
      },
    });
    const after = serializeQuote(updated);
    await recordAuditLog(this.prisma, {
      adminId: admin.id,
      action: input.status === 'PUBLISHED' && before.status !== 'PUBLISHED' ? 'PUBLISH' : 'UPDATE',
      entity: 'Quote',
      entityId: updated.id,
      diff: { before, after },
    });
    return after;
  }

  async archiveQuote(id: string, admin: AuthenticatedAdmin): Promise<QuoteDto> {
    return this.updateQuote(id, { status: 'ARCHIVED' }, admin);
  }
}
