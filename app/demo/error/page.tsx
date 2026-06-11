// === TOPIC: Error handling — a page that actually crashes ===
//
// Visit /demo/error?crash=1 to throw during server render and watch the
// error.tsx boundary next to this file catch it.

import Link from "next/link";

export default async function ErrorDemoPage({
  searchParams,
}: {
  searchParams: Promise<{ crash?: string }>;
}) {
  // Reading searchParams also makes this page dynamic, by the way.
  const { crash } = await searchParams;

  if (crash) {
    throw new Error("Boom! This error was thrown on purpose during render.");
  }

  return (
    <main>
      <h1 className="text-2xl font-bold">Error boundary demo</h1>
      <p className="mt-2 text-sm text-zinc-500">
        This page renders fine — until you ask it not to. The error.tsx file
        next to it will catch the crash and offer a reset button.
      </p>
      <Link
        href="/demo/error?crash=1"
        className="mt-6 inline-block rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-500"
      >
        💥 Crash this page
      </Link>
    </main>
  );
}
