import { headers } from 'next/headers';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { clearDb, cookieHeaders, formData } from '@/test/helpers';
import { auth } from './auth';
import { signInAction, signOutAction, signUpAction } from './auth-actions';
import { get, query } from './db';

// Runs the real better-auth against the in-memory database.
const email = 'alice@example.com';
const password = 'correct-password';

const countSessions = () => get<{ n: number }>('SELECT count(*) AS n FROM session')!.n;

beforeEach(clearDb);
afterEach(() => {
  vi.restoreAllMocks();
});

describe.each([
  ['signInAction', signInAction],
  ['signUpAction', signUpAction],
])('%s validation', (_name, action) => {
  test('rejects an invalid email and keeps it in the form', async () => {
    expect(await action({}, formData({ email: 'nope', password }))).toEqual({
      error: 'Enter a valid email address.',
      email: 'nope',
    });
  });

  test('rejects a short password without returning it', async () => {
    expect(await action({}, formData({ email, password: 'short12' }))).toEqual({
      error: 'Password must be at least 8 characters.',
      email,
    });
  });

  test('rejects an empty form', async () => {
    expect((await action({}, new FormData())).error).toBeTruthy();
  });
});

describe('signUpAction', () => {
  test('creates the user with a hashed password, then opens the dashboard', async () => {
    const form = formData({ email: `  ${email} `, password });
    await expect(signUpAction({}, form)).rejects.toThrow('NEXT_REDIRECT:/dashboard');

    expect(query('SELECT name, email FROM "user"')).toEqual([{ name: email, email }]);
    const account = get<{ password: string }>('SELECT password FROM account');
    expect(account?.password).toBeTruthy();
    expect(account?.password).not.toContain(password);
  });

  test('rejects an email that is already registered', async () => {
    await auth.api.signUpEmail({ body: { name: email, email, password } });
    expect(await signUpAction({}, formData({ email, password }))).toEqual({
      error: 'An account with this email already exists.',
      email,
    });
  });

  test('rethrows unexpected errors', async () => {
    vi.spyOn(auth.api, 'signUpEmail').mockRejectedValue(new Error('db down'));
    await expect(signUpAction({}, formData({ email, password }))).rejects.toThrow('db down');
  });
});

describe('signInAction', () => {
  beforeEach(async () => {
    await auth.api.signUpEmail({ body: { name: email, email, password } });
  });

  test('starts a session and opens the dashboard', async () => {
    const before = countSessions();
    await expect(signInAction({}, formData({ email, password }))).rejects.toThrow(
      'NEXT_REDIRECT:/dashboard',
    );
    expect(countSessions()).toBe(before + 1);
  });

  test('gives the same error for a wrong password and an unknown email', async () => {
    const error = 'Invalid email or password.';
    const unknown = 'nobody@example.com';
    expect(await signInAction({}, formData({ email, password: 'wrong-password' }))).toEqual({
      error,
      email,
    });
    expect(await signInAction({}, formData({ email: unknown, password }))).toEqual({
      error,
      email: unknown,
    });
  });

  test('rethrows unexpected errors', async () => {
    vi.spyOn(auth.api, 'signInEmail').mockRejectedValue(new Error('db down'));
    await expect(signInAction({}, formData({ email, password }))).rejects.toThrow('db down');
  });
});

test('signOutAction ends the session and opens the landing page', async () => {
  const signUp = await auth.api.signUpEmail({
    body: { name: email, email, password },
    returnHeaders: true,
  });
  vi.mocked(headers).mockResolvedValue(cookieHeaders(signUp.headers) as never);
  expect(countSessions()).toBe(1);

  await expect(signOutAction()).rejects.toThrow(/^NEXT_REDIRECT:\/$/);
  expect(countSessions()).toBe(0);
});
