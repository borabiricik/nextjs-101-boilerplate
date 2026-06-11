// === TOPIC: CRUD — Read ===
//
// Data-access layer for notes. Note that EVERY query filters by user_id:
// this is "user-based data isolation" — users can only ever see their own
// rows, no matter what id they put in the URL.

import { db } from "./db";
import type { Note } from "./definitions";

export async function getNotesByUser(userId: number): Promise<Note[]> {
  const result = await db.execute({
    sql: "SELECT * FROM notes WHERE user_id = ? ORDER BY created_at DESC, id DESC",
    args: [userId],
  });
  return result.rows as unknown as Note[];
}

export async function getNoteById(
  id: number,
  userId: number
): Promise<Note | undefined> {
  // The `AND user_id = ?` part is the isolation: even if you guess another
  // user's note id, the query returns nothing.
  const result = await db.execute({
    sql: "SELECT * FROM notes WHERE id = ? AND user_id = ?",
    args: [id, userId],
  });
  return result.rows[0] as unknown as Note | undefined;
}
