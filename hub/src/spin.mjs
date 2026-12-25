// Lucky Spin page: a wheel with the wallets of the players, the coin in the middle and a live round shared by everyone.
import { t, errText } from './i18n.mjs';
const raw = x => document.createTextNode(x), TAU = Math.PI * 2, COL = ['#ffd034', '#3d6be0', '#e8623d', '#7b3f9e', '#16a37a', '#e34d88', '#0793b8', '#9ac43c', '#f29a2e', '#5b4fd6'], INK = ['#231a00', '#fff', '#fff', '#fff', '#fff', '#fff', '#fff', '#1c2a00', '#2a1600', '#fff'];
const cut = a => a.slice(0, 6) + '…' + a.slice(-4), calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches, logo = new Image(); logo.src = '/logo.png';
let shown = []; try { shown = JSON.parse(localStorage.getItem('hcSpin')) || []; } catch {}
const seen = id => { shown = [...shown, id].slice(-40); try { localStorage.setItem('hcSpin', JSON.stringify(shown)); } catch {} };
const hex = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(b => b.toString(16).padStart(2, '0')).join('');
// The same sum as on the server: locked seed and the list of players in the order they joined.
export const check = async r => await hex(r.seed) === r.lock && Number(BigInt('0x' + await hex(r.seed + ':' + r.players.join(','))) % BigInt(r.players.length)) === r.win;
function clap(sec) {
  try { const A = window.AudioContext || window.webkitAudioContext, ac = clap.ac || (clap.ac = new A()); ac.resume(); const n = Math.floor(ac.sampleRate * .06), buf = ac.createBuffer(1, n, ac.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 4;
    const out = ac.createGain(), t0 = ac.currentTime + .05; out.connect(ac.destination); out.gain.setValueAtTime(.0001, t0); out.gain.exponentialRampToValueAtTime(.6, t0 + .4); out.gain.setValueAtTime(.6, t0 + sec - 1.2); out.gain.exponentialRampToValueAtTime(.0001, t0 + sec);
    for (let k = 0; k < sec * 50; k++) { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = buf; s.playbackRate.value = .8 + Math.random() * .5; f.type = 'bandpass'; f.frequency.value = 900 + Math.random() * 1800; g.gain.value = .25 + Math.random() * .5; s.connect(f); f.connect(g); g.connect(out); s.start(t0 + Math.random() * sec); } } catch {}
}
function confetti() {
  if (calm()) return; const c = document.createElement('canvas'), x = c.getContext('2d'), W = c.width = innerWidth, H = c.height = innerHeight, p = Array.from({ length: 260 }, (_, i) => ({ x: W / 2 + (Math.random() - .5) * W * .3, y: H * .35, vx: (Math.random() - .5) * 18, vy: -Math.random() * 17 - 4, s: 6 + Math.random() * 8, c: COL[i % 10], r: Math.random() * 6 })); c.className = 'conf'; document.body.append(c);
  const t0 = performance.now(); (function f(n) { x.clearRect(0, 0, W, H); for (const o of p) { o.vy += .32; o.vx *= .995; o.x += o.vx; o.y += o.vy; o.r += .18; x.save(); x.translate(o.x, o.y); x.rotate(o.r); x.fillStyle = o.c; x.fillRect(-o.s / 2, -o.s / 4, o.s, o.s / 2); x.restore(); } n - t0 < 5000 ? requestAnimationFrame(f) : c.remove(); })(t0);
}
export function spinPage({ h, show, errBox, busy, M }) {
  const c = h('canvas', { width: 720, height: 720, role: 'img', 'aria-label': t('Lucky Spin') }), x = c.getContext('2d'), info = h('div'), list = h('div'), past = h('div'), err = errBox(), join = h('button', {}, 'Join this round'), demo = h('button', { class: 'b' }, 'Spin for free');
  let S = null, view = null, rot = 0, mode = 'idle', skew = 0, last = performance.now(), sig = '';
  const who = (r, a) => r && r.demo ? t('Player {0}', a) : cut(a);
  const mine = M.address, me = a => a === mine();
  function draw(win = -1) {
    const R = 338, m = 360, l = view ? view.players : [], n = mode === 'idle' ? 10 : l.length, seg = TAU / n; x.clearRect(0, 0, 720, 720);
    const g = x.createRadialGradient(m, m, R - 8, m, m, 358); g.addColorStop(0, '#1b2352'); g.addColorStop(.5, '#4a63d8'); g.addColorStop(1, '#1b2352'); x.beginPath(); x.arc(m, m, 356, 0, TAU); x.fillStyle = g; x.fill();
    for (let i = 0; i < n; i++) { const a0 = rot + i * seg - Math.PI / 2, a = l[i]; x.beginPath(); x.moveTo(m, m); x.arc(m, m, R, a0, a0 + seg); x.closePath(); x.fillStyle = '#fff'; x.fill(); x.fillStyle = COL[i % 10]; x.globalAlpha = a ? 1 : .3; x.fill(); x.globalAlpha = 1; x.strokeStyle = '#fff'; x.lineWidth = 3; x.stroke(); if (win === i) { x.globalAlpha = .3 + .25 * Math.sin(Date.now() / 120); x.fillStyle = '#fff'; x.fill(); x.globalAlpha = 1; }
      x.save(); x.translate(m, m); x.rotate(a0 + seg / 2); x.textAlign = 'right'; x.textBaseline = 'middle'; x.fillStyle = a ? INK[i % 10] : '#232a52'; x.font = '700 27px system-ui,sans-serif'; x.fillText(a ? (me(a) ? '★ ' + t('You') : who(view, a)) : t('Spot {0}', i + 1), R - 18, 0, R - 118); x.restore(); }
    for (let k = 0; k < 24; k++) { const a = k * TAU / 24; x.beginPath(); x.arc(m + Math.cos(a) * 347, m + Math.sin(a) * 347, 5, 0, TAU); x.fillStyle = (k + Math.floor(Date.now() / 350)) % 2 ? '#fff' : '#ffd034'; x.fill(); }
    x.beginPath(); x.arc(m, m, 82, 0, TAU); x.fillStyle = '#fff'; x.fill(); x.lineWidth = 7; x.strokeStyle = '#ffd034'; x.stroke(); if (logo.complete && logo.naturalWidth) x.drawImage(logo, m - 56, m - 56, 112, 112);
  }
  (function loop(n) { if (!c.isConnected && S) return; const d = Math.min(.05, (n - last) / 1000); last = n; if (mode === 'idle') { if (!calm()) rot -= .06 * d; draw(); clock(); } requestAnimationFrame(loop); })(last);
  function clock() { const e = document.getElementById('sc'); if (!e || !S) return; const s = S.round.ends ? Math.max(0, S.round.ends - Math.floor(Date.now() / 1000 + skew)) : 0; const v = S.round.ends ? t('The wheel turns in {0}', Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0')) : ''; if (e.textContent !== v) e.textContent = v; }
  function turn(r) {
    mode = 'stop'; view = r; demo.disabled = true; if (!r.demo) seen(r.id); const seg = TAU / r.players.length, from = rot, to = -(r.win + .5) * seg, dist = ((from - to) % TAU + TAU) % TAU + TAU * 7, D = calm() ? 60 : 7000, t0 = performance.now(); head(t('Spinning…'));
    (function step(n) { if (!c.isConnected) return; const k = Math.min(1, Math.max(0, n - t0) / D); rot = from - dist * (1 - (1 - k) ** 4); draw(); if (k < 1) return requestAnimationFrame(step); party(r); const end = Date.now() + 6000; (function blink() { if (!c.isConnected) return; draw(r.win); if (Date.now() < end) requestAnimationFrame(blink); else { mode = 'idle'; demo.disabled = false; sig = ''; paint(); } })(); })(t0);
  }
  function party(r) {
    const w = r.players[r.win], i = me(w), line = r.demo ? t('Player {0} wins this demo round.', w) : t('{0} won round {1}.', cut(w), r.id), close = h('button', {}, 'Next round'), box = h('div', { class: 'win', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('Congratulations!') }, h('div', { class: 'c' }, h('div', { class: 'cup' }, raw('🏆')), h('h2', {}, r.demo ? 'Lucky Spin demo' : i ? 'You won!' : 'Congratulations!'), h('p', {}, raw(line)), !r.demo && h('div', { class: 'addr' }, raw(w)), h('p', { class: 'm' }, r.demo ? 'This is only a demo. No coins are paid or won. Rounds with HTMLCOIN are not open.' : 'This was a free round, so there is no prize.'), h('div', { class: 'row' }, close)));
    const off = () => { box.remove(); removeEventListener('hashchange', off); }; close.onclick = off; box.onclick = e => { if (e.target === box) off(); }; box.onkeydown = e => { if (e.key === 'Escape') off(); }; addEventListener('hashchange', off); document.body.append(box); close.focus(); head(line); confetti(); clap(i ? 6 : 4);
  }
  const head = s => info.replaceChildren(h('b', { class: 't' }, raw(s)));
  function paint() {
    if (!S || mode !== 'idle') return; view = S.round; const p = S.round.players, k = JSON.stringify([S.round, S.past.map(r => r.id), mine()]); if (k === sig) return; sig = k; const inside = p.some(me);
    info.replaceChildren(h('b', { class: 't' }, raw(t('Round {0}', S.round.id))), h('div', { class: 'm' }, raw(t('{0} of 10 players', p.length))), h('b', { id: 'sc', class: 'pr' })); clock(); join.disabled = inside; join.textContent = t(inside ? 'You are in this round' : 'Join this round');
    list.replaceChildren(...p.map((a, i) => { const d = h('i', { class: 'dot' }); d.style.background = COL[i]; return h('div', { class: 'tok' }, h('span', {}, d, raw(me(a) ? a + ' (' + t('You') + ')' : a))); })); if (!p.length) list.replaceChildren(h('p', { class: 'm' }, raw(t('{0} of 10 players', 0))));
    past.replaceChildren(...(S.past.length ? S.past.map(r => { const o = h('span', { class: 'm', role: 'status' }), b = h('button', { class: 'b sm' }, 'Check the result'); b.onclick = async () => { o.textContent = t(await check(r) ? 'The result is correct.' : 'The result does not match. Please tell support.'); }; return h('div', { class: 'tok' }, h('span', {}, h('b', {}, raw('🏆 ' + cut(r.players[r.win]))), h('br'), h('span', { class: 'm' }, raw(t('Round {0}', r.id) + ', ' + t('{0} of 10 players', r.players.length))), h('br'), o), b); }) : [h('p', { class: 'm' }, 'No rounds have finished yet.')]));
  }
  function take(j) { const first = !S; S = j; skew = j.now - Date.now() / 1000; const r = j.past.find(r => j.now - r.drawn < (first ? 60 : 600) && !shown.includes(r.id)); if (r && mode === 'idle') turn(r); else paint(); }
  const load = async () => { try { const r = await fetch('/api/m/spin'); if (!r.ok) throw 0; take(await r.json()); } catch { if (!S) head(t('Something went wrong. Please try again.')); } };
  demo.onclick = () => { if (mode !== 'idle') return; const u = new Uint32Array(1); do crypto.getRandomValues(u); while (u[0] >= 4294967290); turn({ demo: true, players: Array.from({ length: 10 }, (_, i) => String(i + 1)), win: u[0] % 10 }); };
  join.onclick = () => { if (!M.ready()) return M.signInThen('spin'); busy(join, err, async () => { try { take(await M.call('spin-join', {})); } finally { sig = ''; } }).then(() => { sig = ''; paint(); }); };
  show(h('h2', {}, 'Lucky Spin'), h('div', { class: 'c mid' }, h('div', { class: 'wheel2' }, c), info, err, h('div', { class: 'row mid2' }, join, demo), h('p', { class: 'm' }, 'Ten demo players, one winner.'), h('p', { class: 'm' }, 'Everyone can see your wallet address when you join.')), h('p', { class: 'm' }, 'The wheel turns when 10 players join, or 10 minutes after the second player.'), h('p', { class: 'm' }, 'Free rounds for fun. There is no entry fee and no prize. Rounds with HTMLCOIN are not open.'),
    h('h2', {}, 'Players'), h('div', { class: 'c' }, list), h('h2', {}, 'Recent winners'), h('div', { class: 'c' }, past), h('h2', {}, 'How the winner is chosen'), h('div', { class: 'c' }, h('p', {}, 'Before a round opens we lock a secret number and show its fingerprint. The winner comes from that number and the list of players, so your browser can check the result afterwards.')));
  load(); const iv = setInterval(() => { if (!c.isConnected) return clearInterval(iv); if (!document.hidden) load(); }, 3000);
}
