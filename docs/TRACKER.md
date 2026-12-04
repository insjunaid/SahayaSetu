# TRACKER — live progress (agent updates after EVERY task)

**Current phase:** 8 — Admin (complete)
**Last updated:** 2026-12-03
**Next task:** P9-1

Legend: [ ] todo · [~] in progress · [x] done · [!] blocked (add note)

## Phase 1 — Foundation
- [x] P1-1 (website, not native app) Init pnpm monorepo (client, server, packages/shared), TS strict, ESLint, Prettier, Husky
- [x] P1-2 Client: Vite + React + Tailwind + Router + TanStack Query + Zustand + i18next scaffolds
- [x] P1-3 Design tokens, gradients, dark mode toggle, fonts (self-hosted)
- [x] P1-4 Base UI kit (Button, GlassCard, Chip, Toggle, Modal/BottomSheet, Toast, Skeleton, Badge)
- [x] P1-5 Root layout: header/tab bar, footer disclaimer, emergency strip, **SOS FAB + sheet**
- [x] P1-6 Page transitions (Framer Motion) + reduced-motion handling
- [x] P1-7 Server: Express app, config/env (Zod), helmet/cors/rate-limit, error middleware, /health
- [x] P1-8 Prisma schema + migrations + docker-compose Postgres + `.env.example`

## Phase 2 — Helplines (core value)
- [x] P2-1 Seed script from CONTENT_GUIDE (status NEEDS_REVIEW where marked verify)
- [x] P2-2 API: GET /helplines, /helplines/:slug, /helplines/export + tests
- [x] P2-3 Helplines page: cards, Call/Copy, verified date, source link, 24/7 + stale badges
- [x] P2-4 Filters (state, language, 24/7, category, search) synced to URL
- [x] P2-5 Quick-access helplines component (reused on dashboard)

## Phase 3 — Self-help
- [x] P3-1 Breathing exercise (presets, animated circle, a11y fallback)
- [x] P3-2 Mood tracker (IndexedDB), check-in form, export/delete
- [x] P3-3 Mood graph (7/30 days) + gentle streak + gentle support suggestion card
- [x] P3-4 Tips pages (4 categories)

## Phase 4 — Awareness
- [x] P4-1 Myth vs Fact flip cards + API
- [x] P4-2 Stories + content-warning + API
- [x] P4-3 Support-a-friend guide
- [x] P4-4 Daily quote (API + offline fallback)

## Phase 5 — Dashboard & Settings
- [x] P5-1 Dashboard bento layout (greeting, quote, mood graph, quick helplines, breathe, myth of the day)
- [x] P5-2 Settings (language, theme, reduced motion, clear data), About, Privacy page

## Phase 6 — i18n
- [x] P6-1 Extract all strings to en.json
- [x] P6-2 hi.json + kn.json (mark _needsReview), language switcher, html lang, Indic fonts
- [x] P6-3 Translated dynamic content fields + fallback chain

## Phase 7 — Offline/PWA
- [x] P7-1 vite-plugin-pwa, manifest, icons, offline.html
- [x] P7-2 Runtime caching + fallback-helplines export script
- [x] P7-3 Offline badge, update toast, Playwright offline test

## Phase 8 — Admin
- [x] P8-1 Auth (login/logout/me), seed admin, roles, rate-limit
- [x] P8-2 Helpline CRUD + verify button + stale list
- [x] P8-3 Myths/Tips/Stories/Articles/Quotes CRUD
- [x] P8-4 Audit log + reports view

## Phase 9 — Polish & QA
- [ ] P9-1 Accessibility pass (axe, keyboard, contrast)
- [ ] P9-2 Performance pass (code-split, images, Lighthouse ≥ 90)
- [ ] P9-3 E2E suite (incl. SOS on every route)
- [ ] P9-4 Release checklist from TESTING_QA.md

## Phase 10 — Deploy
- [ ] P10-1 CI workflow
- [ ] P10-2 Deploy DB + API + client, set env
- [ ] P10-3 README with setup + screenshots

## Blockers / Questions for user
(none yet)

## Session Log (newest first; one line each: date — what was done — what's next)
- 2026-12-03 — P8-4: Added anonymous POST /api/reports + HelplineCard report issue modal, GET /api/admin/audit-logs + GET /api/admin/reports, AdminAuditPanel tab in lazy /admin UI, and server/client tests; lint/typecheck/tests/build pass — Next: P9-1 (Accessibility pass: axe, keyboard, contrast).
- 2026-12-03 — P8-3: Built CRUD endpoints and lazy AdminContentPanel tabs for Myths, Tips, Stories (draft->publish), Articles, and Quotes with 3-language preview, missing-translation flags, confirm archive modals, and AuditLog writes; lint/typecheck/tests/build pass — Next: P8-4 (Audit log + reports view).
- 2026-12-03 — P8-2: Added admin helpline CRUD, /verify endpoint, >180-day stale list, AuditLog recording, 3-language preview/missing-translation warnings, confirm deactivate dialog, and tests; lint/typecheck/tests/build pass — Next: P8-3 (Myths/Tips/Stories/Articles/Quotes CRUD).
- 2026-12-03 — P8-1: Implemented admin cookie-JWT auth (/admin/auth/login, logout, me), login rate-limiter (5/15m), role middleware (ADMIN/EDITOR), bcrypt cost-12 admin seeding, lazy-loaded /admin login UI, and tests; lint/typecheck/tests/build pass — Next: P8-2 (Helpline CRUD + verify button + stale list).
- 2026-12-03 — P7-3: Added OfflineStatusBanner ("Offline — showing saved numbers (last updated {date})"), non-forced SwUpdateWatcher prompt toast with Refresh button, unit tests, and Playwright offline SW E2E test (SOS 112/14416, helplines, breathe); lint/typecheck/tests/build/e2e pass — Next: P8-1 (Admin Auth login/logout/me, seed admin, roles, rate-limit).
- 2026-12-03 — P7-2: Added Workbox StaleWhileRevalidate runtime caching (content-v1, 7d) for public helpline/awareness endpoints, swRoutes matcher tests, and DB-or-seed export-fallback script + tests; lint/typecheck/tests/build pass — Next: P7-3 (Offline badge, update toast, Playwright offline test).
- 2026-12-03 — P7-1: Configured vite-plugin-pwa (injectManifest + client/src/sw.ts), web manifest, PNG/SVG icons, and self-contained offline.html with 112/14416/1800-599-0019 + disclaimer; lint/typecheck/tests/build pass — Next: P7-2 (Runtime caching + fallback-helplines export script).
- 2026-12-03 — P6-3: Added { en, hi, kn } dynamic translations across myths, tips, quotes, helplines, and support guide, normalized pickLocalizedText locale fallback (e.g. hi-IN -> hi -> en), and added RTL dynamic localization & fallback tests; lint/typecheck/tests/build pass — Next: P7-1 (vite-plugin-pwa, manifest, icons, offline.html).
- 2026-12-03 — P6-2: Completed full hi.json and kn.json (_needsReview: true), language parity & html[lang] tests, and Indic font wiring; lint/typecheck/tests/build pass — Next: P6-3 (Translated dynamic content fields + fallback chain).
- 2026-12-03 — P6-1: Audited all client components for hard-coded strings, completed en.json extraction, and added i18n completeness tests; lint/typecheck/tests/build pass — Next: P6-2 (hi.json, kn.json marked _needsReview, html lang, Indic fonts).
- 2026-12-03 — P5-2: Built LanguageSwitcher (header + settings), SettingsPage (language, theme, motion, clear-all-data modal), AboutPage, PrivacyPage (DPDP), and RTL tests; lint/typecheck/tests/build pass — Next: P6-1 (Extract all i18n strings to en.json).
- 2026-12-03 — P5-1: Built bento DashboardPage (time-of-day anonymous greeting, DailyQuoteCard, QuickHelplines, MoodGraphCard, BreatheShortcutCard, MythOfTheDayCard, learn links) + tests; lint/typecheck/tests/build pass — Next: P5-2 (Settings, About, Privacy pages).
- 2026-12-03 — P4-4: Added Quote shared schemas, GET /api/quotes/daily (deterministic by UTC date) + Supertest, fallback-quotes.json (30 quotes <= 140 chars), DailyQuoteCard, and tests; lint/typecheck/tests/build pass — Next: P5-1 (Dashboard bento layout).
- 2026-12-03 — P4-3: Added Article shared schemas, GET /api/articles/:slug + Supertest, SupportAFriendPage with 8 calm step cards and 112/14416 actions; lint/typecheck/tests/build pass — Next: P4-4 (Daily quote API + offline fallback).
- 2026-12-03 — P4-2: Added Story shared schemas, GET /api/stories (PUBLISHED only) + Supertest, StoriesPage with composite-story note and content-warning reveal gate; lint/typecheck/tests/build pass — Next: P4-3 (Support-a-friend guide).
- 2026-12-03 — P4-1: Added MythFact shared schemas, GET /api/myths endpoint + Supertest, accessible FlipCard UI, LearnTabs, MythsPage with share & source links, and tests; lint/typecheck/tests/build pass — Next: P4-2 (Stories + content-warning + API).
- 2026-12-03 — P3-4: Built Tips API (GET /api/tips) and TipsPage across Exam stress, Sleep, Anxiety, Loneliness with URL filter, when-to-seek-help callout, and tests; lint/typecheck/tests/build pass — Next: P4-1 (Myth vs Fact flip cards + API).
- 2026-12-03 — P3-3: Built MoodGraphCard (7/30-day SVG timeline, gentle streak) and GentleSupportCard (3+ low-mood days) with unit and RTL tests; lint/typecheck/tests/build pass — Next: P3-4 (Tips pages across 4 categories).
- 2026-12-03 — P3-2: Implemented local-only IndexedDB mood tracker (idb), MoodForm, MoodHistoryList with JSON export & delete-all modal, and privacy tests; lint/typecheck/tests/build pass — Next: P3-3 (Mood graph 7/30 days, gentle streak, gentle support suggestion card).
- 2026-12-03 — P3-1: Built BreathePage & BreathingCircle with 4-6, Box 4-4-4-4, 4-7-8 presets, cycle counter, optional haptic, reduced-motion progressbar fallback, disclaimer, and tests; lint/typecheck/tests/build pass — Next: P3-2 (Mood tracker IndexedDB, check-in form, export/delete).
- 2026-12-03 — P2-5: Built QuickHelplines (Tele-MANAS 14416, KIRAN 1800-599-0019, 112) mounted on home and tested with RTL; lint/typecheck/tests/build pass — Next: P3-1 (Breathing exercise).
- 2026-12-03 — P2-4: Added Select, SearchInput, EmptyState UI primitives, filterHelplines logic, sticky FilterBar synced to URL params, debounced search, and tests; lint/typecheck/tests/build pass — Next: P2-5 (Quick-access helplines component).
- 2026-12-03 — P2-3: Built HelplineCard & HelplinesPage with Call/Copy, verified date, source link, 24/7 & stale badges, fallback data, and RTL tests; lint/typecheck/tests/build pass — Next: P2-4 (URL-synced filters & kind empty state).
- 2026-12-03 — P2-2: Implemented HelplineService, HelplineController, GET /api/helplines, /helplines/export, /helplines/:slug with cache headers & Supertest tests; lint/typecheck/tests/build pass — Next: P2-3 (Helplines page, cards, Call/Copy, verified/stale badges).
- 2026-12-03 — P2-1: Added shared helpline Zod schemas/helpers and idempotent CONTENT_GUIDE seed script (NEEDS_REVIEW on verify items) with unit tests; lint/typecheck/tests/build pass — Next: P2-2 (GET /helplines, /helplines/:slug, /helplines/export + tests).
- 2026-12-03 — P1-8: Added Prisma PostgreSQL schema (all tables & GIN indexes), initial SQL migration, docker-compose.yml, and .env.example; prisma validate/generate + lint/typecheck/tests/build pass — Next: P2-1 (Seed script from CONTENT_GUIDE).
- 2026-12-03 — P1-7: Built Express app with Zod env config, helmet CSP, strict CORS, rate limiting, PII-redacted pino logger, AppError middleware, /api/health, and Supertest suite; lint/typecheck/tests/build pass — Next: P1-8 (Prisma schema, migrations, docker-compose Postgres, .env.example).
- 2026-12-03 — P1-6: Added Framer Motion page transitions, MotionConfig reduced-motion sync, and motion variants/tests in lib/motion.ts; lint/typecheck/tests/build pass — Next: P1-7 (Express server, env Zod, helmet/cors/rate-limit, error middleware, /health).
- 2026-12-03 — P1-5: Added RootLayout (EmergencyStrip, Header, MobileTabBar, Footer disclaimer, SosFab + SosSheet) with RTL tests; lint/typecheck/tests/build pass — Next: P1-6 (Framer Motion page transitions & reduced-motion handling).
- 2026-12-03 — P1-4: Built base UI kit (Button, GlassCard, Chip, Toggle, Modal/BottomSheet, ToastViewport, Skeleton, Badge) with RTL tests; lint/typecheck/tests/build pass — Next: P1-5 (Root layout, emergency strip, SOS FAB + sheet).
- 2026-12-03 — P1-3: Added CSS design tokens, light/dark pastel gradients, glassmorphism fallback, self-hosted @fontsource fonts (Inter/Poppins/Noto Sans Devanagari & Kannada), and ThemeToggle — Next: P1-4 (Base UI kit).
- 2026-12-03 — P1-2: Scaffolded React 18 + Vite + Tailwind + Router + TanStack Query + Zustand + i18next client with routes and RTL test; lint/typecheck/tests/build pass — Next: P1-3 (Design tokens, gradients, dark mode toggle, self-hosted fonts).
- 2026-12-03 — P1-1: Initialized pnpm monorepo (client, server, packages/shared) with strict TS, ESLint, Prettier, Husky, and Vitest; lint/typecheck/tests/build pass — Next: P1-2 (Client Vite/React/Tailwind/Router/Query/Zustand/i18next scaffold).
