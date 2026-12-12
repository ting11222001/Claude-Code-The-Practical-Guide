import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CopyLink } from '@/components/CopyLink';
import { DeleteNoteButton } from '@/components/DeleteNoteButton';
import { NoteRenderer } from '@/components/NoteRenderer';
import { formatNoteDate } from '@/lib/format-date';
import { getOwnNote } from '@/lib/own-note';
import { getPublicNoteUrl } from '@/lib/public-url';

type NotePageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: NotePageProps): Promise<Metadata> {
  const note = await getOwnNote((await params).id);
  return { title: note?.title ?? 'Note not found' };
}

export default async function NotePage({ params }: NotePageProps) {
  const note = await getOwnNote((await params).id);
  if (!note) notFound();

  const updated = formatNoteDate(note.updatedAt);
  const publicUrl =
    note.isPublic && note.publicSlug ? await getPublicNoteUrl(note.publicSlug) : null;

  return (
    <main className='mx-auto max-w-3xl p-6'>
      <div className='flex items-center justify-between gap-4'>
        <Link
          href='/dashboard'
          className='rounded-sm text-sm text-neutral-600 hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 dark:focus-visible:outline-neutral-100'
        >
          ← Back to dashboard
        </Link>
        <div className='flex items-center gap-2'>
          <Link
            href={`/notes/${note.id}/edit`}
            className='rounded-md bg-neutral-900 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-300 dark:focus-visible:outline-neutral-100'
          >
            Edit
          </Link>
          <DeleteNoteButton noteId={note.id} noteTitle={note.title} />
        </div>
      </div>

      <article className='mt-4'>
        <header className='flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1'>
          <h1 className='text-3xl font-semibold tracking-tight'>{note.title}</h1>
          {note.isPublic && (
            <span className='rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300'>
              Public
            </span>
          )}
        </header>
        <p className='mt-1 text-sm text-neutral-500 dark:text-neutral-400'>
          Updated <time dateTime={updated.iso}>{updated.label}</time>
        </p>

        {publicUrl && (
          <div className='mt-4'>
            <CopyLink url={publicUrl} label='Anyone with this link can view the note' />
          </div>
        )}

        <div className='mt-6 rounded-lg border border-neutral-200 bg-white p-6 shadow-xs dark:border-neutral-800 dark:bg-neutral-900'>
          <NoteRenderer contentJson={note.contentJson} />
        </div>
      </article>
    </main>
  );
}
