/**
 * HTML for a 1200x630 share image (og:image), in the site's navy and gold.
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

/** Large faint cross in the corner, for depth. */
const watermark = `
  <svg class="wm" width="420" height="420" viewBox="0 0 100 100" aria-hidden="true">
    <path d="M50 6v88M22 34h56" stroke="${GOLD}" stroke-width="7" stroke-linecap="round" fill="none"/>
  </svg>`;

/**
 * @param {{ kicker: string, title: string, domain?: string }} p
 */
export function ogHtml({ kicker, title, domain = "guidecatholic.com" }) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 1200px; height: 630px; }
  body {
    position: relative; overflow: hidden;
    background: radial-gradient(ellipse 70% 80% at 22% 30%, rgba(213,160,21,0.16), rgba(213,160,21,0) 70%),
                linear-gradient(135deg, ${NAVY} 0%, ${BLUE} 100%);
    font-family: ${SANS}; color: ${CREAM};
    padding: 64px 80px 56px;
    display: flex; flex-direction: column;
  }
  .wm { position: absolute; right: -120px; bottom: -110px; opacity: 0.07; }
  .brand { display: flex; align-items: center; gap: 18px; }
  .brand svg { flex-shrink: 0; margin-right: 18px; }
  .brand span { font-size: 24px; font-weight: 700; letter-spacing: 6px; color: ${GOLD_LIGHT}; }
  .main { flex: 1; min-height: 0; padding: 28px 0; display: flex; flex-direction: column; justify-content: center; max-width: 960px; }
  .kicker { align-self: flex-start; font-size: 22px; font-weight: 700; letter-spacing: 3px; text-transform: uppercase;
    color: ${GOLD_LIGHT}; border: 2px solid rgba(241,210,122,0.55); border-radius: 999px; padding: 8px 20px; margin-bottom: 26px; }
  h1 { font-family: ${SERIF}; font-weight: 700; line-height: 1.12; color: ${CREAM}; font-size: 72px; }
  .bar { width: 96px; height: 5px; border-radius: 3px; background: ${GOLD}; margin-top: 30px; }
  .foot { font-size: 26px; font-weight: 700; color: ${GOLD_LIGHT}; }
</style></head><body>
  ${watermark}
  <div class="brand">${logo}<span>GUIDE CATHOLIC</span></div>
  <div class="main">
    ${kicker ? `<div class="kicker">${esc(kicker)}</div>` : ""}
    <h1 id="t">${esc(title)}</h1>
    <div class="bar"></div>
  </div>
  <div class="foot">${esc(domain)}</div>
  <script>
  (() => {
    // Shrink the title until it fits in three lines and the space available.
    const t = document.getElementById("t");
    const main = document.querySelector(".main");
    let size = 72;
    const kicker = document.querySelector(".kicker");
    const lines = () => Math.round(t.getBoundingClientRect().height / (size * 1.12));
    // Space for the title: the main area minus its padding, the label above and the bar below.
    const room = () => main.clientHeight - 56 - (kicker ? kicker.offsetHeight + 26 : 0) - 35;
    while (size > 40 && (lines() > 3 || t.getBoundingClientRect().height > room())) {
      size -= 2;
      t.style.fontSize = size + "px";
    }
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
