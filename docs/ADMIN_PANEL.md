# ADMIN PANEL (`/admin`, lazy-loaded chunk)

## Purpose
Keep data **verified**. Small trusted team only.

## Auth
Email + password → JWT in httpOnly, secure, sameSite cookie. bcrypt (cost 12). Rate-limit login (5/15min). Roles: ADMIN (all), EDITOR (content, no user mgmt). Seed first admin from env. No public signup. No link to admin in public nav.

## Screens
1. Login
2. Overview: counts, **stale helplines (>180 days)**, reports from users
3. Helplines: table + filters; create/edit form with Zod validation (source_url + last_verified_at required); "Mark verified today" button; deactivate
4. Myths/Facts, Tips, Stories (draft→publish), Articles, Quotes: CRUD
5. Audit log (who changed what)

## Rules
- Every write → AuditLog row.
- Number format validation (digits, `+`, `-`, spaces; toll-free pattern hint).
- Preview in all three languages before publishing; flag missing translations.
- Confirm dialogs for deactivate/delete.
- No analytics or user data shown (there is none).
