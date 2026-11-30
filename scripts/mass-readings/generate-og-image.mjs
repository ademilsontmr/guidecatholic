#!/usr/bin/env node
/**
 * Share image (1200x630) used by /daily-mass-readings/ and every day page:
 *   public/images/mass-readings/daily-mass-readings-og.jpg
 * Run: node scripts/mass-readings/generate-og-image.mjs   (uses the puppeteer dev dependency)
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "../..");
const outDir = path.join(root, "public/images/mass-readings");
fs.mkdirSync(outDir, { recursive: true });

const NAVY = "#0f263d";
const BLUE = "#0d4b92";
const GOLD = "#d5a015";
const GOLD_LIGHT = "#f1d27a";
const CREAM = "#faf8f2";
const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "'Helvetica Neue', Arial, sans-serif";

/** Open book with a ribbon marker, drawn in gold line work. */
const book = (cx, cy) => `
  <g transform="translate(${cx} ${cy})" fill="none" stroke="${GOLD}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
    <path d="M0 -6 C -26 -20 -58 -22 -86 -12 L -86 46 C -58 36 -26 38 0 52 Z"/>
    <path d="M0 -6 C 26 -20 58 -22 86 -12 L 86 46 C 58 36 26 38 0 52 Z"/>
    <path d="M0 -6 L0 52"/>
    <path d="M-70 6 C -50 0 -28 0 -14 6 M-70 20 C -50 14 -28 14 -14 20 M14 6 C 28 0 50 0 70 6 M14 20 C 28 14 50 14 70 20" stroke-width="2" opacity="0.7"/>
    <path d="M44 -16 L44 70 L52 60 L60 70 L60 -18" fill="${GOLD}" stroke="none" opacity="0.9"/>
  </g>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${NAVY}"/>
      <stop offset="1" stop-color="${BLUE}"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.5" cy="0.42" r="0.5">
      <stop offset="0" stop-color="${GOLD}" stop-opacity="0.22"/>
      <stop offset="1" stop-color="${GOLD}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  ${book(600, 112)}
  <text x="600" y="238" text-anchor="middle" font-family="${SANS}" font-size="26" font-weight="700" letter-spacing="6" fill="${GOLD_LIGHT}">GUIDE CATHOLIC</text>
  <text x="600" y="338" text-anchor="middle" font-family="${SERIF}" font-size="92" font-weight="700" fill="${CREAM}">Daily Mass Readings</text>
  <rect x="555" y="372" width="90" height="4" rx="2" fill="${GOLD}"/>
  <text x="600" y="432" text-anchor="middle" font-family="${SANS}" font-size="32" fill="${CREAM}" opacity="0.92">Today's readings in full, with a reflection and prayer</text>
  <text x="600" y="555" text-anchor="middle" font-family="${SANS}" font-size="26" font-weight="700" fill="${GOLD_LIGHT}">guidecatholic.com/daily-mass-readings</text>
</svg>`;

const browser = await puppeteer.launch({ headless: "new" });
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
await page.setContent(`<html><body style="margin:0">${svg}</body></html>`);
const out = path.join(outDir, "daily-mass-readings-og.jpg");
await page.screenshot({ path: out, type: "jpeg", quality: 80, clip: { x: 0, y: 0, width: 1200, height: 630 } });
await browser.close();
console.log(`Wrote ${path.relative(root, out)} (${Math.round(fs.statSync(out).size / 1024)} KB)`);
