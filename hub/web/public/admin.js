(()=>{var de=Object.defineProperty;var ue=(e,t,n)=>t in e?de(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var w=(e,t,n)=>ue(e,typeof t!="symbol"?t+"":t,n);var he=e=>Object.freeze(e());function pe(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in e&&e.BYTES_PER_ELEMENT===1}function A(e){if(!pe(e))throw new TypeError("Uint8Array expected")}function Y(e){if(typeof e!="function")throw new TypeError("function expected");return!0}function X(e,t){if(typeof t!="string")throw new TypeError(`${e}: string expected`);return!0}function fe(e,t="number"){if(typeof e!="number")throw new TypeError(`${t}: expected number, got ${typeof e}`);if(!Number.isSafeInteger(e))throw new RangeError(`${t}: expected safe integer, got ${e}`)}function me(...e){let t=a=>a,n=(a,i)=>s=>a(i(s)),o=e.map(a=>a.encode).reduceRight(n,t),r=e.map(a=>a.decode).reduce(n,t);return{encode:o,decode:r}}function ge(...e){return me(...e)}var q=(()=>{try{let e=new TextDecoder;return e.decode(Uint8Array.of(65,48,43,127))==="A0+"?e:void 0}catch{return}})(),B=8192;function be(e){let t=e.length;if(q!==void 0&&t>=12)return q.decode(e);if(t<=B)return String.fromCharCode.apply(null,e);let n="";for(let o=0;o<t;o+=B)n+=String.fromCharCode.apply(null,e.subarray(o,o+B));return n}function ye(e,t){let n=e.length;if(n>128)throw new Error("alphabet: max 128 letters");let o=new Uint8Array(n),r=new Int8Array(128).fill(-1);for(let a=0;a<n;a++){let i=e.charCodeAt(a);if(e.codePointAt(a)!==i||i>127)throw new Error("alphabet: single-char ASCII letters only");o[a]=i,r[i]=a}if(t!==void 0)for(let a of Object.keys(t)){let i=a.charCodeAt(0),s=r[t[a].charCodeAt(0)];if(a.length!==1||i>127||s===void 0||s===-1)throw new Error(`alphabet: invalid alias ${a}`);r[i]=s}return{encode:a=>{let i=new Uint8Array(a.length);for(let s=0;s<a.length;s++){let l=a[s],u=o[l];if(u===void 0)throw new Error(`alphabet.encode: invalid digit ${l}`);i[s]=u}return be(i)},decode:a=>{X("decode",a);let i=a.length,s=new Uint8Array(i);for(let l=0;l<i;l++){let u=a.charCodeAt(l),d=u<128?r[u]:-1;if(d===-1)throw new Error(`Unknown letter "${a[l]}". Allowed: ${e}`);s[l]=d}return s}}}function we(e,t){if(fe(e),e<=0)throw new RangeError(`checksum length must be positive: ${e}`);Y(t);let n=t;return{encode(o){A(o);let r=n(o).slice(0,e),a=new Uint8Array(o.length+e);return a.set(o),a.set(r,o.length),a},decode(o){A(o);let r=o.slice(0,-e),a=o.slice(-e),i=n(r).slice(0,e);for(let s=0;s<e;s++)if(i[s]!==a[s])throw new Error("Invalid checksum");return r}}}var ke=656356768;var $=65536,Ce=2048,xe=4096,ve=(e,t)=>({encode:n=>{A(n);let o=n.length;if(o===0)return new Uint8Array(0);if(o>=$)throw new Error("invalid length");let r=0;for(;r<o-1&&n[r]===0;)r++;let a=Math.ceil(o/2),i=new Uint16Array(a),s=o&1;s&&(i[0]=n[0]);for(let p=s,m=s;p<o;p+=2,m++)i[m]=n[p]<<8|n[p+1];let l=[],u=0;for(;u<a;){let p=0;for(let m=u;m<a;m++){let b=p*65536+i[m],y=Math.floor(b/t);p=b-y*t,i[m]=y,y===0&&m===u&&u++}l.push(p)}let d=l.length-1,f=d*5;for(let p=l[d];f++,!(p<e);p=Math.floor(p/e));let h=new Uint8Array(r+f),g=h.length-1;for(let p=0;p<d;p++){let m=l[p];for(let b=0;b<5;b++)h[g--]=m%e,m=Math.floor(m/e)}for(let p=l[d];g>=r;p=Math.floor(p/e))h[g--]=p%e;return h},decode:n=>{A(n);let o=n.length;if(o===0)return new Uint8Array(0);if(o>=$)throw new Error("invalid length");let r=0;for(;r<o-1&&n[r]===0;)r++;let a=new Uint16Array(Math.ceil(o*6/16)+1),i=0,s=0,l=o%5||5;for(;s<o;){let h=0,g=1;for(let m=s+l;s<m;s++){let b=n[s];if(b>=e)throw new Error(`invalid integer: ${b}`);h=h*e+b,g*=e}l=5;let p=h;for(let m=0;m<i;m++){let b=a[m]*g+p;p=Math.floor(b/65536),a[m]=b-p*65536}for(;p>0;p=Math.floor(p/65536))a[i++]=p%65536}let u=i===0?1:i*2-(a[i-1]<256?1:0),d=new Uint8Array(r+u),f=d.length-1;for(let h=0;h<i;h++){let g=a[h];d[f--]=g&255,f>=r&&(d[f--]=g>>8)}return d}}),Te=(e,t)=>{let n=ye(t);return{encode(o){if(A(o),o.length>Ce)throw new Error("invalid length");return n.encode(e.encode(o))},decode(o){if(X("baseN.decode",o),o.length>xe)throw new Error("invalid length");return e.decode(n.decode(o))}}},Ae=ve(58,ke);var He=e=>Te(Ae,e),Oe=he(()=>He("123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"));var G=e=>{Y(e);let t=e;return ge(we(4,n=>t(t(n))),Oe)};var Le=e=>e/2**32|0,Ne=e=>e>>>0;function J(e,t,n,o){let r=Le(n),a=Ne(n);e.setUint32(t,o?a:r,o),e.setUint32(t+4,o?r:a,o)}function Z(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in e&&e.BYTES_PER_ELEMENT===1}var O=e=>e?`"${e}" `:"";function H(e,t=""){if(typeof e!="number")throw new TypeError(O(t)+"expected number, got "+typeof e);if(!Number.isSafeInteger(e)||e<0)throw new RangeError(O(t)+"expected integer >= 0, got "+e);return e}function Q(e,t=""){if(typeof e!="boolean")throw new TypeError(O(t)+"expected boolean, got type="+typeof e);return e}function S(e,t,n=""){if(Z(e)&&(t===void 0||e.length===t))return e;t!==void 0&&H(t,"length");let o=Z(e),r=t!==void 0?` of length ${t}`:"",a=o?`length=${e.length}`:`type=${typeof e}`,i=O(n)+"expected Uint8Array"+r+", got "+a;throw o?new RangeError(i):new TypeError(i)}function _(e,t=!0){if(t!==!0&&t!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof t);if(e.destroyed)throw new Error("hash was destroyed");if(t&&e.finished)throw new Error("digest() was already called")}function ee(e,t){S(e,void 0,"output");let n=t.outputLen;if(!(e.length>=n))throw new RangeError('"output" expected length >= '+n)}function R(e){return new DataView(e.buffer,e.byteOffset,e.byteLength)}function te(e,t,n,o=!1){let r=Uint8Array.prototype,a=Object.getPrototypeOf,i=ArrayBuffer.isView,s=Object.prototype.hasOwnProperty,l=Object.getOwnPropertyDescriptor(a(r),Symbol.toStringTag).get;return Object.freeze(Object.assign((d,f)=>o&&f!==void 0||!i(d)||a(d)!==r||l.call(d)!=="Uint8Array"||s.call(d,"length")||s.call(d,"buffer")||s.call(d,"byteOffset")||s.call(d,"byteLength")||d.length>t?e(d,f):n(d,d.length),e))}function Ie(e,t,n){let o=t(void 0);return e.outputLen=o.outputLen,e.blockLen=o.blockLen,e.canXOF=o.canXOF,e.create=r=>t(r),n&&Object.assign(e,n),Object.freeze(e)}function ne(e,t){return Ie((o,r)=>{let a=e(r);try{return a.update(o).digest()}catch(i){throw a.destroy(),i}},e,t)}var oe=e=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,e])});var L=class{constructor(t,n,o,r){w(this,"blockLen");w(this,"outputLen");w(this,"canXOF",!1);w(this,"padOffset");w(this,"isLE");w(this,"buffer");w(this,"view");w(this,"finished",!1);w(this,"length",0);w(this,"pos",0);w(this,"destroyed",!1);H(t,"blockLen"),H(n,"outputLen"),H(o,"padOffset"),Q(r,"isLE"),this.blockLen=t,this.outputLen=n,this.padOffset=o,this.isLE=r,this.buffer=new Uint8Array(t),this.view=R(this.buffer)}update(t){_(this),S(t);let{view:n,buffer:o,blockLen:r}=this,a=t.length,i=!1;for(let s=0;s<a;){let l=Math.min(r-this.pos,a-s);if(l===r){if(a-s<2*r&&t.byteLength-s>=r){o.set(a===r?t:t.subarray(s,s+r)),this.process(n,0),o.fill(0),s+=r,i=!0;continue}let u=R(t);for(;r<=a-s;s+=r)this.process(u,s);i=!0;continue}o.set(s===0&&l===a?t:t.subarray(s,s+l),this.pos),this.pos+=l,s+=l,this.pos===r&&(this.process(n,0),this.pos=0,i=!0)}return this.length+=t.length,i&&this.roundClean(),this}digestInto(t){_(this),ee(t,this),this.finished=!0;let{buffer:n,view:o,blockLen:r,isLE:a}=this,{pos:i}=this;n[i++]=128,n.fill(0,i),this.padOffset>r-i&&(this.process(o,0),n.fill(0)),J(o,r-8,this.length*8,a),this.process(o,0),this.roundClean();let s=this.outputLen,l=s/4,u=this.get();if(s%4||l>u.length)throw new Error("invalid outputLen");for(let d=0,f=0;d<l;d++,f+=4){let h=u[d];a?(t[f]=h,t[f+1]=h>>>8,t[f+2]=h>>>16,t[f+3]=h>>>24):(t[f]=h>>>24,t[f+1]=h>>>16,t[f+2]=h>>>8,t[f+3]=h)}}digest(){let{buffer:t,outputLen:n}=this;this.digestInto(t);let o=t.slice(0,n);return this.destroy(),o}_cloneIntoMeta(t){let{buffer:n,length:o,finished:r,destroyed:a,pos:i}=this;return t.destroyed=a,t.finished=r,t.length=o,t.pos=i,i&&t.buffer.set(n),t}clone(){return this._cloneInto()}};function j(e,t,n){let o=0;for(let r=2,a=0;a<e.length;r++){let i=2;for(;r%i;)i++;if(i===r){let s=t(r)%1*4294967296|0;e[a++]=s,o=(o<<5)-o+s|0}}if(o!==n)throw new Error("invalid SHA2 constants");return e}var U=j(new Uint32Array(8),Math.sqrt,-1516613119);var re=j(new Int32Array(64),Math.cbrt,-366505483),N=new Int32Array(new ArrayBuffer(64)),D=!1;function Ee(e,t,n){e[t]=n>>>24,e[t+1]=n>>>16,e[t+2]=n>>>8,e[t+3]=n}var Me=new Int32Array(8);function ae(e,t){let n=e[0],o=e[1],r=e[2],a=e[3],i=e[4],s=e[5],l=e[6],u=e[7],d=0,f=0;for(let h=0;h<64;h+=2){let g=h&15,p=t[g];if(h>=16){let y=t[g+1&15],k=t[g+14&15];p=(p+((y>>>7|y<<25)^(y>>>18|y<<14)^y>>>3)|0)+(t[g+9&15]+((k>>>17|k<<15)^(k>>>19|k<<13)^k>>>10)|0)|0,t[g]=p}d=((u+re[h]|0)+p|0)+(l^i&(s^l))|0,d=d+((i>>>6|i<<26)^(i>>>11|i<<21)^(i>>>25|i<<7))|0,f=((n>>>2|n<<30)^(n>>>13|n<<19)^(n>>>22|n<<10))+(n&o^r&(n^o))|0,u=l,l=s,s=i,i=a+d|0,a=r,r=o,o=n,n=d+f|0;let m=h+1&15,b=t[m];if(h>=16){let y=t[m+1&15],k=t[m+14&15];b=(b+((y>>>7|y<<25)^(y>>>18|y<<14)^y>>>3)|0)+(t[m+9&15]+((k>>>17|k<<15)^(k>>>19|k<<13)^k>>>10)|0)|0,t[m]=b}d=((u+re[h+1]|0)+b|0)+(l^i&(s^l))|0,d=d+((i>>>6|i<<26)^(i>>>11|i<<21)^(i>>>25|i<<7))|0,f=((n>>>2|n<<30)^(n>>>13|n<<19)^(n>>>22|n<<10))+(n&o^r&(n^o))|0,u=l,l=s,s=i,i=a+d|0,a=r,r=o,o=n,n=d+f|0}e[0]=n+e[0]|0,e[1]=o+e[1]|0,e[2]=r+e[2]|0,e[3]=a+e[3]|0,e[4]=i+e[4]|0,e[5]=s+e[5]|0,e[6]=l+e[6]|0,e[7]=u+e[7]|0}function Be(e,t,n,o,r,a){a.set(n);for(let s=0;;s+=64){let l=Math.min(64,Math.max(0,t-s)),u=0;for(;u+4<=l;u+=4){let g=s+u;r[u>>>2]=e[g]<<24|e[g+1]<<16|e[g+2]<<8|e[g+3]}for(let g=u>>>2;g<16;g++)r[g]=0;let d=0,f=24;for(;u<l;u++,f-=8)d|=e[s+u]<<f;t>=s&&l<64&&(r[u>>>2]=d|128<<f);let h=t-s<56;if(h&&(r[15]=t*8),ae(a,r),h)break}let i=new Uint8Array(o);for(let s=0;s<o;s+=4)Ee(i,s,a[s>>>2]);return i}function Se(e,t,n,o){let r=!D,a=r?N:new Int32Array(16),i=r?Me:new Int32Array(8);r&&(D=!0);try{return Be(e,t,n,o,a,i)}finally{for(let s=0;s<16;s++)a[s]=0;for(let s=0;s<8;s++)i[s]=0;r&&(D=!1)}}function _e(e,t){let n=e.outputLen;return te(e,119,(o,r)=>Se(o,r,t,n))}var P=class extends L{constructor(n,o){super(64,n,8,!1);w(this,"S");let r=new Int32Array(8);r.set(o),this.S=r}get(){return this.S}_cloneInto(n){return(n||(n=new this.constructor)).S.set(this.S),this._cloneIntoMeta(n)}process(n,o){for(let r=0;r<16;r++,o+=4)N[r]=n.getInt32(o,!1);ae(this.S,N)}roundClean(){for(let n=0;n<16;n++)N[n]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let n=0;n<8;n++)this.S[n]=0}},K=class extends P{constructor(){super(32,U)}};var ie=_e(ne(()=>new K,oe(1)),U);var ct=G(ie);var lt=new TextEncoder,dt=new TextDecoder;var z=`Home
Wallet
Spin
News
Support
Your keys stay on your device. We cannot see them, and we cannot recover a lost phrase.
Test version. Crypto can lose value.
Loading…
Network
Copying the chain
Chain is paused
Chain is running
Node is offline
of {0} blocks
{0}% copied. Latest block here: {1}. Connected nodes: {2}.
We cannot reach the node right now.
No new blocks are arriving, so payments cannot be confirmed yet.
Start here
Open your wallet and see your assets.
Create a wallet, or open your old one with its 12 words.
Lucky Spin
Try the wheel for free. No coins are used.
Check any address
HTMLCOIN address
Check balance
This is not an HTMLCOIN address.
Not final. Our node has copied blocks up to {0}, so newer coins are not counted yet.
Balance on {0}, the latest block we have.
The node is offline, so this may be old.
Token balances could not be loaded.
Still maturing from staking or mining: {0} HTML
Open this page with https
The wallet needs a secure connection before it can create keys.
Your HTMLCOIN wallet
The wallet is made on this device. Your phrase and keys are never sent to us.
Create new wallet
I already have a wallet
Test version
You can receive and view coins. Sending opens after the chain is running again. Do not move large amounts here yet.
Write down these 12 words
Write them on paper, in this order. Anyone with these words can take your coins. If you lose them, nobody can bring the wallet back.
I wrote them down
Cancel
One of the words does not match your paper. Check and try again.
Check your words
Word number {0}
Continue
Start again
Save wallet
Use at least 10 characters.
The two passwords are different.
Lock this device
This password protects the wallet on this device only. Your 12 words or private key can still open the wallet anywhere.
New password
Same password again
This is not an HTMLCOIN private key.
Open with a private key
Private key (WIF)
Use 12 words
These words are not a valid phrase. Check the spelling and the order.
Open your old wallet
Your 12 words
Old web wallet password
Leave this empty if your words came from the mobile wallet or from this site. The old HTMLCOIN web wallet mixed its password into the phrase, so without it a different, empty wallet opens.
Use a private key
Choose your address
The web wallet used the first address. The mobile wallet could use any of these ten.
Balances are not final until the chain copy is finished.
Back
Refresh
Copied
Select and copy it by hand
Copy address
Your assets
Send
Sending opens after the chain is running again.
Receive
Backup and safety
Show my backup
Remove from this device
Password
Make sure nobody can see your screen. Never type these words on another website or send them to anyone.
Show
Your backup
You also need the old web wallet password that you typed when you opened this wallet.
Address number {0} in the list.
This closes by itself after one minute.
Hide
The wallet is deleted from this browser. You can open it again only with your 12 words or private key.
Remove
Please confirm that you have your backup.
I have my backup on paper
Wrong password.
Lucky Spin demo
You
Player {0}
Ten demo players, one winner.
Spin for free
Spinning…
Player {0} wins this demo round.
You win this demo round!
This is only a demo. No coins are paid or won. Rounds with HTMLCOIN are not open.
News from the team
NEW
No news yet. Updates about the restart will appear here.
Your tickets
Removed by the team
New reply
Closed
Waiting for the team
Answered
Ask the team
Never send your 12 words, private key or password.
The team will never ask for them.
Topic
Node and mining
Tokens
Other
Subject
Message
Send ticket
Write a subject and a message.
Your message contains a wallet phrase or private key. Remove it. Support never needs it.
Open a ticket from another device
Ticket code
Open ticket
Ticket sent
It is saved on this device. To read the answer on another device, keep this code. Anyone with the code can read the ticket.
Ticket {0}
HTMLCOIN team
Visitor
Your reply
Send reply
Forget on this device
Something went wrong. Please try again.
Too many tries. Please wait and try again.
Ticket not found. Check the code.
The node is busy or offline. Try again soon.
HRC20 tokens
Contract
Total supply
Holders
Transfers
No market price
We have no trading price for this token, so no market value is shown.
Our node has not reached this token yet.
Connect wallet
Press the button, open your wallet and tap "Connect to the bot". Your keys stay on your device.
Connect to the bot
Connected. You can go back to the chat.
Wallet connected
This button has expired. Send /login again.
No HRC20 tokens were found at this address.
Other tokens, not checked by the team
The token search is still running, so some tokens may be missing.
Connect your wallet
HTML and token balances
All your HRC20 tokens
Details of one token
Show the connected address
Disconnect the wallet
Send /login first, or send an address that starts with H.
`;var pt="about tech paper com sup h1 sub cta1 cta2 st_sync st_pause st_live st_off blocks about_h about_p tech_h t1h t1 t2h t2 t3h t3 n1 n2 n3 plan_h p1 p2 p3 p4 wallet_h wallet_p paper_h paper_p com_h com_p who_h who_p foot".split(" ");var se=e=>e.trimEnd().split(`
`),je=new Map(se(z).map((e,t)=>[e,t])),Ue="en",De=se(z),F=()=>Ue;var ce=(e,...t)=>{let n=je.get(e);return(n===void 0?e:De[n]).replace(/\{(\d)\}/g,(o,r)=>t[r])};var Pe=e=>document.createTextNode(e);var I=e=>new Date(e*1e3).toLocaleString(F()==="en"?"en-GB":F(),{calendar:"gregory",day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"});var le=(e,t)=>e("div",{class:"thread"},t.messages.map(n=>e("div",{class:"msg"+(n.team?" team":"")},e("b",{},ce(n.team?"HTMLCOIN team":"Visitor")),e("span",{class:"m"},I(n.at)),e("p",{class:"txt"},Pe(n.body)))));var Ke=document.getElementById("main"),c=(e,t,...n)=>{let o=document.createElement(e);for(let[r,a]of Object.entries(t||{}))r.startsWith("on")?o.addEventListener(r.slice(2),a):a!==!1&&a!=null&&o.setAttribute(r,a);return o.append(...n.flat(9).filter(r=>r!=null&&r!==!1)),o},M=(...e)=>Ke.replaceChildren(...e.flat(9).filter(Boolean)),x=null;try{x=sessionStorage.getItem("hcAdmin")}catch{}async function C(e,t){let n=await fetch("/api/desk/"+e,t?{method:"POST",headers:{"Content-Type":"application/json","X-Admin":x||""},body:JSON.stringify(t)}:{headers:{"X-Admin":x||""}}),o=await n.json();if(n.status===401&&(x=null,E()),!n.ok)throw new Error(o.error);return o}var v=(e,t)=>async n=>{let o=n.currentTarget;e.textContent="",o.disabled=!0;try{await t()}catch(r){e.textContent=r.message}o.disabled=!1},W=()=>c("p",{class:"err",role:"alert"});function E(){let e=c("input",{id:"pw",type:"password",autocomplete:"current-password"}),t=W();M(c("h2",{},"Team sign in"),c("div",{class:"c"},c("label",{for:"pw"},"Team password"),e,t,c("div",{class:"row"},c("button",{onclick:v(t,async()=>{x=(await C("login",{password:e.value})).key;try{sessionStorage.setItem("hcAdmin",x)}catch{}await T()})},"Sign in"))))}var ze=e=>{if(e==="--")return"Unknown";try{return new Intl.DisplayNames(["en"],{type:"region"}).of(e)}catch{return e}};async function Fe(){let e=await C("admin-visits"),t={1:"Today",7:"Last 7 days",30:"Last 30 days"},n=c("div"),o=c("div",{class:"row"}),r=a=>{for(let i of o.children)i.className=i.dataset.d===String(a.days)?"":"b";n.replaceChildren(c("div",{class:"c"},c("div",{class:"big"},a.people.toLocaleString("en-US")),c("div",{class:"m"},a.days===1?"visitors":"daily visitors added together"),c("p",{},"From Telegram: "+a.telegram+". From a browser: "+(a.people-a.telegram)+". Pages opened: "+a.views+".")),a.countries.length?c("div",{class:"c"},c("table",{},c("thead",{},c("tr",{},c("th",{},"Country"),c("th",{},"Visitors"),c("th",{},"Telegram"),c("th",{},"Pages"))),c("tbody",{},a.countries.map(i=>c("tr",{},c("td",{},ze(i.cc)),c("td",{},String(i.people)),c("td",{},String(i.telegram)),c("td",{},String(i.views))))))):c("div",{class:"c"},"No visits yet."))};for(let a of e.ranges)o.append(c("button",{class:"b","data-d":a.days,onclick:()=>r(a)},t[a.days]));M(c("h2",{},"Visitors"),o,c("p",{class:"m"},"Counting starts from this update. Days follow Pakistan time. A person who uses two devices counts twice, and a VPN shows the country of the VPN."),n,c("h2",{},"Last 14 days"),c("div",{class:"c"},c("table",{},c("tbody",{},e.days.map(a=>c("tr",{},c("td",{},a.d),c("td",{},a.people+" visitors"),c("td",{},a.views+" pages")))))),c("div",{class:"row"},c("button",{class:"b",onclick:()=>T()},"Back"))),r(e.ranges[0])}async function T(){let e=await C("admin"),t=c("input",{id:"nt",maxlength:120}),n=c("textarea",{id:"nb",maxlength:4e3}),o=W();M(c("div",{class:"row"},c("button",{onclick:v(o,Fe)},"Visitors by country")),c("h2",{},"Tickets"),e.tickets.length?e.tickets.map(r=>c("button",{class:"b pick",onclick:()=>V(r.id)},c("b",{},r.subject),c("span",{},"Ticket "+r.id+", "+r.topic+", "+(r.open?r.waiting?"needs an answer":"answered":"closed")+", "+I(r.touched)))):c("div",{class:"c"},"No tickets yet."),c("h2",{},"Publish news"),c("div",{class:"c"},c("p",{},"Everyone who opens the hub sees this as a notification."),c("label",{for:"nt"},"Title"),t,c("label",{for:"nb"},"Text"),n,o,c("div",{class:"row"},c("button",{onclick:v(o,async()=>{await C("admin-news",{title:t.value,text:n.value}),await T()})},"Publish"))),e.news.map(r=>c("div",{class:"c"},c("b",{class:"t"},r.title),c("div",{class:"m"},I(r.at)),c("p",{class:"txt"},r.body),c("button",{class:"b",onclick:v(o,async()=>{confirm("Delete this news?")&&(await C("admin-news",{remove:r.id}),await T())})},"Delete"))),c("div",{class:"row"},c("button",{class:"b",onclick:v(o,async()=>{await C("logout",{}),x=null;try{sessionStorage.removeItem("hcAdmin")}catch{}E()})},"Sign out")))}async function V(e){let t=await C("admin-ticket",{id:e}),n=c("textarea",{id:"rp",maxlength:4e3}),o=W(),r=a=>v(o,async()=>{await C("admin-ticket",{id:e,...a()}),a().remove||a().close?await T():await V(e)});M(c("h2",{},t.subject),le(c,t),c("div",{class:"c"},c("label",{for:"rp"},"Reply"),n,o,c("div",{class:"row"},c("button",{onclick:v(o,async()=>{if(!n.value.trim())throw new Error("Write a reply.");await C("admin-ticket",{id:e,text:n.value}),await V(e)})},"Send reply"),c("button",{class:"b",onclick:r(()=>({close:1}))},"Close ticket"),c("button",{class:"b",onclick:a=>confirm("Delete this ticket for good?")&&r(()=>({remove:1}))(a)},"Delete"),c("button",{class:"b",onclick:()=>T()},"Back"))))}x?T().catch(()=>E()):E();})();
/*! Bundled license information:

@scure/base/index.js:
  (*! scure-base - MIT License (c) 2022 Paul Miller (paulmillr.com) *)
*/
