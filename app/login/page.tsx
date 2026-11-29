'use client';

import { useActionState } from 'react';
import { authenticate } from '@/lib/auth-actions';

export default function LoginPage() {
  const [errorMessage, formAction, isPending] = useActionState(
    authenticate,
    undefined,
  );

  return (
    <div className="mx-auto max-w-sm">
      <h1 className="mb-2 text-2xl font-bold">Bishopric sign in</h1>
      <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">
        Sign in to manage the sacrament meeting schedule.
      </p>

      <form action={formAction} className="space-y-4">
        <div>
          <label htmlFor="username" className="mb-1 block text-sm font-medium">
            Username
          </label>
          <input
            id="username"
            name="username"
            type="text"
            required
            autoComplete="username"
            className="w-full rounded-md border border-gray-300 px-3 py-2"
          />
        </div>

        <div>
          <label htmlFor="password" className="mb-1 block text-sm font-medium">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className="w-full rounded-md border border-gray-300 px-3 py-2"
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full rounded-md bg-slate-800 px-4 py-2 font-semibold text-white disabled:opacity-60"
        >
          {isPending ? 'Signing in...' : 'Sign in'}
        </button>

        {errorMessage ? (
          <p className="text-sm text-rose-600" role="alert">
            {errorMessage}
          </p>
        ) : null}
      </form>
    </div>
  );
}
