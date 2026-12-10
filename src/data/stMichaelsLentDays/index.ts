import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";
import { buildMichaelLentDays, michaelLentDaySlug } from "./build";
import { DAYS_01_12 } from "./days-01-12";
import { DAYS_13_24 } from "./days-13-24";
import { DAYS_25_35 } from "./days-25-35";
import { DAYS_36_46 } from "./days-36-46";

const ALL_DAYS = [...DAYS_01_12, ...DAYS_13_24, ...DAYS_25_35, ...DAYS_36_46];

export const ST_MICHAELS_LENT_DAY_GUIDES: LiturgicalFeastGuide[] = buildMichaelLentDays(ALL_DAYS);

export const ST_MICHAELS_LENT_DAY_SLUGS: string[] = ALL_DAYS.map((d) => michaelLentDaySlug(d.day, d.date));
