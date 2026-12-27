import type { BlogPost } from "@/data/blogPosts";
import { FEAST_DATES, POPE_DATES, SAINT_DATES } from "@/data/seriesDates";
import { datesForPath, datesInSeries, type PageDates } from "@/lib/pageDates";

/** Dates of a card of the blog list, the same ones its page shows. Apart from pageDates.ts: only the list needs every series. */
export function datesForPost({ slug, date }: BlogPost): PageDates {
  const article = datesForPath(`/blog/${slug}/`);
  if (article) return article;
  const [series, day] = slug.split("/");
  if (day && series === "saint-of-the-day") return datesInSeries(SAINT_DATES, day);
  if (day && series === "catholic-feast-days") return datesInSeries(FEAST_DATES, day);
  if (slug.startsWith("pope-")) return datesInSeries(POPE_DATES, slug.slice("pope-".length));
  return { published: date };
}
