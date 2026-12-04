# SAFETY & PRIVACY (highest priority doc)

## Safety
- SOS FAB + 112 on every route and in the offline shell. Add e2e test that fails if missing.
- Disclaimer in footer + About + Mood page + Breathe page.
- Crisis wording: calm, direct, no judgement: "If you are in immediate danger, call 112." Tele-MANAS 14416 offered next.
- Never provide self-harm methods or content that could trigger; use safe-messaging guidelines (no graphic detail, no glamorizing).
- No chatbot/AI counselling in v1. No pretending to be a clinician.
- Mood tracker must not "score" mental health or diagnose. If user logs low mood for several days, show a gentle, non-alarming suggestion card ("It might help to talk to someone — here are helplines"), nothing more.
- Report-a-bad-number flow (optional) → admin review within a week.

## Privacy (anonymous by design)
- No user accounts, no emails, no names, no IP storage in app DB, no cookies for users (only admin session cookie on /admin).
- No third-party analytics, ads, fonts CDN, or tracking pixels. If analytics ever added: self-hosted, cookieless, aggregate only, logged in DECISIONS.md.
- Mood entries/notes/settings: IndexedDB/localStorage on device only. Provide **Export** (JSON) and **Delete all** buttons.
- Server logs: no IPs in app logs retained long-term; no request bodies logged.
- Reports (`POST /reports`): store only helpline id + reason text; strip anything else.
- Align with India's DPDP Act principles (data minimisation, purpose limitation, clear notice). Add short Privacy page in plain language.

## Security
helmet, strict CORS, rate limits, Zod validation, parameterized queries (Prisma), markdown sanitized (DOMPurify/rehype-sanitize), bcrypt, httpOnly+secure+sameSite cookies, CSRF protection for admin mutations, dependency audit in CI, secrets only in env, CSP header that allows only self.

## Content integrity
Verified-only helplines, audit logs, stale badge after 180 days, source links visible.
