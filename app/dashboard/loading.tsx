// === TOPIC: Loading UI ===
//
// A loading.tsx file is automatically shown (via React Suspense) while the
// Server Component for this route segment is fetching data.
// Demo idea: add `await new Promise(r => setTimeout(r, 1500))` at the top
// of dashboard/page.tsx and refresh to see this skeleton.

export default function DashboardLoading() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 animate-pulse px-6 py-10">
      <div className="h-8 w-40 rounded bg-zinc-200 dark:bg-zinc-800" />
      <div className="mt-3 h-4 w-64 rounded bg-zinc-200 dark:bg-zinc-800" />
      <div className="mt-8 h-44 rounded-xl bg-zinc-200 dark:bg-zinc-800" />
      <div className="mt-8 space-y-3">
        <div className="h-24 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-24 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
      </div>
    </main>
  );
}
