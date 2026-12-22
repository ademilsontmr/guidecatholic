import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";
import { buildMichaelLentDays, type MichaelLentDay } from "./build";

/** Each file holds a run of days, up to and including `last`. */
const DAY_FILES: { last: number; load: () => Promise<MichaelLentDay[]> }[] = [
  { last: 12, load: () => import("./days-01-12").then((m) => m.DAYS_01_12) },
  { last: 24, load: () => import("./days-13-24").then((m) => m.DAYS_13_24) },
  { last: 35, load: () => import("./days-25-35").then((m) => m.DAYS_25_35) },
  { last: 46, load: () => import("./days-36-46").then((m) => m.DAYS_36_46) },
];

/** One day's guide. Also loads the file next door when the previous or next day lives there, for their links. */
export async function loadMichaelLentDayGuide(slug: string): Promise<LiturgicalFeastGuide | undefined> {
  const day = Number(slug.match(/^st-michaels-lent-novena-day-(\d+)/)?.[1]);
  if (!day) return undefined;
  const files = DAY_FILES.filter(({ last }, i) => {
    const first = i === 0 ? 1 : DAY_FILES[i - 1].last + 1;
    return day + 1 >= first && day - 1 <= last;
  });
  const days = (await Promise.all(files.map((f) => f.load()))).flat();
  return buildMichaelLentDays(days).find((g) => g.slug === slug);
}
