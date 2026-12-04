import type { Helpline, Prisma, PrismaClient } from '@prisma/client';
import {
  localizedTextSchema,
  type HelplineDto,
  type HelplineExportSnapshot,
  type HelplineFilterQuery,
  type LocalizedText,
} from '@sahayasetu/shared';

function parseLocalizedJson(value: Prisma.JsonValue): LocalizedText {
  const parsed = localizedTextSchema.safeParse(value);
  if (parsed.success) {
    return parsed.data;
  }
  return { en: '' };
}

export function serializeHelpline(row: Helpline): HelplineDto {
  return {
    id: row.id,
    slug: row.slug,
    name: parseLocalizedJson(row.name),
    description: parseLocalizedJson(row.description),
    phonePrimary: row.phonePrimary,
    phoneAlt: row.phoneAlt,
    whatsapp: row.whatsapp,
    website: row.website,
    email: row.email,
    category: row.category,
    is24x7: row.is24x7,
    hoursText: row.hoursText,
    languages: row.languages,
    states: row.states,
    operatedBy: row.operatedBy,
    sourceUrl: row.sourceUrl,
    lastVerifiedAt: row.lastVerifiedAt.toISOString().slice(0, 10),
    verifiedBy: row.verifiedBy,
    status: row.status,
    priority: row.priority,
  };
}

function matchesSearchQuery(helpline: HelplineDto, rawQuery: string): boolean {
  const needle = rawQuery.trim().toLowerCase();
  if (!needle) {
    return true;
  }
  const fields = [
    helpline.slug,
    helpline.phonePrimary,
    helpline.operatedBy,
    helpline.name.en,
    helpline.name.hi ?? '',
    helpline.name.kn ?? '',
    helpline.description.en,
    helpline.description.hi ?? '',
    helpline.description.kn ?? '',
  ];
  return fields.some((field) => field.toLowerCase().includes(needle));
}

export interface HelplineListResult {
  items: HelplineDto[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export class HelplineService {
  constructor(private readonly prisma: PrismaClient) {}

  async listActive(query: HelplineFilterQuery): Promise<HelplineListResult> {
    const where: Prisma.HelplineWhereInput = {
      status: 'ACTIVE',
      ...(query.category ? { category: query.category } : {}),
      ...(query.is247 !== undefined ? { is24x7: query.is247 === 'true' } : {}),
      ...(query.lang ? { languages: { has: query.lang.toLowerCase() } } : {}),
      ...(query.state && query.state.toUpperCase() !== 'ALL'
        ? { states: { hasSome: [query.state, 'ALL'] } }
        : {}),
    };

    const rows = await this.prisma.helpline.findMany({
      where,
      orderBy: [{ priority: 'asc' }, { updatedAt: 'desc' }],
    });

    const serialized = rows.map(serializeHelpline);
    const filtered = query.q
      ? serialized.filter((item) => matchesSearchQuery(item, query.q ?? ''))
      : serialized;

    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / query.limit));
    const offset = (query.page - 1) * query.limit;
    const items = filtered.slice(offset, offset + query.limit);

    return {
      items,
      meta: {
        total,
        page: query.page,
        limit: query.limit,
        totalPages,
      },
    };
  }

  async getActiveBySlug(slug: string): Promise<HelplineDto | null> {
    const row = await this.prisma.helpline.findFirst({
      where: {
        slug,
        status: 'ACTIVE',
      },
    });
    return row ? serializeHelpline(row) : null;
  }

  async exportActiveSnapshot(): Promise<HelplineExportSnapshot> {
    const rows = await this.prisma.helpline.findMany({
      where: { status: 'ACTIVE' },
      orderBy: [{ priority: 'asc' }, { updatedAt: 'desc' }],
    });

    return {
      generatedAt: new Date().toISOString(),
      helplines: rows.map(serializeHelpline),
    };
  }
}
