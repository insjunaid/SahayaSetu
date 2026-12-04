import { describe, expect, it } from 'vitest';
import { isPublicContentApiPathname } from './swRoutes';

describe('swRoutes public content cache matcher', () => {
  it('matches helpline and awareness read endpoints', () => {
    expect(isPublicContentApiPathname('/api/helplines')).toBe(true);
    expect(isPublicContentApiPathname('/api/helplines/export')).toBe(true);
    expect(isPublicContentApiPathname('/api/helplines/tele-manas')).toBe(true);
    expect(isPublicContentApiPathname('/api/myths')).toBe(true);
    expect(isPublicContentApiPathname('/api/tips')).toBe(true);
    expect(isPublicContentApiPathname('/api/quotes/daily')).toBe(true);
    expect(isPublicContentApiPathname('/api/stories')).toBe(true);
    expect(isPublicContentApiPathname('/api/articles/support-a-friend')).toBe(true);
  });

  it('excludes admin, auth, health, report, and non-api routes', () => {
    expect(isPublicContentApiPathname('/api/admin/helplines')).toBe(false);
    expect(isPublicContentApiPathname('/api/auth/login')).toBe(false);
    expect(isPublicContentApiPathname('/api/health')).toBe(false);
    expect(isPublicContentApiPathname('/api/reports')).toBe(false);
    expect(isPublicContentApiPathname('/helplines')).toBe(false);
  });
});
