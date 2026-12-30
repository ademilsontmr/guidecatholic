/**
 * Loads the text of one guide for LiturgicalFeastGuidePage, so a page only downloads its own guide.
 *
 * To add a guide, create src/data/faithGuides/<slug>.ts (or rosaryGuides/ for rosary articles) with a
 * default export. The file name must be the slug, with "/" written as "-". A saint of the day that was rewritten has its
 * guide in saintOfDay/guides/<month>-<day>.ts, and it takes the place of the text in saintOfDay/months.
 */
import type { LiturgicalFeastGuide } from "@/data/liturgicalFeastGuides";

export interface LoadedGuide {
  guide: LiturgicalFeastGuide;
  /** Rosary articles also link to the /rosary/ hub. */
  isRosary: boolean;
}

type GuideModule = { default: LiturgicalFeastGuide };
const faithFiles = import.meta.glob<GuideModule>("../data/faithGuides/*.ts");
const rosaryFiles = import.meta.glob<GuideModule>("../data/rosaryGuides/*.ts");

const SAINTS = "saint-of-the-day/";
const saintFiles = import.meta.glob<GuideModule>("../data/saintOfDay/guides/*.ts");
const saintFile = (dateSlug: string) => saintFiles[`../data/saintOfDay/guides/${dateSlug}.ts`];
export const hasSaintGuide = (dateSlug: string) => !!saintFile(dateSlug);

export async function loadFeastGuide(slug: string): Promise<LoadedGuide | undefined> {
  const saint = slug.startsWith(SAINTS) && saintFile(slug.slice(SAINTS.length));
  if (saint) return { guide: (await saint()).default, isRosary: false };

  const file = `${slug.replace(/\//g, "-")}.ts`;

  const rosary = rosaryFiles[`../data/rosaryGuides/${file}`];
  if (rosary) return { guide: (await rosary()).default, isRosary: true };

  const faith = faithFiles[`../data/faithGuides/${file}`];
  if (faith) return { guide: (await faith()).default, isRosary: false };

  if (slug.startsWith("st-michaels-lent-novena-day-")) {
    const { loadMichaelLentDayGuide } = await import("@/data/stMichaelsLentDays");
    const guide = await loadMichaelLentDayGuide(slug);
    return guide && { guide, isRosary: false };
  }

  // The older guides share two files.
  const [feasts, christmas] = await Promise.all([
    import("@/data/liturgicalFeastGuides"),
    import("@/data/christmasMomentGuides"),
  ]);
  const guide = feasts.liturgicalFeastGuideBySlug(slug) ?? christmas.christmasMomentGuideBySlug(slug);
  return guide && { guide, isRosary: false };
}
