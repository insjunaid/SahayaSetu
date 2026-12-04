import type { Article, MythFact, PrismaClient, Quote, Story, Tip } from '@prisma/client';
import {
  adminArticleListResponseSchema,
  adminMythResponseSchema,
  adminQuoteListResponseSchema,
  adminStoryResponseSchema,
  apiErrorSchema,
  mythListResponseSchema,
  storyListResponseSchema,
  tipListResponseSchema,
} from '@sahayasetu/shared';
import jwt from 'jsonwebtoken';
import request from 'supertest';
import { describe, expect, it, vi } from 'vitest';
import { createApp } from '../app.js';
import { parseEnv } from '../config/env.js';

const TEST_ENV = parseEnv({
  NODE_ENV: 'test',
  PORT: '4000',
  CLIENT_ORIGIN: 'http://localhost:5173',
  JWT_SECRET: 'test-secret-key-with-at-least-32-characters',
});

const ADMIN_ID = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
const RECORD_ID = '11111111-1111-4111-8111-111111111111';

function makeAuthCookie(): string {
  const token = jwt.sign(
    { email: 'editor@sahayasetu.org', role: 'EDITOR' },
    TEST_ENV.JWT_SECRET ?? '',
    { algorithm: 'HS256', expiresIn: '1h', subject: ADMIN_ID },
  );
  return `sahayasetu_admin_token=${token}`;
}

describe('Admin Content CRUD API (/api/admin/{myths,tips,stories,articles,quotes})', () => {
  it('requires authentication on admin content routes', async () => {
    const app = createApp(TEST_ENV, {
      prisma: { mythFact: { findMany: vi.fn() } } as unknown as PrismaClient,
    });
    const res = await request(app).get('/api/admin/myths');
    expect(res.status).toBe(401);
    expect(apiErrorSchema.parse(res.body).error.code).toBe('UNAUTHORIZED');
  });

  it('lists all 5 admin content resources cleanly', async () => {
    const mythRow: MythFact = {
      id: RECORD_ID,
      myth: { en: 'Myth text' },
      fact: { en: 'Fact text' },
      sourceUrl: 'https://www.who.int/',
      order: 1,
      status: 'PUBLISHED',
      createdAt: new Date('2026-12-03T00:00:00.000Z'),
      updatedAt: new Date('2026-12-03T00:00:00.000Z'),
    };
    const tipRow: Tip = {
      id: RECORD_ID,
      category: 'EXAM_STRESS',
      title: { en: 'Tip title' },
      bodyMd: { en: 'Tip body' },
      whenToSeekHelp: { en: 'Seek help' },
      order: 1,
      status: 'PUBLISHED',
      createdAt: new Date('2026-12-03T00:00:00.000Z'),
      updatedAt: new Date('2026-12-03T00:00:00.000Z'),
    };
    const storyRow: Story = {
      id: RECORD_ID,
      title: { en: 'Draft Story (Composite story, names changed)' },
      bodyMd: { en: 'Story body' },
      contentWarning: false,
      reviewedBy: 'editorial',
      status: 'DRAFT',
      publishedAt: null,
      createdAt: new Date('2026-12-03T00:00:00.000Z'),
      updatedAt: new Date('2026-12-03T00:00:00.000Z'),
    };
    const articleRow: Article = {
      id: RECORD_ID,
      slug: 'support-a-friend',
      title: { en: 'Support guide' },
      bodyMd: { en: 'Steps' },
      type: 'GUIDE',
      status: 'PUBLISHED',
      createdAt: new Date('2026-12-03T00:00:00.000Z'),
      updatedAt: new Date('2026-12-03T00:00:00.000Z'),
    };
    const quoteRow: Quote = {
      id: RECORD_ID,
      text: { en: 'Take one slow breath.' },
      author: null,
      status: 'PUBLISHED',
      createdAt: new Date('2026-12-03T00:00:00.000Z'),
      updatedAt: new Date('2026-12-03T00:00:00.000Z'),
    };

    const mockPrisma = {
      mythFact: { findMany: vi.fn().mockResolvedValue([mythRow]) },
      tip: { findMany: vi.fn().mockResolvedValue([tipRow]) },
      story: { findMany: vi.fn().mockResolvedValue([storyRow]) },
      article: { findMany: vi.fn().mockResolvedValue([articleRow]) },
      quote: { findMany: vi.fn().mockResolvedValue([quoteRow]) },
    } as unknown as PrismaClient;

    const app = createApp(TEST_ENV, { prisma: mockPrisma });
    const cookie = makeAuthCookie();

    expect(
      mythListResponseSchema.parse(
        (await request(app).get('/api/admin/myths').set('Cookie', cookie)).body,
      ).data,
    ).toHaveLength(1);
    expect(
      tipListResponseSchema.parse(
        (await request(app).get('/api/admin/tips').set('Cookie', cookie)).body,
      ).data,
    ).toHaveLength(1);
    expect(
      storyListResponseSchema.parse(
        (await request(app).get('/api/admin/stories').set('Cookie', cookie)).body,
      ).data,
    ).toHaveLength(1);
    expect(
      adminArticleListResponseSchema.parse(
        (await request(app).get('/api/admin/articles').set('Cookie', cookie)).body,
      ).data,
    ).toHaveLength(1);
    expect(
      adminQuoteListResponseSchema.parse(
        (await request(app).get('/api/admin/quotes').set('Cookie', cookie)).body,
      ).data,
    ).toHaveLength(1);
  });

  it('creates a myth, transitions story DRAFT -> PUBLISHED, and logs AuditLog writes', async () => {
    const mythCreated: MythFact = {
      id: RECORD_ID,
      myth: { en: 'Myth', hi: 'मिथक' },
      fact: { en: 'Fact', hi: 'तथ्य' },
      sourceUrl: 'https://www.who.int/',
      order: 1,
      status: 'PUBLISHED',
      createdAt: new Date('2026-12-03T00:00:00.000Z'),
      updatedAt: new Date('2026-12-03T00:00:00.000Z'),
    };
    const storyDraft: Story = {
      id: RECORD_ID,
      title: { en: 'Composite story, names changed' },
      bodyMd: { en: 'Story content' },
      contentWarning: false,
      reviewedBy: 'editorial-team',
      status: 'DRAFT',
      publishedAt: null,
      createdAt: new Date('2026-12-03T00:00:00.000Z'),
      updatedAt: new Date('2026-12-03T00:00:00.000Z'),
    };
    const storyPublished: Story = {
      ...storyDraft,
      status: 'PUBLISHED',
      publishedAt: new Date('2026-12-03T00:00:00.000Z'),
    };

    const auditCreate = vi.fn().mockResolvedValue({});
    const mockPrisma = {
      mythFact: {
        create: vi.fn().mockResolvedValue(mythCreated),
      },
      story: {
        findUnique: vi.fn().mockResolvedValue(storyDraft),
        update: vi.fn().mockResolvedValue(storyPublished),
      },
      auditLog: {
        create: auditCreate,
      },
    } as unknown as PrismaClient;

    const app = createApp(TEST_ENV, { prisma: mockPrisma });
    const cookie = makeAuthCookie();

    const mythRes = await request(app)
      .post('/api/admin/myths')
      .set('Cookie', cookie)
      .send({
        myth: { en: 'Myth', hi: 'मिथक' },
        fact: { en: 'Fact', hi: 'तथ्य' },
        sourceUrl: 'https://www.who.int/',
        order: 1,
        status: 'PUBLISHED',
      });
    expect(mythRes.status).toBe(201);
    expect(adminMythResponseSchema.parse(mythRes.body).data.status).toBe('PUBLISHED');

    const publishRes = await request(app)
      .patch(`/api/admin/stories/${RECORD_ID}`)
      .set('Cookie', cookie)
      .send({ status: 'PUBLISHED' });
    expect(publishRes.status).toBe(200);
    expect(adminStoryResponseSchema.parse(publishRes.body).data.status).toBe('PUBLISHED');

    expect(auditCreate).toHaveBeenCalledTimes(2);
  });
});
