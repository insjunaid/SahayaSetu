# PRD — Product Requirements

## Problem
Students face stress, anxiety, loneliness. They don't know who to call, don't trust random numbers on Google, and fear judgment — so they stay silent.

## Solution
One calm, beautiful, anonymous **website** (not a mobile app; responsive, opens in any browser) with (1) verified helplines found fast, (2) self-help tools, (3) stigma-free learning content.

## Target users
- Primary: students 16–25 (India), mostly on mobile, mixed network quality.
- Secondary: friends/family wanting to support someone; admins/volunteers maintaining data.

## Goals
- Find a relevant helpline in **≤ 3 taps / 10 seconds**.
- Zero sign-up. Zero tracking.
- Works offline for helpline numbers.
- Feels calming and premium ("wow") without being heavy.

## Non-goals (v1)
Native/mobile app, app-store release, Chat/therapy, user accounts, diagnosis, AI counselling, social feed, appointment booking.

## Scope v1 (MVP → Full)
1. Helpline directory (filters: state, language, 24/7, category; search; call button; last-verified; source).
2. Self-help: breathing exercise, mood tracker (local), tips (exam stress, sleep, anxiety).
3. Awareness: myth vs fact cards, stories, "how to support a friend" guide.
4. Dashboard: mood graph, daily quote, quick-access helplines.
5. Admin panel for verified data.
6. Languages EN/HI/KN, dark mode, PWA offline, SOS + 112 always visible.

## Success metrics (qualitative for a student project)
Lighthouse ≥ 90 (Perf/A11y/Best Practices/SEO/PWA); all helplines have verified date; usable with JS-light offline shell.

## Risks
Wrong numbers (mitigate: verified-only, admin audit, verification date) · users in crisis (mitigate: 112/SOS, calm crisis page) · privacy (mitigate: local-only mood data).
