import NextAuth from 'next-auth';
import { authConfig } from './auth.config';

// Use the edge-safe config for middleware so route protection runs on every
// matched request without pulling in Node-only provider code.
const { auth } = NextAuth(authConfig);

export default auth;

export const config = {
  // Protect the leader-facing admin routes: creating and editing meetings.
  matcher: ['/meetings/new', '/meetings/:id/edit'],
};
