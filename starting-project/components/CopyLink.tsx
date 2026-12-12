'use client';

import { useId, useState } from 'react';

type CopyLinkProps = {
  url: string;
  label?: string;
};

export function CopyLink({ url, label = 'Public link' }: CopyLinkProps) {
  const inputId = useId();
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className='flex flex-col gap-1.5'>
      <label htmlFor={inputId} className='text-sm font-medium'>
        {label}
      </label>
      <div className='flex gap-2'>
        <input
          id={inputId}
          type='url'
          readOnly
          value={url}
          onFocus={(event) => event.currentTarget.select()}
          className='min-w-0 flex-1 rounded-md border border-neutral-300 bg-neutral-50 px-3 py-1.5 font-mono text-sm text-neutral-800 outline-none focus-visible:border-neutral-900 focus-visible:ring-2 focus-visible:ring-neutral-900/20 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:focus-visible:border-neutral-100 dark:focus-visible:ring-neutral-100/20'
        />
        <button
          type='button'
          onClick={copy}
          className='rounded-md border border-neutral-300 px-3 py-1.5 text-sm font-medium transition hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:border-neutral-700 dark:hover:bg-neutral-900 dark:focus-visible:outline-neutral-100'
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
        <span role='status' className='sr-only'>
          {copied ? 'Link copied to clipboard' : ''}
        </span>
      </div>
    </div>
  );
}
