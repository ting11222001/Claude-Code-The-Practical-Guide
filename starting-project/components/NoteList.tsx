import Link from 'next/link';
import { formatNoteDate } from '@/lib/format-date';
import type { NoteSummary } from '@/lib/notes';

type NoteListProps = {
  notes: NoteSummary[];
};

export function NoteList({ notes }: NoteListProps) {
  if (notes.length === 0) {
    return (
      <div className='rounded-lg border border-dashed border-neutral-300 p-8 text-center dark:border-neutral-700'>
        <p className='font-medium'>No notes yet</p>
        <p className='mt-1 text-sm text-neutral-600 dark:text-neutral-400'>
          <Link
            href='/notes/new'
            className='underline underline-offset-4 hover:text-neutral-900 dark:hover:text-neutral-100'
          >
            Create your first note
          </Link>
        </p>
      </div>
    );
  }

  return (
    <ul className='flex flex-col gap-2'>
      {notes.map((note) => {
        const updated = formatNoteDate(note.updatedAt);
        return (
          <li key={note.id}>
            <Link
              href={`/notes/${note.id}`}
              className='flex items-center justify-between gap-4 rounded-lg border border-neutral-200 bg-white px-4 py-3 transition hover:border-neutral-400 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-600 dark:hover:bg-neutral-800 dark:focus-visible:outline-neutral-100'
            >
              <div className='min-w-0'>
                <h2 className='truncate font-medium'>{note.title}</h2>
                <p className='mt-0.5 text-xs text-neutral-500 dark:text-neutral-400'>
                  Updated <time dateTime={updated.iso}>{updated.label}</time>
                </p>
              </div>
              {note.isPublic && (
                <span className='shrink-0 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300'>
                  Public
                </span>
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
