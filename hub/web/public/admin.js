(()=>{var de=Object.defineProperty;var ue=(e,t,n)=>t in e?de(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var y=(e,t,n)=>ue(e,typeof t!="symbol"?t+"":t,n);var he=e=>Object.freeze(e());function pe(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in e&&e.BYTES_PER_ELEMENT===1}function A(e){if(!pe(e))throw new TypeError("Uint8Array expected")}function X(e){if(typeof e!="function")throw new TypeError("function expected");return!0}function Y(e,t){if(typeof t!="string")throw new TypeError(`${e}: string expected`);return!0}function fe(e,t="number"){if(typeof e!="number")throw new TypeError(`${t}: expected number, got ${typeof e}`);if(!Number.isSafeInteger(e))throw new RangeError(`${t}: expected safe integer, got ${e}`)}function me(...e){let t=a=>a,n=(a,s)=>i=>a(s(i)),o=e.map(a=>a.encode).reduceRight(n,t),r=e.map(a=>a.decode).reduce(n,t);return{encode:o,decode:r}}function ge(...e){return me(...e)}var V=(()=>{try{let e=new TextDecoder;return e.decode(Uint8Array.of(65,48,43,127))==="A0+"?e:void 0}catch{return}})(),M=8192;function be(e){let t=e.length;if(V!==void 0&&t>=12)return V.decode(e);if(t<=M)return String.fromCharCode.apply(null,e);let n="";for(let o=0;o<t;o+=M)n+=String.fromCharCode.apply(null,e.subarray(o,o+M));return n}function we(e,t){let n=e.length;if(n>128)throw new Error("alphabet: max 128 letters");let o=new Uint8Array(n),r=new Int8Array(128).fill(-1);for(let a=0;a<n;a++){let s=e.charCodeAt(a);if(e.codePointAt(a)!==s||s>127)throw new Error("alphabet: single-char ASCII letters only");o[a]=s,r[s]=a}if(t!==void 0)for(let a of Object.keys(t)){let s=a.charCodeAt(0),i=r[t[a].charCodeAt(0)];if(a.length!==1||s>127||i===void 0||i===-1)throw new Error(`alphabet: invalid alias ${a}`);r[s]=i}return{encode:a=>{let s=new Uint8Array(a.length);for(let i=0;i<a.length;i++){let c=a[i],u=o[c];if(u===void 0)throw new Error(`alphabet.encode: invalid digit ${c}`);s[i]=u}return be(s)},decode:a=>{Y("decode",a);let s=a.length,i=new Uint8Array(s);for(let c=0;c<s;c++){let u=a.charCodeAt(c),l=u<128?r[u]:-1;if(l===-1)throw new Error(`Unknown letter "${a[c]}". Allowed: ${e}`);i[c]=l}return i}}}function ye(e,t){if(fe(e),e<=0)throw new RangeError(`checksum length must be positive: ${e}`);X(t);let n=t;return{encode(o){A(o);let r=n(o).slice(0,e),a=new Uint8Array(o.length+e);return a.set(o),a.set(r,o.length),a},decode(o){A(o);let r=o.slice(0,-e),a=o.slice(-e),s=n(r).slice(0,e);for(let i=0;i<e;i++)if(s[i]!==a[i])throw new Error("Invalid checksum");return r}}}var ke=656356768;var $=65536,xe=2048,Ce=4096,ve=(e,t)=>({encode:n=>{A(n);let o=n.length;if(o===0)return new Uint8Array(0);if(o>=$)throw new Error("invalid length");let r=0;for(;r<o-1&&n[r]===0;)r++;let a=Math.ceil(o/2),s=new Uint16Array(a),i=o&1;i&&(s[0]=n[0]);for(let p=i,m=i;p<o;p+=2,m++)s[m]=n[p]<<8|n[p+1];let c=[],u=0;for(;u<a;){let p=0;for(let m=u;m<a;m++){let b=p*65536+s[m],w=Math.floor(b/t);p=b-w*t,s[m]=w,w===0&&m===u&&u++}c.push(p)}let l=c.length-1,f=l*5;for(let p=c[l];f++,!(p<e);p=Math.floor(p/e));let h=new Uint8Array(r+f),g=h.length-1;for(let p=0;p<l;p++){let m=c[p];for(let b=0;b<5;b++)h[g--]=m%e,m=Math.floor(m/e)}for(let p=c[l];g>=r;p=Math.floor(p/e))h[g--]=p%e;return h},decode:n=>{A(n);let o=n.length;if(o===0)return new Uint8Array(0);if(o>=$)throw new Error("invalid length");let r=0;for(;r<o-1&&n[r]===0;)r++;let a=new Uint16Array(Math.ceil(o*6/16)+1),s=0,i=0,c=o%5||5;for(;i<o;){let h=0,g=1;for(let m=i+c;i<m;i++){let b=n[i];if(b>=e)throw new Error(`invalid integer: ${b}`);h=h*e+b,g*=e}c=5;let p=h;for(let m=0;m<s;m++){let b=a[m]*g+p;p=Math.floor(b/65536),a[m]=b-p*65536}for(;p>0;p=Math.floor(p/65536))a[s++]=p%65536}let u=s===0?1:s*2-(a[s-1]<256?1:0),l=new Uint8Array(r+u),f=l.length-1;for(let h=0;h<s;h++){let g=a[h];l[f--]=g&255,f>=r&&(l[f--]=g>>8)}return l}}),Te=(e,t)=>{let n=we(t);return{encode(o){if(A(o),o.length>xe)throw new Error("invalid length");return n.encode(e.encode(o))},decode(o){if(Y("baseN.decode",o),o.length>Ce)throw new Error("invalid length");return e.decode(n.decode(o))}}},Ae=ve(58,ke);var He=e=>Te(Ae,e),Oe=he(()=>He("123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"));var G=e=>{X(e);let t=e;return ge(ye(4,n=>t(t(n))),Oe)};var Le=e=>e/2**32|0,Ne=e=>e>>>0;function J(e,t,n,o){let r=Le(n),a=Ne(n);e.setUint32(t,o?a:r,o),e.setUint32(t+4,o?r:a,o)}function Z(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in e&&e.BYTES_PER_ELEMENT===1}var O=e=>e?`"${e}" `:"";function H(e,t=""){if(typeof e!="number")throw new TypeError(O(t)+"expected number, got "+typeof e);if(!Number.isSafeInteger(e)||e<0)throw new RangeError(O(t)+"expected integer >= 0, got "+e);return e}function Q(e,t=""){if(typeof e!="boolean")throw new TypeError(O(t)+"expected boolean, got type="+typeof e);return e}function B(e,t,n=""){if(Z(e)&&(t===void 0||e.length===t))return e;t!==void 0&&H(t,"length");let o=Z(e),r=t!==void 0?` of length ${t}`:"",a=o?`length=${e.length}`:`type=${typeof e}`,s=O(n)+"expected Uint8Array"+r+", got "+a;throw o?new RangeError(s):new TypeError(s)}function S(e,t=!0){if(t!==!0&&t!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof t);if(e.destroyed)throw new Error("hash was destroyed");if(t&&e.finished)throw new Error("digest() was already called")}function ee(e,t){B(e,void 0,"output");let n=t.outputLen;if(!(e.length>=n))throw new RangeError('"output" expected length >= '+n)}function _(e){return new DataView(e.buffer,e.byteOffset,e.byteLength)}function te(e,t,n,o=!1){let r=Uint8Array.prototype,a=Object.getPrototypeOf,s=ArrayBuffer.isView,i=Object.prototype.hasOwnProperty,c=Object.getOwnPropertyDescriptor(a(r),Symbol.toStringTag).get;return Object.freeze(Object.assign((l,f)=>o&&f!==void 0||!s(l)||a(l)!==r||c.call(l)!=="Uint8Array"||i.call(l,"length")||i.call(l,"buffer")||i.call(l,"byteOffset")||i.call(l,"byteLength")||l.length>t?e(l,f):n(l,l.length),e))}function Ee(e,t,n){let o=t(void 0);return e.outputLen=o.outputLen,e.blockLen=o.blockLen,e.canXOF=o.canXOF,e.create=r=>t(r),n&&Object.assign(e,n),Object.freeze(e)}function ne(e,t){return Ee((o,r)=>{let a=e(r);try{return a.update(o).digest()}catch(s){throw a.destroy(),s}},e,t)}var oe=e=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,e])});var L=class{constructor(t,n,o,r){y(this,"blockLen");y(this,"outputLen");y(this,"canXOF",!1);y(this,"padOffset");y(this,"isLE");y(this,"buffer");y(this,"view");y(this,"finished",!1);y(this,"length",0);y(this,"pos",0);y(this,"destroyed",!1);H(t,"blockLen"),H(n,"outputLen"),H(o,"padOffset"),Q(r,"isLE"),this.blockLen=t,this.outputLen=n,this.padOffset=o,this.isLE=r,this.buffer=new Uint8Array(t),this.view=_(this.buffer)}update(t){S(this),B(t);let{view:n,buffer:o,blockLen:r}=this,a=t.length,s=!1;for(let i=0;i<a;){let c=Math.min(r-this.pos,a-i);if(c===r){if(a-i<2*r&&t.byteLength-i>=r){o.set(a===r?t:t.subarray(i,i+r)),this.process(n,0),o.fill(0),i+=r,s=!0;continue}let u=_(t);for(;r<=a-i;i+=r)this.process(u,i);s=!0;continue}o.set(i===0&&c===a?t:t.subarray(i,i+c),this.pos),this.pos+=c,i+=c,this.pos===r&&(this.process(n,0),this.pos=0,s=!0)}return this.length+=t.length,s&&this.roundClean(),this}digestInto(t){S(this),ee(t,this),this.finished=!0;let{buffer:n,view:o,blockLen:r,isLE:a}=this,{pos:s}=this;n[s++]=128,n.fill(0,s),this.padOffset>r-s&&(this.process(o,0),n.fill(0)),J(o,r-8,this.length*8,a),this.process(o,0),this.roundClean();let i=this.outputLen,c=i/4,u=this.get();if(i%4||c>u.length)throw new Error("invalid outputLen");for(let l=0,f=0;l<c;l++,f+=4){let h=u[l];a?(t[f]=h,t[f+1]=h>>>8,t[f+2]=h>>>16,t[f+3]=h>>>24):(t[f]=h>>>24,t[f+1]=h>>>16,t[f+2]=h>>>8,t[f+3]=h)}}digest(){let{buffer:t,outputLen:n}=this;this.digestInto(t);let o=t.slice(0,n);return this.destroy(),o}_cloneIntoMeta(t){let{buffer:n,length:o,finished:r,destroyed:a,pos:s}=this;return t.destroyed=a,t.finished=r,t.length=o,t.pos=s,s&&t.buffer.set(n),t}clone(){return this._cloneInto()}};function R(e,t,n){let o=0;for(let r=2,a=0;a<e.length;r++){let s=2;for(;r%s;)s++;if(s===r){let i=t(r)%1*4294967296|0;e[a++]=i,o=(o<<5)-o+i|0}}if(o!==n)throw new Error("invalid SHA2 constants");return e}var j=R(new Uint32Array(8),Math.sqrt,-1516613119);var re=R(new Int32Array(64),Math.cbrt,-366505483),N=new Int32Array(new ArrayBuffer(64)),U=!1;function Ie(e,t,n){e[t]=n>>>24,e[t+1]=n>>>16,e[t+2]=n>>>8,e[t+3]=n}var Me=new Int32Array(8);function ae(e,t){let n=e[0],o=e[1],r=e[2],a=e[3],s=e[4],i=e[5],c=e[6],u=e[7],l=0,f=0;for(let h=0;h<64;h+=2){let g=h&15,p=t[g];if(h>=16){let w=t[g+1&15],k=t[g+14&15];p=(p+((w>>>7|w<<25)^(w>>>18|w<<14)^w>>>3)|0)+(t[g+9&15]+((k>>>17|k<<15)^(k>>>19|k<<13)^k>>>10)|0)|0,t[g]=p}l=((u+re[h]|0)+p|0)+(c^s&(i^c))|0,l=l+((s>>>6|s<<26)^(s>>>11|s<<21)^(s>>>25|s<<7))|0,f=((n>>>2|n<<30)^(n>>>13|n<<19)^(n>>>22|n<<10))+(n&o^r&(n^o))|0,u=c,c=i,i=s,s=a+l|0,a=r,r=o,o=n,n=l+f|0;let m=h+1&15,b=t[m];if(h>=16){let w=t[m+1&15],k=t[m+14&15];b=(b+((w>>>7|w<<25)^(w>>>18|w<<14)^w>>>3)|0)+(t[m+9&15]+((k>>>17|k<<15)^(k>>>19|k<<13)^k>>>10)|0)|0,t[m]=b}l=((u+re[h+1]|0)+b|0)+(c^s&(i^c))|0,l=l+((s>>>6|s<<26)^(s>>>11|s<<21)^(s>>>25|s<<7))|0,f=((n>>>2|n<<30)^(n>>>13|n<<19)^(n>>>22|n<<10))+(n&o^r&(n^o))|0,u=c,c=i,i=s,s=a+l|0,a=r,r=o,o=n,n=l+f|0}e[0]=n+e[0]|0,e[1]=o+e[1]|0,e[2]=r+e[2]|0,e[3]=a+e[3]|0,e[4]=s+e[4]|0,e[5]=i+e[5]|0,e[6]=c+e[6]|0,e[7]=u+e[7]|0}function Be(e,t,n,o,r,a){a.set(n);for(let i=0;;i+=64){let c=Math.min(64,Math.max(0,t-i)),u=0;for(;u+4<=c;u+=4){let g=i+u;r[u>>>2]=e[g]<<24|e[g+1]<<16|e[g+2]<<8|e[g+3]}for(let g=u>>>2;g<16;g++)r[g]=0;let l=0,f=24;for(;u<c;u++,f-=8)l|=e[i+u]<<f;t>=i&&c<64&&(r[u>>>2]=l|128<<f);let h=t-i<56;if(h&&(r[15]=t*8),ae(a,r),h)break}let s=new Uint8Array(o);for(let i=0;i<o;i+=4)Ie(s,i,a[i>>>2]);return s}function Se(e,t,n,o){let r=!U,a=r?N:new Int32Array(16),s=r?Me:new Int32Array(8);r&&(U=!0);try{return Be(e,t,n,o,a,s)}finally{for(let i=0;i<16;i++)a[i]=0;for(let i=0;i<8;i++)s[i]=0;r&&(U=!1)}}function _e(e,t){let n=e.outputLen;return te(e,119,(o,r)=>Se(o,r,t,n))}var D=class extends L{constructor(n,o){super(64,n,8,!1);y(this,"S");let r=new Int32Array(8);r.set(o),this.S=r}get(){return this.S}_cloneInto(n){return(n||(n=new this.constructor)).S.set(this.S),this._cloneIntoMeta(n)}process(n,o){for(let r=0;r<16;r++,o+=4)N[r]=n.getInt32(o,!1);ae(this.S,N)}roundClean(){for(let n=0;n<16;n++)N[n]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let n=0;n<8;n++)this.S[n]=0}},P=class extends D{constructor(){super(32,j)}};var ie=_e(ne(()=>new P,oe(1)),j);var it=G(ie);var st=new TextEncoder,ct=new TextDecoder;var K=`Home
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
`;var ut="about tech paper com sup h1 sub cta1 cta2 st_sync st_pause st_live st_off blocks about_h about_p tech_h t1h t1 t2h t2 t3h t3 n1 n2 n3 plan_h p1 p2 p3 p4 wallet_h wallet_p paper_h paper_p com_h com_p who_h who_p foot".split(" ");var se=e=>e.trimEnd().split(`
`),je=new Map(se(K).map((e,t)=>[e,t])),Ue="en",De=se(K),z=()=>Ue;var ce=(e,...t)=>{let n=je.get(e);return(n===void 0?e:De[n]).replace(/\{(\d)\}/g,(o,r)=>t[r])};var Pe=e=>document.createTextNode(e);var E=e=>new Date(e*1e3).toLocaleString(z()==="en"?"en-GB":z(),{calendar:"gregory",day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"});var le=(e,t)=>e("div",{class:"thread"},t.messages.map(n=>e("div",{class:"msg"+(n.team?" team":"")},e("b",{},ce(n.team?"HTMLCOIN team":"Visitor")),e("span",{class:"m"},E(n.at)),e("p",{class:"txt"},Pe(n.body)))));var Ke=document.getElementById("main"),d=(e,t,...n)=>{let o=document.createElement(e);for(let[r,a]of Object.entries(t||{}))r.startsWith("on")?o.addEventListener(r.slice(2),a):a!==!1&&a!=null&&o.setAttribute(r,a);return o.append(...n.flat(9).filter(r=>r!=null&&r!==!1)),o},W=(...e)=>Ke.replaceChildren(...e.flat(9).filter(Boolean)),C=null;try{C=sessionStorage.getItem("hcAdmin")}catch{}async function x(e,t){let n=await fetch("/api/desk/"+e,t?{method:"POST",headers:{"Content-Type":"application/json","X-Admin":C||""},body:JSON.stringify(t)}:{headers:{"X-Admin":C||""}}),o=await n.json();if(n.status===401&&(C=null,I()),!n.ok)throw new Error(o.error);return o}var v=(e,t)=>async n=>{let o=n.currentTarget;e.textContent="",o.disabled=!0;try{await t()}catch(r){e.textContent=r.message}o.disabled=!1},q=()=>d("p",{class:"err",role:"alert"});function I(){let e=d("input",{id:"pw",type:"password",autocomplete:"current-password"}),t=q();W(d("h2",{},"Team sign in"),d("div",{class:"c"},d("label",{for:"pw"},"Team password"),e,t,d("div",{class:"row"},d("button",{onclick:v(t,async()=>{C=(await x("login",{password:e.value})).key;try{sessionStorage.setItem("hcAdmin",C)}catch{}await T()})},"Sign in"))))}async function T(){let e=await x("admin"),t=d("input",{id:"nt",maxlength:120}),n=d("textarea",{id:"nb",maxlength:4e3}),o=q();W(d("h2",{},"Tickets"),e.tickets.length?e.tickets.map(r=>d("button",{class:"b pick",onclick:()=>F(r.id)},d("b",{},r.subject),d("span",{},"Ticket "+r.id+", "+r.topic+", "+(r.open?r.waiting?"needs an answer":"answered":"closed")+", "+E(r.touched)))):d("div",{class:"c"},"No tickets yet."),d("h2",{},"Publish news"),d("div",{class:"c"},d("p",{},"Everyone who opens the hub sees this as a notification."),d("label",{for:"nt"},"Title"),t,d("label",{for:"nb"},"Text"),n,o,d("div",{class:"row"},d("button",{onclick:v(o,async()=>{await x("admin-news",{title:t.value,text:n.value}),await T()})},"Publish"))),e.news.map(r=>d("div",{class:"c"},d("b",{class:"t"},r.title),d("div",{class:"m"},E(r.at)),d("p",{class:"txt"},r.body),d("button",{class:"b",onclick:v(o,async()=>{confirm("Delete this news?")&&(await x("admin-news",{remove:r.id}),await T())})},"Delete"))),d("div",{class:"row"},d("button",{class:"b",onclick:v(o,async()=>{await x("logout",{}),C=null;try{sessionStorage.removeItem("hcAdmin")}catch{}I()})},"Sign out")))}async function F(e){let t=await x("admin-ticket",{id:e}),n=d("textarea",{id:"rp",maxlength:4e3}),o=q(),r=a=>v(o,async()=>{await x("admin-ticket",{id:e,...a()}),a().remove||a().close?await T():await F(e)});W(d("h2",{},t.subject),le(d,t),d("div",{class:"c"},d("label",{for:"rp"},"Reply"),n,o,d("div",{class:"row"},d("button",{onclick:v(o,async()=>{if(!n.value.trim())throw new Error("Write a reply.");await x("admin-ticket",{id:e,text:n.value}),await F(e)})},"Send reply"),d("button",{class:"b",onclick:r(()=>({close:1}))},"Close ticket"),d("button",{class:"b",onclick:a=>confirm("Delete this ticket for good?")&&r(()=>({remove:1}))(a)},"Delete"),d("button",{class:"b",onclick:()=>T()},"Back"))))}C?T().catch(()=>I()):I();})();
/*! Bundled license information:

@scure/base/index.js:
  (*! scure-base - MIT License (c) 2022 Paul Miller (paulmillr.com) *)
*/
