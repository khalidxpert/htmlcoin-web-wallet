(()=>{var me=Object.defineProperty;var fe=(e,t,n)=>t in e?me(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var w=(e,t,n)=>fe(e,typeof t!="symbol"?t+"":t,n);var ge=e=>Object.freeze(e());function ye(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in e&&e.BYTES_PER_ELEMENT===1}function A(e){if(!ye(e))throw new TypeError("Uint8Array expected")}function G(e){if(typeof e!="function")throw new TypeError("function expected");return!0}function J(e,t){if(typeof t!="string")throw new TypeError(`${e}: string expected`);return!0}function be(e,t="number"){if(typeof e!="number")throw new TypeError(`${t}: expected number, got ${typeof e}`);if(!Number.isSafeInteger(e))throw new RangeError(`${t}: expected safe integer, got ${e}`)}function we(...e){let t=i=>i,n=(i,s)=>c=>i(s(c)),o=e.map(i=>i.encode).reduceRight(n,t),r=e.map(i=>i.decode).reduce(n,t);return{encode:o,decode:r}}function ke(...e){return we(...e)}var $=(()=>{try{let e=new TextDecoder;return e.decode(Uint8Array.of(65,48,43,127))==="A0+"?e:void 0}catch{return}})(),R=8192;function ve(e){let t=e.length;if($!==void 0&&t>=12)return $.decode(e);if(t<=R)return String.fromCharCode.apply(null,e);let n="";for(let o=0;o<t;o+=R)n+=String.fromCharCode.apply(null,e.subarray(o,o+R));return n}function Ce(e,t){let n=e.length;if(n>128)throw new Error("alphabet: max 128 letters");let o=new Uint8Array(n),r=new Int8Array(128).fill(-1);for(let i=0;i<n;i++){let s=e.charCodeAt(i);if(e.codePointAt(i)!==s||s>127)throw new Error("alphabet: single-char ASCII letters only");o[i]=s,r[s]=i}if(t!==void 0)for(let i of Object.keys(t)){let s=i.charCodeAt(0),c=r[t[i].charCodeAt(0)];if(i.length!==1||s>127||c===void 0||c===-1)throw new Error(`alphabet: invalid alias ${i}`);r[s]=c}return{encode:i=>{let s=new Uint8Array(i.length);for(let c=0;c<i.length;c++){let l=i[c],u=o[l];if(u===void 0)throw new Error(`alphabet.encode: invalid digit ${l}`);s[c]=u}return ve(s)},decode:i=>{J("decode",i);let s=i.length,c=new Uint8Array(s);for(let l=0;l<s;l++){let u=i.charCodeAt(l),d=u<128?r[u]:-1;if(d===-1)throw new Error(`Unknown letter "${i[l]}". Allowed: ${e}`);c[l]=d}return c}}}function xe(e,t){if(be(e),e<=0)throw new RangeError(`checksum length must be positive: ${e}`);G(t);let n=t;return{encode(o){A(o);let r=n(o).slice(0,e),i=new Uint8Array(o.length+e);return i.set(o),i.set(r,o.length),i},decode(o){A(o);let r=o.slice(0,-e),i=o.slice(-e),s=n(r).slice(0,e);for(let c=0;c<e;c++)if(s[c]!==i[c])throw new Error("Invalid checksum");return r}}}var Te=656356768;var X=65536,Ae=2048,He=4096,Oe=(e,t)=>({encode:n=>{A(n);let o=n.length;if(o===0)return new Uint8Array(0);if(o>=X)throw new Error("invalid length");let r=0;for(;r<o-1&&n[r]===0;)r++;let i=Math.ceil(o/2),s=new Uint16Array(i),c=o&1;c&&(s[0]=n[0]);for(let m=c,f=c;m<o;m+=2,f++)s[f]=n[m]<<8|n[m+1];let l=[],u=0;for(;u<i;){let m=0;for(let f=u;f<i;f++){let y=m*65536+s[f],b=Math.floor(y/t);m=y-b*t,s[f]=b,b===0&&f===u&&u++}l.push(m)}let d=l.length-1,h=d*5;for(let m=l[d];h++,!(m<e);m=Math.floor(m/e));let p=new Uint8Array(r+h),g=p.length-1;for(let m=0;m<d;m++){let f=l[m];for(let y=0;y<5;y++)p[g--]=f%e,f=Math.floor(f/e)}for(let m=l[d];g>=r;m=Math.floor(m/e))p[g--]=m%e;return p},decode:n=>{A(n);let o=n.length;if(o===0)return new Uint8Array(0);if(o>=X)throw new Error("invalid length");let r=0;for(;r<o-1&&n[r]===0;)r++;let i=new Uint16Array(Math.ceil(o*6/16)+1),s=0,c=0,l=o%5||5;for(;c<o;){let p=0,g=1;for(let f=c+l;c<f;c++){let y=n[c];if(y>=e)throw new Error(`invalid integer: ${y}`);p=p*e+y,g*=e}l=5;let m=p;for(let f=0;f<s;f++){let y=i[f]*g+m;m=Math.floor(y/65536),i[f]=y-m*65536}for(;m>0;m=Math.floor(m/65536))i[s++]=m%65536}let u=s===0?1:s*2-(i[s-1]<256?1:0),d=new Uint8Array(r+u),h=d.length-1;for(let p=0;p<s;p++){let g=i[p];d[h--]=g&255,h>=r&&(d[h--]=g>>8)}return d}}),Ne=(e,t)=>{let n=Ce(t);return{encode(o){if(A(o),o.length>Ae)throw new Error("invalid length");return n.encode(e.encode(o))},decode(o){if(J("baseN.decode",o),o.length>He)throw new Error("invalid length");return e.decode(n.decode(o))}}},Le=Oe(58,Te);var Ie=e=>Ne(Le,e),Me=ge(()=>Ie("123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"));var Z=e=>{G(e);let t=e;return ke(xe(4,n=>t(t(n))),Me)};var Ee=e=>e/2**32|0,Se=e=>e>>>0;function Q(e,t,n,o){let r=Ee(n),i=Se(n);e.setUint32(t,o?i:r,o),e.setUint32(t+4,o?r:i,o)}function ee(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in e&&e.BYTES_PER_ELEMENT===1}var L=e=>e?`"${e}" `:"";function H(e,t=""){if(typeof e!="number")throw new TypeError(L(t)+"expected number, got "+typeof e);if(!Number.isSafeInteger(e)||e<0)throw new RangeError(L(t)+"expected integer >= 0, got "+e);return e}function te(e,t=""){if(typeof e!="boolean")throw new TypeError(L(t)+"expected boolean, got type="+typeof e);return e}function j(e,t,n=""){if(ee(e)&&(t===void 0||e.length===t))return e;t!==void 0&&H(t,"length");let o=ee(e),r=t!==void 0?` of length ${t}`:"",i=o?`length=${e.length}`:`type=${typeof e}`,s=L(n)+"expected Uint8Array"+r+", got "+i;throw o?new RangeError(s):new TypeError(s)}function D(e,t=!0){if(t!==!0&&t!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof t);if(e.destroyed)throw new Error("hash was destroyed");if(t&&e.finished)throw new Error("digest() was already called")}function ne(e,t){j(e,void 0,"output");let n=t.outputLen;if(!(e.length>=n))throw new RangeError('"output" expected length >= '+n)}function U(e){return new DataView(e.buffer,e.byteOffset,e.byteLength)}function oe(e,t,n,o=!1){let r=Uint8Array.prototype,i=Object.getPrototypeOf,s=ArrayBuffer.isView,c=Object.prototype.hasOwnProperty,l=Object.getOwnPropertyDescriptor(i(r),Symbol.toStringTag).get;return Object.freeze(Object.assign((d,h)=>o&&h!==void 0||!s(d)||i(d)!==r||l.call(d)!=="Uint8Array"||c.call(d,"length")||c.call(d,"buffer")||c.call(d,"byteOffset")||c.call(d,"byteLength")||d.length>t?e(d,h):n(d,d.length),e))}function Be(e,t,n){let o=t(void 0);return e.outputLen=o.outputLen,e.blockLen=o.blockLen,e.canXOF=o.canXOF,e.create=r=>t(r),n&&Object.assign(e,n),Object.freeze(e)}function re(e,t){return Be((o,r)=>{let i=e(r);try{return i.update(o).digest()}catch(s){throw i.destroy(),s}},e,t)}var ae=e=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,e])});var I=class{constructor(t,n,o,r){w(this,"blockLen");w(this,"outputLen");w(this,"canXOF",!1);w(this,"padOffset");w(this,"isLE");w(this,"buffer");w(this,"view");w(this,"finished",!1);w(this,"length",0);w(this,"pos",0);w(this,"destroyed",!1);H(t,"blockLen"),H(n,"outputLen"),H(o,"padOffset"),te(r,"isLE"),this.blockLen=t,this.outputLen=n,this.padOffset=o,this.isLE=r,this.buffer=new Uint8Array(t),this.view=U(this.buffer)}update(t){D(this),j(t);let{view:n,buffer:o,blockLen:r}=this,i=t.length,s=!1;for(let c=0;c<i;){let l=Math.min(r-this.pos,i-c);if(l===r){if(i-c<2*r&&t.byteLength-c>=r){o.set(i===r?t:t.subarray(c,c+r)),this.process(n,0),o.fill(0),c+=r,s=!0;continue}let u=U(t);for(;r<=i-c;c+=r)this.process(u,c);s=!0;continue}o.set(c===0&&l===i?t:t.subarray(c,c+l),this.pos),this.pos+=l,c+=l,this.pos===r&&(this.process(n,0),this.pos=0,s=!0)}return this.length+=t.length,s&&this.roundClean(),this}digestInto(t){D(this),ne(t,this),this.finished=!0;let{buffer:n,view:o,blockLen:r,isLE:i}=this,{pos:s}=this;n[s++]=128,n.fill(0,s),this.padOffset>r-s&&(this.process(o,0),n.fill(0)),Q(o,r-8,this.length*8,i),this.process(o,0),this.roundClean();let c=this.outputLen,l=c/4,u=this.get();if(c%4||l>u.length)throw new Error("invalid outputLen");for(let d=0,h=0;d<l;d++,h+=4){let p=u[d];i?(t[h]=p,t[h+1]=p>>>8,t[h+2]=p>>>16,t[h+3]=p>>>24):(t[h]=p>>>24,t[h+1]=p>>>16,t[h+2]=p>>>8,t[h+3]=p)}}digest(){let{buffer:t,outputLen:n}=this;this.digestInto(t);let o=t.slice(0,n);return this.destroy(),o}_cloneIntoMeta(t){let{buffer:n,length:o,finished:r,destroyed:i,pos:s}=this;return t.destroyed=i,t.finished=r,t.length=o,t.pos=s,s&&t.buffer.set(n),t}clone(){return this._cloneInto()}};function P(e,t,n){let o=0;for(let r=2,i=0;i<e.length;r++){let s=2;for(;r%s;)s++;if(s===r){let c=t(r)%1*4294967296|0;e[i++]=c,o=(o<<5)-o+c|0}}if(o!==n)throw new Error("invalid SHA2 constants");return e}var z=P(new Uint32Array(8),Math.sqrt,-1516613119);var ie=P(new Int32Array(64),Math.cbrt,-366505483),M=new Int32Array(new ArrayBuffer(64)),W=!1;function _e(e,t,n){e[t]=n>>>24,e[t+1]=n>>>16,e[t+2]=n>>>8,e[t+3]=n}var Re=new Int32Array(8);function se(e,t){let n=e[0],o=e[1],r=e[2],i=e[3],s=e[4],c=e[5],l=e[6],u=e[7],d=0,h=0;for(let p=0;p<64;p+=2){let g=p&15,m=t[g];if(p>=16){let b=t[g+1&15],v=t[g+14&15];m=(m+((b>>>7|b<<25)^(b>>>18|b<<14)^b>>>3)|0)+(t[g+9&15]+((v>>>17|v<<15)^(v>>>19|v<<13)^v>>>10)|0)|0,t[g]=m}d=((u+ie[p]|0)+m|0)+(l^s&(c^l))|0,d=d+((s>>>6|s<<26)^(s>>>11|s<<21)^(s>>>25|s<<7))|0,h=((n>>>2|n<<30)^(n>>>13|n<<19)^(n>>>22|n<<10))+(n&o^r&(n^o))|0,u=l,l=c,c=s,s=i+d|0,i=r,r=o,o=n,n=d+h|0;let f=p+1&15,y=t[f];if(p>=16){let b=t[f+1&15],v=t[f+14&15];y=(y+((b>>>7|b<<25)^(b>>>18|b<<14)^b>>>3)|0)+(t[f+9&15]+((v>>>17|v<<15)^(v>>>19|v<<13)^v>>>10)|0)|0,t[f]=y}d=((u+ie[p+1]|0)+y|0)+(l^s&(c^l))|0,d=d+((s>>>6|s<<26)^(s>>>11|s<<21)^(s>>>25|s<<7))|0,h=((n>>>2|n<<30)^(n>>>13|n<<19)^(n>>>22|n<<10))+(n&o^r&(n^o))|0,u=l,l=c,c=s,s=i+d|0,i=r,r=o,o=n,n=d+h|0}e[0]=n+e[0]|0,e[1]=o+e[1]|0,e[2]=r+e[2]|0,e[3]=i+e[3]|0,e[4]=s+e[4]|0,e[5]=c+e[5]|0,e[6]=l+e[6]|0,e[7]=u+e[7]|0}function je(e,t,n,o,r,i){i.set(n);for(let c=0;;c+=64){let l=Math.min(64,Math.max(0,t-c)),u=0;for(;u+4<=l;u+=4){let g=c+u;r[u>>>2]=e[g]<<24|e[g+1]<<16|e[g+2]<<8|e[g+3]}for(let g=u>>>2;g<16;g++)r[g]=0;let d=0,h=24;for(;u<l;u++,h-=8)d|=e[c+u]<<h;t>=c&&l<64&&(r[u>>>2]=d|128<<h);let p=t-c<56;if(p&&(r[15]=t*8),se(i,r),p)break}let s=new Uint8Array(o);for(let c=0;c<o;c+=4)_e(s,c,i[c>>>2]);return s}function De(e,t,n,o){let r=!W,i=r?M:new Int32Array(16),s=r?Re:new Int32Array(8);r&&(W=!0);try{return je(e,t,n,o,i,s)}finally{for(let c=0;c<16;c++)i[c]=0;for(let c=0;c<8;c++)s[c]=0;r&&(W=!1)}}function Ue(e,t){let n=e.outputLen;return oe(e,119,(o,r)=>De(o,r,t,n))}var K=class extends I{constructor(n,o){super(64,n,8,!1);w(this,"S");let r=new Int32Array(8);r.set(o),this.S=r}get(){return this.S}_cloneInto(n){return(n||(n=new this.constructor)).S.set(this.S),this._cloneIntoMeta(n)}process(n,o){for(let r=0;r<16;r++,o+=4)M[r]=n.getInt32(o,!1);se(this.S,M)}roundClean(){for(let n=0;n<16;n++)M[n]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let n=0;n<8;n++)this.S[n]=0}},F=class extends K{constructor(){super(32,z)}};var ce=Ue(re(()=>new F,ae(1)),z);var ut=Z(ce);var ht=new TextEncoder,pt=new TextDecoder;var V=`Home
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
Use a private key (WIF)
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
Orders and chats
Waiting for an answer
In progress
Marked as finished
Completed
Cancelled
Accept
Decline
Mark as finished
Confirm it is complete
Cancel this order
Nothing here yet.
This cannot be undone. Continue?
Confirm only after you have received the work or the item.
Rate this member
Everyone can read your review.
Stars
Write a short review
Send review
This order is closed.
Order this service
Apply for this job
Ask to buy
Your message opens a chat. The other member can accept or decline.
Reviews
No reviews yet.
Members write these reviews. HTMLCOIN does not check them.
You cannot order your own listing.
You already have an open order here.
Write a message.
The order has changed. Open it again.
The order has changed.
Get order alerts on Telegram
Open Telegram
The alert only says that there is news. It never shows the message.
Order alerts are on. I will write to you when an order changes or a message arrives. Send /alerts to turn them off.
Order alerts are off.
There is news in your HTMLCOIN orders.
This link has expired. Open "Orders and chats" and try again.
Order alerts
Join this round
You are in this round
{0} of 10 players
The wheel turns when 10 players join, or 10 minutes after the second player.
Round {0}
Players
Spot {0}
Recent winners
No rounds have finished yet.
Congratulations!
You won!
{0} won round {1}.
Free rounds for fun. There is no entry fee and no prize. Rounds with HTMLCOIN are not open.
Everyone can see your wallet address when you join.
Check the result
The result is correct.
The result does not match. Please tell support.
How the winner is chosen
Before a round opens we lock a secret number and show its fingerprint. The winner comes from that number and the list of players, so your browser can check the result afterwards.
The wheel turns in {0}
You won Lucky Spin round {0}!
This was a free round, so there is no prize.
Next round
Voting
Make proposals and vote with your wallet.
New proposal
Open for voting
Voting has ended
Not accepted by the team
Ends on {0}
{0} wallets voted
Yes
No
Abstain
Your vote
Sign and vote
Choose one answer.
Your vote is saved. You can change it until the end.
Your address, balance and vote are public.
Each vote counts with the HTML balance at block {0}.
Balances are counted when our node reaches this block.
One wallet counts for at most {0} HTML. At least {1} wallets with HTML must vote.
Result: {0}
Not enough wallets voted.
The vote is a tie.
The team decides how to carry out the result. The vote itself moves no coins.
What should be decided?
Choices, one per line. Leave it empty for Yes, No and Abstain.
Days to vote
Send proposal
The team checks a proposal before voting opens.
No proposals yet.
Voting on this proposal is closed.
You already have 2 proposals waiting.
Who voted
Use 2 to 6 different choices.
All votes with signatures
`;var gt="about tech paper com sup h1 sub cta1 cta2 st_sync st_pause st_live st_off blocks about_h about_p tech_h t1h t1 t2h t2 t3h t3 n1 n2 n3 plan_h p1 p2 p3 p4 wallet_h wallet_p paper_h paper_p com_h com_p who_h who_p foot".split(" ");var le=e=>e.trimEnd().split(`
`),ze=new Map(le(V).map((e,t)=>[e,t])),We="en",Ke=le(V),Y=()=>We;var E=(e,...t)=>{let n=ze.get(e);return(n===void 0?e:Ke[n]).replace(/\{(\d)\}/g,(o,r)=>t[r])};var Fe=e=>document.createTextNode(e);var S=e=>new Date(e*1e3).toLocaleString(Y()==="en"?"en-GB":Y(),{calendar:"gregory",day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"});var de=(e,t)=>e("div",{class:"thread"},t.messages.map(n=>e("div",{class:"msg"+(n.team?" team":"")},e("b",{},E(n.team?"HTMLCOIN team":"Visitor")),e("span",{class:"m"},S(n.at)),e("p",{class:"txt"},Fe(n.body)))));var ue="http://www.w3.org/2000/svg";function he(e){for(let t of e.querySelectorAll("input[type=password]")){let n=document.createElement("div"),o=document.createElement("button"),r=document.createElementNS(ue,"svg"),i=(l,u)=>{let d=document.createElementNS(ue,l);for(let h in u)d.setAttribute(h,u[h]);return r.append(d),d};r.setAttribute("viewBox","0 0 24 24"),r.setAttribute("aria-hidden","true"),i("path",{d:"M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"}),i("circle",{cx:12,cy:12,r:3});let s=i("path",{d:"M4 20 20 4"}),c=()=>{let l=t.type==="text";o.setAttribute("aria-label",E(l?"Hide":"Show")),o.setAttribute("aria-pressed",l),s.setAttribute("visibility",l?"visible":"hidden")};n.className="eye",o.type="button",o.append(r),t.setAttribute("autocapitalize","none"),t.setAttribute("spellcheck","false"),t.replaceWith(n),n.append(t,o),c(),o.onclick=()=>{t.type=t.type==="text"?"password":"text",c(),t.focus()}}}var pe=document.getElementById("main"),a=(e,t,...n)=>{let o=document.createElement(e);for(let[r,i]of Object.entries(t||{}))r.startsWith("on")?o.addEventListener(r.slice(2),i):i!==!1&&i!=null&&o.setAttribute(r,i);return o.append(...n.flat(9).filter(r=>r!=null&&r!==!1)),o},N=(...e)=>{pe.replaceChildren(...e.flat(9).filter(Boolean)),he(pe)},k=null;try{k=sessionStorage.getItem("hcAdmin")}catch{}async function x(e,t){let n=await fetch("/api/desk/"+e,t?{method:"POST",headers:{"Content-Type":"application/json","X-Admin":k||""},body:JSON.stringify(t)}:{headers:{"X-Admin":k||""}}),o=await n.json();if(n.status===401&&(k=null,O()),!n.ok)throw new Error(o.error);return o}var C=(e,t)=>async n=>{let o=n.currentTarget;e.textContent="",o.disabled=!0;try{await t()}catch(r){e.textContent=r.message}o.disabled=!1},_=()=>a("p",{class:"err",role:"alert"});function O(){let e=a("input",{id:"pw",type:"password",autocomplete:"current-password"}),t=_();N(a("h2",{},"Team sign in"),a("div",{class:"c"},a("label",{for:"pw"},"Team password"),e,t,a("div",{class:"row"},a("button",{onclick:C(t,async()=>{k=(await x("login",{password:e.value})).key;try{sessionStorage.setItem("hcAdmin",k)}catch{}await T()})},"Sign in"))))}var Ve=e=>{if(e==="--")return"Unknown";try{return new Intl.DisplayNames(["en"],{type:"region"}).of(e)}catch{return e}};async function Ye(){let e=await x("admin-visits"),t={1:"Today",7:"Last 7 days",30:"Last 30 days"},n=a("div"),o=a("div",{class:"row"}),r=i=>{for(let s of o.children)s.className=s.dataset.d===String(i.days)?"":"b";n.replaceChildren(a("div",{class:"c"},a("div",{class:"big"},i.people.toLocaleString("en-US")),a("div",{class:"m"},i.days===1?"visitors":"daily visitors added together"),a("p",{},"From Telegram: "+i.telegram+". From a browser: "+(i.people-i.telegram)+". Pages opened: "+i.views+".")),i.countries.length?a("div",{class:"c"},a("table",{},a("thead",{},a("tr",{},a("th",{},"Country"),a("th",{},"Visitors"),a("th",{},"Telegram"),a("th",{},"Pages"))),a("tbody",{},i.countries.map(s=>a("tr",{},a("td",{},Ve(s.cc)),a("td",{},String(s.people)),a("td",{},String(s.telegram)),a("td",{},String(s.views))))))):a("div",{class:"c"},"No visits yet."))};for(let i of e.ranges)o.append(a("button",{class:"b","data-d":i.days,onclick:()=>r(i)},t[i.days]));N(a("h2",{},"Visitors"),o,a("p",{class:"m"},"Counting starts from this update. Days follow Pakistan time. A person who uses two devices counts twice, and a VPN shows the country of the VPN."),n,a("h2",{},"Last 14 days"),a("div",{class:"c"},a("table",{},a("tbody",{},e.days.map(i=>a("tr",{},a("td",{},i.d),a("td",{},i.people+" visitors"),a("td",{},i.views+" pages")))))),a("div",{class:"row"},a("button",{class:"b",onclick:()=>T()},"Back"))),r(e.ranges[0])}async function B(e){e=e||await(await fetch("/api/m/admin",{headers:{"X-Admin":k||""}})).json();let t=l=>u=>a("div",{class:"tok"},a("span",{},a("a",{href:{card:"/c/",pet:"/p/",listing:"/l/"}[l]+u.key,target:"_blank"},u.name),a("br"),a("span",{class:"m"},u.a)),a("button",{class:"b sm",onclick:async()=>B(await(await fetch("/api/m/admin",{method:"POST",headers:{"Content-Type":"application/json","X-Admin":k||""},body:JSON.stringify({type:l,key:u.key,hidden:!u.hidden})})).json())},u.hidden?"Show again":"Hide")),n=async(l,u,d)=>B(await(await fetch("/api/m/admin",{method:"POST",headers:{"Content-Type":"application/json","X-Admin":k||""},body:JSON.stringify({type:l,key:u,hidden:d})})).json()),o=l=>a("div",{class:"tok"},a("span",{},l.name,a("br"),a("span",{class:"m"},l.a)),a("button",{class:"b sm",onclick:()=>n("review",l.key,!l.hidden)},l.hidden?"Show again":"Hide")),r=(l,u,d)=>async()=>{if(d&&!confirm(d))return;let h=await(await fetch("/api/m/admin",{method:"POST",headers:{"Content-Type":"application/json","X-Admin":k||""},body:JSON.stringify({type:"prop",key:l,act:u})})).json();h.error&&e.members!==void 0?alert(h.error):B(h)},i=l=>a("div",{class:"c"},a("b",{class:"t"},l.key+". "+l.title),a("p",{class:"m"},{wait:"Waiting for you",open:"Open",done:"Ended",no:"Declined",hidden:"Hidden"}[l.state]+", "+l.days+" days, "+l.votes+" votes, from "+l.a),a("p",{class:"txt"},l.about),a("p",{},"Choices: "+l.options.join(" / ")),a("div",{class:"row"},l.state==="wait"&&[a("button",{onclick:r(l.key,"open",'Open voting on "'+l.title+'" for '+l.days+" days? The text cannot be changed after that.")},"Open voting"),a("button",{class:"b",onclick:r(l.key,"no","Decline this proposal?")},"Decline")],["open","done"].includes(l.state)&&a("button",{class:"b",onclick:r(l.key,"hide","Hide this vote from everyone?")},"Hide"),l.state==="hidden"&&a("button",{class:"b",onclick:r(l.key,"show")},"Show again"))),s=a("input",{id:"ba",autocomplete:"off",placeholder:"H…"}),c=_();if(e.error)return O();N(a("h2",{},"Cards, pets and listings"),a("p",{},"Members: "+e.members+". Hide a page if it is fake, harmful or reported."),a("h2",{},"Proposals"),e.props.length?e.props.map(i):a("div",{class:"c"},"None yet."),a("h2",{},"Cards"),a("div",{class:"c"},e.cards.length?e.cards.map(t("card")):"None yet."),a("h2",{},"Pets"),a("div",{class:"c"},e.pets.length?e.pets.map(t("pet")):"None yet."),a("h2",{},"Listings"),a("div",{class:"c"},e.listings.length?e.listings.map(t("listing")):"None yet."),a("h2",{},"Reviews"),a("div",{class:"c"},e.reviews.length?e.reviews.map(o):"None yet."),a("h2",{},"Company wallet"),a("div",{class:"c"},a("div",{class:"addr"},e.company),a("p",{class:"m"},"The company share goes here when paid features open. Nothing is charged yet. It can only be changed with a server update.")),a("h2",{},"Block a member"),a("div",{class:"c"},a("p",{},"A blocked member cannot sign in, and all their pages and listings disappear."),a("label",{for:"ba"},"HTMLCOIN address of the member"),s,c,a("div",{class:"row"},a("button",{onclick:C(c,async()=>{let l=s.value.trim();if(!/^H\w{25,34}$/.test(l))throw new Error("This is not an HTMLCOIN address.");confirm("Block "+l+"?")&&await n("member",l,!0)})},"Block")),e.blocked.map(l=>a("div",{class:"tok"},a("span",{},l),a("button",{class:"b sm",onclick:()=>n("member",l,!1)},"Unblock")))),a("div",{class:"row"},a("button",{class:"b",onclick:()=>T()},"Back")))}async function T(){let e=await x("admin"),t=a("input",{id:"nt",maxlength:120}),n=a("textarea",{id:"nb",maxlength:4e3}),o=_();N(a("div",{class:"row"},a("button",{onclick:C(o,Ye)},"Visitors by country"),a("button",{class:"b",onclick:C(o,()=>B())},"Proposals, cards, pets and listings")),a("h2",{},"Tickets"),e.tickets.length?e.tickets.map(r=>a("button",{class:"b pick",onclick:()=>q(r.id)},a("b",{},r.subject),a("span",{},"Ticket "+r.id+", "+r.topic+", "+(r.open?r.waiting?"needs an answer":"answered":"closed")+", "+S(r.touched)))):a("div",{class:"c"},"No tickets yet."),a("h2",{},"Publish news"),a("div",{class:"c"},a("p",{},"Everyone who opens the hub sees this as a notification."),a("label",{for:"nt"},"Title"),t,a("label",{for:"nb"},"Text"),n,o,a("div",{class:"row"},a("button",{onclick:C(o,async()=>{await x("admin-news",{title:t.value,text:n.value}),await T()})},"Publish"))),e.news.map(r=>a("div",{class:"c"},a("b",{class:"t"},r.title),a("div",{class:"m"},S(r.at)),a("p",{class:"txt"},r.body),a("button",{class:"b",onclick:C(o,async()=>{confirm("Delete this news?")&&(await x("admin-news",{remove:r.id}),await T())})},"Delete"))),a("div",{class:"row"},a("button",{class:"b",onclick:C(o,async()=>{await x("logout",{}),k=null;try{sessionStorage.removeItem("hcAdmin")}catch{}O()})},"Sign out")))}async function q(e){let t=await x("admin-ticket",{id:e}),n=a("textarea",{id:"rp",maxlength:4e3}),o=_(),r=i=>C(o,async()=>{await x("admin-ticket",{id:e,...i()}),i().remove||i().close?await T():await q(e)});N(a("h2",{},t.subject),de(a,t),a("div",{class:"c"},a("label",{for:"rp"},"Reply"),n,o,a("div",{class:"row"},a("button",{onclick:C(o,async()=>{if(!n.value.trim())throw new Error("Write a reply.");await x("admin-ticket",{id:e,text:n.value}),await q(e)})},"Send reply"),a("button",{class:"b",onclick:r(()=>({close:1}))},"Close ticket"),a("button",{class:"b",onclick:i=>confirm("Delete this ticket for good?")&&r(()=>({remove:1}))(i)},"Delete"),a("button",{class:"b",onclick:()=>T()},"Back"))))}k?T().catch(()=>O()):O();})();
/*! Bundled license information:

@scure/base/index.js:
  (*! scure-base - MIT License (c) 2022 Paul Miller (paulmillr.com) *)
*/
