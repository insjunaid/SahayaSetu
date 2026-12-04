import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from './app.js';
import { parseEnv } from './config/env.js';

describe('Express server foundation', () => {
  const testEnv = parseEnv({
    NODE_ENV: 'test',
    PORT: '4000',
    CLIENT_ORIGIN: 'http://localhost:5173',
  });

  it('GET /api/health returns 200 with standard { data } envelope and security headers', async () => {
    const app = createApp(testEnv);
    const res = await request(app).get('/api/health').set('Origin', 'http://localhost:5173');

    expect(res.status).toBe(200);
    expect(res.headers['x-content-type-options']).toBe('nosniff');
    expect(res.headers['content-security-policy']).toContain("default-src 'self'");
    expect(res.headers['access-control-allow-origin']).toBe('http://localhost:5173');

    const body = res.body as { data: { status: string; service: string; timestamp: string } };
    expect(body.data.status).toBe('ok');
    expect(body.data.service).toBe('SahayaSetu');
    expect(typeof body.data.timestamp).toBe('string');
  });

  it('rejects disallowed CORS origins with 403 { error } envelope', async () => {
    const app = createApp(testEnv);
    const res = await request(app).get('/api/health').set('Origin', 'https://evil.example.com');

    expect(res.status).toBe(403);
    const body = res.body as { error: { code: string; message: string } };
    expect(body.error.code).toBe('FORBIDDEN_ORIGIN');
  });

  it('returns 404 { error } envelope for unknown routes without stack traces', async () => {
    const app = createApp(testEnv);
    const res = await request(app).get('/api/unknown-route');

    expect(res.status).toBe(404);
    const body = res.body as { error: { code: string; message: string } };
    expect(body.error.code).toBe('NOT_FOUND');
    expect(res.text).not.toContain('at ');
  });

  it('requires DATABASE_URL and JWT_SECRET in production env', () => {
    expect(() =>
      parseEnv({
        NODE_ENV: 'production',
        PORT: '4000',
        CLIENT_ORIGIN: 'https://sahayasetu.example.org',
      }),
    ).toThrow();
  });
});
