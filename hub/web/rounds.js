'use strict';
// Lucky Spin: free rounds for signed-in members. No coins are taken or paid.
// The seed is fixed and its hash is public before anyone joins, so each result can be checked in the browser.
const C = require('node:crypto');
module.exports = ({ db, q, all, run, now, me, body, Bad, limit }) => {
  db.exec(`CREATE TABLE IF NOT EXISTS round(id INTEGER PRIMARY KEY AUTOINCREMENT, seed TEXT NOT NULL, ends INTEGER NOT NULL DEFAULT 0, drawn INTEGER NOT NULL DEFAULT 0, win INTEGER NOT NULL DEFAULT -1, winner TEXT NOT NULL DEFAULT '');
    CREATE TABLE IF NOT EXISTS seat(round INTEGER NOT NULL, n INTEGER NOT NULL, a TEXT NOT NULL, PRIMARY KEY(round,n), UNIQUE(round,a)); CREATE INDEX IF NOT EXISTS round_w ON round(winner);`);
  const MAX = 10, WAIT = Number(process.env.SPIN_WAIT) || 600, sha = x => C.createHash('sha256').update(x).digest('hex');
  const open = () => { let r = q('SELECT * FROM round WHERE drawn=0 ORDER BY id DESC LIMIT 1'); if (!r) { run('INSERT INTO round(seed) VALUES(?)', C.randomBytes(32).toString('hex')); r = q('SELECT * FROM round WHERE drawn=0 ORDER BY id DESC LIMIT 1'); } return r; };
  const seats = id => all('SELECT a FROM seat WHERE round=? ORDER BY n', id).map(x => x.a);
  const pick = (seed, list) => Number(BigInt('0x' + sha(seed + ':' + list.join(','))) % BigInt(list.length));
  function draw() { const r = open(), l = seats(r.id); if (l.length < 2 || (l.length < MAX && !(r.ends && r.ends <= now()))) return; const w = pick(r.seed, l); run('UPDATE round SET drawn=?, win=?, winner=? WHERE id=?', now(), w, l[w], r.id); open(); }
  open(); setInterval(draw, 1000).unref();
  const done = r => ({ id: r.id, seed: r.seed, lock: sha(r.seed), players: seats(r.id), win: r.win, drawn: r.drawn });
  const state = () => { const r = open(); return { now: now(), max: MAX, wait: WAIT, round: { id: r.id, lock: sha(r.seed), players: seats(r.id), ends: r.ends }, past: all('SELECT * FROM round WHERE drawn>0 ORDER BY id DESC LIMIT 10').map(done) }; };
  return {
    R: {
      'GET spin': () => state(),
      'POST spin-join': async (req, ip) => { const a = me(req); await body(req); limit('sj' + a, 30, 3600); limit('si' + ip, 60, 3600); draw(); const r = open(), l = seats(r.id); if (!l.includes(a)) { run('INSERT INTO seat VALUES(?,?,?)', r.id, l.length, a); if (l.length === 1) run('UPDATE round SET ends=? WHERE id=?', now() + WAIT, r.id); draw(); } return state(); },
    },
    won: a => { const r = q("SELECT id FROM round WHERE winner=? AND drawn>? ORDER BY id DESC LIMIT 1", a, now() - 86400); return r ? r.id : 0; },
  };
};
