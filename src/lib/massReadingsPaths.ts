/** Date-only helpers for the daily Mass readings URLs (no data, safe to import in the Navbar). */
export const MASS_READINGS_PATH = "/daily-mass-readings/";

const MONTHS = [
  "january", "february", "march", "april", "may", "june",
  "july", "august", "september", "october", "november", "december",
];

/** 2026-11-30 -> november-30-2026 */
export function slugForIso(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]}-${d}-${y}`;
}

export function dayPath(slug: string): string {
  return `${MASS_READINGS_PATH}${slug}/`;
}

/** Local calendar date of the reader, as YYYY-MM-DD. */
export function localIsoToday(now = new Date()): string {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

/** Today's page while it is inside the covered liturgical year, otherwise the hub. */
export function todayMassReadingsPath(now = new Date()): string {
  const iso = localIsoToday(now);
  if (iso < "2026-11-29" || iso > "2027-11-27") return MASS_READINGS_PATH;
  return dayPath(slugForIso(iso));
}
