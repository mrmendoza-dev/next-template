# Next.js Template

A barebones full-stack starter: **Next.js 16** (App Router), **React 19**, **TypeScript**, **Tailwind CSS v4**, **shadcn/ui** on Base UI, **TanStack Query**, **Drizzle** on Postgres, **Biome**, **Vitest** and **Turborepo**, run with **Bun**.

## Start a project

```bash
git clone https://github.com/mrmendoza-dev/next-template.git my-app
cd my-app
bun install
bun run dev
```

Open http://localhost:3000. Nothing else is needed: the app runs without a database or environment variables.

Then make it yours:

1. Change `APP_NAME` and `APP_DESCRIPTION` in `src/lib/config.ts`, and `name` in `package.json`.
2. Replace `public/images/logo.svg` and `src/app/favicon.ico`.
3. Connect a database, or delete the example (both below).

## Database

The Examples page is one small feature from end to end: a table, a read in a server component, and a write through a validated Server Action.

1. Copy `.env.example` to `.env.local` and set `DATABASE_URL` to any Postgres database, such as Supabase or a local one.
2. Run `bun run db:migrate`.
3. Restart the dev server and open `/examples`.

After changing `src/lib/db/schema.ts`, run `bun run db:generate`, then `bun run db:migrate`.

**To remove the example**, delete `src/app/(app)/examples`, `src/app/api/v1/examples`, `src/components/examples`, `src/lib/examples`, `tests/api/examples.test.ts` and `tests/lib/create-example.test.ts`, its link in `AppSidebar.tsx` and in `HomeView.tsx`, and its table in `schema.ts`.

**To remove the database as well**, also delete `src/lib/db`, `drizzle` and `drizzle.config.ts`, the `db:*` scripts, and the `drizzle-orm`, `drizzle-kit` and `postgres` packages.

## Environment variables

All are optional locally. `src/env.ts` checks them when the app starts, and `.env.example` lists them.

| Variable              | Used for                                               |
| --------------------- | ------------------------------------------------------ |
| `DATABASE_URL`        | Postgres connection string                             |
| `SITE_URL`            | Absolute links in page metadata. Set it in production. |
| `NEXT_PUBLIC_API_URL` | Browser calls to an API on another origin              |

## Scripts

| Script                               | What it does                                            |
| ------------------------------------ | ------------------------------------------------------- |
| `bun run dev`                        | Dev server                                              |
| `bun run build` / `start`            | Production build and server                             |
| `bun run ci`                         | Lint, typecheck, test and build, as CI does             |
| `bun run lint` / `lint:fix`          | Biome check, or fix                                     |
| `bun run typecheck`                  | Route types, then TypeScript                            |
| `bun run test` / `test:watch`        | Vitest                                                  |
| `bun run db:generate` / `db:migrate` | Write a migration, or apply migrations                  |
| `bun run db:push` / `db:studio`      | Push the schema without a migration, or browse the data |

## Structure

```
src/
├── app/               Routes, layouts, error and not-found files, /api/v1
├── components/
│   ├── ui/            shadcn/ui kit
│   ├── layout/        App shell, sidebar, navbar
│   ├── feedback/      Error and not-found screens
│   └── <feature>/     Feature UI
├── contexts/          Client providers
├── hooks/
├── lib/
│   ├── db/            Schema and connection
│   └── <feature>/     Queries, actions and validation
├── styles/            CSS imported by app/globals.css
└── env.ts             Environment variables
drizzle/               SQL migrations
tests/                 Vitest
```

Conventions for people and coding agents are in `AGENTS.md`.

## Deploy

- **Netlify or Vercel:** import the repository. Next.js is detected and needs no configuration. Set `SITE_URL`, and `DATABASE_URL` if you use the database.
- **Your own server:** `bun run build`, then `bun run start` behind a reverse proxy.

Run `bun run db:migrate` against the production database before you deploy a schema change.

## License

MIT
