import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NoteForm } from '@/components/NoteForm';
import { updateNoteAction } from '@/lib/note-actions';
import { getOwnNote } from '@/lib/own-note';
import { getPublicNoteUrl } from '@/lib/public-url';

type EditNotePageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: EditNotePageProps): Promise<Metadata> {
  const note = await getOwnNote((await params).id);
  return { title: note ? `Edit: ${note.title}` : 'Note not found' };
}

export default async function EditNotePage({ params }: EditNotePageProps) {
  const note = await getOwnNote((await params).id);
  if (!note) notFound();

  return (
    <main className='mx-auto max-w-3xl p-6'>
      <h1 className='mb-6 text-2xl font-semibold tracking-tight'>Edit note</h1>
      <NoteForm
        action={updateNoteAction.bind(null, note.id)}
        initialTitle={note.title}
        initialContentJson={note.contentJson}
        initialIsPublic={note.isPublic}
        publicUrl={note.publicSlug ? await getPublicNoteUrl(note.publicSlug) : null}
        submitLabel='Save changes'
        cancelHref={`/notes/${note.id}`}
      />
    </main>
  );
}
