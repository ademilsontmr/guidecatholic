export interface CatholicFeastDateArticleContent {
  sortOrder: number;
  slug: string;
  name: string;
  shortName: string;
  dateLabel: string;
  month: number | null;
  day: number | null;
  isMoveable: boolean;
  rank: string;
  holyDayUS: boolean;
  liturgicalColor: string;
  season: string;
  title: string;
  metaDescription: string;
  excerpt: string;
  readTime: string;
  titleHook: string;
  directAnswer: string;
  intro: string;
  scriptureAndTradition: string;
  biblicalRoots: string;
  theologicalMeaning: string;
  liturgicalCelebration: string;
  traditionsAndDevotions: string;
  howToCelebrate: string;
  holyDayAndMassObligation: string;
  whyItMatters: string;
  highlights: string[];
  faqs: { question: string; answer: string }[];
}

/**
 * Feast-date pages that duplicated a fuller guide now 301 to it (public/_redirects,
 * scripts/blog-redirect-aliases.mjs). Links to them go straight to the guide.
 */
export const FEAST_DATE_REDIRECTS: Record<string, string> = {
  "advent-first-sunday": "/blog/advent/",
  "all-saints": "/blog/all-saints-day/",
  "all-souls": "/blog/all-souls-day/",
  "all-souls-indulgences": "/blog/all-souls-day/",
  "immaculate-conception": "/blog/immaculate-conception/",
  "our-lady-of-guadalupe": "/blog/our-lady-of-guadalupe/",
  "christmas": "/blog/catholic-christmas/",
  "ash-wednesday": "/blog/ash-wednesday/",
  "palm-sunday": "/blog/palm-sunday-catholic-guide/",
  "holy-week-palm-branches": "/blog/palm-sunday-catholic-guide/",
  "holy-week-overview": "/blog/what-is-holy-week-catholic/",
  "easter-triduum": "/blog/what-is-holy-week-catholic/",
  "holy-thursday": "/blog/what-is-holy-week-catholic/",
  "good-friday": "/blog/good-friday-prayers/",
  "good-friday-veneration": "/blog/good-friday-prayers/",
  "holy-saturday-easter-vigil": "/blog/easter-vigil/",
  "easter-vigil-readings": "/blog/easter-vigil/",
  "easter-octave": "/blog/catholic-easter/",
  "st-joseph": "/blog/solemnity-of-saint-joseph/",
  "easter-sunday": "/blog/catholic-easter/",
  "pentecost": "/blog/pentecost-sunday/",
  "corpus-christi": "/blog/corpus-christi-usa/",
  "christ-the-king": "/blog/christ-the-king-sunday-2026-usa/",
  "archangels": "/blog/feast-of-archangels-michaelmas-september-29-2026-guide/",
};

export function isRedirectedFeastDate(slugOrBlogSlug: string): boolean {
  return slugOrBlogSlug.replace(/^catholic-feast-days\//, "") in FEAST_DATE_REDIRECTS;
}

export function catholicFeastDatePath(slug: string): string {
  return FEAST_DATE_REDIRECTS[slug] ?? `/blog/catholic-feast-days/${slug}/`;
}

export function catholicFeastDateBlogSlug(slug: string): string {
  return `catholic-feast-days/${slug}`;
}
