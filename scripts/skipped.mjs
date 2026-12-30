#!/usr/bin/env node
/**
 * What the robot left out, and why (docs/writing-and-facts.md, part 4). The writer delivers a skip as an empty commit in a
 * branch claude/article-skip-<date>-<hour> or claude/improve-skip-<date>-<hour>; the Action runs this script with the
 * branch and the message of the commit, and the Control Center shows the reason. Nobody has to answer anything.
 *
 *   node scripts/skipped.mjs add <branch> <message>
 *
 * The message: "[CF-Pages-Skip] Skip: <address or subject>" and, in the next lines, the reason in Portuguese.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const LOG = path.join(path.dirname(fileURLToPath(import.meta.url)), "../src/data/skippedArticles.json");
export const PAUSE = 30; // days before the improver tries a page it skipped again
export const skipped = () => JSON.parse(fs.readFileSync(LOG, "utf8"));
export const isPaused = (slug, today, list = skipped()) => list.some((s) => s.kind === "improve" && s.subject === slug && (Date.parse(today) - Date.parse(s.date)) / 864e5 < PAUSE);

/** The entry a branch and its message describe, or an error. */
export function parseSkip(branch, message) {
  const [, kind, date] = branch.match(/^claude\/(article|improve)-skip-(\d{4}-\d{2}-\d{2})(?:-[a-z0-9-]+)?$/) ?? [];
  if (!kind) throw new Error(`Not a skip branch: ${branch}`);
  const [first, ...rest] = message.trim().split("\n"), subject = first.match(/^(?:\[CF-Pages-Skip\] )?Skip: (.{3,120})$/)?.[1].trim();
  const reason = rest.filter((l) => !/^[A-Z][\w-]+: .*(?:@|https:)/.test(l)).join(" ").replace(/\s+/g, " ").trim();
  if (!subject) throw new Error('The first line must be "[CF-Pages-Skip] Skip: <address or subject>"');
  if (reason.length < 20) throw new Error("Say the reason in the lines after the first");
  return { kind: kind === "article" ? "new" : "improve", subject, reason: reason.slice(0, 400), date };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [, , command, branch, message] = process.argv;
  if (command !== "add" || !branch || !message) { console.error('Usage: node scripts/skipped.mjs add <branch> "<message>"'); process.exit(1); }
  const entry = { ...parseSkip(branch, message), t: new Date().toISOString() };
  fs.writeFileSync(LOG, `${JSON.stringify([entry, ...skipped()].slice(0, 200), null, 1)}\n`);
  console.log(entry.subject);
}
