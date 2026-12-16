/**
 * HTML for a 1200x630 share image (og:image): light cream background, beige circles with a gold cross,
 * navy and gold, in the site's own fonts (Playfair Display and Source Sans 3, latin subset, embedded
 * from scripts/og/fonts/ so the result does not depend on the fonts installed on this machine).
 * Rendered to JPEG with puppeteer by scripts/og/generate-og-images.mjs and generate-fixed-images.mjs:
 * call renderOg() rather than page.setContent(), so the fonts load before the title is fitted.
 */
import fs from "node:fs";

const NAVY = "#13294b";
const GOLD = "#e2ab1f";
const CREAM = "#faf6ee";
const BEIGE = "#f3e4bd";
const CROSS = "#ecd28a";

const font = (file) => fs.readFileSync(new URL(`./fonts/${file}`, import.meta.url)).toString("base64");
// Own family names: a font installed on this machine under the real name would win over the embedded one.
const FONTS = [
  ["OGSerif", 700, "playfair-700.woff2"],
  ["OGSans", 400, "sourcesans-400.woff2"],
  ["OGSans", 700, "sourcesans-700.woff2"],
]
  .map(([family, weight, file]) => `@font-face{font-family:${family};font-weight:${weight};src:url(data:font/woff2;base64,${font(file)}) format("woff2")}`)
  .join("");

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Gold medallion with a white cross, as in the site logo. */
const logo = `
  <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true">
    <circle cx="28" cy="28" r="28" fill="${GOLD}"/>
    <path d="M28 15v26M15 28h26" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>
  </svg>`;

/** Gold cross inside the top-right circle. */
const cross = `
  <svg class="cross" width="116" height="152" viewBox="0 0 116 152" aria-hidden="true">
    <path d="M58 8v136M8 48h100" stroke="${CROSS}" stroke-width="16" stroke-linecap="round"/>
  </svg>`;

/**
 * Layout: brand, category label, title (shrinks to fit two lines), the page description
 * (two lines at most), and a footer with the domain and a label for the kind of page.
 * @param {{ kicker?: string, title: string, desc?: string, pill?: string, domain?: string }} p
 */
export function ogHtml({ kicker = "", title, desc = "", pill = "Free Catholic guide", domain = "guidecatholic.com" }) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  ${FONTS}
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 1200px; height: 630px; }
  body {
    position: relative; overflow: hidden; background: ${CREAM};
    font-family: OGSans, 'Helvetica Neue', Arial, sans-serif; padding: 60px 80px; display: flex; flex-direction: column;
  }
  .topbar { position: absolute; left: 0; top: 0; width: 870px; height: 10px;
    background: linear-gradient(90deg, ${GOLD} 0 300px, ${NAVY} 300px 100%); }
  .circle { position: absolute; border-radius: 50%; background: ${BEIGE}; }
  .c1 { width: 560px; height: 560px; right: -220px; top: -200px; }
  .c2 { width: 440px; height: 440px; right: -220px; bottom: -320px; }
  .cross { position: absolute; right: 62px; top: 104px; }
  .brand { position: relative; display: flex; align-items: center; }
  .brand svg { flex-shrink: 0; margin-right: 20px; }
  .brand span { font-size: 27px; font-weight: 700; letter-spacing: 5.5px; color: ${NAVY}; }
  .main { position: relative; flex: 1; min-height: 0; max-width: 930px; display: flex; flex-direction: column; justify-content: center; }
  .kicker { align-self: flex-start; font-size: 21px; font-weight: 700; letter-spacing: 2.5px; text-transform: uppercase;
    color: ${NAVY}; background: #e4ebf5; border-radius: 999px; padding: 8px 22px; margin-bottom: 22px; }
  h1 { font-family: OGSerif, Georgia, serif; font-weight: 700; line-height: 1.14; color: ${NAVY}; font-size: 66px; }
  .desc { margin-top: 16px; font-size: 27px; line-height: 1.45; color: #5b6270;
    display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .foot { position: relative; border-top: 2px solid #e6e0d2; padding-top: 24px; display: flex; justify-content: space-between; align-items: center; }
  .domain { font-size: 26px; font-weight: 700; color: ${NAVY}; }
  .pill { font-size: 23px; font-weight: 700; background: ${NAVY}; color: ${GOLD}; border-radius: 999px; padding: 12px 28px; }
</style></head><body>
  <div class="topbar"></div><div class="circle c1"></div><div class="circle c2"></div>
  ${cross}
  <div class="brand">${logo}<span>GUIDE CATHOLIC</span></div>
  <div class="main">
    ${kicker ? `<div class="kicker">${esc(kicker)}</div>` : ""}
    <h1 id="t">${esc(title)}</h1>
    ${desc ? `<p class="desc">${esc(desc)}</p>` : ""}
  </div>
  <div class="foot"><span class="domain">${esc(domain)}</span><span class="pill">${esc(pill)}</span></div>
  <script>
  window.fitTitle = () => {
    // Shrink the title until it fits in two lines and the space left.
    const t = document.getElementById("t");
    const main = document.querySelector(".main");
    let size = 66;
    const lines = () => Math.round(t.getBoundingClientRect().height / (size * 1.14));
    while (size > 40 && (lines() > 2 || main.scrollHeight > main.clientHeight)) {
      size -= 2;
      t.style.fontSize = size + "px";
    }
    // Still too tall: keep one line of the description, then drop it.
    const d = document.querySelector(".desc");
    if (d && main.scrollHeight > main.clientHeight) d.style.webkitLineClamp = "1";
    if (d && main.scrollHeight > main.clientHeight) d.remove();
    return size;
  };
  </script>
</body></html>`;
}

/** Load the page into a puppeteer tab, wait for the embedded fonts, then fit the title. Returns the title size. */
export async function renderOg(page, props) {
  await page.setContent(ogHtml(props), { waitUntil: "load" });
  return page.evaluate(async () => {
    await Promise.all(["700 20px OGSerif", "400 20px OGSans", "700 20px OGSans"].map((f) => document.fonts.load(f)));
    await document.fonts.ready;
    return window.fitTitle();
  });
}

/**
 * Split a page title into the small label above it and the headline.
 * "Saint of the Day (December 13): St. Lucy …" → kicker "Saint of the Day · December 13", title "St. Lucy …".
 */
export function splitTitle(rawTitle, category) {
  const title = rawTitle.replace(/\s*\|\s*Guide Catholic\s*$/, "").trim();
  const saint = title.match(/^Saint of the Day \(([^)]+)\):\s*(.+)$/);
  if (saint) return { kicker: `Saint of the Day · ${saint[1]}`, title: saint[2] };
  return { kicker: category ?? "", title };
}
