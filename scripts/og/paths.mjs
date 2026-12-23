/**
 * Where a page's generated share image lives, shared by the generator and the prerender step.
 * /blog/fat-tuesday/ → public/og/blog/fat-tuesday.jpg, served at https://guidecatholic.com/og/blog/fat-tuesday.jpg
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "../..");
export const OG_DIR = path.join(ROOT, "public/og");
export const SITE = "https://guidecatholic.com";
export const GENERIC_IMAGE = `${SITE}/og-image.png`;

/** "/blog/fat-tuesday/" → "blog/fat-tuesday"; the home page has no key. */
export function ogKey(route) {
  return route.replace(/^\/+|\/+$/g, "");
}

export function ogFile(route) {
  const key = ogKey(route);
  return key ? path.join(OG_DIR, `${key}.jpg`) : null;
}

/** Bump with a new image design, so social apps that cache by URL fetch the new images. */
export const OG_IMAGE_VERSION = "3";
const VERSE_IMAGE_VERSION = "4"; // verse-of-the-day images

export function ogUrl(route) {
  return `${SITE}/og/${ogKey(route)}.jpg?v=${ogKey(route).startsWith("daily-verses/") ? VERSE_IMAGE_VERSION : OG_IMAGE_VERSION}`;
}

/** Image URLs a generated image may replace: the site-wide default (with or without ?v=) and SVGs, which social apps do not show. */
export function isReplaceableImage(url) {
  return url.split("?")[0] === GENERIC_IMAGE || /\.svg(\?|$)/i.test(url);
}

/**
 * Point the page's og:image, twitter:image and Article JSON-LD image at its generated share image,
 * when one exists and the page does not already have its own photo.
 */
export function applyOgImage(html, route) {
  const file = ogFile(route);
  if (!file || !fs.existsSync(file)) return html;
  const url = ogUrl(route);
  return html
    .replace(/(<meta[^>]+(?:property="og:image"|name="twitter:image")[^>]+content=")([^"]+)(")/g, (m, a, src, b) =>
      isReplaceableImage(src) ? `${a}${url}${b}` : m,
    )
    .replace(/("image":")([^"]+)(")/g, (m, a, src, b) => (isReplaceableImage(src) ? `${a}${url}${b}` : m));
}
