import assert from 'node:assert';import {createRequire} from 'node:module';const r=createRequire(import.meta.url);
const b39=r('bip39'),bj=r('bitcoinjs-lib');import * as w from '../src/wallet.mjs';
const net={messagePrefix:'',bip32:{public:0x1397c10d,private:0x1397bcf3},pubKeyHash:41,scriptHash:100,wif:169};
for(let i=0;i<25;i++){const m=w.newWords(),p=i%3?'Pass word'+i:'';for(const n of [0,1,9]){
 const k=bj.HDNode.fromSeedHex(b39.mnemonicToSeedHex(m,p),net).deriveHardened(88).deriveHardened(0).deriveHardened(n).keyPair;
 const a=w.fromWords(m,p,n);assert.equal(a.address,k.getAddress());assert.equal(w.fromWif(k.toWIF()).address,k.getAddress());assert.equal(w.toHex(a.priv),k.d.toBuffer(32).toString('hex'));
 assert(a.address.startsWith('H'));assert.equal(w.decodeAddress(a.address).kind,'key');}}
assert(w.decodeAddress('HpT9T7cAWwvPS8EEjJ2tt3WWFncctCpya8'));assert.equal(w.decodeAddress('HpT9T7cAWwvPS8EEjJ2tt3WWFncctCpya9'),null);
const box=await w.seal({a:1},'secret123456');assert.deepEqual(await w.unseal(box,'secret123456'),{a:1});await assert.rejects(w.unseal(box,'x'));assert(!JSON.stringify(box).includes('"a"'));
console.log('wallet tests ok');
