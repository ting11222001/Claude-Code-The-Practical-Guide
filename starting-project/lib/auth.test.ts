import { headers } from 'next/headers';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { clearDb, cookieHeaders } from '@/test/helpers';
import { auth, getCurrentUser, requireUser } from './auth';
import { run } from './db';

const email = 'alice@example.com';

beforeEach(clearDb);

describe('signed in', () => {
  beforeEach(async () => {
    const signUp = await auth.api.signUpEmail({
      body: { name: email, email, password: 'correct-password' },
      returnHeaders: true,
    });
    vi.mocked(headers).mockResolvedValue(cookieHeaders(signUp.headers) as never);
  });

  test('both helpers return the user', async () => {
    expect(await getCurrentUser()).toMatchObject({ email });
    expect(await requireUser()).toMatchObject({ email });
  });

  test('an expired session is rejected', async () => {
    run('UPDATE session SET "expiresAt" = ?', ['2020-01-01T00:00:00.000Z']);
    expect(await getCurrentUser()).toBeNull();
  });
});

describe('signed out', () => {
  test('getCurrentUser returns null', async () => {
    expect(await getCurrentUser()).toBeNull();
  });

  test('requireUser redirects to sign-in', async () => {
    await expect(requireUser()).rejects.toThrow('NEXT_REDIRECT:/authenticate');
  });

  test('a forged session cookie is rejected', async () => {
    const cookie = 'better-auth.session_token=forged.signature';
    vi.mocked(headers).mockResolvedValue(new Headers({ cookie }) as never);
    expect(await getCurrentUser()).toBeNull();
  });
});
