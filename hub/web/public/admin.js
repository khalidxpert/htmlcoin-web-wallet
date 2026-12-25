(()=>{var ye=Object.defineProperty;var we=(e,t,o)=>t in e?ye(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var k=(e,t,o)=>we(e,typeof t!="symbol"?t+"":t,o);var be=e=>Object.freeze(e());function ke(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in e&&e.BYTES_PER_ELEMENT===1}function O(e){if(!ke(e))throw new TypeError("Uint8Array expected")}function J(e){if(typeof e!="function")throw new TypeError("function expected");return!0}function Z(e,t){if(typeof t!="string")throw new TypeError(`${e}: string expected`);return!0}function ve(e,t="number"){if(typeof e!="number")throw new TypeError(`${t}: expected number, got ${typeof e}`);if(!Number.isSafeInteger(e))throw new RangeError(`${t}: expected safe integer, got ${e}`)}function Ce(...e){let t=i=>i,o=(i,c)=>l=>i(c(l)),a=e.map(i=>i.encode).reduceRight(o,t),r=e.map(i=>i.decode).reduce(o,t);return{encode:a,decode:r}}function Te(...e){return Ce(...e)}var X=(()=>{try{let e=new TextDecoder;return e.decode(Uint8Array.of(65,48,43,127))==="A0+"?e:void 0}catch{return}})(),R=8192;function xe(e){let t=e.length;if(X!==void 0&&t>=12)return X.decode(e);if(t<=R)return String.fromCharCode.apply(null,e);let o="";for(let a=0;a<t;a+=R)o+=String.fromCharCode.apply(null,e.subarray(a,a+R));return o}function Ae(e,t){let o=e.length;if(o>128)throw new Error("alphabet: max 128 letters");let a=new Uint8Array(o),r=new Int8Array(128).fill(-1);for(let i=0;i<o;i++){let c=e.charCodeAt(i);if(e.codePointAt(i)!==c||c>127)throw new Error("alphabet: single-char ASCII letters only");a[i]=c,r[c]=i}if(t!==void 0)for(let i of Object.keys(t)){let c=i.charCodeAt(0),l=r[t[i].charCodeAt(0)];if(i.length!==1||c>127||l===void 0||l===-1)throw new Error(`alphabet: invalid alias ${i}`);r[c]=l}return{encode:i=>{let c=new Uint8Array(i.length);for(let l=0;l<i.length;l++){let d=i[l],h=a[d];if(h===void 0)throw new Error(`alphabet.encode: invalid digit ${d}`);c[l]=h}return xe(c)},decode:i=>{Z("decode",i);let c=i.length,l=new Uint8Array(c);for(let d=0;d<c;d++){let h=i.charCodeAt(d),u=h<128?r[h]:-1;if(u===-1)throw new Error(`Unknown letter "${i[d]}". Allowed: ${e}`);l[d]=u}return l}}}function He(e,t){if(ve(e),e<=0)throw new RangeError(`checksum length must be positive: ${e}`);J(t);let o=t;return{encode(a){O(a);let r=o(a).slice(0,e),i=new Uint8Array(a.length+e);return i.set(a),i.set(r,a.length),i},decode(a){O(a);let r=a.slice(0,-e),i=a.slice(-e),c=o(r).slice(0,e);for(let l=0;l<e;l++)if(c[l]!==i[l])throw new Error("Invalid checksum");return r}}}var Oe=656356768;var G=65536,Ne=2048,Le=4096,Me=(e,t)=>({encode:o=>{O(o);let a=o.length;if(a===0)return new Uint8Array(0);if(a>=G)throw new Error("invalid length");let r=0;for(;r<a-1&&o[r]===0;)r++;let i=Math.ceil(a/2),c=new Uint16Array(i),l=a&1;l&&(c[0]=o[0]);for(let p=l,s=l;p<a;p+=2,s++)c[s]=o[p]<<8|o[p+1];let d=[],h=0;for(;h<i;){let p=0;for(let s=h;s<i;s++){let m=p*65536+c[s],w=Math.floor(m/t);p=m-w*t,c[s]=w,w===0&&s===h&&h++}d.push(p)}let u=d.length-1,g=u*5;for(let p=d[u];g++,!(p<e);p=Math.floor(p/e));let f=new Uint8Array(r+g),y=f.length-1;for(let p=0;p<u;p++){let s=d[p];for(let m=0;m<5;m++)f[y--]=s%e,s=Math.floor(s/e)}for(let p=d[u];y>=r;p=Math.floor(p/e))f[y--]=p%e;return f},decode:o=>{O(o);let a=o.length;if(a===0)return new Uint8Array(0);if(a>=G)throw new Error("invalid length");let r=0;for(;r<a-1&&o[r]===0;)r++;let i=new Uint16Array(Math.ceil(a*6/16)+1),c=0,l=0,d=a%5||5;for(;l<a;){let f=0,y=1;for(let s=l+d;l<s;l++){let m=o[l];if(m>=e)throw new Error(`invalid integer: ${m}`);f=f*e+m,y*=e}d=5;let p=f;for(let s=0;s<c;s++){let m=i[s]*y+p;p=Math.floor(m/65536),i[s]=m-p*65536}for(;p>0;p=Math.floor(p/65536))i[c++]=p%65536}let h=c===0?1:c*2-(i[c-1]<256?1:0),u=new Uint8Array(r+h),g=u.length-1;for(let f=0;f<c;f++){let y=i[f];u[g--]=y&255,g>=r&&(u[g--]=y>>8)}return u}}),Ie=(e,t)=>{let o=Ae(t);return{encode(a){if(O(a),a.length>Ne)throw new Error("invalid length");return o.encode(e.encode(a))},decode(a){if(Z("baseN.decode",a),a.length>Le)throw new Error("invalid length");return e.decode(o.decode(a))}}},Se=Me(58,Oe);var Ee=e=>Ie(Se,e),Be=be(()=>Ee("123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"));var Q=e=>{J(e);let t=e;return Te(He(4,o=>t(t(o))),Be)};var _e=e=>e/2**32|0,Re=e=>e>>>0;function ee(e,t,o,a){let r=_e(o),i=Re(o);e.setUint32(t,a?i:r,a),e.setUint32(t+4,a?r:i,a)}function te(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in e&&e.BYTES_PER_ELEMENT===1}var M=e=>e?`"${e}" `:"";function N(e,t=""){if(typeof e!="number")throw new TypeError(M(t)+"expected number, got "+typeof e);if(!Number.isSafeInteger(e)||e<0)throw new RangeError(M(t)+"expected integer >= 0, got "+e);return e}function ne(e,t=""){if(typeof e!="boolean")throw new TypeError(M(t)+"expected boolean, got type="+typeof e);return e}function j(e,t,o=""){if(te(e)&&(t===void 0||e.length===t))return e;t!==void 0&&N(t,"length");let a=te(e),r=t!==void 0?` of length ${t}`:"",i=a?`length=${e.length}`:`type=${typeof e}`,c=M(o)+"expected Uint8Array"+r+", got "+i;throw a?new RangeError(c):new TypeError(c)}function D(e,t=!0){if(t!==!0&&t!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof t);if(e.destroyed)throw new Error("hash was destroyed");if(t&&e.finished)throw new Error("digest() was already called")}function oe(e,t){j(e,void 0,"output");let o=t.outputLen;if(!(e.length>=o))throw new RangeError('"output" expected length >= '+o)}function U(e){return new DataView(e.buffer,e.byteOffset,e.byteLength)}function ae(e,t,o,a=!1){let r=Uint8Array.prototype,i=Object.getPrototypeOf,c=ArrayBuffer.isView,l=Object.prototype.hasOwnProperty,d=Object.getOwnPropertyDescriptor(i(r),Symbol.toStringTag).get;return Object.freeze(Object.assign((u,g)=>a&&g!==void 0||!c(u)||i(u)!==r||d.call(u)!=="Uint8Array"||l.call(u,"length")||l.call(u,"buffer")||l.call(u,"byteOffset")||l.call(u,"byteLength")||u.length>t?e(u,g):o(u,u.length),e))}function je(e,t,o){let a=t(void 0);return e.outputLen=a.outputLen,e.blockLen=a.blockLen,e.canXOF=a.canXOF,e.create=r=>t(r),o&&Object.assign(e,o),Object.freeze(e)}function re(e,t){return je((a,r)=>{let i=e(r);try{return i.update(a).digest()}catch(c){throw i.destroy(),c}},e,t)}var ie=e=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,e])});var I=class{constructor(t,o,a,r){k(this,"blockLen");k(this,"outputLen");k(this,"canXOF",!1);k(this,"padOffset");k(this,"isLE");k(this,"buffer");k(this,"view");k(this,"finished",!1);k(this,"length",0);k(this,"pos",0);k(this,"destroyed",!1);N(t,"blockLen"),N(o,"outputLen"),N(a,"padOffset"),ne(r,"isLE"),this.blockLen=t,this.outputLen=o,this.padOffset=a,this.isLE=r,this.buffer=new Uint8Array(t),this.view=U(this.buffer)}update(t){D(this),j(t);let{view:o,buffer:a,blockLen:r}=this,i=t.length,c=!1;for(let l=0;l<i;){let d=Math.min(r-this.pos,i-l);if(d===r){if(i-l<2*r&&t.byteLength-l>=r){a.set(i===r?t:t.subarray(l,l+r)),this.process(o,0),a.fill(0),l+=r,c=!0;continue}let h=U(t);for(;r<=i-l;l+=r)this.process(h,l);c=!0;continue}a.set(l===0&&d===i?t:t.subarray(l,l+d),this.pos),this.pos+=d,l+=d,this.pos===r&&(this.process(o,0),this.pos=0,c=!0)}return this.length+=t.length,c&&this.roundClean(),this}digestInto(t){D(this),oe(t,this),this.finished=!0;let{buffer:o,view:a,blockLen:r,isLE:i}=this,{pos:c}=this;o[c++]=128,o.fill(0,c),this.padOffset>r-c&&(this.process(a,0),o.fill(0)),ee(a,r-8,this.length*8,i),this.process(a,0),this.roundClean();let l=this.outputLen,d=l/4,h=this.get();if(l%4||d>h.length)throw new Error("invalid outputLen");for(let u=0,g=0;u<d;u++,g+=4){let f=h[u];i?(t[g]=f,t[g+1]=f>>>8,t[g+2]=f>>>16,t[g+3]=f>>>24):(t[g]=f>>>24,t[g+1]=f>>>16,t[g+2]=f>>>8,t[g+3]=f)}}digest(){let{buffer:t,outputLen:o}=this;this.digestInto(t);let a=t.slice(0,o);return this.destroy(),a}_cloneIntoMeta(t){let{buffer:o,length:a,finished:r,destroyed:i,pos:c}=this;return t.destroyed=i,t.finished=r,t.length=a,t.pos=c,c&&t.buffer.set(o),t}clone(){return this._cloneInto()}};function P(e,t,o){let a=0;for(let r=2,i=0;i<e.length;r++){let c=2;for(;r%c;)c++;if(c===r){let l=t(r)%1*4294967296|0;e[i++]=l,a=(a<<5)-a+l|0}}if(a!==o)throw new Error("invalid SHA2 constants");return e}var W=P(new Uint32Array(8),Math.sqrt,-1516613119);var se=P(new Int32Array(64),Math.cbrt,-366505483),S=new Int32Array(new ArrayBuffer(64)),z=!1;function De(e,t,o){e[t]=o>>>24,e[t+1]=o>>>16,e[t+2]=o>>>8,e[t+3]=o}var Ue=new Int32Array(8);function ce(e,t){let o=e[0],a=e[1],r=e[2],i=e[3],c=e[4],l=e[5],d=e[6],h=e[7],u=0,g=0;for(let f=0;f<64;f+=2){let y=f&15,p=t[y];if(f>=16){let w=t[y+1&15],b=t[y+14&15];p=(p+((w>>>7|w<<25)^(w>>>18|w<<14)^w>>>3)|0)+(t[y+9&15]+((b>>>17|b<<15)^(b>>>19|b<<13)^b>>>10)|0)|0,t[y]=p}u=((h+se[f]|0)+p|0)+(d^c&(l^d))|0,u=u+((c>>>6|c<<26)^(c>>>11|c<<21)^(c>>>25|c<<7))|0,g=((o>>>2|o<<30)^(o>>>13|o<<19)^(o>>>22|o<<10))+(o&a^r&(o^a))|0,h=d,d=l,l=c,c=i+u|0,i=r,r=a,a=o,o=u+g|0;let s=f+1&15,m=t[s];if(f>=16){let w=t[s+1&15],b=t[s+14&15];m=(m+((w>>>7|w<<25)^(w>>>18|w<<14)^w>>>3)|0)+(t[s+9&15]+((b>>>17|b<<15)^(b>>>19|b<<13)^b>>>10)|0)|0,t[s]=m}u=((h+se[f+1]|0)+m|0)+(d^c&(l^d))|0,u=u+((c>>>6|c<<26)^(c>>>11|c<<21)^(c>>>25|c<<7))|0,g=((o>>>2|o<<30)^(o>>>13|o<<19)^(o>>>22|o<<10))+(o&a^r&(o^a))|0,h=d,d=l,l=c,c=i+u|0,i=r,r=a,a=o,o=u+g|0}e[0]=o+e[0]|0,e[1]=a+e[1]|0,e[2]=r+e[2]|0,e[3]=i+e[3]|0,e[4]=c+e[4]|0,e[5]=l+e[5]|0,e[6]=d+e[6]|0,e[7]=h+e[7]|0}function Pe(e,t,o,a,r,i){i.set(o);for(let l=0;;l+=64){let d=Math.min(64,Math.max(0,t-l)),h=0;for(;h+4<=d;h+=4){let y=l+h;r[h>>>2]=e[y]<<24|e[y+1]<<16|e[y+2]<<8|e[y+3]}for(let y=h>>>2;y<16;y++)r[y]=0;let u=0,g=24;for(;h<d;h++,g-=8)u|=e[l+h]<<g;t>=l&&d<64&&(r[h>>>2]=u|128<<g);let f=t-l<56;if(f&&(r[15]=t*8),ce(i,r),f)break}let c=new Uint8Array(a);for(let l=0;l<a;l+=4)De(c,l,i[l>>>2]);return c}function We(e,t,o,a){let r=!z,i=r?S:new Int32Array(16),c=r?Ue:new Int32Array(8);r&&(z=!0);try{return Pe(e,t,o,a,i,c)}finally{for(let l=0;l<16;l++)i[l]=0;for(let l=0;l<8;l++)c[l]=0;r&&(z=!1)}}function ze(e,t){let o=e.outputLen;return ae(e,119,(a,r)=>We(a,r,t,o))}var F=class extends I{constructor(o,a){super(64,o,8,!1);k(this,"S");let r=new Int32Array(8);r.set(a),this.S=r}get(){return this.S}_cloneInto(o){return(o||(o=new this.constructor)).S.set(this.S),this._cloneIntoMeta(o)}process(o,a){for(let r=0;r<16;r++,a+=4)S[r]=o.getInt32(a,!1);ce(this.S,S)}roundClean(){for(let o=0;o<16;o++)S[o]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let o=0;o<8;o++)this.S[o]=0}},K=class extends F{constructor(){super(32,W)}};var le=ze(re(()=>new K,ie(1)),W);var mt=Q(le);var ft=new TextEncoder,gt=new TextDecoder;var Y=`Home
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
`;var bt="about tech paper com sup h1 sub cta1 cta2 st_sync st_pause st_live st_off blocks about_h about_p tech_h t1h t1 t2h t2 t3h t3 n1 n2 n3 plan_h p1 p2 p3 p4 wallet_h wallet_p paper_h paper_p com_h com_p who_h who_p foot".split(" ");var de=e=>e.trimEnd().split(`
`),Ke=new Map(de(Y).map((e,t)=>[e,t])),Ye="en",Ve=de(Y),V=()=>Ye;var E=(e,...t)=>{let o=Ke.get(e);return(o===void 0?e:Ve[o]).replace(/\{(\d)\}/g,(a,r)=>t[r])};var qe=e=>document.createTextNode(e);var B=e=>new Date(e*1e3).toLocaleString(V()==="en"?"en-GB":V(),{calendar:"gregory",day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"});var ue=(e,t)=>e("div",{class:"thread"},t.messages.map(o=>e("div",{class:"msg"+(o.team?" team":"")},e("b",{},E(o.team?"HTMLCOIN team":"Visitor")),e("span",{class:"m"},B(o.at)),e("p",{class:"txt"},qe(o.body)))));var he="http://www.w3.org/2000/svg";function pe(e){for(let t of e.querySelectorAll("input[type=password]")){let o=document.createElement("div"),a=document.createElement("button"),r=document.createElementNS(he,"svg"),i=(d,h)=>{let u=document.createElementNS(he,d);for(let g in h)u.setAttribute(g,h[g]);return r.append(u),u};r.setAttribute("viewBox","0 0 24 24"),r.setAttribute("aria-hidden","true"),i("path",{d:"M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"}),i("circle",{cx:12,cy:12,r:3});let c=i("path",{d:"M4 20 20 4"}),l=()=>{let d=t.type==="text";a.setAttribute("aria-label",E(d?"Hide":"Show")),a.setAttribute("aria-pressed",d),c.setAttribute("visibility",d?"visible":"hidden")};o.className="eye",a.type="button",a.append(r),t.setAttribute("autocapitalize","none"),t.setAttribute("spellcheck","false"),t.replaceWith(o),o.append(t,a),l(),a.onclick=()=>{t.type=t.type==="text"?"password":"text",l(),t.focus()}}}var me=document.getElementById("main"),n=(e,t,...o)=>{let a=document.createElement(e);for(let[r,i]of Object.entries(t||{}))r.startsWith("on")?a.addEventListener(r.slice(2),i):i!==!1&&i!=null&&a.setAttribute(r,i);return a.append(...o.flat(9).filter(r=>r!=null&&r!==!1)),a},L=(...e)=>{me.replaceChildren(...e.flat(9).filter(Boolean)),pe(me)},v=null;try{v=sessionStorage.getItem("hcAdmin")}catch{}async function T(e,t){let o=await fetch("/api/desk/"+e,t?{method:"POST",headers:{"Content-Type":"application/json","X-Admin":v||""},body:JSON.stringify(t)}:{headers:{"X-Admin":v||""}}),a=await o.json();if(o.status===401&&(v=null,H()),!o.ok)throw new Error(a.error);return a}var C=(e,t)=>async o=>{let a=o.currentTarget;e.textContent="",a.disabled=!0;try{await t()}catch(r){e.textContent=r.message}a.disabled=!1},_=()=>n("p",{class:"err",role:"alert"});function H(){let e=n("input",{id:"pw",type:"password",autocomplete:"current-password"}),t=_();L(n("h2",{},"Team sign in"),n("div",{class:"c"},n("label",{for:"pw"},"Team password"),e,t,n("div",{class:"row"},n("button",{onclick:C(t,async()=>{v=(await T("login",{password:e.value})).key;try{sessionStorage.setItem("hcAdmin",v)}catch{}await x()})},"Sign in"))))}var $e=e=>{if(e==="--")return"Unknown";try{return new Intl.DisplayNames(["en"],{type:"region"}).of(e)}catch{return e}};async function Xe(){let e=await T("admin-visits"),t={1:"Today",7:"Last 7 days",30:"Last 30 days"},o=n("div"),a=n("div",{class:"row"}),r=i=>{for(let c of a.children)c.className=c.dataset.d===String(i.days)?"":"b";o.replaceChildren(n("div",{class:"c"},n("div",{class:"big"},i.people.toLocaleString("en-US")),n("div",{class:"m"},i.days===1?"visitors":"daily visitors added together"),n("p",{},"From Telegram: "+i.telegram+". From a browser: "+(i.people-i.telegram)+". Pages opened: "+i.views+".")),i.countries.length?n("div",{class:"c"},n("table",{},n("thead",{},n("tr",{},n("th",{},"Country"),n("th",{},"Visitors"),n("th",{},"Telegram"),n("th",{},"Pages"))),n("tbody",{},i.countries.map(c=>n("tr",{},n("td",{},$e(c.cc)),n("td",{},String(c.people)),n("td",{},String(c.telegram)),n("td",{},String(c.views))))))):n("div",{class:"c"},"No visits yet."))};for(let i of e.ranges)a.append(n("button",{class:"b","data-d":i.days,onclick:()=>r(i)},t[i.days]));L(n("h2",{},"Visitors"),a,n("p",{class:"m"},"Counting starts from this update. Days follow Pakistan time. A person who uses two devices counts twice, and a VPN shows the country of the VPN."),o,n("h2",{},"Last 14 days"),n("div",{class:"c"},n("table",{},n("tbody",{},e.days.map(i=>n("tr",{},n("td",{},i.d),n("td",{},i.people+" visitors"),n("td",{},i.views+" pages")))))),n("div",{class:"row"},n("button",{class:"b",onclick:()=>x()},"Back"))),r(e.ranges[0])}var fe=null;function q(e,t){let o=document.getElementById("toast");o||(o=n("div",{id:"toast",role:"status"}),document.body.append(o)),o.className=t?"bad":"",o.textContent=(t?"✕ ":"✓ ")+e,o.hidden=!1,clearTimeout(fe),fe=setTimeout(()=>{o.hidden=!0},t?9e3:5e3)}async function A(e,t){let o;try{o=await(await fetch("/api/m/admin",{method:"POST",headers:{"Content-Type":"application/json","X-Admin":v||""},body:JSON.stringify(e)})).json()}catch{return q("Not saved. The site could not be reached. Try again.",!0)}if(o.error){q("Not saved: "+o.error,!0),/sign in/i.test(o.error)&&H();return}await ge(o),q(typeof t=="function"?t(o):t||"Saved")}async function ge(e){e=e||await(await fetch("/api/m/admin",{headers:{"X-Admin":v||""}})).json();let t=s=>m=>n("div",{class:"tok"},n("span",{},n("a",{href:{card:"/c/",pet:"/p/",listing:"/l/"}[s]+m.key,target:"_blank"},m.name),n("br"),n("span",{class:"m"},m.a)),n("button",{class:"b sm",onclick:()=>A({type:s,key:m.key,hidden:!m.hidden})},m.hidden?"Show again":"Hide")),o=(s,m,w)=>A({type:s,key:m,hidden:w},b=>s==="open"?"Saved. Now "+(b.open[m]?"open to everyone":"closed"):"Saved"),a=s=>n("div",{class:"tok"},n("span",{},s.name,n("br"),n("span",{class:"m"},s.a)),n("button",{class:"b sm",onclick:()=>o("review",s.key,!s.hidden)},s.hidden?"Show again":"Hide")),r=(s,m,w)=>async()=>{w&&!confirm(w)||await A({type:"prop",key:s,act:m})},i=(s,m,w,b)=>async()=>{b&&!confirm(b)||await A({type:"launch",key:s,act:m,value:w&&w()})},c=(s,m,w)=>async()=>{await A({type:"tlist",key:s,act:m,value:w&&w()})},l=n("input",{id:"xf",inputmode:"numeric",value:String(BigInt(e.tlist?e.tlist.fee:0)/100000000n)}),d=s=>n("div",{class:"c"},n("b",{class:"t"},s.name+" ("+s.symbol+")"),n("p",{class:"m"},(s.state==="wait"?"Waiting for you":s.state==="no"?"Declined":s.state==="hidden"?"Hidden":s.paid?"Listed":s.txid?"Fee sent, waiting for ten blocks":"Approved, fee not paid yet")+". Contract "+s.contract+", from "+s.a),n("p",{class:"txt"},s.about),n("p",{},[s.web,s.telegram].filter(Boolean).join("  ")),n("div",{class:"row"},s.state==="wait"&&[n("button",{onclick:c(s.contract,"ok")},"Approve listing"),n("button",{class:"b",onclick:c(s.contract,"no")},"Decline")],s.state==="ok"&&n("button",{class:"b",onclick:c(s.contract,"hide")},"Hide"),s.state==="hidden"&&n("button",{class:"b",onclick:c(s.contract,"show")},"Show again"))),h=n("textarea",{id:"ts"});h.value=(e.testers||[]).join(`
`);let u=n("input",{id:"lf",inputmode:"numeric",value:String(BigInt(e.launch?e.launch.fee:0)/100000000n)}),g=s=>n("div",{class:"c"},n("b",{class:"t"},s.name+" ("+s.symbol+")"),n("p",{class:"m"},(s.contract?"Created: "+s.contract:s.txid?"Sent to the network":{wait:"Waiting for you",ok:"Approved",no:"Declined",hidden:"Hidden"}[s.state])+". Supply "+s.supply+", "+s.dec+" decimals, from "+s.a),n("p",{class:"txt"},s.about),n("p",{},[s.web,s.telegram].filter(Boolean).join("  ")),n("div",{class:"row"},s.state==="wait"&&[n("button",{onclick:i(s.tag,"ok")},"Approve"),n("button",{class:"b",onclick:i(s.tag,"no")},"Decline")],s.state==="ok"&&n("button",{class:"b",onclick:i(s.tag,"hide",null,"Hide this token from the launchpad? A token that is already on the chain stays there.")},"Hide"),s.state==="hidden"&&n("button",{class:"b",onclick:i(s.tag,"show")},"Show again"))),f=s=>n("div",{class:"c"},n("b",{class:"t"},s.key+". "+s.title),n("p",{class:"m"},{wait:"Waiting for you",open:"Open",done:"Ended",no:"Declined",hidden:"Hidden"}[s.state]+", "+s.days+" days, "+s.votes+" votes, from "+s.a),n("p",{class:"txt"},s.about),n("p",{},"Choices: "+s.options.join(" / ")),n("div",{class:"row"},s.state==="wait"&&[n("button",{onclick:r(s.key,"open",'Open voting on "'+s.title+'" for '+s.days+" days? The text cannot be changed after that.")},"Open voting"),n("button",{class:"b",onclick:r(s.key,"no","Decline this proposal?")},"Decline")],["open","done"].includes(s.state)&&n("button",{class:"b",onclick:r(s.key,"hide","Hide this vote from everyone?")},"Hide"),s.state==="hidden"&&n("button",{class:"b",onclick:r(s.key,"show")},"Show again"))),y=n("input",{id:"ba",autocomplete:"off",placeholder:"H…"}),p=_();if(e.error)return H();L(n("h2",{},"Cards, pets and listings"),n("p",{},"Members: "+e.members+". Hide a page if it is fake, harmful or reported."),n("h2",{},"Coming soon or open"),n("div",{class:"c"},n("p",{},'While these are closed, visitors see a page with the plan and "Coming soon".'),[["launch","Launchpad"],["dao","DAO voting"],["send","Sending coins"],["list","Token listing"]].map(([s,m])=>n("div",{class:"tok"},n("b",{},m+": "+(e.open[s]?"open":"coming soon")),n("button",{class:"sm"+(e.open[s]?" b":""),onclick:()=>{(e.open[s]||confirm("Open the "+m+" to everyone now?"))&&o("open",s,e.open[s])}},e.open[s]?"Close again":"Open to everyone"))),n("label",{for:"ts"},"Test wallets that can send before it opens (HTMLCOIN addresses, one per line)"),h,n("p",{class:"m"},(e.testers||[]).length?"Saved now: "+e.testers.join(", "):"No test wallets are saved yet."),n("div",{class:"row"},n("button",{class:"b",onclick:()=>A({type:"testers",value:h.value},s=>s.testers.length?"Saved. Test wallets: "+s.testers.length:"Saved. There are no test wallets now")},"Save test wallets"))),n("h2",{},"Proposals"),e.props.length?e.props.map(f):n("div",{class:"c"},"None yet."),n("h2",{},"Token listing"),n("div",{class:"c"},n("label",{for:"xf"},"Listing fee, in HTML. It goes to the company wallet."),l,n("div",{class:"row"},n("button",{class:"b",onclick:c("","fee",()=>l.value.trim().replace(/[ ,]/g,""))},"Save listing fee"))),e.tlist.items.length?e.tlist.items.map(d):n("div",{class:"c"},"None yet."),n("h2",{},"Launchpad"),n("div",{class:"c"},n("label",{for:"lf"},"Fee for one token, in HTML. It goes to the company wallet."),u,n("div",{class:"row"},n("button",{class:"b",onclick:i("","fee",()=>u.value.trim().replace(/[ ,]/g,""))},"Save fee"))),e.launch.items.length?e.launch.items.map(g):n("div",{class:"c"},"None yet."),n("h2",{},"Cards"),n("div",{class:"c"},e.cards.length?e.cards.map(t("card")):"None yet."),n("h2",{},"Pets"),n("div",{class:"c"},e.pets.length?e.pets.map(t("pet")):"None yet."),n("h2",{},"Listings"),n("div",{class:"c"},e.listings.length?e.listings.map(t("listing")):"None yet."),n("h2",{},"Reviews"),n("div",{class:"c"},e.reviews.length?e.reviews.map(a):"None yet."),n("h2",{},"Company wallet"),n("div",{class:"c"},n("div",{class:"addr"},e.company),n("p",{class:"m"},"The company share goes here when paid features open. Nothing is charged yet. It can only be changed with a server update.")),n("h2",{},"Block a member"),n("div",{class:"c"},n("p",{},"A blocked member cannot sign in, and all their pages and listings disappear."),n("label",{for:"ba"},"HTMLCOIN address of the member"),y,p,n("div",{class:"row"},n("button",{onclick:C(p,async()=>{let s=y.value.trim();if(!/^H\w{25,34}$/.test(s))throw new Error("This is not an HTMLCOIN address.");confirm("Block "+s+"?")&&await o("member",s,!0)})},"Block")),e.blocked.map(s=>n("div",{class:"tok"},n("span",{},s),n("button",{class:"b sm",onclick:()=>o("member",s,!1)},"Unblock")))),n("div",{class:"row"},n("button",{class:"b",onclick:()=>x()},"Back")))}async function x(){let e=await T("admin"),t=n("input",{id:"nt",maxlength:120}),o=n("textarea",{id:"nb",maxlength:4e3}),a=_();L(n("div",{class:"row"},n("button",{onclick:C(a,Xe)},"Visitors by country"),n("button",{class:"b",onclick:C(a,()=>ge())},"Proposals, tokens, cards, pets and listings")),n("h2",{},"Tickets"),e.tickets.length?e.tickets.map(r=>n("button",{class:"b pick",onclick:()=>$(r.id)},n("b",{},r.subject),n("span",{},"Ticket "+r.id+", "+r.topic+", "+(r.open?r.waiting?"needs an answer":"answered":"closed")+", "+B(r.touched)))):n("div",{class:"c"},"No tickets yet."),n("h2",{},"Publish news"),n("div",{class:"c"},n("p",{},"Everyone who opens the hub sees this as a notification."),n("label",{for:"nt"},"Title"),t,n("label",{for:"nb"},"Text"),o,a,n("div",{class:"row"},n("button",{onclick:C(a,async()=>{await T("admin-news",{title:t.value,text:o.value}),await x()})},"Publish"))),e.news.map(r=>n("div",{class:"c"},n("b",{class:"t"},r.title),n("div",{class:"m"},B(r.at)),n("p",{class:"txt"},r.body),n("button",{class:"b",onclick:C(a,async()=>{confirm("Delete this news?")&&(await T("admin-news",{remove:r.id}),await x())})},"Delete"))),n("div",{class:"row"},n("button",{class:"b",onclick:C(a,async()=>{await T("logout",{}),v=null;try{sessionStorage.removeItem("hcAdmin")}catch{}H()})},"Sign out")))}async function $(e){let t=await T("admin-ticket",{id:e}),o=n("textarea",{id:"rp",maxlength:4e3}),a=_(),r=i=>C(a,async()=>{await T("admin-ticket",{id:e,...i()}),i().remove||i().close?await x():await $(e)});L(n("h2",{},t.subject),ue(n,t),n("div",{class:"c"},n("label",{for:"rp"},"Reply"),o,a,n("div",{class:"row"},n("button",{onclick:C(a,async()=>{if(!o.value.trim())throw new Error("Write a reply.");await T("admin-ticket",{id:e,text:o.value}),await $(e)})},"Send reply"),n("button",{class:"b",onclick:r(()=>({close:1}))},"Close ticket"),n("button",{class:"b",onclick:i=>confirm("Delete this ticket for good?")&&r(()=>({remove:1}))(i)},"Delete"),n("button",{class:"b",onclick:()=>x()},"Back"))))}v?x().catch(()=>H()):H();})();
/*! Bundled license information:

@scure/base/index.js:
  (*! scure-base - MIT License (c) 2022 Paul Miller (paulmillr.com) *)
*/
