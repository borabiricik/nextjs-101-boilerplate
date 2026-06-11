// Register page — renders the client RegisterForm.

import Link from "next/link";
import { RegisterForm } from "@/components/register-form";

export default function RegisterPage() {
  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center px-6 py-16">
      <h1 className="text-2xl font-bold">Create account</h1>
      <p className="mt-1 mb-8 text-sm text-zinc-500">
        Try submitting invalid data to see server-side validation in action.
      </p>

      <RegisterForm />

      <p className="mt-6 text-sm text-zinc-500">
        Already have an account?{" "}
        <Link href="/login" className="text-blue-600 hover:underline">
          Sign in
        </Link>
      </p>
    </main>
  );
}
