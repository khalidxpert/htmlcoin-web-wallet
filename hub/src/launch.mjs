// Launchpad pages. The token is created by the member's own wallet; the key never leaves this device.
import * as W from './wallet.mjs';
import { create, pay, plan, sign } from './tx.mjs';
import { units } from './num.mjs';
import { t, errText } from './i18n.mjs';
const raw = x => document.createTextNode(x), html = v => units(v, 8) + ' HTML', ext = { target: '_blank', rel: 'noopener nofollow ugc' };
export function launch({ h, show, errBox, busy, load, M }) {
  const status = x => x.contract ? 'Token created' : x.txid ? 'Waiting for the network' : x.state === 'ok' ? 'Not created yet' : x.state === 'wait' ? 'Waiting for the team' : 'Not accepted by the team', tag = x => h('span', { class: 'tag' + (x.contract ? ' live' : '') }, status(x));
  const row = (x, go) => h('button', { class: 'b pick petrow', onclick: go }, x.photo && h('img', { src: x.photo, alt: '', loading: 'lazy' }), h('span', {}, tag(x), h('b', {}, raw(x.name + ' (' + x.symbol + ')')), h('span', {}, raw(t('Total supply') + ': ' + units(x.supply, 0)))));
  const warn = () => h('p', { class: 'm' }, 'Do not buy a token only because it is listed here. Tokens can lose all their value.');
  let live = false;
  async function data() { let d; if (M.ready()) d = await M.call('launch'); else { const r = await fetch('/api/m/launch'); d = await r.json(); if (!r.ok) throw new Error(d.error); } live = d.live; return d; }
  const wrong = e => show(h('div', { class: 'c' }, h('p', { class: 'err', role: 'alert' }, errText(e.message)), h('div', { class: 'row' }, h('button', { class: 'b', onclick: list }, 'Back'))));
  async function list() {
    show(h('h2', {}, 'Launchpad'), h('p', {}, 'Loading…')); let d; try { d = await data(); } catch (e) { return wrong(e); }
    show(h('h2', {}, 'Launchpad'), h('p', {}, 'Make your own HRC20 token after the team has checked your project.'), h('div', { class: 'row' }, h('button', { onclick: () => M.ready() ? edit(null) : M.signInThen('launch') }, 'New token')), !d.live && h('p', { class: 'm' }, 'Token creation opens when our node has finished copying the chain.'),
      d.mine.length > 0 && [h('h2', {}, 'My tokens'), d.mine.map(x => row(x, () => page(x, true))), h('h2', {}, 'HRC20 tokens')], d.items.length ? d.items.map(x => row(x, () => page(x, d.mine.some(m => m.tag === x.tag)))) : h('div', { class: 'c' }, 'No tokens here yet.'), warn());
  }
  function page(x, mine) {
    show(h('h2', {}, raw(x.name)), h('div', { class: 'c' }, tag(x), h('b', { class: 't' }, raw(x.symbol)), x.photo && h('img', { class: 'ph', src: x.photo, alt: '' }), h('p', { class: 'txt lft' }, raw(x.about)), h('dl', {}, [['Total supply', units(x.supply, 0) + ' ' + x.symbol], ['Decimals', String(x.dec)], ['Creator', x.by]].map(([a, b]) => h('div', {}, h('dt', {}, a), h('dd', {}, raw(b))))),
      x.contract && [h('div', { class: 'm' }, 'Contract'), h('div', { class: 'addr' }, raw(x.contract))], h('div', { class: 'row' }, x.web && h('a', { class: 'btn b', href: x.web, ...ext }, 'Website'), x.telegram && h('a', { class: 'btn b', href: x.telegram, ...ext }, raw('Telegram')))),
      h('p', { class: 'm' }, 'All tokens go to your wallet. The supply is fixed: nobody can make more, stop transfers or take tokens back.'), h('p', {}, h('a', { href: '/token.sol', target: '_blank' }, 'Contract source code')), warn(),
      mine && !x.contract && !x.txid && h('div', { class: 'c' }, x.failed && h('p', { class: 'err' }, 'The last try failed. No token was made, but the network fee was used.'), x.state === 'ok' && !live && h('p', { class: 'm' }, 'Token creation opens when our node has finished copying the chain.'), h('div', { class: 'row' }, x.state === 'ok' && h('button', { disabled: !live, onclick: () => make(x) }, 'Create the token'), h('button', { class: 'b', onclick: () => edit(x) }, 'Edit'))), h('div', { class: 'row' }, h('button', { class: 'b', onclick: list }, 'Back')));
  }
  function edit(x) {
    const d = x || { dec: 8 }, ph = M.photoField(d.photo), err = errBox(), btn = h('button', {}, 'Send for review'), f = (k, l, a) => M.field('k-' + k, l, d[k] === undefined ? '' : String(d[k]), a), val = k => document.getElementById('k-' + k).value.trim();
    btn.onclick = () => busy(btn, err, async () => { const o = {}; for (const k of ['name', 'symbol', 'supply', 'dec', 'about', 'web', 'telegram']) o[k] = val(k); await M.call('launch-save', { ...M.guard(o), ...ph.get(), ...(x ? { tag: x.tag } : {}) }); list(); });
    show(h('h2', {}, x ? raw(x.name) : 'New token'), h('div', { class: 'c' }, x && h('p', { class: 'm' }, 'After a change the team checks the project again.'), f('name', 'Token name', { maxlength: 30 }), f('symbol', 'Symbol', { maxlength: 8, autocapitalize: 'characters' }), f('supply', 'Total supply', { inputmode: 'numeric', maxlength: 20 }), f('dec', 'Decimals', { type: 'number', min: 0, max: 18 }), h('p', { class: 'm' }, 'All tokens go to your wallet. The supply is fixed: nobody can make more, stop transfers or take tokens back.'), f('about', 'About', { area: true, maxlength: 3000 }), f('web', 'Website', { maxlength: 200 }), f('telegram', raw('Telegram'), { maxlength: 80, autocapitalize: 'none' }), ph.el, err,
      h('div', { class: 'row' }, btn, h('button', { class: 'b', onclick: list }, 'Back'), x && h('button', { class: 'b', onclick: () => { if (confirm(t('Delete this for good?'))) busy(btn, err, async () => { await M.call('launch-save', { tag: x.tag, remove: 1 }); list(); }); } }, 'Delete'))));
  }
  async function make(x) {
    show(h('h2', {}, 'Create the token'), h('p', {}, 'Loading…')); const w = load(); let p, r; if (!w || w.address !== x.a) return M.signInThen('launch');
    try { p = await M.call('launch-plan', { tag: x.tag }); const gas = BigInt(p.gas) * BigInt(p.price), outs = [{ script: create(p.data, p.gas, p.price), sat: 0n }]; if (p.fee !== '0') outs.push({ script: pay(p.company), sat: BigInt(p.fee) }); r = plan(p.coins, outs, w.address, p.rate, gas); if (!r) throw new Error('Your wallet does not have enough HTML.'); } catch (e) { return wrong(e); }
    const pw = h('input', { id: 'pw', type: 'password', autocomplete: 'current-password' }), err = errBox(), btn = h('button', {}, 'Create the token');
    btn.onclick = () => busy(btn, err, async () => { const sec = await W.unseal(w.box, pw.value), k = sec.type === 'wif' ? W.fromWif(sec.wif) : W.fromWords(sec.words, sec.pass, sec.index); await M.call('launch-send', { tag: x.tag, hex: sign(r, k.priv, k.compressed !== false) }); list(); });
    show(h('h2', {}, 'Create the token'), h('div', { class: 'c warn' }, h('b', { class: 't' }, raw(x.name + ' (' + x.symbol + ')')), h('dl', {}, [['Total supply', units(x.supply, 0) + ' ' + x.symbol], ['Team fee', html(p.fee)], ['Network fee, at most', html(r.fee)], ['You pay', html(r.fee + BigInt(p.fee))]].map(([a, b]) => h('div', {}, h('dt', {}, a), h('dd', {}, raw(b))))), h('p', { class: 'm' }, 'Unused gas comes back to your wallet after some blocks.'), h('p', {}, 'This cannot be undone. Continue?'), h('label', { for: 'pw' }, 'Password'), pw, err, h('div', { class: 'row' }, btn, h('button', { class: 'b', onclick: list }, 'Cancel'))));
  }
  return list;
}
