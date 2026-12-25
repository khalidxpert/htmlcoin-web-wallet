// HTMLCOIN Telegram bot. It opens the site as an app inside Telegram and answers with public balances. It never needs a key or phrase.
import { DatabaseSync } from 'node:sqlite';
import { randomBytes } from 'node:crypto';
import { decodeAddress } from './wallet.mjs';
import { hasSecret } from './desk.mjs';
import { units } from './num.mjs';
import { inLang as tr, has, NAMES } from './i18n.mjs';
import { BOT } from './botlang.mjs';
const TOKEN = process.env.TG_TOKEN || '', API = process.env.TG_API || 'https://api.telegram.org', HUB = process.env.HUB_URL || 'http://htmlcoin-web:8799', SITE = process.env.SITE_URL || 'https://htmlcoin.digitalbloomco.us';
const hide = s => String(s).split(TOKEN || '\0').join('***'), log = (...a) => console.log(new Date().toISOString(), ...a.map(hide)), sleep = ms => new Promise(r => setTimeout(r, ms));
async function tg(method, body = {}, ms = 20000) {
  const r = await fetch(`${API}/bot${TOKEN}/${method}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(ms) }), j = await r.json();
  if (!j.ok) { const e = new Error(method + ': ' + j.description); e.code = j.error_code; e.wait = j.parameters && j.parameters.retry_after; throw e; } return j.result;
}
if (process.argv[2] === 'check') { try { const me = await tg('getMe'); console.log('OK: bot @' + me.username); process.exit(0); } catch (e) { console.log('STOP: Telegram did not accept this token (' + hide(e.message) + ')'); process.exit(1); } }
const db = new DatabaseSync((process.env.DATA_DIR || '/data') + '/bot.db');
db.exec('PRAGMA journal_mode=WAL; PRAGMA temp_store=MEMORY; CREATE TABLE IF NOT EXISTS chats(id INTEGER PRIMARY KEY, address TEXT NOT NULL); CREATE TABLE IF NOT EXISTS kv(k TEXT PRIMARY KEY, v TEXT NOT NULL); CREATE TABLE IF NOT EXISTS lang(id INTEGER PRIMARY KEY, l TEXT NOT NULL); CREATE TABLE IF NOT EXISTS watch(id INTEGER PRIMARY KEY, k TEXT NOT NULL, last INTEGER NOT NULL DEFAULT 0, t INTEGER NOT NULL DEFAULT 0); CREATE TABLE IF NOT EXISTS won(id INTEGER PRIMARY KEY, r INTEGER NOT NULL); CREATE TABLE IF NOT EXISTS grp(id INTEGER PRIMARY KEY, r INTEGER NOT NULL);');
const hub = async p => { const r = await fetch(HUB + p, { signal: AbortSignal.timeout(20000) }), j = await r.json(); if (!r.ok) throw new Error(j.error || 'hub'); return j; };
const day = (l, t) => new Date(t * 1000).toLocaleDateString(l === 'en' ? 'en-GB' : l, { calendar: 'gregory', timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric' });
const langOf = m => { const r = db.prepare('SELECT l FROM lang WHERE id=?').get(m.chat.id); return r && has(r.l) ? r.l : 'en'; };   // English unless the person chose another language
const pack = l => l === 'en' ? '' : '&lang=' + l;
const button = (l, hash = '/', text) => ({ inline_keyboard: [[{ text: text || BOT[l].open, web_app: { url: SITE + hash.replace(/^([^#]*)/, '$1?tg=1' + pack(l)) } }]] });
const TXT = { syncing: 'Copying the chain', paused: 'Chain is paused', live: 'Chain is running', offline: 'Node is offline' };
async function status(l) { const s = await hub('/api/status'), t = [tr(l, TXT[s.state] || TXT.offline)]; if (s.height) t.push(tr(l, '{0}% copied. Latest block here: {1}. Connected nodes: {2}.', Math.min(100, s.height / s.target * 100).toFixed(1), day(l, s.tipTime), s.peers)); return t.join('\n'); }
const note = (l, r) => r.state === 'syncing' && r.tipTime ? tr(l, 'Not final. Our node has copied blocks up to {0}, so newer coins are not counted yet.', day(l, r.tipTime)) : r.state === 'paused' ? tr(l, 'Balance on {0}, the latest block we have.', day(l, r.tipTime)) : r.state === 'offline' ? tr(l, 'The node is offline, so this may be old.') : '';
async function tokenLines(l, a, quiet) {
  const d = decodeAddress(a); if (d.kind !== 'key') return []; let j; try { j = await hub('/api/tokens/' + d.hash); } catch { return [tr(l, 'Token balances could not be loaded.')]; }
  const x = j.tokens.filter(k => k.balance !== '0'), row = k => units(k.balance, k.decimals) + ' ' + k.symbol + (k.name && k.name !== k.symbol ? ' (' + k.name + ')' : ''), o = x.filter(k => !k.listed).slice(0, 30);
  const t = x.filter(k => k.listed).map(row); if (o.length) t.push('', tr(l, 'Other tokens, not checked by the team') + ':', ...o.map(row)); if (!x.length && !quiet) t.push(tr(l, 'No HRC20 tokens were found at this address.')); if (!j.complete) t.push('', tr(l, 'The token search is still running, so some tokens may be missing.')); return t;
}
async function balance(l, a) {
  const r = await hub('/api/address/' + a), t = [a, '', units(r.balance, 8) + ' HTML'];
  if (r.immature !== '0') t.push(tr(l, 'Still maturing from staking or mining: {0} HTML', units(r.immature, 8)));
  return [...t, ...await tokenLines(l, a, true), '', note(l, r)].join('\n').trim();
}
const hrc20 = async (l, a) => [a, '', tr(l, 'HRC20 tokens') + ':', ...await tokenLines(l, a), '', note(l, await hub('/api/status'))].join('\n').trim();
async function token(l, want, a) {
  const r = await hub('/api/hrc20'), all = [...r.tokens, ...r.others], k = all.find(x => x.symbol.toUpperCase() === want.toUpperCase() || x.contract === want.toLowerCase()); if (!k) return r.tokens.map(x => '/token ' + x.symbol + '  ' + x.name).join('\n');
  const n = x => x === null ? '…' : x.toLocaleString('en-US'), t = [k.name + ' (' + k.symbol + ')' + (k.listed ? '' : '  ⚠️ ' + tr(l, 'Not checked')), tr(l, 'Contract') + ': ' + k.contract];
  if (k.supply === null) t.push(tr(l, 'Our node has not reached this token yet.')); else t.push(tr(l, 'Total supply') + ': ' + units(k.supply, k.decimals), ...(k.holders !== undefined ? [tr(l, 'Holders') + ': ' + n(k.holders), tr(l, 'Transfers') + ': ' + n(k.transfers)] : [tr(l, 'Wallets that used it') + ': ' + n(k.wallets)]));
  t.push(tr(l, 'No market price')); const d = a && decodeAddress(a); if (d && d.kind === 'key' && k.supply !== null) { const m = (await hub('/api/tokens/' + d.hash)).tokens.find(x => x.contract === k.contract); if (m) t.push('', tr(l, 'Your assets') + ': ' + units(m.balance, m.decimals) + ' ' + m.symbol); } return t.join('\n');
}
const CMDS = [['stats', 'Statistics'], ['login', 'Connect your wallet'], ['balance', 'HTML and token balances'], ['hrc20', 'All your HRC20 tokens'], ['token', 'Details of one token'], ['alltokens', 'All HRC20 tokens on the chain'], ['list', 'List your token'], ['wallet', 'Show the connected address'], ['logout', 'Disconnect the wallet'], ['market', 'Services, jobs and items for sale'], ['alerts', 'Order alerts'], ['spin', 'Lucky Spin'], ['vote', 'Voting'], ['launch', 'Launchpad'], ['stake', 'Staking'], ['card', 'Digital card'], ['pets', 'Pets'], ['language', 'Language'], ['status', 'Network'], ['news', 'News from the team'], ['faq', 'Help book'], ['support', 'Ask the team'], ['app', 'HTMLCOIN'], ['help', '?']];
const help = l => CMDS.filter(x => !['app', 'help'].includes(x[0])).map(([c, d]) => '/' + c + '  ' + tr(l, d)).join('\n');
const remember = (chat, a) => db.prepare('INSERT INTO chats(id,address) VALUES(?,?) ON CONFLICT(id) DO UPDATE SET address=excluded.address').run(chat, a);
// Buttons from /login: the wallet page returns its address together with the one-time code.
const wait = new Map();
async function login(l, chat) { for (const [k, v] of wait) if (v.chat === chat) wait.delete(k); if (wait.size > 2000) throw new Error('too many logins'); const code = randomBytes(16).toString('base64url'); wait.set(code, { chat, l, t: Date.now() + 600000 }); return { inline_keyboard: [[{ text: tr(l, 'Connect wallet'), web_app: { url: SITE + '/app?tg=1&link=' + code + pack(l) + '#wallet' } }]] }; }
(async function collect() {
  for (const [k, v] of wait) { if (v.t < Date.now()) { wait.delete(k); continue; } try { const { address } = await hub('/api/link/' + k); if (address && decodeAddress(address)) { wait.delete(k); remember(v.chat, address); let b = address; try { b = await balance(v.l, address); } catch (e) { log('login', e.message); } await tg('sendMessage', { chat_id: v.chat, text: tr(v.l, 'Wallet connected') + '\n\n' + b + '\n\n' + help(v.l) }); } } catch (e) { log('login', e.message); } }
  setTimeout(collect, wait.size ? 2500 : 1000).unref();
})();
// Order alerts. The hub answers only with the number of the newest unread message, so nothing private passes through Telegram.
const hubPost = async (p, d) => { const r = await fetch(HUB + '/api/m/' + p, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d), signal: AbortSignal.timeout(20000) }), j = await r.json(); if (!r.ok) throw new Error(j.error || 'hub'); return j; };
const alertOff = async chat => { const r = db.prepare('SELECT k FROM watch WHERE id=?').get(chat); if (!r) return false; db.prepare('DELETE FROM watch WHERE id=?').run(chat); await hubPost('watch-off', { key: r.k }).catch(e => log('alerts', e.message)); return true; };
async function alertOn(l, chat, code) { const { key } = await hubPost('watch-take', { code }); if (!key) return tr(l, 'This link has expired. Open "Orders and chats" and try again.'); await alertOff(chat); db.prepare('INSERT INTO watch(id,k) VALUES(?,?)').run(chat, key); return tr(l, 'Order alerts are on. I will write to you when an order changes or a message arrives. Send /alerts to turn them off.'); }
const orders = l => button(l, '/app#orders', tr(l, 'Orders and chats')), EVERY = Number(process.env.ALERT_MS) || 30000;
// Groups: an admin sends /spin in the group to turn the winner messages on or off. Nothing else is posted there.
const cut = a => a.slice(0, 6) + '…' + a.slice(-4);
async function groupNews() {
  const g = db.prepare('SELECT * FROM grp').all(); if (!g.length) return; const past = (await hub('/api/m/spin')).past.slice().reverse();
  for (const x of g) for (const r of past) if (r.id > x.r) { db.prepare('UPDATE grp SET r=? WHERE id=?').run(r.id, x.id); try { await tg('sendMessage', { chat_id: x.id, text: `🏆 Lucky Spin round ${r.id}\nWinner: ${cut(r.players[r.win])}\nPlayers: ${r.players.length}\nFree round, no prize.`, reply_markup: { inline_keyboard: [[{ text: 'Join the next round', url: SITE + '/app#spin' }]] } }); } catch (e) { log('group', e.message); if (e.code === 403) db.prepare('DELETE FROM grp WHERE id=?').run(x.id); } }
}
async function onGroup(m) {
  const c = (m.text || '').trim().split(/\s+/)[0].toLowerCase(); if (c !== '/spin' && c !== '/spin@' + NAME) return; const chat = m.chat.id;
  let ok = !!(m.sender_chat && m.sender_chat.id === chat); if (!ok && m.from) ok = ['creator', 'administrator'].includes((await tg('getChatMember', { chat_id: chat, user_id: m.from.id })).status); if (!ok) return;
  const on = db.prepare('SELECT 1 FROM grp WHERE id=?').get(chat); if (on) db.prepare('DELETE FROM grp WHERE id=?').run(chat); else { const p = (await hub('/api/m/spin')).past; db.prepare('INSERT INTO grp VALUES(?,?)').run(chat, p.length ? p[0].id : 0); }
  await tg('sendMessage', { chat_id: chat, text: on ? 'Lucky Spin winner messages are off in this group.' : 'Lucky Spin winner messages are on in this group. An admin can send /spin again to turn them off.' });
}
let NAME = '';
(async function alertLoop() {
  try {
    const all = db.prepare('SELECT * FROM watch').all(), now = Math.floor(Date.now() / 1000), set = db.prepare('UPDATE watch SET last=?, t=? WHERE id=? AND k=?');
    for (let i = 0; i < all.length; i += 200) {
      const part = all.slice(i, i + 200), { last, won = [] } = await hubPost('watch', { keys: part.map(x => x.k) });
      for (const [n, x] of part.entries()) {
        if (last[n] === null) { db.prepare('DELETE FROM watch WHERE id=? AND k=?').run(x.id, x.k); continue; }
        const wl = langOf({ chat: { id: x.id } }), had = db.prepare('SELECT r FROM won WHERE id=?').get(x.id);
        if (won[n] && won[n] > (had ? had.r : 0)) { db.prepare('INSERT INTO won VALUES(?,?) ON CONFLICT(id) DO UPDATE SET r=excluded.r').run(x.id, won[n]); try { await tg('sendMessage', { chat_id: x.id, text: '🏆 ' + tr(wl, 'You won Lucky Spin round {0}!', won[n]) + '\n' + tr(wl, 'This was a free round, so there is no prize.'), reply_markup: button(wl, '/app#spin', tr(wl, 'Lucky Spin')) }); } catch (e) { log('won', e.message); } }
        if (!last[n]) { if (x.t) set.run(x.last, 0, x.id, x.k); continue; }           // everything was read, so the next message may alert at once
        if (last[n] <= x.last || now - x.t < 600) continue;                          // at most one alert in ten minutes while unread
        const l = langOf({ chat: { id: x.id } });
        try { await tg('sendMessage', { chat_id: x.id, text: tr(l, 'There is news in your HTMLCOIN orders.'), reply_markup: orders(l) }); set.run(last[n], now, x.id, x.k); await sleep(50); } catch (e) { log('alert', e.message); if (e.code === 403) await alertOff(x.id); else if (e.wait) await sleep(e.wait * 1000); }
      }
    }
  } catch (e) { log('alerts', e.message); }
  try { await groupNews(); } catch (e) { log('group', e.message); }
  setTimeout(alertLoop, EVERY).unref();
})();
const last = new Map(); setInterval(() => last.clear(), 60000).unref();
async function onMessage(m) {
  const text = (m.text || m.caption || '').trim(), chat = m.chat.id; if (!text) return;
  const l = langOf(m), say = (t, kb) => tg('sendMessage', { chat_id: chat, text: t, reply_markup: kb, link_preview_options: { is_disabled: true } });
  if (hasSecret(text)) { let gone = true; try { await tg('deleteMessage', { chat_id: chat, message_id: m.message_id }); } catch { gone = false; } if (gone) await say(BOT[l].bad); return; }
  if (m.chat.type !== 'private') return await onGroup(m);   // quiet in groups except for the admin command
  const n = (last.get(chat) || 0) + 1; last.set(chat, n); if (n > 20) { if (n === 21) await say(tr(l, 'Too many tries. Please wait and try again.')); return; }
  const [cmd, arg] = text.split(/\s+/), c = cmd.startsWith('/') ? cmd.slice(1).split('@')[0].toLowerCase() : '';
  try {
    if (c === 'login') return await say(tr(l, 'Press the button, open your wallet and tap "Connect to the bot". Your keys stay on your device.'), await login(l, chat));
    if (c === 'start' && /^n_[0-9a-f]{32}$/.test(arg || '')) return await say(await alertOn(l, chat, arg.slice(2)), orders(l));
    if (c === 'alerts') return await alertOff(chat) ? await say(tr(l, 'Order alerts are off.')) : await say(tr(l, 'Get order alerts on Telegram'), orders(l));
    if (c === 'start') return await say(BOT[l].hi + '\n\n' + help(l) + '\n\n' + tr(l, 'Never send your 12 words, private key or password.'), { inline_keyboard: [...button(l).inline_keyboard, ...(await login(l, chat)).inline_keyboard] });
    if (c === 'help') return await say(help(l) + '\n\n' + tr(l, 'Never send your 12 words, private key or password.'), button(l));
    if (c === 'language') return await say('Choose your language', { inline_keyboard: Object.entries(NAMES).reduce((r, [k, n], i) => { if (i % 3 === 0) r.push([]); r[r.length - 1].push({ text: n, callback_data: 'l:' + k }); return r; }, []) });
    if (c === 'stats') {
      const s = await hub('/api/status'), r = await hub('/api/hrc20'), one = (k, x) => button(l, x, tr(l, k)).inline_keyboard[0][0], row = x => x.symbol + '  ' + x.name + '  👛 ' + ((x.holders ?? x.wallets) ?? '…').toLocaleString('en-US');
      return await say(['📊 ' + tr(l, 'Statistics'), '', await status(l), s.height ? tr(l, 'Newest block: {0}', s.height.toLocaleString('en-US')) : '', '', '🪙 ' + tr(l, 'Listed tokens') + ': ' + r.tokens.length, ...r.tokens.slice(0, 5).map(row), '', tr(l, 'All HRC20 tokens on the chain') + ': ' + (r.tokens.length + r.others.length), ...r.others.slice(0, 5).map(x => row(x) + '  ⚠️ ' + tr(l, 'Not checked'))].join('\n'),
        { inline_keyboard: [[one('Wallet', '/app#wallet'), one('HRC20 tokens', '/app#tokens')], [one('New token', '/app#launch'), one('List your token', '/app#list')]] });
    }
    if (c === 'stake') return await say('🔒 ' + tr(l, 'Staking') + '\n\n' + tr(l, 'You can stake today with the HTMLCOIN desktop wallet: keep it open and unlocked for staking. Staking from this wallet needs a network update, which we are preparing.'), button(l, '/help', tr(l, 'Help book')));
    if (c === 'app') return await say('HTMLCOIN', button(l));
    if (c === 'status') return await say(await status(l), button(l, '/app#home'));
    if (c === 'card' || c === 'pets') return await say(tr(l, c === 'card' ? 'Share your contact details with one link or QR code.' : 'Keep health records and make a page that helps if a pet gets lost.'), button(l, '/app#' + c, tr(l, c === 'card' ? 'Digital card' : 'Pets')));
    if (c === 'market') return await say(tr(l, 'Services, jobs and items for sale'), button(l, '/app#market', tr(l, 'Market')));
    if (c === 'spin') return await say(tr(l, 'The wheel turns when 10 players join, or 10 minutes after the second player.'), button(l, '/app#spin', tr(l, 'Lucky Spin')));
    if (c === 'faq') return await say(tr(l, 'Help book'), button(l, '/help', tr(l, 'Help book')));
    if (c === 'vote' || c === 'launch') { const o = (await hub('/api/status')).open; if (!o[c === 'vote' ? 'dao' : 'launch']) return await say(tr(l, 'Coming soon') + '\n\n' + tr(l, c === 'vote' ? 'Together with the launchpad we will start a DAO, a decentralised autonomous organisation. The community will decide on HTMLCOIN together.' : 'We are bringing a launchpad to HTMLCOIN. New HRC20 tokens will start here.') + '\n\n' + tr(l, 'The opening date will be announced in the news.'), button(l, '/app#news', tr(l, 'News'))); }
    if (c === 'vote') { const x = (await hub('/api/m/dao')).items.filter(p => p.state === 'open').slice(0, 5); return await say(x.length ? x.map(p => '• ' + p.title + '\n' + tr(l, 'Ends on {0}', day(l, p.ends))).join('\n\n') : tr(l, 'No proposals yet.'), button(l, '/app#dao', tr(l, 'Voting'))); }
    if (c === 'launch') return await say(tr(l, 'Make your own HRC20 token after the team has checked your project.'), button(l, '/app#launch', tr(l, 'Launchpad')));
    if (c === 'alltokens') { const r = await hub('/api/hrc20'), f = x => '/token ' + x.symbol + '  ' + x.name; return await say([tr(l, 'Listed tokens') + ':', ...r.tokens.map(f), '', tr(l, 'All HRC20 tokens on the chain') + ' (' + r.others.length + '):', ...r.others.slice(0, 25).map(f), '', '⚠️ ' + tr(l, 'Anyone can make a token with any name. Compare the contract before you trust one.')].join('\n'), button(l, '/app#tokens', tr(l, 'HRC20 tokens'))); }
    if (c === 'list') { const r = await hub('/api/hrc20'); return r.listing ? await say(tr(l, 'List your token') + '\n\n' + (r.fee === '0' ? tr(l, 'Listing is free. The team checks each token first.') : tr(l, 'Listing fee') + ': ' + units(r.fee, 8) + ' HTML\n' + tr(l, 'The team checks the token first. You pay the fee only after that.')), button(l, '/app#list', tr(l, 'List your token'))) : await say(tr(l, 'List your token') + '\n\n' + tr(l, 'Coming soon'), button(l, '/app#tokens', tr(l, 'HRC20 tokens'))); }
    if (c === 'support') return await say(tr(l, 'Ask the team'), button(l, '/app#support', tr(l, 'Support')));
    if (c === 'news') { const x = (await hub('/api/desk/news')).news.slice(0, 3); return await say(x.length ? x.map(i => tr(l, i.title) + '\n\n' + i.body.split('\n').map(y => tr(l, y)).join('\n').slice(0, 1200)).join('\n\n———\n\n') : tr(l, 'No news yet.'), button(l, '/app#news', tr(l, 'News'))); }
    if (c === 'logout' || c === 'forget') { db.prepare('DELETE FROM chats WHERE id=?').run(chat); return await say(BOT[l].forgot); }
    const saved = db.prepare('SELECT address FROM chats WHERE id=?').get(chat), mine = saved && saved.address, good = x => /^[A-Za-z0-9]{20,64}$/.test(x) && decodeAddress(x);
    if (c === 'token') return await say(await token(l, arg || '', mine));
    if (c && !['balance', 'hrc20', 'tokens', 'wallet'].includes(c)) return await say(help(l));
    const a = c ? (c === 'wallet' ? null : arg) || mine : text;
    if (!a) return await say(tr(l, 'Send /login first, or send an address that starts with H.'), await login(l, chat));
    if (!good(a)) return await say(tr(l, 'This is not an HTMLCOIN address.') + '\n\n' + help(l), button(l));
    if (c === 'wallet') return await say(a, button(l, '/app#wallet', tr(l, 'Wallet')));
    if (c === 'hrc20' || c === 'tokens') return await say(await hrc20(l, a));
    if (!mine) remember(chat, a);
    await say(await balance(l, a) + (mine ? '' : '\n\n' + BOT[l].saved), button(l, '/app#wallet', tr(l, 'Wallet')));
  } catch (e) { log('message', e.message); await say(tr(l, 'The node is busy or offline. Try again soon.')).catch(() => {}); }
}
async function onChoice(q) {
  const l = String(q.data || '').slice(2), chat = q.message && q.message.chat; await tg('answerCallbackQuery', { callback_query_id: q.id }).catch(() => {});
  if (!chat || chat.type !== 'private' || !NAMES[l]) return;
  db.prepare('INSERT INTO lang VALUES(?,?) ON CONFLICT(id) DO UPDATE SET l=excluded.l').run(chat.id, l); await tg('sendMessage', { chat_id: chat.id, text: help(l), reply_markup: { inline_keyboard: [[{ text: BOT[l].open, web_app: { url: SITE + '/?tg=1&lang=' + l } }]] } });
}
async function setup() {
  const me = await tg('getMe'); log('bot @' + me.username); NAME = String(me.username).toLowerCase();
  await tg('deleteWebhook', { drop_pending_updates: false });
  await tg('setChatMenuButton', { menu_button: { type: 'web_app', text: 'HTMLCOIN', web_app: { url: SITE + '/?tg=1' } } });
const list = l => CMDS.map(([command, d]) => ({ command, description: command === 'help' ? tr(l, 'Start here') : tr(l, d) }));
  await tg('setMyCommands', { commands: list('en') });
  // Earlier versions set the menu per language. Remove those, so the menu is in English for everyone.
  for (const l of Object.keys(BOT)) if (l !== 'en') try { await tg('deleteMyCommands', { language_code: l }); } catch (e) { log('commands', l, e.message); }
}
let stop = false; for (const s of ['SIGTERM', 'SIGINT']) process.on(s, () => { stop = true; process.exit(0); });
for (;;) { try { await setup(); break; } catch (e) { log('setup', e.message); if (e.code === 401 || e.code === 404) { log('The token was refused. Set it again.'); await sleep(300000); } else await sleep(10000); } }
const kv = db.prepare('SELECT v FROM kv WHERE k=?'), put = db.prepare('INSERT INTO kv(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v');
let off = Number((kv.get('offset') || { v: 0 }).v);
while (!stop) {
  try {
    const u = await tg('getUpdates', { offset: off, timeout: 50, allowed_updates: ['message', 'callback_query'] }, 65000);
    for (const x of u) { off = x.update_id + 1; put.run('offset', String(off)); if (x.callback_query) try { await onChoice(x.callback_query); } catch (e) { log('choice', e.message); } if (x.message) try { await onMessage(x.message); } catch (e) { log('send', e.message); } }
  } catch (e) { log('poll', e.message); await sleep((e.wait || 5) * 1000); }
}
