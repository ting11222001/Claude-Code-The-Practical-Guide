import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';
import { ShareToggle } from './ShareToggle';

const url = 'https://notes.example/p/abc';

test('a private note explains that a link is generated on save', async () => {
  const user = userEvent.setup();
  render(<ShareToggle defaultChecked={false} />);
  const checkbox = screen.getByRole('checkbox');

  expect(checkbox).not.toBeChecked();
  expect(checkbox).toHaveAccessibleDescription('Only you can see this note.');

  await user.click(checkbox);
  expect(checkbox).toBeChecked();
  expect(checkbox).toHaveAccessibleDescription('A public link is generated when you save.');
  expect(screen.queryByLabelText('Public link')).not.toBeInTheDocument();
});

test('a shared note shows its link, and warns when sharing is turned off', async () => {
  const user = userEvent.setup();
  render(<ShareToggle defaultChecked publicUrl={url} />);
  const checkbox = screen.getByRole('checkbox');

  expect(checkbox).toHaveAccessibleDescription('Anyone with the link can view this note.');
  expect(screen.getByLabelText('Public link')).toHaveValue(url);

  await user.click(checkbox);
  expect(checkbox).toHaveAccessibleDescription(
    'The current link will stop working after you save.',
  );
  expect(screen.queryByLabelText('Public link')).not.toBeInTheDocument();
});
