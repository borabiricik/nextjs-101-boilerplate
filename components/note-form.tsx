// === TOPIC: One form component, two Server Actions (Create & Update) ===
//
// The parent decides which action this form runs:
//   - dashboard page      -> action={createNote}
//   - edit page           -> action={updateNote.bind(null, note.id)}
// .bind() pre-fills the id argument; useActionState supplies the rest.

"use client";

import { useActionState, useRef, useEffect } from "react";
import { SubmitButton } from "./submit-button";
import type { FormState, Note } from "@/lib/definitions";

const initialState: FormState = { message: null };

export function NoteForm({
  action,
  note,
  submitLabel = "Save note",
}: {
  action: (prevState: FormState, formData: FormData) => Promise<FormState>;
  note?: Note;
  submitLabel?: string;
}) {
  const [state, formAction] = useActionState(action, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  // After a successful CREATE (no errors, no message) clear the form.
  useEffect(() => {
    if (!note && state.message === null && !state.errors) {
      formRef.current?.reset();
    }
  }, [state, note]);

  const inputClass =
    "w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-blue-500 dark:border-zinc-700 dark:bg-zinc-900";

  return (
    <form ref={formRef} action={formAction} className="space-y-3">
      <div>
        <input
          name="title"
          type="text"
          placeholder="Note title..."
          required
          defaultValue={note?.title}
          className={inputClass}
        />
        {state.errors?.title && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {state.errors.title}
          </p>
        )}
      </div>

      <textarea
        name="content"
        placeholder="Write something... (optional)"
        rows={3}
        defaultValue={note?.content}
        className={inputClass}
      />

      {state.message && (
        <p className="text-sm text-red-600 dark:text-red-400">
          {state.message}
        </p>
      )}

      <SubmitButton>{submitLabel}</SubmitButton>
    </form>
  );
}
