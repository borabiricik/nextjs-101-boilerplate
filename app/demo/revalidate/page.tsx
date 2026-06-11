// === TOPIC: Caching strategies — time-based revalidation (ISR) ===
//
// `export const revalidate = 10` = Incremental Static Regeneration:
// the page is served from cache, but at most every 10 seconds Next.js
// regenerates it in the background. The middle ground between fully
// static and fully dynamic.
//
// Try it in production (`npm run build && npm start`):
//   refresh quickly  -> same timestamp (cache hit)
//   wait 10+ seconds -> refresh twice -> a new timestamp appears
//
// The other half of cache invalidation is ON-DEMAND: see
// revalidatePath("/dashboard") in app/actions/notes.ts.

export const revalidate = 10; // seconds

export default function RevalidateDemoPage() {
  const renderedAt = new Date().toISOString();

  return (
    <main>
      <h1 className="text-2xl font-bold">ISR — revalidate every 10s</h1>
      <p className="mt-2 text-sm text-zinc-500">
        Served from cache, regenerated in the background at most every 10
        seconds.
      </p>
      <p className="mt-6 rounded-lg border border-zinc-200 p-4 font-mono text-lg dark:border-zinc-800">
        {renderedAt}
      </p>
      <p className="mt-4 text-sm text-zinc-500">
        Compare: static (never changes) ← <strong>this page</strong> → dynamic
        (always changes).
      </p>
    </main>
  );
}
