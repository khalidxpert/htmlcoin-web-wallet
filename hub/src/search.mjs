// Site search: help answers, pages, tokens, listings and news. An address shows its balance.
import { decodeAddress } from './wallet.mjs';
import { t, lang } from './i18n.mjs';
const raw = x => document.createTextNode(x), json = async u => { const r = await fetch(u); if (!r.ok) throw 0; return r.json(); }, flat = s => s.normalize('NFKD').replace(/[\u0300-\u036f\u064b-\u065f]/g, '').toLowerCase();
const PAGES = [['wallet', 'Wallet', 'Open your wallet and see your assets.'], ['market', 'Market', 'Services, jobs and items for sale'], ['orders', 'Orders and chats', 'Market'], ['card', 'Digital card', 'Share your contact details with one link or QR code.'], ['pets', 'Pets', 'Keep health records and make a page that helps if a pet gets lost.'], ['tokens', 'HRC20 tokens', 'SVM, CDEX'], ['spin', 'Lucky Spin', 'Try the wheel for free. No coins are used.'], ['launch', 'Launchpad', 'Make your own HRC20 token after the team has checked your project.'], ['dao', 'Voting', 'Make proposals and vote with your wallet.'], ['news', 'News', 'News from the team'], ['support', 'Support', 'Ask the team']];
let keep = '';
export const box = (h, go) => { const i = h('input', { type: 'search', class: 'find', placeholder: t('Search help, pages, tokens and listings'), 'aria-label': t('Search'), maxlength: 80, autocomplete: 'off' }); i.value = keep; i.oninput = () => { keep = i.value; if (go) go(); }; return i; };
export function searchPage({ h, show, assets }) {
  const out = h('div', { 'aria-live': 'polite' }); let data = [], ready = false, timer = null; const i = box(h, () => { clearTimeout(timer); timer = setTimeout(run, 200); });
  async function run() {
    const q = keep.trim(); if (!q) return out.replaceChildren(...PAGES.map(([p, n, d]) => hit({ href: '#' + p, a: t(n), b: t(d) })), hit({ href: '/help', a: t('Help book'), b: '' }));
    if (decodeAddress(q)) { const c = h('div', { class: 'c' }, h('p', {}, 'Loading…')); out.replaceChildren(c); try { c.replaceChildren(h('div', { class: 'addr' }, raw(q)), await assets(q)); } catch { c.replaceChildren(h('p', { class: 'err' }, 'The node is busy or offline. Try again soon.')); } return; }
    const w = flat(q).split(/\s+/).filter(Boolean), r = data.map(d => { const a = flat(d.a), all = a + ' ' + flat(d.b) + ' ' + (d.k || ''); return w.every(x => all.includes(x)) ? [w.filter(x => a.includes(x)).length, d] : null; }).filter(Boolean).sort((x, y) => y[0] - x[0]).slice(0, 30);
    out.replaceChildren(...(r.length ? r.map(x => hit(x[1])) : [h('div', { class: 'c' }, ready ? 'Nothing found. Try another word or ask support.' : 'Loading…')]));
  }
  const hit = d => h('a', { class: 'c hit', href: d.href }, d.tag && h('span', { class: 'tag' }, d.tag), h('b', { class: 't' }, raw(d.a)), d.b && h('span', { class: 'm' }, raw(d.b.length > 180 ? d.b.slice(0, 180) + '…' : d.b)));
  show(h('h2', {}, 'Search'), i, out);
  data = PAGES.map(([p, n, d]) => ({ href: '#' + p, a: t(n), b: t(d), k: flat(n + ' ' + d) })); run(); i.focus();
  Promise.allSettled([
    json('/faq/' + lang() + '.json').then(f => f.pages.forEach(([, l], n) => { for (let k = 0; k < l.length; k += 2) data.push({ href: '/help#p' + (n + 2), a: l[k].slice(2), b: l[k + 1], tag: 'Help book' }); })),
    json('/api/m/market').then(d => d.items.forEach(x => data.push({ href: '/l/' + x.tag, a: x.title, b: x.about, k: flat(x.city + ' ' + t(x.cat)), tag: 'Market' }))),
    json('/api/hrc20').then(d => [...d.tokens, ...d.others].forEach(x => data.push({ href: '#tokens', a: x.name + ' (' + x.symbol + ')', b: x.contract, tag: 'HRC20 tokens' }))),
    json('/api/m/launch').then(d => (d.items || []).forEach(x => data.push({ href: '#launch', a: x.name + ' (' + x.symbol + ')', b: x.about, k: x.contract, tag: 'Launchpad' }))),
    json('/api/desk/news').then(d => d.news.forEach(x => data.push({ href: '#news', a: t(x.title), b: x.body.split('\n').map(l => t(l)).join(' '), tag: 'News' }))),
  ]).then(() => { ready = true; if (i.isConnected) run(); });
}
// What the launchpad and the DAO will do, shown until the team opens them.
const LAUNCH = ['Anyone can describe a token: its name, symbol, supply and purpose.', 'The team checks each project before it appears.', 'All tokens go to your wallet. The supply is fixed: nobody can make more, stop transfers or take tokens back.'], DAO = ['Members make proposals about the future of HTMLCOIN.', 'You vote with your wallet. It is free and no coins move.', 'More HTML gives a vote more weight, with a limit for each wallet.', 'Every vote is signed and public, so anyone can check the result.'];
export const soon = (h, kind) => [h('h2', {}, kind === 'dao' ? 'DAO' : 'Launchpad'), h('div', { class: 'c warn' }, h('span', { class: 'tag new' }, 'Coming soon'), h('b', { class: 't' }, kind === 'dao' ? 'Voting' : 'HRC20 tokens'), h('p', {}, kind === 'dao' ? 'Together with the launchpad we will start a DAO, a decentralised autonomous organisation. The community will decide on HTMLCOIN together.' : 'We are bringing a launchpad to HTMLCOIN. New HRC20 tokens will start here.'), h('ul', {}, (kind === 'dao' ? DAO : LAUNCH).map(x => h('li', {}, x))), h('p', { class: 'm' }, 'The opening date will be announced in the news.'), h('div', { class: 'row' }, h('a', { class: 'btn', href: '#news' }, 'News')))];
