// === TOPIC: CRUD — Read ===
//
// Data-access layer for notes. Note that EVERY query filters by user_id:
// this is "user-based data isolation" — users can only ever see their own
// rows, no matter what id they put in the URL.

import { db } from "./db";
import type { Note } from "./definitions";

export function getNotesByUser(userId: number): Note[] {
  return db
    .prepare(
      "SELECT * FROM notes WHERE user_id = ? ORDER BY created_at DESC, id DESC"
    )
    .all(userId) as Note[];
}

export function getNoteById(id: number, userId: number): Note | undefined {
  // The `AND user_id = ?` part is the isolation: even if you guess another
  // user's note id, the query returns nothing.
  return db
    .prepare("SELECT * FROM notes WHERE id = ? AND user_id = ?")
    .get(id, userId) as Note | undefined;
}
