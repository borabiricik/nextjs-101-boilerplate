// Shared TypeScript types used across the app.
// Keeping them in one place makes the data model easy to see at a glance.

export type User = {
  id: number;
  name: string;
  email: string;
  password: string; // bcrypt hash — never send this to the client!
  created_at: string;
};

export type Note = {
  id: number;
  user_id: number;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
};

// Generic state returned by form server actions and consumed by useActionState.
export type FormState = {
  errors?: Record<string, string>;
  message?: string | null;
};
