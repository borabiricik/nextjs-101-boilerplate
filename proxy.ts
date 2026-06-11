// === TOPIC: Middleware ile route protection ===
//
// Heads-up: in Next.js 16 the `middleware.ts` file was renamed to
// `proxy.ts` — same concept, same behavior, new name. It runs BEFORE
// every request that matches `config.matcher` below.
//
// We initialize NextAuth with only the lightweight auth.config.ts and use
// its `auth` export as the proxy function. For every matched request it
// reads the session cookie and runs the `authorized` callback defined in
// auth.config.ts — redirecting to /login when access is denied.

import NextAuth from "next-auth";
import { authConfig } from "./auth.config";

const { auth } = NextAuth(authConfig);

export default auth;

export const config = {
  // Run on every route EXCEPT api routes, static files and images.
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\.png$).*)"],
};
