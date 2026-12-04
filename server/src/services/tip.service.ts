import type { Prisma, PrismaClient, Tip } from '@prisma/client';
import {
  localizedTextSchema,
  type LocalizedText,
  type TipCategory,
  type TipDto,
} from '@sahayasetu/shared';

function parseLocalizedJson(value: Prisma.JsonValue): LocalizedText {
  const parsed = localizedTextSchema.safeParse(value);
  return parsed.success ? parsed.data : { en: '' };
}

export function serializeTip(row: Tip): TipDto {
  return {
    id: row.id,
    category: row.category,
    title: parseLocalizedJson(row.title),
    bodyMd: parseLocalizedJson(row.bodyMd),
    whenToSeekHelp: row.whenToSeekHelp ? parseLocalizedJson(row.whenToSeekHelp) : null,
    order: row.order,
    status: row.status,
  };
}

export class TipService {
  constructor(private readonly prisma: PrismaClient) {}

  async listPublished(category?: TipCategory): Promise<TipDto[]> {
    const rows = await this.prisma.tip.findMany({
      where: {
        status: 'PUBLISHED',
        ...(category ? { category } : {}),
      },
      orderBy: [{ order: 'asc' }, { createdAt: 'asc' }],
    });
    return rows.map(serializeTip);
  }
}
