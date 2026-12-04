# UI / UX GUIDE — "Calm, soft, premium"

## Feeling
Safe, quiet, warm, non-clinical. Lots of whitespace. Never flashy-alarming (except the SOS button, which is calm-red, not neon).

## Design tokens (CSS variables; define in `styles/tokens.css`, map in `tailwind.config`)
Light:
- `--bg-from #EEF0FF` (lavender) → `--bg-via #E6F7F1` (mint) → `--bg-to #E3F2FD` (sky)
- `--surface rgba(255,255,255,0.55)` glass · `--border rgba(255,255,255,0.7)`
- `--text #1F2340` · `--text-muted #5B6082`
- `--primary #7C83F5` (soft indigo) · `--accent-mint #6FD3B1` · `--accent-sky #7CC4F2`
- `--sos #E5484D` (hover `#D13438`)
Dark:
- bg gradient `#12142B → #14231F → #0F1E2E` · surface `rgba(30,34,66,0.55)` · text `#EEF0FF` · muted `#A3A8CC`
Radius: cards 24px, buttons 16px, chips 999px. Shadows: soft, large blur, low opacity.

## Glassmorphism recipe
`backdrop-filter: blur(16px); background: var(--surface); border:1px solid var(--border); box-shadow: 0 8px 32px rgba(31,35,64,.08)`.
Provide solid-surface fallback when `backdrop-filter` unsupported. Keep text contrast ≥ 4.5:1 on glass.

## Typography
Headings Poppins/Nunito 600; body Inter 400/500; base 16px, line-height 1.6; Indic scripts get +0.05 line-height.

## Layout
- Mobile-first. Bottom tab bar on mobile (Home, Helplines, Breathe, Mood, Learn); top nav on ≥ 1024px.
- Dashboard grid: 1 col (mobile) → 2 (tablet) → 3-4 bento cards (desktop).
- Max content width 1200px.

## Always-visible elements
- **SOS FAB**: bottom-right (above tab bar), 56px, red, pulsing very subtly (disabled if reduced motion), label "SOS". Opens sheet: Call 112 / Call 14416 / Breathe.
- **Emergency strip**: footer + small top banner dismissible only per-session: "Emergency? Call 112".
- Disclaimer in footer: "Not a replacement for professional help."

## Motion (Framer Motion)
- Page transition: fade + 8px slide, 250ms ease-out.
- Cards: hover lift (translateY -4px, shadow up), tap scale .98.
- Staggered list entry 40ms.
- Breathing circle: scale 1→1.5 over inhale, hold, back; gradient glow.
- Respect `prefers-reduced-motion` (replace with opacity-only).

## Key screens
1. **Dashboard**: greeting, daily quote card, mood graph card, quick helplines (3 large call buttons), breathe shortcut, myth of the day.
2. **Helplines**: sticky glass filter bar (state select, language chips, 24/7 toggle, search); card list; each card with big green-ish Call button + "Verified: 12 Nov 2026" + source link.
3. **Breathe**: full-screen calm gradient, giant circle, preset chips.
4. **Mood**: 5 emoji faces row → note → save; chart below.
5. **Learn**: tabs Myths | Stories | Support a Friend | Tips.
6. **Settings**, **About/Disclaimer**, **Admin** (simpler, functional, still themed).

## Components to build (in `components/ui`)
Button (primary/secondary/ghost/sos), GlassCard, Chip, Toggle, Select, SearchInput, Modal/BottomSheet, Toast, Tabs, Skeleton, EmptyState, Badge (24/7, Verified, Stale), FlipCard, ThemeToggle, LanguageSwitcher.

## Accessibility
Touch targets ≥ 44px · focus rings visible · aria labels on icon buttons · `lang` attribute switches with language · color is never the only signal · screen-reader text for breathing phases · test with axe.

## Microcopy tone
Warm, short, human. "You're not alone." "Take your time." Avoid "suffering", "disorder", "crazy". Never say "you must".

## Empty/error states
Kind, with a next step (call, retry, breathe). Skeletons not spinners.
