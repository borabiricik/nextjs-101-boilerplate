// === TOPIC: "use server" directive + Form actions ===
//
// The "use server" directive at the top of this file marks every exported
// function as a Server Action: a function that runs ONLY on the server but
// can be passed directly to <form action={...}> in a component.
//
// The (prevState, formData) signature is what useActionState expects:
// whatever we return becomes the new state in the component.

"use server";

import bcrypt from "bcryptjs";
import { AuthError } from "next-auth";
import { signIn } from "@/auth";
import { createUser, getUserByEmail } from "@/lib/users";
import type { FormState } from "@/lib/definitions";

export async function authenticate(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  try {
    // signIn() runs the authorize() function in auth.ts.
    // On success it THROWS a special redirect "error" — that is normal.
    await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirectTo: "/dashboard",
    });
    return { message: null };
  } catch (error) {
    // === TOPIC: Error handling in Server Actions ===
    // Expected errors (wrong password) are returned as STATE, not thrown.
    if (error instanceof AuthError) {
      return { message: "Invalid email or password." };
    }
    // The successful-redirect "error" (and anything unexpected) must be
    // re-thrown, otherwise the redirect never happens.
    throw error;
  }
}

export async function register(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  const password = String(formData.get("password") ?? "");

  // Server-side validation: NEVER trust the client. Field-level errors are
  // returned as state and rendered next to the inputs by useActionState.
  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "Name must be at least 2 characters.";
  if (!email.includes("@")) errors.email = "Please enter a valid email.";
  if (password.length < 8)
    errors.password = "Password must be at least 8 characters.";

  if (Object.keys(errors).length > 0) {
    return { errors, message: "Please fix the errors below." };
  }

  if (await getUserByEmail(email)) {
    return {
      errors: { email: "An account with this email already exists." },
      message: "Please fix the errors below.",
    };
  }

  // Passwords are NEVER stored in plain text — bcrypt hashes them.
  await createUser(name, email, bcrypt.hashSync(password, 10));

  // Auto-login after registration, then redirect to the dashboard.
  await signIn("credentials", { email, password, redirectTo: "/dashboard" });

  return { message: null };
}
