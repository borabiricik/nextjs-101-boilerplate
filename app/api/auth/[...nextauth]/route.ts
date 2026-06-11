// === TOPIC: NextAuth.js setup — the API route ===
//
// NextAuth needs a single catch-all Route Handler. Every auth-related
// request (sign in, sign out, session, csrf...) hits /api/auth/* and is
// handled by the `handlers` object created in auth.ts.

import { handlers } from "@/auth";

export const { GET, POST } = handlers;
