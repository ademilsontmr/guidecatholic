/**
 * Saint of the day data: a small index for the calendar and the previous/next links, and each
 * month's full biographies, loaded on demand so a day page only pulls the month it needs.
 */
import indexData from "@/data/saintOfDay/index.json";
import type { SaintOfDayArticleContent } from "@/lib/saintOfDaySlugs";

export interface SaintOfDayIndexEntry {
  dateSlug: string;
  month: number;
  day: number;
  name: string;
  /** First patronage, shown in the calendar. */
  patron: string;
}

/** January 1 to December 31. */
export const SAINT_OF_DAY_INDEX: SaintOfDayIndexEntry[] = indexData;

const monthLoaders = import.meta.glob<{ default: SaintOfDayArticleContent[] }>("../data/saintOfDay/months/*.json");

export async function loadSaintMonth(month: number): Promise<SaintOfDayArticleContent[]> {
  const load = monthLoaders[`../data/saintOfDay/months/${String(month).padStart(2, "0")}.json`];
  return load ? (await load()).default : [];
}
