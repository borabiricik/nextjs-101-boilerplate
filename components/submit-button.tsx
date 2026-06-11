// === TOPIC: Progressive enhancement — pending UI with useFormStatus ===
//
// useFormStatus reads the status of the PARENT <form>. While the Server
// Action is running, `pending` is true and we disable the button.
// It must live in a separate client component INSIDE the form.

"use client";

import { useFormStatus } from "react-dom";

export function SubmitButton({
  children,
  pendingText = "Saving...",
}: {
  children: React.ReactNode;
  pendingText?: string;
}) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {pending ? pendingText : children}
    </button>
  );
}
