const formatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "UTC",
});

/** Parses SQLite `datetime('now')` output (UTC, no zone suffix). */
export function parseSqliteDate(value: string): Date {
  return new Date(`${value.replace(" ", "T")}Z`);
}

export function formatNoteDate(value: string): { iso: string; label: string } {
  const date = parseSqliteDate(value);
  if (Number.isNaN(date.getTime())) return { iso: value, label: value };
  return { iso: date.toISOString(), label: `${formatter.format(date)} UTC` };
}
