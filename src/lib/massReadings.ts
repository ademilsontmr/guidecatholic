/**
 * Daily Mass readings: U.S. Lectionary citations for the liturgical year that begins on
 * the First Sunday of Advent 2026 (Sundays Year B, weekdays Year I), with the
 * public-domain Douay-Rheims text and Guide Catholic's own reflections.
 *
 * The small index (one row per day) is bundled with the pages; each month's full text
 * and reflections load on demand so a day page only pulls the month it needs.
 */
import indexData from "@/data/massReadings/index.json";

import { MASS_READINGS_PATH } from "@/lib/massReadingsPaths";

export { MASS_READINGS_PATH, slugForIso, dayPath, localIsoToday, todayMassReadingsPath } from "@/lib/massReadingsPaths";
export const SITE = "https://guidecatholic.com";

export interface MassReadingsIndexEntry {
  slug: string;
  date: string;
  title: string;
  season: string;
  rank: string;
  color: string;
  refs: string[];
}

export interface Verse {
  v: string;
  t: string;
}

export interface Reading {
  key: "first" | "psalm" | "second" | "gospel";
  label: string;
  citation: string;
  note?: string;
  response?: string;
  segments: Verse[][];
  chapters: { label: string; url: string }[];
}

export interface MassReadingsDay {
  slug: string;
  date: string;
  season: string;
  rank: string;
  title: string;
  liturgicalDay: string;
  color: string;
  cycle?: string;
  saint?: { name: string; url: string };
  readings: Reading[];
  alternatives?: string[];
}

export interface MassReflection {
  summary: string;
  reflection: string[];
  prayer: string;
}

export const MASS_READINGS_INDEX = indexData as MassReadingsIndexEntry[];

const BY_SLUG = new Map(MASS_READINGS_INDEX.map((d, i) => [d.slug, i]));

export function indexOfSlug(slug: string): number {
  return BY_SLUG.get(slug) ?? -1;
}

export const FIRST_DAY = MASS_READINGS_INDEX[0];
export const LAST_DAY = MASS_READINGS_INDEX[MASS_READINGS_INDEX.length - 1];

/** Format in UTC so the prerendered HTML and the browser agree. */
export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { ...opts, timeZone: "UTC" });
}

export const longDate = (iso: string) =>
  formatDate(iso, { weekday: "long", month: "long", day: "numeric", year: "numeric" });
export const mediumDate = (iso: string) => formatDate(iso, { month: "long", day: "numeric", year: "numeric" });
export const shortDate = (iso: string) => formatDate(iso, { month: "short", day: "numeric" });
export const weekdayOf = (iso: string) => formatDate(iso, { weekday: "long" });

/** The Sunday-to-Saturday week that holds this day, limited to the covered year. */
export function weekOf(slug: string): MassReadingsIndexEntry[] {
  const i = indexOfSlug(slug);
  if (i < 0) return [];
  const dow = new Date(`${MASS_READINGS_INDEX[i].date}T12:00:00Z`).getUTCDay();
  const start = Math.max(0, i - dow);
  return MASS_READINGS_INDEX.slice(start, start + 7);
}

export const COLOR_DOT: Record<string, string> = {
  Green: "bg-green-600",
  White: "bg-white border border-border",
  Violet: "bg-purple-700",
  Red: "bg-red-600",
  Rose: "bg-pink-400",
  "White or Violet": "bg-gradient-to-r from-white from-50% to-purple-700 to-50% border border-border",
};

export const COLOR_MEANING: Record<string, string> = {
  Green: "the color of hope and growth used through Ordinary Time",
  White: "the color of joy and light used for feasts of the Lord, of Mary, of saints who were not martyrs, and for Christmas and Easter",
  Violet: "the color of penance and preparation used in Advent and Lent",
  Red: "the color of the Holy Spirit and of the martyrs' blood",
  Rose: "the color of joy breaking through a penitential season, worn on Gaudete and Laetare Sundays",
  "White or Violet": "the two colors the U.S. calendar allows on this Day of Prayer",
};

const readingLoaders = import.meta.glob<{ default: MassReadingsDay[] }>("../data/massReadings/readings/*.json");
const reflectionLoaders = import.meta.glob<{ default: Record<string, MassReflection> }>(
  "../data/massReadings/reflections/*.json"
);

/** Month data (readings + reflections) for a YYYY-MM key. */
export async function loadMonth(month: string): Promise<{
  days: MassReadingsDay[];
  reflections: Record<string, MassReflection>;
}> {
  const r = readingLoaders[`../data/massReadings/readings/${month}.json`];
  const x = reflectionLoaders[`../data/massReadings/reflections/${month}.json`];
  const [days, reflections] = await Promise.all([
    r ? r().then((m) => m.default) : Promise.resolve([] as MassReadingsDay[]),
    x ? x().then((m) => m.default) : Promise.resolve({} as Record<string, MassReflection>),
  ]);
  return { days, reflections };
}
