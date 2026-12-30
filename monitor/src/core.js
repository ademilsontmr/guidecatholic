// Decisions of the monitor, free of Cloudflare specifics so they can be tested anywhere (tests/monitor.test.mjs).
const MIN = 6e4, H = 60 * MIN;
export const KEEP = 60, BUILD_TIMEOUT = 30 * MIN;
export const SLOTS = [{ hour: 5, name: 'Manhã' }, { hour: 13, name: 'Início da tarde' }]; // New York time, as in the scheduled task
export const LATE = 100 * MIN; // writing, checks and publishing take less than this

const NY = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
/** Date and minute of the day in New York. */
export function ny(t) { const p = Object.fromEntries(NY.formatToParts(new Date(t)).map((x) => [x.type, x.value])); return { date: `${p.year}-${p.month}-${p.day}`, minute: Number(p.hour) * 60 + Number(p.minute) }; }
/** The moment of an hour of the day in New York, on the New York day of t. No clock change happens between midnight and the slots after 03:00. */
export function at(t, hour) { const base = Math.floor(t / MIN) * MIN, x = base + (hour * 60 - ny(base).minute) * MIN; return x + (hour * 60 - ny(x).minute) * MIN; }

/** Today's two articles: published, skipped (the writer left it out and said why), writing (the hour has come), late or waiting. */
export function today(daily, t, skipped = []) {
  const { date } = ny(t), done = daily.filter((a) => a.date === date).sort((a, b) => a.t.localeCompare(b.t));
  return SLOTS.map((s, i) => {
    const start = at(t, s.hour), end = SLOTS[i + 1] ? at(t, SLOTS[i + 1].hour) : Infinity;
    const skip = skipped.find((x) => x.kind === 'new' && x.date === date && Date.parse(x.t) >= start && Date.parse(x.t) < end) ?? null, article = skip ? null : done.shift() ?? null;
    return { ...s, start, article, skip, state: article ? 'published' : skip ? 'skipped' : t < start ? 'waiting' : t < start + LATE ? 'writing' : 'late' };
  });
}
/** The next slot; tomorrow's first one when today's articles are already out (the writer stops at two a day). */
export function nextArticle(t, daily = []) { const full = today(daily, t).every((x) => x.article); for (const d of full ? [1] : [0, 1]) for (const s of SLOTS) { const x = at(t + d * 24 * H, s.hour); if (x > t) return x; } }

/** One check: is the site online and does its newest article open? Asks for a new build when `build` is true. */
export async function run({ kv, site, hook, t = Date.now(), fetcher = fetch, kind = 'hora', build = false }) {
  const S = (await kv.get('state', 'json')) ?? { runs: [], pending: null };
  const log = { t, kind, errors: [], action: 'Site no ar' };
  let status = null;
  const open = async (path) => { const r = await fetcher(site + path, { cf: { cacheTtl: 0 } }); if (!r.ok) throw new Error(`HTTP ${r.status}`); return r; };
  const attempt = async (name, f) => { try { await f(); } catch (e) { log.errors.push(`${name}: ${e.message}`); } };
  await Promise.all([
    attempt('Página inicial', async () => { if (!(await (await open('/')).text()).includes('Guide Catholic')) throw new Error('conteúdo inesperado'); }),
    attempt('Mapa do site', async () => { if (!(await (await open('/sitemap.xml')).text()).includes('<urlset')) throw new Error('conteúdo inesperado'); }),
    attempt('Dados do site', async () => { status = await (await open(`/data/status.json?t=${t}`)).json(); }),
  ]);
  const newest = status?.changes.find((c) => c.new);
  if (newest) await attempt(newest.title, async () => { await (await open(newest.path)).body?.cancel?.(); });
  // The readings of today, on the page a visitor opens.
  const { date } = ny(t), [slug, gospel] = status?.calendar?.pages?.[date] ?? [];
  if (slug) await attempt('Leituras de hoje', async () => { if (!(await (await open(`/daily-mass-readings/${slug}/`)).text()).includes(gospel)) throw new Error(`a página de ${date} não mostra o Evangelho certo (${gospel})`); });
  else if (status?.calendar) log.errors.push(`Leituras de hoje: não há página para ${date}`);
  if (S.pending) {
    const r = S.runs.find((x) => x.t === S.pending), ok = Date.parse(status?.built) > S.pending;
    if (ok || t - S.pending > BUILD_TIMEOUT) { if (r) r.result = ok ? 'ok' : 'falhou'; S.pending = null; }
  }
  if (log.errors.length) log.action = 'Encontrou problemas';
  if (build) {
    if (S.pending) log.action = 'Uma publicação já está em andamento';
    else if (!hook) { log.errors.push('Falta o segredo DEPLOY_HOOK_URL'); log.action = 'Não consegui pedir a publicação'; }
    else try { const r = await fetcher(hook, { method: 'POST' }); if (!r.ok) throw new Error(`HTTP ${r.status}`); S.pending = t; log.result = 'publicando'; log.action = 'Publicação pedida'; } catch (e) { log.errors.push(`Publicação: ${e.message}`); log.action = 'Não consegui pedir a publicação'; }
  }
  S.runs = [log, ...S.runs].slice(0, KEEP); await kv.put('state', JSON.stringify(S));
  return { state: S, log, status };
}
