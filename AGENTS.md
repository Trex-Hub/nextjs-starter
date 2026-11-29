<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# How this codebase is written

Match the code that is already here. The notes feature (`src/actions/note.service.ts` → `src/hooks/notes/` → `src/app/(protected)/notes/`) is the reference implementation; copy its shape when adding a feature.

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
- **Hooks hold data logic only:** call the action, unwrap it, and invalidate or clear query keys. Every UI reaction belongs in the component or page that calls the hook. That covers toasts, `router.push`, `form.reset()` and local state. Biome blocks `sonner` and `next/navigation` imports in `src/hooks`.
- **Hook names** follow what the hook does to the data. The action it wraps uses the same verb, so `useCreateNote` wraps `createNote`:

  | The hook...       | File                     |
  | ----------------- | ------------------------ |
  | fetches data      | `use-get-<noun>.ts`      |
  | adds data         | `use-create-<noun>.ts`   |
  | changes data      | `use-update-<noun>.ts`   |
  | removes data      | `use-delete-<noun>.ts`   |

- **Query keys** come from `QUERY_KEYS` in `src/lib/constant.ts`. A mutation invalidates the keys it changes in `onSuccess`. Gate dependent queries with `enabled: !!id`.

State has three homes:

- **Server data:** TanStack Query, through the hooks above.
- **URL state:** search, filters, tabs, pagination, and the step of a multi-page flow live in nuqs `useQueryState`. Wrap a component that reads it in `<Suspense>`.
- **Shared client state:** a zustand store in `src/store/<name>-store.ts`. Use one only when the first two don't fit.

## Files and exports

- **Declare first, export at the bottom.** Write every declaration without `export`, with components and functions as arrow `const`s. End the file with its exports in this order: the default, then one list of values, then one list of types:

  ```ts
  const noteFormSchema = z.object({
    // ...
  });

  type NoteFormValues = z.infer<typeof noteFormSchema>;

  export default noteFormSchema;
  export type { NoteFormValues };
  ```

- **The default export** is the thing the file is named for: a component, hook, schema or lib module.
- **Collection files have no default.** `*.service.ts`, `src/lib/constant.ts` and `src/types/*.ts` hold several equal parts and end with a named list only, such as `export { getNotes, createNote, deleteNote };`.
- **Build-time exports stay inline.** Next.js reads some exports while building and fails if they are in a list. Write these as `export const` where they are declared:
  - `config` in `proxy.ts`
  - route segment config such as `runtime` or `maxDuration`
- **Names:**
  - Files are kebab-case (Biome enforces this), and a component is the PascalCase of its file name. Pages, layouts and other special files are named after their route instead: `SignIn` and `SignInLayout` in `sign-in/`, `RootError` and `RootNotFound` in `app/`.
  - Hooks live in a domain folder, such as `hooks/notes/use-get-notes.ts`, and are named as described under Data path.
- **Import paths:** use `@/`, except that files in the same route folder import each other with `./`.

## Pages and components

Build for the code that exists, not for reuse that might come later.

- **A page is written in its own `page.tsx`.** Don't create a component whose only job is to be rendered by one page.
- **A page that is entirely interactive** is a `'use client'` `page.tsx`. Its `metadata` goes in a `layout.tsx` beside it, because a client file can't export `metadata`:

  ```tsx
  const metadata: Metadata = {
    title: 'Sign in',
  };

  const SignInLayout = ({ children }: { children: ReactNode }) => children;

  export default SignInLayout;
  export { metadata };
  ```

- **A page that has server work stays a server component** and moves only its interactive parts into client files. Server work means things like a `<Suspense>` boundary or a `redirect()` after reading `searchParams`. `notes/page.tsx` is the example: it sets the layout and wraps `NotesTable` in `<Suspense>`.
- **Parts used by one route live in that route folder**, next to `page.tsx`. `notes/` holds `note-form.tsx`, `notes-table.tsx`, `notes-table-columns.tsx`, `notes-table-loader.tsx` and the two buttons. Next.js only routes `page.tsx` and `route.ts`, so the other files are safe there.
- **Error and not-found screens:** `src/app/error.tsx` and `src/app/not-found.tsx` cover the whole app.
  - Call `notFound()` when a record doesn't exist. Add a route-level `error.tsx` or `not-found.tsx` only when that route needs a different screen.
  - `error.tsx` is `'use client'`, takes `{ error, retry }`, and logs with `logger.error`. It doesn't catch errors from the `layout.tsx` in its own folder; put it in the parent folder for that.
  - These screens only catch render errors. Query and mutation errors don't reach them; show those with a toast as described under UI feedback.
- **Move a part to `src/components/` only when a second route needs it:**
  - `components/atoms`: shadcn/ui, generated. Add one with `pnpm dlx shadcn@latest add <name>` and keep the files as generated. Biome's linter and the strict `@shadcn/lint` rules skip this folder.
  - `components/molecules`: a few atoms doing one job, shared by several routes.
  - `components/organisms/<name>/`: a shared feature block, with its parts and skeleton loader in the same folder.

## Imports

Order imports in groups:

1. Packages, with no header.
2. Project imports, grouped under uppercase headers named after their folder, in this order: `// ATOMS`, `// MOLECULES`, `// ORGANISMS`, `// PROVIDERS`, `// HOOKS`, `// ACTIONS`, `// STORE`, `// LIB`, `// SCHEMA`, `// CONSTANTS` (for `@/lib/constant`), `// TYPES` (type-only imports), `// STYLES`, then `// LOCAL` for `./` imports from the same route folder.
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

- **Callbacks per call:** the component that calls `mutate` passes its own `onSuccess` and `onError`. `onError` destructures the message with a fallback:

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

## Skills and docs

Several of these libraries are newer than your training data. Before writing code with one, read its entry:

| Library         | Read first                                                                                                     |
| --------------- | -------------------------------------------------------------------------------------------------------------- |
| Next.js         | `node_modules/next/dist/docs/`. To check a running page, use the `next-dev-loop` skill.                        |
| shadcn/ui       | the `shadcn` skill                                                                                             |
| Better Auth     | the `better-auth-best-practices` and `email-and-password-best-practices` skills                                |
| TanStack Table  | `node_modules/@tanstack/react-table/skills/`. These ship with the installed version; v9 differs from v8.        |
| TanStack Query  | https://tanstack.com/llms.txt                                                                                  |
| nuqs            | https://nuqs.dev/llms.txt                                                                                      |
| Zod             | https://zod.dev/llms.txt                                                                                       |
| zustand         | https://zustand.docs.pmnd.rs/llms.txt                                                                          |
| react-hook-form | https://react-hook-form.com/llms.txt                                                                           |
| EvilCharts      | https://evilcharts.com/skill.md                                                                                |

Skill examples use their own code style. Keep the conventions in this file when you adapt them.

## Commits

Write `type(scope): lowercase summary`, for example `feat(notes): add delete button`. Use `feat`, `fix`, `refactor`, `chore` or `docs`.
