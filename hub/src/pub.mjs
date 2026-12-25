// Public card and pet pages.
import './tg.mjs';
import qrcode from 'qrcode-generator';
import { t, startLang } from './i18n.mjs';
import { drawQr } from './qr.mjs';
import { NETS } from './nets.mjs';
startLang(); const { kind, key, d } = JSON.parse(document.getElementById('data').textContent), raw = x => document.createTextNode(x);
const h = (tag, a, ...k) => { const e = document.createElement(tag); for (const [n, v] of Object.entries(a || {})) if (n === 'class') e.className = v; else if (v !== false && v != null) e.setAttribute(n, v); e.append(...k.flat(9).filter(x => x != null && x !== false && x !== '').map(x => typeof x === 'string' ? t(x) : x)); return e; };
const a = (href, text, c = 'btn', x = {}) => h('a', { class: c, href, ...x }, text), ext = { target: '_blank', rel: 'noopener nofollow ugc' }, main = document.getElementById('main'), here = location.origin + '/' + kind + '/' + key;
const foot = h('p', { class: 'm mid' }, a('/', raw('HTMLCOIN'), ''), ' ', a('/app#support', 'Report this page', ''));
if (!d) main.append(h('div', { class: 'c mid' }, h('p', {}, 'This page does not exist.')), foot);
else if (kind === 'c') main.append(h('article', { class: 'bcard' }, h('div', { class: 'top2 th' + d.color }, d.photo && h('img', { src: d.photo, alt: '' })), h('div', { class: 'in' }, h('h1', {}, raw(d.name)), h('p', { class: 'm' }, raw([d.role, d.company].filter(Boolean).join(', '))), d.city && h('p', { class: 'm' }, raw(d.city)), d.bio && h('p', { class: 'txt' }, raw(d.bio)),
  h('div', { class: 'row' }, d.phone && a('tel:' + d.phone.replace(/[^0-9+]/g, ''), 'Call'), d.email && a('mailto:' + d.email, 'Email', 'btn b'), d.web && a(d.web, 'Website', 'btn b', ext), a('/c/' + key + '.vcf', 'Save contact', 'btn b')), h('div', { class: 'row' }, Object.entries(NETS).filter(([k]) => d[k]).map(([k, l]) => a(d[k], raw(l), 'btn b', ext))),
  d.address && [h('p', { class: 'lb' }, 'HTMLCOIN address'), h('div', { class: 'addr' }, raw(d.address))], drawQr(qrcode, here))), foot);
else main.append(h('article', { class: 'bcard' }, d.lost && h('p', { class: 'lost' }, 'LOST'), d.photo && h('img', { class: 'big2', src: d.photo, alt: '' }), h('div', { class: 'in' }, h('h1', {}, raw(d.name)), h('p', { class: 'm' }, raw([t(d.kind), d.breed, d.city].filter(Boolean).join(', '))), d.bio && h('p', { class: 'txt' }, raw(d.bio)), h('p', {}, 'If you found this pet, please contact the owner.'), d.phone && h('div', { class: 'row' }, a('tel:' + d.phone.replace(/[^0-9+]/g, ''), 'Call')), d.phone && h('div', { class: 'addr' }, raw(d.phone)))), foot);
