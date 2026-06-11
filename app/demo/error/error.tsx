// Error boundary for /demo/error — catches the on-purpose crash.

"use client";

export default function DemoError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="rounded-xl border border-red-300 p-6 dark:border-red-900">
      <h1 className="text-xl font-bold text-red-600 dark:text-red-400">
        Caught by error.tsx ✋
      </h1>
      <p className="mt-2 text-sm text-zinc-500">
        The page crashed, but the rest of the app (layout, nav) survived.
        That is the point of error boundaries.
      </p>
      <p className="mt-2 text-sm text-zinc-500">Digest: {error.digest ?? "n/a"}</p>
      <button
        onClick={() => reset()}
        className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500"
      >
        Try again (reset)
      </button>
    </main>
  );
}
