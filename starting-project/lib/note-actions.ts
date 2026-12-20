'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireUser } from './auth';
import { DEFAULT_NOTE_TITLE } from './note-defaults';
import { noteIdSchema, parseNoteForm } from './note-input';
import { createNote, deleteNote, updateNote } from './notes';

export type NoteFormState = {
  error?: string;
  title?: string;
  isPublic?: boolean;
};

export async function createNoteAction(
  _prevState: NoteFormState,
  formData: FormData,
): Promise<NoteFormState> {
  const user = await requireUser();

  const form = parseNoteForm(formData);
  if (!form.success) return { error: form.error, ...form.values };

  const note = await createNote(user.id, form.data);

  revalidatePath('/dashboard');
  redirect(`/notes/${note.id}`);
}

export async function updateNoteAction(
  noteId: string,
  _prevState: NoteFormState,
  formData: FormData,
): Promise<NoteFormState> {
  const user = await requireUser();

  const id = noteIdSchema.safeParse(noteId);
  const form = parseNoteForm(formData);

  if (!id.success) return { error: 'Note not found.', ...form.values };
  if (!form.success) return { error: form.error, ...form.values };

  const note = await updateNote(user.id, id.data, {
    ...form.data,
    title: form.data.title || DEFAULT_NOTE_TITLE,
  });
  if (!note) return { error: 'Note not found.', ...form.values };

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
