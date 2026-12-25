// Makes the site feel like an app inside Telegram. It talks to Telegram directly, so no outside script is loaded.
// The bot passes the language that the person chose there. Without a choice the site is in English.
try { const u = new URL(location.href), l = u.searchParams.get('lang'); if (l) { if (/^[a-z]{2}$/.test(l)) localStorage.setItem('hcLang', l); u.searchParams.delete('lang'); history.replaceState(null, '', u); } } catch {}
let on = false; try { on = sessionStorage.getItem('tg') === '1'; } catch {}
if (/tgWebApp/.test(location.hash)) { on = true; try { sessionStorage.setItem('tg', '1'); } catch {} const keep = location.hash.replace(/^#?/, '').split(/[?&]?tgWebApp/)[0]; history.replaceState(null, '', location.pathname + location.search + (keep ? '#' + keep : '')); }
export const inTelegram = () => on;
export const post = (type, data = {}) => { const s = JSON.stringify(data); if (window.TelegramWebviewProxy) window.TelegramWebviewProxy.postEvent(type, s); else if (window.external && 'notify' in window.external) window.external.notify(JSON.stringify({ eventType: type, eventData: data })); else if (parent !== window) parent.postMessage(JSON.stringify({ eventType: type, eventData: data }), 'https://web.telegram.org'); };
if (on) {
  post('web_app_ready'); post('web_app_expand'); post('web_app_setup_swipe_behavior', { allow_vertical_swipe: false }); post('web_app_set_header_color', { color: '#0793b8' });
  const root = () => location.pathname === '/' && !location.hash, bar = () => post('web_app_setup_back_button', { is_visible: !root() }); bar(); addEventListener('hashchange', bar);
  const back = t => { if (t === 'back_button_pressed') { if (history.length > 1) history.back(); else location.href = '/'; } };
  window.Telegram = { WebView: { receiveEvent: back } }; window.TelegramGameProxy = { receiveEvent: back }; window.TelegramGameProxy_receiveEvent = back;
  addEventListener('message', e => { if (e.origin !== 'https://web.telegram.org') return; try { back(JSON.parse(e.data).eventType); } catch {} });
}
