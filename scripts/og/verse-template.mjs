/**
 * Share image of a verse-of-the-day page: the whole verse beside a light, hopeful landscape.
 * The scene is chosen in verse-scenes.json; its colours, light and details are drawn from the day's
 * own seed, so no two days share a picture and the same day always gets the same one.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DIR = path.dirname(fileURLToPath(import.meta.url));
const font = (n) => fs.readFileSync(path.join(DIR, "fonts", n)).toString("base64");
const FONTS = [
  ["OGSerif", 700, "playfair-700.woff2"],
  ["OGSans", 700, "sourcesans-700.woff2"],
]
  .map(([f, w, n]) => `@font-face{font-family:${f};font-weight:${w};src:url(data:font/woff2;base64,${font(n)})}`)
  .join("");

export const VERSE_SCENES = JSON.parse(fs.readFileSync(path.join(DIR, "verse-scenes.json"), "utf8"));

/** Random numbers that depend only on the day. */
function random(seed) {
  let s = 2166136261;
  for (const c of seed) s = Math.imul(s ^ c.charCodeAt(0), 16777619);
  const next = () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const r = (a = 0, b = 1) => a + next() * (b - a);
  r.pick = (list) => list[Math.floor(next() * list.length)];
  return r;
}

// ——— Shared pieces. The verse fills x 64–674, y 108–460: only sky and far ground go behind it. ———
const SKIES = [
  ["#fdeccb", "#fef9ec"], ["#e3eefa", "#fdf9ef"], ["#fde8e0", "#fffaf3"], ["#e4f3ee", "#fdfbef"],
  ["#eee9f8", "#fef8ef"], ["#fdf1d2", "#fffcf2"], ["#dff1f5", "#fef9ec"], ["#fbe7ee", "#fff9f0"],
];
const HILLS = [
  ["#cfdfb8", "#dfe9c9", "#eef3de"], ["#d9d8ae", "#e7e5c4", "#f4f1dc"], ["#bfdccb", "#d3e8d9", "#e9f4ea"],
  ["#ecc79b", "#f3d8b4", "#fae9d0"], ["#d3cde6", "#e0dcef", "#f0edf7"], ["#c7dbe4", "#d9e8ee", "#ebf3f5"],
  ["#e9c4b4", "#f1d5c8", "#f9e8df"],
];
const GREENS = [["#7fa468", "#96b87d", "#aecb95"], ["#6f9d7b", "#89b393", "#a5c9ac"], ["#96a657", "#abb96f", "#c3cd8d"]];
const BLOOMS = [["#e58a8a", "#efa9a0", "#f4c2b4"], ["#e9b04a", "#f2c76e", "#f7dc9b"], ["#a58fd0", "#bdabdf", "#d6caec"], ["#e48fb3", "#eeabc6", "#f6cbdc"], ["#7fb0d6", "#9ec4e2", "#c0daee"], ["#e98f5f", "#f2ab80", "#f7c8a7"]];
const f1 = (n) => n.toFixed(1);

const sky = (r) => r.pick(SKIES);
const sun = (x, y, R, c = "#f6c445", g = "#fff1bf") =>
  `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(R * 2.7)}" fill="${g}" opacity=".45"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(R * 1.8)}" fill="${g}" opacity=".7"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(R)}" fill="${c}"/>`;
const anySun = (r, x0 = 800, x1 = 1110, y0 = 165, y1 = 250) =>
  sun(r(x0, x1), r(y0, y1), r(38, 60), r.pick(["#f6c445", "#f8cf63", "#f9d27a", "#f5b95a", "#f7c3a0"]));
function rays(r, x, y, n = 13, color = "#fff", opacity = 0.55) {
  const w = r(0.028, 0.045), turn = r(0, 0.4);
  let o = "";
  for (let i = 0; i < n * 2; i++) {
    const a = turn + (i * Math.PI) / n;
    o += `<path d="M${f1(x)} ${f1(y)}L${f1(x + 1500 * Math.cos(a - w))} ${f1(y + 1500 * Math.sin(a - w))}L${f1(x + 1500 * Math.cos(a + w))} ${f1(y + 1500 * Math.sin(a + w))}z"/>`;
  }
  return `<g fill="${color}" opacity="${opacity}">${o}</g>`;
}
/** A band of rolling land from edge to edge. */
function land(r, y, amp, color) {
  const a = [0, 1, 2, 3, 4].map(() => r(-amp, amp));
  return `<path d="M0 ${f1(y + a[0])}C200 ${f1(y + a[1])} 380 ${f1(y - a[1])} 600 ${f1(y + a[2])}S980 ${f1(y - a[3])} 1200 ${f1(y + a[4])}V630H0z" fill="${color}"/>`;
}
/** Hills that rise only on the right, behind the main subject. */
const rise = (r, y, color, x = r(560, 700)) =>
  `<path d="M${f1(x)} 540Q${f1(x + r(110, 200))} ${f1(y + r(-14, 14))} ${f1(x + r(270, 350))} ${f1(y + r(10, 50))}T1200 ${f1(y + r(-20, 40))}V560H${f1(x)}z" fill="${color}"/>`;
const bird = (x, y, s, c = "#6d5f55") =>
  `<path d="M${f1(x - s)} ${f1(y - s * 0.35)}q${f1(s * 0.55)} ${f1(-s * 0.35)} ${f1(s)} ${f1(s * 0.35)}q${f1(s * 0.45)} ${f1(-s * 0.7)} ${f1(s)} ${f1(-s * 0.35)}q${f1(-s * 0.5)} ${f1(-s * 0.02)} ${f1(-s)} ${f1(s * 0.72)}q${f1(-s * 0.4)} ${f1(-s * 0.6)} ${f1(-s)} ${f1(-s * 0.72)}z" fill="${c}"/>`;
function flock(r, n, x0 = 730, x1 = 1130, y0 = 130, y1 = 260, c = "#8a7a68") {
  let o = "";
  for (let i = 0; i < n; i++) o += bird(r(x0, x1), r(y0, y1), r(11, 24), c);
  return o;
}
const cloud = (x, y, s, c = "#fff", o = 0.9) =>
  `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s * 10) / 10})" fill="${c}" opacity="${o}"><ellipse rx="70" ry="22"/><circle cx="-28" cy="-14" r="24"/><circle cx="8" cy="-26" r="32"/><circle cx="40" cy="-10" r="20"/></g>`;
const leaf = (x, y, s, a, c) => `<path transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)}) scale(${s.toFixed(2)})" d="M0 0Q-9 -14 0 -30Q9 -14 0 0z" fill="${c}"/>`;
const roundTree = (x, y, s, c, t = "#8d6a4f") =>
  `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s.toFixed(2)})"><path d="M-4 0L-3 -46H3L4 0z" fill="${t}"/><circle cy="-66" r="32" fill="${c[0]}"/><circle cx="-19" cy="-50" r="21" fill="${c[1]}"/><circle cx="20" cy="-54" r="21" fill="${c[1]}"/><circle cx="-5" cy="-80" r="18" fill="${c[2]}"/></g>`;
const cypress = (x, y, s, c) =>
  `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s.toFixed(2)})"><path d="M-3 0V-12H3V0z" fill="#8d6a4f"/><path d="M0 -110Q22 -50 13 -14Q0 -4 -13 -14Q-22 -50 0 -110z" fill="${c[0]}"/><path d="M0 -110Q12 -50 6 -10Q0 -6 -2 -10Q-6 -60 0 -110z" fill="${c[1]}"/></g>`;
const grass = (r, n, y0, y1, c, x0 = 620) => {
  let o = "";
  for (let i = 0; i < n; i++) { const x = r(x0, 1190), y = r(y0, y1), h = r(12, 30); o += `<path d="M${f1(x)} ${f1(y)}q${f1(r(-4, 4))} ${f1(-h * 0.6)} ${f1(r(-8, 8))} ${f1(-h)}" stroke="${r.pick(c)}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`; }
  return o;
};
const wheatStalk = (r, x, b, h, c) => {
  const t = r(-14, 18);
  let o = `<path d="M${f1(x)} ${b}Q${f1(x)} ${f1(b - h * 0.6)} ${f1(x + t)} ${f1(b - h)}" stroke="${c}" stroke-width="3" fill="none"/>`;
  for (let k = 0; k < 6; k++) for (const s of [-1, 1]) o += `<ellipse transform="translate(${f1(x + t + s * 5)} ${f1(b - h + k * 11)}) rotate(${s * 28})" rx="4" ry="8.5" fill="${c}"/>`;
  return o + `<ellipse cx="${f1(x + t)}" cy="${f1(b - h - 9)}" rx="4" ry="9" fill="${c}"/>`;
};
const house = (x, y, w, h, wall, roof, r) => {
  let o = `<rect x="${f1(x)}" y="${f1(y - h)}" width="${f1(w)}" height="${f1(h + 24)}" fill="${wall}"/><path d="M${f1(x - 8)} ${f1(y - h)}L${f1(x + w / 2)} ${f1(y - h - w * r(0.38, 0.6))}L${f1(x + w + 8)} ${f1(y - h)}z" fill="${roof}"/>`;
  const n = w > 62 ? 2 : 1;
  for (let i = 0; i < n; i++) o += `<rect x="${f1(x + (w / (n + 1)) * (i + 1) - 7)}" y="${f1(y - h + 14)}" width="14" height="18" rx="7" fill="#ffe39a"/>`;
  return o + (h > 58 ? `<rect x="${f1(x + w / 2 - 8)}" y="${f1(y - 24)}" width="16" height="34" rx="8" fill="${roof}"/>` : "");
};
const flame = (x, y, s) =>
  `<circle cx="${x}" cy="${y - 16 * s}" r="${46 * s}" fill="#ffe9a8" opacity=".45"/><circle cx="${x}" cy="${y - 16 * s}" r="${28 * s}" fill="#ffe08a" opacity=".55"/><path transform="translate(${x} ${y}) scale(${s})" d="M0 0C-15 -8 -10 -24 0 -42C10 -24 15 -8 0 0z" fill="#f4a63a"/><path transform="translate(${x} ${y}) scale(${s})" d="M0 -2C-7 -8 -5 -16 0 -26C5 -16 7 -8 0 -2z" fill="#fff0b8"/>`;
const starShape = (x, y, R, c, o = 1) =>
  `<path transform="translate(${f1(x)} ${f1(y)}) scale(${(R / 10).toFixed(2)})" d="M0 -10Q1.4 -1.4 10 0Q1.4 1.4 0 10Q-1.4 1.4 -10 0Q-1.4 -1.4 0 -10z" fill="${c}" opacity="${o}"/>`;

// ——— Scenes: each returns [top sky colour, bottom sky colour, drawing]. ———
const scenes = {
  sunrise(r) {
    const h = r.pick(HILLS), x = r(860, 1020), y = r(405, 440), R = r(66, 92);
    let front = "";
    if (r() < 0.5) {
      let cx = r(690, 730);
      while (cx < 1110) { const w = r(28, 62), t = r(28, 66); front += `<rect x="${f1(cx)}" y="${f1(474 - t)}" width="${f1(w)}" height="${f1(t + 30)}" fill="${h[0]}"/>`; if (r() < 0.35) front += `<path d="M${f1(cx)} ${f1(474.5 - t)}a${f1(w / 2)} ${f1(w / 2)} 0 0 1 ${f1(w)} 0z" fill="${h[0]}"/>`; cx += w + r(-4, 12); }
    } else for (let i = 0; i < 4; i++) front += cypress(r(700, 1160), r(490, 505), r(0.5, 0.95), r.pick(GREENS));
    return [...r.pick([SKIES[0], SKIES[2], SKIES[5], SKIES[7]]), rays(r, x, y) + sun(x, y, R, r.pick(["#f6c445", "#f8b95c", "#f7cf6a", "#f5ab7a"])) + (r() < 0.5 ? flock(r, 3) : cloud(r(1050, 1130), r(150, 200), 0.7)) + land(r, 500, 12, h[1]) + front + land(r, 520, 12, h[0]) + land(r, 552, 14, h[2])];
  },
  tree(r) {
    const c = r.pick([...BLOOMS, ...GREENS]), h = r.pick(HILLS.slice(0, 3)), x = r(940, 1010), heart = r() < 0.4;
    let l = "";
    for (let i = 0; i < 150; i++) {
      const a = r(0, 6.28), d = Math.sqrt(r()), px = x + d * 158 * Math.cos(a), py = 245 + d * 112 * Math.sin(a), s = r(0.7, 1.35), col = r.pick(c);
      l += heart ? `<path transform="translate(${f1(px)} ${f1(py)}) rotate(${f1(r(-25, 25))}) scale(${s.toFixed(2)})" d="M0 10C-14 0-10-11-3-10-1-10 0-8 0-6 0-8 1-10 3-10 10-11 14 0 0 10z" fill="${col}"/>` : i % 2 ? leaf(px, py, s, r(0, 360), col) : `<circle cx="${f1(px)}" cy="${f1(py)}" r="${f1(s * 13)}" fill="${col}" opacity=".85"/>`;
    }
    let fall = "";
    for (let i = 0; i < 9; i++) fall += leaf(r(750, 1170), r(400, 510), r(0.4, 0.7), r(0, 360), r.pick(c));
    return [...sky(r), anySun(r, 730, 770, 300, 420) + land(r, 505, 14, h[1]) + `<path d="M${x - 13} 512Q${x - 1} 410 ${x - 9} 300L${x + 9} 300Q${x + 5} 410 ${x + 21} 512z" fill="#8d6a4f"/><path d="M${x - 3} 380Q${x - 45} 340 ${x - 75} 300M${x + 1} 360Q${x + 45} 320 ${x + 75} 280" stroke="#8d6a4f" stroke-width="7" fill="none"/>` + l + fall + land(r, 545, 14, h[2])];
  },
  wheat(r) {
    const cs = r.pick([["#dca437", "#e8ba55", "#c98f2b"], ["#d9a94e", "#efc873", "#c7963f"], ["#c9a24a", "#dfbf6d", "#b58a35"]]);
    let w = "";
    const n = Math.round(r(34, 50)), curve = r(0.4, 1);
    for (let i = 0; i < n; i++) w += wheatStalk(r, 620 + (i * 580) / n + r(0, 8), 590, 110 + r(0, 130) * Math.pow(i / n, curve) + i * 1.4, cs[i % 3]);
    return [...r.pick([SKIES[0], SKIES[1], SKIES[5], SKIES[6]]), anySun(r, 790, 1060, 180, 260) + flock(r, Math.round(r(1, 4)), 760, 1130, 120, 190, "#b58a4a") + land(r, 485, 12, "#f3dfa8") + w + land(r, 566, 10, "#fbf0cd")];
  },
  sea(r) {
    const x = r(820, 960), w = r.pick([["#a9d3dc", "#d3ebef"], ["#9fcbd9", "#cde6ee"], ["#b5d8d2", "#dcefea"], ["#b4c9e4", "#d9e4f2"]]);
    let glow = "";
    for (let i = 0; i < 32; i++) { const k = r(30, 135); glow += `<rect x="${f1(x - k / 2 + r(-34, 34))}" y="${f1(478 + i * 2.6)}" width="${f1(k)}" height="3" rx="2" fill="#fff" opacity="${(0.85 - i * 0.017).toFixed(2)}"/>`; }
    const bx = r(960, 1110), s = r(0.8, 1.15), sail = r.pick(["#fffdf6", "#f7d9a8", "#f2b8a0", "#e9a24f"]), hull = r.pick(["#8a5a3c", "#7a4e52", "#5f7486", "#9a6b45"]);
    const boat = `<g transform="translate(${f1(bx)} 508) scale(${s.toFixed(2)})"><path d="M-62 0H62q-14 34 -36 34h-56q-24 0 -32 -34z" fill="${hull}"/><path d="M0 -4V-116" stroke="#6d4630" stroke-width="5"/><path d="M6 -110q52 46 50 94h-50z" fill="${sail}"/><path d="M-6 -92q-34 34 -36 76h36z" fill="#f6e7c6"/><path d="M-76 40H76" stroke="#fff" stroke-width="3" opacity=".7"/></g>`;
    return [...sky(r), sun(x, r(385, 425), r(48, 66), r.pick(["#f9d27a", "#f7bd72", "#f6c98d"])) + (r() < 0.6 ? cloud(r(1000, 1120), r(150, 230), r(0.5, 0.9)) : flock(r, 4)) + `<path d="M690 470Q${f1(r(740, 790))} ${f1(r(415, 440))} 840 470zM${f1(r(980, 1030))} 470Q1100 ${f1(r(385, 430))} 1200 ${f1(r(425, 450))}V470z" fill="#b9d0d3"/><rect y="468" width="1200" height="162" fill="${w[0]}"/>` + glow + boat + land(r, 574, 6, w[1])];
  },
  mountains(r) {
    const c = r.pick([["#b7c8de", "#94acc9"], ["#c6c0dd", "#a69cc6"], ["#b5d0cb", "#8db3ab"], ["#e2c3b4", "#c99f8c"]]), g = r.pick(HILLS.slice(0, 3));
    const peak = (x, y, w, col) => `<path d="M${f1(x - w)} 560L${f1(x)} ${f1(y)}L${f1(x + w)} 560z" fill="${col}"/><path d="M${f1(x)} ${f1(y)}L${f1(x - w * 0.2)} ${f1(y + (560 - y) * 0.2)}l${f1(w * 0.12)} -8l${f1(w * 0.1)} 20l${f1(w * 0.12)} -18l${f1(w * 0.06)} 6z" fill="#fff"/>`;
    const eagle = r() < 0.5 ? bird(r(760, 900), r(140, 180), r(28, 46), "#5b4a3a") : flock(r, 3, 740, 950, 130, 200);
    return [...sky(r), anySun(r, 1000, 1110, 160, 210) + peak(r(880, 950), r(215, 265), r(230, 270), c[0]) + peak(r(1080, 1150), r(265, 320), r(200, 240), c[0]) + peak(r(1000, 1060), r(330, 370), r(200, 260), c[1]) + peak(r(810, 850), r(370, 410), r(130, 160), c[1]) + eagle + land(r, 512, 14, g[0]) + cypress(r(760, 850), 530, r(0.4, 0.6), GREENS[1]) + cypress(r(1090, 1160), 535, r(0.5, 0.7), GREENS[1]) + land(r, 552, 12, g[2])];
  },
  garden(r) {
    const c1 = r.pick(BLOOMS), c2 = r.pick(BLOOMS), g = r.pick(GREENS), h = r.pick(HILLS.slice(0, 3));
    let o = "";
    const n = Math.round(r(11, 16));
    for (let i = 0; i < n; i++) {
      const x = 700 + (i * 470) / n + r(-10, 14), y = 590, t = r(110, 260) * (0.6 + (0.4 * i) / n), c = r() < 0.6 ? c1 : c2, k = Math.floor(r(0, 3)), top = y - t, s = r(0.85, 1.35);
      o += `<path d="M${f1(x)} ${y}Q${f1(x + r(-14, 14))} ${f1(y - t / 2)} ${f1(x)} ${f1(top)}" stroke="${g[0]}" stroke-width="4" fill="none"/>` + leaf(x, y - t * 0.35, s * 1.1, r(35, 60), g[1]) + leaf(x, y - t * 0.5, s, r(-60, -35), g[2]);
      if (k === 0) { let p = ""; for (let j = 0; j < 8; j++) p += `<ellipse transform="rotate(${j * 45})" cy="-15" rx="6.5" ry="13" fill="${c[j % 2]}"/>`; o += `<g transform="translate(${f1(x)} ${f1(top)}) scale(${s.toFixed(2)})">${p}<circle r="8" fill="#f2c14e"/></g>`; }
      else if (k === 1) o += `<g transform="translate(${f1(x)} ${f1(top)}) scale(${s.toFixed(2)})"><path d="M-16 -24Q-20 6 0 8Q20 6 16 -24L8 -12L0 -28L-8 -12z" fill="${c[0]}"/><path d="M-7 -12L0 -28L7 -12Q7 4 0 7Q-7 4 -7 -12z" fill="${c[1]}"/></g>`;
      else o += `<g transform="translate(${f1(x)} ${f1(top)}) scale(${s.toFixed(2)})"><circle r="19" fill="${c[1]}"/><path d="M-19 0a19 19 0 0 0 38 0q-19 10 -38 0z" fill="${c[0]}"/><path d="M-8 -3a8 8 0 1 1 9 8" stroke="${c[2]}" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
    }
    const bf = (x, y, s, c) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(r(-25, 25))}) scale(${s.toFixed(2)})"><path d="M0 0Q-22 -22 -24 -4Q-22 8 0 2Q-16 14 -10 18Q-2 18 0 4Q2 18 10 18Q16 14 0 2Q22 8 24 -4Q22 -22 0 0z" fill="${c}"/><path d="M0 -4V12" stroke="#6d5f55" stroke-width="3" stroke-linecap="round"/></g>`;
    return [...sky(r), anySun(r) + bf(r(760, 900), r(180, 290), r(0.8, 1.1), c2[0]) + (r() < 0.5 ? bf(r(1000, 1130), r(150, 220), 0.7, c1[1]) : "") + land(r, 500, 12, h[1]) + o + land(r, 575, 10, h[2])];
  },
  lilies(r) {
    const g = r.pick(GREENS), blush = r.pick(["#fff", "#fff7ee", "#fdeef2"]), h = r.pick(HILLS.slice(0, 3));
    const lily = (x, y, s, a) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)}) scale(${s.toFixed(2)})" stroke="#e3d9c4" stroke-width="1.4"><path d="M0 30Q-16 0 -44 -22Q-12 -24 0 0z" fill="${blush}"/><path d="M0 30Q16 0 44 -22Q12 -24 0 0z" fill="${blush}"/><path d="M0 32Q-22 -6 -16 -46Q0 -26 0 0z" fill="#fff"/><path d="M0 32Q22 -6 16 -46Q0 -26 0 0z" fill="#fff"/><path d="M0 32Q-13 -4 0 -36Q13 -4 0 32z" fill="#fffdf8"/><path d="M0 14L-7 -16M0 14L0 -20M0 14L7 -16" stroke="#e2ab1f" stroke-width="2.4"/><g stroke="none" fill="#e2a01f"><circle cx="-7" cy="-18" r="3.4"/><circle cy="-22" r="3.4"/><circle cx="7" cy="-18" r="3.4"/></g></g>`;
    let o = "";
    const n = Math.round(r(4, 6));
    for (let i = 0; i < n; i++) {
      const x = 760 + (i * 390) / n + r(0, 26), top = r(185, 330), b = 600, lean = r(-26, 26);
      o += `<path d="M${f1(x)} ${b}Q${f1(x)} ${f1((b + top) / 2)} ${f1(x + lean)} ${f1(top + 30)}" stroke="${g[0]}" stroke-width="5" fill="none"/>`;
      for (let k = 0; k < 4; k++) o += leaf(x + lean * 0.3, b - 60 - k * 42, 1.9, k % 2 ? r(35, 55) : r(-55, -35), g[k % 3]);
      o += lily(x + lean, top, r(1, 1.4), r(-18, 18)) + (r() < 0.6 ? `<path transform="translate(${f1(x + lean * 0.7)} ${f1(top + 90)}) rotate(${r() < 0.5 ? 38 : -38})" d="M0 0Q-12 -20 0 -48Q12 -20 0 0z" fill="#fffdf4" stroke="#d9dfbf" stroke-width="1.5"/>` : "");
    }
    const [a, b] = r.pick([["#dcebf7", "#fbf8ee"], ["#e6e1f5", "#fcf7f0"], ["#dff0e6", "#fcfaef"], ["#fbe3d6", "#fef8ef"], ["#fbe9bf", "#fffaf0"], ["#f8dfe7", "#fff8f2"]]);
    return [a, b, sun(r(890, 1040), r(230, 290), r(74, 100), "#fff3c4", "#fff7da") + rays(r, 965, 260, 11, "#fff", 0.35) + land(r, 520, 10, h[1]) + o + land(r, 574, 10, h[2])];
  },
  path(r) {
    const h = r.pick(HILLS), g = r.pick(GREENS), x = r(890, 1010), flip = r() < 0.5 ? 1 : -1;
    let t = "";
    for (let i = 0; i < 5; i++) { const y = r(420, 520), side = i % 2 ? 1 : -1; t += (r() < 0.5 ? cypress : roundTree)(Math.min(1165, Math.max(715, x + side * r(80, 190))), y, 0.35 + (y - 400) / 170, g); }
    return [...sky(r), rays(r, x, 330, 12, "#fff", 0.45) + sun(x + r(-30, 30), r(300, 330), r(46, 64), r.pick(["#f6c445", "#f7bd72", "#f9d27a"])) + rise(r, 370, h[1]) + rise(r, 400, h[0], 620) + land(r, 545, 6, h[0]) + `<path d="M${x - 5} 402C${x + 70 * flip} 430 ${x - 90 * flip} 450 ${x - 20 * flip} 490S${x + 60} 570 ${x - 150} 630H${x + 150}C${x + 190} 560 ${x + 60 - 50 * flip} 520 ${x + 40 - 20 * flip} 486S${x + 100 * flip} 424 ${x + 5} 402z" fill="#fdf3dc"/>` + `<path d="M0 ${f1(r(545, 556))}Q340 ${f1(r(500, 520))} ${f1(x - 160)} 566T${f1(x - 158)} 630H0z" fill="${h[2]}"/>` + t + (r() < 0.6 ? flock(r, 3) : cloud(r(740, 800), 180, 0.6))];
  },
  river(r) {
    const h = r.pick(HILLS.slice(0, 3)), g = r.pick(GREENS), w = r.pick(["#a9d3dc", "#9fc9dd", "#b3dcd8"]), x = r(900, 1000);
    let o = "";
    for (let i = 0; i < 6; i++) { const left = i % 2; o += roundTree(left ? r(705, x - 90) : r(x + 110, 1165), r(455, 505), r(0.55, 1), r() < 0.25 ? r.pick(BLOOMS) : g); }
    let glints = "";
    for (let i = 0; i < 14; i++) glints += `<rect x="${f1(x + r(-70, 40) - i * 6)}" y="${f1(470 + i * 10)}" width="${f1(r(20, 60) + i * 3)}" height="3" rx="2" fill="#fff" opacity=".7"/>`;
    return [...sky(r), anySun(r) + rise(r, 350, h[2]) + rise(r, 395, h[1], 610) + `<path d="M0 520Q400 486 680 480T1200 470V630H0z" fill="${h[0]}"/><path d="M${x} 430C${x + 90} 452 ${x - 110} 470 ${x - 30} 505S${x - 200} 570 ${x - 330} 630H${x + 190}C${x + 130} 580 ${x + 160} 530 ${x + 90} 500S${x + 130} 450 ${x + 12} 430z" fill="${w}"/>` + glints + o + (r() < 0.5 ? cloud(r(740, 1100), r(150, 210), 0.65) : flock(r, 3)) + `<path d="M0 560Q300 530 ${x - 420} 630H0z" fill="${h[2]}"/>`];
  },
  birds(r) {
    const b = r.pick(BLOOMS), h = r.pick(HILLS), c = r.pick(["#6d5f55", "#5f7486", "#8a6a58"]), cx = r(880, 1000);
    let o = "";
    const n = Math.round(r(7, 12));
    for (let i = 0; i < n; i++) o += bird(cx + (i % 2 ? 1 : -1) * i * r(15, 24), 170 + i * r(12, 22), r(18, 38), c);
    let br = `<path d="M1200 ${f1(r(385, 410))}Q1080 ${f1(r(400, 430))} ${f1(r(900, 950))} ${f1(r(440, 456))}" stroke="#8d6a4f" stroke-width="8" fill="none" stroke-linecap="round"/>`;
    for (let i = 0; i < 16; i++) { const x = r(950, 1195), y = 440 - (x - 930) * 0.16 + r(-14, 14); br += i % 3 ? leaf(x, y, r(0.6, 1), r(-70, 70), r.pick(GREENS[0])) : `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r(7, 12))}" fill="${r.pick(b)}"/>`; }
    return [...sky(r), anySun(r, 780, 1090, 200, 300) + cloud(r(760, 830), r(330, 400), r(0.7, 1)) + cloud(r(1060, 1130), r(240, 300), r(0.5, 0.8)) + o + br + land(r, 515, 14, h[1]) + land(r, 552, 12, h[2])];
  },
  stars(r) {
    const h = r.pick([HILLS[4], HILLS[5], HILLS[2], HILLS[6]]), moon = r() < 0.5, mx = r(860, 1060), my = r(190, 250);
    let o = "";
    for (let i = 0; i < 44; i++) { const x = r(700, 1185), y = r(115, 430); if (Math.hypot(x - mx, y - my) > 90) o += starShape(x, y, r(4, 15), r.pick(["#e9b53a", "#f0c765", "#fff", "#d99f2b"]), r(0.65, 1).toFixed(2)); }
    const main = moon ? `<circle cx="${f1(mx)}" cy="${f1(my)}" r="98" fill="#fff" opacity=".4"/><path transform="translate(${f1(mx)} ${f1(my)}) rotate(${f1(r(-30, 10))})" d="M16 -56A58 58 0 1 0 52 26A46 46 0 1 1 16 -56z" fill="#f3c558"/>` : `<circle cx="${f1(mx)}" cy="${f1(my)}" r="90" fill="#fff6d0" opacity=".7"/>` + rays(r, mx, my, 8, "#fff6d0", 0.4) + starShape(mx, my, 74, "#eeb93c") + starShape(mx, my, 40, "#fff0b8");
    let v = "";
    for (let i = 0; i < 4; i++) v += house(720 + i * r(98, 116), 506, r(46, 74), r(36, 64), "#fdf3e2", r.pick(["#b98d78", "#8f8fb5", "#7f9fae"]), r);
    return [...r.pick([["#d5d3ee", "#fbeee6"], ["#cfdcf0", "#fdf2e2"], ["#e3d1e8", "#fdf0e4"], ["#cfe3ea", "#fcf4e0"]]), main + o + land(r, 496, 10, h[1]) + (r() < 0.6 ? v : cypress(r(760, 850), 510, 0.9, GREENS[1]) + cypress(r(1050, 1150), 512, 1.1, GREENS[1])) + land(r, 530, 12, h[0]) + land(r, 560, 10, h[2])];
  },
  lighthouse(r) {
    const x = r(950, 1050), c = r.pick(["#d9776a", "#5f8fb3", "#e0a043", "#6fa38f"]), w = r.pick([["#a9d3dc", "#d3ebef"], ["#b4c9e4", "#d9e4f2"], ["#b5d8d2", "#dcefea"]]), ly = 196;
    let band = "";
    for (let i = 0; i < 3; i++) { const y = 262 + i * 74, k = 27 + (y - 230) * 0.075, k2 = 27 + (y - 194) * 0.075; band += `<path d="M${f1(x - k)} ${y}H${f1(x + k)}L${f1(x + k2)} ${y + 36}H${f1(x - k2)}z" fill="${c}"/>`; }
    return [...sky(r), `<path d="M${x} ${ly}L700 ${f1(r(120, 160))}V${f1(r(235, 280))}z" fill="#fff3bf" opacity=".75"/><path d="M${x} ${ly}L1200 ${f1(r(110, 150))}V${f1(r(240, 280))}z" fill="#fff3bf" opacity=".75"/>` + (r() < 0.5 ? cloud(r(740, 820), 340, 0.8) : flock(r, 4, 720, 880, 290, 380)) + `<rect y="478" width="1200" height="152" fill="${w[0]}"/><path d="M${x - 200} 520Q${x - 110} 440 ${x} 452T1200 ${f1(r(440, 470))}V550H${x - 200}z" fill="${r.pick(HILLS)[0]}"/><path d="M${x - 27} 230H${x + 27}L${x + 46} 476H${x - 46}z" fill="#fffdf7"/>` + band + `<rect x="${x - 36}" y="222" width="72" height="10" rx="4" fill="#4d5d6c"/><rect x="${x - 19}" y="176" width="38" height="46" fill="#ffe08a"/><circle cx="${x}" cy="${ly}" r="13" fill="#fff8dc"/><path d="M${x - 26} 178L${x} 146L${x + 26} 178z" fill="${c}"/><rect x="${x - 9}" y="440" width="18" height="36" rx="9" fill="#8a5a3c"/>` + `<path d="M0 545Q150 530 300 545T600 545T900 545T1200 545V630H0z" fill="${w[1]}"/><path d="M0 582Q150 568 300 582T600 582T900 582T1200 582V630H0z" fill="#fff" opacity=".55"/>`];
  },
  vineyard(r) {
    const g = r.pick(GREENS), gr = r.pick([["#8d6bb0", "#a585c5", "#765796"], ["#a8bd58", "#bfd077", "#93a845"], ["#b0607f", "#c67c98", "#96496a"]]), h = r.pick(HILLS);
    const vl = (x, y, s, a, c) => `<path transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)}) scale(${s.toFixed(2)})" d="M0 26Q-6 14 -24 18Q-20 6 -32 -4Q-20 -8 -20 -22Q-8 -18 0 -34Q8 -18 20 -22Q20 -8 32 -4Q20 6 24 18Q6 14 0 26z" fill="${c}"/>`;
    const bunch = (x, y, s) => { let o = `<path d="M${f1(x)} ${f1(y - 34 * s)}V${f1(y - 6)}" stroke="#8d6a4f" stroke-width="4"/>`; [5, 6, 5, 4, 3, 2, 1].forEach((n, row) => { for (let i = 0; i < n; i++) o += `<circle cx="${f1(x + (i - (n - 1) / 2) * 21 * s + r(-2, 2))}" cy="${f1(y + row * 18 * s)}" r="${f1(12 * s)}" fill="${gr[(i + row) % 3]}"/>`; }); return o; };
    const y0 = r(165, 195);
    let o = `<path d="M690 ${f1(y0 + 20)}Q820 ${f1(y0 - 34)} 940 ${f1(y0)}T1200 ${f1(y0 - 20)}" stroke="#8d6a4f" stroke-width="9" fill="none" stroke-linecap="round"/>`;
    const n = r() < 0.5 ? 2 : 3;
    for (let i = 0; i < n; i++) o += bunch(790 + (i * 350) / (n - 0.6) + r(-12, 12), y0 + r(46, 70), r(0.95, 1.25) * (n === 2 ? 1.15 : 0.95));
    for (let i = 0; i < 11; i++) o += vl(715 + i * 46 + r(-10, 10), y0 + r(-22, 30), r(0.75, 1.3), r(-40, 40), g[i % 3]);
    let rows = "";
    for (let i = 0; i < 5; i++) rows += `<path d="M${640 + i * 130} 560Q${730 + i * 90} 520 ${850 + i * 50} 482" stroke="${g[1]}" stroke-width="9" stroke-dasharray="13 7" stroke-linecap="round" fill="none"/>`;
    return [...sky(r), sun(r(1010, 1120), r(385, 420), r(36, 48), "#f8cf63") + land(r, 490, 10, h[1]) + rows + o + land(r, 562, 10, h[2])];
  },
  candles(r) {
    const n = Math.round(r(1, 5)), t = r.pick(["#c8dbe8", "#e6cdbb", "#d5cfe6", "#cfe0cd", "#ecd3a4"]), wax = r.pick([["#fffaf0", "#f3e7cf"], ["#fdf0dc", "#eedbb8"], ["#fff", "#ece7f2"]]);
    let o = "";
    const w = n === 1 ? 74 : 46, gap = n === 1 ? 0 : 340 / (n - 1), x0 = n === 1 ? 960 : 790;
    for (let i = 0; i < n; i++) { const x = Math.round(x0 + i * gap), h = Math.round(r(120, 230)) + (n === 1 ? 50 : 0), y = 508 - h; o += `<rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" rx="7" fill="${wax[0]}"/><rect x="${x + w / 6}" y="${y}" width="${w / 3}" height="${h}" rx="7" fill="${wax[1]}"/><path d="M${x - w / 2} ${y + 6}q${w / 4} 16 ${w / 2} 2t${w / 2} 0v-6h-${w}z" fill="${wax[1]}"/><path d="M${x} ${y}v-12" stroke="#6d5f55" stroke-width="3"/>` + flame(x, y - 8, n === 1 ? 1.7 : 1.15) + `<ellipse cx="${x}" cy="508" rx="${w * 0.85}" ry="11" fill="#d9a441"/>`; }
    let dots = "";
    for (let i = 0; i < 16; i++) dots += `<circle cx="${f1(r(700, 1180))}" cy="${f1(r(120, 440))}" r="${f1(r(4, 17))}" fill="#fff3c4" opacity="${r(0.4, 0.8).toFixed(2)}"/>`;
    return [...r.pick([["#fbe6c2", "#fff8ea"], ["#f7dfd3", "#fff7ee"], ["#e7e2f3", "#fdf5ea"], ["#dfeaf0", "#fdf6e6"]]), `<circle cx="965" cy="290" r="260" fill="#fff6d8" opacity=".7"/>` + dots + `<path d="M0 508H1200V630H0z" fill="${t}"/><path d="M0 508H1200V518H0z" fill="#fff" opacity=".45"/>` + o + (r() < 0.6 ? leaf(720, 512, 1.4, 70, GREENS[0][0]) + leaf(722, 510, 1.2, 35, GREENS[0][1]) + leaf(1178, 512, 1.3, -65, GREENS[0][0]) : "")];
  },
  bread(r) {
    const cloth = r.pick([["#dfe9ef", "#c5d6e0"], ["#f3dcd0", "#e6c2b0"], ["#e3ead2", "#ccd8b1"], ["#ece3f3", "#d7c9e4"]]), crust = r.pick([["#d29a55", "#e5b878"], ["#c98a48", "#dfab6b"], ["#dbab68", "#ecc890"]]);
    const loaf = (x, y, s, a) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)}) scale(${s.toFixed(2)})"><path d="M-105 10Q-112 -62 0 -66Q112 -62 105 10Q100 26 0 26Q-100 26 -105 10z" fill="${crust[0]}"/><path d="M-92 -4Q-92 -54 0 -57Q92 -54 92 -4Q60 -26 0 -26Q-60 -26 -92 -4z" fill="${crust[1]}"/><path d="M-52 -42q14 10 18 30M-10 -50q14 12 18 32M32 -46q14 10 18 30" stroke="#fbe9c6" stroke-width="7" fill="none" stroke-linecap="round"/></g>`;
    const round = (x, y, s) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s.toFixed(2)})"><path d="M-66 18Q-70 -48 0 -50Q70 -48 66 18Q0 34 -66 18z" fill="${crust[0]}"/><path d="M-54 0Q-50 -40 0 -42Q50 -40 54 0Q0 -18 -54 0z" fill="${crust[1]}"/><path d="M0 -40V-8M-22 -28H22" stroke="#fbe9c6" stroke-width="7" stroke-linecap="round"/></g>`;
    let w = "";
    const wx = r() < 0.5 ? 740 : 1120;
    for (let i = 0; i < 7; i++) w += wheatStalk(r, wx + i * 9 - 27, 500, r(170, 270), r.pick(["#dca437", "#e8ba55", "#c98f2b"]));
    const basket = `<path d="M800 420H1120L1086 512H834z" fill="#b98a55"/><path d="M800 420H1120L1116 434H804z" fill="#9c7040"/><g stroke="#d6ad78" stroke-width="5">${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M${830 + i * 44} 436L${850 + i * 37} 510"/>`).join("")}<path d="M812 458H1108M822 484H1098"/></g>`;
    const body = r() < 0.5 ? round(880, 400, 1.05) + round(1030, 398, 1.1) + round(955, 372, 1.15) + basket : loaf(r(940, 990), 462, r(1.15, 1.35), r(-4, 4)) + round(r(1080, 1110), 492, 0.75) + round(r(820, 850), 494, 0.65);
    return [...sky(r), `<circle cx="960" cy="300" r="${f1(r(190, 240))}" fill="#fff4d0" opacity=".85"/>` + rays(r, 960, 300, 12, "#fff", 0.4) + w + `<path d="M0 500H1200V630H0z" fill="${cloth[0]}"/><g stroke="${cloth[1]}" stroke-width="6" opacity=".7"><path d="M0 540H1200M0 590H1200M700 500L640 630M880 500L850 630M1060 500L1060 630"/></g>` + body];
  },
  village(r) {
    const h = r.pick(HILLS), g = r.pick(GREENS);
    let o = "", x = r(690, 720);
    while (x < 1090) { const w = r(54, 86); o += house(x, 492 + r(-10, 8), w, r(46, 98), r.pick(["#fdf3e2", "#fbe5d3", "#eef1e4", "#e7edf3"]), r.pick(["#c9826b", "#b98d78", "#8fa3b8", "#d3a05c", "#9b8fb5"]), r); x += w + r(4, 24); }
    const cx = r(880, 1020);
    const chapel = `<rect x="${f1(cx)}" y="330" width="52" height="170" fill="#fffaf0"/><path d="M${f1(cx - 7)} 330L${f1(cx + 26)} 262L${f1(cx + 59)} 330z" fill="#b98d78"/><path d="M${f1(cx + 26)} 262v-34M${f1(cx + 15)} 240h22" stroke="#8a5a00" stroke-width="5" stroke-linecap="round"/><rect x="${f1(cx + 17)}" y="350" width="18" height="30" rx="9" fill="#ffe39a"/>`;
    return [...sky(r), anySun(r, 740, 830, 200, 300) + rise(r, 370, h[2]) + rise(r, 420, h[1], 600) + (r() < 0.65 ? chapel : "") + o + roundTree(r(690, 720), 520, r(0.7, 0.9), g) + roundTree(r(1130, 1165), 525, r(0.8, 1.1), g) + flock(r, 3, 850, 1130, 125, 200) + land(r, 522, 10, h[0]) + land(r, 556, 12, h[2])];
  },
  sheep(r) {
    const h = r.pick(HILLS.slice(0, 3)), g = r.pick(GREENS);
    const one = (x, y, s, f) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${(s * f).toFixed(2)} ${s.toFixed(2)})"><path d="M-22 16V38M-8 18V40M14 18V40M26 16V38" stroke="#6d5f55" stroke-width="6" stroke-linecap="round"/><g fill="#fffdf7" stroke="#e6dcc8" stroke-width="1.5"><circle cx="-26" cy="2" r="17"/><circle cx="-12" cy="-14" r="18"/><circle cx="10" cy="-16" r="18"/><circle cx="28" cy="-2" r="17"/><circle cx="-10" cy="12" r="16"/><circle cx="14" cy="12" r="16"/></g><ellipse cy="-1" rx="30" ry="18" fill="#fffdf7"/><ellipse cx="44" cy="-10" rx="13" ry="16" fill="#6d5f55" transform="rotate(-18 44 -10)"/><ellipse cx="32" cy="-19" rx="8" ry="4" fill="#6d5f55" transform="rotate(20 32 -19)"/><circle cx="48" cy="-14" r="2.4" fill="#fff"/></g>`;
    let o = "";
    const n = Math.round(r(3, 7));
    for (let i = 0; i < n; i++) { const y = 425 + (i * 110) / n; o += one(725 + ((i * 173 + r(0, 70)) % 420), y, 0.62 + i * 0.09, r() < 0.5 ? 1 : -1); }
    return [...sky(r), anySun(r) + rise(r, 345, h[2]) + rise(r, 385, h[1], 600) + roundTree(r(1080, 1150), 415, r(1, 1.4), r() < 0.3 ? r.pick(BLOOMS) : g) + (r() < 0.5 ? cloud(r(740, 830), 200, 0.7) : flock(r, 3, 730, 900)) + `<path d="M0 540Q380 500 640 450T1200 415V630H0z" fill="${h[0]}"/>` + o + grass(r, 40, 470, 610, g) + land(r, 582, 8, h[2])];
  },
  dove(r) {
    const f = r() < 0.5 ? 1 : -1, x = f > 0 ? r(895, 935) : r(965, 1005), y = r(260, 300), s = r(1.25, 1.5), h = r.pick(HILLS), g = r.pick(GREENS), tilt = r(-12, 10);
    let br = `<path d="M96 -10Q124 0 150 30" stroke="${g[0]}" stroke-width="4" fill="none"/>`;
    [[106, -4, 150], [116, 2, 20], [124, 8, 160], [134, 16, 30], [142, 22, 165], [150, 30, 120]].forEach(([a, b, c], i) => (br += leaf(a, b, 0.85, c, g[i % 3])));
    const d = `<g transform="translate(${f1(x)} ${f1(y)}) scale(${(s * f).toFixed(2)} ${s.toFixed(2)}) rotate(${f1(tilt)})"><path d="M-10 -8Q-62 -46 -58 -112Q-20 -96 6 -58Q22 -34 26 -10z" fill="#eef2f6" stroke="#cfd9e2" stroke-width="1.6"/><path d="M-112 34Q-80 10 -40 12Q-20 -20 24 -24Q48 -52 76 -36Q92 -26 98 -12L82 -10Q74 18 36 32Q-10 50 -60 34Q-84 46 -118 52Q-104 44 -112 34z" fill="#fff" stroke="#cfd9e2" stroke-width="1.6"/><path d="M-22 6Q-14 -70 -84 -104Q-94 -70 -78 -34Q-60 0 -22 14Q14 22 26 0Q4 10 -22 6z" fill="#fff" stroke="#cfd9e2" stroke-width="1.6"/><circle cx="76" cy="-22" r="3.4" fill="#4a5560"/><path d="M96 -16L110 -10L94 -8z" fill="#e2a24a"/>${br}</g>`;
    return [...r.pick([["#cfe3f3", "#fdf7e8"], ["#d6e9e4", "#fdf8ea"], ["#dcd8f0", "#fdf4ec"], ["#f7dcc8", "#fff7ea"], ["#f6e0ae", "#fff9e8"]]), rays(r, x, y, 14, "#fff", 0.5) + `<circle cx="${f1(x)}" cy="${f1(y)}" r="190" fill="#fff6d2" opacity=".65"/>` + cloud(r(740, 800), r(400, 430), 0.7) + cloud(r(1080, 1140), r(390, 440), 0.8) + d + land(r, 512, 14, h[1]) + land(r, 552, 12, h[2])];
  },
  church(r) {
    const x = r(900, 990), h = r.pick(HILLS), g = r.pick(GREENS), roof = r.pick(["#b98d78", "#7f97ac", "#c9826b", "#8a9c78"]), wall = r.pick(["#fffaf0", "#fdf1df", "#f4f1ea"]), kind = r() < 0.5;
    const cross = (a, b) => `<path d="M${a} ${b}v-40M${a - 13} ${b - 27}h26" stroke="#c08a1e" stroke-width="6" stroke-linecap="round"/>`;
    const tower = kind ? `<rect x="${x - 34}" y="270" width="68" height="236" fill="${wall}"/><path d="M${x - 42} 272L${x} 176L${x + 42} 272z" fill="${roof}"/>` + cross(x, 180) : `<rect x="${x - 36}" y="262" width="72" height="244" fill="${wall}"/><path d="M${x - 36} 264a36 40 0 0 1 72 0z" fill="${roof}"/>` + cross(x, 228);
    let win = "";
    for (let i = 0; i < 3; i++) win += `<rect x="${x + 62 + i * 46}" y="420" width="20" height="44" rx="10" fill="#ffdf8f"/>`;
    return [...sky(r), rays(r, x, 220, 12, "#fff", 0.4) + anySun(r, 1070, 1130, 170, 230) + rise(r, 400, h[1], 600) + `<rect x="${x + 30}" y="396" width="170" height="110" fill="${wall}"/><path d="M${x + 24} 398L${x + 52} 340H${x + 178}L${x + 210} 398z" fill="${roof}"/>` + tower + win + `<circle cx="${x}" cy="330" r="17" fill="#ffdf8f"/><path d="M${x} 313v34M${x - 17} 330h34" stroke="${roof}" stroke-width="3"/><path d="M${x - 17} 508v-46a17 17 0 0 1 34 0v46z" fill="#a87b58"/>` + (r() < 0.5 ? cypress : roundTree)(x - r(80, 130), 515, r(0.9, 1.3), g) + roundTree(Math.min(1170, x + r(215, 245)), 520, r(0.8, 1.1), r() < 0.35 ? r.pick(BLOOMS) : g) + flock(r, 3, 730, 860, 150, 260) + land(r, 512, 8, h[0]) + `<path d="M${x - 12} 512Q${x - 50} 560 ${x - 130} 630H${x + 10}Q${x + 20} 560 ${x + 12} 512z" fill="#fdf3dc"/>` + `<path d="M0 ${f1(r(548, 560))}Q340 515 ${x - 140} 580T${x - 150} 630H0z" fill="${h[2]}"/>`];
  },
  rainbow(r) {
    const cx = r(930, 1000), R = r(225, 265), h = r.pick(HILLS.slice(0, 3)), g = r.pick(GREENS), cy = 500;
    const c = ["#ee9a93", "#f4bb84", "#f6dc8d", "#acd3a0", "#9cc6e2", "#bcaedb"];
    const arcs = c.map((k, i) => `<path d="M${f1(cx - R + i * 14)} ${cy}A${f1(R - i * 14)} ${f1(R - i * 14)} 0 0 1 ${f1(cx + R - i * 14)} ${cy}" stroke="${k}" stroke-width="14.5" fill="none" opacity=".85"/>`).join("");
    const mid = r();
    const inner = mid < 0.35 ? roundTree(cx, 505, r(1.3, 1.6), g) : mid < 0.7 ? house(cx - 60, 500, 70, 62, "#fdf3e2", "#c9826b", r) + roundTree(cx + 58, 505, 0.95, g) : sun(cx, 420, 40, "#f8cf63");
    return [...r.pick([["#d8e8f4", "#fdf8ea"], ["#dfeef0", "#fdf9ec"], ["#e5e3f4", "#fdf6ee"], ["#e2f0e6", "#fdfaea"]]), arcs + inner + cloud(cx - R + 20, r(440, 470), r(0.7, 0.95)) + cloud(cx + R - 30, r(430, 465), r(0.7, 0.95)) + flock(r, 3, 720, 1140, 125, 190) + land(r, 500, 12, h[0]) + grass(r, 30, 530, 600, g) + land(r, 556, 12, h[2])];
  },
  seedling(r) {
    const g = r.pick(GREENS), soil = r.pick([["#b98d6b", "#cda585"], ["#a9826a", "#c29c84"], ["#c79c6a", "#dab88c"]]), n = r() < 0.5 ? 1 : 3, x = r(930, 990);
    const plant = (a, b, s, pairs) => {
      const t = pairs * 62 + 40;
      let o = `<path d="M0 0Q${f1(r(-10, 10))} ${-t / 2} 0 ${-t}" stroke="${g[0]}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
      for (let i = 0; i < pairs; i++) { const y = -46 - i * 62, k = 2.5 - i * 0.35; o += leaf(0, y, k, 58, g[1]) + leaf(0, y, k, -58, g[2]); }
      return `<g transform="translate(${f1(a)} ${b}) scale(${s.toFixed(2)})">${o}${leaf(0, -t + 8, 1.7, 14, g[1])}${leaf(0, -t + 8, 1.7, -16, g[2])}</g>`;
    };
    const p = n === 1 ? plant(x, 512, r(1, 1.2), Math.round(r(2, 4))) : plant(x - 150, 512, 0.75, 1) + plant(x, 508, 0.95, 2) + plant(x + 145, 508, 1.05, 3);
    let bits = "";
    for (let i = 0; i < 26; i++) bits += `<circle cx="${f1(r(640, 1190))}" cy="${f1(r(535, 615))}" r="${f1(r(2, 6))}" fill="${soil[1]}"/>`;
    const sx = r(780, 1120), sy = r(180, 240);
    let rain = "";
    if (r() < 0.45) for (let i = 0; i < 16; i++) { const a = r(720, 1170), b = r(170, 420); rain += `<path d="M${f1(a)} ${f1(b)}q-6 11 0 15q6 -4 0 -15z" fill="#9cc6e2"/>`; }
    return [...sky(r), rays(r, sx, sy, 13, "#fff", 0.45) + sun(sx, sy, r(42, 58)) + rain + `<path d="M0 548Q360 520 640 526Q${f1(x)} ${f1(r(480, 492))} 1200 530V630H0z" fill="${soil[0]}"/>` + bits + p];
  },
  clouds(r) {
    const x = r(880, 1060), y = r(190, 260), h = r.pick(HILLS), t = r.pick(["#fff", "#fff6ea", "#f6f2fb"]);
    let o = "";
    for (let i = 0; i < 7; i++) o += cloud(r(735, 1150), r(220, 440), r(0.6, 1.35), i % 2 ? t : "#fff", r(0.75, 0.95).toFixed(2));
    return [...r.pick([["#c4dcf0", "#fdf5e4"], ["#d4d0ec", "#fdeee4"], ["#f7d0b8", "#fff6e6"], ["#c8e3e2", "#fdf8e6"], ["#f5cfd6", "#fff5ea"]]), rays(r, x, y, 15, "#fffbe6", 0.6) + sun(x, y, r(48, 70), r.pick(["#f8cf63", "#f7c07c", "#f9d98f"])) + o + (r() < 0.6 ? flock(r, 4, 740, 1140, 130, 330, "#7d7468") : "") + land(r, 512, 16, h[1]) + land(r, 550, 14, h[2])];
  },
};
export const SCENE_NAMES = Object.keys(scenes);

const escape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

function verseHtml({ slug, dayLabel, text, ref, scene }) {
  const [a, b, art] = scenes[scene](random(slug));
  return `<!doctype html><meta charset="utf-8"><style>${FONTS}*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;position:relative;overflow:hidden;font-family:OGSans;font-weight:700;color:#13294b;background:linear-gradient(${a},${b} 70%)}
.art{position:absolute;inset:0}.brand{position:absolute;left:64px;top:44px;font-size:24px;letter-spacing:4.5px;display:flex;align-items:center}.day{position:absolute;right:64px;top:46px;background:#13294b;color:#ffd977;font-size:22px;border-radius:99px;padding:9px 24px}
.verse{position:absolute;left:64px;top:108px;width:610px;height:352px;display:flex;flex-direction:column;justify-content:center}h1{font-family:OGSerif;line-height:1.2;font-size:62px}.ref{margin-top:20px;font-size:31px;color:#8a5a00}.site{position:absolute;left:64px;bottom:22px;font-size:24px}</style>
<svg class="art" width="1200" height="630" viewBox="0 0 1200 630">${art}</svg>
<div class="brand"><svg style="flex-shrink:0;margin-right:16px" width="46" height="46" viewBox="0 0 56 56"><circle cx="28" cy="28" r="28" fill="#e2ab1f"/><path d="M28 15v26M15 28h26" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/></svg>GUIDE CATHOLIC</div><div class="day">Verse of the Day · ${dayLabel}</div>
<div class="verse"><h1>“${escape(text)}”</h1><div class="ref">${escape(ref)}</div></div><div class="site">guidecatholic.com</div>`;
}

/** Draw one verse image on a 1200×630 puppeteer page, with the verse as large as it fits. */
export async function renderVerse(page, verse) {
  await page.setContent(verseHtml(verse), { waitUntil: "load" });
  return page.evaluate(async () => {
    await document.fonts.ready;
    const box = document.querySelector(".verse"), h1 = document.querySelector("h1");
    let size = 62;
    while (size > 26 && (box.scrollHeight > box.clientHeight || h1.scrollWidth > box.clientWidth)) h1.style.fontSize = `${--size}px`;
    // Even out the lines, so no word is left alone at the end: the narrowest width with as many lines.
    const height = h1.offsetHeight;
    let width = box.clientWidth;
    while (width > 200) {
      h1.style.width = `${width - 6}px`;
      if (h1.offsetHeight > height || h1.scrollWidth > width - 6) break;
      width -= 6;
    }
    h1.style.width = `${width}px`;
    return size;
  });
}
