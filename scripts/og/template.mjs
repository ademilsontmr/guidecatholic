/**
 * HTML for a 1200x630 share image (og:image): cream background, navy and gold, with the page description.
 * Rendered to JPEG with puppeteer by scripts/og/generate-og-images.mjs.
 */

const NAVY = "#0f263d";
const BLUE = "#0d4b92";
const GOLD = "#d5a015";
const GOLD_LIGHT = "#f1d27a";
const CREAM = "#faf8f2";
const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "'Helvetica Neue', Arial, sans-serif";

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Small gold medallion with a cross, as in the site logo. */
const logo = `
  <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d49b14"/><stop offset="1" stop-color="#f0b43c"/></linearGradient></defs>
    <circle cx="28" cy="28" r="28" fill="url(#g)"/>
    <path d="M28 15v26M15 28h26" stroke="${CREAM}" stroke-width="5" stroke-linecap="round"/>
  </svg>`;

/** Faint cross in the top-right corner, inside the decorative circle. */
const cross = `
  <svg class="cross" width="120" height="160" viewBox="0 0 60 80" aria-hidden="true">
    <path d="M30 4v72M10 26h40" stroke="${GOLD}" stroke-width="7" stroke-linecap="round" fill="none"/>
  </svg>`;

/**
 * Light layout: brand, category label, title (shrinks to fit two lines), the page description
 * (two lines at most), and a footer with the domain and a label.
 * @param {{ kicker: string, title: string, desc?: string, domain?: string }} p
 */
export function ogHtml({ kicker, title, desc = "", domain = "guidecatholic.com" }) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 1200px; height: 630px; }
  body {
    position: relative; overflow: hidden; background: ${CREAM};
    font-family: ${SANS}; padding: 56px 80px 44px; display: flex; flex-direction: column;
  }
  .topbar { position: absolute; left: 0; top: 0; width: 100%; height: 10px;
    background: linear-gradient(90deg, ${GOLD} 0 22%, ${NAVY} 22% 100%); }
  .circle { position: absolute; border-radius: 50%; background: rgba(213,160,21,0.10); }
  .c1 { width: 520px; height: 520px; right: -170px; top: -200px; }
  .c2 { width: 300px; height: 300px; right: -90px; bottom: -140px; }
  .cross { position: absolute; right: 64px; top: 70px; opacity: 0.12; }
  .brand { position: relative; display: flex; align-items: center; }
  .brand svg { flex-shrink: 0; margin-right: 18px; }
  .brand span { font-size: 24px; font-weight: 700; letter-spacing: 6px; color: ${NAVY}; }
  .main { position: relative; flex: 1; min-height: 0; max-width: 900px; display: flex; flex-direction: column; justify-content: center; }
  .kicker { align-self: flex-start; font-size: 20px; font-weight: 700; letter-spacing: 3px; text-transform: uppercase;
    color: ${BLUE}; background: rgba(13,75,146,0.08); border-radius: 999px; padding: 8px 20px; margin-bottom: 22px; }
  h1 { font-family: ${SERIF}; font-weight: 700; line-height: 1.12; color: ${NAVY}; font-size: 64px; }
  .desc { margin-top: 18px; font-size: 26px; line-height: 1.4; color: #4b5563;
    display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .foot { position: relative; border-top: 2px solid #e5e0d3; padding-top: 22px; display: flex; justify-content: space-between; align-items: center; }
  .domain { font-size: 24px; font-weight: 700; color: #4b5563; }
  .pill { font-size: 21px; font-weight: 700; background: ${NAVY}; color: ${GOLD_LIGHT}; border-radius: 999px; padding: 11px 26px; }
</style></head><body>
  <div class="topbar"></div><div class="circle c1"></div><div class="circle c2"></div>
  ${cross}
  <div class="brand">${logo}<span>GUIDE CATHOLIC</span></div>
  <div class="main">
    ${kicker ? `<div class="kicker">${esc(kicker)}</div>` : ""}
    <h1 id="t">${esc(title)}</h1>
    ${desc ? `<p class="desc">${esc(desc)}</p>` : ""}
  </div>
  <div class="foot"><span class="domain">${esc(domain)}</span><span class="pill">Free Catholic guide</span></div>
  <script>
  (() => {
    // Shrink the title until it fits in two lines (three for very long titles) and the space left.
    const t = document.getElementById("t");
    const main = document.querySelector(".main");
    let size = 64;
    const lines = () => Math.round(t.getBoundingClientRect().height / (size * 1.12));
    while (size > 40 && (lines() > 2 || main.scrollHeight > main.clientHeight)) {
      size -= 2;
      t.style.fontSize = size + "px";
    }
    // Still too tall: keep one line of the description, then drop it.
    const d = document.querySelector(".desc");
    if (d && main.scrollHeight > main.clientHeight) d.style.webkitLineClamp = "1";
    if (d && main.scrollHeight > main.clientHeight) d.remove();
  })();
  </script>
</body></html>`;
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
