// Data-access layer for users. Server Actions and the auth config call
// these functions instead of writing SQL inline.

import { db } from "./db";
import type { User } from "./definitions";

export function getUserByEmail(email: string): User | undefined {
  return db.prepare("SELECT * FROM users WHERE email = ?").get(email) as
    | User
    | undefined;
}

export function createUser(
  name: string,
  email: string,
  hashedPassword: string
): number {
  const result = db
    .prepare("INSERT INTO users (name, email, password) VALUES (?, ?, ?)")
    .run(name, email, hashedPassword);
  return Number(result.lastInsertRowid);
}
