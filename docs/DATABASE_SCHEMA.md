# DATABASE SCHEMA (PostgreSQL via Prisma)

> Mood entries are NOT stored here. See SAFETY_AND_PRIVACY.md.

## Tables
**Helpline**
- id (uuid), slug (unique), name (jsonb: {en,hi,kn}), description (jsonb), phone_primary (text), phone_alt (text[]), whatsapp (text?), website (text?), email (text?)
- category (enum: GENERAL, STUDENT, SUICIDE_PREVENTION, WOMEN, CHILD, SUBSTANCE, ELDERLY, EMERGENCY)
- is_24x7 (bool), hours_text (text?), languages (text[] ISO: en,hi,kn,ta,te,ml,bn,mr,...), 
- states (text[]; ["ALL"] for national), operated_by (text), source_url (text, required), 
- last_verified_at (date, required), verified_by (text), status (enum: ACTIVE, INACTIVE, NEEDS_REVIEW), priority (int, for ordering), created_at, updated_at

**MythFact**: id, myth (jsonb), fact (jsonb), source_url?, order, status
**Tip**: id, category (EXAM_STRESS, SLEEP, ANXIETY, LONELINESS, GENERAL), title (jsonb), body_md (jsonb), when_to_seek_help (jsonb?), order, status
**Story**: id, title (jsonb), body_md (jsonb), content_warning (bool), reviewed_by, status (DRAFT, PUBLISHED), published_at
**Article** (support-a-friend steps etc.): id, slug, title (jsonb), body_md (jsonb), type, status
**Quote**: id, text (jsonb), author?, status
**AdminUser**: id, email (unique), password_hash, role (ADMIN, EDITOR), created_at
**AuditLog**: id, admin_id, action, entity, entity_id, diff (jsonb), created_at
**VerificationReport** (optional v1.1, anonymous "number not working" flags): id, helpline_id, reason, created_at (no IP stored)

## Indexes
Helpline: (status), (is_24x7), GIN(states), GIN(languages), (category). 

## Rules
- A Helpline cannot be ACTIVE without `source_url` and `last_verified_at`.
- Soft-delete via status, never hard-delete helplines.
- Seed script loads `CONTENT_GUIDE.md` data (EN required; HI/KN may be marked NEEDS_REVIEW until translated).
