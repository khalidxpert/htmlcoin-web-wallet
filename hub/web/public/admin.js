(()=>{var ue=Object.defineProperty;var he=(e,t,n)=>t in e?ue(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var w=(e,t,n)=>he(e,typeof t!="symbol"?t+"":t,n);var pe=e=>Object.freeze(e());function fe(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in e&&e.BYTES_PER_ELEMENT===1}function A(e){if(!fe(e))throw new TypeError("Uint8Array expected")}function Y(e){if(typeof e!="function")throw new TypeError("function expected");return!0}function X(e,t){if(typeof t!="string")throw new TypeError(`${e}: string expected`);return!0}function me(e,t="number"){if(typeof e!="number")throw new TypeError(`${t}: expected number, got ${typeof e}`);if(!Number.isSafeInteger(e))throw new RangeError(`${t}: expected safe integer, got ${e}`)}function ge(...e){let t=a=>a,n=(a,s)=>c=>a(s(c)),o=e.map(a=>a.encode).reduceRight(n,t),r=e.map(a=>a.decode).reduce(n,t);return{encode:o,decode:r}}function ye(...e){return ge(...e)}var q=(()=>{try{let e=new TextDecoder;return e.decode(Uint8Array.of(65,48,43,127))==="A0+"?e:void 0}catch{return}})(),B=8192;function be(e){let t=e.length;if(q!==void 0&&t>=12)return q.decode(e);if(t<=B)return String.fromCharCode.apply(null,e);let n="";for(let o=0;o<t;o+=B)n+=String.fromCharCode.apply(null,e.subarray(o,o+B));return n}function we(e,t){let n=e.length;if(n>128)throw new Error("alphabet: max 128 letters");let o=new Uint8Array(n),r=new Int8Array(128).fill(-1);for(let a=0;a<n;a++){let s=e.charCodeAt(a);if(e.codePointAt(a)!==s||s>127)throw new Error("alphabet: single-char ASCII letters only");o[a]=s,r[s]=a}if(t!==void 0)for(let a of Object.keys(t)){let s=a.charCodeAt(0),c=r[t[a].charCodeAt(0)];if(a.length!==1||s>127||c===void 0||c===-1)throw new Error(`alphabet: invalid alias ${a}`);r[s]=c}return{encode:a=>{let s=new Uint8Array(a.length);for(let c=0;c<a.length;c++){let l=a[c],u=o[l];if(u===void 0)throw new Error(`alphabet.encode: invalid digit ${l}`);s[c]=u}return be(s)},decode:a=>{X("decode",a);let s=a.length,c=new Uint8Array(s);for(let l=0;l<s;l++){let u=a.charCodeAt(l),d=u<128?r[u]:-1;if(d===-1)throw new Error(`Unknown letter "${a[l]}". Allowed: ${e}`);c[l]=d}return c}}}function ke(e,t){if(me(e),e<=0)throw new RangeError(`checksum length must be positive: ${e}`);Y(t);let n=t;return{encode(o){A(o);let r=n(o).slice(0,e),a=new Uint8Array(o.length+e);return a.set(o),a.set(r,o.length),a},decode(o){A(o);let r=o.slice(0,-e),a=o.slice(-e),s=n(r).slice(0,e);for(let c=0;c<e;c++)if(s[c]!==a[c])throw new Error("Invalid checksum");return r}}}var Ce=656356768;var $=65536,xe=2048,ve=4096,Te=(e,t)=>({encode:n=>{A(n);let o=n.length;if(o===0)return new Uint8Array(0);if(o>=$)throw new Error("invalid length");let r=0;for(;r<o-1&&n[r]===0;)r++;let a=Math.ceil(o/2),s=new Uint16Array(a),c=o&1;c&&(s[0]=n[0]);for(let p=c,m=c;p<o;p+=2,m++)s[m]=n[p]<<8|n[p+1];let l=[],u=0;for(;u<a;){let p=0;for(let m=u;m<a;m++){let y=p*65536+s[m],b=Math.floor(y/t);p=y-b*t,s[m]=b,b===0&&m===u&&u++}l.push(p)}let d=l.length-1,f=d*5;for(let p=l[d];f++,!(p<e);p=Math.floor(p/e));let h=new Uint8Array(r+f),g=h.length-1;for(let p=0;p<d;p++){let m=l[p];for(let y=0;y<5;y++)h[g--]=m%e,m=Math.floor(m/e)}for(let p=l[d];g>=r;p=Math.floor(p/e))h[g--]=p%e;return h},decode:n=>{A(n);let o=n.length;if(o===0)return new Uint8Array(0);if(o>=$)throw new Error("invalid length");let r=0;for(;r<o-1&&n[r]===0;)r++;let a=new Uint16Array(Math.ceil(o*6/16)+1),s=0,c=0,l=o%5||5;for(;c<o;){let h=0,g=1;for(let m=c+l;c<m;c++){let y=n[c];if(y>=e)throw new Error(`invalid integer: ${y}`);h=h*e+y,g*=e}l=5;let p=h;for(let m=0;m<s;m++){let y=a[m]*g+p;p=Math.floor(y/65536),a[m]=y-p*65536}for(;p>0;p=Math.floor(p/65536))a[s++]=p%65536}let u=s===0?1:s*2-(a[s-1]<256?1:0),d=new Uint8Array(r+u),f=d.length-1;for(let h=0;h<s;h++){let g=a[h];d[f--]=g&255,f>=r&&(d[f--]=g>>8)}return d}}),Ae=(e,t)=>{let n=we(t);return{encode(o){if(A(o),o.length>xe)throw new Error("invalid length");return n.encode(e.encode(o))},decode(o){if(X("baseN.decode",o),o.length>ve)throw new Error("invalid length");return e.decode(n.decode(o))}}},He=Te(58,Ce);var Oe=e=>Ae(He,e),Le=pe(()=>Oe("123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"));var G=e=>{Y(e);let t=e;return ye(ke(4,n=>t(t(n))),Le)};var Ne=e=>e/2**32|0,Ie=e=>e>>>0;function J(e,t,n,o){let r=Ne(n),a=Ie(n);e.setUint32(t,o?a:r,o),e.setUint32(t+4,o?r:a,o)}function Z(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in e&&e.BYTES_PER_ELEMENT===1}var N=e=>e?`"${e}" `:"";function H(e,t=""){if(typeof e!="number")throw new TypeError(N(t)+"expected number, got "+typeof e);if(!Number.isSafeInteger(e)||e<0)throw new RangeError(N(t)+"expected integer >= 0, got "+e);return e}function Q(e,t=""){if(typeof e!="boolean")throw new TypeError(N(t)+"expected boolean, got type="+typeof e);return e}function S(e,t,n=""){if(Z(e)&&(t===void 0||e.length===t))return e;t!==void 0&&H(t,"length");let o=Z(e),r=t!==void 0?` of length ${t}`:"",a=o?`length=${e.length}`:`type=${typeof e}`,s=N(n)+"expected Uint8Array"+r+", got "+a;throw o?new RangeError(s):new TypeError(s)}function _(e,t=!0){if(t!==!0&&t!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof t);if(e.destroyed)throw new Error("hash was destroyed");if(t&&e.finished)throw new Error("digest() was already called")}function ee(e,t){S(e,void 0,"output");let n=t.outputLen;if(!(e.length>=n))throw new RangeError('"output" expected length >= '+n)}function R(e){return new DataView(e.buffer,e.byteOffset,e.byteLength)}function te(e,t,n,o=!1){let r=Uint8Array.prototype,a=Object.getPrototypeOf,s=ArrayBuffer.isView,c=Object.prototype.hasOwnProperty,l=Object.getOwnPropertyDescriptor(a(r),Symbol.toStringTag).get;return Object.freeze(Object.assign((d,f)=>o&&f!==void 0||!s(d)||a(d)!==r||l.call(d)!=="Uint8Array"||c.call(d,"length")||c.call(d,"buffer")||c.call(d,"byteOffset")||c.call(d,"byteLength")||d.length>t?e(d,f):n(d,d.length),e))}function Ee(e,t,n){let o=t(void 0);return e.outputLen=o.outputLen,e.blockLen=o.blockLen,e.canXOF=o.canXOF,e.create=r=>t(r),n&&Object.assign(e,n),Object.freeze(e)}function ne(e,t){return Ee((o,r)=>{let a=e(r);try{return a.update(o).digest()}catch(s){throw a.destroy(),s}},e,t)}var oe=e=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,e])});var I=class{constructor(t,n,o,r){w(this,"blockLen");w(this,"outputLen");w(this,"canXOF",!1);w(this,"padOffset");w(this,"isLE");w(this,"buffer");w(this,"view");w(this,"finished",!1);w(this,"length",0);w(this,"pos",0);w(this,"destroyed",!1);H(t,"blockLen"),H(n,"outputLen"),H(o,"padOffset"),Q(r,"isLE"),this.blockLen=t,this.outputLen=n,this.padOffset=o,this.isLE=r,this.buffer=new Uint8Array(t),this.view=R(this.buffer)}update(t){_(this),S(t);let{view:n,buffer:o,blockLen:r}=this,a=t.length,s=!1;for(let c=0;c<a;){let l=Math.min(r-this.pos,a-c);if(l===r){if(a-c<2*r&&t.byteLength-c>=r){o.set(a===r?t:t.subarray(c,c+r)),this.process(n,0),o.fill(0),c+=r,s=!0;continue}let u=R(t);for(;r<=a-c;c+=r)this.process(u,c);s=!0;continue}o.set(c===0&&l===a?t:t.subarray(c,c+l),this.pos),this.pos+=l,c+=l,this.pos===r&&(this.process(n,0),this.pos=0,s=!0)}return this.length+=t.length,s&&this.roundClean(),this}digestInto(t){_(this),ee(t,this),this.finished=!0;let{buffer:n,view:o,blockLen:r,isLE:a}=this,{pos:s}=this;n[s++]=128,n.fill(0,s),this.padOffset>r-s&&(this.process(o,0),n.fill(0)),J(o,r-8,this.length*8,a),this.process(o,0),this.roundClean();let c=this.outputLen,l=c/4,u=this.get();if(c%4||l>u.length)throw new Error("invalid outputLen");for(let d=0,f=0;d<l;d++,f+=4){let h=u[d];a?(t[f]=h,t[f+1]=h>>>8,t[f+2]=h>>>16,t[f+3]=h>>>24):(t[f]=h>>>24,t[f+1]=h>>>16,t[f+2]=h>>>8,t[f+3]=h)}}digest(){let{buffer:t,outputLen:n}=this;this.digestInto(t);let o=t.slice(0,n);return this.destroy(),o}_cloneIntoMeta(t){let{buffer:n,length:o,finished:r,destroyed:a,pos:s}=this;return t.destroyed=a,t.finished=r,t.length=o,t.pos=s,s&&t.buffer.set(n),t}clone(){return this._cloneInto()}};function j(e,t,n){let o=0;for(let r=2,a=0;a<e.length;r++){let s=2;for(;r%s;)s++;if(s===r){let c=t(r)%1*4294967296|0;e[a++]=c,o=(o<<5)-o+c|0}}if(o!==n)throw new Error("invalid SHA2 constants");return e}var U=j(new Uint32Array(8),Math.sqrt,-1516613119);var re=j(new Int32Array(64),Math.cbrt,-366505483),E=new Int32Array(new ArrayBuffer(64)),D=!1;function Me(e,t,n){e[t]=n>>>24,e[t+1]=n>>>16,e[t+2]=n>>>8,e[t+3]=n}var Be=new Int32Array(8);function ae(e,t){let n=e[0],o=e[1],r=e[2],a=e[3],s=e[4],c=e[5],l=e[6],u=e[7],d=0,f=0;for(let h=0;h<64;h+=2){let g=h&15,p=t[g];if(h>=16){let b=t[g+1&15],k=t[g+14&15];p=(p+((b>>>7|b<<25)^(b>>>18|b<<14)^b>>>3)|0)+(t[g+9&15]+((k>>>17|k<<15)^(k>>>19|k<<13)^k>>>10)|0)|0,t[g]=p}d=((u+re[h]|0)+p|0)+(l^s&(c^l))|0,d=d+((s>>>6|s<<26)^(s>>>11|s<<21)^(s>>>25|s<<7))|0,f=((n>>>2|n<<30)^(n>>>13|n<<19)^(n>>>22|n<<10))+(n&o^r&(n^o))|0,u=l,l=c,c=s,s=a+d|0,a=r,r=o,o=n,n=d+f|0;let m=h+1&15,y=t[m];if(h>=16){let b=t[m+1&15],k=t[m+14&15];y=(y+((b>>>7|b<<25)^(b>>>18|b<<14)^b>>>3)|0)+(t[m+9&15]+((k>>>17|k<<15)^(k>>>19|k<<13)^k>>>10)|0)|0,t[m]=y}d=((u+re[h+1]|0)+y|0)+(l^s&(c^l))|0,d=d+((s>>>6|s<<26)^(s>>>11|s<<21)^(s>>>25|s<<7))|0,f=((n>>>2|n<<30)^(n>>>13|n<<19)^(n>>>22|n<<10))+(n&o^r&(n^o))|0,u=l,l=c,c=s,s=a+d|0,a=r,r=o,o=n,n=d+f|0}e[0]=n+e[0]|0,e[1]=o+e[1]|0,e[2]=r+e[2]|0,e[3]=a+e[3]|0,e[4]=s+e[4]|0,e[5]=c+e[5]|0,e[6]=l+e[6]|0,e[7]=u+e[7]|0}function Se(e,t,n,o,r,a){a.set(n);for(let c=0;;c+=64){let l=Math.min(64,Math.max(0,t-c)),u=0;for(;u+4<=l;u+=4){let g=c+u;r[u>>>2]=e[g]<<24|e[g+1]<<16|e[g+2]<<8|e[g+3]}for(let g=u>>>2;g<16;g++)r[g]=0;let d=0,f=24;for(;u<l;u++,f-=8)d|=e[c+u]<<f;t>=c&&l<64&&(r[u>>>2]=d|128<<f);let h=t-c<56;if(h&&(r[15]=t*8),ae(a,r),h)break}let s=new Uint8Array(o);for(let c=0;c<o;c+=4)Me(s,c,a[c>>>2]);return s}function _e(e,t,n,o){let r=!D,a=r?E:new Int32Array(16),s=r?Be:new Int32Array(8);r&&(D=!0);try{return Se(e,t,n,o,a,s)}finally{for(let c=0;c<16;c++)a[c]=0;for(let c=0;c<8;c++)s[c]=0;r&&(D=!1)}}function Re(e,t){let n=e.outputLen;return te(e,119,(o,r)=>_e(o,r,t,n))}var P=class extends I{constructor(n,o){super(64,n,8,!1);w(this,"S");let r=new Int32Array(8);r.set(o),this.S=r}get(){return this.S}_cloneInto(n){return(n||(n=new this.constructor)).S.set(this.S),this._cloneIntoMeta(n)}process(n,o){for(let r=0;r<16;r++,o+=4)E[r]=n.getInt32(o,!1);ae(this.S,E)}roundClean(){for(let n=0;n<16;n++)E[n]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let n=0;n<8;n++)this.S[n]=0}},K=class extends P{constructor(){super(32,U)}};var ie=Re(ne(()=>new K,oe(1)),U);var lt=G(ie);var dt=new TextEncoder,ut=new TextDecoder;var z=`Home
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
Card
Pets
Sign in with your wallet
Your wallet signs a short message to prove the address is yours. No coins move and no fee is paid.
Sign in
Sign out
Create or open a wallet first.
Digital card
Share your contact details with one link or QR code.
Keep health records and make a page that helps if a pet gets lost.
Anyone with the link can see this page. Add only what you want to share.
Photo
Remove photo
Name
Job or title
Company
About
Phone
Email
Website
City
Card link
Use 3 to 40 small letters, numbers or dashes.
This link is already taken.
Colour
Show my HTMLCOIN address
Save
Saved
View page
Copy link
Delete
Delete this for good?
Save contact
Call
Report this page
Add a pet
Animal
Dog
Cat
Bird
Rabbit
Horse
Breed
Date of birth
Show my phone number on the pet's page
This pet is lost
Lost pets
LOST
If you found this pet, please contact the owner.
Health records
Vaccination
Vet visit
Medicine
Details
Date
Next date
Add
Only you can see these records.
This page does not exist.
Write a name.
This photo cannot be used. Choose a JPG or PNG picture.
You can add up to 5 pets.
Please sign in again.
Write the details and a date.
No pets are marked as lost.
Market
Services, jobs and items for sale
Services
Jobs
For sale
I offer a service
I need someone for a job
I am selling something
Add a listing
My listings
Title
Price
Category
Design
Programming
Writing
Translation
Marketing
Electronics
Home and garden
Clothes
Contact
Write at least one way to contact you.
Only signed-in members can see your contact details.
Sign in to see the contact details.
HTMLCOIN does not hold payments or check listings. Do not pay a stranger in advance.
Do not list anything illegal, weapons, drugs, adult content or investment offers.
No listings here yet.
Search
You can add up to 10 listings.
A listing closes by itself after 60 days.
Write a title and a description.
Price to be agreed
`;var ft="about tech paper com sup h1 sub cta1 cta2 st_sync st_pause st_live st_off blocks about_h about_p tech_h t1h t1 t2h t2 t3h t3 n1 n2 n3 plan_h p1 p2 p3 p4 wallet_h wallet_p paper_h paper_p com_h com_p who_h who_p foot".split(" ");var se=e=>e.trimEnd().split(`
`),Ue=new Map(se(z).map((e,t)=>[e,t])),De="en",Pe=se(z),F=()=>De;var ce=(e,...t)=>{let n=Ue.get(e);return(n===void 0?e:Pe[n]).replace(/\{(\d)\}/g,(o,r)=>t[r])};var Ke=e=>document.createTextNode(e);var M=e=>new Date(e*1e3).toLocaleString(F()==="en"?"en-GB":F(),{calendar:"gregory",day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"});var le=(e,t)=>e("div",{class:"thread"},t.messages.map(n=>e("div",{class:"msg"+(n.team?" team":"")},e("b",{},ce(n.team?"HTMLCOIN team":"Visitor")),e("span",{class:"m"},M(n.at)),e("p",{class:"txt"},Ke(n.body)))));var ze=document.getElementById("main"),i=(e,t,...n)=>{let o=document.createElement(e);for(let[r,a]of Object.entries(t||{}))r.startsWith("on")?o.addEventListener(r.slice(2),a):a!==!1&&a!=null&&o.setAttribute(r,a);return o.append(...n.flat(9).filter(r=>r!=null&&r!==!1)),o},L=(...e)=>ze.replaceChildren(...e.flat(9).filter(Boolean)),C=null;try{C=sessionStorage.getItem("hcAdmin")}catch{}async function x(e,t){let n=await fetch("/api/desk/"+e,t?{method:"POST",headers:{"Content-Type":"application/json","X-Admin":C||""},body:JSON.stringify(t)}:{headers:{"X-Admin":C||""}}),o=await n.json();if(n.status===401&&(C=null,O()),!n.ok)throw new Error(o.error);return o}var v=(e,t)=>async n=>{let o=n.currentTarget;e.textContent="",o.disabled=!0;try{await t()}catch(r){e.textContent=r.message}o.disabled=!1},V=()=>i("p",{class:"err",role:"alert"});function O(){let e=i("input",{id:"pw",type:"password",autocomplete:"current-password"}),t=V();L(i("h2",{},"Team sign in"),i("div",{class:"c"},i("label",{for:"pw"},"Team password"),e,t,i("div",{class:"row"},i("button",{onclick:v(t,async()=>{C=(await x("login",{password:e.value})).key;try{sessionStorage.setItem("hcAdmin",C)}catch{}await T()})},"Sign in"))))}var Fe=e=>{if(e==="--")return"Unknown";try{return new Intl.DisplayNames(["en"],{type:"region"}).of(e)}catch{return e}};async function We(){let e=await x("admin-visits"),t={1:"Today",7:"Last 7 days",30:"Last 30 days"},n=i("div"),o=i("div",{class:"row"}),r=a=>{for(let s of o.children)s.className=s.dataset.d===String(a.days)?"":"b";n.replaceChildren(i("div",{class:"c"},i("div",{class:"big"},a.people.toLocaleString("en-US")),i("div",{class:"m"},a.days===1?"visitors":"daily visitors added together"),i("p",{},"From Telegram: "+a.telegram+". From a browser: "+(a.people-a.telegram)+". Pages opened: "+a.views+".")),a.countries.length?i("div",{class:"c"},i("table",{},i("thead",{},i("tr",{},i("th",{},"Country"),i("th",{},"Visitors"),i("th",{},"Telegram"),i("th",{},"Pages"))),i("tbody",{},a.countries.map(s=>i("tr",{},i("td",{},Fe(s.cc)),i("td",{},String(s.people)),i("td",{},String(s.telegram)),i("td",{},String(s.views))))))):i("div",{class:"c"},"No visits yet."))};for(let a of e.ranges)o.append(i("button",{class:"b","data-d":a.days,onclick:()=>r(a)},t[a.days]));L(i("h2",{},"Visitors"),o,i("p",{class:"m"},"Counting starts from this update. Days follow Pakistan time. A person who uses two devices counts twice, and a VPN shows the country of the VPN."),n,i("h2",{},"Last 14 days"),i("div",{class:"c"},i("table",{},i("tbody",{},e.days.map(a=>i("tr",{},i("td",{},a.d),i("td",{},a.people+" visitors"),i("td",{},a.views+" pages")))))),i("div",{class:"row"},i("button",{class:"b",onclick:()=>T()},"Back"))),r(e.ranges[0])}async function de(e){e=e||await(await fetch("/api/m/admin",{headers:{"X-Admin":C||""}})).json();let t=n=>o=>i("div",{class:"tok"},i("span",{},i("a",{href:{card:"/c/",pet:"/p/",listing:"/l/"}[n]+o.key,target:"_blank"},o.name),i("br"),i("span",{class:"m"},o.a)),i("button",{class:"b sm",onclick:async()=>de(await(await fetch("/api/m/admin",{method:"POST",headers:{"Content-Type":"application/json","X-Admin":C||""},body:JSON.stringify({type:n,key:o.key,hidden:!o.hidden})})).json())},o.hidden?"Show again":"Hide"));if(e.error)return O();L(i("h2",{},"Cards, pets and listings"),i("p",{},"Members: "+e.members+". Hide a page if it is fake, harmful or reported."),i("h2",{},"Cards"),i("div",{class:"c"},e.cards.length?e.cards.map(t("card")):"None yet."),i("h2",{},"Pets"),i("div",{class:"c"},e.pets.length?e.pets.map(t("pet")):"None yet."),i("h2",{},"Listings"),i("div",{class:"c"},e.listings.length?e.listings.map(t("listing")):"None yet."),i("div",{class:"row"},i("button",{class:"b",onclick:()=>T()},"Back")))}async function T(){let e=await x("admin"),t=i("input",{id:"nt",maxlength:120}),n=i("textarea",{id:"nb",maxlength:4e3}),o=V();L(i("div",{class:"row"},i("button",{onclick:v(o,We)},"Visitors by country"),i("button",{class:"b",onclick:v(o,()=>de())},"Cards, pets and listings")),i("h2",{},"Tickets"),e.tickets.length?e.tickets.map(r=>i("button",{class:"b pick",onclick:()=>W(r.id)},i("b",{},r.subject),i("span",{},"Ticket "+r.id+", "+r.topic+", "+(r.open?r.waiting?"needs an answer":"answered":"closed")+", "+M(r.touched)))):i("div",{class:"c"},"No tickets yet."),i("h2",{},"Publish news"),i("div",{class:"c"},i("p",{},"Everyone who opens the hub sees this as a notification."),i("label",{for:"nt"},"Title"),t,i("label",{for:"nb"},"Text"),n,o,i("div",{class:"row"},i("button",{onclick:v(o,async()=>{await x("admin-news",{title:t.value,text:n.value}),await T()})},"Publish"))),e.news.map(r=>i("div",{class:"c"},i("b",{class:"t"},r.title),i("div",{class:"m"},M(r.at)),i("p",{class:"txt"},r.body),i("button",{class:"b",onclick:v(o,async()=>{confirm("Delete this news?")&&(await x("admin-news",{remove:r.id}),await T())})},"Delete"))),i("div",{class:"row"},i("button",{class:"b",onclick:v(o,async()=>{await x("logout",{}),C=null;try{sessionStorage.removeItem("hcAdmin")}catch{}O()})},"Sign out")))}async function W(e){let t=await x("admin-ticket",{id:e}),n=i("textarea",{id:"rp",maxlength:4e3}),o=V(),r=a=>v(o,async()=>{await x("admin-ticket",{id:e,...a()}),a().remove||a().close?await T():await W(e)});L(i("h2",{},t.subject),le(i,t),i("div",{class:"c"},i("label",{for:"rp"},"Reply"),n,o,i("div",{class:"row"},i("button",{onclick:v(o,async()=>{if(!n.value.trim())throw new Error("Write a reply.");await x("admin-ticket",{id:e,text:n.value}),await W(e)})},"Send reply"),i("button",{class:"b",onclick:r(()=>({close:1}))},"Close ticket"),i("button",{class:"b",onclick:a=>confirm("Delete this ticket for good?")&&r(()=>({remove:1}))(a)},"Delete"),i("button",{class:"b",onclick:()=>T()},"Back"))))}C?T().catch(()=>O()):O();})();
/*! Bundled license information:

@scure/base/index.js:
  (*! scure-base - MIT License (c) 2022 Paul Miller (paulmillr.com) *)
*/
