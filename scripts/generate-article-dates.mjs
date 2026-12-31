#!/usr/bin/env node
/**
 * Work out, from git history, two dates for every page: the day it first went live and the day its
 * text last really changed, if it ever did. Writes:
 *
 * - src/data/articleDates.ts   articles at /blog/<slug>/
 * - src/data/seriesDates.ts    popes, saints of the day, feast days
 * - src/data/changeTimes.json  the moment of the last change of the articles changed in the last 30 days (Control Center)
 * - public/sitemap.xml         <lastmod> of the URLs already listed there (updated date, else published)
 *
 * Published: the first commit that had the page. A date written by hand (listing or guide data) wins when
 * it is within a week of that commit, or when it is earlier because the page moved from an older URL.
 * Updated: the last commit that changed at least MIN_WORDS words readers see, three days or more after
 * publishing. Links, styling, titles, schema and other site-wide edits do not count.
 *
 * Needs the full git history, so it is not part of the build.
 * Run: npm run generate:article-dates   (add -- --report to list what was decided)
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { execFileSync } from "child_process";
import ts from "typescript";
import { parseBlogRoutes } from "./blog-routes.mjs";
import { MOVED_SLUGS } from "./blog-redirect-aliases.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://guidecatholic.com";
const MIN_WORDS = 40;
const DAY = 86400000;
const LAUNCH = "2025-12-05"; // first commit; earlier hand-written dates are not real
const report = process.argv.includes("--report");

const git = (args, input) =>
  execFileSync("git", args, { cwd: root, maxBuffer: 1 << 30, input, stdio: ["pipe", "pipe", "inherit"] });
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const today = new Date().toLocaleDateString("en-CA"); // local YYYY-MM-DD
const time = (iso) => Date.parse(`${iso}T12:00:00Z`);
const days = (a, b) => (time(a) - time(b)) / DAY;

if (git(["rev-parse", "--is-shallow-repository"]).toString().trim() === "true") {
  console.error("This clone has no full git history; dates would be wrong. Run: git fetch --unshallow");
  process.exit(1);
}

// ---------------------------------------------------------------- git history of src/

/** The address a page has today: the yearly pages lost the year in theirs and are still the same page. */
const nowAt = (slug) => MOVED_SLUGS[slug] ?? slug;

/** Every commit that touched src/, oldest first: { date, files: [{ file, from?, blob? }] } (no blob = deleted). */
const commits = [];
for (const line of git(["log", "--reverse", "--first-parent", "-m", "--raw", "--no-abbrev", "-M", "-l0", "--format=@%cs %cI", "--", "src"]).toString().split("\n")) {
  if (line.startsWith("@")) commits.push({ date: line.slice(1, 11), t: line.slice(12), files: [] });
  else if (line.startsWith(":")) {
    const [info, ...names] = line.split("\t");
    const [, , , blob, status] = info.split(" ");
    commits.at(-1).files.push({
      file: names.at(-1),
      from: status[0] === "R" ? names[0] : undefined,
      blob: status === "D" ? undefined : blob,
    });
  }
}
// Edits not committed yet count as made today.
const pending = [
  ...git(["diff", "HEAD", "--name-only", "--no-renames", "--", "src"]).toString().split("\n"),
  ...git(["ls-files", "--others", "--exclude-standard", "src"]).toString().split("\n"),
].filter(Boolean);
if (pending.length) {
  commits.push({
    date: today,
    files: pending.map((file) => (fs.existsSync(path.join(root, file)) ? { file, text: read(file) } : { file })),
  });
}

const isPage = (f) => /^src\/pages\/.*\.tsx$/.test(f);
const isData = (f) => /^src\/data\/.*\.(ts|tsx|json)$/.test(f) && !/BlogPosts|blogPosts|articleDates|seriesDates|changeTimes|Interlinks|popeWiki|massReadings/.test(f);
const wanted = (f) => f === "src/App.tsx" || f === "src/blogRoutes.ts" || isPage(f) || isData(f);

const blobs = new Map();
{
  const ids = [...new Set(commits.flatMap((c) => c.files.filter((f) => f.blob && wanted(f.file)).map((f) => f.blob)))];
  const out = git(["cat-file", "--batch"], ids.join("\n") + "\n");
  let at = 0;
  for (const id of ids) {
    const eol = out.indexOf(10, at);
    const size = Number(out.toString("utf8", at, eol).split(" ")[2]);
    blobs.set(id, out.toString("utf8", eol + 1, eol + 1 + size));
    at = eol + 1 + size + 1;
  }
}

// ---------------------------------------------------------------- words a reader sees

const wordsIn = (text) =>
  text
    .replace(/(?:January|February|March|April|May|June|July|August|September|October|November|December) \d+, 20\d\d/g, " ")
    .match(/[\p{L}\p{N}]+/gu) ?? [];

/** A page component: no imports, meta tags, schema, attributes, markup or date labels. */
function pageWords(source) {
  return wordsIn(
    source
      .replace(/<Helmet>[\s\S]*?<\/Helmet>|<script[\s\S]*?<\/script>|<(?:ArticleSchema|BreadcrumbSchema)\b[\s\S]*?\/>|\/\*[\s\S]*?\*\//g, " ")
      .replace(/^import [\s\S]*?;[ \t]*$/gm, " ")
      .replace(/\b[a-zA-Z-]+=(?:"[^"]*"|\{[^{}]*\})/g, " ")
      .replace(/https?:\/\/\S+|<\/?[A-Za-z][^<>]*>|<\/?>/g, " ")
      .replace(/&[a-z]+;|&#\d+;|[’‘]/g, "'")
  );
}

/** Fields of a data entry that are not page text. */
const NOT_TEXT = /^(slug|saintSlug|dateSlug|title|titleTail|h1|description|metaDescription|keywords|excerpt|readTime|category|crumb|contentType|datePublished|dateModified|dateIso|date|url|href|path|src|image|related\w*)$/;

/** Entries with their own page in a data file: [key, words]. */
function dataEntries(file, source) {
  const entries = [];
  const isSaint = /saintOfDay/.test(file);
  const family = isSaint ? "saint:" : /catholicFeastDate/.test(file) ? "feast:" : /popeArticles|popeProfiles/.test(file) ? "pope:" : "";

  const literal = (n) => (ts.isStringLiteralLike(n) || ts.isNumericLiteral(n) ? n.text : undefined);
  const nameOf = (p) => p.name && (ts.isIdentifier(p.name) || ts.isStringLiteralLike(p.name) ? p.name.text : "");
  const collect = (n, out) => {
    if (ts.isPropertyAssignment(n) && NOT_TEXT.test(nameOf(n))) return;
    if (ts.isStringLiteralLike(n) || ts.isTemplateHead(n) || ts.isTemplateMiddleOrTemplateTail(n)) out.push(n.text);
    ts.forEachChild(n, (c) => collect(c, out));
  };
  const visit = (n) => {
    if (ts.isObjectLiteralExpression(n)) {
      const props = Object.fromEntries(n.properties.filter(ts.isPropertyAssignment).map((p) => [nameOf(p), literal(p.initializer)]));
      const key = isSaint
        ? props.dateSlug ?? props.slug?.replace(/^saint-of-the-day\//, "")
        : props.titleTail && props.date
          ? `michael-day-${props.day}`
          : props.slug && nowAt(props.slug);
      if (key) {
        const out = [];
        collect(n, out);
        const text = out.join(" ").replace(/https?:\/\/[^\s|\])}]+|\[\[[^|\]]*\||\{\{[^|}]*\||\/blog\/\S+/g, " ").replace(/[’‘]/g, "'");
        entries.push([family + key, { words: wordsIn(text), declared: props.datePublished ?? props.dateIso, modified: props.dateModified }]);
        return; // entries inside an entry (related popes, links) are not pages
      }
    }
    ts.forEachChild(n, visit);
  };
  visit(ts.createSourceFile(file, file.endsWith(".json") ? `(${source})` : source, ts.ScriptTarget.Latest, false, ts.ScriptKind.TS));
  return entries;
}

/** How many words were added or removed (whichever is larger); moving text around counts as nothing. */
function wordsChanged(before, after) {
  const count = new Map();
  for (const w of before) count.set(w, (count.get(w) ?? 0) - 1);
  for (const w of after) count.set(w, (count.get(w) ?? 0) + 1);
  let added = 0;
  let removed = 0;
  for (const n of count.values()) n > 0 ? (added += n) : (removed -= n);
  return Math.max(added, removed);
}

// ---------------------------------------------------------------- replay the history

/** key -> { first, changed, words }. Keys: "file:<page>", a guide slug, "pope:<slug>", "saint:<day>", "feast:<slug>". */
const tracked = new Map();
const moments = new Map(); // "<key> <date>" -> moment of the last change of that day
let moment;
function track(key, words, date) {
  const t = tracked.get(key);
  if (!t) return void (tracked.set(key, { first: date, words }), moments.set(`${key} ${date}`, moment));
  if (wordsChanged(t.words, words) >= MIN_WORDS) (t.changed = date), moments.set(`${key} ${date}`, moment);
  t.words = words;
}

const routeFirst = new Map(); // "/blog/x/" -> date
let components = new Map();
let appRoutes = new Map(); // in App.tsx, which also held the articles until they moved to blogRoutes.ts
let blogRoutes = new Map();
let routes = new Map(); // both
const entriesByFile = new Map(); // data file -> Map(key -> entry)
const filesByKey = new Map();

for (const { date, t, files } of commits) {
  moment = t ? new Date(t).toISOString() : new Date().toISOString();
  const touched = new Set();
  for (const f of files) {
    if (!wanted(f.file) && !(f.from && wanted(f.from))) continue;
    const text = f.text ?? (f.blob && blobs.get(f.blob));
    if (f.file === "src/App.tsx" && text) {
      components = new Map([
        ...[...text.matchAll(/import (\w+) from "(?:\.|@)\/(pages\/[^"]+)"/g)].map((m) => [m[1], `src/${m[2]}.tsx`]),
        ...[...text.matchAll(/const (\w+) = lazy\(\(\) => import\("(?:\.|@)\/(pages\/[^"]+)"\)\)/g)].map((m) => [m[1], `src/${m[2]}.tsx`]),
      ]);
      appRoutes = new Map(
        [...text.matchAll(/<Route\s+path="([^":]+)"\s+element=\{<(\w+)/g)]
          .filter((m) => m[2] !== "Navigate")
          .map((m) => [`${m[1].replace(/\/$/, "").replace(/^\/blog\/([^/]+)$/, (_, slug) => `/blog/${nowAt(slug)}`)}/`, components.get(m[2])])
      );
    }
    if (f.file === "src/blogRoutes.ts" && text) {
      blogRoutes = new Map([...parseBlogRoutes(text)].map(([slug, file]) => [`/blog/${nowAt(slug)}/`, file]));
    }
    if (f.file === "src/App.tsx" || f.file === "src/blogRoutes.ts") {
      routes = new Map([...appRoutes, ...blogRoutes]);
      for (const route of routes.keys()) {
        if (!routeFirst.has(route)) routeFirst.set(route, date);
      }
    }
    if (isPage(f.file) && text) {
      const old = f.from && tracked.get(`file:${f.from}`);
      if (old && !tracked.has(`file:${f.file}`)) tracked.set(`file:${f.file}`, { ...old });
      track(`file:${f.file}`, pageWords(text), date);
    }
    for (const name of new Set([f.file, f.from].filter(Boolean))) {
      if (!isData(name)) continue;
      for (const key of entriesByFile.get(name)?.keys() ?? []) {
        touched.add(key);
        filesByKey.get(key).delete(name);
      }
      entriesByFile.delete(name);
    }
    if (isData(f.file) && text) {
      const entries = new Map(dataEntries(f.file, text));
      entriesByFile.set(f.file, entries);
      for (const key of entries.keys()) {
        touched.add(key);
        if (!filesByKey.has(key)) filesByKey.set(key, new Set());
        filesByKey.get(key).add(f.file);
      }
    }
  }
  // A page's text can sit in more than one file (pope index + profile) or move between files in one commit.
  for (const key of touched) {
    const words = [...filesByKey.get(key)].sort().flatMap((file) => entriesByFile.get(file).get(key).words);
    if (words.length) track(key, words, date);
  }
}

// ---------------------------------------------------------------- decide the two dates

const listed = new Map();
for (const f of ["src/data/blogPosts.tsx", "src/data/popeBlogPosts.ts", "src/data/saintOfDayBlogPosts.ts", "src/data/catholicFeastDateBlogPosts.ts"]) {
  for (const m of read(f).matchAll(/"?slug"?: "([^"]+)"[\s\S]*?"?date"?: "(\d{4}-\d{2}-\d{2})"/g)) listed.set(m[1], m[2]);
}

/** A yearly page renewed for a new year (scripts/improve-article.mjs) was updated that day, even when few words changed. */
const renewed = new Map(JSON.parse(read("src/data/improvedArticles.json")).filter((a) => a.year).reverse().flatMap((a) => (a.pages ?? [a.slug]).map((slug) => [slug, a.date])));

const later = (...dates) => dates.filter(Boolean).sort().at(-1);
const log = (...args) => report && console.log(...args);

function decide(name, { first, declared, changed, textFrom }) {
  let published = first;
  if (declared && declared >= LAUNCH && (Math.abs(days(declared, first)) <= 7 || declared < first)) published = declared;
  if (declared && published !== declared) log(`published  ${name}: written ${declared}, git ${first} -> ${published}`);
  else if (declared && days(declared, first) < -7) log(`moved URL  ${name}: written ${declared}, git ${first} -> ${published}`);
  // The page was a component, or was built from other data, before its present text existed: rewritten that day.
  if (textFrom && days(textFrom, published) >= 3) changed = later(changed, textFrom);
  return { published, updated: changed && days(changed, published) >= 3 ? changed : undefined };
}

const templates = new Set(); // components drawing several guides
{
  const uses = new Map();
  for (const file of routes.values()) uses.set(file, (uses.get(file) ?? 0) + 1);
  for (const [file, n] of uses) if (file && n > 1 && file.startsWith("src/pages/blog/")) templates.add(file);
}

const articles = {}, times = {};
for (const [route, file] of routes) {
  const slug = route.match(/^\/blog\/(.+)\/$/)?.[1];
  if (!slug || !file) continue;
  let first = routeFirst.get(route);
  let changed, textFrom, written, from = `file:${file}`;
  let declared = listed.get(slug);
  if (!templates.has(file)) {
    // The first articles went live in 2025 at other addresses: the page file is older than its present URL.
    const page = tracked.get(`file:${file}`);
    changed = page?.changed;
    if (page && page.first < first) first = page.first;
  } else {
    const key = /^st-michaels-lent-novena-day-(\d+)-/.test(slug) ? `michael-day-${slug.match(/day-(\d+)-/)[1]}` : slug;
    const entry = tracked.get(key);
    const where = [...(filesByKey.get(key) ?? [])][0];
    const data = where && entriesByFile.get(where).get(key);
    declared = data?.declared ?? declared;
    if (entry) from = key;
    // No entry: one component with its own text, drawn at two addresses.
    changed = entry ? entry.changed : tracked.get(`file:${file}`)?.changed;
    textFrom = entry?.first;
    written = data?.modified;
  }
  articles[slug] = decide(slug, { first, declared, changed: later(changed, renewed.get(slug)), textFrom });
  const { updated } = articles[slug];
  if (updated && days(today, updated) <= 30 && moments.has(`${from} ${updated}`)) times[slug] = moments.get(`${from} ${updated}`);
  if (written && written !== updated) log(`updated    ${slug}: written ${written}, git ${updated ?? "never"}`);
}

const series = { pope: {}, saint: {}, feast: {} };
for (const [key, t] of tracked) {
  const [, family, slug] = key.match(/^(pope|saint|feast):(.+)$/) ?? [];
  if (family && filesByKey.get(key)?.size) series[family][slug] = decide(key, { ...t, changed: later(t.changed, family === "feast" && renewed.get(`catholic-feast-days/${slug}`)) });
}

// ---------------------------------------------------------------- write

const sorted = (o) => Object.fromEntries(Object.entries(o).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)));
const pick = (o, field) => JSON.stringify(sorted(Object.fromEntries(Object.entries(o).filter(([, d]) => d[field]).map(([k, d]) => [k, d[field]]))));
const HEADER = "// Generated by scripts/generate-article-dates.mjs — do not edit by hand.\n";

fs.writeFileSync(
  path.join(root, "src/data/articleDates.ts"),
  HEADER +
    `/** Day each article first went live. */\n` +
    `export const ARTICLE_DATES: Record<string, string> = ${pick(articles, "published")};\n` +
    `/** Last real change to the text of an article; articles never updated since publishing are not listed. */\n` +
    `export const ARTICLE_UPDATED: Record<string, string> = ${pick(articles, "updated")};\n`
);

fs.writeFileSync(path.join(root, "src/data/changeTimes.json"), `${JSON.stringify(sorted(times), null, 1)}\n`);

/** Series pages mostly share one publish date, so only the exceptions are listed. */
const seriesCode = Object.entries(series).map(([family, o]) => {
  const counts = new Map();
  for (const d of Object.values(o)) counts.set(d.published, (counts.get(d.published) ?? 0) + 1);
  const usual = [...counts].sort((a, b) => b[1] - a[1])[0][0];
  const others = Object.fromEntries(Object.entries(o).filter(([, d]) => d.published !== usual));
  return `export const ${family.toUpperCase()}_DATES: SeriesDates = { published: "${usual}", publishedBySlug: ${pick(others, "published")}, updated: ${pick(o, "updated")} };\n`;
});
fs.writeFileSync(
  path.join(root, "src/data/seriesDates.ts"),
  HEADER +
    `export interface SeriesDates {\n  /** Day the pages first went live, except those in publishedBySlug. */\n  published: string;\n  publishedBySlug: Record<string, string>;\n  /** Last real change to the text; pages never updated are not listed. */\n  updated: Record<string, string>;\n}\n` +
    seriesCode.join("")
);

// ---------------------------------------------------------------- sitemap

const lastmod = (d) => d && (d.updated ?? d.published);
const newestArticle = Object.values(articles).map((d) => d.published).sort().at(-1);
const constant = (file, name) => read(file).match(new RegExp(`const ${name} = "([^"]+)"`))[1];
const firstVerses = constant("src/pages/DailyVersesPage.tsx", "DATED_PAGES_MODIFIED");
const yearVerses = constant("src/pages/DailyVersesPage.tsx", "YEAR_PAGES_PUBLISHED");
// The verses that completed the year are the ones with their own chapter link.
const yearVerseSlugs = new Set(JSON.parse(read("src/data/dailyVerses/index.json")).filter((v) => v.chapter).map((v) => v.slug));
const massReadings = constant("src/pages/MassReadingsDayPage.tsx", "PUBLISHED");

function dateOf(route) {
  if (route === "/blog/" || route.startsWith("/blog/page/")) return newestArticle; // every new article moves the list
  if (route === "/daily-verses/") return today; // new text every day
  const verse = route.match(/^\/daily-verses\/(.+)\/$/)?.[1];
  if (verse) return yearVerseSlugs.has(verse) ? yearVerses : firstVerses;
  if (route.startsWith("/daily-mass-readings/")) return massReadings;
  const slug = route.match(/^\/blog\/(.+)\/$/)?.[1];
  if (slug) {
    return lastmod(
      articles[slug] ??
        series.pope[slug.replace(/^pope-/, "")] ??
        series.saint[slug.replace(/^saint-of-the-day\//, "")] ??
        series.feast[slug.replace(/^catholic-feast-days\//, "")]
    );
  }
  const page = tracked.get(`file:${routes.get(route)}`);
  return page && (page.changed ?? page.first);
}

const unknown = [];
const sitemapPath = path.join(root, "public/sitemap.xml");
const sitemap = fs.readFileSync(sitemapPath, "utf8").replace(/(<loc>([^<]+)<\/loc>\s*<lastmod>)([^<]*)/g, (all, start, loc) => {
  const date = dateOf(loc.replace(SITE, ""));
  if (!date) unknown.push(loc);
  return date ? start + date : all;
});
fs.writeFileSync(sitemapPath, sitemap);

const count = (o) => `${Object.keys(o).length} (${Object.values(o).filter((d) => d.updated).length} updated)`;
console.log(`Articles: ${count(articles)} · Popes: ${count(series.pope)} · Saints: ${count(series.saint)} · Feasts: ${count(series.feast)}`);
if (unknown.length) console.log(`Sitemap: no date found for ${unknown.length} URLs, left as they were:\n  ${unknown.join("\n  ")}`);
