#!/usr/bin/env node
/**
 * How many pages of the site still sound like a machine? Reads dist/blog, so run it after a build. Changes nothing.
 *
 *   node scripts/audit-language.mjs              the summary, and the worst pages of each group
 *   node scripts/audit-language.mjs list         every page of articles, the worst first: score | mold % | habits | slug
 *   node scripts/audit-language.mjs show <slug>  every habit found in one page
 *
 * "Mold" is the share of sentences that, without names and numbers, are the same on 4 pages or more: text filled in
 * from a form, such as "<Feast> is anchored in Scripture". The first number of the list orders the revision.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { findHabits, plainText, sentences } from "./natural-language.mjs";

const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), "../dist/blog");
const pages = [];
(function walk(dir, slug) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) walk(path.join(dir, e.name), `${slug}${e.name}/`);
    else if (e.name === "index.html" && slug && !/^page\//.test(slug)) {
      const main = (fs.readFileSync(path.join(dir, e.name), "utf8").match(/<main[\s\S]*<\/main>/)?.[0] ?? "").replace(/<(script|style|svg|nav|aside|blockquote)\b[\s\S]*?<\/\1>/g, " ");
      // whole sentences of the page; the closing invitation of the template is on every page
      const paragraphs = [...new Set([...main.matchAll(/<(p|li|td)\b[^>]*>([\s\S]*?)<\/\1>/g)].map((m) => plainText(m[2])).filter((p) => /[.!?]["')]*$/.test(p) && p.split(" ").length > 5 && !/How deep is your|0-minute assessment|\d-minute assessment/i.test(p)))];
      if (paragraphs.length > 3) pages.push({ slug: slug.slice(0, -1), paragraphs });
    }
  }
})(dist, "");

const shape = (s) => s.replace(/\b[A-Z][\w'’.]*(?:(?: of| the| and| de)? [A-Z][\w'’]*)*/g, "N").replace(/\d+/g, "0");
const long = (p) => p.paragraphs.flatMap(sentences).filter((s) => s.split(" ").length >= 6);
const pagesWith = new Map();
for (const p of pages) for (const s of new Set(long(p).map(shape))) pagesWith.set(s, (pagesWith.get(s) ?? 0) + 1);

const GROUPS = [["Saints of the day", /^saint-of-the-day/], ["Popes", /^(pope|saint-pope|st-pope|antipope)/], ["Feast days", /^catholic-feast-days\//], ["St. Michael's Lent days", /^st-michaels-lent-novena-day/], ["Guides and articles", /./]];
for (const p of pages) {
  const all = long(p);
  p.mold = all.filter((s) => pagesWith.get(shape(s)) >= 4).length / Math.max(1, all.length);
  p.habits = findHabits(p.paragraphs);
  p.words = p.paragraphs.join(" ").split(" ").length;
  p.rate = (p.habits.length / p.words) * 1000;
  p.score = Math.round(p.mold * 100 + p.rate * 10);
  p.level = p.mold >= 0.3 || p.rate >= 8 ? "heavy" : p.mold >= 0.15 || p.rate >= 3 ? "some" : "fine";
  p.group = GROUPS.find(([, re]) => re.test(p.slug))[0];
}
pages.sort((a, b) => b.score - a.score);

const [command, slug] = process.argv.slice(2);
const line = (p) => `${p.score} | mold ${Math.round(p.mold * 100)}% | ${p.habits.length} habits in ${p.words} words | ${p.slug}`;
if (command === "show") {
  const p = pages.find((x) => x.slug === slug);
  if (!p) { console.error(`No page ${slug} in dist/blog`); process.exit(1); }
  console.log(line(p));
  for (const h of p.habits) console.log(`  ${h.kind}: ${h.text}`);
} else if (command === "list") {
  console.log(pages.map((p) => `${p.level} | ${line(p)}`).join("\n"));
} else {
  for (const [name] of GROUPS) {
    const g = pages.filter((p) => p.group === name), n = (level) => g.filter((p) => p.level === level).length;
    console.log(`\n${name}: ${g.length} pages. Heavy: ${n("heavy")}. Some: ${n("some")}. Fine: ${n("fine")}.`);
    console.log(g.slice(0, 5).map((p) => `  ${line(p)}`).join("\n"));
  }
  const kinds = {};
  for (const p of pages) for (const h of p.habits) kinds[h.kind] = (kinds[h.kind] ?? 0) + 1;
  console.log(`\nHabits in ${pages.length} pages:`, kinds);
}
