// === TOPIC: Error handling — not-found.tsx ===
//
// Shown when notFound() is called (see the edit page) or when the user
// visits a route that does not exist.

import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="mt-2 text-zinc-500">
        This page (or note) does not exist — or it is not yours. 🔒
      </p>
      <Link
        href="/"
        className="mt-6 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500"
      >
        Go home
      </Link>
    </main>
  );
}
