import { run } from '@/lib/db';

export function insertUser(id: string): void {
  const now = new Date().toISOString();
  run(
    `INSERT INTO "user" ("id", "name", "email", "createdAt", "updatedAt") VALUES (?, ?, ?, ?, ?)`,
    [id, id, `${id}@example.com`, now, now],
  );
}

/** Deletes all users; sessions, accounts and notes cascade. */
export function clearDb(): void {
  run(`DELETE FROM "user"`);
}

export function formData(fields: Record<string, string>): FormData {
  const data = new FormData();
  for (const [name, value] of Object.entries(fields)) data.set(name, value);
  return data;
}

/** Turns a response's Set-Cookie headers into request headers. */
export function cookieHeaders(response: Headers): Headers {
  const cookie = response
    .getSetCookie()
    .map((value) => value.split(';')[0])
    .join('; ');
  return new Headers({ cookie });
}
