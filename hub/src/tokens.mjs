// All HRC20 tokens: the listed ones first, then everything found on the chain. Members can ask for a listing and pay the fee from their wallet.
import * as W from './wallet.mjs';
import { pay, plan, sign } from './tx.mjs';
import { units } from './num.mjs';
import { t, errText } from './i18n.mjs';
const num = n => Number(n).toLocaleString('en-US');
const raw = x => document.createTextNode(x), html = v => units(v, 8) + ' HTML', ext = { target: '_blank', rel: 'noopener nofollow ugc' }, short = v => units(v, 8).replace(/\.\d+$/, '') + ' HTML';
export function tokens({ h, show, errBox, busy, load, M, partial }) {
  const head = k => h('div', { class: 'thead' }, k.photo ? h('img', { class: 'coin', src: k.photo, alt: '', loading: 'lazy' }) : h('span', { class: 'coin' }, raw((k.symbol || '?').slice(0, 1))), h('div', {}, h('b', { class: 't' }, raw(k.name || k.contract.slice(0, 10))), h('div', { class: 'm' }, raw(k.symbol))), h('div', { class: 'price' }, k.listed ? 'No market price' : h('span', { class: 'tag' }, 'Not checked')));
  const card = k => h('article', { class: 'c token' }, head(k), k.about && h('p', { class: 'txt lft' }, raw(k.about)), h('dl', {}, [['Total supply', k.supply === null ? '…' : units(k.supply, k.decimals) + ' ' + k.symbol], k.holders !== undefined ? ['Holders', k.holders === null ? '…' : num(k.holders)] : ['Wallets that used it', num(k.wallets)], k.transfers !== undefined && ['Transfers', k.transfers === null ? '…' : num(k.transfers)]].filter(Boolean).map(([a, b]) => h('div', {}, h('dt', {}, a), h('dd', {}, raw(b))))), h('div', { class: 'm' }, 'Contract'), h('div', { class: 'addr' }, raw(k.contract)), (k.web || k.telegram) && h('div', { class: 'row' }, k.web && h('a', { class: 'btn b', href: k.web, ...ext }, 'Website'), k.telegram && h('a', { class: 'btn b', href: k.telegram, ...ext }, raw('Telegram'))));
  const terms = f => f === '0' ? h('p', {}, 'Listing is free. The team checks each token first.') : [h('p', {}, raw(t('Listing fee') + ': ' + short(f))), h('p', { class: 'm' }, 'The team checks the token first. You pay the fee only after that.')];
  const wrong = e => show(h('div', { class: 'c' }, h('p', { class: 'err', role: 'alert' }, errText(e.message)), h('div', { class: 'row' }, h('button', { class: 'b', onclick: page }, 'Back'))));
  async function page() {
    show(h('h2', {}, 'HRC20 tokens'), h('p', {}, 'Loading…')); let r; try { const x = await fetch('/api/hrc20'); r = await x.json(); if (!x.ok) throw new Error(r.error); } catch (e) { return wrong(e); }
    const box = h('div'), more = h('button', { class: 'b' }, 'Show more'), f = h('input', { type: 'search', class: 'find', placeholder: t('Search by name, symbol or contract'), 'aria-label': t('Search'), maxlength: 60 }); let n = 20;
    const paint = () => { const q = f.value.trim().toLowerCase(), l = r.others.filter(k => !q || (k.name + ' ' + k.symbol + ' ' + k.contract).toLowerCase().includes(q)); box.replaceChildren(...l.slice(0, n).map(card)); if (!l.length) box.replaceChildren(h('div', { class: 'c' }, 'Nothing found. Try another word or ask support.')); more.hidden = l.length <= n; };
    f.oninput = () => { n = 20; paint(); }; more.onclick = () => { n += 40; paint(); };
    show(h('h2', {}, 'Listed tokens'), r.tokens.map(card), r.listing && h('div', { class: 'c' }, h('b', { class: 't' }, 'List your token'), terms(r.fee), h('div', { class: 'row' }, h('button', { onclick: ask }, 'List your token'))),
      h('h2', {}, raw(t('All HRC20 tokens on the chain') + ' (' + num(r.others.length) + ')')), h('div', { class: 'c warn' }, h('p', {}, 'Anyone can make a token with any name. Compare the contract before you trust one.')), f, box, h('div', { class: 'row' }, more), !r.complete && h('p', { class: 'm' }, 'The token search is still running, so some tokens may be missing.'), h('p', { class: 'm' }, 'Do not buy a token only because it is listed here. Tokens can lose all their value.'), partial(r) && h('p', { class: 'm' }, partial(r))); paint();
  }
  async function ask() {
    if (!M.ready()) return M.signInThen('list'); let d; try { d = await M.call('list-mine'); } catch (e) { return wrong(e); }
    const ph = M.photoField(''), err = errBox(), btn = h('button', {}, 'Send for review'), val = k => document.getElementById('k-' + k).value.trim();
    btn.onclick = () => busy(btn, err, async () => { const o = {}; for (const k of ['contract', 'about', 'web', 'telegram']) o[k] = val(k); await M.call('list-ask', { ...M.guard(o), ...ph.get() }); ask(); });
    const st = x => x.state === 'wait' ? 'Waiting for the team' : x.state !== 'ok' ? 'Not accepted by the team' : x.paid ? 'Listed' : x.txid ? 'Waiting for the network' : 'Waiting for your payment';
    show(h('h2', {}, 'List your token'), d.mine.map(x => h('div', { class: 'c' }, h('span', { class: 'tag' + (x.paid ? ' live' : '') }, st(x)), h('b', { class: 't' }, raw(x.name + ' (' + x.symbol + ')')), h('div', { class: 'addr' }, raw(x.contract)), x.state === 'ok' && !x.paid && !x.txid && h('div', { class: 'row' }, h('button', { onclick: () => payFee(x) }, 'Pay the fee and list it')))),
      h('div', { class: 'c' }, terms(d.fee), M.field('k-contract', 'Contract of the token', '', { maxlength: 44, autocapitalize: 'none' }), M.field('k-about', 'About', '', { area: true, maxlength: 2000 }), M.field('k-web', 'Website', '', { maxlength: 200 }), M.field('k-telegram', raw('Telegram'), '', { maxlength: 80, autocapitalize: 'none' }), ph.el, err, h('div', { class: 'row' }, btn, h('button', { class: 'b', onclick: page }, 'Back'))));
  }
  async function payFee(x) {
    const w = load(); if (!w || w.address !== x.a) return M.signInThen('list'); let p, r; try { p = await M.call('list-plan', { contract: x.contract }); r = plan(p.coins, [{ script: pay(p.company), sat: BigInt(p.fee) }], w.address, p.rate); if (!r) throw new Error('Your wallet does not have enough HTML.'); } catch (e) { return wrong(e); }
    const pw = h('input', { id: 'pw', type: 'password', autocomplete: 'current-password' }), err = errBox(), btn = h('button', {}, 'Pay the fee and list it');
    btn.onclick = () => busy(btn, err, async () => { const sec = await W.unseal(w.box, pw.value), k = sec.type === 'wif' ? W.fromWif(sec.wif) : W.fromWords(sec.words, sec.pass, sec.index); await M.call('list-pay', { contract: x.contract, hex: sign(r, k.priv, k.compressed !== false) }); ask(); });
    show(h('h2', {}, 'List your token'), h('div', { class: 'c warn' }, h('b', { class: 't' }, raw(x.name + ' (' + x.symbol + ')')), h('div', { class: 'addr' }, raw(x.contract)), h('dl', {}, [['Listing fee', html(p.fee)], ['Network fee', html(r.fee)], ['You pay', html(BigInt(p.fee) + r.fee)]].map(([a, b]) => h('div', {}, h('dt', {}, a), h('dd', {}, raw(b))))), h('div', { class: 'm' }, 'Send to this address'), h('div', { class: 'addr' }, raw(p.company)), h('p', {}, 'This cannot be undone. Continue?'), h('label', { for: 'pw' }, 'Password'), pw, err, h('div', { class: 'row' }, btn, h('button', { class: 'b', onclick: ask }, 'Cancel'))));
  }
  return { page, ask };
}
