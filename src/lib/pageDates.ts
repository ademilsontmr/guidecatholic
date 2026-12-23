import { ARTICLE_DATES, ARTICLE_UPDATED } from "@/data/articleDates";
import type { SeriesDates } from "@/data/seriesDates";

export interface PageDates {
  /** ISO day the page first went live. */
  published: string;
  /** ISO day of its last real update; missing when it was never updated. */
  updated?: string;
}

/** Dates of an article, by its path ("/blog/<slug>/"). */
export function datesForPath(pathname: string): PageDates | undefined {
  const key = pathname.match(/^\/blog\/(.+?)\/?$/)?.[1] ?? "";
  const published = ARTICLE_DATES[key];
  return published ? { published, updated: ARTICLE_UPDATED[key] } : undefined;
}

/** Dates of one page in a series (popes, saints of the day, feast days). */
export function datesInSeries(series: SeriesDates, slug: string): PageDates {
  return { published: series.publishedBySlug[slug] ?? series.published, updated: series.updated[slug] };
}
