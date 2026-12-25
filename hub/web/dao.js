'use strict';
// Voting. Each vote is a message signed by a wallet, so anyone can check it with any HTMLCOIN node. No coins move.
const C = require('node:crypto');
module.exports = ({ db, q, all, run, now, me, body, Bad, limit, s, line, rpc, chain }) => {
  db.exec(`CREATE TABLE IF NOT EXISTS prop(id INTEGER PRIMARY KEY AUTOINCREMENT, a TEXT NOT NULL, d TEXT NOT NULL, hash TEXT NOT NULL, days INTEGER NOT NULL, state TEXT NOT NULL DEFAULT 'wait', made INTEGER NOT NULL, ends INTEGER NOT NULL DEFAULT 0, snap INTEGER NOT NULL DEFAULT 0, quorum INTEGER NOT NULL DEFAULT 10, cap TEXT NOT NULL DEFAULT '100000000000000000');
    CREATE TABLE IF NOT EXISTS vote(prop INTEGER NOT NULL, a TEXT NOT NULL, c INTEGER NOT NULL, t INTEGER NOT NULL, msg TEXT NOT NULL, sig TEXT NOT NULL, w TEXT, PRIMARY KEY(prop,a));`);
  const ONE = 100000000n, sha = x => C.createHash('sha256').update(x).digest('hex'), over = p => p.state === 'open' && p.ends <= now(), status = p => over(p) ? 'done' : p.state;
  // Coins held at the end of block "snap": today's balance without everything that came later.
  async function weigh(a, snap) {
    let b; try { b = await rpc('getaddressbalance', [{ addresses: [a] }]); } catch (e) { if (e.code === -5) return 0n; throw e; }
    let n = BigInt(b.balance), later = []; if (chain().height > snap) try { later = await rpc('getaddressdeltas', [{ addresses: [a], start: snap + 1, end: 2000000000 }], 60000); } catch (e) { if (e.code !== -5) throw e; }
    for (const x of later) n -= BigInt(x.satoshis); return n < 0n ? 0n : n;
  }
  let going = false; async function count() {
    if (going) return; going = true;
    try { const c = chain(); if (c.ok) for (const v of all('SELECT v.prop,v.a,p.snap FROM vote v JOIN prop p ON p.id=v.prop WHERE v.w IS NULL AND p.snap<=? LIMIT 20', c.height || 0)) { const w = await weigh(v.a, v.snap); run('UPDATE vote SET w=? WHERE prop=? AND a=?', String(w), v.prop, v.a); } } catch { /* the node is busy: try again on the next round */ } going = false;
  }
  setInterval(count, 3000).unref();
  function tally(p) {
    const d = JSON.parse(p.d), sum = d.options.map(() => 0n), cap = BigInt(p.cap), v = all('SELECT a,c,t,w FROM vote WHERE prop=? ORDER BY t DESC', p.id); let good = 0, waiting = 0;
    for (const x of v) { if (x.w === null) { waiting++; continue; } const w = BigInt(x.w); if (w < ONE) continue; good++; sum[x.c] += w > cap ? cap : w; }
    const top = sum.reduce((m, x) => x > m ? x : m, 0n), lead = sum.filter(x => x === top).length, end = status(p) === 'done', result = !end || waiting ? '' : good < p.quorum ? 'few' : lead > 1 ? 'tie' : 'win';
    return { votes: v.length, good, waiting, sums: sum.map(String), result, winner: result === 'win' ? sum.indexOf(top) : -1, list: v.slice(0, 100).map(x => ({ a: x.a, c: x.c, w: x.w })) };
  }
  const brief = p => { const { list, ...x } = tally(p); return { id: p.id, ...JSON.parse(p.d), state: status(p), ends: p.ends, ...x }; };
  const full = p => ({ id: p.id, a: p.a, ...JSON.parse(p.d), hash: p.hash, days: p.days, state: status(p), ends: p.ends, snap: p.snap, quorum: p.quorum, cap: p.cap, ...tally(p) });
  const get = id => { const p = q("SELECT * FROM prop WHERE id=? AND state IN ('open','done')", Number(id) || 0); if (!p) throw new Bad('This page does not exist.', 404); return p; };
  const text = (host, p, c, t, a) => `HTMLCOIN vote\nSite: ${host}\nProposal: ${p.id}\nText: ${p.hash}\nChoice: ${c + 1}\nTime: ${t}\nAddress: ${a}\nThis does not move any coins.`;
  return {
    R: {
      'GET dao': req => { let a = ''; try { a = me(req); } catch {} return { now: now(), items: all("SELECT * FROM prop WHERE state='open' ORDER BY id DESC LIMIT 100").map(brief), mine: a ? all("SELECT * FROM prop WHERE a=? AND state IN ('wait','no') ORDER BY id DESC LIMIT 10", a).map(p => ({ id: p.id, title: JSON.parse(p.d).title, state: p.state })) : [] }; },
      'POST dao-get': async req => full(get((await body(req)).id)),
      'POST dao-new': async req => {
        const a = me(req), d = await body(req); let o = (Array.isArray(d.options) ? d.options : []).slice(0, 20).map(x => line(x, 60)).filter(Boolean); if (!o.length) o = ['Yes', 'No', 'Abstain'];
        const x = { title: line(d.title, 120), about: s(d.about, 4000), options: o }; if (!x.title || !x.about) throw new Bad('Write a title and a description.'); if (o.length < 2 || o.length > 6 || new Set(o.map(v => v.toLowerCase())).size !== o.length) throw new Bad('Use 2 to 6 different choices.');
        if (q("SELECT count(*) n FROM prop WHERE a=? AND state='wait'", a).n >= 2) throw new Bad('You already have 2 proposals waiting.'); limit('dn' + a, 5, 86400);
        run('INSERT INTO prop(a,d,hash,days,made) VALUES(?,?,?,?,?)', a, JSON.stringify(x), sha(JSON.stringify([x.title, x.about, x.options])), [3, 7, 14, 30].includes(d.days) ? d.days : 7, now()); return {};
      },
      'POST dao-vote': async (req, ip) => {
        const b = await body(req), p = get(b.id), a = s(b.address, 40), c = b.choice, t = b.time, sig = s(b.signature, 100); limit('dv' + ip, 60, 3600);
        if (status(p) !== 'open') throw new Bad('Voting on this proposal is closed.'); if (!/^H[1-9A-HJ-NP-Za-km-z]{25,34}$/.test(a) || !/^[A-Za-z0-9+/]{87}=$/.test(sig) || !Number.isInteger(c) || c < 0 || c >= JSON.parse(p.d).options.length || !Number.isInteger(t) || Math.abs(now() - t) > 600) throw new Bad('Something went wrong. Please try again.');
        const msg = text(String(req.headers.host || ''), p, c, t, a); let ok = false; try { ok = await rpc('verifymessage', [a, sig, msg]) === true; } catch (e) { if (typeof e.code !== 'number') throw new Bad('The node is busy or offline. Try again soon.', 503); } if (!ok) throw new Bad('Something went wrong. Please try again.', 401);
        const old = q('SELECT t FROM vote WHERE prop=? AND a=?', p.id, a); if (old && t <= old.t) throw new Bad('Something went wrong. Please try again.', 409);   // an old signature cannot bring an old choice back
        if (!old) limit('dw' + ip, 20, 86400); if (over(p)) throw new Bad('Voting on this proposal is closed.');
        run('INSERT INTO vote(prop,a,c,t,msg,sig) VALUES(?,?,?,?,?,?) ON CONFLICT(prop,a) DO UPDATE SET c=excluded.c, t=excluded.t, msg=excluded.msg, sig=excluded.sig WHERE excluded.t>vote.t', p.id, a, c, t, msg, sig); await count(); return full(get(p.id));
      },
    },
    // Everything that is needed to check a vote without trusting this site.
    proof: id => { const p = get(id); return { ...full(p), list: undefined, all: all('SELECT a address,c+1 choice,msg message,sig signature,w satoshis FROM vote WHERE prop=? ORDER BY t', p.id) }; },
    admin: () => all('SELECT * FROM prop ORDER BY id DESC LIMIT 100').map(p => ({ key: p.id, ...JSON.parse(p.d), days: p.days, a: p.a, state: status(p), votes: q('SELECT count(*) n FROM vote WHERE prop=?', p.id).n })),
    act: (id, k) => {
      const p = q('SELECT * FROM prop WHERE id=?', Number(id) || 0); if (!p) return;
      if (k === 'open' && p.state === 'wait') { const c = chain(); if (!c.ok) throw new Bad('The node is offline. Try again soon.', 503); run("UPDATE prop SET state='open', ends=?, snap=? WHERE id=?", now() + p.days * 86400, c.state === 'syncing' ? c.target : c.height, p.id); }
      if (k === 'no' && p.state === 'wait') run("UPDATE prop SET state='no' WHERE id=?", p.id);
      if (k === 'hide' && p.state === 'open') run("UPDATE prop SET state='hidden' WHERE id=?", p.id); if (k === 'show' && p.state === 'hidden') run("UPDATE prop SET state='open' WHERE id=?", p.id);
    },
  };
};
