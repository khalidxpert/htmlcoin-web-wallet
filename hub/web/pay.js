'use strict';
// Sending coins. The wallet builds and signs the payment on the member's device; this only lists coins and passes the result on.
// Closed until the team opens it. Before that only the test wallets that the team names can send.
const A58 = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz', C = require('node:crypto');
const hashOf = a => { let n = 0n; for (const c of a) n = n * 58n + BigInt(A58.indexOf(c)); return n.toString(16).padStart(50, '0').slice(2, 42); }, h160 = h => C.createHash('ripemd160').update(C.createHash('sha256').update(Buffer.from(h, 'hex')).digest()).digest('hex');
module.exports = ({ q, body, Bad, limit, s, rpc, chain, isOpen, coins }) => {
  const testers = () => { const r = q("SELECT v FROM setting WHERE k='testers'"); return r ? r.v.split(' ').filter(Boolean) : []; };
  const may = a => { if (!/^H[1-9A-HJ-NP-Za-km-z]{25,34}$/.test(a)) throw new Bad('This is not an HTMLCOIN address.'); if (!isOpen('send') && !testers().includes(a)) throw new Bad('Sending is not open yet. We are testing it first.', 403); if (chain().state !== 'live') throw new Bad(chain().ok ? 'Our node is copying the chain. Sending coins opens after we have tested it.' : 'The node is busy or offline. Try again soon.', 409); };
  const rate = async () => Math.ceil(Math.max(Number((await rpc('getnetworkinfo')).relayfee) || 0, 0.004) * 1.2e8), off = () => new Bad('The node is busy or offline. Try again soon.', 503);
  const no = c => new Bad('The network did not accept this. No coins were sent.', c);
  // Every coin must belong to this wallet, and only plain payments pass here.
  async function plain(hex, a) {
    hex = String(hex || ''); if (!/^([0-9a-f]{2}){80,60000}$/.test(hex)) throw no(); let t; try { t = await rpc('decoderawtransaction', [hex]); } catch (e) { throw typeof e.code === 'number' ? no() : off(); }
    if (!t.vin.every(i => { const m = /(?:21([0-9a-f]{66})|41([0-9a-f]{130}))$/.exec((i.scriptSig || {}).hex || ''); return m && h160(m[1] || m[2]) === hashOf(a); }) || t.vout.length > 3 || !t.vout.every(o => /^(76a914[0-9a-f]{40}88ac|a914[0-9a-f]{40}87)$/.test(o.scriptPubKey.hex))) throw no();
    return { t, hex };
  }
  const COMPANY = require('./company.js'), CH = '76a914' + hashOf(COMPANY) + '88ac', payTo = o => o.scriptPubKey.hex === CH ? COMPANY : '';
  return { testers, plain, payTo, rate, R: {
    'POST pay-plan': async (req, ip) => { const a = s((await body(req)).address, 40); limit('pp' + ip, 60, 600); may(a); try { return { coins: await coins(a), rate: await rate() }; } catch { throw off(); } },
    'POST pay-send': async (req, ip) => {
      const b = await body(req), a = s(b.address, 40), hex = String(b.hex || ''); limit('ps' + ip, 30, 600); may(a); const { t } = await plain(hex, a);
      try { return { txid: await rpc('sendrawtransaction', [hex]) }; } catch (e) { if (e.code === -27) return { txid: t.txid }; if (typeof e.code === 'number') throw new Bad('The network did not accept this. No coins were sent.', 409); throw new Bad('The answer was lost. Check your balance before you try again.', 503); }
    },
  } };
};
