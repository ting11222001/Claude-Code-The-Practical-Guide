import { headers } from 'next/headers';
import { expect, test, vi } from 'vitest';
import { getPublicNoteUrl } from './public-url';

test.each<[string, Record<string, string>, string]>([
  ['no headers', {}, 'http://localhost:3000/p/abc'],
  ['localhost', { host: 'localhost:4000' }, 'http://localhost:4000/p/abc'],
  ['a real host', { host: 'notes.example' }, 'https://notes.example/p/abc'],
  [
    'proxy headers',
    { host: 'internal', 'x-forwarded-host': 'notes.example', 'x-forwarded-proto': 'http' },
    'http://notes.example/p/abc',
  ],
])('builds the URL from %s', async (_name, requestHeaders, url) => {
  vi.mocked(headers).mockResolvedValue(new Headers(requestHeaders) as never);
  expect(await getPublicNoteUrl('abc')).toBe(url);
});

test('encodes the slug', async () => {
  expect(await getPublicNoteUrl('a/b?c')).toBe('http://localhost:3000/p/a%2Fb%3Fc');
});
