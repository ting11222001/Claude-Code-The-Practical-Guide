import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { CopyLink } from './CopyLink';

const url = 'https://notes.example/p/abc';
const writeText = vi.fn();

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal('navigator', { clipboard: { writeText } });
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

async function clickCopy() {
  await act(async () => {
    fireEvent.click(screen.getByRole('button'));
  });
}

test('copies the link and confirms for two seconds', async () => {
  writeText.mockResolvedValue(undefined);
  render(<CopyLink url={url} />);
  await clickCopy();

  expect(writeText).toHaveBeenCalledWith(url);
  expect(screen.getByRole('button')).toHaveTextContent('Copied');
  expect(screen.getByRole('status')).toHaveTextContent('Link copied to clipboard');

  act(() => {
    vi.advanceTimersByTime(2000);
  });
  expect(screen.getByRole('button')).toHaveTextContent(/^Copy$/);
  expect(screen.getByRole('status')).toBeEmptyDOMElement();
});

test('does not claim success when the clipboard is blocked', async () => {
  writeText.mockRejectedValue(new Error('denied'));
  render(<CopyLink url={url} />);
  await clickCopy();

  expect(writeText).toHaveBeenCalled();
  expect(screen.getByRole('button')).toHaveTextContent(/^Copy$/);
  expect(screen.getByRole('status')).toBeEmptyDOMElement();
});
