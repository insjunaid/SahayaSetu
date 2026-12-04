# DECISIONS LOG (append only; newest at bottom)

| # | Date | Decision | Reason |
|---|---|---|---|
| 1 | start | PostgreSQL + Prisma over MongoDB | Relational filters on state/language/category |
| 2 | start | Mood entries stored on-device only (IndexedDB) | Anonymous, privacy-first; no login |
| 3 | start | Monorepo with pnpm, shared Zod package | Single source of truth for types |
| 4 | start | Self-hosted fonts, no third-party trackers | Privacy + offline |
| 5 | start | No AI chatbot in v1 | Safety, scope |
| 6 | start | Working title "SahayaSetu" | Placeholder; user may rename |
| 7 | 2026-12-03 | Moved `AGENTS.md` and `docs/` from `helpline-docs/` to repo root | Match `ARCHITECTURE.md` and `helpline-docs/README.md` root layout |
| 8 | 2026-12-03 | Set `"types": []` in `tsconfig.base.json` (and explicit `types` per package) | Prevent `tsc` from walking ancestor `node_modules/@types` outside the repo |
| 9 | 2026-12-03 | Approved `esbuild` build script via `allowBuilds` in `pnpm-workspace.yaml` | Required by pnpm v12 for Vite/Vitest `esbuild` postinstall |
| 10 | 2026-12-03 | Added `jsdom` to root `devDependencies` alongside `client` | Allows Vitest (installed at root) to resolve `jsdom` inside workspace on Windows without walking ancestor dirs |
| 11 | 2026-12-03 | Enabled React Router v6 `v7_startTransition` & `v7_relativeSplatPath` future flags | Clean transition path and zero console warnings |
| 12 | 2026-12-03 | Self-hosted fonts via `@fontsource/*` (Inter, Poppins, Noto Sans Devanagari/Kannada) | Zero external Google Fonts CDN calls; works offline |
| 13 | 2026-12-03 | Added `--primary-strong` (`#4B52C7`) and `--sos` (`#D13438`) text-fill tokens | Guarantees WCAG AA >= 4.5:1 contrast with white button text |
| 14 | 2026-12-03 | Approved `prisma`, `@prisma/engines`, `@prisma/client` in `pnpm-workspace.yaml` | Required by pnpm v12 for Prisma engine downloads and generation |
| 15 | 2026-12-03 | Generated initial PostgreSQL migration via `prisma migrate diff` | Allows clean `prisma migrate deploy` when Docker Postgres is started |
| 16 | 2026-12-03 | Exported `helplineListResponseSchema` from `@sahayasetu/shared` | Avoids duplicating Zod in client while validating API responses strictly |
| 17 | 2026-12-03 | Client filters fetched directory snapshot in-memory and falls back to `fallback-helplines.json` | Guarantees <300ms filter responsiveness and offline/no-API availability |
| 18 | 2026-12-03 | Used lightweight responsive SVG for the 7/30-day mood graph instead of Recharts | Permitted by `TECH_STACK.md`, keeps initial bundle compact (<200KB gz) and avoids ResizeObserver quirks |
| 19 | 2026-12-03 | Used `vite-plugin-pwa` `injectManifest` strategy with `client/src/sw.ts` | Enables `NetworkFirst` navigation fallback to cached shell and `offline.html`, explicit `SKIP_WAITING` prompt control, and workspace-contained SW bundling |
| 20 | 2026-12-03 | Used `bcryptjs` (cost 12) for password hashing on server | Produces standard cost-12 bcrypt hashes without native C++ build dependencies on Windows |

<!-- Agent: add rows here. Format: # | date | decision | reason -->
