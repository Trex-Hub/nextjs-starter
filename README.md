# nextjs-starter

A Next.js 16 starter for AI-agent-first development. It includes Better Auth, Postgres (dbmate), TanStack Query and Table, nuqs, zustand, zod, every shadcn/ui component and every EvilCharts chart for Recharts.

The notes feature is the reference implementation. Rules for coding agents are in [AGENTS.md](AGENTS.md); `CLAUDE.md` points to the same file.

## Setup

Requirements: Node 24+, pnpm, Postgres.

```bash
pnpm install
cp .env.example .env    # set DATABASE_URL, then BETTER_AUTH_SECRET (pnpm dlx auth secret)
pnpm db:up              # creates the database and runs migrations
pnpm dev
```

Open http://localhost:3000, sign up, and add a note.

## Scripts

| Script            | What it does                                               |
| ----------------- | ---------------------------------------------------------- |
| `pnpm dev`        | Starts the dev server (Turbopack, MCP at `/_next/mcp`).    |
| `pnpm lint`       | Runs Biome (formatting and lint), then `@shadcn/lint`.     |
| `pnpm lint:fix`   | Applies Biome's safe fixes and ESLint's fixes.             |
| `pnpm type-check` | Generates route types, then runs `tsc`.                    |
| `pnpm check`      | Runs lint, type-check and build. Run it before committing. |
| `pnpm db:new`     | Creates a dbmate migration.                                |
| `pnpm db:up`      | Applies migrations and updates `db/schema.sql`.            |
| `pnpm db:down`    | Rolls back the last migration.                             |

## Tooling

- **Biome** handles formatting and every code lint rule.
- **ESLint** runs only `@shadcn/lint`, which checks Tailwind classes against the theme and design system.
- **`.mcp.json`** connects agents to the running dev server through `next-devtools-mcp`.
- **Bundled docs:** Next.js ships version-matched docs in `node_modules/next/dist/docs/`. `AGENTS.md` points agents there.
- **Agent skills** live in `.agents/skills/`, with symlinks in `.claude/skills/`. `skills-lock.json` pins each skill to a commit. The "Skills and docs" table in `AGENTS.md` tells agents which skill or docs to read for each library.
  - Add one: `npx skills add <owner/repo> -s <skill> -a claude-code -a codex`
  - Update all: `npx skills update -p`
