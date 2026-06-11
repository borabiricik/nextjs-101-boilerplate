// Data-access layer for users. Server Actions and the auth config call
// these functions instead of writing SQL inline.

import { db } from "./db";
import type { User } from "./definitions";

export async function getUserByEmail(
  email: string
): Promise<User | undefined> {
  const result = await db.execute({
    sql: "SELECT * FROM users WHERE email = ?",
    args: [email],
  });
  return result.rows[0] as unknown as User | undefined;
}

export async function createUser(
  name: string,
  email: string,
  hashedPassword: string
): Promise<number> {
  const result = await db.execute({
    sql: "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
    args: [name, email, hashedPassword],
  });
  return Number(result.lastInsertRowid);
}
