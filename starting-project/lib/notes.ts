import { get, query, run } from './db';
import { DEFAULT_NOTE_TITLE, EMPTY_DOC_JSON } from './note-defaults';

export type Note = {
  id: string;
  userId: string;
  title: string;
  contentJson: string; // stringified TipTap doc
  isPublic: boolean;
  publicSlug: string | null;
  createdAt: string;
  updatedAt: string;
};

type NoteRow = {
  id: string;
  user_id: string;
  title: string;
  content_json: string;
  is_public: number;
  public_slug: string | null;
  created_at: string;
  updated_at: string;
};

function toNote(row: NoteRow): Note {
  return {
    id: row.id,
    userId: row.user_id,
    title: row.title,
    contentJson: row.content_json,
    isPublic: row.is_public === 1,
    publicSlug: row.public_slug,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

/** 16 random bytes → 22-char base64url slug (unguessable). */
function generatePublicSlug(): string {
  return Buffer.from(crypto.getRandomValues(new Uint8Array(16))).toString('base64url');
}

export async function createNote(
  userId: string,
  data: { title?: string; contentJson?: string; isPublic?: boolean } = {},
): Promise<Note> {
  const isPublic = data.isPublic ?? false;
  const row = get<NoteRow>(
    `INSERT INTO notes (id, user_id, title, content_json, is_public, public_slug)
     VALUES (?, ?, ?, ?, ?, ?)
     RETURNING *`,
    [
      crypto.randomUUID(),
      userId,
      data.title || DEFAULT_NOTE_TITLE,
      data.contentJson ?? EMPTY_DOC_JSON,
      isPublic ? 1 : 0,
      isPublic ? generatePublicSlug() : null,
    ],
  );
  if (!row) throw new Error('Failed to create note.');
  return toNote(row);
}

export type NoteSummary = Pick<Note, 'id' | 'title' | 'isPublic' | 'updatedAt'>;

type NoteSummaryRow = Pick<NoteRow, 'id' | 'title' | 'is_public' | 'updated_at'>;

export async function getNotesByUser(userId: string): Promise<NoteSummary[]> {
  const rows = query<NoteSummaryRow>(
    `SELECT id, title, is_public, updated_at
     FROM notes
     WHERE user_id = ?
     ORDER BY updated_at DESC, created_at DESC`,
    [userId],
  );
  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    isPublic: row.is_public === 1,
    updatedAt: row.updated_at,
  }));
}

export async function getNoteById(userId: string, noteId: string): Promise<Note | null> {
  const row = get<NoteRow>(`SELECT * FROM notes WHERE id = ? AND user_id = ?`, [noteId, userId]);
  return row ? toNote(row) : null;
}

export async function updateNote(
  userId: string,
  noteId: string,
  data: { title: string; contentJson: string; isPublic: boolean },
): Promise<Note | null> {
  // Keep the existing slug while sharing stays on; drop it when turned off so the old link dies.
  const row = get<NoteRow>(
    `UPDATE notes
     SET title = ?, content_json = ?,
         is_public = ?,
         public_slug = CASE WHEN ? = 1 THEN COALESCE(public_slug, ?) ELSE NULL END,
         updated_at = datetime('now')
     WHERE id = ? AND user_id = ?
     RETURNING *`,
    [
      data.title,
      data.contentJson,
      data.isPublic ? 1 : 0,
      data.isPublic ? 1 : 0,
      generatePublicSlug(),
      noteId,
      userId,
    ],
  );
  return row ? toNote(row) : null;
}

export type PublicNote = Pick<Note, 'title' | 'contentJson' | 'updatedAt'>;

/** Publicly shared note by slug; exposes no owner data. */
export async function getNoteByPublicSlug(slug: string): Promise<PublicNote | null> {
  const row = get<Pick<NoteRow, 'title' | 'content_json' | 'updated_at'>>(
    `SELECT title, content_json, updated_at
     FROM notes
     WHERE public_slug = ? AND is_public = 1`,
    [slug],
  );
  return row
    ? { title: row.title, contentJson: row.content_json, updatedAt: row.updated_at }
    : null;
}

/** Hard-deletes the note; returns false if it didn't exist or isn't owned by the user. */
export async function deleteNote(userId: string, noteId: string): Promise<boolean> {
  const result = run(`DELETE FROM notes WHERE id = ? AND user_id = ?`, [noteId, userId]);
  return result.changes > 0;
}
