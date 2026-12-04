export const CONTENT_CACHE_NAME = 'content-v1';
export const CONTENT_MAX_AGE_SECONDS = 7 * 24 * 60 * 60;
export const CONTENT_MAX_ENTRIES = 64;

const PUBLIC_CONTENT_API_PATTERN =
  /^\/api\/(helplines(\/.*)?|myths|tips|quotes(\/.*)?|stories|articles(\/.*)?)$/;

/**
 * Matches public, anonymous read-only content API endpoints eligible for offline
 * StaleWhileRevalidate caching. Admin, auth, health, and report routes are excluded.
 */
export function isPublicContentApiPathname(pathname: string): boolean {
  return PUBLIC_CONTENT_API_PATTERN.test(pathname);
}
