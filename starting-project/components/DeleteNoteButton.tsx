"use client";

import { useRef } from "react";
import { useFormStatus } from "react-dom";
import { deleteNoteAction } from "@/lib/note-actions";

type DeleteNoteButtonProps = {
  noteId: string;
  noteTitle: string;
};

const secondaryButton =
  "rounded-md border border-neutral-300 px-3 py-1.5 text-sm font-medium transition hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:border-neutral-700 dark:hover:bg-neutral-800 dark:focus-visible:outline-neutral-100";

const dangerButton =
  "rounded-md bg-red-600 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 disabled:cursor-not-allowed disabled:opacity-60";

function ConfirmDeleteButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={dangerButton}>
      {pending ? "Deleting…" : "Delete"}
    </button>
  );
}

export function DeleteNoteButton({ noteId, noteTitle }: DeleteNoteButtonProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="rounded-md border border-red-300 px-3 py-1.5 text-sm font-medium text-red-700 transition hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950/40"
      >
        Delete
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="delete-note-title"
        aria-describedby="delete-note-desc"
        className="m-auto w-full max-w-sm rounded-lg border border-neutral-200 bg-white p-6 text-neutral-900 shadow-xl backdrop:bg-black/50 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100"
      >
        <h2 id="delete-note-title" className="text-lg font-semibold">
          Delete this note?
        </h2>
        <p
          id="delete-note-desc"
          className="mt-2 text-sm text-neutral-600 dark:text-neutral-400"
        >
          “{noteTitle}” will be permanently deleted. This can’t be undone.
        </p>

        <div className="mt-6 flex justify-end gap-3">
          <form method="dialog">
            <button type="submit" autoFocus className={secondaryButton}>
              Cancel
            </button>
          </form>
          <form action={deleteNoteAction.bind(null, noteId)}>
            <ConfirmDeleteButton />
          </form>
        </div>
      </dialog>
    </>
  );
}
