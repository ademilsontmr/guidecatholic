import advent from "./yearlyGuides/advent";
import allSaintsDay from "./yearlyGuides/all-saints-day";
import allSoulsDay from "./yearlyGuides/all-souls-day";
import ashWednesday from "./yearlyGuides/ash-wednesday";
import catholicChristmasTraditions from "./yearlyGuides/catholic-christmas-traditions";
import catholicChristmas from "./yearlyGuides/catholic-christmas";
import catholicEaster from "./yearlyGuides/catholic-easter";
import catholicNewYear from "./yearlyGuides/catholic-new-year";
import corpusChristiUsa from "./yearlyGuides/corpus-christi-usa";
import immaculateConception from "./yearlyGuides/immaculate-conception";
import ourLadyOfGuadalupe from "./yearlyGuides/our-lady-of-guadalupe";
import pentecostSunday from "./yearlyGuides/pentecost-sunday";
import saintPatricksDay from "./yearlyGuides/saint-patricks-day";
import solemnityOfSaintJoseph from "./yearlyGuides/solemnity-of-saint-joseph";

export interface LiturgicalFeastFact {
  label: string;
  value: string;
}

export interface LiturgicalFeastSection {
  id: string;
  heading: string;
  paragraphs?: string[];
  list?: string[];
  table?: { caption: string; headers: string[]; rows: string[][] };
  callout?: { label: string; text: string };
  /** Optional grid of linked cards (e.g. one per apostle on a hub page). */
  cards?: { href: string; title: string; subtitle: string; text: string; image?: string }[];
}

export interface LiturgicalFeastGuide {
  slug: string;
  title: string;
  h1: string;
  description: string;
  keywords: string;
  readTime: string;
  /** ISO date; defaults to the launch date of the feast guides. */
  datePublished?: string;
  /** ISO date of the last substantial revision; shown as "Updated" and used as dateModified. */
  dateModified?: string;
  crumb: string;
  category: string;
  lede: string;
  answer: string;
  facts: LiturgicalFeastFact[];
  timeline: { when: string; what: string }[];
  sections: LiturgicalFeastSection[];
  prayer: string;
  prayerHeading?: string;
  /** Heading for the timeline block; defaults to "Key dates". */
  timelineHeading?: string;
  /** Optional figure shown after the answer box (served from /public). */
  image?: { src: string; alt: string; caption: string; width: number; height: number };
  /** Optional saint portrait shown in place of the icon banner. */
  portrait?: { src: string; alt: string; credit: string };
  related: { href: string; label: string }[];
  faqs: { question: string; answer: string }[];
}


export const LITURGICAL_FEAST_GUIDES: LiturgicalFeastGuide[] = [
  allSaintsDay,
  immaculateConception,
  ourLadyOfGuadalupe,
  catholicChristmas,
  ashWednesday,
  saintPatricksDay,
  solemnityOfSaintJoseph,
  catholicEaster,
  pentecostSunday,
  corpusChristiUsa,
  catholicChristmasTraditions,
  allSoulsDay,
  catholicNewYear,
  advent,
];

export function liturgicalFeastGuideBySlug(slug: string): LiturgicalFeastGuide | undefined {
  return LITURGICAL_FEAST_GUIDES.find((guide) => guide.slug === slug);
}
