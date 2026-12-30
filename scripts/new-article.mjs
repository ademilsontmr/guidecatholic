#!/usr/bin/env node
/**
 * The daily articles (docs/daily-articles.md). The writer delivers one file, src/data/faithGuides/<slug>.ts;
 * this script checks it and registers it on the site. Used by .github/workflows/daily-articles.yml.
 *
 *   node scripts/new-article.mjs date              today in New York, and how many daily articles it already has
 *   node scripts/new-article.mjs list              every article: slug | title
 *   node scripts/new-article.mjs check <slug>      prints OK or every problem (exit 1); opens the outside links
 *   node scripts/new-article.mjs built <slug>      after the build: words, links, headings and search data of the real page
 *   node scripts/new-article.mjs register <slug>   adds it to blogRoutes.ts, blogPosts.tsx and autoArticles.json
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";
import { parseBlogRoutes } from "./blog-routes.mjs";
import { factProblems, withoutFacts } from "./facts.mjs";
import { languageProblems } from "./natural-language.mjs";
import { checkPage, MIN_INTERNAL, MIN_OUTSIDE, MIN_WORDS, OFFICIAL, styleProblems } from "./page-quality.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const AUTO = "src/data/autoArticles.json";
const PER_DAY = 2;
const CBO = "catholicbibleonline.com";
const TEMPLATE = 'import("./pages/blog/LiturgicalFeastGuidePage"),\n    slugs: [\n';

/** Categories the writer may use, with the icon and colors of the card on the blog list. */
const CATEGORIES = {
  "Prayers & Devotions": ["Heart", "bg-rose-50", "text-rose-600"],
  "Saints & Intercession": ["Star", "bg-amber-50", "text-amber-600"],
  "Liturgy & Worship": ["Church", "bg-blue-50", "text-blue-600"],
  "Mass & Sacraments": ["Church", "bg-indigo-50", "text-indigo-600"],
  "Catholic Doctrine": ["BookOpen", "bg-blue-50", "text-blue-600"],
  "Bible & Faith": ["BookOpen", "bg-emerald-50", "text-emerald-600"],
  "Catholic Living": ["Home", "bg-green-50", "text-green-600"],
  "Family & Parenting": ["Users", "bg-orange-50", "text-orange-600"],
};

const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/New_York" });
const auto = () => JSON.parse(read(AUTO));
const file = (slug) => `src/data/faithGuides/${slug}.ts`;

async function load(slug) {
  const source = withoutFacts(read(file(slug)));
  if (/\b(import\s*\(|require\s*\(|process\b|globalThis|fetch\s*\(|eval\b)/.test(source.replace(/"(?:[^"\\\n]|\\.)*"/g, '""')))
    throw new Error("The file may only hold the text of the guide, no other code");
  const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } });
  return (await import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`)).default;
}

const strings = (v) => (typeof v === "string" ? [v] : v && typeof v === "object" ? Object.values(v).flatMap(strings) : []);

async function check(slug) {
  const problems = [], warnings = [];
  const need = (ok, text) => ok || problems.push(text);

  need(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug), "The slug may only have lowercase letters, numbers and hyphens");
  need(!/(^|-)(19|20)\d\d(-|$)/.test(slug), "No year in the slug");
  if (problems.length || !fs.existsSync(path.join(root, file(slug)))) return { problems: [...problems, `Missing or invalid ${file(slug)}`], warnings };

  const taken = new Set([...parseBlogRoutes(read("src/blogRoutes.ts")).keys(), ...[...read("src/blogRoutes.ts").matchAll(/^ {2}"([^"]+)": "/gm)].map((m) => m[1])]);
  need(!taken.has(slug), `/blog/${slug}/ already exists`);
  need(auto().filter((a) => a.date === today()).length < PER_DAY, `There are already ${PER_DAY} daily articles today`);

  const g = await load(slug);
  need(g.slug === slug, "slug must be the file name");
  need(g.datePublished === today(), `datePublished must be ${today()}`);
  need(!g.dateModified, "A new article has no dateModified");
  need(CATEGORIES[g.category], `category must be one of: ${Object.keys(CATEGORIES).join(", ")}`);
  for (const key of ["h1", "keywords", "crumb", "lede", "answer", "prayer"]) need(g[key]?.trim(), `${key} is empty`);
  need(g.title?.length >= 25 && g.title.length <= 70, `title has ${g.title?.length} characters; use 25 to 70`);
  need(g.description?.length >= 110 && g.description.length <= 165, `description has ${g.description?.length} characters; use 110 to 165`);
  need(/^\d+ min$/.test(g.readTime ?? ""), 'readTime must look like "9 min"');
  need(g.facts?.length >= 3, "At least 3 facts");
  need(g.timeline?.length >= 3, "At least 3 timeline items");
  need(g.sections?.length >= 4, "At least 4 sections");
  need(new Set(g.sections?.map((s) => s.id)).size === g.sections?.length, "Section ids must be unique");
  need(new Set(g.sections?.map((s) => s.heading?.trim().toLowerCase())).size === g.sections?.length, "Section headings must be different");
  need(g.sections?.some((s) => s.list?.length), "At least one section with a list");
  need(g.sections?.some((s) => s.table || s.callout), "At least one table or callout");
  const search = (g.keywords ?? "").split(",")[0].toLowerCase().match(/[a-z0-9]{4,}/g) ?? [];
  if (search.some((w) => !g.title?.toLowerCase().includes(w))) warnings.push(`The title does not have every word of the main search: ${search.join(" ")}`);
  need(g.faqs?.length >= 4, "At least 4 questions in faqs");
  need(g.related?.length >= 4, "At least 4 related links");

  const text = strings({ lede: g.lede, answer: g.answer, sections: g.sections, faqs: g.faqs, prayer: g.prayer });
  const words = text.join(" ").replace(/\{\{[^|}]*\|/g, " ").replace(/\[\[[^|\]]*\|/g, " ").split(/\s+/).filter((w) => /[a-z0-9]/i.test(w)).length;
  need(words >= MIN_WORDS, `${words} words; at least ${MIN_WORDS}`);
  if (/\b(as an ai|language model|ai-generated)\b/i.test(text.join(" "))) problems.push("Do not write about how the text was made");

  const all = strings(g);
  problems.push(...styleProblems(all));
  // the prayer is a prayer, and may be terse
  problems.push(...languageProblems(strings({ lede: g.lede, answer: g.answer, facts: g.facts, timeline: g.timeline, sections: g.sections, faqs: g.faqs })));
  const source = read(file(slug));
  const facts = await factProblems(source, file(slug));
  problems.push(...facts.problems);
  warnings.push(...(facts.warnings ?? []));
  const internal = new Set([...all.flatMap((s) => [...s.matchAll(/\[\[([^|\]]+)\|[^\]]+\]\]/g)].map((m) => m[1])), ...(g.related ?? []).map((r) => r.href).filter((h) => h.startsWith("/"))]);
  const outside = new Set([...all.flatMap((s) => [...s.matchAll(/\{\{([^|}]+)\|[^}]+\}\}/g)].map((m) => m[1])), ...(g.related ?? []).map((r) => r.href).filter((h) => !h.startsWith("/"))]);
  const pages = new Set([...read("public/sitemap.xml").matchAll(/<loc>https:\/\/guidecatholic\.com([^<]+)<\/loc>/g)].map((m) => m[1]));
  for (const link of internal) need(pages.has(link.split("#")[0]), `Internal link to a page that does not exist: ${link}`);
  need(internal.size >= MIN_INTERNAL, `${internal.size} internal links; at least ${MIN_INTERNAL}`);
  need(outside.size >= MIN_OUTSIDE, `${outside.size} links to other sites; at least ${MIN_OUTSIDE}`);
  need([...outside].some((l) => OFFICIAL.test(l)), "At least one link to an official source of the Church (vatican.va or usccb.org)");
  need(Math.max(internal.size, outside.size) <= 2 * Math.min(internal.size, outside.size), `Links out of balance: ${internal.size} internal and ${outside.size} to other sites; neither may be more than twice the other`);

  const urls = [];
  for (const link of outside) {
    try {
      const u = new URL(link);
      need(u.protocol === "https:", `Use https: ${link}`);
      need(u.pathname !== "/", `Link to a specific page, not a homepage: ${link}`);
      urls.push(u);
    } catch {
      problems.push(`Invalid link: ${link}`);
    }
  }
  const cbo = urls.filter((u) => u.hostname === CBO);
  need(cbo.length >= 2, `${cbo.length} links to ${CBO}; at least 2`);
  need(cbo.some((u) => u.pathname.startsWith("/bible/")), `At least one Bible chapter link to ${CBO}/bible/`);
  need(urls.some((u) => u.hostname !== CBO), "At least one outside source besides Catholic Bible Online");

  await Promise.all(
    urls.map(async (u) => {
      try {
        const r = await fetch(u, { signal: AbortSignal.timeout(20000), headers: { "user-agent": "Mozilla/5.0 (compatible; link-check)" } });
        await r.body?.cancel();
        if (r.status === 404 || r.status === 410) problems.push(`Page not found (${r.status}): ${u}`);
        else if (!r.ok) warnings.push(`Answered ${r.status}, could not confirm: ${u}`);
      } catch (e) {
        warnings.push(`Did not open (${e.message}): ${u}`);
      }
    }),
  );
  return { problems, warnings, words };
}

/** Replaces exactly one place in a file, or stops. */
function insert(f, marker, added) {
  const source = read(f);
  if (source.split(marker).length !== 2) throw new Error(`${f}: its format changed, update scripts/new-article.mjs`);
  fs.writeFileSync(path.join(root, f), source.replace(marker, () => marker + added));
}

async function register(slug) {
  const g = await load(slug);
  const [icon, bgColor, iconColor] = CATEGORIES[g.category];
  const id = Math.max(...[...read("src/data/blogPosts.tsx").matchAll(/^ {4}id: (\d+),/gm)].map((m) => Number(m[1]))) + 1;
  const q = JSON.stringify;
  insert("src/blogRoutes.ts", TEMPLATE, `      ${q(slug)},\n`);
  insert(
    "src/data/blogPosts.tsx",
    "export const blogPosts: BlogPost[] = [\n",
    `  {\n    id: ${id},\n    slug: ${q(slug)},\n    title: ${q(g.title)},\n    excerpt: ${q(g.description)},\n    date: ${q(g.datePublished)},\n    readTime: ${q(g.readTime)},\n    category: ${q(g.category)},\n    icon: ${icon},\n    bgColor: ${q(bgColor)},\n    iconColor: ${q(iconColor)}\n  },\n`,
  );
  const list = [{ slug, title: g.title, date: g.datePublished, t: new Date().toISOString() }, ...auto()];
  fs.writeFileSync(path.join(root, AUTO), `${JSON.stringify(list, null, 1)}\n`);
  console.log(g.title);
}

const [command, slug] = process.argv.slice(2);
if (command === "date") {
  console.log(`${today()} ${auto().filter((a) => a.date === today()).length}`);
} else if (command === "list") {
  const titles = new Map(["blogPosts.tsx", "popeBlogPosts.ts", "catholicFeastDateBlogPosts.ts"].flatMap((f) => [...read(`src/data/${f}`).matchAll(/"?slug"?: "([^"]+)",\s*"?title"?: "((?:[^"\\]|\\.)*)"/g)].map((m) => [m[1], m[2]])));
  for (const s of parseBlogRoutes(read("src/blogRoutes.ts")).keys()) if (!titles.has(s)) titles.set(s, "");
  for (const [s, t] of titles) console.log(`${s} | ${t}`);
} else if (command === "check" && slug) {
  const { problems, warnings, words } = await check(slug);
  warnings.forEach((w) => console.log(`Warning: ${w}`));
  if (problems.length) {
    problems.forEach((p) => console.log(`Problem: ${p}`));
    process.exit(1);
  }
  console.log(`OK, ${words} words`);
} else if (command === "built" && slug) {
  const { problems, summary } = checkPage(slug);
  problems.forEach((p) => console.log(`Problem: ${p}`));
  if (problems.length) process.exit(1);
  console.log(`OK, ${summary}`);
} else if (command === "register" && slug) {
  await register(slug);
} else {
  console.error("Usage: node scripts/new-article.mjs date | list | check <slug> | built <slug> | register <slug>");
  process.exit(1);
}
