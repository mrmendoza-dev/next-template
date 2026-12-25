# Working in this repo

A barebones Next.js starter. Keep it small: add what the task needs, nothing for later.

## Commands

- `bun run dev` starts the app. It runs without a database or any `.env.local`.
- `bun run ci` runs lint, typecheck, tests and build. Run it before you call work done.
- `bun run lint:fix` fixes formatting and import order.
- `bun run db:generate` writes a migration after a change to `src/lib/db/schema.ts`. `bun run db:migrate` applies it.
- `bunx shadcn@latest add <name>` adds a UI component.

## Where things go

- `src/app`: routes only. A page reads its params and renders a component.
- `src/components/<feature>`: feature UI. `src/components/ui`: shadcn components, edited as little as possible.
- `src/lib/<feature>`: `queries.ts` (reads), `actions.ts` (writes), `validation.ts` (Zod schemas).
- `src/lib/db`: the schema and the connection.
- `src/env.ts`: every environment variable. Add new ones here, in `.env.example` and in `turbo.json`.
- `tests`: mirrors `src`.

## Conventions

- Components are arrow functions in PascalCase files, with named exports. Route files use default exports.
- Server components are the default. Add `"use client"` only for state, effects or browser APIs, as low in the tree as possible.
- Data a page needs to render: read it in a server component through `queries.ts`. Data the browser keeps fresh: TanStack Query.
- Writes: a Server Action that validates its input with Zod and returns expected errors as values. Check who is signed in there too, once the app has users.
- Route handlers under `/api/v1` are for callers outside the app.
- Start files that touch the database or secrets with `import "server-only"`.
- Missing records call `notFound()`. Unexpected errors are thrown and caught by `error.tsx`. Don't add custom error boundary classes: they swallow `notFound()`.
- Style with Tailwind and the tokens in `src/app/globals.css`. Put any plain CSS in a layer, or it overrides every utility.
- Icons come from `lucide-react`.

To add a feature, copy the shape of Examples: schema, queries, validation, actions, component, page, test.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
