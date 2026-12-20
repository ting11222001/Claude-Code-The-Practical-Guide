import { expect, test } from 'vitest';
import { formatNoteDate, parseSqliteDate } from './format-date';

test('parses SQLite timestamps as UTC', () => {
  expect(parseSqliteDate('2025-01-02 15:04:05').toISOString()).toBe('2025-01-02T15:04:05.000Z');
});

test('formats a timestamp for display', () => {
  const { iso, label } = formatNoteDate('2025-01-02 15:04:05');
  expect(iso).toBe('2025-01-02T15:04:05.000Z');
  expect(label).toMatch(/^Jan 2, 2025, 3:04\sPM UTC$/);
});

test('returns an unparseable value unchanged', () => {
  expect(formatNoteDate('garbage')).toEqual({ iso: 'garbage', label: 'garbage' });
});
