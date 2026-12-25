// Support and news pages of the hub.
import { wordsOk, fromWif } from './wallet.mjs';
import { t, errText, lang } from './i18n.mjs';
const raw = x => document.createTextNode(x);
const KEY = 'hcTickets', SEEN = 'hcNewsSeen';
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
export const api = async (path, body, head = {}) => { const r = await fetch('/api/desk/' + path, body ? { method: 'POST', headers: { 'Content-Type': 'application/json', ...head }, body: JSON.stringify(body) } : { headers: head }), j = await r.json(); if (!r.ok) { const e = new Error(j.error || 'Something went wrong'); e.status = r.status; throw e; } return j; };
export const when = s => new Date(s * 1000).toLocaleString(lang() === 'en' ? 'en-GB' : lang(), { calendar: 'gregory', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
// Stops a wallet phrase or key from ever being sent to support.
export function hasSecret(t) { const w = t.toLowerCase().split(/[^a-z]+/).filter(Boolean); for (const n of [12, 15, 18, 21, 24]) for (let i = 0; i + n <= w.length; i++) if (wordsOk(w.slice(i, i + n).join(' '))) return true; return t.split(/[^A-Za-z0-9]+/).some(x => { if (/^(0x)?[0-9a-f]{64}$/i.test(x)) return false; if (x.length < 50 || x.length > 53) return false; try { fromWif(x); return true; } catch { return false; } }); }
export function desk({ h, show, errBox, busy }) {
  let news = [], views = {};
  const list = () => read(KEY, []);
  const teamCount = v => v.messages.filter(m => m.team).length;
  const unread = () => ({ news: news.filter(n => n.id > read(SEEN, 0)).length, support: list().filter(t => views[t.code] && teamCount(views[t.code]) > (t.seen || 0)).length });
  function badge() { const u = unread(); for (const k of ['news', 'support']) { const e = document.getElementById('b-' + k); e.textContent = u[k] || ''; e.hidden = !u[k]; if (u[k]) e.setAttribute('aria-label', u[k] + ' new'); } document.title = (u.news + u.support ? '(' + (u.news + u.support) + ') ' : '') + 'HTMLCOIN Hub'; }
  async function poll() { try { news = (await api('news')).news; } catch {} for (const t of list().slice(0, 10)) try { views[t.code] = await api('ticket', null, { 'X-Ticket': t.code }); } catch (e) { if (e.status === 404) views[t.code] = null; } badge(); }
  const guard = t => { if (hasSecret(t)) throw new Error('Your message contains a wallet phrase or private key. Remove it. Support never needs it.'); };
  function newsPage() {
    const before = read(SEEN, 0), box = h('div', {}, h('p', {}, 'Loading…')); show(h('h2', {}, 'News from the team'), box);
    poll().then(() => { box.replaceChildren(...(news.length ? news.map(n => h('article', { class: 'c' }, n.id > before && h('span', { class: 'tag new' }, 'NEW'), h('b', { class: 't' }, raw(t(n.title))), h('div', { class: 'm' }, when(n.at)), h('p', { class: 'txt' }, raw(n.body.split('\n').map(x => t(x)).join('\n'))))) : [h('div', { class: 'c' }, h('p', {}, 'No news yet. Updates about the restart will appear here.'))])); if (news.length) save(SEEN, news[0].id); badge(); });
  }
  function supportPage() {
    const topic = h('select', { id: 'tp' }, ['Wallet', 'Node and mining', 'Tokens', 'Other'].map(x => h('option', { value: x }, x))), sub = h('input', { id: 'sj', maxlength: 120 }), msg = h('textarea', { id: 'ms', maxlength: 4000 }), err = errBox(), btn = h('button', {}, 'Send ticket');
    btn.onclick = () => busy(btn, err, async () => { if (!sub.value.trim() || !msg.value.trim()) throw new Error('Write a subject and a message.'); guard(sub.value + ' ' + msg.value); const r = await api('open', { topic: topic.value, subject: sub.value, text: msg.value }); save(KEY, [{ code: r.code, subject: sub.value.trim(), seen: 0 }, ...list()]); ticket(r.code, true); });
    const mine = h('div'), code = h('input', { id: 'tc', autocomplete: 'off', spellcheck: 'false', autocapitalize: 'characters' }), e2 = errBox(), b2 = h('button', { class: 'b' }, 'Open ticket');
    b2.onclick = () => busy(b2, e2, async () => { const c = code.value.toUpperCase().replace(/[^A-Z2-7]/g, ''), v = await api('ticket', null, { 'X-Ticket': c }); if (!list().some(t => t.code === c)) save(KEY, [{ code: c, subject: v.subject, seen: 0 }, ...list()]); ticket(c); });
    const fill = () => mine.replaceChildren(...(list().length ? [h('h2', {}, 'Your tickets'), ...list().map(k => { const v = views[k.code], fresh = v && teamCount(v) > (k.seen || 0); return h('button', { class: 'b pick', onclick: () => ticket(k.code) }, h('b', {}, raw(k.subject)), h('span', {}, v === null ? 'Removed by the team' : !v ? '' : fresh ? 'New reply' : !v.open ? 'Closed' : v.waiting ? 'Waiting for the team' : 'Answered')); })] : []));
    fill(); poll().then(fill);
    show(mine, h('h2', {}, 'Ask the team'), h('div', { class: 'c' }, h('p', {}, h('b', {}, 'Never send your 12 words, private key or password.'), ' ', 'The team will never ask for them.'), h('label', { for: 'tp' }, 'Topic'), topic, h('label', { for: 'sj' }, 'Subject'), sub, h('label', { for: 'ms' }, 'Message'), msg, err, h('div', { class: 'row' }, btn)),
      h('h2', {}, 'Open a ticket from another device'), h('div', { class: 'c' }, h('label', { for: 'tc' }, 'Ticket code'), code, e2, h('div', { class: 'row' }, b2)));
  }
  async function ticket(code, fresh) {
    const err = errBox(); let v; try { v = await api('ticket', null, { 'X-Ticket': code }); } catch (e) { err.textContent = errText(e.message); return show(h('h2', {}, 'Support'), h('div', { class: 'c' }, err, h('div', { class: 'row' }, h('button', { class: 'b', onclick: supportPage }, 'Back'), h('button', { class: 'b', onclick: () => { save(KEY, list().filter(t => t.code !== code)); supportPage(); } }, 'Forget on this device')))); }
    views[code] = v; save(KEY, list().map(t => t.code === code ? { ...t, seen: teamCount(v) } : t)); badge();
    const msg = h('textarea', { id: 'rp', maxlength: 4000 }), btn = h('button', {}, 'Send reply'); btn.onclick = () => busy(btn, err, async () => { if (!msg.value.trim()) throw new Error('Write a message.'); guard(msg.value); await api('reply', { text: msg.value }, { 'X-Ticket': code }); ticket(code); });
    show(h('h2', {}, raw(v.subject)), fresh && h('div', { class: 'c warn' }, h('b', {}, 'Ticket sent'), h('p', {}, 'It is saved on this device. To read the answer on another device, keep this code. Anyone with the code can read the ticket.')),
      h('div', { class: 'c' }, h('div', { class: 'm' }, [t('Ticket {0}', v.id), t(v.topic), t(!v.open ? 'Closed' : v.waiting ? 'Waiting for the team' : 'Answered')].join(' · ')), h('div', { class: 'addr' }, code.match(/.{1,5}/g).join(' '))),
      thread(h, v), h('div', { class: 'c' }, h('label', { for: 'rp' }, 'Your reply'), msg, err, h('div', { class: 'row' }, btn, h('button', { class: 'b', onclick: supportPage }, 'Back'))));
  }
  return { news: newsPage, support: supportPage, poll };
}
export const thread = (h, v) => h('div', { class: 'thread' }, v.messages.map(m => h('div', { class: 'msg' + (m.team ? ' team' : '') }, h('b', {}, t(m.team ? 'HTMLCOIN team' : 'Visitor')), h('span', { class: 'm' }, when(m.at)), h('p', { class: 'txt' }, raw(m.body)))));
