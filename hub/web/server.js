'use strict';
// HTMLCOIN hub: pages, read-only chain data from our own node, support tickets and team news. It never sees keys or phrases.
const http = require('node:http'), fs = require('node:fs'), path = require('node:path');
const PORT = +(process.env.PORT || 8799), HOST = process.env.HOST || '0.0.0.0';
const RPC = process.env.RPC_URL || 'http://htmlcoin-node:4889/';
const AUTH = 'Basic ' + Buffer.from((process.env.RPC_USER || '') + ':' + (process.env.RPC_PASS || '')).toString('base64');
const KNOWN = Number(process.env.KNOWN_HEIGHT) || 4357626, PUB = path.join(__dirname, 'public');
const TOKENS = [['SVM', 'Sovereign Money', '87125f3510cb8bb56fb5177f05f91327bd488ecc', 8], ['CDEX', 'Codex', '911106d88ae972bd06d68dc627c2997a6fe8205f', 8]];
const desk = require('./desk.js'), visits = require('./visits.js');
const now = () => Math.floor(Date.now() / 1000);
const log = (...a) => console.log(new Date().toISOString(), ...a);
class RpcError extends Error { constructor(m, code) { super(m); this.code = code; } }
let busy = 0;
async function rpc(method, params = [], ms = 15000) {
  if (busy >= 8) throw new RpcError('Node is busy', 'busy');
  busy++;
  try {
    const r = await fetch(RPC, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: AUTH }, body: JSON.stringify({ id: 1, method, params }), signal: AbortSignal.timeout(ms) });
    if (r.status === 401 || r.status === 403) throw new RpcError('Node refused the login', 'auth');
    // Amounts can be larger than a JavaScript number can hold, so long integers are kept as text.
    const j = JSON.parse((await r.text()).replace(/([:\[,]\s*)(-?\d{15,})(?=\s*[,}\]])/g, '$1"$2"'));
    if (j.error) throw new RpcError(j.error.message, j.error.code);
    return j.result;
  } finally { busy--; }
}
let st = { ok: false, state: 'offline', known: KNOWN, updated: 0 }, stBusy = false;
async function refresh() {
  if (stBusy) return; stBusy = true;
  try {
    const i = await rpc('getblockchaininfo'), h = await rpc('getblockheader', [i.bestblockhash]), peers = await rpc('getconnectioncount');
    const target = Math.max(KNOWN, i.headers), left = target - i.blocks;
    st = { ok: true, state: left > 5 ? 'syncing' : now() - h.time > 7200 ? 'paused' : 'live', height: i.blocks, headers: i.headers, target, tipTime: h.time, peers, known: KNOWN, updated: now() };
  } catch (e) { if (e.code === 'auth') log('node login failed'); st = { ...st, ok: false, state: st.updated && now() - st.updated < 300 ? st.state : 'offline' }; }
  finally { stBusy = false; }
}
const cache = new Map();
async function cached(k, sec, f) {
  const c = cache.get(k); if (c && c.t > now()) return c.v;
  const v = f(); cache.set(k, { t: now() + sec, v }); if (cache.size > 2000) cache.delete(cache.keys().next().value);
  try { return await v; } catch (e) { cache.delete(k); throw e; }
}
async function address(a) {
  const v = await rpc('validateaddress', [a]); if (!v.isvalid) return null;
  let b; try { b = await rpc('getaddressbalance', [{ addresses: [a] }]); } catch (e) { if (e.code === -5) b = { balance: 0, received: 0, immature: 0 }; else throw e; }
  return { address: a, balance: String(b.balance), received: String(b.received), immature: String(b.immature || 0), height: st.height || 0, tipTime: st.tipTime || 0, state: st.state };
}
async function tokens(hash) {
  const out = [];
  for (const [symbol, name, contract, decimals, listed] of [...TOKENS.map(t => [...t, true]), ...hub.held(hash).map(t => [...t, members.isListed(t[2])])]) {
    try {
      const o = (await rpc('callcontract', [contract, '70a08231' + hash.padStart(64, '0')])).executionResult;
      if (o.excepted === 'None' && /^[0-9a-f]{64}$/.test(o.output)) { const balance = BigInt('0x' + o.output).toString(); if (listed || balance !== '0') out.push({ symbol, name, contract, decimals, listed, balance }); }
    } catch (e) { if (e.code !== -5) throw e; }
  }
  return { tokens: out, complete: hub.complete(), state: st.state };
}
// A wallet page opened from the bot sends its address here with the bot's one-time code. The bot then collects it.
const links = new Map(), CODE = /^[A-Za-z0-9_-]{22}$/; setInterval(() => { for (const [k, v] of links) if (v.t < now()) links.delete(k); }, 60000).unref();
async function link(req) {
  if (!/^application\/json/.test(req.headers['content-type'] || '')) return [400, { error: 'Bad request' }];
  let b = ''; for await (const c of req) { b += c; if (b.length > 300) return [413, { error: 'Bad request' }]; }
  let d; try { d = JSON.parse(b); } catch { return [400, { error: 'Bad request' }]; }
  if (!d || !CODE.test(d.code) || !/^H[1-9A-HJ-NP-Za-km-z]{25,34}$/.test(d.address)) return [400, { error: 'This is not an HTMLCOIN address.' }];
  if (links.size > 3000) return [429, { error: 'Too many tries. Please wait and try again.' }];
  links.set(d.code, { a: d.address, t: now() + 600 }); return [200, {}];
}
const members = require('./members.js')({ rpc, Bad: desk.Bad, limit: desk.limit, admin: desk.admin, chain: () => st, hub: () => hub });
const hub = require('./tokens.js')({ rpc, tokens: TOKENS, state: () => st, log });
const hits = new Map(); setInterval(() => hits.clear(), 60000).unref();
const lim = (ip, n) => { const c = (hits.get(ip) || 0) + 1; hits.set(ip, c); return c > n; };
const HEAD = { 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer', 'Cross-Origin-Opener-Policy': 'same-origin', 'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Strict-Transport-Security': 'max-age=31536000',
  'Content-Security-Policy': "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors https://web.telegram.org" };
const T = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', sol: 'text/plain; charset=utf-8', png: 'image/png', svg: 'image/svg+xml', woff2: 'font/woff2', json: 'application/json' };
const FILES = { '/': 'landing.html', '/app': 'app.html', '/whitepaper': 'book.html', '/help': 'help.html', '/admin': 'admin.html' };
for (const f of ['landing.js', 'app.js', 'book.js', 'admin.js', 'pub.js', 'help.js', 'style.css', 'site.css', 'token.sol', 'logo.png', 'map.svg', 'b3.woff2', 'b6.woff2']) FILES['/' + f] = f;
for (const f of fs.readdirSync(path.join(PUB, 'faq'))) FILES['/faq/' + f] = 'faq/' + f;
const json = (res, c, o) => { res.writeHead(c, { ...HEAD, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(o)); };
http.createServer(async (req, res) => {
  try {
    const p = new URL(req.url, 'http://x').pathname, f = Object.hasOwn(FILES, p) && FILES[p];
    // Caddy writes the real visitor address last. Other headers can be faked by the visitor.
    const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress).split(',').pop().trim();
    if (p.startsWith('/api/m/')) { const [c, o] = await members.api(req, p.slice(7), ip); return json(res, c, o); }
    if (p === '/api/link' && req.method === 'POST') { if (lim('link' + ip, 20)) return json(res, 429, { error: 'Too many tries. Please wait and try again.' }); const [c, o] = await link(req); return json(res, c, o); }
    if (req.method === 'POST' || p.startsWith('/api/desk/')) { const [c, o] = await desk(req, p, ip); return json(res, c, o); }
    if (req.method !== 'GET' && req.method !== 'HEAD') return json(res, 405, { error: 'Not allowed' });
    if (f) { const x = f.split('.').pop();
      if (req.method === 'GET' && x === 'html' && f !== 'admin.html') try { visits.count(ip, req.headers['user-agent'], /[?&]tg=1(&|$)/.test(req.url)); } catch (e) { log('visits', e.message); }
      res.writeHead(200, { ...HEAD, 'Content-Type': T[x], 'Cache-Control': /png|svg|woff2/.test(x) ? 'public, max-age=604800' : 'no-cache' }); return res.end(req.method === 'HEAD' ? '' : fs.readFileSync(path.join(PUB, f))); }
    const pub = /^\/(c|p|l)\/([a-z0-9-]{3,40})(\.vcf)?$/.exec(p), pic = /^\/media\/([0-9a-f]{32})\.jpg$/.exec(p);
    if (pic) { const b = members.image(pic[1]); if (!b) return json(res, 404, { error: 'Not found' }); res.writeHead(200, { ...HEAD, 'Content-Type': 'image/jpeg', 'Cache-Control': 'public, max-age=604800' }); return res.end(req.method === 'HEAD' ? '' : b); }
    if (pub) {
      const base = 'https://' + String(req.headers.host || '').replace(/[^\w.:-]/g, '');
      if (pub[3]) { const b = pub[1] === 'c' && members.vcf(pub[2], base + '/c/' + pub[2]); if (!b) return json(res, 404, { error: 'Not found' }); res.writeHead(200, { ...HEAD, 'Content-Type': 'text/vcard; charset=utf-8', 'Content-Disposition': 'attachment; filename="' + pub[2] + '.vcf"', 'Cache-Control': 'no-cache' }); return res.end(b); }
      const g = members.page(pub[1], pub[2]), data = JSON.stringify({ kind: pub[1], key: pub[2], d: g.d }).replace(/</g, '\\u003c'), fill = { TITLE: g.title, ABOUT: g.about, IMAGE: g.photo ? base + g.photo : base + '/logo.png', DATA: data, ROBOTS: pub[1] !== 'p' && g.d ? 'index' : 'noindex' };
      if (g.d && req.method === 'GET') try { visits.count(ip, req.headers['user-agent'], false); } catch {}
      res.writeHead(g.d ? 200 : 404, { ...HEAD, 'Content-Type': T.html, 'Cache-Control': 'no-cache' }); return res.end(fs.readFileSync(path.join(PUB, 'pub.html'), 'utf8').replace(/%([A-Z]+)%/g, (m, k) => fill[k] ?? m));
    }
    if (p === '/api/status') return json(res, 200, { ...st, open: members.open() });
    if (p.startsWith('/api/link/')) { const k = p.slice(10), v = links.get(k); if (v) links.delete(k); return json(res, 200, { address: v && v.t > now() ? v.a : null }); }
    if (p === '/api/hrc20') { const l = hub.list(), more = members.listed(), by = new Map(more.map(x => [x.contract, x])), all = hub.others(); return json(res, 200, { ...l, tokens: [...l.tokens.map(x => ({ ...x, listed: true })), ...all.filter(x => by.has(x.contract)).map(x => { const m = by.get(x.contract); return { ...x, listed: true, about: m.about, web: m.web, telegram: m.telegram, photo: m.photo }; })], others: all.filter(x => !by.has(x.contract)), complete: hub.complete(), listing: members.open().list, fee: members.fee() }); }
    const m = /^\/api\/(address|tokens)\/([A-Za-z0-9]{26,64})$/.exec(p); if (!m) return json(res, 404, { error: 'Not found' });
    if (lim(ip, 60)) return json(res, 429, { error: 'Too many requests. Wait a minute.' });
    if (m[1] === 'tokens' && !/^[0-9a-f]{40}$/.test(m[2])) return json(res, 400, { error: 'Bad address' });
    try {
      const v = await cached(m[1] + m[2], 20, () => (m[1] === 'address' ? address : tokens)(m[2]));
      return v ? json(res, 200, v) : json(res, 400, { error: 'This is not an HTMLCOIN address.' });
    } catch (e) { log(m[1], String(e.message).slice(0, 120)); return json(res, 503, { error: 'The node is busy or offline. Try again soon.' }); }
  } catch (e) { log('err', String(e.message).slice(0, 120)); if (!res.headersSent) json(res, 500, { error: 'Server error' }); }
}).listen(PORT, HOST, () => { log('HTMLCOIN hub on', HOST + ':' + PORT); refresh(); setInterval(refresh, 20000); });
