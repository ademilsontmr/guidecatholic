/**
 * What every article must have in the finished page, new or improved (docs/daily-articles.md, part 4).
 * Reads dist/blog/<slug>/index.html, so it runs after the build. Used by new-article.mjs and improve-article.mjs.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { wrongWeekdays } from "./check-calendar.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
export const MIN_WORDS = 1000, MIN_INTERNAL = 5, MIN_OUTSIDE = 3;
/** The Church's own documents: every article rests on at least one. */
export const OFFICIAL = /^https:\/\/([a-z0-9-]+\.)*(vatican\.va|usccb\.org)\/./;

/** Phrases that sound like a machine and say nothing. */
const STOCK = /\b(delves?|delving|tapestry|(is|as) a testament to|in today's (fast-paced |modern |busy )?world|it(?: is|'s) (important|worth) (to note|noting)|embark(s|ing)? on|a beacon of|nestled|in conclusion|in summary|whether you(?: are|'re) a|let's (explore|dive)|dive into|unlock the|rich tapestry)\b/i;

/** Problems in new text: dates with the wrong weekday, dashes used as punctuation, and stock phrases. "March 10–18" is fine. */
export function styleProblems(texts) {
  const problems = [];
  for (const text of texts) {
    const dash = text.match(/.{0,30}(?:—|―|\s–\s|\s--\s).{0,30}/);
    if (dash) problems.push(`Dash in the text; use a comma, a colon, parentheses or a new sentence: "${dash[0].trim()}"`);
    const stock = text.replace(/’/g, "'").match(STOCK);
    for (const date of wrongWeekdays(text)) problems.push(`Wrong weekday: ${date}`);
    if (stock) problems.push(`Stock phrase; say it plainly: "${stock[0]}"`);
  }
  return problems;
}

/** Links of the template, not of the text: share buttons. */
const SHARE = /^https:\/\/(api\.whatsapp\.com|wa\.me|t\.me|(www\.)?facebook\.com\/sharer|x\.com\/intent|twitter\.com\/intent)/;

const plain = (s) => s.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const count = (s, re) => (s.match(re) ?? []).length;
const between = (n, min, max) => n >= min && n <= max;

export function checkPage(slug) {
  const problems = [], need = (ok, text) => ok || problems.push(text);
  const html = fs.readFileSync(path.join(root, `dist/blog/${slug}/index.html`), "utf8");
  const title = plain(html.match(/<title[^>]*>([^<]*)/)?.[1] ?? "").replace(/\s*\|\s*Guide Catholic\s*$/, "");
  const description = plain(html.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/)?.[1] ?? "");
  need(between(title.length, 25, 70), `title has ${title.length} characters; use 25 to 70: ${title}`);
  need(between(description.length, 110, 165), `description has ${description.length} characters; use 110 to 165: ${description}`);
  need(html.includes(`href="https://guidecatholic.com/blog/${slug}/"`), "The canonical address is missing or changed");
  for (const type of ["Article", "BreadcrumbList", "FAQPage"]) need(html.includes(`"@type":"${type}"`), `The page has no ${type} data for search engines`);

  // The article itself, without the ads, the menus and the list of contents
  const main = (html.match(/<main[\s\S]*<\/main>/)?.[0] ?? "").replace(/<(script|style|svg|nav|aside)\b[\s\S]*?<\/\1>/g, " ");
  const words = plain(main.replace(/<[^>]+>/g, " ")).split(/\s+/).filter((w) => /[a-z0-9]/i.test(w)).length;
  need(words >= MIN_WORDS, `${words} words; at least ${MIN_WORDS}`);
  need(count(html, /<h1[\s>]/g) === 1, "The page must have exactly one h1");
  need(count(main, /<h2[\s>]/g) >= 4, `${count(main, /<h2[\s>]/g)} headings (h2); at least 4`);
  need(!count(main, /<img(?![^>]*\salt=)[^>]*>/g), "An image has no alt text");

  const hrefs = [...new Set([...main.matchAll(/<a\b[^>]*\shref="([^"#]+)/g)].map((m) => plain(m[1])))];
  const internal = hrefs.filter((h) => h.startsWith("/")).length;
  const outside = hrefs.filter((h) => h.startsWith("https://") && !h.startsWith("https://guidecatholic.com") && !SHARE.test(h)).length;
  need(internal >= MIN_INTERNAL, `${internal} internal links; at least ${MIN_INTERNAL}`);
  need(outside >= MIN_OUTSIDE, `${outside} links to other sites; at least ${MIN_OUTSIDE}`);
  need(hrefs.some((h) => OFFICIAL.test(h)), "No link to an official source of the Church (vatican.va or usccb.org)");
  return { problems, warnings: [], title, summary: `${words} words, ${internal} internal and ${outside} outside links` };
}
