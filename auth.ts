// === TOPIC: NextAuth.js setup (part 2/2) + Credential provider ===
//
// The full NextAuth configuration: shared config from auth.config.ts plus
// the Credentials provider, which needs database + bcrypt access.
//
// NextAuth() returns everything the app needs:
//   handlers -> wired to /api/auth/[...nextauth]/route.ts
//   auth     -> read the session in Server Components / Actions / Routes
//   signIn   -> used by the login Server Action
//   signOut  -> used by the logout button

import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { authConfig } from "./auth.config";
import { getUserByEmail } from "@/lib/users";

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    // === TOPIC: Credential provider configuration ===
    // Instead of an OAuth provider (Google, GitHub...) we validate an
    // email + password pair against our own SQLite database.
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },

      // authorize() runs ONLY on the server, during sign-in.
      // Return a user object -> session is created.
      // Return null          -> sign-in fails with CredentialsSignin error.
      async authorize(credentials) {
        const email = credentials?.email as string | undefined;
        const password = credentials?.password as string | undefined;
        if (!email || !password) return null;

        const user = await getUserByEmail(email);
        if (!user) return null;

        const passwordsMatch = await bcrypt.compare(password, user.password);
        if (!passwordsMatch) return null;

        // Whatever we return here becomes `user` in the jwt() callback.
        // Never return the password hash!
        return { id: String(user.id), name: user.name, email: user.email };
      },
    }),
  ],
});
