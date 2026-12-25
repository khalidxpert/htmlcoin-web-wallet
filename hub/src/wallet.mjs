// HTMLCOIN keys and addresses. Runs only in the browser; nothing here talks to the network.
import { generateMnemonic, mnemonicToSeedSync, validateMnemonic } from '@scure/bip39';
import { wordlist } from '@scure/bip39/wordlists/english.js';
import { HDKey } from '@scure/bip32';
import { createBase58check } from '@scure/base';
import { secp256k1 } from '@noble/curves/secp256k1.js';
import { sha256 } from '@noble/hashes/sha2.js';
import { ripemd160 } from '@noble/hashes/legacy.js';
const b58 = createBase58check(sha256), P2PKH = 41, P2SH = 100, WIF = 169, H = 0x80000000;
export const cleanWords = s => String(s || '').normalize('NFKD').trim().toLowerCase().split(/\s+/).join(' ');
export const newWords = () => generateMnemonic(wordlist, 128);
export const wordsOk = w => validateMnemonic(w, wordlist);
const hash160 = pub => ripemd160(sha256(pub));
export const toHex = b => Array.from(b, x => x.toString(16).padStart(2, '0')).join('');
export const pubToAddress = pub => { const o = new Uint8Array(21); o[0] = P2PKH; o.set(hash160(pub), 1); return b58.encode(o); };
export function decodeAddress(a) {
  try { const d = b58.decode(String(a).trim()); if (d.length !== 21 || (d[0] !== P2PKH && d[0] !== P2SH)) return null; return { kind: d[0] === P2PKH ? 'key' : 'script', hash: toHex(d.slice(1)) }; } catch { return null; }
}
// Same rule as the old HTMLCOIN web and mobile wallets: m/88'/0'/index'
export function fromWords(words, passphrase = '', index = 0) {
  const k = HDKey.fromMasterSeed(mnemonicToSeedSync(words, passphrase)).deriveChild(H + 88).deriveChild(H).deriveChild(H + index);
  return { priv: k.privateKey, address: pubToAddress(k.publicKey) };
}
// mnemonicToSeedSync refuses phrases with a wrong checksum, so callers check wordsOk first.
export function fromWif(wif) {
  const d = b58.decode(String(wif).trim());
  if (d[0] !== WIF || !(d.length === 33 || (d.length === 34 && d[33] === 1))) throw new Error('This is not an HTMLCOIN private key.');
  const priv = d.slice(1, 33);
  return { priv, compressed: d.length === 34, address: pubToAddress(secp256k1.getPublicKey(priv, d.length === 34)) };
}
const enc = new TextEncoder(), dec = new TextDecoder(), ITER = 600000;
const b64 = u => btoa(String.fromCharCode(...u)), ub64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
async function aes(pw, salt, iter) {
  const m = await crypto.subtle.importKey('raw', enc.encode(pw.normalize('NFKC')), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: iter }, m, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
export async function seal(secret, pw) {
  const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await aes(pw, salt, ITER), enc.encode(JSON.stringify(secret)));
  return { v: 1, iter: ITER, salt: b64(salt), iv: b64(iv), ct: b64(new Uint8Array(ct)) };
}
export async function unseal(box, pw) {
  try { return JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: ub64(box.iv) }, await aes(pw, ub64(box.salt), box.iter), ub64(box.ct)))); }
  catch { throw new Error('Wrong password.'); }
}
