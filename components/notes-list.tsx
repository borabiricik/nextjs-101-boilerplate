// === TOPIC: Optimistic updates with useOptimistic ===
//
// useOptimistic(realState, reducer) gives us a TEMPORARY copy of the state
// that we can update INSTANTLY, before the server confirms. When the
// Server Action finishes and the page revalidates, the real `notes` prop
// changes and the optimistic copy is discarded automatically.
//
// Demo idea for the session: add `await new Promise(r => setTimeout(r, 2000))`
// inside deleteNote and watch the note disappear immediately anyway.

"use client";

import { useOptimistic } from "react";
import Link from "next/link";
import { deleteNote } from "@/app/actions/notes";
import type { Note } from "@/lib/definitions";

export function NotesList({ notes }: { notes: Note[] }) {
  const [optimisticNotes, removeOptimisticNote] = useOptimistic(
    notes,
    // The "reducer": how to compute the optimistic state from an update.
    (currentNotes, idToRemove: number) =>
      currentNotes.filter((note) => note.id !== idToRemove)
  );

  if (optimisticNotes.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-zinc-300 p-6 text-center text-sm text-zinc-500 dark:border-zinc-700">
        No notes yet. Create your first one above! 📝
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {optimisticNotes.map((note) => (
        <li
          key={note.id}
          className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h3 className="font-semibold">{note.title}</h3>
              {note.content && (
                <p className="mt-1 whitespace-pre-wrap text-sm text-zinc-600 dark:text-zinc-400">
                  {note.content}
                </p>
              )}
              <p className="mt-2 text-xs text-zinc-400">
                Created: {note.created_at} · Updated: {note.updated_at}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <Link
                href={`/dashboard/notes/${note.id}/edit`}
                className="rounded-md border border-zinc-300 px-3 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
              >
                Edit
              </Link>

              {/* The form action is an inline async function: first the
                  optimistic update (instant), then the real Server Action. */}
              <form
                action={async () => {
                  removeOptimisticNote(note.id);
                  await deleteNote(note.id);
                }}
              >
                <button
                  type="submit"
                  className="rounded-md border border-red-300 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950"
                >
                  Delete
                </button>
              </form>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
