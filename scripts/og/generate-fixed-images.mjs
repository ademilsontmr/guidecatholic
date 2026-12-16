#!/usr/bin/env node
/**
 * The share images that are not generated per page, in the same light design as the rest:
 *   public/og-image.png                                    home page and site-wide default
 *   public/images/rosary/rosary-og.jpg                     /rosary/
 *   public/images/mass-readings/daily-mass-readings-og.jpg /daily-mass-readings/ and every day page
 * Run: node scripts/og/generate-fixed-images.mjs   (uses the puppeteer dev dependency)
 * After changing one, bump the ?v= on its URLs in src/ (and index.html for og-image.png).
 */
import fs from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer";
import { renderOg } from "./template.mjs";
import { ROOT } from "./paths.mjs";

const IMAGES = [
  {
    file: "public/og-image.png",
    title: "Grow in Catholic faith, prayer and spiritual life",
    desc: "Guides on prayer, sacraments, saints, Scripture and doctrine, plus the daily Mass readings, the Rosary, the saint of the day and novenas.",
    pill: "Free Catholic content",
  },
  {
    file: "public/images/rosary/rosary-og.jpg",
    kicker: "Holy Rosary",
    title: "Pray the Holy Rosary online",
    desc: "Bead by bead, with today's mysteries, all 20 mysteries with Scripture, every Rosary prayer in full, and the weekday schedule.",
    pill: "Pray now",
  },
  {
    file: "public/images/mass-readings/daily-mass-readings-og.jpg",
    kicker: "Daily Mass Readings",
    title: "Today's Mass readings in full",
    desc: "The first reading, psalm and Gospel of every day, from Advent 2026 to November 2027, with an original reflection and a prayer.",
    pill: "Read today",
  },
];

const browser = await puppeteer.launch({ headless: "new" });
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
for (const { file, ...props } of IMAGES) {
  await renderOg(page, props);
  const out = path.join(ROOT, file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const png = out.endsWith(".png");
  await page.screenshot({ path: out, type: png ? "png" : "jpeg", ...(png ? {} : { quality: 80 }), clip: { x: 0, y: 0, width: 1200, height: 630 } });
  console.log(`${file} ${Math.round(fs.statSync(out).size / 1024)} KB`);
}
await browser.close();
