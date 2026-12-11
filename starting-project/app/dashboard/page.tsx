import type { Metadata } from 'next';
import Link from 'next/link';
import { NoteList } from '@/components/NoteList';
import { requireUser } from '@/lib/auth';
import { getNotesByUser } from '@/lib/notes';

export const metadata: Metadata = {
  title: 'Dashboard',
};

export default async function DashboardPage() {
  const user = await requireUser();
  const notes = await getNotesByUser(user.id);

  return (
    <main className='mx-auto max-w-3xl p-6'>
      <header className='flex items-center justify-between gap-4'>
        <h1 className='text-2xl font-semibold tracking-tight'>Dashboard</h1>
        <Link
          href='/notes/new'
          className='rounded-md bg-neutral-900 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-300 dark:focus-visible:outline-neutral-100'
        >
          New Note
        </Link>
      </header>
      <p className='mt-2 text-sm text-neutral-600 dark:text-neutral-400'>
        Signed in as {user.email}
      </p>
      <section aria-label='Your notes' className='mt-6'>
        <NoteList notes={notes} />
      </section>
    </main>
  );
}
