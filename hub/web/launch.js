'use strict';
// Launchpad: members describe a token, the team checks it, and the member's own wallet then creates it.
// The server never holds keys. It only passes on a finished transaction after checking that it contains exactly the approved token.
const C = require('node:crypto'), CODE = require('./token.json').code, COMPANY = require('./company.js'), GAS = 2500000;
const A58 = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz', hashOf = a => { let n = 0n; for (const c of a) n = n * 58n + BigInt(A58.indexOf(c)); return n.toString(16).padStart(50, '0').slice(2, 42); };
const w = v => BigInt(v).toString(16).padStart(64, '0'), str = t => { const h = Buffer.from(t, 'utf8').toString('hex'); return w(h.length / 2) + h.padEnd(Math.ceil(h.length / 64) * 64, '0'); };
const units = d => (BigInt(d.supply) * 10n ** BigInt(d.dec)).toString();
const data = d => { const n = str(d.name), s = str(d.symbol); return CODE + w(128) + w(128 + n.length / 2) + w(d.dec) + w(units(d)) + n + s; };
const push = h => { const n = h.length / 2; return n < 76 ? n.toString(16).padStart(2, '0') + h : n < 256 ? '4c' + n.toString(16).padStart(2, '0') + h : '4d' + (n & 255).toString(16).padStart(2, '0') + (n >> 8).toString(16).padStart(2, '0') + h; };
module.exports = ({ db, q, all, run, now, me, body, Bad, limit, s, line, web, social, picture, drop, rpc, chain, name, OK }) => {
  db.exec(`CREATE TABLE IF NOT EXISTS launch(id INTEGER PRIMARY KEY AUTOINCREMENT, tag TEXT UNIQUE NOT NULL, a TEXT NOT NULL, d TEXT NOT NULL, img TEXT, state TEXT NOT NULL DEFAULT 'wait', txid TEXT, sent INTEGER NOT NULL DEFAULT 0, failed INTEGER NOT NULL DEFAULT 0, contract TEXT, touched INTEGER NOT NULL); CREATE INDEX IF NOT EXISTS launch_a ON launch(a);
    CREATE TABLE IF NOT EXISTS setting(k TEXT PRIMARY KEY, v TEXT NOT NULL);`);
  const fee = () => { const r = q("SELECT v FROM setting WHERE k='launchfee'"); return r ? r.v : '0'; }, USED = new Set(['HTML', 'HTMLCOIN', 'SVM', 'CDEX', 'BTC', 'ETH', 'USDT', 'USDC', 'QTUM', 'BNB', 'SOL', 'TRX', 'XRP', 'TON']);
  const out = x => ({ tag: x.tag, ...JSON.parse(x.d), photo: x.img ? '/media/' + x.img + '.jpg' : '', state: x.state, a: x.a, by: name(x.a), txid: x.txid || '', contract: x.contract || '', failed: !!x.failed });
  const own = (a, tag) => { const x = q('SELECT * FROM launch WHERE tag=? AND a=?', s(tag, 12), a); if (!x) throw new Bad('This page does not exist.', 404); return x; };
  const busy = f => f.catch(e => { if (e instanceof Bad) throw e; throw new Bad('The node is busy or offline. Try again soon.', 503); });
  const live = () => { if (chain().state !== 'live') throw new Bad('Token creation opens when our node has finished copying the chain.', 409); };
  const ready = x => { if (x.state !== 'ok' || x.txid) throw new Bad('Something went wrong. Please try again.', 409); };
  // Mined and staked coins cannot be spent for 500 blocks.
  async function coins(a) {
    let l; try { l = await rpc('getaddressutxos', [{ addresses: [a] }]); } catch (e) { if (e.code === -5) return []; throw e; } const top = chain().height, res = []; let look = 0;
    let pool = []; try { pool = await rpc('getaddressmempool', [{ addresses: [a] }]); } catch (e) { if (typeof e.code !== 'number') throw e; } const spent = new Set(pool.filter(m => m.prevtxid).map(m => m.prevtxid + ':' + m.prevout));
    for (const u of l.sort((x, y) => BigInt(y.satoshis) > BigInt(x.satoshis) ? 1 : -1)) { if (res.length >= 200) break; if (spent.has(u.txid + ':' + u.outputIndex)) continue; if (u.height > top - 501) { if (u.isStake || look++ > 40) continue; const t = await rpc('getrawtransaction', [u.txid, true]); if (t.vin[0].coinbase) continue; } res.push({ txid: u.txid, n: u.outputIndex, sat: String(u.satoshis) }); }
    return res;
  }
  let going = false; async function watch() {
    if (going || !chain().ok) return; going = true;
    try { for (const x of all('SELECT * FROM launch WHERE txid IS NOT NULL AND contract IS NULL LIMIT 20')) {
      const r = (await rpc('gettransactionreceipt', [x.txid]))[0];
      if (!r) { let known = true; try { const t = await rpc('getrawtransaction', [x.txid, true]); known = !(t.confirmations > 20); } catch (e) { if (e.code !== -5) throw e; known = false; } if (!known && now() - x.sent > 7200) run('UPDATE launch SET txid=NULL WHERE id=?', x.id); continue; }
      if (r.blockNumber > chain().height - 10) continue;                                  // wait for ten blocks
      if (r.excepted === 'None' && r.from === hashOf(x.a) && /^[0-9a-f]{40}$/.test(r.contractAddress)) run('UPDATE launch SET contract=?, failed=0 WHERE id=?', r.contractAddress, x.id); else run('UPDATE launch SET txid=NULL, failed=1 WHERE id=?', x.id);
    } } catch { /* the node is busy: try again on the next round */ } going = false;
  }
  setInterval(watch, Number(process.env.LAUNCH_MS) || 20000).unref();
  return {
    coins,
    R: {
      'GET launch': req => { let a = ''; try { a = me(req); } catch {} return { live: chain().state === 'live', items: all('SELECT * FROM launch WHERE ' + OK + "state='ok' ORDER BY contract IS NULL, touched DESC LIMIT 200").map(out), mine: a ? all('SELECT * FROM launch WHERE a=? ORDER BY id DESC', a).map(out) : [] }; },
      'POST launch-save': async req => {
        const a = me(req), d = await body(req), old = d.tag ? own(a, d.tag) : null; limit('mw' + a, 60, 600); if (old && (old.txid || old.state === 'hidden')) throw new Bad('Something went wrong. Please try again.', 409);
        if (d.remove) { if (old) { run('DELETE FROM launch WHERE id=?', old.id); drop(old.img); } return {}; }
        if (!old && q('SELECT count(*) n FROM launch WHERE a=? AND contract IS NULL', a).n >= 3) throw new Bad('You can have up to 3 open projects.');
        const o = { name: line(d.name, 40), symbol: line(d.symbol, 12).toUpperCase(), dec: Number(d.dec), supply: s(d.supply, 20).replace(/[ ,]/g, ''), about: s(d.about, 3000), web: web(d.web), telegram: social('telegram', d.telegram) };
        if (!/^[A-Za-z0-9][A-Za-z0-9 -]{1,28}[A-Za-z0-9]$/.test(o.name)) throw new Bad('Use 3 to 30 English letters or numbers for the name.'); if (!/^[A-Z0-9]{2,8}$/.test(o.symbol)) throw new Bad('Use 2 to 8 English letters or numbers for the symbol.');
        if (USED.has(o.symbol) || all('SELECT id,d FROM launch').some(x => (!old || x.id !== old.id) && JSON.parse(x.d).symbol === o.symbol)) throw new Bad('This symbol is already used.', 409);
        if (!/^[1-9]\d{0,14}$/.test(o.supply)) throw new Bad('Write the supply as a whole number.'); if (!Number.isInteger(o.dec) || o.dec < 0 || o.dec > 18) o.dec = 8; if (!o.about) throw new Bad('Write a title and a description.');
        const img = picture(d, old ? old.img : null); if (old) { run("UPDATE launch SET d=?, img=?, state='wait', touched=? WHERE id=?", JSON.stringify(o), img, now(), old.id); if (old.img !== img) drop(old.img); }
        else { limit('ln' + a, 10, 86400); run('INSERT INTO launch(tag,a,d,img,touched) VALUES(?,?,?,?,?)', C.randomBytes(5).toString('hex'), a, JSON.stringify(o), img, now()); } return {};
      },
      'POST launch-plan': async req => { const a = me(req), x = own(a, (await body(req)).tag); limit('lp' + a, 30, 600); live(); ready(x); return busy((async () => { const [u, net, dgp] = [await coins(a), await rpc('getnetworkinfo'), await rpc('getdgpinfo')]; return { coins: u, data: data(JSON.parse(x.d)), gas: GAS, price: Math.max(40, Number(dgp.mingasprice) || 0), rate: Math.ceil(Math.max(Number(net.relayfee) || 0, 0.004) * 1.2e8), fee: fee(), company: COMPANY }; })()); },
      'POST launch-send': async req => {
        const a = me(req), b = await body(req), x = own(a, b.tag), hex = String(b.hex || ''); limit('ls' + a, 10, 600); live(); ready(x); if (!/^([0-9a-f]{2}){100,60000}$/.test(hex)) throw new Bad('Something went wrong. Please try again.');
        return busy((async () => {
          const t = await rpc('decoderawtransaction', [hex]), o = t.vout, want = push(data(JSON.parse(x.d))) + 'c1', pay = '76a914' + hashOf(COMPANY) + '88ac', f = Number(fee());
          if (o[0].value !== 0 || !/^0104[0-9a-f]{4,30}$/.test(o[0].scriptPubKey.hex.slice(0, -want.length)) || !o[0].scriptPubKey.hex.endsWith(want) || (f && !(o[1] && o[1].scriptPubKey.hex === pay && Math.round(o[1].value * 1e8) >= f))) throw new Bad('Something went wrong. Please try again.', 409);
          if (!run('UPDATE launch SET txid=?, sent=?, failed=0 WHERE id=? AND txid IS NULL', t.txid, now(), x.id).changes) throw new Bad('Something went wrong. Please try again.', 409);
          try { await rpc('sendrawtransaction', [hex]); } catch (e) { if (typeof e.code === 'number' && e.code !== -27) { run('UPDATE launch SET txid=NULL WHERE id=?', x.id); throw new Bad('The network did not accept this. No token was made.', 409); } throw e; }
          return { txid: t.txid };
        })());
      },
    },
    admin: () => ({ fee: fee(), items: all('SELECT * FROM launch ORDER BY id DESC LIMIT 200').map(out) }),
    act: (tag, k, v) => { if (k === 'fee') { if (!/^\d{1,12}$/.test(String(v))) throw new Bad('Write the fee as a whole number of HTML.'); run("INSERT INTO setting VALUES('launchfee',?) ON CONFLICT(k) DO UPDATE SET v=excluded.v", (BigInt(v) * 100000000n).toString()); return; } const to = { ok: ['ok', 'wait'], no: ['no', 'wait'], hide: ['hidden', 'ok'], show: ['ok', 'hidden'] }[k]; if (to) run('UPDATE launch SET state=?, touched=? WHERE tag=? AND state=?', to[0], now(), s(tag, 12), to[1]); },
  };
};
