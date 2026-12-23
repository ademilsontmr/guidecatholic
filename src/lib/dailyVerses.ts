/**
 * Verse of the day: a list with the verse of all 366 days, and each month's reflections, prayers and
 * questions, loaded on demand so a page only downloads the month it needs.
 */
import type { FAQItem } from "@/components/blog/BlogFAQ";
import listData from "@/data/dailyVerses/index.json";
import { chapterUrl } from "@/data/catholicVerses";
import { verseMonth } from "@/lib/dailyVersePaths";

export interface DailyVerse {
  /** "december-24" */
  slug: string;
  ref: string;
  text: string;
  theme: string;
  /** Douay-Rheims verses carry their chapter link, because that Bible numbers most psalms one lower. */
  chapter?: string;
}

export interface DailyVerseCopy {
  reflection: string;
  prayer: string;
  /** Where the verse sits in its chapter and book, written for this day alone. */
  context: string;
  faqs: FAQItem[];
}

/** January 1 to December 31, with February 29. */
export const DAILY_VERSES: DailyVerse[] = listData;

const bySlug = new Map(DAILY_VERSES.map((verse) => [verse.slug, verse]));

export function dailyVerse(slug: string): DailyVerse | undefined {
  return bySlug.get(slug);
}

export function verseChapterUrl(verse: DailyVerse): string {
  return verse.chapter ? `https://catholicbibleonline.com/bible/${verse.chapter}/` : chapterUrl(verse.ref);
}

/**
 * The year shown on each page. The set runs from September 29 to September 28: move this one year
 * forward when the set starts again (and review the texts that name the year).
 */
const SET_START_YEAR = 2026;

export function verseDate(slug: string): Date {
  const month = verseMonth(slug);
  const day = Number(slug.split("-")[1]);
  if (slug === "february-29") {
    let year = SET_START_YEAR + 1;
    while (new Date(year, 1, 29).getMonth() !== 1) year += 1;
    return new Date(year, 1, 29);
  }
  const startsSet = month > 9 || (month === 9 && day >= 29);
  return new Date(startsSet ? SET_START_YEAR : SET_START_YEAR + 1, month - 1, day);
}

type MonthTexts = Record<string, DailyVerseCopy>;
const monthLoaders = import.meta.glob<{ default: MonthTexts }>("../data/dailyVerses/months/*.json");

export async function loadVerseMonth(month: number): Promise<MonthTexts> {
  return (await monthLoaders[`../data/dailyVerses/months/${String(month).padStart(2, "0")}.json`]()).default;
}
