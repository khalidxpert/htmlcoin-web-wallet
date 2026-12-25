import { post, inTelegram } from './tg.mjs';
let link = null; try { const u = new URL(location.href), c = u.searchParams.get('link'); if (c) { sessionStorage.setItem('hcLink', c); u.searchParams.delete('link'); history.replaceState(null, '', u); } link = c || sessionStorage.getItem('hcLink'); } catch {}
const unlink = () => { link = null; try { sessionStorage.removeItem('hcLink'); } catch {} };
import * as W from './wallet.mjs';
import qrcode from 'qrcode-generator';
import { units } from './num.mjs';
import { searchPage, soon, box as findBox } from './search.mjs';
import { launch } from './launch.mjs';
import { dao } from './dao.mjs';
import { spinPage } from './spin.mjs';
import { eyes } from './eye.mjs';
import { desk } from './desk.mjs';
import { drawQr } from './qr.mjs';
import { members } from './members.mjs';
import { t, errText, setLang, startLang, lang, NAMES } from './i18n.mjs';
const KEY = 'htmlcoinWallet1', $main = document.getElementById('main');
const h = (tag, a, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(a || {})) { if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'class') e.className = v; else if (v === true) e.setAttribute(k, ''); else if (v !== false && v != null) e.setAttribute(k, v); } e.append(...kids.flat(9).filter(x => x != null && x !== false).map(x => typeof x === 'string' ? t(x) : x)); return e; };
const raw = x => document.createTextNode(x);   // text that must never be translated, such as recovery words
const show = (...n) => { $main.replaceChildren(...n.flat(9).filter(Boolean)); eyes($main); };
const num = n => Number(n).toLocaleString('en-US');
const date = s => new Date(s * 1000).toLocaleDateString(lang() === 'en' ? 'en-GB' : lang(), { calendar: 'gregory', day: 'numeric', month: 'long', year: 'numeric' });
const load = () => { try { const w = JSON.parse(localStorage.getItem(KEY)); return w && w.address && w.box ? w : null; } catch { return null; } };
const get = async u => { const r = await fetch(u), j = await r.json(); if (!r.ok) throw new Error(j.error || 'Something went wrong'); return j; };
let status = null, page = 'home', secret = null;   // secret: phrase while a new wallet is being made
const busy = async (btn, err, f) => { err.textContent = ''; btn.disabled = true; try { await f(); } catch (e) { err.textContent = errText(e.message); } btn.disabled = false; };
const errBox = () => h('p', { class: 'err', role: 'alert' });

/* ---------- home ---------- */
const TXT = { syncing: ['Copying the chain', 'SYNCING'], paused: ['Chain is paused', 'PAUSED'], live: ['Chain is running', 'LIVE'], offline: ['Node is offline', 'OFFLINE'] };
function statusCard() {
  const s = status; if (!s) return h('div', { class: 'c' }, 'Loading…');
  const [name, tag] = TXT[s.state] || TXT.offline, pct = s.height ? Math.min(100, s.height / s.target * 100) : 0, i = h('i'); i.style.width = pct + '%';
  return h('div', { class: 'c' }, h('span', { class: 'tag' + (s.state === 'live' ? ' live' : '') }, tag), h('b', { class: 't' }, name),
    s.height ? [h('div', { class: 'big' }, num(s.height)), h('div', { class: 'm' }, t('of {0} blocks', num(s.target))), h('div', { class: 'bar', role: 'img', 'aria-label': pct.toFixed(1) + ' percent copied' }, i),
      h('div', { class: 'm' }, t('{0}% copied. Latest block here: {1}. Connected nodes: {2}.', pct.toFixed(1), date(s.tipTime), s.peers))] : h('p', { class: 'm' }, 'We cannot reach the node right now.'),
    s.state === 'paused' && h('p', { class: 'm' }, 'No new blocks are arriving, so payments cannot be confirmed yet.'));
}
const isSoon = k => !(status && status.open && status.open[k]);
const banner = () => status && status.open && (!status.open.dao || !status.open.launch) ? h('a', { class: 'c soonb', href: '#news' }, h('span', { class: 'tag new' }, 'Coming soon'), h('b', { class: 't' }, 'Coming soon: the HTMLCOIN launchpad and DAO'), h('p', {}, 'We are bringing a launchpad to HTMLCOIN. New HRC20 tokens will start here.'), h('p', {}, 'Together with the launchpad we will start a DAO, a decentralised autonomous organisation. The community will decide on HTMLCOIN together.'), h('u', {}, 'Read more')) : '';
function home() {
  const inp = h('input', { id: 'look', autocomplete: 'off', spellcheck: 'false', placeholder: 'H…' }), err = errBox(), out = h('div'), btn = h('button', {}, 'Check balance');
  btn.onclick = () => busy(btn, err, async () => { out.replaceChildren(); const a = inp.value.trim(); if (!W.decodeAddress(a)) throw new Error('This is not an HTMLCOIN address.'); out.replaceChildren(await assets(a)); });
  const find = findBox(h); find.onkeydown = e => { if (e.key === 'Enter') location.hash = 'search'; };
  show(h('div', { class: 'findrow' }, find, h('button', { onclick: () => { location.hash = 'search'; } }, 'Search')), h('div', { id: 'soon' }, banner()), h('h2', {}, 'Network'), h('div', { id: 'net' }, statusCard()), h('h2', {}, 'Start here'),
    h('div', { class: 'grid' }, card('#wallet', 'Wallet', load() ? 'Open your wallet and see your assets.' : 'Create a wallet, or open your old one with its 12 words.', 'TEST', 'new'), card('#tokens', 'HRC20 tokens', 'SVM, CDEX', 'HRC20', 'new'), card('#market', 'Market', 'Services, jobs and items for sale', 'NEW', 'new'), card('#card', 'Digital card', 'Share your contact details with one link or QR code.', 'NEW', 'new'), card('#pets', 'Pets', 'Keep health records and make a page that helps if a pet gets lost.', 'NEW', 'new'), card('#spin', 'Lucky Spin', 'Try the wheel for free. No coins are used.', 'DEMO', 'new'), card('#launch', 'Launchpad', 'Make your own HRC20 token after the team has checked your project.', isSoon('launch') ? 'Coming soon' : 'HRC20', 'new'), card('#dao', 'Voting', 'Make proposals and vote with your wallet.', isSoon('dao') ? 'Coming soon' : 'DAO', 'new'), card('/help', 'Help book', 'Search help, pages, tokens and listings', 'FAQ', 'new')),
    h('h2', {}, 'Check any address'), h('div', { class: 'c' }, h('label', { for: 'look' }, 'HTMLCOIN address'), inp, h('div', { class: 'row' }, btn), err, out));
}
const card = (href, name, d, tag, cls) => h('a', { class: 'c', href }, h('span', { class: 'tag ' + cls }, tag), h('b', { class: 't' }, name), h('div', { class: 'm' }, d));
const partial = r => r.state === 'syncing' ? t('Not final. Our node has copied blocks up to {0}, so newer coins are not counted yet.', r.tipTime ? date(r.tipTime) : '…') : r.state === 'paused' ? t('Balance on {0}, the latest block we have.', date(r.tipTime)) : r.state === 'offline' ? 'The node is offline, so this may be old.' : '';
async function assets(a) {
  const r = await get('/api/address/' + a), d = W.decodeAddress(a);
  const tk = h('div');
  if (d.kind === 'key') get('/api/tokens/' + d.hash).then(j => tk.replaceChildren(...tokenList(j))).catch(() => tk.replaceChildren(h('p', { class: 'm' }, 'Token balances could not be loaded.')));
  return h('div', {}, h('div', { class: 'big' }, units(r.balance, 8) + ' HTML'), r.immature !== '0' && h('div', { class: 'm' }, t('Still maturing from staking or mining: {0} HTML', units(r.immature, 8))), partial(r) && h('p', { class: 'm' }, partial(r)), tk);
}

/* ---------- wallet ---------- */
function wallet() {
  secret = null; const w = load();
  if (!window.isSecureContext || !crypto.subtle) return show(h('div', { class: 'c warn' }, h('b', {}, 'Open this page with https'), h('p', {}, 'The wallet needs a secure connection before it can create keys.')));
  if (w) return opened(w);
  show(h('h2', {}, 'Your HTMLCOIN wallet'), h('div', { class: 'c' }, h('p', {}, 'The wallet is made on this device. Your phrase and keys are never sent to us.'),
    h('div', { class: 'row' }, h('button', { onclick: create }, 'Create new wallet'), h('button', { class: 'b', onclick: () => restore() }, 'I already have a wallet'))),
    h('div', { class: 'c warn' }, h('b', {}, 'Test version'), h('p', {}, 'You can receive and view coins. Sending is not open yet. Do not move large amounts here yet.')));
}
function create() {
  secret = W.newWords(); const ws = secret.split(' ');
  show(h('h2', {}, 'Write down these 12 words'), h('div', { class: 'c' }, h('p', {}, 'Write them on paper, in this order. Anyone with these words can take your coins. If you lose them, nobody can bring the wallet back.'),
    h('ol', { class: 'words' }, ws.map((x, i) => h('li', {}, h('span', {}, String(i + 1)), raw(x)))), h('div', { class: 'row' }, h('button', { onclick: check }, 'I wrote them down'), h('button', { class: 'b', onclick: wallet }, 'Cancel'))));
}
function check() {
  const ws = secret.split(' '), r = crypto.getRandomValues(new Uint32Array(12)), ask = [...ws.keys()].sort((a, b) => r[a] - r[b]).slice(0, 3).sort((a, b) => a - b), err = errBox();
  const f = ask.map(i => h('input', { id: 'w' + i, autocomplete: 'off', autocapitalize: 'none', spellcheck: 'false' }));
  const go = () => { if (ask.every((n, k) => W.cleanWords(f[k].value) === ws[n])) { const words = secret; password({ type: 'words', words, pass: '', index: 0 }, W.fromWords(words).address); } else err.textContent = t('One of the words does not match your paper. Check and try again.'); };
  show(h('h2', {}, 'Check your words'), h('div', { class: 'c' }, ask.map((n, k) => [h('label', { for: 'w' + n }, t('Word number {0}', n + 1)), f[k]]), err, h('div', { class: 'row' }, h('button', { onclick: go }, 'Continue'), h('button', { class: 'b', onclick: create }, 'Start again'))));
}
function password(sec, address) {
  const a = h('input', { id: 'p1', type: 'password', autocomplete: 'new-password' }), b = h('input', { id: 'p2', type: 'password', autocomplete: 'new-password' }), err = errBox(), btn = h('button', {}, 'Save wallet');
  btn.onclick = () => busy(btn, err, async () => { if (a.value.length < 10) throw new Error('Use at least 10 characters.'); if (a.value !== b.value) throw new Error('The two passwords are different.');
    const v = { address, box: await W.seal(sec, a.value) }; localStorage.setItem(KEY, JSON.stringify(v)); secret = null; opened(v); });
  show(h('h2', {}, 'Lock this device'), h('div', { class: 'c' }, h('p', {}, 'This password protects the wallet on this device only. Your 12 words or private key can still open the wallet anywhere.'), h('label', { for: 'p1' }, 'New password'), a, h('label', { for: 'p2' }, 'Same password again'), b, err, h('div', { class: 'row' }, btn, h('button', { class: 'b', onclick: wallet }, 'Cancel'))));
}
function restore(wif) {
  const err = errBox(), btn = h('button', {}, 'Continue');
  if (wif) { const k = h('input', { id: 'k', type: 'password', autocomplete: 'off' });
    btn.onclick = () => busy(btn, err, async () => { let r; try { r = W.fromWif(k.value); } catch { throw new Error('This is not an HTMLCOIN private key.'); } password({ type: 'wif', wif: k.value.trim() }, r.address); });
    return show(h('h2', {}, 'Open with a private key'), h('div', { class: 'c' }, h('label', { for: 'k' }, 'Private key (WIF)'), k, err, h('div', { class: 'row' }, btn, h('button', { class: 'b', onclick: () => restore() }, 'Use 12 words')))); }
  const ta = h('textarea', { id: 'ph', autocomplete: 'off', autocapitalize: 'none', spellcheck: 'false' }), p = h('input', { id: 'op', type: 'password', autocomplete: 'off' });
  btn.onclick = () => busy(btn, err, async () => { const ws = W.cleanWords(ta.value); if (!W.wordsOk(ws)) throw new Error('These words are not a valid phrase. Check the spelling and the order.'); await new Promise(r => setTimeout(r, 20)); pick(ws, p.value); });
  show(h('h2', {}, 'Open your old wallet'), h('div', { class: 'c' }, h('label', { for: 'ph' }, 'Your 12 words'), ta, h('label', { for: 'op' }, 'Old web wallet password'), p,
    h('p', { class: 'm' }, 'Leave this empty if your words came from the mobile wallet or from this site. The old HTMLCOIN web wallet mixed its password into the phrase, so without it a different, empty wallet opens.'), err, h('div', { class: 'row' }, btn, h('button', { class: 'b', onclick: () => restore(true) }, 'Use a private key (WIF)'), h('button', { class: 'b', onclick: wallet }, 'Cancel'))));
}
function pick(words, pass) {
  const list = h('div');
  for (let i = 0; i < 10; i++) { const { address } = W.fromWords(words, pass, i), bal = h('b', {}, '…');
    list.append(h('button', { class: 'b pick', onclick: () => password({ type: 'words', words, pass, index: i }, address) }, h('span', {}, address), bal));
    get('/api/address/' + address).then(r => { bal.textContent = units(r.balance, 8); }).catch(() => { bal.textContent = '?'; }); }
  show(h('h2', {}, 'Choose your address'), h('div', { class: 'c' }, h('p', {}, 'The web wallet used the first address. The mobile wallet could use any of these ten.'), status && status.state === 'syncing' && h('p', { class: 'm' }, 'Balances are not final until the chain copy is finished.'), list, h('div', { class: 'row' }, h('button', { class: 'b', onclick: () => restore() }, 'Back'))));
}
function tokenList(j) {
  const row = x => h('div', { class: 'tok' }, h('span', {}, raw(x.name)), h('b', {}, raw(units(x.balance, x.decimals) + ' ' + x.symbol))), a = j.tokens.filter(x => x.balance !== '0'), other = a.filter(x => !x.listed);
  return [h('h3', {}, 'HRC20 tokens'), a.length ? a.filter(x => x.listed).map(row) : h('p', { class: 'm' }, 'No HRC20 tokens were found at this address.'), other.length > 0 && [h('p', { class: 'm' }, 'Other tokens, not checked by the team'), other.map(row)], !j.complete && h('p', { class: 'm' }, 'The token search is still running, so some tokens may be missing.')].flat(9).filter(Boolean);
}
function connect(w) {
  if (!link) return null; const err = errBox(), btn = h('button', {}, 'Connect to the bot'), box = h('div', { class: 'c warn' }, h('p', { class: 'addr' }, raw(w.address)), btn, err);
  btn.onclick = () => busy(btn, err, async () => { const r = await fetch('/api/link', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code: link, address: w.address }) }); if (!r.ok) throw new Error((await r.json()).error); unlink(); box.replaceChildren(h('b', {}, 'Connected. You can go back to the chat.')); if (inTelegram()) setTimeout(() => post('web_app_close'), 1200); });
  return box;
}
const qr = text => drawQr(qrcode, text);
function opened(w) {
  const box = h('div', {}, 'Loading balance…'), err = errBox(), re = h('button', { class: 'b' }, 'Refresh');
  const fill = () => busy(re, err, async () => box.replaceChildren(await assets(w.address))); re.onclick = fill;
  const cp = h('button', { onclick: async () => { try { await navigator.clipboard.writeText(w.address); cp.textContent = t('Copied'); } catch { cp.textContent = t('Select and copy it by hand'); } setTimeout(() => { cp.textContent = t('Copy address'); }, 1800); } }, 'Copy address');
  show(connect(w), h('h2', {}, 'Your assets'), h('div', { class: 'c' }, box, err, h('div', { class: 'row' }, re, h('button', { disabled: true }, 'Send'))), h('p', { class: 'm' }, 'Sending is not open yet. We are testing it first.'),
    h('h2', {}, 'Receive'), h('div', { class: 'c' }, qr(w.address), h('div', { class: 'addr' }, w.address), cp),
    h('h2', {}, 'New token'), h('div', { class: 'c' }, h('p', {}, 'Make your own HRC20 token after the team has checked your project.'), h('div', { class: 'row' }, h('button', { onclick: () => { location.hash = 'launch'; } }, 'New token'), isSoon('launch') && h('span', { class: 'm' }, 'Coming soon'))),
    h('h2', {}, 'Backup and safety'), h('div', { class: 'c' }, h('div', { class: 'row' }, h('button', { class: 'b', onclick: () => reveal(w) }, 'Show my backup'), h('button', { class: 'b', onclick: () => remove(w) }, 'Remove from this device'))));
  fill();
}
function ask(title, text, action, f, extra) {
  const p = h('input', { id: 'pw', type: 'password', autocomplete: 'current-password' }), err = errBox(), btn = h('button', {}, action); btn.onclick = () => busy(btn, err, () => f(p.value));
  show(h('h2', {}, title), h('div', { class: 'c warn' }, h('p', {}, text), extra, h('label', { for: 'pw' }, 'Password'), p, err, h('div', { class: 'row' }, btn, h('button', { class: 'b', onclick: wallet }, 'Back'))));
}
const reveal = w => ask('Show my backup', 'Make sure nobody can see your screen. Never type these words on another website or send them to anyone.', 'Show', async pw => {
  const s = await W.unseal(w.box, pw); const timer = setTimeout(() => { if (document.getElementById('bk')) wallet(); }, 60000);
  show(h('h2', {}, 'Your backup'), h('div', { class: 'c', id: 'bk' }, s.type === 'wif' ? h('div', { class: 'addr' }, s.wif) : h('ol', { class: 'words' }, s.words.split(' ').map((x, i) => h('li', {}, h('span', {}, String(i + 1)), raw(x)))),
    s.pass && h('p', {}, 'You also need the old web wallet password that you typed when you opened this wallet.'), s.index > 0 && h('p', {}, t('Address number {0} in the list.', s.index + 1)), h('p', { class: 'm' }, 'This closes by itself after one minute.'), h('div', { class: 'row' }, h('button', { onclick: () => { clearTimeout(timer); wallet(); } }, 'Hide'))));
});
const remove = w => { const ck = h('input', { type: 'checkbox', id: 'ck' }); ask('Remove from this device', 'The wallet is deleted from this browser. You can open it again only with your 12 words or private key.', 'Remove', async pw => { if (!ck.checked) throw new Error('Please confirm that you have your backup.'); await W.unseal(w.box, pw); localStorage.removeItem(KEY); wallet(); }, h('label', { class: 'ck', for: 'ck' }, ck, 'I have my backup on paper')); };

const D = desk({ h, show, errBox, busy });
/* ---------- HRC20 tokens ---------- */
async function tokensPage() {
  const box = h('div', {}, h('p', {}, 'Loading…')); show(h('h2', {}, 'HRC20 tokens'), box);
  try {
    const r = await get('/api/hrc20'), v = x => x === null ? '…' : typeof x === 'number' ? num(x) : x;
    box.replaceChildren(...r.tokens.map(k => h('article', { class: 'c token' }, h('div', { class: 'thead' }, h('span', { class: 'coin' }, raw(k.symbol.slice(0, 1))), h('div', {}, h('b', { class: 't' }, raw(k.name)), h('div', { class: 'm' }, raw(k.symbol))), h('div', { class: 'price' }, 'No market price')),
      k.supply === null ? h('p', { class: 'm' }, 'Our node has not reached this token yet.') : h('dl', {}, [['Total supply', units(k.supply, k.decimals) + ' ' + k.symbol], ['Holders', v(k.holders)], ['Transfers', v(k.transfers)]].map(([a, b]) => h('div', {}, h('dt', {}, a), h('dd', {}, raw(b))))),
      h('div', { class: 'm' }, 'Contract'), h('div', { class: 'addr' }, raw(k.contract)))),
      h('p', { class: 'm' }, 'We have no trading price for this token, so no market value is shown.'), partial(r) && h('p', { class: 'm' }, partial(r)) || '');
  } catch (e) { box.replaceChildren(h('p', { class: 'err', role: 'alert' }, errText(e.message))); }
}

const M = members({ h, show, errBox, busy, load, qr });
const vote = dao({ h, show, errBox, busy, load, sign: M.sign, M });
const lp = launch({ h, show, errBox, busy, load, M }), when_open = (k, f) => () => status && status.open && !status.open[k] ? show(soon(h, k)) : status && status.open ? f() : (show(h('p', {}, 'Loading…')), tick().then(() => { if (location.hash === '#' + k) status.open && status.open[k] ? f() : show(soon(h, k)); }));
const pages = { search: () => searchPage({ h, show, assets }), dao: when_open('dao', vote), launch: when_open('launch', lp), home, wallet, tokens: tokensPage, card: () => M.card(), pets: () => M.pets(), market: () => M.market(), signin: () => M.signin(), orders: () => M.orders(), order: () => M.ask(), spin: () => spinPage({ h, show, errBox, busy, M }), news: D.news, support: D.support };
function route() { page = pages[location.hash.slice(1)] ? location.hash.slice(1) : 'home'; for (const a of document.querySelectorAll('#nav a')) { const on = a.hash.slice(1) === (/^order/.test(page) ? 'market' : page); a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); } pages[page](); scrollTo(0, 0); }
async function tick() { try { status = await get('/api/status'); } catch { status = { state: 'offline' }; } const n = document.getElementById('net'); if (n) n.replaceChildren(statusCard()); const b = document.getElementById('soon'); if (b) b.replaceChildren(banner()); }
const sel = document.getElementById('lang'); for (const [k, v] of Object.entries(NAMES)) sel.add(new Option(v, k));
function words() { for (const e of document.querySelectorAll('[data-t]')) e.textContent = t(e.dataset.t); sel.value = lang(); }
// Changing the language redraws the page, so it is locked while a new phrase is on screen or something has been typed.
sel.onchange = () => { if (secret || [...document.querySelectorAll('#main input:not([type=checkbox]):not([type=radio]),#main textarea')].some(e => e.value)) { sel.value = lang(); sel.classList.add('no'); setTimeout(() => sel.classList.remove('no'), 600); return; } setLang(sel.value); try { localStorage.setItem('hcLang', lang()); } catch {} words(); route(); };
startLang(); words(); addEventListener('hashchange', route); document.getElementById('nav').addEventListener('click', e => { const x = e.target.closest('a'); if (x && x.hash === location.hash) route(); }); route(); tick(); setInterval(tick, 20000); D.poll(); M.unread(); setInterval(() => { D.poll(); M.unread(); }, 60000);
