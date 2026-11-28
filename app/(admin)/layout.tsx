import { signOut } from '@/auth';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Admin (leader-facing) section. Access is enforced by middleware.ts, which
  // redirects unauthenticated users to /login, so anyone who reaches this
  // layout is already signed in.
  return (
    <section className="max-w-3xl mx-auto">
      <div className="mb-4 flex items-center justify-between gap-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-rose-600 dark:text-rose-400">
          Admin area
        </p>

        <form
          action={async () => {
            'use server';
            await signOut({ redirectTo: '/' });
          }}
        >
          <button
            type="submit"
            className="rounded-md border border-gray-300 px-3 py-1 text-xs font-semibold hover:bg-gray-50 dark:hover:bg-gray-800"
          >
            Sign out
          </button>
        </form>
      </div>

      {children}
    </section>
  );
}
