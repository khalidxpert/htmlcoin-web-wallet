// Adds an eye button to every password box, so the person can check what was typed.
import { t } from './i18n.mjs';
const NS = 'http://www.w3.org/2000/svg';
export function eyes(root) {
  for (const i of root.querySelectorAll('input[type=password]')) {
    const box = document.createElement('div'), b = document.createElement('button'), s = document.createElementNS(NS, 'svg'), add = (n, a) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); s.append(e); return e; };
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); add('path', { d: 'M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z' }); add('circle', { cx: 12, cy: 12, r: 3 }); const cut = add('path', { d: 'M4 20 20 4' });
    const paint = () => { const open = i.type === 'text'; b.setAttribute('aria-label', t(open ? 'Hide' : 'Show')); b.setAttribute('aria-pressed', open); cut.setAttribute('visibility', open ? 'visible' : 'hidden'); };
    box.className = 'eye'; b.type = 'button'; b.append(s); i.setAttribute('autocapitalize', 'none'); i.setAttribute('spellcheck', 'false'); i.replaceWith(box); box.append(i, b); paint();
    b.onclick = () => { i.type = i.type === 'text' ? 'password' : 'text'; paint(); i.focus(); };
  }
}
