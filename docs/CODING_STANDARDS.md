# CODING STANDARDS

- TypeScript `strict: true`; no `any`; prefer `unknown` + Zod parse at boundaries.
- Functional React components + hooks; one component per file; PascalCase files for components, camelCase for utils.
- Feature-folder structure (see ARCHITECTURE.md). No cross-feature imports except via `components/ui`, `lib`, `packages/shared`.
- Tailwind utility classes; reuse tokens (no hard-coded hex in components). Extract repeated class sets into `components/ui`.
- All text via i18n keys. All colors via CSS variables so dark mode works automatically.
- Accessibility first: semantic HTML, labels, aria, focus management in modals/sheets.
- Animations: Framer Motion variants in `lib/motion.ts`; always honor `useReducedMotion()`.
- API: thin controllers, logic in services, validation in middleware, errors via `AppError`.
- Naming: REST nouns plural; env via `config/env.ts` (validated with Zod).
- Commits: Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`), small and frequent. Branch per phase: `phase-1-foundation`, etc.
- Comments explain *why*, not *what*. No dead code, no TODOs without a tracker entry.
- Keep files < 250 lines; split when larger.
- Before finishing any task: `pnpm lint && pnpm typecheck && pnpm test && pnpm build`.
- Don't add dependencies lightly: justify in DECISIONS.md if not in TECH_STACK.md.
