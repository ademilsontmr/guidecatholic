// Control Center page: today's articles, pages created or changed, and the health of the site.
import { today, nextArticle, ny, SLOTS } from './core.js';
import { CSS } from './style.js';

const TZ = 'America/Sao_Paulo', DAY = 864e5;
const ROUTINES = 'https://claude.ai/code/routines', ACTIONS = 'https://github.com/ademilsontmr/guidecatholic/actions';
const e = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const link = (u, text) => (/^https:\/\//.test(u ?? '') ? `<a href="${e(u)}" target="_blank" rel="noopener noreferrer">${e(text)}</a>` : e(text));
const format = (o, timeZone = TZ) => { const f = new Intl.DateTimeFormat('pt-BR', { timeZone, ...o }); return (t) => f.format(new Date(t)); };
const clock = format({ hour: '2-digit', minute: '2-digit' }), date = format({ day: '2-digit', month: '2-digit' });
// Days without a time (publishing dates) are read at noon UTC, so no time zone can move them.
const weekday = format({ weekday: 'short' }, 'UTC'), longDay = format({ weekday: 'long', day: 'numeric', month: 'long' }, 'UTC'), fullDay = format({ day: '2-digit', month: '2-digit', year: 'numeric' }, 'UTC');
const noon = (iso) => Date.parse(`${iso}T12:00:00Z`);
const when = (t) => (t ? `${date(t)}, ${clock(t)}` : 'Nunca');
const n = (v) => (v == null ? '–' : v.toLocaleString('pt-BR'));
const plural = (v, one, many) => `${n(v)} ${v === 1 ? one : many}`;
const counts = (a, b) => [a && plural(a, 'nova', 'novas'), b && plural(b, 'atualizada', 'atualizadas')].filter(Boolean).join(' · ');

/** "há 3 h", "em 40 min". */
function relative(t, now) {
  const m = Math.round(Math.abs(now - t) / 6e4);
  const text = m < 60 ? `${m} min` : m < 48 * 60 ? `${Math.round(m / 60)} h` : `${Math.round(m / 1440)} dias`;
  return t > now ? `em ${text}` : `há ${text}`;
}
const table = (head, rows, empty) =>
  rows.length
    ? `<div class="box scroll"><table><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((cells) => `<tr>${cells.map((c, i) => `<td data-label="${head[i]}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
    : `<p class="box empty">${empty}</p>`;
const button = (text, { build, off } = {}) => `<form method="post" action="/run">${build ? '<input type="hidden" name="build" value="1">' : ''}<button${off ? ' disabled' : ''}>${text}</button></form>`;

/** Pages created or updated in the last 14 days, by day. */
function pagesSection({ changes, site, now }) {
  const base = noon(ny(now).date);
  const days = Array.from({ length: 14 }, (_, i) => base - (13 - i) * DAY).map((t) => {
    const key = new Date(t).toISOString().slice(0, 10), list = changes.filter((x) => x.date === key);
    return { t, key, list, a: list.filter((x) => x.new).length, b: list.filter((x) => !x.new).length };
  });
  const most = Math.max(1, ...days.map((d) => d.a + d.b));
  const chart = days.map(({ t, key, a, b }) => {
    const bar = (v, kind) => (v ? `<i class="${kind}" style="height:${Math.max(4, Math.round((v / most) * 72))}px"></i>` : '');
    const day = `${key.slice(8)}/${key.slice(5, 7)}`;
    const body = `<b>${n(a + b)}</b><span class="bars">${bar(a, 'new')}${bar(b, 'upd')}</span><small>${e(weekday(t).replace('.', ''))}<br>${day}</small>`;
    const label = `${day}: ${plural(a, 'página nova', 'páginas novas')}, ${plural(b, 'atualização', 'atualizações')}`;
    return a + b ? `<a href="#d${key}" aria-label="${label}">${body}</a>` : `<span role="img" aria-label="${label}">${body}</span>`;
  }).join('');
  const group = (list, isNew) => {
    const items = list.filter((x) => x.new === isNew);
    if (!items.length) return '';
    const pages = `<ul>${items.map((x) => `<li>${link(site + x.path, x.title)}<small>${e(x.path)}</small></li>`).join('')}</ul>`;
    return `<li class="ev ${isNew ? 'is-new' : 'is-upd'}" style="grid-template-columns:6.4rem minmax(0,1fr)"><span class="tag ${isNew ? 'new' : 'upd'}">${isNew ? 'Nova' : 'Atualizada'}</span><div class="pages">${items.length > 5 ? `<details><summary>${n(items.length)} páginas</summary>${pages}</details>` : pages}</div></li>`;
  };
  const list = [...days].reverse().filter((d) => d.list.length).map((d, i) => `<details class="box day" id="d${d.key}"${i ? '' : ' open'}><summary><b>${e(longDay(d.t))}</b><span>${counts(d.a, d.b)}</span></summary><section><ul class="evs">${group(d.list, true)}${group(d.list, false)}</ul></section></details>`).join('');
  const sum = (k) => days.reduce((s, d) => s + d[k], 0);
  return { a: sum('a'), b: sum('b'), html: `<h2 id="paginas">Páginas dos últimos 14 dias</h2><p class="sub">Artigos do blog. ${plural(sum('a'), 'página nova', 'páginas novas')} e ${plural(sum('b'), 'atualização', 'atualizações')}. Datas de Nova York.</p>
<div class="box"><p class="legend"><i class="new"></i>Novas <i class="upd"></i>Atualizadas</p><div class="chart">${chart}</div></div>
${list ? `<fieldset class="filter"><legend>Mostrar</legend><label><input type="radio" name="f" id="f-all" checked>Todas</label><label><input type="radio" name="f" id="f-new">Novas</label><label><input type="radio" name="f" id="f-upd">Atualizadas</label></fieldset>${list}` : '<p class="box empty">Nenhuma página criada ou atualizada nos últimos 14 dias.</p>'}` };
}

const STATES = { published: ['new', 'Publicado'], writing: ['upd', 'Em produção'], late: ['red', 'Atrasado'], skipped: ['', 'Pulado'], waiting: ['', 'Aguardando'] };

export function panel({ S, status, error, t: now, msg, ready, site }) {
  const runs = S.runs, last = runs[0], off = Boolean(S.pending);
  const slots = status ? today(status.daily, now, status.skipped) : [], done = slots.filter((s) => s.article).length;
  const pages = status && pagesSection({ changes: status.changes, site, now });
  const left = status ? Math.round((noon(status.readingsUntil) - now) / DAY) : null;
  const cal = status?.calendar, wrong = [...(cal?.diff ?? []), ...(cal?.weekdays ?? [])];
  const old = status && now - Date.parse(status.built) > 2 * DAY;
  const outcome = runs.find((r) => r.result && r.result !== 'publicando');
  const alerts = [
    error && `Não consegui ler o site: ${e(error)}`,
    ...slots.filter((s) => s.state === 'late').map((s) => `O artigo das ${s.hour}h de Nova York não chegou. ${link(ROUTINES, 'Ver a tarefa')} · ${link(ACTIONS, 'Ver o robô no GitHub')}`),
    !last && 'A primeira verificação ainda não rodou.',
    last && now - last.t > 3 * 36e5 && `A verificação de hora em hora está atrasada. A última foi ${relative(last.t, now)}.`,
    last?.errors.length > 0 && `A última verificação encontrou: ${e(last.errors.join('; '))}`,
    outcome?.result === 'falhou' && `A publicação pedida em ${when(outcome.t)} não chegou ao site. Veja o erro no Cloudflare Pages.`,
    !ready && 'O botão "Publicar de novo" não está ligado: falta o segredo DEPLOY_HOOK_URL.',
    old && `O site não é publicado desde ${when(Date.parse(status.built))}. ${link(ACTIONS, 'Ver o robô no GitHub')}`,
    cal?.diff.length > 0 && `${plural(cal.diff.length, 'dia das leituras difere', 'dias das leituras diferem')} do calendário oficial dos bispos dos EUA. <a href="#calendario">Ver</a>`,
    cal?.weekdays.length > 0 && `${plural(cal.weekdays.length, 'data está', 'datas estão')} com o dia da semana errado. <a href="#calendario">Ver</a>`,
    left != null && left < 45 && `As leituras da missa terminam em ${fullDay(noon(status.readingsUntil))}. É hora de criar o próximo ano litúrgico.`,
  ].filter(Boolean);
  const kpi = (label, value, note, bad) => `<div${bad ? ' class="bad"' : ''}><span>${label}</span><b>${value}</b><small>${note}</small></div>`;
  const fold = (title, body) => `<details class="box fold"><summary>${title}</summary>${body}</details>`;
  const next = nextArticle(now, status?.daily);
  const content = status && [['Artigos e papas', status.sections.articles, 'Dois por dia'], ['Versículo do dia', status.sections.verses, 'Vale para todos os anos'], ['Santo do dia', status.sections.saints, 'Vale para todos os anos'], ['Leituras da missa', status.sections.readings, `Até ${fullDay(noon(status.readingsUntil))}`], ['Datas de festas', status.sections.feasts, '–']];

  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Guide Catholic Control Center</title><style>${CSS}</style></head>
<body><header><div class="in"><div><h1>Guide Catholic Control Center</h1><p>Horários de Brasília</p></div><nav>${button('Verificar agora')}${link(site, 'Abrir o site')}</nav></div></header><main>
${msg ? `<p class="info" role="status">${e(msg)}</p>` : ''}${off ? `<p class="info">Uma publicação está em andamento desde ${when(S.pending)}.</p>` : ''}
<div class="state${alerts.length ? ' bad' : ''}" role="status">${alerts.length ? `Precisa de atenção<ul>${alerts.map((a) => `<li>${a}</li>`).join('')}</ul>` : 'Tudo em dia. Nada precisa da sua revisão.'}</div>
<div class="box kpis">${kpi('Artigos de hoje', status ? `${done} de ${SLOTS.length}` : '–', status ? `Dia ${fullDay(noon(ny(now).date))} em Nova York` : 'Sem dados do site', slots.some((s) => s.state === 'late'))}${kpi('Próximo artigo', relative(next, now), when(next))}${kpi('Mudanças em páginas, 14 dias', pages ? n(pages.a + pages.b) : '–', pages ? counts(pages.a, pages.b) || 'Nenhuma' : 'Sem dados do site')}${kpi('Última verificação', last ? relative(last.t, now) : 'Nunca', last ? `${when(last.t)}, ${e(last.action.toLowerCase())}` : 'Ainda não rodou', last?.errors.length)}</div>
<h2>Artigos de hoje</h2>${table(['Horário', 'Situação', 'Artigo'], slots.map((s) => { const [kind, text] = STATES[s.state]; return [`<b>${s.name}</b><br><small>${clock(s.start)} (${s.hour}h em Nova York)</small>`, `<span class="tag ${kind}">${text}</span>`, s.article ? `${link(`${site}/blog/${s.article.slug}/`, s.article.title)}<br><small>${when(Date.parse(s.article.t))}</small>` : s.skip ? `${e(s.skip.subject)}<br><small>${e(s.skip.reason)}</small>` : '–']; }), 'Aparece quando o site responder.')}
<p class="sub" style="margin-top:.8rem">${link(ROUTINES, 'Tarefa que escreve')} · ${link(ACTIONS, 'Robô que confere e publica')}</p>
${pages?.html ?? ''}
<h2>Conteúdo do site</h2><p class="sub">${n(status?.pages)} páginas no mapa do site. Última publicação: ${when(status && Date.parse(status.built))}.</p>${table(['Seção', 'Páginas', 'Validade'], (content ?? []).map(([a, b, c]) => [`<b>${a}</b>`, n(b), c]), 'Aparece quando o site responder.')}
<div style="margin-top:.8rem">${button('Publicar de novo', { build: true, off: off || !ready })}</div>
${cal ? `<h2 id="calendario">Conferência com o calendário oficial</h2><p class="sub">Leituras, cor e grau de ${plural(cal.compared, 'dia comparado', 'dias comparados')} com o calendário dos bispos dos EUA (USCCB): ${cal.diff.length ? plural(cal.diff.length, 'diferença', 'diferenças') : 'nenhuma diferença'}. Datas com dia da semana errado: ${cal.weekdays.length || 'nenhuma'}.${cal.uncovered ? ` ${plural(cal.uncovered, 'dia ainda sem', 'dias ainda sem')} calendário oficial.` : ''}</p>${wrong.length ? table(['O que conferir'], wrong.slice(0, 60).map((x) => [e(x)])) : ''}` : ''}
${fold(`Artigos diários publicados (${status?.daily.length ?? 0})`, table(['Quando', 'Artigo'], (status?.daily ?? []).map((a) => [when(Date.parse(a.t)), link(`${site}/blog/${a.slug}/`, a.title)]), 'Nenhum ainda.'))}
${fold(`Pulados pelo robô nos últimos dias (${status?.skipped?.length ?? 0})`, table(['Quando', 'Tipo', 'Assunto e motivo'], (status?.skipped ?? []).map((x) => [when(Date.parse(x.t)), x.kind === 'new' ? 'Artigo novo' : 'Melhoria', `${e(x.subject)}<br><small>${e(x.reason)}</small>`]), 'Nenhum. Quando o robô não consegue confirmar um texto, ele não publica e o motivo aparece aqui.'))}
${fold(`Últimas verificações (${Math.min(runs.length, 25)})`, table(['Quando', 'Tipo', 'Resultado', 'Erros'], runs.slice(0, 25).map((r) => [when(r.t), r.kind === 'manual' ? 'Manual' : 'De hora em hora', `${r.result ? `<span class="tag ${{ ok: 'new', falhou: 'red' }[r.result] ?? 'upd'}">${e(r.result === 'ok' ? 'publicado' : r.result)}</span> ` : ''}${e(r.action)}`, e(r.errors.join('; ') || '–')]), 'Ainda não rodou.'))}
<footer>Verificação automática de hora em hora.</footer></main></body></html>`;
}
