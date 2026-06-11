// === TOPIC: NextAuth.js setup (part 1/2) ===
//
// This file holds the part of the NextAuth config that is "edge-safe":
// no database, no bcrypt — just pages, session strategy and callbacks.
// It is imported BOTH by auth.ts (full config) and by proxy.ts (route
// protection), which runs before every request and must stay lightweight.

import type { NextAuthConfig } from "next-auth";

export const authConfig = {
  // Auth.js refuses to run behind an unknown host in production unless we
  // opt in. On Vercel this is set automatically; for `npm start` on
  // localhost (or any self-hosted box) we trust the Host header ourselves.
  trustHost: true,
  pages: {
    // Where NextAuth redirects unauthenticated users.
    signIn: "/login",
  },
  session: {
    // === TOPIC: Session management ===
    // With the Credentials provider the session lives in an encrypted JWT
    // cookie — no session table in the database is needed.
    strategy: "jwt",
  },
  callbacks: {
    // === TOPIC: Middleware route protection ===
    // Called by the proxy (middleware) on every matched request.
    // Return true  -> allow the request
    // Return false -> redirect to pages.signIn
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnDashboard = nextUrl.pathname.startsWith("/dashboard");
      const isOnAuthPage =
        nextUrl.pathname === "/login" || nextUrl.pathname === "/register";

      if (isOnDashboard) {
        return isLoggedIn;
      }

      if (isOnAuthPage && isLoggedIn) {
        // Already logged in? No reason to see the login form again.
        return Response.redirect(new URL("/dashboard", nextUrl));
      }

      return true;
    },

    // Runs whenever a JWT is created/updated. On sign-in, `user` is the
    // object returned from authorize() — we copy its id into the token.
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },

    // Runs whenever a session is read (auth(), useSession...).
    // We expose the user id so the app can filter data per user.
    session({ session, token }) {
      if (token.id) {
        session.user.id = token.id as string;
      }
      return session;
    },
  },
  // Providers live in auth.ts because Credentials needs the database.
  providers: [],
} satisfies NextAuthConfig;
