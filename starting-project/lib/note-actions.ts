"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireUser } from "./auth";
import { createNote } from "./notes";

export type NoteFormState = {
  error?: string;
  title?: string;
};

const MAX_CONTENT_BYTES = 500_000;

const tiptapDocSchema = z.looseObject({ type: z.literal("doc") });

const noteInputSchema = z.object({
  title: z.string().trim().max(200, "Title must be 200 characters or fewer."),
  contentJson: z
    .string()
    .max(MAX_CONTENT_BYTES, "Note content is too large.")
    .transform((value, ctx) => {
      try {
        const doc = tiptapDocSchema.parse(JSON.parse(value));
        return JSON.stringify(doc);
      } catch {
        ctx.addIssue({ code: "custom", message: "Note content is invalid." });
        return z.NEVER;
      }
    }),
});

export async function createNoteAction(
  _prevState: NoteFormState,
  formData: FormData,
): Promise<NoteFormState> {
  const user = await requireUser();

  const title = String(formData.get("title") ?? "");
  const result = noteInputSchema.safeParse({
    title,
    contentJson: formData.get("contentJson"),
  });

  if (!result.success) {
    return { error: result.error.issues[0]?.message, title };
  }

  const note = await createNote(user.id, result.data);

  revalidatePath("/dashboard");
  redirect(`/notes/${note.id}`);
}
