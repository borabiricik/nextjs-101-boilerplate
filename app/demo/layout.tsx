// Tiny tab bar shared by all /demo/* pages.

import Link from "next/link";

const demos = [
  { href: "/demo/static", label: "Static" },
  { href: "/demo/dynamic", label: "Dynamic" },
  { href: "/demo/revalidate", label: "ISR (revalidate)" },
  { href: "/demo/error", label: "Error" },
];

export default function DemoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-3xl flex-1 px-6 py-10">
      <Link href="/" className="text-sm text-blue-600 hover:underline">
        ← Home
      </Link>
      <nav className="mt-4 flex flex-wrap gap-2">
        {demos.map((demo) => (
          <Link
            key={demo.href}
            href={demo.href}
            className="rounded-md border border-zinc-300 px-3 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
          >
            {demo.label}
          </Link>
        ))}
      </nav>
      <div className="mt-8">{children}</div>
    </div>
  );
}
