import { cache } from "react";
import { requireUser } from "./auth";
import { getNoteById } from "./notes";

/** Current user's note by id (or null). Deduped per request across metadata + page. */
export const getOwnNote = cache(async (id: string) => {
  const user = await requireUser();
  return getNoteById(user.id, id);
});
