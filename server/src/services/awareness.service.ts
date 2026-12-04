import type { Article, MythFact, Prisma, PrismaClient, Quote, Story } from '@prisma/client';
import {
  localizedTextSchema,
  pickDailyQuoteIndex,
  type ArticleDto,
  type LocalizedText,
  type MythFactDto,
  type QuoteDto,
  type StoryDto,
} from '@sahayasetu/shared';

function parseLocalizedJson(value: Prisma.JsonValue): LocalizedText {
  const parsed = localizedTextSchema.safeParse(value);
  return parsed.success ? parsed.data : { en: '' };
}

export function serializeMyth(row: MythFact): MythFactDto {
  return {
    id: row.id,
    myth: parseLocalizedJson(row.myth),
    fact: parseLocalizedJson(row.fact),
    sourceUrl: row.sourceUrl,
    order: row.order,
    status: row.status,
  };
}

export function serializeStory(row: Story): StoryDto {
  return {
    id: row.id,
    title: parseLocalizedJson(row.title),
    bodyMd: parseLocalizedJson(row.bodyMd),
    contentWarning: row.contentWarning,
    reviewedBy: row.reviewedBy,
    status: row.status,
    publishedAt: row.publishedAt ? row.publishedAt.toISOString().slice(0, 10) : null,
  };
}

export function serializeArticle(row: Article): ArticleDto {
  return {
    id: row.id,
    slug: row.slug,
    title: parseLocalizedJson(row.title),
    bodyMd: parseLocalizedJson(row.bodyMd),
    type: row.type,
    status: row.status,
  };
}

export function serializeQuote(row: Quote): QuoteDto {
  return {
    id: row.id,
    text: parseLocalizedJson(row.text),
    author: row.author,
    status: row.status,
  };
}

export class AwarenessService {
  constructor(private readonly prisma: PrismaClient) {}

  async listPublishedMyths(): Promise<MythFactDto[]> {
    const rows = await this.prisma.mythFact.findMany({
      where: { status: 'PUBLISHED' },
      orderBy: [{ order: 'asc' }, { createdAt: 'asc' }],
    });
    return rows.map(serializeMyth);
  }

  async listPublishedStories(): Promise<StoryDto[]> {
    const rows = await this.prisma.story.findMany({
      where: { status: 'PUBLISHED' },
      orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }],
    });
    return rows.map(serializeStory);
  }

  async getPublishedArticleBySlug(slug: string): Promise<ArticleDto | null> {
    const row = await this.prisma.article.findFirst({
      where: { slug, status: 'PUBLISHED' },
    });
    return row ? serializeArticle(row) : null;
  }

  async getDailyQuote(dateIso?: string): Promise<QuoteDto | null> {
    const rows = await this.prisma.quote.findMany({
      where: { status: 'PUBLISHED' },
      orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
    });
    if (rows.length === 0) {
      return null;
    }
    const index = pickDailyQuoteIndex(rows.length, dateIso);
    const chosen = rows[index] ?? rows[0];
    return chosen ? serializeQuote(chosen) : null;
  }
}
