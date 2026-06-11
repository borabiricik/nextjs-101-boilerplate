// Shared layout for everything under /dashboard.
// The sign-out button uses an INLINE Server Action — note the "use server"
// directive inside the function body instead of at the top of a file.

import Link from "next/link";
import { auth, signOut } from "@/auth";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <header className="border-b border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between px-6 py-4">
          <Link href="/" className="font-semibold">
            {/* === TOPIC: Environment variables ===
                NEXT_PUBLIC_* variables are inlined at BUILD time and are
                visible in the browser — never put secrets in them. */}
            {process.env.NEXT_PUBLIC_APP_NAME ?? "Next.js 101"}
          </Link>

          <div className="flex items-center gap-4 text-sm">
            <span className="text-zinc-500">
              {session?.user?.name ?? session?.user?.email}
            </span>
            <form
              action={async () => {
                "use server";
                await signOut({ redirectTo: "/" });
              }}
            >
              <button
                type="submit"
                className="rounded-md border border-zinc-300 px-3 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
              >
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>

      {children}
    </div>
  );
}
