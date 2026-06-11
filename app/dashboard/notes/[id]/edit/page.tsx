// === TOPIC: CRUD — Update + dynamic route params ===
//
// The folder name [id] makes this a dynamic route: /dashboard/notes/42/edit.
// In Next.js 15+ `params` is a Promise and must be awaited.
//
// updateNote needs the note id, but form actions only receive formData.
// Solution: .bind(null, note.id) creates a new action with the id baked in.

import Link from "next/link";
import { notFound } from "next/navigation";
import { auth } from "@/auth";
import { getNoteById } from "@/lib/notes";
import { updateNote } from "@/app/actions/notes";
import { NoteForm } from "@/components/note-form";

export default async function EditNotePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await auth();

  // User isolation again: someone else's note id -> undefined -> 404 page.
  const note = await getNoteById(Number(id), Number(session!.user.id));
  if (!note) {
    notFound(); // renders the closest not-found.tsx
  }

  const updateNoteWithId = updateNote.bind(null, note.id);

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-10">
      <Link href="/dashboard" className="text-sm text-blue-600 hover:underline">
        ← Back to notes
      </Link>

      <h1 className="mt-4 text-2xl font-bold">Edit note</h1>

      <section className="mt-8 rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
        <NoteForm
          action={updateNoteWithId}
          note={note}
          submitLabel="Update note"
        />
      </section>
    </main>
  );
}
