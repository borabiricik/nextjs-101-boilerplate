// === TOPIC: CRUD with Server Actions (Create, Update, Delete) ===
//
// "use server" makes every export here a Server Action. The flow is always:
//   1. Check the session (auth)        -> security
//   2. Validate the input              -> return errors as state if invalid
//   3. Touch the database              -> SQL with user_id (data isolation)
//   4. revalidatePath()                -> refresh the cached page
//
// Compare these with the Route Handlers in app/api/notes — same job,
// different mechanism (see README: Server Actions vs Route Handlers).

"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import type { FormState } from "@/lib/definitions";

// Small helper: every action below must know WHO is calling it.
async function requireUserId(): Promise<number> {
  const session = await auth();
  if (!session?.user?.id) {
    // Server Actions are public HTTP endpoints under the hood —
    // ALWAYS re-check authentication inside them.
    throw new Error("You must be signed in to do that.");
  }
  return Number(session.user.id);
}

function validateNote(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();

  const errors: Record<string, string> = {};
  if (title.length < 3) errors.title = "Title must be at least 3 characters.";
  if (title.length > 100) errors.title = "Title must be under 100 characters.";

  return { title, content, errors };
}

// --- CREATE ---------------------------------------------------------------
export async function createNote(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const userId = await requireUserId();

  const { title, content, errors } = validateNote(formData);
  if (Object.keys(errors).length > 0) {
    return { errors, message: "Please fix the errors below." };
  }

  await db.execute({
    sql: "INSERT INTO notes (user_id, title, content) VALUES (?, ?, ?)",
    args: [userId, title, content],
  });

  // === TOPIC: revalidatePath() & cache invalidation ===
  // The dashboard page is cached on the server. Without this line the user
  // would keep seeing the OLD list of notes after creating one.
  revalidatePath("/dashboard");

  return { message: null };
}

// --- UPDATE ---------------------------------------------------------------
// Extra arguments (like the note id) are attached in the component with
// .bind(null, note.id) — the formData still arrives as the last argument.
export async function updateNote(
  id: number,
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const userId = await requireUserId();

  const { title, content, errors } = validateNote(formData);
  if (Object.keys(errors).length > 0) {
    return { errors, message: "Please fix the errors below." };
  }

  // `AND user_id = ?` -> user-based data isolation: you can only update
  // your OWN notes, even if you know someone else's note id.
  const result = await db.execute({
    sql: "UPDATE notes SET title = ?, content = ?, updated_at = datetime('now') WHERE id = ? AND user_id = ?",
    args: [title, content, id, userId],
  });

  if (result.rowsAffected === 0) {
    return { message: "Note not found (or it does not belong to you)." };
  }

  revalidatePath("/dashboard");
  redirect("/dashboard"); // back to the list after a successful edit
}

// --- DELETE ---------------------------------------------------------------
// No form state needed here — the component calls it directly and pairs it
// with useOptimistic for an instant UI update.
export async function deleteNote(id: number): Promise<void> {
  const userId = await requireUserId();

  await db.execute({
    sql: "DELETE FROM notes WHERE id = ? AND user_id = ?",
    args: [id, userId],
  });

  revalidatePath("/dashboard");
}
