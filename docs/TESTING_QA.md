# TESTING & QA

## Layers
- Unit (Vitest): utils, i18n fallback, mood stats, filter logic, stale-date calc.
- Component (RTL): HelplineCard, FilterBar, SOS sheet, BreathingCircle phases, MoodForm.
- API (Supertest): every route incl. validation errors, auth, rate limit.
- E2E (Playwright): user finds Tele-MANAS via filters in ≤ 3 steps · language switch · dark mode · offline mode · SOS visible on every route · admin login + edit + verify.
- A11y: axe on every page (0 serious/critical), manual keyboard pass.
- Visual: check 360px, 768px, 1280px; light/dark; en/hi/kn.
- Lighthouse CI: ≥ 90 for Perf, A11y, Best Practices, SEO, PWA.

## Release checklist (blocking)
- [ ] Every helpline number re-verified against official source; dates updated
- [ ] SOS/112/disclaimer present in all 3 languages and offline
- [ ] HI/KN safety copy reviewed by a fluent speaker
- [ ] No console errors, no network calls on mood actions
- [ ] No third-party requests (check DevTools network)
- [ ] Admin default password removed; secrets rotated
- [ ] Lighthouse + axe pass
