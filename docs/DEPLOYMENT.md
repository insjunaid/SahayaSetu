# DEPLOYMENT

## Environments
local → staging (optional) → production.

## Local
`pnpm i` → copy `.env.example` → start Postgres (docker compose provided) → `pnpm db:migrate` → `pnpm db:seed` → `pnpm dev` (client :5173, server :4000).

## Production (suggested free-tier)
- DB: Neon/Supabase Postgres (`DATABASE_URL`, SSL on)
- API: Render/Railway (`pnpm --filter server build && start`), env vars set, health check `/api/health`
- Client: Vercel/Netlify (`VITE_API_URL`), SPA fallback rewrite to index.html
- HTTPS only, HSTS, CSP, gzip/brotli.

## CI (GitHub Actions)
lint → typecheck → test → build → (main) deploy. Dependency audit weekly.

## Ops
Weekly reminder (add to tracker) to review stale helplines. Backups: enable provider daily backup. Keep `docker-compose.yml`, `Dockerfile` (server) in repo.
