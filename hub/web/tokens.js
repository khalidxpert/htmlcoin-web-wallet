'use strict';
// Counts holders and transfers of the listed HRC20 tokens from the node's own event index.
const { DatabaseSync } = require('node:sqlite'), path = require('node:path');
const TRANSFER = 'ddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef', STEP = 5000, ZERO = '0'.repeat(40);
module.exports = ({ rpc, tokens, state, log }) => {
  const db = new DatabaseSync(path.join(process.env.DATA_DIR || '/data', 'tokens.db'));
  db.exec(`PRAGMA journal_mode=WAL; PRAGMA temp_store=MEMORY;
    CREATE TABLE IF NOT EXISTS tok(c TEXT PRIMARY KEY, next INTEGER NOT NULL DEFAULT 0, transfers INTEGER NOT NULL DEFAULT 0, supply TEXT);
    CREATE TABLE IF NOT EXISTS bal(c TEXT, a TEXT, v TEXT NOT NULL, PRIMARY KEY(c,a)) WITHOUT ROWID;
    CREATE TABLE IF NOT EXISTS contract(id INTEGER PRIMARY KEY AUTOINCREMENT, c TEXT UNIQUE NOT NULL, name TEXT, symbol TEXT, dec INTEGER);
    CREATE TABLE IF NOT EXISTS held(a BLOB, id INTEGER, PRIMARY KEY(a,id)) WITHOUT ROWID;
    CREATE TABLE IF NOT EXISTS pos(one INTEGER PRIMARY KEY CHECK(one=1), next INTEGER NOT NULL);
    INSERT OR IGNORE INTO pos VALUES(1,0);
    CREATE TABLE IF NOT EXISTS todo(c TEXT, a TEXT, PRIMARY KEY(c,a)) WITHOUT ROWID;`);
  try { db.exec('ALTER TABLE contract ADD COLUMN supply TEXT'); } catch { /* already there */ }
  db.exec('CREATE INDEX IF NOT EXISTS held_id ON held(id)');
  for (const t of tokens) db.prepare('INSERT OR IGNORE INTO tok(c) VALUES(?)').run(t[2]);
  const row = c => db.prepare('SELECT * FROM tok WHERE c=?').get(c), left = c => db.prepare('SELECT count(*) n FROM todo WHERE c=?').get(c).n;
  const call = async (c, data) => { const r = (await rpc('callcontract', [c, data])).executionResult; return r.excepted === 'None' && /^[0-9a-f]{64}$/.test(r.output) ? BigInt('0x' + r.output).toString() : null; };
  async function step(c) {
    const s = state(); if (!s.height) return false;
    let supply; try { supply = await call(c, '18160ddd'); } catch (e) { if (e.code === -5) return false; throw e; }   // -5: the contract is not on our copy of the chain yet
    db.prepare('UPDATE tok SET supply=? WHERE c=?').run(supply, c);
    const from = row(c).next, tip = s.state === 'live' ? s.height - 10 : s.height, to = Math.min(tip, from + STEP - 1);
    if (from <= tip) {
      const rs = await rpc('searchlogs', [from, to, { addresses: [c] }, { topics: [TRANSFER] }], 60000), seen = new Set(); let n = 0;
      for (const r of rs) for (const l of r.log || []) if (l.address === c && l.topics.length === 3 && l.topics[0] === TRANSFER) { n++; seen.add(l.topics[1].slice(24)); seen.add(l.topics[2].slice(24)); }
      db.exec('BEGIN'); try { for (const a of seen) if (a !== ZERO) db.prepare('INSERT OR IGNORE INTO todo VALUES(?,?)').run(c, a); db.prepare('UPDATE tok SET next=?, transfers=transfers+? WHERE c=?').run(to + 1, n, c); db.exec('COMMIT'); } catch (e) { db.exec('ROLLBACK'); throw e; }
      return true;
    }
    const q = db.prepare('SELECT a FROM todo WHERE c=? LIMIT 100').all(c);
    for (const { a } of q) { const v = await call(c, '70a08231' + a.padStart(64, '0')); if (v !== null) db.prepare('INSERT INTO bal VALUES(?,?,?) ON CONFLICT(c,a) DO UPDATE SET v=excluded.v').run(c, a, v); db.prepare('DELETE FROM todo WHERE c=? AND a=?').run(c, a); }
    return q.length > 0;
  }
  (async function loop() { let more = false; for (const t of tokens) try { more = await step(t[2]) || more; } catch (e) { log('tokens', String(e.message).slice(0, 120)); } setTimeout(loop, more ? 400 : state().height ? 30000 : 3000).unref(); })();
  // Every HRC20 transfer on the chain is read once, so a wallet can show tokens that nobody listed by hand.
  const listed = new Set(tokens.map(t => t[2])), pos = () => db.prepare('SELECT next FROM pos').get().next; let size = 2000;
  const word = h => { try { const b = Buffer.from(h, 'hex'); if (b.length === 32) return b.toString('utf8'); const n = Number(BigInt('0x' + b.subarray(32, 64).toString('hex'))); return b.subarray(64, 64 + Math.min(n, 200)).toString('utf8'); } catch { return ''; } };
  const clean = (t, n) => t.normalize('NFKC').replace(/[^\p{L}\p{N} $_-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, n);   // no links or hidden characters from unknown tokens
  const read = async (c, d) => { try { const r = (await rpc('callcontract', [c, d])).executionResult; return r.excepted === 'None' ? r.output : ''; } catch (e) { if (typeof e.code === 'number') return ''; throw e; } };
  async function scan() {
    const s = state(); if (!s.height) return false; const from = pos(), tip = s.state === 'live' ? s.height - 10 : s.height;
    if (from > tip) {
      const c = db.prepare('SELECT * FROM contract WHERE dec IS NULL OR supply IS NULL LIMIT 20').all();
      for (const k of c) { const d = await read(k.c, '313ce567'), n = /^[0-9a-f]{64}$/.test(d) ? Number(BigInt('0x' + d)) : 0; const sup = await read(k.c, '18160ddd'); db.prepare('UPDATE contract SET supply=?, name=?, symbol=?, dec=? WHERE id=?').run(/^[0-9a-f]{64}$/.test(sup) ? BigInt('0x' + sup).toString() : '0', clean(word(await read(k.c, '06fdde03')), 30), clean(word(await read(k.c, '95d89b41')), 12), n <= 36 ? n : 0, k.id); }
      return c.length > 0;
    }
    const to = Math.min(tip, from + size - 1), rs = await rpc('searchlogs', [from, to, { addresses: [] }, { topics: [TRANSFER] }], 90000); let n = 0;
    db.exec('BEGIN'); try {
      for (const r of rs) for (const l of r.log || []) if (l.topics.length === 3 && l.topics[0] === TRANSFER && !listed.has(l.address)) {
        n++; db.prepare('INSERT OR IGNORE INTO contract(c) VALUES(?)').run(l.address); const id = db.prepare('SELECT id FROM contract WHERE c=?').get(l.address).id;
        for (const t of [l.topics[1], l.topics[2]]) { const a = t.slice(24); if (a !== ZERO) db.prepare('INSERT OR IGNORE INTO held VALUES(?,?)').run(Buffer.from(a, 'hex'), id); }
      }
      db.prepare('UPDATE pos SET next=?').run(to + 1); db.exec('COMMIT'); } catch (e) { db.exec('ROLLBACK'); throw e; }
    size = rs.length > 3000 ? Math.max(100, size >> 1) : rs.length < 500 ? Math.min(20000, size * 2) : size; return true;
  }
  (async function loop() { let more = false; try { more = await scan(); } catch (e) { size = Math.max(100, size >> 1); log('scan', String(e.message).slice(0, 120)); } setTimeout(loop, more ? 500 : state().height ? 15000 : 3000).unref(); })();
  const held = hash => db.prepare('SELECT symbol,name,c,dec FROM held JOIN contract USING(id) WHERE a=? AND dec IS NOT NULL LIMIT 60').all(Buffer.from(hash, 'hex')).map(r => [r.symbol || r.c.slice(0, 6), r.name || r.c.slice(0, 6), r.c, r.dec]);
  const complete = () => pos() > (state().height || Infinity) - 200 && !db.prepare('SELECT 1 FROM contract WHERE dec IS NULL OR supply IS NULL LIMIT 1').get();
  // Contracts without a name, a symbol or a supply are not real tokens, so they are left out.
  let memo = { t: 0, l: [] }; const others = () => { if (Date.now() - memo.t > 60000) memo = { t: Date.now(), l: db.prepare("SELECT c contract, name, symbol, dec decimals, supply, (SELECT count(*) FROM held WHERE held.id=contract.id) wallets FROM contract WHERE supply IS NOT NULL AND supply<>'0' AND symbol<>'' AND name<>'' ORDER BY wallets DESC, id LIMIT 3000").all().map(r => ({ ...r })) }; return memo.l; };
  const one = c => { const f = tokens.find(t => t[2] === c); if (f) return { symbol: f[0], name: f[1], contract: c }; const r = db.prepare("SELECT c contract, name, symbol, dec decimals, supply FROM contract WHERE c=? AND supply<>'0' AND symbol<>''").get(c); return r ? { ...r } : null; };
  return { held, complete, others, one, first: c => listed.has(c), list: () => { const s = state(); return { state: s.state, tipTime: s.tipTime || 0, tokens: tokens.map(([symbol, name, contract, decimals]) => { const r = row(contract), ready = r.supply !== null && r.next > (s.height || 0) - 200 && !left(contract); return { symbol, name, contract, decimals, supply: r.supply, transfers: ready ? r.transfers : null, holders: ready ? db.prepare("SELECT count(*) n FROM bal WHERE c=? AND v<>'0'").get(contract).n : null }; }) }; } };
};
