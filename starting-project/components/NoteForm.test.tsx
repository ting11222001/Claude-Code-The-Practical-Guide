import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { JSONContent } from '@tiptap/react';
import { expect, test, vi } from 'vitest';
import { createNoteAction, type NoteFormState } from '@/lib/note-actions';
import { EMPTY_DOC_JSON } from '@/lib/note-defaults';
import { docJson } from '@/test/doc';
import { NoteForm } from './NoteForm';

vi.mock('@/lib/note-actions', () => ({ createNoteAction: vi.fn() }));

// Stand-in for TipTap: shows its initial content, and the button simulates an edit.
vi.mock('./NoteEditor', () => ({
  NoteEditor: (props: { initialContent?: JSONContent; onChange: (json: JSONContent) => void }) => (
    <>
      <output>{JSON.stringify(props.initialContent) ?? 'none'}</output>
      <button type='button' onClick={() => props.onChange(JSON.parse(docJson('edited')))}>
        Edit content
      </button>
    </>
  ),
}));

const action = vi.fn<(state: NoteFormState, data: FormData) => Promise<NoteFormState>>();

test('creates a note with the entered values', async () => {
  const user = userEvent.setup();
  vi.mocked(createNoteAction).mockResolvedValue({});
  render(<NoteForm />);

  await user.type(screen.getByLabelText('Title'), 'Groceries');
  await user.click(screen.getByRole('button', { name: 'Edit content' }));
  await user.click(screen.getByRole('checkbox'));
  await user.click(screen.getByRole('button', { name: 'Create note' }));

  const data = vi.mocked(createNoteAction).mock.calls[0][1];
  expect(Object.fromEntries(data)).toEqual({
    title: 'Groceries',
    contentJson: docJson('edited'),
    isPublic: 'on',
  });
});

test('submits an empty document when nothing was entered', async () => {
  vi.mocked(createNoteAction).mockResolvedValue({});
  render(<NoteForm />);
  await userEvent.setup().click(screen.getByRole('button', { name: 'Create note' }));

  const data = vi.mocked(createNoteAction).mock.calls[0][1];
  expect(Object.fromEntries(data)).toEqual({ title: '', contentJson: EMPTY_DOC_JSON });
});

test('starts from an existing note and uses the given action', async () => {
  action.mockResolvedValue({});
  render(
    <NoteForm
      action={action}
      initialTitle='Old'
      initialContentJson={docJson('old')}
      initialIsPublic
      publicUrl='https://notes.example/p/abc'
      submitLabel='Save changes'
      cancelHref='/notes/1'
    />,
  );
  expect(screen.getByText(docJson('old'))).toBeInTheDocument();
  expect(screen.getByLabelText('Public link')).toHaveValue('https://notes.example/p/abc');
  expect(screen.getByRole('link', { name: 'Cancel' })).toHaveAttribute('href', '/notes/1');

  await userEvent.setup().click(screen.getByRole('button', { name: 'Save changes' }));
  expect(Object.fromEntries(action.mock.calls[0][1])).toEqual({
    title: 'Old',
    contentJson: docJson('old'),
    isPublic: 'on',
  });
});

test.each(['{oops', '{"type":"doc","content":[]}'])(
  'lets the editor use its own default for unusable content: %s',
  (contentJson) => {
    render(<NoteForm initialContentJson={contentJson} />);
    expect(screen.getByText('none')).toBeInTheDocument();
  },
);

test('shows the error and keeps the entered title', async () => {
  const user = userEvent.setup();
  action.mockResolvedValue({ error: 'Note not found.', title: 'Typed' });
  render(<NoteForm action={action} />);

  await user.type(screen.getByLabelText('Title'), 'Typed');
  await user.click(screen.getByRole('button', { name: 'Create note' }));

  expect(await screen.findByText('Note not found.')).toHaveRole('alert');
  expect(screen.getByLabelText('Title')).toHaveValue('Typed');
  expect(screen.getByLabelText('Title')).toBeInvalid();
});

// KNOWN BUG (also seen in a real browser): React's form reset after a failed save puts the
// checkbox back to its initial state, so a retry submits the wrong sharing choice.
// Once fixed, these tests will report a failure: change `test.fails` to `test`.
test.fails.each([
  ['sharing', false],
  ['unsharing', true],
])('keeps the choice after a failed save: %s', async (_name, initialIsPublic) => {
  const user = userEvent.setup();
  action.mockResolvedValue({ error: 'Note not found.', isPublic: !initialIsPublic });
  render(<NoteForm action={action} initialIsPublic={initialIsPublic} />);
  const checkbox = screen.getByRole<HTMLInputElement>('checkbox');

  await user.click(checkbox);
  await user.click(screen.getByRole('button', { name: 'Create note' }));
  await screen.findByText('Note not found.');

  expect(checkbox.checked).toBe(!initialIsPublic);
});
