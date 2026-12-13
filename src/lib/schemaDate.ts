/**
 * Structured data wants a full ISO 8601 date-time with a time zone.
 * Turn a plain "YYYY-MM-DD" into noon UTC, which stays on the same calendar
 * day in every U.S. and Brazilian time zone. Anything else is returned as is.
 */
export function toSchemaDateTime(date: string): string;
export function toSchemaDateTime(date: string | undefined): string | undefined;
export function toSchemaDateTime(date: string | undefined): string | undefined {
  if (!date) return date;
  return /^\d{4}-\d{2}-\d{2}$/.test(date) ? `${date}T12:00:00+00:00` : date;
}
