import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { NoteRenderer } from "@/components/NoteRenderer";
import { requireUser } from "@/lib/auth";
import { formatNoteDate } from "@/lib/format-date";
import { getNoteById } from "@/lib/notes";

type NotePageProps = {
  params: Promise<{ id: string }>;
};

/** Auth-scoped note lookup, deduped between generateMetadata and the page. */
const getOwnNote = cache(async (id: string) => {
  const user = await requireUser();
  return getNoteById(user.id, id);
});

export async function generateMetadata({
  params,
}: NotePageProps): Promise<Metadata> {
  const note = await getOwnNote((await params).id);
  return { title: note?.title ?? "Note not found" };
}

export default async function NotePage({ params }: NotePageProps) {
  const note = await getOwnNote((await params).id);
  if (!note) notFound();

  const updated = formatNoteDate(note.updatedAt);

  return (
    <main className="mx-auto max-w-3xl p-6">
      <Link
        href="/dashboard"
        className="rounded-sm text-sm text-neutral-600 hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 dark:focus-visible:outline-neutral-100"
      >
        ← Back to dashboard
      </Link>

      <article className="mt-4">
        <header className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h1 className="text-3xl font-semibold tracking-tight">{note.title}</h1>
          {note.isPublic && (
            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300">
              Public
            </span>
          )}
        </header>
        <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
          Updated <time dateTime={updated.iso}>{updated.label}</time>
        </p>

        <div className="mt-6 rounded-lg border border-neutral-200 bg-white p-6 shadow-xs dark:border-neutral-800 dark:bg-neutral-900">
          <NoteRenderer contentJson={note.contentJson} />
        </div>
      </article>
    </main>
  );
}
