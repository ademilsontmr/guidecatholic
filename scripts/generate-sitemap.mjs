#!/usr/bin/env node
/**
 * Regenerate the URL list of public/sitemap.xml from App routes, src/data blog post metadata, and URL
 * fragment files. The <lastmod> written here is only a placeholder: generate-article-dates.mjs then sets
 * each page's real date.
 * Run: npm run generate:sitemap   (runs both)
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { BLOG_REDIRECT_ALIAS_PATHS } from "./blog-redirect-aliases.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const SITE = "https://guidecatholic.com";
const TODAY = new Date().toISOString().slice(0, 10);
const POSTS_PER_PAGE = 9;

function read(file) {
  return fs.readFileSync(path.join(root, file), "utf8");
}

function extractAppBlogPaths(appSource) {
  const skip = new Set([
    "/blog",
    "/blog/page/:page",
    "/blog/catholic-feast-days/:feastSlug",
    "/blog/saint-of-the-day/:dateSlug",
    "/blog/:articleSlug",
  ]);
  const paths = new Set();
  for (const m of appSource.matchAll(/path="(\/blog\/[^"]+)"/g)) {
    const p = m[1];
    if (skip.has(p) || p.includes(":")) continue;
    paths.add(p.endsWith("/") ? p : `${p}/`);
  }
  return [...paths].sort();
}

function readUrlFragments(relPath) {
  const raw = read(relPath).trim();
  if (!raw) return [];
  return raw
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const loc = line.match(/<loc>([^<]+)<\/loc>/)?.[1];
      const changefreq = line.match(/<changefreq>([^<]+)<\/changefreq>/)?.[1] ?? "yearly";
      const priority = line.match(/<priority>([^<]+)<\/priority>/)?.[1] ?? "0.8";
      if (!loc) return null;
      return { loc, changefreq, priority, lastmod: TODAY };
    })
    .filter(Boolean);
}

function urlBlock({ loc, lastmod, changefreq, priority }, compact = false) {
  if (compact) {
    return `  <url><loc>${loc}</loc><lastmod>${lastmod}</lastmod><changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>`;
  }
  return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
}

const appSource = read("src/App.tsx");
// Blog listing data lives in src/data (blogPosts.tsx spreads the pope / saint / feast arrays).
const blogSource = [
  "src/data/blogPosts.tsx",
  "src/data/popeBlogPosts.ts",
  "src/data/saintOfDayBlogPosts.ts",
  "src/data/catholicFeastDateBlogPosts.ts",
].map(read).join("\n");
const blogPaths = extractAppBlogPaths(appSource);
// Feast pages that redirect elsewhere are not listed on the blog.
const feastRedirects = new Set(
  [...read("src/lib/catholicFeastDateSlugs.ts").match(/FEAST_DATE_REDIRECTS[^{]*\{([\s\S]*?)\n\}/)[1].matchAll(/"([^"]+)": "/g)].map(
    (m) => `catholic-feast-days/${m[1]}`
  )
);
const listedSlugs = new Set([...blogSource.matchAll(/"?slug"?: "([^"]+)"/g)].map((m) => m[1]).filter((s) => !feastRedirects.has(s)));
const totalPages = Math.ceil(listedSlugs.size / POSTS_PER_PAGE);

const staticPages = [
  { loc: `${SITE}/`, changefreq: "weekly", priority: "1.0" },
  { loc: `${SITE}/daily-verses/`, changefreq: "daily", priority: "0.95" },
  { loc: `${SITE}/random-bible-verse/`, changefreq: "weekly", priority: "0.9" },
  { loc: `${SITE}/quiz-intro/`, changefreq: "monthly", priority: "0.9" },
  { loc: `${SITE}/blog/`, changefreq: "weekly", priority: "0.8" },
  { loc: `${SITE}/lockscreen/`, changefreq: "monthly", priority: "0.8" },
  { loc: `${SITE}/rosary/`, changefreq: "weekly", priority: "0.9" },
  { loc: `${SITE}/terms/`, changefreq: "yearly", priority: "0.3" },
  { loc: `${SITE}/privacy/`, changefreq: "yearly", priority: "0.3" },
  { loc: `${SITE}/contact/`, changefreq: "monthly", priority: "0.4" },
  { loc: `${SITE}/about/`, changefreq: "monthly", priority: "0.6" },
  { loc: `${SITE}/donate/`, changefreq: "monthly", priority: "0.5" },
].map((entry) => ({ ...entry, lastmod: TODAY }));

const paginationPages = [];
for (let i = 2; i <= totalPages; i++) {
  paginationPages.push({
    loc: `${SITE}/blog/page/${i}/`,
    lastmod: TODAY,
    changefreq: "weekly",
    priority: "0.7",
  });
}

const blogArticles = blogPaths
  .filter(
    (p) =>
      p !== "/blog/saint-of-the-day/" &&
      p !== "/blog/catholic-feast-days/" &&
      !BLOG_REDIRECT_ALIAS_PATHS.has(p)
  )
  .map((p) => ({
  loc: `${SITE}${p}`,
  lastmod: TODAY,
  changefreq: "monthly",
  priority: "0.8",
}));

const popeUrls = readUrlFragments("scripts/pope-sitemap-urls.txt");
const saintUrls = readUrlFragments("scripts/saint-of-day-sitemap-urls.txt");
const articleLocs = new Set(blogArticles.map((a) => a.loc));
const feastUrls = readUrlFragments("scripts/catholic-feast-dates-sitemap-urls.txt").filter((u) => !articleLocs.has(u.loc));

// All 366 days, with no year in the URL (see src/lib/dailyVersePaths.ts).
const dailyVersePages = JSON.parse(read("src/data/dailyVerses/index.json")).map(({ slug }) => ({
  loc: `${SITE}/daily-verses/${slug}/`,
  lastmod: TODAY,
  changefreq: "weekly",
  priority: "0.8",
}));

const massReadingsPages = ["", ...JSON.parse(read("src/data/massReadings/index.json")).map((d) => `${d.slug}/`)].map((p) => ({
  loc: `${SITE}/daily-mass-readings/${p}`,
  lastmod: TODAY,
  changefreq: p ? "weekly" : "daily",
  priority: p ? "0.8" : "0.95",
}));

const parts = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...staticPages.map((u) => urlBlock(u)),
  ...dailyVersePages.map((u) => urlBlock(u)),
  ...massReadingsPages.map((u) => urlBlock(u)),
  ...paginationPages.map((u) => urlBlock(u, true)),
  ...blogArticles.map((u) => urlBlock(u)),
  ...popeUrls.map((u) => urlBlock(u, true)),
  ...saintUrls.map((u) => urlBlock(u, true)),
  ...feastUrls.map((u) => urlBlock(u, true)),
  "</urlset>",
  "",
];

const outPath = path.join(root, "public/sitemap.xml");
fs.writeFileSync(outPath, parts.join("\n"));

const total =
  staticPages.length +
  dailyVersePages.length +
  massReadingsPages.length +
  paginationPages.length +
  blogArticles.length +
  popeUrls.length +
  saintUrls.length +
  feastUrls.length;

console.log(`Wrote ${outPath}`);
console.log(`  Static + legal: ${staticPages.length}`);
console.log(`  Blog pagination: ${paginationPages.length} (pages 2–${totalPages})`);
console.log(`  Blog articles: ${blogArticles.length}`);
console.log(`  Popes: ${popeUrls.length}`);
console.log(`  Saint of the day: ${saintUrls.length}`);
console.log(`  Feast dates: ${feastUrls.length}`);
console.log(`  Total URLs: ${total}`);
