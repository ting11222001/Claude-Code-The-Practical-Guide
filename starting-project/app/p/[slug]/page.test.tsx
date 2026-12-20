import { render, screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import { getNoteByPublicSlug } from '@/lib/notes';
import { docJson } from '@/test/doc';
import PublicNotePage, { generateMetadata } from './page';

vi.mock('@/lib/notes', () => ({ getNoteByPublicSlug: vi.fn() }));

const slug = 'abcdefghij_klmnop-1234';
const note = { title: 'Shared', contentJson: docJson('hello'), updatedAt: '2025-01-02 15:04:05' };
const props = (value: string) => ({ params: Promise.resolve({ slug: value }) });

// Vitest can't render async Server Components, so await the page and render its result.
test('shows a shared note read-only', async () => {
  vi.mocked(getNoteByPublicSlug).mockResolvedValue(note);
  render(await PublicNotePage(props(slug)));

  expect(getNoteByPublicSlug).toHaveBeenCalledWith(slug);
  expect(screen.getByRole('heading', { level: 1, name: 'Shared' })).toBeInTheDocument();
  expect(screen.getByText('hello')).toBeInTheDocument();
  expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
});

test('is not found for an unknown or unshared slug', async () => {
  vi.mocked(getNoteByPublicSlug).mockResolvedValue(null);
  await expect(PublicNotePage(props(slug))).rejects.toThrow('NEXT_NOT_FOUND');
});

test.each(['short', 'a'.repeat(65), 'has spaces in the slug'])(
  'is not found for a malformed slug, without a lookup: %s',
  async (value) => {
    await expect(PublicNotePage(props(value))).rejects.toThrow('NEXT_NOT_FOUND');
    expect(getNoteByPublicSlug).not.toHaveBeenCalled();
  },
);

test('metadata has the title and blocks indexing', async () => {
  const robots = { index: false, follow: false };
  vi.mocked(getNoteByPublicSlug).mockResolvedValueOnce(note).mockResolvedValueOnce(null);
  expect(await generateMetadata(props(slug))).toEqual({ title: 'Shared', robots });
  expect(await generateMetadata(props(slug))).toEqual({ title: 'Note not found', robots });
});
