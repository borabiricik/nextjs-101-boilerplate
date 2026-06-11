// === TOPIC: Dynamic Route Handlers — GET, PUT, DELETE on a single note ===
//
//   GET    /api/notes/123  -> read one note
//   PUT    /api/notes/123  -> update it
//   DELETE /api/notes/123  -> delete it
//
// The [id] folder name becomes the `id` route parameter. In Next.js 15+
// `params` is a Promise — it must be awaited.

import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { getNoteById } from "@/lib/notes";

type RouteContext = { params: Promise<{ id: string }> };

// --- GET /api/notes/[id] ----------------------------------------------
export async function GET(_request: Request, { params }: RouteContext) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  // getNoteById filters by user_id too -> another user's note returns 404,
  // exactly as if it did not exist. That is user-based data isolation.
  const note = await getNoteById(Number(id), Number(session.user.id));
  if (!note) {
    return NextResponse.json({ error: "Note not found" }, { status: 404 });
  }

  return NextResponse.json({ note });
}

// --- PUT /api/notes/[id] ----------------------------------------------
export async function PUT(request: Request, { params }: RouteContext) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await request.json().catch(() => null);
  const title = typeof body?.title === "string" ? body.title.trim() : "";
  const content = typeof body?.content === "string" ? body.content.trim() : "";

  if (title.length < 3) {
    return NextResponse.json(
      { error: "Title must be at least 3 characters." },
      { status: 400 }
    );
  }

  const result = await db.execute({
    sql: "UPDATE notes SET title = ?, content = ?, updated_at = datetime('now') WHERE id = ? AND user_id = ?",
    args: [title, content, Number(id), Number(session.user.id)],
  });

  if (result.rowsAffected === 0) {
    return NextResponse.json({ error: "Note not found" }, { status: 404 });
  }

  const note = await getNoteById(Number(id), Number(session.user.id));
  return NextResponse.json({ note });
}

// --- DELETE /api/notes/[id] ---------------------------------------------
export async function DELETE(_request: Request, { params }: RouteContext) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const result = await db.execute({
    sql: "DELETE FROM notes WHERE id = ? AND user_id = ?",
    args: [Number(id), Number(session.user.id)],
  });

  if (result.rowsAffected === 0) {
    return NextResponse.json({ error: "Note not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
