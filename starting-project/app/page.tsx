import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Welcome',
};

const buttonBase =
  'inline-flex h-12 cursor-pointer items-center justify-center rounded-lg border px-8 text-base font-medium text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';

export default function Home() {
  return (
    <main className='flex min-h-dvh flex-col items-center justify-center bg-[#0a0a0a] px-6 pt-[12vh] text-center font-sans text-neutral-50'>
      <h1 className='text-4xl font-bold tracking-tight text-neutral-50 sm:text-6xl md:text-7xl'>
        Welcome to Notes
      </h1>
      <p className='mt-6 max-w-[600px] text-lg text-[#a0a0a0] sm:text-xl'>
        A simple note-taking app with rich text editing and public sharing.
      </p>

      <nav
        aria-label='Get started'
        className='mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row'
      >
        <Link
          href={{ pathname: '/authenticate', query: { mode: 'signin' } }}
          className={`${buttonBase} border-transparent bg-black hover:bg-neutral-900`}
        >
          Log in
        </Link>
        <Link
          href={{ pathname: '/authenticate', query: { mode: 'signup' } }}
          className={`${buttonBase} border-neutral-500 bg-neutral-800 hover:bg-neutral-700`}
        >
          Sign up
        </Link>
      </nav>
    </main>
  );
}
