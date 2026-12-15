import Link from 'next/link';
import { getCurrentUser } from '@/lib/auth';
import { signOutAction } from '@/lib/auth-actions';

export async function SiteHeader() {
  const user = await getCurrentUser();

  return (
    <header className='border-b border-neutral-200 dark:border-neutral-800'>
      <nav
        aria-label='Main'
        className='mx-auto flex max-w-3xl items-center justify-between gap-4 px-6 py-3'
      >
        <Link
          href={user ? '/dashboard' : '/'}
          className='rounded-sm text-lg font-semibold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900 dark:focus-visible:outline-neutral-100'
        >
          NextNotes
        </Link>

        {user ? (
          <form action={signOutAction}>
            <button
              type='submit'
              className='rounded-md border border-neutral-300 px-3 py-1.5 text-sm font-medium transition hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:border-neutral-700 dark:hover:bg-neutral-900 dark:focus-visible:outline-neutral-100'
            >
              Log out
            </button>
          </form>
        ) : (
          <Link
            href='/authenticate?mode=signin'
            className='rounded-md border border-neutral-300 px-3 py-1.5 text-sm font-medium transition hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:border-neutral-700 dark:hover:bg-neutral-900 dark:focus-visible:outline-neutral-100'
          >
            Log in
          </Link>
        )}
      </nav>
    </header>
  );
}
