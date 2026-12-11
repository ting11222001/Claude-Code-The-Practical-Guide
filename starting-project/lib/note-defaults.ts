// Client-safe constants (lib/notes.ts imports bun:sqlite and is server-only).
export const DEFAULT_NOTE_TITLE = 'Untitled note';
export const EMPTY_DOC_JSON = JSON.stringify({ type: 'doc', content: [] });
