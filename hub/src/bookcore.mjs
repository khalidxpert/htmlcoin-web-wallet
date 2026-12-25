import './tg.mjs';
import { NAMES, RTL } from './lang.mjs';
const $ = i => document.getElementById(i), el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
export function start(load) {
let L, b; try { L = localStorage.getItem('hcLang'); } catch {} if (!NAMES[L]) L = 'en';
const sel = $('lang'); for (const k of Object.keys(NAMES)) sel.add(new Option(NAMES[k], k));
const wide = matchMedia('(min-width:960px)'); let at = 0, leaves = [], faces = [], two = false;
async function build() {
  const want = L, got = await load(L); if (want !== L) return; b = got; const book = $('book'); document.documentElement.lang = L; document.documentElement.dir = RTL.includes(L) ? 'rtl' : 'ltr'; sel.value = L; document.title = b.title; two = wide.matches;
  const cover = el('section', 'face cover'), im = el('img'); im.src = '/logo.png'; im.alt = ''; im.width = 110; cover.append(im, el('h1', '', b.title), el('p', '', b.draft), el('p', '', b.by));
  const toc = el('section', 'face'), ol = el('ol', 'toc'); toc.append(el('h2', '', b.contents), ol);
  b.pages.forEach((p, i) => { const li = el('li'), a = el('button', 'link', p[0]); a.onclick = () => go(i + 2); li.append(a); ol.append(li); });
  faces = [cover, toc, ...b.pages.map(([h, ps], i) => { const f = el('section', 'face'); f.append(el('h2', '', h), ...ps.map(x => x.startsWith('? ') ? el('h3', 'q', x.slice(2)) : el('p', '', x)), el('div', 'no', String(i + 2))); return f; })];
  leaves = []; const step = two ? 2 : 1;
  for (let i = 0; i < faces.length; i += step) { const l = el('div', 'leaf'); faces[i].classList.add('front'); l.append(faces[i]); const back = two && faces[i + 1] ? faces[i + 1] : el('section', 'face blank'); back.classList.add('back'); l.append(back); leaves.push(l); }
  book.className = two ? 'two' : 'one'; book.replaceChildren(...leaves); $('prev').textContent = b.prev; $('next').textContent = b.next; const m = /^#p(\d{1,2})$/.exec(location.hash); if (m) { at = +m[1]; history.replaceState(null, '', location.pathname); } go(Math.min(at, faces.length - 1));
}
// `at` is the page being read. With two pages open, page n is on the front of leaf n/2 or the back of the leaf before it.
function go(n) {
  at = Math.max(0, Math.min(faces.length - 1, n)); const turned = two ? Math.ceil(at / 2) : at;
  leaves.forEach((l, i) => { l.classList.toggle('turned', i < turned); l.style.zIndex = i < turned ? i + 1 : leaves.length - i; });
  const open = two ? [turned * 2 - 1, turned * 2] : [at]; faces.forEach((f, i) => { f.inert = !open.includes(i); });
  $('prev').disabled = two ? turned === 0 : at === 0; $('next').disabled = two ? turned * 2 >= faces.length - 1 : at === faces.length - 1; $('pos').textContent = b.page + ' ' + (at + 1) + ' / ' + faces.length;
}
const move = d => go(two ? (d > 0 ? Math.ceil(at / 2) * 2 + 2 : Math.max(0, Math.ceil(at / 2) * 2 - 2)) : at + d);
$('next').onclick = () => move(1); $('prev').onclick = () => move(-1); sel.onchange = () => { L = sel.value; try { localStorage.setItem('hcLang', L); } catch {} build(); };
addEventListener('keydown', e => { if (e.target.tagName === 'SELECT') return; const f = document.documentElement.dir === 'rtl' ? -1 : 1; if (e.key === 'ArrowRight') move(f); if (e.key === 'ArrowLeft') move(-f); });
let x0 = null; $('book').addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true }); $('book').addEventListener('touchend', e => { if (x0 === null) return; const d = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(d) > 50) move((d < 0 ? 1 : -1) * (document.documentElement.dir === 'rtl' ? -1 : 1)); }, { passive: true });
wide.addEventListener('change', build); build();
}
