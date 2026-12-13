#!/usr/bin/env node
/**
 * Render a few sample share images so the design can be reviewed.
 * Run: node scripts/og/render-samples.mjs <outDir>
 */
import fs from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer";
import { ogHtml, splitTitle } from "./template.mjs";

const outDir = process.argv[2];
if (!outDir) throw new Error("Usage: node scripts/og/render-samples.mjs <outDir>");
fs.mkdirSync(outDir, { recursive: true });

const SAMPLES = [
  ["fat-tuesday", "Fat Tuesday 2027 (Feb 9): Is Mardi Gras Catholic? | Guide Catholic", "Liturgy & Worship"],
  ["do-animals-go-to-heaven", "Do Animals Go to Heaven? What the Catholic Church Teaches | Guide Catholic", "Catholic Doctrine"],
  ["saint-lucy", "Saint of the Day (December 13): St. Lucy of Syracuse — Virgin Martyr Whose Name Means Light | Guide Catholic", "Saints"],
  ["athanasian-creed", "The Athanasian Creed (Quicumque Vult): Full Text in Latin and English, Meaning and History | Guide Catholic", "Prayers"],
];

const browser = await puppeteer.launch({ headless: "new" });
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
for (const [name, raw, category] of SAMPLES) {
  await page.setContent(ogHtml(splitTitle(raw, category)), { waitUntil: "load" });
  const size = await page.evaluate(() => document.getElementById("t").style.fontSize);
  const out = path.join(outDir, `${name}.jpg`);
  await page.screenshot({ path: out, type: "jpeg", quality: 82, clip: { x: 0, y: 0, width: 1200, height: 630 } });
  console.log(`${out} ${Math.round(fs.statSync(out).size / 1024)} KB title ${size || "72px"}`);
}
await browser.close();
