// === TOPIC: Error handling — error.tsx boundaries ===
//
// An error.tsx file wraps this route segment in a React Error Boundary.
// If anything below it throws during render, the user sees THIS component
// instead of a crashed page — and reset() lets them retry.
// It must be a Client Component.

"use client";

import { useEffect } from "react";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // In a real app you would report this to Sentry & friends.
    console.error("Dashboard error:", error);
  }, [error]);

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-6 py-16 text-center">
      <h2 className="text-xl font-bold">Something went wrong! 💥</h2>
      <p className="mt-2 text-sm text-zinc-500">
        {/* In production, error.message is redacted for server errors —
            only a digest is exposed, so secrets never leak to the client. */}
        Digest: {error.digest ?? "n/a"}
      </p>
      <button
        onClick={() => reset()}
        className="mt-6 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500"
      >
        Try again
      </button>
    </main>
  );
}
