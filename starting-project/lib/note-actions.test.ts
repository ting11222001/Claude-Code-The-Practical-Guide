import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { docJson } from '@/test/doc';
import { clearDb, formData, insertUser } from '@/test/helpers';
import { requireUser, type User } from './auth';
import { createNoteAction, deleteNoteAction, updateNoteAction } from './note-actions';
import { createNote, getNoteById, getNotesByUser } from './notes';

vi.mock('./auth', () => ({ requireUser: vi.fn() }));

const contentJson = docJson('hello');
const validForm = { title: 'Hi', contentJson, isPublic: 'on' };

beforeEach(() => {
  clearDb();
  insertUser('alice');
  insertUser('bob');
  vi.mocked(requireUser).mockResolvedValue({ id: 'alice' } as User);
});

test('when signed out, every action redirects and changes nothing', async () => {
  vi.mocked(requireUser).mockImplementation(async () => redirect('/authenticate'));
  const note = await createNote('alice', { title: 'Original' });
  const signIn = 'NEXT_REDIRECT:/authenticate';

  await expect(createNoteAction({}, formData(validForm))).rejects.toThrow(signIn);
  await expect(updateNoteAction(note.id, {}, formData(validForm))).rejects.toThrow(signIn);
  await expect(deleteNoteAction(note.id)).rejects.toThrow(signIn);

  expect(await getNotesByUser('alice')).toHaveLength(1);
  expect(await getNoteById('alice', note.id)).toEqual(note);
});

describe('createNoteAction', () => {
  test('saves the note for the current user and opens it', async () => {
    await expect(createNoteAction({}, formData(validForm))).rejects.toThrow('NEXT_REDIRECT');

    const [{ id }] = await getNotesByUser('alice');
    expect(await getNoteById('alice', id)).toMatchObject({
      title: 'Hi',
      contentJson,
      isPublic: true,
    });
    expect(revalidatePath).toHaveBeenCalledWith('/dashboard');
    expect(redirect).toHaveBeenCalledWith(`/notes/${id}`);
  });

  test('returns the error and the entered values for invalid input', async () => {
    const state = await createNoteAction({}, formData({ ...validForm, contentJson: 'nope' }));
    expect(state).toEqual({ error: 'Note content is invalid.', title: 'Hi', isPublic: true });
    expect(await getNotesByUser('alice')).toEqual([]);
    expect(redirect).not.toHaveBeenCalled();
  });
});

describe('updateNoteAction', () => {
  test('saves, revalidates and opens the note', async () => {
    const { id } = await createNote('alice');
    await expect(updateNoteAction(id, {}, formData(validForm))).rejects.toThrow(
      `NEXT_REDIRECT:/notes/${id}`,
    );
    expect(await getNoteById('alice', id)).toMatchObject({
      title: 'Hi',
      contentJson,
      isPublic: true,
    });
    expect(revalidatePath).toHaveBeenCalledWith('/dashboard');
    expect(revalidatePath).toHaveBeenCalledWith(`/notes/${id}`);
  });

  test('falls back to the default title when blank', async () => {
    const { id } = await createNote('alice', { title: 'Old' });
    const form = formData({ ...validForm, title: '   ' });
    await expect(updateNoteAction(id, {}, form)).rejects.toThrow('NEXT_REDIRECT');
    expect((await getNoteById('alice', id))?.title).toBe('Untitled note');
  });

  test('returns an error and keeps the note for invalid input', async () => {
    const note = await createNote('alice');
    const title = 'a'.repeat(201);
    expect(await updateNoteAction(note.id, {}, formData({ title, contentJson }))).toEqual({
      error: 'Title must be 200 characters or fewer.',
      title,
      isPublic: false,
    });
    expect(await getNoteById('alice', note.id)).toEqual(note);
  });

  test("reports a missing, malformed or another user's note as not found", async () => {
    const bobs = await createNote('bob', { title: "Bob's" });
    for (const id of ['missing', '', bobs.id]) {
      expect(await updateNoteAction(id, {}, formData(validForm))).toEqual({
        error: 'Note not found.',
        title: 'Hi',
        isPublic: true,
      });
    }
    expect(await getNoteById('bob', bobs.id)).toEqual(bobs);
  });
});

describe('deleteNoteAction', () => {
  test('deletes the note and returns to the dashboard', async () => {
    const { id } = await createNote('alice');
    await expect(deleteNoteAction(id)).rejects.toThrow('NEXT_REDIRECT:/dashboard');
    expect(await getNoteById('alice', id)).toBeNull();
    expect(revalidatePath).toHaveBeenCalledWith('/dashboard');
  });

  test("leaves another user's note alone", async () => {
    const { id } = await createNote('bob');
    await expect(deleteNoteAction(id)).rejects.toThrow('NEXT_REDIRECT:/dashboard');
    expect(await getNoteById('bob', id)).not.toBeNull();
  });
});
