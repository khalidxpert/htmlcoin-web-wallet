import en from './app/en.txt';
import tl from './app/tl.txt';
import ur from './app/ur.txt';
import hi from './app/hi.txt';
import ar from './app/ar.txt';
import fa from './app/fa.txt';
import es from './app/es.txt';
import pt from './app/pt.txt';
import fr from './app/fr.txt';
import de from './app/de.txt';
import nl from './app/nl.txt';
import ru from './app/ru.txt';
import tr from './app/tr.txt';
import id from './app/id.txt';
import vi from './app/vi.txt';
import ko from './app/ko.txt';
import ja from './app/ja.txt';
import zh from './app/zh.txt';
import { NAMES, RTL } from './lang.mjs';
const A = { en, tl, ur, hi, ar, fa, es, pt, fr, de, nl, ru, tr, id, vi, ko, ja, zh }, lines = x => x.trimEnd().split('\n'), KEYS = new Map(lines(en).map((x, i) => [x, i]));
let L = 'en', cur = lines(en);
export const lang = () => L;
export function setLang(l) { L = A[l] ? l : 'en'; cur = lines(A[L]); document.documentElement.lang = L; document.documentElement.dir = RTL.includes(L) ? 'rtl' : 'ltr'; }
export function startLang() { let l; try { l = localStorage.getItem('hcLang'); } catch {} if (!A[l]) l = (navigator.languages || []).map(x => x.toLowerCase().replace(/^fil/, 'tl').slice(0, 2)).find(x => A[x]) || 'en'; setLang(l); }
// The English line is the key. Unknown text is returned unchanged.
export const t = (s, ...v) => { const i = KEYS.get(s); return (i === undefined ? s : cur[i]).replace(/\{(\d)\}/g, (_, n) => v[n]); };
export const has = l => !!A[l];
export const inLang = (l, s, ...v) => { const i = KEYS.get(s); return (i === undefined ? s : lines(A[l] || en)[i]).replace(/\{(\d)\}/g, (_, n) => v[n]); };
export const known = s => KEYS.has(s);
export const errText = m => known(m) || L === 'en' ? t(m) : t('Something went wrong. Please try again.');
export { NAMES };
