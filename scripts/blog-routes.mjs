/** Reads the tables of src/blogRoutes.ts from its source text (also from old versions in git history). */

/** Articles: slug -> page file, e.g. "seven-sacraments" -> "src/pages/blog/SevenSacraments.tsx". */
export function parseBlogRoutes(source) {
  const file = (page) => `src/${page}.tsx`;
  const routes = new Map();
  for (const m of source.matchAll(/"([^"]+)": \(\) => import\("\.\/(pages\/[^"]+)"\)/g)) routes.set(m[1], file(m[2]));
  for (const m of source.matchAll(/page: \(\) => import\("\.\/(pages\/[^"]+)"\),\s*slugs: \[([^\]]*)\]/g)) {
    for (const [, slug] of m[2].matchAll(/"([^"]+)"/g)) routes.set(slug, file(m[1]));
  }
  if (!routes.size) throw new Error("No articles found in src/blogRoutes.ts: its format changed, update scripts/blog-routes.mjs");
  return routes;
}
