// === TOPIC: CRUD — Read + user-based data isolation ===
//
// The dashboard is a Server Component: it reads the session and queries
// SQLite directly — no API call, no useEffect, no loading spinners to
// hand-roll. The data is fetched on the server and arrives as HTML.

import { auth } from "@/auth";
import { getNotesByUser } from "@/lib/notes";
import { createNote } from "@/app/actions/notes";
import { NoteForm } from "@/components/note-form";
import { NotesList } from "@/components/notes-list";

export default async function DashboardPage() {
  // The proxy already guarantees a session here, but defense in depth
  // never hurts — and we need the user id anyway.
  const session = await auth();
  const userId = Number(session!.user.id);

  // Only THIS user's notes — isolation happens in the SQL query.
  const notes = await getNotesByUser(userId);

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-10">
      <h1 className="text-2xl font-bold">My Notes</h1>
      <p className="mt-1 text-sm text-zinc-500">
        {notes.length} note{notes.length === 1 ? "" : "s"} — visible only to
        you.
      </p>

      <section className="mt-8 rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
        <h2 className="mb-4 font-semibold">New note</h2>
        {/* Create: the form posts straight to the createNote Server Action */}
        <NoteForm action={createNote} submitLabel="Create note" />
      </section>

      <section className="mt-8">
        <NotesList notes={notes} />
      </section>
    </main>
  );
}
