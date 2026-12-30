import test from 'node:test';
import assert from 'node:assert/strict';
import { findHabits, languageProblems, sentences } from '../scripts/natural-language.mjs';
import { today } from '../monitor/src/core.js';
import { panel } from '../monitor/src/panel.js';
import { isPaused, parseSkip } from '../scripts/skipped.mjs';
import { factProblems, needsProof, paragraphsOf, tokensOf, withoutFacts } from '../scripts/facts.mjs';

const kinds = (...p) => findHabits(p).map((h) => h.kind);
test('the paragraph a reader complained about is refused, and its plain version is not', () => {
  const bad = "Catholics approaching Christmas solemnity and octave home prayer need clarity before sentiment. Stephen's blood follows Bethlehem's song. The Roman Rite already orders the season; home prayer should echo the altar, not compete with it. John's love follows Stephen's courage.";
  for (const kind of ['opening', 'slogan', 'maxim', 'empty', 'contrast']) assert.ok(kinds(bad).includes(kind), kind);
  assert.ok(languageProblems([bad]).length >= 5);
  assert.deepEqual(languageProblems(['The day after Christmas the vestments are red, because December 26 is the feast of St. Stephen, the first Christian to be killed for his faith. He was one of the seven men chosen to help the apostles care for widows in Jerusalem. As he was being stoned he prayed for the men who were killing him (Acts 7), as Jesus had done on the cross.']), []);
});
test('ordinary sentences are not slogans', () => {
  assert.deepEqual(kinds('Fast for one hour before receiving Communion.', 'Arrive ten minutes before Mass.', 'Say grace before meals.', 'The priest washes his hands. Then he prays over the gifts and invites the people to pray with him.', 'Leo XIII died in 1903.'), []);
});
test('a contrast is allowed twice, tiny sentences in a row are not', () => {
  const c = (n) => Array.from({ length: n }, (_, i) => `This is a custom of place number ${i}, not a law of the Church.`);
  assert.deepEqual(languageProblems(c(2)), []);
  assert.equal(languageProblems(c(3)).length, 1);
  assert.deepEqual(kinds('Pause. Breathe slowly. God is patient. Then go on with the day and the work that you have in front of you.'), ['staccato']);
});
test('sentences keep abbreviations together', () => {
  assert.equal(sentences('St. Paul wrote to them. See CCC no. 1376 and Fr. Smith.').length, 2);
});

const page = (text, facts) => `export default { answer: ${JSON.stringify(text)} };\n${facts ? `/* FACTS\n${JSON.stringify(facts)}\n*/\n` : ''}`;
const SOURCE = '<p>A year later, in 1893, Leo XIII instituted a Feast of the Holy Family for any diocese that petitioned for it. In 1921 Benedict XV placed the feast on the universal calendar.</p>';
const url = 'https://example.org/holy-family';
const check = async (text, facts, before = '') => {
  const real = globalThis.fetch;
  globalThis.fetch = async (u) => (String(u) === url ? new Response(SOURCE, { headers: { 'content-type': 'text/html' } }) : new Response('no', { status: 403 }));
  try { return (await factProblems(page(text, facts), 'page.ts', before)).problems; } finally { globalThis.fetch = real; }
};
const leo = { source: url, evidence: 'in 1893, Leo XIII instituted a Feast of the Holy Family for any diocese that petitioned for it', scope: 'one place' };
const benedict = { source: url, evidence: 'In 1921 Benedict XV placed the feast on the universal calendar', scope: 'universal Church' };

test('the error a priest corrected cannot be published', async () => {
  const wrong = 'Leo XIII instituted the feast for the universal Church in 1893.';
  assert.match((await check(wrong))[0], /no FACTS comment/);
  assert.match((await check(wrong, [{ ...leo, claim: wrong }])).join(), /scope is "one place"/);
  assert.match((await check(wrong, [{ ...leo, claim: wrong, scope: 'universal Church' }])).join(), /the evidence does not/);
  assert.match((await check(wrong, [{ ...benedict, claim: wrong }])).join(), /does not mention 1893, Leo XIII/);
});
test('the correct history passes', async () => {
  const a = 'Leo XIII approved the feast in 1893 for the dioceses that asked for it.', b = 'Benedict XV extended it to the whole Church in 1921.';
  assert.deepEqual(await check(`${a} ${b}`, [{ ...leo, claim: a }, { ...benedict, claim: b }]), []);
  assert.match((await check(`${a} ${b}`, [{ ...leo, claim: a }])).join(), /No proof in FACTS: "Benedict XV/);
});
test('invented words, invented quotations, wikis and pages that do not open prove nothing', async () => {
  const a = 'Leo XIII approved the feast in 1893 for the dioceses that asked for it.', q = 'Leo XIII said in 1893: "The family is the garden of every virtue."';
  assert.match((await check(a, [{ ...leo, claim: a, evidence: 'In 1893 Leo XIII gave the feast to everyone' }])).join(), /these words are not in/);
  assert.match((await check(q, [{ ...leo, claim: q }])).join(), /quotation is not in its source/);
  assert.match((await check(a, [{ ...leo, claim: a, source: 'https://en.wikipedia.org/wiki/Holy_Family' }])).join(), /is not a source/);
  assert.match((await check(a, [{ ...leo, claim: a, source: 'https://www.usccb.org/x' }])).join(), /could not be read/);
});
test('a rule of the United States must say so; an improved page proves only what changed', async () => {
  const a = 'It is a holy day of obligation.', us = { claim: a, ...leo, scope: 'United States' };
  assert.match((await check(a, [us])).join(), /must say so/);
  assert.deepEqual(await check('Leo XIII died in 1903.', null, page('Leo XIII died in 1903.')), []);
});
test('what needs a proof, and the comment stays out of the page', () => {
  assert.deepEqual(tokensOf('Pope Leo XIII wrote in 1892 (CCC 533; canon 1248; Luke 2:14).').sort(), ['1248', '1892', '533', 'Leo XIII']);
  assert.ok(!needsProof('In 2027 it is Sunday, December 26.') && !needsProof('Read it aloud with your children.'));
  assert.ok(needsProof('She was canonized by the pope.'));
  assert.ok(!withoutFacts(page('Text of the page.', [leo])).includes('FACTS'));
  assert.deepEqual(paragraphsOf('const a = <p className="x y">See <Link to="/b c">the guide</Link> to it.</p>;', 'a.tsx'), ['See the guide to it.']);
});

test('a text left out is recorded with its reason, and the page waits 30 days', () => {
  const entry = parseSkip('claude/improve-skip-2026-12-30-17', '[CF-Pages-Skip] Skip: catholic-feast-days/ascension\n\nNão achei fonte para a data da mudança.\nCo-Authored-By: Claude <x@y.z>');
  assert.deepEqual(entry, { kind: 'improve', subject: 'catholic-feast-days/ascension', reason: 'Não achei fonte para a data da mudança.', date: '2026-12-30' });
  assert.ok(isPaused(entry.subject, '2027-01-10', [entry]) && !isPaused(entry.subject, '2027-02-01', [entry]));
  assert.throws(() => parseSkip('claude/article-2026-12-30-x', 'Skip: abc\n\numa razão longa o bastante'));
  assert.throws(() => parseSkip('claude/article-skip-2026-12-30-13', 'Skip: abc'), /reason/);
});
test('the Control Center shows a skipped article with its reason, and does not call it late', () => {
  const now = Date.parse('2026-12-29T23:00:00Z'), skip = { kind: 'new', subject: 'St. <X>', reason: 'Sem fonte.', date: '2026-12-29', t: '2026-12-29T10:20:00Z' };
  const daily = [{ slug: 'a', title: 'A', date: '2026-12-29', t: '2026-12-29T18:15:00Z' }];
  assert.deepEqual(today(daily, now, [skip]).map((s) => s.state), ['skipped', 'published']);
  assert.deepEqual(today(daily, now).map((s) => s.state), ['published', 'late']);
  const html = panel({ S: { runs: [], pending: null }, status: { built: '2026-12-29T18:20:00Z', pages: 1, sections: {}, readingsUntil: '2027-11-27', changes: [], daily, skipped: [skip] }, t: now, ready: true, site: 'https://x.test' });
  assert.ok(html.includes('St. &#60;X&#62;') && html.includes('Sem fonte.') && !html.includes('não chegou'));
});
test('in the Action a page that does not open is a warning, unless most of them fail', async () => {
  const a = 'Leo XIII approved the feast in 1893 for the dioceses that asked for it.', b = 'Benedict XV extended it to the whole Church in 1921.';
  const blocked = { ...benedict, claim: b, source: 'https://example.net/blocked' };
  process.env.GITHUB_ACTIONS = 'true';
  try {
    assert.deepEqual(await check(`${a} ${b}`, [{ ...leo, claim: a }, blocked]), []);
    assert.match((await check(b, [blocked])).join(), /did not open/);
    assert.match((await check(a, [{ ...leo, claim: a, evidence: 'In 1893 Leo XIII gave the feast to everyone' }])).join(), /these words are not in/);
  } finally { delete process.env.GITHUB_ACTIONS; }
});

test('a page of canons with its own signs can be copied exactly', async () => {
  const real = globalThis.fetch, text = 'Canon 90 requires a just and reasonable cause.';
  globalThis.fetch = async () => new Response('<p>Can. 90 &sect;1. One is not to be dispensed from an ecclesiastical law without a just and reasonable cause</p>', { headers: { 'content-type': 'text/html' } });
  const go = async (evidence) => (await factProblems(page(text, [{ claim: text, source: url, evidence, scope: 'universal Church' }]), 'page.ts')).problems;
  try {
    assert.deepEqual(await go('Can. 90 §1. One is not to be dispensed from an ecclesiastical law'), []);
    assert.deepEqual(await go('One is not to be dispensed from an ecclesiastical law without a just and reasonable cause'), []);
  } finally { globalThis.fetch = real; }
});
test('the proof must tell the same event, and a rule of the United States needs a source from there', async () => {
  const joined = 'He joined the Dominicans in 1893.', rule = 'It is a holy day of obligation in the United States.';
  assert.match((await check(joined, [{ ...leo, claim: joined }])).join(), /do not tell the joining/);
  assert.match((await check(rule, [{ ...leo, claim: rule, scope: 'universal Church' }])).join(), /no proof is from there/);
  assert.deepEqual(kinds('Their journey is ours: to seek, to find, to worship, and to go home.'), ['empty']);
});
