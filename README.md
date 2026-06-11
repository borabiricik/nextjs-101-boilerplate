# Next.js 101 — Modern Next.js Development

A hands-on boilerplate for the "Modern Next.js Development" session.
Every topic in the curriculum exists in this codebase as **working, commented code** — no theory slides needed.

**Stack:** Next.js 16 (App Router, Turbopack) · React 19 · NextAuth.js v5 (Auth.js) · SQLite via libSQL (local file in dev, [Turso](https://turso.tech) in production) · Tailwind CSS v4 · TypeScript

**Live demo:** https://nextjs-101-boilerplate.vercel.app

## Getting started

```bash
npm install
cp .env.example .env.local   # then set AUTH_SECRET (openssl rand -base64 32)
npm run dev
```

The SQLite database (`app.db`) is created and seeded automatically on first run.

**Demo account:** `demo@example.com` / `password123`

## Curriculum → code map

### Session 1

| Topic | Where to look |
|---|---|
| NextAuth.js setup | `auth.ts`, `auth.config.ts`, `app/api/auth/[...nextauth]/route.ts` |
| Credential provider | `auth.ts` → `Credentials({ authorize })` |
| Session management | `auth.config.ts` (`session: { strategy: "jwt" }`, `jwt`/`session` callbacks), `auth()` calls in pages |
| Middleware route protection | `proxy.ts` (Next.js 16 renamed `middleware.ts` → `proxy.ts`) + `authorized` callback in `auth.config.ts` |
| SQLite setup | `lib/db.ts` (schema + seed) |
| CRUD — Create & Read | Create: `app/actions/notes.ts` → `createNote` · Read: `lib/notes.ts` + `app/dashboard/page.tsx` |
| `"use server"` directive | Top of `app/actions/*.ts`; inline version in `app/dashboard/layout.tsx` (sign-out) |
| Form actions | `<form action={...}>` in `components/*-form.tsx` |
| `revalidatePath()` & cache invalidation | `app/actions/notes.ts` (after every mutation) |
| `useFormState` hook | Renamed to **`useActionState`** in React 19 — `components/login-form.tsx`, `register-form.tsx`, `note-form.tsx` |
| Progressive enhancement | Forms submit via `<form action>` → they work even before JS loads; pending UI via `useFormStatus` in `components/submit-button.tsx` |
| Error handling | `app/dashboard/error.tsx`, `app/demo/error/*`, `app/not-found.tsx`, expected-error-as-state in `app/actions/auth.ts` |

### Session 2

| Topic | Where to look |
|---|---|
| CRUD — Update & Delete | `app/actions/notes.ts` → `updateNote` (with `.bind`), `deleteNote`; edit page at `app/dashboard/notes/[id]/edit/page.tsx` |
| Optimistic updates (`useOptimistic`) | `components/notes-list.tsx` (instant delete) |
| User-based data isolation | Every query filters by `user_id`: `lib/notes.ts`, `app/actions/notes.ts`, `app/api/notes/*` |
| API endpoints with `route.ts` | `app/api/notes/route.ts` |
| GET, POST, PUT, DELETE | `app/api/notes/route.ts` (GET, POST) · `app/api/notes/[id]/route.ts` (GET, PUT, DELETE) |
| Server Actions vs Route Handlers | Same DB work, two mechanisms — compare `app/actions/notes.ts` with `app/api/notes/*` (see notes below) |
| Caching strategies | On-demand: `revalidatePath()` · Time-based (ISR): `/demo/revalidate` (`export const revalidate = 10`) |
| Static vs Dynamic rendering | `/demo/static` (build-time) vs `/demo/dynamic` (per-request via `headers()`) — check the ○ / ƒ symbols in `npm run build` output |
| Environment variables | `.env.local`: server-only (`AUTH_SECRET`, `DATABASE_FILE`) vs client-exposed (`NEXT_PUBLIC_APP_NAME`) |
| Vercel deployment | See below |
| Production optimizations | `npm run build` output: route table, static/dynamic symbols, bundle sizes |

## Server Actions vs Route Handlers (cheat sheet)

|  | Server Actions | Route Handlers |
|---|---|---|
| File | `"use server"` functions | `route.ts` exporting `GET`/`POST`/... |
| Input | `FormData` (or serializable args) | HTTP `Request` (JSON, query, headers) |
| Caller | Your own React components (`<form action>`) | Any HTTP client (mobile, webhooks, curl) |
| Type safety | End-to-end, no API contract needed | You define the contract |
| Best for | Mutations from your own UI | Public APIs, third-party integrations |

Try the API from the browser console while logged in:

```js
fetch("/api/notes").then(r => r.json()).then(console.log)
fetch("/api/notes", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ title: "Created via API", content: "Hello!" }),
}).then(r => r.json()).then(console.log)
```

## Live-demo ideas

- **Optimistic updates:** add `await new Promise(r => setTimeout(r, 2000))` inside `deleteNote` — the note still disappears instantly.
- **Loading UI:** add the same delay at the top of `app/dashboard/page.tsx` to show `loading.tsx`.
- **Progressive enhancement:** disable JavaScript in DevTools — login and note creation still work.
- **Data isolation:** register a second account and try opening the first user's note URL → 404.
- **Static vs dynamic:** run `npm run build && npm start`, refresh `/demo/static` vs `/demo/dynamic`.
- **Error boundary:** visit `/demo/error` and press the crash button.

## Vercel deployment

SQLite writes to the local filesystem, which is **ephemeral** on serverless platforms — so in production the app talks to [Turso](https://turso.tech) (serverless SQLite) instead of a local file. `lib/db.ts` picks the target from env vars:

| Environment | Database | Configured by |
|---|---|---|
| Local dev | `file:app.db` (plain SQLite file) | `DATABASE_FILE` in `.env.local` |
| Vercel | Turso over `libsql://` | `TURSO_DATABASE_URL` + `TURSO_AUTH_TOKEN` (auto-provisioned by the [Turso Marketplace integration](https://vercel.com/marketplace/tursocloud)) |

Same SQL, same client API — only the URL changes. To reproduce the setup:

```bash
npm i -g vercel
vercel link                                  # link/create the project
vercel integration add tursocloud/database   # provision free Turso DB + env vars
vercel env add AUTH_SECRET production        # paste output of: openssl rand -base64 32
vercel deploy --prod
```

The GitHub repo is connected to the Vercel project, so every push to `main` also triggers an automatic production deployment.
