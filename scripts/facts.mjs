/**
 * The proof of the facts in an article: a separate step from the writing (docs/writing-and-facts.md, part 2).
 *
 * The writer ends the page's file with a comment, FACTS, that lists each statement with the page it comes from and the
 * exact words of that page. This script opens every page again and refuses the article when the words are not there, when
 * a number or a pope in the sentence is not in the proof, or when a sentence that needs a proof has none. It cannot tell
 * whether the writer understood the source, so the rereading of part 2 is still needed. The comment never reaches the site.
 *
 *   node scripts/facts.mjs list <file>    the sentences that need a proof and do not have one yet
 *   node scripts/facts.mjs check <file>   opens the sources and prints every problem
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import ts from "typescript";
import { plainText, sentences } from "./natural-language.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const BLOCK = /\n?\/\* FACTS\s*\n([\s\S]*?)\n?\*\/\s*$/;
/** The source without the comment: what the site shows. */
export const withoutFacts = (source) => source.replace(BLOCK, "\n");

export function readFacts(source) {
  const block = source.match(BLOCK)?.[1];
  if (!block) return null;
  const facts = JSON.parse(block);
  if (!Array.isArray(facts)) throw new Error("FACTS must be a list");
  return facts;
}

/** The paragraphs of a page's file: texts of a data file, or the elements of a .tsx page, with their links flattened. */
export function paragraphsOf(source, file = "page.ts") {
  const out = [], tree = ts.createSourceFile(file, withoutFacts(source), ts.ScriptTarget.Latest, true, file.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const flat = (n) => {
    if (ts.isJsxText(n)) return n.text;
    if (ts.isStringLiteralLike(n)) return n.text;
    if (ts.isTemplateExpression(n)) return n.head.text + n.templateSpans.map((s) => `https://x${s.literal.text}`).join("");
    if (ts.isJsxExpression(n)) return n.expression ? flat(n.expression) : "";
    if (ts.isJsxElement(n)) return n.children.map(flat).join("");
    return "";
  };
  (function walk(n) {
    if (ts.isImportDeclaration(n) || ts.isJsxAttributes(n) || ts.isTypeNode(n)) return;
    const block = ts.isJsxElement(n) && /^(p|li|td|h[1-4]|blockquote|LinkedText)$/.test(n.openingElement.tagName.getText());
    if (block || ts.isTemplateExpression(n) || ts.isStringLiteralLike(n)) {
      const text = plainText(flat(n));
      if (/ /.test(text)) out.push(text);
      if (block || !ts.isTemplateExpression(n)) return;
    } else ts.forEachChild(n, walk);
  })(tree);
  return [...new Set(out)];
}

const norm = (s) => plainText(s).normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const ROMAN = "(?:X{0,3}(?:IX|IV|V?I{1,3}|V|X))";
const UNIVERSAL = /\b(?:universal|whole|entire) (?:\w+ )?(?:church|calendar)\b|\bchurch universal\b/i;
/** Words that make a sentence a statement of history, law or doctrine even without a number. */
/** Words that state a rule, a custom of the liturgy or a tradition, even without a number or a name. */
const STATES = /\b(?:(?<![Ww]hat )(?:[Tt]he|Catholic|Eastern|Orthodox|Latin|Roman) Church(?:es)? (?:\w+ )?(?:says?|teach(?:es)?|taught|calls?|asks?|keeps?|celebrates?|uses?|reads?|gives?|provides?|sets?|lists?|requires?|forbids?|allows?|permits?|commands?|recommends?|honou?rs|observes?|describes?|explains?|adds?|notes?|obliges?|holds?)|(?:Missal|Norms|Catechism|Code|Lectionary|Directory|Enchiridion|Martyrology|Encyclopedia)(?: \w+)? (?:says?|teach(?:es)?|taught|calls?|asks?|keeps?|celebrates?|uses?|reads?|gives?|provides?|sets?|lists?|requires?|forbids?|allows?|permits?|commands?|recommends?|honou?rs|observes?|describes?|explains?|adds?|notes?|obliges?|holds?)|Catholics (?:\w+ )?(?:are|were) (?:\w+ )?(?:obliged|required|bound|allowed|permitted|forbidden)|Catholics (?:must|may not|cannot)|[Tt]radition (?:says|holds|points|places|names|gives)|[Bb]ishops (?:have )?(?:moved|transferred|decided|decreed|approved)|[Pp]riests? (?:wears?|uses?)|Pope [A-Z]\w+ (?:\w+ )?(?:said|wrote|taught|declared|approved|restored|extended|called|decreed))\b/;
/** "To see what comes next, read ..." sends the reader to another page and states nothing. */
const POINTER = /^(?:To (?:see|learn|know|read|understand)\b.*\b(?:read|see|visit)\b|Read|See|Visit|Ask|Check|Call) /;

const WEIGHTY = /\b(?:instituted|established the feast|canoni[sz]ed|beatified|declared (?:a |her |him )?(?:saint|blessed|doctor|dogma)|dogma|infallib|holy days? of obligation|obligat(?:ion|ory)|excommunicat|(?:plenary|partial) indulgence|mortal sin|martyred|encyclical|apostolic (?:letter|exhortation|constitution)|(?:Second|First) Vatican Council|Vatican II|Council of [A-Z]|canon law|the Church (?:teaches|forbids|requires|commands|allows|permits)|the Catechism (?:says|teaches|calls|explains|quotes))\b/;
/** An event the sentence tells, and how a source may tell it. "He joined the Order in 1222" is not proven by "he returned in 1222". */
const EVENTS = [
  ["birth", /\b(?:was|were) born\b|\bborn (?:in|at|on|near)\b/i, /born|birth|\d{3,4} \d{3,4}/],
  ["death", /\bdied\b/i, /died|dies|death|dead|funeral|passed away|killed|martyr|executed|beheaded|\d{3,4} \d{3,4}/],
  ["joining", /\b(?:joined|entered) the (?:\w+ )?[A-Z]|\bbecame an? (?:Dominican|Franciscan|Jesuit|Carmelite|Benedictine|Augustinian|monk|nun|friar)\b/, /join|enter|habit|profess|became|novi|admitted|vows/],
  ["ordination", /\bordained\b/i, /ordain|ordination|priest|deacon|ordering/],
  ["canonization", /\bcanoni[sz]ed\b|\bdeclared (?:him|her|them)? ?(?:a |to be a )?saint/i, /canoni|declared|saint/],
  ["election", /\belected\b/i, /elect|chosen|chose|appointed|became/],
  ["foundation", /\bfounded\b/i, /found|establish|institut|began|created|start|organi/],
];
const CALENDAR_YEAR = 2025; // dates from this year on are checked against the calendar (check-calendar.mjs), not against a page

/** What a proof must contain: the years, popes, numbered paragraphs and canons of a sentence. */
export function tokensOf(sentence) {
  const s = plainText(sentence), t = new Set();
  for (const [, y] of s.matchAll(/(?<![:\d.,-])\b([1-9]\d{2,3})\b(?![:\d]|,\d)/g)) if (+y < CALENDAR_YEAR && !/\b(?:nos?\.|CCC|canons?|cann?\.) ?[\d, and–-]*$/i.test(s.slice(0, s.indexOf(y)))) t.add(y);
  for (const [, ref] of s.matchAll(/\b(?:CCC|Catechism(?: of the Catholic Church)?,?(?: \(?nos?\.)?|nos?\.|[Cc]anons?|cann?\.) ?(\d{1,4})/g)) t.add(ref);
  for (const [name] of s.matchAll(new RegExp(`\\b(?:Leo|Pius|Benedict|John Paul|Paul|John|Gregory|Clement|Innocent|Urban|Boniface|Sixtus|Alexander|Julius|Nicholas|Eugene|Callixtus|Celestine|Damasus|Gelasius) ${ROMAN}\\b(?!:)`, "g"))) t.add(name);
  return [...t];
}
const quotesOf = (s) => [...plainText(s).matchAll(/"([^"]+)"/g)].map((m) => m[1]).filter((q) => q.split(" ").length >= 5);
export const needsProof = (s) => /[.!?]["')]*$/.test(plainText(s)) && !/\?["')]*$/.test(plainText(s)) && (tokensOf(s).length > 0 || quotesOf(s).length > 0 || (!POINTER.test(plainText(s)) && [WEIGHTY, STATES, UNIVERSAL].some((r) => r.test(plainText(s)))));

/** Places anyone can write in, copies of copies, and our own sites: not a proof. Scripture on CBO is the public Douay-Rheims. */
const NOT_A_SOURCE = /(?:^|\.)(?:wikipedia\.org|wikimedia\.org|wikiwand\.com|fandom\.com|reddit\.com|quora\.com|facebook\.com|x\.com|twitter\.com|instagram\.com|tiktok\.com|youtube\.com|pinterest\.com|medium\.com|substack\.com|blogspot\.[a-z.]+|wordpress\.com|scribd\.com|answers\.com|guidecatholic\.com|protestantguide\.com)$/;
const SCOPES = ["universal Church", "United States", "one place", "former calendar", "not about a rule"];
const CALENDAR = "scripts/usccb-calendar.json";

async function pageText(url, tries = process.env.GITHUB_ACTIONS ? 3 : 2) {
  try { return await readPage(url); } catch (e) {
    if (tries <= 1 || /not a page of text|answered 4(?!29)/.test(e.message)) throw e;
    await new Promise((r) => setTimeout(r, 4000));
    return pageText(url, tries - 1);
  }
}
async function readPage(url) {
  const r = await fetch(url, { signal: AbortSignal.timeout(30000), headers: { "user-agent": "Mozilla/5.0 (compatible; fact-check)" } });
  if (!r.ok) throw new Error(`answered ${r.status}`);
  if (!/html|text\/plain/.test(r.headers.get("content-type") ?? "")) throw new Error("is not a page of text (a PDF cannot be compared)");
  const bytes = await r.arrayBuffer();
  let html = new TextDecoder("utf-8").decode(bytes);
  if (html.includes("\ufffd")) html = new TextDecoder("windows-1252").decode(bytes);
  return norm(html.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&([a-z])(?:acute|grave|circ|uml|tilde|cedil);/gi, "$1").replace(/&amp;/g, " ").replace(/&[a-z]+\d*;/gi, " "));
}

/**
 * Problems in the facts of a page. `before` is the published version of an improved page: only the sentences that are
 * new or changed need a proof.
 */
export async function factProblems(source, file, before = "") {
  const problems = [], old = new Set(paragraphsOf(before, file).flatMap(sentences).map(norm));
  const all = [...new Set(paragraphsOf(source, file).flatMap(sentences))], fresh = all.filter((s) => !old.has(norm(s)));
  const need = fresh.filter(needsProof);
  let facts;
  try { facts = readFacts(source); } catch (e) { return { problems: [`The FACTS comment is not valid JSON: ${e.message}`], missing: need, checked: 0 }; }
  if (!facts) return { problems: need.length ? [`${need.length} sentences state a fact and the file has no FACTS comment (docs/writing-and-facts.md, part 2)`] : [], missing: need, checked: 0 };

  const pages = new Map();
  const open = (url) => pages.get(url) ?? pages.set(url, pageText(url).then((text) => ({ text }), (e) => ({ error: e.message }))).get(url);
  const inPage = new Set(all.map(norm)), whole = [...inPage].join(" | ");
  // The writer's own check is strict. In the Action some sites refuse GitHub's machines: there, a page that does not open
  // is only a warning, as long as most proofs were read again. Words that are missing from an open page always refuse.
  const lenient = !!process.env.GITHUB_ACTIONS, unread = [];
  const proven = new Map(); // sentence -> the proofs that hold
  await Promise.all(facts.map(async (f, i) => {
    const name = `Fact ${i + 1}`, claims = [f.claim].flat().filter(Boolean), say = (t) => problems.push(`${name}: ${t}`);
    if (!claims.length || !f.source || !f.evidence) return say("needs claim, source and evidence");
    for (const c of claims) if (!whole.includes(norm(c))) say(`the claim is not in the page word for word: "${c}"`);
    if (!SCOPES.includes(f.scope)) return say(`scope must be one of: ${SCOPES.join(", ")}`);
    const words = f.evidence.split(/\s+/).length;
    if ((words < 4 && f.source !== CALENDAR) || words > 70) return say(`the evidence has ${words} words; copy 4 to 70 words of the source, exactly`);
    if (claims.some((c) => UNIVERSAL.test(c)) && f.scope === "universal Church" && !/universal|whole|entire|general/i.test(f.evidence)) return say(`the claim says "universal" or "whole Church" and the evidence does not: "${f.evidence}"`);
    if (claims.some((c) => UNIVERSAL.test(c)) && ["United States", "one place"].includes(f.scope)) return say(`the claim speaks of the whole Church, but its scope is "${f.scope}"`);
    if (f.source === CALENDAR) {
      const day = JSON.parse(fs.readFileSync(path.join(root, CALENDAR), "utf8"))[f.date];
      if (!day || !norm(JSON.stringify(day)).includes(norm(f.evidence))) return say(`${CALENDAR} does not say this on ${f.date}`);
    } else {
      let url;
      try { url = new URL(f.source); } catch { return say(`invalid source: ${f.source}`); }
      if (url.protocol !== "https:" || NOT_A_SOURCE.test(url.hostname)) return say(`${url.hostname} is not a source; find the document it relies on`);
      if (url.hostname === "catholicbibleonline.com" && !url.pathname.startsWith("/bible/")) return say("Catholic Bible Online proves only the text of Scripture (/bible/)");
      const page = await open(f.source);
      if (page.error && lenient) { unread.push(f); f.page = null; }
      else if (page.error) return say(`the page could not be read (${page.error}); prove it with another page: ${f.source}`);
      else if (!page.text.includes(norm(f.evidence))) return say(`these words are not in ${f.source}: "${f.evidence}"`);
      else { f.page = page.text; const at = page.text.indexOf(norm(f.evidence)); f.start = page.text.slice(Math.max(0, at - 40), at); }
    }
    for (const c of claims) for (const s of fresh) if (norm(s).includes(norm(c)) || norm(c).includes(norm(s))) proven.set(s, [...(proven.get(s) ?? []), f]);
  }));

  if (unread.length > facts.length / 2) problems.push(`${unread.length} of ${facts.length} sources did not open, too many to trust the rest`);

  const missing = [];
  for (const s of need) {
    const proofs = proven.get(s);
    if (!proofs) { missing.push(s); continue; }
    const told = new Set(proofs.flatMap((f) => [f.claim].flat()).map(norm).filter((c) => norm(s).includes(c)).flatMap((c) => c.split(" "))), said = norm(s).split(" ");
    if (!proofs.some((f) => [f.claim].flat().some((c) => norm(c).includes(norm(s)))) && said.filter((w) => told.has(w)).length < said.length / 2) problems.push(`The proof covers only a small part of this sentence; claim the whole statement: "${s}"`);
    const words = ` ${proofs.map((f) => `${f.start ?? ""} ${norm(f.evidence)}`).join(" ")} `.replace(/ pp (?=[ivxl]+ )/g, " "); // "PAULUS PP. VI"
    // "Paul VI" may be signed "PAUL VI, POPE"; a paragraph or canon number has to be in the words copied, or just before them on the page
    const absent = tokensOf(s).filter((t) => !words.includes(` ${norm(t)} `));
    if (absent.length) problems.push(`The proof of this sentence does not mention ${absent.join(", ")}: "${s}"`);
    const missingEvent = EVENTS.filter(([, told, source]) => /\b\d{3,4}\b/.test(s) && told.test(s.replace(/"[^"]*"/g, "")) && !source.test(words)).map(([name]) => name);
    if (missingEvent.length) problems.push(`The words copied do not tell the ${missingEvent.join(" or ")}, only something near it; copy the words that do: "${s}"`);
    if (/\b(?:United States|U\.S\.)/.test(s) && /\bobligat|\babstinence\b|\bfasting\b|\bprecept\b|\btransferred\b/i.test(s) && !proofs.some((f) => f.scope === "United States")) problems.push(`This sentence states a rule in the United States and no proof is from there; prove it with a U.S. source, scope "United States": "${s}"`);
    for (const q of quotesOf(s)) if (!proofs.some((f) => f.page?.includes(norm(q)) || unread.includes(f))) problems.push(`This quotation is not in its source, word for word: "${q}"`);
    if (UNIVERSAL.test(s) && !proofs.some((f) => f.scope === "universal Church")) problems.push(`Nothing proves that this is about the whole Church: "${s}"`);
    if (proofs.some((f) => f.scope === "United States" && f.source !== CALENDAR) && !/United States|U\.S\.|American|USCCB/.test(s)) problems.push(`This is a rule of the United States only; the sentence must say so: "${s}"`);
    if (proofs.some((f) => f.scope === "former calendar") && !/\b(?:before|until|former(?:ly)?|older?|earlier|then|was|were|used to|had|1962|traditional|moved|placed|restored|extended|approved)\b/i.test(s)) problems.push(`This comes from the former calendar; the sentence must say it is not today's: "${s}"`);
  }
  for (const s of missing) problems.push(`No proof in FACTS: "${s}"`);
  return { problems, missing, checked: facts.length, warnings: unread.map((f) => `Did not open here, proven only by the writer: ${f.source}`) };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [, , command, file] = process.argv;
  if (!["list", "check"].includes(command) || !file) { console.error("Usage: node scripts/facts.mjs list | check <file>"); process.exit(1); }
  const source = fs.readFileSync(path.resolve(file), "utf8");
  let before = ""; // the published version of an improved page: its old sentences are not asked again
  try { before = execFileSync("git", ["show", `HEAD:./${path.basename(file)}`], { cwd: path.dirname(path.resolve(file)), encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }); } catch { /* a new article */ }
  const old = new Set(paragraphsOf(before, file).flatMap(sentences).map(norm));
  if (command === "list") {
    let claims = [];
    try { claims = (readFacts(source) ?? []).flatMap((f) => [f.claim].flat()).map(norm); } catch { /* the block is being written */ }
    for (const s of new Set(paragraphsOf(source, file).flatMap(sentences).filter((s) => needsProof(s) && !old.has(norm(s))))) if (!claims.some((c) => norm(s).includes(c) || c.includes(norm(s)))) console.log(`- ${s}\n    must prove: ${[...tokensOf(s), ...quotesOf(s).map((q) => `"${q}"`)].join("; ") || "the statement itself"}`);
  } else {
    const { problems, checked } = await factProblems(source, file, before);
    problems.forEach((p) => console.log(`Problem: ${p}`));
    if (problems.length) process.exit(1);
    console.log(`OK, ${checked} facts proven`);
  }
}
