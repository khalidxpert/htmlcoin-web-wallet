'use strict';
// Sign-in with an HTMLCOIN wallet, digital cards and pets. The server sees an address and a signature, never a key.
const { DatabaseSync } = require('node:sqlite'), C = require('node:crypto'), fs = require('node:fs'), path = require('node:path');
module.exports = ({ rpc, Bad, limit, admin, chain, hub }) => {
  const DIR = process.env.DATA_DIR || '/data', IMG = path.join(DIR, 'img'), db = new DatabaseSync(path.join(DIR, 'members.db')); fs.mkdirSync(IMG, { recursive: true, mode: 0o700 });
  db.exec(`PRAGMA journal_mode=WAL; PRAGMA temp_store=MEMORY; PRAGMA foreign_keys=ON;
    CREATE TABLE IF NOT EXISTS member(a TEXT PRIMARY KEY, made INTEGER NOT NULL, blocked INTEGER NOT NULL DEFAULT 0);
    CREATE TABLE IF NOT EXISTS sess(k TEXT PRIMARY KEY, a TEXT NOT NULL, ends INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS card(slug TEXT PRIMARY KEY, a TEXT UNIQUE NOT NULL, d TEXT NOT NULL, img TEXT, hidden INTEGER NOT NULL DEFAULT 0, touched INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS pet(id INTEGER PRIMARY KEY AUTOINCREMENT, tag TEXT UNIQUE NOT NULL, a TEXT NOT NULL, d TEXT NOT NULL, img TEXT, lost INTEGER NOT NULL DEFAULT 0, hidden INTEGER NOT NULL DEFAULT 0, touched INTEGER NOT NULL);
    CREATE INDEX IF NOT EXISTS pet_a ON pet(a);
    CREATE TABLE IF NOT EXISTS rec(id INTEGER PRIMARY KEY AUTOINCREMENT, pet INTEGER NOT NULL REFERENCES pet(id) ON DELETE CASCADE, kind TEXT NOT NULL, title TEXT NOT NULL, d TEXT NOT NULL, due TEXT NOT NULL);`);
  db.exec(`CREATE TABLE IF NOT EXISTS listing(id INTEGER PRIMARY KEY AUTOINCREMENT, tag TEXT UNIQUE NOT NULL, a TEXT NOT NULL, type TEXT NOT NULL, d TEXT NOT NULL, img TEXT, hidden INTEGER NOT NULL DEFAULT 0, touched INTEGER NOT NULL); CREATE INDEX IF NOT EXISTS listing_a ON listing(a);`);
  const now = () => Math.floor(Date.now() / 1000), hash = c => C.createHash('sha256').update(c).digest('hex'), q = (s, ...a) => db.prepare(s).get(...a), all = (s, ...a) => db.prepare(s).all(...a), run = (s, ...a) => db.prepare(s).run(...a);
  const codes = new Map(); setInterval(() => { const n = now(); for (const [k, v] of codes) if (v.t < n) codes.delete(k); run('DELETE FROM sess WHERE ends<?', n); }, 60000).unref();
  async function body(req) {
    if (!/^application\/json/.test(req.headers['content-type'] || '')) throw new Bad('Bad request');
    const a = []; let n = 0; for await (const c of req) { if ((n += c.length) > 420000) throw new Bad('This photo cannot be used. Choose a JPG or PNG picture.', 413); a.push(c); }
    try { const j = JSON.parse(Buffer.concat(a).toString('utf8')); if (j && typeof j === 'object') return j; } catch {} throw new Bad('Bad request');
  }
  const s = (v, n) => (typeof v === 'string' ? v : '').replace(/[\u0000-\u0008\u000b-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, '').trim().slice(0, n), line = (v, n) => s(v, n).replace(/\s+/g, ' ');
  const date = v => { v = s(v, 10); return /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)) ? v : ''; }, phone = v => s(v, 30).replace(/[^0-9+ ()-]/g, '');
  const web = v => { v = s(v, 200); if (!v) return ''; if (!/^https?:\/\//i.test(v)) { if (/^[a-z][a-z0-9+.-]*:/i.test(v) && !/^[\w.-]+\.[a-z]{2,}:\d+/i.test(v)) return ''; v = 'https://' + v; } try { const u = new URL(v); return /^https?:$/.test(u.protocol) && u.hostname.includes('.') && !u.username ? u.href : ''; } catch { return ''; } };
  const NET = { telegram: ['t.me', 'https://t.me/'], x: ['x.com|twitter.com', 'https://x.com/'], facebook: ['facebook.com|fb.com', 'https://facebook.com/'], instagram: ['instagram.com', 'https://instagram.com/'], linkedin: ['linkedin.com', 'https://linkedin.com/in/'], youtube: ['youtube.com|youtu.be', 'https://youtube.com/@'] };
  const social = (net, v) => { v = s(v, 200); if (!v) return ''; if (/[/:]/.test(v)) { const u = web(v); return u && new RegExp('(^|\\.)(' + NET[net][0].replaceAll('.', '\\.') + ')$').test(new URL(u).hostname) ? u : ''; } v = v.replace(/^@/, ''); return /^[A-Za-z0-9._-]{1,60}$/.test(v) ? NET[net][1] + v : ''; };
  // Keeps only the parts of a JPEG that hold the picture, so a location or camera note is never stored.
  function photo(b64) {
    const no = () => { throw new Bad('This photo cannot be used. Choose a JPG or PNG picture.'); }, b = Buffer.from(typeof b64 === 'string' ? b64 : '', 'base64');
    if (b.length < 200 || b.length > 300000 || b.readUInt16BE(0) !== 0xffd8) no();
    const out = [b.subarray(0, 2)]; let i = 2, size = false;
    for (;;) { if (i + 4 > b.length || b[i] !== 0xff) no(); const m = b[i + 1], n = b.readUInt16BE(i + 2); if (n < 2 || i + 2 + n > b.length) no();
      if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) { const h = b.readUInt16BE(i + 5), w = b.readUInt16BE(i + 7); if (!w || !h || w > 1200 || h > 1200) no(); size = true; }
      if (m === 0xda) { const e = b.lastIndexOf(Buffer.from([0xff, 0xd9])); if (!size || e < i) no(); out.push(b.subarray(i, e + 2)); break; }
      if (!((m >= 0xe1 && m <= 0xef) || m === 0xfe)) out.push(b.subarray(i, i + 2 + n)); i += 2 + n; }
    const name = C.randomBytes(16).toString('hex'); fs.writeFileSync(path.join(IMG, name + '.jpg'), Buffer.concat(out), { mode: 0o600 }); return name;
  }
  const drop = n => { if (n) try { fs.unlinkSync(path.join(IMG, n + '.jpg')); } catch {} };
  // d.photo: a new picture, null to remove it, or missing to keep the old one
  const picture = (d, old) => d.photo === undefined ? old : d.photo === null ? null : photo(d.photo);
  function me(req) { const r = q('SELECT s.a FROM sess s JOIN member m ON m.a=s.a WHERE s.k=? AND s.ends>? AND m.blocked=0', hash(String(req.headers['x-member'] || '')), now()); if (!r) throw new Bad('Please sign in again.', 401); return r.a; }
  const text = (host, a, code) => `HTMLCOIN sign-in\nSite: ${host}\nAddress: ${a}\nCode: ${code}\nThis does not move any coins.`;
  const cardOut = c => c && { slug: c.slug, ...JSON.parse(c.d), photo: c.img ? '/media/' + c.img + '.jpg' : '' };
  const petOut = p => ({ id: p.id, tag: p.tag, lost: !!p.lost, ...JSON.parse(p.d), photo: p.img ? '/media/' + p.img + '.jpg' : '' });
  const petPublic = p => { const o = petOut(p); delete o.id; if (!o.showPhone) o.phone = ''; delete o.showPhone; return o; };
  const DAYS = 60 * 86400, CATS = ['Design', 'Programming', 'Writing', 'Translation', 'Marketing', 'Electronics', 'Home and garden', 'Clothes', 'Other'], OK = 'a NOT IN (SELECT a FROM member WHERE blocked=1) AND ', live = OK + 'hidden=0 AND touched>';
  const listOut = x => ({ tag: x.tag, type: x.type, ...JSON.parse(x.d), photo: x.img ? '/media/' + x.img + '.jpg' : '', until: x.touched + DAYS });
  // Contact details leave this function only for the owner or a signed-in member.
  const listPublic = x => { const { telegram, email, phone: ph, ...o } = listOut(x), c = q('SELECT slug FROM card WHERE a=? AND hidden=0', x.a); return { ...o, seller: c ? c.slug : '', rating: O.rating(x.a) }; };
  const find = tag => q('SELECT * FROM listing WHERE tag=? AND ' + live + '?', tag, now() - DAYS);
  const nameOf = a => { const c = q('SELECT d FROM card WHERE hidden=0 AND a=?', a); return c ? JSON.parse(c.d).name : a.slice(0, 6) + '…' + a.slice(-4); };
  const K = require('./launch.js')({ db, q, all, run, now, me, body, Bad, limit, s, line, web, social, picture, drop, rpc, chain, name: nameOf, OK });
  // The launchpad and the DAO stay closed until the team opens them on the admin page.
  const isOpen = k => { const r = q('SELECT v FROM setting WHERE k=?', 'open_' + k); return !!r && r.v === '1'; }, gate = (k, set) => Object.fromEntries(Object.entries(set).map(([n, f]) => [n, async (req, ip) => { if (isOpen(k)) return f(req, ip); if (n.startsWith('GET ')) return { soon: true, items: [], mine: [] }; throw new Bad('Coming soon', 403); }]));
  const Y = require('./pay.js')({ q, body, Bad, limit, s, rpc, chain, isOpen, coins: K.coins });
  const Z = require('./list.js')({ db, q, all, run, now, me, body, Bad, limit, s, line, web, social, picture, drop, rpc, chain, coins: K.coins, rate: Y.rate, plain: Y.plain, payTo: Y.payTo, hub });
  const V = require('./dao.js')({ db, q, all, run, now, me, body, Bad, limit, s, line, rpc, chain });
  const G = require('./rounds.js')({ db, q, all, run, now, me, body, Bad, limit });
  const O = require('./orders.js')({ db, q, all, run, now, me, body, Bad, limit, s, line, find, won: a => G.won(a), name: nameOf });
  const RES = new Set(['admin', 'api', 'app', 'support', 'help', 'htmlcoin', 'althash', 'team', 'official', 'wallet', 'news', 'staff', 'amando', 'security']);
  const R = {
    ...O.R,
    ...G.R,
    ...gate('dao', V.R),
    ...gate('launch', K.R),
    ...Y.R,
    ...gate('list', Z.R),
    'GET code': (req, ip) => { limit('mc' + ip, 40, 600); const code = C.randomBytes(16).toString('hex'); if (codes.size > 5000) throw new Bad('Too many tries. Please wait and try again.', 429); codes.set(code, { t: now() + 300 }); return { code }; },
    'POST login': async (req, ip) => {
      const d = await body(req), a = s(d.address, 40), code = s(d.code, 40), sig = s(d.signature, 100); limit('ml' + ip, 20, 600);
      const c = codes.get(code); codes.delete(code); if (!c || c.t < now() || !/^H[1-9A-HJ-NP-Za-km-z]{25,34}$/.test(a) || !/^[A-Za-z0-9+/]{87}=$/.test(sig)) throw new Bad('Please sign in again.', 401);
      let ok = false; try { ok = await rpc('verifymessage', [a, sig, text(String(req.headers.host || ''), a, code)]) === true; } catch (e) { if (typeof e.code !== 'number') throw new Bad('The node is busy or offline. Try again soon.', 503); }
      if (!ok) throw new Bad('Please sign in again.', 401);
      if (!q('SELECT 1 FROM member WHERE a=?', a)) { limit('mn' + ip, 10, 86400); run('INSERT INTO member(a,made) VALUES(?,?)', a, now()); }
      if (q('SELECT blocked FROM member WHERE a=?', a).blocked) throw new Bad('The team has closed this account. Ask support.', 403);
      const key = C.randomBytes(32).toString('hex'); run('INSERT INTO sess VALUES(?,?,?)', hash(key), a, now() + 30 * 86400); return { key, address: a };
    },
    'POST logout': req => { run('DELETE FROM sess WHERE k=?', hash(String(req.headers['x-member'] || ''))); return {}; },
    'GET card': req => ({ card: cardOut(q('SELECT * FROM card WHERE a=?', me(req))) || null }),
    'POST card': async (req) => {
      const a = me(req), d = await body(req), old = q('SELECT * FROM card WHERE a=?', a); limit('mw' + a, 60, 600);
      if (d.remove) { if (old) { run('DELETE FROM card WHERE a=?', a); drop(old.img); } return { card: null }; }
      const slug = s(d.slug, 41).toLowerCase(); if (!/^[a-z0-9][a-z0-9-]{1,38}[a-z0-9]$/.test(slug)) throw new Bad('Use 3 to 40 small letters, numbers or dashes.');
      const taken = q('SELECT a FROM card WHERE slug=?', slug); if (RES.has(slug) || (taken && taken.a !== a)) throw new Bad('This link is already taken.', 409);
      const o = { name: line(d.name, 80), role: line(d.role, 80), company: line(d.company, 80), bio: s(d.bio, 600), phone: phone(d.phone), email: /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(s(d.email, 120)) ? s(d.email, 120) : '', web: web(d.web), city: line(d.city, 60), color: /^[0-5]$/.test(String(d.color)) ? +d.color : 0, address: d.showAddress ? a : '' };
      if (!o.name) throw new Bad('Write a name.'); for (const k in NET) o[k] = social(k, d[k]);
      const img = picture(d, old ? old.img : null);
      run('INSERT INTO card(slug,a,d,img,touched) VALUES(?,?,?,?,?) ON CONFLICT(a) DO UPDATE SET slug=excluded.slug, d=excluded.d, img=excluded.img, touched=excluded.touched', slug, a, JSON.stringify(o), img, now()); if (old && old.img !== img) drop(old.img);
      return { card: cardOut(q('SELECT * FROM card WHERE a=?', a)) };
    },
    'GET pets': req => ({ pets: all('SELECT * FROM pet WHERE a=? ORDER BY id', me(req)).map(p => ({ ...petOut(p), records: all("SELECT id,kind,title,d date,due FROM rec WHERE pet=? ORDER BY max(d,due) DESC, id DESC", p.id) })) }),
    'POST pet': async (req) => {
      const a = me(req), d = await body(req), old = d.id ? q('SELECT * FROM pet WHERE id=? AND a=?', Number(d.id) || 0, a) : null; limit('mw' + a, 60, 600);
      if (d.id && !old) throw new Bad('This page does not exist.', 404);
      if (d.remove) { run('DELETE FROM pet WHERE id=?', old.id); drop(old.img); return {}; }
      if (!old && q('SELECT count(*) n FROM pet WHERE a=?', a).n >= 5) throw new Bad('You can add up to 5 pets.');
      const o = { name: line(d.name, 60), kind: ['Dog', 'Cat', 'Bird', 'Rabbit', 'Horse', 'Other'].includes(d.kind) ? d.kind : 'Other', breed: line(d.breed, 60), born: date(d.born), city: line(d.city, 60), bio: s(d.bio, 600), phone: phone(d.phone), showPhone: !!d.showPhone };
      if (!o.name) throw new Bad('Write a name.'); const img = picture(d, old ? old.img : null), lost = d.lost ? 1 : 0;
      if (old) { run('UPDATE pet SET d=?, img=?, lost=?, touched=? WHERE id=?', JSON.stringify(o), img, lost, now(), old.id); if (old.img !== img) drop(old.img); }
      else run('INSERT INTO pet(tag,a,d,img,lost,touched) VALUES(?,?,?,?,?,?)', C.randomBytes(5).toString('hex'), a, JSON.stringify(o), img, lost, now());
      return {};
    },
    'POST record': async (req) => {
      const a = me(req), d = await body(req), p = q('SELECT id FROM pet WHERE id=? AND a=?', Number(d.pet) || 0, a); limit('mw' + a, 60, 600); if (!p) throw new Bad('This page does not exist.', 404);
      if (d.remove) { run('DELETE FROM rec WHERE id=? AND pet=?', Number(d.remove) || 0, p.id); return {}; }
      const title = line(d.title, 120), day = date(d.date), due = date(d.due); if (!title || !(day || due)) throw new Bad('Write the details and a date.');
      if (q('SELECT count(*) n FROM rec WHERE pet=?', p.id).n >= 100) throw new Bad('Too many tries. Please wait and try again.');
      run('INSERT INTO rec(pet,kind,title,d,due) VALUES(?,?,?,?,?)', p.id, ['Vaccination', 'Vet visit', 'Medicine', 'Other'].includes(d.kind) ? d.kind : 'Other', title, day, due); return {};
    },
    'GET market': () => ({ items: all('SELECT * FROM listing WHERE ' + live + '? ORDER BY touched DESC LIMIT 300', now() - DAYS).map(x => { const o = listPublic(x); return { ...o, about: o.about.slice(0, 140) }; }) }),
    'GET listings': req => ({ items: all('SELECT * FROM listing WHERE a=? ORDER BY id DESC', me(req)).map(x => ({ id: x.id, ...listOut(x) })) }),
    'POST contact': async (req) => { const a = me(req), d = await body(req); limit('ct' + a, 40, 3600); const x = q('SELECT * FROM listing WHERE tag=? AND ' + live + '?', s(d.tag, 12), now() - DAYS); if (!x) throw new Bad('This page does not exist.', 404); const o = listOut(x); return { telegram: o.telegram, email: o.email, phone: o.phone }; },
    'POST listing': async (req) => {
      const a = me(req), d = await body(req), old = d.id ? q('SELECT * FROM listing WHERE id=? AND a=?', Number(d.id) || 0, a) : null; limit('mw' + a, 60, 600);
      if (d.id && !old) throw new Bad('This page does not exist.', 404);
      if (d.remove) { run('DELETE FROM listing WHERE id=?', old.id); drop(old.img); return {}; }
      if (!old && q('SELECT count(*) n FROM listing WHERE a=?', a).n >= 10) throw new Bad('You can add up to 10 listings.');
      const o = { title: line(d.title, 90), about: s(d.about, 1500), price: line(d.price, 40), cat: CATS.includes(d.cat) ? d.cat : 'Other', city: line(d.city, 60), telegram: social('telegram', d.telegram), email: /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(s(d.email, 120)) ? s(d.email, 120) : '', phone: phone(d.phone) }, type = ['service', 'job', 'sale'].includes(d.type) ? d.type : 'service';
      if (!o.title || !o.about) throw new Bad('Write a title and a description.'); if (!o.telegram && !o.email && !/\d{5}/.test(o.phone.replace(/\D/g, ''))) throw new Bad('Write at least one way to contact you.');
      const img = picture(d, old ? old.img : null);
      if (old) { run('UPDATE listing SET type=?, d=?, img=?, touched=? WHERE id=?', type, JSON.stringify(o), img, now(), old.id); if (old.img !== img) drop(old.img); }
      else { limit('nl' + a, 15, 86400); run('INSERT INTO listing(tag,a,type,d,img,touched) VALUES(?,?,?,?,?,?)', C.randomBytes(5).toString('hex'), a, type, JSON.stringify(o), img, now()); }
      return {};
    },
    'GET lost': () => ({ pets: all('SELECT * FROM pet WHERE ' + OK + 'lost=1 AND hidden=0 ORDER BY touched DESC LIMIT 60').map(petPublic) }),
    'GET admin': req => { admin(req); return { company: require('./company.js'), blocked: all('SELECT a FROM member WHERE blocked=1').map(x => x.a), reviews: O.admin(), props: V.admin(), launch: K.admin(), open: { dao: isOpen('dao'), launch: isOpen('launch'), send: isOpen('send'), list: isOpen('list') }, testers: Y.testers(), tlist: Z.admin(), cards: all('SELECT * FROM card ORDER BY touched DESC LIMIT 300').map(c => ({ key: c.slug, name: JSON.parse(c.d).name, hidden: !!c.hidden, a: c.a })), pets: all('SELECT * FROM pet ORDER BY touched DESC LIMIT 300').map(p => ({ key: p.tag, name: JSON.parse(p.d).name, hidden: !!p.hidden, a: p.a })), listings: all('SELECT * FROM listing ORDER BY touched DESC LIMIT 300').map(x => ({ key: x.tag, name: JSON.parse(x.d).title, hidden: !!x.hidden, a: x.a })), members: q('SELECT count(*) n FROM member').n }; },
    'POST admin': async req => { admin(req); const d = await body(req), h = d.hidden ? 1 : 0; if (d.type === 'member') run('UPDATE member SET blocked=? WHERE a=?', h, s(d.key, 40)); if (d.type === 'open' && ['dao', 'launch', 'send', 'list'].includes(d.key)) run('INSERT INTO setting VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v', 'open_' + d.key, h ? '0' : '1'); if (d.type === 'tlist') Z.act(d.key, d.act, d.value); if (d.type === 'testers') { const l = [...new Set(String(d.value || '').split(/[\s,]+/).filter(Boolean))]; if (l.length > 10 || l.some(a => !/^H[1-9A-HJ-NP-Za-km-z]{25,34}$/.test(a))) throw new Bad('This is not an HTMLCOIN address.'); run("INSERT INTO setting VALUES('testers',?) ON CONFLICT(k) DO UPDATE SET v=excluded.v", l.join(' ')); } if (d.type === 'launch') K.act(d.key, d.act, d.value); if (d.type === 'prop') V.act(d.key, d.act); if (d.type === 'review') O.hide(d.key, h); if (d.type === 'card') run('UPDATE card SET hidden=? WHERE slug=?', h, s(d.key, 40)); if (d.type === 'listing') run('UPDATE listing SET hidden=? WHERE tag=?', h, s(d.key, 12)); if (d.type === 'pet') run('UPDATE pet SET hidden=? WHERE tag=?', h, s(d.key, 10)); return R['GET admin'](req); },
  };
  const esc = v => String(v).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'), pubCard = k => cardOut(q('SELECT * FROM card WHERE ' + OK + 'slug=? AND hidden=0', k)), pubPet = k => { const p = q('SELECT * FROM pet WHERE ' + OK + 'tag=? AND hidden=0', k); return p && petPublic(p); };
  const pubList = k => { const x = find(k); return x && { ...listPublic(x), reviews: O.reviews(x.a) }; };
  const v = x => String(x).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1');
  return {
    api: async (req, p, ip) => { const f = R[req.method + ' ' + p]; const n = req.method === 'GET' && /^dao\/(\d{1,9})$/.exec(p); if (n) try { if (!isOpen('dao')) throw new Bad('Coming soon', 403); limit('dp' + ip, 60, 60); return [200, V.proof(n[1])]; } catch (e) { if (e instanceof Bad) return [e.code, { error: e.message }]; throw e; } if (!Object.hasOwn(R, req.method + ' ' + p)) return [404, { error: 'Not found' }]; try { return [200, await f(req, ip)]; } catch (e) { if (e instanceof Bad) return [e.code, { error: e.message }]; throw e; } },
    open: () => ({ dao: isOpen('dao'), launch: isOpen('launch'), send: isOpen('send'), list: isOpen('list') }),
    listed: () => Z.listed(), isListed: c => !!q("SELECT 1 FROM tlist WHERE c=? AND state='ok' AND paid=1", c), fee: () => Z.info().fee,
    image: n => { try { return fs.readFileSync(path.join(IMG, n + '.jpg')); } catch { return null; } },
    page: (kind, key) => { const d = kind === 'c' ? pubCard(key) : kind === 'p' ? pubPet(key) : pubList(key); return { d: d || null, title: esc(d ? d.name || d.title : 'HTMLCOIN'), about: esc(d ? (kind === 'c' ? [d.role, d.company].filter(Boolean).join(', ') : kind === 'p' ? d.breed || d.kind : d.about.slice(0, 150)) || 'HTMLCOIN' : 'HTMLCOIN'), photo: d ? d.photo : '' }; },
    vcf: (key, url) => { const d = pubCard(key); return d && ['BEGIN:VCARD', 'VERSION:3.0', 'FN:' + v(d.name), 'N:' + v(d.name) + ';;;;', d.role && 'TITLE:' + v(d.role), d.company && 'ORG:' + v(d.company), d.phone && 'TEL;TYPE=CELL:' + v(d.phone), d.email && 'EMAIL:' + v(d.email), d.web && 'URL:' + d.web, d.city && 'ADR;TYPE=WORK:;;;' + v(d.city) + ';;;', 'NOTE:' + v(url), 'END:VCARD'].filter(Boolean).join('\r\n') + '\r\n'; },
  };
};
