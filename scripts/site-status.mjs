#!/usr/bin/env node
/**
 * Last step of the build: writes dist/data/status.json, which the Control Center (monitor/) reads.
 * It says when the site was built, how many pages it has and which ones are new or changed.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { checkCalendar } from "./check-calendar.mjs";
import { skipped } from "./skipped.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const SITE = "https://guidecatholic.com";
const DAYS = 16; // the panel shows 14
const since = new Date(Date.now() - DAYS * 86400000).toISOString().slice(0, 10);

const unescape = (s) => s.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const titleOf = (p) => {
  const f = path.join(root, "dist", p, "index.html");
  const title = fs.existsSync(f) && fs.readFileSync(f, "utf8").match(/<title[^>]*>([^<]*)<\/title>/)?.[1];
  return title ? unescape(title).replace(/\s*\|\s*Guide Catholic\s*$/, "") : p;
};
const object = (source, name) => JSON.parse(source.match(new RegExp(`${name}[^=]*= (\\{.*\\});`))[1]);

const dates = read("src/data/articleDates.ts");
/** The moment of each change, when it is known, and the pages of the robot that are not articles (saints of the day, feast days). */
const times = JSON.parse(read("src/data/changeTimes.json"));
const improved = JSON.parse(read("src/data/improvedArticles.json")).flatMap((a) => (a.pages ?? [a.slug]).map((slug) => ({ slug, date: a.date, t: a.t, isNew: false })));
const momentOf = ({ slug, date, isNew }) => (isNew ? undefined : [improved.find((a) => a.slug === slug && a.date === date)?.t, times[slug]].filter(Boolean).sort().at(-1));

const changes = [
  ...Object.entries(object(dates, "ARTICLE_DATES")).map(([slug, date]) => ({ slug, date, isNew: true })),
  ...Object.entries(object(dates, "ARTICLE_UPDATED")).map(([slug, date]) => ({ slug, date, isNew: false })),
  ...improved,
]
  .filter((x, i, all) => x.date >= since && all.findIndex((y) => y.slug === x.slug && y.date === x.date) === i)
  .map(({ slug, date, isNew }) => ({ date, t: momentOf({ slug, date, isNew }), new: isNew, path: `/blog/${slug}/`, title: titleOf(`/blog/${slug}/`) }))
  .sort((a, b) => b.date.localeCompare(a.date));

const paths = [...read("public/sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE, ""));
const count = (re) => paths.filter((p) => re.test(p)).length;
const readings = JSON.parse(read("src/data/massReadings/index.json")).map((d) => d.date).sort();
const sections = {
  verses: count(/^\/daily-verses\/./),
  readings: readings.length,
  saints: count(/^\/blog\/saint-of-the-day\/./),
  feasts: count(/^\/blog\/catholic-feast-days\/./),
  articles: count(/^\/blog\/[^/]+\/$/),
};

const calendar = checkCalendar();
const status = {
  built: new Date().toISOString(),
  sha: process.env.CF_PAGES_COMMIT_SHA ?? null,
  pages: paths.length,
  sections,
  readingsUntil: readings.at(-1),
  calendar,
  changes,
  daily: JSON.parse(read("src/data/autoArticles.json")).slice(0, 40),
  skipped: skipped().filter((s) => s.date >= since),
};
fs.mkdirSync(path.join(root, "dist/data"), { recursive: true });
fs.writeFileSync(path.join(root, "dist/data/status.json"), JSON.stringify(status));
for (const x of [...calendar.diff, ...calendar.weekdays]) console.warn(`CALENDAR: ${x}`);
console.log(`Calendar: ${calendar.compared} days compared, ${calendar.diff.length} different, ${calendar.weekdays.length} wrong weekdays`);
console.log(`Wrote dist/data/status.json: ${paths.length} pages, ${changes.length} new or changed since ${since}`);
