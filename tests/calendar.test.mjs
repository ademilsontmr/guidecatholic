import test from 'node:test';
import assert from 'node:assert/strict';
import { checkCalendar, citations, compareReadings, wrongWeekdays } from '../scripts/check-calendar.mjs';
import { styleProblems } from '../scripts/page-quality.mjs';
import { run } from '../monitor/src/core.js';
import { panel } from '../monitor/src/panel.js';

test('citations lose half verses and keep the book in the short form', () => {
  assert.deepEqual(citations('John 1:1-18 or 1:1-5, 9-14'), ['John 1:1-18', 'John 1:1-5,9-14']);
  assert.deepEqual(citations('1 John 1:5–2:2'), ['1John 1:5-2:2']);
  assert.deepEqual(citations('Song of Songs 2:8-14'), ['SongofSongs 2:8-14']);
});
test('a wrong reading, color or rank is listed; the psalm is not compared', () => {
  const day = { date: '2027-01-04', title: 'Monday', rank: 'Weekday', color: 'White', refs: ['1 John 3:22–4:6', 'Psalm 2:7', 'Matthew 4:12-17, 23-25'] }, official = { '2027-01-04': { rank: null, colors: ['White'], refs: ['1John 3:22-4:6', 'Matthew 4:12-17,23-25'] } };
  const go = (o) => compareReadings([{ ...day, ...o }], official);
  assert.deepEqual(go({}), { compared: 1, uncovered: 0, diff: [] });
  assert.match(go({ color: 'Green' }).diff[0], /cor "Green", oficial "White"/);
  assert.match(go({ rank: 'Memorial' }).diff[0], /grau "Memorial", oficial "dia comum"/);
  assert.match(go({ refs: ['1 John 3:22–4:6', 'Psalm 9:1', 'Matthew 4:12-18'] }).diff[0], /leitura "Matthew 4:12-18"/);
  assert.equal(go({ date: '2027-12-01' }).uncovered, 1);
});
test('weekdays are checked, and a new article with a wrong one is refused', () => {
  assert.deepEqual(wrongWeekdays('On Monday, September 14, 2026 and Friday, May 7, 2027.'), []);
  assert.deepEqual(wrongWeekdays('On Sunday, September 14, 2026.'), ['Sunday, September 14, 2026 (is a Monday)']);
  assert.match(wrongWeekdays('Monday, February 30, 2027')[0], /does not exist/);
  assert.match(styleProblems(['Kept on Sunday, September 14, 2026.'])[0], /Wrong weekday/);
});
test('the site agrees with the official calendar', () => {
  const r = checkCalendar();
  assert.deepEqual([r.diff, r.weekdays], [[], []]);
  assert.equal(r.compared + r.uncovered, 364);
});
const NOW = Date.parse('2026-12-29T18:00:00Z');
const calendar = { compared: 364, uncovered: 0, diff: [], weekdays: [], pages: { '2026-12-29': ['december-29-2026', 'Luke 2:22-35'] } };
test('the hourly check opens the readings of today in New York', async () => {
  const go = async (body, cal = calendar, t = NOW) => {
    const kv = { get: async () => null, put: async () => {} };
    const fetcher = async (u) => (u.includes('status.json') ? Response.json({ built: '2026-12-29T17:00:00Z', changes: [], calendar: cal }) : new Response(u.includes('daily-mass') ? body : 'Guide Catholic <urlset'));
    return (await run({ kv, site: 'https://x.test', t, fetcher })).log.errors;
  };
  assert.deepEqual(await go('Gospel: Luke 2:22-35'), []);
  assert.match((await go('Loading'))[0], /não mostra o Evangelho certo/);
  assert.match((await go('x', calendar, NOW + 864e5))[0], /não há página para 2026-12-30/);
  assert.deepEqual(await go('x', null), []);
  assert.deepEqual(await go('Gospel: Luke 2:22-35', calendar, Date.parse('2026-12-30T04:00:00Z')), []); // still the 29th there
});
test('the panel shows the comparison and turns red with a difference or an old site', () => {
  const show = (o) => panel({ S: { runs: [{ t: NOW - 6e4, kind: 'hora', errors: [], action: 'Site no ar' }], pending: null }, t: NOW, ready: true, site: 'https://x.test', status: { built: '2026-12-29T17:00:00Z', pages: 1, sections: {}, readingsUntil: '2027-11-27', changes: [], daily: [{ date: '2026-12-29', t: '2026-12-29T10:00:00Z', slug: 'a', title: 'A' }, { date: '2026-12-29', t: '2026-12-29T17:00:00Z', slug: 'b', title: 'B' }], calendar, ...o } });
  assert.match(show(), /Tudo em dia/);
  assert.match(show(), /364 dias comparados/);
  const bad = show({ calendar: { ...calendar, diff: ['<i>x'], weekdays: ['y'] } });
  assert.match(bad, /1 dia das leituras difere/);
  assert.match(bad, /1 data está/);
  assert.ok(!bad.includes('<i>x'));
  assert.match(show({ built: '2026-12-26T12:00:00Z' }), /não é publicado desde/);
  assert.match(show({ calendar: undefined }), /Tudo em dia/);
});
