import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { authConfig } from './auth.config';

// Full auth instance (runs in the Node runtime, not the edge middleware).
// The bishopric login is validated against credentials stored in environment
// variables so no password is ever committed to the repository.
export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      credentials: {
        username: { label: 'Username', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      authorize(credentials) {
        const expectedUser = process.env.BISHOPRIC_USERNAME;
        const expectedPassword = process.env.BISHOPRIC_PASSWORD;

        if (!expectedUser || !expectedPassword) {
          return null;
        }

        const username =
          typeof credentials?.username === 'string'
            ? credentials.username
            : '';
        const password =
          typeof credentials?.password === 'string'
            ? credentials.password
            : '';

        if (username === expectedUser && password === expectedPassword) {
          return {
            id: 'bishopric',
            name: 'Bishopric',
            email: 'bishopric@maplecreek3rd.local',
          };
        }

        return null;
      },
    }),
  ],
});
