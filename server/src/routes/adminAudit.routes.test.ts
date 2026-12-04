import type { PrismaClient } from '@prisma/client';
import {
  apiErrorSchema,
  auditLogListResponseSchema,
  verificationReportListResponseSchema,
  verificationReportResponseSchema,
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
const HELPLINE_ID = '22222222-2222-4222-8222-222222222222';
const REPORT_ID = '33333333-3333-4333-8333-333333333333';
const AUDIT_ID = '44444444-4444-4444-8444-444444444444';

function makeAuthCookie(): string {
  const token = jwt.sign(
    { email: 'admin@sahayasetu.org', role: 'ADMIN' },
    TEST_ENV.JWT_SECRET ?? '',
    { algorithm: 'HS256', expiresIn: '1h', subject: ADMIN_ID },
  );
  return `sahayasetu_admin_token=${token}`;
}

describe('Audit log & anonymous verification report routes', () => {
  it('accepts anonymous POST /api/reports and rejects invalid input', async () => {
    const mockPrisma = {
      helpline: {
        findUnique: vi.fn().mockResolvedValue({
          id: HELPLINE_ID,
          slug: 'tele-manas',
          phonePrimary: '14416',
          name: { en: 'Tele-MANAS' },
        }),
      },
      verificationReport: {
        create: vi.fn().mockResolvedValue({
          id: REPORT_ID,
          helplineId: HELPLINE_ID,
          reason: 'Line did not connect at night',
          createdAt: new Date('2026-12-03T12:00:00.000Z'),
        }),
      },
    } as unknown as PrismaClient;

    const app = createApp(TEST_ENV, { prisma: mockPrisma });

    const badRes = await request(app).post('/api/reports').send({
      helplineId: 'not-a-uuid',
      reason: 'hi',
    });
    expect(badRes.status).toBe(400);
    expect(apiErrorSchema.parse(badRes.body).error.code).toBe('VALIDATION_ERROR');

    const okRes = await request(app).post('/api/reports').send({
      helplineId: HELPLINE_ID,
      reason: 'Line did not connect at night',
    });
    expect(okRes.status).toBe(201);
    const parsed = verificationReportResponseSchema.parse(okRes.body);
    expect(parsed.data.reason).toBe('Line did not connect at night');
    expect(parsed.data.helpline?.phonePrimary).toBe('14416');
  });

  it('requires auth for /api/admin/audit-logs and /api/admin/reports and returns newest entries', async () => {
    const mockPrisma = {
      auditLog: {
        findMany: vi.fn().mockResolvedValue([
          {
            id: AUDIT_ID,
            adminId: ADMIN_ID,
            action: 'VERIFY',
            entity: 'Helpline',
            entityId: HELPLINE_ID,
            diff: { status: 'ACTIVE' },
            createdAt: new Date('2026-12-03T12:05:00.000Z'),
            admin: { email: 'admin@sahayasetu.org' },
          },
        ]),
      },
      verificationReport: {
        findMany: vi.fn().mockResolvedValue([
          {
            id: REPORT_ID,
            helplineId: HELPLINE_ID,
            reason: 'Wrong timings listed',
            createdAt: new Date('2026-12-03T12:00:00.000Z'),
            helpline: {
              slug: 'tele-manas',
              phonePrimary: '14416',
              name: { en: 'Tele-MANAS' },
            },
          },
        ]),
      },
    } as unknown as PrismaClient;

    const app = createApp(TEST_ENV, { prisma: mockPrisma });
    expect((await request(app).get('/api/admin/audit-logs')).status).toBe(401);
    expect((await request(app).get('/api/admin/reports')).status).toBe(401);

    const cookie = makeAuthCookie();

    const auditRes = await request(app).get('/api/admin/audit-logs').set('Cookie', cookie);
    expect(auditRes.status).toBe(200);
    const logs = auditLogListResponseSchema.parse(auditRes.body).data;
    expect(logs[0]?.adminEmail).toBe('admin@sahayasetu.org');
    expect(logs[0]?.action).toBe('VERIFY');

    const reportsRes = await request(app).get('/api/admin/reports').set('Cookie', cookie);
    expect(reportsRes.status).toBe(200);
    const reports = verificationReportListResponseSchema.parse(reportsRes.body).data;
    expect(reports[0]?.reason).toBe('Wrong timings listed');
  });
});
