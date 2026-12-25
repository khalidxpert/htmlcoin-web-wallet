(()=>{var me=Object.defineProperty;var fe=(e,t,n)=>t in e?me(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var b=(e,t,n)=>fe(e,typeof t!="symbol"?t+"":t,n);var ge=e=>Object.freeze(e());function ye(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in e&&e.BYTES_PER_ELEMENT===1}function A(e){if(!ye(e))throw new TypeError("Uint8Array expected")}function G(e){if(typeof e!="function")throw new TypeError("function expected");return!0}function J(e,t){if(typeof t!="string")throw new TypeError(`${e}: string expected`);return!0}function we(e,t="number"){if(typeof e!="number")throw new TypeError(`${t}: expected number, got ${typeof e}`);if(!Number.isSafeInteger(e))throw new RangeError(`${t}: expected safe integer, got ${e}`)}function be(...e){let t=i=>i,n=(i,c)=>l=>i(c(l)),a=e.map(i=>i.encode).reduceRight(n,t),r=e.map(i=>i.decode).reduce(n,t);return{encode:a,decode:r}}function ke(...e){return be(...e)}var $=(()=>{try{let e=new TextDecoder;return e.decode(Uint8Array.of(65,48,43,127))==="A0+"?e:void 0}catch{return}})(),j=8192;function ve(e){let t=e.length;if($!==void 0&&t>=12)return $.decode(e);if(t<=j)return String.fromCharCode.apply(null,e);let n="";for(let a=0;a<t;a+=j)n+=String.fromCharCode.apply(null,e.subarray(a,a+j));return n}function Ce(e,t){let n=e.length;if(n>128)throw new Error("alphabet: max 128 letters");let a=new Uint8Array(n),r=new Int8Array(128).fill(-1);for(let i=0;i<n;i++){let c=e.charCodeAt(i);if(e.codePointAt(i)!==c||c>127)throw new Error("alphabet: single-char ASCII letters only");a[i]=c,r[c]=i}if(t!==void 0)for(let i of Object.keys(t)){let c=i.charCodeAt(0),l=r[t[i].charCodeAt(0)];if(i.length!==1||c>127||l===void 0||l===-1)throw new Error(`alphabet: invalid alias ${i}`);r[c]=l}return{encode:i=>{let c=new Uint8Array(i.length);for(let l=0;l<i.length;l++){let d=i[l],p=a[d];if(p===void 0)throw new Error(`alphabet.encode: invalid digit ${d}`);c[l]=p}return ve(c)},decode:i=>{J("decode",i);let c=i.length,l=new Uint8Array(c);for(let d=0;d<c;d++){let p=i.charCodeAt(d),u=p<128?r[p]:-1;if(u===-1)throw new Error(`Unknown letter "${i[d]}". Allowed: ${e}`);l[d]=u}return l}}}function Te(e,t){if(we(e),e<=0)throw new RangeError(`checksum length must be positive: ${e}`);G(t);let n=t;return{encode(a){A(a);let r=n(a).slice(0,e),i=new Uint8Array(a.length+e);return i.set(a),i.set(r,a.length),i},decode(a){A(a);let r=a.slice(0,-e),i=a.slice(-e),c=n(r).slice(0,e);for(let l=0;l<e;l++)if(c[l]!==i[l])throw new Error("Invalid checksum");return r}}}var xe=656356768;var X=65536,Ae=2048,He=4096,Oe=(e,t)=>({encode:n=>{A(n);let a=n.length;if(a===0)return new Uint8Array(0);if(a>=X)throw new Error("invalid length");let r=0;for(;r<a-1&&n[r]===0;)r++;let i=Math.ceil(a/2),c=new Uint16Array(i),l=a&1;l&&(c[0]=n[0]);for(let m=l,g=l;m<a;m+=2,g++)c[g]=n[m]<<8|n[m+1];let d=[],p=0;for(;p<i;){let m=0;for(let g=p;g<i;g++){let y=m*65536+c[g],w=Math.floor(y/t);m=y-w*t,c[g]=w,w===0&&g===p&&p++}d.push(m)}let u=d.length-1,s=u*5;for(let m=d[u];s++,!(m<e);m=Math.floor(m/e));let h=new Uint8Array(r+s),f=h.length-1;for(let m=0;m<u;m++){let g=d[m];for(let y=0;y<5;y++)h[f--]=g%e,g=Math.floor(g/e)}for(let m=d[u];f>=r;m=Math.floor(m/e))h[f--]=m%e;return h},decode:n=>{A(n);let a=n.length;if(a===0)return new Uint8Array(0);if(a>=X)throw new Error("invalid length");let r=0;for(;r<a-1&&n[r]===0;)r++;let i=new Uint16Array(Math.ceil(a*6/16)+1),c=0,l=0,d=a%5||5;for(;l<a;){let h=0,f=1;for(let g=l+d;l<g;l++){let y=n[l];if(y>=e)throw new Error(`invalid integer: ${y}`);h=h*e+y,f*=e}d=5;let m=h;for(let g=0;g<c;g++){let y=i[g]*f+m;m=Math.floor(y/65536),i[g]=y-m*65536}for(;m>0;m=Math.floor(m/65536))i[c++]=m%65536}let p=c===0?1:c*2-(i[c-1]<256?1:0),u=new Uint8Array(r+p),s=u.length-1;for(let h=0;h<c;h++){let f=i[h];u[s--]=f&255,s>=r&&(u[s--]=f>>8)}return u}}),Ne=(e,t)=>{let n=Ce(t);return{encode(a){if(A(a),a.length>Ae)throw new Error("invalid length");return n.encode(e.encode(a))},decode(a){if(J("baseN.decode",a),a.length>He)throw new Error("invalid length");return e.decode(n.decode(a))}}},Le=Oe(58,xe);var Me=e=>Ne(Le,e),Ie=ge(()=>Me("123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"));var Z=e=>{G(e);let t=e;return ke(Te(4,n=>t(t(n))),Ie)};var Ee=e=>e/2**32|0,Se=e=>e>>>0;function Q(e,t,n,a){let r=Ee(n),i=Se(n);e.setUint32(t,a?i:r,a),e.setUint32(t+4,a?r:i,a)}function ee(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in e&&e.BYTES_PER_ELEMENT===1}var M=e=>e?`"${e}" `:"";function H(e,t=""){if(typeof e!="number")throw new TypeError(M(t)+"expected number, got "+typeof e);if(!Number.isSafeInteger(e)||e<0)throw new RangeError(M(t)+"expected integer >= 0, got "+e);return e}function te(e,t=""){if(typeof e!="boolean")throw new TypeError(M(t)+"expected boolean, got type="+typeof e);return e}function R(e,t,n=""){if(ee(e)&&(t===void 0||e.length===t))return e;t!==void 0&&H(t,"length");let a=ee(e),r=t!==void 0?` of length ${t}`:"",i=a?`length=${e.length}`:`type=${typeof e}`,c=M(n)+"expected Uint8Array"+r+", got "+i;throw a?new RangeError(c):new TypeError(c)}function D(e,t=!0){if(t!==!0&&t!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof t);if(e.destroyed)throw new Error("hash was destroyed");if(t&&e.finished)throw new Error("digest() was already called")}function ne(e,t){R(e,void 0,"output");let n=t.outputLen;if(!(e.length>=n))throw new RangeError('"output" expected length >= '+n)}function U(e){return new DataView(e.buffer,e.byteOffset,e.byteLength)}function oe(e,t,n,a=!1){let r=Uint8Array.prototype,i=Object.getPrototypeOf,c=ArrayBuffer.isView,l=Object.prototype.hasOwnProperty,d=Object.getOwnPropertyDescriptor(i(r),Symbol.toStringTag).get;return Object.freeze(Object.assign((u,s)=>a&&s!==void 0||!c(u)||i(u)!==r||d.call(u)!=="Uint8Array"||l.call(u,"length")||l.call(u,"buffer")||l.call(u,"byteOffset")||l.call(u,"byteLength")||u.length>t?e(u,s):n(u,u.length),e))}function Be(e,t,n){let a=t(void 0);return e.outputLen=a.outputLen,e.blockLen=a.blockLen,e.canXOF=a.canXOF,e.create=r=>t(r),n&&Object.assign(e,n),Object.freeze(e)}function ae(e,t){return Be((a,r)=>{let i=e(r);try{return i.update(a).digest()}catch(c){throw i.destroy(),c}},e,t)}var re=e=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,e])});var I=class{constructor(t,n,a,r){b(this,"blockLen");b(this,"outputLen");b(this,"canXOF",!1);b(this,"padOffset");b(this,"isLE");b(this,"buffer");b(this,"view");b(this,"finished",!1);b(this,"length",0);b(this,"pos",0);b(this,"destroyed",!1);H(t,"blockLen"),H(n,"outputLen"),H(a,"padOffset"),te(r,"isLE"),this.blockLen=t,this.outputLen=n,this.padOffset=a,this.isLE=r,this.buffer=new Uint8Array(t),this.view=U(this.buffer)}update(t){D(this),R(t);let{view:n,buffer:a,blockLen:r}=this,i=t.length,c=!1;for(let l=0;l<i;){let d=Math.min(r-this.pos,i-l);if(d===r){if(i-l<2*r&&t.byteLength-l>=r){a.set(i===r?t:t.subarray(l,l+r)),this.process(n,0),a.fill(0),l+=r,c=!0;continue}let p=U(t);for(;r<=i-l;l+=r)this.process(p,l);c=!0;continue}a.set(l===0&&d===i?t:t.subarray(l,l+d),this.pos),this.pos+=d,l+=d,this.pos===r&&(this.process(n,0),this.pos=0,c=!0)}return this.length+=t.length,c&&this.roundClean(),this}digestInto(t){D(this),ne(t,this),this.finished=!0;let{buffer:n,view:a,blockLen:r,isLE:i}=this,{pos:c}=this;n[c++]=128,n.fill(0,c),this.padOffset>r-c&&(this.process(a,0),n.fill(0)),Q(a,r-8,this.length*8,i),this.process(a,0),this.roundClean();let l=this.outputLen,d=l/4,p=this.get();if(l%4||d>p.length)throw new Error("invalid outputLen");for(let u=0,s=0;u<d;u++,s+=4){let h=p[u];i?(t[s]=h,t[s+1]=h>>>8,t[s+2]=h>>>16,t[s+3]=h>>>24):(t[s]=h>>>24,t[s+1]=h>>>16,t[s+2]=h>>>8,t[s+3]=h)}}digest(){let{buffer:t,outputLen:n}=this;this.digestInto(t);let a=t.slice(0,n);return this.destroy(),a}_cloneIntoMeta(t){let{buffer:n,length:a,finished:r,destroyed:i,pos:c}=this;return t.destroyed=i,t.finished=r,t.length=a,t.pos=c,c&&t.buffer.set(n),t}clone(){return this._cloneInto()}};function P(e,t,n){let a=0;for(let r=2,i=0;i<e.length;r++){let c=2;for(;r%c;)c++;if(c===r){let l=t(r)%1*4294967296|0;e[i++]=l,a=(a<<5)-a+l|0}}if(a!==n)throw new Error("invalid SHA2 constants");return e}var W=P(new Uint32Array(8),Math.sqrt,-1516613119);var ie=P(new Int32Array(64),Math.cbrt,-366505483),E=new Int32Array(new ArrayBuffer(64)),z=!1;function _e(e,t,n){e[t]=n>>>24,e[t+1]=n>>>16,e[t+2]=n>>>8,e[t+3]=n}var je=new Int32Array(8);function se(e,t){let n=e[0],a=e[1],r=e[2],i=e[3],c=e[4],l=e[5],d=e[6],p=e[7],u=0,s=0;for(let h=0;h<64;h+=2){let f=h&15,m=t[f];if(h>=16){let w=t[f+1&15],v=t[f+14&15];m=(m+((w>>>7|w<<25)^(w>>>18|w<<14)^w>>>3)|0)+(t[f+9&15]+((v>>>17|v<<15)^(v>>>19|v<<13)^v>>>10)|0)|0,t[f]=m}u=((p+ie[h]|0)+m|0)+(d^c&(l^d))|0,u=u+((c>>>6|c<<26)^(c>>>11|c<<21)^(c>>>25|c<<7))|0,s=((n>>>2|n<<30)^(n>>>13|n<<19)^(n>>>22|n<<10))+(n&a^r&(n^a))|0,p=d,d=l,l=c,c=i+u|0,i=r,r=a,a=n,n=u+s|0;let g=h+1&15,y=t[g];if(h>=16){let w=t[g+1&15],v=t[g+14&15];y=(y+((w>>>7|w<<25)^(w>>>18|w<<14)^w>>>3)|0)+(t[g+9&15]+((v>>>17|v<<15)^(v>>>19|v<<13)^v>>>10)|0)|0,t[g]=y}u=((p+ie[h+1]|0)+y|0)+(d^c&(l^d))|0,u=u+((c>>>6|c<<26)^(c>>>11|c<<21)^(c>>>25|c<<7))|0,s=((n>>>2|n<<30)^(n>>>13|n<<19)^(n>>>22|n<<10))+(n&a^r&(n^a))|0,p=d,d=l,l=c,c=i+u|0,i=r,r=a,a=n,n=u+s|0}e[0]=n+e[0]|0,e[1]=a+e[1]|0,e[2]=r+e[2]|0,e[3]=i+e[3]|0,e[4]=c+e[4]|0,e[5]=l+e[5]|0,e[6]=d+e[6]|0,e[7]=p+e[7]|0}function Re(e,t,n,a,r,i){i.set(n);for(let l=0;;l+=64){let d=Math.min(64,Math.max(0,t-l)),p=0;for(;p+4<=d;p+=4){let f=l+p;r[p>>>2]=e[f]<<24|e[f+1]<<16|e[f+2]<<8|e[f+3]}for(let f=p>>>2;f<16;f++)r[f]=0;let u=0,s=24;for(;p<d;p++,s-=8)u|=e[l+p]<<s;t>=l&&d<64&&(r[p>>>2]=u|128<<s);let h=t-l<56;if(h&&(r[15]=t*8),se(i,r),h)break}let c=new Uint8Array(a);for(let l=0;l<a;l+=4)_e(c,l,i[l>>>2]);return c}function De(e,t,n,a){let r=!z,i=r?E:new Int32Array(16),c=r?je:new Int32Array(8);r&&(z=!0);try{return Re(e,t,n,a,i,c)}finally{for(let l=0;l<16;l++)i[l]=0;for(let l=0;l<8;l++)c[l]=0;r&&(z=!1)}}function Ue(e,t){let n=e.outputLen;return oe(e,119,(a,r)=>De(a,r,t,n))}var F=class extends I{constructor(n,a){super(64,n,8,!1);b(this,"S");let r=new Int32Array(8);r.set(a),this.S=r}get(){return this.S}_cloneInto(n){return(n||(n=new this.constructor)).S.set(this.S),this._cloneIntoMeta(n)}process(n,a){for(let r=0;r<16;r++,a+=4)E[r]=n.getInt32(a,!1);se(this.S,E)}roundClean(){for(let n=0;n<16;n++)E[n]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let n=0;n<8;n++)this.S[n]=0}},K=class extends F{constructor(){super(32,W)}};var ce=Ue(ae(()=>new K,re(1)),W);var ut=Z(ce);var ht=new TextEncoder,pt=new TextDecoder;var V=`Home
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
`;var gt="about tech paper com sup h1 sub cta1 cta2 st_sync st_pause st_live st_off blocks about_h about_p tech_h t1h t1 t2h t2 t3h t3 n1 n2 n3 plan_h p1 p2 p3 p4 wallet_h wallet_p paper_h paper_p com_h com_p who_h who_p foot".split(" ");var le=e=>e.trimEnd().split(`
`),We=new Map(le(V).map((e,t)=>[e,t])),ze="en",Fe=le(V),Y=()=>ze;var S=(e,...t)=>{let n=We.get(e);return(n===void 0?e:Fe[n]).replace(/\{(\d)\}/g,(a,r)=>t[r])};var Ke=e=>document.createTextNode(e);var B=e=>new Date(e*1e3).toLocaleString(Y()==="en"?"en-GB":Y(),{calendar:"gregory",day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"});var de=(e,t)=>e("div",{class:"thread"},t.messages.map(n=>e("div",{class:"msg"+(n.team?" team":"")},e("b",{},S(n.team?"HTMLCOIN team":"Visitor")),e("span",{class:"m"},B(n.at)),e("p",{class:"txt"},Ke(n.body)))));var ue="http://www.w3.org/2000/svg";function he(e){for(let t of e.querySelectorAll("input[type=password]")){let n=document.createElement("div"),a=document.createElement("button"),r=document.createElementNS(ue,"svg"),i=(d,p)=>{let u=document.createElementNS(ue,d);for(let s in p)u.setAttribute(s,p[s]);return r.append(u),u};r.setAttribute("viewBox","0 0 24 24"),r.setAttribute("aria-hidden","true"),i("path",{d:"M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"}),i("circle",{cx:12,cy:12,r:3});let c=i("path",{d:"M4 20 20 4"}),l=()=>{let d=t.type==="text";a.setAttribute("aria-label",S(d?"Hide":"Show")),a.setAttribute("aria-pressed",d),c.setAttribute("visibility",d?"visible":"hidden")};n.className="eye",a.type="button",a.append(r),t.setAttribute("autocapitalize","none"),t.setAttribute("spellcheck","false"),t.replaceWith(n),n.append(t,a),l(),a.onclick=()=>{t.type=t.type==="text"?"password":"text",l(),t.focus()}}}var pe=document.getElementById("main"),o=(e,t,...n)=>{let a=document.createElement(e);for(let[r,i]of Object.entries(t||{}))r.startsWith("on")?a.addEventListener(r.slice(2),i):i!==!1&&i!=null&&a.setAttribute(r,i);return a.append(...n.flat(9).filter(r=>r!=null&&r!==!1)),a},L=(...e)=>{pe.replaceChildren(...e.flat(9).filter(Boolean)),he(pe)},k=null;try{k=sessionStorage.getItem("hcAdmin")}catch{}async function T(e,t){let n=await fetch("/api/desk/"+e,t?{method:"POST",headers:{"Content-Type":"application/json","X-Admin":k||""},body:JSON.stringify(t)}:{headers:{"X-Admin":k||""}}),a=await n.json();if(n.status===401&&(k=null,N()),!n.ok)throw new Error(a.error);return a}var C=(e,t)=>async n=>{let a=n.currentTarget;e.textContent="",a.disabled=!0;try{await t()}catch(r){e.textContent=r.message}a.disabled=!1},_=()=>o("p",{class:"err",role:"alert"});function N(){let e=o("input",{id:"pw",type:"password",autocomplete:"current-password"}),t=_();L(o("h2",{},"Team sign in"),o("div",{class:"c"},o("label",{for:"pw"},"Team password"),e,t,o("div",{class:"row"},o("button",{onclick:C(t,async()=>{k=(await T("login",{password:e.value})).key;try{sessionStorage.setItem("hcAdmin",k)}catch{}await x()})},"Sign in"))))}var Ve=e=>{if(e==="--")return"Unknown";try{return new Intl.DisplayNames(["en"],{type:"region"}).of(e)}catch{return e}};async function Ye(){let e=await T("admin-visits"),t={1:"Today",7:"Last 7 days",30:"Last 30 days"},n=o("div"),a=o("div",{class:"row"}),r=i=>{for(let c of a.children)c.className=c.dataset.d===String(i.days)?"":"b";n.replaceChildren(o("div",{class:"c"},o("div",{class:"big"},i.people.toLocaleString("en-US")),o("div",{class:"m"},i.days===1?"visitors":"daily visitors added together"),o("p",{},"From Telegram: "+i.telegram+". From a browser: "+(i.people-i.telegram)+". Pages opened: "+i.views+".")),i.countries.length?o("div",{class:"c"},o("table",{},o("thead",{},o("tr",{},o("th",{},"Country"),o("th",{},"Visitors"),o("th",{},"Telegram"),o("th",{},"Pages"))),o("tbody",{},i.countries.map(c=>o("tr",{},o("td",{},Ve(c.cc)),o("td",{},String(c.people)),o("td",{},String(c.telegram)),o("td",{},String(c.views))))))):o("div",{class:"c"},"No visits yet."))};for(let i of e.ranges)a.append(o("button",{class:"b","data-d":i.days,onclick:()=>r(i)},t[i.days]));L(o("h2",{},"Visitors"),a,o("p",{class:"m"},"Counting starts from this update. Days follow Pakistan time. A person who uses two devices counts twice, and a VPN shows the country of the VPN."),n,o("h2",{},"Last 14 days"),o("div",{class:"c"},o("table",{},o("tbody",{},e.days.map(i=>o("tr",{},o("td",{},i.d),o("td",{},i.people+" visitors"),o("td",{},i.views+" pages")))))),o("div",{class:"row"},o("button",{class:"b",onclick:()=>x()},"Back"))),r(e.ranges[0])}async function O(e){e=e||await(await fetch("/api/m/admin",{headers:{"X-Admin":k||""}})).json();let t=s=>h=>o("div",{class:"tok"},o("span",{},o("a",{href:{card:"/c/",pet:"/p/",listing:"/l/"}[s]+h.key,target:"_blank"},h.name),o("br"),o("span",{class:"m"},h.a)),o("button",{class:"b sm",onclick:async()=>O(await(await fetch("/api/m/admin",{method:"POST",headers:{"Content-Type":"application/json","X-Admin":k||""},body:JSON.stringify({type:s,key:h.key,hidden:!h.hidden})})).json())},h.hidden?"Show again":"Hide")),n=async(s,h,f)=>O(await(await fetch("/api/m/admin",{method:"POST",headers:{"Content-Type":"application/json","X-Admin":k||""},body:JSON.stringify({type:s,key:h,hidden:f})})).json()),a=s=>o("div",{class:"tok"},o("span",{},s.name,o("br"),o("span",{class:"m"},s.a)),o("button",{class:"b sm",onclick:()=>n("review",s.key,!s.hidden)},s.hidden?"Show again":"Hide")),r=(s,h,f)=>async()=>{if(f&&!confirm(f))return;let m=await(await fetch("/api/m/admin",{method:"POST",headers:{"Content-Type":"application/json","X-Admin":k||""},body:JSON.stringify({type:"prop",key:s,act:h})})).json();m.error&&e.members!==void 0?alert(m.error):O(m)},i=(s,h,f,m)=>async()=>{if(m&&!confirm(m))return;let g=await(await fetch("/api/m/admin",{method:"POST",headers:{"Content-Type":"application/json","X-Admin":k||""},body:JSON.stringify({type:"launch",key:s,act:h,value:f&&f()})})).json();g.error?alert(g.error):O(g)},c=o("input",{id:"lf",inputmode:"numeric",value:String(BigInt(e.launch?e.launch.fee:0)/100000000n)}),l=s=>o("div",{class:"c"},o("b",{class:"t"},s.name+" ("+s.symbol+")"),o("p",{class:"m"},(s.contract?"Created: "+s.contract:s.txid?"Sent to the network":{wait:"Waiting for you",ok:"Approved",no:"Declined",hidden:"Hidden"}[s.state])+". Supply "+s.supply+", "+s.dec+" decimals, from "+s.a),o("p",{class:"txt"},s.about),o("p",{},[s.web,s.telegram].filter(Boolean).join("  ")),o("div",{class:"row"},s.state==="wait"&&[o("button",{onclick:i(s.tag,"ok")},"Approve"),o("button",{class:"b",onclick:i(s.tag,"no")},"Decline")],s.state==="ok"&&o("button",{class:"b",onclick:i(s.tag,"hide",null,"Hide this token from the launchpad? A token that is already on the chain stays there.")},"Hide"),s.state==="hidden"&&o("button",{class:"b",onclick:i(s.tag,"show")},"Show again"))),d=s=>o("div",{class:"c"},o("b",{class:"t"},s.key+". "+s.title),o("p",{class:"m"},{wait:"Waiting for you",open:"Open",done:"Ended",no:"Declined",hidden:"Hidden"}[s.state]+", "+s.days+" days, "+s.votes+" votes, from "+s.a),o("p",{class:"txt"},s.about),o("p",{},"Choices: "+s.options.join(" / ")),o("div",{class:"row"},s.state==="wait"&&[o("button",{onclick:r(s.key,"open",'Open voting on "'+s.title+'" for '+s.days+" days? The text cannot be changed after that.")},"Open voting"),o("button",{class:"b",onclick:r(s.key,"no","Decline this proposal?")},"Decline")],["open","done"].includes(s.state)&&o("button",{class:"b",onclick:r(s.key,"hide","Hide this vote from everyone?")},"Hide"),s.state==="hidden"&&o("button",{class:"b",onclick:r(s.key,"show")},"Show again"))),p=o("input",{id:"ba",autocomplete:"off",placeholder:"H…"}),u=_();if(e.error)return N();L(o("h2",{},"Cards, pets and listings"),o("p",{},"Members: "+e.members+". Hide a page if it is fake, harmful or reported."),o("h2",{},"Coming soon or open"),o("div",{class:"c"},o("p",{},'While these are closed, visitors see a page with the plan and "Coming soon".'),[["launch","Launchpad"],["dao","DAO voting"]].map(([s,h])=>o("div",{class:"tok"},o("b",{},h+": "+(e.open[s]?"open":"coming soon")),o("button",{class:"sm"+(e.open[s]?" b":""),onclick:()=>{(e.open[s]||confirm("Open the "+h+" to everyone now?"))&&n("open",s,e.open[s])}},e.open[s]?"Close again":"Open to everyone")))),o("h2",{},"Proposals"),e.props.length?e.props.map(d):o("div",{class:"c"},"None yet."),o("h2",{},"Launchpad"),o("div",{class:"c"},o("label",{for:"lf"},"Fee for one token, in HTML. It goes to the company wallet."),c,o("div",{class:"row"},o("button",{class:"b",onclick:i("","fee",()=>c.value.trim().replace(/[ ,]/g,""))},"Save fee"))),e.launch.items.length?e.launch.items.map(l):o("div",{class:"c"},"None yet."),o("h2",{},"Cards"),o("div",{class:"c"},e.cards.length?e.cards.map(t("card")):"None yet."),o("h2",{},"Pets"),o("div",{class:"c"},e.pets.length?e.pets.map(t("pet")):"None yet."),o("h2",{},"Listings"),o("div",{class:"c"},e.listings.length?e.listings.map(t("listing")):"None yet."),o("h2",{},"Reviews"),o("div",{class:"c"},e.reviews.length?e.reviews.map(a):"None yet."),o("h2",{},"Company wallet"),o("div",{class:"c"},o("div",{class:"addr"},e.company),o("p",{class:"m"},"The company share goes here when paid features open. Nothing is charged yet. It can only be changed with a server update.")),o("h2",{},"Block a member"),o("div",{class:"c"},o("p",{},"A blocked member cannot sign in, and all their pages and listings disappear."),o("label",{for:"ba"},"HTMLCOIN address of the member"),p,u,o("div",{class:"row"},o("button",{onclick:C(u,async()=>{let s=p.value.trim();if(!/^H\w{25,34}$/.test(s))throw new Error("This is not an HTMLCOIN address.");confirm("Block "+s+"?")&&await n("member",s,!0)})},"Block")),e.blocked.map(s=>o("div",{class:"tok"},o("span",{},s),o("button",{class:"b sm",onclick:()=>n("member",s,!1)},"Unblock")))),o("div",{class:"row"},o("button",{class:"b",onclick:()=>x()},"Back")))}async function x(){let e=await T("admin"),t=o("input",{id:"nt",maxlength:120}),n=o("textarea",{id:"nb",maxlength:4e3}),a=_();L(o("div",{class:"row"},o("button",{onclick:C(a,Ye)},"Visitors by country"),o("button",{class:"b",onclick:C(a,()=>O())},"Proposals, tokens, cards, pets and listings")),o("h2",{},"Tickets"),e.tickets.length?e.tickets.map(r=>o("button",{class:"b pick",onclick:()=>q(r.id)},o("b",{},r.subject),o("span",{},"Ticket "+r.id+", "+r.topic+", "+(r.open?r.waiting?"needs an answer":"answered":"closed")+", "+B(r.touched)))):o("div",{class:"c"},"No tickets yet."),o("h2",{},"Publish news"),o("div",{class:"c"},o("p",{},"Everyone who opens the hub sees this as a notification."),o("label",{for:"nt"},"Title"),t,o("label",{for:"nb"},"Text"),n,a,o("div",{class:"row"},o("button",{onclick:C(a,async()=>{await T("admin-news",{title:t.value,text:n.value}),await x()})},"Publish"))),e.news.map(r=>o("div",{class:"c"},o("b",{class:"t"},r.title),o("div",{class:"m"},B(r.at)),o("p",{class:"txt"},r.body),o("button",{class:"b",onclick:C(a,async()=>{confirm("Delete this news?")&&(await T("admin-news",{remove:r.id}),await x())})},"Delete"))),o("div",{class:"row"},o("button",{class:"b",onclick:C(a,async()=>{await T("logout",{}),k=null;try{sessionStorage.removeItem("hcAdmin")}catch{}N()})},"Sign out")))}async function q(e){let t=await T("admin-ticket",{id:e}),n=o("textarea",{id:"rp",maxlength:4e3}),a=_(),r=i=>C(a,async()=>{await T("admin-ticket",{id:e,...i()}),i().remove||i().close?await x():await q(e)});L(o("h2",{},t.subject),de(o,t),o("div",{class:"c"},o("label",{for:"rp"},"Reply"),n,a,o("div",{class:"row"},o("button",{onclick:C(a,async()=>{if(!n.value.trim())throw new Error("Write a reply.");await T("admin-ticket",{id:e,text:n.value}),await q(e)})},"Send reply"),o("button",{class:"b",onclick:r(()=>({close:1}))},"Close ticket"),o("button",{class:"b",onclick:i=>confirm("Delete this ticket for good?")&&r(()=>({remove:1}))(i)},"Delete"),o("button",{class:"b",onclick:()=>x()},"Back"))))}k?x().catch(()=>N()):N();})();
/*! Bundled license information:

@scure/base/index.js:
  (*! scure-base - MIT License (c) 2022 Paul Miller (paulmillr.com) *)
*/
