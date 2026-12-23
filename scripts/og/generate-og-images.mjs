#!/usr/bin/env node
/**
 * Share images (og:image, 1200x630 JPEG) for every prerendered page, from the page's own title.
 *
 *   npm run build              (the generator reads the titles from dist/)
 *   npm run generate:og        (writes public/og/**.jpg; only new or changed titles are rendered)
 *   npm run build              (the prerender step points each page's og:image at its image)
 *
 *   node scripts/og/generate-og-images.mjs --preview <outDir> <route> [<route>…]
 *                              (renders only those routes into outDir; public/og/ is left alone)
 *
 * Verse-of-the-day pages have their own design (verse-template.mjs): the verse beside a landscape.
 * Pages with their own photo keep it; the home page keeps the brand image; the Mass readings use
 * their own shared image. Uses the puppeteer dev dependency, so it runs locally, not on Cloudflare.
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import puppeteer from "puppeteer";
import { renderOg, splitTitle } from "./template.mjs";
import { renderVerse, VERSE_SCENES } from "./verse-template.mjs";
import { ROOT, OG_DIR, SITE, GENERIC_IMAGE, ogFile, ogKey, isReplaceableImage } from "./paths.mjs";

const DIST = path.join(ROOT, "dist");
const MANIFEST = path.join(OG_DIR, "manifest.json");
const CONCURRENCY = 4;
const DESIGN_VERSION = "3"; // bump to re-render every image after a template change

const VERSE_DESIGN_VERSION = "1"; // the same, for the verse-of-the-day images only
const VERSES = new Map(
  JSON.parse(fs.readFileSync(path.join(ROOT, "src/data/dailyVerses/index.json"), "utf8")).map((v) => [`/daily-verses/${v.slug}/`, v]),
);

const SKIP = [
  /^\/$/,
  /^\/blog\/page\//,
  /^\/(quiz|quiz-intro|checkout|result|get-result|lockscreen)\//,
  /^\/daily-mass-readings\//, // one shared Mass readings image
  /^\/daily-verses\/$/, // title changes every day
];

const argv = process.argv.slice(2);
const previewIdx = argv.indexOf("--preview");
const previewDir = previewIdx >= 0 ? path.resolve(argv[previewIdx + 1] ?? "") : null;
const previewRoutes = previewDir ? argv.filter((a, i) => i !== previewIdx + 1 && a.startsWith("/")) : [];
if (previewDir && !previewRoutes.length) {
  console.error("Usage: --preview <outDir> <route> [<route>…]");
  process.exit(1);
}

if (!fs.existsSync(path.join(DIST, "index.html"))) {
  console.error("Run npm run build first: the titles are read from dist/.");
  process.exit(1);
}

const decode = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

/** slug → category, from every blog post list in src/data. */
function readCategories() {
  const aliases = {};
  const catSrc = fs.readFileSync(path.join(ROOT, "src/lib/blogCategories.ts"), "utf8");
  for (const m of catSrc.matchAll(/^\s*(?:"([^"]+)"|(\w+)):\s*"([^"]+)",?$/gm)) aliases[m[1] ?? m[2]] = m[3];
  const map = {};
  const dataDir = path.join(ROOT, "src/data");
  for (const f of fs.readdirSync(dataDir)) {
    if (!/\.(ts|tsx)$/.test(f)) continue;
    const src = fs.readFileSync(path.join(dataDir, f), "utf8");
    // Each slug owns the text up to the next slug; its category is the first one in that stretch.
    const slugs = [...src.matchAll(/"?slug"?:\s*"([^"]+)"/g)];
    slugs.forEach((m, i) => {
      const chunk = src.slice(m.index, slugs[i + 1]?.index ?? src.length);
      const cat = chunk.match(/"?category"?:\s*"([^"]+)"/)?.[1];
      if (cat) map[m[1]] ??= aliases[cat] ?? cat;
    });
  }
  return map;
}

function kickerFor(route, title, categories) {
  if (route.startsWith("/blog/catholic-feast-days/")) return { kicker: "Catholic Feast Days", title };
  if (route === "/rosary/") return { kicker: "Rosary", title };
  const slug = route.match(/^\/blog\/([^/]+)\/$/)?.[1];
  return { kicker: (slug && categories[slug]) || "", title };
}

/** The label in the footer button, by kind of page. */
function pillFor(kicker) {
  if (kicker.startsWith("Saint of the Day")) return "Saint of the day";
  return "Free Catholic guide";
}

function collectPages(categories) {
  const pages = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) walk(path.join(dir, entry.name));
    }
    const file = path.join(dir, "index.html");
    if (!fs.existsSync(file)) return;
    const route = `/${path.relative(DIST, dir).split(path.sep).join("/")}/`.replace(/^\/\/$/, "/");
    if (SKIP.some((re) => re.test(route))) return;
    const html = fs.readFileSync(file, "utf8");
    const verse = VERSES.get(route);
    if (verse) {
      const [month, day] = verse.slug.split("-");
      const dayLabel = `${month[0].toUpperCase()}${month.slice(1)} ${day}`;
      pages.push({ route, kicker: "Verse of the Day", verse: { ...verse, dayLabel, scene: VERSE_SCENES[verse.slug] } });
      return;
    }
    if (/name="robots" content="noindex/.test(html)) return;
    const og = html.match(/property="og:image" content="([^"]+)"/g)?.pop()?.match(/content="([^"]+)"/)?.[1] ?? GENERIC_IMAGE;
    // A page already pointing at its own generated image (an earlier prerender applied it) still
    // needs it: only a real photo of its own means it has no share image to generate.
    if (!isReplaceableImage(og) && !og.startsWith(`${SITE}/og/`)) return; // keeps its own photo
    const rawTitle = html.match(/<title[^>]*>([^<]*)<\/title>/)?.[1];
    if (!rawTitle) return;
    const clean = decode(rawTitle)
      .replace(/\s*\|\s*Guide Catholic\s*$/, "")
      .replace(/\s+\|\s+/g, ": ")
      .trim();
    const saint = splitTitle(clean, null);
    const parts = saint.kicker ? saint : kickerFor(route, clean, categories);
    const desc = decode(html.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/)?.[1] ?? "").trim();
    pages.push({ route, ...parts, desc, pill: pillFor(parts.kicker) });
  };
  walk(DIST);
  return pages;
}

const categories = readCategories();
const pages = collectPages(categories);
const manifest = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, "utf8")) : {};
const hash = (p) => {
  const content = p.verse
    ? `verse${VERSE_DESIGN_VERSION}|${p.verse.dayLabel}|${p.verse.text}|${p.verse.ref}|${p.verse.scene}`
    : `${DESIGN_VERSION}|${p.kicker}|${p.title}|${p.desc}|${p.pill}`;
  return crypto.createHash("sha1").update(content).digest("hex").slice(0, 12);
};

const render = async (list, outFor) => {
  const browser = await puppeteer.launch({ headless: "new" });
  let done = 0;
  const worker = async () => {
    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
    while (list.length > 0) {
      const p = list.shift();
      await (p.verse ? renderVerse(page, p.verse) : renderOg(page, p));
      const out = outFor(p);
      fs.mkdirSync(path.dirname(out), { recursive: true });
      await page.screenshot({ path: out, type: "jpeg", quality: 80, clip: { x: 0, y: 0, width: 1200, height: 630 } });
      if (!previewDir) manifest[ogKey(p.route)] = hash(p);
      if (++done % 100 === 0) console.log(`  ...${done}`);
    }
    await page.close();
  };
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  await browser.close();
  return done;
};

if (previewDir) {
  const chosen = pages.filter((p) => previewRoutes.includes(p.route));
  const missing = previewRoutes.filter((r) => !chosen.some((p) => p.route === r));
  if (missing.length) console.warn(`Not found or skipped: ${missing.join(", ")}`);
  await render([...chosen], (p) => path.join(previewDir, `${ogKey(p.route).replace(/\//g, "__")}.jpg`));
  for (const p of chosen) {
    const f = path.join(previewDir, `${ogKey(p.route).replace(/\//g, "__")}.jpg`);
    console.log(`${path.relative(ROOT, f)}  ${Math.round(fs.statSync(f).size / 1024)} KB`);
  }
  process.exit(0);
}

const todo = pages.filter((p) => manifest[ogKey(p.route)] !== hash(p) || !fs.existsSync(ogFile(p.route)));

console.log(`${pages.length} pages need a share image; ${todo.length} new or changed.`);

if (todo.length > 0) {
  const done = await render(todo, (p) => ogFile(p.route));
  console.log(`Rendered ${done} images.`);
}

// Drop images of pages that no longer exist. Refuse to delete most of them at once: that means
// the dist/ that was read is incomplete or the page scan is broken, not that the pages are gone.
const live = new Set(pages.map((p) => ogKey(p.route)));
const stale = Object.keys(manifest).filter((key) => !live.has(key));
if (stale.length > 20 && stale.length > Object.keys(manifest).length / 10) {
  console.error(`Refusing to delete ${stale.length} of ${Object.keys(manifest).length} share images; check dist/ and the page scan.`);
  process.exit(1);
}
for (const key of stale) {
  if (live.has(key)) continue;
  delete manifest[key];
  fs.rmSync(path.join(OG_DIR, `${key}.jpg`), { force: true });
}
fs.writeFileSync(MANIFEST, `${JSON.stringify(Object.fromEntries(Object.entries(manifest).sort()), null, 0)}\n`);

const noKicker = pages.filter((p) => !p.kicker).map((p) => p.route);
console.log(`Pages without a category label: ${noKicker.length}${noKicker.length ? ` (e.g. ${noKicker.slice(0, 5).join(", ")})` : ""}`);
