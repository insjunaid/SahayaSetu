import { clientsClaim } from 'workbox-core';
import { ExpirationPlugin } from 'workbox-expiration';
import {
  cleanupOutdatedCaches,
  matchPrecache,
  precacheAndRoute,
  type PrecacheEntry,
} from 'workbox-precaching';
import { NavigationRoute, registerRoute } from 'workbox-routing';
import { NetworkFirst, StaleWhileRevalidate } from 'workbox-strategies';
import {
  CONTENT_CACHE_NAME,
  CONTENT_MAX_AGE_SECONDS,
  CONTENT_MAX_ENTRIES,
  isPublicContentApiPathname,
} from './lib/swRoutes';

interface SwMessageEvent {
  data?: {
    type?: string;
  };
}

interface SwGlobalScope {
  __WB_MANIFEST: (PrecacheEntry | string)[];
  addEventListener: (type: 'message', listener: (event: SwMessageEvent) => void) => void;
  skipWaiting: () => Promise<void>;
}

const swSelf = self as unknown as SwGlobalScope;

cleanupOutdatedCaches();
clientsClaim();

// Precache app shell, fonts, icons, offline.html, and bundled fallback/i18n data.
precacheAndRoute((self as unknown as SwGlobalScope).__WB_MANIFEST);

swSelf.addEventListener('message', (event) => {
  if (event.data?.type === 'SKIP_WAITING') {
    void swSelf.skipWaiting();
  }
});

// Runtime cache for public helpline and awareness API reads (7 days).
registerRoute(
  ({ request, url }) => request.method === 'GET' && isPublicContentApiPathname(url.pathname),
  new StaleWhileRevalidate({
    cacheName: CONTENT_CACHE_NAME,
    plugins: [
      new ExpirationPlugin({
        maxEntries: CONTENT_MAX_ENTRIES,
        maxAgeSeconds: CONTENT_MAX_AGE_SECONDS,
      }),
    ],
  }),
);

// Navigation: NetworkFirst, falling back to cached website shell, then standalone offline.html.
const navigationHandler = new NetworkFirst({
  cacheName: 'pages-v1',
  networkTimeoutSeconds: 4,
});

registerRoute(
  new NavigationRoute(
    async (options) => {
      try {
        return await navigationHandler.handle(options);
      } catch {
        const shell = await matchPrecache('/index.html');
        if (shell) {
          return shell;
        }
        const offlinePage = await matchPrecache('/offline.html');
        return offlinePage ?? Response.error();
      }
    },
    {
      denylist: [/^\/api\//],
    },
  ),
);
