// Login page — a Server Component that renders the client LoginForm.
// If you are already logged in, the proxy (middleware) redirects you to
// /dashboard before this page even renders.

import Link from "next/link";
import { LoginForm } from "@/components/login-form";

export default function LoginPage() {
  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center px-6 py-16">
      <h1 className="text-2xl font-bold">Sign in</h1>
      <p className="mt-1 mb-8 text-sm text-zinc-500">
        Demo account is pre-filled — just hit the button.
      </p>

      <LoginForm />

      <p className="mt-6 text-sm text-zinc-500">
        No account yet?{" "}
        <Link href="/register" className="text-blue-600 hover:underline">
          Create one
        </Link>
      </p>
    </main>
  );
}
