import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';
import { signInAction, signUpAction } from '@/lib/auth-actions';
import { AuthForm } from './AuthForm';

vi.mock('@/lib/auth-actions', () => ({ signInAction: vi.fn(), signUpAction: vi.fn() }));

const email = 'alice@example.com';

async function fillAndSubmit(buttonName: string) {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText('Email'), email);
  await user.type(screen.getByLabelText('Password'), 'password123');
  await user.click(screen.getByRole('button', { name: buttonName }));
}

test.each([
  ['signin', 'Sign in', signInAction, signUpAction],
  ['signup', 'Create account', signUpAction, signInAction],
] as const)('%s mode submits the credentials to its action', async (mode, button, used, unused) => {
  vi.mocked(used).mockResolvedValue({});
  render(<AuthForm mode={mode} />);
  await fillAndSubmit(button);

  expect(used).toHaveBeenCalledOnce();
  const data = vi.mocked(used).mock.calls[0][1];
  expect(Object.fromEntries(data)).toEqual({ email, password: 'password123' });
  expect(unused).not.toHaveBeenCalled();
});

test('shows the error and keeps the email but not the password', async () => {
  vi.mocked(signInAction).mockResolvedValue({ error: 'Invalid email or password.', email });
  render(<AuthForm mode='signin' />);
  await fillAndSubmit('Sign in');

  expect(await screen.findByText('Invalid email or password.')).toHaveRole('alert');
  expect(screen.getByLabelText('Email')).toHaveValue(email);
  expect(screen.getByLabelText('Email')).toBeInvalid();
  expect(screen.getByLabelText('Password')).toHaveValue('');
});

test('disables the button while submitting', async () => {
  const { promise, resolve } = Promise.withResolvers<object>();
  vi.mocked(signInAction).mockReturnValue(promise);
  render(<AuthForm mode='signin' />);
  await fillAndSubmit('Sign in');

  expect(await screen.findByRole('button', { name: 'Signing in…' })).toBeDisabled();
  resolve({});
  expect(await screen.findByRole('button', { name: 'Sign in' })).toBeEnabled();
});
