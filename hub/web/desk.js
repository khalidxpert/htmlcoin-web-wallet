'use strict';
// Support tickets and team news. A visitor needs no account: a random ticket code opens the ticket. Only a hash of the code is stored.
const visits = require('./visits.js');
const { DatabaseSync } = require('node:sqlite'), C = require('node:crypto'), fs = require('node:fs'), path = require('node:path');
const DIR = process.env.DATA_DIR || '/data', PASS = path.join(DIR, 'admin.json');
const db = new DatabaseSync(path.join(DIR, 'hub.db'));
db.exec(`PRAGMA journal_mode=WAL; PRAGMA temp_store=MEMORY; PRAGMA foreign_keys=ON;
CREATE TABLE IF NOT EXISTS tickets(id INTEGER PRIMARY KEY AUTOINCREMENT, code TEXT UNIQUE NOT NULL, topic TEXT NOT NULL, subject TEXT NOT NULL, open INTEGER NOT NULL DEFAULT 1, waiting INTEGER NOT NULL DEFAULT 1, made INTEGER NOT NULL, touched INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS msgs(id INTEGER PRIMARY KEY AUTOINCREMENT, ticket INTEGER NOT NULL REFERENCES tickets(id) ON DELETE CASCADE, team INTEGER NOT NULL, body TEXT NOT NULL, at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS msgs_t ON msgs(ticket);
CREATE TABLE IF NOT EXISTS news(id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, body TEXT NOT NULL, at INTEGER NOT NULL);`);
// Written once. The site shows these lines in the reader's language, because the same lines are in the translation files.
db.exec('CREATE TABLE IF NOT EXISTS once(k TEXT PRIMARY KEY)');
if (db.prepare("INSERT OR IGNORE INTO once VALUES('news1')").run().changes) {
  const add = db.prepare('INSERT INTO news(title,body,at) VALUES(?,?,?)'), at = Math.floor(Date.now() / 1000);
  add.run('What is ready in the HTMLCOIN Hub', ['Wallet: open your old wallet or make a new one, and see your HTML and HRC20 balances.', 'Market: offer services, find jobs and sell items, with orders, private chat and reviews.', 'Digital card and pet profiles with a link and QR code.', 'Lucky Spin: free rounds with other members.', 'Telegram bot: the whole hub as an app, with balances and order alerts.', 'A help book, site search, a white paper and support, in 18 languages.', 'Our node is copying the chain. Sending coins opens after we have tested it.'].join('\n\n'), at - 60);
  add.run('Coming soon: the HTMLCOIN launchpad and DAO', ['We are bringing a launchpad to HTMLCOIN. New HRC20 tokens will start here.', 'Anyone can describe a token: its name, symbol, supply and purpose.', 'The team checks each project before it appears.', 'All tokens go to your wallet. The supply is fixed: nobody can make more, stop transfers or take tokens back.', 'Together with the launchpad we will start a DAO, a decentralised autonomous organisation. The community will decide on HTMLCOIN together.', 'Members make proposals about the future of HTMLCOIN.', 'You vote with your wallet. It is free and no coins move.', 'More HTML gives a vote more weight, with a limit for each wallet.', 'Every vote is signed and public, so anyone can check the result.', 'The opening date will be announced in the news.'].join('\n\n'), at);
}
// 25 December 2026: the chain turned out to be running. Correct the first news and say so.
if (db.prepare("INSERT OR IGNORE INTO once VALUES('news2')").run().changes) {
  db.prepare('UPDATE news SET body=replace(body,?,?)').run('Our node is still copying the chain. Sending coins opens after the chain is running again.', 'Our node is copying the chain. Sending coins opens after we have tested it.');
  db.prepare('INSERT INTO news(title,body,at) VALUES(?,?,?)').run('Good news: the HTMLCOIN chain is running', ['Other nodes kept working. On 25 December 2026 the network passed block 4,357,620, and a new block still arrives about once a minute.', 'We know of only a few nodes that are up to date. The chain needs more independent nodes, miners and stakers.', 'Our node is copying the chain. Sending coins opens after we have tested it.'].join('\n\n'), Math.floor(Date.now() / 1000));
}
const now = () => Math.floor(Date.now() / 1000), hash = c => C.createHash('sha256').update(c).digest('hex');
class Bad extends Error { constructor(m, c = 400) { super(m); this.code = c; } }
const used = new Map(), sess = new Map();
setInterval(() => { const n = now(); for (const [k, v] of used) if (v.t < n) used.delete(k); for (const [k, v] of sess) if (v < n) sess.delete(k); }, 60000).unref();
function limit(k, n, sec) { let u = used.get(k); if (!u || u.t < now()) used.set(k, u = { n: 0, t: now() + sec }); if (++u.n > n) throw new Bad('Too many tries. Please wait and try again.', 429); }
async function body(req) {
  if (!/^application\/json/.test(req.headers['content-type'] || '')) throw new Bad('Bad request');
  const a = []; let n = 0; for await (const c of req) { if ((n += c.length) > 20000) throw new Bad('The message is too long.', 413); a.push(c); }
  try { const j = JSON.parse(Buffer.concat(a).toString('utf8')); if (j && typeof j === 'object') return j; } catch {} throw new Bad('Bad request');
}
const text = (v, max, what) => { v = typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000b-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, '').trim() : ''; if (!v) throw new Bad(what + ' is empty.'); if (v.length > max) throw new Bad(what + ' is too long.'); return v; };
const TOPICS = ['Wallet', 'Node and mining', 'Tokens', 'Other'];
const msgs = id => db.prepare('SELECT team, body, at FROM msgs WHERE ticket=? ORDER BY id').all(id);
const byCode = req => { const c = String(req.headers['x-ticket'] || ''), t = /^[A-Z2-7]{26}$/.test(c) && db.prepare('SELECT * FROM tickets WHERE code=?').get(hash(c)); if (!t) throw new Bad('Ticket not found. Check the code.', 404); return t; };
const view = t => ({ id: t.id, topic: t.topic, subject: t.subject, open: !!t.open, waiting: !!t.waiting, made: t.made, touched: t.touched, messages: msgs(t.id) });
const add = (t, team, b) => { if (db.prepare('SELECT count(*) n FROM msgs WHERE ticket=?').get(t.id).n >= 200) throw new Bad('This ticket is full. Please open a new one.'); db.prepare('INSERT INTO msgs(ticket,team,body,at) VALUES(?,?,?,?)').run(t.id, team, b, now()); db.prepare('UPDATE tickets SET open=1, waiting=?, touched=? WHERE id=?').run(team ? 0 : 1, now(), t.id); };
const B32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567', newCode = () => [...C.randomBytes(26)].map(b => B32[b & 31]).join('');
const admin = req => { const k = hash(String(req.headers['x-admin'] || '')); if (!((sess.get(k) || 0) > now())) throw new Bad('Please sign in.', 401); };
const checkPass = p => new Promise(ok => { let a; try { a = JSON.parse(fs.readFileSync(PASS, 'utf8')); } catch { return ok(null); } C.scrypt(String(p), Buffer.from(a.salt, 'hex'), 32, (e, k) => ok(!e && C.timingSafeEqual(k, Buffer.from(a.key, 'hex')))); });
const R = {
  'GET news': () => ({ news: db.prepare('SELECT * FROM news ORDER BY id DESC LIMIT 50').all() }),
  'POST open': async (req, ip) => { const b = await body(req), subject = text(b.subject, 120, 'Subject'), msg = text(b.text, 4000, 'Message'), topic = TOPICS.includes(b.topic) ? b.topic : 'Other';
    limit('o' + ip, 5, 3600); limit('all', 300, 3600); const code = newCode(), n = now(), id = db.prepare('INSERT INTO tickets(code,topic,subject,made,touched) VALUES(?,?,?,?,?)').run(hash(code), topic, subject, n, n).lastInsertRowid; add({ id }, 0, msg); return { code, id: Number(id) }; },
  'GET ticket': (req, ip) => { limit('g' + ip, 240, 60); return view(byCode(req)); },
  'POST reply': async (req, ip) => { const b = await body(req); limit('r' + ip, 30, 3600); const t = byCode(req); add(t, 0, text(b.text, 4000, 'Message')); return view(byCode(req)); },
  'POST login': async (req, ip) => { const b = await body(req); limit('l' + ip, 8, 900); limit('lall', 60, 900); const ok = await checkPass(b.password); if (ok === null) throw new Bad('No team password has been set on the server yet.', 403); if (!ok) throw new Bad('Wrong password.', 403); const k = C.randomBytes(32).toString('hex'); sess.set(hash(k), now() + 43200); return { key: k }; },
  'POST logout': req => { sess.delete(hash(String(req.headers['x-admin'] || ''))); return {}; },
  'GET admin': req => { admin(req); return { tickets: db.prepare('SELECT id,topic,subject,open,waiting,made,touched FROM tickets ORDER BY open DESC, waiting DESC, touched DESC LIMIT 300').all(), news: R['GET news']().news }; },
  'GET admin-visits': req => { admin(req); return visits.report(); },
  'POST admin-ticket': async req => { admin(req); const b = await body(req), t = db.prepare('SELECT * FROM tickets WHERE id=?').get(Number(b.id) || 0); if (!t) throw new Bad('Ticket not found.', 404); if (b.text) add(t, 1, text(b.text, 4000, 'Reply')); if (b.close) db.prepare('UPDATE tickets SET open=0, waiting=0 WHERE id=?').run(t.id); if (b.remove) { db.prepare('DELETE FROM tickets WHERE id=?').run(t.id); return {}; } return view(db.prepare('SELECT * FROM tickets WHERE id=?').get(t.id)); },
  'POST admin-news': async req => { admin(req); const b = await body(req); if (b.remove) db.prepare('DELETE FROM news WHERE id=?').run(Number(b.remove) || 0); else db.prepare('INSERT INTO news(title,body,at) VALUES(?,?,?)').run(text(b.title, 120, 'Title'), text(b.text, 4000, 'Text'), now()); return R['GET news'](); },
};
module.exports = async (req, p, ip) => { const k = req.method + ' ' + p.replace('/api/desk/', ''), f = Object.hasOwn(R, k) && R[k]; if (!f || !p.startsWith('/api/desk/')) return [404, { error: 'Not found' }];
  try { return [200, await f(req, ip)]; } catch (e) { if (e instanceof Bad) return [e.code, { error: e.message }]; throw e; } };
Object.assign(module.exports, { Bad, limit, admin });
