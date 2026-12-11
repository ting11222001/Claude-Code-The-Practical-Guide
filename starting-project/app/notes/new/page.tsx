import type { Metadata } from 'next';
import { NoteForm } from '@/components/NoteForm';
import { requireUser } from '@/lib/auth';

export const metadata: Metadata = {
  title: 'New note',
};

export default async function NewNotePage() {
  await requireUser();

  return (
    <main className='mx-auto max-w-3xl p-6'>
      <h1 className='mb-6 text-2xl font-semibold tracking-tight'>New note</h1>
      <NoteForm />
    </main>
  );
}
