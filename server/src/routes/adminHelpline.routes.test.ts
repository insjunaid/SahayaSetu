import type { Helpline, PrismaClient } from '@prisma/client';
import {
  adminHelplineResponseSchema,
  apiErrorSchema,
  helplineListResponseSchema,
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
const HELPLINE_ID = '11111111-1111-4111-8111-111111111111';

function makeAuthCookie(): string {
  const token = jwt.sign(
    { email: 'admin@sahayasetu.org', role: 'ADMIN' },
    TEST_ENV.JWT_SECRET ?? '',
    { algorithm: 'HS256', expiresIn: '1h', subject: ADMIN_ID },
  );
  return `sahayasetu_admin_token=${token}`;
}

function makeHelplineRow(overrides: Partial<Helpline> = {}): Helpline {
  return {
    id: HELPLINE_ID,
    slug: 'tele-manas',
    name: { en: 'Tele-MANAS', hi: 'टेली-मानस' },
    description: { en: '24/7 national tele-mental health support.' },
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
    lastVerifiedAt: new Date('2025-01-01T00:00:00.000Z'),
    verifiedBy: 'seed',
    status: 'NEEDS_REVIEW',
    priority: 1,
    createdAt: new Date('2025-01-01T00:00:00.000Z'),
    updatedAt: new Date('2025-01-01T00:00:00.000Z'),
    ...overrides,
  };
}

describe('Admin Helplines API (/api/admin/helplines*)', () => {
  it('requires authentication on all admin helpline routes', async () => {
    const app = createApp(TEST_ENV, {
      prisma: { helpline: { findMany: vi.fn() } } as unknown as PrismaClient,
    });
    const res = await request(app).get('/api/admin/helplines');
    expect(res.status).toBe(401);
    expect(apiErrorSchema.parse(res.body).error.code).toBe('UNAUTHORIZED');
  });

  it('lists all helplines and stale helplines (>180 days)', async () => {
    const staleRow = makeHelplineRow();
    const mockPrisma = {
      helpline: {
        findMany: vi.fn().mockResolvedValue([staleRow]),
      },
    } as unknown as PrismaClient;

    const app = createApp(TEST_ENV, { prisma: mockPrisma });
    const cookie = makeAuthCookie();

    const listRes = await request(app).get('/api/admin/helplines').set('Cookie', cookie);
    expect(listRes.status).toBe(200);
    expect(helplineListResponseSchema.parse(listRes.body).data).toHaveLength(1);

    const staleRes = await request(app).get('/api/admin/helplines/stale').set('Cookie', cookie);
    expect(staleRes.status).toBe(200);
    expect(helplineListResponseSchema.parse(staleRes.body).data[0]?.slug).toBe('tele-manas');
  });

  it('validates create payload and records AuditLog on create, verify, and soft-deactivate', async () => {
    const baseRow = makeHelplineRow();
    const verifiedRow = makeHelplineRow({
      status: 'ACTIVE',
      verifiedBy: 'admin@sahayasetu.org',
      lastVerifiedAt: new Date(),
    });
    const inactiveRow = makeHelplineRow({ status: 'INACTIVE' });

    const auditCreate = vi.fn().mockResolvedValue({});
    const helplineCreate = vi.fn().mockResolvedValue(baseRow);
    const helplineUpdate = vi
      .fn()
      .mockResolvedValueOnce(verifiedRow)
      .mockResolvedValueOnce(inactiveRow);

    const mockPrisma = {
      helpline: {
        findUnique: vi
          .fn()
          .mockImplementation(({ where }: { where: { slug?: string; id?: string } }) => {
            if (where.slug) return Promise.resolve(null);
            if (where.id === HELPLINE_ID) return Promise.resolve(baseRow);
            return Promise.resolve(null);
          }),
        create: helplineCreate,
        update: helplineUpdate,
      },
      auditLog: {
        create: auditCreate,
      },
    } as unknown as PrismaClient;

    const app = createApp(TEST_ENV, { prisma: mockPrisma });
    const cookie = makeAuthCookie();

    // Missing sourceUrl & invalid phone should fail 400
    const badCreate = await request(app)
      .post('/api/admin/helplines')
      .set('Cookie', cookie)
      .send({
        slug: 'bad-helpline',
        name: { en: 'Bad' },
        description: { en: 'Desc' },
        phonePrimary: 'call-now-abc',
        category: 'GENERAL',
        is24x7: true,
        languages: ['en'],
        states: ['ALL'],
        operatedBy: 'Org',
        lastVerifiedAt: '2026-12-03',
      });
    expect(badCreate.status).toBe(400);
    expect(apiErrorSchema.parse(badCreate.body).error.code).toBe('VALIDATION_ERROR');

    // Valid create
    const createRes = await request(app)
      .post('/api/admin/helplines')
      .set('Cookie', cookie)
      .send({
        slug: 'tele-manas',
        name: { en: 'Tele-MANAS', hi: 'टेली-मानस' },
        description: { en: '24/7 national tele-mental health support.' },
        phonePrimary: '14416',
        phoneAlt: ['1800-891-4416'],
        category: 'GENERAL',
        is24x7: true,
        hoursText: '24/7',
        languages: ['en', 'hi', 'kn'],
        states: ['ALL'],
        operatedBy: 'MoHFW',
        sourceUrl: 'https://telemanas.mohfw.gov.in/',
        lastVerifiedAt: '2026-12-03',
        status: 'NEEDS_REVIEW',
        priority: 1,
      });
    expect(createRes.status).toBe(201);
    expect(adminHelplineResponseSchema.parse(createRes.body).data.phonePrimary).toBe('14416');

    // Verify today
    const verifyRes = await request(app)
      .post(`/api/admin/helplines/${HELPLINE_ID}/verify`)
      .set('Cookie', cookie);
    expect(verifyRes.status).toBe(200);
    expect(adminHelplineResponseSchema.parse(verifyRes.body).data.status).toBe('ACTIVE');

    // Soft-deactivate
    const deactivateRes = await request(app)
      .delete(`/api/admin/helplines/${HELPLINE_ID}`)
      .set('Cookie', cookie);
    expect(deactivateRes.status).toBe(200);
    expect(adminHelplineResponseSchema.parse(deactivateRes.body).data.status).toBe('INACTIVE');

    expect(auditCreate).toHaveBeenCalledTimes(3);
  });
});
