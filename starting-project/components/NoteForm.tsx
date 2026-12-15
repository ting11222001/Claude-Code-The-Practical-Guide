'use client';

import type { JSONContent } from '@tiptap/react';
import Link from 'next/link';
import { useActionState, useState } from 'react';
import { createNoteAction, type NoteFormState } from '@/lib/note-actions';
import { EMPTY_DOC_JSON } from '@/lib/note-defaults';
import { NoteEditor } from './NoteEditor';
import { ShareToggle } from './ShareToggle';

type NoteFormProps = {
  action?: (prevState: NoteFormState, formData: FormData) => Promise<NoteFormState>;
  initialTitle?: string;
  initialContentJson?: string;
  initialIsPublic?: boolean;
  publicUrl?: string | null;
  submitLabel?: string;
  pendingLabel?: string;
  cancelHref?: string;
};

const initialState: NoteFormState = {};

function parseContent(json: string): JSONContent | undefined {
  try {
    const doc = JSON.parse(json) as JSONContent;
    // Older notes may hold `content: []`; let TipTap build its default empty doc instead.
    return doc.content?.length ? doc : undefined;
  } catch {
    return undefined;
  }
}

export function NoteForm({
  action = createNoteAction,
  initialTitle,
  initialContentJson = EMPTY_DOC_JSON,
  initialIsPublic = false,
  publicUrl,
  submitLabel = 'Create note',
  pendingLabel = 'Saving…',
  cancelHref,
}: NoteFormProps) {
  const [state, formAction, isPending] = useActionState(action, initialState);
  const [contentJson, setContentJson] = useState(initialContentJson);
  const [initialContent] = useState(() => parseContent(initialContentJson));
  const hasError = Boolean(state.error);

  return (
    <form action={formAction} className='flex flex-col gap-5'>
      <div className='flex flex-col gap-1.5'>
        <label htmlFor='title' className='text-sm font-medium'>
          Title
        </label>
        <input
          id='title'
          name='title'
          type='text'
          maxLength={200}
          placeholder='Untitled note'
          autoComplete='off'
          defaultValue={state.title ?? initialTitle}
          aria-invalid={hasError}
          aria-describedby={hasError ? 'note-error' : undefined}
          className='w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-base text-neutral-900 shadow-xs outline-none transition focus-visible:border-neutral-900 focus-visible:ring-2 focus-visible:ring-neutral-900/20 aria-invalid:border-red-600 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:focus-visible:border-neutral-100 dark:focus-visible:ring-neutral-100/20'
        />
      </div>

      <div className='flex flex-col gap-1.5'>
        <span id='content-label' className='text-sm font-medium'>
          Content
        </span>
        <NoteEditor
          labelId='content-label'
          initialContent={initialContent}
          onChange={(json) => setContentJson(JSON.stringify(json))}
        />
        <input type='hidden' name='contentJson' value={contentJson} />
      </div>

      <ShareToggle defaultChecked={initialIsPublic} publicUrl={publicUrl} />

      <p id='note-error' role='alert' className='min-h-5 text-sm text-red-600 dark:text-red-400'>
        {state.error}
      </p>

      <div className='flex items-center justify-end gap-3'>
        {cancelHref && (
          <Link
            href={cancelHref}
            className='rounded-md border border-neutral-300 px-4 py-2 text-sm font-medium transition hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:border-neutral-700 dark:hover:bg-neutral-900 dark:focus-visible:outline-neutral-100'
          >
            Cancel
          </Link>
        )}
        <button
          type='submit'
          disabled={isPending}
          className='rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-300 dark:focus-visible:outline-neutral-100'
        >
          {isPending ? pendingLabel : submitLabel}
        </button>
      </div>
    </form>
  );
}
