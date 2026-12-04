import type { Helpline, PrismaClient } from '@prisma/client';
import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../app.js';
import { parseEnv } from '../config/env.js';

const MOCK_ROWS: Helpline[] = [
  {
    id: '11111111-1111-4111-8111-111111111111',
    slug: 'emergency-112',
    name: { en: 'Emergency Response Support System (ERSS)' },
    description: { en: 'National emergency number across India.' },
    phonePrimary: '112',
    phoneAlt: [],
    whatsapp: null,
    website: 'https://112.gov.in/',
    email: null,
    category: 'EMERGENCY',
    is24x7: true,
    hoursText: '24/7',
    languages: ['en', 'hi', 'kn'],
    states: ['ALL'],
    operatedBy: 'Ministry of Home Affairs',
    sourceUrl: 'https://www.india.gov.in/',
    lastVerifiedAt: new Date('2026-12-03T00:00:00.000Z'),
    verifiedBy: 'admin',
    status: 'ACTIVE',
    priority: 1,
    createdAt: new Date('2026-12-03T00:00:00.000Z'),
    updatedAt: new Date('2026-12-03T00:00:00.000Z'),
  },
  {
    id: '22222222-2222-4222-8222-222222222222',
    slug: 'tele-manas',
    name: { en: 'Tele-MANAS' },
    description: { en: 'National tele-mental health support service.' },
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
    verifiedBy: 'admin',
    status: 'ACTIVE',
    priority: 2,
    createdAt: new Date('2026-12-03T00:00:00.000Z'),
    updatedAt: new Date('2026-12-03T00:00:00.000Z'),
  },
  {
    id: '33333333-3333-4333-8333-333333333333',
    slug: 'draft-helpline',
    name: { en: 'Unverified Draft' },
    description: { en: 'Needs review' },
    phonePrimary: '1800-000-0000',
    phoneAlt: [],
    whatsapp: null,
    website: null,
    email: null,
    category: 'STUDENT',
    is24x7: false,
    hoursText: '9 AM - 5 PM',
    languages: ['en'],
    states: ['Karnataka'],
    operatedBy: 'Test',
    sourceUrl: 'https://example.org/',
    lastVerifiedAt: new Date('2026-12-03T00:00:00.000Z'),
    verifiedBy: 'seed',
    status: 'NEEDS_REVIEW',
    priority: 99,
    createdAt: new Date('2026-12-03T00:00:00.000Z'),
    updatedAt: new Date('2026-12-03T00:00:00.000Z'),
  },
];

interface FindManyArgs {
  where?: {
    status?: string;
    category?: string;
    is24x7?: boolean;
    languages?: { has: string };
    states?: { hasSome: string[] };
  };
}

interface FindFirstArgs {
  where?: {
    slug?: string;
    status?: string;
  };
}

function createMockPrisma(): PrismaClient {
  return {
    helpline: {
      findMany: ({ where }: FindManyArgs = {}) => {
        return Promise.resolve(
          MOCK_ROWS.filter((row) => {
            if (where?.status && row.status !== where.status) return false;
            if (where?.category && row.category !== where.category) return false;
            if (where?.is24x7 !== undefined && row.is24x7 !== where.is24x7) return false;
            if (where?.languages?.has && !row.languages.includes(where.languages.has)) return false;
            if (
              where?.states?.hasSome &&
              !row.states.some((state) => where.states?.hasSome.includes(state))
            ) {
              return false;
            }
            return true;
          }),
        );
      },
      findFirst: ({ where }: FindFirstArgs = {}) => {
        const found =
          MOCK_ROWS.find(
            (row) =>
              (!where?.slug || row.slug === where.slug) &&
              (!where?.status || row.status === where.status),
          ) ?? null;
        return Promise.resolve(found);
      },
    },
  } as unknown as PrismaClient;
}

describe('Helplines API', () => {
  const testEnv = parseEnv({
    NODE_ENV: 'test',
    PORT: '4000',
    CLIENT_ORIGIN: 'http://localhost:5173',
  });

  it('GET /api/helplines returns ACTIVE helplines with cache headers and filters', async () => {
    const app = createApp(testEnv, { prisma: createMockPrisma() });

    const allRes = await request(app).get('/api/helplines');
    expect(allRes.status).toBe(200);
    expect(allRes.headers['cache-control']).toBe(
      'public, max-age=300, stale-while-revalidate=86400',
    );
    const allBody = allRes.body as { data: { slug: string }[]; meta: { total: number } };
    expect(allBody.meta.total).toBe(2);
    expect(allBody.data.map((h) => h.slug)).toEqual(['emergency-112', 'tele-manas']);

    const searchRes = await request(app).get('/api/helplines?q=manas&category=GENERAL&is247=true');
    expect(searchRes.status).toBe(200);
    const searchBody = searchRes.body as { data: { slug: string }[] };
    expect(searchBody.data.map((h) => h.slug)).toEqual(['tele-manas']);
  });

  it('GET /api/helplines returns 400 on invalid filter parameters', async () => {
    const app = createApp(testEnv, { prisma: createMockPrisma() });
    const res = await request(app).get('/api/helplines?category=INVALID_CAT');
    expect(res.status).toBe(400);
    const body = res.body as { error: { code: string } };
    expect(body.error.code).toBe('VALIDATION_ERROR');
  });

  it('GET /api/helplines/export returns ACTIVE snapshot with generatedAt', async () => {
    const app = createApp(testEnv, { prisma: createMockPrisma() });
    const res = await request(app).get('/api/helplines/export');
    expect(res.status).toBe(200);
    const body = res.body as { data: { generatedAt: string; helplines: { slug: string }[] } };
    expect(typeof body.data.generatedAt).toBe('string');
    expect(body.data.helplines).toHaveLength(2);
  });

  it('GET /api/helplines/:slug returns active helpline and 404 for missing or non-active', async () => {
    const app = createApp(testEnv, { prisma: createMockPrisma() });

    const okRes = await request(app).get('/api/helplines/tele-manas');
    expect(okRes.status).toBe(200);
    const okBody = okRes.body as { data: { phonePrimary: string } };
    expect(okBody.data.phonePrimary).toBe('14416');

    const hiddenRes = await request(app).get('/api/helplines/draft-helpline');
    expect(hiddenRes.status).toBe(404);

    const missingRes = await request(app).get('/api/helplines/nonexistent');
    expect(missingRes.status).toBe(404);
  });
});
