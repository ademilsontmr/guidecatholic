// node --test tests/monitor.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { ny, at, today, nextArticle, run } from '../monitor/src/core.js';
import { panel } from '../monitor/src/panel.js';
import worker, { allowed } from '../monitor/src/index.js';

const T = (s) => Date.parse(s);
const article = (t, slug = 'a') => ({ slug, title: '<b>A & B</b>', date: ny(T(t)).date, t });
const status = (o = {}) => ({ built: '2026-12-27T15:00:00Z', pages: 2, sections: { articles: 1, verses: 366, saints: 365, readings: 365, feasts: 31 }, readingsUntil: '2027-11-27', changes: [{ date: '2026-12-27', new: true, path: '/blog/a/', title: '<b>A</b>' }], daily: [], ...o });
const memory = (state = null) => { const kv = { state, get: async () => kv.state, put: async (_, v) => { kv.state = JSON.parse(v); } }; return kv; };
const site = (o = {}, seen = []) => async (u, init) => { seen.push([String(u), init?.method ?? 'GET']); if (o.down) return new Response('x', { status: 500 }); if (u.includes('status.json')) return Response.json(status(o)); return new Response(u.endsWith('.xml') ? '<urlset>' : 'Guide Catholic'); };

test('New York time, in winter, in summer and on the days the clocks change', () => {
  assert.equal(at(T('2026-12-27T03:00:00Z'), 9), T('2026-12-26T14:00:00Z'));
  assert.equal(at(T('2026-12-27T20:00:00Z'), 9), T('2026-12-27T14:00:00Z'));
  assert.equal(at(T('2027-07-01T12:00:00Z'), 13), T('2027-07-01T17:00:00Z'));
  for (const h of ['05:30', '12:00', '23:00']) assert.equal(at(T(`2027-03-14T${h}:00Z`), 9), T('2027-03-14T13:00:00Z'), h);
  for (const h of ['04:30', '12:00', '23:00']) assert.equal(at(T(`2027-11-07T${h}:00Z`), 9), T('2027-11-07T14:00:00Z'), h);
});
test('state of the two articles', () => {
  const s = (t, d = []) => today(d, T(t)).map((x) => x.state).join();
  assert.equal(s('2026-12-27T09:00:00Z'), 'waiting,waiting');
  assert.equal(s('2026-12-27T10:30:00Z'), 'writing,writing');
  assert.equal(s('2026-12-27T12:00:00Z'), 'late,late');
  assert.equal(s('2026-12-27T18:30:00Z', [article('2026-12-27T14:40:00Z')]), 'published,late');
  assert.equal(s('2026-12-27T09:00:00Z', [article('2026-12-26T18:40:00Z')]), 'waiting,waiting');
  assert.equal(nextArticle(T('2026-12-27T19:00:00Z')), T('2026-12-28T10:00:00Z'));
  const two = [article('2026-12-27T05:10:00Z'), article('2026-12-27T05:17:00Z', 'b')];
  assert.equal(nextArticle(T('2026-12-27T06:00:00Z'), two), T('2026-12-28T10:00:00Z'));
  assert.equal(nextArticle(T('2026-12-27T06:00:00Z'), two.slice(1)), T('2026-12-27T10:00:00Z'));
});
test('a check records errors, and a build ends as published or failed', async () => {
  const kv = memory(), base = { kv, site: 'https://x.test', hook: 'https://hook.test/1' }, seen = [];
  assert.deepEqual((await run({ ...base, t: 1, fetcher: site() })).log.errors, []);
  assert.equal((await run({ ...base, t: 2, fetcher: site({ down: true }) })).log.errors.length, 3);
  const t = T('2026-12-27T16:00:00Z');
  assert.equal((await run({ ...base, t, build: true, fetcher: site({}, seen) })).log.action, 'Publicação pedida');
  assert.deepEqual(seen.filter(([, m]) => m === 'POST'), [['https://hook.test/1', 'POST']]);
  assert.match((await run({ ...base, t: t + 6e4, build: true, fetcher: site() })).log.action, /já está/);
  await run({ ...base, t: t + 12e4, fetcher: site({ built: '2026-12-27T16:01:30Z' }) });
  assert.equal(kv.state.pending, null);
  assert.equal(kv.state.runs.find((r) => r.t === t).result, 'ok');
  await run({ ...base, t: t + 36e5, build: true, fetcher: site() });
  await run({ ...base, t: t + 72e5, fetcher: site() });
  assert.equal(kv.state.runs.find((r) => r.t === t + 36e5).result, 'falhou');
});
test('the page shows alerts, escapes text and survives missing data', () => {
  const now = T('2026-12-27T16:00:00Z'), S = { runs: [{ t: now - 6e4, kind: 'hora', errors: [], action: 'Site no ar' }], pending: null }, base = { S, t: now, ready: true, site: 'https://guidecatholic.com' };
  assert.match(panel({ ...base, status: status() }), /artigo das 5h de Nova York não chegou/);
  const good = panel({ ...base, status: status({ daily: [article('2026-12-27T10:20:00Z'), article('2026-12-27T10:40:00Z', 'b')] }) });
  assert.match(good, /Tudo em dia/); assert.ok(!good.includes('<b>A</b>') && !good.includes('<b>A & B'));
  assert.match(panel({ ...base, S: { runs: [], pending: null }, status: null, error: 'HTTP 404', ready: false }), /HTTP 404/);
});
test('password and origin are required', async () => {
  const env = { ADMIN_PASSWORD: 'test-only-value-123', SITE: 'https://x.test', KV: memory() }, auth = (p) => ({ authorization: `Basic ${btoa(`u:${p}`)}` });
  const get = (path, init) => worker.fetch(new Request(`https://m.test${path}`, init), env);
  assert.equal((await get('/')).status, 401);
  assert.equal((await get('/', { headers: auth('wrong') })).status, 401);
  assert.equal((await get('/run', { method: 'POST', headers: { ...auth(env.ADMIN_PASSWORD), origin: 'https://evil.test' } })).status, 403);
  assert.equal(await allowed(new Request('https://m.test', { headers: auth('') }), ''), false);
  assert.equal((await worker.fetch(new Request('https://m.test/'), { ...env, ADMIN_PASSWORD: '' })).status, 503);
});
