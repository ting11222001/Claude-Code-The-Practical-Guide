import { vi } from 'vitest';

// These Next.js APIs only work inside a request. Like the real ones, redirect/notFound throw.
vi.mock('next/navigation', () => ({
  redirect: vi.fn((url: string) => {
    throw new Error(`NEXT_REDIRECT:${url}`);
  }),
  notFound: vi.fn(() => {
    throw new Error('NEXT_NOT_FOUND');
  }),
}));

vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));

vi.mock('next/headers', () => ({ headers: vi.fn(async () => new Headers()) }));
