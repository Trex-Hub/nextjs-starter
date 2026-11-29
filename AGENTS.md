<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# How this codebase is written

Match the code that is already here. The notes feature (`src/actions/note.service.ts` → `src/hooks/notes/` → `src/components/organisms/notes-table/`) is the reference implementation; copy its shape when adding a feature.

## Verify

After every change, run `pnpm lint` and `pnpm type-check` and fix every error. Before calling a feature done, run `pnpm check`, which also builds.

- `pnpm lint` runs Biome (formatting and all code rules) and then ESLint. ESLint only runs `@shadcn/lint` for Tailwind and design-system rules. `pnpm lint:fix` applies the safe fixes.
- While `pnpm dev` is running, the `next-devtools` MCP server in `.mcp.json` reports errors and compiles single routes without a full build.
- Check UI changes in a real browser with `agent-browser`.

## Data path

Every read and write takes the same path:

`src/actions/<domain>.service.ts` → `src/hooks/<domain>/use-<verb>-<noun>.ts` → component

- **Actions** (`'use server'`) are the only code that touches the database, Better Auth's server API or external `fetch`. Biome blocks `@/lib/db` and `pg` imports in `src/app`, `src/components` and `src/hooks`.
- **Actions return `ActionResult<T>`** from `@/lib/action-result` and never throw to the client, because Next.js replaces thrown messages with a generic one in production. Each action works in this order:
  1. Check the session: `const { user } = (await getSession()) ?? {};`
  2. Check the input: `if (!id) { return { success: false, error: 'Note ID is required' }; }`, or run `schema.safeParse(values)`.
  3. Do the work inside `try`. In `catch`, run `logger.error('Failed to create note:', error)` and return `{ success: false, error: 'Failed to create note' }`.
- **Hooks** wrap one action each in TanStack Query: `mutationFn: async (values: NoteFormValues) => unwrap(await createNote(values))`. `unwrap` turns a failed result back into an `Error`, so `onError` receives the action's message.
- **Query keys** come from `QUERY_KEYS` in `src/lib/constant.ts`. A mutation invalidates the keys it changes in `onSuccess`. Gate dependent queries with `enabled: !!id`.

State has three homes:

- **Server data:** TanStack Query, through the hooks above.
- **URL state:** search, filters, tabs, pagination, and the step of a multi-page flow live in nuqs `useQueryState`. Wrap a component that reads it in `<Suspense>`.
- **Shared client state:** a zustand store in `src/store/<name>-store.ts`. Use one only when the first two don't fit.

## Files and exports

- **One default export per file:** the thing the file is named for. Write it as an arrow `const` and export it at the bottom:

  ```tsx
  const NotesTable = () => {
    // ...
  };

  export default NotesTable;
  ```

- **Named exports** sit beside the default for the file's own types and small companions, such as `export type NoteFormValues` or `export const notesTableFeatures`.
- **Framework-shaped files** use the names the framework requires: `*.service.ts` exports named actions only, `proxy.ts` exports `proxy`, route handlers export `GET` and `POST`, and pages export `metadata`.
- **Names:**
  - Files are kebab-case (Biome enforces this), and a component is the PascalCase of its file name.
  - Hooks are `use-<verb>-<noun>.ts` inside a domain folder, such as `hooks/notes/use-get-notes.ts`.
- **Import paths:** always use `@/`.

## Component layers

- **`components/atoms`:** shadcn/ui, generated. Add one with `pnpm dlx shadcn@latest add <name>` and keep the files as generated. Biome's linter and the strict `@shadcn/lint` rules skip this folder.
- **`components/molecules`:** a few atoms doing one job, such as `sign-out-button.tsx`.
- **`components/organisms/<name>/`:** a feature block. The folder holds the organism, its parts, and its skeleton loader (`notes-table.tsx`, `notes-table-columns.tsx`, `notes-table-loader.tsx`).
- **`app/**/page.tsx`:** a server component. It sets `metadata` and composes organisms. `'use client'` goes on the organism, not the page.

## Imports

Order imports in groups:

1. Packages, with no header.
2. Project imports, grouped under uppercase headers named after their folder, in this order: `// ATOMS`, `// MOLECULES`, `// ORGANISMS`, `// PROVIDERS`, `// HOOKS`, `// ACTIONS`, `// STORE`, `// LIB`, `// SCHEMA`, `// CONSTANTS` (for `@/lib/constant`), `// TYPES` (type-only imports), `// STYLES`.
3. `lucide-react` under `// ICONS`, then `sonner` under `// TOAST`.

Biome's import sorting is off so these groups stay as written.

```tsx
'use client';

import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
// ATOMS
import { Button } from '@/components/atoms/button';
// HOOKS
import useCreateNote from '@/hooks/notes/use-create-note';
// SCHEMA
import noteFormSchema, { type NoteFormValues } from '@/schema/note';
// TOAST
import { toast } from 'sonner';
```

## Naming

- **Domain names over generic ones:** `registeredWebhook` instead of `primaryWebhook`, and `NotesTableColumns` instead of `columns`.
- **Event handlers:** `handleDelete`, `handleSearchChange`. A form's submit handler is `onSubmit`.
- **Schemas:** `noteFormSchema` with its inferred type `NoteFormValues`.
- **Constant objects** are SCREAMING_CASE: `QUERY_KEYS`, `ROUTES`.
- **Row types** in `src/types` keep the database column names: `user_id`, `created_at`.

## Destructuring

Destructure where a value is used, with defaults and renames:

```ts
const { mutate: createNote, isPending } = useCreateNote();
const { data: notes = EMPTY_NOTES, isError, error } = useGetNotes();
const { user } = (await getSession()) ?? {};
const { NOTES } = QUERY_KEYS;
```

## UI feedback

- **Callbacks per call:** pass `onSuccess` and `onError` to `mutate` at the call site. `onError` destructures the message with a fallback:

  ```ts
  createNote(values, {
    onSuccess: () => {
      form.reset();
      toast.success('Note added');
    },
    onError: ({ message = 'Failed to add note' }) => {
      toast.error(message);
    },
  });
  ```

- **Buttons** use `disabled={isPending}`, and the label follows the state: `{isPending ? 'Adding...' : 'Add note'}`.
- **Loading** is an early return of a skeleton that mirrors the real layout: `if (isPending) { return <NotesTableLoader />; }`. Reuse the same loader as the `<Suspense fallback>` and in `loading.tsx`.
- **Conditional JSX** uses a ternary ending in `null`: `{isInvalid ? <FieldError /> : null}`.

## Forms

- Build forms with react-hook-form, `zodResolver`, `Controller`, and the shadcn `Field` atoms, and always pass `defaultValues`.
- The schema lives in `src/schema/<name>.ts`. The schema is the default export; `XFormValues = z.infer<...>` is a named export.
- The action validates the same schema again with `safeParse`.

## Styling

- Put Tailwind classes inline and merge them with `cn()` from `@/lib/utils`.
- Use theme tokens such as `text-muted-foreground`, `bg-primary` and `text-destructive`. New tokens go in `src/app/globals.css`.
- `@shadcn/lint` rejects these:
  - raw palette colors
  - arbitrary values
  - inline styles
  - classes that restyle an atom beyond layout

  When it flags an atom, use the atom's `variant` or `size` prop, or put the classes on a plain wrapper `div`. Read the rule message, which names the fix.

## Comments

- **Explain the why:** add a comment when the reason isn't visible in the code, such as a workaround, an ordering requirement or a security boundary. `src/proxy.ts` and `EMPTY_NOTES` in `notes-table.tsx` are examples.
- **Label long JSX:** short section markers are fine, such as `{/* Search skeleton */}`.
- **Delete dead code:** remove unused code rather than commenting it out.

## Logging

Use `logger` from `@/lib/logger`; Biome blocks `console`. Actions call `logger.error` before returning a failure.

## Routing and auth

- **The proxy** (`src/proxy.ts`) only checks that a session cookie exists. The real check is the `getSession()` call in every action.
- **Routes:**
  - Every route is in `ROUTES` in `src/lib/constant.ts`; public ones are also in `PUBLIC_ROUTES`.
  - Use `ROUTES.X` for every `href` and `router.push`. `typedRoutes` checks them.
- **Route groups** split the app into `(auth)` and `(protected)`.
- **Parallel route slots (`@name`):**
  - Use a slot only for a section that navigates or streams on its own, renders based on a condition, or intercepts a route for a modal. Header, footer and other always-visible parts are components imported into the layout.
  - Every slot needs a `default.tsx` or the build fails. It can return `null`, call `notFound()`, or re-export the page with `export { default } from './page';`.
- **Cache Components is on:** anything dynamic must sit under `<Suspense>` or in a `'use cache'` scope. That includes `headers()`, `cookies()`, search params and uncached fetches. When the build reports blocking or uncached data, read the error's linked guide in `node_modules/next/dist/docs/`.

## Database

- Postgres through the `pg` pool in `@/lib/db`. Write raw SQL with `$1` parameters, inside actions only.
- **Migrations** use dbmate:
  1. `pnpm db:new <name>` creates the file.
  2. Write the `-- migrate:up` and `-- migrate:down` sections in `db/migrations/`.
  3. `pnpm db:up` applies it and regenerates `db/schema.sql`. Commit that file.
- **Better Auth tables:** after changing auth plugins or fields in `src/lib/auth.ts`, generate the SQL with `pnpm dlx auth@latest generate --output <file>` and move it into a new dbmate migration.

## Library versions newer than your training data

- **TanStack Table v9:**
  - Build tables with `useTable({ features, columns, data })` and `tableFeatures({...})`.
  - Define columns with `createColumnHelper<typeof features, Row>()`, and render cells with `<table.FlexRender />`.
  - The v8 APIs `useReactTable`, `getCoreRowModel` and `flexRender` no longer exist.
  - Keep `data` and `columns` referentially stable.
  - Guides are in `node_modules/@tanstack/react-table/skills/`.
- **Zod 4:** top-level `z.email()` and `z.url()`; pass the message as a string argument.
- **shadcn/ui v4 (Radix):**
  - Forms use the `Field` atoms; there is no `Form` atom.
  - `components.json` points `ui` at `@/components/atoms`.
- **Better Auth:**
  - On the server, call `auth.api.*` with `headers: await headers()`.
  - Docs index: https://better-auth.com/llms.txt.
- **Charts:** EvilCharts, a shadcn registry built on Recharts.
  - Add a chart with `pnpm dlx shadcn@latest add @evilcharts/recharts-<chart>`.
  - Docs index: https://evilcharts.com/llms.txt.
- **nuqs:** `useQueryState('q', parseAsString.withDefault(''))`. The adapter is already in the root layout.

## Commits

Write `type(scope): lowercase summary`, for example `feat(notes): add delete button`. Use `feat`, `fix`, `refactor`, `chore` or `docs`.
