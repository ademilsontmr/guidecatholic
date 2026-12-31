#!/usr/bin/env node
/**
 * The daily improvement of one older article, or the renewal of a page that comes back every year (docs/improve-articles.md).
 * The writer changes one page and, in an improvement, its card on the blog list; this script says which page is next and
 * refuses any other change. In a renewal the card is updated here. Used by the writer and by
 * .github/workflows/daily-articles.yml. It compares the files on disk with the last commit.
 *
 *   node scripts/improve-article.mjs next            a yearly page to renew, or the next page of the queue
 *   node scripts/improve-article.mjs check <slug>    prints OK or every problem (exit 1); opens the new outside links
 *   node scripts/improve-article.mjs built <slug>    after the build: words, links, headings and search data of the real page
 *   node scripts/improve-article.mjs register <slug> writes it in improvedArticles.json and, in a renewal, updates the card
 *   node scripts/improve-article.mjs slug <name>     the slug behind a branch name, where "/" is written as "-"
 *   node scripts/improve-article.mjs urls <slug>     the addresses that changed, for IndexNow
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { parseBlogRoutes } from "./blog-routes.mjs";
import { factProblems, paragraphsOf, withoutFacts } from "./facts.mjs";
import { findHabits, languageProblems } from "./natural-language.mjs";
import { checkPage, styleProblems } from "./page-quality.mjs";
import { isPaused, skipped } from "./skipped.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const git = (...a) => execFileSync("git", a, { cwd: root, encoding: "utf8", maxBuffer: 1 << 28 });
const LOG = "src/data/improvedArticles.json", LIST = "src/data/blogPosts.tsx", DOC = "docs/improve-articles.md";
const PER_DAY = 2; // improved pages a day, besides one renewal
const REST = 60; // days before the same page may change again, so that its result can be measured
const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/New_York" });
const daysBetween = (a, b) => (Date.parse(a) - Date.parse(b)) / 864e5;
const done = () => JSON.parse(read(LOG));
const recent = (slug) => done().find((a) => a.slug === slug && daysBetween(today(), a.date) < REST);

/** The queue: lines "| `slug` | searches | what to look at |" of the document. */
const queue = () => [...read(DOC).matchAll(/^\| `([a-z0-9/-]+)` \| ([^|]+) \| ([^|]+) \|$/gm)].map(([, slug, searches, note]) => ({ slug, searches: searches.trim(), note: note.trim() }));

/** The pages that come back every year: lines "| `slug` | month-day to start | same/next | what to look at |". */
const yearly = () => [...read(DOC).matchAll(/^\| `([a-z0-9/-]+)` \| (\d\d-\d\d) \| (same|next) \| ([^|]+) \|$/gm)].map(([, slug, from, which, note]) => ({ slug, from, which, note: note.trim() }));

/** St. Michael's Lent: 46 pages in four files, renewed one file at a time. The row of the table names the first day of the file. */
const LENT_DAYS = "src/data/stMichaelsLentDays";
const isDays = (file) => file?.startsWith(`${LENT_DAYS}/`) ?? false;
/** Their titles carry the day and the date, and 12 pages change at once: these minimums are not asked of them. */
const DAYS_MAY = /^(title|description) has|links to other sites|official source/;
const dayOf = (slug) => Number(slug.match(/^st-michaels-lent-novena-day-(\d+)-/)?.[1]);

/** The days of "Saint of the Day": 365 pages written from one mold. Each one is written again in a file of its own, which does not exist yet the first time. */
const SAINTS = "src/data/saintOfDay";
const saintDay = (slug) => slug.match(/^saint-of-the-day\/([a-z]+-\d+)$/)?.[1];
const isSaint = (file) => file?.startsWith(`${SAINTS}/`) ?? false;
const SAINTS_PUBLISHED = "2026-05-30";
/** A page of the queue that came from a mold: it is written again from the start, so it may lose the old text. */
const isOld = (q) => /^Old page/.test(q?.note ?? "");
const published = (file) => { try { return execFileSync("git", ["show", `HEAD:${file}`], { cwd: root, encoding: "utf8", maxBuffer: 1 << 28, stdio: ["ignore", "pipe", "ignore"] }); } catch { return ""; } };

/** The file that belongs only to this page, or null when several pages share it. */
function pageFile(slug) {
  if (dayOf(slug)) {
    const days = fs.readdirSync(path.join(root, LENT_DAYS)).find((f) => { const [, a, b] = f.match(/^days-(\d+)-(\d+)\.ts$/) ?? []; return a <= dayOf(slug) && dayOf(slug) <= b; });
    return days ? `${LENT_DAYS}/${days}` : null;
  }
  if (saintDay(slug)) return JSON.parse(read(`${SAINTS}/index.json`)).some((s) => s.dateSlug === saintDay(slug)) ? `${SAINTS}/guides/${saintDay(slug)}.ts` : null;
  const guides = [`faithGuides/${slug.replace(/\//g, "-")}`, `yearlyGuides/${slug}`, `catholicFeastDateYearly/${slug.replace(/^catholic-feast-days\//, "")}`].map((f) => `src/data/${f}.ts`);
  const guide = guides.find((f, i) => (i < 2 || slug.includes("/")) && fs.existsSync(path.join(root, f)));
  if (guide) return guide;
  const routes = parseBlogRoutes(read("src/blogRoutes.ts")), file = routes.get(slug);
  return file && [...routes.values()].filter((f) => f === file).length === 1 ? file : null;
}

/** The entry of the page on the blog list, and the list without it. */
function card(source, slug) {
  const at = source.indexOf(`    slug: ${JSON.stringify(slug)},\n`);
  if (at < 0) return { entry: "", rest: source };
  const start = source.lastIndexOf("\n  {\n", at) + 1, end = source.indexOf("\n  }", at);
  return { entry: source.slice(start, end), rest: source.slice(0, start) + source.slice(end) };
}

const TEXT = '"(?:[^"\\\\]|\\\\.)*"';
/** Title and description of a page, read from its source. A .tsx page writes them in <title> and <meta>, there or in a constant. */
function headOf(source, file) {
  const text = (s) => (s ? JSON.parse(s.replace(/\n\s*/g, " ")) : "");
  if (file.endsWith(".ts")) return ["title", "(?:metaDescription|description)"].map((name) => text(source.match(new RegExp(`^ {2,4}"?${name}"?:\\s*(${TEXT})`, "m"))?.[1]));
  const value = (v = "") => v.replace(/^\{([\s\S]*)\}$/, "$1").replace(/^"([\s\S]*)"$/, "$1").replace(/\$?\{?\b([A-Z][A-Z_]+)\b\}?/g, (all, name) => { const c = source.match(new RegExp(`const ${name}\\s*=\\s*(${TEXT})`))?.[1]; return c ? text(c) : all; });
  return [source.match(/<title>([\s\S]*?)<\/title>/)?.[1], source.match(/<meta\s+name="description"\s+content=("[^"]*"|\{[\s\S]*?\})\s*\/>/)?.[1]].map((v) => value(v?.trim()).replace(/\\"/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&").replace(/\s*\|\s*Guide Catholic[\s\S]*$/, "").trim());
}

/** The yearly pages whose time has come and whose published title and description do not say the new year yet, the oldest first. */
const WINDOW = 60; // days after the start; later than that, the page waits for the next year
function renewals(date = today()) {
  return yearly().flatMap((x) => {
    const thisYear = Number(date.slice(0, 4)), startYear = `${thisYear}-${x.from}` <= date ? thisYear : thisYear - 1, start = `${startYear}-${x.from}`;
    const year = String(startYear + (x.which === "next")), file = pageFile(x.slug);
    if (!file || daysBetween(date, start) > WINDOW) return [];
    const published = git("show", `HEAD:${file}`);
    if (isDays(file) ? published.includes(`date: "${year}-`) : headOf(published, file).join(" ").includes(year)) return [];
    return [{ ...x, start, year, file }];
  }).sort((a, b) => a.start.localeCompare(b.start));
}

/** The pages drawn from this file: one, or the days of St. Michael's Lent it holds, as they are now. */
async function pagesOf(slug) {
  const file = pageFile(slug);
  if (!isDays(file)) { const [title, description] = headOf(read(file), file); return [{ slug, title, description }]; }
  const { buildMichaelLentDays } = await import(new URL(`../${LENT_DAYS}/build.ts`, import.meta.url));
  return buildMichaelLentDays(Object.values(await import(new URL(`../${file}`, import.meta.url)))[0]);
}

const links = (s) => new Set([...s.matchAll(/(?:\[\[|\{\{|(?:to|href)=\{?"|"?href"?: ")((?:https:\/|\/)[^"|\]}\s]+)/g)].map((m) => m[1]));
const imports = (s) => [...s.matchAll(/^import [^;]*?from "([^"]+)"/gm)].map((m) => m[1]);
const field = (s, name) => s.match(new RegExp(`^ {2,4}"?${name}"?: ("(?:[^"\\\\]|\\\\.)*")`, "m"))?.[1];
const CODE = /dangerouslySetInnerHTML|\bfetch\s*\(|\beval\s*\(|\bwindow\b|\bdocument\b|<script|<iframe|\bimport\s*\(/g;

async function check(slug) {
  const problems = [], warnings = [], need = (ok, text) => ok || problems.push(text);
  const file = pageFile(slug);
  if (!file) return { problems: [`${slug} has no file of its own: do not improve it here`], warnings };
  const renewal = renewals().find((x) => x.slug === slug);
  const item = queue().find((q) => q.slug === slug);
  need(renewal || item, `${slug} is not in the queue of ${DOC}, nor a yearly page that is due`);
  need(renewal || !recent(slug), `${slug} was already improved in the last ${REST} days`);

  const changed = git("status", "--porcelain", "--untracked-files=all", "--", "src", "scripts", "public", "docs", ".github", "monitor", "tests", "package.json", "package-lock.json", "index.html").split("\n").filter(Boolean).map((l) => l.slice(3));
  for (const f of changed) need(f === file || (f === LIST && !renewal), renewal ? `Only ${file} may change, not ${f}: the Action updates the card` : `Only ${file} and ${LIST} may change, not ${f}`);
  need(changed.includes(file), `${file} did not change`);

  if (!fs.existsSync(path.join(root, file))) return { problems: [`${file} does not exist yet: write it (part 3c)`], warnings };
  const before = withoutFacts(published(file)), first = isSaint(file) && !before.trim(), source = read(file), after = withoutFacts(source);
  // empty sentences may go; the rest of the page may not shrink
  const was = paragraphsOf(before, file), is = paragraphsOf(after, file), hollow = new Set(findHabits(was).map((h) => h.text));
  const good = before.length - [...hollow].reduce((n, s) => n + s.length, 0);
  need((!renewal && isOld(item)) || after.length >= good * 0.9, `The page lost ${Math.round(100 - (after.length / good) * 100)}% of its text; keep what is good`);
  if (first) {
    need(field(after, "slug") === JSON.stringify(slug), `slug must be "${slug}"`);
    need(field(after, "datePublished") === JSON.stringify(SAINTS_PUBLISHED), `datePublished must be "${SAINTS_PUBLISHED}", the day the page first went live`);
    need(field(after, "category") === '"Saint of the Day"', 'category must be "Saint of the Day"');
    need(links(after).has("/blog/saint-of-the-day/"), "related must have the calendar, /blog/saint-of-the-day/");
  } else for (const name of ["slug", "datePublished", "category"]) need(field(before, name) === field(after, name), `${name} must not change`);
  if (renewal) {
    const { year } = renewal, old = String(year - 1);
    if (isDays(file)) {
      const days = (s) => [...s.matchAll(/^ {4}(?:day: \d+|date: "\d{4}(-\d\d-\d\d)"),$/gm)].map((m) => m[1] ?? m[0].trim()).join(" ");
      need(days(before) === days(after), "The number and the month and day of each day must not change, only the year");
      for (const [, y] of after.matchAll(/^ {4}date: "(\d{4})-/gm)) need(y === year, `Every date must be in ${year}, not ${y}`);
    }
    for (const p of await pagesOf(slug)) {
      need(`${p.title} ${p.description}`.includes(year), `The title must say ${year}, or the description when the title has no year: ${p.title}`);
      need(!p.title.includes(old), `The title still says ${old}: ${p.title}`);
      need(!p.description.includes(old) || p.description.includes(year), `The description still speaks of ${old}: ${p.description}`);
    }
    const past = after.split("\n").filter((l) => l.includes(old) && !/datePublished|dateModified|https:\/\/\S*\d{4}/.test(l));
    if (past.length) warnings.push(`${past.length} lines still speak of ${old}; make sure each one is meant:\n${past.map((l) => `  ${l.trim().slice(0, 160)}`).join("\n")}`);
  }
  const known = new Set(first ? ["../../liturgicalFeastGuides"] : imports(before));
  for (const i of imports(after)) need(known.has(i), `New import ${i}: change the text, not the code`);
  need((after.match(CODE) ?? []).length <= (before.match(CODE) ?? []).length, "New code in the page: change only the text");

  const oldLines = new Set([...before.split("\n"), ...git("show", `HEAD:${LIST}`).split("\n")]);
  problems.push(...styleProblems([...after.split("\n"), ...card(read(LIST), slug).entry.split("\n")].filter((l) => !oldLines.has(l) && !/^\s*(\/\/|\/?\*|\{\/\*)/.test(l))));

  // the language of the whole page, old paragraphs too; a yearly page answers only for what is new in it
  const oldText = new Set(was), written = is.filter((p) => !oldText.has(p));
  problems.push(...languageProblems(renewal ? written : is, { page: !renewal }));
  const facts = await factProblems(source, file, before);
  problems.push(...facts.problems);
  warnings.push(...(facts.warnings ?? []));
  const left = findHabits(is.filter((p) => oldText.has(p))).filter((h) => h.kind !== "pair");
  if (renewal && left.length) warnings.push(`${left.length} old sentences of this page sound empty or made for effect; rewrite or remove them:\n${[...new Set(left.map((h) => h.text))].slice(0, 40).map((t) => `  ${t.slice(0, 200)}`).join("\n")}`);

  const a = card(git("show", `HEAD:${LIST}`), slug), b = card(read(LIST), slug);
  need(a.rest === b.rest, `In ${LIST} only the entry of ${slug} may change`);
  for (const name of ["id", "slug", "date"]) need(a.entry.match(new RegExp(`^ {4}${name}: .*$`, "m"))?.[0] === b.entry.match(new RegExp(`^ {4}${name}: .*$`, "m"))?.[0], `${name} of the list entry must not change`);

  const old = links(before), now = links(after), pages = new Set([...read("public/sitemap.xml").matchAll(/<loc>https:\/\/guidecatholic\.com([^<]+)<\/loc>/g)].map((m) => m[1]));
  const lost = [...old].filter((l) => l.includes("catholicbibleonline.com") && !now.has(l));
  need(!lost.length, `Links to Catholic Bible Online were removed: ${lost.join(", ")}`);
  const fresh = [...now].filter((l) => !old.has(l));
  for (const l of fresh.filter((l) => l.startsWith("/"))) need(pages.has(l.split("#")[0]), `Internal link to a page that does not exist: ${l}`);
  await Promise.all(fresh.filter((l) => l.startsWith("https:") && !l.includes("${")).map(async (l) => {
    need(new URL(l).pathname !== "/", `Link to a specific page, not a homepage: ${l}`);
    try {
      const r = await fetch(l, { signal: AbortSignal.timeout(20000), headers: { "user-agent": "Mozilla/5.0 (compatible; link-check)" } });
      await r.body?.cancel();
      if (r.status === 404 || r.status === 410) problems.push(`Page not found (${r.status}): ${l}`);
      else if (!r.ok) warnings.push(`Answered ${r.status}, could not confirm: ${l}`);
    } catch (e) { warnings.push(`Did not open (${e.message}): ${l}`); }
  }));
  if (before === after) problems.push("Nothing changed in the page");
  return { problems, warnings };
}

const [command, slug] = process.argv.slice(2);
if (command === "next") {
  const day = done().filter((a) => a.date === today()), full = day.filter((a) => !a.year).length >= PER_DAY;
  const left = skipped(), y = day.some((a) => a.year) ? null : renewals().find((x) => !isPaused(x.slug, today(), left));
  if (!y && full) console.log(`DONE: ${PER_DAY} articles were already improved today`);
  else {
    const q = queue().find((x) => !isPaused(x.slug, today(), left) && !recent(x.slug) && !done().some((a) => a.slug === x.slug && !a.year));
    if (y) console.log(`RENEW FOR ${y.year} (part 3b)\nslug: ${y.slug}\nbranch: claude/improve-${today()}-${y.slug.replace(/\//g, "-")}\nfile: ${y.file}\nlook at: ${y.note}`);
    else console.log(q ? `slug: ${q.slug}\nfile: ${pageFile(q.slug)}\nlist entry: ${card(read(LIST), q.slug).entry ? LIST : "none to change, the Action updates it"}\nsearches: ${q.searches}\nlook at: ${q.note}${isSaint(pageFile(q.slug)) && !published(pageFile(q.slug)) ? `\nold text: the entry "${saintDay(q.slug)}" of ${SAINTS}/months/, only as a list of things to verify. Write the file above (part 3c)` : ""}` : "EMPTY: the queue needs new pages from Search Console");
  }
} else if ((command === "check" || command === "built") && slug) {
  const pages = pageFile(slug) ? await pagesOf(slug) : [{ slug }];
  const results = command === "check" ? [await check(slug)] : pages.map((p) => { const r = checkPage(p.slug); return pages.length > 1 ? { ...r, problems: r.problems.filter((x) => !DAYS_MAY.test(x)).map((x) => `${p.slug}: ${x}`) } : r; });
  const { title, summary } = results[0], problems = results.flatMap((r) => r.problems), warnings = results.flatMap((r) => r.warnings);
  warnings.forEach((w) => console.log(`Warning: ${w}`));
  problems.forEach((p) => console.log(`Problem: ${p}`));
  if (problems.length) process.exit(1);
  console.log(title ? `OK: ${title} (${summary})` : "OK");
} else if (command === "register" && slug) {
  const renewal = renewals().find((x) => x.slug === slug), pages = await pagesOf(slug);
  if (renewal || !card(read(LIST), slug).entry) for (const p of pages) { // the card on the blog list says the same
    const slugAt = new RegExp(`^(?: {4}| {2}\\{ .*?)"?slug"?: ${JSON.stringify(p.slug)},`, "m"); // some cards are written in one line
    const file = [LIST, "src/data/catholicFeastDateBlogPosts.ts", "src/data/saintOfDayBlogPosts.ts"].find((f) => slugAt.test(read(f)));
    if (!file) throw new Error(`${p.slug} has no card on the blog list`);
    const source = read(file), at = source.search(slugAt), end = source.slice(at).search(source.startsWith("  {", at) ? /$/m : /\n {2}\}/) + at;
    let entry = source.slice(at, end);
    for (const [name, value] of [["title", p.title], ["excerpt", p.description]]) entry = entry.replace(new RegExp(`((?:^ {4}|, )"?${name}"?:\\s*)${TEXT}`, "m"), (_, start) => start + JSON.stringify(value));
    fs.writeFileSync(path.join(root, file), source.slice(0, at) + entry + source.slice(end));
  }
  fs.writeFileSync(path.join(root, LOG), `${JSON.stringify([{ slug, ...(renewal && { year: Number(renewal.year) }), ...(pages.length > 1 && { pages: pages.map((p) => p.slug) }), date: today(), t: new Date().toISOString() }, ...done()], null, 1)}\n`);
} else if (command === "slug" && slug) {
  console.log([...yearly(), ...queue()].find((x) => x.slug.replace(/\//g, "-") === slug)?.slug ?? slug);
} else if (command === "urls" && slug) {
  console.log((pageFile(slug) ? await pagesOf(slug) : [{ slug }]).map((p) => `https://guidecatholic.com/blog/${p.slug}/`).join("\n"));
} else if (command === "calendar") { // the renewals due on a day, or how every yearly page is read
  if (slug) console.log(renewals(slug).map((x) => `${x.start} ${x.year} ${x.slug}`).join("\n"));
  else for (const x of yearly()) console.log(JSON.stringify({ ...x, file: pageFile(x.slug), pages: pageFile(x.slug) && await pagesOf(x.slug).then((l) => l.map(({ slug, title, description }) => ({ slug, title, description }))) }));
} else {
  console.error("Usage: node scripts/improve-article.mjs next | check <slug> | built <slug> | register <slug> | slug <name> | urls <slug> | calendar [date]");
  process.exit(1);
}
