# OFFLINE SUPPORT (website service worker)

> This is a **website**. Offline support uses a service worker so the site keeps working without network. Do NOT build a native app, and do not push users to install anything.

## Requirements
Helpline numbers, SOS sheet, breathing exercise, mood tracker, tips, myths and daily quotes work with no network after first load.

## Implementation (vite-plugin-pwa, Workbox)
- Precache: website shell, JS/CSS, fonts, icons, `offline.html`, i18n JSON, `data/fallback-helplines.json`, quotes.
- Runtime caching:
  - `/api/helplines*`, `/api/myths`, `/api/tips`, `/api/quotes*`: **StaleWhileRevalidate**, cache `content-v1`, maxAge 7 days.
  - Navigation: NetworkFirst with fallback to cached shell → `offline.html`.
- Build step: script `export-fallback` writes `client/src/data/fallback-helplines.json` from DB (or seed) so first-ever offline load still has numbers.
- Show subtle "Offline — showing saved numbers (last updated {date})" badge. Never block the SOS.
- Manifest: name, short_name, theme_color `#7C83F5`, background `#EEF0FF`, icons 192/512 (+maskable), `display: standalone`, `lang`.
- Update flow: "New version available — refresh" toast (no forced reload).
- Optional: a quiet "add shortcut to home screen" hint, shown once, dismissible. Never required.

## Testing
Lighthouse PWA pass · Playwright offline mode test: load → go offline → helplines, SOS, breathe still work.
