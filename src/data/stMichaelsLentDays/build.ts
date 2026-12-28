import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

/**
 * One day of St. Michael's Lent (August 15 – September 29). Every field below is
 * written for that day alone; buildMichaelLentDay adds the shared frame (how to pray,
 * where the day falls, links to the neighbouring days).
 *
 * Rich text: [[/blog/...|label]] for internal links, {{https://...|label}} for external.
 * FAQ answers are plain text.
 */
export interface MichaelLentDay {
  day: number;
  /** ISO date in the year the text is about, e.g. "2026-08-31". */
  date: string;
  /** The day in the General Roman Calendar (U.S.) in that year, e.g. "St. Bernard, abbot and Doctor (memorial)". */
  observance: string;
  /** Short theme of the day, e.g. "Gratitude against self-pity". */
  theme: string;
  /** Text after "Day N of St. Michael's Lent (Month D, YYYY): " in the <title>. */
  titleTail: string;
  /** Meta description, at most ~160 characters. */
  description: string;
  lede: string;
  /** Two or three sentences answering "what is today about". Rich text. */
  answer: string;
  /** Scripture for the day: label and the Catholic Bible Online path, e.g. { ref: "Daniel 10:12–14", path: "daniel/10" }. */
  scripture: { ref: string; path: string; why: string };
  /** 3–4 paragraphs of reflection on the theme. Rich text. */
  reflection: string[];
  saintHeading: string;
  /** 2–3 paragraphs on the saint, feast or Sunday of the day and how it meets the theme. Rich text. */
  saint: string[];
  angelsHeading: string;
  /** 1–2 paragraphs of Church teaching on the angels or St. Michael tied to the theme. Rich text. */
  angels: string[];
  intention: string;
  penance: string;
  /** 3–4 examen questions. */
  examen: string[];
  prayer: string;
  /** 3 day-specific FAQs, plain text. */
  faqs: { question: string; answer: string }[];
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function parts(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return { y, m, d, date: new Date(Date.UTC(y, m - 1, d)) };
}

export function longDate(iso: string): string {
  const { m, d, y } = parts(iso);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

export function weekday(iso: string): string {
  return WEEKDAYS[parts(iso).date.getUTCDay()];
}

function weekdayNextYear(iso: string): string {
  const { y, m, d } = parts(iso);
  return WEEKDAYS[new Date(Date.UTC(y + 1, m - 1, d)).getUTCDay()];
}

export function michaelLentDaySlug(day: number, iso: string): string {
  const { m, d } = parts(iso);
  return `st-michaels-lent-novena-day-${day}-${MONTHS[m - 1].toLowerCase()}-${d}`;
}

const CBO_BIBLE = "https://catholicbibleonline.com/bible/";
const CBO_DAY = (n: number) => `https://catholicbibleonline.com/novenas/st-michaels-lent-novena/day-${n}/`;

export function buildMichaelLentDay(d: MichaelLentDay, prev?: MichaelLentDay, next?: MichaelLentDay): LiturgicalFeastGuide {
  const slug = michaelLentDaySlug(d.day, d.date);
  const when = longDate(d.date);
  const { y: year } = parts(d.date);
  const shortWhen = when.replace(`, ${year}`, "");
  const wd = weekday(d.date);
  const left = 46 - d.day;
  const cboDay = `{{${CBO_DAY(d.day)}|Day ${d.day} on Catholic Bible Online}}`;
  const scripture = `{{${CBO_BIBLE}${d.scripture.path}/|${d.scripture.ref}}}`;

  return {
    slug,
    title: `Day ${d.day} of St. Michael's Lent (${when}): ${d.titleTail}`,
    h1: `Day ${d.day} of St. Michael's Lent: ${d.theme}`,
    description: d.description,
    keywords: `st michael's lent day ${d.day}, st michaels lent novena day ${d.day}, st michael lent ${shortWhen.toLowerCase()}, ${d.theme.toLowerCase()}`,
    readTime: "9 min",
    datePublished: "2026-08-14",
    dateModified: "2026-12-10",
    crumb: `Day ${d.day}`,
    category: "Prayers & Devotions",
    lede: d.lede,
    answer: d.answer,
    facts: [
      { label: "Day", value: `${d.day} of 46` },
      { label: "Date", value: `${wd}, ${when}` },
      { label: "In the calendar", value: d.observance },
      { label: "Michaelmas", value: left === 0 ? "Today, September 29" : `${left} day${left === 1 ? "" : "s"} away (September 29)` },
    ],
    timelineHeading: "Where today sits in the 46 days",
    timeline: [
      { when: "Aug 15", what: "Day 1: the Assumption. St. Michael's Lent begins." },
      { when: shortWhen, what: `Day ${d.day}: ${d.theme}.` },
      { when: "Sep 14", what: "Day 31: the Exaltation of the Holy Cross, near the day St. Francis received the stigmata on La Verna in 1224." },
      { when: "Sep 29", what: "Day 46: Saints Michael, Gabriel and Raphael, Archangels." },
    ].filter((t, i, all) => all.findIndex((x) => x.when === t.when) === i),
    sections: [
      {
        id: "today",
        heading: `Day ${d.day}: ${d.theme}`,
        paragraphs: d.reflection,
        callout: { label: `Scripture for Day ${d.day}: ${d.scripture.ref}`, text: `Read ${scripture} slowly before you pray. ${d.scripture.why}` },
      },
      { id: "saint", heading: d.saintHeading, paragraphs: d.saint },
      { id: "angels", heading: d.angelsHeading, paragraphs: d.angels },
      {
        id: "practice",
        heading: `Intention, penance and examen for Day ${d.day}`,
        paragraphs: [`Intention: ${d.intention}`, `Penance: ${d.penance}`, "Before you sleep, ask yourself:"],
        list: d.examen,
      },
      {
        id: "how",
        heading: `How to pray Day ${d.day}`,
        list: [
          "Begin with the Sign of the Cross and a moment of silence before God.",
          `Read ${scripture}.`,
          `Pray the [[/blog/saint-michael-prayer/|Prayer to St. Michael]] and the day's prayers; ${cboDay} has the full text for today.`,
          `Name today's intention: ${d.intention.replace(/\.$/, "")}.`,
          "Offer the penance you chose for the 46 days, and today's small one with it.",
          "End with the prayer below, an Our Father, a Hail Mary and a Glory Be.",
        ],
        callout: {
          label: "Missed a day?",
          text: "Pick up today; you do not have to start over. St. Michael's Lent is a season of prayer and penance, not a contract. The [[/blog/st-michaels-lent-46-day-novena/|46-day calendar]] shows every day and what to do about the ones you missed.",
        },
      },
      {
        id: "calendar",
        heading: `Day ${d.day} in the calendar`,
        paragraphs: [
          "St. Michael's Lent always runs from August 15 to September 29, so each day keeps its date every year; only the weekday moves.",
        ],
        table: {
          caption: `Day ${d.day} of St. Michael's Lent`,
          headers: ["Day", "Date", `Weekday in ${year}`, `Weekday in ${year + 1}`, "Days to Michaelmas"],
          rows: [[String(d.day), shortWhen, wd, weekdayNextYear(d.date), String(left)]],
        },
      },
    ],
    prayerHeading: `A prayer for Day ${d.day}`,
    prayer: d.prayer,
    related: [
      ...(prev ? [{ href: `/blog/${michaelLentDaySlug(prev.day, prev.date)}/`, label: `Day ${prev.day}: ${prev.theme}` }] : []),
      ...(next ? [{ href: `/blog/${michaelLentDaySlug(next.day, next.date)}/`, label: `Day ${next.day}: ${next.theme}` }] : []),
      { href: "/blog/st-michaels-lent-46-day-novena/", label: "St. Michael's Lent: the 46-day calendar" },
      { href: "/blog/st-michaels-lent-novena-how-to-pray/", label: "What to pray each day of St. Michael's Lent" },
      { href: "/blog/st-michael-lent-guide/", label: "The origins: St. Francis at La Verna" },
      { href: "/blog/saint-michael-prayer/", label: "Prayer to St. Michael the Archangel" },
    ],
    faqs: [
      ...d.faqs,
      {
        question: `Can I start St. Michael's Lent on Day ${d.day}?`,
        answer: `Yes. Begin with Day ${d.day} and keep going to September 29. You can add the missed days at the end or simply pray the days that remain; the point is the prayer, not the count.`,
      },
    ],
  };
}

export function buildMichaelLentDays(days: MichaelLentDay[]): LiturgicalFeastGuide[] {
  const sorted = [...days].sort((a, b) => a.day - b.day);
  return sorted.map((d, i) => buildMichaelLentDay(d, sorted[i - 1], sorted[i + 1]));
}
