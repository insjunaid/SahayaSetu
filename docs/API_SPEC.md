# API SPEC (base `/api`, JSON, Zod-validated)

## Public (no auth, rate-limited, cacheable)
| Method | Path | Notes |
|---|---|---|
| GET | `/health` | liveness |
| GET | `/helplines` | query: `state`, `lang`, `is247`, `category`, `q`, `page`, `limit` |
| GET | `/helplines/:slug` | |
| GET | `/helplines/export` | full ACTIVE snapshot + `generatedAt`, used for offline cache |
| GET | `/myths` | |
| GET | `/tips?category=` | |
| GET | `/stories` | PUBLISHED only |
| GET | `/articles/:slug` | e.g. support-a-friend |
| GET | `/quotes/daily` | deterministic by date |
| POST | `/reports` | anonymous "number not working" (optional) |

Headers: `Cache-Control: public, max-age=300, stale-while-revalidate=86400`, ETag.

## Admin (cookie JWT, role-checked, strict rate-limit)
- `POST /admin/auth/login` · `POST /admin/auth/logout` · `GET /admin/auth/me`
- CRUD: `/admin/helplines`, `/admin/myths`, `/admin/tips`, `/admin/stories`, `/admin/articles`, `/admin/quotes`
- `POST /admin/helplines/:id/verify` (sets last_verified_at=today, verified_by)
- `GET /admin/audit-logs`, `GET /admin/reports`
- `GET /admin/helplines/stale` (older than 180 days)

## Response shape
Success: `{ data, meta? }` · Error: `{ error: { code, message, details? } }`
Status codes: 200/201/204, 400 validation, 401, 403, 404, 429, 500.

## Rules
Validate all inputs; sanitize markdown on render; no user-supplied data stored publicly; CORS locked to `CLIENT_ORIGIN`.
