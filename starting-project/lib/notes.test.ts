import { beforeEach, describe, expect, test } from 'vitest';
import { docJson } from '@/test/doc';
import { clearDb, insertUser } from '@/test/helpers';
import { db, get, run } from './db';
import { DEFAULT_NOTE_TITLE, EMPTY_DOC_JSON } from './note-defaults';
import {
  createNote,
  deleteNote,
  getNoteById,
  getNoteByPublicSlug,
  getNotesByUser,
  updateNote,
} from './notes';

const content = docJson('hello');

beforeEach(() => {
  clearDb();
  insertUser('alice');
  insertUser('bob');
});

test('tests run against an in-memory database', () => {
  expect(db.filename).toBe(':memory:');
});

describe('createNote', () => {
  test('applies defaults', async () => {
    const note = await createNote('alice');
    expect(note).toMatchObject({
      userId: 'alice',
      title: DEFAULT_NOTE_TITLE,
      contentJson: EMPTY_DOC_JSON,
      isPublic: false,
      publicSlug: null,
    });
    expect(note.id).toBeTruthy();
  });

  test('uses the default title for an empty title', async () => {
    expect((await createNote('alice', { title: '' })).title).toBe(DEFAULT_NOTE_TITLE);
  });

  test('stores the given title and content', async () => {
    const note = await createNote('alice', { title: 'Mine', contentJson: content });
    expect(note).toMatchObject({ title: 'Mine', contentJson: content });
    expect(await getNoteById('alice', note.id)).toEqual(note);
  });

  test('gives each public note its own random slug', async () => {
    const a = await createNote('alice', { isPublic: true });
    const b = await createNote('alice', { isPublic: true });
    expect(a.isPublic).toBe(true);
    expect(a.publicSlug).toMatch(/^[\w-]{22}$/);
    expect(a.publicSlug).not.toBe(b.publicSlug);
  });

  test('rejects an unknown user', async () => {
    await expect(createNote('nobody')).rejects.toThrow(/FOREIGN KEY/);
  });

  test('treats SQL in a title as plain text', async () => {
    const title = `'); DROP TABLE notes; --`;
    const note = await createNote('alice', { title });
    expect((await getNoteById('alice', note.id))?.title).toBe(title);
  });
});

describe('getNotesByUser', () => {
  test("lists only the user's notes, most recently updated first", async () => {
    const newer = await createNote('alice', { title: 'Newer', isPublic: true });
    const older = await createNote('alice', { title: 'Older' });
    await createNote('bob');
    run(`UPDATE notes SET updated_at = '2025-01-01 00:00:00' WHERE id = ?`, [older.id]);
    run(`UPDATE notes SET updated_at = '2025-02-01 00:00:00' WHERE id = ?`, [newer.id]);

    expect(await getNotesByUser('alice')).toEqual([
      { id: newer.id, title: 'Newer', isPublic: true, updatedAt: '2025-02-01 00:00:00' },
      { id: older.id, title: 'Older', isPublic: false, updatedAt: '2025-01-01 00:00:00' },
    ]);
  });

  test('is empty without notes', async () => {
    expect(await getNotesByUser('alice')).toEqual([]);
  });
});

test("getNoteById returns null for a missing note or another user's note", async () => {
  const note = await createNote('alice', { isPublic: true });
  expect(await getNoteById('alice', 'missing')).toBeNull();
  expect(await getNoteById('bob', note.id)).toBeNull();
});

describe('updateNote', () => {
  test('changes the fields and bumps updatedAt', async () => {
    const { id } = await createNote('alice');
    run(`UPDATE notes SET updated_at = '2020-01-01 00:00:00' WHERE id = ?`, [id]);

    const note = await updateNote('alice', id, {
      title: 'New',
      contentJson: content,
      isPublic: false,
    });

    expect(note).toMatchObject({ id, title: 'New', contentJson: content });
    expect(note?.updatedAt).not.toBe('2020-01-01 00:00:00');
    expect(await getNoteById('alice', id)).toEqual(note);
  });

  test("returns null and changes nothing for another user's note", async () => {
    const note = await createNote('alice', { title: 'Original' });
    const data = { title: 'Hacked', contentJson: content, isPublic: true };
    expect(await updateNote('bob', note.id, data)).toBeNull();
    expect(await getNoteById('alice', note.id)).toEqual(note);
  });

  test('keeps the slug while shared, and replaces it after unsharing', async () => {
    const { id } = await createNote('alice');
    const setPublic = (isPublic: boolean) =>
      updateNote('alice', id, { title: 'T', contentJson: content, isPublic });

    const slug = (await setPublic(true))!.publicSlug!;
    expect(slug).toMatch(/^[\w-]{22}$/);
    expect((await setPublic(true))!.publicSlug).toBe(slug);

    expect(await setPublic(false)).toMatchObject({ isPublic: false, publicSlug: null });
    expect(await getNoteByPublicSlug(slug)).toBeNull();

    const newSlug = (await setPublic(true))!.publicSlug;
    expect(newSlug).toMatch(/^[\w-]{22}$/);
    expect(newSlug).not.toBe(slug);
  });
});

describe('getNoteByPublicSlug', () => {
  test('returns the shared note without owner data', async () => {
    const note = await createNote('alice', { title: 'Hi', contentJson: content, isPublic: true });
    expect(await getNoteByPublicSlug(note.publicSlug!)).toEqual({
      title: 'Hi',
      contentJson: content,
      updatedAt: note.updatedAt,
    });
  });

  test('ignores a slug whose note is not public', async () => {
    const note = await createNote('alice', { isPublic: true });
    run('UPDATE notes SET is_public = 0 WHERE id = ?', [note.id]);
    expect(await getNoteByPublicSlug(note.publicSlug!)).toBeNull();
  });

  test('returns null for an unknown slug', async () => {
    expect(await getNoteByPublicSlug('unknown')).toBeNull();
  });
});

describe('deleteNote', () => {
  test('deletes an own note once', async () => {
    const { id } = await createNote('alice');
    expect(await deleteNote('alice', id)).toBe(true);
    expect(await getNoteById('alice', id)).toBeNull();
    expect(await deleteNote('alice', id)).toBe(false);
  });

  test("does not delete another user's note", async () => {
    const { id } = await createNote('alice');
    expect(await deleteNote('bob', id)).toBe(false);
    expect(await getNoteById('alice', id)).not.toBeNull();
  });
});

test('deleting a user deletes their notes', async () => {
  await createNote('alice');
  await createNote('bob');
  run(`DELETE FROM "user" WHERE id = 'alice'`);
  expect(get('SELECT count(*) AS n FROM notes')).toEqual({ n: 1 });
});
