'use server';

import { AuthError } from 'next-auth';
import { signIn } from '@/auth';

// Server action used by the login form. On success, signIn throws a redirect
// (handled by Next.js) to the protected area; on bad credentials it returns a
// message the form can display.
export async function authenticate(
  _prevState: string | undefined,
  formData: FormData,
): Promise<string | undefined> {
  try {
    await signIn('credentials', {
      username: formData.get('username'),
      password: formData.get('password'),
      redirectTo: '/meetings/new',
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return 'Invalid username or password.';
    }
    throw error;
  }
}
