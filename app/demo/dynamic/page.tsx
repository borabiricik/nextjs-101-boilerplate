// === TOPIC: Dynamic rendering ===
//
// Calling a dynamic API — here headers() — opts the whole page into
// dynamic rendering: it runs on the server for EVERY request.
// Refresh and watch the timestamp change (also in production).

import { headers } from "next/headers";

export default async function DynamicDemoPage() {
  const headerList = await headers(); // dynamic API -> per-request rendering
  const userAgent = headerList.get("user-agent") ?? "unknown";
  const renderedAt = new Date().toISOString();

  return (
    <main>
      <h1 className="text-2xl font-bold">Dynamic rendering</h1>
      <p className="mt-2 text-sm text-zinc-500">
        Rendered on <strong>every request</strong> because the page reads the
        request headers. Refresh — the timestamp always changes.
      </p>
      <p className="mt-6 rounded-lg border border-zinc-200 p-4 font-mono text-lg dark:border-zinc-800">
        {renderedAt}
      </p>
      <p className="mt-4 break-all text-sm text-zinc-500">
        Your User-Agent (from the request headers): {userAgent}
      </p>
      <p className="mt-4 text-sm text-zinc-500">
        In the build output this route gets the ƒ (dynamic) symbol.
      </p>
    </main>
  );
}
