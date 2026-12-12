'use client';

import { useState } from 'react';
import { CopyLink } from './CopyLink';

type ShareToggleProps = {
  defaultChecked: boolean;
  /** Absolute public URL if the note is currently shared. */
  publicUrl?: string | null;
};

export function ShareToggle({ defaultChecked, publicUrl }: ShareToggleProps) {
  // Controlled so React's post-action form reset doesn't flip it back.
  const [checked, setChecked] = useState(defaultChecked);

  let hint: string;
  if (checked)
    hint = publicUrl
      ? 'Anyone with the link can view this note.'
      : 'A public link is generated when you save.';
  else
    hint = publicUrl
      ? 'The current link will stop working after you save.'
      : 'Only you can see this note.';

  return (
    <fieldset className='flex flex-col gap-3 rounded-md border border-neutral-200 p-4 dark:border-neutral-800'>
      <legend className='px-1 text-sm font-medium'>Sharing</legend>
      <label className='flex items-center gap-2 text-sm'>
        <input
          type='checkbox'
          name='isPublic'
          checked={checked}
          onChange={(event) => setChecked(event.currentTarget.checked)}
          aria-describedby='share-hint'
          className='size-4 accent-neutral-900 dark:accent-neutral-100'
        />
        Share publicly (read-only)
      </label>
      <p id='share-hint' className='text-sm text-neutral-500 dark:text-neutral-400'>
        {hint}
      </p>
      {checked && publicUrl && <CopyLink url={publicUrl} />}
    </fieldset>
  );
}
