import type { AdminUser, PrismaClient } from '@prisma/client';
import {
  adminAuthResponseSchema,
  adminLogoutResponseSchema,
  apiErrorSchema,
} from '@sahayasetu/shared';
import bcrypt from 'bcryptjs';
import cookieParser from 'cookie-parser';
import express from 'express';
import request from 'supertest';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { createApp } from '../app.js';
import { parseEnv } from '../config/env.js';
import { requireAdminAuth, requireRole } from '../middleware/auth.js';
import { errorHandler } from '../middleware/errorHandler.js';

const TEST_ENV = parseEnv({
  NODE_ENV: 'test',
  PORT: '4000',
  CLIENT_ORIGIN: 'http://localhost:5173',
  JWT_SECRET: 'test-secret-key-with-at-least-32-characters',
});

let adminUserRecord: AdminUser;

function createMockPrisma(userProvider: () => AdminUser): PrismaClient {
  return {
    adminUser: {
      findUnique: vi
        .fn()
        .mockImplementation(({ where }: { where: { email?: string; id?: string } }) => {
          const record = userProvider();
          if (where.email && where.email === record.email) {
            return Promise.resolve(record);
          }
          if (where.id && where.id === record.id) {
            return Promise.resolve(record);
          }
          return Promise.resolve(null);
        }),
    },
  } as unknown as PrismaClient;
}

describe('Admin Auth API (/api/admin/auth/*)', () => {
  beforeAll(async () => {
    const passwordHash = await bcrypt.hash('CorrectHorseBattery9!', 10);
    adminUserRecord = {
      id: 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
      email: 'admin@sahayasetu.org',
      passwordHash,
      role: 'ADMIN',
      createdAt: new Date('2026-12-03T00:00:00.000Z'),
    };
  });

  it('rejects unauthenticated GET /api/admin/auth/me with 401', async () => {
    const app = createApp(TEST_ENV, { prisma: createMockPrisma(() => adminUserRecord) });
    const res = await request(app).get('/api/admin/auth/me');

    expect(res.status).toBe(401);
    const body = apiErrorSchema.parse(res.body);
    expect(body.error.code).toBe('UNAUTHORIZED');
  });

  it('validates login input (400) and rejects invalid credentials (401)', async () => {
    const app = createApp(TEST_ENV, { prisma: createMockPrisma(() => adminUserRecord) });

    const invalidPayload = await request(app)
      .post('/api/admin/auth/login')
      .send({ email: 'not-an-email', password: '123' });
    expect(invalidPayload.status).toBe(400);
    expect(apiErrorSchema.parse(invalidPayload.body).error.code).toBe('VALIDATION_ERROR');

    const wrongPass = await request(app)
      .post('/api/admin/auth/login')
      .send({ email: 'admin@sahayasetu.org', password: 'wrong-password-123' });
    expect(wrongPass.status).toBe(401);
    expect(apiErrorSchema.parse(wrongPass.body).error.code).toBe('INVALID_CREDENTIALS');
  });

  it('logs in with HttpOnly cookie, serves /me without passwordHash, and clears cookie on logout', async () => {
    const app = createApp(TEST_ENV, { prisma: createMockPrisma(() => adminUserRecord) });
    const agent = request.agent(app);

    const loginRes = await agent
      .post('/api/admin/auth/login')
      .send({ email: 'Admin@SahayaSetu.org', password: 'CorrectHorseBattery9!' });

    expect(loginRes.status).toBe(200);
    expect(loginRes.headers['cache-control']).toBe('no-store');
    const loginBody = adminAuthResponseSchema.parse(loginRes.body);
    expect(loginBody.data.user).toEqual({
      id: adminUserRecord.id,
      email: 'admin@sahayasetu.org',
      role: 'ADMIN',
      createdAt: '2026-12-03T00:00:00.000Z',
    });
    expect(JSON.stringify(loginRes.body)).not.toContain('passwordHash');

    const setCookieHeader = loginRes.headers['set-cookie'];
    expect(Array.isArray(setCookieHeader)).toBe(true);
    expect(setCookieHeader?.[0]).toContain('HttpOnly');
    expect(setCookieHeader?.[0]).toContain('SameSite=Lax');

    const meRes = await agent.get('/api/admin/auth/me');
    expect(meRes.status).toBe(200);
    expect(adminAuthResponseSchema.parse(meRes.body).data.user.email).toBe('admin@sahayasetu.org');

    const logoutRes = await agent.post('/api/admin/auth/logout');
    expect(logoutRes.status).toBe(200);
    expect(adminLogoutResponseSchema.parse(logoutRes.body).data.loggedOut).toBe(true);

    const afterLogoutMe = await agent.get('/api/admin/auth/me');
    expect(afterLogoutMe.status).toBe(401);
  });

  it('enforces 5 attempts per 15 minutes rate limit on login', async () => {
    const app = createApp(TEST_ENV, { prisma: createMockPrisma(() => adminUserRecord) });

    for (let attempt = 1; attempt <= 5; attempt += 1) {
      const res = await request(app)
        .post('/api/admin/auth/login')
        .send({ email: 'admin@sahayasetu.org', password: 'wrong-password-123' });
      expect(res.status).toBe(401);
    }

    const blocked = await request(app)
      .post('/api/admin/auth/login')
      .send({ email: 'admin@sahayasetu.org', password: 'CorrectHorseBattery9!' });
    expect(blocked.status).toBe(429);
    expect(apiErrorSchema.parse(blocked.body).error.code).toBe('RATE_LIMITED');
  });

  it('enforces role checks (403 for EDITOR on ADMIN-only routes)', async () => {
    const editorRecord: AdminUser = {
      ...adminUserRecord,
      id: 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb',
      email: 'editor@sahayasetu.org',
      role: 'EDITOR',
    };

    const app = createApp(TEST_ENV, { prisma: createMockPrisma(() => editorRecord) });
    const loginRes = await request(app)
      .post('/api/admin/auth/login')
      .send({ email: 'editor@sahayasetu.org', password: 'CorrectHorseBattery9!' });
    expect(loginRes.status).toBe(200);

    const rawSetCookie: unknown = loginRes.headers['set-cookie'];
    const cookieHeader =
      Array.isArray(rawSetCookie) && typeof rawSetCookie[0] === 'string' ? rawSetCookie[0] : '';
    expect(cookieHeader.length).toBeGreaterThan(0);

    // Mount a small role-gated check sharing the auth middlewares to verify 403 behavior.
    const roleApp = express();
    roleApp.use(cookieParser());
    roleApp.get('/admin-only', requireAdminAuth(TEST_ENV), requireRole('ADMIN'), (_req, res) => {
      res.json({ ok: true });
    });
    roleApp.use(errorHandler);

    const forbiddenRes = await request(roleApp).get('/admin-only').set('Cookie', cookieHeader);
    expect(forbiddenRes.status).toBe(403);
    expect(apiErrorSchema.parse(forbiddenRes.body).error.code).toBe('FORBIDDEN');
  });
});
