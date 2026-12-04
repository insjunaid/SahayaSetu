# FEATURES & ACCEPTANCE CRITERIA

## F1 Helpline Directory (`/helplines`)
- Card: name, number(s), description, languages, hours (24/7 badge), states covered, category, verified date, source link, **Call** (`tel:`), **Copy**.
- Filters: state (incl. "All India"), language, 24/7 toggle, category (General, Student, Women, Child, Suicide prevention, Substance, Elderly). Search by name.
- Filters are URL query params (shareable). Debounced search. Empty state is kind, suggests 14416 + 112.
- AC: results update < 300ms (client filter on cached data); works offline from cache; stale badge if verified > 180 days.

## F2 Emergency/SOS
- Fixed red SOS button on all pages → opens sheet: **Call 112**, **Call Tele-MANAS 14416**, "Breathe with me" link. Works offline.
- Persistent slim bar/footer line: "In emergency call 112".

## F3 Breathing Exercise (`/breathe`)
- Animated circle (Framer Motion) expand/hold/contract. Presets: Box 4-4-4-4, 4-7-8, Calm 4-6. Start/pause/reset, cycle counter, optional soft haptic. Reduced-motion fallback = text cues + progress bar.

## F4 Mood Tracker (`/mood`)
- One tap daily check-in (5 moods + optional note + tags like exam, sleep, family). Stored in IndexedDB only.
- Dashboard graph (7/30 days), streak (gentle, no guilt), export/delete-all buttons.
- AC: no network calls for mood; delete wipes everything.

## F5 Self-help Tips (`/tips`)
- Categories: Exam stress, Sleep, Anxiety, Loneliness. Short, actionable, with "when to seek help" note.

## F6 Myth vs Fact (`/learn/myths`)
- Flip cards (keyboard accessible). Share button copies text.

## F7 Stories (`/learn/stories`)
- Short, anonymized, editorially-reviewed recovery/coping stories. Content warning tag where needed. No method details of self-harm, ever.

## F8 Support a Friend (`/learn/support-a-friend`)
- Step guide: notice, ask, listen, don't fix, encourage help, when to call 112, take care of yourself.

## F9 Dashboard (`/`)
- Greeting (no name needed), daily quote (rotating from curated list, offline), mood graph card, quick helplines (Tele-MANAS, KIRAN, 112), breathe shortcut, myth of the day.

## F10 Settings
- Language, theme (light/dark/system), reduced motion, clear local data, about + disclaimer.

## F11 Admin (`/admin`) — see `ADMIN_PANEL.md`.

## F12 PWA/Offline — see `OFFLINE_PWA.md`.
