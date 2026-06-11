// === TOPIC: Form actions + useActionState ===
//
// useActionState(action, initialState) wires a Server Action to form state:
//   - `state`      -> whatever the action returned last (errors, messages)
//   - `formAction` -> passed to <form action={...}>
//
// (Historical note: this hook started life as ReactDOM's useFormState —
// React 19 renamed it to useActionState and moved it into "react".)
//
// === TOPIC: Progressive enhancement ===
// Because the submit goes through <form action>, this form ALSO works
// before JavaScript loads (or with JS disabled) — the browser falls back
// to a classic form POST that still runs the Server Action.

"use client";

import { useActionState } from "react";
import { authenticate } from "@/app/actions/auth";
import { SubmitButton } from "./submit-button";
import type { FormState } from "@/lib/definitions";

const initialState: FormState = { message: null };

export function LoginForm() {
  const [state, formAction] = useActionState(authenticate, initialState);

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          defaultValue="demo@example.com"
          className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-blue-500 dark:border-zinc-700 dark:bg-zinc-900"
        />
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
          defaultValue="password123"
          className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-blue-500 dark:border-zinc-700 dark:bg-zinc-900"
        />
      </div>

      {/* Error message returned by the Server Action as state */}
      {state.message && (
        <p className="text-sm text-red-600 dark:text-red-400">
          {state.message}
        </p>
      )}

      <SubmitButton pendingText="Signing in...">Sign in</SubmitButton>
    </form>
  );
}
