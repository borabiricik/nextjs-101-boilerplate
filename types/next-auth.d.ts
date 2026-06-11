// Type augmentation: by default `session.user` has no `id` field.
// We add it here so `session.user.id` is fully typed everywhere.

import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
    } & DefaultSession["user"];
  }
}
