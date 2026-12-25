// Builds and signs a payment from plain (P2PKH) coins on this device.
import { secp256k1 } from '@noble/curves/secp256k1.js';
import { sha256 } from '@noble/hashes/sha2.js';
import { decodeAddress, toHex } from './wallet.mjs';
const un = h => Uint8Array.from(h.match(/../g) || [], x => parseInt(x, 16)), rev = h => h.match(/../g).reverse().join(''), le = (n, b) => { let s = ''; n = BigInt(n); for (let i = 0; i < b; i++) { s += Number(n & 255n).toString(16).padStart(2, '0'); n >>= 8n; } return s; };
const vi = n => n < 253 ? le(n, 1) : n < 65536 ? 'fd' + le(n, 2) : 'fe' + le(n, 4), push = h => { const n = h.length / 2; return n < 76 ? le(n, 1) + h : n < 256 ? '4c' + le(n, 1) + h : '4d' + le(n, 2) + h; };
const num = n => { let h = ''; for (n = BigInt(n); n; n >>= 8n) h += le(n & 255n, 1); return push(parseInt(h.slice(-2), 16) & 128 ? h + '00' : h); };   // script number, positive only
export const pay = a => { const d = decodeAddress(a); if (!d) throw new Error('This is not an HTMLCOIN address.'); return d.kind === 'key' ? '76a914' + d.hash + '88ac' : 'a914' + d.hash + '87'; };
export const create = (data, gas, price) => '0104' + num(gas) + num(price) + push(data) + 'c1';
// outs: [{ script, sat }]. extra: gas that the network may use. rate: satoshi for 1000 bytes. Returns null when the coins are not enough.
export function plan(coins, outs, change, rate, extra = 0n) {
  const need = outs.reduce((s, o) => s + BigInt(o.sat), 0n), used = []; let have = 0n;
  for (const c of coins) { used.push(c); have += BigInt(c.sat); const size = 20 + used.length * 149 + outs.reduce((s, o) => s + o.script.length / 2 + 12, 0) + 34, fee = BigInt(Math.ceil(size * rate / 1000)) + BigInt(extra); if (have >= need + fee) { const rest = have - need - fee, keep = rest >= 200000n; return { used, outs: keep ? [...outs, { script: pay(change), sat: rest }] : outs, fee: keep ? fee : fee + rest }; } }
  return null;
}
export function sign({ used, outs }, priv, compressed = true) {
  const pub = secp256k1.getPublicKey(priv, compressed), own = pay(addressOf(pub)), body = i => '02000000' + vi(used.length) + used.map((c, k) => rev(c.txid) + le(c.n, 4) + (i(k) === '' ? '00' : vi(i(k).length / 2) + i(k)) + 'ffffffff').join('') + vi(outs.length) + outs.map(o => le(o.sat, 8) + vi(o.script.length / 2) + o.script).join('') + '00000000';
  const sigs = used.map((_, n) => { const h = sha256(sha256(un(body(k => k === n ? own : '') + '01000000'))), s = secp256k1.sign(h, priv, { prehash: false, format: 'der', lowS: true }); return push(toHex(s) + '01') + push(toHex(pub)); });
  return body(k => sigs[k]);
}
import { pubToAddress as addressOf } from './wallet.mjs';
