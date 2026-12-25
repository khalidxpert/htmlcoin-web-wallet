'use strict';
// Token listing: a member asks, the team checks, the member's own wallet pays the fee to the company wallet, and the token is listed.
const COMPANY = require('./company.js');
module.exports = ({ db, q, all, run, now, me, body, Bad, limit, s, line, web, social, picture, drop, rpc, chain, coins, rate, plain, payTo, hub }) => {
  db.exec("CREATE TABLE IF NOT EXISTS tlist(c TEXT PRIMARY KEY, a TEXT NOT NULL, d TEXT NOT NULL, img TEXT, state TEXT NOT NULL DEFAULT 'wait', txid TEXT, sent INTEGER NOT NULL DEFAULT 0, paid INTEGER NOT NULL DEFAULT 0, touched INTEGER NOT NULL)");
  const fee = () => { const r = q("SELECT v FROM setting WHERE k='listfee'"); return r ? r.v : '0'; }, HEX = /^[0-9a-f]{40}$/;
  const out = x => { const t = hub().one(x.c) || { symbol: '', name: '' }; return { contract: x.c, symbol: t.symbol, name: t.name, ...JSON.parse(x.d), photo: x.img ? '/media/' + x.img + '.jpg' : '', state: x.state, txid: x.txid || '', paid: !!x.paid, a: x.a }; };
  const live = x => x.state === 'ok' && x.paid, own = (a, c) => { const x = q('SELECT * FROM tlist WHERE c=? AND a=?', s(c, 40), a); if (!x) throw new Bad('This page does not exist.', 404); return x; };
  const ready = x => { if (x.state !== 'ok' || x.paid || x.txid) throw new Bad('Something went wrong. Please try again.', 409); if (chain().state !== 'live') throw new Bad('The node is busy or offline. Try again soon.', 503); };
  let going = false; async function watch() {
    if (going || !chain().ok) return; going = true;
    try { for (const x of all('SELECT * FROM tlist WHERE txid IS NOT NULL AND paid=0 LIMIT 20')) { let n = 0; try { n = (await rpc('getrawtransaction', [x.txid, true])).confirmations || 0; } catch (e) { if (e.code !== -5) throw e; n = -1; } if (n >= 10) run('UPDATE tlist SET paid=1, touched=? WHERE c=?', now(), x.c); else if (n < 0 && now() - x.sent > 7200) run('UPDATE tlist SET txid=NULL WHERE c=?', x.c); } } catch { /* the node is busy: try again on the next round */ } going = false;
  }
  setInterval(watch, Number(process.env.LAUNCH_MS) || 20000).unref();
  return {
    listed: () => all("SELECT * FROM tlist WHERE state='ok' AND paid=1").map(out),
    info: () => ({ fee: fee() }),
    R: {
      'GET list-mine': req => { const a = me(req); return { fee: fee(), mine: all('SELECT * FROM tlist WHERE a=? ORDER BY touched DESC', a).map(out) }; },
      'POST list-ask': async req => {
        const a = me(req), d = await body(req), c = s(d.contract, 60).toLowerCase().replace(/^0x/, ''), old = q('SELECT * FROM tlist WHERE c=?', c); limit('la' + a, 20, 3600);
        if (!HEX.test(c) || !hub().one(c)) throw new Bad('This token was not found on the chain.', 404); if (hub().first(c) || (old && (old.a !== a || old.state !== 'no') && !(old.a !== a && old.state === 'no'))) throw new Bad('This token is already listed.', 409);
        const o = { about: s(d.about, 2000), web: web(d.web), telegram: social('telegram', d.telegram) }; if (!o.about) throw new Bad('Write a title and a description.'); const img = picture(d, null); if (old) drop(old.img);
        run("INSERT INTO tlist(c,a,d,img,touched) VALUES(?,?,?,?,?) ON CONFLICT(c) DO UPDATE SET a=excluded.a, d=excluded.d, img=excluded.img, state='wait', txid=NULL, paid=0, touched=excluded.touched", c, a, JSON.stringify(o), img, now()); return {};
      },
      'POST list-plan': async req => { const a = me(req), x = own(a, (await body(req)).contract); limit('lq' + a, 30, 600); ready(x); try { return { coins: await coins(a), rate: await rate(), fee: fee(), company: COMPANY }; } catch { throw new Bad('The node is busy or offline. Try again soon.', 503); } },
      'POST list-pay': async req => {
        const a = me(req), b = await body(req), x = own(a, b.contract); limit('lr' + a, 10, 600); ready(x); const f = Number(fee());
        const { t, hex } = await plain(b.hex, a); if (!t.vout.some(o => payTo(o) === COMPANY && Math.round(o.value * 1e8) >= f)) throw new Bad('The network did not accept this. No coins were sent.', 409);
        if (!run('UPDATE tlist SET txid=?, sent=? WHERE c=? AND txid IS NULL', t.txid, now(), x.c).changes) throw new Bad('Something went wrong. Please try again.', 409);
        try { await rpc('sendrawtransaction', [hex]); } catch (e) { if (typeof e.code === 'number' && e.code !== -27) { run('UPDATE tlist SET txid=NULL WHERE c=?', x.c); throw new Bad('The network did not accept this. No coins were sent.', 409); } throw new Bad('The answer was lost. Check your balance before you try again.', 503); } return { txid: t.txid };
      },
    },
    admin: () => ({ fee: fee(), items: all('SELECT * FROM tlist ORDER BY touched DESC LIMIT 200').map(out) }),
    act: (c, k, v) => { if (k === 'fee') { if (!/^\d{1,12}$/.test(String(v))) throw new Bad('Write the fee as a whole number of HTML.'); run("INSERT INTO setting VALUES('listfee',?) ON CONFLICT(k) DO UPDATE SET v=excluded.v", (BigInt(v) * 100000000n).toString()); return; }
      const to = { ok: ['ok', 'wait'], no: ['no', 'wait'], hide: ['hidden', 'ok'], show: ['ok', 'hidden'] }[k]; if (to) run('UPDATE tlist SET state=?, touched=?, paid=CASE WHEN ?=1 THEN 1 ELSE paid END WHERE c=? AND state=?', to[0], now(), k === 'ok' && fee() === '0' ? 1 : 0, s(c, 40), to[1]); },
  };
};
