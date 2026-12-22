/**
 * Builds the Catholic Life Guide as a US Letter PDF. Load it on demand: it brings in jsPDF and the
 * full text of the guide.
 */
import { jsPDF } from "jspdf";
import { APOSTLES, CHAPTERS, FURTHER_READING, type Block, type Chapter } from "@/data/lifeGuide/library";
import { WEEKDAYS, type Verse } from "@/data/lifeGuide/personal";
import type { QuizResult } from "@/lib/quizResult";

type RGB = [number, number, number];
const BLUE: RGB = [12, 75, 148];
const NIGHT: RGB = [9, 44, 92];
const GOLD: RGB = [214, 158, 46];
const DEEP_GOLD: RGB = [128, 86, 20];
const INK: RGB = [28, 40, 58];
const MUTED: RGB = [92, 104, 122];
const CREAM: RGB = [250, 246, 237];
const LINE: RGB = [226, 217, 198];
const WHITE: RGB = [255, 255, 255];

const W = 612;
const H = 792;
const LEFT = 66;
const WIDTH = W - LEFT * 2;
const TOP = 70;
const BOTTOM = H - 66;

/** Size of running text, in points: comfortable for older eyes on paper. */
const BODY = 12;

type Font = "body" | "bold" | "display";
interface Style {
  font?: Font;
  size?: number;
  color?: RGB;
  lead?: number;
}
interface Segment {
  text: string;
  bold?: boolean;
}

export interface LifeGuideInput {
  userName: string;
  levelTitle: string;
  result: QuizResult;
}

async function fetchBase64(url: string): Promise<string> {
  const res = await fetch(url);
  // A missing file can come back as the site's HTML page with status 200.
  if (!res.ok || res.headers.get("content-type")?.includes("text/html")) throw new Error(`Could not load ${url}`);
  const bytes = new Uint8Array(await res.arrayBuffer());
  let binary = "";
  for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(binary);
}

/** jsPDF cannot read WebP, so the portraits go through a canvas. */
async function loadPortrait(url: string): Promise<string | null> {
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const canvas = document.createElement("canvas");
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    canvas.getContext("2d")!.drawImage(img, 0, 0);
    return canvas.toDataURL("image/jpeg", 0.88);
  } catch {
    return null; // The page still reads well without the picture.
  }
}

/** Straight quotes to typographic ones. */
const smart = (s: string) =>
  s.replace(/(^|[\s(])"/g, "$1“").replace(/"/g, "”").replace(/(^|[\s(])'/g, "$1‘").replace(/'/g, "’");

/** The embedded fonts cover Latin-1. Other letters lose their accents, or are dropped. */
function printable(name: string): string {
  return Array.from(name.trim())
    .map((c) => (c.charCodeAt(0) <= 0xff ? c : c.normalize("NFD").replace(/[^\u0020-\u00ff]/g, "")))
    .join("")
    .replace(/\s+/g, " ")
    .trim();
}

class Book {
  readonly doc: jsPDF;
  y = TOP;
  /** Text in the footer of the current page, by page number. */
  private running: Record<number, string> = {};
  private section = "";
  readonly entries: { part: string; title: string; page: number }[] = [];

  constructor(fonts: { body: string; bold: string; display: string }) {
    this.doc = new jsPDF({ unit: "pt", format: "letter", compress: true });
    (Object.keys(fonts) as Font[]).forEach((f) => {
      this.doc.addFileToVFS(`${f}.ttf`, fonts[f]);
      this.doc.addFont(`${f}.ttf`, f, "normal");
    });
  }

  get page() {
    return this.doc.getNumberOfPages();
  }

  set({ font = "body", size = 11, color = INK }: Style) {
    this.doc.setFont(font, "normal");
    this.doc.setFontSize(size);
    this.doc.setTextColor(...color);
  }

  newPage() {
    this.doc.addPage();
    this.running[this.page] = this.section;
    this.y = TOP;
  }

  /** Moves to a new page unless `height` still fits. */
  need(height: number) {
    if (this.y + height > BOTTOM) this.newPage();
  }

  fill(x: number, y: number, w: number, h: number, color: RGB, radius = 0) {
    this.doc.setFillColor(...color);
    if (radius) this.doc.roundedRect(x, y, w, h, radius, radius, "F");
    else this.doc.rect(x, y, w, h, "F");
  }

  rule(x: number, y: number, w: number, color: RGB = LINE, weight = 0.8) {
    this.doc.setDrawColor(...color);
    this.doc.setLineWidth(weight);
    this.doc.line(x, y, x + w, y);
  }

  cross(cx: number, top: number, h: number, color: RGB) {
    const t = h * 0.13;
    this.fill(cx - t / 2, top, t, h, color);
    this.fill(cx - h * 0.32, top + h * 0.27, h * 0.64, t, color);
  }

  lines(text: string, width: number, style: Style): string[] {
    this.set(style);
    return this.doc.splitTextToSize(smart(text), width);
  }

  /** Draws wrapped text at a fixed place and returns the height used. */
  textAt(text: string, x: number, y: number, width: number, style: Style, align: "left" | "center" = "left"): number {
    const size = style.size ?? 11;
    const lead = style.lead ?? size * 1.45;
    const rows = this.lines(text, width, style);
    rows.forEach((row, i) =>
      this.doc.text(row, align === "center" ? x + width / 2 : x, y + size * 0.8 + i * lead, { align }),
    );
    return rows.length * lead;
  }

  heightOf(text: string, width: number, style: Style): number {
    const size = style.size ?? 11;
    return this.lines(text, width, style).length * (style.lead ?? size * 1.45);
  }

  /** Flowing text that may continue on the next page, never leaving a single line behind. */
  flow(text: string, style: Style = {}, x = LEFT, width = WIDTH) {
    const size = style.size ?? BODY;
    const lead = style.lead ?? size * 1.5;
    style = { ...style, size };
    for (const para of text.split("\n")) {
      const rows = this.lines(para, width, style);
      this.need(Math.min(rows.length, 2) * lead);
      rows.forEach((row, i) => {
        if (rows.length - i === 2) this.need(lead * 2);
        else this.need(lead);
        this.set(style);
        this.doc.text(row, x, this.y + size * 0.8);
        this.y += lead;
      });
    }
  }

  /** Wraps text that mixes bold and regular words. */
  private wrapRich(segments: Segment[], width: number, size: number) {
    const space = { body: 0, bold: 0 };
    this.set({ size });
    space.body = this.doc.getTextWidth(" ");
    this.set({ size, font: "bold" });
    space.bold = this.doc.getTextWidth(" ");
    const rows: { word: string; bold: boolean; x: number }[][] = [[]];
    let x = 0;
    for (const { text, bold = false } of segments) {
      this.set({ size, font: bold ? "bold" : "body" });
      for (const word of smart(text).split(" ").filter(Boolean)) {
        const w = this.doc.getTextWidth(word);
        if (x + w > width && rows[rows.length - 1].length) {
          rows.push([]);
          x = 0;
        }
        rows[rows.length - 1].push({ word, bold, x });
        x += w + (bold ? space.bold : space.body);
      }
    }
    return rows;
  }

  /** A paragraph with an optional bold opening. `marker` draws beside the first line. */
  rich(segments: Segment[], x: number, width: number, marker?: (y: number) => void, size = BODY) {
    const lead = size * 1.48;
    const rows = this.wrapRich(segments, width, size);
    this.need(rows.length <= 4 ? rows.length * lead : lead * 2);
    marker?.(this.y);
    for (const row of rows) {
      this.need(lead);
      for (const { word, bold, x: dx } of row) {
        this.set({ size, font: bold ? "bold" : "body" });
        this.doc.text(word, x + dx, this.y + size * 0.8);
      }
      this.y += lead;
    }
  }

  eyebrow(text: string, x: number, y: number, color: RGB = DEEP_GOLD, align: "left" | "center" = "left") {
    this.set({ font: "bold", size: 8.5, color });
    // jsPDF leaves letter spacing out when it centers, so the start is worked out here.
    const label = smart(text.toUpperCase());
    const spacing = 1.3;
    const start = align === "center" ? x - (this.doc.getTextWidth(label) + spacing * label.length) / 2 : x;
    this.doc.text(label, start, y, { charSpace: spacing });
  }

  open(part: string, title: string, lede?: string) {
    this.section = title;
    this.newPage();
    this.entries.push({ part, title, page: this.page });
    this.fill(0, 0, W, 10, BLUE);
    this.fill(0, 10, W, 2.5, GOLD);
    this.eyebrow(part, LEFT, this.y + 6);
    this.y += 20;
    this.y += this.textAt(title, LEFT, this.y, WIDTH, { font: "display", size: 27, color: NIGHT, lead: 33 });
    if (lede) {
      this.y += 6;
      this.y += this.textAt(lede, LEFT, this.y, WIDTH, { size: 12.5, color: MUTED, lead: 18 });
    }
    this.y += 10;
    this.rule(LEFT, this.y, 46, GOLD, 2);
    this.y += 20;
  }

  heading(text: string, keep = 60) {
    const style: Style = { font: "display", size: 15, color: BLUE, lead: 20 };
    this.y += 8;
    this.need(20 + keep);
    this.y += this.textAt(text, LEFT, this.y, WIDTH, style) + 5;
  }

  verse({ text, ref }: Verse) {
    const style: Style = { font: "display", size: 13.5, color: NIGHT, lead: 20 };
    const h = this.heightOf(text, WIDTH - 44, style) + 44;
    this.need(h + 14);
    this.fill(LEFT, this.y, WIDTH, h, CREAM, 6);
    this.fill(LEFT, this.y + 10, 3, h - 20, GOLD);
    const used = this.textAt(text, LEFT + 22, this.y + 15, WIDTH - 44, style);
    this.set({ font: "bold", size: 9.5, color: DEEP_GOLD });
    this.doc.text(ref, LEFT + 22, this.y + used + 27);
    this.y += h + 16;
  }

  quote(text: string, by: string) {
    const style: Style = { font: "display", size: 14, color: BLUE, lead: 20 };
    const h = this.heightOf(`“${text}”`, WIDTH - 60, style) + 38;
    this.need(h + 10);
    this.y += 10;
    this.rule(LEFT + WIDTH / 2 - 18, this.y, 36, GOLD, 1.2);
    this.y += 11;
    this.y += this.textAt(`“${text}”`, LEFT + 30, this.y, WIDTH - 60, style, "center") + 3;
    this.y += this.textAt(by, LEFT + 30, this.y, WIDTH - 60, { size: 9.5, color: MUTED }, "center") + 6;
  }

  note(text: string) {
    const style: Style = { size: 10.6, color: MUTED, lead: 15.4 };
    const h = this.heightOf(text, WIDTH - 32, style) + 20;
    this.need(h + 6);
    this.y += 6;
    this.doc.setDrawColor(...LINE);
    this.doc.setLineWidth(0.8);
    this.doc.roundedRect(LEFT, this.y, WIDTH, h, 5, 5, "S");
    this.textAt(text, LEFT + 16, this.y + 10, WIDTH - 32, style);
    this.y += h + 12;
  }

  prayer(title: string, text: string) {
    const style: Style = { size: BODY, lead: 17.6 };
    const h = text.split("\n").reduce((sum, p) => sum + this.heightOf(p, WIDTH - 34, style), 0) + 40;
    this.need(h + 12);
    const top = this.y;
    this.fill(LEFT, top, WIDTH, h, CREAM, 6);
    this.cross(LEFT + 18, top + 13, 13, GOLD);
    this.textAt(title, LEFT + 32, top + 11, WIDTH - 50, { font: "display", size: 13, color: BLUE });
    let y = top + 32;
    for (const p of text.split("\n")) y += this.textAt(p, LEFT + 17, y, WIDTH - 34, style);
    this.y = top + h + 12;
  }

  cards(items: { title: string; tag?: string; text: string }[]) {
    const gap = 14;
    const w = (WIDTH - gap) / 2;
    const inner = w - 28;
    const title: Style = { font: "display", size: 13.5, color: BLUE, lead: 18 };
    const tag: Style = { font: "bold", size: 9.4, color: DEEP_GOLD, lead: 14 };
    const body: Style = { size: 11.2, lead: 16 };
    const height = (c: { title: string; tag?: string; text: string }, width: number) =>
      26 + this.heightOf(c.title, width, title) + (c.tag ? this.heightOf(c.tag, width, tag) : 0) + 4 + this.heightOf(c.text, width, body);
    for (let i = 0; i < items.length; i += 2) {
      const row = items.slice(i, i + 2);
      // A card without a neighbour takes the full width.
      const cw = row.length === 1 ? WIDTH : w;
      const ci = row.length === 1 ? WIDTH - 28 : inner;
      const h = Math.max(...row.map((c) => height(c, ci)));
      this.need(h);
      row.forEach((c, k) => {
        const x = LEFT + k * (w + gap);
        this.doc.setDrawColor(...LINE);
        this.doc.setLineWidth(0.8);
        this.doc.setFillColor(...WHITE);
        this.doc.roundedRect(x, this.y, cw, h, 6, 6, "FD");
        this.fill(x + 14, this.y, 26, 2.5, GOLD);
        let y = this.y + 14;
        y += this.textAt(c.title, x + 14, y, ci, title);
        if (c.tag) y += this.textAt(c.tag, x + 14, y, ci, tag);
        this.textAt(c.text, x + 14, y + 4, ci, body);
      });
      this.y += h + 12;
    }
    this.y += 4;
  }

  timeline(items: { when: string; title: string; text: string }[]) {
    const x = LEFT + 112;
    const w = WIDTH - 112;
    const body: Style = { size: 11.4, lead: 16.4 };
    const height = (text: string) => 18 + this.heightOf(text, w, body) + 12;
    items.forEach((item, i) => {
      const h = height(item.text);
      this.need(h);
      if (i < items.length - 1 && this.y + h + height(items[i + 1].text) <= BOTTOM) {
        this.doc.setDrawColor(...LINE);
        this.doc.setLineWidth(1.2);
        this.doc.line(LEFT + 96, this.y + 8, LEFT + 96, this.y + h + 6);
      }
      this.doc.setFillColor(...GOLD);
      this.doc.circle(LEFT + 96, this.y + 7, 3.4, "F");
      this.textAt(item.when, LEFT, this.y + 2, 86, { font: "bold", size: 10.4, color: DEEP_GOLD, lead: 14 });
      this.textAt(item.title, x, this.y, w, { font: "display", size: 13.2, color: BLUE, lead: 17 });
      this.textAt(item.text, x, this.y + 19, w, body);
      this.y += h;
    });
    this.y += 6;
  }

  numbered(items: { lead?: string; text: string }[]) {
    items.forEach(({ lead, text }, i) => {
      this.rich([...(lead ? [{ text: lead, bold: true }] : []), { text }], LEFT + 30, WIDTH - 30, (y) => {
        this.doc.setFillColor(...BLUE);
        this.doc.circle(LEFT + 9, y + 5.5, 9, "F");
        this.set({ font: "bold", size: 9.5, color: WHITE });
        this.doc.text(String(i + 1), LEFT + 9, y + 8.8, { align: "center" });
      });
      this.y += 7;
    });
    this.y += 4;
  }

  bullets(items: { lead?: string; text: string }[]) {
    for (const { lead, text } of items) {
      this.rich([...(lead ? [{ text: lead, bold: true }] : []), { text }], LEFT + 18, WIDTH - 18, (y) => {
        this.doc.setFillColor(...GOLD);
        this.doc.circle(LEFT + 6, y + 5.4, 2.3, "F");
      });
      this.y += 4.5;
    }
    this.y += 5;
  }

  checkbox(x: number, y: number, size = 11) {
    this.doc.setDrawColor(...BLUE);
    this.doc.setLineWidth(1);
    this.doc.roundedRect(x, y, size, size, 2, 2, "S");
  }

  bar(x: number, y: number, w: number, score: number) {
    this.fill(x, y, w, 8, [232, 226, 212], 4);
    if (score > 0) this.fill(x, y, Math.max(8, (w * score) / 100), 8, BLUE, 4);
  }

  writingLines(count: number, gap = 25) {
    for (let i = 0; i < count; i++) {
      this.y += gap;
      this.rule(LEFT, this.y, WIDTH, [205, 198, 182], 0.6);
    }
  }

  /** Page numbers and running titles, once every page exists. The cover stays clean. */
  footers() {
    for (let p = 2; p <= this.page; p++) {
      this.doc.setPage(p);
      this.rule(LEFT, H - 46, WIDTH, LINE, 0.6);
      this.set({ size: 8.8, color: MUTED });
      this.doc.text(smart(this.running[p] || "Catholic Life Guide"), LEFT, H - 31);
      this.doc.text(String(p), W - LEFT, H - 31, { align: "right" });
      this.doc.textWithLink("guidecatholic.com", W / 2 - 34, H - 31, { url: "https://guidecatholic.com/" });
    }
  }
}

function cover(b: Book, name: string) {
  const { doc } = b;
  b.fill(0, 0, W, H, NIGHT);
  // Quiet rays behind the cross.
  doc.setDrawColor(24, 66, 124);
  doc.setLineWidth(1);
  for (let a = 0; a < 360; a += 7.5) {
    const r = (a * Math.PI) / 180;
    doc.line(W / 2 + Math.cos(r) * 78, 232 + Math.sin(r) * 78, W / 2 + Math.cos(r) * 178, 232 + Math.sin(r) * 178);
  }
  doc.setDrawColor(...GOLD);
  doc.setLineWidth(1.4);
  doc.rect(26, 26, W - 52, H - 52, "S");
  doc.setLineWidth(0.5);
  doc.rect(32, 32, W - 64, H - 64, "S");
  doc.circle(W / 2, 232, 68, "S");
  b.cross(W / 2, 184, 96, GOLD);

  b.textAt("Catholic", 60, 424, W - 120, { font: "display", size: 50, color: WHITE }, "center");
  b.textAt("Life Guide", 60, 480, W - 120, { font: "display", size: 50, color: WHITE }, "center");
  b.rule(W / 2 - 26, 554, 52, GOLD, 1.6);
  b.textAt("Faith, Church, sacraments, saints and a way of prayer for every day", 110, 570, W - 220, { size: 13, color: [214, 224, 240], lead: 19 }, "center");
  if (name) {
    b.eyebrow("Prepared for", W / 2, 646, GOLD, "center");
    let size = 24;
    while (size > 13 && b.lines(name, W - 130, { font: "display", size }).length > 1) size -= 1;
    b.textAt(name, 65, 656, W - 130, { font: "display", size, color: WHITE, lead: size * 1.25 }, "center");
  }
  b.textAt("guidecatholic.com", 60, 728, W - 120, { size: 10, color: [170, 188, 216] }, "center");
}

const DAY: Style = { font: "bold", size: 10.8, lead: 14 };
const PERSONAL = "Your Portrait";
const PLAN = "Your Way Forward";

function portrait(b: Book, { userName, levelTitle, result }: LifeGuideInput) {
  const { doc } = b;
  b.open(PERSONAL, userName ? `Dear ${userName},` : "Welcome,");
  b.entries[b.entries.length - 1].title = "A Letter to Begin";
  result.letter.letter.forEach((p) => {
    b.flow(p, { size: 12, lead: 19 });
    b.y += 9;
  });
  b.flow(
    "The first part of this guide is drawn from your own answers. The chapters that follow are a companion to the whole of Catholic life: what we believe, how we worship, how we live and how we pray. You do not have to read it in order. Keep it near the place where you pray.",
    { size: 12, lead: 19 },
  );
  b.y += 14;
  b.verse(result.verse);
  b.quote(result.letter.quote.text, result.letter.quote.by);

  b.open(PERSONAL, "Where You Are Today", "A quiz can count practices. It cannot measure your love, or how much God loves you. Read these numbers as a map, not a verdict.");
  b.fill(LEFT, b.y, WIDTH, 92, NIGHT, 8);
  b.textAt(`${result.score}%`, LEFT + 24, b.y + 24, 120, { font: "display", size: 42, color: WHITE });
  b.eyebrow("Your result", LEFT + 158, b.y + 34, GOLD);
  b.textAt(levelTitle, LEFT + 158, b.y + 43, WIDTH - 180, { font: "display", size: 19, color: WHITE });
  b.y += 116;
  for (const { area, score, status } of result.areas) {
    b.textAt(area.label, LEFT, b.y, 260, { font: "bold", size: 12 });
    b.set({ size: 11, color: MUTED });
    doc.text(`${status}  ·  ${score}%`, W - LEFT, b.y + 9.6, { align: "right" });
    b.bar(LEFT, b.y + 18, WIDTH, score);
    b.y += 45;
  }
  b.heading("What this tells us", 110);
  const { strongest, weakest } = result;
  if (strongest.score === weakest.score) {
    b.flow("Your answers are even across the five areas. Begin with whichever one draws your heart, and trust that the others will follow.");
  } else {
    b.rich([{ text: `Your strongest area is ${strongest.area.label}.`, bold: true }, { text: "Give thanks for it. It is a gift, and it can carry the rest." }], LEFT, WIDTH);
    b.y += 6;
    b.rich([{ text: `Your greatest room to grow is ${weakest.area.label}.`, bold: true }, { text: "Your plan begins there, because one small change will be felt the most." }], LEFT, WIDTH);
  }

  b.open(PERSONAL, "Your Five Areas", "What each area means, what your answers show, and one step that fits you now.");
  for (const { area, score, status, message, next } of result.areas) {
    b.heading(area.label, 150);
    b.y -= 3;
    b.flow(`${status}, ${score}%  ·  ${area.catechism}`, { font: "bold", size: 9.5, color: DEEP_GOLD });
    b.y += 3;
    b.flow(area.meaning, { color: MUTED });
    b.y += 5;
    b.flow(message);
    b.y += 5;
    b.rich([{ text: `Your next step, ${next.topic}:`, bold: true }, { text: next.step }], LEFT, WIDTH);
    b.y += 8;
    b.verse(area.verse);
  }

  b.open(PERSONAL, "Begin With These Three", "Not thirty things. Three. Start with the first and add the next when it has become a habit.");
  result.firstSteps.forEach(({ topic, answer, step }, i) => {
    const style: Style = { size: 12.5, lead: 19 };
    const h = b.heightOf(step, WIDTH - 90, style) + (answer ? 66 : 50);
    b.need(h + 14);
    b.fill(LEFT, b.y, WIDTH, h, CREAM, 8);
    b.textAt(String(i + 1), LEFT + 20, b.y + 14, 40, { font: "display", size: 34, color: GOLD });
    b.textAt(topic, LEFT + 66, b.y + 15, WIDTH - 90, { font: "display", size: 14.5, color: BLUE });
    const used = b.textAt(step, LEFT + 66, b.y + 37, WIDTH - 90, style);
    if (answer) b.textAt(`You answered: ${answer}`, LEFT + 66, b.y + 41 + used, WIDTH - 90, { size: 9.5, color: MUTED });
    b.y += h + 14;
  });
  b.quote("He who climbs never stops going from beginning to beginning, through beginnings that have no end.", "St. Gregory of Nyssa (CCC 2015)");

  const { saint } = result;
  b.open(PERSONAL, saint.name, `${saint.title}  ·  ${saint.dates}  ·  Feast: ${saint.feast}`);
  b.entries[b.entries.length - 1].title = `Your Patron: ${saint.name}`;
  b.flow("From your answers, this is a friend in heaven who understands the step in front of you.", { color: MUTED });
  b.y += 8;
  b.flow(saint.story, { size: 12, lead: 19 });
  b.heading("What this saint can teach you", 40);
  b.flow(saint.lesson, { size: 12, lead: 19 });
  b.y += 14;
  b.prayer(`A prayer to ${saint.name}`, saint.prayer);
  b.heading("How to walk with a patron saint", 90);
  b.bullets([
    { text: "Ask for this saint's prayers each morning, in one simple sentence." },
    { text: `Mark the feast day, ${saint.feast}, and go to Mass that day if you can.` },
    { text: "Before the year ends, read one good book about this saint." },
  ]);
}

function wayForward(b: Book, { userName, result }: LifeGuideInput) {
  b.open(PLAN, "Your Four-Week Plan", "One theme a week, chosen in the order your answers suggest. If you miss a day, simply take up the next one.");
  result.weeks.forEach(({ area, theme, days }, w) => {
    const text: Style = { size: 10.8, lead: 15.5 };
    const rowHeight = (d: (typeof days)[number]) => Math.max(17, b.heightOf(d.action, 262, text), b.heightOf(d.title, 98, DAY)) + 9;
    b.need(48 + days.reduce((sum, d) => sum + rowHeight(d), 0));
    b.fill(LEFT, b.y, WIDTH, 32, BLUE, 6);
    b.textAt(`Week ${w + 1}: ${theme}`, LEFT + 14, b.y + 9, 300, { font: "display", size: 14, color: WHITE });
    b.set({ size: 9.8, color: [214, 224, 240] });
    b.doc.text(area.label, W - LEFT - 14, b.y + 20, { align: "right" });
    b.y += 42;
    days.forEach((d, i) => {
      const h = rowHeight(d);
      b.checkbox(LEFT + 3, b.y);
      b.textAt(WEEKDAYS[i].slice(0, 3), LEFT + 24, b.y + 0.5, 34, { font: "bold", size: 10, color: DEEP_GOLD });
      b.textAt(d.title, LEFT + 58, b.y, 98, DAY);
      b.textAt(d.action, LEFT + 160, b.y, 262, text);
      b.set({ size: 9.3, color: MUTED });
      b.doc.text(d.minutes, W - LEFT, b.y + 8.7, { align: "right" });
      b.rule(LEFT, b.y + h - 5, WIDTH, LINE, 0.5);
      b.y += h;
    });
    b.y += 20;
  });

  b.open(PLAN, "A Rule of Life", "A rule is not a list of laws. It is a trellis that helps a vine grow. Write small, honest promises you can keep.");
  for (const [label, hint] of [
    ["Every day, I will", "a time and place for prayer, an offering in the morning, an Examen at night"],
    ["Every week, I will", "Sunday Mass, a day of rest, one work of mercy, a sacrifice on Friday"],
    ["Every month, I will", "Confession, a visit to the Blessed Sacrament, an hour of service"],
    ["Every year, I will", "a retreat, a pilgrimage, a book, the anniversary of my Baptism"],
  ]) {
    b.need(100);
    b.textAt(label, LEFT, b.y, WIDTH, { font: "display", size: 14, color: BLUE });
    b.textAt(`For example: ${hint}`, LEFT, b.y + 20, WIDTH, { size: 9.8, color: MUTED });
    b.y += 28;
    b.writingLines(2, 26);
    b.y += 18;
  }
  b.need(70);
  b.y += 26;
  b.rule(LEFT, b.y, 270, MUTED, 0.7);
  b.rule(LEFT + 310, b.y, WIDTH - 310, MUTED, 0.7);
  b.set({ size: 9.5, color: MUTED });
  b.doc.text(userName ? `Signed, ${userName}` : "Signed", LEFT, b.y + 14);
  b.doc.text("Date", LEFT + 310, b.y + 14);
  b.y += 24;

  b.open(PLAN, "My Prayer Journal", "Make copies of this page. Write what you asked for, and come back later to see how God answered.");
  for (const prompt of ["Today I thank God for", "The people I am praying for", "A word from Scripture that stayed with me", "Where I noticed God, and where I turned away", "One thing I will do tomorrow"]) {
    b.textAt(prompt, LEFT, b.y, WIDTH, { font: "display", size: 13, color: BLUE });
    b.y += 17;
    b.writingLines(3, 24.5);
    b.y += 18;
  }

  b.open(PLAN, "Continue the Journey", "Free pages to open when you want to go further. In the PDF you can tap each title.");
  for (const { title, note, url } of FURTHER_READING) {
    b.set({ font: "bold", size: 12, color: BLUE });
    b.doc.textWithLink(title, LEFT, b.y + 9.6, { url });
    b.textAt(note, LEFT, b.y + 16, WIDTH, { size: 10.5 });
    b.textAt(url.replace("https://", ""), LEFT, b.y + 31, WIDTH, { size: 9, color: MUTED });
    b.y += 51;
  }
  b.note(
    "About this guide. It was written by Guide Catholic to help you live your faith. It is not an official publication of the Church and does not replace the Catechism, your parish or the counsel of a priest. Scripture is quoted from the Douay-Rheims Bible, whose verse numbers can differ slightly from newer translations. CCC refers to the Catechism of the Catholic Church. If you are in crisis or in danger, please call your local emergency number. In the United States you can call or text 988 at any hour.",
  );
}

function apostles(b: Book, images: (string | null)[]) {
  const gap = 16;
  const w = (WIDTH - gap) / 2;
  APOSTLES.forEach((a, i) => {
    const h = 88;
    if (i % 2 === 0) b.need(h);
    const x = LEFT + (i % 2) * (w + gap);
    const img = images[i];
    if (img) b.doc.addImage(img, "JPEG", x, b.y, 54, 54);
    else b.fill(x, b.y, 54, 54, CREAM, 4);
    b.textAt(a.name, x + 64, b.y, w - 64, { font: "display", size: 12, color: BLUE });
    b.textAt(a.feast, x + 64, b.y + 16, w - 64, { font: "bold", size: 8.8, color: DEEP_GOLD });
    b.textAt(a.note, x + 64, b.y + 30, w - 64, { size: 9.9, lead: 13.1 });
    if (i % 2 === 1) b.y += h;
  });
  b.y += 4;
}

function chapter(b: Book, c: Chapter, images: (string | null)[]) {
  b.open(c.part, c.title, c.lede);
  if (c.verse) b.verse(c.verse);
  c.blocks.forEach((block: Block, i) => {
    const next = c.blocks[i + 1]?.t;
    switch (block.t) {
      case "p": b.flow(block.text); b.y += 9; break;
      case "h": b.heading(block.text, next === "cards" ? 110 : 60); break;
      case "note": b.note(block.text); break;
      case "list": b.bullets(block.items); break;
      case "steps": b.numbered(block.items); break;
      case "cards": b.cards(block.items); break;
      case "timeline": b.timeline(block.items); break;
      case "quote": b.quote(block.text, block.by); break;
      case "prayer": b.prayer(block.title, block.text); break;
      case "apostles": apostles(b, images); break;
    }
  });
  pause(b, c);
}

/** Closes a chapter with two questions, one page to read next, and writing lines to the foot of the page. */
function pause(b: Book, { reflect, more }: Chapter) {
  const style: Style = { size: BODY, lead: 17.6 };
  const questions = reflect.reduce((sum, q) => sum + b.heightOf(q, WIDTH - 36, style) + 5, 0);
  const box = questions + 66;
  b.need(box + 20);
  b.y += 12;
  b.fill(LEFT, b.y, WIDTH, box, [238, 243, 250], 6);
  b.textAt("Pause and pray", LEFT + 18, b.y + 13, WIDTH - 36, { font: "display", size: 14, color: BLUE });
  let y = b.y + 36;
  for (const q of reflect) y += b.textAt(q, LEFT + 18, y, WIDTH - 36, style) + 5;
  b.set({ size: 10.6, color: MUTED });
  b.doc.text("Read next: ", LEFT + 18, y + 13);
  const x = LEFT + 18 + b.doc.getTextWidth("Read next: ");
  b.set({ font: "bold", size: 10.6, color: BLUE });
  b.doc.textWithLink(smart(more.title), x, y + 13, { url: more.url });
  b.y += box + 4;
  // Only when there is room for more than one line, and never a whole page of them.
  const lines = Math.min(14, Math.floor((BOTTOM - b.y) / 27));
  if (lines > 1) b.writingLines(lines, 27);
}

/** Fills the page kept free after the cover. */
function contents(b: Book, page: number) {
  const { doc } = b;
  doc.setPage(page);
  b.fill(0, 0, W, 10, BLUE);
  b.fill(0, 10, W, 2.5, GOLD);
  let y = 62;
  y += b.textAt("Contents", LEFT, y, WIDTH, { font: "display", size: 27, color: NIGHT }) + 2;
  let part = "";
  for (const e of b.entries) {
    if (e.part !== part) {
      part = e.part;
      y += 15;
      b.eyebrow(part, LEFT, y);
      y += 9;
    }
    b.set({ size: 11 });
    const title = smart(e.title);
    doc.text(title, LEFT, y + 9);
    const end = LEFT + doc.getTextWidth(title) + 8;
    doc.text(String(e.page), W - LEFT, y + 9, { align: "right" });
    doc.setDrawColor(...LINE);
    doc.setLineWidth(0.8);
    doc.line(end, y + 8, W - LEFT - 22, y + 8);
    doc.link(LEFT, y - 2, WIDTH, 16, { pageNumber: e.page });
    y += 17.5;
  }
}

export async function createLifeGuidePdf(input: LifeGuideInput): Promise<Blob> {
  const base = "/fonts/guide/";
  const [body, bold, display, ...images] = await Promise.all([
    fetchBase64(`${base}SourceSans3-Regular.ttf`),
    fetchBase64(`${base}SourceSans3-Bold.ttf`),
    fetchBase64(`${base}PlayfairDisplay-Bold.ttf`),
    ...APOSTLES.map((a) => loadPortrait(a.image)),
  ]);
  const b = new Book({ body: body!, bold: bold!, display: display! });
  const guide = { ...input, userName: printable(input.userName) };
  b.doc.setProperties({ title: "Catholic Life Guide", author: "Guide Catholic", subject: "A personal guide to Catholic faith, prayer and life" });
  b.doc.setLanguage("en-US");

  cover(b, guide.userName);
  b.newPage();
  const contentsPage = b.page;
  portrait(b, guide);
  CHAPTERS.forEach((c) => chapter(b, c, images));
  wayForward(b, guide);
  contents(b, contentsPage);
  b.footers();
  for (const e of b.entries) b.doc.outline.add(null, e.title, { pageNumber: e.page });
  return b.doc.output("blob");
}
