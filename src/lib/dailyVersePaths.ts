/** Verse-of-the-day URLs have no year ("/daily-verses/december-24/"), so each page is updated and kept every year. */
const MONTHS = [
  "january", "february", "march", "april", "may", "june",
  "july", "august", "september", "october", "november", "december",
];

/** Dec 24 of any year -> "december-24" */
export function verseSlugForDate(date: Date): string {
  return `${MONTHS[date.getMonth()]}-${date.getDate()}`;
}

/** "2026-12-24" -> "december-24" */
export function verseSlugForIso(iso: string): string {
  const [, month, day] = iso.split("-").map(Number);
  return `${MONTHS[month - 1]}-${day}`;
}

/** "december-24" -> 12 */
export function verseMonth(slug: string): number {
  return MONTHS.indexOf(slug.split("-")[0]) + 1;
}

export function versePath(slug: string): string {
  return `/daily-verses/${slug}/`;
}

/** The new path for an old dated URL ("2026-12-24"), if that is what this is. */
export function redirectForDatedSlug(slug: string): string | undefined {
  return /^\d{4}-(0[1-9]|1[0-2])-\d{2}$/.test(slug) ? versePath(verseSlugForIso(slug)) : undefined;
}
