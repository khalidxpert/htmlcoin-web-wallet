'use strict';
// Counts holders and transfers of the listed HRC20 tokens from the node's own event index.
const { DatabaseSync } = require('node:sqlite'), path = require('node:path');
const TRANSFER = 'ddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef', STEP = 5000, ZERO = '0'.repeat(40);
module.exports = ({ rpc, tokens, state, log }) => {
  const db = new DatabaseSync(path.join(process.env.DATA_DIR || '/data', 'tokens.db'));
  db.exec(`PRAGMA journal_mode=WAL; PRAGMA temp_store=MEMORY;
    CREATE TABLE IF NOT EXISTS tok(c TEXT PRIMARY KEY, next INTEGER NOT NULL DEFAULT 0, transfers INTEGER NOT NULL DEFAULT 0, supply TEXT);
    CREATE TABLE IF NOT EXISTS bal(c TEXT, a TEXT, v TEXT NOT NULL, PRIMARY KEY(c,a)) WITHOUT ROWID;
    CREATE TABLE IF NOT EXISTS todo(c TEXT, a TEXT, PRIMARY KEY(c,a)) WITHOUT ROWID;`);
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
  return () => { const s = state(); return { state: s.state, tipTime: s.tipTime || 0, tokens: tokens.map(([symbol, name, contract, decimals]) => { const r = row(contract), ready = r.supply !== null && r.next > (s.height || 0) - 200 && !left(contract); return { symbol, name, contract, decimals, supply: r.supply, transfers: ready ? r.transfers : null, holders: ready ? db.prepare("SELECT count(*) n FROM bal WHERE c=? AND v<>'0'").get(contract).n : null }; }) }; };
};
