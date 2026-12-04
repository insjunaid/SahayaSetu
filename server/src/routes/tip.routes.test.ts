import type { PrismaClient, Tip } from '@prisma/client';
import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../app.js';
import { parseEnv } from '../config/env.js';

const MOCK_TIPS: Tip[] = [
  {
    id: 'aaaa1111-1111-4111-8111-111111111111',
    category: 'EXAM_STRESS',
    title: { en: 'Steadying yourself during exam stress' },
    bodyMd: { en: 'Break large chapters into 25-minute chunks.' },
    whenToSeekHelp: { en: 'Reach out if panic persists.' },
    order: 1,
    status: 'PUBLISHED',
    createdAt: new Date('2026-12-03T00:00:00.000Z'),
    updatedAt: new Date('2026-12-03T00:00:00.000Z'),
  },
  {
    id: 'bbbb2222-2222-4222-8222-222222222222',
    category: 'SLEEP',
    title: { en: 'Gentle habits for steadier sleep' },
    bodyMd: { en: 'Keep a steady wake-up time.' },
    whenToSeekHelp: { en: 'Talk to a doctor if poor sleep lasts weeks.' },
    order: 2,
    status: 'PUBLISHED',
    createdAt: new Date('2026-12-03T00:00:00.000Z'),
    updatedAt: new Date('2026-12-03T00:00:00.000Z'),
  },
];

function createMockPrisma(): PrismaClient {
  return {
    tip: {
      findMany: ({ where }: { where?: { status?: string; category?: string } } = {}) => {
        return Promise.resolve(
          MOCK_TIPS.filter((row) => {
            if (where?.status && row.status !== where.status) return false;
            if (where?.category && row.category !== where.category) return false;
            return true;
          }),
        );
      },
    },
  } as unknown as PrismaClient;
}

describe('Tips API', () => {
  const testEnv = parseEnv({
    NODE_ENV: 'test',
    PORT: '4000',
    CLIENT_ORIGIN: 'http://localhost:5173',
  });

  it('GET /api/tips returns published tips and filters by category', async () => {
    const app = createApp(testEnv, { prisma: createMockPrisma() });

    const allRes = await request(app).get('/api/tips');
    expect(allRes.status).toBe(200);
    const allBody = allRes.body as { data: { category: string }[] };
    expect(allBody.data).toHaveLength(2);

    const sleepRes = await request(app).get('/api/tips?category=SLEEP');
    expect(sleepRes.status).toBe(200);
    const sleepBody = sleepRes.body as { data: { category: string }[] };
    expect(sleepBody.data.map((t) => t.category)).toEqual(['SLEEP']);
  });

  it('GET /api/tips returns 400 for invalid category', async () => {
    const app = createApp(testEnv, { prisma: createMockPrisma() });
    const res = await request(app).get('/api/tips?category=INVALID');
    expect(res.status).toBe(400);
  });
});
