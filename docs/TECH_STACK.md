# TECH STACK (decided — do not swap without logging in DECISIONS.md)

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript (strict) everywhere | safety, agent-friendly |
| Frontend | React 18 + Vite | fast, simple |
| Styling | Tailwind CSS (+ CSS variables for theme tokens) | rapid, consistent |
| Animation | Framer Motion | page transitions, breathing circle |
| Routing | React Router | |
| Data fetching | TanStack Query | caching, offline-friendly |
| State | Zustand (UI/settings) | tiny |
| Local DB | `idb` (IndexedDB) for mood entries | on-device privacy |
| i18n | i18next + react-i18next | EN/HI/KN |
| Charts | Recharts (or lightweight SVG) | mood graph |
| Icons | lucide-react | |
| PWA | vite-plugin-pwa (Workbox) | offline helplines |
| Backend | Node 20 LTS + Express | |
| Validation | Zod (shared schemas) | |
| DB | **PostgreSQL** | relational filters (state/language) |
| ORM | Prisma | migrations + types |
| Auth (admin only) | JWT in httpOnly cookie + bcrypt | |
| Security | helmet, cors, express-rate-limit | |
| Logging | pino (no PII) | |
| Tests | Vitest + React Testing Library, Supertest, Playwright (e2e), axe | |
| Lint/format | ESLint + Prettier + Husky/lint-staged | |
| Package mgr | pnpm workspaces (monorepo) | |
| Hosting (suggested) | Frontend: Vercel/Netlify · API: Render/Railway · DB: Neon/Supabase free | |

## Fonts
Inter (UI) + Poppins or Nunito (headings); Noto Sans Devanagari + Noto Sans Kannada for HI/KN. Self-host (no Google Fonts CDN call → privacy + offline).

## Why PostgreSQL (not Mongo)
Helplines are structured with many-to-many filters (state, language, category). Mood data is NOT in the DB (local only).

## Env vars (`.env.example` must exist)
`DATABASE_URL`, `JWT_SECRET`, `ADMIN_SEED_EMAIL`, `ADMIN_SEED_PASSWORD`, `CLIENT_ORIGIN`, `PORT`, `VITE_API_URL`.
