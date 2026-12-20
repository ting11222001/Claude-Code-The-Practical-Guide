import { z } from 'zod';

type NoteFormValues = { title: string; isPublic: boolean };

type ParsedNoteForm =
  | { success: true; data: NoteFormValues & { contentJson: string }; values: NoteFormValues }
  | { success: false; error?: string; values: NoteFormValues };

const MAX_CONTENT_LENGTH = 500_000;

const tiptapDocSchema = z.looseObject({ type: z.literal('doc') });

const noteInputSchema = z.object({
  title: z.string().trim().max(200, 'Title must be 200 characters or fewer.'),
  contentJson: z
    .string()
    .max(MAX_CONTENT_LENGTH, 'Note content is too large.')
    .transform((value, ctx) => {
      try {
        const doc = tiptapDocSchema.parse(JSON.parse(value));
        return JSON.stringify(doc);
      } catch {
        ctx.addIssue({ code: 'custom', message: 'Note content is invalid.' });
        return z.NEVER;
      }
    }),
  isPublic: z.boolean(),
});

export const noteIdSchema = z.string().min(1).max(100);

/** Validates a submitted note form. `values` holds the raw input for refilling the form. */
export function parseNoteForm(formData: FormData): ParsedNoteForm {
  const values = {
    title: String(formData.get('title') ?? ''),
    isPublic: formData.get('isPublic') === 'on',
  };
  const result = noteInputSchema.safeParse({ ...values, contentJson: formData.get('contentJson') });

  return result.success
    ? { success: true, data: result.data, values }
    : { success: false, error: result.error.issues[0]?.message, values };
}
