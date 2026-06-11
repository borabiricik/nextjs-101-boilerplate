// === TOPIC: useActionState with field-level validation errors ===
//
// The register Server Action returns { errors: { name?, email?, ... } }
// and we render each error right under its input. The user's typed values
// survive because the page never fully reloads (when JS is enabled).

"use client";

import { useActionState } from "react";
import { register } from "@/app/actions/auth";
import { SubmitButton } from "./submit-button";
import type { FormState } from "@/lib/definitions";

const initialState: FormState = { message: null };

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1 text-sm text-red-600 dark:text-red-400">{message}</p>;
}

export function RegisterForm() {
  const [state, formAction] = useActionState(register, initialState);

  const inputClass =
    "w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-blue-500 dark:border-zinc-700 dark:bg-zinc-900";

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-medium">
          Name
        </label>
        <input id="name" name="name" type="text" required className={inputClass} />
        <FieldError message={state.errors?.name} />
      </div>

      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-medium">
          Email
        </label>
        <input id="email" name="email" type="email" required className={inputClass} />
        <FieldError message={state.errors?.email} />
      </div>

      <div>
        <label htmlFor="password" className="mb-1 block text-sm font-medium">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          minLength={8}
          className={inputClass}
        />
        <FieldError message={state.errors?.password} />
      </div>

      {state.message && (
        <p className="text-sm text-red-600 dark:text-red-400">
          {state.message}
        </p>
      )}

      <SubmitButton pendingText="Creating account...">
        Create account
      </SubmitButton>
    </form>
  );
}
