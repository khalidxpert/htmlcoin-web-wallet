// Wallet sign-in, digital card and pets.
import { secp256k1 } from '@noble/curves/secp256k1.js';
import { sha256 } from '@noble/hashes/sha2.js';
import * as W from './wallet.mjs';
import { hasSecret, when } from './desk.mjs';
import { t, errText, lang } from './i18n.mjs';
import { post, inTelegram } from './tg.mjs';
import { NETS } from './nets.mjs';
const raw = x => document.createTextNode(x), KEY = 'hcMember', enc = new TextEncoder();
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };
const pack = s => { const b = enc.encode(s); return b.length < 253 ? [b.length, ...b] : [253, b.length & 255, b.length >> 8, ...b]; };
// The same signature that "signmessage" of the HTMLCOIN wallet makes.
export function signMessage(sec, text) {
  const { priv } = sec.type === 'wif' ? W.fromWif(sec.wif) : W.fromWords(sec.words, sec.pass, sec.index), h = sha256(sha256(new Uint8Array([...pack('HTMLCOIN Signed Message:\n'), ...pack(text)])));
  const s = secp256k1.sign(h, priv, { prehash: false, format: 'recovered' }), short = sec.type !== 'wif' || W.fromWif(sec.wif).compressed; s[0] += 27 + (short ? 4 : 0); return btoa(String.fromCharCode(...s));
}
export const day = d => d ? new Date(d + 'T00:00:00Z').toLocaleDateString(lang() === 'en' ? 'en-GB' : lang(), { calendar: 'gregory', timeZone: 'UTC', day: 'numeric', month: 'short', year: 'numeric' }) : '';
const KINDS = ['Dog', 'Cat', 'Bird', 'Rabbit', 'Horse', 'Other'];
export function members({ h, show, errBox, busy, load, qr }) {
  let again = null;
  const api = async (p, body) => { const m = read(), r = await fetch('/api/m/' + p, { headers: { 'X-Member': m ? m.key : '', ...(body ? { 'Content-Type': 'application/json' } : {}) }, ...(body ? { method: 'POST', body: JSON.stringify(body) } : {}) }), j = await r.json(); if (r.ok) return j; if (r.status === 401 && m) { localStorage.removeItem(KEY); if (again) again(); } throw new Error(j.error || 'Something went wrong. Please try again.'); };
  const field = (id, label, value, a = {}) => { const { area, ...rest } = a; const e = h(area ? 'textarea' : 'input', { id, ...rest }); e.value = value || ''; return [h('label', { for: id }, label), e]; };
  const tick = (id, label, on) => { const e = h('input', { type: 'checkbox', id }); e.checked = !!on; return h('label', { class: 'ck', for: id }, e, h('span', {}, label)); };
  const val = id => document.getElementById(id).value.trim(), on = id => document.getElementById(id).checked;
  const guard = o => { if (hasSecret(Object.values(o).filter(x => typeof x === 'string' && x.length < 2000).join(' \n '))) throw new Error('Your message contains a wallet phrase or private key. Remove it. Support never needs it.'); return o; };
  function signIn(back) {
    again = () => signIn(back); const w = load(), title = h('h2', {}, 'Sign in with your wallet');
    if (!w) return show(title, h('div', { class: 'c' }, h('p', {}, 'Create or open a wallet first.'), h('div', { class: 'row' }, h('button', { onclick: () => { location.hash = 'wallet'; } }, 'Wallet'))));
    const p = h('input', { id: 'pw', type: 'password', autocomplete: 'current-password' }), err = errBox(), btn = h('button', {}, 'Sign in');
    btn.onclick = () => busy(btn, err, async () => { const sec = await W.unseal(w.box, p.value), { code } = await api('code'), text = `HTMLCOIN sign-in\nSite: ${location.host}\nAddress: ${w.address}\nCode: ${code}\nThis does not move any coins.`;
      localStorage.setItem(KEY, JSON.stringify(await api('login', { address: w.address, code, signature: signMessage(sec, text) }))); back(); });
    show(title, h('div', { class: 'c' }, h('p', {}, 'Your wallet signs a short message to prove the address is yours. No coins move and no fee is paid.'), h('div', { class: 'addr' }, raw(w.address)), h('label', { for: 'pw' }, 'Password'), p, err, h('div', { class: 'row' }, btn)));
  }
  const signed = back => { const m = read(), w = load(); if (m && (!w || w.address === m.address)) { again = () => signIn(back); return true; } signIn(back); return false; };
  const out = back => h('div', { class: 'row' }, h('button', { class: 'b', onclick: async () => { await api('logout', {}).catch(() => {}); localStorage.removeItem(KEY); back(); } }, 'Sign out'));
  // Shrinks a picture on this device. Drawing it again also removes its location and camera details.
  function photoField(old) {
    let v; const img = h('img', { class: 'ph', alt: '' }), inp = h('input', { type: 'file', id: 'photo', accept: 'image/jpeg,image/png,image/webp' }), err = errBox(), rm = h('button', { class: 'b', onclick: () => { v = null; inp.value = ''; paint(''); } }, 'Remove photo');
    const paint = u => { img.hidden = rm.hidden = !u; if (u) img.src = u; };
    inp.onchange = async () => { err.textContent = ''; const f = inp.files[0]; if (!f) return; try { const b = await createImageBitmap(f), k = Math.min(1, 700 / Math.max(b.width, b.height)), c = h('canvas', { width: Math.max(1, Math.round(b.width * k)), height: Math.max(1, Math.round(b.height * k)) }), x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(b, 0, 0, c.width, c.height); let q = .86, d; do { d = c.toDataURL('image/jpeg', q); q -= .15; } while (d.length > 380000 && q > .2); v = d.split(',')[1]; paint(d); } catch { inp.value = ''; err.textContent = t('This photo cannot be used. Choose a JPG or PNG picture.'); } };
    paint(old); return { el: [h('label', { for: 'photo' }, 'Photo'), img, inp, err, rm], get: () => v === undefined ? {} : { photo: v } };
  }
  const copy = u => { const b = h('button', { class: 'b' }, 'Copy link'); b.onclick = async () => { try { await navigator.clipboard.writeText(u); b.textContent = t('Copied'); } catch { b.textContent = t('Select and copy it by hand'); } setTimeout(() => { b.textContent = t('Copy link'); }, 1800); }; return b; };
  const share = u => h('div', { class: 'c' }, qr(u), h('div', { class: 'addr' }, raw(u)), h('div', { class: 'row' }, h('a', { class: 'btn', href: u }, 'View page'), copy(u)));
  const wrong = e => show(h('div', { class: 'c' }, h('p', { class: 'err', role: 'alert' }, errText(e.message))));
  async function card(saved) {
    if (!signed(card)) return; show(h('h2', {}, 'Digital card'), h('p', {}, 'Loading…')); let c; try { c = (await api('card')).card; } catch (e) { return read() ? wrong(e) : null; }
    const d = c || {}, ph = photoField(d.photo), err = errBox(), btn = h('button', {}, 'Save'), short = u => (u || '').replace(/^https:\/\/(www\.)?/, '');
    const col = h('div', { class: 'cols' }, [0, 1, 2, 3, 4, 5].map(i => { const r = h('input', { type: 'radio', name: 'col', value: i, 'aria-label': t('Colour') + ' ' + (i + 1) }); r.checked = i === (d.color || 0); return h('label', { class: 'th' + i }, r); }));
    btn.onclick = () => busy(btn, err, async () => { const o = { slug: val('slug').toLowerCase(), color: col.querySelector('input:checked').value, showAddress: on('sa') }; for (const k of ['name', 'role', 'company', 'bio', 'phone', 'email', 'web', 'city', ...Object.keys(NETS)]) o[k] = val('f-' + k); if (!o.name) throw new Error('Write a name.'); await api('card', { ...guard(o), ...ph.get() }); card(true); });
    const f = (k, l, a) => field('f-' + k, l, d[k], a);
    show(h('h2', {}, 'Digital card'), saved && h('div', { class: 'c warn', role: 'status' }, h('b', {}, 'Saved')), c && share(location.origin + '/c/' + c.slug), h('div', { class: 'c' }, h('p', { class: 'm' }, 'Anyone with the link can see this page. Add only what you want to share.'), ph.el, f('name', 'Name', { maxlength: 80 }), f('role', 'Job or title', { maxlength: 80 }), f('company', 'Company', { maxlength: 80 }), f('bio', 'About', { area: true, maxlength: 600 }), f('phone', 'Phone', { type: 'tel', maxlength: 30 }), f('email', 'Email', { type: 'email', maxlength: 120 }), f('web', 'Website', { maxlength: 200 }), f('city', 'City', { maxlength: 60 }), Object.entries(NETS).map(([k, l]) => field('f-' + k, raw(l), short(d[k]), { maxlength: 200, autocapitalize: 'none' })),
      field('slug', 'Card link', d.slug, { maxlength: 40, autocapitalize: 'none', spellcheck: 'false' }), h('p', { class: 'm' }, 'Use 3 to 40 small letters, numbers or dashes.'), h('p', { class: 'lb' }, 'Colour'), col, tick('sa', 'Show my HTMLCOIN address', d.address), err, h('div', { class: 'row' }, btn, c && h('button', { class: 'b', onclick: () => { if (confirm(t('Delete this for good?'))) busy(btn, err, async () => { await api('card', { remove: 1 }); card(); }); } }, 'Delete'))), out(card));
  }
  async function pets() {
    const lost = h('div'); fetch('/api/m/lost').then(r => r.json()).then(j => lost.replaceChildren(...(j.pets.length ? j.pets.map(p => h('a', { class: 'c petrow', href: '/p/' + p.tag }, p.photo && h('img', { src: p.photo, alt: '', loading: 'lazy' }), h('span', {}, h('b', {}, raw(p.name)), h('span', { class: 'm' }, raw([t(p.kind), p.breed, p.city].filter(Boolean).join(', ')))))) : [h('div', { class: 'c' }, 'No pets are marked as lost.')]))).catch(() => {});
    const m = read(), w = load(), foot = [h('h2', {}, 'Lost pets'), lost]; again = () => pets();
    if (!m || (w && w.address !== m.address)) return show(h('h2', {}, 'Pets'), h('div', { class: 'c' }, h('p', {}, 'Keep health records and make a page that helps if a pet gets lost.'), h('div', { class: 'row' }, h('button', { onclick: () => signIn(pets) }, 'Sign in with your wallet'))), foot);
    let list; try { list = (await api('pets')).pets; } catch (e) { return read() ? wrong(e) : null; }
    show(h('h2', {}, 'Pets'), list.map(p => h('button', { class: 'b pick petrow', onclick: () => pet(p) }, p.photo && h('img', { src: p.photo, alt: '' }), h('span', {}, h('b', {}, raw(p.name)), h('span', {}, raw([t(p.kind), p.breed, p.lost ? t('LOST') : ''].filter(Boolean).join(', ')))))), h('div', { class: 'row' }, list.length < 5 && h('button', { onclick: () => pet(null) }, 'Add a pet')), out(pets), foot);
  }
  const reopen = async id => { const p = (await api('pets')).pets.find(x => x.id === id); p ? pet(p) : pets(); };
  function pet(p) {
    const d = p || { kind: 'Dog' }, ph = photoField(d.photo), err = errBox(), btn = h('button', {}, 'Save'), kind = h('select', { id: 'pk' }, KINDS.map(k => h('option', { value: k }, k))); kind.value = d.kind;
    btn.onclick = () => busy(btn, err, async () => { const o = { kind: kind.value, showPhone: on('sp'), lost: on('lo') }; for (const k of ['name', 'breed', 'born', 'city', 'phone', 'bio']) o[k] = val('p-' + k); if (!o.name) throw new Error('Write a name.'); await api('pet', { ...guard(o), ...ph.get(), ...(p ? { id: p.id } : {}) }); p ? await reopen(p.id) : pets(); });
    const f = (k, l, a) => field('p-' + k, l, d[k], a), form = h('div', { class: 'c' }, h('p', { class: 'm' }, 'Anyone with the link can see this page. Add only what you want to share.'), ph.el, f('name', 'Name', { maxlength: 60 }), h('label', { for: 'pk' }, 'Animal'), kind, f('breed', 'Breed', { maxlength: 60 }), f('born', 'Date of birth', { type: 'date' }), f('city', 'City', { maxlength: 60 }), f('bio', 'About', { area: true, maxlength: 600 }), f('phone', 'Phone', { type: 'tel', maxlength: 30 }), tick('sp', "Show my phone number on the pet's page", d.showPhone), tick('lo', 'This pet is lost', d.lost), err, h('div', { class: 'row' }, btn, h('button', { class: 'b', onclick: pets }, 'Back'), p && h('button', { class: 'b', onclick: () => { if (confirm(t('Delete this for good?'))) busy(btn, err, async () => { await api('pet', { id: p.id, remove: 1 }); pets(); }); } }, 'Delete')));
    if (!p) return show(h('h2', {}, 'Add a pet'), form);
    const e2 = errBox(), add = h('button', {}, 'Add'), rk = h('select', { id: 'rk' }, ['Vaccination', 'Vet visit', 'Medicine', 'Other'].map(k => h('option', { value: k }, k)));
    add.onclick = () => busy(add, e2, async () => { await api('record', guard({ pet: p.id, kind: rk.value, title: val('rt'), date: val('rd'), due: val('ru') })); await reopen(p.id); });
    show(h('h2', {}, raw(p.name)), share(location.origin + '/p/' + p.tag), form, h('h2', {}, 'Health records'), h('div', { class: 'c' }, h('p', { class: 'm' }, 'Only you can see these records.'), p.records.map(r => h('div', { class: 'tok' }, h('span', {}, h('b', {}, raw(r.title)), h('br'), h('span', { class: 'm' }, raw([t(r.kind), day(r.date), r.due && t('Next date') + ': ' + day(r.due)].filter(Boolean).join(', ')))), h('button', { class: 'b sm', onclick: () => busy(add, e2, async () => { await api('record', { pet: p.id, remove: r.id }); await reopen(p.id); }) }, 'Delete'))), h('label', { for: 'rk' }, 'Health records'), rk, field('rt', 'Details', '', { maxlength: 120 }), field('rd', 'Date', '', { type: 'date' }), field('ru', 'Next date', '', { type: 'date' }), e2, h('div', { class: 'row' }, add)));
  }
  const TYPES = { service: ['Services', 'I offer a service'], job: ['Jobs', 'I need someone for a job'], sale: ['For sale', 'I am selling something'] }, CATS = ['Design', 'Programming', 'Writing', 'Translation', 'Marketing', 'Electronics', 'Home and garden', 'Clothes', 'Other'];
  const line = x => [t(TYPES[x.type][0]), t(x.cat), x.city].filter(Boolean).join(', ');
  async function market() {
    again = () => market(); show(h('h2', {}, 'Services, jobs and items for sale'), h('p', {}, 'Loading…')); let all; try { const r = await fetch('/api/m/market'); all = (await r.json()).items; } catch (e) { return wrong(e); }
    let type = ''; const box = h('div'), find = h('input', { id: 'mq', type: 'search', placeholder: t('Search'), 'aria-label': t('Search') }), tabs = h('div', { class: 'row' });
    const paint = () => { for (const b of tabs.children) { const o = b.dataset.t === type; b.className = o ? 'sm' : 'b sm'; b.setAttribute('aria-pressed', o); } const w = find.value.trim().toLowerCase(), x = all.filter(i => (!type || i.type === type) && (!w || (i.title + ' ' + i.about + ' ' + i.city + ' ' + t(i.cat)).toLowerCase().includes(w)));
      box.replaceChildren(...(x.length ? x.map(i => h('a', { class: 'c petrow', href: '/l/' + i.tag }, i.photo && h('img', { src: i.photo, alt: '', loading: 'lazy' }), h('span', {}, h('b', {}, raw(i.title)), h('span', { class: 'm' }, raw(line(i))), h('span', { class: 'pr' }, i.price ? raw(i.price) : 'Price to be agreed'), i.rating.n > 0 && h('span', { class: 'm' }, raw(stars(i.rating)))))) : [h('div', { class: 'c' }, 'No listings here yet.')])); };
    for (const [k, l] of [['', 'Market'], ...Object.entries(TYPES).map(([k, v]) => [k, v[0]])]) tabs.append(h('button', { 'data-t': k, onclick: () => { type = k; paint(); } }, l)); find.oninput = paint;
    show(h('h2', {}, 'Services, jobs and items for sale'), h('div', { class: 'row' }, h('button', { onclick: () => orders() }, 'Orders and chats'), h('button', { class: 'b', onclick: () => mine() }, 'My listings')), tabs, h('p', {}, find), box, h('p', { class: 'm' }, 'HTMLCOIN does not hold payments or check listings. Do not pay a stranger in advance.')); paint();
  }
  async function mine() {
    if (!signed(mine)) return; let l; try { l = (await api('listings')).items; } catch (e) { return read() ? wrong(e) : null; }
    show(h('h2', {}, 'My listings'), l.map(i => h('button', { class: 'b pick petrow', onclick: () => edit(i) }, i.photo && h('img', { src: i.photo, alt: '' }), h('span', {}, h('b', {}, raw(i.title)), h('span', {}, raw(i.until * 1000 < Date.now() ? t('Closed') : line(i)))))), h('div', { class: 'row' }, l.length < 10 && h('button', { onclick: () => edit(null) }, 'Add a listing'), h('button', { class: 'b', onclick: market }, 'Back')), h('p', { class: 'm' }, 'A listing closes by itself after 60 days.'), out(market));
  }
  function edit(x) {
    const d = x || { type: 'service', cat: 'Design' }, ph = photoField(d.photo), err = errBox(), btn = h('button', {}, 'Save'), sel = (id, o, v) => { const e = h('select', { id }, o.map(([k, l]) => h('option', { value: k }, l))); e.value = v; return e; }, ty = sel('lt', Object.entries(TYPES).map(([k, v]) => [k, v[1]]), d.type), ca = sel('lc', CATS.map(c => [c, c]), d.cat), f = (k, l, a) => field('l-' + k, l, k === 'telegram' ? (d[k] || '').replace('https://t.me/', '@') : d[k], a);
    btn.onclick = () => busy(btn, err, async () => { const o = { type: ty.value, cat: ca.value }; for (const k of ['title', 'about', 'price', 'city', 'telegram', 'email', 'phone']) o[k] = val('l-' + k); if (!o.title || !o.about) throw new Error('Write a title and a description.'); await api('listing', { ...guard(o), ...ph.get(), ...(x ? { id: x.id } : {}) }); mine(); });
    show(h('h2', {}, x ? raw(x.title) : 'Add a listing'), x && share(location.origin + '/l/' + x.tag), h('div', { class: 'c' }, h('p', { class: 'm' }, 'Do not list anything illegal, weapons, drugs, adult content or investment offers.'), h('label', { for: 'lt' }, 'Topic'), ty, h('label', { for: 'lc' }, 'Category'), ca, f('title', 'Title', { maxlength: 90 }), f('about', 'Details', { area: true, maxlength: 1500 }), f('price', 'Price', { maxlength: 40 }), f('city', 'City', { maxlength: 60 }), ph.el, h('h3', {}, 'Contact'), h('p', { class: 'm' }, 'Only signed-in members can see your contact details.'), f('telegram', raw('Telegram'), { maxlength: 80, autocapitalize: 'none' }), f('email', 'Email', { type: 'email', maxlength: 120 }), f('phone', 'Phone', { type: 'tel', maxlength: 30 }), err,
      h('div', { class: 'row' }, btn, h('button', { class: 'b', onclick: mine }, 'Back'), x && h('button', { class: 'b', onclick: () => { if (confirm(t('Delete this for good?'))) busy(btn, err, async () => { await api('listing', { id: x.id, remove: 1 }); mine(); }); } }, 'Delete'))));
  }
  const STATE = { new: 'Waiting for an answer', work: 'In progress', fin: 'Marked as finished', done: 'Completed', off: 'Cancelled' }, ACT = { accept: 'Accept', decline: 'Decline', finish: 'Mark as finished', confirm: 'Confirm it is complete', cancel: 'Cancel this order' };
  const stars = r => '★ ' + r.s + ' (' + r.n + ')'; let timer = null;
  const secretTip = () => h('p', { class: 'm' }, 'Never send your 12 words, private key or password.');
  async function unread() { const m = read(), e = document.getElementById('b-market'); let n = 0; if (m) try { const r = await fetch('/api/m/unread', { headers: { 'X-Member': m.key } }); if (r.ok) n = (await r.json()).n; } catch {} e.textContent = n || ''; e.hidden = !n; }
  async function orders() {
    if (!signed(orders)) return; let l; try { l = (await api('orders')).items; } catch (e) { return read() ? wrong(e) : null; } unread();
    show(h('h2', {}, 'Orders and chats'), l.length ? l.map(i => h('button', { class: 'b pick', onclick: () => open(i.id) }, h('b', {}, raw(i.title)), h('span', {}, raw(i.peer + ', ' + t(STATE[i.state]))), i.fresh > 0 && h('span', { class: 'tag new' }, 'NEW'))) : h('div', { class: 'c' }, 'Nothing here yet.'), alerts(), h('div', { class: 'row' }, h('button', { class: 'b', onclick: market }, 'Back')), out(market));
  }
  function alerts() {
    const err = errBox(), btn = h('button', { class: 'b' }, 'Get order alerts on Telegram'), row = h('div', { class: 'row' }, btn);
    btn.onclick = () => busy(btn, err, async () => { const { url } = await api('watch-code', {}); row.replaceChildren(h('a', { class: 'btn', href: url, target: '_blank', rel: 'noopener', onclick: e => { if (inTelegram()) { e.preventDefault(); post('web_app_open_tg_link', { path_full: url.slice(12) }); } } }, 'Open Telegram')); });
    return h('div', { class: 'c' }, row, err, h('p', { class: 'm' }, 'The alert only says that there is news. It never shows the message.'));
  }
  async function open(id) { try { order(await api('order', { id })); } catch (e) { if (read()) wrong(e); } }
  // The chat refreshes by itself. The text box is left alone while someone is writing.
  function order(d, note) {
    clearInterval(timer); unread(); const err = errBox(), box = h('div', { class: 'thread' }), msg = h('textarea', { id: 'om', maxlength: 2000 }), send = h('button', {}, 'Send'), closed = d.state === 'done' || d.state === 'off'; let count = -1;
    const paint = x => { if (x.messages.length === count) return; count = x.messages.length; box.replaceChildren(...x.messages.map(m => m.ev ? h('p', { class: 'm mid' }, raw((m.me ? t('You') : x.peer) + ': ' + t(STATE[m.ev]) + ', ' + when(m.at))) : h('div', { class: 'msg' + (m.me ? ' team' : '') }, h('b', {}, m.me ? 'You' : raw(x.peer)), h('span', { class: 'm' }, raw(when(m.at))), h('p', { class: 'txt' }, raw(m.body))))); };
    send.onclick = () => busy(send, err, async () => { if (!msg.value.trim()) throw new Error('Write a message.'); guard({ text: msg.value }); const x = await api('order-say', { id: d.id, text: msg.value }); msg.value = ''; paint(x); });
    const act = k => { const b = h('button', { class: k === 'decline' || k === 'cancel' ? 'b' : '' }, ACT[k]); b.onclick = () => { if (k !== 'accept' && !confirm(t('This cannot be undone. Continue?'))) return; busy(b, err, async () => { let x; try { x = await api('order-do', { id: d.id, act: k, from: d.state }); } catch (e) { if (!/^The order has changed/.test(e.message)) throw e; x = await api('order', { id: d.id }); return order(x, 'The order has changed.'); } order(x); }); }; return b; };
    const pick = h('select', { id: 'st' }, [5, 4, 3, 2, 1].map(n => h('option', { value: n }, raw('★'.repeat(n) + '☆'.repeat(5 - n))))), rt = h('input', { id: 'rt', maxlength: 300 }), rb = h('button', {}, 'Send review');
    rb.onclick = () => busy(rb, err, async () => { guard({ text: rt.value }); order(await api('order-rate', { id: d.id, stars: +pick.value, text: rt.value })); });
    show(h('h2', {}, raw(d.title)), h('div', { class: 'c' }, h('span', { class: 'tag' }, STATE[d.state]), h('b', { class: 't' }, raw(d.peer)), d.rating.n > 0 && h('p', { class: 'm' }, raw(stars(d.rating))), d.can.includes('confirm') && h('p', { class: 'm' }, 'Confirm only after you have received the work or the item.'), h('div', { class: 'row' }, d.can.filter(k => ACT[k]).map(act)), note && h('p', { class: 'err', role: 'alert' }, note), err), box,
      d.can.includes('rate') && h('div', { class: 'c' }, h('h3', {}, 'Rate this member'), h('p', { class: 'm' }, 'Everyone can read your review.'), h('label', { for: 'st' }, 'Stars'), pick, h('label', { for: 'rt' }, 'Write a short review'), rt, h('div', { class: 'row' }, rb)),
      closed ? h('p', { class: 'm' }, 'This order is closed.') : h('div', { class: 'c' }, h('label', { for: 'om' }, 'Message'), msg, secretTip(), h('div', { class: 'row' }, send)), h('div', { class: 'row' }, h('button', { class: 'b', onclick: orders }, 'Back')), h('p', { class: 'm' }, 'HTMLCOIN does not hold payments or check listings. Do not pay a stranger in advance.'));
    paint(d); timer = setInterval(async () => { if (!box.isConnected) return clearInterval(timer); if (document.hidden) return; try { const x = await api('order', { id: d.id }); if (!box.isConnected) return; if (x.state !== d.state && !msg.value && !rt.value) order(x); else paint(x); } catch {} }, 8000);
  }
  // Opened from the button on a public listing.
  const ASK = { service: 'Order this service', job: 'Apply for this job', sale: 'Ask to buy' };
  function ask() {
    let x = null; try { x = JSON.parse(sessionStorage.getItem('hcOrder')); } catch {} if (!x || !ASK[x.type]) return market(); if (!signed(ask)) return;
    const msg = h('textarea', { id: 'om', maxlength: 2000 }), err = errBox(), btn = h('button', {}, 'Send'); btn.onclick = () => busy(btn, err, async () => { if (!msg.value.trim()) throw new Error('Write a message.'); guard({ text: msg.value }); const d = await api('order-new', { tag: x.tag, text: msg.value }); try { sessionStorage.removeItem('hcOrder'); } catch {} order(d); });
    show(h('h2', {}, ASK[x.type]), h('div', { class: 'c' }, h('b', { class: 't' }, raw(x.title)), h('p', { class: 'm' }, 'Your message opens a chat. The other member can accept or decline.'), h('label', { for: 'om' }, 'Message'), msg, secretTip(), err, h('div', { class: 'row' }, btn, h('button', { class: 'b', onclick: market }, 'Back'))));
  }
  // Opened from a public listing: sign in, then return to it.
  function signin() { const done = () => { let b = null; try { b = sessionStorage.getItem('hcBack'); sessionStorage.removeItem('hcBack'); } catch {} location.href = /^\/l\/[0-9a-f]{10}$/.test(b || '') ? b : '/app#market'; }; if (signed(done)) done(); }
  return { card, pets, market, signin, orders, ask, unread, call: api, address: () => { const m = read(); return m ? m.address : ''; }, guard, field, photoField, sign: signMessage, ready: () => { const m = read(), w = load(); return !!m && (!w || w.address === m.address); }, signInThen: page => signIn(() => { location.hash = '#' + page; dispatchEvent(new Event('hashchange')); }) };
}
