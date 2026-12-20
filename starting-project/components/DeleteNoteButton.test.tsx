import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';
import { deleteNoteAction } from '@/lib/note-actions';
import { DeleteNoteButton } from './DeleteNoteButton';

vi.mock('@/lib/note-actions', () => ({ deleteNoteAction: vi.fn() }));

async function openDialog() {
  const user = userEvent.setup();
  render(<DeleteNoteButton noteId='note-1' noteTitle='Groceries' />);
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'Delete' }));
  return { user, dialog: screen.getByRole('dialog', { name: 'Delete this note?' }) };
}

test('asks for confirmation before deleting', async () => {
  const { dialog } = await openDialog();
  expect(dialog).toHaveTextContent('“Groceries” will be permanently deleted.');
  expect(deleteNoteAction).not.toHaveBeenCalled();
});

test('cancel closes the dialog without deleting', async () => {
  const { user, dialog } = await openDialog();
  await user.click(within(dialog).getByRole('button', { name: 'Cancel' }));
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(deleteNoteAction).not.toHaveBeenCalled();
});

test('confirming deletes the note', async () => {
  const { user, dialog } = await openDialog();
  await user.click(within(dialog).getByRole('button', { name: 'Delete' }));
  expect(deleteNoteAction).toHaveBeenCalledExactlyOnceWith('note-1', expect.any(FormData));
});
