'use strict';
// Counts visits per day and country. No address, name or wallet is stored: a visitor is a hash that uses a secret which changes every day.
const { DatabaseSync } = require('node:sqlite'), C = require('node:crypto'), fs = require('node:fs'), path = require('node:path'), net = require('node:net');
const db = new DatabaseSync(path.join(process.env.DATA_DIR || '/data', 'visits.db'));
db.exec(`PRAGMA journal_mode=WAL; PRAGMA temp_store=MEMORY;
CREATE TABLE IF NOT EXISTS day(d TEXT, cc TEXT, src TEXT, people INTEGER NOT NULL DEFAULT 0, views INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(d,cc,src)) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS seen(h BLOB PRIMARY KEY, src TEXT NOT NULL) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS salt(one INTEGER PRIMARY KEY CHECK(one=1), d TEXT NOT NULL, s BLOB NOT NULL);`);
let G = null; try { const b = fs.readFileSync(path.join(__dirname, 'country.bin')), a4 = b.readUInt32BE(0), a6 = b.readUInt32BE(4); G = { b, a4, a6, c4: 8 + a4 * 4, s6: 8 + a4 * 6, c6: 8 + a4 * 6 + a6 * 6 }; } catch {}
const find = (n, at, x) => { let l = 0, r = n - 1, k = -1; while (l <= r) { const m = (l + r) >> 1; if (at(m) <= x) { k = m; l = m + 1; } else r = m - 1; } return k; };
function country(ip) {
  if (!G) return '--'; ip = ip.replace(/^::ffff:/i, ''); const v = net.isIP(ip); if (!v) return '--'; let k, o;
  if (v === 4) { const x = ip.split('.').reduce((a, p) => a * 256 + +p, 0); k = find(G.a4, i => G.b.readUInt32BE(8 + i * 4), x); o = G.c4 + k * 2; }
  else { const [h, t] = ip.split('%')[0].split('::'), f = s => (s ? s.split(':') : []), a = f(h), z = f(t), p = [...a, ...Array(Math.max(0, 8 - a.length - z.length)).fill('0'), ...z]; const x = p.slice(0, 3).reduce((s, q) => s * 65536 + parseInt(q || '0', 16), 0); k = find(G.a6, i => G.b.readUIntBE(G.s6 + i * 6, 6), x); o = G.c6 + k * 2; }
  return k < 0 ? '--' : G.b.toString('latin1', o, o + 2);
}
const offset = 5 * 3600000, today = (back = 0) => new Date(Date.now() + offset - back * 86400000).toISOString().slice(0, 10);   // days follow Pakistan time
function secret(d) { const r = db.prepare('SELECT d,s FROM salt').get(); if (r && r.d === d) return r.s; const s = C.randomBytes(32); db.exec('DELETE FROM seen'); db.prepare('INSERT INTO salt VALUES(1,?,?) ON CONFLICT(one) DO UPDATE SET d=excluded.d, s=excluded.s').run(d, s); return s; }
const BOT = /bot|crawl|spider|slurp|preview|curl|wget|python|headless|monitor|scan|http-client|okhttp|go-http/i;
exports.count = (ip, ua, telegram) => {
  ua = String(ua || ''); if (!ua || BOT.test(ua)) return;
  const d = today(), h = C.createHash('sha256').update(secret(d)).update(ip + '\n' + ua).digest().subarray(0, 16);
  const old = db.prepare('SELECT src FROM seen WHERE h=?').get(h), src = telegram ? 'telegram' : old ? old.src : 'web', cc = country(ip), fresh = !old;
  if (fresh) db.prepare('INSERT INTO seen VALUES(?,?)').run(h, src);
  db.prepare('INSERT INTO day VALUES(?,?,?,?,1) ON CONFLICT(d,cc,src) DO UPDATE SET people=people+excluded.people, views=views+1').run(d, cc, src, fresh ? 1 : 0);
};
exports.report = () => { const sum = (n) => { const o = { days: n, countries: db.prepare('SELECT cc, sum(people) people, sum(views) views, sum(CASE src WHEN \'telegram\' THEN people ELSE 0 END) telegram FROM day WHERE d>=? GROUP BY cc ORDER BY people DESC, views DESC').all(today(n - 1)) }; for (const k of ['people', 'views', 'telegram']) o[k] = o.countries.reduce((a, r) => a + r[k], 0); return o; };
  return { date: today(), ranges: [sum(1), sum(7), sum(30)], days: db.prepare('SELECT d, sum(people) people, sum(views) views FROM day WHERE d>=? GROUP BY d ORDER BY d DESC').all(today(13)) }; };
exports.country = country;
