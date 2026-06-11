// === TOPIC: Static rendering ===
//
// This page uses NO dynamic APIs (cookies, headers, searchParams...), so
// Next.js prerenders it ONCE at build time. Every visitor gets the same
// cached HTML — that is why the timestamp below never changes in
// production (`npm run build && npm start`), no matter how often you
// refresh. In dev mode pages always re-render so you can iterate.

export const dynamic = "force-static"; // explicit, for teaching purposes

export default function StaticDemoPage() {
  const renderedAt = new Date().toISOString();

  return (
    <main>
      <h1 className="text-2xl font-bold">Static rendering</h1>
      <p className="mt-2 text-sm text-zinc-500">
        Rendered once at <strong>build time</strong>. Refresh all you want —
        in production this timestamp is frozen.
      </p>
      <p className="mt-6 rounded-lg border border-zinc-200 p-4 font-mono text-lg dark:border-zinc-800">
        {renderedAt}
      </p>
      <p className="mt-4 text-sm text-zinc-500">
        Check the build output: this route gets the ○ (static) symbol.
      </p>
    </main>
  );
}
