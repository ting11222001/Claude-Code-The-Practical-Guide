import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { z } from 'zod';
import { NoteRenderer } from '@/components/NoteRenderer';
import { formatNoteDate } from '@/lib/format-date';
import { getNoteByPublicSlug } from '@/lib/notes';

type PublicNotePageProps = {
  params: Promise<{ slug: string }>;
};

const slugSchema = z.string().regex(/^[A-Za-z0-9_-]{16,64}$/);

const getPublicNote = cache(async (slug: string) => {
  const parsed = slugSchema.safeParse(slug);
  return parsed.success ? getNoteByPublicSlug(parsed.data) : null;
});

export async function generateMetadata({ params }: PublicNotePageProps): Promise<Metadata> {
  const note = await getPublicNote((await params).slug);
  return {
    title: note?.title ?? 'Note not found',
    robots: { index: false, follow: false },
  };
}

export default async function PublicNotePage({ params }: PublicNotePageProps) {
  const note = await getPublicNote((await params).slug);
  if (!note) notFound();

  const updated = formatNoteDate(note.updatedAt);

  return (
    <main className='mx-auto max-w-3xl p-6'>
      <article>
        <header className='flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1'>
          <h1 className='text-3xl font-semibold tracking-tight'>{note.title}</h1>
          <span className='rounded-full bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300'>
            Shared note · read-only
          </span>
        </header>
        <p className='mt-1 text-sm text-neutral-500 dark:text-neutral-400'>
          Updated <time dateTime={updated.iso}>{updated.label}</time>
        </p>

        <div className='mt-6 rounded-lg border border-neutral-200 bg-white p-6 shadow-xs dark:border-neutral-800 dark:bg-neutral-900'>
          <NoteRenderer contentJson={note.contentJson} />
        </div>
      </article>
    </main>
  );
}
