// === TOPIC: SQLite database setup ===
//
// better-sqlite3 opens a plain file as a database — no server process, no
// connection string, perfect for learning. The schema is created on first
// use, and a demo user is seeded so the app works right after cloning.

import Database from "better-sqlite3";
import bcrypt from "bcryptjs";
import path from "path";

function createDb() {
  // === TOPIC: Environment variables ===
  // DATABASE_FILE comes from .env.local. Variables WITHOUT the NEXT_PUBLIC_
  // prefix are only available on the server — they never reach the browser.
  const file = process.env.DATABASE_FILE ?? "app.db";
  const db = new Database(
    path.join(/*turbopackIgnore: true*/ process.cwd(), file)
  );
  db.pragma("journal_mode = WAL");

  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      name       TEXT NOT NULL,
      email      TEXT NOT NULL UNIQUE,
      password   TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS notes (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      title      TEXT NOT NULL,
      content    TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  // Seed a demo account: demo@example.com / password123
  // INSERT OR IGNORE makes the seed safe to run concurrently (the build
  // runs several workers that all import this module at the same time).
  const hashed = bcrypt.hashSync("password123", 10);
  const result = db
    .prepare(
      "INSERT OR IGNORE INTO users (name, email, password) VALUES (?, ?, ?)"
    )
    .run("Demo User", "demo@example.com", hashed);

  if (result.changes === 1) {
    db.prepare(
      "INSERT INTO notes (user_id, title, content) VALUES (?, ?, ?)"
    ).run(
      result.lastInsertRowid,
      "Welcome to Next.js 101 👋",
      "This note was seeded automatically. Try creating, editing and deleting notes — then watch the network tab and the terminal to see Server Actions at work."
    );
  }

  return db;
}

// In development, Next.js hot-reloads modules on every change. Storing the
// connection on globalThis prevents opening a new database handle each time.
const globalForDb = globalThis as unknown as {
  db?: ReturnType<typeof createDb>;
};

export const db = globalForDb.db ?? (globalForDb.db = createDb());
