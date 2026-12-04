# ARCHITECTURE

## Overview
```
[Browser: responsive website] --(HTTPS JSON)--> [Express API] --> [PostgreSQL]
   |  Service Worker caches website shell + /api/helplines snapshot
   |  IndexedDB: mood entries, settings (never leaves device)
[Admin UI] --(cookie JWT)--> [Express /api/admin/*]
```

## Monorepo layout
```
/
├─ AGENTS.md
├─ docs/                 # these md files
├─ package.json / pnpm-workspace.yaml
├─ packages/
│  └─ shared/            # zod schemas + TS types shared by client & server
├─ client/
│  ├─ public/ (icons, manifest, offline.html, fonts)
│  └─ src/
│     ├─ app/            # router, providers, layout
│     ├─ components/     # ui/ (Button, Card, GlassCard, Modal, Toggle), sos/, layout/
│     ├─ features/       # helplines/, breathe/, mood/, tips/, learn/, dashboard/, settings/, admin/
│     ├─ hooks/ lib/ (api, idb, utils) store/
│     ├─ i18n/ (en|hi|kn json)
│     ├─ styles/ (tokens.css, globals.css)
│     └─ data/ (fallback helplines.json, quotes.json)
└─ server/
   ├─ prisma/ (schema.prisma, migrations, seed.ts)
   └─ src/ (index.ts, app.ts, routes/, controllers/, services/, middleware/, config/, utils/)
```

## Key design decisions
1. **Local-first privacy**: mood entries only in IndexedDB.
2. **Offline-first helplines**: bundled `fallback helplines.json` (build-time export from DB seed) + runtime cache (stale-while-revalidate).
3. **Content in DB for admin-editable** (helplines, myths, tips, stories, quotes). Static fallbacks bundled for offline.
4. **i18n**: UI strings in JSON; content has translated fields (`*_en/hi/kn`) in DB or JSONB `translations`.
5. **Feature folders** own their components, hooks, api calls, tests.
6. **Shared Zod schemas** are the single contract for API types.
7. **SOS component is mounted in root layout**, independent of route data, so it can never fail to render.

## Request flow (helplines)
Client → TanStack Query `GET /api/helplines?state=&lang=&is247=` → server validates (Zod) → Prisma query → JSON. Failure/offline → serve cached or bundled JSON.

## Error handling
Central Express error middleware → `{error:{code,message}}`. Client shows calm toast + falls back to cache. Never show stack traces.

## Performance targets
LCP < 2.5s on 4G; JS initial < 200KB gz (code-split routes: admin, charts); images WebP/SVG.
