// === TOPIC: SQLite database setup ===
//
// We use libSQL — SQLite's open-source fork built for the serverless era.
// The exact same client speaks two dialects of "where is my database":
//
//   Local dev   -> a plain SQLite FILE next to your code (file:app.db)
//   Production  -> Turso, a hosted serverless SQLite (libsql://...)
//
// Same SQL, same client API — only the URL changes, via env vars. This is
// why the rest of the codebase never needs to know where it is deployed.

import { createClient, type Client } from "@libsql/client";
import bcrypt from "bcryptjs";

function createDb(): Client {
  // === TOPIC: Environment variables ===
  // TURSO_* vars are auto-provisioned by the Vercel Marketplace integration
  // and only exist in production. Locally we fall back to a file database.
  if (process.env.TURSO_DATABASE_URL) {
    return createClient({
      url: process.env.TURSO_DATABASE_URL,
      authToken: process.env.TURSO_AUTH_TOKEN,
    });
  }
  return createClient({
    url: `file:${process.env.DATABASE_FILE ?? "app.db"}`,
  });
}

async function initDb(client: Client) {
  // File databases need two pragmas to survive concurrent access (next
  // build runs several workers that all open the same file):
  //   WAL          -> readers and writers no longer block each other
  //   busy_timeout -> on a lock, wait up to 5s instead of failing instantly
  if (!process.env.TURSO_DATABASE_URL) {
    await client.execute("PRAGMA busy_timeout = 5000");
    await client.execute("PRAGMA journal_mode = WAL");
  }

  await client.batch(
    [
      `CREATE TABLE IF NOT EXISTS users (
        id         INTEGER PRIMARY KEY AUTOINCREMENT,
        name       TEXT NOT NULL,
        email      TEXT NOT NULL UNIQUE,
        password   TEXT NOT NULL,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      )`,
      `CREATE TABLE IF NOT EXISTS notes (
        id         INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        title      TEXT NOT NULL,
        content    TEXT NOT NULL DEFAULT '',
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at TEXT NOT NULL DEFAULT (datetime('now'))
      )`,
    ],
    "write"
  );

  // Seed a demo account: demo@example.com / password123
  // INSERT OR IGNORE makes this safe to run concurrently (the build runs
  // several workers that all import this module at the same time).
  const hashed = bcrypt.hashSync("password123", 10);
  const result = await client.execute({
    sql: "INSERT OR IGNORE INTO users (name, email, password) VALUES (?, ?, ?)",
    args: ["Demo User", "demo@example.com", hashed],
  });

  if (result.rowsAffected === 1 && result.lastInsertRowid !== undefined) {
    await client.execute({
      sql: "INSERT INTO notes (user_id, title, content) VALUES (?, ?, ?)",
      args: [
        result.lastInsertRowid,
        "Welcome to Next.js 101 👋",
        "This note was seeded automatically. Try creating, editing and deleting notes — then watch the network tab and the terminal to see Server Actions at work.",
      ],
    });
  }
}

// In development, Next.js hot-reloads modules on every change. Storing the
// client on globalThis prevents opening a new connection each time, and the
// shared promise makes sure the schema is created exactly once.
const globalForDb = globalThis as unknown as {
  db?: Client;
  dbReady?: Promise<void>;
};

export const db = (globalForDb.db ??= createDb());

// Top-level await: every module that imports `db` automatically waits for
// the schema + seed to be ready before running its own code.
await (globalForDb.dbReady ??= initDb(db));
