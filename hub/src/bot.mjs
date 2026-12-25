// HTMLCOIN Telegram bot. It opens the site as an app inside Telegram and answers with public balances. It never needs a key or phrase.
import { DatabaseSync } from 'node:sqlite';
import { decodeAddress } from './wallet.mjs';
import { hasSecret } from './desk.mjs';
import { units } from './num.mjs';
import { inLang as tr, has } from './i18n.mjs';
import { BOT } from './botlang.mjs';
const TOKEN = process.env.TG_TOKEN || '', API = process.env.TG_API || 'https://api.telegram.org', HUB = process.env.HUB_URL || 'http://htmlcoin-web:8799', SITE = process.env.SITE_URL || 'https://htmlcoin.digitalbloomco.us';
const hide = s => String(s).split(TOKEN || '\0').join('***'), log = (...a) => console.log(new Date().toISOString(), ...a.map(hide)), sleep = ms => new Promise(r => setTimeout(r, ms));
async function tg(method, body = {}, ms = 20000) {
  const r = await fetch(`${API}/bot${TOKEN}/${method}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(ms) }), j = await r.json();
  if (!j.ok) { const e = new Error(method + ': ' + j.description); e.code = j.error_code; e.wait = j.parameters && j.parameters.retry_after; throw e; } return j.result;
}
if (process.argv[2] === 'check') { try { const me = await tg('getMe'); console.log('OK: bot @' + me.username); process.exit(0); } catch (e) { console.log('STOP: Telegram did not accept this token (' + hide(e.message) + ')'); process.exit(1); } }
const db = new DatabaseSync((process.env.DATA_DIR || '/data') + '/bot.db');
db.exec('PRAGMA journal_mode=WAL; PRAGMA temp_store=MEMORY; CREATE TABLE IF NOT EXISTS chats(id INTEGER PRIMARY KEY, address TEXT NOT NULL); CREATE TABLE IF NOT EXISTS kv(k TEXT PRIMARY KEY, v TEXT NOT NULL);');
const hub = async p => { const r = await fetch(HUB + p, { signal: AbortSignal.timeout(20000) }), j = await r.json(); if (!r.ok) throw new Error(j.error || 'hub'); return j; };
const day = (l, t) => new Date(t * 1000).toLocaleDateString(l === 'en' ? 'en-GB' : l, { calendar: 'gregory', timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric' });
const langOf = m => { const c = String((m.from && m.from.language_code) || 'en').toLowerCase().replace(/^fil/, 'tl').slice(0, 2); return has(c) ? c : 'en'; };
const button = (l, hash = '/', text) => ({ inline_keyboard: [[{ text: text || BOT[l].open, web_app: { url: SITE + hash.replace(/^([^#]*)/, '$1?tg=1') } }]] });
const TXT = { syncing: 'Copying the chain', paused: 'Chain is paused', live: 'Chain is running', offline: 'Node is offline' };
async function status(l) { const s = await hub('/api/status'), t = [tr(l, TXT[s.state] || TXT.offline)]; if (s.height) t.push(tr(l, '{0}% copied. Latest block here: {1}. Connected nodes: {2}.', Math.min(100, s.height / s.target * 100).toFixed(1), day(l, s.tipTime), s.peers)); return t.join('\n'); }
async function balance(l, a) {
  const d = decodeAddress(a), r = await hub('/api/address/' + a), t = [a, units(r.balance, 8) + ' HTML'];
  if (r.immature !== '0') t.push(tr(l, 'Still maturing from staking or mining: {0} HTML', units(r.immature, 8)));
  if (d.kind === 'key') try { for (const x of (await hub('/api/tokens/' + d.hash)).tokens) if (x.balance !== '0') t.push(units(x.balance, x.decimals) + ' ' + x.symbol); } catch { t.push(tr(l, 'Token balances could not be loaded.')); }
  t.push('', r.state === 'syncing' && r.tipTime ? tr(l, 'Not final. Our node has copied blocks up to {0}, so newer coins are not counted yet.', day(l, r.tipTime)) : r.state === 'paused' ? tr(l, 'Balance on {0}, the latest block we have.', day(l, r.tipTime)) : r.state === 'offline' ? tr(l, 'The node is offline, so this may be old.') : '');
  return t.join('\n').trim();
}
const last = new Map(); setInterval(() => last.clear(), 60000).unref();
async function onMessage(m) {
  const text = (m.text || m.caption || '').trim(), chat = m.chat.id; if (!text) return;
  const l = langOf(m), say = (t, kb) => tg('sendMessage', { chat_id: chat, text: t, reply_markup: kb, link_preview_options: { is_disabled: true } });
  if (hasSecret(text)) { let gone = true; try { await tg('deleteMessage', { chat_id: chat, message_id: m.message_id }); } catch { gone = false; } if (gone) await say(BOT[l].bad); return; }
  if (m.chat.type !== 'private') return;   // the bot stays quiet in groups
  const n = (last.get(chat) || 0) + 1; last.set(chat, n); if (n > 20) { if (n === 21) await say(tr(l, 'Too many tries. Please wait and try again.')); return; }
  const [cmd, arg] = text.split(/\s+/), c = cmd.startsWith('/') ? cmd.slice(1).split('@')[0].toLowerCase() : '';
  try {
    if (c === 'start' || c === 'help' || c === 'app') return await say(BOT[l].hi + '\n\n' + tr(l, 'Never send your 12 words, private key or password.'), button(l));
    if (c === 'status') return await say(await status(l), button(l, '/app#home'));
    if (c === 'support') return await say(tr(l, 'Ask the team'), button(l, '/app#support', tr(l, 'Support')));
    if (c === 'news') { const x = (await hub('/api/desk/news')).news.slice(0, 3); return await say(x.length ? x.map(i => i.title + '\n' + i.body.slice(0, 900)).join('\n\n') : tr(l, 'No news yet. Updates about the restart will appear here.'), button(l, '/app#news', tr(l, 'News'))); }
    if (c === 'forget') { db.prepare('DELETE FROM chats WHERE id=?').run(chat); return await say(BOT[l].forgot); }
    const saved = db.prepare('SELECT address FROM chats WHERE id=?').get(chat), a = c === 'balance' ? arg || (saved && saved.address) : c ? null : text;
    if (!a) return await say(BOT[l].hi, button(l));
    if (!/^[A-Za-z0-9]{20,64}$/.test(a) || !decodeAddress(a)) return await say(tr(l, 'This is not an HTMLCOIN address.') + '\n\n' + BOT[l].hi, button(l));
    const t = await balance(l, a), fresh = !saved || saved.address !== a;
    if (fresh) db.prepare('INSERT INTO chats(id,address) VALUES(?,?) ON CONFLICT(id) DO UPDATE SET address=excluded.address').run(chat, a);
    await say(t + (fresh ? '\n\n' + BOT[l].saved : ''), button(l, '/app#wallet', tr(l, 'Wallet')));
  } catch (e) { log('message', e.message); await say(tr(l, 'The node is busy or offline. Try again soon.')).catch(() => {}); }
}
async function setup() {
  const me = await tg('getMe'); log('bot @' + me.username);
  await tg('deleteWebhook', { drop_pending_updates: false });
  await tg('setChatMenuButton', { menu_button: { type: 'web_app', text: 'HTMLCOIN', web_app: { url: SITE + '/?tg=1' } } });
  await tg('setMyCommands', { commands: [['app', 'Open HTMLCOIN'], ['balance', 'Balance of your address'], ['status', 'Network status'], ['news', 'News from the team'], ['support', 'Ask the team'], ['forget', 'Delete your saved address']].map(([command, description]) => ({ command, description })) });
}
let stop = false; for (const s of ['SIGTERM', 'SIGINT']) process.on(s, () => { stop = true; process.exit(0); });
for (;;) { try { await setup(); break; } catch (e) { log('setup', e.message); if (e.code === 401 || e.code === 404) { log('The token was refused. Set it again.'); await sleep(300000); } else await sleep(10000); } }
const kv = db.prepare('SELECT v FROM kv WHERE k=?'), put = db.prepare('INSERT INTO kv(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v');
let off = Number((kv.get('offset') || { v: 0 }).v);
while (!stop) {
  try {
    const u = await tg('getUpdates', { offset: off, timeout: 50, allowed_updates: ['message'] }, 65000);
    for (const x of u) { off = x.update_id + 1; put.run('offset', String(off)); if (x.message) try { await onMessage(x.message); } catch (e) { log('send', e.message); } }
  } catch (e) { log('poll', e.message); await sleep((e.wait || 5) * 1000); }
}
