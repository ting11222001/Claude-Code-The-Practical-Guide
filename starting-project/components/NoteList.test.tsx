import { render, screen, within } from '@testing-library/react';
import { expect, test } from 'vitest';
import { NoteList } from './NoteList';

test('links to note creation when there are no notes', () => {
  render(<NoteList notes={[]} />);
  expect(screen.getByText('No notes yet')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Create your first note' })).toHaveAttribute(
    'href',
    '/notes/new',
  );
});

test('lists notes with link, date and sharing status', () => {
  render(
    <NoteList
      notes={[
        { id: 'a', title: 'Shared', isPublic: true, updatedAt: '2025-01-02 15:04:05' },
        { id: 'b', title: 'Private', isPublic: false, updatedAt: '2025-01-01 00:00:00' },
      ]}
    />,
  );

  const [shared, privateNote] = screen.getAllByRole('link');
  expect(shared).toHaveAttribute('href', '/notes/a');
  expect(within(shared).getByRole('heading', { name: 'Shared' })).toBeInTheDocument();
  expect(within(shared).getByText('Public')).toBeInTheDocument();
  expect(shared.querySelector('time')).toHaveAttribute('datetime', '2025-01-02T15:04:05.000Z');

  expect(privateNote).toHaveAttribute('href', '/notes/b');
  expect(within(privateNote).queryByText('Public')).not.toBeInTheDocument();
});
