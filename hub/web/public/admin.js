(()=>{var fe=Object.defineProperty;var ge=(e,n,o)=>n in e?fe(e,n,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[n]=o;var v=(e,n,o)=>ge(e,typeof n!="symbol"?n+"":n,o);var ye=e=>Object.freeze(e());function we(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in e&&e.BYTES_PER_ELEMENT===1}function H(e){if(!we(e))throw new TypeError("Uint8Array expected")}function J(e){if(typeof e!="function")throw new TypeError("function expected");return!0}function Z(e,n){if(typeof n!="string")throw new TypeError(`${e}: string expected`);return!0}function be(e,n="number"){if(typeof e!="number")throw new TypeError(`${n}: expected number, got ${typeof e}`);if(!Number.isSafeInteger(e))throw new RangeError(`${n}: expected safe integer, got ${e}`)}function ke(...e){let n=i=>i,o=(i,c)=>l=>i(c(l)),a=e.map(i=>i.encode).reduceRight(o,n),r=e.map(i=>i.decode).reduce(o,n);return{encode:a,decode:r}}function ve(...e){return ke(...e)}var X=(()=>{try{let e=new TextDecoder;return e.decode(Uint8Array.of(65,48,43,127))==="A0+"?e:void 0}catch{return}})(),R=8192;function Ce(e){let n=e.length;if(X!==void 0&&n>=12)return X.decode(e);if(n<=R)return String.fromCharCode.apply(null,e);let o="";for(let a=0;a<n;a+=R)o+=String.fromCharCode.apply(null,e.subarray(a,a+R));return o}function Te(e,n){let o=e.length;if(o>128)throw new Error("alphabet: max 128 letters");let a=new Uint8Array(o),r=new Int8Array(128).fill(-1);for(let i=0;i<o;i++){let c=e.charCodeAt(i);if(e.codePointAt(i)!==c||c>127)throw new Error("alphabet: single-char ASCII letters only");a[i]=c,r[c]=i}if(n!==void 0)for(let i of Object.keys(n)){let c=i.charCodeAt(0),l=r[n[i].charCodeAt(0)];if(i.length!==1||c>127||l===void 0||l===-1)throw new Error(`alphabet: invalid alias ${i}`);r[c]=l}return{encode:i=>{let c=new Uint8Array(i.length);for(let l=0;l<i.length;l++){let d=i[l],h=a[d];if(h===void 0)throw new Error(`alphabet.encode: invalid digit ${d}`);c[l]=h}return Ce(c)},decode:i=>{Z("decode",i);let c=i.length,l=new Uint8Array(c);for(let d=0;d<c;d++){let h=i.charCodeAt(d),u=h<128?r[h]:-1;if(u===-1)throw new Error(`Unknown letter "${i[d]}". Allowed: ${e}`);l[d]=u}return l}}}function xe(e,n){if(be(e),e<=0)throw new RangeError(`checksum length must be positive: ${e}`);J(n);let o=n;return{encode(a){H(a);let r=o(a).slice(0,e),i=new Uint8Array(a.length+e);return i.set(a),i.set(r,a.length),i},decode(a){H(a);let r=a.slice(0,-e),i=a.slice(-e),c=o(r).slice(0,e);for(let l=0;l<e;l++)if(c[l]!==i[l])throw new Error("Invalid checksum");return r}}}var Ae=656356768;var G=65536,He=2048,Oe=4096,Ne=(e,n)=>({encode:o=>{H(o);let a=o.length;if(a===0)return new Uint8Array(0);if(a>=G)throw new Error("invalid length");let r=0;for(;r<a-1&&o[r]===0;)r++;let i=Math.ceil(a/2),c=new Uint16Array(i),l=a&1;l&&(c[0]=o[0]);for(let p=l,s=l;p<a;p+=2,s++)c[s]=o[p]<<8|o[p+1];let d=[],h=0;for(;h<i;){let p=0;for(let s=h;s<i;s++){let f=p*65536+c[s],w=Math.floor(f/n);p=f-w*n,c[s]=w,w===0&&s===h&&h++}d.push(p)}let u=d.length-1,g=u*5;for(let p=d[u];g++,!(p<e);p=Math.floor(p/e));let m=new Uint8Array(r+g),y=m.length-1;for(let p=0;p<u;p++){let s=d[p];for(let f=0;f<5;f++)m[y--]=s%e,s=Math.floor(s/e)}for(let p=d[u];y>=r;p=Math.floor(p/e))m[y--]=p%e;return m},decode:o=>{H(o);let a=o.length;if(a===0)return new Uint8Array(0);if(a>=G)throw new Error("invalid length");let r=0;for(;r<a-1&&o[r]===0;)r++;let i=new Uint16Array(Math.ceil(a*6/16)+1),c=0,l=0,d=a%5||5;for(;l<a;){let m=0,y=1;for(let s=l+d;l<s;l++){let f=o[l];if(f>=e)throw new Error(`invalid integer: ${f}`);m=m*e+f,y*=e}d=5;let p=m;for(let s=0;s<c;s++){let f=i[s]*y+p;p=Math.floor(f/65536),i[s]=f-p*65536}for(;p>0;p=Math.floor(p/65536))i[c++]=p%65536}let h=c===0?1:c*2-(i[c-1]<256?1:0),u=new Uint8Array(r+h),g=u.length-1;for(let m=0;m<c;m++){let y=i[m];u[g--]=y&255,g>=r&&(u[g--]=y>>8)}return u}}),Le=(e,n)=>{let o=Te(n);return{encode(a){if(H(a),a.length>He)throw new Error("invalid length");return o.encode(e.encode(a))},decode(a){if(Z("baseN.decode",a),a.length>Oe)throw new Error("invalid length");return e.decode(o.decode(a))}}},Me=Ne(58,Ae);var Ie=e=>Le(Me,e),Se=ye(()=>Ie("123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"));var Q=e=>{J(e);let n=e;return ve(xe(4,o=>n(n(o))),Se)};var Ee=e=>e/2**32|0,Be=e=>e>>>0;function ee(e,n,o,a){let r=Ee(o),i=Be(o);e.setUint32(n,a?i:r,a),e.setUint32(n+4,a?r:i,a)}function te(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in e&&e.BYTES_PER_ELEMENT===1}var M=e=>e?`"${e}" `:"";function O(e,n=""){if(typeof e!="number")throw new TypeError(M(n)+"expected number, got "+typeof e);if(!Number.isSafeInteger(e)||e<0)throw new RangeError(M(n)+"expected integer >= 0, got "+e);return e}function ne(e,n=""){if(typeof e!="boolean")throw new TypeError(M(n)+"expected boolean, got type="+typeof e);return e}function D(e,n,o=""){if(te(e)&&(n===void 0||e.length===n))return e;n!==void 0&&O(n,"length");let a=te(e),r=n!==void 0?` of length ${n}`:"",i=a?`length=${e.length}`:`type=${typeof e}`,c=M(o)+"expected Uint8Array"+r+", got "+i;throw a?new RangeError(c):new TypeError(c)}function U(e,n=!0){if(n!==!0&&n!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof n);if(e.destroyed)throw new Error("hash was destroyed");if(n&&e.finished)throw new Error("digest() was already called")}function oe(e,n){D(e,void 0,"output");let o=n.outputLen;if(!(e.length>=o))throw new RangeError('"output" expected length >= '+o)}function P(e){return new DataView(e.buffer,e.byteOffset,e.byteLength)}function ae(e,n,o,a=!1){let r=Uint8Array.prototype,i=Object.getPrototypeOf,c=ArrayBuffer.isView,l=Object.prototype.hasOwnProperty,d=Object.getOwnPropertyDescriptor(i(r),Symbol.toStringTag).get;return Object.freeze(Object.assign((u,g)=>a&&g!==void 0||!c(u)||i(u)!==r||d.call(u)!=="Uint8Array"||l.call(u,"length")||l.call(u,"buffer")||l.call(u,"byteOffset")||l.call(u,"byteLength")||u.length>n?e(u,g):o(u,u.length),e))}function _e(e,n,o){let a=n(void 0);return e.outputLen=a.outputLen,e.blockLen=a.blockLen,e.canXOF=a.canXOF,e.create=r=>n(r),o&&Object.assign(e,o),Object.freeze(e)}function re(e,n){return _e((a,r)=>{let i=e(r);try{return i.update(a).digest()}catch(c){throw i.destroy(),c}},e,n)}var ie=e=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,e])});var I=class{constructor(n,o,a,r){v(this,"blockLen");v(this,"outputLen");v(this,"canXOF",!1);v(this,"padOffset");v(this,"isLE");v(this,"buffer");v(this,"view");v(this,"finished",!1);v(this,"length",0);v(this,"pos",0);v(this,"destroyed",!1);O(n,"blockLen"),O(o,"outputLen"),O(a,"padOffset"),ne(r,"isLE"),this.blockLen=n,this.outputLen=o,this.padOffset=a,this.isLE=r,this.buffer=new Uint8Array(n),this.view=P(this.buffer)}update(n){U(this),D(n);let{view:o,buffer:a,blockLen:r}=this,i=n.length,c=!1;for(let l=0;l<i;){let d=Math.min(r-this.pos,i-l);if(d===r){if(i-l<2*r&&n.byteLength-l>=r){a.set(i===r?n:n.subarray(l,l+r)),this.process(o,0),a.fill(0),l+=r,c=!0;continue}let h=P(n);for(;r<=i-l;l+=r)this.process(h,l);c=!0;continue}a.set(l===0&&d===i?n:n.subarray(l,l+d),this.pos),this.pos+=d,l+=d,this.pos===r&&(this.process(o,0),this.pos=0,c=!0)}return this.length+=n.length,c&&this.roundClean(),this}digestInto(n){U(this),oe(n,this),this.finished=!0;let{buffer:o,view:a,blockLen:r,isLE:i}=this,{pos:c}=this;o[c++]=128,o.fill(0,c),this.padOffset>r-c&&(this.process(a,0),o.fill(0)),ee(a,r-8,this.length*8,i),this.process(a,0),this.roundClean();let l=this.outputLen,d=l/4,h=this.get();if(l%4||d>h.length)throw new Error("invalid outputLen");for(let u=0,g=0;u<d;u++,g+=4){let m=h[u];i?(n[g]=m,n[g+1]=m>>>8,n[g+2]=m>>>16,n[g+3]=m>>>24):(n[g]=m>>>24,n[g+1]=m>>>16,n[g+2]=m>>>8,n[g+3]=m)}}digest(){let{buffer:n,outputLen:o}=this;this.digestInto(n);let a=n.slice(0,o);return this.destroy(),a}_cloneIntoMeta(n){let{buffer:o,length:a,finished:r,destroyed:i,pos:c}=this;return n.destroyed=i,n.finished=r,n.length=a,n.pos=c,c&&n.buffer.set(o),n}clone(){return this._cloneInto()}};function W(e,n,o){let a=0;for(let r=2,i=0;i<e.length;r++){let c=2;for(;r%c;)c++;if(c===r){let l=n(r)%1*4294967296|0;e[i++]=l,a=(a<<5)-a+l|0}}if(a!==o)throw new Error("invalid SHA2 constants");return e}var z=W(new Uint32Array(8),Math.sqrt,-1516613119);var se=W(new Int32Array(64),Math.cbrt,-366505483),S=new Int32Array(new ArrayBuffer(64)),F=!1;function je(e,n,o){e[n]=o>>>24,e[n+1]=o>>>16,e[n+2]=o>>>8,e[n+3]=o}var Re=new Int32Array(8);function ce(e,n){let o=e[0],a=e[1],r=e[2],i=e[3],c=e[4],l=e[5],d=e[6],h=e[7],u=0,g=0;for(let m=0;m<64;m+=2){let y=m&15,p=n[y];if(m>=16){let w=n[y+1&15],b=n[y+14&15];p=(p+((w>>>7|w<<25)^(w>>>18|w<<14)^w>>>3)|0)+(n[y+9&15]+((b>>>17|b<<15)^(b>>>19|b<<13)^b>>>10)|0)|0,n[y]=p}u=((h+se[m]|0)+p|0)+(d^c&(l^d))|0,u=u+((c>>>6|c<<26)^(c>>>11|c<<21)^(c>>>25|c<<7))|0,g=((o>>>2|o<<30)^(o>>>13|o<<19)^(o>>>22|o<<10))+(o&a^r&(o^a))|0,h=d,d=l,l=c,c=i+u|0,i=r,r=a,a=o,o=u+g|0;let s=m+1&15,f=n[s];if(m>=16){let w=n[s+1&15],b=n[s+14&15];f=(f+((w>>>7|w<<25)^(w>>>18|w<<14)^w>>>3)|0)+(n[s+9&15]+((b>>>17|b<<15)^(b>>>19|b<<13)^b>>>10)|0)|0,n[s]=f}u=((h+se[m+1]|0)+f|0)+(d^c&(l^d))|0,u=u+((c>>>6|c<<26)^(c>>>11|c<<21)^(c>>>25|c<<7))|0,g=((o>>>2|o<<30)^(o>>>13|o<<19)^(o>>>22|o<<10))+(o&a^r&(o^a))|0,h=d,d=l,l=c,c=i+u|0,i=r,r=a,a=o,o=u+g|0}e[0]=o+e[0]|0,e[1]=a+e[1]|0,e[2]=r+e[2]|0,e[3]=i+e[3]|0,e[4]=c+e[4]|0,e[5]=l+e[5]|0,e[6]=d+e[6]|0,e[7]=h+e[7]|0}function De(e,n,o,a,r,i){i.set(o);for(let l=0;;l+=64){let d=Math.min(64,Math.max(0,n-l)),h=0;for(;h+4<=d;h+=4){let y=l+h;r[h>>>2]=e[y]<<24|e[y+1]<<16|e[y+2]<<8|e[y+3]}for(let y=h>>>2;y<16;y++)r[y]=0;let u=0,g=24;for(;h<d;h++,g-=8)u|=e[l+h]<<g;n>=l&&d<64&&(r[h>>>2]=u|128<<g);let m=n-l<56;if(m&&(r[15]=n*8),ce(i,r),m)break}let c=new Uint8Array(a);for(let l=0;l<a;l+=4)je(c,l,i[l>>>2]);return c}function Ue(e,n,o,a){let r=!F,i=r?S:new Int32Array(16),c=r?Re:new Int32Array(8);r&&(F=!0);try{return De(e,n,o,a,i,c)}finally{for(let l=0;l<16;l++)i[l]=0;for(let l=0;l<8;l++)c[l]=0;r&&(F=!1)}}function Pe(e,n){let o=e.outputLen;return ae(e,119,(a,r)=>Ue(a,r,n,o))}var K=class extends I{constructor(o,a){super(64,o,8,!1);v(this,"S");let r=new Int32Array(8);r.set(a),this.S=r}get(){return this.S}_cloneInto(o){return(o||(o=new this.constructor)).S.set(this.S),this._cloneIntoMeta(o)}process(o,a){for(let r=0;r<16;r++,a+=4)S[r]=o.getInt32(a,!1);ce(this.S,S)}roundClean(){for(let o=0;o<16;o++)S[o]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let o=0;o<8;o++)this.S[o]=0}},Y=class extends K{constructor(){super(32,z)}};var le=Pe(re(()=>new Y,ie(1)),z);var ht=Q(le);var pt=new TextEncoder,mt=new TextDecoder;var V=`Home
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
You can receive and view coins. Sending is not open yet. Do not move large amounts here yet.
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
Sending is not open yet. We are testing it first.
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
No news yet.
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
Launchpad
Make your own HRC20 token after the team has checked your project.
New token
My tokens
Token name
Symbol
Decimals
All tokens go to your wallet. The supply is fixed: nobody can make more, stop transfers or take tokens back.
Send for review
Do not buy a token only because it is listed here. Tokens can lose all their value.
Not created yet
Token created
Waiting for the network
Create the token
Token creation opens when our node has finished copying the chain.
Team fee
Network fee, at most
You pay
Unused gas comes back to your wallet after some blocks.
Your wallet does not have enough HTML.
You can have up to 3 open projects.
Use 3 to 30 English letters or numbers for the name.
Use 2 to 8 English letters or numbers for the symbol.
This symbol is already used.
Write the supply as a whole number.
The last try failed. No token was made, but the network fee was used.
No tokens here yet.
Contract source code
Creator
The network did not accept this. No token was made.
After a change the team checks the project again.
Edit
Coming soon
We are bringing a launchpad to HTMLCOIN. New HRC20 tokens will start here.
Anyone can describe a token: its name, symbol, supply and purpose.
The team checks each project before it appears.
Together with the launchpad we will start a DAO, a decentralised autonomous organisation. The community will decide on HTMLCOIN together.
Members make proposals about the future of HTMLCOIN.
You vote with your wallet. It is free and no coins move.
More HTML gives a vote more weight, with a limit for each wallet.
Every vote is signed and public, so anyone can check the result.
The opening date will be announced in the news.
Coming soon: the HTMLCOIN launchpad and DAO
What is ready in the HTMLCOIN Hub
Wallet: open your old wallet or make a new one, and see your HTML and HRC20 balances.
Market: offer services, find jobs and sell items, with orders, private chat and reviews.
Digital card and pet profiles with a link and QR code.
Lucky Spin: free rounds with other members.
Telegram bot: the whole hub as an app, with balances and order alerts.
A help book, site search, a white paper and support, in 18 languages.
Our node is copying the chain. Sending coins opens after we have tested it.
Help book
Search help, pages, tokens and listings
Nothing found. Try another word or ask support.
Read more
Good news: the HTMLCOIN chain is running
Other nodes kept working. On 25 December 2026 the network passed block 4,357,620, and a new block still arrives about once a minute.
We know of only a few nodes that are up to date. The chain needs more independent nodes, miners and stakers.
Send HTML
Send to this address
Amount in HTML
Send everything
Check the details
Network fee
Sent. It is confirmed when the next blocks arrive.
Transaction number
The smallest amount is 0.01 HTML.
Write the amount as a number, for example 12.5.
The network did not accept this. No coins were sent.
Check the address carefully. Coins sent to a wrong address cannot come back.
The answer was lost. Check your balance before you try again.
Your coins are in many small parts. Send a smaller amount.
The rest of your coins comes back with the next block.
Listed tokens
All HRC20 tokens on the chain
Anyone can make a token with any name. Compare the contract before you trust one.
Not checked
Wallets that used it
List your token
Contract of the token
Listing fee
The team checks the token first. You pay the fee only after that.
Pay the fee and list it
Listed
Waiting for your payment
This token was not found on the chain.
This token is already listed.
Search by name, symbol or contract
Show more
Statistics
Newest block: {0}
Staking
You can stake today with the HTMLCOIN desktop wallet: keep it open and unlocked for staking. Staking from this wallet needs a network update, which we are preparing.
Listing is free. The team checks each token first.
`;var yt="about tech paper com sup h1 sub cta1 cta2 st_sync st_pause st_live st_off blocks about_h about_p tech_h t1h t1 t2h t2 t3h t3 n1 n2 n3 plan_h p1 p2 p3 p4 wallet_h wallet_p paper_h paper_p com_h com_p who_h who_p foot".split(" ");var de=e=>e.trimEnd().split(`
`),ze=new Map(de(V).map((e,n)=>[e,n])),Fe="en",Ke=de(V),q=()=>Fe;var E=(e,...n)=>{let o=ze.get(e);return(o===void 0?e:Ke[o]).replace(/\{(\d)\}/g,(a,r)=>n[r])};var Ye=e=>document.createTextNode(e);var B=e=>new Date(e*1e3).toLocaleString(q()==="en"?"en-GB":q(),{calendar:"gregory",day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"});var ue=(e,n)=>e("div",{class:"thread"},n.messages.map(o=>e("div",{class:"msg"+(o.team?" team":"")},e("b",{},E(o.team?"HTMLCOIN team":"Visitor")),e("span",{class:"m"},B(o.at)),e("p",{class:"txt"},Ye(o.body)))));var he="http://www.w3.org/2000/svg";function pe(e){for(let n of e.querySelectorAll("input[type=password]")){let o=document.createElement("div"),a=document.createElement("button"),r=document.createElementNS(he,"svg"),i=(d,h)=>{let u=document.createElementNS(he,d);for(let g in h)u.setAttribute(g,h[g]);return r.append(u),u};r.setAttribute("viewBox","0 0 24 24"),r.setAttribute("aria-hidden","true"),i("path",{d:"M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"}),i("circle",{cx:12,cy:12,r:3});let c=i("path",{d:"M4 20 20 4"}),l=()=>{let d=n.type==="text";a.setAttribute("aria-label",E(d?"Hide":"Show")),a.setAttribute("aria-pressed",d),c.setAttribute("visibility",d?"visible":"hidden")};o.className="eye",a.type="button",a.append(r),n.setAttribute("autocapitalize","none"),n.setAttribute("spellcheck","false"),n.replaceWith(o),o.append(n,a),l(),a.onclick=()=>{n.type=n.type==="text"?"password":"text",l(),n.focus()}}}var me=document.getElementById("main"),t=(e,n,...o)=>{let a=document.createElement(e);for(let[r,i]of Object.entries(n||{}))r.startsWith("on")?a.addEventListener(r.slice(2),i):i!==!1&&i!=null&&a.setAttribute(r,i);return a.append(...o.flat(9).filter(r=>r!=null&&r!==!1)),a},L=(...e)=>{me.replaceChildren(...e.flat(9).filter(Boolean)),pe(me)},k=null;try{k=sessionStorage.getItem("hcAdmin")}catch{}async function T(e,n){let o=await fetch("/api/desk/"+e,n?{method:"POST",headers:{"Content-Type":"application/json","X-Admin":k||""},body:JSON.stringify(n)}:{headers:{"X-Admin":k||""}}),a=await o.json();if(o.status===401&&(k=null,N()),!o.ok)throw new Error(a.error);return a}var C=(e,n)=>async o=>{let a=o.currentTarget;e.textContent="",a.disabled=!0;try{await n()}catch(r){e.textContent=r.message}a.disabled=!1},_=()=>t("p",{class:"err",role:"alert"});function N(){let e=t("input",{id:"pw",type:"password",autocomplete:"current-password"}),n=_();L(t("h2",{},"Team sign in"),t("div",{class:"c"},t("label",{for:"pw"},"Team password"),e,n,t("div",{class:"row"},t("button",{onclick:C(n,async()=>{k=(await T("login",{password:e.value})).key;try{sessionStorage.setItem("hcAdmin",k)}catch{}await x()})},"Sign in"))))}var Ve=e=>{if(e==="--")return"Unknown";try{return new Intl.DisplayNames(["en"],{type:"region"}).of(e)}catch{return e}};async function qe(){let e=await T("admin-visits"),n={1:"Today",7:"Last 7 days",30:"Last 30 days"},o=t("div"),a=t("div",{class:"row"}),r=i=>{for(let c of a.children)c.className=c.dataset.d===String(i.days)?"":"b";o.replaceChildren(t("div",{class:"c"},t("div",{class:"big"},i.people.toLocaleString("en-US")),t("div",{class:"m"},i.days===1?"visitors":"daily visitors added together"),t("p",{},"From Telegram: "+i.telegram+". From a browser: "+(i.people-i.telegram)+". Pages opened: "+i.views+".")),i.countries.length?t("div",{class:"c"},t("table",{},t("thead",{},t("tr",{},t("th",{},"Country"),t("th",{},"Visitors"),t("th",{},"Telegram"),t("th",{},"Pages"))),t("tbody",{},i.countries.map(c=>t("tr",{},t("td",{},Ve(c.cc)),t("td",{},String(c.people)),t("td",{},String(c.telegram)),t("td",{},String(c.views))))))):t("div",{class:"c"},"No visits yet."))};for(let i of e.ranges)a.append(t("button",{class:"b","data-d":i.days,onclick:()=>r(i)},n[i.days]));L(t("h2",{},"Visitors"),a,t("p",{class:"m"},"Counting starts from this update. Days follow Pakistan time. A person who uses two devices counts twice, and a VPN shows the country of the VPN."),o,t("h2",{},"Last 14 days"),t("div",{class:"c"},t("table",{},t("tbody",{},e.days.map(i=>t("tr",{},t("td",{},i.d),t("td",{},i.people+" visitors"),t("td",{},i.views+" pages")))))),t("div",{class:"row"},t("button",{class:"b",onclick:()=>x()},"Back"))),r(e.ranges[0])}async function A(e){e=e||await(await fetch("/api/m/admin",{headers:{"X-Admin":k||""}})).json();let n=s=>f=>t("div",{class:"tok"},t("span",{},t("a",{href:{card:"/c/",pet:"/p/",listing:"/l/"}[s]+f.key,target:"_blank"},f.name),t("br"),t("span",{class:"m"},f.a)),t("button",{class:"b sm",onclick:async()=>A(await(await fetch("/api/m/admin",{method:"POST",headers:{"Content-Type":"application/json","X-Admin":k||""},body:JSON.stringify({type:s,key:f.key,hidden:!f.hidden})})).json())},f.hidden?"Show again":"Hide")),o=async(s,f,w)=>A(await(await fetch("/api/m/admin",{method:"POST",headers:{"Content-Type":"application/json","X-Admin":k||""},body:JSON.stringify({type:s,key:f,hidden:w})})).json()),a=s=>t("div",{class:"tok"},t("span",{},s.name,t("br"),t("span",{class:"m"},s.a)),t("button",{class:"b sm",onclick:()=>o("review",s.key,!s.hidden)},s.hidden?"Show again":"Hide")),r=(s,f,w)=>async()=>{if(w&&!confirm(w))return;let b=await(await fetch("/api/m/admin",{method:"POST",headers:{"Content-Type":"application/json","X-Admin":k||""},body:JSON.stringify({type:"prop",key:s,act:f})})).json();b.error&&e.members!==void 0?alert(b.error):A(b)},i=(s,f,w,b)=>async()=>{if(b&&!confirm(b))return;let j=await(await fetch("/api/m/admin",{method:"POST",headers:{"Content-Type":"application/json","X-Admin":k||""},body:JSON.stringify({type:"launch",key:s,act:f,value:w&&w()})})).json();j.error?alert(j.error):A(j)},c=(s,f,w)=>async()=>{let b=await(await fetch("/api/m/admin",{method:"POST",headers:{"Content-Type":"application/json","X-Admin":k||""},body:JSON.stringify({type:"tlist",key:s,act:f,value:w&&w()})})).json();b.error?alert(b.error):A(b)},l=t("input",{id:"xf",inputmode:"numeric",value:String(BigInt(e.tlist?e.tlist.fee:0)/100000000n)}),d=s=>t("div",{class:"c"},t("b",{class:"t"},s.name+" ("+s.symbol+")"),t("p",{class:"m"},(s.state==="wait"?"Waiting for you":s.state==="no"?"Declined":s.state==="hidden"?"Hidden":s.paid?"Listed":s.txid?"Fee sent, waiting for ten blocks":"Approved, fee not paid yet")+". Contract "+s.contract+", from "+s.a),t("p",{class:"txt"},s.about),t("p",{},[s.web,s.telegram].filter(Boolean).join("  ")),t("div",{class:"row"},s.state==="wait"&&[t("button",{onclick:c(s.contract,"ok")},"Approve listing"),t("button",{class:"b",onclick:c(s.contract,"no")},"Decline")],s.state==="ok"&&t("button",{class:"b",onclick:c(s.contract,"hide")},"Hide"),s.state==="hidden"&&t("button",{class:"b",onclick:c(s.contract,"show")},"Show again"))),h=t("textarea",{id:"ts"});h.value=(e.testers||[]).join(`
`);let u=t("input",{id:"lf",inputmode:"numeric",value:String(BigInt(e.launch?e.launch.fee:0)/100000000n)}),g=s=>t("div",{class:"c"},t("b",{class:"t"},s.name+" ("+s.symbol+")"),t("p",{class:"m"},(s.contract?"Created: "+s.contract:s.txid?"Sent to the network":{wait:"Waiting for you",ok:"Approved",no:"Declined",hidden:"Hidden"}[s.state])+". Supply "+s.supply+", "+s.dec+" decimals, from "+s.a),t("p",{class:"txt"},s.about),t("p",{},[s.web,s.telegram].filter(Boolean).join("  ")),t("div",{class:"row"},s.state==="wait"&&[t("button",{onclick:i(s.tag,"ok")},"Approve"),t("button",{class:"b",onclick:i(s.tag,"no")},"Decline")],s.state==="ok"&&t("button",{class:"b",onclick:i(s.tag,"hide",null,"Hide this token from the launchpad? A token that is already on the chain stays there.")},"Hide"),s.state==="hidden"&&t("button",{class:"b",onclick:i(s.tag,"show")},"Show again"))),m=s=>t("div",{class:"c"},t("b",{class:"t"},s.key+". "+s.title),t("p",{class:"m"},{wait:"Waiting for you",open:"Open",done:"Ended",no:"Declined",hidden:"Hidden"}[s.state]+", "+s.days+" days, "+s.votes+" votes, from "+s.a),t("p",{class:"txt"},s.about),t("p",{},"Choices: "+s.options.join(" / ")),t("div",{class:"row"},s.state==="wait"&&[t("button",{onclick:r(s.key,"open",'Open voting on "'+s.title+'" for '+s.days+" days? The text cannot be changed after that.")},"Open voting"),t("button",{class:"b",onclick:r(s.key,"no","Decline this proposal?")},"Decline")],["open","done"].includes(s.state)&&t("button",{class:"b",onclick:r(s.key,"hide","Hide this vote from everyone?")},"Hide"),s.state==="hidden"&&t("button",{class:"b",onclick:r(s.key,"show")},"Show again"))),y=t("input",{id:"ba",autocomplete:"off",placeholder:"H…"}),p=_();if(e.error)return N();L(t("h2",{},"Cards, pets and listings"),t("p",{},"Members: "+e.members+". Hide a page if it is fake, harmful or reported."),t("h2",{},"Coming soon or open"),t("div",{class:"c"},t("p",{},'While these are closed, visitors see a page with the plan and "Coming soon".'),[["launch","Launchpad"],["dao","DAO voting"],["send","Sending coins"],["list","Token listing"]].map(([s,f])=>t("div",{class:"tok"},t("b",{},f+": "+(e.open[s]?"open":"coming soon")),t("button",{class:"sm"+(e.open[s]?" b":""),onclick:()=>{(e.open[s]||confirm("Open the "+f+" to everyone now?"))&&o("open",s,e.open[s])}},e.open[s]?"Close again":"Open to everyone"))),t("label",{for:"ts"},"Test wallets that can send before it opens (HTMLCOIN addresses, one per line)"),h,t("div",{class:"row"},t("button",{class:"b",onclick:async()=>{let s=await(await fetch("/api/m/admin",{method:"POST",headers:{"Content-Type":"application/json","X-Admin":k||""},body:JSON.stringify({type:"testers",value:h.value})})).json();s.error?alert(s.error):A(s)}},"Save test wallets"))),t("h2",{},"Proposals"),e.props.length?e.props.map(m):t("div",{class:"c"},"None yet."),t("h2",{},"Token listing"),t("div",{class:"c"},t("label",{for:"xf"},"Listing fee, in HTML. It goes to the company wallet."),l,t("div",{class:"row"},t("button",{class:"b",onclick:c("","fee",()=>l.value.trim().replace(/[ ,]/g,""))},"Save listing fee"))),e.tlist.items.length?e.tlist.items.map(d):t("div",{class:"c"},"None yet."),t("h2",{},"Launchpad"),t("div",{class:"c"},t("label",{for:"lf"},"Fee for one token, in HTML. It goes to the company wallet."),u,t("div",{class:"row"},t("button",{class:"b",onclick:i("","fee",()=>u.value.trim().replace(/[ ,]/g,""))},"Save fee"))),e.launch.items.length?e.launch.items.map(g):t("div",{class:"c"},"None yet."),t("h2",{},"Cards"),t("div",{class:"c"},e.cards.length?e.cards.map(n("card")):"None yet."),t("h2",{},"Pets"),t("div",{class:"c"},e.pets.length?e.pets.map(n("pet")):"None yet."),t("h2",{},"Listings"),t("div",{class:"c"},e.listings.length?e.listings.map(n("listing")):"None yet."),t("h2",{},"Reviews"),t("div",{class:"c"},e.reviews.length?e.reviews.map(a):"None yet."),t("h2",{},"Company wallet"),t("div",{class:"c"},t("div",{class:"addr"},e.company),t("p",{class:"m"},"The company share goes here when paid features open. Nothing is charged yet. It can only be changed with a server update.")),t("h2",{},"Block a member"),t("div",{class:"c"},t("p",{},"A blocked member cannot sign in, and all their pages and listings disappear."),t("label",{for:"ba"},"HTMLCOIN address of the member"),y,p,t("div",{class:"row"},t("button",{onclick:C(p,async()=>{let s=y.value.trim();if(!/^H\w{25,34}$/.test(s))throw new Error("This is not an HTMLCOIN address.");confirm("Block "+s+"?")&&await o("member",s,!0)})},"Block")),e.blocked.map(s=>t("div",{class:"tok"},t("span",{},s),t("button",{class:"b sm",onclick:()=>o("member",s,!1)},"Unblock")))),t("div",{class:"row"},t("button",{class:"b",onclick:()=>x()},"Back")))}async function x(){let e=await T("admin"),n=t("input",{id:"nt",maxlength:120}),o=t("textarea",{id:"nb",maxlength:4e3}),a=_();L(t("div",{class:"row"},t("button",{onclick:C(a,qe)},"Visitors by country"),t("button",{class:"b",onclick:C(a,()=>A())},"Proposals, tokens, cards, pets and listings")),t("h2",{},"Tickets"),e.tickets.length?e.tickets.map(r=>t("button",{class:"b pick",onclick:()=>$(r.id)},t("b",{},r.subject),t("span",{},"Ticket "+r.id+", "+r.topic+", "+(r.open?r.waiting?"needs an answer":"answered":"closed")+", "+B(r.touched)))):t("div",{class:"c"},"No tickets yet."),t("h2",{},"Publish news"),t("div",{class:"c"},t("p",{},"Everyone who opens the hub sees this as a notification."),t("label",{for:"nt"},"Title"),n,t("label",{for:"nb"},"Text"),o,a,t("div",{class:"row"},t("button",{onclick:C(a,async()=>{await T("admin-news",{title:n.value,text:o.value}),await x()})},"Publish"))),e.news.map(r=>t("div",{class:"c"},t("b",{class:"t"},r.title),t("div",{class:"m"},B(r.at)),t("p",{class:"txt"},r.body),t("button",{class:"b",onclick:C(a,async()=>{confirm("Delete this news?")&&(await T("admin-news",{remove:r.id}),await x())})},"Delete"))),t("div",{class:"row"},t("button",{class:"b",onclick:C(a,async()=>{await T("logout",{}),k=null;try{sessionStorage.removeItem("hcAdmin")}catch{}N()})},"Sign out")))}async function $(e){let n=await T("admin-ticket",{id:e}),o=t("textarea",{id:"rp",maxlength:4e3}),a=_(),r=i=>C(a,async()=>{await T("admin-ticket",{id:e,...i()}),i().remove||i().close?await x():await $(e)});L(t("h2",{},n.subject),ue(t,n),t("div",{class:"c"},t("label",{for:"rp"},"Reply"),o,a,t("div",{class:"row"},t("button",{onclick:C(a,async()=>{if(!o.value.trim())throw new Error("Write a reply.");await T("admin-ticket",{id:e,text:o.value}),await $(e)})},"Send reply"),t("button",{class:"b",onclick:r(()=>({close:1}))},"Close ticket"),t("button",{class:"b",onclick:i=>confirm("Delete this ticket for good?")&&r(()=>({remove:1}))(i)},"Delete"),t("button",{class:"b",onclick:()=>x()},"Back"))))}k?x().catch(()=>N()):N();})();
/*! Bundled license information:

@scure/base/index.js:
  (*! scure-base - MIT License (c) 2022 Paul Miller (paulmillr.com) *)
*/
