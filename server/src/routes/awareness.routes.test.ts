import type { Article, MythFact, PrismaClient, Quote, Story } from '@prisma/client';
import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../app.js';
import { parseEnv } from '../config/env.js';

const MOCK_MYTHS: MythFact[] = [
  {
    id: '10000000-0000-4000-8000-000000000001',
    myth: { en: 'Depression is just sadness.' },
    fact: { en: 'It is a treatable medical condition.' },
    sourceUrl: 'https://www.who.int/news-room/fact-sheets/detail/depression',
    order: 1,
    status: 'PUBLISHED',
    createdAt: new Date('2026-12-03T00:00:00.000Z'),
    updatedAt: new Date('2026-12-03T00:00:00.000Z'),
  },
  {
    id: '10000000-0000-4000-8000-000000000002',
    myth: { en: 'Draft myth' },
    fact: { en: 'Draft fact' },
    sourceUrl: null,
    order: 2,
    status: 'DRAFT',
    createdAt: new Date('2026-12-03T00:00:00.000Z'),
    updatedAt: new Date('2026-12-03T00:00:00.000Z'),
  },
];

const MOCK_STORIES: Story[] = [
  {
    id: '20000000-0000-4000-8000-000000000001',
    title: { en: 'Finding footing (Composite story, names changed)' },
    bodyMd: { en: 'Composite story, names changed. Seeking support helped.' },
    contentWarning: false,
    reviewedBy: 'editorial',
    status: 'PUBLISHED',
    publishedAt: new Date('2026-12-03T00:00:00.000Z'),
    createdAt: new Date('2026-12-03T00:00:00.000Z'),
    updatedAt: new Date('2026-12-03T00:00:00.000Z'),
  },
  {
    id: '20000000-0000-4000-8000-000000000002',
    title: { en: 'Unpublished draft story' },
    bodyMd: { en: 'Not published yet.' },
    contentWarning: true,
    reviewedBy: 'editorial',
    status: 'DRAFT',
    publishedAt: null,
    createdAt: new Date('2026-12-03T00:00:00.000Z'),
    updatedAt: new Date('2026-12-03T00:00:00.000Z'),
  },
];

const MOCK_ARTICLE: Article = {
  id: '30000000-0000-4000-8000-000000000001',
  slug: 'support-a-friend',
  title: { en: 'How to support a friend' },
  bodyMd: { en: 'Listen without fixing.' },
  type: 'GUIDE',
  status: 'PUBLISHED',
  createdAt: new Date('2026-12-03T00:00:00.000Z'),
  updatedAt: new Date('2026-12-03T00:00:00.000Z'),
};

const MOCK_QUOTES: Quote[] = [
  {
    id: '40000000-0000-4000-8000-000000000001',
    text: { en: 'Take one slow breath. You do not have to solve everything tonight.' },
    author: null,
    status: 'PUBLISHED',
    createdAt: new Date('2026-12-03T00:00:00.000Z'),
    updatedAt: new Date('2026-12-03T00:00:00.000Z'),
  },
  {
    id: '40000000-0000-4000-8000-000000000002',
    text: { en: 'Asking for support is a steady act of care, never a weakness.' },
    author: null,
    status: 'PUBLISHED',
    createdAt: new Date('2026-12-03T00:00:00.000Z'),
    updatedAt: new Date('2026-12-03T00:00:00.000Z'),
  },
];

function createMockPrisma(): PrismaClient {
  return {
    mythFact: {
      findMany: ({ where }: { where?: { status?: string } } = {}) => {
        return Promise.resolve(
          MOCK_MYTHS.filter((row) => !where?.status || row.status === where.status),
        );
      },
    },
    story: {
      findMany: ({ where }: { where?: { status?: string } } = {}) => {
        return Promise.resolve(
          MOCK_STORIES.filter((row) => !where?.status || row.status === where.status),
        );
      },
    },
    article: {
      findFirst: ({ where }: { where?: { slug?: string; status?: string } } = {}) => {
        if (where?.slug === MOCK_ARTICLE.slug && where.status === MOCK_ARTICLE.status) {
          return Promise.resolve(MOCK_ARTICLE);
        }
        return Promise.resolve(null);
      },
    },
    quote: {
      findMany: ({ where }: { where?: { status?: string } } = {}) => {
        return Promise.resolve(
          MOCK_QUOTES.filter((row) => !where?.status || row.status === where.status),
        );
      },
    },
  } as unknown as PrismaClient;
}

describe('Awareness API (Myths & Stories)', () => {
  const testEnv = parseEnv({
    NODE_ENV: 'test',
    PORT: '4000',
    CLIENT_ORIGIN: 'http://localhost:5173',
  });

  it('GET /api/myths returns PUBLISHED myths with cache header', async () => {
    const app = createApp(testEnv, { prisma: createMockPrisma() });
    const res = await request(app).get('/api/myths');

    expect(res.status).toBe(200);
    expect(res.headers['cache-control']).toBe('public, max-age=300, stale-while-revalidate=86400');
    const body = res.body as { data: { order: number; myth: { en: string } }[] };
    expect(body.data).toHaveLength(1);
    expect(body.data[0]?.myth.en).toBe('Depression is just sadness.');
  });

  it('GET /api/stories returns PUBLISHED stories only', async () => {
    const app = createApp(testEnv, { prisma: createMockPrisma() });
    const res = await request(app).get('/api/stories');

    expect(res.status).toBe(200);
    const body = res.body as { data: { title: { en: string } }[] };
    expect(body.data).toHaveLength(1);
    expect(body.data[0]?.title.en).toContain('Composite story');
  });

  it('GET /api/articles/:slug returns published article and 404 when missing', async () => {
    const app = createApp(testEnv, { prisma: createMockPrisma() });

    const okRes = await request(app).get('/api/articles/support-a-friend');
    expect(okRes.status).toBe(200);
    const okBody = okRes.body as { data: { slug: string } };
    expect(okBody.data.slug).toBe('support-a-friend');

    const missingRes = await request(app).get('/api/articles/unknown');
    expect(missingRes.status).toBe(404);
  });

  it('GET /api/quotes/daily returns deterministic quote for the day', async () => {
    const app = createApp(testEnv, { prisma: createMockPrisma() });

    const firstRes = await request(app).get('/api/quotes/daily');
    const secondRes = await request(app).get('/api/quotes/daily');

    expect(firstRes.status).toBe(200);
    const firstBody = firstRes.body as { data: { id: string; text: { en: string } } };
    const secondBody = secondRes.body as { data: { id: string; text: { en: string } } };
    expect(firstBody.data.id).toBe(secondBody.data.id);
    expect(firstBody.data.text.en.length).toBeLessThanOrEqual(140);
  });
});
