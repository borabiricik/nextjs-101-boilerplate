// === TOPIC: API endpoints with route.ts (Route Handlers) ===
//
// A route.ts file turns a folder into a REST API endpoint:
//   GET  /api/notes  -> list the current user's notes
//   POST /api/notes  -> create a note
//
// Compare with app/actions/notes.ts (Server Actions): same database work,
// but Route Handlers speak plain HTTP — perfect for mobile apps, webhooks
// or any client that is not your own React components.
//
// Try it while logged in (the browser sends the session cookie):
//   fetch("/api/notes").then(r => r.json()).then(console.log)

import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { getNoteById, getNotesByUser } from "@/lib/notes";

// --- GET /api/notes ---------------------------------------------------
export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const notes = await getNotesByUser(Number(session.user.id));
  return NextResponse.json({ notes });
}

// --- POST /api/notes --------------------------------------------------
export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // The body arrives as JSON — unlike Server Actions, where it is FormData.
  const body = await request.json().catch(() => null);
  const title = typeof body?.title === "string" ? body.title.trim() : "";
  const content = typeof body?.content === "string" ? body.content.trim() : "";

  if (title.length < 3) {
    return NextResponse.json(
      { error: "Title must be at least 3 characters." },
      { status: 400 } // Bad Request — validation errors are 4xx, not 5xx
    );
  }

  const result = await db.execute({
    sql: "INSERT INTO notes (user_id, title, content) VALUES (?, ?, ?)",
    args: [Number(session.user.id), title, content],
  });

  const note = await getNoteById(
    Number(result.lastInsertRowid),
    Number(session.user.id)
  );

  return NextResponse.json({ note }, { status: 201 }); // 201 Created
}
