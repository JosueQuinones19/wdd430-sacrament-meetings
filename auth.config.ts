import type { NextAuthConfig } from 'next-auth';

// Edge-safe config shared by the middleware. It intentionally contains no
// providers (and therefore no Node-only code) so it can run in middleware.
export const authConfig = {
  pages: {
    signIn: '/login',
  },
  providers: [],
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = Boolean(auth?.user);
      const path = nextUrl.pathname;
      const isProtectedRoute =
        path === '/meetings/new' || path.endsWith('/edit');

      if (isProtectedRoute) {
        // Returning false sends unauthenticated users to the signIn page.
        return isLoggedIn;
      }

      return true;
    },
  },
} satisfies NextAuthConfig;
