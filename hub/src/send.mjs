// Send HTML. The payment is built and signed here; the password and key never leave the device.
import * as W from './wallet.mjs';
import { pay, plan, sign } from './tx.mjs';
import { units } from './num.mjs';
import { t, errText } from './i18n.mjs';
const raw = x => document.createTextNode(x), html = v => units(v, 8) + ' HTML', post = async (p, d) => { let r; try { r = await fetch('/api/m/' + p, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) }); } catch { throw new Error(p === 'pay-send' ? 'The answer was lost. Check your balance before you try again.' : 'The node is busy or offline. Try again soon.'); } const j = await r.json().catch(() => ({ error: p === 'pay-send' ? 'The answer was lost. Check your balance before you try again.' : 'The node is busy or offline. Try again soon.' })); if (!r.ok || j.error) throw new Error(j.error); return j; };
export function toSat(v) { const m = /^(\d{1,11})(?:[.](\d{1,8}))?$/.exec(v.replace(/[\s,]/g, '')); if (!m) throw new Error('Write the amount as a number, for example 12.5.'); return BigInt(m[1]) * 100000000n + BigInt((m[2] || '').padEnd(8, '0')); }
export function sendPage({ h, show, errBox, busy, load, back }) {
  let keep = { to: '', amt: '' };
  const wrap = (...n) => show(h('h2', {}, 'Send HTML'), ...n), no = h2 => h('button', { class: 'b', onclick: h2 }, 'Back');
  async function first() {
    const w = load(); if (!w) return back(); wrap(h('p', {}, 'Loading…')); let p; try { p = await post('pay-plan', { address: w.address }); } catch (e) { return wrap(h('div', { class: 'c' }, h('p', { class: 'err', role: 'alert' }, errText(e.message)), h('div', { class: 'row' }, no(back)))); }
    const have = p.coins.reduce((s, c) => s + BigInt(c.sat), 0n), to = h('input', { id: 'to', autocomplete: 'off', autocapitalize: 'none', spellcheck: 'false', maxlength: 64 }), amt = h('input', { id: 'amt', inputmode: 'decimal', autocomplete: 'off', maxlength: 24 }), err = errBox(), btn = h('button', {}, 'Continue'); to.value = keep.to; amt.value = keep.amt; let all = false; amt.oninput = () => { all = false; };
    const most = () => { const size = 20 + p.coins.length * 149 + 46 + 34, v = have - BigInt(Math.ceil(size * p.rate / 1000)); return v > 0n ? v : 0n; };
    btn.onclick = () => busy(btn, err, async () => {
      const a = to.value.trim(); keep = { to: a, amt: amt.value }; if (!W.decodeAddress(a)) throw new Error('This is not an HTMLCOIN address.'); const sat = all ? most() : toSat(amt.value.trim()); if (sat < 1000000n) throw new Error(all ? 'Your wallet does not have enough HTML.' : 'The smallest amount is 0.01 HTML.');
      const r = plan(p.coins, [{ script: pay(a), sat }], w.address, p.rate); if (!r) throw new Error(p.coins.length >= 200 ? 'Your coins are in many small parts. Send a smaller amount.' : 'Your wallet does not have enough HTML.'); check(w, a, sat, r);
    });
    wrap(h('div', { class: 'c' }, h('p', { class: 'm' }, raw(html(have))), h('label', { for: 'to' }, 'Send to this address'), to, h('label', { for: 'amt' }, 'Amount in HTML'), amt, h('div', { class: 'row' }, h('button', { class: 'b', onclick: () => { all = true; amt.value = units(most(), 8).replace(/,/g, ''); } }, 'Send everything')), err, h('div', { class: 'row' }, btn, no(back))));
  }
  function check(w, a, sat, r) {
    const pw = h('input', { id: 'pw', type: 'password', autocomplete: 'current-password' }), err = errBox(), btn = h('button', {}, 'Send');
    btn.onclick = () => busy(btn, err, async () => { const sec = await W.unseal(w.box, pw.value), k = sec.type === 'wif' ? W.fromWif(sec.wif) : W.fromWords(sec.words, sec.pass, sec.index), j = await post('pay-send', { address: w.address, hex: sign(r, k.priv, k.compressed !== false) }); keep = { to: '', amt: '' };
      wrap(h('div', { class: 'c' }, h('p', { class: 'pr', role: 'status' }, 'Sent. It is confirmed when the next blocks arrive.'), h('b', { class: 't' }, raw(html(sat))), h('div', { class: 'addr' }, raw(a)), h('div', { class: 'm' }, 'Transaction number'), h('div', { class: 'addr' }, raw(j.txid)), r.outs.length > 1 && h('p', { class: 'm' }, 'The rest of your coins comes back with the next block.'), h('div', { class: 'row' }, h('button', { onclick: back }, 'Wallet')))); });
    wrap(h('div', { class: 'c warn' }, h('b', { class: 't' }, 'Check the details'), h('div', { class: 'm' }, 'Send to this address'), h('div', { class: 'addr' }, raw(a)), h('dl', {}, [['Amount in HTML', html(sat)], ['Network fee', html(r.fee)], ['You pay', html(sat + r.fee)]].map(([x, y]) => h('div', {}, h('dt', {}, x), h('dd', {}, raw(y))))), h('p', {}, 'Check the address carefully. Coins sent to a wrong address cannot come back.'), h('label', { for: 'pw' }, 'Password'), pw, err, h('div', { class: 'row' }, btn, no(first))));
  }
  return first;
}
