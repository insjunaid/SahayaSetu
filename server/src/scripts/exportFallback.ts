import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PrismaClient, type Helpline } from '@prisma/client';
import { helplineListSchema, type HelplineDto } from '@sahayasetu/shared';
import dotenv from 'dotenv';
import { SEED_HELPLINES, type SeedHelpline } from '../db/seedData/helplines.js';
import { serializeHelpline } from '../services/helpline.service.js';
import { logger } from '../utils/logger.js';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
export const DEFAULT_FALLBACK_OUTPUT_PATH = path.resolve(
  SCRIPT_DIR,
  '../../../client/src/data/fallback-helplines.json',
);

const SEED_UUID_BY_SLUG: Record<string, string> = {
  'emergency-112': '11111111-1111-4111-8111-111111111111',
  'tele-manas': '22222222-2222-4222-8222-222222222222',
  kiran: '33333333-3333-4333-8333-333333333333',
  'childline-1098': '44444444-4444-4444-8444-444444444444',
  'women-181': '55555555-5555-4555-8555-555555555555',
};

function createDeterministicSeedUuid(index: number): string {
  const suffix = String(index + 1).padStart(12, '0');
  return `aaaaaaaa-aaaa-4aaa-8aaa-${suffix}`;
}

export interface FallbackHelplinePrisma {
  helpline: {
    findMany: (args: {
      where: { status: { in: ('ACTIVE' | 'NEEDS_REVIEW')[] } };
      orderBy: ({ priority: 'asc' } | { slug: 'asc' })[];
    }) => Promise<Helpline[]>;
  };
}

export function mapSeedHelplinesToFallback(seeds: readonly SeedHelpline[]): HelplineDto[] {
  const mapped: HelplineDto[] = seeds.map((seed, index) => ({
    id: SEED_UUID_BY_SLUG[seed.slug] ?? createDeterministicSeedUuid(index),
    slug: seed.slug,
    name: seed.name,
    description: seed.description,
    phonePrimary: seed.phonePrimary,
    phoneAlt: [...seed.phoneAlt],
    website: seed.website,
    category: seed.category,
    is24x7: seed.is24x7,
    hoursText: seed.hoursText,
    languages: [...seed.languages],
    states: [...seed.states],
    operatedBy: seed.operatedBy,
    sourceUrl: seed.sourceUrl,
    lastVerifiedAt: seed.lastVerifiedAt.toISOString().slice(0, 10),
    verifiedBy: seed.verifiedBy,
    status: seed.status,
    priority: seed.priority,
  }));

  return helplineListSchema.parse(mapped);
}

export interface ExportFallbackOptions {
  outputPath?: string;
  prisma?: FallbackHelplinePrisma;
  useEnvDatabase?: boolean;
}

export interface ExportFallbackResult {
  source: 'database' | 'seed';
  count: number;
  outputPath: string;
}

export async function exportFallbackHelplines(
  options: ExportFallbackOptions = {},
): Promise<ExportFallbackResult> {
  const outputPath = options.outputPath ?? DEFAULT_FALLBACK_OUTPUT_PATH;
  let helplines: HelplineDto[] | undefined;
  let source: 'database' | 'seed' = 'seed';

  let ownedPrisma: PrismaClient | undefined;
  let client: FallbackHelplinePrisma | undefined = options.prisma;

  if (!client && options.useEnvDatabase !== false && process.env.DATABASE_URL?.trim()) {
    ownedPrisma = new PrismaClient();
    client = ownedPrisma;
  }

  try {
    if (client) {
      const rows = await client.helpline.findMany({
        where: { status: { in: ['ACTIVE', 'NEEDS_REVIEW'] } },
        orderBy: [{ priority: 'asc' }, { slug: 'asc' }],
      });
      if (rows.length > 0) {
        helplines = helplineListSchema.parse(rows.map(serializeHelpline));
        source = 'database';
      }
    }
  } catch (error) {
    logger.warn(
      { err: error instanceof Error ? error.message : String(error) },
      'Unable to export fallback helplines from PostgreSQL; falling back to seed data',
    );
  } finally {
    if (ownedPrisma) {
      await ownedPrisma.$disconnect().catch(() => undefined);
    }
  }

  if (!helplines) {
    helplines = mapSeedHelplinesToFallback(SEED_HELPLINES);
    source = 'seed';
  }

  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${JSON.stringify(helplines, null, 2)}\n`, 'utf8');

  return {
    source,
    count: helplines.length,
    outputPath,
  };
}

async function runCli(): Promise<void> {
  dotenv.config({ path: path.resolve(SCRIPT_DIR, '../../../.env') });
  const result = await exportFallbackHelplines();
  logger.info(
    { source: result.source, count: result.count, outputPath: result.outputPath },
    'Exported fallback helplines JSON snapshot',
  );
}

const invokedPath = process.argv[1] ? path.resolve(process.argv[1]) : '';
if (invokedPath === fileURLToPath(import.meta.url)) {
  runCli().catch((error: unknown) => {
    logger.error(
      { err: error instanceof Error ? error.message : String(error) },
      'Failed to export fallback helplines',
    );
    process.exitCode = 1;
  });
}
