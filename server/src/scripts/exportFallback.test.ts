import { mkdtemp, readFile, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import type { Helpline } from '@prisma/client';
import { helplineListSchema } from '@sahayasetu/shared';
import { describe, expect, it, vi } from 'vitest';
import { SEED_HELPLINES } from '../db/seedData/helplines.js';
import {
  exportFallbackHelplines,
  mapSeedHelplinesToFallback,
  type FallbackHelplinePrisma,
} from './exportFallback.js';

function createDbHelplineRow(overrides: Partial<Helpline> = {}): Helpline {
  return {
    id: '11111111-1111-4111-8111-111111111111',
    slug: 'tele-manas',
    name: { en: 'Tele-MANAS' },
    description: { en: 'National 24/7 mental health helpline.' },
    phonePrimary: '14416',
    phoneAlt: ['1800-891-4416'],
    whatsapp: null,
    website: 'https://telemanas.mohfw.gov.in/',
    email: null,
    category: 'GENERAL',
    is24x7: true,
    hoursText: '24/7',
    languages: ['en', 'hi', 'kn'],
    states: ['ALL'],
    operatedBy: 'MoHFW',
    sourceUrl: 'https://telemanas.mohfw.gov.in/',
    lastVerifiedAt: new Date('2026-12-03T00:00:00.000Z'),
    verifiedBy: 'admin-reviewer',
    status: 'ACTIVE',
    priority: 1,
    createdAt: new Date('2026-12-03T00:00:00.000Z'),
    updatedAt: new Date('2026-12-03T00:00:00.000Z'),
    ...overrides,
  };
}

describe('exportFallbackHelplines', () => {
  it('maps SEED_HELPLINES into valid HelplineDto records', () => {
    const dtos = mapSeedHelplinesToFallback(SEED_HELPLINES);
    expect(dtos).toHaveLength(SEED_HELPLINES.length);
    expect(dtos.map((item) => item.phonePrimary)).toEqual(
      expect.arrayContaining(['112', '14416', '1800-599-0019', '1098', '181']),
    );
  });

  it('writes helplines returned from PostgreSQL when database is available', async () => {
    const tmpDir = await mkdtemp(path.join(os.tmpdir(), 'sahayasetu-export-db-'));
    const outputPath = path.join(tmpDir, 'fallback-helplines.json');

    const prisma: FallbackHelplinePrisma = {
      helpline: {
        findMany: vi.fn().mockResolvedValue([createDbHelplineRow()]),
      },
    };

    try {
      const result = await exportFallbackHelplines({
        outputPath,
        prisma,
        useEnvDatabase: false,
      });

      expect(result).toEqual({
        source: 'database',
        count: 1,
        outputPath,
      });

      const written = helplineListSchema.parse(JSON.parse(await readFile(outputPath, 'utf8')));
      expect(written[0]?.phonePrimary).toBe('14416');
      expect(written[0]?.lastVerifiedAt).toBe('2026-12-03');
    } finally {
      await rm(tmpDir, { recursive: true, force: true });
    }
  });

  it('falls back cleanly to seed helplines when database query fails', async () => {
    const tmpDir = await mkdtemp(path.join(os.tmpdir(), 'sahayasetu-export-seed-'));
    const outputPath = path.join(tmpDir, 'fallback-helplines.json');

    const prisma: FallbackHelplinePrisma = {
      helpline: {
        findMany: vi.fn().mockRejectedValue(new Error('DB connection refused')),
      },
    };

    try {
      const result = await exportFallbackHelplines({
        outputPath,
        prisma,
        useEnvDatabase: false,
      });

      expect(result.source).toBe('seed');
      expect(result.count).toBe(SEED_HELPLINES.length);

      const written = helplineListSchema.parse(JSON.parse(await readFile(outputPath, 'utf8')));
      expect(written.map((item) => item.phonePrimary)).toContain('112');
    } finally {
      await rm(tmpDir, { recursive: true, force: true });
    }
  });
});
