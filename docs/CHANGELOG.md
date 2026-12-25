# Changelog

Major changes to bring into projects already built from this template.

## v2.0.0

**Bring these into existing projects**

- Next.js 16.5.3. Versions 16.0.0 to 16.5.1 are affected by the December 15, 2026 security release.
- shadcn's Tailwind variants in `src/styles/shadcn.css`. Without them, separators, sliders, tabs, scroll areas and command rows are partly unstyled.
- `src/styles/base.css` is now in a CSS layer. The old link rule stopped every link from being underlined.
- `not-found.tsx`, `global-error.tsx` and Next's `retry()` replace the custom `ErrorBoundary`, which also caught `notFound()`.
- One TanStack Query client per request on the server (`getQueryClient`).
- App shell: themed toasts, a mobile menu button that no longer changes the saved desktop sidebar, the current page marked in the menu, and a skip link.

**New**

- One working database example, on Postgres instead of SQLite. The app still runs with no database.
- `src/env.ts`, `.env.example`, `AGENTS.md` and `CLAUDE.md`.
- Page titles from `APP_NAME`, and `src/app/robots.ts` instead of a WordPress `robots.txt`.
- `typecheck` script.

**Removed**

- The `shadcn` and `@types/jsdom` packages, the chat and profile placeholders, the dev error route, and `scripts/migrate.ts`.

## v1.0.0

- Initial release
