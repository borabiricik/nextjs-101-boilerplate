// The landing page — a table of contents for the session.
// This is a Server Component (the default in the App Router): it renders
// on the server and ships zero JavaScript for itself to the browser.

import Link from "next/link";
import { auth } from "@/auth";

const topics = [
  {
    title: "Authentication",
    items: [
      "NextAuth.js setup → auth.ts, auth.config.ts",
      "Credentials provider → auth.ts (authorize)",
      "Session management → JWT cookie, auth() helper",
      "Route protection → proxy.ts (middleware)",
    ],
  },
  {
    title: "Data & Mutations",
    items: [
      "SQLite setup → lib/db.ts",
      "CRUD → app/actions/notes.ts + lib/notes.ts",
      '"use server" & form actions → app/actions/*',
      "revalidatePath & useActionState → components/*-form.tsx",
      "useOptimistic → components/notes-list.tsx",
    ],
  },
  {
    title: "API & Rendering",
    items: [
      "Route Handlers → app/api/notes/route.ts",
      "GET, POST, PUT, DELETE → app/api/notes/[id]/route.ts",
      "Static vs Dynamic → /demo/static, /demo/dynamic",
      "Caching (ISR) → /demo/revalidate",
      "Error handling → /demo/error, dashboard/error.tsx",
    ],
  },
];

export default async function HomePage() {
  // auth() reads the session on the server — no client JS involved.
  const session = await auth();

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16">
      <h1 className="text-3xl font-bold">Modern Next.js Development</h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        A hands-on Next.js boilerplate — every session topic lives in this
        codebase as working code.
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        {session?.user ? (
          <Link
            href="/dashboard"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500"
          >
            Go to dashboard →
          </Link>
        ) : (
          <>
            <Link
              href="/login"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500"
            >
              Sign in
            </Link>
            <Link
              href="/register"
              className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
            >
              Create account
            </Link>
          </>
        )}
        <Link
          href="/demo/static"
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
        >
          Rendering demos
        </Link>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-3">
        {topics.map((topic) => (
          <div
            key={topic.title}
            className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-800"
          >
            <h2 className="font-semibold">{topic.title}</h2>
            <ul className="mt-3 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              {topic.items.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="mt-12 text-sm text-zinc-500">
        Demo account: <code>demo@example.com</code> / <code>password123</code>
      </p>
    </main>
  );
}
