// Voting pages. The vote is signed on this device; the password and key never leave it.
import { sha256 } from '@noble/hashes/sha2.js';
import * as W from './wallet.mjs';
import { units } from './num.mjs';
import { when } from './desk.mjs';
import { t, errText } from './i18n.mjs';
const raw = x => document.createTextNode(x), coins = v => units(v, 8).replace(/\.\d+$/, '') + ' HTML', num = n => Number(n).toLocaleString('en-US');
const hash = s => [...sha256(new TextEncoder().encode(s))].map(b => b.toString(16).padStart(2, '0')).join(''), cut = a => a.slice(0, 6) + '…' + a.slice(-4);
const get = async (p, body) => { const r = await fetch('/api/m/' + p, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {}), j = await r.json(); if (!r.ok) throw new Error(j.error); return j; };
export function dao({ h, show, errBox, busy, load, sign, M }) {
  const fail = e => show(h('div', { class: 'c' }, h('p', { class: 'err', role: 'alert' }, errText(e.message)), h('div', { class: 'row' }, h('button', { class: 'b', onclick: list }, 'Back'))));
  const tag = p => h('span', { class: 'tag' + (p.state === 'open' ? ' live' : '') }, { open: 'Open for voting', done: 'Voting has ended', wait: 'Waiting for the team', no: 'Not accepted by the team' }[p.state]);
  const result = p => p.result === 'win' ? t('Result: {0}', t(p.options[p.winner])) : p.result === 'few' ? t('Not enough wallets voted.') : p.result === 'tie' ? t('The vote is a tie.') : '';
  async function list() {
    show(h('h2', {}, 'Voting'), h('p', {}, 'Loading…')); let d; try { d = M.ready() ? await M.call('dao') : await get('dao'); } catch (e) { return fail(e); }
    show(h('h2', {}, 'Voting'), h('p', {}, 'Make proposals and vote with your wallet.'), h('div', { class: 'row' }, h('button', { onclick: make }, 'New proposal')),
      d.items.length ? d.items.map(p => h('button', { class: 'b pick', onclick: () => open(p.id) }, tag(p), h('b', {}, raw(p.title)), h('span', {}, raw([p.state === 'open' ? t('Ends on {0}', when(p.ends)) : result(p), t('{0} wallets voted', num(p.votes))].filter(Boolean).join(' · '))))) : h('div', { class: 'c' }, 'No proposals yet.'),
      d.mine.map(p => h('div', { class: 'c' }, tag(p), h('b', { class: 't' }, raw(p.title)))));
  }
  function make() {
    if (!M.ready()) return M.signInThen('dao'); const inp = (id, n) => h('input', { id, maxlength: n }), title = inp('dt', 120), about = h('textarea', { id: 'da', maxlength: 4000 }), opt = h('textarea', { id: 'do', maxlength: 400 }), days = h('select', { id: 'dd' }, [3, 7, 14, 30].map(n => h('option', { value: n }, raw(String(n))))), err = errBox(), btn = h('button', {}, 'Send proposal'); days.value = 7;
    btn.onclick = () => busy(btn, err, async () => { const o = { title: title.value, about: about.value, options: opt.value.split('\n').map(x => x.trim()).filter(Boolean), days: +days.value }; if (!o.title.trim() || !o.about.trim()) throw new Error('Write a title and a description.'); M.guard({ x: [o.title, o.about, ...o.options].join('\n') }); await M.call('dao-new', o); list(); });
    show(h('h2', {}, 'New proposal'), h('div', { class: 'c' }, h('p', { class: 'm' }, 'The team checks a proposal before voting opens.'), h('label', { for: 'dt' }, 'What should be decided?'), title, h('label', { for: 'da' }, 'Details'), about, h('label', { for: 'do' }, 'Choices, one per line. Leave it empty for Yes, No and Abstain.'), opt, h('label', { for: 'dd' }, 'Days to vote'), days, err, h('div', { class: 'row' }, btn, h('button', { class: 'b', onclick: list }, 'Back'))));
  }
  async function open(id, saved) { let p; try { p = typeof id === 'object' ? id : await get('dao-get', { id }); } catch (e) { return fail(e); } page(p, saved); }
  function page(p, saved) {
    const all = p.sums.reduce((a, x) => a + BigInt(x), 0n), w = load(), old = w && p.list.find(v => v.a === w.address);
    const bars = p.options.map((o, i) => { const pc = all ? Number(p.sums[i]) / Number(all) * 100 : 0, b = h('i'); b.style.width = pc + '%'; return h('div', { class: 'opt' }, h('div', { class: 'tok' }, h('b', {}, o), h('span', {}, raw(pc.toFixed(1) + '%'))), h('div', { class: 'bar' }, b), h('div', { class: 'm' }, raw(coins(p.sums[i])))); });
    let form = null;
    if (p.state === 'open' && !w) form = h('div', { class: 'c' }, h('p', {}, 'Create or open a wallet first.'), h('div', { class: 'row' }, h('button', { onclick: () => { location.hash = 'wallet'; } }, 'Wallet')));
    else if (p.state === 'open') {
      const box = p.options.map((o, i) => { const r = h('input', { type: 'radio', name: 'dv', id: 'dv' + i, value: i }); if (old && old.c === i) r.checked = true; return h('label', { class: 'ck', for: 'dv' + i }, r, h('span', {}, o)); }), pw = h('input', { id: 'pw', type: 'password', autocomplete: 'current-password' }), err = errBox(), btn = h('button', {}, 'Sign and vote');
      btn.onclick = () => busy(btn, err, async () => {
        const c = document.querySelector('input[name=dv]:checked'); if (!c) throw new Error('Choose one answer.'); if (hash(JSON.stringify([p.title, p.about, p.options])) !== p.hash) throw new Error('Something went wrong. Please try again.');
        const sec = await W.unseal(w.box, pw.value), time = Math.floor(Date.now() / 1000), choice = +c.value, msg = `HTMLCOIN vote\nSite: ${location.host}\nProposal: ${p.id}\nText: ${p.hash}\nChoice: ${choice + 1}\nTime: ${time}\nAddress: ${w.address}\nThis does not move any coins.`;
        open(await get('dao-vote', { id: p.id, address: w.address, choice, time, signature: sign(sec, msg) }), true);
      });
      form = h('div', { class: 'c' }, h('h3', {}, 'Your vote'), box, h('p', { class: 'm' }, 'Your address, balance and vote are public.'), h('div', { class: 'addr' }, raw(w.address)), h('label', { for: 'pw' }, 'Password'), pw, err, h('div', { class: 'row' }, btn));
    }
    show(saved && h('div', { class: 'c warn', role: 'status' }, h('b', {}, 'Your vote is saved. You can change it until the end.')), h('h2', {}, raw(p.title)), h('div', { class: 'c' }, tag(p), h('b', { class: 't' }, raw(t(p.state === 'open' ? 'Ends on {0}' : 'Voting has ended', when(p.ends)))), h('p', { class: 'txt lft' }, raw(p.about))),
      h('div', { class: 'c' }, p.result && h('p', { class: 'pr', role: 'status' }, raw(result(p))), bars, h('p', { class: 'm' }, raw(t('{0} wallets voted', num(p.votes)))), p.waiting > 0 && h('p', { class: 'm' }, 'Balances are counted when our node reaches this block.')), form,
      h('div', { class: 'c' }, h('p', { class: 'm' }, raw(t('Each vote counts with the HTML balance at block {0}.', num(p.snap)))), h('p', { class: 'm' }, raw(t('One wallet counts for at most {0} HTML. At least {1} wallets with HTML must vote.', units(p.cap, 8).replace(/\.\d+$/, ''), p.quorum))), h('p', { class: 'm' }, 'The team decides how to carry out the result. The vote itself moves no coins.')),
      p.list.length > 0 && [h('h2', {}, 'Who voted'), h('div', { class: 'c' }, p.list.map(v => h('div', { class: 'tok' }, h('span', {}, raw(cut(v.a)), h('br'), h('span', { class: 'm' }, raw(v.w === null ? '…' : coins(v.w)))), h('b', {}, p.options[v.c]))), h('p', {}, h('a', { href: '/api/m/dao/' + p.id, target: '_blank', rel: 'noopener' }, 'All votes with signatures')))],
      h('div', { class: 'row' }, h('button', { class: 'b', onclick: list }, 'Back')));
  }
  return list;
}
