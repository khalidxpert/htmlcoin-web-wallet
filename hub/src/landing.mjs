import './tg.mjs';
import { NAMES, RTL, strings } from './lang.mjs';
if (/^#(wallet|spin|support|news)$/.test(location.hash)) location.replace('/app' + location.hash);
const $ = i => document.getElementById(i), ls = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
const sel = $('lang'); for (const [k, v] of Object.entries(NAMES)) sel.add(new Option(v, k));
let L = ls.get('hcLang'); if (!NAMES[L]) L = 'en';
let st = null;
function paint() {
  const s = strings(L); document.documentElement.lang = L; document.documentElement.dir = RTL.includes(L) ? 'rtl' : 'ltr'; sel.value = L;
  for (const e of document.querySelectorAll('[data-t]')) e.textContent = s[e.dataset.t];
  $('n3').textContent = new Intl.DateTimeFormat(L, { day: 'numeric', month: 'long', year: 'numeric', calendar: 'gregory', timeZone: 'UTC' }).format(new Date(1506211200000));
  const k = { syncing: 'st_sync', paused: 'st_pause', live: 'st_live' }[st && st.state] || (st && 'st_off'), nf = new Intl.NumberFormat(L === 'fa' || L === 'ar' || L === 'ur' ? 'en' : L);
  $('st').textContent = k ? s[k] : ''; $('hb').textContent = st && st.height ? nf.format(st.height) + (st.state === 'syncing' ? ' / ' + nf.format(st.target) : '') + ' ' + s.blocks : '';
}
sel.onchange = () => { L = sel.value; ls.set('hcLang', L); paint(); };
const opened = () => { const o = st && st.open; if (!o) return; for (const k of ['launch', 'dao']) if (o[k]) $('on').append($('i_' + k)); $('soon').hidden = o.launch && o.dao; };
async function tick() { try { st = await (await fetch('/api/status')).json(); opened(); } catch { st = { state: 'offline' }; } paint(); }
paint(); tick(); setInterval(tick, 30000);
