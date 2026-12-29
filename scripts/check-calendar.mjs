#!/usr/bin/env node
/**
 * Is the site faithful to the calendar? Compares every day of the Mass readings with the Liturgical Calendar for the
 * Dioceses of the United States (USCCB), and every "Monday, September 14, 2026" in the texts with the real weekday.
 *
 * scripts/usccb-calendar.json holds the facts of the bishops' yearly PDF (https://www.usccb.org/resources/2027cal.pdf): rank,
 * colors and citations of each day, without the responsorial psalm, which the PDF does not list. Three notes on it:
 * - May 6, 2027 is the Easter weekday, as in most of the country; the Ascension is on May 9.
 * - The octave of Easter and All Souls' Day carry the rank of a solemnity, as in the General Norms.
 * - Two citations have a second spelling, the one the Lectionary uses (September 12 and October 4, 2027).
 *
 * Run: node scripts/check-calendar.mjs. The build runs it too (site-status.mjs) and the Control Center shows the result.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const json = (f) => JSON.parse(fs.readFileSync(path.join(root, f), "utf8"));
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const RANKED = ["Memorial", "Feast", "Solemnity"];

/** "John 1:1-18 or 1:1-5, 9-14" as two plain citations, without the letters of half verses. */
export function citations(ref) {
  let book = "";
  return ref.split(" or ").map((part) => {
    const m = part.match(/^((?:\d )?[A-Z][a-z]+(?: of Songs)?) (.+)$/);
    if (m) book = m[1].replace(/ /g, "");
    return `${book} ${(m ? m[2] : part).replace(/[—–]/g, "-").replace(/ /g, "").replace(/(\d)[a-z]+/g, "$1")}`;
  });
}

/** Days of the readings that differ from the official calendar, and days it does not cover yet. */
export function compareReadings(days, official) {
  const diff = [];
  let compared = 0, uncovered = 0;
  for (const d of days) {
    const o = official[d.date];
    if (!o) { uncovered++; continue; }
    compared++;
    const say = (what, site, right) => diff.push(`${d.date}, ${d.title}: ${what} "${site}", oficial "${right}"`);
    if (!d.color.split(" or ").every((c) => o.colors.includes(c))) say("cor", d.color, o.colors.join(" ou "));
    const rank = RANKED.includes(d.rank) ? d.rank : null;
    if (rank !== o.rank && !(d.rank === "Triduum" || d.rank === "Sunday")) say("grau", d.rank, o.rank ?? "dia comum");
    // The psalm, always second, is not in the calendar.
    if (o.refs.length) d.refs.forEach((ref, i) => { if (i !== 1 && !citations(ref).every((c) => o.refs.includes(c))) say("leitura", ref, o.refs.join("; ")); });
  }
  return { compared, uncovered, diff };
}

/** Dates written with the wrong weekday: "Sunday, September 14, 2026 (is a Monday)". */
export function wrongWeekdays(text) {
  const found = new Set();
  for (const [all, day, month, n, year] of text.matchAll(new RegExp(`\\b(${DAYS.join("|")}), (${MONTHS.join("|")}) (\\d{1,2}), (20\\d\\d)\\b`, "g"))) {
    const t = new Date(Date.UTC(+year, MONTHS.indexOf(month), +n));
    if (t.getUTCDate() !== +n) found.add(`${all} (a date that does not exist)`);
    else if (DAYS[t.getUTCDay()] !== day) found.add(`${all} (is a ${DAYS[t.getUTCDay()]})`);
  }
  return [...found];
}

const texts = (dir) => fs.readdirSync(path.join(root, dir), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? texts(`${dir}/${e.name}`) : /\.tsx?$/.test(e.name) ? [`${dir}/${e.name}`] : []));

export function checkCalendar() {
  const days = json("src/data/massReadings/index.json");
  const readings = compareReadings(days, json("scripts/usccb-calendar.json"));
  const weekdays = ["src/data", "src/pages"].flatMap(texts).flatMap((f) => wrongWeekdays(fs.readFileSync(path.join(root, f), "utf8")).map((x) => `${path.basename(f)}: ${x}`));
  // What the Control Center looks for on the page of each day.
  const pages = Object.fromEntries(days.map((d) => [d.date, [d.slug, d.refs.at(-1)]]));
  return { ...readings, weekdays, pages };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const r = checkCalendar();
  console.log(`${r.compared} days compared with the official calendar, ${r.uncovered} not covered, ${r.diff.length} different, ${r.weekdays.length} wrong weekdays`);
  for (const x of [...r.diff, ...r.weekdays]) console.log(`  ${x}`);
  if (r.diff.length || r.weekdays.length) process.exitCode = 1;
}
