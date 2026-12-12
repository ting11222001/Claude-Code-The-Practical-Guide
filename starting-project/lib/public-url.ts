import { headers } from 'next/headers';

/** Absolute URL of a public note, built from the current request's host. */
export async function getPublicNoteUrl(slug: string): Promise<string> {
  const h = await headers();
  const host = h.get('x-forwarded-host') ?? h.get('host') ?? 'localhost:3000';
  const proto = h.get('x-forwarded-proto') ?? (host.startsWith('localhost') ? 'http' : 'https');
  return `${proto}://${host}/p/${encodeURIComponent(slug)}`;
}
