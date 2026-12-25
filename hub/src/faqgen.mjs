// Run at build time: writes the help book as one small file per language, for the book and for the site search.
import fs from 'node:fs';
import { BOOK } from './book.mjs';
import { NAMES } from './lang.mjs';
import { inLang, known } from './i18n.mjs';
for (const l of Object.keys(NAMES)) {
  const [title, draft, ...r] = fs.readFileSync(`src/faq/${l}.txt`, 'utf8').trim().split('\n').map(x => x.replace(/\{([^}]+)\}/g, (_, k) => { if (!known(k)) throw new Error(k); return inLang(l, k); })), pages = [], b = BOOK[l];
  for (const x of r) x.startsWith('# ') ? pages.push([x.slice(2), []]) : pages[pages.length - 1][1].push(x);
  fs.writeFileSync(`web/public/faq/${l}.json`, JSON.stringify({ title, draft, by: '', contents: b.contents, next: b.next, prev: b.prev, page: b.page, pages }));
}
