# AGENTS.md — READ THIS FIRST, EVERY SESSION

You are the lead engineer building **SahayaSetu** (working title; rename freely in `docs/DECISIONS.md`): a calm, anonymous **Mental Health Helpline Directory & Awareness Website** for students in India.

> **This is a WEBSITE, not a mobile app.** Built as a responsive, mobile-friendly website that runs in any browser. No app store, no native/React Native/Flutter code, no install required. Offline support is a website enhancement (service worker) only. Always say "website" in code comments, docs, UI copy and README.

## Session protocol (MANDATORY)
1. Read `docs/TRACKER.md` → find the first unchecked task. That is your job.
2. Read ONLY the docs relevant to that task (map below). Do not guess; the docs are the source of truth.
3. Build in small, working increments. Run lint + tests + build before marking done.
4. Update `docs/TRACKER.md` (tick the task, add a Session Log line). Log any non-obvious choice in `docs/DECISIONS.md`.
5. If docs conflict, `docs/SAFETY_AND_PRIVACY.md` wins, then `docs/PRD.md`, then the rest. Ask the user only when truly blocked.
6. Never invent helpline numbers. Only use data from `docs/CONTENT_GUIDE.md` or entered via admin.

## Doc map
| Need | File |
|---|---|
| What & why, scope | `docs/PRD.md` |
| Features, acceptance criteria | `docs/FEATURES.md` |
| Stack & versions | `docs/TECH_STACK.md` |
| System design, folders | `docs/ARCHITECTURE.md` |
| DB tables | `docs/DATABASE_SCHEMA.md` |
| REST endpoints | `docs/API_SPEC.md` |
| Look & feel, components | `docs/UI_UX.md` |
| Languages | `docs/I18N.md` |
| Offline/PWA | `docs/OFFLINE_PWA.md` |
| Admin panel | `docs/ADMIN_PANEL.md` |
| Copy, seed data, myths, tips | `docs/CONTENT_GUIDE.md` |
| Safety, privacy, disclaimers | `docs/SAFETY_AND_PRIVACY.md` |
| Code style & rules | `docs/CODING_STANDARDS.md` |
| Tests & QA | `docs/TESTING_QA.md` |
| Deploy | `docs/DEPLOYMENT.md` |
| Progress | `docs/TRACKER.md` |
| Decisions log | `docs/DECISIONS.md` |

## Non-negotiables
- **SOS button + 112 visible on every screen**, all themes, all languages, offline too.
- **Not a replacement for professional help** disclaimer in footer and on key pages.
- **Anonymous by default**: no login for users, no PII, no third-party trackers/analytics.
- **Mood data stays on-device** (IndexedDB). Never sent to the server.
- **Every helpline shows a "last verified" date** and a source link.
- Accessibility: WCAG AA contrast, keyboard nav, `prefers-reduced-motion` respected.
- Calm tone in all copy. No alarming language, no medical claims, no diagnosis.
- TypeScript strict, no `any`, no secrets in git.

## Definition of done (every task)
Works on mobile 360px+ and desktop · light + dark · EN/HI/KN · lint/typecheck/tests pass · tracker updated.
