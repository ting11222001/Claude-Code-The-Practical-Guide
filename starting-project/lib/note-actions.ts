'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { requireUser } from './auth';
import { DEFAULT_NOTE_TITLE } from './note-defaults';
import { createNote, deleteNote, updateNote } from './notes';

export type NoteFormState = {
  error?: string;
  title?: string;
  isPublic?: boolean;
};

const MAX_CONTENT_BYTES = 500_000;

const tiptapDocSchema = z.looseObject({ type: z.literal('doc') });

const noteInputSchema = z.object({
  title: z.string().trim().max(200, 'Title must be 200 characters or fewer.'),
  contentJson: z
    .string()
    .max(MAX_CONTENT_BYTES, 'Note content is too large.')
    .transform((value, ctx) => {
      try {
        const doc = tiptapDocSchema.parse(JSON.parse(value));
        return JSON.stringify(doc);
      } catch {
        ctx.addIssue({ code: 'custom', message: 'Note content is invalid.' });
        return z.NEVER;
      }
    }),
  isPublic: z.boolean(),
});

function readIsPublic(formData: FormData): boolean {
  return formData.get('isPublic') === 'on';
}

export async function createNoteAction(
  _prevState: NoteFormState,
  formData: FormData,
): Promise<NoteFormState> {
  const user = await requireUser();

  const title = String(formData.get('title') ?? '');
  const isPublic = readIsPublic(formData);
  const result = noteInputSchema.safeParse({
    title,
    contentJson: formData.get('contentJson'),
    isPublic,
  });

  if (!result.success) {
    return { error: result.error.issues[0]?.message, title, isPublic };
  }

  const note = await createNote(user.id, result.data);

  revalidatePath('/dashboard');
  redirect(`/notes/${note.id}`);
}

const noteIdSchema = z.string().min(1).max(100);

export async function updateNoteAction(
  noteId: string,
  _prevState: NoteFormState,
  formData: FormData,
): Promise<NoteFormState> {
  const user = await requireUser();

  const title = String(formData.get('title') ?? '');
  const isPublic = readIsPublic(formData);
  const id = noteIdSchema.safeParse(noteId);
  const result = noteInputSchema.safeParse({
    title,
    contentJson: formData.get('contentJson'),
    isPublic,
  });

  if (!id.success) return { error: 'Note not found.', title, isPublic };
  if (!result.success) {
    return { error: result.error.issues[0]?.message, title, isPublic };
  }

  const note = await updateNote(user.id, id.data, {
    ...result.data,
    title: result.data.title || DEFAULT_NOTE_TITLE,
  });
  if (!note) return { error: 'Note not found.', title, isPublic };

  revalidatePath('/dashboard');
  revalidatePath(`/notes/${note.id}`);
  redirect(`/notes/${note.id}`);
}

export async function deleteNoteAction(noteId: string): Promise<void> {
  const user = await requireUser();
  const id = noteIdSchema.safeParse(noteId);

  if (id.success) await deleteNote(user.id, id.data);

  revalidatePath('/dashboard');
  redirect('/dashboard');
}
