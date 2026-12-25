'use strict';
// HTMLCOIN hub: pages, read-only chain data from our own node, support tickets and team news. It never sees keys or phrases.
const http = require('node:http'), fs = require('node:fs'), path = require('node:path');
const PORT = +(process.env.PORT || 8799), HOST = process.env.HOST || '0.0.0.0';
const RPC = process.env.RPC_URL || 'http://htmlcoin-node:4889/';
const AUTH = 'Basic ' + Buffer.from((process.env.RPC_USER || '') + ':' + (process.env.RPC_PASS || '')).toString('base64');
const KNOWN = 3758979, PUB = path.join(__dirname, 'public');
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
  for (const [symbol, name, contract, decimals] of TOKENS) {
    try {
      const r = await rpc('callcontract', [contract, '70a08231' + hash.padStart(64, '0')]), o = r.executionResult;
      if (o.excepted === 'None' && /^[0-9a-f]{64}$/.test(o.output)) out.push({ symbol, name, contract, decimals, balance: BigInt('0x' + o.output).toString() });
    } catch (e) { if (e.code !== -5) throw e; }
  }
  return { tokens: out, state: st.state };
}
const tokenHub = require('./tokens.js')({ rpc, tokens: TOKENS, state: () => st, log });
const hits = new Map(); setInterval(() => hits.clear(), 60000).unref();
const lim = (ip, n) => { const c = (hits.get(ip) || 0) + 1; hits.set(ip, c); return c > n; };
const HEAD = { 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer', 'Cross-Origin-Opener-Policy': 'same-origin', 'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Strict-Transport-Security': 'max-age=31536000',
  'Content-Security-Policy': "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors https://web.telegram.org" };
const T = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', png: 'image/png', svg: 'image/svg+xml', woff2: 'font/woff2' };
const FILES = { '/': 'landing.html', '/app': 'app.html', '/whitepaper': 'book.html', '/admin': 'admin.html' };
for (const f of ['landing.js', 'app.js', 'book.js', 'admin.js', 'style.css', 'site.css', 'logo.png', 'map.svg', 'b3.woff2', 'b6.woff2']) FILES['/' + f] = f;
const json = (res, c, o) => { res.writeHead(c, { ...HEAD, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(o)); };
http.createServer(async (req, res) => {
  try {
    const p = new URL(req.url, 'http://x').pathname, f = Object.hasOwn(FILES, p) && FILES[p];
    // Caddy writes the real visitor address last. Other headers can be faked by the visitor.
    const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress).split(',').pop().trim();
    if (req.method === 'POST' || p.startsWith('/api/desk/')) { const [c, o] = await desk(req, p, ip); return json(res, c, o); }
    if (req.method !== 'GET' && req.method !== 'HEAD') return json(res, 405, { error: 'Not allowed' });
    if (f) { const x = f.split('.').pop();
      if (req.method === 'GET' && x === 'html' && f !== 'admin.html') try { visits.count(ip, req.headers['user-agent'], /[?&]tg=1(&|$)/.test(req.url)); } catch (e) { log('visits', e.message); }
      res.writeHead(200, { ...HEAD, 'Content-Type': T[x], 'Cache-Control': /png|svg|woff2/.test(x) ? 'public, max-age=604800' : 'no-cache' }); return res.end(req.method === 'HEAD' ? '' : fs.readFileSync(path.join(PUB, f))); }
    if (p === '/api/status') return json(res, 200, st);
    if (p === '/api/hrc20') return json(res, 200, tokenHub());
    const m = /^\/api\/(address|tokens)\/([A-Za-z0-9]{26,64})$/.exec(p); if (!m) return json(res, 404, { error: 'Not found' });
    if (lim(ip, 60)) return json(res, 429, { error: 'Too many requests. Wait a minute.' });
    if (m[1] === 'tokens' && !/^[0-9a-f]{40}$/.test(m[2])) return json(res, 400, { error: 'Bad address' });
    try {
      const v = await cached(m[1] + m[2], 20, () => (m[1] === 'address' ? address : tokens)(m[2]));
      return v ? json(res, 200, v) : json(res, 400, { error: 'This is not an HTMLCOIN address.' });
    } catch (e) { log(m[1], String(e.message).slice(0, 120)); return json(res, 503, { error: 'The node is busy or offline. Try again soon.' }); }
  } catch (e) { log('err', String(e.message).slice(0, 120)); if (!res.headersSent) json(res, 500, { error: 'Server error' }); }
}).listen(PORT, HOST, () => { log('HTMLCOIN hub on', HOST + ':' + PORT); refresh(); setInterval(refresh, 20000); });
