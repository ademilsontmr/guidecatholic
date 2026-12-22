#!/usr/bin/env node
/**
 * Post-build static HTML prerender for Cloudflare Pages.
 * Renders every sitemap URL with React SSR — full content in HTML, no Puppeteer.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";
import {
  collectPrerenderRoutes,
  routeToOutputFile,
  injectPrerenderedHtml,
} from "./prerender-utils.mjs";
import { applyOgImage } from "./og/paths.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const distDir = path.join(root, "dist");
const serverEntry = path.join(root, ".ssg-build/server/entry-server.js");

const CONCURRENCY = 8;
const SKIP_PREFIXES = ["/quiz", "/checkout", "/get-result", "/result"];

const LOADING = `
    <style>
      #loading { position: fixed; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 20px; font: 16px system-ui, sans-serif; color: #44546a; }
      #root:not(:empty) + style + #loading { display: none; }
      #loading i { width: 32px; height: 32px; border: 4px solid #d9a514; border-top-color: transparent; border-radius: 50%; animation: loading-spin 1s linear infinite; }
      #loading p { opacity: 0; animation: loading-help 0s 10s forwards; }
      #loading a { color: #0c4b94; }
      @keyframes loading-spin { to { transform: rotate(360deg); } }
      @keyframes loading-help { to { opacity: 1; } }
    </style>
    <div id="loading"><i></i><p>Taking too long? <a href="">Reload the page</a></p></div>`;

async function main() {
  if (!fs.existsSync(serverEntry)) {
    console.error("Missing SSR bundle. Run: vite build --ssr src/entry-server.tsx --outDir .ssg-build/server");
    process.exit(1);
  }

  const templatePath = path.join(distDir, "index.html");
  if (!fs.existsSync(templatePath)) {
    console.error("Missing dist/index.html — run vite build first");
    process.exit(1);
  }

  const template = fs.readFileSync(templatePath, "utf8");
  const { render } = await import(pathToFileURL(serverEntry).href);

  let routes = collectPrerenderRoutes().filter((r) => !SKIP_PREFIXES.some((p) => r === p || r.startsWith(`${p}/`)));

  console.log(`Prerendering ${routes.length} routes (concurrency ${CONCURRENCY})...`);

  let ok = 0;
  let fail = 0;
  const errors = [];

  async function renderRoute(route) {
    try {
      const { html, helmet } = await render(route);
      if (!html || html.length < 200) {
        throw new Error(`Empty or tiny HTML (${html?.length ?? 0} bytes)`);
      }
      // React SSR occasionally emits a stray NUL inside multi-byte characters (seen in the footer heart).
      // Each page's share image (public/og/, from npm run generate:og) replaces the site-wide default.
      const pageHtml = applyOgImage(injectPrerenderedHtml(template, html.replace(/\u0000/g, ""), helmet), route);
      const outFile = routeToOutputFile(route);
      fs.mkdirSync(path.dirname(outFile), { recursive: true });
      fs.writeFileSync(outFile, pageHtml);
      ok++;
      if (ok % 50 === 0) console.log(`  ...${ok} pages`);
    } catch (err) {
      fail++;
      errors.push({ route, message: err?.message ?? String(err) });
    }
  }

  for (let i = 0; i < routes.length; i += CONCURRENCY) {
    const batch = routes.slice(i, i + CONCURRENCY);
    await Promise.all(batch.map(renderRoute));
  }

  console.log(`Done: ${ok} prerendered, ${fail} failed`);

  // Quiz and checkout screens only make sense once someone is taking the assessment. Give them an
  // empty, noindex shell so they never receive the homepage's prerendered HTML (wrong content,
  // homepage canonical, and a hydration mismatch); the app renders them in the browser.
  const shell = template
    .replace(/<meta data-rh="true" name="robots"[^>]*>/, '<meta data-rh="true" name="robots" content="noindex, follow" />')
    .replace(/<link data-rh="true" rel="canonical"[^>]*>\n?/, "")
    // Something to see until the app draws the page. Hidden by CSS as soon as #root has content.
    .replace('<div id="root"></div>', `<div id="root"></div>${LOADING}`);
  for (const route of ["/quiz/", "/checkout/", "/result/", "/get-result/"]) {
    const outFile = routeToOutputFile(route);
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, shell);
  }
  // With a 404.html, Cloudflare Pages answers 404 for anything missing. Without it, a missing /static/
  // file came back as the homepage with status 200, browsers kept that HTML as the code file, and the
  // page stayed blank. The shell still runs the app, so any route it knows is drawn as usual.
  fs.writeFileSync(path.join(distDir, "404.html"), shell);
  console.log("Wrote noindex app shells for /quiz/, /checkout/, /result/, /get-result/ and 404.html");
  if (errors.length > 0) {
    console.log("First failures:");
    errors.slice(0, 10).forEach((e) => console.log(`  ${e.route}: ${e.message}`));
  }

  // Verify sample
  const sample = routeToOutputFile("/blog/saint-of-the-day/may-29/");
  if (fs.existsSync(sample)) {
    const sampleHtml = fs.readFileSync(sample, "utf8");
    const hasContent = sampleHtml.includes("Maximinus") || sampleHtml.includes("Saint of the Day");
    console.log(`Sample ${sample}: ${sampleHtml.length} bytes, has content: ${hasContent}`);
  }

  if (fail > routes.length * 0.1) {
    process.exit(1);
  }
}

main();
