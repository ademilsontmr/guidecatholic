#!/usr/bin/env node
/**
 * The daily improvement of one older article (docs/improve-articles.md). The writer changes one page and its card
 * on the blog list; this script says which page is next and refuses any other change. Used by the writer and by
 * .github/workflows/daily-articles.yml. It compares the files on disk with the last commit.
 *
 *   node scripts/improve-article.mjs next            the next page of the queue, its file and the searches to answer
 *   node scripts/improve-article.mjs check <slug>    prints OK or every problem (exit 1); opens the new outside links
 *   node scripts/improve-article.mjs built <slug>    after the build: title, description and heading of the real page
 *   node scripts/improve-article.mjs register <slug> writes it in improvedArticles.json
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { parseBlogRoutes } from "./blog-routes.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const git = (...a) => execFileSync("git", a, { cwd: root, encoding: "utf8", maxBuffer: 1 << 28 });
const LOG = "src/data/improvedArticles.json", LIST = "src/data/blogPosts.tsx", DOC = "docs/improve-articles.md";
const REST = 60; // days before the same page may change again, so that its result can be measured
const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/New_York" });
const done = () => JSON.parse(read(LOG));
const recent = (slug) => done().find((a) => a.slug === slug && Date.parse(today()) - Date.parse(a.date) < REST * 864e5);

/** The queue: lines "| `slug` | searches | what to look at |" of the document. */
const queue = () => [...read(DOC).matchAll(/^\| `([a-z0-9/-]+)` \| ([^|]+) \| ([^|]+) \|$/gm)].map(([, slug, searches, note]) => ({ slug, searches: searches.trim(), note: note.trim() }));

/** The file that belongs only to this page, or null when several pages share it. */
function pageFile(slug) {
  const guide = `src/data/faithGuides/${slug}.ts`;
  if (fs.existsSync(path.join(root, guide))) return guide;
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

const links = (s) => new Set([...s.matchAll(/(?:\[\[|\{\{|(?:to|href)=\{?"|href: ")((?:https:\/|\/)[^"|\]}\s]+)/g)].map((m) => m[1]));
const imports = (s) => [...s.matchAll(/^import [^;]*?from "([^"]+)"/gm)].map((m) => m[1]);
const field = (s, name) => s.match(new RegExp(`^ {2,4}${name}: ("(?:[^"\\\\]|\\\\.)*")`, "m"))?.[1];
const CODE = /dangerouslySetInnerHTML|\bfetch\s*\(|\beval\s*\(|\bwindow\b|\bdocument\b|<script|<iframe|\bimport\s*\(/g;

async function check(slug) {
  const problems = [], warnings = [], need = (ok, text) => ok || problems.push(text);
  const file = pageFile(slug);
  if (!file) return { problems: [`${slug} has no file of its own: do not improve it here`], warnings };
  need(queue().some((q) => q.slug === slug), `${slug} is not in the queue of ${DOC}`);
  need(!recent(slug), `${slug} was already improved in the last ${REST} days`);

  const changed = git("status", "--porcelain", "--untracked-files=all", "--", "src", "scripts", "public", "docs", ".github", "monitor", "tests", "package.json", "package-lock.json", "index.html").split("\n").filter(Boolean).map((l) => l.slice(3));
  for (const f of changed) need(f === file || f === LIST, `Only ${file} and ${LIST} may change, not ${f}`);
  need(changed.includes(file), `${file} did not change`);

  const before = git("show", `HEAD:${file}`), after = read(file);
  need(after.length >= before.length * 0.9, `The page lost ${Math.round(100 - (after.length / before.length) * 100)}% of its text; keep what is good`);
  for (const name of ["slug", "datePublished", "category"]) need(field(before, name) === field(after, name), `${name} must not change`);
  const known = new Set(imports(before));
  for (const i of imports(after)) need(known.has(i), `New import ${i}: change the text, not the code`);
  need((after.match(CODE) ?? []).length <= (before.match(CODE) ?? []).length, "New code in the page: change only the text");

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

const plain = (s) => s.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
function built(slug) {
  const problems = [], html = read(`dist/blog/${slug}/index.html`);
  const title = plain(html.match(/<title[^>]*>([^<]*)/)?.[1] ?? "").replace(/\s*\|\s*Guide Catholic\s*$/, "");
  const description = plain(html.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/)?.[1] ?? "");
  if (title.length < 25 || title.length > 70) problems.push(`title has ${title.length} characters; use 25 to 70: ${title}`);
  if (description.length < 110 || description.length > 165) problems.push(`description has ${description.length} characters; use 110 to 165: ${description}`);
  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) problems.push("The page must have exactly one h1");
  if (!html.includes(`href="https://guidecatholic.com/blog/${slug}/"`)) problems.push("The canonical address changed");
  return { problems, warnings: [], title };
}

const [command, slug] = process.argv.slice(2);
if (command === "next") {
  if (done().some((a) => a.date === today())) console.log("DONE: an article was already improved today");
  else {
    const q = queue().find((x) => !done().some((a) => a.slug === x.slug));
    console.log(q ? `slug: ${q.slug}\nfile: ${pageFile(q.slug)}\nlist entry: ${LIST}\nsearches: ${q.searches}\nlook at: ${q.note}` : "EMPTY: the queue needs new pages from Search Console");
  }
} else if ((command === "check" || command === "built") && slug) {
  const { problems, warnings, title } = command === "check" ? await check(slug) : built(slug);
  warnings.forEach((w) => console.log(`Warning: ${w}`));
  problems.forEach((p) => console.log(`Problem: ${p}`));
  if (problems.length) process.exit(1);
  console.log(title ? `OK: ${title}` : "OK");
} else if (command === "register" && slug) {
  fs.writeFileSync(path.join(root, LOG), `${JSON.stringify([{ slug, date: today(), t: new Date().toISOString() }, ...done()], null, 1)}\n`);
} else {
  console.error("Usage: node scripts/improve-article.mjs next | check <slug> | built <slug> | register <slug>");
  process.exit(1);
}
