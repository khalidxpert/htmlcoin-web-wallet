'use strict';
// Orders on listings: a private chat between two members, the state of the work, and reviews. No money passes through here.
const C = require('node:crypto');
module.exports = ({ db, q, all, run, now, me, body, Bad, limit, s, line, name, find, won }) => {
  db.exec(`CREATE TABLE IF NOT EXISTS deal(id INTEGER PRIMARY KEY AUTOINCREMENT, tag TEXT NOT NULL, title TEXT NOT NULL, type TEXT NOT NULL, o TEXT NOT NULL, b TEXT NOT NULL, state TEXT NOT NULL DEFAULT 'new', acc INTEGER NOT NULL DEFAULT 0, touched INTEGER NOT NULL, os INTEGER NOT NULL DEFAULT 0, bs INTEGER NOT NULL DEFAULT 0);
    CREATE INDEX IF NOT EXISTS deal_o ON deal(o); CREATE INDEX IF NOT EXISTS deal_b ON deal(b); CREATE UNIQUE INDEX IF NOT EXISTS deal_one ON deal(tag,b) WHERE state IN ('new','work','fin');
    CREATE TABLE IF NOT EXISTS dmsg(id INTEGER PRIMARY KEY AUTOINCREMENT, deal INTEGER NOT NULL REFERENCES deal(id) ON DELETE CASCADE, w TEXT NOT NULL, ev TEXT NOT NULL DEFAULT '', body TEXT NOT NULL, at INTEGER NOT NULL); CREATE INDEX IF NOT EXISTS dmsg_d ON dmsg(deal);
    CREATE TABLE IF NOT EXISTS review(id INTEGER PRIMARY KEY AUTOINCREMENT, deal INTEGER NOT NULL, writer TEXT NOT NULL, about TEXT NOT NULL, stars INTEGER NOT NULL, body TEXT NOT NULL, at INTEGER NOT NULL, hidden INTEGER NOT NULL DEFAULT 0, UNIQUE(deal,writer)); CREATE INDEX IF NOT EXISTS review_a ON review(about);`);
  // Telegram alerts: the bot holds a random key per chat. It only learns that something is unread, never what or from whom.
  db.exec('CREATE TABLE IF NOT EXISTS watch(k TEXT PRIMARY KEY, a TEXT NOT NULL, made INTEGER NOT NULL); CREATE INDEX IF NOT EXISTS watch_a ON watch(a);');
  const BOT = /^\w{5,32}$/.test(process.env.BOT_NAME || '') ? process.env.BOT_NAME : 'Htmlcoinofficialbot', codes = new Map(), hash = x => C.createHash('sha256').update(x).digest('hex');
  setInterval(() => { for (const [k, v] of codes) if (v.t < now()) codes.delete(k); }, 60000).unref();
  const unseen = a => { const r = q("SELECT max(m.id) i FROM dmsg m JOIN deal d ON d.id=m.deal WHERE (d.o=?1 AND m.w='b' AND m.id>d.os) OR (d.b=?1 AND m.w='o' AND m.id>d.bs)", a); return r.i || 0; };
  const OPEN = ['new', 'work', 'fin'], other = (d, w) => w === 'o' ? d.b : d.o;
  const own = (a, id) => { const d = q('SELECT * FROM deal WHERE id=? AND (o=? OR b=?)', Number(id) || 0, a, a); if (!d) throw new Bad('This page does not exist.', 404); return [d, d.o === a ? 'o' : 'b']; };
  // Who does the work: the owner of a service or item, or the person who applied for a job.
  const worker = d => d.type === 'job' ? 'b' : 'o';
  const can = (d, w) => { const x = []; if (d.state === 'new' && w === 'o') x.push('accept', 'decline'); if (d.state === 'work' && w === worker(d)) x.push('finish'); if ((d.state === 'work' || d.state === 'fin') && w !== worker(d)) x.push('confirm'); if (d.state === 'work' || d.state === 'fin' || (d.state === 'new' && w === 'b')) x.push('cancel');
    if ((d.state === 'done' || (d.state === 'off' && d.acc)) && !q('SELECT 1 FROM review WHERE deal=? AND writer=?', d.id, w === 'o' ? d.o : d.b)) x.push('rate'); return x; };
  const say = (d, w, text, ev = '') => { if (q('SELECT count(*) n FROM dmsg WHERE deal=?', d.id).n >= 500) throw new Bad('Too many tries. Please wait and try again.'); run('INSERT INTO dmsg(deal,w,ev,body,at) VALUES(?,?,?,?,?)', d.id, w, ev, text, now()); run('UPDATE deal SET touched=? WHERE id=?', now(), d.id); };
  const news = (d, w) => q('SELECT count(*) n FROM dmsg WHERE deal=? AND w<>? AND id>?', d.id, w, w === 'o' ? d.os : d.bs).n;
  const view = (d, w) => { const m = all('SELECT id,w,ev,body,at FROM dmsg WHERE deal=? ORDER BY id', d.id); if (m.length) run(`UPDATE deal SET ${w === 'o' ? 'os' : 'bs'}=? WHERE id=?`, m[m.length - 1].id, d.id); const p = other(d, w);
    return { id: d.id, tag: d.tag, title: d.title, type: d.type, state: d.state, can: can(d, w), peer: name(p), rating: rating(p), messages: m.map(x => ({ me: x.w === w, ev: x.ev, body: x.body, at: x.at })) }; };
  const fresh = (id, a) => { const [d, w] = own(a, id); return view(d, w); };
  // One voice per writer: only the newest review that each member wrote about someone counts.
  const LAST = 'FROM review WHERE id IN (SELECT max(id) FROM review WHERE about=? AND hidden=0 GROUP BY writer)';
  const rating = a => { const r = q('SELECT count(*) n, avg(stars) s ' + LAST, a); return { n: r.n, s: r.n ? Math.round(r.s * 10) / 10 : 0 }; };
  return {
    rating, reviews: a => all('SELECT stars,body,at ' + LAST + ' ORDER BY id DESC LIMIT 10', a).map(r => ({ ...r })),
    R: {
      'GET orders': req => { const a = me(req); return { items: all('SELECT * FROM deal WHERE o=? OR b=? ORDER BY touched DESC LIMIT 200', a, a).map(d => { const w = d.o === a ? 'o' : 'b'; return { id: d.id, title: d.title, state: d.state, peer: name(other(d, w)), fresh: news(d, w) }; }) }; },
      'GET unread': req => { const a = me(req); return { n: all('SELECT * FROM deal WHERE (o=? OR b=?) AND touched>?', a, a, now() - 90 * 86400).filter(d => news(d, d.o === a ? 'o' : 'b')).length }; },
      'POST watch-code': async req => { const a = me(req); await body(req); limit('wc' + a, 20, 3600); if (codes.size > 5000) throw new Bad('Too many tries. Please wait and try again.', 429); const c = C.randomBytes(16).toString('hex'); codes.set(c, { a, t: now() + 600 }); return { url: 'https://t.me/' + BOT + '?start=n_' + c }; },
      'POST watch-take': async (req, ip) => { limit('wt' + ip, 120, 60); const c = s((await body(req)).code, 40), v = codes.get(c); codes.delete(c); if (!v || v.t < now()) return { key: null }; const key = C.randomBytes(32).toString('hex'); run('INSERT INTO watch VALUES(?,?,?)', hash(key), v.a, now());
        run('DELETE FROM watch WHERE a=? AND rowid NOT IN (SELECT rowid FROM watch WHERE a=? ORDER BY rowid DESC LIMIT 3)', v.a, v.a); return { key }; },
      'POST watch': async (req, ip) => { limit('wa' + ip, 200, 60); const k = (await body(req)).keys; if (!Array.isArray(k) || k.length > 200) throw new Bad('Bad request'); const w = k.map(x => q('SELECT a FROM watch JOIN member USING(a) WHERE k=? AND blocked=0', hash(String(x)))); return { last: w.map(r => r ? unseen(r.a) : null), won: w.map(r => r ? won(r.a) : 0) }; },
      'POST watch-off': async (req, ip) => { limit('wt' + ip, 120, 60); run('DELETE FROM watch WHERE k=?', hash(String((await body(req)).key))); return {}; },
      'POST order': async req => { const a = me(req), d = await body(req); return fresh(d.id, a); },
      'POST order-new': async req => {
        const a = me(req), d = await body(req), text = s(d.text, 2000), x = find(s(d.tag, 12)); if (!x) throw new Bad('This page does not exist.', 404); if (x.a === a) throw new Bad('You cannot order your own listing.'); if (!text) throw new Bad('Write a message.');
        if (q("SELECT 1 FROM deal WHERE tag=? AND b=? AND state IN ('new','work','fin')", x.tag, a)) throw new Bad('You already have an open order here.', 409); limit('on' + a, 20, 86400);
        const id = Number(run('INSERT INTO deal(tag,title,type,o,b,touched) VALUES(?,?,?,?,?,?)', x.tag, JSON.parse(x.d).title, x.type, x.a, a, now()).lastInsertRowid); say({ id }, 'b', text); return fresh(id, a); },
      'POST order-say': async req => { const a = me(req), b = await body(req), [d, w] = own(a, b.id), text = s(b.text, 2000); limit('os' + a, 120, 3600); if (!text) throw new Bad('Write a message.'); if (!OPEN.includes(d.state)) throw new Bad('This order is closed.'); say(d, w, text); return fresh(d.id, a); },
      'POST order-do': async req => {
        const a = me(req), b = await body(req), [d, w] = own(a, b.id); limit('od' + a, 60, 3600);
        const to = { accept: 'work', decline: 'off', finish: 'fin', confirm: 'done', cancel: 'off' }; if (!Object.hasOwn(to, b.act) || b.from !== d.state || !can(d, w).includes(b.act)) throw new Bad('The order has changed. Open it again.', 409);
        run('UPDATE deal SET state=?, acc=? WHERE id=?', to[b.act], d.acc || (b.act === 'accept' ? 1 : 0), d.id); say(d, w, '', to[b.act]); return fresh(d.id, a); },
      'POST order-rate': async req => { const a = me(req), b = await body(req), [d, w] = own(a, b.id); limit('od' + a, 60, 3600); if (![1, 2, 3, 4, 5].includes(b.stars) || !can(d, w).includes('rate')) throw new Bad('The order has changed. Open it again.', 409); run('INSERT INTO review(deal,writer,about,stars,body,at) VALUES(?,?,?,?,?,?)', d.id, a, other(d, w), b.stars, line(b.text, 300), now()); return fresh(d.id, a); },
    },
    admin: () => all('SELECT id,stars,body,hidden,writer FROM review ORDER BY id DESC LIMIT 200').map(r => ({ key: String(r.id), name: r.stars + ' of 5. ' + (r.body || '(no text)'), hidden: !!r.hidden, a: r.writer })),
    hide: (k, h) => run('UPDATE review SET hidden=? WHERE id=?', h, Number(k) || 0),
  };
};
