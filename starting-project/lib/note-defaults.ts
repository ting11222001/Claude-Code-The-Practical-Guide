// Client-safe constants (lib/notes.ts imports bun:sqlite and is server-only).
export const DEFAULT_NOTE_TITLE = 'Untitled note';
// A doc must hold at least one block, or the editor has nowhere to place the cursor.
export const EMPTY_DOC_JSON = JSON.stringify({ type: 'doc', content: [{ type: 'paragraph' }] });
