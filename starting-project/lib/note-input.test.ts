import { describe, expect, test } from 'vitest';
import { docJson } from '@/test/doc';
import { formData } from '@/test/helpers';
import { noteIdSchema, parseNoteForm } from './note-input';

const contentJson = docJson('hello');

describe('parseNoteForm', () => {
  test('accepts a valid form and trims the title', () => {
    expect(parseNoteForm(formData({ title: '  Hi  ', contentJson, isPublic: 'on' }))).toEqual({
      success: true,
      data: { title: 'Hi', contentJson, isPublic: true },
      values: { title: '  Hi  ', isPublic: true },
    });
  });

  test('treats a missing title as empty and an unchecked box as private', () => {
    expect(parseNoteForm(formData({ contentJson }))).toMatchObject({
      success: true,
      data: { title: '', isPublic: false },
    });
  });

  test('allows 200 title characters but not 201', () => {
    expect(parseNoteForm(formData({ title: 'a'.repeat(200), contentJson })).success).toBe(true);
    expect(parseNoteForm(formData({ title: 'a'.repeat(201), contentJson }))).toEqual({
      success: false,
      error: 'Title must be 200 characters or fewer.',
      values: { title: 'a'.repeat(201), isPublic: false },
    });
  });

  test('rejects oversized content', () => {
    const result = parseNoteForm(formData({ contentJson: docJson('a'.repeat(500_000)) }));
    expect(result).toMatchObject({ success: false, error: 'Note content is too large.' });
  });

  test.each([
    ['malformed JSON', '{oops'],
    ['an empty string', ''],
    ['null', 'null'],
    ['an array', '[]'],
    ['a non-doc node', '{"type":"paragraph"}'],
  ])('rejects %s as content', (_name, value) => {
    const result = parseNoteForm(formData({ contentJson: value }));
    expect(result).toMatchObject({ success: false, error: 'Note content is invalid.' });
  });

  test('rejects missing content', () => {
    expect(parseNoteForm(formData({ title: 'Hi' })).success).toBe(false);
  });
});

test.each([
  [0, false],
  [1, true],
  [100, true],
  [101, false],
])('noteIdSchema: length %i is valid: %s', (length, valid) => {
  expect(noteIdSchema.safeParse('a'.repeat(length)).success).toBe(valid);
});
