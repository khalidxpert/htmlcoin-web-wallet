(()=>{var nl=Object.defineProperty;var al=(e,t,a)=>t in e?nl(e,t,{enumerable:!0,configurable:!0,writable:!0,value:a}):e[t]=a;var L=(e,t,a)=>al(e,typeof t!="symbol"?t+"":t,a);try{let e=new URL(location.href),t=e.searchParams.get("lang");t&&(/^[a-z]{2}$/.test(t)&&localStorage.setItem("hcLang",t),e.searchParams.delete("lang"),history.replaceState(null,"",e))}catch{}var On=!1;try{On=sessionStorage.getItem("tg")==="1"}catch{}if(/tgWebApp/.test(location.hash)){On=!0;try{sessionStorage.setItem("tg","1")}catch{}let e=location.hash.replace(/^#?/,"").split(/[?&]?tgWebApp/)[0];history.replaceState(null,"",location.pathname+location.search+(e?"#"+e:""))}var In=()=>On,Ye=(e,t={})=>{let a=JSON.stringify(t);window.TelegramWebviewProxy?window.TelegramWebviewProxy.postEvent(e,a):window.external&&"notify"in window.external?window.external.notify(JSON.stringify({eventType:e,eventData:t})):parent!==window&&parent.postMessage(JSON.stringify({eventType:e,eventData:t}),"https://web.telegram.org")};if(On){Ye("web_app_ready"),Ye("web_app_expand"),Ye("web_app_setup_swipe_behavior",{allow_vertical_swipe:!1}),Ye("web_app_set_header_color",{color:"#0793b8"});let e=()=>location.pathname==="/"&&!location.hash,t=()=>Ye("web_app_setup_back_button",{is_visible:!e()});t(),addEventListener("hashchange",t);let a=n=>{n==="back_button_pressed"&&(history.length>1?history.back():location.href="/")};window.Telegram={WebView:{receiveEvent:a}},window.TelegramGameProxy={receiveEvent:a},window.TelegramGameProxy_receiveEvent=a,addEventListener("message",n=>{if(n.origin==="https://web.telegram.org")try{a(JSON.parse(n.data).eventType)}catch{}})}function jo(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in e&&e.BYTES_PER_ELEMENT===1}var Ht=e=>e?`"${e}" `:"",Ka=(e,t)=>Object.prototype.hasOwnProperty.call(e,t);function Ce(e,t=""){if(typeof e!="number")throw new TypeError(Ht(t)+"expected number, got "+typeof e);if(!Number.isSafeInteger(e)||e<0)throw new RangeError(Ht(t)+"expected integer >= 0, got "+e);return e}function Lt(e,t="outputLen"){if(Ce(e,t),e>=2**29)throw new RangeError(Ht(t)+"expected fewer than 2^29 bytes");return e}function zo(e,t=""){if(typeof e!="boolean")throw new TypeError(Ht(t)+"expected boolean, got type="+typeof e);return e}function tt(e,t,a=""){if(jo(e)&&(t===void 0||e.length===t))return e;t!==void 0&&Ce(t,"length");let n=jo(e),r=t!==void 0?` of length ${t}`:"",c=n?`length=${e.length}`:`type=${typeof e}`,o=Ht(a)+"expected Uint8Array"+r+", got "+c;throw n?new RangeError(o):new TypeError(o)}function Nn(e){if(typeof e!="function"||typeof e.create!="function")throw new TypeError("expected hash wrapped by utils.createHasher");if(Object.prototype.hasOwnProperty.call(e,"tupleMode")&&e.tupleMode)throw new TypeError("expected a byte-stream hash");if(Ce(e.outputLen),Ce(e.blockLen),e.outputLen<1||e.blockLen<1)throw new Error("hash blockLen / outputLen must be >= 1")}var rl=(e,t)=>{if(e===null||typeof e!="object"||Array.isArray(e)||Object.prototype.toString.call(e)!=="[object Object]")throw new TypeError(Ht(t==="object"?"":t)+"expected object, got type="+typeof e)},Do=(e,t)=>{if(rl(e,t),ArrayBuffer.isView(e))throw new TypeError(`"${t}" expected object, got ArrayBuffer view`);if(Ka(e,"__proto__"))throw new TypeError(`"${t}.__proto__" is not allowed`)};function bt(e,t=!0){if(t!==!0&&t!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof t);if(e.destroyed)throw new Error("hash was destroyed");if(t&&e.finished)throw new Error("digest() was already called")}function Hn(e,t){tt(e,void 0,"output");let a=t.outputLen;if(!(e.length>=a))throw new RangeError('"output" expected length >= '+a)}function Ne(...e){for(let t=0;t<e.length;t++)e[t].fill(0)}function Xt(e){return new DataView(e.buffer,e.byteOffset,e.byteLength)}function ol(e){if(typeof e!="string")throw new TypeError("string expected");let t=new TextEncoder().encode(e);try{return new Uint8Array(t)}finally{Ne(t)}}function qa(e,t=""){return typeof e=="string"?ol(e):tt(e,void 0,t)}function Po(e,t,a="opts",n=[]){Do(e,"defaults"),t!==void 0&&Do(t,a);let r=Object.assign(Object.create(null),e,t);if(t===void 0)return r;let c=Object.getPrototypeOf(t);if((c===Object.prototype||c===null)&&Object.getOwnPropertyNames(t).length===Object.keys(t).length)return r;for(let o of n.concat(Object.keys(e)))if(Ka(t,o))Object.prototype.propertyIsEnumerable.call(t,o)||(r[o]=t[o]);else if(o in t){for(let i=c;i!==null;i=Object.getPrototypeOf(i))if(Ka(i,o)){if(i===Object.prototype)break;throw new TypeError(`"${o}" option must be an own property`)}}return r}function Ko(e,t){try{return Lt(e.outputLen),e.update(t).digest()}catch(a){throw e.destroy(),a}}function qo(e){let t;try{return t=new Uint8Array(Lt(e.outputLen)),e.digestInto(t),t}catch(a){throw t&&Ne(t),e.destroy(),a}}function Fa(e,t,a,n=!1){let r=Uint8Array.prototype,c=Object.getPrototypeOf,o=ArrayBuffer.isView,i=Object.prototype.hasOwnProperty,l=Object.getOwnPropertyDescriptor(c(r),Symbol.toStringTag).get;return Object.freeze(Object.assign((u,h)=>n&&h!==void 0||!o(u)||c(u)!==r||l.call(u)!=="Uint8Array"||i.call(u,"length")||i.call(u,"buffer")||i.call(u,"byteOffset")||i.call(u,"byteLength")||u.length>t?e(u,h):a(u,u.length),e))}function il(e,t,a){let n=t(void 0);return e.outputLen=n.outputLen,e.blockLen=n.blockLen,e.canXOF=n.canXOF,e.create=r=>t(r),a&&Object.assign(e,a),Object.freeze(e)}function Ua(e,t){return il((n,r)=>{let c=e(r);try{return c.update(n).digest()}catch(o){throw c.destroy(),o}},e,t)}function Fo(e=32){Ce(e,"bytesLength");let t=typeof globalThis=="object"?globalThis.crypto:null;if(typeof t?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");if(e>65536)throw new RangeError(`"bytesLength" expected <= 65536, got ${e}`);return t.getRandomValues(new Uint8Array(e))}var Va=e=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,e])});var Ln=class{constructor(t,a){L(this,"oHash");L(this,"iHash");L(this,"blockLen");L(this,"outputLen");L(this,"canXOF",!1);L(this,"finished",!1);L(this,"destroyed",!1);if(Nn(t),tt(a,void 0,"key"),this.iHash=t.create(),typeof this.iHash.update!="function")throw new Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let n=this.blockLen,r=new Uint8Array(n),c,o;try{if(a.length>n){let i=t.create();try{c=new Uint8Array(Lt(i.outputLen)),i.update(a).digestInto(c)}finally{i.destroy()}}r.set(c??a);for(let i=0;i<r.length;i++)r[i]^=54;this.iHash.update(r),this.oHash=o=t.create();for(let i=0;i<r.length;i++)r[i]^=106;o.update(r)}catch(i){throw this.iHash.destroy(),o?.destroy(),i}finally{Ne(r),c&&Ne(c)}}update(t){return bt(this),this.iHash.update(t),this}digestInto(t){bt(this),Hn(t,this),this.finished=!0;let a=t.subarray(0,this.outputLen);this.iHash.digestInto(a),this.oHash.update(a),this.oHash.digestInto(a),this.destroy()}digest(){return bt(this),qo(this)}_cloneInto(t){let a=t;t||(t=Object.create(Object.getPrototypeOf(this),{}));let{oHash:n,iHash:r,finished:c,destroyed:o,blockLen:i,outputLen:l,canXOF:d}=this;return t=t,t.finished=c,t.destroyed=o,t.blockLen=i,t.outputLen=l,t.canXOF=d,t.oHash=n._cloneInto(a?.oHash),t.iHash=r._cloneInto(a?.iHash),t}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},Uo=(()=>{let e=((t,a,n)=>Ko(new Ln(t,a),n));return e.create=(t,a)=>new Ln(t,a),e})();function sl(e,t,a,n){Nn(e);let r=Po({dkLen:32,asyncTick:10},n,"opts",["c"]),{c,dkLen:o,asyncTick:i}=r;if(Ce(c,"c"),Ce(o,"dkLen"),Ce(i,"asyncTick"),c<1)throw new Error('"c" (iterations) must be >= 1');if(o<1)throw new RangeError('"dkLen" must be >= 1');if(o>(2**32-1)*e.outputLen)throw new RangeError("derived key too long");Lt(o,"dkLen");let l=qa(t,"password");try{let d=qa(a,"salt");try{let u=new Uint8Array(o),{iHash:h,oHash:s,outputLen:f}=Uo.create(e,l),E=new Uint8Array(f),w=cl(h,s,d,E);return{c,dkLen:o,asyncTick:i,DK:u,outputLen:f,eng:w}}finally{typeof a=="string"&&Ne(d)}}finally{typeof t=="string"&&Ne(l)}}function cl(e,t,a,n){let r=new Uint8Array(4),c=Xt(r),o=e._cloneInto().update(a),i=t._cloneInto(),l=e._cloneInto,d=t._cloneInto;return{u1:(u,h)=>{c.setInt32(0,u,!1),o._cloneInto(i).update(r).digestInto(n),t._cloneInto(i).update(n).digestInto(n),h.set(n.subarray(0,h.length))},rounds:(u,h)=>{for(let s=1;s<u;s++){l.call(e,i).update(n).digestInto(n),d.call(t,i).update(n).digestInto(n);for(let f=0;f<h.length;f++)h[f]^=n[f]}},output:u=>(e.destroy(),t.destroy(),o.destroy(),i.destroy(),Ne(n),u)}}function Vo(e,t,a,n){let{c:r,dkLen:c,DK:o,outputLen:i,eng:l}=sl(e,t,a,n);for(let d=1,u=0;u<c;d++,u+=i){let h=o.subarray(u,u+i);l.u1(d,h),l.rounds(r,h)}return l.output(o)}var ll=e=>e/2**32|0,dl=e=>e>>>0;function Go(e,t,a,n){let r=ll(a),c=dl(a);e.setUint32(t,n?c:r,n),e.setUint32(t+4,n?r:c,n)}var Qt=class{constructor(t,a,n,r){L(this,"blockLen");L(this,"outputLen");L(this,"canXOF",!1);L(this,"padOffset");L(this,"isLE");L(this,"buffer");L(this,"view");L(this,"finished",!1);L(this,"length",0);L(this,"pos",0);L(this,"destroyed",!1);Ce(t,"blockLen"),Ce(a,"outputLen"),Ce(n,"padOffset"),zo(r,"isLE"),this.blockLen=t,this.outputLen=a,this.padOffset=n,this.isLE=r,this.buffer=new Uint8Array(t),this.view=Xt(this.buffer)}update(t){bt(this),tt(t);let{view:a,buffer:n,blockLen:r}=this,c=t.length,o=!1;for(let i=0;i<c;){let l=Math.min(r-this.pos,c-i);if(l===r){if(c-i<2*r&&t.byteLength-i>=r){n.set(c===r?t:t.subarray(i,i+r)),this.process(a,0),n.fill(0),i+=r,o=!0;continue}let d=Xt(t);for(;r<=c-i;i+=r)this.process(d,i);o=!0;continue}n.set(i===0&&l===c?t:t.subarray(i,i+l),this.pos),this.pos+=l,i+=l,this.pos===r&&(this.process(a,0),this.pos=0,o=!0)}return this.length+=t.length,o&&this.roundClean(),this}digestInto(t){bt(this),Hn(t,this),this.finished=!0;let{buffer:a,view:n,blockLen:r,isLE:c}=this,{pos:o}=this;a[o++]=128,a.fill(0,o),this.padOffset>r-o&&(this.process(n,0),a.fill(0)),Go(n,r-8,this.length*8,c),this.process(n,0),this.roundClean();let i=this.outputLen,l=i/4,d=this.get();if(i%4||l>d.length)throw new Error("invalid outputLen");for(let u=0,h=0;u<l;u++,h+=4){let s=d[u];c?(t[h]=s,t[h+1]=s>>>8,t[h+2]=s>>>16,t[h+3]=s>>>24):(t[h]=s>>>24,t[h+1]=s>>>16,t[h+2]=s>>>8,t[h+3]=s)}}digest(){let{buffer:t,outputLen:a}=this;this.digestInto(t);let n=t.slice(0,a);return this.destroy(),n}_cloneIntoMeta(t){let{buffer:a,length:n,finished:r,destroyed:c,pos:o}=this;return t.destroyed=c,t.finished=r,t.length=n,t.pos=o,o&&t.buffer.set(a),t}clone(){return this._cloneInto()}};function Ga(e,t,a){let n=0;for(let r=2,c=0;c<e.length;r++){let o=2;for(;r%o;)o++;if(o===r){let i=t(r)%1*4294967296|0;e[c++]=i,n=(n<<5)-n+i|0}}if(n!==a)throw new Error("invalid SHA2 constants");return e}var Ya=Ga(new Uint32Array(8),Math.sqrt,-1516613119);var $a=Uint32Array.from([1779033703,4089235720,3144134277,2227873595,1013904242,4271175723,2773480762,1595750129,1359893119,2917565137,2600822924,725511199,528734635,4215389547,1541459225,327033209]);var Yo=Ga(new Int32Array(64),Math.cbrt,-366505483),Mn=new Int32Array(new ArrayBuffer(64)),Za=!1;function Jo(e,t,a){e[t]=a>>>24,e[t+1]=a>>>16,e[t+2]=a>>>8,e[t+3]=a}var ul=new Int32Array(8);function Xo(e,t){let a=e[0],n=e[1],r=e[2],c=e[3],o=e[4],i=e[5],l=e[6],d=e[7],u=0,h=0;for(let s=0;s<64;s+=2){let f=s&15,E=t[f];if(s>=16){let N=t[f+1&15],R=t[f+14&15];E=(E+((N>>>7|N<<25)^(N>>>18|N<<14)^N>>>3)|0)+(t[f+9&15]+((R>>>17|R<<15)^(R>>>19|R<<13)^R>>>10)|0)|0,t[f]=E}u=((d+Yo[s]|0)+E|0)+(l^o&(i^l))|0,u=u+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))|0,h=((a>>>2|a<<30)^(a>>>13|a<<19)^(a>>>22|a<<10))+(a&n^r&(a^n))|0,d=l,l=i,i=o,o=c+u|0,c=r,r=n,n=a,a=u+h|0;let w=s+1&15,T=t[w];if(s>=16){let N=t[w+1&15],R=t[w+14&15];T=(T+((N>>>7|N<<25)^(N>>>18|N<<14)^N>>>3)|0)+(t[w+9&15]+((R>>>17|R<<15)^(R>>>19|R<<13)^R>>>10)|0)|0,t[w]=T}u=((d+Yo[s+1]|0)+T|0)+(l^o&(i^l))|0,u=u+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))|0,h=((a>>>2|a<<30)^(a>>>13|a<<19)^(a>>>22|a<<10))+(a&n^r&(a^n))|0,d=l,l=i,i=o,o=c+u|0,c=r,r=n,n=a,a=u+h|0}e[0]=a+e[0]|0,e[1]=n+e[1]|0,e[2]=r+e[2]|0,e[3]=c+e[3]|0,e[4]=o+e[4]|0,e[5]=i+e[5]|0,e[6]=l+e[6]|0,e[7]=d+e[7]|0}function fl(e,t,a,n,r,c){c.set(a);for(let i=0;;i+=64){let l=Math.min(64,Math.max(0,t-i)),d=0;for(;d+4<=l;d+=4){let f=i+d;r[d>>>2]=e[f]<<24|e[f+1]<<16|e[f+2]<<8|e[f+3]}for(let f=d>>>2;f<16;f++)r[f]=0;let u=0,h=24;for(;d<l;d++,h-=8)u|=e[i+d]<<h;t>=i&&l<64&&(r[d>>>2]=u|128<<h);let s=t-i<56;if(s&&(r[15]=t*8),Xo(c,r),s)break}let o=new Uint8Array(n);for(let i=0;i<n;i+=4)Jo(o,i,c[i>>>2]);return o}function hl(e,t,a,n){let r=!Za,c=r?Mn:new Int32Array(16),o=r?ul:new Int32Array(8);r&&(Za=!0);try{return fl(e,t,a,n,c,o)}finally{for(let i=0;i<16;i++)c[i]=0;for(let i=0;i<8;i++)o[i]=0;r&&(Za=!1)}}function pl(e,t){let a=e.outputLen;return Fa(e,119,(n,r)=>hl(n,r,t,a))}var Xa=class extends Qt{constructor(a,n){super(64,a,8,!1);L(this,"S");let r=new Int32Array(8);r.set(n),this.S=r}get(){return this.S}_cloneInto(a){return(a||(a=new this.constructor)).S.set(this.S),this._cloneIntoMeta(a)}process(a,n){for(let r=0;r<16;r++,n+=4)Mn[r]=a.getInt32(n,!1);Xo(this.S,Mn)}roundClean(){for(let a=0;a<16;a++)Mn[a]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let a=0;a<8;a++)this.S[a]=0}},Qa=class extends Xa{constructor(){super(32,Ya)}};var $o=(()=>{let e=new Uint32Array(160),t=BigInt,a=t(2),n=t(3),r=t(2**32);for(let c=2,o=0;o<160;c++){let i=2;for(;c%i;)i++;if(i<c)continue;let l=t(c)<<t(192),d=t(Math.ceil(Math.cbrt(c)*2**40))<<t(24),u;do u=d,d=(a*u+l/(u*u))/n;while(d<u);e[o++]=Number(u/r),e[o++]=Number(u%r)}return e})(),Sn=new Uint32Array(16),Rn=new Uint32Array(16),gl=new Int32Array(16),Ja=!1;function Qo(e,t,a){let n=e[0]|0,r=e[1]|0,c=e[2]|0,o=e[3]|0,i=e[4]|0,l=e[5]|0,d=e[6]|0,u=e[7]|0,h=e[8]|0,s=e[9]|0,f=e[10]|0,E=e[11]|0,w=e[12]|0,T=e[13]|0,N=e[14]|0,R=e[15]|0;for(let ne=0;ne<80;ne++){let Q=ne&15;if(ne>=16){let te=t[Q+1&15],q=a[Q+1&15],X=t[Q+14&15],Z=a[Q+14&15],ce=te>>>1^q<<31^te>>>8^q<<24^te>>>7,ie=te<<31^q>>>1^te<<24^q>>>8^te<<25^q>>>7,I=X>>>19^Z<<13^X<<3^Z>>>29^X>>>6,m=X<<13^Z>>>19^X>>>29^Z<<3^X<<26^Z>>>6,g=a[Q+9&15]+a[Q]+(ie>>>0)+(m>>>0);t[Q]=t[Q+9&15]+t[Q]+ce+I+(g/2**32|0),a[Q]=g}let le=h>>>14^s<<18^h>>>18^s<<14^h<<23^s>>>9,A=h<<18^s>>>14^h<<14^s>>>18^h>>>9^s<<23,_=(R>>>0)+$o[2*ne+1]+a[Q]+((T^s&(E^T))>>>0)+(A>>>0),k=N+$o[2*ne]+t[Q]+(w^h&(f^w))+le,O=n>>>28^r<<4^n<<30^r>>>2^n<<25^r>>>7,S=n<<4^r>>>28^n>>>2^r<<30^n>>>7^r<<25,F=n&c^i&(n^c),W=r&o^l&(r^o);N=w,R=T,w=f,T=E,f=h,E=s;let U=(u>>>0)+_;h=d+k+(U/2**32|0)|0,s=U|0,d=i,u=l,i=c,l=o,c=n,o=r;let J=_+(S>>>0)+(W>>>0);n=k+O+F+(J/2**32|0)|0,r=J|0}let G=(e[1]>>>0)+(r>>>0);e[0]+=n+(G/2**32|0),e[1]=G,G=(e[3]>>>0)+(o>>>0),e[2]+=c+(G/2**32|0),e[3]=G,G=(e[5]>>>0)+(l>>>0),e[4]+=i+(G/2**32|0),e[5]=G,G=(e[7]>>>0)+(u>>>0),e[6]+=d+(G/2**32|0),e[7]=G,G=(e[9]>>>0)+(s>>>0),e[8]+=h+(G/2**32|0),e[9]=G,G=(e[11]>>>0)+(E>>>0),e[10]+=f+(G/2**32|0),e[11]=G,G=(e[13]>>>0)+(T>>>0),e[12]+=w+(G/2**32|0),e[13]=G,G=(e[15]>>>0)+(R>>>0),e[14]+=N+(G/2**32|0),e[15]=G}function Zo(e,t,a){if(a+4<=t)return e[a]<<24|e[a+1]<<16|e[a+2]<<8|e[a+3];let n=0;for(let r=0;r<4&&a+r<=t;r++)n|=(a+r<t?e[a+r]:128)<<24-8*r;return n}function ml(e,t,a,n,r,c,o){r.set(a);let i=t<112?128:256;for(let d=0;d<i;d+=128){for(let u=0;u<16;u++)c[u]=Zo(e,t,d+u*8),o[u]=Zo(e,t,d+u*8+4);d+128===i&&(o[15]=t*8),Qo(r,c,o)}let l=new Uint8Array(n);for(let d=0;d<n;d+=4)Jo(l,d,r[d>>>2]);return l}function bl(e,t,a,n){let r=!Ja,c=r?gl:new Int32Array(16),o=r?Sn:new Uint32Array(16),i=r?Rn:new Uint32Array(16);r&&(Ja=!0);try{return ml(e,t,a,n,c,o,i)}finally{Ne(c,o,i),r&&(Ja=!1)}}function yl(e,t){let a=e.outputLen;return Fa(e,239,(n,r)=>bl(n,r,t,a))}var Wa=class extends Qt{constructor(a,n){super(128,a,16,!1);L(this,"S");this.S=new Int32Array(n)}get(){return this.S}_cloneInto(a){return(a||(a=new this.constructor)).S.set(this.S),this._cloneIntoMeta(a)}process(a,n){for(let r=0;r<16;r++,n+=8)Sn[r]=a.getUint32(n),Rn[r]=a.getUint32(n+4);Qo(this.S,Sn,Rn)}roundClean(){Ne(Sn,Rn)}destroy(){this.destroyed=!0,Ne(this.buffer,this.S)}},er=class extends Wa{constructor(){super(64,$a)}};var Wo=pl(Ua(()=>new Qa,Va(1)),Ya);var ei=yl(Ua(()=>new er,Va(3)),$a);var wl=e=>e[0]==="あいこくしん";function ti(e){for(let t=0;t<e.length;t++){let a=e.charCodeAt(t);if(a>=55296&&a<=56319){if(t+1>=e.length)return!1;let n=e.charCodeAt(++t);if(n<56320||n>57343)return!1}else if(a>=56320&&a<=57343)return!1}return!0}function ni(e){if(typeof e!="string")throw new TypeError("invalid mnemonic type: "+typeof e);if(!ti(e))throw new TypeError("expected well-formed Unicode string");return e.normalize("NFKD")}function ai(e){let t=ni(e),a=t.split(" ");if(![12,15,18,21,24].includes(a.length))throw new Error("Invalid mnemonic");return{nfkd:t,words:a}}function ri(e){if(tt(e),![16,20,24,28,32].includes(e.length))throw new RangeError("invalid entropy length")}function oi(e,t=128){if(Ce(t),t%32!==0||t>256)throw new RangeError("Invalid entropy");return Tl(Fo(t/8),e)}var ii=e=>{let t=8-e.length/4;return Wo(e)[0]>>t<<t};function si(e){if(!Array.isArray(e)||e.length!==2048||typeof e[0]!="string")throw new TypeError("Wordlist: expected array of 2048 strings");e.forEach(t=>{if(typeof t!="string")throw new TypeError("wordlist: non-string element: "+t);if(!ti(t))throw new TypeError("wordlist: expected well-formed Unicode string")})}function kl(e,t){si(t);let a=new Uint8Array(e.length+1);a.set(e),a[e.length]=ii(e);let n=[],r=0,c=0;for(let o of a)r=r<<8|o,c+=8,c>=11&&(c-=11,n.push(t[r>>>c&2047]),r&=(1<<c)-1);return n}function vl(e,t){si(t);let a=e.length/3*4,n=new Uint8Array(a+1),r=0,c=0,o=0;for(let l of e){let d=t.indexOf(l);if(d===-1)throw new Error("Unknown word: "+l);for(r=r<<11|d,c+=11;c>=8;)c-=8,n[o++]=r>>>c&255;r&=(1<<c)-1}c>0&&(n[o]=r<<8-c);let i=n.subarray(0,a);if(n[a]!==ii(i))throw new Error("Invalid checksum");return Uint8Array.from(i)}function xl(e,t){let{words:a}=ai(e),n=vl(a,t);return ri(n),n}function Tl(e,t){return ri(e),kl(e,t).join(wl(t)?"　":" ")}function ci(e,t){try{xl(e,t)}catch{return!1}return!0}var El=e=>{if(typeof e!="string")throw new TypeError("invalid passphrase type: "+typeof e);return ni("mnemonic"+e)};function li(e,t=""){return Vo(ei,ai(e).nfkd,El(t),{c:2048,dkLen:64})}var tr=Object.freeze(`abandon
ability
able
about
above
absent
absorb
abstract
absurd
abuse
access
accident
account
accuse
achieve
acid
acoustic
acquire
across
act
action
actor
actress
actual
adapt
add
addict
address
adjust
admit
adult
advance
advice
aerobic
affair
afford
afraid
again
age
agent
agree
ahead
aim
air
airport
aisle
alarm
album
alcohol
alert
alien
all
alley
allow
almost
alone
alpha
already
also
alter
always
amateur
amazing
among
amount
amused
analyst
anchor
ancient
anger
angle
angry
animal
ankle
announce
annual
another
answer
antenna
antique
anxiety
any
apart
apology
appear
apple
approve
april
arch
arctic
area
arena
argue
arm
armed
armor
army
around
arrange
arrest
arrive
arrow
art
artefact
artist
artwork
ask
aspect
assault
asset
assist
assume
asthma
athlete
atom
attack
attend
attitude
attract
auction
audit
august
aunt
author
auto
autumn
average
avocado
avoid
awake
aware
away
awesome
awful
awkward
axis
baby
bachelor
bacon
badge
bag
balance
balcony
ball
bamboo
banana
banner
bar
barely
bargain
barrel
base
basic
basket
battle
beach
bean
beauty
because
become
beef
before
begin
behave
behind
believe
below
belt
bench
benefit
best
betray
better
between
beyond
bicycle
bid
bike
bind
biology
bird
birth
bitter
black
blade
blame
blanket
blast
bleak
bless
blind
blood
blossom
blouse
blue
blur
blush
board
boat
body
boil
bomb
bone
bonus
book
boost
border
boring
borrow
boss
bottom
bounce
box
boy
bracket
brain
brand
brass
brave
bread
breeze
brick
bridge
brief
bright
bring
brisk
broccoli
broken
bronze
broom
brother
brown
brush
bubble
buddy
budget
buffalo
build
bulb
bulk
bullet
bundle
bunker
burden
burger
burst
bus
business
busy
butter
buyer
buzz
cabbage
cabin
cable
cactus
cage
cake
call
calm
camera
camp
can
canal
cancel
candy
cannon
canoe
canvas
canyon
capable
capital
captain
car
carbon
card
cargo
carpet
carry
cart
case
cash
casino
castle
casual
cat
catalog
catch
category
cattle
caught
cause
caution
cave
ceiling
celery
cement
census
century
cereal
certain
chair
chalk
champion
change
chaos
chapter
charge
chase
chat
cheap
check
cheese
chef
cherry
chest
chicken
chief
child
chimney
choice
choose
chronic
chuckle
chunk
churn
cigar
cinnamon
circle
citizen
city
civil
claim
clap
clarify
claw
clay
clean
clerk
clever
click
client
cliff
climb
clinic
clip
clock
clog
close
cloth
cloud
clown
club
clump
cluster
clutch
coach
coast
coconut
code
coffee
coil
coin
collect
color
column
combine
come
comfort
comic
common
company
concert
conduct
confirm
congress
connect
consider
control
convince
cook
cool
copper
copy
coral
core
corn
correct
cost
cotton
couch
country
couple
course
cousin
cover
coyote
crack
cradle
craft
cram
crane
crash
crater
crawl
crazy
cream
credit
creek
crew
cricket
crime
crisp
critic
crop
cross
crouch
crowd
crucial
cruel
cruise
crumble
crunch
crush
cry
crystal
cube
culture
cup
cupboard
curious
current
curtain
curve
cushion
custom
cute
cycle
dad
damage
damp
dance
danger
daring
dash
daughter
dawn
day
deal
debate
debris
decade
december
decide
decline
decorate
decrease
deer
defense
define
defy
degree
delay
deliver
demand
demise
denial
dentist
deny
depart
depend
deposit
depth
deputy
derive
describe
desert
design
desk
despair
destroy
detail
detect
develop
device
devote
diagram
dial
diamond
diary
dice
diesel
diet
differ
digital
dignity
dilemma
dinner
dinosaur
direct
dirt
disagree
discover
disease
dish
dismiss
disorder
display
distance
divert
divide
divorce
dizzy
doctor
document
dog
doll
dolphin
domain
donate
donkey
donor
door
dose
double
dove
draft
dragon
drama
drastic
draw
dream
dress
drift
drill
drink
drip
drive
drop
drum
dry
duck
dumb
dune
during
dust
dutch
duty
dwarf
dynamic
eager
eagle
early
earn
earth
easily
east
easy
echo
ecology
economy
edge
edit
educate
effort
egg
eight
either
elbow
elder
electric
elegant
element
elephant
elevator
elite
else
embark
embody
embrace
emerge
emotion
employ
empower
empty
enable
enact
end
endless
endorse
enemy
energy
enforce
engage
engine
enhance
enjoy
enlist
enough
enrich
enroll
ensure
enter
entire
entry
envelope
episode
equal
equip
era
erase
erode
erosion
error
erupt
escape
essay
essence
estate
eternal
ethics
evidence
evil
evoke
evolve
exact
example
excess
exchange
excite
exclude
excuse
execute
exercise
exhaust
exhibit
exile
exist
exit
exotic
expand
expect
expire
explain
expose
express
extend
extra
eye
eyebrow
fabric
face
faculty
fade
faint
faith
fall
false
fame
family
famous
fan
fancy
fantasy
farm
fashion
fat
fatal
father
fatigue
fault
favorite
feature
february
federal
fee
feed
feel
female
fence
festival
fetch
fever
few
fiber
fiction
field
figure
file
film
filter
final
find
fine
finger
finish
fire
firm
first
fiscal
fish
fit
fitness
fix
flag
flame
flash
flat
flavor
flee
flight
flip
float
flock
floor
flower
fluid
flush
fly
foam
focus
fog
foil
fold
follow
food
foot
force
forest
forget
fork
fortune
forum
forward
fossil
foster
found
fox
fragile
frame
frequent
fresh
friend
fringe
frog
front
frost
frown
frozen
fruit
fuel
fun
funny
furnace
fury
future
gadget
gain
galaxy
gallery
game
gap
garage
garbage
garden
garlic
garment
gas
gasp
gate
gather
gauge
gaze
general
genius
genre
gentle
genuine
gesture
ghost
giant
gift
giggle
ginger
giraffe
girl
give
glad
glance
glare
glass
glide
glimpse
globe
gloom
glory
glove
glow
glue
goat
goddess
gold
good
goose
gorilla
gospel
gossip
govern
gown
grab
grace
grain
grant
grape
grass
gravity
great
green
grid
grief
grit
grocery
group
grow
grunt
guard
guess
guide
guilt
guitar
gun
gym
habit
hair
half
hammer
hamster
hand
happy
harbor
hard
harsh
harvest
hat
have
hawk
hazard
head
health
heart
heavy
hedgehog
height
hello
helmet
help
hen
hero
hidden
high
hill
hint
hip
hire
history
hobby
hockey
hold
hole
holiday
hollow
home
honey
hood
hope
horn
horror
horse
hospital
host
hotel
hour
hover
hub
huge
human
humble
humor
hundred
hungry
hunt
hurdle
hurry
hurt
husband
hybrid
ice
icon
idea
identify
idle
ignore
ill
illegal
illness
image
imitate
immense
immune
impact
impose
improve
impulse
inch
include
income
increase
index
indicate
indoor
industry
infant
inflict
inform
inhale
inherit
initial
inject
injury
inmate
inner
innocent
input
inquiry
insane
insect
inside
inspire
install
intact
interest
into
invest
invite
involve
iron
island
isolate
issue
item
ivory
jacket
jaguar
jar
jazz
jealous
jeans
jelly
jewel
job
join
joke
journey
joy
judge
juice
jump
jungle
junior
junk
just
kangaroo
keen
keep
ketchup
key
kick
kid
kidney
kind
kingdom
kiss
kit
kitchen
kite
kitten
kiwi
knee
knife
knock
know
lab
label
labor
ladder
lady
lake
lamp
language
laptop
large
later
latin
laugh
laundry
lava
law
lawn
lawsuit
layer
lazy
leader
leaf
learn
leave
lecture
left
leg
legal
legend
leisure
lemon
lend
length
lens
leopard
lesson
letter
level
liar
liberty
library
license
life
lift
light
like
limb
limit
link
lion
liquid
list
little
live
lizard
load
loan
lobster
local
lock
logic
lonely
long
loop
lottery
loud
lounge
love
loyal
lucky
luggage
lumber
lunar
lunch
luxury
lyrics
machine
mad
magic
magnet
maid
mail
main
major
make
mammal
man
manage
mandate
mango
mansion
manual
maple
marble
march
margin
marine
market
marriage
mask
mass
master
match
material
math
matrix
matter
maximum
maze
meadow
mean
measure
meat
mechanic
medal
media
melody
melt
member
memory
mention
menu
mercy
merge
merit
merry
mesh
message
metal
method
middle
midnight
milk
million
mimic
mind
minimum
minor
minute
miracle
mirror
misery
miss
mistake
mix
mixed
mixture
mobile
model
modify
mom
moment
monitor
monkey
monster
month
moon
moral
more
morning
mosquito
mother
motion
motor
mountain
mouse
move
movie
much
muffin
mule
multiply
muscle
museum
mushroom
music
must
mutual
myself
mystery
myth
naive
name
napkin
narrow
nasty
nation
nature
near
neck
need
negative
neglect
neither
nephew
nerve
nest
net
network
neutral
never
news
next
nice
night
noble
noise
nominee
noodle
normal
north
nose
notable
note
nothing
notice
novel
now
nuclear
number
nurse
nut
oak
obey
object
oblige
obscure
observe
obtain
obvious
occur
ocean
october
odor
off
offer
office
often
oil
okay
old
olive
olympic
omit
once
one
onion
online
only
open
opera
opinion
oppose
option
orange
orbit
orchard
order
ordinary
organ
orient
original
orphan
ostrich
other
outdoor
outer
output
outside
oval
oven
over
own
owner
oxygen
oyster
ozone
pact
paddle
page
pair
palace
palm
panda
panel
panic
panther
paper
parade
parent
park
parrot
party
pass
patch
path
patient
patrol
pattern
pause
pave
payment
peace
peanut
pear
peasant
pelican
pen
penalty
pencil
people
pepper
perfect
permit
person
pet
phone
photo
phrase
physical
piano
picnic
picture
piece
pig
pigeon
pill
pilot
pink
pioneer
pipe
pistol
pitch
pizza
place
planet
plastic
plate
play
please
pledge
pluck
plug
plunge
poem
poet
point
polar
pole
police
pond
pony
pool
popular
portion
position
possible
post
potato
pottery
poverty
powder
power
practice
praise
predict
prefer
prepare
present
pretty
prevent
price
pride
primary
print
priority
prison
private
prize
problem
process
produce
profit
program
project
promote
proof
property
prosper
protect
proud
provide
public
pudding
pull
pulp
pulse
pumpkin
punch
pupil
puppy
purchase
purity
purpose
purse
push
put
puzzle
pyramid
quality
quantum
quarter
question
quick
quit
quiz
quote
rabbit
raccoon
race
rack
radar
radio
rail
rain
raise
rally
ramp
ranch
random
range
rapid
rare
rate
rather
raven
raw
razor
ready
real
reason
rebel
rebuild
recall
receive
recipe
record
recycle
reduce
reflect
reform
refuse
region
regret
regular
reject
relax
release
relief
rely
remain
remember
remind
remove
render
renew
rent
reopen
repair
repeat
replace
report
require
rescue
resemble
resist
resource
response
result
retire
retreat
return
reunion
reveal
review
reward
rhythm
rib
ribbon
rice
rich
ride
ridge
rifle
right
rigid
ring
riot
ripple
risk
ritual
rival
river
road
roast
robot
robust
rocket
romance
roof
rookie
room
rose
rotate
rough
round
route
royal
rubber
rude
rug
rule
run
runway
rural
sad
saddle
sadness
safe
sail
salad
salmon
salon
salt
salute
same
sample
sand
satisfy
satoshi
sauce
sausage
save
say
scale
scan
scare
scatter
scene
scheme
school
science
scissors
scorpion
scout
scrap
screen
script
scrub
sea
search
season
seat
second
secret
section
security
seed
seek
segment
select
sell
seminar
senior
sense
sentence
series
service
session
settle
setup
seven
shadow
shaft
shallow
share
shed
shell
sheriff
shield
shift
shine
ship
shiver
shock
shoe
shoot
shop
short
shoulder
shove
shrimp
shrug
shuffle
shy
sibling
sick
side
siege
sight
sign
silent
silk
silly
silver
similar
simple
since
sing
siren
sister
situate
six
size
skate
sketch
ski
skill
skin
skirt
skull
slab
slam
sleep
slender
slice
slide
slight
slim
slogan
slot
slow
slush
small
smart
smile
smoke
smooth
snack
snake
snap
sniff
snow
soap
soccer
social
sock
soda
soft
solar
soldier
solid
solution
solve
someone
song
soon
sorry
sort
soul
sound
soup
source
south
space
spare
spatial
spawn
speak
special
speed
spell
spend
sphere
spice
spider
spike
spin
spirit
split
spoil
sponsor
spoon
sport
spot
spray
spread
spring
spy
square
squeeze
squirrel
stable
stadium
staff
stage
stairs
stamp
stand
start
state
stay
steak
steel
stem
step
stereo
stick
still
sting
stock
stomach
stone
stool
story
stove
strategy
street
strike
strong
struggle
student
stuff
stumble
style
subject
submit
subway
success
such
sudden
suffer
sugar
suggest
suit
summer
sun
sunny
sunset
super
supply
supreme
sure
surface
surge
surprise
surround
survey
suspect
sustain
swallow
swamp
swap
swarm
swear
sweet
swift
swim
swing
switch
sword
symbol
symptom
syrup
system
table
tackle
tag
tail
talent
talk
tank
tape
target
task
taste
tattoo
taxi
teach
team
tell
ten
tenant
tennis
tent
term
test
text
thank
that
theme
then
theory
there
they
thing
this
thought
three
thrive
throw
thumb
thunder
ticket
tide
tiger
tilt
timber
time
tiny
tip
tired
tissue
title
toast
tobacco
today
toddler
toe
together
toilet
token
tomato
tomorrow
tone
tongue
tonight
tool
tooth
top
topic
topple
torch
tornado
tortoise
toss
total
tourist
toward
tower
town
toy
track
trade
traffic
tragic
train
transfer
trap
trash
travel
tray
treat
tree
trend
trial
tribe
trick
trigger
trim
trip
trophy
trouble
truck
true
truly
trumpet
trust
truth
try
tube
tuition
tumble
tuna
tunnel
turkey
turn
turtle
twelve
twenty
twice
twin
twist
two
type
typical
ugly
umbrella
unable
unaware
uncle
uncover
under
undo
unfair
unfold
unhappy
uniform
unique
unit
universe
unknown
unlock
until
unusual
unveil
update
upgrade
uphold
upon
upper
upset
urban
urge
usage
use
used
useful
useless
usual
utility
vacant
vacuum
vague
valid
valley
valve
van
vanish
vapor
various
vast
vault
vehicle
velvet
vendor
venture
venue
verb
verify
version
very
vessel
veteran
viable
vibrant
vicious
victory
video
view
village
vintage
violin
virtual
virus
visa
visit
visual
vital
vivid
vocal
voice
void
volcano
volume
vote
voyage
wage
wagon
wait
walk
wall
walnut
want
warfare
warm
warrior
wash
wasp
waste
water
wave
way
wealth
weapon
wear
weasel
weather
web
wedding
weekend
weird
welcome
west
wet
whale
what
wheat
wheel
when
where
whip
whisper
wide
width
wife
wild
will
win
window
wine
wing
wink
winner
winter
wire
wisdom
wise
wish
witness
wolf
woman
wonder
wood
wool
word
work
world
worry
worth
wrap
wreck
wrestle
wrist
write
wrong
yard
year
yellow
you
young
youth
zebra
zero
zone
zoo`.split(`
`));var Cl=e=>e/2**32|0,Bl=e=>e>>>0;function di(e,t,a,n){let r=Cl(a),c=Bl(a);e.setUint32(t,n?c:r,n),e.setUint32(t+4,n?r:c,n)}function _n(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in e&&e.BYTES_PER_ELEMENT===1}var Wt=e=>e?`"${e}" `:"";function Be(e,t=""){if(typeof e!="number")throw new TypeError(Wt(t)+"expected number, got "+typeof e);if(!Number.isSafeInteger(e)||e<0)throw new RangeError(Wt(t)+"expected integer >= 0, got "+e);return e}function jn(e,t="outputLen"){if(Be(e,t),e>=2**29)throw new RangeError(Wt(t)+"expected fewer than 2^29 bytes");return e}function fi(e,t=""){if(typeof e!="boolean")throw new TypeError(Wt(t)+"expected boolean, got type="+typeof e);return e}function xe(e,t,a=""){if(_n(e)&&(t===void 0||e.length===t))return e;t!==void 0&&Be(t,"length");let n=_n(e),r=t!==void 0?` of length ${t}`:"",c=n?`length=${e.length}`:`type=${typeof e}`,o=Wt(a)+"expected Uint8Array"+r+", got "+c;throw n?new RangeError(o):new TypeError(o)}function Dn(e){if(typeof e!="function"||typeof e.create!="function")throw new TypeError("expected hash wrapped by utils.createHasher");if(Object.prototype.hasOwnProperty.call(e,"tupleMode")&&e.tupleMode)throw new TypeError("expected a byte-stream hash");if(Be(e.outputLen),Be(e.blockLen),e.outputLen<1||e.blockLen<1)throw new Error("hash blockLen / outputLen must be >= 1")}function yt(e,t=!0){if(t!==!0&&t!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof t);if(e.destroyed)throw new Error("hash was destroyed");if(t&&e.finished)throw new Error("digest() was already called")}function zn(e,t){xe(e,void 0,"output");let a=t.outputLen;if(!(e.length>=a))throw new RangeError('"output" expected length >= '+a)}function nt(...e){for(let t=0;t<e.length;t++)e[t].fill(0)}function wt(e){return new DataView(e.buffer,e.byteOffset,e.byteLength)}var hi=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",Al=Array.from({length:256},(e,t)=>t.toString(16).padStart(2,"0"));function Pn(e){if(xe(e),hi)return e.toHex();let t=[],a="";for(let n of e)t.push(Al[n]),t.length===4096&&(a+=t.join(""),t.length=0);return a+t.join("")}function ui(e){return e>=48&&e<=57?e-48:e>=65&&e<=70?e-55:e>=97&&e<=102?e-87:void 0}function nr(e){if(typeof e!="string")throw new TypeError("hex string expected, got "+typeof e);if(hi)try{return Uint8Array.fromHex(e)}catch(r){throw r instanceof SyntaxError?new RangeError(r.message):r}let t=e.length,a=t/2;if(t%2)throw new RangeError("hex string expected, got unpadded hex of length "+t);let n=new Uint8Array(a);for(let r=0,c=0;r<a;r++,c+=2){let o=ui(e.charCodeAt(c)),i=ui(e.charCodeAt(c+1));if(o===void 0||i===void 0){let l=e[c]+e[c+1];throw new RangeError('hex string expected, got non-hex character "'+l+'" at index '+c)}n[r]=o*16+i}return n}function kt(...e){let t=0;for(let n=0;n<e.length;n++){let r=e[n];xe(r),t+=r.length}let a=new Uint8Array(t);for(let n=0,r=0;n<e.length;n++){let c=e[n];a.set(c,r),r+=c.length}return a}function pi(e,t){try{return jn(e.outputLen),e.update(t).digest()}catch(a){throw e.destroy(),a}}function gi(e){let t;try{return t=new Uint8Array(jn(e.outputLen)),e.digestInto(t),t}catch(a){throw t&&nt(t),e.destroy(),a}}function en(e,t,a,n=!1){let r=Uint8Array.prototype,c=Object.getPrototypeOf,o=ArrayBuffer.isView,i=Object.prototype.hasOwnProperty,l=Object.getOwnPropertyDescriptor(c(r),Symbol.toStringTag).get;return Object.freeze(Object.assign((u,h)=>n&&h!==void 0||!o(u)||c(u)!==r||l.call(u)!=="Uint8Array"||i.call(u,"length")||i.call(u,"buffer")||i.call(u,"byteOffset")||i.call(u,"byteLength")||u.length>t?e(u,h):a(u,u.length),e))}function Ol(e,t,a){let n=t(void 0);return e.outputLen=n.outputLen,e.blockLen=n.blockLen,e.canXOF=n.canXOF,e.create=r=>t(r),a&&Object.assign(e,a),Object.freeze(e)}function tn(e,t){return Ol((n,r)=>{let c=e(r);try{return c.update(n).digest()}catch(o){throw c.destroy(),o}},e,t)}function mi(e=32){Be(e,"bytesLength");let t=typeof globalThis=="object"?globalThis.crypto:null;if(typeof t?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");if(e>65536)throw new RangeError(`"bytesLength" expected <= 65536, got ${e}`);return t.getRandomValues(new Uint8Array(e))}var ar=e=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,e])});var vt=class{constructor(t,a,n,r){L(this,"blockLen");L(this,"outputLen");L(this,"canXOF",!1);L(this,"padOffset");L(this,"isLE");L(this,"buffer");L(this,"view");L(this,"finished",!1);L(this,"length",0);L(this,"pos",0);L(this,"destroyed",!1);Be(t,"blockLen"),Be(a,"outputLen"),Be(n,"padOffset"),fi(r,"isLE"),this.blockLen=t,this.outputLen=a,this.padOffset=n,this.isLE=r,this.buffer=new Uint8Array(t),this.view=wt(this.buffer)}update(t){yt(this),xe(t);let{view:a,buffer:n,blockLen:r}=this,c=t.length,o=!1;for(let i=0;i<c;){let l=Math.min(r-this.pos,c-i);if(l===r){if(c-i<2*r&&t.byteLength-i>=r){n.set(c===r?t:t.subarray(i,i+r)),this.process(a,0),n.fill(0),i+=r,o=!0;continue}let d=wt(t);for(;r<=c-i;i+=r)this.process(d,i);o=!0;continue}n.set(i===0&&l===c?t:t.subarray(i,i+l),this.pos),this.pos+=l,i+=l,this.pos===r&&(this.process(a,0),this.pos=0,o=!0)}return this.length+=t.length,o&&this.roundClean(),this}digestInto(t){yt(this),zn(t,this),this.finished=!0;let{buffer:a,view:n,blockLen:r,isLE:c}=this,{pos:o}=this;a[o++]=128,a.fill(0,o),this.padOffset>r-o&&(this.process(n,0),a.fill(0)),di(n,r-8,this.length*8,c),this.process(n,0),this.roundClean();let i=this.outputLen,l=i/4,d=this.get();if(i%4||l>d.length)throw new Error("invalid outputLen");for(let u=0,h=0;u<l;u++,h+=4){let s=d[u];c?(t[h]=s,t[h+1]=s>>>8,t[h+2]=s>>>16,t[h+3]=s>>>24):(t[h]=s>>>24,t[h+1]=s>>>16,t[h+2]=s>>>8,t[h+3]=s)}}digest(){let{buffer:t,outputLen:a}=this;this.digestInto(t);let n=t.slice(0,a);return this.destroy(),n}_cloneIntoMeta(t){let{buffer:a,length:n,finished:r,destroyed:c,pos:o}=this;return t.destroyed=c,t.finished=r,t.length=n,t.pos=o,o&&t.buffer.set(a),t}clone(){return this._cloneInto()}};function rr(e,t,a){let n=0;for(let r=2,c=0;c<e.length;r++){let o=2;for(;r%o;)o++;if(o===r){let i=t(r)%1*4294967296|0;e[c++]=i,n=(n<<5)-n+i|0}}if(n!==a)throw new Error("invalid SHA2 constants");return e}var or=rr(new Uint32Array(8),Math.sqrt,-1516613119);var ir=Uint32Array.from([1779033703,4089235720,3144134277,2227873595,1013904242,4271175723,2773480762,1595750129,1359893119,2917565137,2600822924,725511199,528734635,4215389547,1541459225,327033209]);var bi=rr(new Int32Array(64),Math.cbrt,-366505483),Kn=new Int32Array(new ArrayBuffer(64)),sr=!1;function ki(e,t,a){e[t]=a>>>24,e[t+1]=a>>>16,e[t+2]=a>>>8,e[t+3]=a}var Il=new Int32Array(8);function vi(e,t){let a=e[0],n=e[1],r=e[2],c=e[3],o=e[4],i=e[5],l=e[6],d=e[7],u=0,h=0;for(let s=0;s<64;s+=2){let f=s&15,E=t[f];if(s>=16){let N=t[f+1&15],R=t[f+14&15];E=(E+((N>>>7|N<<25)^(N>>>18|N<<14)^N>>>3)|0)+(t[f+9&15]+((R>>>17|R<<15)^(R>>>19|R<<13)^R>>>10)|0)|0,t[f]=E}u=((d+bi[s]|0)+E|0)+(l^o&(i^l))|0,u=u+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))|0,h=((a>>>2|a<<30)^(a>>>13|a<<19)^(a>>>22|a<<10))+(a&n^r&(a^n))|0,d=l,l=i,i=o,o=c+u|0,c=r,r=n,n=a,a=u+h|0;let w=s+1&15,T=t[w];if(s>=16){let N=t[w+1&15],R=t[w+14&15];T=(T+((N>>>7|N<<25)^(N>>>18|N<<14)^N>>>3)|0)+(t[w+9&15]+((R>>>17|R<<15)^(R>>>19|R<<13)^R>>>10)|0)|0,t[w]=T}u=((d+bi[s+1]|0)+T|0)+(l^o&(i^l))|0,u=u+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))|0,h=((a>>>2|a<<30)^(a>>>13|a<<19)^(a>>>22|a<<10))+(a&n^r&(a^n))|0,d=l,l=i,i=o,o=c+u|0,c=r,r=n,n=a,a=u+h|0}e[0]=a+e[0]|0,e[1]=n+e[1]|0,e[2]=r+e[2]|0,e[3]=c+e[3]|0,e[4]=o+e[4]|0,e[5]=i+e[5]|0,e[6]=l+e[6]|0,e[7]=d+e[7]|0}function Nl(e,t,a,n,r,c){c.set(a);for(let i=0;;i+=64){let l=Math.min(64,Math.max(0,t-i)),d=0;for(;d+4<=l;d+=4){let f=i+d;r[d>>>2]=e[f]<<24|e[f+1]<<16|e[f+2]<<8|e[f+3]}for(let f=d>>>2;f<16;f++)r[f]=0;let u=0,h=24;for(;d<l;d++,h-=8)u|=e[i+d]<<h;t>=i&&l<64&&(r[d>>>2]=u|128<<h);let s=t-i<56;if(s&&(r[15]=t*8),vi(c,r),s)break}let o=new Uint8Array(n);for(let i=0;i<n;i+=4)ki(o,i,c[i>>>2]);return o}function Hl(e,t,a,n){let r=!sr,c=r?Kn:new Int32Array(16),o=r?Il:new Int32Array(8);r&&(sr=!0);try{return Nl(e,t,a,n,c,o)}finally{for(let i=0;i<16;i++)c[i]=0;for(let i=0;i<8;i++)o[i]=0;r&&(sr=!1)}}function Ll(e,t){let a=e.outputLen;return en(e,119,(n,r)=>Hl(n,r,t,a))}var lr=class extends vt{constructor(a,n){super(64,a,8,!1);L(this,"S");let r=new Int32Array(8);r.set(n),this.S=r}get(){return this.S}_cloneInto(a){return(a||(a=new this.constructor)).S.set(this.S),this._cloneIntoMeta(a)}process(a,n){for(let r=0;r<16;r++,n+=4)Kn[r]=a.getInt32(n,!1);vi(this.S,Kn)}roundClean(){for(let a=0;a<16;a++)Kn[a]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let a=0;a<8;a++)this.S[a]=0}},dr=class extends lr{constructor(){super(32,or)}};var yi=(()=>{let e=new Uint32Array(160),t=BigInt,a=t(2),n=t(3),r=t(2**32);for(let c=2,o=0;o<160;c++){let i=2;for(;c%i;)i++;if(i<c)continue;let l=t(c)<<t(192),d=t(Math.ceil(Math.cbrt(c)*2**40))<<t(24),u;do u=d,d=(a*u+l/(u*u))/n;while(d<u);e[o++]=Number(u/r),e[o++]=Number(u%r)}return e})(),qn=new Uint32Array(16),Fn=new Uint32Array(16),Ml=new Int32Array(16),cr=!1;function xi(e,t,a){let n=e[0]|0,r=e[1]|0,c=e[2]|0,o=e[3]|0,i=e[4]|0,l=e[5]|0,d=e[6]|0,u=e[7]|0,h=e[8]|0,s=e[9]|0,f=e[10]|0,E=e[11]|0,w=e[12]|0,T=e[13]|0,N=e[14]|0,R=e[15]|0;for(let ne=0;ne<80;ne++){let Q=ne&15;if(ne>=16){let te=t[Q+1&15],q=a[Q+1&15],X=t[Q+14&15],Z=a[Q+14&15],ce=te>>>1^q<<31^te>>>8^q<<24^te>>>7,ie=te<<31^q>>>1^te<<24^q>>>8^te<<25^q>>>7,I=X>>>19^Z<<13^X<<3^Z>>>29^X>>>6,m=X<<13^Z>>>19^X>>>29^Z<<3^X<<26^Z>>>6,g=a[Q+9&15]+a[Q]+(ie>>>0)+(m>>>0);t[Q]=t[Q+9&15]+t[Q]+ce+I+(g/2**32|0),a[Q]=g}let le=h>>>14^s<<18^h>>>18^s<<14^h<<23^s>>>9,A=h<<18^s>>>14^h<<14^s>>>18^h>>>9^s<<23,_=(R>>>0)+yi[2*ne+1]+a[Q]+((T^s&(E^T))>>>0)+(A>>>0),k=N+yi[2*ne]+t[Q]+(w^h&(f^w))+le,O=n>>>28^r<<4^n<<30^r>>>2^n<<25^r>>>7,S=n<<4^r>>>28^n>>>2^r<<30^n>>>7^r<<25,F=n&c^i&(n^c),W=r&o^l&(r^o);N=w,R=T,w=f,T=E,f=h,E=s;let U=(u>>>0)+_;h=d+k+(U/2**32|0)|0,s=U|0,d=i,u=l,i=c,l=o,c=n,o=r;let J=_+(S>>>0)+(W>>>0);n=k+O+F+(J/2**32|0)|0,r=J|0}let G=(e[1]>>>0)+(r>>>0);e[0]+=n+(G/2**32|0),e[1]=G,G=(e[3]>>>0)+(o>>>0),e[2]+=c+(G/2**32|0),e[3]=G,G=(e[5]>>>0)+(l>>>0),e[4]+=i+(G/2**32|0),e[5]=G,G=(e[7]>>>0)+(u>>>0),e[6]+=d+(G/2**32|0),e[7]=G,G=(e[9]>>>0)+(s>>>0),e[8]+=h+(G/2**32|0),e[9]=G,G=(e[11]>>>0)+(E>>>0),e[10]+=f+(G/2**32|0),e[11]=G,G=(e[13]>>>0)+(T>>>0),e[12]+=w+(G/2**32|0),e[13]=G,G=(e[15]>>>0)+(R>>>0),e[14]+=N+(G/2**32|0),e[15]=G}function wi(e,t,a){if(a+4<=t)return e[a]<<24|e[a+1]<<16|e[a+2]<<8|e[a+3];let n=0;for(let r=0;r<4&&a+r<=t;r++)n|=(a+r<t?e[a+r]:128)<<24-8*r;return n}function Sl(e,t,a,n,r,c,o){r.set(a);let i=t<112?128:256;for(let d=0;d<i;d+=128){for(let u=0;u<16;u++)c[u]=wi(e,t,d+u*8),o[u]=wi(e,t,d+u*8+4);d+128===i&&(o[15]=t*8),xi(r,c,o)}let l=new Uint8Array(n);for(let d=0;d<n;d+=4)ki(l,d,r[d>>>2]);return l}function Rl(e,t,a,n){let r=!cr,c=r?Ml:new Int32Array(16),o=r?qn:new Uint32Array(16),i=r?Fn:new Uint32Array(16);r&&(cr=!0);try{return Sl(e,t,a,n,c,o,i)}finally{nt(c,o,i),r&&(cr=!1)}}function _l(e,t){let a=e.outputLen;return en(e,239,(n,r)=>Rl(n,r,t,a))}var ur=class extends vt{constructor(a,n){super(128,a,16,!1);L(this,"S");this.S=new Int32Array(n)}get(){return this.S}_cloneInto(a){return(a||(a=new this.constructor)).S.set(this.S),this._cloneIntoMeta(a)}process(a,n){for(let r=0;r<16;r++,n+=8)qn[r]=a.getUint32(n),Fn[r]=a.getUint32(n+4);xi(this.S,qn,Fn)}roundClean(){nt(qn,Fn)}destroy(){this.destroyed=!0,nt(this.buffer,this.S)}},fr=class extends ur{constructor(){super(64,ir)}};var nn=Ll(tn(()=>new dr,ar(1)),or);var hr=_l(tn(()=>new fr,ar(3)),ir);function Vn(e,t,a=()=>{}){if(!Array.isArray(e))throw new TypeError(`"${t}" expected array, got type=${typeof e}`);for(let n=0;n<e.length;n++)a(e[n],`${t}[${n}]`);return e}var ye=(e,t,a)=>xe(e,t,a),ot=Be;function Ci(e,t=""){if(typeof e!="string"){let a=t&&`"${t}" `;throw new TypeError(a+"expected string, got type="+typeof e)}return e}function at(e,t="object"){if(e===null||typeof e!="object"||Array.isArray(e)||ArrayBuffer.isView(e)||Object.prototype.toString.call(e)!=="[object Object]")throw new TypeError(t==="object"?"expected valid options object":`"${t}" expected object, got type=${typeof e}`);return e}var Ti=(e,t)=>Object.prototype.hasOwnProperty.call(e,t);function pe(e,t){let a=e;if(Ti(a,t))return e[t];if(t in a){for(let n=Object.getPrototypeOf(a);n!==null;n=Object.getPrototypeOf(n))if(Ti(n,t)){if(n===Object.prototype)return;throw new TypeError(`param "${String(t)}" is invalid: expected own property`)}}}function xt(e,t){if(typeof e!="function")throw new TypeError(`"${t}" is invalid: expected function, got ${typeof e}`);return e}var pr=Pn,$e=(...e)=>kt(...e),Gn=e=>nr(e),Mt=_n,Yn=e=>mi(e),Un=BigInt(0),Ei=BigInt(1),jl=e=>e?`"${e}" `:"";function Ae(e,t=""){if(typeof e!="boolean")throw new TypeError(jl(t)+"expected boolean, got type="+typeof e);return e}function $n(e){if(typeof e=="bigint"){if(!rt(e))throw new RangeError("positive bigint expected, got "+e)}else ot(e);return e}function an(e,t=""){if(typeof e!="number"){let a=t&&`"${t}" `;throw new TypeError(a+"expected number, got type="+typeof e)}if(!Number.isSafeInteger(e)){let a=t&&`"${t}" `;throw new RangeError(a+"expected safe integer, got "+e)}}function rn(e){let t=$n(e).toString(16);return t.length&1?"0"+t:t}function Bi(e){if(typeof e!="string")throw new TypeError("hex string expected, got "+typeof e);return e===""?Un:BigInt("0x"+e)}function ze(e){return Bi(Pn(e))}function gr(e){return Bi(Pn(Dl(xe(e)).reverse()))}function Zn(e,t){if(Be(t),t===0)throw new Error("zero output length is invalid");e=$n(e);let a=t*2,n=e.toString(16);if(n.length>a)throw new RangeError("number is too large");return nr(n.padStart(a,"0"))}function mr(e,t){return Zn(e,t).reverse()}function Dl(e){return Uint8Array.from(ye(e))}function rt(e){return typeof e=="bigint"&&Un<=e}function br(e,t,a){return rt(e)&&rt(t)&&rt(a)&&t<=e&&e<a}function yr(e,t,a,n){if(!br(t,a,n))throw new RangeError("expected valid "+e+": "+a+" <= n < "+n+", got "+t)}function St(e){if(e<Un)throw new Error("expected non-negative bigint, got "+e);return e===Un?0:e.toString(2).length}var on=e=>(ot(e,"n"),(Ei<<BigInt(e))-Ei);function Ai(e,t,a){if(Be(e,"hashLen"),Be(t,"qByteLen"),typeof a!="function")throw new TypeError("hmacFn must be a function");let n=T=>new Uint8Array(T),r=Uint8Array.of(),c=Uint8Array.of(0),o=Uint8Array.of(1),i=1e3,l=n(e),d=n(e),u=0,h=()=>{l.fill(1),d.fill(0),u=0},s=(...T)=>a(d,$e(l,...T)),f=(T=r)=>{d=s(c,T),l=s(),T.length!==0&&(d=s(o,T),l=s())},E=()=>{if(u++>=i)throw new Error("drbg: tried max amount of iterations");let T=0,N=[];for(;T<t;){l=s();let R=l.slice();N.push(R),T+=l.length}return $e(...N)};return(T,N)=>{h(),f(T);let R;for(;(R=N(E()))===void 0;)f();return h(),R}}function _e(e,t={},a={},n="object"){at(e,n),at(t,"fields"),at(a,"optFields");function r(o,i,l){let d=n==="object"?`param "${String(o)}"`:`"${n}.${String(o)}"`,u;if(!l&&i==="function")u=e[o];else try{u=pe(e,o)}catch{throw new TypeError(`${d} is invalid: expected own property`)}if(l&&u===void 0)return;let h=typeof u;if(h!==i||u===null)throw new TypeError(`${d} is invalid: expected ${i}, got ${h}`)}let c=(o,i)=>Object.entries(o).forEach(([l,d])=>r(l,d,i));c(t,!1),c(a,!0)}var we=BigInt(0),ue=BigInt(1),it=BigInt(2),Hi=BigInt(3),wr=BigInt(4),Li=BigInt(5),zl=BigInt(7),Mi=BigInt(8),Pl=BigInt(9),Kl=BigInt(15),Si=BigInt(16),ql=BigInt("0x10000000000000000");function He(e,t){if(t<=we)throw new Error("mod: expected positive modulus, got "+t);let a=e%t;return a>=we?a:t+a}function Ri(e,t,a){if(a<=ue)throw new Error("pow: expected modulus > 1, got "+a);if(typeof t!="bigint")throw new TypeError("invalid exponent: expected bigint, got "+typeof t);if(t<we)throw new Error("invalid exponent, negatives unsupported");if(t===we)return ue;if(t===ue)return e;let n=e%a;if(n<we&&(n+=a),t<ql){let i=ue;for(;t>we;)t&ue&&(i=i*n%a),n=n*n%a,t>>=ue;return i}let r=[];for(;t>we;)r.push(Number(t&Kl)),t>>=wr;let c=new Array(16);c[0]=ue,c[1]=n;for(let i=2;i<16;i++)c[i]=c[i-1]*n%a;let o=c[r[r.length-1]];for(let i=r.length-2;i>=0;i--){o=o*o%a,o=o*o%a,o=o*o%a,o=o*o%a;let l=r[i];l!==0&&(o=o*c[l]%a)}return o}function Le(e,t,a){if(a<=ue)throw new Error("pow2: expected modulus > 1, got "+a);if(t<we)throw new Error("pow2: expected non-negative exponent, got "+t);let n=e;for(;t-- >we;)n*=n,n%=a;return n}function Oi(e,t){if(e===we)throw new Error("invert: expected non-zero number");if(t<=ue)throw new Error("invert: expected modulus > 1, got "+t);let a=He(e,t),n=t,r=we,c=ue;for(;a!==we;){let i=n/a,l=n-a*i,d=r-c*i;n=a,a=l,r=c,c=d}if(n!==ue)throw new Error("invert: does not exist");return He(r,t)}function _i(e,t){if(t<=ue)throw new Error("invertCt: expected prime modulus > 1, got "+t);let a=He(e,t);if(a===we)throw new Error("invertCt: expected non-zero number");let n=Ri(a,t-it,t);if(He(a*n,t)!==ue)throw new Error("invertCt: does not exist");return n}function kr(e,t,a){let n=e;if(!n.eql(n.sqr(t),a))throw new Error("Cannot find square root")}function vr(e,t){if((e&ue)===we)throw new Error(t+": expected odd modulus, got "+e)}function ji(e,t){let a=e,n=(a.ORDER+ue)/wr,r=a.pow(t,n);return kr(a,r,t),r}function Fl(e,t){let a=e,n=(a.ORDER-Li)/Mi,r=a.mul(t,it),c=a.pow(r,n),o=a.mul(t,c),i=a.mul(a.mul(o,it),c),l=a.mul(o,a.sub(i,a.ONE));return kr(a,l,t),l}function Ul(e){let t=_t(e),a=Di(e),n=a(t,t.neg(t.ONE)),r=a(t,n),c=a(t,t.neg(n)),o=(e+zl)/Si;return((i,l)=>{let d=i,u=d.pow(l,o),h=d.mul(u,n),s=d.mul(u,r),f=d.mul(u,c),E=d.eql(d.sqr(h),l),w=d.eql(d.sqr(s),l);u=d.cmov(u,h,E),h=d.cmov(f,s,w);let T=d.eql(d.sqr(h),l),N=d.cmov(u,h,T);return kr(d,N,l),N})}function Di(e){if(e<Hi)throw new Error("sqrt is not defined for small field");vr(e,"tonelliShanks");let t=e-ue,a=0;for(;t%it===we;)t/=it,a++;let n=it,r=_t(e);for(;Ii(r,n)===1;)if(n++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(a===1)return ji;let c=r.pow(n,t),o=(t+ue)/it;return function(l,d){let u=l;if(u.is0(d))return d;if(Ii(u,d)!==1)throw new Error("Cannot find square root");let h=a,s=u.mul(u.ONE,c),f=u.pow(d,t),E=u.pow(d,o);for(;!u.eql(f,u.ONE);){if(u.is0(f))throw new Error("Cannot find square root: probably non-prime P");let w=1,T=u.sqr(f);for(;!u.eql(T,u.ONE);)if(w++,T=u.sqr(T),w===h)throw new Error("Cannot find square root");let N=ue<<BigInt(h-w-1),R=u.pow(s,N);h=w,s=u.sqr(R),f=u.mul(f,s),E=u.mul(E,R)}return E}}function Vl(e){return vr(e,"Fp.sqrt"),e%wr===Hi?ji:e%Mi===Li?Fl:e%Si===Pl?Ul(e):Di(e)}var Gl=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function Rt(e){if(at(e,"field"),typeof e.ORDER!="bigint")throw new TypeError('param "ORDER" is invalid: expected bigint, got '+typeof e.ORDER);an(e.BYTES,"BYTES"),an(e.BITS,"BITS");for(let t of Gl)xt(e[t],"field."+t);if(e.BYTES<1||e.BITS<1)throw new Error("invalid field: expected BYTES/BITS > 0");if(e.ORDER<=ue)throw new Error("invalid field: expected ORDER > 1, got "+e.ORDER);return e}function xr(e,t,a=!1){Rt(e),Vn(t,"nums"),Ae(a,"passZero");let n=e,r=new Array(t.length).fill(a?n.ZERO:void 0),c=t.reduce((i,l,d)=>n.is0(l)?i:(r[d]=i,n.mul(i,l)),n.ONE),o=n.inv(c);return t.reduceRight((i,l,d)=>n.is0(l)?i:(r[d]=n.mul(i,r[d]),n.mul(i,l)),o),r}function Ii(e,t){Rt(e);let a=e;vr(a.ORDER,"FpLegendre");let n=(a.ORDER-ue)/it,r=a.pow(t,n),c=a.eql(r,a.ONE),o=a.eql(r,a.ZERO),i=a.eql(r,a.neg(a.ONE));if(!c&&!o&&!i)throw new Error("invalid Legendre symbol result");return c?1:o?0:-1}function Yl(e,t){if(t!==void 0&&ot(t),e<=we)throw new Error("invalid n length: expected positive n, got "+e);if(t!==void 0&&t<1)throw new Error("invalid n length: expected positive bit length, got "+t);let a=St(e);if(t!==void 0&&t<a)throw new Error(`invalid n length: expected nBitLength (${t}) >= bitLen(n) (${a})`);let n=t!==void 0?t:a,r=Math.ceil(n/8);return{nBitLength:n,nByteLength:r}}var Ni=new WeakMap,Jn=class{constructor(t,a={}){L(this,"ORDER");L(this,"BITS");L(this,"BYTES");L(this,"isLE");L(this,"ZERO",we);L(this,"ONE",ue);L(this,"_lengths");L(this,"_mod");if(t<=ue)throw new Error("invalid field: expected ORDER > 1, got "+t);let n;this.isLE=!1,_e(a,{},{BITS:"number",sqrt:"function",isLE:"boolean",allowedLengths:"object",modFromBytes:"boolean"});let r=pe(a,"BITS"),c=pe(a,"sqrt"),o=pe(a,"isLE"),i=pe(a,"allowedLengths"),l=pe(a,"modFromBytes");typeof r=="number"&&(n=r),typeof c=="function"&&Object.defineProperty(this,"sqrt",{value:c,enumerable:!0}),typeof o=="boolean"&&(this.isLE=o),i&&(this._lengths=Object.freeze(i.slice())),typeof l=="boolean"&&(this._mod=l);let{nBitLength:d,nByteLength:u}=Yl(t,n);if(u>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=t,this.BITS=d,this.BYTES=u,Object.freeze(this)}create(t){return He(t,this.ORDER)}isValid(t){if(typeof t!="bigint")throw new TypeError("invalid field element: expected bigint, got "+typeof t);return we<=t&&t<this.ORDER}is0(t){return t===we}isValidNot0(t){return!this.is0(t)&&this.isValid(t)}isOdd(t){return(t&ue)===ue}neg(t){return He(-t,this.ORDER)}eql(t,a){return t===a}sqr(t){return He(t*t,this.ORDER)}add(t,a){return He(t+a,this.ORDER)}sub(t,a){return He(t-a,this.ORDER)}mul(t,a){return He(t*a,this.ORDER)}pow(t,a){return Ri(t,a,this.ORDER)}div(t,a){return He(t*Oi(a,this.ORDER),this.ORDER)}sqrN(t){return t*t}addN(t,a){return t+a}subN(t,a){return t-a}mulN(t,a){return t*a}inv(t){return Oi(t,this.ORDER)}sqrt(t){let a=Ni.get(this);return a||Ni.set(this,a=Vl(this.ORDER)),a(this,t)}toBytes(t){return this.isLE?mr(t,this.BYTES):Zn(t,this.BYTES)}fromBytes(t,a=!1){ye(t),Ae(a,"skipValidation");let{_lengths:n,BYTES:r,isLE:c,ORDER:o,_mod:i}=this;if(n){if(t.length<1||!n.includes(t.length)||t.length>r)throw new Error("Field.fromBytes: expected "+n+" bytes, got "+t.length);let d=new Uint8Array(r);d.set(t,c?0:d.length-t.length),t=d}if(t.length!==r)throw new Error("Field.fromBytes: expected "+r+" bytes, got "+t.length);let l=c?gr(t):ze(t);if(i&&(l=He(l,o)),!a&&!this.isValid(l))throw new Error("invalid field element: outside of range 0..ORDER");return l}invertBatch(t){return xr(this,t,!0)}cmov(t,a,n){return Ae(n,"condition"),n?a:t}};function _t(e,t={}){return Object.freeze(Jn.prototype),new Jn(e,t)}function zi(e){if(typeof e!="bigint")throw new Error("field order must be bigint");if(e<=ue)throw new Error("field order must be greater than 1");let t=St(e-ue);return Math.ceil(t/8)}function Xn(e){let t=zi(e);return t+Math.ceil(t/2)}function Qn(e,t,a=!1){ye(e),Ae(a,"isLE");let n=e.length,r=zi(t),c=Math.max(Xn(t),16);if(n<c||n>1024)throw new Error("expected "+c+"-1024 bytes of input, got "+n);let o=a?gr(e):ze(e),i=He(o,t-ue)+ue;return a?mr(i,r):Zn(i,r)}var Cr=BigInt(0),sn=BigInt(1),$l=BigInt(4),Tr=16,Pi=128,Zl=5,Ki=2**31;function jt(e){let t=e;if(typeof t!="function")throw new TypeError('"Point" expected constructor, got type='+typeof e);xt(t.fromAffine,"Point.fromAffine"),xt(t.fromBytes,"Point.fromBytes"),xt(t.fromHex,"Point.fromHex"),at(t.BASE,"Point.BASE"),at(t.ZERO,"Point.ZERO"),Rt(t.Fp),Rt(t.Fn)}function Fi(e,t){jt(e),Ui(t,e);let a=xr(e.Fp,t.map(n=>n.Z));return t.map((n,r)=>e.fromAffine(n.toAffine(a[r])))}function Jl(e,t,a=1){if(ot(e,"windowSize"),e<a||e>t)throw new RangeError("invalid window size, expected ["+a+".."+t+"], got W="+e)}function Xl(e,t){let a=e*(4*t+128);if(a>Ki)throw new RangeError("invalid window size: table would need ~"+Math.ceil(a/2**20)+" MiB, max "+Ki/2**20+" MiB")}function Br(e,t){if(e!==void 0){xt(e,"randomBytes");try{let a=e(t);if(!Mt(a)||a.length!==t)return}catch{return}return e}}function Ui(e,t){Vn(e,"points"),e.forEach((a,n)=>{if(!(a instanceof t))throw new Error("invalid point at index "+n)})}function Ql(e,t,a){if(!Array.isArray(e))throw new Error("array of scalars expected");e.forEach((n,r)=>{if(!(a===void 0?t.isValid(n):rt(n)&&n<a))throw new Error("invalid scalar at index "+r)})}var Vi=new WeakMap;function Er(e){return Vi.get(e)||1}function Wl(e,t){let a=e.double(),n=[e];for(let r=1;r<t;r++)n.push(n[r-1].add(a));return n}function ed(e,t){let a=2**t,n=a/2,r=BigInt(a-1),c=[];for(;e>Cr;){let o=0;e&sn&&(o=Number(e&r),o>=n&&(o-=a),e-=BigInt(o)),c.push(o),e>>=sn}return c}function td(e,t,a){let n=2**t,r=n/2,c=BigInt(n-1),o=BigInt(t),i=[];for(let l=0;l<a;l++){let d=Number(e&c);e>>=o,d>r&&(d-=n,e+=sn),i.push(d)}if(e!==Cr)throw new Error("invalid wnaf");return i}function nd(e,t,a){let n=0;for(let c of a)n=Math.max(n,c.length);let r=e;for(let c=n-1;c>=0;c--){c!==n-1&&(r=r.double());for(let o=0;o<a.length;o++){let i=a[o][c];if(i){let l=t[o][Math.abs(i)-1>>1];r=r.add(i<0?l.negate():l)}}}return r}var Wn=class{constructor(t,a){L(this,"Point");L(this,"BASE");L(this,"ZERO");L(this,"randomBytes");L(this,"wnafPrecomputes",new WeakMap);L(this,"baseCanBeBlinded");L(this,"bits");jt(t),this.randomBytes=Br(a,Tr),this.Point=t,this.BASE=t.BASE,this.ZERO=t.ZERO,this.bits=t.Fn.BITS}buildWnafTable(t,a,n){let r=Math.ceil(n/a)+1,c=2**(a-1),o=[],i=t;for(let l=0;l<r;l++){let d=i;for(let u=0;u<c;u++)o.push(d),d=d.add(i);i=o[o.length-1].double()}return{W:a,bits:n,windows:r,comp:o}}wnafCachedCT(t,a){let{W:n,windows:r,comp:c}=t,o=2**(n-1),i=td(a,n,r),l=this.ZERO,d=this.BASE;for(let u=0;u<r;u++){let h=i[u],s=u*o,f=Math.abs(h)-1,E=c[s];for(let T=1;T<o;T++)E=T===f?c[s+T]:E;let w=E.negate();h===0?d=d.add(c[s]):l=l.add(h<0?w:E)}return{p:l,f:d}}getWnafPrecomputes(t,a,n,r){let c=this.wnafPrecomputes.get(a),o=c?.find(i=>i.W===t&&i.bits===n);return o||(o=this.buildWnafTable(a,t,n),typeof r=="function"&&(o={...o,comp:r(o.comp)}),c||(c=[],this.wnafPrecomputes.set(a,c)),c.push(o)),o}assertPoint(t){if(!(t instanceof this.Point))throw new TypeError('"point" expected Point instance, got type='+typeof t)}validateMulInput(t,a){if(this.assertPoint(t),!br(a,sn,this.Point.Fn.ORDER))throw new Error("invalid scalar")}runCT(t,a,n,r){let c=Er(t);return c===1?this.fixedWindowCT(t,a,n):this.wnafCachedCT(this.getWnafPrecomputes(c,t,n,r),a)}mulCT(t,a,n){return this.validateMulInput(t,a),this.runCT(t,a,this.bits,n)}mulCTBlinded(t,a,n){if(this.validateMulInput(t,a),this.randomBytes===void 0)throw new Error("randomBytes is required for scalar blinding");let r=this.Point.Fn.BITS+Pi,c=this.randomBytes(Tr);if(!Mt(c)||c.length!==Tr)throw new Error("randomBytes returned invalid byte array");c[0]=c[0]&63|128;let o=a+ze(c)*this.Point.Fn.ORDER;return this.runCT(t,o,r,n)}fixedWindowCT(t,a,n){let r=Zl,c=1<<r,o=on(r),i=new Array(c);i[0]=this.ZERO;for(let u=1;u<c;u++)i[u]=i[u-1].add(t);let l=Math.ceil(n/r),d=this.ZERO;for(let u=l-1;u>=0;u--){if(u!==l-1)for(let f=0;f<r;f++)d=d.double();let h=Number(a>>BigInt(u*r)&o),s=i[0];for(let f=1;f<c;f++)s=f===h?i[f]:s;d=d.add(s)}return{p:d,f:d}}shouldBlind(t,a){return this.randomBytes===void 0?!1:a===sn?!0:t!==this.BASE?!1:(this.baseCanBeBlinded===void 0&&(this.baseCanBeBlinded=this.mulUnsafe(this.BASE,this.Point.Fn.ORDER).is0()),this.baseCanBeBlinded)}mulSecret(t,a,n,r){return this.shouldBlind(t,n)?this.mulCTBlinded(t,a,r):this.mulCT(t,a,r)}mulUnsafe(t,a,n){if(this.assertPoint(t),!rt(a))throw new Error("invalid scalar");let r=Er(t);if(r===1||a>=this.Point.Fn.ORDER)return ea(this.Point,[t],[a],!0);let c=this.getWnafPrecomputes(r,t,this.bits,n);return this.wnafCachedCT(c,a).p}setWindowSize(t,a){this.assertPoint(t),Jl(a,this.bits);let n=Math.ceil((this.bits+Pi)/a)+1;Xl(n*2**(a-1),this.Point.Fp.BYTES),Vi.set(t,a),this.wnafPrecomputes.delete(t)}hasWindowSize(t){return Er(t)!==1}};function ea(e,t,a,n=!1){if(jt(e),Ui(t,e),Ae(n,"allowOversized"),Ql(a,e.Fn,n?e.Fn.ORDER**$l:void 0),t.length!==a.length)throw new Error("arrays of points and scalars must have equal length");let r=t.map(o=>Wl(o,4)),c=a.map(o=>ed(o,4));return nd(e.ZERO,r,c)}function qi(e,t,a){if(t){if(t.ORDER!==e)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return Rt(t),t}else return _t(e,{isLE:a})}function Gi(e,t,a={},n){if(e!=="weierstrass"&&e!=="edwards")throw new Error('expected curve type "weierstrass" or "edwards"');if(n===void 0&&(n=e==="edwards"),!t||typeof t!="object")throw new Error(`expected valid ${e} CURVE object`);_e(a);let r=e==="weierstrass"?"b":"d",c={};for(let l of["p","n","h","Gx","Gy","a",r]){let d=pe(t,l);d!==void 0&&(c[l]=d)}for(let l of["p","n","h"]){let d=c[l];if(!(rt(d)&&d!==Cr))throw new Error(`CURVE.${l} must be positive bigint`)}let o=qi(c.p,pe(a,"Fp"),n),i=qi(c.n,pe(a,"Fn"),n);for(let l of["Gx","Gy","a",r])if(!o.isValid(c[l]))throw new Error(`CURVE.${l} must be valid field element of CURVE.Fp`);return t=Object.freeze({...t,...c}),{CURVE:t,Fp:o,Fn:i}}function Yi(e,t){return function(n){let r=e(n);return{secretKey:r,publicKey:t(r)}}}var ta=class{constructor(t,a){L(this,"oHash");L(this,"iHash");L(this,"blockLen");L(this,"outputLen");L(this,"canXOF",!1);L(this,"finished",!1);L(this,"destroyed",!1);if(Dn(t),xe(a,void 0,"key"),this.iHash=t.create(),typeof this.iHash.update!="function")throw new Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let n=this.blockLen,r=new Uint8Array(n),c,o;try{if(a.length>n){let i=t.create();try{c=new Uint8Array(jn(i.outputLen)),i.update(a).digestInto(c)}finally{i.destroy()}}r.set(c??a);for(let i=0;i<r.length;i++)r[i]^=54;this.iHash.update(r),this.oHash=o=t.create();for(let i=0;i<r.length;i++)r[i]^=106;o.update(r)}catch(i){throw this.iHash.destroy(),o?.destroy(),i}finally{nt(r),c&&nt(c)}}update(t){return yt(this),this.iHash.update(t),this}digestInto(t){yt(this),zn(t,this),this.finished=!0;let a=t.subarray(0,this.outputLen);this.iHash.digestInto(a),this.oHash.update(a),this.oHash.digestInto(a),this.destroy()}digest(){return yt(this),gi(this)}_cloneInto(t){let a=t;t||(t=Object.create(Object.getPrototypeOf(this),{}));let{oHash:n,iHash:r,finished:c,destroyed:o,blockLen:i,outputLen:l,canXOF:d}=this;return t=t,t.finished=c,t.destroyed=o,t.blockLen=i,t.outputLen=l,t.canXOF=d,t.oHash=n._cloneInto(a?.oHash),t.iHash=r._cloneInto(a?.iHash),t}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},cn=(()=>{let e=((t,a,n)=>pi(new ta(t,a),n));return e.create=(t,a)=>new ta(t,a),e})();var ad=BigInt(0),Ar=class extends Error{constructor(t=""){super(t)}},Ze={Err:Ar,_tlv:{encode:(e,t)=>{let{Err:a}=Ze;if(an(e,"tag"),e<0||e>255)throw new a("tlv.encode: wrong tag");if(Ci(t,"data"),t.length&1)throw new a("tlv.encode: unpadded data");let n=t.length/2,r=rn(n);if(r.length/2&128)throw new a("tlv.encode: long form length too big");let c=n>127?rn(r.length/2|128):"";return rn(e)+c+r+t},decode(e,t){let{Err:a}=Ze;t=ye(t,void 0,"DER data");let n=0;if(e<0||e>255)throw new a("tlv.decode: wrong tag");if(t.length<2||t[n++]!==e)throw new a("tlv.decode: wrong tlv");let r=t[n++],c=!!(r&128),o=0;if(!c)o=r;else{let l=r&127;if(!l)throw new a("tlv.decode(long): indefinite length not supported");if(l>4)throw new a("tlv.decode(long): byte length is too big");let d=t.subarray(n,n+l);if(d.length!==l)throw new a("tlv.decode: length bytes not complete");if(d[0]===0)throw new a("tlv.decode(long): zero leftmost byte");for(let u of d)o=o<<8|u;if(n+=l,o<128)throw new a("tlv.decode(long): not minimal encoding")}let i=t.subarray(n,n+o);if(i.length!==o)throw new a("tlv.decode: wrong value length");return{v:i,l:t.subarray(n+o)}}},_int:{encode(e){let{Err:t}=Ze;if($n(e),e<ad)throw new t("integer: negative integers are not allowed");let a=rn(e);if(Number.parseInt(a[0],16)&8&&(a="00"+a),a.length&1)throw new t("unexpected DER parsing assertion: unpadded hex");return a},decode(e){let{Err:t}=Ze;if(e.length<1)throw new t("invalid signature integer: empty");if(e[0]&128)throw new t("invalid signature integer: negative");if(e.length>1&&e[0]===0&&!(e[1]&128))throw new t("invalid signature integer: unnecessary leading zero");return ze(e)}},toSig(e,t){let{Err:a,_int:n,_tlv:r}=Ze;if(t!==void 0&&(ot(t,"maxScalarBytes"),t<1))throw new a("invalid signature: maxScalarBytes must be positive");let c=ye(e,void 0,"signature"),{v:o,l:i}=r.decode(48,c);if(i.length)throw new a("invalid signature: left bytes after parsing");let{v:l,l:d}=r.decode(2,o),{v:u,l:h}=r.decode(2,d);if(h.length)throw new a("invalid signature: left bytes after parsing");if(t!==void 0&&(l.length>t||u.length>t))throw new a("invalid signature: integer too large");return{r:n.decode(l),s:n.decode(u)}},hexFromSig(e){let{_tlv:t,_int:a}=Ze;_e(e,{r:"bigint",s:"bigint"},{},"sig");let n=t.encode(2,a.encode(e.r)),r=t.encode(2,a.encode(e.s)),c=n+r;return t.encode(48,c)}},na=(Object.freeze(Ze._tlv),Object.freeze(Ze._int),Object.freeze(Ze));var $i=(e,t)=>(e+(e>=0?t:-t)/Zi)/t;function rd(e,t,a){yr("scalar",e,Je,a);let[[n,r],[c,o]]=t,i=$i(o*e,a),l=$i(-r*e,a),d=e-i*n-l*c,u=-i*r-l*o,h=d<Je,s=u<Je;h&&(d=-d),s&&(u=-u);let f=on(Math.ceil(St(a)/2))+Tt;if(d<Je||d>=f||u<Je||u>=f)throw new Error("splitScalar (endomorphism): failed for k");return{k1neg:h,k1:d,k2neg:s,k2:u}}function Ir(e){if(typeof e!="string")throw new TypeError("Signature format must be a string, got type="+typeof e);if(!["compact","recovered","der"].includes(e))throw new RangeError('Signature format must be "compact", "recovered", or "der"');return e}function Or(e,t){_e(e);let a={};for(let n of Object.keys(t)){let r=pe(e,n);a[n]=r===void 0?t[n]:r}return Ae(a.lowS,"lowS"),Ae(a.prehash,"prehash"),a.format!==void 0&&Ir(a.format),a}var Je=BigInt(0),Tt=BigInt(1),Zi=BigInt(2),aa=BigInt(3),od=BigInt(4);function Ji(e,t={}){let a=Gi("weierstrass",e,t),n=a.Fp,r=a.Fn,c=a.CURVE,{h:o,n:i}=c;_e(t,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object",randomBytes:"function"});let l=pe(t,"endo"),d=pe(t,"allowInfinityPoint"),u=pe(t,"clearCofactor"),h=pe(t,"isTorsionFree"),s=pe(t,"fromBytes"),f=pe(t,"toBytes"),E=pe(t,"randomBytes")??Yn,w;if(l){let m=pe(l,"beta"),g=pe(l,"basises");if(!n.is0(c.a)||typeof m!="bigint"||!Array.isArray(g))throw new Error('invalid endo: expected "beta": bigint and "basises": array');w={beta:m,basises:g.map(y=>[...y])}}let T=Qi(n,r);function N(){if(!n.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function R(m,g,y){if(g.is0()){if(!d)throw new RangeError("bad point: ZERO");return Uint8Array.of(0)}let{x:B,y:p}=g.toAffine(),b=n.toBytes(B);if(Ae(y,"isCompressed"),y){N();let x=!n.isOdd(p);return $e(Xi(x),b)}else return $e(Uint8Array.of(4),b,n.toBytes(p))}function G(m){ye(m,void 0,"Point");let{publicKey:g,publicKeyUncompressed:y}=T,B=m.length,p=m[0],b=m.subarray(1);if(d&&B===1&&p===0)return{x:n.ZERO,y:n.ZERO};if(B===g&&(p===2||p===3)){let x=n.fromBytes(b);if(!n.isValid(x))throw new RangeError("bad point: is not on curve, wrong x");let C=O(x),M;try{M=n.sqrt(C)}catch(D){let P=D instanceof Error?": "+D.message:"";throw new RangeError("bad point: is not on curve, sqrt error"+P)}if(n.is0(M))throw new RangeError("bad point: y=0");N();let z=n.isOdd(M);return(p&1)===1!==z&&(M=n.neg(M)),{x,y:M}}else if(B===y&&p===4){let x=n.BYTES,C=n.fromBytes(b.subarray(0,x)),M=n.fromBytes(b.subarray(x,x*2));if(!S(C,M))throw new RangeError("bad point: is not on curve");if(n.is0(M))throw new RangeError("bad point: y=0");return{x:C,y:M}}else throw new RangeError(`bad point: got length ${B}, expected compressed=${g} or uncompressed=${y}`)}let ne=f===void 0?R:f,Q=s===void 0?G:s,le=n.mul(c.b,aa),A=n.is0(c.a)?m=>n.ZERO:m=>n.mul(c.a,m),_=n.eql(c.a,n.neg(n.mul(n.ONE,aa))),k=c.b;function O(m){let g=n.sqr(m),y=n.mul(g,m);return n.add(n.add(y,n.mul(m,c.a)),c.b)}function S(m,g){let y=n.sqr(g),B=O(m);return n.eql(y,B)}if(!S(c.Gx,c.Gy))throw new Error("bad curve params: generator point");let F=n.mul(n.pow(c.a,aa),od),W=n.mul(n.sqr(c.b),BigInt(27));if(n.is0(n.add(F,W)))throw new Error("bad curve params: a or b");function U(m,g,y=!1){if(!n.isValid(g)||y&&n.is0(g))throw new RangeError(`bad point coordinate ${m}`);return typeof g=="object"&&g!==null?n.create(g):g}function J(m){if(!(m instanceof Z))throw new Error("Weierstrass Point expected")}function te(m){if(!w||!w.basises)throw new Error("no endo");return rd(m,w.basises,r.ORDER)}function q(m,g,y,B){if(!r.isValid(B))throw new RangeError("invalid scalar: out of range");if(w){let{k1neg:p,k1:b,k2neg:x,k2:C}=te(B),M=new Z(n.mul(y.X,w.beta),y.Y,y.Z);m.push(p?y.negate():y,x?M.negate():M),g.push(b,C)}else m.push(y),g.push(B)}let X=new WeakSet,I=class I{constructor(g,y,B){L(this,"X");L(this,"Y");L(this,"Z");this.X=U("x",g),this.Y=U("y",y,!0),this.Z=U("z",B),Object.freeze(this)}static CURVE(){return c}static fromAffine(g){let{x:y,y:B}=g||{};if(!g||!n.isValid(y)||!n.isValid(B))throw new Error("invalid affine point");if(g instanceof I)throw new Error("projective point not allowed");return n.is0(y)&&n.is0(B)?I.ZERO:new I(y,B,n.ONE)}static fromBytes(g){let y=I.fromAffine(Q(ye(g,void 0,"point")));return y.assertValidity(),y}static fromHex(g){return I.fromBytes(Gn(g))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(g=6,y=!0){return Ae(y,"isLazy"),ie.setWindowSize(this,g),y||this.multiply(aa),this}assertValidity(){let g=this;if(g.is0()){if(d&&n.is0(g.X)&&n.is0(g.Z))return;throw new RangeError("bad point: ZERO")}if(X.has(g))return;let{X:y,Y:B,Z:p}=g,b=n.sqr(p),x=n.mul(n.sqr(B),p),C=n.mul(n.sqr(y),y),M=n.add(n.add(C,A(n.mul(y,b))),n.mul(c.b,n.mul(b,p)));if(!n.eql(x,M))throw new RangeError("bad point: equation left != right");if(!g.isTorsionFree())throw new RangeError("bad point: not in prime-order subgroup");X.add(g)}hasEvenY(){let{y:g}=this.toAffine();if(!n.isOdd)throw new Error("Field doesn't support isOdd");return!n.isOdd(g)}equals(g){J(g);let{X:y,Y:B,Z:p}=this,{X:b,Y:x,Z:C}=g,M=n.eql(n.mul(y,C),n.mul(b,p)),z=n.eql(n.mul(B,C),n.mul(x,p));return M&&z}negate(){return new I(this.X,n.neg(this.Y),this.Z)}double(){let{X:g,Y:y,Z:B}=this;if(_){let D=n.sqr(g),P=n.sqr(y),K=n.sqr(B),$=n.mul(g,y);$=n.addN($,$);let H=n.mul(g,B);H=n.addN(H,H);let V=n.mul(k,K);V=n.subN(V,H);let Y=n.addN(V,V);return V=n.addN(Y,V),Y=n.subN(P,V),V=n.addN(P,V),V=n.mul(Y,V),Y=n.mul(Y,$),$=n.addN(K,K),K=n.addN(K,$),H=n.mul(k,H),H=n.subN(H,K),H=n.subN(H,D),$=n.addN(H,H),H=n.addN(H,$),$=n.addN(D,D),D=n.addN($,D),D=n.subN(D,K),D=n.mul(D,H),V=n.add(V,D),D=n.mul(y,B),D=n.addN(D,D),H=n.mul(D,H),Y=n.sub(Y,H),H=n.mul(D,P),H=n.add(H,H),H=n.add(H,H),new I(Y,V,H)}let p=n.ZERO,b=n.ZERO,x=n.ZERO,C=n.mul(g,g),M=n.mul(y,y),z=n.mul(B,B),j=n.mul(g,y);return j=n.add(j,j),x=n.mul(g,B),x=n.add(x,x),p=A(x),b=n.mul(le,z),b=n.add(p,b),p=n.sub(M,b),b=n.add(M,b),b=n.mul(p,b),p=n.mul(j,p),x=n.mul(le,x),z=A(z),j=n.sub(C,z),j=A(j),j=n.add(j,x),x=n.add(C,C),C=n.add(x,C),C=n.add(C,z),C=n.mul(C,j),b=n.add(b,C),z=n.mul(y,B),z=n.add(z,z),C=n.mul(z,j),p=n.sub(p,C),x=n.mul(z,M),x=n.add(x,x),x=n.add(x,x),new I(p,b,x)}add(g){J(g);let{X:y,Y:B,Z:p}=this,{X:b,Y:x,Z:C}=g;if(_){let Y=n.mul(y,b),ae=n.mul(B,x),se=n.mul(p,C),be=n.addN(y,B),he=n.addN(b,x);be=n.mul(be,he),he=n.addN(Y,ae),be=n.subN(be,he),he=n.addN(B,p);let re=n.addN(x,C);he=n.mul(he,re),re=n.addN(ae,se),he=n.subN(he,re),re=n.addN(y,p);let oe=n.addN(b,C);re=n.mul(re,oe),oe=n.addN(Y,se),oe=n.subN(re,oe);let me=n.mul(k,se);return re=n.subN(oe,me),me=n.addN(re,re),re=n.addN(re,me),me=n.subN(ae,re),re=n.addN(ae,re),oe=n.mul(k,oe),ae=n.addN(se,se),se=n.addN(ae,se),oe=n.subN(oe,se),oe=n.subN(oe,Y),ae=n.addN(oe,oe),oe=n.addN(ae,oe),ae=n.addN(Y,Y),Y=n.addN(ae,Y),Y=n.subN(Y,se),ae=n.mul(he,oe),se=n.mul(Y,oe),oe=n.mul(re,me),oe=n.add(oe,se),re=n.mul(be,re),re=n.sub(re,ae),me=n.mul(he,me),ae=n.mul(be,Y),me=n.add(me,ae),new I(re,oe,me)}let M=n.ZERO,z=n.ZERO,j=n.ZERO,D=n.mul(y,b),P=n.mul(B,x),K=n.mul(p,C),$=n.add(y,B),H=n.add(b,x);$=n.mul($,H),H=n.add(D,P),$=n.sub($,H),H=n.add(y,p);let V=n.add(b,C);return H=n.mul(H,V),V=n.add(D,K),H=n.sub(H,V),V=n.add(B,p),M=n.add(x,C),V=n.mul(V,M),M=n.add(P,K),V=n.sub(V,M),j=A(H),M=n.mul(le,K),j=n.add(M,j),M=n.sub(P,j),j=n.add(P,j),z=n.mul(M,j),P=n.add(D,D),P=n.add(P,D),K=A(K),H=n.mul(le,H),P=n.add(P,K),K=n.sub(D,K),K=A(K),H=n.add(H,K),D=n.mul(P,H),z=n.add(z,D),D=n.mul(V,H),M=n.mul($,M),M=n.sub(M,D),D=n.mul($,P),j=n.mul(V,j),j=n.add(j,D),new I(M,z,j)}subtract(g){return J(g),this.add(g.negate())}is0(){return this.equals(I.ZERO)}multiply(g){if(!r.isValidNot0(g))throw new RangeError("invalid scalar: out of range");let{p:y,f:B}=ie.mulSecret(this,g,o,ce);return ce([y,B])[0]}multiplyUnsafe(g){let y=this,B=g;if(!r.isValid(B))throw new RangeError("invalid scalar: out of range");if(B===Je||y.is0())return I.ZERO;if(B===Tt)return y;if(ie.hasWindowSize(this))return ie.mulUnsafe(y,B,ce);let p=[],b=[];return q(p,b,y,B),ea(I,p,b)}mulAddUnsafe(g,y,B){J(y);let p=[],b=[];return q(p,b,this,g),q(p,b,y,B),ea(I,p,b)}toAffine(g){let y=this,B=g;if(B!=null&&!n.isValid(B))throw new RangeError('"invertedZ" expected valid field element');let{X:p,Y:b,Z:x}=y;if(n.eql(x,n.ONE))return{x:p,y:b};let C=y.is0();B==null&&(B=C?n.ONE:n.inv(x));let M=n.mul(p,B),z=n.mul(b,B),j=n.mul(x,B);if(C)return{x:n.ZERO,y:n.ZERO};if(!n.eql(j,n.ONE))throw new Error("invZ was invalid");return{x:M,y:z}}isTorsionFree(){return o===Tt?!0:h?h(I,this):ie.mulUnsafe(this,i).is0()}clearCofactor(){return o===Tt?this:u?u(I,this):o<r.ORDER?this.multiplyUnsafe(o):ie.mulUnsafe(this,o,ce)}isSmallOrder(){return o===Tt?this.is0():this.clearCofactor().is0()}toBytes(g=!0){return Ae(g,"isCompressed"),this.assertValidity(),ne(I,this,g)}toHex(g=!0){return pr(this.toBytes(g))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}};L(I,"BASE",new I(c.Gx,c.Gy,n.ONE)),L(I,"ZERO",new I(n.ZERO,n.ONE,n.ZERO)),L(I,"Fp",n),L(I,"Fn",r);let Z=I,ce=m=>Fi(Z,m),ie=new Wn(Z,E);return ie.bits>=6&&Z.BASE.precompute(6),Object.freeze(Z.prototype),Object.freeze(Z),Z}function Xi(e){return Uint8Array.of(e?2:3)}function Qi(e,t){return{secretKey:t.BYTES,publicKey:1+e.BYTES,publicKeyUncompressed:1+2*e.BYTES,publicKeyHasPrefix:!0,signature:2*t.BYTES}}function id(e,t={}){jt(e),_e(t,{},{randomBytes:"function"});let{Fn:a}=e,n=pe(t,"randomBytes")??Yn,r=Object.assign(Qi(e.Fp,a),{seed:Math.max(Xn(a.ORDER),16)});function c(f){try{let E=a.fromBytes(f);return a.isValidNot0(E)}catch{return!1}}function o(f,E){let{publicKey:w,publicKeyUncompressed:T}=r;E!==void 0&&Ae(E,"isCompressed");try{let N=f.length;return E===!0&&N!==w||E===!1&&N!==T?!1:!e.fromBytes(f).is0()}catch{return!1}}function i(f){return f=f===void 0?n(r.seed):f,Qn(ye(f,r.seed,"seed"),a.ORDER)}function l(f,E=!0){return e.BASE.multiply(a.fromBytes(f)).toBytes(E)}function d(f){let{secretKey:E,publicKey:w,publicKeyUncompressed:T}=r,N=a._lengths;if(!Mt(f))return;let R=ye(f,void 0,"key").length,G=R===w||R===T,ne=R===E||!!N?.includes(R);if(!(G&&ne))return G}function u(f,E,w=!0){if(d(f)===!0)throw new Error("first arg must be private key");if(d(E)===!1)throw new Error("second arg must be public key");let T=a.fromBytes(f),N=e.fromBytes(E);if(N.is0())throw new Error("invalid public key: point at infinity");return N.multiply(T).toBytes(w)}let h={isValidSecretKey:c,isValidPublicKey:o,randomSecretKey:i},s=Yi(i,l);return Object.freeze(h),Object.freeze(r),Object.freeze({getPublicKey:l,getSharedSecret:u,keygen:s,Point:e,utils:h,lengths:r})}function Wi(e,t,a={}){jt(e);let n=t;Dn(n),_e(a,{},{hmac:"function",lowS:"boolean",randomBytes:"function",bits2int:"function",bits2int_modN:"function"});let r=Object.create(null);for(let I of["hmac","lowS","randomBytes","bits2int","bits2int_modN"]){let m=pe(a,I);m!==void 0&&(r[I]=m)}let c=r.randomBytes===void 0?Yn:r.randomBytes,o=r.hmac===void 0?(I,m)=>cn(n,I,m):r.hmac,{Fp:i,Fn:l}=e,{ORDER:d,BITS:u}=l,h=Xn(d),s=Br(c,h),{keygen:f,getPublicKey:E,getSharedSecret:w,utils:T,lengths:N}=id(e,r),R={prehash:!0,lowS:typeof r.lowS=="boolean"?r.lowS:!0,format:"compact",extraEntropy:!1},G=d*Zi+Tt<i.ORDER;function ne(I){let m=d>>Tt;return I>m}function Q(I,m){if(!l.isValidNot0(m))throw new Error(`invalid signature ${I}: out of range 1..Point.Fn.ORDER`);return m}function le(){if(!i.isOdd)throw new Error("Field doesn't support isOdd")}function A(I,m,g){return le(),(I===g?0:2)|Number(i.isOdd(m))}function _(){if(G)throw new Error('"recovered" sig type is not supported for cofactor >2 curves')}function k(I,m){Ir(m);let g=N.signature,y=m==="compact"?g:m==="recovered"?g+1:void 0;return ye(I,y)}class O{constructor(m,g,y){L(this,"r");L(this,"s");L(this,"recovery");if(this.r=Q("r",m),this.s=Q("s",g),y!=null){if(_(),![0,1,2,3].includes(y))throw new Error("invalid recovery id");this.recovery=y}Object.freeze(this)}static fromBytes(m,g=R.format){k(m,g);let y;if(g==="der"){if(m.length>2*l.BYTES+16)throw new na.Err("invalid signature: DER signature too long");let{r:x,s:C}=na.toSig(ye(m),l.BYTES+1);return new O(x,C)}g==="recovered"&&(y=m[0],g="compact",m=m.subarray(1));let B=N.signature/2,p=m.subarray(0,B),b=m.subarray(B,B*2);return new O(l.fromBytes(p),l.fromBytes(b),y)}static fromHex(m,g){return this.fromBytes(Gn(m),g)}assertRecovery(){let{recovery:m}=this;if(m==null)throw new Error("invalid recovery id: must be present");return m}addRecoveryBit(m){return new O(this.r,this.s,m)}recoverPublicKey(m){let{r:g,s:y}=this,B=this.assertRecovery(),p=B===2||B===3?g+d:g;if(!i.isValid(p))throw new Error("invalid recovery id: sig.r+curve.n != R.x");let b=i.toBytes(p),x=e.fromBytes($e(Xi((B&1)===0),b)),C=l.inv(p),M=F(ye(m,void 0,"msgHash")),z=l.create(-M*C),j=l.create(y*C),D=e.BASE.mulAddUnsafe(z,x,j);if(D.is0())throw new Error("invalid recovery: point at infinify");return D.assertValidity(),D}hasHighS(){return ne(this.s)}toBytes(m=R.format){if(Ir(m),m==="der")return Gn(na.hexFromSig(this));let{r:g,s:y}=this,B=l.toBytes(g),p=l.toBytes(y);return m==="recovered"?(_(),$e(Uint8Array.of(this.assertRecovery()),B,p)):$e(B,p)}toHex(m){return pr(this.toBytes(m))}}Object.freeze(O.prototype),Object.freeze(O);let S=r.bits2int===void 0?function(m){if(m.length>8192)throw new Error("input is too large");let g=ze(m),y=m.length*8-u;return y>0?g>>BigInt(y):g}:r.bits2int,F=r.bits2int_modN===void 0?function(m){return l.create(S(m))}:r.bits2int_modN,W=on(u);function U(I){return yr("num < 2^"+u,I,Je,W),l.toBytes(I)}function J(I,m){return ye(I,void 0,"message"),m?ye(n(I),void 0,"prehashed message"):I}function te(I,m,g){let{lowS:y,prehash:B,extraEntropy:p,format:b}=Or(g,R);I=J(I,B);let x=F(I),C=l.fromBytes(m);if(!l.isValidNot0(C))throw new Error("invalid private key");let M=[U(C),U(x)];if(p!==!1){let P=p===!0?c(N.secretKey):p;M.push(ye(P,void 0,"extraEntropy"))}let z=$e(...M),j=x;function D(P){let K=S(P);if(!l.isValidNot0(K))return;let $=e.BASE.multiply(K).toAffine(),H=l.create($.x);if(H===Je)return;let V;if(s!==void 0){let se=ze(Qn(s(h),d)),be=l.inv(l.mul(se,K)),he=l.mul(se,j),re=l.mul(se,C);V=l.create(be*l.create(he+re*H))}else{let se=_i(K,d);V=l.create(se*l.create(j+H*C))}if(V===Je)return;let Y=A($.x,$.y,H),ae=V;return y&&ne(V)&&(ae=l.neg(V),Y^=1),new O(H,ae,G?void 0:Y)}return{seed:z,k2sig:D,format:b}}function q(I,m,g={}){let{seed:y,k2sig:B,format:p}=te(I,m,g);return Ai(n.outputLen,l.BYTES,o)(y,B).toBytes(p)}let X;function Z(){if(X!==void 0)return X;let I=[],m=[[e.BASE,!0],[e.BASE,!1],[e.ZERO,!0]];for(let[g,y]of m)try{let B=g.toBytes(y).length;I.includes(B)||I.push(B)}catch{}return X=I}function ce(I,m,g,y={}){let{lowS:B,prehash:p,format:b}=Or(y,R);g=ye(g,void 0,"publicKey");let x=Z();if(!x.includes(g.length))throw new RangeError(`"publicKey" expected Uint8Array of length ${x.join(" or ")}, got length=${g.length}`);if(m=J(m,p),!Mt(I)){let C=I instanceof O?", use sig.toBytes()":"";throw new TypeError("verify expects Uint8Array signature"+C)}k(I,b);try{let C=O.fromBytes(I,b),M=e.fromBytes(g);if(M.is0()||B&&C.hasHighS())return!1;let{r:z,s:j}=C,D=F(m),P=l.inv(j),K=l.create(D*P),$=l.create(z*P),H=e.BASE.mulAddUnsafe(K,M,$);if(H.is0())return!1;let V=H.toAffine();return!(l.create(V.x)!==z||b==="recovered"&&C.recovery!==A(V.x,V.y,z))}catch{return!1}}function ie(I,m,g={}){let{prehash:y}=Or(g,R);return m=J(m,y),O.fromBytes(I,"recovered").recoverPublicKey(m).toBytes()}return Object.freeze({keygen:f,getPublicKey:E,getSharedSecret:w,utils:T,lengths:N,Point:e,sign:q,verify:ce,recoverPublicKey:ie,Signature:O,hash:n})}var Hr={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},sd={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]};var es=BigInt(2);function cd(e){let t=Hr.p,a=BigInt(3),n=BigInt(6),r=BigInt(11),c=BigInt(22),o=BigInt(23),i=BigInt(44),l=BigInt(88),d=e*e*e%t,u=d*d*e%t,h=Le(u,a,t)*u%t,s=Le(h,a,t)*u%t,f=Le(s,es,t)*d%t,E=Le(f,r,t)*f%t,w=Le(E,c,t)*E%t,T=Le(w,i,t)*w%t,N=Le(T,l,t)*T%t,R=Le(N,i,t)*w%t,G=Le(R,a,t)*u%t,ne=Le(G,o,t)*E%t,Q=Le(ne,n,t)*d%t,le=Le(Q,es,t);if(!Nr.eql(Nr.sqr(le),e))throw new Error("Cannot find square root");return le}var Nr=_t(Hr.p,{sqrt:cd}),ld=Ji(Hr,{Fp:Nr,endo:sd}),Dt=Wi(ld,nn);var Lr=new Int32Array(new ArrayBuffer(64)),ts=new Int32Array(32),ns=new Int32Array(new ArrayBuffer(20)),as=Int32Array.from([1732584193,4023233417,2562383102,271733878,3285377520]);function dd(e,t,a){e[t]=a,e[t+1]=a>>>8,e[t+2]=a>>>16,e[t+3]=a>>>24}function Mr(e,t){let a=e[0],n=a,r=e[1],c=r,o=e[2],i=o,l=e[3],d=l,u=e[4],h=u,s,f;s=(a+t[0]|0)+(r^(o^l))|0,f=(s<<11|s>>>21)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1352829926|0)+t[5]|0)+(c^(i|~d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=(a+t[1]|0)+(r^(o^l))|0,f=(s<<14|s>>>18)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1352829926|0)+t[14]|0)+(c^(i|~d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=(a+t[2]|0)+(r^(o^l))|0,f=(s<<15|s>>>17)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1352829926|0)+t[7]|0)+(c^(i|~d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=(a+t[3]|0)+(r^(o^l))|0,f=(s<<12|s>>>20)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1352829926|0)+t[0]|0)+(c^(i|~d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=(a+t[4]|0)+(r^(o^l))|0,f=(s<<5|s>>>27)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1352829926|0)+t[9]|0)+(c^(i|~d))|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=(a+t[5]|0)+(r^(o^l))|0,f=(s<<8|s>>>24)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1352829926|0)+t[2]|0)+(c^(i|~d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=(a+t[6]|0)+(r^(o^l))|0,f=(s<<7|s>>>25)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1352829926|0)+t[11]|0)+(c^(i|~d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=(a+t[7]|0)+(r^(o^l))|0,f=(s<<9|s>>>23)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1352829926|0)+t[4]|0)+(c^(i|~d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=(a+t[8]|0)+(r^(o^l))|0,f=(s<<11|s>>>21)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1352829926|0)+t[13]|0)+(c^(i|~d))|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=(a+t[9]|0)+(r^(o^l))|0,f=(s<<13|s>>>19)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1352829926|0)+t[6]|0)+(c^(i|~d))|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=(a+t[10]|0)+(r^(o^l))|0,f=(s<<14|s>>>18)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1352829926|0)+t[15]|0)+(c^(i|~d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=(a+t[11]|0)+(r^(o^l))|0,f=(s<<15|s>>>17)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1352829926|0)+t[8]|0)+(c^(i|~d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=(a+t[12]|0)+(r^(o^l))|0,f=(s<<6|s>>>26)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1352829926|0)+t[1]|0)+(c^(i|~d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=(a+t[13]|0)+(r^(o^l))|0,f=(s<<7|s>>>25)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1352829926|0)+t[10]|0)+(c^(i|~d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=(a+t[14]|0)+(r^(o^l))|0,f=(s<<9|s>>>23)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1352829926|0)+t[3]|0)+(c^(i|~d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=(a+t[15]|0)+(r^(o^l))|0,f=(s<<8|s>>>24)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1352829926|0)+t[12]|0)+(c^(i|~d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1518500249|0)+t[7]|0)+(l^r&(o^l))|0,f=(s<<7|s>>>25)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1548603684|0)+t[6]|0)+(c&d|i&~d)|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1518500249|0)+t[4]|0)+(l^r&(o^l))|0,f=(s<<6|s>>>26)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1548603684|0)+t[11]|0)+(c&d|i&~d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1518500249|0)+t[13]|0)+(l^r&(o^l))|0,f=(s<<8|s>>>24)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1548603684|0)+t[3]|0)+(c&d|i&~d)|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1518500249|0)+t[1]|0)+(l^r&(o^l))|0,f=(s<<13|s>>>19)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1548603684|0)+t[7]|0)+(c&d|i&~d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1518500249|0)+t[10]|0)+(l^r&(o^l))|0,f=(s<<11|s>>>21)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1548603684|0)+t[0]|0)+(c&d|i&~d)|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1518500249|0)+t[6]|0)+(l^r&(o^l))|0,f=(s<<9|s>>>23)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1548603684|0)+t[13]|0)+(c&d|i&~d)|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1518500249|0)+t[15]|0)+(l^r&(o^l))|0,f=(s<<7|s>>>25)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1548603684|0)+t[5]|0)+(c&d|i&~d)|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1518500249|0)+t[3]|0)+(l^r&(o^l))|0,f=(s<<15|s>>>17)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1548603684|0)+t[10]|0)+(c&d|i&~d)|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1518500249|0)+t[12]|0)+(l^r&(o^l))|0,f=(s<<7|s>>>25)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1548603684|0)+t[14]|0)+(c&d|i&~d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1518500249|0)+t[0]|0)+(l^r&(o^l))|0,f=(s<<12|s>>>20)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1548603684|0)+t[15]|0)+(c&d|i&~d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1518500249|0)+t[9]|0)+(l^r&(o^l))|0,f=(s<<15|s>>>17)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1548603684|0)+t[8]|0)+(c&d|i&~d)|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1518500249|0)+t[5]|0)+(l^r&(o^l))|0,f=(s<<9|s>>>23)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1548603684|0)+t[12]|0)+(c&d|i&~d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1518500249|0)+t[2]|0)+(l^r&(o^l))|0,f=(s<<11|s>>>21)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1548603684|0)+t[4]|0)+(c&d|i&~d)|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1518500249|0)+t[14]|0)+(l^r&(o^l))|0,f=(s<<7|s>>>25)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1548603684|0)+t[9]|0)+(c&d|i&~d)|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1518500249|0)+t[11]|0)+(l^r&(o^l))|0,f=(s<<13|s>>>19)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1548603684|0)+t[1]|0)+(c&d|i&~d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1518500249|0)+t[8]|0)+(l^r&(o^l))|0,f=(s<<12|s>>>20)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1548603684|0)+t[2]|0)+(c&d|i&~d)|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1859775393|0)+t[3]|0)+((r|~o)^l)|0,f=(s<<11|s>>>21)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1836072691|0)+t[15]|0)+((c|~i)^d)|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1859775393|0)+t[10]|0)+((r|~o)^l)|0,f=(s<<13|s>>>19)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1836072691|0)+t[5]|0)+((c|~i)^d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1859775393|0)+t[14]|0)+((r|~o)^l)|0,f=(s<<6|s>>>26)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1836072691|0)+t[1]|0)+((c|~i)^d)|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1859775393|0)+t[4]|0)+((r|~o)^l)|0,f=(s<<7|s>>>25)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1836072691|0)+t[3]|0)+((c|~i)^d)|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1859775393|0)+t[9]|0)+((r|~o)^l)|0,f=(s<<14|s>>>18)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1836072691|0)+t[7]|0)+((c|~i)^d)|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1859775393|0)+t[15]|0)+((r|~o)^l)|0,f=(s<<9|s>>>23)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1836072691|0)+t[14]|0)+((c|~i)^d)|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1859775393|0)+t[8]|0)+((r|~o)^l)|0,f=(s<<13|s>>>19)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1836072691|0)+t[6]|0)+((c|~i)^d)|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1859775393|0)+t[1]|0)+((r|~o)^l)|0,f=(s<<15|s>>>17)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1836072691|0)+t[9]|0)+((c|~i)^d)|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1859775393|0)+t[2]|0)+((r|~o)^l)|0,f=(s<<14|s>>>18)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1836072691|0)+t[11]|0)+((c|~i)^d)|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1859775393|0)+t[7]|0)+((r|~o)^l)|0,f=(s<<8|s>>>24)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1836072691|0)+t[8]|0)+((c|~i)^d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1859775393|0)+t[0]|0)+((r|~o)^l)|0,f=(s<<13|s>>>19)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1836072691|0)+t[12]|0)+((c|~i)^d)|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1859775393|0)+t[6]|0)+((r|~o)^l)|0,f=(s<<6|s>>>26)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1836072691|0)+t[2]|0)+((c|~i)^d)|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1859775393|0)+t[13]|0)+((r|~o)^l)|0,f=(s<<5|s>>>27)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1836072691|0)+t[10]|0)+((c|~i)^d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1859775393|0)+t[11]|0)+((r|~o)^l)|0,f=(s<<12|s>>>20)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1836072691|0)+t[0]|0)+((c|~i)^d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1859775393|0)+t[5]|0)+((r|~o)^l)|0,f=(s<<7|s>>>25)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1836072691|0)+t[4]|0)+((c|~i)^d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1859775393|0)+t[12]|0)+((r|~o)^l)|0,f=(s<<5|s>>>27)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1836072691|0)+t[13]|0)+((c|~i)^d)|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1894007588|0)+t[1]|0)+(r&l|o&~l)|0,f=(s<<11|s>>>21)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+2053994217|0)+t[8]|0)+(d^c&(i^d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1894007588|0)+t[9]|0)+(r&l|o&~l)|0,f=(s<<12|s>>>20)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+2053994217|0)+t[6]|0)+(d^c&(i^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1894007588|0)+t[11]|0)+(r&l|o&~l)|0,f=(s<<14|s>>>18)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+2053994217|0)+t[4]|0)+(d^c&(i^d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1894007588|0)+t[10]|0)+(r&l|o&~l)|0,f=(s<<15|s>>>17)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+2053994217|0)+t[1]|0)+(d^c&(i^d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1894007588|0)+t[0]|0)+(r&l|o&~l)|0,f=(s<<14|s>>>18)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+2053994217|0)+t[3]|0)+(d^c&(i^d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1894007588|0)+t[8]|0)+(r&l|o&~l)|0,f=(s<<15|s>>>17)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+2053994217|0)+t[11]|0)+(d^c&(i^d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1894007588|0)+t[12]|0)+(r&l|o&~l)|0,f=(s<<9|s>>>23)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+2053994217|0)+t[15]|0)+(d^c&(i^d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1894007588|0)+t[4]|0)+(r&l|o&~l)|0,f=(s<<8|s>>>24)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+2053994217|0)+t[0]|0)+(d^c&(i^d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1894007588|0)+t[13]|0)+(r&l|o&~l)|0,f=(s<<9|s>>>23)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+2053994217|0)+t[5]|0)+(d^c&(i^d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1894007588|0)+t[3]|0)+(r&l|o&~l)|0,f=(s<<14|s>>>18)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+2053994217|0)+t[12]|0)+(d^c&(i^d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1894007588|0)+t[7]|0)+(r&l|o&~l)|0,f=(s<<5|s>>>27)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+2053994217|0)+t[2]|0)+(d^c&(i^d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1894007588|0)+t[15]|0)+(r&l|o&~l)|0,f=(s<<6|s>>>26)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+2053994217|0)+t[13]|0)+(d^c&(i^d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1894007588|0)+t[14]|0)+(r&l|o&~l)|0,f=(s<<8|s>>>24)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+2053994217|0)+t[9]|0)+(d^c&(i^d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1894007588|0)+t[5]|0)+(r&l|o&~l)|0,f=(s<<6|s>>>26)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+2053994217|0)+t[7]|0)+(d^c&(i^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1894007588|0)+t[6]|0)+(r&l|o&~l)|0,f=(s<<5|s>>>27)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+2053994217|0)+t[10]|0)+(d^c&(i^d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1894007588|0)+t[2]|0)+(r&l|o&~l)|0,f=(s<<12|s>>>20)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+2053994217|0)+t[14]|0)+(d^c&(i^d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1454113458|0)+t[4]|0)+(r^(o|~l))|0,f=(s<<9|s>>>23)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=(n+t[12]|0)+(c^(i^d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1454113458|0)+t[0]|0)+(r^(o|~l))|0,f=(s<<15|s>>>17)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=(n+t[15]|0)+(c^(i^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1454113458|0)+t[5]|0)+(r^(o|~l))|0,f=(s<<5|s>>>27)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=(n+t[10]|0)+(c^(i^d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1454113458|0)+t[9]|0)+(r^(o|~l))|0,f=(s<<11|s>>>21)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=(n+t[4]|0)+(c^(i^d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1454113458|0)+t[7]|0)+(r^(o|~l))|0,f=(s<<6|s>>>26)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=(n+t[1]|0)+(c^(i^d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1454113458|0)+t[12]|0)+(r^(o|~l))|0,f=(s<<8|s>>>24)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=(n+t[5]|0)+(c^(i^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1454113458|0)+t[2]|0)+(r^(o|~l))|0,f=(s<<13|s>>>19)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=(n+t[8]|0)+(c^(i^d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1454113458|0)+t[10]|0)+(r^(o|~l))|0,f=(s<<12|s>>>20)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=(n+t[7]|0)+(c^(i^d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1454113458|0)+t[14]|0)+(r^(o|~l))|0,f=(s<<5|s>>>27)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=(n+t[6]|0)+(c^(i^d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1454113458|0)+t[1]|0)+(r^(o|~l))|0,f=(s<<12|s>>>20)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=(n+t[2]|0)+(c^(i^d))|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1454113458|0)+t[3]|0)+(r^(o|~l))|0,f=(s<<13|s>>>19)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=(n+t[13]|0)+(c^(i^d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1454113458|0)+t[8]|0)+(r^(o|~l))|0,f=(s<<14|s>>>18)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=(n+t[14]|0)+(c^(i^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1454113458|0)+t[11]|0)+(r^(o|~l))|0,f=(s<<11|s>>>21)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=(n+t[0]|0)+(c^(i^d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1454113458|0)+t[6]|0)+(r^(o|~l))|0,f=(s<<8|s>>>24)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=(n+t[3]|0)+(c^(i^d))|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1454113458|0)+t[15]|0)+(r^(o|~l))|0,f=(s<<5|s>>>27)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=(n+t[9]|0)+(c^(i^d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1454113458|0)+t[13]|0)+(r^(o|~l))|0,f=(s<<6|s>>>26)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=(n+t[11]|0)+(c^(i^d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,f=(e[1]+o|0)+d|0,e[1]=(e[2]+l|0)+h|0,e[2]=(e[3]+u|0)+n|0,e[3]=(e[4]+a|0)+c|0,e[4]=(e[0]+r|0)+i|0,e[0]=f}function ud(e,t,a,n){let r=0;for(;r+4<=t;r+=4)a[r>>>2]=e[r]|e[r+1]<<8|e[r+2]<<16|e[r+3]<<24;let c=0,o=0;for(;r<t;r++,o+=8)c|=e[r]<<o;a[r>>>2]=c|128<<o;let i=t>55;if(a[i?30:14]=t*8,n.set(as),Mr(n,a),i){for(let d=0;d<16;d++)a[d]=a[d+16];Mr(n,a)}let l=new Uint8Array(20);for(let d=0;d<5;d++)dd(l,4*d,n[d]);return l}function fd(e,t){try{return ud(e,t,ts,ns)}finally{let a=t>55?32:16;for(let n=0;n<a;n++)ts[n]=0;for(let n=0;n<5;n++)ns[n]=0}}var Sr=class extends vt{constructor(){super(64,20,8,!0);L(this,"S",as.slice())}get(){return this.S}_cloneInto(a){return(a||(a=new this.constructor)).S.set(this.S),this._cloneIntoMeta(a)}process(a,n){for(let r=0;r<16;r++,n+=4)Lr[r]=a.getInt32(n,!0);Mr(this.S,Lr)}roundClean(){for(let a=0;a<16;a++)Lr[a]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let a=0;a<5;a++)this.S[a]=0}},hd=tn(()=>new Sr);function pd(e){return en(e,119,fd)}var rs=pd(hd);var gd=e=>Object.freeze(e());function md(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in e&&e.BYTES_PER_ELEMENT===1}function ln(e){if(!md(e))throw new TypeError("Uint8Array expected")}function ss(e){if(typeof e!="function")throw new TypeError("function expected");return!0}function cs(e,t){if(typeof t!="string")throw new TypeError(`${e}: string expected`);return!0}function bd(e,t="number"){if(typeof e!="number")throw new TypeError(`${t}: expected number, got ${typeof e}`);if(!Number.isSafeInteger(e))throw new RangeError(`${t}: expected safe integer, got ${e}`)}function yd(...e){let t=c=>c,a=(c,o)=>i=>c(o(i)),n=e.map(c=>c.encode).reduceRight(a,t),r=e.map(c=>c.decode).reduce(a,t);return{encode:n,decode:r}}function wd(...e){return yd(...e)}var os=(()=>{try{let e=new TextDecoder;return e.decode(Uint8Array.of(65,48,43,127))==="A0+"?e:void 0}catch{return}})(),Rr=8192;function kd(e){let t=e.length;if(os!==void 0&&t>=12)return os.decode(e);if(t<=Rr)return String.fromCharCode.apply(null,e);let a="";for(let n=0;n<t;n+=Rr)a+=String.fromCharCode.apply(null,e.subarray(n,n+Rr));return a}function vd(e,t){let a=e.length;if(a>128)throw new Error("alphabet: max 128 letters");let n=new Uint8Array(a),r=new Int8Array(128).fill(-1);for(let c=0;c<a;c++){let o=e.charCodeAt(c);if(e.codePointAt(c)!==o||o>127)throw new Error("alphabet: single-char ASCII letters only");n[c]=o,r[o]=c}if(t!==void 0)for(let c of Object.keys(t)){let o=c.charCodeAt(0),i=r[t[c].charCodeAt(0)];if(c.length!==1||o>127||i===void 0||i===-1)throw new Error(`alphabet: invalid alias ${c}`);r[o]=i}return{encode:c=>{let o=new Uint8Array(c.length);for(let i=0;i<c.length;i++){let l=c[i],d=n[l];if(d===void 0)throw new Error(`alphabet.encode: invalid digit ${l}`);o[i]=d}return kd(o)},decode:c=>{cs("decode",c);let o=c.length,i=new Uint8Array(o);for(let l=0;l<o;l++){let d=c.charCodeAt(l),u=d<128?r[d]:-1;if(u===-1)throw new Error(`Unknown letter "${c[l]}". Allowed: ${e}`);i[l]=u}return i}}}function xd(e,t){if(bd(e),e<=0)throw new RangeError(`checksum length must be positive: ${e}`);ss(t);let a=t;return{encode(n){ln(n);let r=a(n).slice(0,e),c=new Uint8Array(n.length+e);return c.set(n),c.set(r,n.length),c},decode(n){ln(n);let r=n.slice(0,-e),c=n.slice(-e),o=a(r).slice(0,e);for(let i=0;i<e;i++)if(o[i]!==c[i])throw new Error("Invalid checksum");return r}}}var Td=656356768;var is=65536,Ed=2048,Cd=4096,Bd=(e,t)=>({encode:a=>{ln(a);let n=a.length;if(n===0)return new Uint8Array(0);if(n>=is)throw new Error("invalid length");let r=0;for(;r<n-1&&a[r]===0;)r++;let c=Math.ceil(n/2),o=new Uint16Array(c),i=n&1;i&&(o[0]=a[0]);for(let E=i,w=i;E<n;E+=2,w++)o[w]=a[E]<<8|a[E+1];let l=[],d=0;for(;d<c;){let E=0;for(let w=d;w<c;w++){let T=E*65536+o[w],N=Math.floor(T/t);E=T-N*t,o[w]=N,N===0&&w===d&&d++}l.push(E)}let u=l.length-1,h=u*5;for(let E=l[u];h++,!(E<e);E=Math.floor(E/e));let s=new Uint8Array(r+h),f=s.length-1;for(let E=0;E<u;E++){let w=l[E];for(let T=0;T<5;T++)s[f--]=w%e,w=Math.floor(w/e)}for(let E=l[u];f>=r;E=Math.floor(E/e))s[f--]=E%e;return s},decode:a=>{ln(a);let n=a.length;if(n===0)return new Uint8Array(0);if(n>=is)throw new Error("invalid length");let r=0;for(;r<n-1&&a[r]===0;)r++;let c=new Uint16Array(Math.ceil(n*6/16)+1),o=0,i=0,l=n%5||5;for(;i<n;){let s=0,f=1;for(let w=i+l;i<w;i++){let T=a[i];if(T>=e)throw new Error(`invalid integer: ${T}`);s=s*e+T,f*=e}l=5;let E=s;for(let w=0;w<o;w++){let T=c[w]*f+E;E=Math.floor(T/65536),c[w]=T-E*65536}for(;E>0;E=Math.floor(E/65536))c[o++]=E%65536}let d=o===0?1:o*2-(c[o-1]<256?1:0),u=new Uint8Array(r+d),h=u.length-1;for(let s=0;s<o;s++){let f=c[s];u[h--]=f&255,h>=r&&(u[h--]=f>>8)}return u}}),Ad=(e,t)=>{let a=vd(t);return{encode(n){if(ln(n),n.length>Ed)throw new Error("invalid length");return a.encode(e.encode(n))},decode(n){if(cs("baseN.decode",n),n.length>Cd)throw new Error("invalid length");return e.decode(a.decode(n))}}},Od=Bd(58,Td);var Id=e=>Ad(Od,e),Nd=gd(()=>Id("123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"));var ra=e=>{ss(e);let t=e;return wd(xd(4,a=>t(t(a))),Nd)};var dn=Dt.Point,zt=dn.Fn,_r=ra(nn),Hd=Uint8Array.from("Bitcoin seed".split(""),e=>e.charCodeAt(0)),jr={private:76066276,public:76067358},oa=2147483648,Dr=255,Ld=e=>rs(nn(e)),Md=e=>wt(e).getUint32(0,!1),st=(e,t="number")=>{if(typeof e!="number")throw new TypeError(`"${t}" expected number, got type=${typeof e}`);if(!Number.isSafeInteger(e)||e<0||e>2**32-1)throw new RangeError(`"${t}" expected integer in range 0..2**32-1, got ${e}`);let a=new Uint8Array(4);return wt(a).setUint32(0,e,!1),a},zr=(e,t="versions")=>{if(!(typeof e=="object"&&e!==null))throw new Error("versions must be an object");return st(e.private,`${t}.private`),st(e.public,`${t}.public`),e},ia=class e{constructor(t){L(this,"versions");L(this,"depth",0);L(this,"index",0);L(this,"parentFingerprint",0);L(this,"_chainCode",null);L(this,"_privateKey");L(this,"_publicKey");L(this,"_pubHash");if(!t||typeof t!="object")throw new Error("HDKey.constructor must not be called directly");let a=t.depth??0,n=t.index??0,r=t.parentFingerprint??0;if(!Number.isSafeInteger(a)||a<0||a>Dr)throw new RangeError("HDKey: depth must be an integer in range 0..255");if(st(n,"index"),st(r,"parentFingerprint"),a===0&&(n!==0||r!==0))throw new Error("HDKey: zero depth with non-zero index/parent fingerprint");if(this.versions=t.versions?zr(t.versions):jr,this.depth=a,t.chainCode&&xe(t.chainCode,32),this._chainCode=t.chainCode?Uint8Array.from(t.chainCode):null,this.index=n,this.parentFingerprint=r,t.publicKey&&t.privateKey)throw new Error("HDKey: publicKey and privateKey at same time.");if(t.privateKey){if(!Dt.utils.isValidSecretKey(t.privateKey))throw new Error("Invalid private key");this._privateKey=Uint8Array.from(t.privateKey),this._publicKey=Dt.getPublicKey(this._privateKey,!0)}else if(t.publicKey)this._publicKey=dn.fromBytes(t.publicKey).toBytes(!0);else throw new Error("HDKey: no public or private key provided");this._pubHash=Ld(this._publicKey)}get fingerprint(){if(!this._pubHash)throw new Error("No publicKey set!");return Md(this._pubHash)}get identifier(){return this._pubHash?Uint8Array.from(this._pubHash):void 0}get pubKeyHash(){return this._pubHash?Uint8Array.from(this._pubHash):void 0}get privateKey(){return this._privateKey?Uint8Array.from(this._privateKey):null}get publicKey(){return this._publicKey?Uint8Array.from(this._publicKey):null}get chainCode(){return this._chainCode?Uint8Array.from(this._chainCode):null}get privateExtendedKey(){let t=this._privateKey;if(!t)throw new Error("No private key");return _r.encode(this.serialize(this.versions.private,kt(Uint8Array.of(0),t)))}get publicExtendedKey(){if(!this._publicKey)throw new Error("No public key");return _r.encode(this.serialize(this.versions.public,this._publicKey))}static fromMasterSeed(t,a=jr){if(xe(t),a=zr(a),8*t.length<128||8*t.length>512)throw new RangeError("HDKey: seed length must be between 128 and 512 bits; 256 bits is advised, got "+t.length);let n=cn(hr,Hd,t),r=n.slice(0,32),c=n.slice(32);return new e({versions:a,chainCode:c,privateKey:r})}static fromExtendedKey(t,a=jr){a=zr(a);let n=_r.decode(t);if(n.length!==78)throw new Error(`HDKey: invalid extended key length: expected 78 bytes, got ${n.length}`);let r=wt(n),c=r.getUint32(0,!1),o={versions:a,depth:n[4],parentFingerprint:r.getUint32(5,!1),index:r.getUint32(9,!1),chainCode:n.slice(13,45)},i=n.slice(45),l=i[0]===0;if(c!==a[l?"private":"public"])throw new Error("Version mismatch");return l?new e({...o,privateKey:i.slice(1)}):new e({...o,publicKey:i})}static fromJSON(t){return e.fromExtendedKey("xpriv"in t?t.xpriv:t.xpub)}derive(t){if(!/^[mM]'?/.test(t))throw new Error('Path must start with "m" or "M"');if(/^[mM]'?$/.test(t))return this;let a=t.replace(/^[mM]'?\//,"").split("/");if(a.length>Dr-this.depth)throw new Error("HDKey: path exceeds the serializable depth 255");let n=this;for(let r of a){let c=/^(\d+)('?)$/.exec(r),o=c&&c[1];if(!c||c.length!==3||typeof o!="string")throw new Error("invalid child index: "+r);let i=+o;if(!Number.isSafeInteger(i)||i>=oa)throw new Error("Invalid index");c[2]==="'"&&(i+=oa),n=n.deriveChild(i)}return n}deriveChild(t){return this._deriveChild(t)}_deriveChild(t,a){if(!this._publicKey||!this._chainCode)throw new Error("No publicKey or chainCode set");let n=st(t,"index");if(t>=oa){let u=this._privateKey;if(!u)throw new Error("Could not derive hardened child key");n=kt(Uint8Array.of(0),u,n)}else n=kt(this._publicKey,n);let r=a||cn(hr,this._chainCode,n);xe(r,64);let c=r.slice(0,32),o=r.slice(32),i={versions:this.versions,chainCode:o,depth:this.depth+1,parentFingerprint:this.fingerprint,index:t};if(i.depth>Dr)throw new Error("HDKey: depth exceeds the serializable value 255");let l=()=>{let u=this._privateKey?4294967295:oa-1;if(t>=u)throw new Error(`HDKey: cannot retry child derivation at index ${t}`);return this.deriveChild(t+1)},d=zt.fromBytes(c,!0);if(!zt.isValid(d))return l();if(this._privateKey){let u=zt.create(zt.fromBytes(this._privateKey)+d);if(!zt.isValidNot0(u))return l();i.privateKey=zt.toBytes(u)}else{let u=dn.fromBytes(this._publicKey),h=d===0n?u:u.add(dn.BASE.multiply(d));if(h.equals(dn.ZERO))return l();i.publicKey=h.toBytes(!0)}return new e(i)}sign(t){if(!this._privateKey)throw new Error("No privateKey set!");return xe(t,32),Dt.sign(t,this._privateKey,{prehash:!1})}verify(t,a){if(xe(t,32),xe(a,64),!this._publicKey)throw new Error("No publicKey set!");return Dt.verify(a,t,this._publicKey,{prehash:!1})}wipePrivateData(){return this._privateKey&&(this._privateKey.fill(0),this._privateKey=void 0),this}toJSON(){return this.toPrivateJSON()}toPrivateJSON(){return{xpriv:this.privateExtendedKey,xpub:this.publicExtendedKey}}serialize(t,a){if(!this._chainCode)throw new Error("No chainCode set");return xe(a,33),kt(st(t,"version"),new Uint8Array([this.depth]),st(this.parentFingerprint,"parentFingerprint"),st(this.index,"index"),this._chainCode,a)}};var Sd=e=>e/2**32|0,Rd=e=>e>>>0;function ls(e,t,a,n){let r=Sd(a),c=Rd(a);e.setUint32(t,n?c:r,n),e.setUint32(t+4,n?r:c,n)}function sa(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in e&&e.BYTES_PER_ELEMENT===1}var un=e=>e?`"${e}" `:"";function Oe(e,t=""){if(typeof e!="number")throw new TypeError(un(t)+"expected number, got "+typeof e);if(!Number.isSafeInteger(e)||e<0)throw new RangeError(un(t)+"expected integer >= 0, got "+e);return e}function ca(e,t="outputLen"){if(Oe(e,t),e>=2**29)throw new RangeError(un(t)+"expected fewer than 2^29 bytes");return e}function us(e,t=""){if(typeof e!="boolean")throw new TypeError(un(t)+"expected boolean, got type="+typeof e);return e}function Pe(e,t,a=""){if(sa(e)&&(t===void 0||e.length===t))return e;t!==void 0&&Oe(t,"length");let n=sa(e),r=t!==void 0?` of length ${t}`:"",c=n?`length=${e.length}`:`type=${typeof e}`,o=un(a)+"expected Uint8Array"+r+", got "+c;throw n?new RangeError(o):new TypeError(o)}function la(e){if(typeof e!="function"||typeof e.create!="function")throw new TypeError("expected hash wrapped by utils.createHasher");if(Object.prototype.hasOwnProperty.call(e,"tupleMode")&&e.tupleMode)throw new TypeError("expected a byte-stream hash");if(Oe(e.outputLen),Oe(e.blockLen),e.outputLen<1||e.blockLen<1)throw new Error("hash blockLen / outputLen must be >= 1")}function Et(e,t=!0){if(t!==!0&&t!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof t);if(e.destroyed)throw new Error("hash was destroyed");if(t&&e.finished)throw new Error("digest() was already called")}function da(e,t){Pe(e,void 0,"output");let a=t.outputLen;if(!(e.length>=a))throw new RangeError('"output" expected length >= '+a)}function fn(...e){for(let t=0;t<e.length;t++)e[t].fill(0)}function Pr(e){return new DataView(e.buffer,e.byteOffset,e.byteLength)}var fs=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",_d=Array.from({length:256},(e,t)=>t.toString(16).padStart(2,"0"));function ua(e){if(Pe(e),fs)return e.toHex();let t=[],a="";for(let n of e)t.push(_d[n]),t.length===4096&&(a+=t.join(""),t.length=0);return a+t.join("")}function ds(e){return e>=48&&e<=57?e-48:e>=65&&e<=70?e-55:e>=97&&e<=102?e-87:void 0}function Kr(e){if(typeof e!="string")throw new TypeError("hex string expected, got "+typeof e);if(fs)try{return Uint8Array.fromHex(e)}catch(r){throw r instanceof SyntaxError?new RangeError(r.message):r}let t=e.length,a=t/2;if(t%2)throw new RangeError("hex string expected, got unpadded hex of length "+t);let n=new Uint8Array(a);for(let r=0,c=0;r<a;r++,c+=2){let o=ds(e.charCodeAt(c)),i=ds(e.charCodeAt(c+1));if(o===void 0||i===void 0){let l=e[c]+e[c+1];throw new RangeError('hex string expected, got non-hex character "'+l+'" at index '+c)}n[r]=o*16+i}return n}function hs(...e){let t=0;for(let n=0;n<e.length;n++){let r=e[n];Pe(r),t+=r.length}let a=new Uint8Array(t);for(let n=0,r=0;n<e.length;n++){let c=e[n];a.set(c,r),r+=c.length}return a}function ps(e,t){try{return ca(e.outputLen),e.update(t).digest()}catch(a){throw e.destroy(),a}}function gs(e){let t;try{return t=new Uint8Array(ca(e.outputLen)),e.digestInto(t),t}catch(a){throw t&&fn(t),e.destroy(),a}}function fa(e,t,a,n=!1){let r=Uint8Array.prototype,c=Object.getPrototypeOf,o=ArrayBuffer.isView,i=Object.prototype.hasOwnProperty,l=Object.getOwnPropertyDescriptor(c(r),Symbol.toStringTag).get;return Object.freeze(Object.assign((u,h)=>n&&h!==void 0||!o(u)||c(u)!==r||l.call(u)!=="Uint8Array"||i.call(u,"length")||i.call(u,"buffer")||i.call(u,"byteOffset")||i.call(u,"byteLength")||u.length>t?e(u,h):a(u,u.length),e))}function jd(e,t,a){let n=t(void 0);return e.outputLen=n.outputLen,e.blockLen=n.blockLen,e.canXOF=n.canXOF,e.create=r=>t(r),a&&Object.assign(e,a),Object.freeze(e)}function ha(e,t){return jd((n,r)=>{let c=e(r);try{return c.update(n).digest()}catch(o){throw c.destroy(),o}},e,t)}function ms(e=32){Oe(e,"bytesLength");let t=typeof globalThis=="object"?globalThis.crypto:null;if(typeof t?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");if(e>65536)throw new RangeError(`"bytesLength" expected <= 65536, got ${e}`);return t.getRandomValues(new Uint8Array(e))}var bs=e=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,e])});var Pt=class{constructor(t,a,n,r){L(this,"blockLen");L(this,"outputLen");L(this,"canXOF",!1);L(this,"padOffset");L(this,"isLE");L(this,"buffer");L(this,"view");L(this,"finished",!1);L(this,"length",0);L(this,"pos",0);L(this,"destroyed",!1);Oe(t,"blockLen"),Oe(a,"outputLen"),Oe(n,"padOffset"),us(r,"isLE"),this.blockLen=t,this.outputLen=a,this.padOffset=n,this.isLE=r,this.buffer=new Uint8Array(t),this.view=Pr(this.buffer)}update(t){Et(this),Pe(t);let{view:a,buffer:n,blockLen:r}=this,c=t.length,o=!1;for(let i=0;i<c;){let l=Math.min(r-this.pos,c-i);if(l===r){if(c-i<2*r&&t.byteLength-i>=r){n.set(c===r?t:t.subarray(i,i+r)),this.process(a,0),n.fill(0),i+=r,o=!0;continue}let d=Pr(t);for(;r<=c-i;i+=r)this.process(d,i);o=!0;continue}n.set(i===0&&l===c?t:t.subarray(i,i+l),this.pos),this.pos+=l,i+=l,this.pos===r&&(this.process(a,0),this.pos=0,o=!0)}return this.length+=t.length,o&&this.roundClean(),this}digestInto(t){Et(this),da(t,this),this.finished=!0;let{buffer:a,view:n,blockLen:r,isLE:c}=this,{pos:o}=this;a[o++]=128,a.fill(0,o),this.padOffset>r-o&&(this.process(n,0),a.fill(0)),ls(n,r-8,this.length*8,c),this.process(n,0),this.roundClean();let i=this.outputLen,l=i/4,d=this.get();if(i%4||l>d.length)throw new Error("invalid outputLen");for(let u=0,h=0;u<l;u++,h+=4){let s=d[u];c?(t[h]=s,t[h+1]=s>>>8,t[h+2]=s>>>16,t[h+3]=s>>>24):(t[h]=s>>>24,t[h+1]=s>>>16,t[h+2]=s>>>8,t[h+3]=s)}}digest(){let{buffer:t,outputLen:a}=this;this.digestInto(t);let n=t.slice(0,a);return this.destroy(),n}_cloneIntoMeta(t){let{buffer:a,length:n,finished:r,destroyed:c,pos:o}=this;return t.destroyed=c,t.finished=r,t.length=n,t.pos=o,o&&t.buffer.set(a),t}clone(){return this._cloneInto()}};function qr(e,t,a){let n=0;for(let r=2,c=0;c<e.length;r++){let o=2;for(;r%o;)o++;if(o===r){let i=t(r)%1*4294967296|0;e[c++]=i,n=(n<<5)-n+i|0}}if(n!==a)throw new Error("invalid SHA2 constants");return e}var Fr=qr(new Uint32Array(8),Math.sqrt,-1516613119);var ys=qr(new Int32Array(64),Math.cbrt,-366505483),pa=new Int32Array(new ArrayBuffer(64)),Ur=!1;function Dd(e,t,a){e[t]=a>>>24,e[t+1]=a>>>16,e[t+2]=a>>>8,e[t+3]=a}var zd=new Int32Array(8);function ws(e,t){let a=e[0],n=e[1],r=e[2],c=e[3],o=e[4],i=e[5],l=e[6],d=e[7],u=0,h=0;for(let s=0;s<64;s+=2){let f=s&15,E=t[f];if(s>=16){let N=t[f+1&15],R=t[f+14&15];E=(E+((N>>>7|N<<25)^(N>>>18|N<<14)^N>>>3)|0)+(t[f+9&15]+((R>>>17|R<<15)^(R>>>19|R<<13)^R>>>10)|0)|0,t[f]=E}u=((d+ys[s]|0)+E|0)+(l^o&(i^l))|0,u=u+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))|0,h=((a>>>2|a<<30)^(a>>>13|a<<19)^(a>>>22|a<<10))+(a&n^r&(a^n))|0,d=l,l=i,i=o,o=c+u|0,c=r,r=n,n=a,a=u+h|0;let w=s+1&15,T=t[w];if(s>=16){let N=t[w+1&15],R=t[w+14&15];T=(T+((N>>>7|N<<25)^(N>>>18|N<<14)^N>>>3)|0)+(t[w+9&15]+((R>>>17|R<<15)^(R>>>19|R<<13)^R>>>10)|0)|0,t[w]=T}u=((d+ys[s+1]|0)+T|0)+(l^o&(i^l))|0,u=u+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))|0,h=((a>>>2|a<<30)^(a>>>13|a<<19)^(a>>>22|a<<10))+(a&n^r&(a^n))|0,d=l,l=i,i=o,o=c+u|0,c=r,r=n,n=a,a=u+h|0}e[0]=a+e[0]|0,e[1]=n+e[1]|0,e[2]=r+e[2]|0,e[3]=c+e[3]|0,e[4]=o+e[4]|0,e[5]=i+e[5]|0,e[6]=l+e[6]|0,e[7]=d+e[7]|0}function Pd(e,t,a,n,r,c){c.set(a);for(let i=0;;i+=64){let l=Math.min(64,Math.max(0,t-i)),d=0;for(;d+4<=l;d+=4){let f=i+d;r[d>>>2]=e[f]<<24|e[f+1]<<16|e[f+2]<<8|e[f+3]}for(let f=d>>>2;f<16;f++)r[f]=0;let u=0,h=24;for(;d<l;d++,h-=8)u|=e[i+d]<<h;t>=i&&l<64&&(r[d>>>2]=u|128<<h);let s=t-i<56;if(s&&(r[15]=t*8),ws(c,r),s)break}let o=new Uint8Array(n);for(let i=0;i<n;i+=4)Dd(o,i,c[i>>>2]);return o}function Kd(e,t,a,n){let r=!Ur,c=r?pa:new Int32Array(16),o=r?zd:new Int32Array(8);r&&(Ur=!0);try{return Pd(e,t,a,n,c,o)}finally{for(let i=0;i<16;i++)c[i]=0;for(let i=0;i<8;i++)o[i]=0;r&&(Ur=!1)}}function qd(e,t){let a=e.outputLen;return fa(e,119,(n,r)=>Kd(n,r,t,a))}var Vr=class extends Pt{constructor(a,n){super(64,a,8,!1);L(this,"S");let r=new Int32Array(8);r.set(n),this.S=r}get(){return this.S}_cloneInto(a){return(a||(a=new this.constructor)).S.set(this.S),this._cloneIntoMeta(a)}process(a,n){for(let r=0;r<16;r++,n+=4)pa[r]=a.getInt32(n,!1);ws(this.S,pa)}roundClean(){for(let a=0;a<16;a++)pa[a]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let a=0;a<8;a++)this.S[a]=0}},Gr=class extends Vr{constructor(){super(32,Fr)}};var ct=qd(ha(()=>new Gr,bs(1)),Fr);function ma(e,t,a=()=>{}){if(!Array.isArray(e))throw new TypeError(`"${t}" expected array, got type=${typeof e}`);for(let n=0;n<e.length;n++)a(e[n],`${t}[${n}]`);return e}var ke=(e,t,a)=>Pe(e,t,a),ut=Oe;function xs(e,t=""){if(typeof e!="string"){let a=t&&`"${t}" `;throw new TypeError(a+"expected string, got type="+typeof e)}return e}function lt(e,t="object"){if(e===null||typeof e!="object"||Array.isArray(e)||ArrayBuffer.isView(e)||Object.prototype.toString.call(e)!=="[object Object]")throw new TypeError(t==="object"?"expected valid options object":`"${t}" expected object, got type=${typeof e}`);return e}var ks=(e,t)=>Object.prototype.hasOwnProperty.call(e,t);function ge(e,t){let a=e;if(ks(a,t))return e[t];if(t in a){for(let n=Object.getPrototypeOf(a);n!==null;n=Object.getPrototypeOf(n))if(ks(n,t)){if(n===Object.prototype)return;throw new TypeError(`param "${String(t)}" is invalid: expected own property`)}}}function Ct(e,t){if(typeof e!="function")throw new TypeError(`"${t}" is invalid: expected function, got ${typeof e}`);return e}var Yr=ua,Xe=(...e)=>hs(...e),ba=e=>Kr(e),Kt=sa,ya=e=>ms(e),ga=BigInt(0),vs=BigInt(1),Fd=e=>e?`"${e}" `:"";function Ie(e,t=""){if(typeof e!="boolean")throw new TypeError(Fd(t)+"expected boolean, got type="+typeof e);return e}function wa(e){if(typeof e=="bigint"){if(!dt(e))throw new RangeError("positive bigint expected, got "+e)}else ut(e);return e}function hn(e,t=""){if(typeof e!="number"){let a=t&&`"${t}" `;throw new TypeError(a+"expected number, got type="+typeof e)}if(!Number.isSafeInteger(e)){let a=t&&`"${t}" `;throw new RangeError(a+"expected safe integer, got "+e)}}function pn(e){let t=wa(e).toString(16);return t.length&1?"0"+t:t}function Ts(e){if(typeof e!="string")throw new TypeError("hex string expected, got "+typeof e);return e===""?ga:BigInt("0x"+e)}function Ke(e){return Ts(ua(e))}function $r(e){return Ts(ua(Ud(Pe(e)).reverse()))}function ka(e,t){if(Oe(t),t===0)throw new Error("zero output length is invalid");e=wa(e);let a=t*2,n=e.toString(16);if(n.length>a)throw new RangeError("number is too large");return Kr(n.padStart(a,"0"))}function Zr(e,t){return ka(e,t).reverse()}function Ud(e){return Uint8Array.from(ke(e))}function dt(e){return typeof e=="bigint"&&ga<=e}function Jr(e,t,a){return dt(e)&&dt(t)&&dt(a)&&t<=e&&e<a}function Xr(e,t,a,n){if(!Jr(t,a,n))throw new RangeError("expected valid "+e+": "+a+" <= n < "+n+", got "+t)}function qt(e){if(e<ga)throw new Error("expected non-negative bigint, got "+e);return e===ga?0:e.toString(2).length}var gn=e=>(ut(e,"n"),(vs<<BigInt(e))-vs);function Es(e,t,a){if(Oe(e,"hashLen"),Oe(t,"qByteLen"),typeof a!="function")throw new TypeError("hmacFn must be a function");let n=T=>new Uint8Array(T),r=Uint8Array.of(),c=Uint8Array.of(0),o=Uint8Array.of(1),i=1e3,l=n(e),d=n(e),u=0,h=()=>{l.fill(1),d.fill(0),u=0},s=(...T)=>a(d,Xe(l,...T)),f=(T=r)=>{d=s(c,T),l=s(),T.length!==0&&(d=s(o,T),l=s())},E=()=>{if(u++>=i)throw new Error("drbg: tried max amount of iterations");let T=0,N=[];for(;T<t;){l=s();let R=l.slice();N.push(R),T+=l.length}return Xe(...N)};return(T,N)=>{h(),f(T);let R;for(;(R=N(E()))===void 0;)f();return h(),R}}function je(e,t={},a={},n="object"){lt(e,n),lt(t,"fields"),lt(a,"optFields");function r(o,i,l){let d=n==="object"?`param "${String(o)}"`:`"${n}.${String(o)}"`,u;if(!l&&i==="function")u=e[o];else try{u=ge(e,o)}catch{throw new TypeError(`${d} is invalid: expected own property`)}if(l&&u===void 0)return;let h=typeof u;if(h!==i||u===null)throw new TypeError(`${d} is invalid: expected ${i}, got ${h}`)}let c=(o,i)=>Object.entries(o).forEach(([l,d])=>r(l,d,i));c(t,!1),c(a,!0)}var ve=BigInt(0),fe=BigInt(1),ft=BigInt(2),Os=BigInt(3),Qr=BigInt(4),Is=BigInt(5),Vd=BigInt(7),Ns=BigInt(8),Gd=BigInt(9),Yd=BigInt(15),Hs=BigInt(16),$d=BigInt("0x10000000000000000");function Me(e,t){if(t<=ve)throw new Error("mod: expected positive modulus, got "+t);let a=e%t;return a>=ve?a:t+a}function Ls(e,t,a){if(a<=fe)throw new Error("pow: expected modulus > 1, got "+a);if(typeof t!="bigint")throw new TypeError("invalid exponent: expected bigint, got "+typeof t);if(t<ve)throw new Error("invalid exponent, negatives unsupported");if(t===ve)return fe;if(t===fe)return e;let n=e%a;if(n<ve&&(n+=a),t<$d){let i=fe;for(;t>ve;)t&fe&&(i=i*n%a),n=n*n%a,t>>=fe;return i}let r=[];for(;t>ve;)r.push(Number(t&Yd)),t>>=Qr;let c=new Array(16);c[0]=fe,c[1]=n;for(let i=2;i<16;i++)c[i]=c[i-1]*n%a;let o=c[r[r.length-1]];for(let i=r.length-2;i>=0;i--){o=o*o%a,o=o*o%a,o=o*o%a,o=o*o%a;let l=r[i];l!==0&&(o=o*c[l]%a)}return o}function Se(e,t,a){if(a<=fe)throw new Error("pow2: expected modulus > 1, got "+a);if(t<ve)throw new Error("pow2: expected non-negative exponent, got "+t);let n=e;for(;t-- >ve;)n*=n,n%=a;return n}function Cs(e,t){if(e===ve)throw new Error("invert: expected non-zero number");if(t<=fe)throw new Error("invert: expected modulus > 1, got "+t);let a=Me(e,t),n=t,r=ve,c=fe;for(;a!==ve;){let i=n/a,l=n-a*i,d=r-c*i;n=a,a=l,r=c,c=d}if(n!==fe)throw new Error("invert: does not exist");return Me(r,t)}function Ms(e,t){if(t<=fe)throw new Error("invertCt: expected prime modulus > 1, got "+t);let a=Me(e,t);if(a===ve)throw new Error("invertCt: expected non-zero number");let n=Ls(a,t-ft,t);if(Me(a*n,t)!==fe)throw new Error("invertCt: does not exist");return n}function Wr(e,t,a){let n=e;if(!n.eql(n.sqr(t),a))throw new Error("Cannot find square root")}function eo(e,t){if((e&fe)===ve)throw new Error(t+": expected odd modulus, got "+e)}function Ss(e,t){let a=e,n=(a.ORDER+fe)/Qr,r=a.pow(t,n);return Wr(a,r,t),r}function Zd(e,t){let a=e,n=(a.ORDER-Is)/Ns,r=a.mul(t,ft),c=a.pow(r,n),o=a.mul(t,c),i=a.mul(a.mul(o,ft),c),l=a.mul(o,a.sub(i,a.ONE));return Wr(a,l,t),l}function Jd(e){let t=Ut(e),a=Rs(e),n=a(t,t.neg(t.ONE)),r=a(t,n),c=a(t,t.neg(n)),o=(e+Vd)/Hs;return((i,l)=>{let d=i,u=d.pow(l,o),h=d.mul(u,n),s=d.mul(u,r),f=d.mul(u,c),E=d.eql(d.sqr(h),l),w=d.eql(d.sqr(s),l);u=d.cmov(u,h,E),h=d.cmov(f,s,w);let T=d.eql(d.sqr(h),l),N=d.cmov(u,h,T);return Wr(d,N,l),N})}function Rs(e){if(e<Os)throw new Error("sqrt is not defined for small field");eo(e,"tonelliShanks");let t=e-fe,a=0;for(;t%ft===ve;)t/=ft,a++;let n=ft,r=Ut(e);for(;Bs(r,n)===1;)if(n++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(a===1)return Ss;let c=r.pow(n,t),o=(t+fe)/ft;return function(l,d){let u=l;if(u.is0(d))return d;if(Bs(u,d)!==1)throw new Error("Cannot find square root");let h=a,s=u.mul(u.ONE,c),f=u.pow(d,t),E=u.pow(d,o);for(;!u.eql(f,u.ONE);){if(u.is0(f))throw new Error("Cannot find square root: probably non-prime P");let w=1,T=u.sqr(f);for(;!u.eql(T,u.ONE);)if(w++,T=u.sqr(T),w===h)throw new Error("Cannot find square root");let N=fe<<BigInt(h-w-1),R=u.pow(s,N);h=w,s=u.sqr(R),f=u.mul(f,s),E=u.mul(E,R)}return E}}function Xd(e){return eo(e,"Fp.sqrt"),e%Qr===Os?Ss:e%Ns===Is?Zd:e%Hs===Gd?Jd(e):Rs(e)}var Qd=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function Ft(e){if(lt(e,"field"),typeof e.ORDER!="bigint")throw new TypeError('param "ORDER" is invalid: expected bigint, got '+typeof e.ORDER);hn(e.BYTES,"BYTES"),hn(e.BITS,"BITS");for(let t of Qd)Ct(e[t],"field."+t);if(e.BYTES<1||e.BITS<1)throw new Error("invalid field: expected BYTES/BITS > 0");if(e.ORDER<=fe)throw new Error("invalid field: expected ORDER > 1, got "+e.ORDER);return e}function to(e,t,a=!1){Ft(e),ma(t,"nums"),Ie(a,"passZero");let n=e,r=new Array(t.length).fill(a?n.ZERO:void 0),c=t.reduce((i,l,d)=>n.is0(l)?i:(r[d]=i,n.mul(i,l)),n.ONE),o=n.inv(c);return t.reduceRight((i,l,d)=>n.is0(l)?i:(r[d]=n.mul(i,r[d]),n.mul(i,l)),o),r}function Bs(e,t){Ft(e);let a=e;eo(a.ORDER,"FpLegendre");let n=(a.ORDER-fe)/ft,r=a.pow(t,n),c=a.eql(r,a.ONE),o=a.eql(r,a.ZERO),i=a.eql(r,a.neg(a.ONE));if(!c&&!o&&!i)throw new Error("invalid Legendre symbol result");return c?1:o?0:-1}function Wd(e,t){if(t!==void 0&&ut(t),e<=ve)throw new Error("invalid n length: expected positive n, got "+e);if(t!==void 0&&t<1)throw new Error("invalid n length: expected positive bit length, got "+t);let a=qt(e);if(t!==void 0&&t<a)throw new Error(`invalid n length: expected nBitLength (${t}) >= bitLen(n) (${a})`);let n=t!==void 0?t:a,r=Math.ceil(n/8);return{nBitLength:n,nByteLength:r}}var As=new WeakMap,va=class{constructor(t,a={}){L(this,"ORDER");L(this,"BITS");L(this,"BYTES");L(this,"isLE");L(this,"ZERO",ve);L(this,"ONE",fe);L(this,"_lengths");L(this,"_mod");if(t<=fe)throw new Error("invalid field: expected ORDER > 1, got "+t);let n;this.isLE=!1,je(a,{},{BITS:"number",sqrt:"function",isLE:"boolean",allowedLengths:"object",modFromBytes:"boolean"});let r=ge(a,"BITS"),c=ge(a,"sqrt"),o=ge(a,"isLE"),i=ge(a,"allowedLengths"),l=ge(a,"modFromBytes");typeof r=="number"&&(n=r),typeof c=="function"&&Object.defineProperty(this,"sqrt",{value:c,enumerable:!0}),typeof o=="boolean"&&(this.isLE=o),i&&(this._lengths=Object.freeze(i.slice())),typeof l=="boolean"&&(this._mod=l);let{nBitLength:d,nByteLength:u}=Wd(t,n);if(u>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=t,this.BITS=d,this.BYTES=u,Object.freeze(this)}create(t){return Me(t,this.ORDER)}isValid(t){if(typeof t!="bigint")throw new TypeError("invalid field element: expected bigint, got "+typeof t);return ve<=t&&t<this.ORDER}is0(t){return t===ve}isValidNot0(t){return!this.is0(t)&&this.isValid(t)}isOdd(t){return(t&fe)===fe}neg(t){return Me(-t,this.ORDER)}eql(t,a){return t===a}sqr(t){return Me(t*t,this.ORDER)}add(t,a){return Me(t+a,this.ORDER)}sub(t,a){return Me(t-a,this.ORDER)}mul(t,a){return Me(t*a,this.ORDER)}pow(t,a){return Ls(t,a,this.ORDER)}div(t,a){return Me(t*Cs(a,this.ORDER),this.ORDER)}sqrN(t){return t*t}addN(t,a){return t+a}subN(t,a){return t-a}mulN(t,a){return t*a}inv(t){return Cs(t,this.ORDER)}sqrt(t){let a=As.get(this);return a||As.set(this,a=Xd(this.ORDER)),a(this,t)}toBytes(t){return this.isLE?Zr(t,this.BYTES):ka(t,this.BYTES)}fromBytes(t,a=!1){ke(t),Ie(a,"skipValidation");let{_lengths:n,BYTES:r,isLE:c,ORDER:o,_mod:i}=this;if(n){if(t.length<1||!n.includes(t.length)||t.length>r)throw new Error("Field.fromBytes: expected "+n+" bytes, got "+t.length);let d=new Uint8Array(r);d.set(t,c?0:d.length-t.length),t=d}if(t.length!==r)throw new Error("Field.fromBytes: expected "+r+" bytes, got "+t.length);let l=c?$r(t):Ke(t);if(i&&(l=Me(l,o)),!a&&!this.isValid(l))throw new Error("invalid field element: outside of range 0..ORDER");return l}invertBatch(t){return to(this,t,!0)}cmov(t,a,n){return Ie(n,"condition"),n?a:t}};function Ut(e,t={}){return Object.freeze(va.prototype),new va(e,t)}function _s(e){if(typeof e!="bigint")throw new Error("field order must be bigint");if(e<=fe)throw new Error("field order must be greater than 1");let t=qt(e-fe);return Math.ceil(t/8)}function xa(e){let t=_s(e);return t+Math.ceil(t/2)}function Ta(e,t,a=!1){ke(e),Ie(a,"isLE");let n=e.length,r=_s(t),c=Math.max(xa(t),16);if(n<c||n>1024)throw new Error("expected "+c+"-1024 bytes of input, got "+n);let o=a?$r(e):Ke(e),i=Me(o,t-fe)+fe;return a?Zr(i,r):ka(i,r)}var ro=BigInt(0),mn=BigInt(1),eu=BigInt(4),no=16,js=128,tu=5,Ds=2**31;function Vt(e){let t=e;if(typeof t!="function")throw new TypeError('"Point" expected constructor, got type='+typeof e);Ct(t.fromAffine,"Point.fromAffine"),Ct(t.fromBytes,"Point.fromBytes"),Ct(t.fromHex,"Point.fromHex"),lt(t.BASE,"Point.BASE"),lt(t.ZERO,"Point.ZERO"),Ft(t.Fp),Ft(t.Fn)}function Ps(e,t){Vt(e),Ks(t,e);let a=to(e.Fp,t.map(n=>n.Z));return t.map((n,r)=>e.fromAffine(n.toAffine(a[r])))}function nu(e,t,a=1){if(ut(e,"windowSize"),e<a||e>t)throw new RangeError("invalid window size, expected ["+a+".."+t+"], got W="+e)}function au(e,t){let a=e*(4*t+128);if(a>Ds)throw new RangeError("invalid window size: table would need ~"+Math.ceil(a/2**20)+" MiB, max "+Ds/2**20+" MiB")}function oo(e,t){if(e!==void 0){Ct(e,"randomBytes");try{let a=e(t);if(!Kt(a)||a.length!==t)return}catch{return}return e}}function Ks(e,t){ma(e,"points"),e.forEach((a,n)=>{if(!(a instanceof t))throw new Error("invalid point at index "+n)})}function ru(e,t,a){if(!Array.isArray(e))throw new Error("array of scalars expected");e.forEach((n,r)=>{if(!(a===void 0?t.isValid(n):dt(n)&&n<a))throw new Error("invalid scalar at index "+r)})}var qs=new WeakMap;function ao(e){return qs.get(e)||1}function ou(e,t){let a=e.double(),n=[e];for(let r=1;r<t;r++)n.push(n[r-1].add(a));return n}function iu(e,t){let a=2**t,n=a/2,r=BigInt(a-1),c=[];for(;e>ro;){let o=0;e&mn&&(o=Number(e&r),o>=n&&(o-=a),e-=BigInt(o)),c.push(o),e>>=mn}return c}function su(e,t,a){let n=2**t,r=n/2,c=BigInt(n-1),o=BigInt(t),i=[];for(let l=0;l<a;l++){let d=Number(e&c);e>>=o,d>r&&(d-=n,e+=mn),i.push(d)}if(e!==ro)throw new Error("invalid wnaf");return i}function cu(e,t,a){let n=0;for(let c of a)n=Math.max(n,c.length);let r=e;for(let c=n-1;c>=0;c--){c!==n-1&&(r=r.double());for(let o=0;o<a.length;o++){let i=a[o][c];if(i){let l=t[o][Math.abs(i)-1>>1];r=r.add(i<0?l.negate():l)}}}return r}var Ea=class{constructor(t,a){L(this,"Point");L(this,"BASE");L(this,"ZERO");L(this,"randomBytes");L(this,"wnafPrecomputes",new WeakMap);L(this,"baseCanBeBlinded");L(this,"bits");Vt(t),this.randomBytes=oo(a,no),this.Point=t,this.BASE=t.BASE,this.ZERO=t.ZERO,this.bits=t.Fn.BITS}buildWnafTable(t,a,n){let r=Math.ceil(n/a)+1,c=2**(a-1),o=[],i=t;for(let l=0;l<r;l++){let d=i;for(let u=0;u<c;u++)o.push(d),d=d.add(i);i=o[o.length-1].double()}return{W:a,bits:n,windows:r,comp:o}}wnafCachedCT(t,a){let{W:n,windows:r,comp:c}=t,o=2**(n-1),i=su(a,n,r),l=this.ZERO,d=this.BASE;for(let u=0;u<r;u++){let h=i[u],s=u*o,f=Math.abs(h)-1,E=c[s];for(let T=1;T<o;T++)E=T===f?c[s+T]:E;let w=E.negate();h===0?d=d.add(c[s]):l=l.add(h<0?w:E)}return{p:l,f:d}}getWnafPrecomputes(t,a,n,r){let c=this.wnafPrecomputes.get(a),o=c?.find(i=>i.W===t&&i.bits===n);return o||(o=this.buildWnafTable(a,t,n),typeof r=="function"&&(o={...o,comp:r(o.comp)}),c||(c=[],this.wnafPrecomputes.set(a,c)),c.push(o)),o}assertPoint(t){if(!(t instanceof this.Point))throw new TypeError('"point" expected Point instance, got type='+typeof t)}validateMulInput(t,a){if(this.assertPoint(t),!Jr(a,mn,this.Point.Fn.ORDER))throw new Error("invalid scalar")}runCT(t,a,n,r){let c=ao(t);return c===1?this.fixedWindowCT(t,a,n):this.wnafCachedCT(this.getWnafPrecomputes(c,t,n,r),a)}mulCT(t,a,n){return this.validateMulInput(t,a),this.runCT(t,a,this.bits,n)}mulCTBlinded(t,a,n){if(this.validateMulInput(t,a),this.randomBytes===void 0)throw new Error("randomBytes is required for scalar blinding");let r=this.Point.Fn.BITS+js,c=this.randomBytes(no);if(!Kt(c)||c.length!==no)throw new Error("randomBytes returned invalid byte array");c[0]=c[0]&63|128;let o=a+Ke(c)*this.Point.Fn.ORDER;return this.runCT(t,o,r,n)}fixedWindowCT(t,a,n){let r=tu,c=1<<r,o=gn(r),i=new Array(c);i[0]=this.ZERO;for(let u=1;u<c;u++)i[u]=i[u-1].add(t);let l=Math.ceil(n/r),d=this.ZERO;for(let u=l-1;u>=0;u--){if(u!==l-1)for(let f=0;f<r;f++)d=d.double();let h=Number(a>>BigInt(u*r)&o),s=i[0];for(let f=1;f<c;f++)s=f===h?i[f]:s;d=d.add(s)}return{p:d,f:d}}shouldBlind(t,a){return this.randomBytes===void 0?!1:a===mn?!0:t!==this.BASE?!1:(this.baseCanBeBlinded===void 0&&(this.baseCanBeBlinded=this.mulUnsafe(this.BASE,this.Point.Fn.ORDER).is0()),this.baseCanBeBlinded)}mulSecret(t,a,n,r){return this.shouldBlind(t,n)?this.mulCTBlinded(t,a,r):this.mulCT(t,a,r)}mulUnsafe(t,a,n){if(this.assertPoint(t),!dt(a))throw new Error("invalid scalar");let r=ao(t);if(r===1||a>=this.Point.Fn.ORDER)return Ca(this.Point,[t],[a],!0);let c=this.getWnafPrecomputes(r,t,this.bits,n);return this.wnafCachedCT(c,a).p}setWindowSize(t,a){this.assertPoint(t),nu(a,this.bits);let n=Math.ceil((this.bits+js)/a)+1;au(n*2**(a-1),this.Point.Fp.BYTES),qs.set(t,a),this.wnafPrecomputes.delete(t)}hasWindowSize(t){return ao(t)!==1}};function Ca(e,t,a,n=!1){if(Vt(e),Ks(t,e),Ie(n,"allowOversized"),ru(a,e.Fn,n?e.Fn.ORDER**eu:void 0),t.length!==a.length)throw new Error("arrays of points and scalars must have equal length");let r=t.map(o=>ou(o,4)),c=a.map(o=>iu(o,4));return cu(e.ZERO,r,c)}function zs(e,t,a){if(t){if(t.ORDER!==e)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return Ft(t),t}else return Ut(e,{isLE:a})}function Fs(e,t,a={},n){if(e!=="weierstrass"&&e!=="edwards")throw new Error('expected curve type "weierstrass" or "edwards"');if(n===void 0&&(n=e==="edwards"),!t||typeof t!="object")throw new Error(`expected valid ${e} CURVE object`);je(a);let r=e==="weierstrass"?"b":"d",c={};for(let l of["p","n","h","Gx","Gy","a",r]){let d=ge(t,l);d!==void 0&&(c[l]=d)}for(let l of["p","n","h"]){let d=c[l];if(!(dt(d)&&d!==ro))throw new Error(`CURVE.${l} must be positive bigint`)}let o=zs(c.p,ge(a,"Fp"),n),i=zs(c.n,ge(a,"Fn"),n);for(let l of["Gx","Gy","a",r])if(!o.isValid(c[l]))throw new Error(`CURVE.${l} must be valid field element of CURVE.Fp`);return t=Object.freeze({...t,...c}),{CURVE:t,Fp:o,Fn:i}}function Us(e,t){return function(n){let r=e(n);return{secretKey:r,publicKey:t(r)}}}var Ba=class{constructor(t,a){L(this,"oHash");L(this,"iHash");L(this,"blockLen");L(this,"outputLen");L(this,"canXOF",!1);L(this,"finished",!1);L(this,"destroyed",!1);if(la(t),Pe(a,void 0,"key"),this.iHash=t.create(),typeof this.iHash.update!="function")throw new Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let n=this.blockLen,r=new Uint8Array(n),c,o;try{if(a.length>n){let i=t.create();try{c=new Uint8Array(ca(i.outputLen)),i.update(a).digestInto(c)}finally{i.destroy()}}r.set(c??a);for(let i=0;i<r.length;i++)r[i]^=54;this.iHash.update(r),this.oHash=o=t.create();for(let i=0;i<r.length;i++)r[i]^=106;o.update(r)}catch(i){throw this.iHash.destroy(),o?.destroy(),i}finally{fn(r),c&&fn(c)}}update(t){return Et(this),this.iHash.update(t),this}digestInto(t){Et(this),da(t,this),this.finished=!0;let a=t.subarray(0,this.outputLen);this.iHash.digestInto(a),this.oHash.update(a),this.oHash.digestInto(a),this.destroy()}digest(){return Et(this),gs(this)}_cloneInto(t){let a=t;t||(t=Object.create(Object.getPrototypeOf(this),{}));let{oHash:n,iHash:r,finished:c,destroyed:o,blockLen:i,outputLen:l,canXOF:d}=this;return t=t,t.finished=c,t.destroyed=o,t.blockLen=i,t.outputLen=l,t.canXOF=d,t.oHash=n._cloneInto(a?.oHash),t.iHash=r._cloneInto(a?.iHash),t}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},Vs=(()=>{let e=((t,a,n)=>ps(new Ba(t,a),n));return e.create=(t,a)=>new Ba(t,a),e})();var lu=BigInt(0),io=class extends Error{constructor(t=""){super(t)}},Qe={Err:io,_tlv:{encode:(e,t)=>{let{Err:a}=Qe;if(hn(e,"tag"),e<0||e>255)throw new a("tlv.encode: wrong tag");if(xs(t,"data"),t.length&1)throw new a("tlv.encode: unpadded data");let n=t.length/2,r=pn(n);if(r.length/2&128)throw new a("tlv.encode: long form length too big");let c=n>127?pn(r.length/2|128):"";return pn(e)+c+r+t},decode(e,t){let{Err:a}=Qe;t=ke(t,void 0,"DER data");let n=0;if(e<0||e>255)throw new a("tlv.decode: wrong tag");if(t.length<2||t[n++]!==e)throw new a("tlv.decode: wrong tlv");let r=t[n++],c=!!(r&128),o=0;if(!c)o=r;else{let l=r&127;if(!l)throw new a("tlv.decode(long): indefinite length not supported");if(l>4)throw new a("tlv.decode(long): byte length is too big");let d=t.subarray(n,n+l);if(d.length!==l)throw new a("tlv.decode: length bytes not complete");if(d[0]===0)throw new a("tlv.decode(long): zero leftmost byte");for(let u of d)o=o<<8|u;if(n+=l,o<128)throw new a("tlv.decode(long): not minimal encoding")}let i=t.subarray(n,n+o);if(i.length!==o)throw new a("tlv.decode: wrong value length");return{v:i,l:t.subarray(n+o)}}},_int:{encode(e){let{Err:t}=Qe;if(wa(e),e<lu)throw new t("integer: negative integers are not allowed");let a=pn(e);if(Number.parseInt(a[0],16)&8&&(a="00"+a),a.length&1)throw new t("unexpected DER parsing assertion: unpadded hex");return a},decode(e){let{Err:t}=Qe;if(e.length<1)throw new t("invalid signature integer: empty");if(e[0]&128)throw new t("invalid signature integer: negative");if(e.length>1&&e[0]===0&&!(e[1]&128))throw new t("invalid signature integer: unnecessary leading zero");return Ke(e)}},toSig(e,t){let{Err:a,_int:n,_tlv:r}=Qe;if(t!==void 0&&(ut(t,"maxScalarBytes"),t<1))throw new a("invalid signature: maxScalarBytes must be positive");let c=ke(e,void 0,"signature"),{v:o,l:i}=r.decode(48,c);if(i.length)throw new a("invalid signature: left bytes after parsing");let{v:l,l:d}=r.decode(2,o),{v:u,l:h}=r.decode(2,d);if(h.length)throw new a("invalid signature: left bytes after parsing");if(t!==void 0&&(l.length>t||u.length>t))throw new a("invalid signature: integer too large");return{r:n.decode(l),s:n.decode(u)}},hexFromSig(e){let{_tlv:t,_int:a}=Qe;je(e,{r:"bigint",s:"bigint"},{},"sig");let n=t.encode(2,a.encode(e.r)),r=t.encode(2,a.encode(e.s)),c=n+r;return t.encode(48,c)}},Aa=(Object.freeze(Qe._tlv),Object.freeze(Qe._int),Object.freeze(Qe));var Gs=(e,t)=>(e+(e>=0?t:-t)/Ys)/t;function du(e,t,a){Xr("scalar",e,We,a);let[[n,r],[c,o]]=t,i=Gs(o*e,a),l=Gs(-r*e,a),d=e-i*n-l*c,u=-i*r-l*o,h=d<We,s=u<We;h&&(d=-d),s&&(u=-u);let f=gn(Math.ceil(qt(a)/2))+Bt;if(d<We||d>=f||u<We||u>=f)throw new Error("splitScalar (endomorphism): failed for k");return{k1neg:h,k1:d,k2neg:s,k2:u}}function co(e){if(typeof e!="string")throw new TypeError("Signature format must be a string, got type="+typeof e);if(!["compact","recovered","der"].includes(e))throw new RangeError('Signature format must be "compact", "recovered", or "der"');return e}function so(e,t){je(e);let a={};for(let n of Object.keys(t)){let r=ge(e,n);a[n]=r===void 0?t[n]:r}return Ie(a.lowS,"lowS"),Ie(a.prehash,"prehash"),a.format!==void 0&&co(a.format),a}var We=BigInt(0),Bt=BigInt(1),Ys=BigInt(2),Oa=BigInt(3),uu=BigInt(4);function $s(e,t={}){let a=Fs("weierstrass",e,t),n=a.Fp,r=a.Fn,c=a.CURVE,{h:o,n:i}=c;je(t,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object",randomBytes:"function"});let l=ge(t,"endo"),d=ge(t,"allowInfinityPoint"),u=ge(t,"clearCofactor"),h=ge(t,"isTorsionFree"),s=ge(t,"fromBytes"),f=ge(t,"toBytes"),E=ge(t,"randomBytes")??ya,w;if(l){let m=ge(l,"beta"),g=ge(l,"basises");if(!n.is0(c.a)||typeof m!="bigint"||!Array.isArray(g))throw new Error('invalid endo: expected "beta": bigint and "basises": array');w={beta:m,basises:g.map(y=>[...y])}}let T=Js(n,r);function N(){if(!n.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function R(m,g,y){if(g.is0()){if(!d)throw new RangeError("bad point: ZERO");return Uint8Array.of(0)}let{x:B,y:p}=g.toAffine(),b=n.toBytes(B);if(Ie(y,"isCompressed"),y){N();let x=!n.isOdd(p);return Xe(Zs(x),b)}else return Xe(Uint8Array.of(4),b,n.toBytes(p))}function G(m){ke(m,void 0,"Point");let{publicKey:g,publicKeyUncompressed:y}=T,B=m.length,p=m[0],b=m.subarray(1);if(d&&B===1&&p===0)return{x:n.ZERO,y:n.ZERO};if(B===g&&(p===2||p===3)){let x=n.fromBytes(b);if(!n.isValid(x))throw new RangeError("bad point: is not on curve, wrong x");let C=O(x),M;try{M=n.sqrt(C)}catch(D){let P=D instanceof Error?": "+D.message:"";throw new RangeError("bad point: is not on curve, sqrt error"+P)}if(n.is0(M))throw new RangeError("bad point: y=0");N();let z=n.isOdd(M);return(p&1)===1!==z&&(M=n.neg(M)),{x,y:M}}else if(B===y&&p===4){let x=n.BYTES,C=n.fromBytes(b.subarray(0,x)),M=n.fromBytes(b.subarray(x,x*2));if(!S(C,M))throw new RangeError("bad point: is not on curve");if(n.is0(M))throw new RangeError("bad point: y=0");return{x:C,y:M}}else throw new RangeError(`bad point: got length ${B}, expected compressed=${g} or uncompressed=${y}`)}let ne=f===void 0?R:f,Q=s===void 0?G:s,le=n.mul(c.b,Oa),A=n.is0(c.a)?m=>n.ZERO:m=>n.mul(c.a,m),_=n.eql(c.a,n.neg(n.mul(n.ONE,Oa))),k=c.b;function O(m){let g=n.sqr(m),y=n.mul(g,m);return n.add(n.add(y,n.mul(m,c.a)),c.b)}function S(m,g){let y=n.sqr(g),B=O(m);return n.eql(y,B)}if(!S(c.Gx,c.Gy))throw new Error("bad curve params: generator point");let F=n.mul(n.pow(c.a,Oa),uu),W=n.mul(n.sqr(c.b),BigInt(27));if(n.is0(n.add(F,W)))throw new Error("bad curve params: a or b");function U(m,g,y=!1){if(!n.isValid(g)||y&&n.is0(g))throw new RangeError(`bad point coordinate ${m}`);return typeof g=="object"&&g!==null?n.create(g):g}function J(m){if(!(m instanceof Z))throw new Error("Weierstrass Point expected")}function te(m){if(!w||!w.basises)throw new Error("no endo");return du(m,w.basises,r.ORDER)}function q(m,g,y,B){if(!r.isValid(B))throw new RangeError("invalid scalar: out of range");if(w){let{k1neg:p,k1:b,k2neg:x,k2:C}=te(B),M=new Z(n.mul(y.X,w.beta),y.Y,y.Z);m.push(p?y.negate():y,x?M.negate():M),g.push(b,C)}else m.push(y),g.push(B)}let X=new WeakSet,I=class I{constructor(g,y,B){L(this,"X");L(this,"Y");L(this,"Z");this.X=U("x",g),this.Y=U("y",y,!0),this.Z=U("z",B),Object.freeze(this)}static CURVE(){return c}static fromAffine(g){let{x:y,y:B}=g||{};if(!g||!n.isValid(y)||!n.isValid(B))throw new Error("invalid affine point");if(g instanceof I)throw new Error("projective point not allowed");return n.is0(y)&&n.is0(B)?I.ZERO:new I(y,B,n.ONE)}static fromBytes(g){let y=I.fromAffine(Q(ke(g,void 0,"point")));return y.assertValidity(),y}static fromHex(g){return I.fromBytes(ba(g))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(g=6,y=!0){return Ie(y,"isLazy"),ie.setWindowSize(this,g),y||this.multiply(Oa),this}assertValidity(){let g=this;if(g.is0()){if(d&&n.is0(g.X)&&n.is0(g.Z))return;throw new RangeError("bad point: ZERO")}if(X.has(g))return;let{X:y,Y:B,Z:p}=g,b=n.sqr(p),x=n.mul(n.sqr(B),p),C=n.mul(n.sqr(y),y),M=n.add(n.add(C,A(n.mul(y,b))),n.mul(c.b,n.mul(b,p)));if(!n.eql(x,M))throw new RangeError("bad point: equation left != right");if(!g.isTorsionFree())throw new RangeError("bad point: not in prime-order subgroup");X.add(g)}hasEvenY(){let{y:g}=this.toAffine();if(!n.isOdd)throw new Error("Field doesn't support isOdd");return!n.isOdd(g)}equals(g){J(g);let{X:y,Y:B,Z:p}=this,{X:b,Y:x,Z:C}=g,M=n.eql(n.mul(y,C),n.mul(b,p)),z=n.eql(n.mul(B,C),n.mul(x,p));return M&&z}negate(){return new I(this.X,n.neg(this.Y),this.Z)}double(){let{X:g,Y:y,Z:B}=this;if(_){let D=n.sqr(g),P=n.sqr(y),K=n.sqr(B),$=n.mul(g,y);$=n.addN($,$);let H=n.mul(g,B);H=n.addN(H,H);let V=n.mul(k,K);V=n.subN(V,H);let Y=n.addN(V,V);return V=n.addN(Y,V),Y=n.subN(P,V),V=n.addN(P,V),V=n.mul(Y,V),Y=n.mul(Y,$),$=n.addN(K,K),K=n.addN(K,$),H=n.mul(k,H),H=n.subN(H,K),H=n.subN(H,D),$=n.addN(H,H),H=n.addN(H,$),$=n.addN(D,D),D=n.addN($,D),D=n.subN(D,K),D=n.mul(D,H),V=n.add(V,D),D=n.mul(y,B),D=n.addN(D,D),H=n.mul(D,H),Y=n.sub(Y,H),H=n.mul(D,P),H=n.add(H,H),H=n.add(H,H),new I(Y,V,H)}let p=n.ZERO,b=n.ZERO,x=n.ZERO,C=n.mul(g,g),M=n.mul(y,y),z=n.mul(B,B),j=n.mul(g,y);return j=n.add(j,j),x=n.mul(g,B),x=n.add(x,x),p=A(x),b=n.mul(le,z),b=n.add(p,b),p=n.sub(M,b),b=n.add(M,b),b=n.mul(p,b),p=n.mul(j,p),x=n.mul(le,x),z=A(z),j=n.sub(C,z),j=A(j),j=n.add(j,x),x=n.add(C,C),C=n.add(x,C),C=n.add(C,z),C=n.mul(C,j),b=n.add(b,C),z=n.mul(y,B),z=n.add(z,z),C=n.mul(z,j),p=n.sub(p,C),x=n.mul(z,M),x=n.add(x,x),x=n.add(x,x),new I(p,b,x)}add(g){J(g);let{X:y,Y:B,Z:p}=this,{X:b,Y:x,Z:C}=g;if(_){let Y=n.mul(y,b),ae=n.mul(B,x),se=n.mul(p,C),be=n.addN(y,B),he=n.addN(b,x);be=n.mul(be,he),he=n.addN(Y,ae),be=n.subN(be,he),he=n.addN(B,p);let re=n.addN(x,C);he=n.mul(he,re),re=n.addN(ae,se),he=n.subN(he,re),re=n.addN(y,p);let oe=n.addN(b,C);re=n.mul(re,oe),oe=n.addN(Y,se),oe=n.subN(re,oe);let me=n.mul(k,se);return re=n.subN(oe,me),me=n.addN(re,re),re=n.addN(re,me),me=n.subN(ae,re),re=n.addN(ae,re),oe=n.mul(k,oe),ae=n.addN(se,se),se=n.addN(ae,se),oe=n.subN(oe,se),oe=n.subN(oe,Y),ae=n.addN(oe,oe),oe=n.addN(ae,oe),ae=n.addN(Y,Y),Y=n.addN(ae,Y),Y=n.subN(Y,se),ae=n.mul(he,oe),se=n.mul(Y,oe),oe=n.mul(re,me),oe=n.add(oe,se),re=n.mul(be,re),re=n.sub(re,ae),me=n.mul(he,me),ae=n.mul(be,Y),me=n.add(me,ae),new I(re,oe,me)}let M=n.ZERO,z=n.ZERO,j=n.ZERO,D=n.mul(y,b),P=n.mul(B,x),K=n.mul(p,C),$=n.add(y,B),H=n.add(b,x);$=n.mul($,H),H=n.add(D,P),$=n.sub($,H),H=n.add(y,p);let V=n.add(b,C);return H=n.mul(H,V),V=n.add(D,K),H=n.sub(H,V),V=n.add(B,p),M=n.add(x,C),V=n.mul(V,M),M=n.add(P,K),V=n.sub(V,M),j=A(H),M=n.mul(le,K),j=n.add(M,j),M=n.sub(P,j),j=n.add(P,j),z=n.mul(M,j),P=n.add(D,D),P=n.add(P,D),K=A(K),H=n.mul(le,H),P=n.add(P,K),K=n.sub(D,K),K=A(K),H=n.add(H,K),D=n.mul(P,H),z=n.add(z,D),D=n.mul(V,H),M=n.mul($,M),M=n.sub(M,D),D=n.mul($,P),j=n.mul(V,j),j=n.add(j,D),new I(M,z,j)}subtract(g){return J(g),this.add(g.negate())}is0(){return this.equals(I.ZERO)}multiply(g){if(!r.isValidNot0(g))throw new RangeError("invalid scalar: out of range");let{p:y,f:B}=ie.mulSecret(this,g,o,ce);return ce([y,B])[0]}multiplyUnsafe(g){let y=this,B=g;if(!r.isValid(B))throw new RangeError("invalid scalar: out of range");if(B===We||y.is0())return I.ZERO;if(B===Bt)return y;if(ie.hasWindowSize(this))return ie.mulUnsafe(y,B,ce);let p=[],b=[];return q(p,b,y,B),Ca(I,p,b)}mulAddUnsafe(g,y,B){J(y);let p=[],b=[];return q(p,b,this,g),q(p,b,y,B),Ca(I,p,b)}toAffine(g){let y=this,B=g;if(B!=null&&!n.isValid(B))throw new RangeError('"invertedZ" expected valid field element');let{X:p,Y:b,Z:x}=y;if(n.eql(x,n.ONE))return{x:p,y:b};let C=y.is0();B==null&&(B=C?n.ONE:n.inv(x));let M=n.mul(p,B),z=n.mul(b,B),j=n.mul(x,B);if(C)return{x:n.ZERO,y:n.ZERO};if(!n.eql(j,n.ONE))throw new Error("invZ was invalid");return{x:M,y:z}}isTorsionFree(){return o===Bt?!0:h?h(I,this):ie.mulUnsafe(this,i).is0()}clearCofactor(){return o===Bt?this:u?u(I,this):o<r.ORDER?this.multiplyUnsafe(o):ie.mulUnsafe(this,o,ce)}isSmallOrder(){return o===Bt?this.is0():this.clearCofactor().is0()}toBytes(g=!0){return Ie(g,"isCompressed"),this.assertValidity(),ne(I,this,g)}toHex(g=!0){return Yr(this.toBytes(g))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}};L(I,"BASE",new I(c.Gx,c.Gy,n.ONE)),L(I,"ZERO",new I(n.ZERO,n.ONE,n.ZERO)),L(I,"Fp",n),L(I,"Fn",r);let Z=I,ce=m=>Ps(Z,m),ie=new Ea(Z,E);return ie.bits>=6&&Z.BASE.precompute(6),Object.freeze(Z.prototype),Object.freeze(Z),Z}function Zs(e){return Uint8Array.of(e?2:3)}function Js(e,t){return{secretKey:t.BYTES,publicKey:1+e.BYTES,publicKeyUncompressed:1+2*e.BYTES,publicKeyHasPrefix:!0,signature:2*t.BYTES}}function fu(e,t={}){Vt(e),je(t,{},{randomBytes:"function"});let{Fn:a}=e,n=ge(t,"randomBytes")??ya,r=Object.assign(Js(e.Fp,a),{seed:Math.max(xa(a.ORDER),16)});function c(f){try{let E=a.fromBytes(f);return a.isValidNot0(E)}catch{return!1}}function o(f,E){let{publicKey:w,publicKeyUncompressed:T}=r;E!==void 0&&Ie(E,"isCompressed");try{let N=f.length;return E===!0&&N!==w||E===!1&&N!==T?!1:!e.fromBytes(f).is0()}catch{return!1}}function i(f){return f=f===void 0?n(r.seed):f,Ta(ke(f,r.seed,"seed"),a.ORDER)}function l(f,E=!0){return e.BASE.multiply(a.fromBytes(f)).toBytes(E)}function d(f){let{secretKey:E,publicKey:w,publicKeyUncompressed:T}=r,N=a._lengths;if(!Kt(f))return;let R=ke(f,void 0,"key").length,G=R===w||R===T,ne=R===E||!!N?.includes(R);if(!(G&&ne))return G}function u(f,E,w=!0){if(d(f)===!0)throw new Error("first arg must be private key");if(d(E)===!1)throw new Error("second arg must be public key");let T=a.fromBytes(f),N=e.fromBytes(E);if(N.is0())throw new Error("invalid public key: point at infinity");return N.multiply(T).toBytes(w)}let h={isValidSecretKey:c,isValidPublicKey:o,randomSecretKey:i},s=Us(i,l);return Object.freeze(h),Object.freeze(r),Object.freeze({getPublicKey:l,getSharedSecret:u,keygen:s,Point:e,utils:h,lengths:r})}function Xs(e,t,a={}){Vt(e);let n=t;la(n),je(a,{},{hmac:"function",lowS:"boolean",randomBytes:"function",bits2int:"function",bits2int_modN:"function"});let r=Object.create(null);for(let I of["hmac","lowS","randomBytes","bits2int","bits2int_modN"]){let m=ge(a,I);m!==void 0&&(r[I]=m)}let c=r.randomBytes===void 0?ya:r.randomBytes,o=r.hmac===void 0?(I,m)=>Vs(n,I,m):r.hmac,{Fp:i,Fn:l}=e,{ORDER:d,BITS:u}=l,h=xa(d),s=oo(c,h),{keygen:f,getPublicKey:E,getSharedSecret:w,utils:T,lengths:N}=fu(e,r),R={prehash:!0,lowS:typeof r.lowS=="boolean"?r.lowS:!0,format:"compact",extraEntropy:!1},G=d*Ys+Bt<i.ORDER;function ne(I){let m=d>>Bt;return I>m}function Q(I,m){if(!l.isValidNot0(m))throw new Error(`invalid signature ${I}: out of range 1..Point.Fn.ORDER`);return m}function le(){if(!i.isOdd)throw new Error("Field doesn't support isOdd")}function A(I,m,g){return le(),(I===g?0:2)|Number(i.isOdd(m))}function _(){if(G)throw new Error('"recovered" sig type is not supported for cofactor >2 curves')}function k(I,m){co(m);let g=N.signature,y=m==="compact"?g:m==="recovered"?g+1:void 0;return ke(I,y)}class O{constructor(m,g,y){L(this,"r");L(this,"s");L(this,"recovery");if(this.r=Q("r",m),this.s=Q("s",g),y!=null){if(_(),![0,1,2,3].includes(y))throw new Error("invalid recovery id");this.recovery=y}Object.freeze(this)}static fromBytes(m,g=R.format){k(m,g);let y;if(g==="der"){if(m.length>2*l.BYTES+16)throw new Aa.Err("invalid signature: DER signature too long");let{r:x,s:C}=Aa.toSig(ke(m),l.BYTES+1);return new O(x,C)}g==="recovered"&&(y=m[0],g="compact",m=m.subarray(1));let B=N.signature/2,p=m.subarray(0,B),b=m.subarray(B,B*2);return new O(l.fromBytes(p),l.fromBytes(b),y)}static fromHex(m,g){return this.fromBytes(ba(m),g)}assertRecovery(){let{recovery:m}=this;if(m==null)throw new Error("invalid recovery id: must be present");return m}addRecoveryBit(m){return new O(this.r,this.s,m)}recoverPublicKey(m){let{r:g,s:y}=this,B=this.assertRecovery(),p=B===2||B===3?g+d:g;if(!i.isValid(p))throw new Error("invalid recovery id: sig.r+curve.n != R.x");let b=i.toBytes(p),x=e.fromBytes(Xe(Zs((B&1)===0),b)),C=l.inv(p),M=F(ke(m,void 0,"msgHash")),z=l.create(-M*C),j=l.create(y*C),D=e.BASE.mulAddUnsafe(z,x,j);if(D.is0())throw new Error("invalid recovery: point at infinify");return D.assertValidity(),D}hasHighS(){return ne(this.s)}toBytes(m=R.format){if(co(m),m==="der")return ba(Aa.hexFromSig(this));let{r:g,s:y}=this,B=l.toBytes(g),p=l.toBytes(y);return m==="recovered"?(_(),Xe(Uint8Array.of(this.assertRecovery()),B,p)):Xe(B,p)}toHex(m){return Yr(this.toBytes(m))}}Object.freeze(O.prototype),Object.freeze(O);let S=r.bits2int===void 0?function(m){if(m.length>8192)throw new Error("input is too large");let g=Ke(m),y=m.length*8-u;return y>0?g>>BigInt(y):g}:r.bits2int,F=r.bits2int_modN===void 0?function(m){return l.create(S(m))}:r.bits2int_modN,W=gn(u);function U(I){return Xr("num < 2^"+u,I,We,W),l.toBytes(I)}function J(I,m){return ke(I,void 0,"message"),m?ke(n(I),void 0,"prehashed message"):I}function te(I,m,g){let{lowS:y,prehash:B,extraEntropy:p,format:b}=so(g,R);I=J(I,B);let x=F(I),C=l.fromBytes(m);if(!l.isValidNot0(C))throw new Error("invalid private key");let M=[U(C),U(x)];if(p!==!1){let P=p===!0?c(N.secretKey):p;M.push(ke(P,void 0,"extraEntropy"))}let z=Xe(...M),j=x;function D(P){let K=S(P);if(!l.isValidNot0(K))return;let $=e.BASE.multiply(K).toAffine(),H=l.create($.x);if(H===We)return;let V;if(s!==void 0){let se=Ke(Ta(s(h),d)),be=l.inv(l.mul(se,K)),he=l.mul(se,j),re=l.mul(se,C);V=l.create(be*l.create(he+re*H))}else{let se=Ms(K,d);V=l.create(se*l.create(j+H*C))}if(V===We)return;let Y=A($.x,$.y,H),ae=V;return y&&ne(V)&&(ae=l.neg(V),Y^=1),new O(H,ae,G?void 0:Y)}return{seed:z,k2sig:D,format:b}}function q(I,m,g={}){let{seed:y,k2sig:B,format:p}=te(I,m,g);return Es(n.outputLen,l.BYTES,o)(y,B).toBytes(p)}let X;function Z(){if(X!==void 0)return X;let I=[],m=[[e.BASE,!0],[e.BASE,!1],[e.ZERO,!0]];for(let[g,y]of m)try{let B=g.toBytes(y).length;I.includes(B)||I.push(B)}catch{}return X=I}function ce(I,m,g,y={}){let{lowS:B,prehash:p,format:b}=so(y,R);g=ke(g,void 0,"publicKey");let x=Z();if(!x.includes(g.length))throw new RangeError(`"publicKey" expected Uint8Array of length ${x.join(" or ")}, got length=${g.length}`);if(m=J(m,p),!Kt(I)){let C=I instanceof O?", use sig.toBytes()":"";throw new TypeError("verify expects Uint8Array signature"+C)}k(I,b);try{let C=O.fromBytes(I,b),M=e.fromBytes(g);if(M.is0()||B&&C.hasHighS())return!1;let{r:z,s:j}=C,D=F(m),P=l.inv(j),K=l.create(D*P),$=l.create(z*P),H=e.BASE.mulAddUnsafe(K,M,$);if(H.is0())return!1;let V=H.toAffine();return!(l.create(V.x)!==z||b==="recovered"&&C.recovery!==A(V.x,V.y,z))}catch{return!1}}function ie(I,m,g={}){let{prehash:y}=so(g,R);return m=J(m,y),O.fromBytes(I,"recovered").recoverPublicKey(m).toBytes()}return Object.freeze({keygen:f,getPublicKey:E,getSharedSecret:w,utils:T,lengths:N,Point:e,sign:q,verify:ce,recoverPublicKey:ie,Signature:O,hash:n})}var uo={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},hu={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]};var Qs=BigInt(2);function pu(e){let t=uo.p,a=BigInt(3),n=BigInt(6),r=BigInt(11),c=BigInt(22),o=BigInt(23),i=BigInt(44),l=BigInt(88),d=e*e*e%t,u=d*d*e%t,h=Se(u,a,t)*u%t,s=Se(h,a,t)*u%t,f=Se(s,Qs,t)*d%t,E=Se(f,r,t)*f%t,w=Se(E,c,t)*E%t,T=Se(w,i,t)*w%t,N=Se(T,l,t)*T%t,R=Se(N,i,t)*w%t,G=Se(R,a,t)*u%t,ne=Se(G,o,t)*E%t,Q=Se(ne,n,t)*d%t,le=Se(Q,Qs,t);if(!lo.eql(lo.sqr(le),e))throw new Error("Cannot find square root");return le}var lo=Ut(uo.p,{sqrt:pu}),gu=$s(uo,{Fp:lo,endo:hu}),Ia=Xs(gu,ct);var fo=new Int32Array(new ArrayBuffer(64)),Ws=new Int32Array(32),ec=new Int32Array(new ArrayBuffer(20)),tc=Int32Array.from([1732584193,4023233417,2562383102,271733878,3285377520]);function mu(e,t,a){e[t]=a,e[t+1]=a>>>8,e[t+2]=a>>>16,e[t+3]=a>>>24}function ho(e,t){let a=e[0],n=a,r=e[1],c=r,o=e[2],i=o,l=e[3],d=l,u=e[4],h=u,s,f;s=(a+t[0]|0)+(r^(o^l))|0,f=(s<<11|s>>>21)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1352829926|0)+t[5]|0)+(c^(i|~d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=(a+t[1]|0)+(r^(o^l))|0,f=(s<<14|s>>>18)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1352829926|0)+t[14]|0)+(c^(i|~d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=(a+t[2]|0)+(r^(o^l))|0,f=(s<<15|s>>>17)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1352829926|0)+t[7]|0)+(c^(i|~d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=(a+t[3]|0)+(r^(o^l))|0,f=(s<<12|s>>>20)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1352829926|0)+t[0]|0)+(c^(i|~d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=(a+t[4]|0)+(r^(o^l))|0,f=(s<<5|s>>>27)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1352829926|0)+t[9]|0)+(c^(i|~d))|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=(a+t[5]|0)+(r^(o^l))|0,f=(s<<8|s>>>24)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1352829926|0)+t[2]|0)+(c^(i|~d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=(a+t[6]|0)+(r^(o^l))|0,f=(s<<7|s>>>25)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1352829926|0)+t[11]|0)+(c^(i|~d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=(a+t[7]|0)+(r^(o^l))|0,f=(s<<9|s>>>23)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1352829926|0)+t[4]|0)+(c^(i|~d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=(a+t[8]|0)+(r^(o^l))|0,f=(s<<11|s>>>21)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1352829926|0)+t[13]|0)+(c^(i|~d))|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=(a+t[9]|0)+(r^(o^l))|0,f=(s<<13|s>>>19)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1352829926|0)+t[6]|0)+(c^(i|~d))|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=(a+t[10]|0)+(r^(o^l))|0,f=(s<<14|s>>>18)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1352829926|0)+t[15]|0)+(c^(i|~d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=(a+t[11]|0)+(r^(o^l))|0,f=(s<<15|s>>>17)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1352829926|0)+t[8]|0)+(c^(i|~d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=(a+t[12]|0)+(r^(o^l))|0,f=(s<<6|s>>>26)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1352829926|0)+t[1]|0)+(c^(i|~d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=(a+t[13]|0)+(r^(o^l))|0,f=(s<<7|s>>>25)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1352829926|0)+t[10]|0)+(c^(i|~d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=(a+t[14]|0)+(r^(o^l))|0,f=(s<<9|s>>>23)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1352829926|0)+t[3]|0)+(c^(i|~d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=(a+t[15]|0)+(r^(o^l))|0,f=(s<<8|s>>>24)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1352829926|0)+t[12]|0)+(c^(i|~d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1518500249|0)+t[7]|0)+(l^r&(o^l))|0,f=(s<<7|s>>>25)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1548603684|0)+t[6]|0)+(c&d|i&~d)|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1518500249|0)+t[4]|0)+(l^r&(o^l))|0,f=(s<<6|s>>>26)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1548603684|0)+t[11]|0)+(c&d|i&~d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1518500249|0)+t[13]|0)+(l^r&(o^l))|0,f=(s<<8|s>>>24)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1548603684|0)+t[3]|0)+(c&d|i&~d)|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1518500249|0)+t[1]|0)+(l^r&(o^l))|0,f=(s<<13|s>>>19)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1548603684|0)+t[7]|0)+(c&d|i&~d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1518500249|0)+t[10]|0)+(l^r&(o^l))|0,f=(s<<11|s>>>21)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1548603684|0)+t[0]|0)+(c&d|i&~d)|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1518500249|0)+t[6]|0)+(l^r&(o^l))|0,f=(s<<9|s>>>23)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1548603684|0)+t[13]|0)+(c&d|i&~d)|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1518500249|0)+t[15]|0)+(l^r&(o^l))|0,f=(s<<7|s>>>25)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1548603684|0)+t[5]|0)+(c&d|i&~d)|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1518500249|0)+t[3]|0)+(l^r&(o^l))|0,f=(s<<15|s>>>17)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1548603684|0)+t[10]|0)+(c&d|i&~d)|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1518500249|0)+t[12]|0)+(l^r&(o^l))|0,f=(s<<7|s>>>25)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1548603684|0)+t[14]|0)+(c&d|i&~d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1518500249|0)+t[0]|0)+(l^r&(o^l))|0,f=(s<<12|s>>>20)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1548603684|0)+t[15]|0)+(c&d|i&~d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1518500249|0)+t[9]|0)+(l^r&(o^l))|0,f=(s<<15|s>>>17)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1548603684|0)+t[8]|0)+(c&d|i&~d)|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1518500249|0)+t[5]|0)+(l^r&(o^l))|0,f=(s<<9|s>>>23)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1548603684|0)+t[12]|0)+(c&d|i&~d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1518500249|0)+t[2]|0)+(l^r&(o^l))|0,f=(s<<11|s>>>21)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1548603684|0)+t[4]|0)+(c&d|i&~d)|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1518500249|0)+t[14]|0)+(l^r&(o^l))|0,f=(s<<7|s>>>25)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1548603684|0)+t[9]|0)+(c&d|i&~d)|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1518500249|0)+t[11]|0)+(l^r&(o^l))|0,f=(s<<13|s>>>19)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1548603684|0)+t[1]|0)+(c&d|i&~d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1518500249|0)+t[8]|0)+(l^r&(o^l))|0,f=(s<<12|s>>>20)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1548603684|0)+t[2]|0)+(c&d|i&~d)|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1859775393|0)+t[3]|0)+((r|~o)^l)|0,f=(s<<11|s>>>21)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1836072691|0)+t[15]|0)+((c|~i)^d)|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1859775393|0)+t[10]|0)+((r|~o)^l)|0,f=(s<<13|s>>>19)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1836072691|0)+t[5]|0)+((c|~i)^d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1859775393|0)+t[14]|0)+((r|~o)^l)|0,f=(s<<6|s>>>26)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1836072691|0)+t[1]|0)+((c|~i)^d)|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1859775393|0)+t[4]|0)+((r|~o)^l)|0,f=(s<<7|s>>>25)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1836072691|0)+t[3]|0)+((c|~i)^d)|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1859775393|0)+t[9]|0)+((r|~o)^l)|0,f=(s<<14|s>>>18)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1836072691|0)+t[7]|0)+((c|~i)^d)|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1859775393|0)+t[15]|0)+((r|~o)^l)|0,f=(s<<9|s>>>23)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1836072691|0)+t[14]|0)+((c|~i)^d)|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1859775393|0)+t[8]|0)+((r|~o)^l)|0,f=(s<<13|s>>>19)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1836072691|0)+t[6]|0)+((c|~i)^d)|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1859775393|0)+t[1]|0)+((r|~o)^l)|0,f=(s<<15|s>>>17)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1836072691|0)+t[9]|0)+((c|~i)^d)|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1859775393|0)+t[2]|0)+((r|~o)^l)|0,f=(s<<14|s>>>18)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1836072691|0)+t[11]|0)+((c|~i)^d)|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1859775393|0)+t[7]|0)+((r|~o)^l)|0,f=(s<<8|s>>>24)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1836072691|0)+t[8]|0)+((c|~i)^d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1859775393|0)+t[0]|0)+((r|~o)^l)|0,f=(s<<13|s>>>19)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1836072691|0)+t[12]|0)+((c|~i)^d)|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1859775393|0)+t[6]|0)+((r|~o)^l)|0,f=(s<<6|s>>>26)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1836072691|0)+t[2]|0)+((c|~i)^d)|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1859775393|0)+t[13]|0)+((r|~o)^l)|0,f=(s<<5|s>>>27)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1836072691|0)+t[10]|0)+((c|~i)^d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1859775393|0)+t[11]|0)+((r|~o)^l)|0,f=(s<<12|s>>>20)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1836072691|0)+t[0]|0)+((c|~i)^d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1859775393|0)+t[5]|0)+((r|~o)^l)|0,f=(s<<7|s>>>25)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1836072691|0)+t[4]|0)+((c|~i)^d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+1859775393|0)+t[12]|0)+((r|~o)^l)|0,f=(s<<5|s>>>27)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+1836072691|0)+t[13]|0)+((c|~i)^d)|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1894007588|0)+t[1]|0)+(r&l|o&~l)|0,f=(s<<11|s>>>21)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+2053994217|0)+t[8]|0)+(d^c&(i^d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1894007588|0)+t[9]|0)+(r&l|o&~l)|0,f=(s<<12|s>>>20)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+2053994217|0)+t[6]|0)+(d^c&(i^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1894007588|0)+t[11]|0)+(r&l|o&~l)|0,f=(s<<14|s>>>18)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+2053994217|0)+t[4]|0)+(d^c&(i^d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1894007588|0)+t[10]|0)+(r&l|o&~l)|0,f=(s<<15|s>>>17)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+2053994217|0)+t[1]|0)+(d^c&(i^d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1894007588|0)+t[0]|0)+(r&l|o&~l)|0,f=(s<<14|s>>>18)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+2053994217|0)+t[3]|0)+(d^c&(i^d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1894007588|0)+t[8]|0)+(r&l|o&~l)|0,f=(s<<15|s>>>17)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+2053994217|0)+t[11]|0)+(d^c&(i^d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1894007588|0)+t[12]|0)+(r&l|o&~l)|0,f=(s<<9|s>>>23)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+2053994217|0)+t[15]|0)+(d^c&(i^d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1894007588|0)+t[4]|0)+(r&l|o&~l)|0,f=(s<<8|s>>>24)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+2053994217|0)+t[0]|0)+(d^c&(i^d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1894007588|0)+t[13]|0)+(r&l|o&~l)|0,f=(s<<9|s>>>23)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+2053994217|0)+t[5]|0)+(d^c&(i^d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1894007588|0)+t[3]|0)+(r&l|o&~l)|0,f=(s<<14|s>>>18)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+2053994217|0)+t[12]|0)+(d^c&(i^d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1894007588|0)+t[7]|0)+(r&l|o&~l)|0,f=(s<<5|s>>>27)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+2053994217|0)+t[2]|0)+(d^c&(i^d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1894007588|0)+t[15]|0)+(r&l|o&~l)|0,f=(s<<6|s>>>26)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+2053994217|0)+t[13]|0)+(d^c&(i^d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1894007588|0)+t[14]|0)+(r&l|o&~l)|0,f=(s<<8|s>>>24)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+2053994217|0)+t[9]|0)+(d^c&(i^d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1894007588|0)+t[5]|0)+(r&l|o&~l)|0,f=(s<<6|s>>>26)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+2053994217|0)+t[7]|0)+(d^c&(i^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1894007588|0)+t[6]|0)+(r&l|o&~l)|0,f=(s<<5|s>>>27)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+2053994217|0)+t[10]|0)+(d^c&(i^d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1894007588|0)+t[2]|0)+(r&l|o&~l)|0,f=(s<<12|s>>>20)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=((n+2053994217|0)+t[14]|0)+(d^c&(i^d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1454113458|0)+t[4]|0)+(r^(o|~l))|0,f=(s<<9|s>>>23)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=(n+t[12]|0)+(c^(i^d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1454113458|0)+t[0]|0)+(r^(o|~l))|0,f=(s<<15|s>>>17)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=(n+t[15]|0)+(c^(i^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1454113458|0)+t[5]|0)+(r^(o|~l))|0,f=(s<<5|s>>>27)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=(n+t[10]|0)+(c^(i^d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1454113458|0)+t[9]|0)+(r^(o|~l))|0,f=(s<<11|s>>>21)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=(n+t[4]|0)+(c^(i^d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1454113458|0)+t[7]|0)+(r^(o|~l))|0,f=(s<<6|s>>>26)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=(n+t[1]|0)+(c^(i^d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1454113458|0)+t[12]|0)+(r^(o|~l))|0,f=(s<<8|s>>>24)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=(n+t[5]|0)+(c^(i^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1454113458|0)+t[2]|0)+(r^(o|~l))|0,f=(s<<13|s>>>19)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=(n+t[8]|0)+(c^(i^d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1454113458|0)+t[10]|0)+(r^(o|~l))|0,f=(s<<12|s>>>20)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=(n+t[7]|0)+(c^(i^d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1454113458|0)+t[14]|0)+(r^(o|~l))|0,f=(s<<5|s>>>27)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=(n+t[6]|0)+(c^(i^d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1454113458|0)+t[1]|0)+(r^(o|~l))|0,f=(s<<12|s>>>20)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=(n+t[2]|0)+(c^(i^d))|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1454113458|0)+t[3]|0)+(r^(o|~l))|0,f=(s<<13|s>>>19)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=(n+t[13]|0)+(c^(i^d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1454113458|0)+t[8]|0)+(r^(o|~l))|0,f=(s<<14|s>>>18)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=(n+t[14]|0)+(c^(i^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1454113458|0)+t[11]|0)+(r^(o|~l))|0,f=(s<<11|s>>>21)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=(n+t[0]|0)+(c^(i^d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1454113458|0)+t[6]|0)+(r^(o|~l))|0,f=(s<<8|s>>>24)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=(n+t[3]|0)+(c^(i^d))|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1454113458|0)+t[15]|0)+(r^(o|~l))|0,f=(s<<5|s>>>27)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=(n+t[9]|0)+(c^(i^d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,s=((a+-1454113458|0)+t[13]|0)+(r^(o|~l))|0,f=(s<<6|s>>>26)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=f,s=(n+t[11]|0)+(c^(i^d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=i<<10|i>>>22,i=c,c=f,f=(e[1]+o|0)+d|0,e[1]=(e[2]+l|0)+h|0,e[2]=(e[3]+u|0)+n|0,e[3]=(e[4]+a|0)+c|0,e[4]=(e[0]+r|0)+i|0,e[0]=f}function bu(e,t,a,n){let r=0;for(;r+4<=t;r+=4)a[r>>>2]=e[r]|e[r+1]<<8|e[r+2]<<16|e[r+3]<<24;let c=0,o=0;for(;r<t;r++,o+=8)c|=e[r]<<o;a[r>>>2]=c|128<<o;let i=t>55;if(a[i?30:14]=t*8,n.set(tc),ho(n,a),i){for(let d=0;d<16;d++)a[d]=a[d+16];ho(n,a)}let l=new Uint8Array(20);for(let d=0;d<5;d++)mu(l,4*d,n[d]);return l}function yu(e,t){try{return bu(e,t,Ws,ec)}finally{let a=t>55?32:16;for(let n=0;n<a;n++)Ws[n]=0;for(let n=0;n<5;n++)ec[n]=0}}var po=class extends Pt{constructor(){super(64,20,8,!0);L(this,"S",tc.slice())}get(){return this.S}_cloneInto(a){return(a||(a=new this.constructor)).S.set(this.S),this._cloneIntoMeta(a)}process(a,n){for(let r=0;r<16;r++,n+=4)fo[r]=a.getInt32(n,!0);ho(this.S,fo)}roundClean(){for(let a=0;a<16;a++)fo[a]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let a=0;a<5;a++)this.S[a]=0}},wu=ha(()=>new po);function ku(e){return fa(e,119,yu)}var nc=ku(wu);var wo=ra(ct),yo=41,vu=100,xu=169,go=2147483648,ko=e=>String(e||"").normalize("NFKD").trim().toLowerCase().split(/\s+/).join(" "),rc=()=>oi(tr,128),Na=e=>ci(e,tr),Tu=e=>nc(ct(e)),Eu=e=>Array.from(e,t=>t.toString(16).padStart(2,"0")).join(""),oc=e=>{let t=new Uint8Array(21);return t[0]=yo,t.set(Tu(e),1),wo.encode(t)};function vo(e){try{let t=wo.decode(String(e).trim());return t.length!==21||t[0]!==yo&&t[0]!==vu?null:{kind:t[0]===yo?"key":"script",hash:Eu(t.slice(1))}}catch{return null}}function bn(e,t="",a=0){let n=ia.fromMasterSeed(li(e,t)).deriveChild(go+88).deriveChild(go).deriveChild(go+a);return{priv:n.privateKey,address:oc(n.publicKey)}}function At(e){let t=wo.decode(String(e).trim());if(t[0]!==xu||!(t.length===33||t.length===34&&t[33]===1))throw new Error("This is not an HTMLCOIN private key.");let a=t.slice(1,33);return{priv:a,compressed:t.length===34,address:oc(Ia.getPublicKey(a,t.length===34))}}var ic=new TextEncoder,Cu=new TextDecoder,ac=6e5,mo=e=>btoa(String.fromCharCode(...e)),bo=e=>Uint8Array.from(atob(e),t=>t.charCodeAt(0));async function sc(e,t,a){let n=await crypto.subtle.importKey("raw",ic.encode(e.normalize("NFKC")),"PBKDF2",!1,["deriveKey"]);return crypto.subtle.deriveKey({name:"PBKDF2",hash:"SHA-256",salt:t,iterations:a},n,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"])}async function cc(e,t){let a=crypto.getRandomValues(new Uint8Array(16)),n=crypto.getRandomValues(new Uint8Array(12)),r=await crypto.subtle.encrypt({name:"AES-GCM",iv:n},await sc(t,a,ac),ic.encode(JSON.stringify(e)));return{v:1,iter:ac,salt:mo(a),iv:mo(n),ct:mo(new Uint8Array(r))}}async function yn(e,t){try{return JSON.parse(Cu.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:bo(e.iv)},await sc(t,bo(e.salt),e.iter),bo(e.ct))))}catch{throw new Error("Wrong password.")}}var Gt=function(e,t){let r=e,c=wn[t],o=null,i=0,l=null,d=[],u={},h=function(A,_){i=r*4+17,o=(function(k){let O=new Array(k);for(let S=0;S<k;S+=1){O[S]=new Array(k);for(let F=0;F<k;F+=1)O[S][F]=null}return O})(i),s(0,0),s(i-7,0),s(0,i-7),w(),E(),N(A,_),r>=7&&T(A),l==null&&(l=ne(r,c,d)),R(l,_)},s=function(A,_){for(let k=-1;k<=7;k+=1)if(!(A+k<=-1||i<=A+k))for(let O=-1;O<=7;O+=1)_+O<=-1||i<=_+O||(0<=k&&k<=6&&(O==0||O==6)||0<=O&&O<=6&&(k==0||k==6)||2<=k&&k<=4&&2<=O&&O<=4?o[A+k][_+O]=!0:o[A+k][_+O]=!1)},f=function(){let A=0,_=0;for(let k=0;k<8;k+=1){h(!0,k);let O=pt.getLostPoint(u);(k==0||A>O)&&(A=O,_=k)}return _},E=function(){for(let A=8;A<i-8;A+=1)o[A][6]==null&&(o[A][6]=A%2==0);for(let A=8;A<i-8;A+=1)o[6][A]==null&&(o[6][A]=A%2==0)},w=function(){let A=pt.getPatternPosition(r);for(let _=0;_<A.length;_+=1)for(let k=0;k<A.length;k+=1){let O=A[_],S=A[k];if(o[O][S]==null)for(let F=-2;F<=2;F+=1)for(let W=-2;W<=2;W+=1)F==-2||F==2||W==-2||W==2||F==0&&W==0?o[O+F][S+W]=!0:o[O+F][S+W]=!1}},T=function(A){let _=pt.getBCHTypeNumber(r);for(let k=0;k<18;k+=1){let O=!A&&(_>>k&1)==1;o[Math.floor(k/3)][k%3+i-8-3]=O}for(let k=0;k<18;k+=1){let O=!A&&(_>>k&1)==1;o[k%3+i-8-3][Math.floor(k/3)]=O}},N=function(A,_){let k=c<<3|_,O=pt.getBCHTypeInfo(k);for(let S=0;S<15;S+=1){let F=!A&&(O>>S&1)==1;S<6?o[S][8]=F:S<8?o[S+1][8]=F:o[i-15+S][8]=F}for(let S=0;S<15;S+=1){let F=!A&&(O>>S&1)==1;S<8?o[8][i-S-1]=F:S<9?o[8][15-S-1+1]=F:o[8][15-S-1]=F}o[i-8][8]=!A},R=function(A,_){let k=-1,O=i-1,S=7,F=0,W=pt.getMaskFunction(_);for(let U=i-1;U>0;U-=2)for(U==6&&(U-=1);;){for(let J=0;J<2;J+=1)if(o[O][U-J]==null){let te=!1;F<A.length&&(te=(A[F]>>>S&1)==1),W(O,U-J)&&(te=!te),o[O][U-J]=te,S-=1,S==-1&&(F+=1,S=7)}if(O+=k,O<0||i<=O){O-=k,k=-k;break}}},G=function(A,_){let k=0,O=0,S=0,F=new Array(_.length),W=new Array(_.length);for(let q=0;q<_.length;q+=1){let X=_[q].dataCount,Z=_[q].totalCount-X;O=Math.max(O,X),S=Math.max(S,Z),F[q]=new Array(X);for(let m=0;m<F[q].length;m+=1)F[q][m]=255&A.getBuffer()[m+k];k+=X;let ce=pt.getErrorCorrectPolynomial(Z),I=kn(F[q],ce.getLength()-1).mod(ce);W[q]=new Array(ce.getLength()-1);for(let m=0;m<W[q].length;m+=1){let g=m+I.getLength()-W[q].length;W[q][m]=g>=0?I.getAt(g):0}}let U=0;for(let q=0;q<_.length;q+=1)U+=_[q].totalCount;let J=new Array(U),te=0;for(let q=0;q<O;q+=1)for(let X=0;X<_.length;X+=1)q<F[X].length&&(J[te]=F[X][q],te+=1);for(let q=0;q<S;q+=1)for(let X=0;X<_.length;X+=1)q<W[X].length&&(J[te]=W[X][q],te+=1);return J},ne=function(A,_,k){let O=dc.getRSBlocks(A,_),S=uc();for(let W=0;W<k.length;W+=1){let U=k[W];S.put(U.getMode(),4),S.put(U.getLength(),pt.getLengthInBits(U.getMode(),A)),U.write(S)}let F=0;for(let W=0;W<O.length;W+=1)F+=O[W].dataCount;if(S.getLengthInBits()>F*8)throw"code length overflow. ("+S.getLengthInBits()+">"+F*8+")";for(S.getLengthInBits()+4<=F*8&&S.put(0,4);S.getLengthInBits()%8!=0;)S.putBit(!1);for(;!(S.getLengthInBits()>=F*8||(S.put(236,8),S.getLengthInBits()>=F*8));)S.put(17,8);return G(S,O)};u.addData=function(A,_){_=_||"Byte";let k=null;switch(_){case"Numeric":k=Bu(A);break;case"Alphanumeric":k=Au(A);break;case"Byte":k=Ou(A);break;case"Kanji":k=Iu(A);break;default:throw"mode:"+_}d.push(k),l=null},u.isDark=function(A,_){if(A<0||i<=A||_<0||i<=_)throw A+","+_;return o[A][_]},u.getModuleCount=function(){return i},u.make=function(){if(r<1){let A=1;for(;A<40;A++){let _=dc.getRSBlocks(A,c),k=uc();for(let S=0;S<d.length;S++){let F=d[S];k.put(F.getMode(),4),k.put(F.getLength(),pt.getLengthInBits(F.getMode(),A)),F.write(k)}let O=0;for(let S=0;S<_.length;S++)O+=_[S].dataCount;if(k.getLengthInBits()<=O*8)break}r=A}h(!1,f())},u.createTableTag=function(A,_){A=A||2,_=typeof _>"u"?A*4:_;let k="";k+='<table style="',k+=" border-width: 0px; border-style: none;",k+=" border-collapse: collapse;",k+=" padding: 0px; margin: "+_+"px;",k+='">',k+="<tbody>";for(let O=0;O<u.getModuleCount();O+=1){k+="<tr>";for(let S=0;S<u.getModuleCount();S+=1)k+='<td style="',k+=" border-width: 0px; border-style: none;",k+=" border-collapse: collapse;",k+=" padding: 0px; margin: 0px;",k+=" width: "+A+"px;",k+=" height: "+A+"px;",k+=" background-color: ",k+=u.isDark(O,S)?"#000000":"#ffffff",k+=";",k+='"/>';k+="</tr>"}return k+="</tbody>",k+="</table>",k},u.createSvgTag=function(A,_,k,O){let S={};typeof arguments[0]=="object"&&(S=arguments[0],A=S.cellSize,_=S.margin,k=S.alt,O=S.title),A=A||2,_=typeof _>"u"?A*4:_,k=typeof k=="string"?{text:k}:k||{},k.text=k.text||null,k.id=k.text?k.id||"qrcode-description":null,O=typeof O=="string"?{text:O}:O||{},O.text=O.text||null,O.id=O.text?O.id||"qrcode-title":null;let F=u.getModuleCount()*A+_*2,W,U,J,te,q="",X;for(X="l"+A+",0 0,"+A+" -"+A+",0 0,-"+A+"z ",q+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',q+=S.scalable?"":' width="'+F+'px" height="'+F+'px"',q+=' viewBox="0 0 '+F+" "+F+'" ',q+=' preserveAspectRatio="xMinYMin meet"',q+=O.text||k.text?' role="img" aria-labelledby="'+Q([O.id,k.id].join(" ").trim())+'"':"",q+=">",q+=O.text?'<title id="'+Q(O.id)+'">'+Q(O.text)+"</title>":"",q+=k.text?'<description id="'+Q(k.id)+'">'+Q(k.text)+"</description>":"",q+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',q+='<path d="',J=0;J<u.getModuleCount();J+=1)for(te=J*A+_,W=0;W<u.getModuleCount();W+=1)u.isDark(J,W)&&(U=W*A+_,q+="M"+U+","+te+X);return q+='" stroke="transparent" fill="black"/>',q+="</svg>",q},u.createDataURL=function(A,_){A=A||2,_=typeof _>"u"?A*4:_;let k=u.getModuleCount()*A+_*2,O=_,S=k-_;return Mu(k,k,function(F,W){if(O<=F&&F<S&&O<=W&&W<S){let U=Math.floor((F-O)/A),J=Math.floor((W-O)/A);return u.isDark(J,U)?0:1}else return 1})},u.createImgTag=function(A,_,k){A=A||2,_=typeof _>"u"?A*4:_;let O=u.getModuleCount()*A+_*2,S="";return S+="<img",S+=' src="',S+=u.createDataURL(A,_),S+='"',S+=' width="',S+=O,S+='"',S+=' height="',S+=O,S+='"',k&&(S+=' alt="',S+=Q(k),S+='"'),S+="/>",S};let Q=function(A){let _="";for(let k=0;k<A.length;k+=1){let O=A.charAt(k);switch(O){case"<":_+="&lt;";break;case">":_+="&gt;";break;case"&":_+="&amp;";break;case'"':_+="&quot;";break;default:_+=O;break}}return _},le=function(A){A=typeof A>"u"?2:A;let k=u.getModuleCount()*1+A*2,O=A,S=k-A,F,W,U,J,te,q={"██":"█","█ ":"▀"," █":"▄","  ":" "},X={"██":"▀","█ ":"▀"," █":" ","  ":" "},Z="";for(F=0;F<k;F+=2){for(U=Math.floor((F-O)/1),J=Math.floor((F+1-O)/1),W=0;W<k;W+=1)te="█",O<=W&&W<S&&O<=F&&F<S&&u.isDark(U,Math.floor((W-O)/1))&&(te=" "),O<=W&&W<S&&O<=F+1&&F+1<S&&u.isDark(J,Math.floor((W-O)/1))?te+=" ":te+="█",Z+=A<1&&F+1>=S?X[te]:q[te];Z+=`
`}return k%2&&A>0?Z.substring(0,Z.length-k-1)+Array(k+1).join("▀"):Z.substring(0,Z.length-1)};return u.createASCII=function(A,_){if(A=A||1,A<2)return le(_);A-=1,_=typeof _>"u"?A*2:_;let k=u.getModuleCount()*A+_*2,O=_,S=k-_,F,W,U,J,te=Array(A+1).join("██"),q=Array(A+1).join("  "),X="",Z="";for(F=0;F<k;F+=1){for(U=Math.floor((F-O)/A),Z="",W=0;W<k;W+=1)J=1,O<=W&&W<S&&O<=F&&F<S&&u.isDark(U,Math.floor((W-O)/A))&&(J=0),Z+=J?te:q;for(U=0;U<A;U+=1)X+=Z+`
`}return X.substring(0,X.length-1)},u.renderTo2dContext=function(A,_){_=_||2;let k=u.getModuleCount();for(let O=0;O<k;O++)for(let S=0;S<k;S++)A.fillStyle=u.isDark(O,S)?"black":"white",A.fillRect(S*_,O*_,_,_)},u};Gt.stringToBytes=function(e){let t=[];for(let a=0;a<e.length;a+=1){let n=e.charCodeAt(a);t.push(n&255)}return t};Gt.createStringToBytes=function(e,t){let a=(function(){let r=Hu(e),c=function(){let l=r.read();if(l==-1)throw"eof";return l},o=0,i={};for(;;){let l=r.read();if(l==-1)break;let d=c(),u=c(),h=c(),s=String.fromCharCode(l<<8|d),f=u<<8|h;i[s]=f,o+=1}if(o!=t)throw o+" != "+t;return i})(),n=63;return function(r){let c=[];for(let o=0;o<r.length;o+=1){let i=r.charCodeAt(o);if(i<128)c.push(i);else{let l=a[r.charAt(o)];typeof l=="number"?(l&255)==l?c.push(l):(c.push(l>>>8),c.push(l&255)):c.push(n)}}return c}};var Te={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},wn={L:1,M:0,Q:3,H:2},ht={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},pt=(function(){let e=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,a=7973,n=21522,r={},c=function(o){let i=0;for(;o!=0;)i+=1,o>>>=1;return i};return r.getBCHTypeInfo=function(o){let i=o<<10;for(;c(i)-c(t)>=0;)i^=t<<c(i)-c(t);return(o<<10|i)^n},r.getBCHTypeNumber=function(o){let i=o<<12;for(;c(i)-c(a)>=0;)i^=a<<c(i)-c(a);return o<<12|i},r.getPatternPosition=function(o){return e[o-1]},r.getMaskFunction=function(o){switch(o){case ht.PATTERN000:return function(i,l){return(i+l)%2==0};case ht.PATTERN001:return function(i,l){return i%2==0};case ht.PATTERN010:return function(i,l){return l%3==0};case ht.PATTERN011:return function(i,l){return(i+l)%3==0};case ht.PATTERN100:return function(i,l){return(Math.floor(i/2)+Math.floor(l/3))%2==0};case ht.PATTERN101:return function(i,l){return i*l%2+i*l%3==0};case ht.PATTERN110:return function(i,l){return(i*l%2+i*l%3)%2==0};case ht.PATTERN111:return function(i,l){return(i*l%3+(i+l)%2)%2==0};default:throw"bad maskPattern:"+o}},r.getErrorCorrectPolynomial=function(o){let i=kn([1],0);for(let l=0;l<o;l+=1)i=i.multiply(kn([1,gt.gexp(l)],0));return i},r.getLengthInBits=function(o,i){if(1<=i&&i<10)switch(o){case Te.MODE_NUMBER:return 10;case Te.MODE_ALPHA_NUM:return 9;case Te.MODE_8BIT_BYTE:return 8;case Te.MODE_KANJI:return 8;default:throw"mode:"+o}else if(i<27)switch(o){case Te.MODE_NUMBER:return 12;case Te.MODE_ALPHA_NUM:return 11;case Te.MODE_8BIT_BYTE:return 16;case Te.MODE_KANJI:return 10;default:throw"mode:"+o}else if(i<41)switch(o){case Te.MODE_NUMBER:return 14;case Te.MODE_ALPHA_NUM:return 13;case Te.MODE_8BIT_BYTE:return 16;case Te.MODE_KANJI:return 12;default:throw"mode:"+o}else throw"type:"+i},r.getLostPoint=function(o){let i=o.getModuleCount(),l=0;for(let h=0;h<i;h+=1)for(let s=0;s<i;s+=1){let f=0,E=o.isDark(h,s);for(let w=-1;w<=1;w+=1)if(!(h+w<0||i<=h+w))for(let T=-1;T<=1;T+=1)s+T<0||i<=s+T||w==0&&T==0||E==o.isDark(h+w,s+T)&&(f+=1);f>5&&(l+=3+f-5)}for(let h=0;h<i-1;h+=1)for(let s=0;s<i-1;s+=1){let f=0;o.isDark(h,s)&&(f+=1),o.isDark(h+1,s)&&(f+=1),o.isDark(h,s+1)&&(f+=1),o.isDark(h+1,s+1)&&(f+=1),(f==0||f==4)&&(l+=3)}for(let h=0;h<i;h+=1)for(let s=0;s<i-6;s+=1)o.isDark(h,s)&&!o.isDark(h,s+1)&&o.isDark(h,s+2)&&o.isDark(h,s+3)&&o.isDark(h,s+4)&&!o.isDark(h,s+5)&&o.isDark(h,s+6)&&(l+=40);for(let h=0;h<i;h+=1)for(let s=0;s<i-6;s+=1)o.isDark(s,h)&&!o.isDark(s+1,h)&&o.isDark(s+2,h)&&o.isDark(s+3,h)&&o.isDark(s+4,h)&&!o.isDark(s+5,h)&&o.isDark(s+6,h)&&(l+=40);let d=0;for(let h=0;h<i;h+=1)for(let s=0;s<i;s+=1)o.isDark(s,h)&&(d+=1);let u=Math.abs(100*d/i/i-50)/5;return l+=u*10,l},r})(),gt=(function(){let e=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)e[n]=1<<n;for(let n=8;n<256;n+=1)e[n]=e[n-4]^e[n-5]^e[n-6]^e[n-8];for(let n=0;n<255;n+=1)t[e[n]]=n;let a={};return a.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},a.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return e[n]},a})(),kn=function(e,t){if(typeof e.length>"u")throw e.length+"/"+t;let a=(function(){let r=0;for(;r<e.length&&e[r]==0;)r+=1;let c=new Array(e.length-r+t);for(let o=0;o<e.length-r;o+=1)c[o]=e[o+r];return c})(),n={};return n.getAt=function(r){return a[r]},n.getLength=function(){return a.length},n.multiply=function(r){let c=new Array(n.getLength()+r.getLength()-1);for(let o=0;o<n.getLength();o+=1)for(let i=0;i<r.getLength();i+=1)c[o+i]^=gt.gexp(gt.glog(n.getAt(o))+gt.glog(r.getAt(i)));return kn(c,0)},n.mod=function(r){if(n.getLength()-r.getLength()<0)return n;let c=gt.glog(n.getAt(0))-gt.glog(r.getAt(0)),o=new Array(n.getLength());for(let i=0;i<n.getLength();i+=1)o[i]=n.getAt(i);for(let i=0;i<r.getLength();i+=1)o[i]^=gt.gexp(gt.glog(r.getAt(i))+c);return kn(o,0).mod(r)},n},dc=(function(){let e=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(r,c){let o={};return o.totalCount=r,o.dataCount=c,o},a={},n=function(r,c){switch(c){case wn.L:return e[(r-1)*4+0];case wn.M:return e[(r-1)*4+1];case wn.Q:return e[(r-1)*4+2];case wn.H:return e[(r-1)*4+3];default:return}};return a.getRSBlocks=function(r,c){let o=n(r,c);if(typeof o>"u")throw"bad rs block @ typeNumber:"+r+"/errorCorrectionLevel:"+c;let i=o.length/3,l=[];for(let d=0;d<i;d+=1){let u=o[d*3+0],h=o[d*3+1],s=o[d*3+2];for(let f=0;f<u;f+=1)l.push(t(h,s))}return l},a})(),uc=function(){let e=[],t=0,a={};return a.getBuffer=function(){return e},a.getAt=function(n){let r=Math.floor(n/8);return(e[r]>>>7-n%8&1)==1},a.put=function(n,r){for(let c=0;c<r;c+=1)a.putBit((n>>>r-c-1&1)==1)},a.getLengthInBits=function(){return t},a.putBit=function(n){let r=Math.floor(t/8);e.length<=r&&e.push(0),n&&(e[r]|=128>>>t%8),t+=1},a},Bu=function(e){let t=Te.MODE_NUMBER,a=e,n={};n.getMode=function(){return t},n.getLength=function(o){return a.length},n.write=function(o){let i=a,l=0;for(;l+2<i.length;)o.put(r(i.substring(l,l+3)),10),l+=3;l<i.length&&(i.length-l==1?o.put(r(i.substring(l,l+1)),4):i.length-l==2&&o.put(r(i.substring(l,l+2)),7))};let r=function(o){let i=0;for(let l=0;l<o.length;l+=1)i=i*10+c(o.charAt(l));return i},c=function(o){if("0"<=o&&o<="9")return o.charCodeAt(0)-48;throw"illegal char :"+o};return n},Au=function(e){let t=Te.MODE_ALPHA_NUM,a=e,n={};n.getMode=function(){return t},n.getLength=function(c){return a.length},n.write=function(c){let o=a,i=0;for(;i+1<o.length;)c.put(r(o.charAt(i))*45+r(o.charAt(i+1)),11),i+=2;i<o.length&&c.put(r(o.charAt(i)),6)};let r=function(c){if("0"<=c&&c<="9")return c.charCodeAt(0)-48;if("A"<=c&&c<="Z")return c.charCodeAt(0)-65+10;switch(c){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+c}};return n},Ou=function(e){let t=Te.MODE_8BIT_BYTE,a=e,n=Gt.stringToBytes(e),r={};return r.getMode=function(){return t},r.getLength=function(c){return n.length},r.write=function(c){for(let o=0;o<n.length;o+=1)c.put(n[o],8)},r},Iu=function(e){let t=Te.MODE_KANJI,a=e,n=Gt.stringToBytes;(function(o,i){let l=n(o);if(l.length!=2||(l[0]<<8|l[1])!=i)throw"sjis not supported."})("友",38726);let r=n(e),c={};return c.getMode=function(){return t},c.getLength=function(o){return~~(r.length/2)},c.write=function(o){let i=r,l=0;for(;l+1<i.length;){let d=(255&i[l])<<8|255&i[l+1];if(33088<=d&&d<=40956)d-=33088;else if(57408<=d&&d<=60351)d-=49472;else throw"illegal char at "+(l+1)+"/"+d;d=(d>>>8&255)*192+(d&255),o.put(d,13),l+=2}if(l<i.length)throw"illegal char at "+(l+1)},c},fc=function(){let e=[],t={};return t.writeByte=function(a){e.push(a&255)},t.writeShort=function(a){t.writeByte(a),t.writeByte(a>>>8)},t.writeBytes=function(a,n,r){n=n||0,r=r||a.length;for(let c=0;c<r;c+=1)t.writeByte(a[c+n])},t.writeString=function(a){for(let n=0;n<a.length;n+=1)t.writeByte(a.charCodeAt(n))},t.toByteArray=function(){return e},t.toString=function(){let a="";a+="[";for(let n=0;n<e.length;n+=1)n>0&&(a+=","),a+=e[n];return a+="]",a},t},Nu=function(){let e=0,t=0,a=0,n="",r={},c=function(i){n+=String.fromCharCode(o(i&63))},o=function(i){if(i<0)throw"n:"+i;if(i<26)return 65+i;if(i<52)return 97+(i-26);if(i<62)return 48+(i-52);if(i==62)return 43;if(i==63)return 47;throw"n:"+i};return r.writeByte=function(i){for(e=e<<8|i&255,t+=8,a+=1;t>=6;)c(e>>>t-6),t-=6},r.flush=function(){if(t>0&&(c(e<<6-t),e=0,t=0),a%3!=0){let i=3-a%3;for(let l=0;l<i;l+=1)n+="="}},r.toString=function(){return n},r},Hu=function(e){let t=e,a=0,n=0,r=0,c={};c.read=function(){for(;r<8;){if(a>=t.length){if(r==0)return-1;throw"unexpected end of file./"+r}let l=t.charAt(a);if(a+=1,l=="=")return r=0,-1;if(l.match(/^\s$/))continue;n=n<<6|o(l.charCodeAt(0)),r+=6}let i=n>>>r-8&255;return r-=8,i};let o=function(i){if(65<=i&&i<=90)return i-65;if(97<=i&&i<=122)return i-97+26;if(48<=i&&i<=57)return i-48+52;if(i==43)return 62;if(i==47)return 63;throw"c:"+i};return c},Lu=function(e,t){let a=e,n=t,r=new Array(e*t),c={};c.setPixel=function(d,u,h){r[u*a+d]=h},c.write=function(d){d.writeString("GIF87a"),d.writeShort(a),d.writeShort(n),d.writeByte(128),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(255),d.writeByte(255),d.writeByte(255),d.writeString(","),d.writeShort(0),d.writeShort(0),d.writeShort(a),d.writeShort(n),d.writeByte(0);let u=2,h=i(u);d.writeByte(u);let s=0;for(;h.length-s>255;)d.writeByte(255),d.writeBytes(h,s,255),s+=255;d.writeByte(h.length-s),d.writeBytes(h,s,h.length-s),d.writeByte(0),d.writeString(";")};let o=function(d){let u=d,h=0,s=0,f={};return f.write=function(E,w){if(E>>>w)throw"length over";for(;h+w>=8;)u.writeByte(255&(E<<h|s)),w-=8-h,E>>>=8-h,s=0,h=0;s=E<<h|s,h=h+w},f.flush=function(){h>0&&u.writeByte(s)},f},i=function(d){let u=1<<d,h=(1<<d)+1,s=d+1,f=l();for(let R=0;R<u;R+=1)f.add(String.fromCharCode(R));f.add(String.fromCharCode(u)),f.add(String.fromCharCode(h));let E=fc(),w=o(E);w.write(u,s);let T=0,N=String.fromCharCode(r[T]);for(T+=1;T<r.length;){let R=String.fromCharCode(r[T]);T+=1,f.contains(N+R)?N=N+R:(w.write(f.indexOf(N),s),f.size()<4095&&(f.size()==1<<s&&(s+=1),f.add(N+R)),N=R)}return w.write(f.indexOf(N),s),w.write(h,s),w.flush(),E.toByteArray()},l=function(){let d={},u=0,h={};return h.add=function(s){if(h.contains(s))throw"dup key:"+s;d[s]=u,u+=1},h.size=function(){return u},h.indexOf=function(s){return d[s]},h.contains=function(s){return typeof d[s]<"u"},h};return c},Mu=function(e,t,a){let n=Lu(e,t);for(let i=0;i<t;i+=1)for(let l=0;l<e;l+=1)n.setPixel(l,i,a(l,i));let r=fc();n.write(r);let c=Nu(),o=r.toByteArray();for(let i=0;i<o.length;i+=1)c.writeByte(o[i]);return c.flush(),"data:image/gif;base64,"+c},hc=Gt,jh=Gt.stringToBytes;function Yt(e,t){e=String(e);let a=e[0]==="-";a&&(e=e.slice(1)),e=e.padStart(t+1,"0");let n=e.slice(0,e.length-t),r=t?e.slice(-t).replace(/0+$/,""):"";return(a?"-":"")+n.replace(/\B(?=(\d{3})+$)/g,",")+(r?"."+r:"")}var Ha=`Home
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
`;var pc=`Simula
Wallet
Spin
Balita
Tulong
Nananatili sa iyong device ang mga susi. Hindi namin nakikita ang mga ito, at hindi namin mababawi ang nawalang mga salita.
Pansubok na bersyon. Maaaring bumaba ang halaga ng crypto.
Naglo-load…
Network
Kinokopya ang chain
Nakahinto ang chain
Tumatakbo ang chain
Offline ang node
sa {0} block
{0}% ang nakopya. Pinakabagong block dito: {1}. Mga nakakonektang node: {2}.
Hindi namin maabot ang node ngayon.
Walang dumarating na bagong block, kaya hindi pa makukumpirma ang mga bayad.
Magsimula rito
Buksan ang iyong wallet at tingnan ang iyong mga asset.
Gumawa ng wallet, o buksan ang luma gamit ang 12 salita nito.
Lucky Spin
Subukan ang gulong nang libre. Walang coin na ginagamit.
Suriin ang anumang address
HTMLCOIN address
Tingnan ang balanse
Hindi ito HTMLCOIN address.
Hindi pa ito pinal. Hanggang {0} pa lang ang mga block na nakopya ng aming node, kaya hindi pa kasama ang mga mas bagong coin.
Balanse noong {0}, ang pinakabagong block na mayroon kami.
Offline ang node, kaya maaaring luma na ito.
Hindi ma-load ang mga balanse ng token.
Hindi pa magagastos mula sa staking o pagmimina: {0} HTML
Buksan ang pahinang ito gamit ang https
Kailangan ng wallet ang ligtas na koneksiyon bago ito makagawa ng mga susi.
Ang iyong HTMLCOIN wallet
Sa device na ito ginagawa ang wallet. Hindi kailanman ipinapadala sa amin ang iyong mga salita at susi.
Gumawa ng bagong wallet
Mayroon na akong wallet
Pansubok na bersyon
Maaari kang tumanggap at tumingin ng mga coin. Magbubukas ang pagpapadala kapag tumatakbo na ulit ang chain. Huwag munang maglipat ng malalaking halaga rito.
Isulat ang 12 salitang ito
Isulat ang mga ito sa papel, ayon sa pagkakasunod-sunod. Makukuha ng sinumang may hawak ng mga salitang ito ang iyong mga coin. Kapag nawala mo ang mga ito, walang makapagbabalik ng wallet.
Naisulat ko na
Kanselahin
Hindi tugma sa iyong papel ang isa sa mga salita. Suriin at subukan muli.
Suriin ang iyong mga salita
Ika-{0} salita
Magpatuloy
Magsimula muli
I-save ang wallet
Gumamit ng hindi bababa sa 10 character.
Magkaiba ang dalawang password.
I-lock ang device na ito
Pinoprotektahan lang ng password na ito ang wallet sa device na ito. Mabubuksan pa rin kahit saan ang wallet gamit ang iyong 12 salita o private key.
Bagong password
Ulitin ang password
Hindi ito HTMLCOIN private key.
Buksan gamit ang private key
Private key (WIF)
Gamitin ang 12 salita
Hindi wasto ang mga salitang ito. Suriin ang baybay at pagkakasunod-sunod.
Buksan ang luma mong wallet
Ang iyong 12 salita
Password ng lumang web wallet
Iwanang blangko kung galing sa mobile wallet o sa site na ito ang iyong mga salita. Inihalo ng lumang HTMLCOIN web wallet ang password nito sa mga salita, kaya kung wala ito, ibang wallet na walang laman ang mabubuksan.
Gumamit ng private key (WIF)
Piliin ang iyong address
Ang unang address ang ginamit ng web wallet. Maaaring gamitin ng mobile wallet ang alinman sa sampung ito.
Hindi pa pinal ang mga balanse hangga't hindi tapos ang pagkopya ng chain.
Bumalik
I-refresh
Nakopya
Piliin at kopyahin nang mano-mano
Kopyahin ang address
Ang iyong mga asset
Magpadala
Magbubukas ang pagpapadala kapag tumatakbo na ulit ang chain.
Tumanggap
Backup at kaligtasan
Ipakita ang aking backup
Alisin sa device na ito
Password
Tiyaking walang ibang nakakakita sa iyong screen. Huwag kailanman i-type ang mga salitang ito sa ibang website o ipadala kaninuman.
Ipakita
Ang iyong backup
Kailangan mo rin ang password ng lumang web wallet na itinype mo noong binuksan mo ang wallet na ito.
Ika-{0} address sa listahan.
Kusa itong magsasara pagkatapos ng isang minuto.
Itago
Buburahin ang wallet sa browser na ito. Mabubuksan mo lang ito muli gamit ang iyong 12 salita o private key.
Alisin
Kumpirmahin na mayroon kang backup.
Nasa papel ang aking backup
Mali ang password.
Demo ng Lucky Spin
Ikaw
Manlalaro {0}
Sampung manlalaro sa demo, isang panalo.
Paikutin nang libre
Umiikot…
Panalo si Manlalaro {0} sa demo na ito.
Panalo ka sa demo na ito!
Demo lamang ito. Walang coin na ibinabayad o napapanalunan. Hindi pa bukas ang mga round na may HTMLCOIN.
Balita mula sa team
BAGO
Wala pang balita. Dito lalabas ang mga update tungkol sa muling pagsisimula.
Ang iyong mga ticket
Inalis ng team
Bagong sagot
Sarado
Hinihintay ang team
Nasagot na
Magtanong sa team
Huwag kailanman ipadala ang iyong 12 salita, private key o password.
Hinding-hindi hihingin ng team ang mga ito.
Paksa
Node at pagmimina
Mga token
Iba pa
Pamagat
Mensahe
Ipadala ang ticket
Isulat ang pamagat at mensahe.
May mga salita ng wallet o private key sa iyong mensahe. Alisin ito. Hindi ito kailanman kailangan ng support.
Magbukas ng ticket mula sa ibang device
Code ng ticket
Buksan ang ticket
Naipadala na ang ticket
Naka-save ito sa device na ito. Para mabasa ang sagot sa ibang device, itago ang code na ito. Mababasa ng sinumang may code ang ticket.
Ticket {0}
HTMLCOIN team
Bisita
Ang iyong sagot
Ipadala ang sagot
Kalimutan sa device na ito
May nangyaring mali. Subukan muli.
Masyadong maraming pagsubok. Maghintay at subukan muli.
Hindi nakita ang ticket. Suriin ang code.
Abala o offline ang node. Subukan muli mamaya.
Mga HRC20 token
Kontrata
Kabuuang supply
Mga may hawak
Mga paglilipat
Walang presyo sa merkado
Wala kaming presyo ng kalakalan para sa token na ito, kaya walang ipinapakitang halaga sa merkado.
Hindi pa naaabot ng aming node ang token na ito.
Ikonekta ang wallet
Pindutin ang button, buksan ang iyong wallet at i-tap ang "Ikonekta sa bot". Nananatili sa iyong device ang mga susi.
Ikonekta sa bot
Nakakonekta na. Maaari ka nang bumalik sa chat.
Nakakonekta ang wallet
Nag-expire na ang button na ito. Ipadala muli ang /login.
Walang nakitang HRC20 token sa address na ito.
Iba pang token, hindi pa sinusuri ng team
Tumatakbo pa ang paghahanap ng mga token, kaya maaaring may kulang.
Ikonekta ang iyong wallet
Balanse ng HTML at mga token
Lahat ng iyong HRC20 token
Detalye ng isang token
Ipakita ang nakakonektang address
Idiskonekta ang wallet
Ipadala muna ang /login, o magpadala ng address na nagsisimula sa H.
Card
Mga alaga
Mag-sign in gamit ang wallet
Pumipirma ang iyong wallet ng maikling mensahe para patunayang sa iyo ang address. Walang coin na gumagalaw at walang bayad.
Mag-sign in
Mag-sign out
Gumawa o magbukas muna ng wallet.
Digital card
Ibahagi ang iyong mga detalye sa isang link o QR code.
Magtago ng talaan ng kalusugan at gumawa ng pahinang makakatulong kapag nawala ang alaga.
Makikita ng sinumang may link ang pahinang ito. Ilagay lang ang gusto mong ibahagi.
Larawan
Alisin ang larawan
Pangalan
Trabaho o titulo
Kumpanya
Tungkol
Telepono
Email
Website
Lungsod
Link ng card
Gumamit ng 3 hanggang 40 maliit na titik, numero o gitling.
May gumagamit na ng link na ito.
Kulay
Ipakita ang aking HTMLCOIN address
I-save
Na-save na
Tingnan ang pahina
Kopyahin ang link
Burahin
Burahin ito nang tuluyan?
I-save ang contact
Tumawag
I-ulat ang pahinang ito
Magdagdag ng alaga
Hayop
Aso
Pusa
Ibon
Kuneho
Kabayo
Lahi
Petsa ng kapanganakan
Ipakita ang aking numero sa pahina ng alaga
Nawawala ang alagang ito
Mga nawawalang alaga
NAWAWALA
Kung nakita mo ang alagang ito, makipag-ugnayan sa may-ari.
Talaan ng kalusugan
Bakuna
Pagbisita sa beterinaryo
Gamot
Detalye
Petsa
Susunod na petsa
Idagdag
Ikaw lang ang nakakakita ng mga talaang ito.
Walang ganitong pahina.
Isulat ang pangalan.
Hindi magagamit ang larawang ito. Pumili ng JPG o PNG.
Hanggang 5 alaga ang maaari mong idagdag.
Mag-sign in muli.
Isulat ang detalye at petsa.
Walang alagang nakatala bilang nawawala.
Pamilihan
Mga serbisyo, trabaho at paninda
Mga serbisyo
Mga trabaho
Ibinebenta
Nag-aalok ako ng serbisyo
Kailangan ko ng gagawa ng trabaho
May ibinebenta ako
Magdagdag ng listing
Aking mga listing
Pamagat ng listing
Presyo
Kategorya
Disenyo
Programming
Pagsusulat
Pagsasalin
Marketing
Electronics
Bahay at hardin
Damit
Contact
Isulat kahit isang paraan para makontak ka.
Mga naka-sign in na miyembro lang ang makakakita ng iyong contact.
Mag-sign in para makita ang contact.
Hindi humahawak ng bayad ang HTMLCOIN at hindi nito sinusuri ang mga listing. Huwag magbayad nang pauna sa hindi mo kilala.
Bawal ang ilegal, armas, droga, pang-adultong nilalaman at alok na pamumuhunan.
Wala pang listing dito.
Maghanap
Hanggang 10 listing ang maaari mong idagdag.
Kusang nagsasara ang listing pagkaraan ng 60 araw.
Isulat ang pamagat at paglalarawan.
Pag-uusapan ang presyo
Mga order at chat
Naghihintay ng sagot
Ginagawa na
Minarkahang tapos na
Kumpleto na
Kinansela
Tanggapin
Tanggihan
Markahang tapos na
Kumpirmahing kumpleto na
Kanselahin ang order na ito
Wala pang laman dito.
Hindi na ito mababawi. Magpatuloy?
Kumpirmahin lamang kapag natanggap mo na ang gawa o ang item.
Bigyan ng rating ang miyembrong ito
Mababasa ng lahat ang review mo.
Mga bituin
Sumulat ng maikling review
Ipadala ang review
Sarado na ang order na ito.
I-order ang serbisyong ito
Mag-apply sa trabahong ito
Magtanong para bumili
Magbubukas ng chat ang mensahe mo. Puwedeng tanggapin o tanggihan ng kabilang miyembro.
Mga review
Wala pang review.
Mga miyembro ang sumusulat ng mga review na ito. Hindi ito sinusuri ng HTMLCOIN.
Hindi mo puwedeng i-order ang sarili mong listing.
May bukas ka nang order dito.
Sumulat ng mensahe.
Nagbago na ang order. Buksan itong muli.
Nagbago na ang order.
Tumanggap ng abiso ng order sa Telegram
Buksan ang Telegram
Sinasabi lang ng abiso na may bago. Hindi nito ipinapakita ang mensahe.
Naka-on na ang mga abiso ng order. Susulatan kita kapag may nagbago sa order o may dumating na mensahe. Ipadala ang /alerts para i-off ito.
Naka-off na ang mga abiso ng order.
May bago sa iyong mga order sa HTMLCOIN.
Expired na ang link na ito. Buksan ang "Mga order at chat" at subukang muli.
Mga abiso ng order
Sumali sa round na ito
Kasali ka sa round na ito
{0} sa 10 manlalaro
Iikot ang gulong kapag may 10 manlalaro na, o 10 minuto pagkatapos ng ikalawang manlalaro.
Round {0}
Mga manlalaro
Puwesto {0}
Mga huling nanalo
Wala pang natapos na round.
Binabati kita!
Nanalo ka!
Nanalo si {0} sa round {1}.
Libreng round para sa saya. Walang bayad sa pagsali at walang premyo. Hindi pa bukas ang mga round na may HTMLCOIN.
Makikita ng lahat ang address ng wallet mo kapag sumali ka.
Suriin ang resulta
Tama ang resulta.
Hindi tugma ang resulta. Pakisabi sa support.
Paano pinipili ang nanalo
Bago magbukas ang round, naka-lock na ang isang lihim na numero at ipinapakita ang fingerprint nito. Galing sa numerong iyon at sa listahan ng mga manlalaro ang nanalo, kaya masusuri ng browser mo ang resulta pagkatapos.
Iikot ang gulong sa loob ng {0}
Nanalo ka sa Lucky Spin round {0}!
Libreng round ito, kaya walang premyo.
Susunod na round
`;var gc=`ہوم
والٹ
سپن
خبریں
مدد
آپ کی کیز آپ کے ڈیوائس پر رہتی ہیں۔ ہم انہیں دیکھ نہیں سکتے، اور کھوئے ہوئے الفاظ واپس نہیں لا سکتے۔
آزمائشی ورژن۔ کرپٹو کی قیمت گر سکتی ہے۔
لوڈ ہو رہا ہے…
نیٹ ورک
چین کاپی ہو رہی ہے
چین رکی ہوئی ہے
چین چل رہی ہے
نوڈ بند ہے
{0} بلاکس میں سے
{0}% کاپی ہو گئی۔ یہاں کا تازہ ترین بلاک: {1}۔ جڑے ہوئے نوڈ: {2}۔
اس وقت نوڈ سے رابطہ نہیں ہو رہا۔
نئے بلاک نہیں آ رہے، اس لیے ادائیگیوں کی تصدیق ابھی نہیں ہو سکتی۔
یہاں سے شروع کریں
اپنا والٹ کھولیں اور اپنے اثاثے دیکھیں۔
نیا والٹ بنائیں، یا پرانا والٹ اس کے 12 الفاظ سے کھولیں۔
لکی سپن
پہیہ مفت آزمائیں۔ کوئی کوائن استعمال نہیں ہوتا۔
کوئی بھی ایڈریس چیک کریں
HTMLCOIN ایڈریس
بیلنس دیکھیں
یہ HTMLCOIN ایڈریس نہیں ہے۔
یہ حتمی نہیں۔ ہمارے نوڈ نے {0} تک کے بلاک کاپی کیے ہیں، اس لیے بعد کے کوائن ابھی شامل نہیں۔
{0} کا بیلنس، جو ہمارے پاس تازہ ترین بلاک ہے۔
نوڈ بند ہے، اس لیے یہ پرانا ہو سکتا ہے۔
ٹوکن بیلنس لوڈ نہیں ہو سکے۔
سٹیکنگ یا مائننگ کے وہ کوائن جو ابھی خرچ نہیں ہو سکتے: {0} HTML
یہ صفحہ https سے کھولیں
کیز بنانے سے پہلے والٹ کو محفوظ کنکشن چاہیے۔
آپ کا HTMLCOIN والٹ
والٹ اسی ڈیوائس پر بنتا ہے۔ آپ کے الفاظ اور کیز کبھی ہمیں نہیں بھیجی جاتیں۔
نیا والٹ بنائیں
میرے پاس پہلے سے والٹ ہے
آزمائشی ورژن
آپ کوائن وصول کر سکتے اور دیکھ سکتے ہیں۔ بھیجنا چین دوبارہ چلنے کے بعد کھلے گا۔ ابھی یہاں بڑی رقم نہ لائیں۔
یہ 12 الفاظ لکھ لیں
انہیں اسی ترتیب سے کاغذ پر لکھیں۔ جس کے پاس یہ الفاظ ہوں وہ آپ کے کوائن لے سکتا ہے۔ اگر یہ کھو گئے تو کوئی والٹ واپس نہیں لا سکتا۔
میں نے لکھ لیے
منسوخ کریں
ایک لفظ آپ کے کاغذ سے نہیں ملتا۔ دیکھ کر دوبارہ کوشش کریں۔
اپنے الفاظ چیک کریں
لفظ نمبر {0}
آگے بڑھیں
دوبارہ شروع کریں
والٹ محفوظ کریں
کم از کم 10 حروف استعمال کریں۔
دونوں پاس ورڈ مختلف ہیں۔
اس ڈیوائس کو لاک کریں
یہ پاس ورڈ صرف اس ڈیوائس پر والٹ کی حفاظت کرتا ہے۔ آپ کے 12 الفاظ یا پرائیویٹ کی سے والٹ پھر بھی کہیں بھی کھل سکتا ہے۔
نیا پاس ورڈ
وہی پاس ورڈ دوبارہ
یہ HTMLCOIN پرائیویٹ کی نہیں ہے۔
پرائیویٹ کی سے کھولیں
پرائیویٹ کی (WIF)
12 الفاظ استعمال کریں
یہ الفاظ درست نہیں ہیں۔ ہجے اور ترتیب چیک کریں۔
اپنا پرانا والٹ کھولیں
آپ کے 12 الفاظ
پرانے ویب والٹ کا پاس ورڈ
اگر آپ کے الفاظ موبائل والٹ یا اسی سائٹ کے ہیں تو اسے خالی چھوڑ دیں۔ پرانا HTMLCOIN ویب والٹ اپنا پاس ورڈ الفاظ میں ملا دیتا تھا، اس لیے اس کے بغیر کوئی اور خالی والٹ کھلے گا۔
پرائیویٹ کی استعمال کریں (WIF)
اپنا ایڈریس چنیں
ویب والٹ پہلا ایڈریس استعمال کرتا تھا۔ موبائل والٹ ان دس میں سے کوئی بھی استعمال کر سکتا تھا۔
چین کی کاپی مکمل ہونے تک بیلنس حتمی نہیں ہیں۔
واپس
تازہ کریں
کاپی ہو گیا
اسے خود منتخب کر کے کاپی کریں
ایڈریس کاپی کریں
آپ کے اثاثے
بھیجیں
بھیجنا چین دوبارہ چلنے کے بعد کھلے گا۔
وصول کریں
بیک اپ اور حفاظت
میرا بیک اپ دکھائیں
اس ڈیوائس سے ہٹائیں
پاس ورڈ
دیکھ لیں کہ کوئی آپ کی سکرین نہ دیکھ رہا ہو۔ یہ الفاظ کبھی کسی اور ویب سائٹ پر نہ لکھیں اور نہ کسی کو بھیجیں۔
دکھائیں
آپ کا بیک اپ
آپ کو پرانے ویب والٹ کا وہ پاس ورڈ بھی چاہیے ہو گا جو آپ نے یہ والٹ کھولتے وقت لکھا تھا۔
فہرست میں ایڈریس نمبر {0}۔
یہ ایک منٹ بعد خود بند ہو جائے گا۔
چھپائیں
والٹ اس براؤزر سے مٹ جائے گا۔ آپ اسے صرف اپنے 12 الفاظ یا پرائیویٹ کی سے دوبارہ کھول سکیں گے۔
ہٹائیں
تصدیق کریں کہ آپ کے پاس بیک اپ ہے۔
میرا بیک اپ کاغذ پر موجود ہے
پاس ورڈ غلط ہے۔
لکی سپن ڈیمو
آپ
کھلاڑی {0}
دس ڈیمو کھلاڑی، ایک فاتح۔
مفت گھمائیں
گھوم رہا ہے…
اس ڈیمو میں کھلاڑی {0} جیتا۔
اس ڈیمو میں آپ جیت گئے!
یہ صرف ڈیمو ہے۔ کوئی کوائن ادا نہیں ہوتا اور نہ جیتا جاتا ہے۔ HTMLCOIN والے راؤنڈ ابھی نہیں کھلے۔
ٹیم کی خبریں
نیا
ابھی کوئی خبر نہیں۔ چین دوبارہ چلانے کی خبریں یہاں آئیں گی۔
آپ کے ٹکٹ
ٹیم نے ہٹا دیا
نیا جواب
بند
ٹیم کے جواب کا انتظار
جواب آ گیا
ٹیم سے پوچھیں
اپنے 12 الفاظ، پرائیویٹ کی یا پاس ورڈ کبھی نہ بھیجیں۔
ٹیم یہ کبھی نہیں مانگے گی۔
موضوع
نوڈ اور مائننگ
ٹوکن
دیگر
عنوان
پیغام
ٹکٹ بھیجیں
عنوان اور پیغام لکھیں۔
آپ کے پیغام میں والٹ کے الفاظ یا پرائیویٹ کی ہے۔ اسے ہٹا دیں۔ سپورٹ کو اس کی کبھی ضرورت نہیں ہوتی۔
دوسرے ڈیوائس کا ٹکٹ کھولیں
ٹکٹ کوڈ
ٹکٹ کھولیں
ٹکٹ بھیج دیا گیا
یہ اس ڈیوائس پر محفوظ ہے۔ دوسرے ڈیوائس پر جواب پڑھنے کے لیے یہ کوڈ سنبھال لیں۔ جس کے پاس کوڈ ہو وہ ٹکٹ پڑھ سکتا ہے۔
ٹکٹ {0}
HTMLCOIN ٹیم
وزیٹر
آپ کا جواب
جواب بھیجیں
اس ڈیوائس سے بھلا دیں
کچھ غلط ہو گیا۔ دوبارہ کوشش کریں۔
بہت زیادہ کوششیں ہو گئیں۔ کچھ دیر بعد دوبارہ کوشش کریں۔
ٹکٹ نہیں ملا۔ کوڈ چیک کریں۔
نوڈ مصروف یا بند ہے۔ تھوڑی دیر بعد کوشش کریں۔
HRC20 ٹوکن
کنٹریکٹ
کل سپلائی
ہولڈرز
منتقلیاں
مارکیٹ قیمت نہیں
ہمارے پاس اس ٹوکن کی خرید و فروخت کی قیمت نہیں، اس لیے مارکیٹ ویلیو نہیں دکھائی جا رہی۔
ہمارا نوڈ ابھی اس ٹوکن تک نہیں پہنچا۔
والٹ جوڑیں
بٹن دبائیں، اپنا والٹ کھولیں اور "بوٹ سے جوڑیں" دبائیں۔ آپ کی کیز آپ کے ڈیوائس پر ہی رہتی ہیں۔
بوٹ سے جوڑیں
جڑ گیا۔ اب آپ چیٹ پر واپس جا سکتے ہیں۔
والٹ جڑ گیا
اس بٹن کا وقت ختم ہو گیا۔ دوبارہ /login بھیجیں۔
اس ایڈریس پر کوئی HRC20 ٹوکن نہیں ملا۔
دوسرے ٹوکن، ٹیم نے چیک نہیں کیے
ٹوکن کی تلاش ابھی جاری ہے، اس لیے کچھ ٹوکن رہ سکتے ہیں۔
اپنا والٹ جوڑیں
HTML اور ٹوکن بیلنس
آپ کے تمام HRC20 ٹوکن
ایک ٹوکن کی تفصیل
جڑا ہوا ایڈریس دکھائیں
والٹ الگ کریں
پہلے /login بھیجیں، یا H سے شروع ہونے والا ایڈریس بھیجیں۔
کارڈ
پالتو جانور
اپنے والٹ سے سائن اِن کریں
آپ کا والٹ ایک چھوٹے پیغام پر دستخط کرتا ہے تاکہ ثابت ہو کہ ایڈریس آپ کا ہے۔ کوئی کوائن نہیں جاتا اور کوئی فیس نہیں لگتی۔
سائن اِن
سائن آؤٹ
پہلے والٹ بنائیں یا کھولیں۔
ڈیجیٹل کارڈ
اپنی رابطے کی تفصیل ایک لنک یا QR کوڈ سے شیئر کریں۔
صحت کا ریکارڈ رکھیں اور ایسا صفحہ بنائیں جو جانور گم ہونے پر کام آئے۔
جس کے پاس لنک ہو وہ یہ صفحہ دیکھ سکتا ہے۔ صرف وہی لکھیں جو آپ دکھانا چاہتے ہیں۔
تصویر
تصویر ہٹائیں
نام
کام یا عہدہ
کمپنی
تعارف
فون
ای میل
ویب سائٹ
شہر
کارڈ کا لنک
3 سے 40 چھوٹے انگریزی حروف، ہندسے یا ڈیش استعمال کریں۔
یہ لنک پہلے سے لیا جا چکا ہے۔
رنگ
میرا HTMLCOIN ایڈریس دکھائیں
محفوظ کریں
محفوظ ہو گیا
صفحہ دیکھیں
لنک کاپی کریں
مٹائیں
ہمیشہ کے لیے مٹا دیں؟
رابطہ محفوظ کریں
کال کریں
اس صفحے کی شکایت کریں
پالتو جانور شامل کریں
جانور
کتا
بلی
پرندہ
خرگوش
گھوڑا
نسل
تاریخ پیدائش
جانور کے صفحے پر میرا فون نمبر دکھائیں
یہ جانور گم ہو گیا ہے
گمشدہ جانور
گمشدہ
اگر آپ کو یہ جانور ملا ہے تو مالک سے رابطہ کریں۔
صحت کا ریکارڈ
ویکسین
ڈاکٹر کا معائنہ
دوا
تفصیل
تاریخ
اگلی تاریخ
شامل کریں
یہ ریکارڈ صرف آپ دیکھ سکتے ہیں۔
یہ صفحہ موجود نہیں۔
نام لکھیں۔
یہ تصویر استعمال نہیں ہو سکتی۔ JPG یا PNG تصویر چنیں۔
آپ 5 تک جانور شامل کر سکتے ہیں۔
دوبارہ سائن اِن کریں۔
تفصیل اور تاریخ لکھیں۔
کوئی جانور گمشدہ درج نہیں۔
مارکیٹ
خدمات، کام اور فروخت کی چیزیں
خدمات
کام
برائے فروخت
میں سروس دیتا ہوں
مجھے کام کے لیے کوئی چاہیے
میں کچھ بیچ رہا ہوں
لسٹنگ شامل کریں
میری لسٹنگز
لسٹنگ کا عنوان
قیمت
زمرہ
ڈیزائن
پروگرامنگ
تحریر
ترجمہ
مارکیٹنگ
الیکٹرانکس
گھر اور باغ
کپڑے
رابطہ
رابطے کا کم از کم ایک ذریعہ لکھیں۔
آپ کے رابطے کی تفصیل صرف سائن اِن ممبر دیکھ سکتے ہیں۔
رابطے کی تفصیل دیکھنے کے لیے سائن اِن کریں۔
HTMLCOIN ادائیگی نہیں رکھتا اور لسٹنگ چیک نہیں کرتا۔ اجنبی کو پیشگی رقم نہ دیں۔
غیر قانونی چیزیں، ہتھیار، منشیات، بالغوں کا مواد یا سرمایہ کاری کی پیشکش نہ ڈالیں۔
یہاں ابھی کوئی لسٹنگ نہیں۔
تلاش
آپ 10 تک لسٹنگ شامل کر سکتے ہیں۔
لسٹنگ 60 دن بعد خود بند ہو جاتی ہے۔
عنوان اور تفصیل لکھیں۔
قیمت بات چیت سے طے ہو گی
آرڈرز اور چیٹ
جواب کا انتظار ہے
کام جاری ہے
مکمل ہونے کا نشان لگا دیا گیا
مکمل
منسوخ
قبول کریں
انکار کریں
کام ختم ہونے کا نشان لگائیں
تصدیق کریں کہ کام مکمل ہے
یہ آرڈر منسوخ کریں
ابھی یہاں کچھ نہیں ہے۔
یہ واپس نہیں ہو سکتا۔ جاری رکھیں؟
کام یا چیز ملنے کے بعد ہی تصدیق کریں۔
اس ممبر کو ریٹنگ دیں
آپ کا ریویو سب پڑھ سکتے ہیں۔
ستارے
مختصر ریویو لکھیں
ریویو بھیجیں
یہ آرڈر بند ہے۔
یہ سروس آرڈر کریں
اس کام کے لیے درخواست دیں
خریدنے کے لیے پوچھیں
آپ کے پیغام سے چیٹ کھلے گی۔ دوسرا ممبر قبول یا انکار کر سکتا ہے۔
ریویوز
ابھی کوئی ریویو نہیں۔
یہ ریویوز ممبرز لکھتے ہیں۔ HTMLCOIN ان کی جانچ نہیں کرتا۔
آپ اپنی ہی لسٹنگ آرڈر نہیں کر سکتے۔
یہاں آپ کا ایک آرڈر پہلے سے کھلا ہے۔
پیغام لکھیں۔
آرڈر بدل چکا ہے۔ اسے دوبارہ کھولیں۔
آرڈر بدل چکا ہے۔
آرڈر کی اطلاع ٹیلیگرام پر حاصل کریں
ٹیلیگرام کھولیں
اطلاع میں صرف یہ لکھا ہوتا ہے کہ کچھ نیا ہے۔ پیغام کبھی نہیں دکھایا جاتا۔
آرڈر کی اطلاعات آن ہیں۔ آرڈر بدلنے یا پیغام آنے پر میں آپ کو لکھوں گا۔ بند کرنے کے لیے /alerts بھیجیں۔
آرڈر کی اطلاعات بند ہیں۔
آپ کے HTMLCOIN آرڈرز میں کچھ نیا ہے۔
یہ لنک ختم ہو چکا ہے۔ "آرڈرز اور چیٹ" کھول کر دوبارہ کوشش کریں۔
آرڈر کی اطلاعات
اس راؤنڈ میں شامل ہوں
آپ اس راؤنڈ میں ہیں
10 میں سے {0} کھلاڑی
پہیہ 10 کھلاڑی ہونے پر گھومے گا، یا دوسرے کھلاڑی کے 10 منٹ بعد۔
راؤنڈ {0}
کھلاڑی
جگہ {0}
حالیہ جیتنے والے
ابھی کوئی راؤنڈ مکمل نہیں ہوا۔
مبارک ہو!
آپ جیت گئے!
{0} نے راؤنڈ {1} جیت لیا۔
مفت راؤنڈ صرف تفریح کے لیے ہیں۔ نہ کوئی فیس ہے نہ انعام۔ HTMLCOIN والے راؤنڈ ابھی کھلے نہیں ہیں۔
شامل ہونے پر آپ کا والٹ ایڈریس سب دیکھ سکتے ہیں۔
نتیجہ چیک کریں
نتیجہ درست ہے۔
نتیجہ میل نہیں کھاتا۔ براہ کرم سپورٹ کو بتائیں۔
جیتنے والا کیسے چنا جاتا ہے
راؤنڈ کھلنے سے پہلے ہم ایک خفیہ نمبر لاک کر کے اس کا فنگر پرنٹ دکھاتے ہیں۔ جیتنے والا اسی نمبر اور کھلاڑیوں کی فہرست سے نکلتا ہے، اس لیے بعد میں آپ کا براؤزر نتیجہ چیک کر سکتا ہے۔
پہیہ {0} میں گھومے گا
آپ لکی اسپن راؤنڈ {0} جیت گئے!
یہ مفت راؤنڈ تھا، اس لیے کوئی انعام نہیں۔
اگلا راؤنڈ
`;var mc=`होम
वॉलेट
स्पिन
समाचार
सहायता
आपकी कुंजियाँ आपके डिवाइस पर रहती हैं। हम उन्हें देख नहीं सकते और खोए हुए शब्द वापस नहीं ला सकते।
परीक्षण संस्करण। क्रिप्टो का मूल्य घट सकता है।
लोड हो रहा है…
नेटवर्क
चेन कॉपी हो रही है
चेन रुकी हुई है
चेन चल रही है
नोड बंद है
{0} ब्लॉक में से
{0}% कॉपी हुआ। यहाँ का नवीनतम ब्लॉक: {1}। जुड़े हुए नोड: {2}।
अभी नोड से संपर्क नहीं हो रहा।
नए ब्लॉक नहीं आ रहे, इसलिए भुगतान की पुष्टि अभी नहीं हो सकती।
यहाँ से शुरू करें
अपना वॉलेट खोलें और अपनी संपत्ति देखें।
नया वॉलेट बनाएँ, या पुराने को उसके 12 शब्दों से खोलें।
लकी स्पिन
पहिया मुफ़्त आज़माएँ। कोई कॉइन इस्तेमाल नहीं होता।
कोई भी पता जाँचें
HTMLCOIN पता
बैलेंस देखें
यह HTMLCOIN पता नहीं है।
यह अंतिम नहीं है। हमारे नोड ने {0} तक के ब्लॉक कॉपी किए हैं, इसलिए बाद के कॉइन अभी शामिल नहीं हैं।
{0} का बैलेंस, जो हमारे पास नवीनतम ब्लॉक है।
नोड बंद है, इसलिए यह पुराना हो सकता है।
टोकन बैलेंस लोड नहीं हो सके।
स्टेकिंग या माइनिंग के वे कॉइन जो अभी खर्च नहीं हो सकते: {0} HTML
यह पेज https से खोलें
कुंजियाँ बनाने से पहले वॉलेट को सुरक्षित कनेक्शन चाहिए।
आपका HTMLCOIN वॉलेट
वॉलेट इसी डिवाइस पर बनता है। आपके शब्द और कुंजियाँ हमें कभी नहीं भेजी जातीं।
नया वॉलेट बनाएँ
मेरे पास पहले से वॉलेट है
परीक्षण संस्करण
आप कॉइन प्राप्त कर सकते हैं और देख सकते हैं। भेजना चेन दोबारा चलने के बाद खुलेगा। अभी यहाँ बड़ी रकम न लाएँ।
ये 12 शब्द लिख लें
इन्हें इसी क्रम में कागज़ पर लिखें। जिसके पास ये शब्द हों, वह आपके कॉइन ले सकता है। खो जाने पर कोई भी वॉलेट वापस नहीं ला सकता।
मैंने लिख लिए
रद्द करें
एक शब्द आपके कागज़ से मेल नहीं खाता। जाँचकर फिर कोशिश करें।
अपने शब्द जाँचें
शब्द संख्या {0}
जारी रखें
फिर से शुरू करें
वॉलेट सहेजें
कम से कम 10 अक्षर इस्तेमाल करें।
दोनों पासवर्ड अलग हैं।
इस डिवाइस को लॉक करें
यह पासवर्ड केवल इस डिवाइस पर वॉलेट की रक्षा करता है। आपके 12 शब्दों या निजी कुंजी से वॉलेट फिर भी कहीं भी खुल सकता है।
नया पासवर्ड
वही पासवर्ड दोबारा
यह HTMLCOIN निजी कुंजी नहीं है।
निजी कुंजी से खोलें
निजी कुंजी (WIF)
12 शब्द इस्तेमाल करें
ये शब्द मान्य नहीं हैं। वर्तनी और क्रम जाँचें।
अपना पुराना वॉलेट खोलें
आपके 12 शब्द
पुराने वेब वॉलेट का पासवर्ड
अगर आपके शब्द मोबाइल वॉलेट या इसी साइट के हैं, तो इसे खाली छोड़ें। पुराना HTMLCOIN वेब वॉलेट अपना पासवर्ड शब्दों में मिला देता था, इसलिए उसके बिना कोई दूसरा खाली वॉलेट खुलेगा।
निजी कुंजी इस्तेमाल करें (WIF)
अपना पता चुनें
वेब वॉलेट पहला पता इस्तेमाल करता था। मोबाइल वॉलेट इन दस में से कोई भी इस्तेमाल कर सकता था।
चेन की कॉपी पूरी होने तक बैलेंस अंतिम नहीं हैं।
वापस
ताज़ा करें
कॉपी हो गया
इसे खुद चुनकर कॉपी करें
पता कॉपी करें
आपकी संपत्ति
भेजें
भेजना चेन दोबारा चलने के बाद खुलेगा।
प्राप्त करें
बैकअप और सुरक्षा
मेरा बैकअप दिखाएँ
इस डिवाइस से हटाएँ
पासवर्ड
पक्का करें कि कोई आपकी स्क्रीन न देख रहा हो। ये शब्द कभी किसी दूसरी वेबसाइट पर न लिखें और किसी को न भेजें।
दिखाएँ
आपका बैकअप
आपको पुराने वेब वॉलेट का वह पासवर्ड भी चाहिए जो आपने यह वॉलेट खोलते समय लिखा था।
सूची में पता संख्या {0}।
यह एक मिनट बाद अपने आप बंद हो जाएगा।
छिपाएँ
वॉलेट इस ब्राउज़र से मिट जाएगा। इसे केवल अपने 12 शब्दों या निजी कुंजी से दोबारा खोल सकेंगे।
हटाएँ
पुष्टि करें कि आपके पास बैकअप है।
मेरा बैकअप कागज़ पर है
पासवर्ड गलत है।
लकी स्पिन डेमो
आप
खिलाड़ी {0}
दस डेमो खिलाड़ी, एक विजेता।
मुफ़्त घुमाएँ
घूम रहा है…
इस डेमो में खिलाड़ी {0} जीता।
इस डेमो में आप जीत गए!
यह केवल डेमो है। कोई कॉइन न दिया जाता है, न जीता जाता है। HTMLCOIN वाले राउंड अभी खुले नहीं हैं।
टीम के समाचार
नया
अभी कोई समाचार नहीं। चेन दोबारा चलाने की जानकारी यहाँ आएगी।
आपके टिकट
टीम ने हटा दिया
नया जवाब
बंद
टीम के जवाब का इंतज़ार
जवाब मिल गया
टीम से पूछें
अपने 12 शब्द, निजी कुंजी या पासवर्ड कभी न भेजें।
टीम इन्हें कभी नहीं माँगेगी।
विषय
नोड और माइनिंग
टोकन
अन्य
शीर्षक
संदेश
टिकट भेजें
शीर्षक और संदेश लिखें।
आपके संदेश में वॉलेट के शब्द या निजी कुंजी है। इसे हटाएँ। सहायता टीम को इसकी कभी ज़रूरत नहीं होती।
दूसरे डिवाइस का टिकट खोलें
टिकट कोड
टिकट खोलें
टिकट भेज दिया गया
यह इस डिवाइस पर सहेजा गया है। दूसरे डिवाइस पर जवाब पढ़ने के लिए यह कोड संभालकर रखें। जिसके पास कोड हो, वह टिकट पढ़ सकता है।
टिकट {0}
HTMLCOIN टीम
आगंतुक
आपका जवाब
जवाब भेजें
इस डिवाइस से भुला दें
कुछ गड़बड़ हुई। फिर कोशिश करें।
बहुत अधिक कोशिशें हुईं। रुककर फिर कोशिश करें।
टिकट नहीं मिला। कोड जाँचें।
नोड व्यस्त या बंद है। थोड़ी देर बाद कोशिश करें।
HRC20 टोकन
कॉन्ट्रैक्ट
कुल आपूर्ति
धारक
ट्रांसफ़र
बाज़ार मूल्य नहीं
हमारे पास इस टोकन का व्यापार मूल्य नहीं है, इसलिए बाज़ार मूल्य नहीं दिखाया गया है।
हमारा नोड अभी इस टोकन तक नहीं पहुँचा है।
वॉलेट जोड़ें
बटन दबाएँ, अपना वॉलेट खोलें और "बॉट से जोड़ें" दबाएँ। आपकी कुंजियाँ आपके डिवाइस पर ही रहती हैं।
बॉट से जोड़ें
जुड़ गया। अब आप चैट पर वापस जा सकते हैं।
वॉलेट जुड़ गया
इस बटन का समय खत्म हो गया। फिर से /login भेजें।
इस पते पर कोई HRC20 टोकन नहीं मिला।
दूसरे टोकन, टीम ने जाँचे नहीं हैं
टोकन की खोज अभी चल रही है, इसलिए कुछ टोकन छूट सकते हैं।
अपना वॉलेट जोड़ें
HTML और टोकन बैलेंस
आपके सभी HRC20 टोकन
एक टोकन का विवरण
जुड़ा हुआ पता दिखाएँ
वॉलेट अलग करें
पहले /login भेजें, या H से शुरू होने वाला पता भेजें।
कार्ड
पालतू
अपने वॉलेट से साइन इन करें
आपका वॉलेट एक छोटे संदेश पर हस्ताक्षर करता है ताकि साबित हो कि पता आपका है। कोई कॉइन नहीं जाता और कोई शुल्क नहीं लगता।
साइन इन
साइन आउट
पहले वॉलेट बनाएँ या खोलें।
डिजिटल कार्ड
अपनी संपर्क जानकारी एक लिंक या QR कोड से साझा करें।
स्वास्थ्य रिकॉर्ड रखें और ऐसा पेज बनाएँ जो पालतू के खोने पर काम आए।
लिंक वाला कोई भी यह पेज देख सकता है। केवल वही लिखें जो आप दिखाना चाहते हैं।
फ़ोटो
फ़ोटो हटाएँ
नाम
काम या पद
कंपनी
परिचय
फ़ोन
ईमेल
वेबसाइट
शहर
कार्ड का लिंक
3 से 40 छोटे अंग्रेज़ी अक्षर, अंक या डैश इस्तेमाल करें।
यह लिंक पहले से लिया जा चुका है।
रंग
मेरा HTMLCOIN पता दिखाएँ
सहेजें
सहेजा गया
पेज देखें
लिंक कॉपी करें
मिटाएँ
इसे हमेशा के लिए मिटाएँ?
संपर्क सहेजें
कॉल करें
इस पेज की शिकायत करें
पालतू जोड़ें
जानवर
कुत्ता
बिल्ली
पक्षी
खरगोश
घोड़ा
नस्ल
जन्म तिथि
पालतू के पेज पर मेरा फ़ोन नंबर दिखाएँ
यह पालतू खो गया है
खोए हुए पालतू
खोया हुआ
अगर आपको यह पालतू मिला है, तो मालिक से संपर्क करें।
स्वास्थ्य रिकॉर्ड
टीका
पशु चिकित्सक
दवा
विवरण
तारीख
अगली तारीख
जोड़ें
ये रिकॉर्ड केवल आप देख सकते हैं।
यह पेज मौजूद नहीं है।
नाम लिखें।
यह फ़ोटो इस्तेमाल नहीं हो सकती। JPG या PNG चुनें।
आप 5 तक पालतू जोड़ सकते हैं।
फिर से साइन इन करें।
विवरण और तारीख लिखें।
कोई पालतू खोया हुआ दर्ज नहीं है।
बाज़ार
सेवाएँ, काम और बिक्री की चीज़ें
सेवाएँ
काम
बिक्री के लिए
मैं सेवा देता हूँ
मुझे काम के लिए कोई चाहिए
मैं कुछ बेच रहा हूँ
लिस्टिंग जोड़ें
मेरी लिस्टिंग
लिस्टिंग का शीर्षक
कीमत
श्रेणी
डिज़ाइन
प्रोग्रामिंग
लेखन
अनुवाद
मार्केटिंग
इलेक्ट्रॉनिक्स
घर और बगीचा
कपड़े
संपर्क
संपर्क का कम से कम एक तरीका लिखें।
आपके संपर्क की जानकारी केवल साइन इन सदस्य देख सकते हैं।
संपर्क देखने के लिए साइन इन करें।
HTMLCOIN भुगतान नहीं रखता और लिस्टिंग की जाँच नहीं करता। अजनबी को पहले से पैसे न दें।
अवैध चीज़ें, हथियार, नशीले पदार्थ, वयस्क सामग्री या निवेश के प्रस्ताव न डालें।
यहाँ अभी कोई लिस्टिंग नहीं है।
खोजें
आप 10 तक लिस्टिंग जोड़ सकते हैं।
लिस्टिंग 60 दिन बाद अपने आप बंद हो जाती है।
शीर्षक और विवरण लिखें।
कीमत बातचीत से तय होगी
ऑर्डर और चैट
जवाब का इंतज़ार है
काम जारी है
पूरा होने का निशान लगाया गया
पूरा हुआ
रद्द
स्वीकार करें
मना करें
काम खत्म होने का निशान लगाएँ
पुष्टि करें कि काम पूरा है
यह ऑर्डर रद्द करें
अभी यहाँ कुछ नहीं है।
इसे वापस नहीं किया जा सकता। जारी रखें?
काम या सामान मिलने के बाद ही पुष्टि करें।
इस सदस्य को रेटिंग दें
आपका रिव्यू सब पढ़ सकते हैं।
सितारे
छोटा रिव्यू लिखें
रिव्यू भेजें
यह ऑर्डर बंद है।
यह सेवा ऑर्डर करें
इस काम के लिए आवेदन करें
खरीदने के लिए पूछें
आपके संदेश से चैट खुलेगी। दूसरा सदस्य स्वीकार या मना कर सकता है।
रिव्यू
अभी कोई रिव्यू नहीं।
ये रिव्यू सदस्य लिखते हैं। HTMLCOIN इनकी जाँच नहीं करता।
आप अपनी ही लिस्टिंग ऑर्डर नहीं कर सकते।
यहाँ आपका एक ऑर्डर पहले से खुला है।
संदेश लिखें।
ऑर्डर बदल गया है। इसे फिर से खोलें।
ऑर्डर बदल गया है।
ऑर्डर की सूचना टेलीग्राम पर पाएँ
टेलीग्राम खोलें
सूचना में सिर्फ़ यह लिखा होता है कि कुछ नया है। संदेश कभी नहीं दिखता।
ऑर्डर की सूचनाएँ चालू हैं। ऑर्डर बदलने या संदेश आने पर मैं आपको लिखूँगा। बंद करने के लिए /alerts भेजें।
ऑर्डर की सूचनाएँ बंद हैं।
आपके HTMLCOIN ऑर्डर में कुछ नया है।
यह लिंक समाप्त हो गया है। "ऑर्डर और चैट" खोलकर फिर कोशिश करें।
ऑर्डर की सूचनाएँ
इस राउंड में शामिल हों
आप इस राउंड में हैं
10 में से {0} खिलाड़ी
पहिया 10 खिलाड़ी होने पर घूमेगा, या दूसरे खिलाड़ी के 10 मिनट बाद।
राउंड {0}
खिलाड़ी
जगह {0}
हाल के विजेता
अभी कोई राउंड पूरा नहीं हुआ।
बधाई हो!
आप जीत गए!
{0} ने राउंड {1} जीता।
मुफ़्त राउंड सिर्फ़ मज़े के लिए हैं। न कोई फ़ीस है, न इनाम। HTMLCOIN वाले राउंड अभी खुले नहीं हैं।
शामिल होने पर आपका वॉलेट पता सब देख सकते हैं।
नतीजा जाँचें
नतीजा सही है।
नतीजा मेल नहीं खाता। कृपया सपोर्ट को बताएँ।
विजेता कैसे चुना जाता है
राउंड खुलने से पहले हम एक गुप्त नंबर लॉक करके उसका फ़िंगरप्रिंट दिखाते हैं। विजेता उसी नंबर और खिलाड़ियों की सूची से निकलता है, इसलिए बाद में आपका ब्राउज़र नतीजा जाँच सकता है।
पहिया {0} में घूमेगा
आप लकी स्पिन राउंड {0} जीत गए!
यह मुफ़्त राउंड था, इसलिए कोई इनाम नहीं है।
अगला राउंड
`;var bc=`الرئيسية
المحفظة
العجلة
الأخبار
الدعم
تبقى مفاتيحك على جهازك. لا يمكننا رؤيتها ولا استعادة كلمات مفقودة.
نسخة تجريبية. قد تفقد العملات المشفرة قيمتها.
جارٍ التحميل…
الشبكة
جارٍ نسخ السلسلة
السلسلة متوقفة
السلسلة تعمل
العقدة غير متصلة
من أصل {0} كتلة
نُسخ {0}%. أحدث كتلة هنا: {1}. العقد المتصلة: {2}.
لا يمكننا الوصول إلى العقدة الآن.
لا تصل كتل جديدة، لذلك لا يمكن تأكيد المدفوعات بعد.
ابدأ من هنا
افتح محفظتك وشاهد أصولك.
أنشئ محفظة، أو افتح القديمة بكلماتها الـ 12.
عجلة الحظ
جرّب العجلة مجانًا. لا تُستخدم أي عملات.
افحص أي عنوان
عنوان HTMLCOIN
عرض الرصيد
هذا ليس عنوان HTMLCOIN.
ليس نهائيًا. نسخت عقدتنا الكتل حتى {0}، لذلك لم تُحتسب العملات الأحدث بعد.
الرصيد في {0}، وهو تاريخ أحدث كتلة لدينا.
العقدة غير متصلة، لذلك قد يكون هذا قديمًا.
تعذّر تحميل أرصدة الرموز.
عملات من التخزين أو التعدين لا يمكن إنفاقها بعد: {0} HTML
افتح هذه الصفحة عبر https
تحتاج المحفظة إلى اتصال آمن قبل إنشاء المفاتيح.
محفظة HTMLCOIN الخاصة بك
تُنشأ المحفظة على هذا الجهاز. لا تُرسل كلماتك ومفاتيحك إلينا أبدًا.
إنشاء محفظة جديدة
لدي محفظة بالفعل
نسخة تجريبية
يمكنك استلام العملات وعرضها. يُفتح الإرسال بعد عودة السلسلة إلى العمل. لا تنقل مبالغ كبيرة إلى هنا الآن.
اكتب هذه الكلمات الـ 12
اكتبها على ورقة بهذا الترتيب. من يملك هذه الكلمات يستطيع أخذ عملاتك. إن فقدتها فلن يستطيع أحد استعادة المحفظة.
كتبتها
إلغاء
إحدى الكلمات لا تطابق ورقتك. تحقق وحاول مرة أخرى.
تحقق من كلماتك
الكلمة رقم {0}
متابعة
البدء من جديد
حفظ المحفظة
استخدم 10 أحرف على الأقل.
كلمتا المرور مختلفتان.
قفل هذا الجهاز
تحمي كلمة المرور هذه المحفظة على هذا الجهاز فقط. ما زالت كلماتك الـ 12 أو مفتاحك الخاص تفتح المحفظة في أي مكان.
كلمة مرور جديدة
كلمة المرور نفسها مرة أخرى
هذا ليس مفتاح HTMLCOIN خاصًا.
الفتح بمفتاح خاص
المفتاح الخاص (WIF)
استخدام 12 كلمة
هذه الكلمات غير صالحة. تحقق من الإملاء والترتيب.
افتح محفظتك القديمة
كلماتك الـ 12
كلمة مرور محفظة الويب القديمة
اتركها فارغة إذا كانت كلماتك من محفظة الهاتف أو من هذا الموقع. كانت محفظة الويب القديمة من HTMLCOIN تدمج كلمة مرورها مع الكلمات، ومن دونها تُفتح محفظة أخرى فارغة.
استخدام مفتاح خاص (WIF)
اختر عنوانك
استخدمت محفظة الويب العنوان الأول. ويمكن لمحفظة الهاتف استخدام أي من هذه العشرة.
الأرصدة ليست نهائية حتى يكتمل نسخ السلسلة.
رجوع
تحديث
تم النسخ
حدّده وانسخه يدويًا
نسخ العنوان
أصولك
إرسال
يُفتح الإرسال بعد عودة السلسلة إلى العمل.
استلام
النسخة الاحتياطية والأمان
عرض نسختي الاحتياطية
إزالة من هذا الجهاز
كلمة المرور
تأكد من أن لا أحد يرى شاشتك. لا تكتب هذه الكلمات في موقع آخر ولا ترسلها إلى أي شخص.
عرض
نسختك الاحتياطية
تحتاج أيضًا إلى كلمة مرور محفظة الويب القديمة التي كتبتها عند فتح هذه المحفظة.
العنوان رقم {0} في القائمة.
يُغلق هذا تلقائيًا بعد دقيقة واحدة.
إخفاء
ستُحذف المحفظة من هذا المتصفح. لا يمكنك فتحها مجددًا إلا بكلماتك الـ 12 أو بمفتاحك الخاص.
إزالة
أكّد أن لديك نسخة احتياطية.
نسختي الاحتياطية مكتوبة على ورقة
كلمة المرور خاطئة.
تجربة عجلة الحظ
أنت
اللاعب {0}
عشرة لاعبين تجريبيين وفائز واحد.
أدر مجانًا
تدور…
فاز اللاعب {0} في هذه الجولة التجريبية.
فزت في هذه الجولة التجريبية!
هذه تجربة فقط. لا تُدفع عملات ولا تُربح. جولات HTMLCOIN غير مفتوحة.
أخبار الفريق
جديد
لا أخبار بعد. ستظهر هنا مستجدات إعادة التشغيل.
تذاكرك
أزالها الفريق
رد جديد
مغلقة
بانتظار الفريق
تم الرد
اسأل الفريق
لا ترسل أبدًا كلماتك الـ 12 أو مفتاحك الخاص أو كلمة المرور.
لن يطلبها الفريق منك أبدًا.
الموضوع
العقد والتعدين
الرموز
أخرى
العنوان
الرسالة
إرسال التذكرة
اكتب عنوانًا ورسالة.
تحتوي رسالتك على كلمات محفظة أو مفتاح خاص. احذفها. لا يحتاج إليها الدعم أبدًا.
فتح تذكرة من جهاز آخر
رمز التذكرة
فتح التذكرة
أُرسلت التذكرة
حُفظت على هذا الجهاز. لقراءة الرد على جهاز آخر احتفظ بهذا الرمز. يستطيع كل من لديه الرمز قراءة التذكرة.
التذكرة {0}
فريق HTMLCOIN
زائر
ردك
إرسال الرد
نسيانها على هذا الجهاز
حدث خطأ. حاول مرة أخرى.
محاولات كثيرة. انتظر ثم حاول مرة أخرى.
لم يُعثر على التذكرة. تحقق من الرمز.
العقدة مشغولة أو غير متصلة. حاول بعد قليل.
رموز HRC20
العقد
إجمالي المعروض
الحاملون
التحويلات
لا يوجد سعر سوق
ليس لدينا سعر تداول لهذا الرمز، لذلك لا نعرض قيمة سوقية.
لم تصل عقدتنا إلى هذا الرمز بعد.
ربط المحفظة
اضغط الزر وافتح محفظتك ثم اضغط "الربط بالبوت". تبقى مفاتيحك على جهازك.
الربط بالبوت
تم الربط. يمكنك العودة إلى المحادثة.
تم ربط المحفظة
انتهت صلاحية هذا الزر. أرسل /login مرة أخرى.
لم يُعثر على رموز HRC20 في هذا العنوان.
رموز أخرى لم يفحصها الفريق
ما زال البحث عن الرموز جاريًا، لذلك قد ينقص بعضها.
اربط محفظتك
أرصدة HTML والرموز
كل رموز HRC20 لديك
تفاصيل رمز واحد
إظهار العنوان المرتبط
فصل المحفظة
أرسل /login أولًا، أو أرسل عنوانًا يبدأ بحرف H.
البطاقة
الحيوانات
سجّل الدخول بمحفظتك
توقّع محفظتك رسالة قصيرة لإثبات أن العنوان لك. لا تتحرك أي عملات ولا تُدفع رسوم.
تسجيل الدخول
تسجيل الخروج
أنشئ محفظة أو افتحها أولًا.
بطاقة رقمية
شارك بيانات الاتصال برابط واحد أو رمز QR.
احفظ السجل الصحي وأنشئ صفحة تساعد إذا ضاع حيوانك.
يمكن لكل من لديه الرابط رؤية هذه الصفحة. أضف فقط ما تريد مشاركته.
صورة
إزالة الصورة
الاسم
الوظيفة أو اللقب
الشركة
نبذة
الهاتف
البريد الإلكتروني
الموقع
المدينة
رابط البطاقة
استخدم من 3 إلى 40 حرفًا إنجليزيًا صغيرًا أو رقمًا أو شرطة.
هذا الرابط مستخدم بالفعل.
اللون
إظهار عنوان HTMLCOIN الخاص بي
حفظ
تم الحفظ
عرض الصفحة
نسخ الرابط
حذف
حذف نهائي؟
حفظ جهة الاتصال
اتصال
الإبلاغ عن هذه الصفحة
إضافة حيوان
الحيوان
كلب
قطة
طائر
أرنب
حصان
السلالة
تاريخ الميلاد
إظهار رقم هاتفي في صفحة الحيوان
هذا الحيوان مفقود
حيوانات مفقودة
مفقود
إن وجدت هذا الحيوان فتواصل مع صاحبه.
السجل الصحي
تطعيم
زيارة بيطرية
دواء
التفاصيل
التاريخ
التاريخ التالي
إضافة
أنت فقط من يرى هذه السجلات.
هذه الصفحة غير موجودة.
اكتب اسمًا.
لا يمكن استخدام هذه الصورة. اختر صورة JPG أو PNG.
يمكنك إضافة 5 حيوانات كحد أقصى.
سجّل الدخول مرة أخرى.
اكتب التفاصيل والتاريخ.
لا توجد حيوانات مسجلة كمفقودة.
السوق
خدمات ووظائف وأغراض للبيع
الخدمات
الوظائف
للبيع
أقدّم خدمة
أحتاج إلى من ينفّذ عملًا
أبيع شيئًا
إضافة إعلان
إعلاناتي
عنوان الإعلان
السعر
الفئة
تصميم
برمجة
كتابة
ترجمة
تسويق
إلكترونيات
المنزل والحديقة
ملابس
الاتصال بالمعلن
اكتب وسيلة تواصل واحدة على الأقل.
يرى الأعضاء المسجّلون فقط بيانات الاتصال الخاصة بك.
سجّل الدخول لرؤية بيانات الاتصال.
لا يحتفظ HTMLCOIN بالمدفوعات ولا يفحص الإعلانات. لا تدفع مقدمًا لشخص لا تعرفه.
لا تعرض شيئًا غير قانوني أو أسلحة أو مخدرات أو محتوى للبالغين أو عروض استثمار.
لا توجد إعلانات هنا بعد.
بحث
يمكنك إضافة 10 إعلانات كحد أقصى.
يُغلق الإعلان تلقائيًا بعد 60 يومًا.
اكتب عنوانًا ووصفًا.
السعر بالاتفاق
الطلبات والمحادثات
في انتظار الرد
قيد التنفيذ
تم وضع علامة منتهٍ
مكتمل
ملغى
قبول
رفض
وضع علامة منتهٍ
تأكيد الاكتمال
إلغاء هذا الطلب
لا يوجد شيء هنا بعد.
لا يمكن التراجع عن هذا. هل تريد المتابعة؟
أكّد فقط بعد استلام العمل أو السلعة.
قيّم هذا العضو
يمكن للجميع قراءة تقييمك.
النجوم
اكتب تقييمًا قصيرًا
إرسال التقييم
هذا الطلب مغلق.
اطلب هذه الخدمة
تقدّم لهذه الوظيفة
اطلب الشراء
رسالتك تفتح محادثة. يمكن للعضو الآخر القبول أو الرفض.
التقييمات
لا توجد تقييمات بعد.
يكتب الأعضاء هذه التقييمات. ‏HTMLCOIN لا يتحقق منها.
لا يمكنك طلب إعلانك الخاص.
لديك طلب مفتوح هنا بالفعل.
اكتب رسالة.
تغيّر الطلب. افتحه مرة أخرى.
تغيّر الطلب.
استلام تنبيهات الطلبات على تيليجرام
فتح تيليجرام
يخبرك التنبيه بوجود جديد فقط، ولا يعرض الرسالة أبدًا.
تنبيهات الطلبات مفعّلة. سأكتب لك عندما يتغيّر طلب أو تصل رسالة. أرسل /alerts لإيقافها.
تنبيهات الطلبات متوقفة.
هناك جديد في طلباتك على HTMLCOIN.
انتهت صلاحية هذا الرابط. افتح "الطلبات والمحادثات" وحاول مرة أخرى.
تنبيهات الطلبات
انضم إلى هذه الجولة
أنت في هذه الجولة
{0} من 10 لاعبين
تدور العجلة عند انضمام 10 لاعبين، أو بعد 10 دقائق من اللاعب الثاني.
الجولة {0}
اللاعبون
مكان {0}
آخر الفائزين
لم تنتهِ أي جولة بعد.
تهانينا!
لقد فزت!
فاز {0} بالجولة {1}.
جولات مجانية للمتعة. لا رسوم دخول ولا جائزة. الجولات بعملة HTMLCOIN غير مفتوحة.
يمكن للجميع رؤية عنوان محفظتك عند انضمامك.
تحقق من النتيجة
النتيجة صحيحة.
النتيجة غير متطابقة. يرجى إبلاغ الدعم.
كيف يتم اختيار الفائز
قبل فتح الجولة نثبّت رقمًا سريًا ونعرض بصمته. يُحدَّد الفائز من هذا الرقم وقائمة اللاعبين، لذلك يستطيع متصفحك التحقق من النتيجة لاحقًا.
تدور العجلة خلال {0}
لقد فزت بجولة الدوران المحظوظ {0}!
كانت هذه جولة مجانية، لذلك لا توجد جائزة.
الجولة التالية
`;var yc=`خانه
کیف پول
گردونه
خبرها
پشتیبانی
کلیدهای شما روی دستگاه شما می‌مانند. ما آنها را نمی‌بینیم و نمی‌توانیم کلمات گم‌شده را بازگردانیم.
نسخه آزمایشی. ارزش رمزارز ممکن است کم شود.
در حال بارگذاری…
شبکه
در حال کپی زنجیره
زنجیره متوقف است
زنجیره در حال کار است
نود آفلاین است
از {0} بلاک
{0}% کپی شد. تازه‌ترین بلاک اینجا: {1}. نودهای متصل: {2}.
اکنون به نود دسترسی نداریم.
بلاک جدیدی نمی‌رسد، پس پرداخت‌ها هنوز تأیید نمی‌شوند.
از اینجا شروع کنید
کیف پول خود را باز کنید و دارایی‌ها را ببینید.
کیف پول بسازید یا کیف قدیمی را با 12 کلمه‌اش باز کنید.
گردونه شانس
گردونه را رایگان امتحان کنید. کوینی مصرف نمی‌شود.
بررسی هر آدرس
آدرس HTMLCOIN
دیدن موجودی
این آدرس HTMLCOIN نیست.
نهایی نیست. نود ما بلاک‌ها را تا {0} کپی کرده است، پس کوین‌های جدیدتر هنوز حساب نشده‌اند.
موجودی در {0}، تاریخ تازه‌ترین بلاکی که داریم.
نود آفلاین است، پس شاید این قدیمی باشد.
موجودی توکن‌ها بارگذاری نشد.
کوین‌های استیکینگ یا ماینینگ که هنوز قابل خرج نیستند: {0} HTML
این صفحه را با https باز کنید
کیف پول پیش از ساخت کلید به اتصال امن نیاز دارد.
کیف پول HTMLCOIN شما
کیف پول روی همین دستگاه ساخته می‌شود. کلمات و کلیدهای شما هرگز برای ما فرستاده نمی‌شوند.
ساخت کیف پول جدید
از قبل کیف پول دارم
نسخه آزمایشی
می‌توانید کوین دریافت کنید و ببینید. ارسال پس از کار کردن دوباره زنجیره باز می‌شود. فعلاً مبلغ زیاد به اینجا منتقل نکنید.
این 12 کلمه را بنویسید
آنها را به همین ترتیب روی کاغذ بنویسید. هر کس این کلمات را داشته باشد می‌تواند کوین‌های شما را بردارد. اگر گم شوند، هیچ‌کس نمی‌تواند کیف پول را بازگرداند.
نوشتم
لغو
یکی از کلمات با کاغذ شما یکی نیست. بررسی و دوباره تلاش کنید.
کلمات خود را بررسی کنید
کلمه شماره {0}
ادامه
شروع دوباره
ذخیره کیف پول
دست‌کم 10 نویسه وارد کنید.
دو گذرواژه یکسان نیستند.
قفل کردن این دستگاه
این گذرواژه فقط از کیف پول روی همین دستگاه محافظت می‌کند. 12 کلمه یا کلید خصوصی شما همچنان کیف پول را در هر جایی باز می‌کند.
گذرواژه جدید
تکرار گذرواژه
این کلید خصوصی HTMLCOIN نیست.
باز کردن با کلید خصوصی
کلید خصوصی (WIF)
استفاده از 12 کلمه
این کلمات معتبر نیستند. املا و ترتیب را بررسی کنید.
باز کردن کیف پول قدیمی
12 کلمه شما
گذرواژه کیف پول وب قدیمی
اگر کلمات شما از کیف پول موبایل یا همین سایت است، خالی بگذارید. کیف پول وب قدیمی HTMLCOIN گذرواژه را با کلمات ترکیب می‌کرد، پس بدون آن کیف پول دیگری و خالی باز می‌شود.
استفاده از کلید خصوصی (WIF)
آدرس خود را انتخاب کنید
کیف پول وب از آدرس اول استفاده می‌کرد. کیف پول موبایل می‌توانست هر یک از این ده آدرس را به کار ببرد.
تا پایان کپی زنجیره، موجودی‌ها نهایی نیستند.
بازگشت
تازه‌سازی
کپی شد
خودتان انتخاب و کپی کنید
کپی آدرس
دارایی‌های شما
ارسال
ارسال پس از کار کردن دوباره زنجیره باز می‌شود.
دریافت
پشتیبان و ایمنی
نمایش نسخه پشتیبان
حذف از این دستگاه
گذرواژه
مطمئن شوید کسی صفحه شما را نمی‌بیند. این کلمات را هرگز در سایت دیگری ننویسید و برای کسی نفرستید.
نمایش
نسخه پشتیبان شما
به گذرواژه کیف پول وب قدیمی که هنگام باز کردن این کیف وارد کردید نیز نیاز دارید.
آدرس شماره {0} در فهرست.
این پس از یک دقیقه خودبه‌خود بسته می‌شود.
پنهان کردن
کیف پول از این مرورگر پاک می‌شود. فقط با 12 کلمه یا کلید خصوصی می‌توانید دوباره آن را باز کنید.
حذف
تأیید کنید که نسخه پشتیبان دارید.
نسخه پشتیبان را روی کاغذ دارم
گذرواژه نادرست است.
نمونه گردونه شانس
شما
بازیکن {0}
ده بازیکن نمونه، یک برنده.
چرخش رایگان
در حال چرخش…
بازیکن {0} این دور نمونه را برد.
شما این دور نمونه را بردید!
این فقط نمونه است. کوینی پرداخت یا برنده نمی‌شود. دورهای HTMLCOIN باز نیستند.
خبرهای تیم
جدید
هنوز خبری نیست. خبرهای راه‌اندازی دوباره اینجا می‌آید.
تیکت‌های شما
تیم آن را حذف کرد
پاسخ جدید
بسته
در انتظار تیم
پاسخ داده شد
پرسش از تیم
هرگز 12 کلمه، کلید خصوصی یا گذرواژه خود را نفرستید.
تیم هرگز آنها را نمی‌خواهد.
موضوع
نود و ماینینگ
توکن‌ها
دیگر
عنوان
پیام
ارسال تیکت
عنوان و پیام را بنویسید.
پیام شما کلمات کیف پول یا کلید خصوصی دارد. آن را پاک کنید. پشتیبانی هرگز به آن نیاز ندارد.
باز کردن تیکت از دستگاه دیگر
کد تیکت
باز کردن تیکت
تیکت فرستاده شد
روی این دستگاه ذخیره شد. برای خواندن پاسخ در دستگاه دیگر، این کد را نگه دارید. هر کس کد را داشته باشد می‌تواند تیکت را بخواند.
تیکت {0}
تیم HTMLCOIN
بازدیدکننده
پاسخ شما
ارسال پاسخ
فراموش کردن در این دستگاه
مشکلی پیش آمد. دوباره تلاش کنید.
تلاش‌ها زیاد بود. صبر کنید و دوباره تلاش کنید.
تیکت پیدا نشد. کد را بررسی کنید.
نود مشغول یا آفلاین است. کمی بعد تلاش کنید.
توکن‌های HRC20
قرارداد
کل عرضه
دارندگان
انتقال‌ها
قیمت بازار ندارد
قیمت معامله‌ای برای این توکن نداریم، پس ارزش بازار نشان داده نمی‌شود.
نود ما هنوز به این توکن نرسیده است.
اتصال کیف پول
دکمه را بزنید، کیف پول را باز کنید و «اتصال به ربات» را بزنید. کلیدها روی دستگاه شما می‌مانند.
اتصال به ربات
وصل شد. می‌توانید به گفتگو برگردید.
کیف پول وصل شد
زمان این دکمه تمام شده است. دوباره /login بفرستید.
هیچ توکن HRC20 در این آدرس پیدا نشد.
توکن‌های دیگر که تیم بررسی نکرده است
جستجوی توکن‌ها هنوز ادامه دارد، پس شاید برخی نشان داده نشوند.
کیف پول خود را وصل کنید
موجودی HTML و توکن‌ها
همه توکن‌های HRC20 شما
جزئیات یک توکن
نمایش آدرس متصل
قطع اتصال کیف پول
نخست /login را بفرستید یا آدرسی که با H شروع می‌شود.
کارت
حیوانات
ورود با کیف پول
کیف پول شما پیام کوتاهی را امضا می‌کند تا ثابت شود آدرس از آن شماست. کوینی جابه‌جا نمی‌شود و کارمزدی ندارد.
ورود
خروج
نخست کیف پول بسازید یا باز کنید.
کارت دیجیتال
اطلاعات تماس خود را با یک لینک یا کد QR به اشتراک بگذارید.
سوابق سلامت را نگه دارید و صفحه‌ای بسازید که هنگام گم شدن حیوان کمک کند.
هر کس لینک را داشته باشد این صفحه را می‌بیند. فقط آنچه می‌خواهید دیده شود بنویسید.
عکس
حذف عکس
نام
شغل یا عنوان
شرکت
درباره
تلفن
ایمیل
وب‌سایت
شهر
لینک کارت
از 3 تا 40 حرف کوچک انگلیسی، عدد یا خط تیره استفاده کنید.
این لینک پیش‌تر گرفته شده است.
رنگ
نمایش آدرس HTMLCOIN من
ذخیره
ذخیره شد
دیدن صفحه
کپی لینک
حذف
برای همیشه حذف شود؟
ذخیره مخاطب
تماس
گزارش این صفحه
افزودن حیوان
حیوان
سگ
گربه
پرنده
خرگوش
اسب
نژاد
تاریخ تولد
نمایش شماره من در صفحه حیوان
این حیوان گم شده است
حیوانات گم‌شده
گم‌شده
اگر این حیوان را پیدا کرده‌اید، با صاحبش تماس بگیرید.
سوابق سلامت
واکسن
مراجعه به دامپزشک
دارو
جزئیات
تاریخ
تاریخ بعدی
افزودن
فقط شما این سوابق را می‌بینید.
این صفحه وجود ندارد.
نام را بنویسید.
این عکس قابل استفاده نیست. عکس JPG یا PNG انتخاب کنید.
می‌توانید تا 5 حیوان اضافه کنید.
دوباره وارد شوید.
جزئیات و تاریخ را بنویسید.
هیچ حیوانی گم‌شده ثبت نشده است.
بازار
خدمات، کارها و کالاهای فروشی
خدمات
کارها
برای فروش
خدمتی ارائه می‌دهم
برای کاری کسی را می‌خواهم
چیزی می‌فروشم
افزودن آگهی
آگهی‌های من
عنوان آگهی
قیمت
دسته
طراحی
برنامه‌نویسی
نویسندگی
ترجمه
بازاریابی
الکترونیک
خانه و باغ
پوشاک
راه تماس
دست‌کم یک راه تماس بنویسید.
فقط اعضای واردشده اطلاعات تماس شما را می‌بینند.
برای دیدن اطلاعات تماس وارد شوید.
HTMLCOIN پولی نگه نمی‌دارد و آگهی‌ها را بررسی نمی‌کند. به فرد ناشناس پیش‌پرداخت ندهید.
چیز غیرقانونی، سلاح، مواد مخدر، محتوای بزرگسالان یا پیشنهاد سرمایه‌گذاری نگذارید.
هنوز آگهی‌ای اینجا نیست.
جستجو
می‌توانید تا 10 آگهی اضافه کنید.
آگهی پس از 60 روز خودبه‌خود بسته می‌شود.
عنوان و توضیح را بنویسید.
قیمت توافقی
سفارش‌ها و گفتگوها
در انتظار پاسخ
در حال انجام
پایان‌یافته علامت خورده
تکمیل شد
لغو شد
پذیرفتن
رد کردن
علامت زدن به‌عنوان پایان‌یافته
تأیید تکمیل
لغو این سفارش
هنوز چیزی اینجا نیست.
این کار برگشت‌پذیر نیست. ادامه می‌دهید؟
فقط پس از دریافت کار یا کالا تأیید کنید.
به این عضو امتیاز دهید
همه می‌توانند نظر شما را بخوانند.
ستاره‌ها
یک نظر کوتاه بنویسید
ارسال نظر
این سفارش بسته است.
سفارش این خدمت
درخواست برای این کار
درخواست خرید
پیام شما یک گفتگو باز می‌کند. عضو دیگر می‌تواند بپذیرد یا رد کند.
نظرها
هنوز نظری نیست.
این نظرها را اعضا می‌نویسند. HTMLCOIN آن‌ها را بررسی نمی‌کند.
نمی‌توانید آگهی خودتان را سفارش دهید.
شما اینجا یک سفارش باز دارید.
یک پیام بنویسید.
سفارش تغییر کرده است. دوباره آن را باز کنید.
سفارش تغییر کرده است.
دریافت خبر سفارش‌ها در تلگرام
باز کردن تلگرام
هشدار فقط می‌گوید که خبری هست و هرگز متن پیام را نشان نمی‌دهد.
هشدار سفارش‌ها روشن است. وقتی سفارشی تغییر کند یا پیامی برسد به شما می‌نویسم. برای خاموش کردن /alerts را بفرستید.
هشدار سفارش‌ها خاموش است.
در سفارش‌های HTMLCOIN شما خبر تازه‌ای هست.
این پیوند منقضی شده است. «سفارش‌ها و گفتگوها» را باز کنید و دوباره امتحان کنید.
هشدار سفارش‌ها
پیوستن به این دور
شما در این دور هستید
{0} از 10 بازیکن
چرخ با پیوستن 10 بازیکن می‌چرخد، یا 10 دقیقه پس از بازیکن دوم.
دور {0}
بازیکنان
جای {0}
برندگان اخیر
هنوز دوری تمام نشده است.
تبریک!
شما برنده شدید!
{0} برنده دور {1} شد.
دورهای رایگان برای سرگرمی است. نه هزینه ورود دارد و نه جایزه. دورهای HTMLCOIN باز نیست.
وقتی بپیوندید همه نشانی کیف پول شما را می‌بینند.
بررسی نتیجه
نتیجه درست است.
نتیجه همخوانی ندارد. لطفاً به پشتیبانی بگویید.
برنده چگونه انتخاب می‌شود
پیش از باز شدن دور، یک عدد محرمانه را قفل می‌کنیم و اثر انگشت آن را نشان می‌دهیم. برنده از همان عدد و فهرست بازیکنان به دست می‌آید، پس مرورگر شما می‌تواند بعداً نتیجه را بررسی کند.
چرخ تا {0} دیگر می‌چرخد
شما برنده دور {0} چرخ شانس شدید!
این دور رایگان بود، پس جایزه‌ای ندارد.
دور بعد
`;var wc=`Inicio
Monedero
Ruleta
Noticias
Ayuda
Tus claves se quedan en tu dispositivo. No podemos verlas ni recuperar una frase perdida.
Versión de prueba. Las criptomonedas pueden perder valor.
Cargando…
Red
Copiando la cadena
La cadena está en pausa
La cadena está en marcha
El nodo está desconectado
de {0} bloques
{0}% copiado. Último bloque aquí: {1}. Nodos conectados: {2}.
Ahora no podemos conectar con el nodo.
No llegan bloques nuevos, así que los pagos aún no pueden confirmarse.
Empieza aquí
Abre tu monedero y mira tus activos.
Crea un monedero o abre el antiguo con sus 12 palabras.
Ruleta de la suerte
Prueba la ruleta gratis. No se usan monedas.
Consultar una dirección
Dirección HTMLCOIN
Ver saldo
Esto no es una dirección HTMLCOIN.
No es definitivo. Nuestro nodo ha copiado los bloques hasta el {0}, así que las monedas más recientes aún no cuentan.
Saldo al {0}, el último bloque que tenemos.
El nodo está desconectado, así que esto puede ser antiguo.
No se pudieron cargar los saldos de tokens.
Aún no se puede gastar, de staking o minería: {0} HTML
Abre esta página con https
El monedero necesita una conexión segura antes de crear claves.
Tu monedero HTMLCOIN
El monedero se crea en este dispositivo. Tu frase y tus claves nunca se nos envían.
Crear monedero nuevo
Ya tengo un monedero
Versión de prueba
Puedes recibir y ver monedas. Los envíos se abrirán cuando la cadena vuelva a funcionar. No traigas aquí grandes cantidades todavía.
Escribe estas 12 palabras
Escríbelas en papel, en este orden. Quien tenga estas palabras puede llevarse tus monedas. Si las pierdes, nadie puede recuperar el monedero.
Ya las escribí
Cancelar
Una de las palabras no coincide con tu papel. Revísala e inténtalo de nuevo.
Comprueba tus palabras
Palabra número {0}
Continuar
Empezar de nuevo
Guardar monedero
Usa al menos 10 caracteres.
Las dos contraseñas son distintas.
Bloquea este dispositivo
Esta contraseña protege el monedero solo en este dispositivo. Tus 12 palabras o tu clave privada siguen abriendo el monedero en cualquier lugar.
Contraseña nueva
Repite la contraseña
Esto no es una clave privada de HTMLCOIN.
Abrir con una clave privada
Clave privada (WIF)
Usar 12 palabras
Estas palabras no son una frase válida. Revisa la ortografía y el orden.
Abre tu monedero antiguo
Tus 12 palabras
Contraseña del monedero web antiguo
Déjalo vacío si tus palabras vienen del monedero móvil o de este sitio. El antiguo monedero web de HTMLCOIN mezclaba su contraseña con la frase; sin ella se abre otro monedero vacío.
Usar una clave privada (WIF)
Elige tu dirección
El monedero web usaba la primera dirección. El móvil podía usar cualquiera de estas diez.
Los saldos no son definitivos hasta que termine la copia de la cadena.
Atrás
Actualizar
Copiado
Selecciónala y cópiala a mano
Copiar dirección
Tus activos
Enviar
Los envíos se abrirán cuando la cadena vuelva a funcionar.
Recibir
Copia de seguridad y protección
Mostrar mi copia
Quitar de este dispositivo
Contraseña
Asegúrate de que nadie vea tu pantalla. Nunca escribas estas palabras en otro sitio web ni se las envíes a nadie.
Mostrar
Tu copia de seguridad
También necesitas la contraseña del monedero web antiguo que escribiste al abrir este monedero.
Dirección número {0} de la lista.
Esto se cierra solo después de un minuto.
Ocultar
El monedero se borrará de este navegador. Solo podrás abrirlo de nuevo con tus 12 palabras o tu clave privada.
Quitar
Confirma que tienes tu copia de seguridad.
Tengo mi copia en papel
Contraseña incorrecta.
Demo de la ruleta
Tú
Jugador {0}
Diez jugadores de prueba, un ganador.
Girar gratis
Girando…
El jugador {0} gana esta ronda de prueba.
¡Ganas esta ronda de prueba!
Es solo una demo. No se pagan ni se ganan monedas. Las rondas con HTMLCOIN no están abiertas.
Noticias del equipo
NUEVO
Aún no hay noticias. Aquí aparecerán las novedades del reinicio.
Tus consultas
Eliminada por el equipo
Respuesta nueva
Cerrada
Esperando al equipo
Respondida
Pregunta al equipo
Nunca envíes tus 12 palabras, tu clave privada ni tu contraseña.
El equipo nunca te las pedirá.
Tema
Nodo y minería
Tokens
Otro
Asunto
Mensaje
Enviar consulta
Escribe un asunto y un mensaje.
Tu mensaje contiene una frase de monedero o una clave privada. Quítala. El equipo de ayuda nunca la necesita.
Abrir una consulta de otro dispositivo
Código de la consulta
Abrir consulta
Consulta enviada
Está guardada en este dispositivo. Para leer la respuesta en otro, guarda este código. Cualquiera que tenga el código puede leer la consulta.
Consulta {0}
Equipo HTMLCOIN
Visitante
Tu respuesta
Enviar respuesta
Olvidar en este dispositivo
Algo salió mal. Inténtalo de nuevo.
Demasiados intentos. Espera e inténtalo de nuevo.
No se encontró la consulta. Revisa el código.
El nodo está ocupado o desconectado. Inténtalo pronto.
Tokens HRC20
Contrato
Suministro total
Titulares
Transferencias
Sin precio de mercado
No tenemos un precio de negociación para este token, así que no mostramos valor de mercado.
Nuestro nodo aún no ha llegado a este token.
Conectar monedero
Pulsa el botón, abre tu monedero y toca "Conectar con el bot". Tus claves se quedan en tu dispositivo.
Conectar con el bot
Conectado. Ya puedes volver al chat.
Monedero conectado
Este botón ha caducado. Envía /login otra vez.
No se encontraron tokens HRC20 en esta dirección.
Otros tokens, no revisados por el equipo
La búsqueda de tokens sigue en marcha, así que pueden faltar algunos.
Conecta tu monedero
Saldo de HTML y tokens
Todos tus tokens HRC20
Detalles de un token
Muestra la dirección conectada
Desconecta el monedero
Envía primero /login o una dirección que empiece por H.
Tarjeta
Mascotas
Entra con tu monedero
Tu monedero firma un mensaje breve para demostrar que la dirección es tuya. No se mueven monedas ni se paga comisión.
Entrar
Salir
Primero crea o abre un monedero.
Tarjeta digital
Comparte tus datos de contacto con un enlace o código QR.
Guarda su historial de salud y crea una página que ayude si se pierde.
Cualquiera con el enlace puede ver esta página. Añade solo lo que quieras compartir.
Foto
Quitar foto
Nombre
Trabajo o cargo
Empresa
Sobre mí
Teléfono
Correo
Sitio web
Ciudad
Enlace de la tarjeta
Usa de 3 a 40 letras minúsculas, números o guiones.
Este enlace ya está ocupado.
Color
Mostrar mi dirección HTMLCOIN
Guardar
Guardado
Ver página
Copiar enlace
Borrar
¿Borrar para siempre?
Guardar contacto
Llamar
Denunciar esta página
Añadir mascota
Animal
Perro
Gato
Pájaro
Conejo
Caballo
Raza
Fecha de nacimiento
Mostrar mi teléfono en la página de la mascota
Esta mascota está perdida
Mascotas perdidas
PERDIDA
Si encontraste esta mascota, contacta con su dueño.
Historial de salud
Vacuna
Visita al veterinario
Medicina
Detalles
Fecha
Próxima fecha
Añadir
Solo tú puedes ver este historial.
Esta página no existe.
Escribe un nombre.
No se puede usar esta foto. Elige una imagen JPG o PNG.
Puedes añadir hasta 5 mascotas.
Vuelve a entrar.
Escribe los detalles y una fecha.
No hay mascotas marcadas como perdidas.
Mercado
Servicios, trabajos y artículos en venta
Servicios
Trabajos
En venta
Ofrezco un servicio
Necesito a alguien para un trabajo
Vendo algo
Añadir anuncio
Mis anuncios
Título
Precio
Categoría
Diseño
Programación
Redacción
Traducción
Marketing
Electrónica
Casa y jardín
Ropa
Contacto
Escribe al menos una forma de contactarte.
Solo los miembros que han entrado ven tus datos de contacto.
Entra para ver los datos de contacto.
HTMLCOIN no guarda pagos ni revisa los anuncios. No pagues por adelantado a un desconocido.
No publiques nada ilegal, armas, drogas, contenido para adultos ni ofertas de inversión.
Aún no hay anuncios aquí.
Buscar
Puedes añadir hasta 10 anuncios.
El anuncio se cierra solo después de 60 días.
Escribe un título y una descripción.
Precio a convenir
Pedidos y chats
Esperando respuesta
En curso
Marcado como terminado
Completado
Cancelado
Aceptar
Rechazar
Marcar como terminado
Confirmar que está completo
Cancelar este pedido
Aún no hay nada aquí.
Esto no se puede deshacer. ¿Continuar?
Confirma solo después de recibir el trabajo o el artículo.
Valorar a este miembro
Todos pueden leer tu reseña.
Estrellas
Escribe una reseña corta
Enviar reseña
Este pedido está cerrado.
Pedir este servicio
Postularme a este trabajo
Preguntar para comprar
Tu mensaje abre un chat. El otro miembro puede aceptar o rechazar.
Reseñas
Aún no hay reseñas.
Los miembros escriben estas reseñas. HTMLCOIN no las verifica.
No puedes pedir tu propio anuncio.
Ya tienes un pedido abierto aquí.
Escribe un mensaje.
El pedido ha cambiado. Ábrelo de nuevo.
El pedido ha cambiado.
Recibir avisos de pedidos en Telegram
Abrir Telegram
El aviso solo dice que hay novedades. Nunca muestra el mensaje.
Los avisos de pedidos están activados. Te escribiré cuando cambie un pedido o llegue un mensaje. Envía /alerts para desactivarlos.
Los avisos de pedidos están desactivados.
Hay novedades en tus pedidos de HTMLCOIN.
Este enlace ha caducado. Abre "Pedidos y chats" e inténtalo de nuevo.
Avisos de pedidos
Unirme a esta ronda
Estás en esta ronda
{0} de 10 jugadores
La rueda gira cuando hay 10 jugadores, o 10 minutos después del segundo.
Ronda {0}
Jugadores
Lugar {0}
Últimos ganadores
Aún no ha terminado ninguna ronda.
¡Felicidades!
¡Has ganado!
{0} ganó la ronda {1}.
Rondas gratis para divertirse. No hay entrada que pagar ni premio. Las rondas con HTMLCOIN no están abiertas.
Todos pueden ver la dirección de tu monedero cuando te unes.
Comprobar el resultado
El resultado es correcto.
El resultado no coincide. Avisa a soporte.
Cómo se elige al ganador
Antes de abrir una ronda fijamos un número secreto y mostramos su huella. El ganador sale de ese número y de la lista de jugadores, así tu navegador puede comprobar el resultado después.
La rueda gira en {0}
¡Has ganado la ronda {0} de Lucky Spin!
Fue una ronda gratis, así que no hay premio.
Siguiente ronda
`;var kc=`Início
Carteira
Roleta
Notícias
Suporte
Suas chaves ficam no seu aparelho. Não podemos vê-las nem recuperar uma frase perdida.
Versão de teste. Criptomoedas podem perder valor.
Carregando…
Rede
Copiando a rede
A rede está pausada
A rede está funcionando
O nó está offline
de {0} blocos
{0}% copiado. Último bloco aqui: {1}. Nós conectados: {2}.
Não conseguimos acessar o nó agora.
Não chegam blocos novos, então os pagamentos ainda não podem ser confirmados.
Comece aqui
Abra sua carteira e veja seus ativos.
Crie uma carteira ou abra a antiga com as 12 palavras.
Roleta da sorte
Teste a roleta de graça. Nenhuma moeda é usada.
Consultar um endereço
Endereço HTMLCOIN
Ver saldo
Isto não é um endereço HTMLCOIN.
Não é definitivo. Nosso nó copiou os blocos até {0}, então as moedas mais novas ainda não foram contadas.
Saldo em {0}, o último bloco que temos.
O nó está offline, então isto pode estar antigo.
Não foi possível carregar os saldos de tokens.
Ainda não pode ser gasto, de staking ou mineração: {0} HTML
Abra esta página com https
A carteira precisa de uma conexão segura antes de criar chaves.
Sua carteira HTMLCOIN
A carteira é criada neste aparelho. Sua frase e suas chaves nunca são enviadas para nós.
Criar carteira nova
Já tenho uma carteira
Versão de teste
Você pode receber e ver moedas. O envio será aberto quando a rede voltar a funcionar. Não traga valores altos para cá ainda.
Anote estas 12 palavras
Escreva-as em papel, nesta ordem. Quem tiver estas palavras pode levar suas moedas. Se você perdê-las, ninguém consegue recuperar a carteira.
Já anotei
Cancelar
Uma das palavras não confere com o seu papel. Verifique e tente de novo.
Confira suas palavras
Palavra número {0}
Continuar
Começar de novo
Salvar carteira
Use pelo menos 10 caracteres.
As duas senhas são diferentes.
Bloqueie este aparelho
Esta senha protege a carteira apenas neste aparelho. Suas 12 palavras ou a chave privada ainda abrem a carteira em qualquer lugar.
Nova senha
Repita a senha
Isto não é uma chave privada HTMLCOIN.
Abrir com uma chave privada
Chave privada (WIF)
Usar 12 palavras
Estas palavras não são uma frase válida. Confira a grafia e a ordem.
Abra sua carteira antiga
Suas 12 palavras
Senha da carteira web antiga
Deixe vazio se suas palavras vieram da carteira do celular ou deste site. A antiga carteira web da HTMLCOIN misturava a senha com a frase; sem ela, abre-se outra carteira vazia.
Usar uma chave privada (WIF)
Escolha seu endereço
A carteira web usava o primeiro endereço. A do celular podia usar qualquer um destes dez.
Os saldos não são definitivos até a cópia da rede terminar.
Voltar
Atualizar
Copiado
Selecione e copie manualmente
Copiar endereço
Seus ativos
Enviar
O envio será aberto quando a rede voltar a funcionar.
Receber
Backup e segurança
Mostrar meu backup
Remover deste aparelho
Senha
Garanta que ninguém veja sua tela. Nunca digite estas palavras em outro site nem as envie a ninguém.
Mostrar
Seu backup
Você também precisa da senha da carteira web antiga que digitou ao abrir esta carteira.
Endereço número {0} da lista.
Isto fecha sozinho depois de um minuto.
Ocultar
A carteira será apagada deste navegador. Você só poderá abri-la de novo com as 12 palavras ou a chave privada.
Remover
Confirme que você tem o backup.
Tenho meu backup em papel
Senha incorreta.
Demonstração da roleta
Você
Jogador {0}
Dez jogadores de teste, um vencedor.
Girar de graça
Girando…
O jogador {0} venceu esta rodada de teste.
Você venceu esta rodada de teste!
É só uma demonstração. Nenhuma moeda é paga ou ganha. As rodadas com HTMLCOIN não estão abertas.
Notícias da equipe
NOVO
Ainda não há notícias. As novidades sobre o reinício aparecerão aqui.
Seus chamados
Removido pela equipe
Nova resposta
Fechado
Aguardando a equipe
Respondido
Fale com a equipe
Nunca envie suas 12 palavras, chave privada ou senha.
A equipe nunca vai pedir isso.
Tema
Nó e mineração
Tokens
Outro
Assunto
Mensagem
Enviar chamado
Escreva um assunto e uma mensagem.
Sua mensagem contém uma frase de carteira ou chave privada. Remova-a. O suporte nunca precisa disso.
Abrir um chamado de outro aparelho
Código do chamado
Abrir chamado
Chamado enviado
Ele está salvo neste aparelho. Para ler a resposta em outro, guarde este código. Quem tiver o código pode ler o chamado.
Chamado {0}
Equipe HTMLCOIN
Visitante
Sua resposta
Enviar resposta
Esquecer neste aparelho
Algo deu errado. Tente de novo.
Tentativas demais. Espere e tente de novo.
Chamado não encontrado. Confira o código.
O nó está ocupado ou offline. Tente em breve.
Tokens HRC20
Contrato
Oferta total
Titulares
Transferências
Sem preço de mercado
Não temos preço de negociação para este token, por isso não mostramos valor de mercado.
Nosso nó ainda não chegou a este token.
Conectar carteira
Toque no botão, abra sua carteira e toque em "Conectar ao bot". Suas chaves ficam no seu aparelho.
Conectar ao bot
Conectado. Você já pode voltar ao chat.
Carteira conectada
Este botão expirou. Envie /login de novo.
Nenhum token HRC20 foi encontrado neste endereço.
Outros tokens, não verificados pela equipe
A busca de tokens ainda está em andamento, então alguns podem faltar.
Conecte sua carteira
Saldo de HTML e tokens
Todos os seus tokens HRC20
Detalhes de um token
Mostra o endereço conectado
Desconecta a carteira
Envie /login primeiro ou um endereço que comece com H.
Cartão
Pets
Entre com sua carteira
Sua carteira assina uma mensagem curta para provar que o endereço é seu. Nenhuma moeda sai e não há taxa.
Entrar
Sair
Primeiro crie ou abra uma carteira.
Cartão digital
Compartilhe seus contatos com um link ou QR code.
Guarde o histórico de saúde e crie uma página que ajude se o pet se perder.
Qualquer pessoa com o link pode ver esta página. Coloque só o que quiser compartilhar.
Foto
Remover foto
Nome
Trabalho ou cargo
Empresa
Sobre
Telefone
E-mail
Site
Cidade
Link do cartão
Use de 3 a 40 letras minúsculas, números ou hifens.
Este link já está em uso.
Cor
Mostrar meu endereço HTMLCOIN
Salvar
Salvo
Ver página
Copiar link
Apagar
Apagar para sempre?
Salvar contato
Ligar
Denunciar esta página
Adicionar pet
Animal
Cachorro
Gato
Pássaro
Coelho
Cavalo
Raça
Data de nascimento
Mostrar meu telefone na página do pet
Este pet está perdido
Pets perdidos
PERDIDO
Se você encontrou este pet, fale com o dono.
Histórico de saúde
Vacina
Consulta veterinária
Remédio
Detalhes
Data
Próxima data
Adicionar
Só você pode ver este histórico.
Esta página não existe.
Escreva um nome.
Esta foto não pode ser usada. Escolha uma imagem JPG ou PNG.
Você pode adicionar até 5 pets.
Entre novamente.
Escreva os detalhes e uma data.
Nenhum pet está marcado como perdido.
Mercado
Serviços, trabalhos e itens à venda
Serviços
Trabalhos
À venda
Ofereço um serviço
Preciso de alguém para um trabalho
Estou vendendo algo
Adicionar anúncio
Meus anúncios
Título
Preço
Categoria
Design
Programação
Redação
Tradução
Marketing
Eletrônicos
Casa e jardim
Roupas
Contato
Escreva pelo menos uma forma de contato.
Só membros que entraram veem seus dados de contato.
Entre para ver os dados de contato.
A HTMLCOIN não guarda pagamentos nem verifica anúncios. Não pague adiantado a um desconhecido.
Não anuncie nada ilegal, armas, drogas, conteúdo adulto ou ofertas de investimento.
Ainda não há anúncios aqui.
Buscar
Você pode adicionar até 10 anúncios.
O anúncio fecha sozinho depois de 60 dias.
Escreva um título e uma descrição.
Preço a combinar
Pedidos e conversas
Aguardando resposta
Em andamento
Marcado como terminado
Concluído
Cancelado
Aceitar
Recusar
Marcar como terminado
Confirmar que está concluído
Cancelar este pedido
Ainda não há nada aqui.
Isto não pode ser desfeito. Continuar?
Confirme somente depois de receber o trabalho ou o item.
Avaliar este membro
Todos podem ler sua avaliação.
Estrelas
Escreva uma avaliação curta
Enviar avaliação
Este pedido está fechado.
Pedir este serviço
Candidatar-me a este trabalho
Perguntar para comprar
Sua mensagem abre uma conversa. O outro membro pode aceitar ou recusar.
Avaliações
Ainda não há avaliações.
Os membros escrevem estas avaliações. A HTMLCOIN não as verifica.
Você não pode pedir o seu próprio anúncio.
Você já tem um pedido aberto aqui.
Escreva uma mensagem.
O pedido mudou. Abra-o novamente.
O pedido mudou.
Receber avisos de pedidos no Telegram
Abrir o Telegram
O aviso só diz que há novidades. Ele nunca mostra a mensagem.
Os avisos de pedidos estão ligados. Vou escrever quando um pedido mudar ou chegar uma mensagem. Envie /alerts para desligá-los.
Os avisos de pedidos estão desligados.
Há novidades nos seus pedidos da HTMLCOIN.
Este link expirou. Abra "Pedidos e conversas" e tente de novo.
Avisos de pedidos
Entrar nesta rodada
Você está nesta rodada
{0} de 10 jogadores
A roda gira quando houver 10 jogadores, ou 10 minutos depois do segundo.
Rodada {0}
Jogadores
Lugar {0}
Últimos vencedores
Nenhuma rodada terminou ainda.
Parabéns!
Você ganhou!
{0} ganhou a rodada {1}.
Rodadas grátis por diversão. Não há taxa de entrada nem prêmio. As rodadas com HTMLCOIN não estão abertas.
Todos podem ver o endereço da sua carteira quando você entra.
Conferir o resultado
O resultado está correto.
O resultado não confere. Avise o suporte.
Como o vencedor é escolhido
Antes de abrir uma rodada, travamos um número secreto e mostramos a impressão digital dele. O vencedor sai desse número e da lista de jogadores, então o seu navegador pode conferir o resultado depois.
A roda gira em {0}
Você ganhou a rodada {0} do Lucky Spin!
Foi uma rodada grátis, então não há prêmio.
Próxima rodada
`;var vc=`Accueil
Portefeuille
Roue
Actualités
Aide
Vos clés restent sur votre appareil. Nous ne pouvons ni les voir ni récupérer une phrase perdue.
Version de test. Les cryptomonnaies peuvent perdre de la valeur.
Chargement…
Réseau
Copie de la chaîne en cours
La chaîne est en pause
La chaîne fonctionne
Le nœud est hors ligne
sur {0} blocs
{0} % copiés. Dernier bloc ici : {1}. Nœuds connectés : {2}.
Nous ne pouvons pas joindre le nœud pour le moment.
Aucun nouveau bloc n'arrive, les paiements ne peuvent donc pas encore être confirmés.
Commencez ici
Ouvrez votre portefeuille et voyez vos avoirs.
Créez un portefeuille ou ouvrez l'ancien avec ses 12 mots.
Roue de la chance
Essayez la roue gratuitement. Aucune pièce n'est utilisée.
Vérifier une adresse
Adresse HTMLCOIN
Voir le solde
Ce n'est pas une adresse HTMLCOIN.
Pas définitif. Notre nœud a copié les blocs jusqu'au {0}, les pièces plus récentes ne sont donc pas encore comptées.
Solde au {0}, date du dernier bloc que nous avons.
Le nœud est hors ligne, ceci peut donc être ancien.
Impossible de charger les soldes de jetons.
Pas encore dépensable, issu du staking ou du minage : {0} HTML
Ouvrez cette page en https
Le portefeuille a besoin d'une connexion sécurisée avant de créer des clés.
Votre portefeuille HTMLCOIN
Le portefeuille est créé sur cet appareil. Votre phrase et vos clés ne nous sont jamais envoyées.
Créer un portefeuille
J'ai déjà un portefeuille
Version de test
Vous pouvez recevoir et voir des pièces. L'envoi ouvrira quand la chaîne fonctionnera à nouveau. N'apportez pas encore de grosses sommes ici.
Notez ces 12 mots
Écrivez-les sur papier, dans cet ordre. Toute personne qui a ces mots peut prendre vos pièces. Si vous les perdez, personne ne peut récupérer le portefeuille.
Je les ai notés
Annuler
Un des mots ne correspond pas à votre papier. Vérifiez et réessayez.
Vérifiez vos mots
Mot numéro {0}
Continuer
Recommencer
Enregistrer
Utilisez au moins 10 caractères.
Les deux mots de passe sont différents.
Verrouillez cet appareil
Ce mot de passe protège le portefeuille sur cet appareil seulement. Vos 12 mots ou votre clé privée l'ouvrent toujours n'importe où.
Nouveau mot de passe
Répétez le mot de passe
Ce n'est pas une clé privée HTMLCOIN.
Ouvrir avec une clé privée
Clé privée (WIF)
Utiliser 12 mots
Ces mots ne forment pas une phrase valide. Vérifiez l'orthographe et l'ordre.
Ouvrez votre ancien portefeuille
Vos 12 mots
Mot de passe de l'ancien portefeuille web
Laissez vide si vos mots viennent du portefeuille mobile ou de ce site. L'ancien portefeuille web HTMLCOIN mêlait son mot de passe à la phrase ; sans lui, un autre portefeuille vide s'ouvre.
Utiliser une clé privée (WIF)
Choisissez votre adresse
Le portefeuille web utilisait la première adresse. Le portefeuille mobile pouvait utiliser l'une de ces dix.
Les soldes ne sont pas définitifs tant que la copie de la chaîne n'est pas finie.
Retour
Actualiser
Copié
Sélectionnez-la et copiez-la à la main
Copier l'adresse
Vos avoirs
Envoyer
L'envoi ouvrira quand la chaîne fonctionnera à nouveau.
Recevoir
Sauvegarde et sécurité
Afficher ma sauvegarde
Retirer de cet appareil
Mot de passe
Assurez-vous que personne ne voit votre écran. Ne tapez jamais ces mots sur un autre site et ne les envoyez à personne.
Afficher
Votre sauvegarde
Il vous faut aussi le mot de passe de l'ancien portefeuille web saisi en ouvrant ce portefeuille.
Adresse numéro {0} de la liste.
Ceci se ferme tout seul après une minute.
Masquer
Le portefeuille sera effacé de ce navigateur. Vous ne pourrez le rouvrir qu'avec vos 12 mots ou votre clé privée.
Retirer
Confirmez que vous avez votre sauvegarde.
J'ai ma sauvegarde sur papier
Mot de passe incorrect.
Démo de la roue
Vous
Joueur {0}
Dix joueurs de démonstration, un gagnant.
Tourner gratuitement
La roue tourne…
Le joueur {0} gagne cette manche de démonstration.
Vous gagnez cette manche de démonstration !
Ce n'est qu'une démo. Aucune pièce n'est payée ni gagnée. Les manches avec HTMLCOIN ne sont pas ouvertes.
Actualités de l'équipe
NOUVEAU
Pas encore d'actualités. Les nouvelles de la relance paraîtront ici.
Vos tickets
Supprimé par l'équipe
Nouvelle réponse
Fermé
En attente de l'équipe
Répondu
Contacter l'équipe
N'envoyez jamais vos 12 mots, votre clé privée ou votre mot de passe.
L'équipe ne vous les demandera jamais.
Sujet
Nœud et minage
Jetons
Autre
Objet
Message
Envoyer le ticket
Écrivez un objet et un message.
Votre message contient une phrase de portefeuille ou une clé privée. Retirez-la. L'aide n'en a jamais besoin.
Ouvrir un ticket d'un autre appareil
Code du ticket
Ouvrir le ticket
Ticket envoyé
Il est enregistré sur cet appareil. Pour lire la réponse ailleurs, gardez ce code. Toute personne qui a le code peut lire le ticket.
Ticket {0}
Équipe HTMLCOIN
Visiteur
Votre réponse
Envoyer la réponse
Oublier sur cet appareil
Une erreur est survenue. Réessayez.
Trop de tentatives. Attendez puis réessayez.
Ticket introuvable. Vérifiez le code.
Le nœud est occupé ou hors ligne. Réessayez bientôt.
Jetons HRC20
Contrat
Offre totale
Détenteurs
Transferts
Pas de prix de marché
Nous n'avons pas de prix d'échange pour ce jeton, aucune valeur de marché n'est donc affichée.
Notre nœud n'a pas encore atteint ce jeton.
Connecter le portefeuille
Appuyez sur le bouton, ouvrez votre portefeuille et touchez « Connecter au bot ». Vos clés restent sur votre appareil.
Connecter au bot
Connecté. Vous pouvez revenir à la discussion.
Portefeuille connecté
Ce bouton a expiré. Envoyez à nouveau /login.
Aucun jeton HRC20 trouvé à cette adresse.
Autres jetons, non vérifiés par l'équipe
La recherche de jetons est en cours, certains peuvent manquer.
Connecter votre portefeuille
Soldes HTML et jetons
Tous vos jetons HRC20
Détails d'un jeton
Afficher l'adresse connectée
Déconnecter le portefeuille
Envoyez d'abord /login, ou une adresse commençant par H.
Carte
Animaux
Connectez-vous avec votre portefeuille
Votre portefeuille signe un court message pour prouver que l'adresse est à vous. Aucune pièce ne bouge et il n'y a pas de frais.
Se connecter
Se déconnecter
Créez ou ouvrez d'abord un portefeuille.
Carte numérique
Partagez vos coordonnées avec un lien ou un QR code.
Gardez le carnet de santé et créez une page utile si l'animal se perd.
Toute personne ayant le lien peut voir cette page. N'ajoutez que ce que vous voulez partager.
Photo
Retirer la photo
Nom
Métier ou titre
Entreprise
À propos
Téléphone
E-mail
Site web
Ville
Lien de la carte
Utilisez 3 à 40 lettres minuscules, chiffres ou tirets.
Ce lien est déjà pris.
Couleur
Afficher mon adresse HTMLCOIN
Enregistrer
Enregistré
Voir la page
Copier le lien
Supprimer
Supprimer définitivement ?
Enregistrer le contact
Appeler
Signaler cette page
Ajouter un animal
Animal
Chien
Chat
Oiseau
Lapin
Cheval
Race
Date de naissance
Afficher mon numéro sur la page de l'animal
Cet animal est perdu
Animaux perdus
PERDU
Si vous avez trouvé cet animal, contactez son propriétaire.
Carnet de santé
Vaccin
Visite vétérinaire
Médicament
Détails
Date
Prochaine date
Ajouter
Vous seul pouvez voir ce carnet.
Cette page n'existe pas.
Écrivez un nom.
Cette photo ne convient pas. Choisissez une image JPG ou PNG.
Vous pouvez ajouter jusqu'à 5 animaux.
Reconnectez-vous.
Écrivez les détails et une date.
Aucun animal n'est signalé perdu.
Marché
Services, missions et objets à vendre
Services
Missions
À vendre
Je propose un service
Je cherche quelqu'un pour une mission
Je vends quelque chose
Ajouter une annonce
Mes annonces
Titre
Prix
Catégorie
Design
Programmation
Rédaction
Traduction
Marketing
Électronique
Maison et jardin
Vêtements
Contact
Indiquez au moins un moyen de vous contacter.
Seuls les membres connectés voient vos coordonnées.
Connectez-vous pour voir les coordonnées.
HTMLCOIN ne garde pas les paiements et ne vérifie pas les annonces. Ne payez pas d'avance un inconnu.
Ne proposez rien d'illégal, ni armes, drogues, contenu pour adultes ou offres d'investissement.
Pas encore d'annonce ici.
Rechercher
Vous pouvez ajouter jusqu'à 10 annonces.
Une annonce se ferme toute seule après 60 jours.
Écrivez un titre et une description.
Prix à convenir
Commandes et discussions
En attente d'une réponse
En cours
Marqué comme terminé
Achevé
Annulé
Accepter
Refuser
Marquer comme terminé
Confirmer que c'est achevé
Annuler cette commande
Rien ici pour le moment.
Cette action est définitive. Continuer ?
Confirmez seulement après avoir reçu le travail ou l'article.
Noter ce membre
Tout le monde peut lire votre avis.
Étoiles
Écrivez un court avis
Envoyer l'avis
Cette commande est fermée.
Commander ce service
Postuler à ce travail
Demander à acheter
Votre message ouvre une discussion. L'autre membre peut accepter ou refuser.
Avis
Pas encore d'avis.
Ces avis sont écrits par les membres. HTMLCOIN ne les vérifie pas.
Vous ne pouvez pas commander votre propre annonce.
Vous avez déjà une commande ouverte ici.
Écrivez un message.
La commande a changé. Ouvrez-la à nouveau.
La commande a changé.
Recevoir les alertes de commande sur Telegram
Ouvrir Telegram
L'alerte dit seulement qu'il y a du nouveau. Elle ne montre jamais le message.
Les alertes de commande sont activées. Je vous écrirai quand une commande change ou qu'un message arrive. Envoyez /alerts pour les désactiver.
Les alertes de commande sont désactivées.
Il y a du nouveau dans vos commandes HTMLCOIN.
Ce lien a expiré. Ouvrez « Commandes et discussions » et réessayez.
Alertes de commande
Rejoindre ce tour
Vous êtes dans ce tour
{0} joueurs sur 10
La roue tourne quand 10 joueurs sont là, ou 10 minutes après le deuxième.
Tour {0}
Joueurs
Place {0}
Derniers gagnants
Aucun tour n'est encore terminé.
Félicitations !
Vous avez gagné !
{0} a gagné le tour {1}.
Des tours gratuits pour s'amuser. Ni frais d'entrée ni prix. Les tours avec HTMLCOIN ne sont pas ouverts.
Tout le monde voit l'adresse de votre portefeuille quand vous participez.
Vérifier le résultat
Le résultat est correct.
Le résultat ne correspond pas. Prévenez l'assistance.
Comment le gagnant est choisi
Avant l'ouverture d'un tour, nous verrouillons un nombre secret et montrons son empreinte. Le gagnant vient de ce nombre et de la liste des joueurs ; votre navigateur peut donc vérifier le résultat ensuite.
La roue tourne dans {0}
Vous avez gagné le tour {0} de Lucky Spin !
C'était un tour gratuit, il n'y a donc pas de prix.
Tour suivant
`;var xc=`Start
Wallet
Glücksrad
Neuigkeiten
Hilfe
Deine Schlüssel bleiben auf deinem Gerät. Wir können sie nicht sehen und verlorene Wörter nicht wiederherstellen.
Testversion. Kryptowährungen können an Wert verlieren.
Lädt…
Netzwerk
Chain wird kopiert
Chain pausiert
Chain läuft
Node ist offline
von {0} Blöcken
{0} % kopiert. Neuester Block hier: {1}. Verbundene Nodes: {2}.
Der Node ist gerade nicht erreichbar.
Es kommen keine neuen Blöcke, deshalb können Zahlungen noch nicht bestätigt werden.
Hier starten
Öffne deine Wallet und sieh dein Guthaben.
Erstelle eine Wallet oder öffne deine alte mit ihren 12 Wörtern.
Glücksrad
Probiere das Rad kostenlos aus. Es werden keine Coins verwendet.
Beliebige Adresse prüfen
HTMLCOIN-Adresse
Guthaben prüfen
Das ist keine HTMLCOIN-Adresse.
Nicht endgültig. Unser Node hat die Blöcke bis zum {0} kopiert, neuere Coins sind noch nicht gezählt.
Guthaben am {0}, dem Datum unseres neuesten Blocks.
Der Node ist offline, diese Angabe kann alt sein.
Token-Guthaben konnten nicht geladen werden.
Noch nicht ausgebbar, aus Staking oder Mining: {0} HTML
Öffne diese Seite mit https
Die Wallet braucht eine sichere Verbindung, bevor sie Schlüssel erstellen kann.
Deine HTMLCOIN-Wallet
Die Wallet entsteht auf diesem Gerät. Deine Wörter und Schlüssel werden nie an uns gesendet.
Neue Wallet erstellen
Ich habe schon eine Wallet
Testversion
Du kannst Coins empfangen und ansehen. Das Senden öffnet, wenn die Chain wieder läuft. Bringe noch keine großen Beträge hierher.
Schreibe diese 12 Wörter auf
Schreibe sie in dieser Reihenfolge auf Papier. Wer diese Wörter hat, kann deine Coins nehmen. Gehen sie verloren, kann niemand die Wallet zurückholen.
Ich habe sie notiert
Abbrechen
Eines der Wörter stimmt nicht mit deinem Zettel überein. Prüfe es und versuche es erneut.
Prüfe deine Wörter
Wort Nummer {0}
Weiter
Neu beginnen
Wallet speichern
Verwende mindestens 10 Zeichen.
Die beiden Passwörter sind verschieden.
Dieses Gerät sperren
Dieses Passwort schützt die Wallet nur auf diesem Gerät. Deine 12 Wörter oder dein privater Schlüssel öffnen sie weiterhin überall.
Neues Passwort
Passwort wiederholen
Das ist kein privater HTMLCOIN-Schlüssel.
Mit privatem Schlüssel öffnen
Privater Schlüssel (WIF)
12 Wörter verwenden
Diese Wörter sind nicht gültig. Prüfe Schreibweise und Reihenfolge.
Alte Wallet öffnen
Deine 12 Wörter
Passwort der alten Web-Wallet
Lass das leer, wenn deine Wörter aus der mobilen Wallet oder von dieser Seite stammen. Die alte HTMLCOIN-Web-Wallet mischte ihr Passwort in die Wörter; ohne es öffnet sich eine andere, leere Wallet.
Privaten Schlüssel verwenden (WIF)
Wähle deine Adresse
Die Web-Wallet nutzte die erste Adresse. Die mobile Wallet konnte jede dieser zehn nutzen.
Guthaben sind erst endgültig, wenn die Chain fertig kopiert ist.
Zurück
Aktualisieren
Kopiert
Bitte von Hand markieren und kopieren
Adresse kopieren
Dein Guthaben
Senden
Das Senden öffnet, wenn die Chain wieder läuft.
Empfangen
Backup und Sicherheit
Mein Backup zeigen
Von diesem Gerät entfernen
Passwort
Achte darauf, dass niemand deinen Bildschirm sieht. Gib diese Wörter nie auf einer anderen Website ein und sende sie niemandem.
Zeigen
Dein Backup
Du brauchst außerdem das Passwort der alten Web-Wallet, das du beim Öffnen dieser Wallet eingegeben hast.
Adresse Nummer {0} in der Liste.
Das schließt sich nach einer Minute von selbst.
Ausblenden
Die Wallet wird aus diesem Browser gelöscht. Du kannst sie nur mit deinen 12 Wörtern oder deinem privaten Schlüssel wieder öffnen.
Entfernen
Bitte bestätige, dass du dein Backup hast.
Ich habe mein Backup auf Papier
Falsches Passwort.
Glücksrad-Demo
Du
Spieler {0}
Zehn Demo-Spieler, ein Gewinner.
Kostenlos drehen
Dreht sich…
Spieler {0} gewinnt diese Demo-Runde.
Du gewinnst diese Demo-Runde!
Das ist nur eine Demo. Es werden keine Coins gezahlt oder gewonnen. Runden mit HTMLCOIN sind nicht offen.
Neuigkeiten vom Team
NEU
Noch keine Neuigkeiten. Meldungen zum Neustart erscheinen hier.
Deine Tickets
Vom Team entfernt
Neue Antwort
Geschlossen
Wartet auf das Team
Beantwortet
Frag das Team
Sende niemals deine 12 Wörter, deinen privaten Schlüssel oder dein Passwort.
Das Team wird nie danach fragen.
Thema
Node und Mining
Token
Sonstiges
Betreff
Nachricht
Ticket senden
Schreibe einen Betreff und eine Nachricht.
Deine Nachricht enthält Wallet-Wörter oder einen privaten Schlüssel. Entferne sie. Der Support braucht sie nie.
Ticket von einem anderen Gerät öffnen
Ticket-Code
Ticket öffnen
Ticket gesendet
Es ist auf diesem Gerät gespeichert. Um die Antwort auf einem anderen Gerät zu lesen, bewahre diesen Code auf. Wer den Code hat, kann das Ticket lesen.
Ticket {0}
HTMLCOIN-Team
Besucher
Deine Antwort
Antwort senden
Auf diesem Gerät vergessen
Etwas ist schiefgelaufen. Bitte versuche es erneut.
Zu viele Versuche. Warte kurz und versuche es erneut.
Ticket nicht gefunden. Prüfe den Code.
Der Node ist ausgelastet oder offline. Versuche es bald erneut.
HRC20-Token
Vertrag
Gesamtmenge
Inhaber
Übertragungen
Kein Marktpreis
Wir haben keinen Handelspreis für diesen Token und zeigen deshalb keinen Marktwert.
Unser Node hat diesen Token noch nicht erreicht.
Wallet verbinden
Tippe auf den Knopf, öffne deine Wallet und tippe auf „Mit dem Bot verbinden“. Deine Schlüssel bleiben auf deinem Gerät.
Mit dem Bot verbinden
Verbunden. Du kannst zum Chat zurückkehren.
Wallet verbunden
Dieser Knopf ist abgelaufen. Sende /login noch einmal.
An dieser Adresse wurden keine HRC20-Token gefunden.
Andere Token, vom Team nicht geprüft
Die Token-Suche läuft noch, deshalb können einige fehlen.
Wallet verbinden
Guthaben in HTML und Token
Alle deine HRC20-Token
Einzelheiten zu einem Token
Verbundene Adresse zeigen
Wallet trennen
Sende zuerst /login oder eine Adresse, die mit H beginnt.
Karte
Haustiere
Mit deiner Wallet anmelden
Deine Wallet signiert eine kurze Nachricht und beweist so, dass die Adresse dir gehört. Es werden keine Coins bewegt und keine Gebühr gezahlt.
Anmelden
Abmelden
Erstelle oder öffne zuerst eine Wallet.
Digitale Karte
Teile deine Kontaktdaten mit einem Link oder QR-Code.
Führe Gesundheitseinträge und erstelle eine Seite, die hilft, wenn ein Tier verloren geht.
Jeder mit dem Link kann diese Seite sehen. Gib nur an, was du teilen möchtest.
Foto
Foto entfernen
Name
Beruf oder Titel
Firma
Über mich
Telefon
E-Mail
Website
Stadt
Link der Karte
Verwende 3 bis 40 Kleinbuchstaben, Ziffern oder Bindestriche.
Dieser Link ist schon vergeben.
Farbe
Meine HTMLCOIN-Adresse zeigen
Speichern
Gespeichert
Seite ansehen
Link kopieren
Löschen
Endgültig löschen?
Kontakt speichern
Anrufen
Diese Seite melden
Haustier hinzufügen
Tier
Hund
Katze
Vogel
Kaninchen
Pferd
Rasse
Geburtsdatum
Meine Telefonnummer auf der Tierseite zeigen
Dieses Tier ist vermisst
Vermisste Tiere
VERMISST
Wenn du dieses Tier gefunden hast, melde dich beim Besitzer.
Gesundheitseinträge
Impfung
Tierarztbesuch
Medikament
Einzelheiten
Datum
Nächstes Datum
Hinzufügen
Nur du kannst diese Einträge sehen.
Diese Seite gibt es nicht.
Schreibe einen Namen.
Dieses Foto geht nicht. Wähle ein JPG- oder PNG-Bild.
Du kannst bis zu 5 Haustiere hinzufügen.
Bitte melde dich erneut an.
Schreibe die Einzelheiten und ein Datum.
Kein Tier ist als vermisst gemeldet.
Markt
Dienste, Aufträge und Dinge zum Verkauf
Dienste
Aufträge
Zu verkaufen
Ich biete einen Dienst an
Ich suche jemanden für einen Auftrag
Ich verkaufe etwas
Anzeige hinzufügen
Meine Anzeigen
Titel
Preis
Kategorie
Design
Programmierung
Texte
Übersetzung
Marketing
Elektronik
Haus und Garten
Kleidung
Kontakt
Gib mindestens einen Kontaktweg an.
Nur angemeldete Mitglieder sehen deine Kontaktdaten.
Melde dich an, um die Kontaktdaten zu sehen.
HTMLCOIN verwahrt keine Zahlungen und prüft keine Anzeigen. Zahle Fremden nichts im Voraus.
Biete nichts Illegales an, keine Waffen, Drogen, Inhalte für Erwachsene oder Geldanlagen.
Hier gibt es noch keine Anzeigen.
Suchen
Du kannst bis zu 10 Anzeigen hinzufügen.
Eine Anzeige schließt nach 60 Tagen von selbst.
Schreibe einen Titel und eine Beschreibung.
Preis nach Absprache
Aufträge und Chats
Wartet auf Antwort
In Arbeit
Als fertig markiert
Abgeschlossen
Abgebrochen
Annehmen
Ablehnen
Als fertig markieren
Abschluss bestätigen
Diesen Auftrag abbrechen
Hier ist noch nichts.
Das kann nicht rückgängig gemacht werden. Fortfahren?
Bestätigen Sie erst, wenn Sie die Arbeit oder den Artikel erhalten haben.
Dieses Mitglied bewerten
Alle können Ihre Bewertung lesen.
Sterne
Kurze Bewertung schreiben
Bewertung senden
Dieser Auftrag ist geschlossen.
Diese Leistung bestellen
Auf diesen Job bewerben
Kauf anfragen
Ihre Nachricht öffnet einen Chat. Das andere Mitglied kann annehmen oder ablehnen.
Bewertungen
Noch keine Bewertungen.
Mitglieder schreiben diese Bewertungen. HTMLCOIN prüft sie nicht.
Sie können Ihre eigene Anzeige nicht bestellen.
Sie haben hier bereits einen offenen Auftrag.
Schreiben Sie eine Nachricht.
Der Auftrag hat sich geändert. Öffnen Sie ihn erneut.
Der Auftrag hat sich geändert.
Auftragshinweise auf Telegram erhalten
Telegram öffnen
Der Hinweis sagt nur, dass es etwas Neues gibt. Er zeigt nie die Nachricht.
Auftragshinweise sind an. Ich schreibe Ihnen, wenn sich ein Auftrag ändert oder eine Nachricht eintrifft. Mit /alerts schalten Sie sie aus.
Auftragshinweise sind aus.
Es gibt Neues in Ihren HTMLCOIN-Aufträgen.
Dieser Link ist abgelaufen. Öffnen Sie „Aufträge und Chats“ und versuchen Sie es erneut.
Auftragshinweise
An dieser Runde teilnehmen
Sie sind in dieser Runde
{0} von 10 Spielern
Das Rad dreht sich bei 10 Spielern oder 10 Minuten nach dem zweiten Spieler.
Runde {0}
Spieler
Platz {0}
Letzte Gewinner
Noch keine Runde beendet.
Glückwunsch!
Sie haben gewonnen!
{0} hat Runde {1} gewonnen.
Kostenlose Runden zum Spaß. Es gibt keine Teilnahmegebühr und keinen Preis. Runden mit HTMLCOIN sind nicht geöffnet.
Alle können Ihre Wallet-Adresse sehen, wenn Sie teilnehmen.
Ergebnis prüfen
Das Ergebnis ist korrekt.
Das Ergebnis stimmt nicht. Bitte melden Sie es dem Support.
So wird der Gewinner bestimmt
Vor Beginn einer Runde legen wir eine geheime Zahl fest und zeigen ihren Fingerabdruck. Der Gewinner ergibt sich aus dieser Zahl und der Spielerliste. So kann Ihr Browser das Ergebnis danach prüfen.
Das Rad dreht sich in {0}
Sie haben die Lucky-Spin-Runde {0} gewonnen!
Das war eine kostenlose Runde, deshalb gibt es keinen Preis.
Nächste Runde
`;var Tc=`Start
Wallet
Rad
Nieuws
Hulp
Je sleutels blijven op je apparaat. Wij kunnen ze niet zien en verloren woorden niet terughalen.
Testversie. Crypto kan in waarde dalen.
Laden…
Netwerk
Keten wordt gekopieerd
Keten staat stil
Keten draait
Node is offline
van {0} blokken
{0}% gekopieerd. Nieuwste blok hier: {1}. Verbonden nodes: {2}.
We kunnen de node nu niet bereiken.
Er komen geen nieuwe blokken, dus betalingen kunnen nog niet worden bevestigd.
Begin hier
Open je wallet en bekijk je tegoeden.
Maak een wallet of open je oude met de 12 woorden.
Geluksrad
Probeer het rad gratis. Er worden geen munten gebruikt.
Een adres controleren
HTMLCOIN-adres
Saldo bekijken
Dit is geen HTMLCOIN-adres.
Niet definitief. Onze node heeft blokken gekopieerd tot {0}, dus nieuwere munten tellen nog niet mee.
Saldo op {0}, de datum van ons nieuwste blok.
De node is offline, dus dit kan verouderd zijn.
De tokensaldo's konden niet worden geladen.
Nog niet uit te geven, van staken of minen: {0} HTML
Open deze pagina met https
De wallet heeft een veilige verbinding nodig voordat er sleutels worden gemaakt.
Je HTMLCOIN-wallet
De wallet wordt op dit apparaat gemaakt. Je woorden en sleutels worden nooit naar ons gestuurd.
Nieuwe wallet maken
Ik heb al een wallet
Testversie
Je kunt munten ontvangen en bekijken. Verzenden gaat open als de keten weer draait. Breng hier nog geen grote bedragen naartoe.
Schrijf deze 12 woorden op
Schrijf ze in deze volgorde op papier. Wie deze woorden heeft, kan je munten nemen. Raak je ze kwijt, dan kan niemand de wallet terughalen.
Ik heb ze opgeschreven
Annuleren
Een van de woorden klopt niet met je papier. Controleer het en probeer opnieuw.
Controleer je woorden
Woord nummer {0}
Doorgaan
Opnieuw beginnen
Wallet opslaan
Gebruik minstens 10 tekens.
De twee wachtwoorden zijn verschillend.
Vergrendel dit apparaat
Dit wachtwoord beschermt de wallet alleen op dit apparaat. Je 12 woorden of privésleutel openen de wallet nog steeds overal.
Nieuw wachtwoord
Herhaal het wachtwoord
Dit is geen HTMLCOIN-privésleutel.
Openen met een privésleutel
Privésleutel (WIF)
12 woorden gebruiken
Deze woorden zijn niet geldig. Controleer de spelling en de volgorde.
Open je oude wallet
Je 12 woorden
Wachtwoord van de oude webwallet
Laat dit leeg als je woorden uit de mobiele wallet of van deze site komen. De oude HTMLCOIN-webwallet mengde het wachtwoord met de woorden; zonder dat wachtwoord opent een andere, lege wallet.
Een privésleutel gebruiken (WIF)
Kies je adres
De webwallet gebruikte het eerste adres. De mobiele wallet kon elk van deze tien gebruiken.
Saldo's zijn pas definitief als de keten volledig is gekopieerd.
Terug
Vernieuwen
Gekopieerd
Selecteer en kopieer het zelf
Adres kopiëren
Je tegoeden
Verzenden
Verzenden gaat open als de keten weer draait.
Ontvangen
Back-up en veiligheid
Mijn back-up tonen
Van dit apparaat verwijderen
Wachtwoord
Zorg dat niemand je scherm ziet. Typ deze woorden nooit op een andere website en stuur ze naar niemand.
Tonen
Je back-up
Je hebt ook het wachtwoord van de oude webwallet nodig dat je intypte toen je deze wallet opende.
Adres nummer {0} in de lijst.
Dit sluit vanzelf na één minuut.
Verbergen
De wallet wordt uit deze browser gewist. Je kunt hem alleen weer openen met je 12 woorden of privésleutel.
Verwijderen
Bevestig dat je een back-up hebt.
Ik heb mijn back-up op papier
Verkeerd wachtwoord.
Demo van het geluksrad
Jij
Speler {0}
Tien demospelers, één winnaar.
Gratis draaien
Draait…
Speler {0} wint deze demoronde.
Jij wint deze demoronde!
Dit is alleen een demo. Er worden geen munten betaald of gewonnen. Rondes met HTMLCOIN zijn niet open.
Nieuws van het team
NIEUW
Nog geen nieuws. Berichten over de herstart verschijnen hier.
Je tickets
Verwijderd door het team
Nieuw antwoord
Gesloten
Wacht op het team
Beantwoord
Vraag het team
Stuur nooit je 12 woorden, privésleutel of wachtwoord.
Het team zal er nooit om vragen.
Onderwerp
Node en minen
Tokens
Anders
Titel
Bericht
Ticket versturen
Schrijf een titel en een bericht.
Je bericht bevat walletwoorden of een privésleutel. Verwijder die. De hulpdienst heeft ze nooit nodig.
Een ticket van een ander apparaat openen
Ticketcode
Ticket openen
Ticket verstuurd
Het is op dit apparaat opgeslagen. Bewaar deze code om het antwoord op een ander apparaat te lezen. Iedereen met de code kan het ticket lezen.
Ticket {0}
HTMLCOIN-team
Bezoeker
Je antwoord
Antwoord versturen
Vergeten op dit apparaat
Er ging iets mis. Probeer het opnieuw.
Te veel pogingen. Wacht even en probeer het opnieuw.
Ticket niet gevonden. Controleer de code.
De node is bezet of offline. Probeer het straks opnieuw.
HRC20-tokens
Contract
Totale voorraad
Houders
Overdrachten
Geen marktprijs
We hebben geen handelsprijs voor deze token en tonen daarom geen marktwaarde.
Onze node heeft deze token nog niet bereikt.
Wallet koppelen
Druk op de knop, open je wallet en tik op "Aan de bot koppelen". Je sleutels blijven op je apparaat.
Aan de bot koppelen
Gekoppeld. Je kunt terug naar de chat.
Wallet gekoppeld
Deze knop is verlopen. Stuur /login opnieuw.
Er zijn geen HRC20-tokens op dit adres gevonden.
Andere tokens, niet gecontroleerd door het team
Het zoeken naar tokens loopt nog, dus er kunnen er een paar ontbreken.
Koppel je wallet
Saldo van HTML en tokens
Al je HRC20-tokens
Details van één token
Toon het gekoppelde adres
Ontkoppel de wallet
Stuur eerst /login, of een adres dat met H begint.
Kaart
Huisdieren
Log in met je wallet
Je wallet ondertekent een kort bericht als bewijs dat het adres van jou is. Er gaan geen munten weg en er zijn geen kosten.
Inloggen
Uitloggen
Maak of open eerst een wallet.
Digitale kaart
Deel je contactgegevens met één link of QR-code.
Bewaar gezondheidsgegevens en maak een pagina die helpt als een dier zoekraakt.
Iedereen met de link kan deze pagina zien. Zet er alleen op wat je wilt delen.
Foto
Foto verwijderen
Naam
Beroep of functie
Bedrijf
Over mij
Telefoon
E-mail
Website
Stad
Link van de kaart
Gebruik 3 tot 40 kleine letters, cijfers of streepjes.
Deze link is al bezet.
Kleur
Mijn HTMLCOIN-adres tonen
Opslaan
Opgeslagen
Pagina bekijken
Link kopiëren
Wissen
Voorgoed wissen?
Contact opslaan
Bellen
Deze pagina melden
Huisdier toevoegen
Dier
Hond
Kat
Vogel
Konijn
Paard
Ras
Geboortedatum
Mijn telefoonnummer op de dierenpagina tonen
Dit dier is vermist
Vermiste dieren
VERMIST
Heb je dit dier gevonden, neem dan contact op met de eigenaar.
Gezondheidsgegevens
Vaccinatie
Bezoek aan dierenarts
Medicijn
Details
Datum
Volgende datum
Toevoegen
Alleen jij kunt deze gegevens zien.
Deze pagina bestaat niet.
Schrijf een naam.
Deze foto kan niet worden gebruikt. Kies een JPG- of PNG-afbeelding.
Je kunt maximaal 5 huisdieren toevoegen.
Log opnieuw in.
Schrijf de details en een datum.
Er zijn geen dieren als vermist gemeld.
Markt
Diensten, klussen en spullen te koop
Diensten
Klussen
Te koop
Ik bied een dienst aan
Ik zoek iemand voor een klus
Ik verkoop iets
Advertentie toevoegen
Mijn advertenties
Kop
Prijs
Categorie
Ontwerp
Programmeren
Schrijven
Vertalen
Marketing
Elektronica
Huis en tuin
Kleding
Contact
Schrijf minstens één manier om je te bereiken.
Alleen ingelogde leden zien je contactgegevens.
Log in om de contactgegevens te zien.
HTMLCOIN bewaart geen betalingen en controleert geen advertenties. Betaal een onbekende nooit vooraf.
Plaats niets illegaals, geen wapens, drugs, inhoud voor volwassenen of beleggingsaanbiedingen.
Hier staan nog geen advertenties.
Zoeken
Je kunt maximaal 10 advertenties toevoegen.
Een advertentie sluit vanzelf na 60 dagen.
Schrijf een kop en een beschrijving.
Prijs in overleg
Bestellingen en chats
Wacht op antwoord
Bezig
Gemarkeerd als klaar
Voltooid
Geannuleerd
Accepteren
Weigeren
Markeren als klaar
Bevestigen dat het voltooid is
Deze bestelling annuleren
Hier is nog niets.
Dit kan niet ongedaan worden gemaakt. Doorgaan?
Bevestig pas nadat je het werk of het artikel hebt ontvangen.
Beoordeel dit lid
Iedereen kan je beoordeling lezen.
Sterren
Schrijf een korte beoordeling
Beoordeling versturen
Deze bestelling is gesloten.
Deze dienst bestellen
Solliciteren op deze klus
Vragen om te kopen
Je bericht opent een chat. Het andere lid kan accepteren of weigeren.
Beoordelingen
Nog geen beoordelingen.
Leden schrijven deze beoordelingen. HTMLCOIN controleert ze niet.
Je kunt je eigen advertentie niet bestellen.
Je hebt hier al een open bestelling.
Schrijf een bericht.
De bestelling is gewijzigd. Open haar opnieuw.
De bestelling is gewijzigd.
Bestelmeldingen op Telegram ontvangen
Telegram openen
De melding zegt alleen dat er iets nieuws is. Het bericht zelf staat er nooit in.
Bestelmeldingen staan aan. Ik schrijf je als een bestelling verandert of er een bericht komt. Stuur /alerts om ze uit te zetten.
Bestelmeldingen staan uit.
Er is nieuws in je HTMLCOIN-bestellingen.
Deze link is verlopen. Open "Bestellingen en chats" en probeer het opnieuw.
Bestelmeldingen
Doe mee aan deze ronde
Je zit in deze ronde
{0} van 10 spelers
Het rad draait bij 10 spelers, of 10 minuten na de tweede speler.
Ronde {0}
Spelers
Plek {0}
Laatste winnaars
Er is nog geen ronde klaar.
Gefeliciteerd!
Je hebt gewonnen!
{0} won ronde {1}.
Gratis rondes voor de lol. Er is geen inleg en geen prijs. Rondes met HTMLCOIN zijn niet open.
Iedereen kan je walletadres zien als je meedoet.
Controleer de uitslag
De uitslag klopt.
De uitslag klopt niet. Meld dit bij support.
Hoe de winnaar wordt gekozen
Voordat een ronde opent, leggen we een geheim getal vast en tonen we de vingerafdruk ervan. De winnaar volgt uit dat getal en de lijst met spelers, dus je browser kan de uitslag daarna controleren.
Het rad draait over {0}
Je hebt Lucky Spin-ronde {0} gewonnen!
Dit was een gratis ronde, dus er is geen prijs.
Volgende ronde
`;var Ec=`Главная
Кошелёк
Колесо
Новости
Помощь
Ключи остаются на вашем устройстве. Мы их не видим и не можем восстановить утерянную фразу.
Тестовая версия. Криптовалюта может терять в цене.
Загрузка…
Сеть
Копируем блокчейн
Сеть остановлена
Сеть работает
Узел недоступен
из {0} блоков
Скопировано {0}%. Последний блок здесь: {1}. Подключённых узлов: {2}.
Сейчас узел недоступен.
Новые блоки не поступают, поэтому платежи пока нельзя подтвердить.
Начните здесь
Откройте кошелёк и посмотрите свои активы.
Создайте кошелёк или откройте старый по 12 словам.
Колесо удачи
Попробуйте колесо бесплатно. Монеты не используются.
Проверить любой адрес
Адрес HTMLCOIN
Проверить баланс
Это не адрес HTMLCOIN.
Данные не окончательные. Наш узел скопировал блоки до даты {0}, более новые монеты ещё не учтены.
Баланс на дату {0}, это дата нашего последнего блока.
Узел недоступен, данные могли устареть.
Не удалось загрузить балансы токенов.
Пока нельзя потратить, из стейкинга или майнинга: {0} HTML
Откройте эту страницу по https
Для создания ключей кошельку нужно защищённое соединение.
Ваш кошелёк HTMLCOIN
Кошелёк создаётся на этом устройстве. Ваша фраза и ключи никогда нам не отправляются.
Создать новый кошелёк
У меня уже есть кошелёк
Тестовая версия
Можно получать и просматривать монеты. Отправка откроется, когда сеть снова заработает. Пока не переводите сюда крупные суммы.
Запишите эти 12 слов
Запишите их на бумаге в этом порядке. Любой, у кого есть эти слова, может забрать ваши монеты. Если вы их потеряете, никто не вернёт кошелёк.
Я записал слова
Отмена
Одно из слов не совпадает с вашей записью. Проверьте и попробуйте снова.
Проверьте слова
Слово номер {0}
Продолжить
Начать заново
Сохранить кошелёк
Нужно не менее 10 символов.
Пароли не совпадают.
Защитите это устройство
Этот пароль защищает кошелёк только на этом устройстве. 12 слов или приватный ключ по-прежнему откроют кошелёк где угодно.
Новый пароль
Повторите пароль
Это не приватный ключ HTMLCOIN.
Открыть приватным ключом
Приватный ключ (WIF)
Использовать 12 слов
Эта фраза неверна. Проверьте написание и порядок слов.
Откройте старый кошелёк
Ваши 12 слов
Пароль старого веб-кошелька
Оставьте пустым, если слова из мобильного кошелька или с этого сайта. Старый веб-кошелёк HTMLCOIN добавлял свой пароль к фразе, поэтому без него откроется другой, пустой кошелёк.
Использовать приватный ключ (WIF)
Выберите адрес
Веб-кошелёк использовал первый адрес. Мобильный мог использовать любой из этих десяти.
Балансы не окончательные, пока копирование сети не завершено.
Назад
Обновить
Скопировано
Выделите и скопируйте вручную
Копировать адрес
Ваши активы
Отправить
Отправка откроется, когда сеть снова заработает.
Получить
Резервная копия и защита
Показать резервную копию
Удалить с этого устройства
Пароль
Убедитесь, что никто не видит ваш экран. Никогда не вводите эти слова на другом сайте и никому их не отправляйте.
Показать
Ваша резервная копия
Вам также понадобится пароль старого веб-кошелька, который вы ввели при открытии этого кошелька.
Адрес номер {0} в списке.
Это окно само закроется через минуту.
Скрыть
Кошелёк будет удалён из этого браузера. Открыть его снова можно только по 12 словам или приватному ключу.
Удалить
Подтвердите, что у вас есть резервная копия.
Моя резервная копия записана на бумаге
Неверный пароль.
Демо колеса удачи
Вы
Игрок {0}
Десять демо-игроков, один победитель.
Крутить бесплатно
Крутится…
В этом демо-раунде победил игрок {0}.
Вы победили в этом демо-раунде!
Это только демо. Монеты не платятся и не выигрываются. Раунды с HTMLCOIN не открыты.
Новости команды
НОВОЕ
Новостей пока нет. Здесь появятся сообщения о перезапуске.
Ваши обращения
Удалено командой
Новый ответ
Закрыто
Ждёт ответа команды
Есть ответ
Спросить команду
Никогда не отправляйте 12 слов, приватный ключ или пароль.
Команда никогда их не попросит.
Раздел
Узел и майнинг
Токены
Другое
Тема
Сообщение
Отправить обращение
Напишите тему и сообщение.
В сообщении есть фраза кошелька или приватный ключ. Удалите их. Поддержке они никогда не нужны.
Открыть обращение с другого устройства
Код обращения
Открыть обращение
Обращение отправлено
Оно сохранено на этом устройстве. Чтобы прочитать ответ на другом, сохраните этот код. Любой, у кого есть код, может прочитать обращение.
Обращение {0}
Команда HTMLCOIN
Посетитель
Ваш ответ
Отправить ответ
Забыть на этом устройстве
Что-то пошло не так. Попробуйте снова.
Слишком много попыток. Подождите и попробуйте снова.
Обращение не найдено. Проверьте код.
Узел занят или недоступен. Попробуйте чуть позже.
Токены HRC20
Контракт
Общая эмиссия
Держатели
Переводы
Нет рыночной цены
У нас нет цены торгов для этого токена, поэтому рыночная стоимость не показана.
Наш узел ещё не дошёл до этого токена.
Подключить кошелёк
Нажмите кнопку, откройте кошелёк и выберите «Подключить к боту». Ключи остаются на вашем устройстве.
Подключить к боту
Подключено. Можно вернуться в чат.
Кошелёк подключён
Срок действия кнопки истёк. Отправьте /login ещё раз.
На этом адресе токены HRC20 не найдены.
Другие токены, не проверенные командой
Поиск токенов ещё идёт, некоторые могут отсутствовать.
Подключить кошелёк к боту
Баланс HTML и токенов
Все ваши токены HRC20
Сведения об одном токене
Показать подключённый адрес
Отключить кошелёк
Сначала отправьте /login или адрес на букву H.
Визитка
Питомцы
Войдите через кошелёк
Кошелёк подписывает короткое сообщение, подтверждая, что адрес ваш. Монеты не перемещаются, комиссии нет.
Войти
Выйти
Сначала создайте или откройте кошелёк.
Цифровая визитка
Делитесь контактами по одной ссылке или QR-коду.
Ведите записи о здоровье и создайте страницу, которая поможет, если питомец потеряется.
Эту страницу увидит любой, у кого есть ссылка. Указывайте только то, чем хотите поделиться.
Фото
Удалить фото
Имя
Профессия или должность
Компания
О себе
Телефон
Эл. почта
Сайт
Город
Ссылка визитки
От 3 до 40 строчных латинских букв, цифр или дефисов.
Эта ссылка уже занята.
Цвет
Показывать мой адрес HTMLCOIN
Сохранить
Сохранено
Открыть страницу
Копировать ссылку
Удалить навсегда
Удалить без возможности вернуть?
Сохранить контакт
Позвонить
Пожаловаться на страницу
Добавить питомца
Животное
Собака
Кошка
Птица
Кролик
Лошадь
Порода
Дата рождения
Показывать мой телефон на странице питомца
Питомец потерялся
Потерянные питомцы
ПОТЕРЯЛСЯ
Если вы нашли этого питомца, свяжитесь с владельцем.
Записи о здоровье
Прививка
Визит к ветеринару
Лекарство
Описание
Дата
Следующая дата
Добавить
Эти записи видите только вы.
Такой страницы нет.
Напишите имя.
Это фото не подходит. Выберите изображение JPG или PNG.
Можно добавить до 5 питомцев.
Войдите ещё раз.
Напишите описание и дату.
Потерянных питомцев не отмечено.
Рынок
Услуги, задания и товары
Услуги
Задания
Продажа
Предлагаю услугу
Ищу исполнителя
Продаю вещь
Добавить объявление
Мои объявления
Заголовок
Цена
Категория
Дизайн
Программирование
Тексты
Перевод
Маркетинг
Электроника
Дом и сад
Одежда
Контакты
Укажите хотя бы один способ связи.
Ваши контакты видят только вошедшие участники.
Войдите, чтобы увидеть контакты.
HTMLCOIN не хранит платежи и не проверяет объявления. Не платите незнакомцам заранее.
Нельзя размещать незаконное, оружие, наркотики, материалы для взрослых и инвестиционные предложения.
Объявлений пока нет.
Поиск
Можно добавить до 10 объявлений.
Объявление закрывается само через 60 дней.
Напишите заголовок и описание.
Цена по договорённости
Заказы и чаты
Ожидает ответа
В работе
Отмечено как готовое
Завершено
Отменено
Принять
Отклонить
Отметить как готовое
Подтвердить завершение
Отменить этот заказ
Здесь пока ничего нет.
Это нельзя отменить. Продолжить?
Подтверждайте только после получения работы или товара.
Оценить этого участника
Ваш отзыв увидят все.
Звёзды
Напишите короткий отзыв
Отправить отзыв
Этот заказ закрыт.
Заказать эту услугу
Откликнуться на эту работу
Запросить покупку
Ваше сообщение откроет чат. Другой участник может принять или отклонить.
Отзывы
Отзывов пока нет.
Эти отзывы пишут участники. HTMLCOIN их не проверяет.
Нельзя заказать собственное объявление.
У вас уже есть открытый заказ здесь.
Напишите сообщение.
Заказ изменился. Откройте его снова.
Заказ изменился.
Получать уведомления о заказах в Telegram
Открыть Telegram
Уведомление лишь сообщает, что есть новости. Текст сообщения в нём не показывается.
Уведомления о заказах включены. Я напишу, когда заказ изменится или придёт сообщение. Отправьте /alerts, чтобы их выключить.
Уведомления о заказах выключены.
Есть новости в ваших заказах HTMLCOIN.
Срок действия ссылки истёк. Откройте «Заказы и чаты» и попробуйте снова.
Уведомления о заказах
Войти в этот раунд
Вы в этом раунде
{0} из 10 игроков
Колесо крутится, когда набралось 10 игроков, или через 10 минут после второго.
Раунд {0}
Игроки
Место {0}
Последние победители
Ни один раунд ещё не завершён.
Поздравляем!
Вы выиграли!
{0} выиграл раунд {1}.
Бесплатные раунды для удовольствия. Нет ни взноса, ни приза. Раунды с HTMLCOIN не открыты.
Когда вы входите в раунд, адрес вашего кошелька видят все.
Проверить результат
Результат верный.
Результат не совпадает. Сообщите в поддержку.
Как выбирается победитель
До начала раунда мы фиксируем секретное число и показываем его отпечаток. Победитель определяется этим числом и списком игроков, поэтому ваш браузер может потом проверить результат.
Колесо закрутится через {0}
Вы выиграли раунд {0} в Lucky Spin!
Это был бесплатный раунд, поэтому приза нет.
Следующий раунд
`;var Cc=`Ana sayfa
Cüzdan
Çark
Haberler
Destek
Anahtarların cihazında kalır. Onları göremeyiz ve kaybolan kelimeleri geri getiremeyiz.
Test sürümü. Kripto değer kaybedebilir.
Yükleniyor…
Ağ
Zincir kopyalanıyor
Zincir durdu
Zincir çalışıyor
Düğüm çevrimdışı
/ {0} blok
%{0} kopyalandı. Buradaki son blok: {1}. Bağlı düğüm: {2}.
Şu anda düğüme ulaşamıyoruz.
Yeni blok gelmiyor, bu yüzden ödemeler henüz onaylanamaz.
Buradan başla
Cüzdanını aç ve varlıklarını gör.
Cüzdan oluştur veya eskisini 12 kelimesiyle aç.
Şans çarkı
Çarkı ücretsiz dene. Coin kullanılmaz.
Bir adresi kontrol et
HTMLCOIN adresi
Bakiyeyi gör
Bu bir HTMLCOIN adresi değil.
Kesin değil. Düğümümüzün kopyaladığı son blokların tarihi {0}; daha yeni coinler henüz sayılmadı.
{0} tarihli bakiye; elimizdeki son blok bu.
Düğüm çevrimdışı, bu bilgi eski olabilir.
Token bakiyeleri yüklenemedi.
Staking veya madencilikten gelen, henüz harcanamayan: {0} HTML
Bu sayfayı https ile aç
Cüzdan anahtar oluşturmadan önce güvenli bağlantı ister.
HTMLCOIN cüzdanın
Cüzdan bu cihazda oluşturulur. Kelimelerin ve anahtarların bize asla gönderilmez.
Yeni cüzdan oluştur
Zaten cüzdanım var
Test sürümü
Coin alabilir ve görebilirsin. Gönderim, zincir yeniden çalışınca açılacak. Buraya henüz büyük miktar taşıma.
Bu 12 kelimeyi yaz
Bu sırayla kâğıda yaz. Bu kelimelere sahip olan herkes coinlerini alabilir. Kaybedersen cüzdanı kimse geri getiremez.
Yazdım
İptal
Kelimelerden biri kâğıdındakiyle uyuşmuyor. Kontrol edip yeniden dene.
Kelimelerini kontrol et
{0}. kelime
Devam
Baştan başla
Cüzdanı kaydet
En az 10 karakter kullan.
İki parola farklı.
Bu cihazı kilitle
Bu parola cüzdanı yalnızca bu cihazda korur. 12 kelimen veya özel anahtarın cüzdanı yine her yerde açar.
Yeni parola
Parolayı yinele
Bu bir HTMLCOIN özel anahtarı değil.
Özel anahtarla aç
Özel anahtar (WIF)
12 kelime kullan
Bu kelimeler geçerli değil. Yazımı ve sırayı kontrol et.
Eski cüzdanını aç
12 kelimen
Eski web cüzdanının parolası
Kelimelerin mobil cüzdandan veya bu siteden geldiyse boş bırak. Eski HTMLCOIN web cüzdanı parolasını kelimelere katıyordu; parola olmadan başka, boş bir cüzdan açılır.
Özel anahtar kullan (WIF)
Adresini seç
Web cüzdanı ilk adresi kullanıyordu. Mobil cüzdan bu on adresten herhangi birini kullanabiliyordu.
Zincir kopyası bitene kadar bakiyeler kesin değildir.
Geri
Yenile
Kopyalandı
Seçip elle kopyala
Adresi kopyala
Varlıkların
Gönder
Gönderim, zincir yeniden çalışınca açılacak.
Al
Yedek ve güvenlik
Yedeğimi göster
Bu cihazdan kaldır
Parola
Ekranını kimsenin görmediğinden emin ol. Bu kelimeleri asla başka bir siteye yazma ve kimseye gönderme.
Göster
Yedeğin
Bu cüzdanı açarken yazdığın eski web cüzdanı parolasına da ihtiyacın var.
Listedeki {0}. adres.
Bu, bir dakika sonra kendiliğinden kapanır.
Gizle
Cüzdan bu tarayıcıdan silinecek. Onu yalnızca 12 kelimenle veya özel anahtarınla yeniden açabilirsin.
Kaldır
Yedeğin olduğunu onayla.
Yedeğim kâğıtta yazılı
Yanlış parola.
Şans çarkı demosu
Sen
Oyuncu {0}
On demo oyuncu, bir kazanan.
Ücretsiz çevir
Dönüyor…
Bu demo turunu Oyuncu {0} kazandı.
Bu demo turunu sen kazandın!
Bu yalnızca bir demo. Coin ödenmez ve kazanılmaz. HTMLCOIN'li turlar açık değil.
Ekipten haberler
YENİ
Henüz haber yok. Yeniden başlatma haberleri burada çıkacak.
Destek taleplerin
Ekip kaldırdı
Yeni yanıt
Kapalı
Ekibin yanıtı bekleniyor
Yanıtlandı
Ekibe sor
12 kelimeni, özel anahtarını veya parolanı asla gönderme.
Ekip bunları asla istemez.
Konu
Düğüm ve madencilik
Tokenlar
Diğer
Başlık
Mesaj
Talebi gönder
Bir başlık ve mesaj yaz.
Mesajında cüzdan kelimeleri veya özel anahtar var. Onu çıkar. Destek ekibinin buna asla ihtiyacı olmaz.
Başka cihazdaki talebi aç
Talep kodu
Talebi aç
Talep gönderildi
Bu cihaza kaydedildi. Yanıtı başka cihazda okumak için bu kodu sakla. Koda sahip olan herkes talebi okuyabilir.
Talep {0}
HTMLCOIN ekibi
Ziyaretçi
Yanıtın
Yanıtı gönder
Bu cihazda unut
Bir sorun oluştu. Yeniden dene.
Çok fazla deneme oldu. Bekleyip yeniden dene.
Talep bulunamadı. Kodu kontrol et.
Düğüm meşgul veya çevrimdışı. Biraz sonra dene.
HRC20 tokenları
Sözleşme
Toplam arz
Sahipler
Transferler
Piyasa fiyatı yok
Bu token için işlem fiyatımız yok, bu yüzden piyasa değeri gösterilmiyor.
Düğümümüz henüz bu tokena ulaşmadı.
Cüzdanı bağla
Düğmeye bas, cüzdanını aç ve "Bota bağla"ya dokun. Anahtarların cihazında kalır.
Bota bağla
Bağlandı. Sohbete dönebilirsin.
Cüzdan bağlandı
Bu düğmenin süresi doldu. Yeniden /login gönder.
Bu adreste HRC20 token bulunamadı.
Ekibin kontrol etmediği diğer tokenlar
Token araması sürüyor, bazıları eksik olabilir.
Cüzdanını bağla
HTML ve token bakiyeleri
Tüm HRC20 tokenların
Bir tokenın ayrıntıları
Bağlı adresi göster
Cüzdanın bağlantısını kes
Önce /login gönder veya H ile başlayan bir adres gönder.
Kart
Evcil hayvanlar
Cüzdanınla giriş yap
Cüzdanın, adresin sana ait olduğunu göstermek için kısa bir mesaj imzalar. Coin hareket etmez ve ücret alınmaz.
Giriş yap
Çıkış yap
Önce bir cüzdan oluştur veya aç.
Dijital kart
İletişim bilgilerini tek bağlantı veya QR kodla paylaş.
Sağlık kayıtlarını tut ve hayvan kaybolursa işe yarayacak bir sayfa oluştur.
Bağlantıya sahip olan herkes bu sayfayı görebilir. Yalnızca paylaşmak istediğini ekle.
Fotoğraf
Fotoğrafı kaldır
Ad
Meslek veya unvan
Şirket
Hakkında
Telefon
E-posta
Web sitesi
Şehir
Kart bağlantısı
3 ile 40 arası küçük harf, rakam veya tire kullan.
Bu bağlantı zaten alınmış.
Renk
HTMLCOIN adresimi göster
Kaydet
Kaydedildi
Sayfayı gör
Bağlantıyı kopyala
Sil
Tamamen silinsin mi?
Kişiyi kaydet
Ara
Bu sayfayı bildir
Hayvan ekle
Hayvan
Köpek
Kedi
Kuş
Tavşan
At
Cins
Doğum tarihi
Hayvanın sayfasında telefonumu göster
Bu hayvan kayıp
Kayıp hayvanlar
KAYIP
Bu hayvanı bulduysan sahibiyle iletişime geç.
Sağlık kayıtları
Aşı
Veteriner ziyareti
İlaç
Ayrıntılar
Tarih
Sonraki tarih
Ekle
Bu kayıtları yalnızca sen görebilirsin.
Bu sayfa yok.
Bir ad yaz.
Bu fotoğraf kullanılamaz. JPG veya PNG seç.
En fazla 5 hayvan ekleyebilirsin.
Yeniden giriş yap.
Ayrıntıları ve bir tarih yaz.
Kayıp olarak işaretlenmiş hayvan yok.
Pazar
Hizmetler, işler ve satılık eşyalar
Hizmetler
İşler
Satılık
Hizmet veriyorum
Bir iş için birini arıyorum
Bir şey satıyorum
İlan ekle
İlanlarım
İlan başlığı
Fiyat
Kategori
Tasarım
Programlama
Yazarlık
Çeviri
Pazarlama
Elektronik
Ev ve bahçe
Giyim
İletişim
Sana ulaşmak için en az bir yol yaz.
İletişim bilgilerini yalnızca giriş yapmış üyeler görür.
İletişim bilgilerini görmek için giriş yap.
HTMLCOIN ödeme tutmaz ve ilanları denetlemez. Tanımadığın birine önceden ödeme yapma.
Yasa dışı şey, silah, uyuşturucu, yetişkin içeriği veya yatırım teklifi koyma.
Burada henüz ilan yok.
Ara ve bul
En fazla 10 ilan ekleyebilirsin.
İlan 60 gün sonra kendiliğinden kapanır.
Bir başlık ve açıklama yaz.
Fiyat konuşulur
Siparişler ve sohbetler
Yanıt bekleniyor
Devam ediyor
Bitti olarak işaretlendi
Tamamlandı
İptal edildi
Kabul et
Reddet
Bitti olarak işaretle
Tamamlandığını onayla
Bu siparişi iptal et
Burada henüz bir şey yok.
Bu işlem geri alınamaz. Devam edilsin mi?
Yalnızca işi veya ürünü aldıktan sonra onaylayın.
Bu üyeyi puanla
Yorumunuzu herkes okuyabilir.
Yıldızlar
Kısa bir yorum yazın
Yorumu gönder
Bu sipariş kapalı.
Bu hizmeti sipariş et
Bu işe başvur
Satın almak için sor
Mesajınız bir sohbet açar. Diğer üye kabul edebilir veya reddedebilir.
Yorumlar
Henüz yorum yok.
Bu yorumları üyeler yazar. HTMLCOIN bunları kontrol etmez.
Kendi ilanınızı sipariş edemezsiniz.
Burada zaten açık bir siparişiniz var.
Bir mesaj yazın.
Sipariş değişti. Yeniden açın.
Sipariş değişti.
Sipariş bildirimlerini Telegram'da al
Telegram'ı aç
Bildirim yalnızca bir yenilik olduğunu söyler. Mesajı asla göstermez.
Sipariş bildirimleri açık. Bir sipariş değiştiğinde veya mesaj geldiğinde size yazacağım. Kapatmak için /alerts gönderin.
Sipariş bildirimleri kapalı.
HTMLCOIN siparişlerinizde yenilik var.
Bu bağlantının süresi doldu. "Siparişler ve sohbetler" bölümünü açıp yeniden deneyin.
Sipariş bildirimleri
Bu tura katıl
Bu turdasınız
10 oyuncudan {0} kişi
Çark 10 oyuncu olunca veya ikinci oyuncudan 10 dakika sonra döner.
Tur {0}
Oyuncular
Yer {0}
Son kazananlar
Henüz biten tur yok.
Tebrikler!
Kazandınız!
{0}, {1}. turu kazandı.
Eğlence için ücretsiz turlar. Katılım ücreti de ödül de yok. HTMLCOIN ile turlar açık değil.
Katıldığınızda cüzdan adresinizi herkes görebilir.
Sonucu kontrol et
Sonuç doğru.
Sonuç uyuşmuyor. Lütfen desteğe bildirin.
Kazanan nasıl seçilir
Tur açılmadan önce gizli bir sayıyı kilitler ve parmak izini gösteririz. Kazanan bu sayıdan ve oyuncu listesinden çıkar, böylece tarayıcınız sonucu sonradan kontrol edebilir.
Çark {0} sonra dönecek
Lucky Spin {0}. turunu kazandınız!
Bu ücretsiz bir turdu, bu yüzden ödül yok.
Sonraki tur
`;var Bc=`Beranda
Dompet
Roda
Berita
Bantuan
Kunci Anda tetap di perangkat Anda. Kami tidak bisa melihatnya dan tidak bisa memulihkan kata yang hilang.
Versi uji coba. Nilai kripto bisa turun.
Memuat…
Jaringan
Menyalin rantai
Rantai berhenti
Rantai berjalan
Node sedang offline
dari {0} blok
{0}% tersalin. Blok terbaru di sini: {1}. Node terhubung: {2}.
Kami tidak dapat menjangkau node sekarang.
Tidak ada blok baru yang masuk, jadi pembayaran belum bisa dikonfirmasi.
Mulai di sini
Buka dompet dan lihat aset Anda.
Buat dompet, atau buka yang lama dengan 12 katanya.
Roda keberuntungan
Coba rodanya gratis. Tidak ada koin yang dipakai.
Periksa alamat apa pun
Alamat HTMLCOIN
Lihat saldo
Ini bukan alamat HTMLCOIN.
Belum final. Node kami telah menyalin blok sampai {0}, jadi koin yang lebih baru belum dihitung.
Saldo pada {0}, tanggal blok terbaru yang kami punya.
Node sedang offline, jadi ini mungkin sudah lama.
Saldo token tidak dapat dimuat.
Belum bisa dibelanjakan, dari staking atau mining: {0} HTML
Buka halaman ini dengan https
Dompet memerlukan koneksi aman sebelum membuat kunci.
Dompet HTMLCOIN Anda
Dompet dibuat di perangkat ini. Kata dan kunci Anda tidak pernah dikirim kepada kami.
Buat dompet baru
Saya sudah punya dompet
Versi uji coba
Anda bisa menerima dan melihat koin. Pengiriman dibuka setelah rantai berjalan lagi. Jangan pindahkan jumlah besar ke sini dulu.
Catat 12 kata ini
Tulis di kertas sesuai urutan ini. Siapa pun yang punya kata ini bisa mengambil koin Anda. Jika hilang, tidak ada yang bisa mengembalikan dompet.
Sudah saya catat
Batal
Salah satu kata tidak cocok dengan catatan Anda. Periksa dan coba lagi.
Periksa kata Anda
Kata nomor {0}
Lanjutkan
Mulai lagi
Simpan dompet
Gunakan minimal 10 karakter.
Kedua kata sandi berbeda.
Kunci perangkat ini
Kata sandi ini melindungi dompet hanya di perangkat ini. 12 kata atau kunci pribadi Anda tetap bisa membuka dompet di mana saja.
Kata sandi baru
Ulangi kata sandi
Ini bukan kunci pribadi HTMLCOIN.
Buka dengan kunci pribadi
Kunci pribadi (WIF)
Gunakan 12 kata
Kata-kata ini tidak valid. Periksa ejaan dan urutannya.
Buka dompet lama Anda
12 kata Anda
Kata sandi dompet web lama
Kosongkan jika kata Anda berasal dari dompet ponsel atau situs ini. Dompet web HTMLCOIN lama mencampurkan kata sandinya ke dalam kata-kata itu; tanpanya, dompet lain yang kosong akan terbuka.
Gunakan kunci pribadi (WIF)
Pilih alamat Anda
Dompet web memakai alamat pertama. Dompet ponsel bisa memakai salah satu dari sepuluh ini.
Saldo belum final sampai penyalinan rantai selesai.
Kembali
Segarkan
Tersalin
Pilih dan salin sendiri
Salin alamat
Aset Anda
Kirim
Pengiriman dibuka setelah rantai berjalan lagi.
Terima
Cadangan dan keamanan
Tampilkan cadangan saya
Hapus dari perangkat ini
Kata sandi
Pastikan tidak ada yang melihat layar Anda. Jangan pernah mengetik kata ini di situs lain atau mengirimnya kepada siapa pun.
Tampilkan
Cadangan Anda
Anda juga memerlukan kata sandi dompet web lama yang Anda ketik saat membuka dompet ini.
Alamat nomor {0} dalam daftar.
Ini tertutup sendiri setelah satu menit.
Sembunyikan
Dompet akan dihapus dari peramban ini. Anda hanya bisa membukanya lagi dengan 12 kata atau kunci pribadi.
Hapus
Pastikan Anda sudah punya cadangan.
Cadangan saya ada di kertas
Kata sandi salah.
Demo roda keberuntungan
Anda
Pemain {0}
Sepuluh pemain demo, satu pemenang.
Putar gratis
Berputar…
Pemain {0} memenangkan putaran demo ini.
Anda memenangkan putaran demo ini!
Ini hanya demo. Tidak ada koin yang dibayar atau dimenangkan. Putaran dengan HTMLCOIN belum dibuka.
Berita dari tim
BARU
Belum ada berita. Kabar tentang menjalankan kembali rantai akan muncul di sini.
Tiket Anda
Dihapus oleh tim
Balasan baru
Ditutup
Menunggu tim
Sudah dijawab
Tanya tim
Jangan pernah mengirim 12 kata, kunci pribadi, atau kata sandi Anda.
Tim tidak akan pernah memintanya.
Topik
Node dan mining
Token
Lainnya
Judul
Pesan
Kirim tiket
Tulis judul dan pesan.
Pesan Anda berisi kata dompet atau kunci pribadi. Hapus dulu. Tim bantuan tidak pernah memerlukannya.
Buka tiket dari perangkat lain
Kode tiket
Buka tiket
Tiket terkirim
Tiket disimpan di perangkat ini. Untuk membaca jawaban di perangkat lain, simpan kode ini. Siapa pun yang punya kode bisa membaca tiket.
Tiket {0}
Tim HTMLCOIN
Pengunjung
Balasan Anda
Kirim balasan
Lupakan di perangkat ini
Terjadi kesalahan. Coba lagi.
Terlalu banyak percobaan. Tunggu lalu coba lagi.
Tiket tidak ditemukan. Periksa kodenya.
Node sibuk atau offline. Coba lagi sebentar.
Token HRC20
Kontrak
Total pasokan
Pemegang
Transfer
Tidak ada harga pasar
Kami tidak punya harga perdagangan untuk token ini, jadi nilai pasar tidak ditampilkan.
Node kami belum mencapai token ini.
Hubungkan dompet
Tekan tombolnya, buka dompet Anda, lalu ketuk "Hubungkan ke bot". Kunci tetap di perangkat Anda.
Hubungkan ke bot
Terhubung. Anda bisa kembali ke obrolan.
Dompet terhubung
Tombol ini sudah kedaluwarsa. Kirim /login lagi.
Tidak ada token HRC20 di alamat ini.
Token lain, belum diperiksa tim
Pencarian token masih berjalan, jadi mungkin ada yang belum muncul.
Hubungkan dompet Anda
Saldo HTML dan token
Semua token HRC20 Anda
Rincian satu token
Tampilkan alamat yang terhubung
Putuskan dompet
Kirim /login dulu, atau kirim alamat yang diawali H.
Kartu
Peliharaan
Masuk dengan dompet Anda
Dompet Anda menandatangani pesan singkat untuk membuktikan alamat itu milik Anda. Tidak ada koin berpindah dan tidak ada biaya.
Masuk
Keluar
Buat atau buka dompet dulu.
Kartu digital
Bagikan kontak Anda dengan satu tautan atau kode QR.
Simpan catatan kesehatan dan buat halaman yang membantu jika hewan hilang.
Siapa pun yang punya tautan bisa melihat halaman ini. Isi hanya yang ingin Anda bagikan.
Foto
Hapus foto
Nama
Pekerjaan atau jabatan
Perusahaan
Tentang
Telepon
Email
Situs web
Kota
Tautan kartu
Gunakan 3 sampai 40 huruf kecil, angka, atau tanda hubung.
Tautan ini sudah dipakai.
Warna
Tampilkan alamat HTMLCOIN saya
Simpan
Tersimpan
Lihat halaman
Salin tautan
Hapus permanen
Hapus untuk selamanya?
Simpan kontak
Telepon sekarang
Laporkan halaman ini
Tambah peliharaan
Hewan
Anjing
Kucing
Burung
Kelinci
Kuda
Ras
Tanggal lahir
Tampilkan nomor telepon saya di halaman hewan
Hewan ini hilang
Hewan hilang
HILANG
Jika Anda menemukan hewan ini, hubungi pemiliknya.
Catatan kesehatan
Vaksinasi
Kunjungan dokter hewan
Obat
Rincian
Tanggal
Tanggal berikutnya
Tambah
Hanya Anda yang bisa melihat catatan ini.
Halaman ini tidak ada.
Tulis nama.
Foto ini tidak bisa dipakai. Pilih gambar JPG atau PNG.
Anda bisa menambah hingga 5 hewan.
Silakan masuk lagi.
Tulis rincian dan tanggal.
Tidak ada hewan yang ditandai hilang.
Pasar
Jasa, pekerjaan, dan barang dijual
Jasa
Pekerjaan
Dijual
Saya menawarkan jasa
Saya butuh orang untuk pekerjaan
Saya menjual sesuatu
Tambah iklan
Iklan saya
Judul iklan
Harga
Kategori
Desain
Pemrograman
Penulisan
Penerjemahan
Pemasaran
Elektronik
Rumah dan kebun
Pakaian
Kontak
Tulis minimal satu cara menghubungi Anda.
Hanya anggota yang masuk yang bisa melihat kontak Anda.
Masuk untuk melihat kontak.
HTMLCOIN tidak menahan pembayaran dan tidak memeriksa iklan. Jangan membayar orang asing di muka.
Jangan pasang hal ilegal, senjata, narkoba, konten dewasa, atau tawaran investasi.
Belum ada iklan di sini.
Cari
Anda bisa menambah hingga 10 iklan.
Iklan tertutup sendiri setelah 60 hari.
Tulis judul dan deskripsi.
Harga bisa dibicarakan
Pesanan dan obrolan
Menunggu jawaban
Sedang dikerjakan
Ditandai selesai
Tuntas
Dibatalkan
Terima
Tolak
Tandai selesai
Konfirmasi sudah tuntas
Batalkan pesanan ini
Belum ada apa-apa di sini.
Ini tidak dapat dibatalkan. Lanjutkan?
Konfirmasi hanya setelah Anda menerima pekerjaan atau barangnya.
Beri nilai anggota ini
Semua orang dapat membaca ulasan Anda.
Bintang
Tulis ulasan singkat
Kirim ulasan
Pesanan ini sudah ditutup.
Pesan layanan ini
Lamar pekerjaan ini
Tanya untuk membeli
Pesan Anda membuka obrolan. Anggota lain dapat menerima atau menolak.
Ulasan
Belum ada ulasan.
Anggota menulis ulasan ini. HTMLCOIN tidak memeriksanya.
Anda tidak dapat memesan iklan Anda sendiri.
Anda sudah punya pesanan terbuka di sini.
Tulis pesan.
Pesanan telah berubah. Buka lagi.
Pesanan telah berubah.
Terima kabar pesanan di Telegram
Buka Telegram
Kabar ini hanya memberi tahu bahwa ada hal baru. Isi pesannya tidak pernah ditampilkan.
Kabar pesanan aktif. Saya akan menulis saat pesanan berubah atau ada pesan masuk. Kirim /alerts untuk mematikannya.
Kabar pesanan nonaktif.
Ada kabar baru di pesanan HTMLCOIN Anda.
Tautan ini sudah kedaluwarsa. Buka "Pesanan dan obrolan" lalu coba lagi.
Kabar pesanan
Ikut babak ini
Anda ada di babak ini
{0} dari 10 pemain
Roda berputar saat ada 10 pemain, atau 10 menit setelah pemain kedua.
Babak {0}
Pemain
Tempat {0}
Pemenang terakhir
Belum ada babak yang selesai.
Selamat!
Anda menang!
{0} memenangkan babak {1}.
Babak gratis untuk bersenang-senang. Tidak ada biaya ikut dan tidak ada hadiah. Babak dengan HTMLCOIN belum dibuka.
Semua orang dapat melihat alamat dompet Anda saat Anda ikut.
Periksa hasilnya
Hasilnya benar.
Hasilnya tidak cocok. Harap beri tahu dukungan.
Cara pemenang dipilih
Sebelum babak dibuka, kami mengunci sebuah angka rahasia dan menampilkan sidik jarinya. Pemenang berasal dari angka itu dan daftar pemain, sehingga browser Anda dapat memeriksa hasilnya setelah itu.
Roda berputar dalam {0}
Anda memenangkan Lucky Spin babak {0}!
Ini babak gratis, jadi tidak ada hadiah.
Babak berikutnya
`;var Ac=`Trang chủ
Ví
Vòng quay
Tin tức
Hỗ trợ
Khóa của bạn ở lại trên thiết bị của bạn. Chúng tôi không thấy được và không thể khôi phục cụm từ đã mất.
Bản thử nghiệm. Tiền mã hóa có thể mất giá.
Đang tải…
Mạng lưới
Đang sao chép chuỗi
Chuỗi đang tạm dừng
Chuỗi đang chạy
Nút đang ngoại tuyến
trên {0} khối
Đã sao chép {0}%. Khối mới nhất ở đây: {1}. Số nút kết nối: {2}.
Hiện không thể kết nối tới nút.
Không có khối mới nên chưa thể xác nhận thanh toán.
Bắt đầu tại đây
Mở ví và xem tài sản của bạn.
Tạo ví, hoặc mở ví cũ bằng 12 từ.
Vòng quay may mắn
Thử vòng quay miễn phí. Không dùng coin.
Kiểm tra địa chỉ bất kỳ
Địa chỉ HTMLCOIN
Xem số dư
Đây không phải địa chỉ HTMLCOIN.
Chưa phải con số cuối. Nút của chúng tôi đã sao chép khối đến {0}, nên coin mới hơn chưa được tính.
Số dư vào {0}, ngày của khối mới nhất chúng tôi có.
Nút đang ngoại tuyến nên thông tin này có thể đã cũ.
Không tải được số dư token.
Chưa tiêu được, từ staking hoặc đào: {0} HTML
Hãy mở trang này bằng https
Ví cần kết nối an toàn trước khi tạo khóa.
Ví HTMLCOIN của bạn
Ví được tạo trên thiết bị này. Cụm từ và khóa của bạn không bao giờ được gửi cho chúng tôi.
Tạo ví mới
Tôi đã có ví
Bản thử nghiệm
Bạn có thể nhận và xem coin. Chức năng gửi mở khi chuỗi chạy trở lại. Chưa nên chuyển số tiền lớn vào đây.
Hãy ghi lại 12 từ này
Viết ra giấy theo đúng thứ tự. Ai có những từ này đều có thể lấy coin của bạn. Nếu bạn làm mất, không ai khôi phục được ví.
Tôi đã ghi lại
Hủy
Có một từ không khớp với tờ giấy của bạn. Hãy kiểm tra và thử lại.
Kiểm tra các từ của bạn
Từ số {0}
Tiếp tục
Làm lại từ đầu
Lưu ví
Dùng ít nhất 10 ký tự.
Hai mật khẩu khác nhau.
Khóa thiết bị này
Mật khẩu này chỉ bảo vệ ví trên thiết bị này. 12 từ hoặc khóa riêng của bạn vẫn mở được ví ở bất cứ đâu.
Mật khẩu mới
Nhập lại mật khẩu
Đây không phải khóa riêng HTMLCOIN.
Mở bằng khóa riêng
Khóa riêng (WIF)
Dùng 12 từ
Các từ này không hợp lệ. Hãy kiểm tra chính tả và thứ tự.
Mở ví cũ của bạn
12 từ của bạn
Mật khẩu ví web cũ
Để trống nếu các từ đến từ ví di động hoặc trang này. Ví web HTMLCOIN cũ trộn mật khẩu vào cụm từ, nên thiếu mật khẩu thì một ví khác, trống sẽ mở ra.
Dùng khóa riêng (WIF)
Chọn địa chỉ của bạn
Ví web dùng địa chỉ đầu tiên. Ví di động có thể dùng bất kỳ địa chỉ nào trong mười địa chỉ này.
Số dư chưa phải con số cuối cho đến khi sao chép xong chuỗi.
Quay lại
Làm mới
Đã sao chép
Hãy chọn và tự sao chép
Sao chép địa chỉ
Tài sản của bạn
Gửi
Chức năng gửi mở khi chuỗi chạy trở lại.
Nhận
Sao lưu và an toàn
Hiện bản sao lưu
Xóa khỏi thiết bị này
Mật khẩu
Hãy chắc rằng không ai nhìn thấy màn hình của bạn. Đừng bao giờ nhập các từ này ở trang khác hoặc gửi cho ai.
Hiện
Bản sao lưu của bạn
Bạn cũng cần mật khẩu ví web cũ đã nhập khi mở ví này.
Địa chỉ số {0} trong danh sách.
Mục này tự đóng sau một phút.
Ẩn
Ví sẽ bị xóa khỏi trình duyệt này. Bạn chỉ có thể mở lại bằng 12 từ hoặc khóa riêng.
Xóa
Hãy xác nhận rằng bạn có bản sao lưu.
Tôi đã có bản sao lưu trên giấy
Sai mật khẩu.
Bản thử vòng quay may mắn
Bạn
Người chơi {0}
Mười người chơi thử, một người thắng.
Quay miễn phí
Đang quay…
Người chơi {0} thắng lượt thử này.
Bạn thắng lượt thử này!
Đây chỉ là bản thử. Không trả hay thắng coin nào. Các lượt dùng HTMLCOIN chưa mở.
Tin từ đội ngũ
MỚI
Chưa có tin. Thông tin về việc khởi động lại sẽ xuất hiện ở đây.
Yêu cầu của bạn
Đội ngũ đã xóa
Trả lời mới
Đã đóng
Đang chờ đội ngũ
Đã trả lời
Hỏi đội ngũ
Đừng bao giờ gửi 12 từ, khóa riêng hoặc mật khẩu của bạn.
Đội ngũ sẽ không bao giờ hỏi những thứ này.
Chủ đề
Nút và đào
Token
Khác
Tiêu đề
Tin nhắn
Gửi yêu cầu
Hãy viết tiêu đề và tin nhắn.
Tin nhắn có cụm từ ví hoặc khóa riêng. Hãy xóa đi. Bộ phận hỗ trợ không bao giờ cần thông tin này.
Mở yêu cầu từ thiết bị khác
Mã yêu cầu
Mở yêu cầu
Đã gửi yêu cầu
Yêu cầu được lưu trên thiết bị này. Để đọc trả lời trên thiết bị khác, hãy giữ mã này. Ai có mã đều đọc được yêu cầu.
Yêu cầu {0}
Đội ngũ HTMLCOIN
Khách
Trả lời của bạn
Gửi trả lời
Quên trên thiết bị này
Đã xảy ra lỗi. Hãy thử lại.
Quá nhiều lần thử. Hãy đợi rồi thử lại.
Không tìm thấy yêu cầu. Hãy kiểm tra mã.
Nút đang bận hoặc ngoại tuyến. Hãy thử lại sau.
Token HRC20
Hợp đồng
Tổng cung
Người nắm giữ
Lượt chuyển
Không có giá thị trường
Chúng tôi không có giá giao dịch cho token này nên không hiển thị giá trị thị trường.
Nút của chúng tôi chưa tới token này.
Kết nối ví
Nhấn nút, mở ví của bạn rồi chạm "Kết nối với bot". Khóa vẫn ở trên thiết bị của bạn.
Kết nối với bot
Đã kết nối. Bạn có thể quay lại cuộc trò chuyện.
Đã kết nối ví
Nút này đã hết hạn. Hãy gửi lại /login.
Không tìm thấy token HRC20 nào ở địa chỉ này.
Token khác, đội ngũ chưa kiểm tra
Việc tìm token vẫn đang chạy nên có thể còn thiếu.
Kết nối ví của bạn
Số dư HTML và token
Tất cả token HRC20 của bạn
Chi tiết một token
Hiện địa chỉ đã kết nối
Ngắt kết nối ví
Hãy gửi /login trước, hoặc gửi địa chỉ bắt đầu bằng H.
Danh thiếp
Thú cưng
Đăng nhập bằng ví
Ví của bạn ký một tin nhắn ngắn để chứng minh địa chỉ là của bạn. Không có coin nào di chuyển và không mất phí.
Đăng nhập
Đăng xuất
Hãy tạo hoặc mở ví trước.
Danh thiếp số
Chia sẻ thông tin liên hệ bằng một liên kết hoặc mã QR.
Lưu hồ sơ sức khỏe và tạo trang hữu ích khi thú cưng đi lạc.
Ai có liên kết đều xem được trang này. Chỉ thêm những gì bạn muốn chia sẻ.
Ảnh
Xóa ảnh
Tên
Công việc hoặc chức danh
Công ty
Giới thiệu
Điện thoại
Email
Trang web
Thành phố
Liên kết danh thiếp
Dùng 3 đến 40 chữ thường, số hoặc dấu gạch ngang.
Liên kết này đã có người dùng.
Màu
Hiện địa chỉ HTMLCOIN của tôi
Lưu
Đã lưu
Xem trang
Sao chép liên kết
Xóa hẳn
Xóa vĩnh viễn?
Lưu liên hệ
Gọi
Báo cáo trang này
Thêm thú cưng
Loài vật
Chó
Mèo
Chim
Thỏ
Ngựa
Giống
Ngày sinh
Hiện số điện thoại của tôi trên trang thú cưng
Thú cưng này bị lạc
Thú cưng bị lạc
BỊ LẠC
Nếu bạn tìm thấy thú cưng này, hãy liên hệ chủ của nó.
Hồ sơ sức khỏe
Tiêm phòng
Khám thú y
Thuốc
Chi tiết
Ngày
Ngày tiếp theo
Thêm
Chỉ bạn xem được hồ sơ này.
Trang này không tồn tại.
Hãy viết tên.
Không dùng được ảnh này. Hãy chọn ảnh JPG hoặc PNG.
Bạn có thể thêm tối đa 5 thú cưng.
Hãy đăng nhập lại.
Hãy viết chi tiết và ngày.
Không có thú cưng nào được báo lạc.
Chợ
Dịch vụ, việc làm và đồ cần bán
Dịch vụ
Việc làm
Đồ bán
Tôi cung cấp dịch vụ
Tôi cần người làm việc
Tôi bán đồ
Thêm tin
Tin của tôi
Tiêu đề tin
Giá
Danh mục
Thiết kế
Lập trình
Viết lách
Dịch thuật
Tiếp thị
Điện tử
Nhà và vườn
Quần áo
Liên hệ
Hãy viết ít nhất một cách liên hệ.
Chỉ thành viên đã đăng nhập mới thấy thông tin liên hệ của bạn.
Đăng nhập để xem thông tin liên hệ.
HTMLCOIN không giữ tiền và không kiểm tra tin. Đừng trả trước cho người lạ.
Không đăng thứ bất hợp pháp, vũ khí, ma túy, nội dung người lớn hoặc lời mời đầu tư.
Chưa có tin nào ở đây.
Tìm
Bạn có thể thêm tối đa 10 tin.
Tin tự đóng sau 60 ngày.
Hãy viết tiêu đề và mô tả.
Giá thỏa thuận
Đơn hàng và trò chuyện
Đang chờ trả lời
Đang thực hiện
Đã đánh dấu là xong
Hoàn tất
Đã hủy
Chấp nhận
Từ chối
Đánh dấu là xong
Xác nhận đã hoàn tất
Hủy đơn hàng này
Chưa có gì ở đây.
Không thể hoàn tác việc này. Tiếp tục?
Chỉ xác nhận sau khi bạn đã nhận được công việc hoặc món hàng.
Đánh giá thành viên này
Mọi người đều có thể đọc đánh giá của bạn.
Số sao
Viết một đánh giá ngắn
Gửi đánh giá
Đơn hàng này đã đóng.
Đặt dịch vụ này
Ứng tuyển công việc này
Hỏi mua
Tin nhắn của bạn sẽ mở cuộc trò chuyện. Thành viên kia có thể chấp nhận hoặc từ chối.
Đánh giá
Chưa có đánh giá nào.
Các đánh giá này do thành viên viết. HTMLCOIN không kiểm tra chúng.
Bạn không thể đặt tin đăng của chính mình.
Bạn đã có một đơn hàng đang mở ở đây.
Hãy viết tin nhắn.
Đơn hàng đã thay đổi. Hãy mở lại.
Đơn hàng đã thay đổi.
Nhận thông báo đơn hàng trên Telegram
Mở Telegram
Thông báo chỉ cho biết có tin mới. Nội dung tin nhắn không bao giờ hiện ra.
Đã bật thông báo đơn hàng. Tôi sẽ nhắn bạn khi đơn hàng thay đổi hoặc có tin nhắn. Gửi /alerts để tắt.
Đã tắt thông báo đơn hàng.
Có tin mới trong đơn hàng HTMLCOIN của bạn.
Liên kết này đã hết hạn. Hãy mở "Đơn hàng và trò chuyện" rồi thử lại.
Thông báo đơn hàng
Tham gia vòng này
Bạn đang ở trong vòng này
{0} trên 10 người chơi
Vòng quay bắt đầu khi đủ 10 người chơi, hoặc 10 phút sau người thứ hai.
Vòng {0}
Người chơi
Chỗ {0}
Người thắng gần đây
Chưa có vòng nào kết thúc.
Chúc mừng!
Bạn đã thắng!
{0} đã thắng vòng {1}.
Các vòng miễn phí để giải trí. Không có phí tham gia và không có giải thưởng. Các vòng dùng HTMLCOIN chưa mở.
Mọi người có thể thấy địa chỉ ví của bạn khi bạn tham gia.
Kiểm tra kết quả
Kết quả đúng.
Kết quả không khớp. Vui lòng báo cho bộ phận hỗ trợ.
Cách chọn người thắng
Trước khi mở một vòng, chúng tôi khóa một số bí mật và hiển thị dấu vân tay của nó. Người thắng được tính từ số đó và danh sách người chơi, nên trình duyệt của bạn có thể kiểm tra kết quả sau đó.
Vòng quay bắt đầu sau {0}
Bạn đã thắng Lucky Spin vòng {0}!
Đây là vòng miễn phí nên không có giải thưởng.
Vòng tiếp theo
`;var Oc=`홈
지갑
룰렛
소식
지원
키는 내 기기에만 있습니다. 저희는 볼 수 없으며 잃어버린 단어를 복구할 수 없습니다.
시험 버전입니다. 암호화폐는 가치가 떨어질 수 있습니다.
불러오는 중…
네트워크
체인 복사 중
체인이 멈춰 있음
체인 작동 중
노드 오프라인
전체 {0}블록 중
{0}% 복사됨. 최신 블록: {1}. 연결된 노드: {2}.
지금은 노드에 연결할 수 없습니다.
새 블록이 없어 아직 결제를 확인할 수 없습니다.
여기서 시작하세요
지갑을 열고 자산을 확인하세요.
지갑을 만들거나 12개 단어로 예전 지갑을 여세요.
행운의 룰렛
룰렛을 무료로 돌려 보세요. 코인은 쓰지 않습니다.
주소 확인
HTMLCOIN 주소
잔액 확인
HTMLCOIN 주소가 아닙니다.
최종 금액이 아닙니다. 노드가 {0}까지의 블록을 복사했으며 이후 코인은 아직 포함되지 않았습니다.
{0} 기준 잔액이며, 저희가 가진 최신 블록의 날짜입니다.
노드가 오프라인이라 오래된 정보일 수 있습니다.
토큰 잔액을 불러올 수 없습니다.
스테이킹이나 채굴로 받아 아직 쓸 수 없는 금액: {0} HTML
https로 이 페이지를 여세요
키를 만들려면 안전한 연결이 필요합니다.
내 HTMLCOIN 지갑
지갑은 이 기기에서 만들어집니다. 단어와 키는 저희에게 전송되지 않습니다.
새 지갑 만들기
이미 지갑이 있습니다
시험 버전
코인을 받고 볼 수 있습니다. 전송은 체인이 다시 작동하면 열립니다. 아직 큰 금액을 옮기지 마세요.
이 12개 단어를 적으세요
이 순서대로 종이에 적으세요. 이 단어를 가진 사람은 누구나 코인을 가져갈 수 있습니다. 잃어버리면 아무도 지갑을 되찾아 줄 수 없습니다.
적었습니다
취소
단어 하나가 적은 내용과 다릅니다. 확인하고 다시 시도하세요.
단어를 확인하세요
{0}번째 단어
계속
다시 시작
지갑 저장
10자 이상 입력하세요.
두 비밀번호가 다릅니다.
이 기기 잠그기
이 비밀번호는 이 기기의 지갑만 보호합니다. 12개 단어나 개인 키가 있으면 어디서든 지갑을 열 수 있습니다.
새 비밀번호
비밀번호 다시 입력
HTMLCOIN 개인 키가 아닙니다.
개인 키로 열기
개인 키(WIF)
12개 단어 사용
올바른 단어가 아닙니다. 철자와 순서를 확인하세요.
예전 지갑 열기
12개 단어
예전 웹 지갑 비밀번호
모바일 지갑이나 이 사이트에서 받은 단어라면 비워 두세요. 예전 HTMLCOIN 웹 지갑은 비밀번호를 단어에 섞어 사용했으므로, 비밀번호가 없으면 다른 빈 지갑이 열립니다.
개인 키 사용 (WIF)
주소 선택
웹 지갑은 첫 번째 주소를 썼습니다. 모바일 지갑은 이 열 개 중 어느 것이든 쓸 수 있었습니다.
체인 복사가 끝날 때까지 잔액은 최종이 아닙니다.
뒤로
새로 고침
복사됨
직접 선택해 복사하세요
주소 복사
내 자산
보내기
전송은 체인이 다시 작동하면 열립니다.
받기
백업과 안전
백업 보기
이 기기에서 제거
비밀번호
아무도 화면을 보지 않는지 확인하세요. 이 단어를 다른 웹사이트에 입력하거나 누구에게도 보내지 마세요.
보기
내 백업
이 지갑을 열 때 입력한 예전 웹 지갑 비밀번호도 필요합니다.
목록의 {0}번 주소입니다.
1분 뒤 자동으로 닫힙니다.
숨기기
이 브라우저에서 지갑이 삭제됩니다. 12개 단어나 개인 키로만 다시 열 수 있습니다.
제거
백업이 있는지 확인해 주세요.
백업을 종이에 적어 두었습니다
비밀번호가 틀렸습니다.
룰렛 데모
나
참가자 {0}
데모 참가자 열 명, 당첨자 한 명.
무료로 돌리기
돌아가는 중…
이번 데모는 참가자 {0}의 승리입니다.
이번 데모에서 이겼습니다!
데모일 뿐입니다. 코인을 내거나 따지 않습니다. HTMLCOIN을 쓰는 라운드는 열려 있지 않습니다.
팀 소식
새 글
아직 소식이 없습니다. 재가동 소식이 여기에 올라옵니다.
내 문의
팀이 삭제함
새 답변
닫힘
팀 답변 대기 중
답변 완료
팀에 문의하기
12개 단어, 개인 키, 비밀번호를 절대 보내지 마세요.
팀은 절대 요구하지 않습니다.
분야
노드와 채굴
토큰
기타
제목
메시지
문의 보내기
제목과 메시지를 쓰세요.
메시지에 지갑 단어나 개인 키가 있습니다. 지워 주세요. 지원팀에는 절대 필요하지 않습니다.
다른 기기의 문의 열기
문의 코드
문의 열기
문의를 보냈습니다
이 기기에 저장되었습니다. 다른 기기에서 답변을 보려면 이 코드를 보관하세요. 코드를 가진 사람은 누구나 문의를 읽을 수 있습니다.
문의 {0}
HTMLCOIN 팀
방문자
내 답글
답글 보내기
이 기기에서 지우기
문제가 생겼습니다. 다시 시도하세요.
시도가 너무 많습니다. 잠시 후 다시 시도하세요.
문의를 찾을 수 없습니다. 코드를 확인하세요.
노드가 바쁘거나 오프라인입니다. 잠시 후 시도하세요.
HRC20 토큰
계약
총 공급량
보유자
전송
시장 가격 없음
이 토큰의 거래 가격이 없어 시장 가치를 표시하지 않습니다.
노드가 아직 이 토큰에 도달하지 않았습니다.
지갑 연결
버튼을 누르고 지갑을 연 다음 "봇에 연결"을 누르세요. 키는 내 기기에만 있습니다.
봇에 연결
연결되었습니다. 대화로 돌아가세요.
지갑이 연결되었습니다
버튼이 만료되었습니다. /login을 다시 보내세요.
이 주소에서 HRC20 토큰을 찾지 못했습니다.
팀이 확인하지 않은 다른 토큰
토큰 검색이 진행 중이라 일부가 빠질 수 있습니다.
내 지갑 연결
HTML과 토큰 잔액
내 모든 HRC20 토큰
토큰 하나의 상세 정보
연결된 주소 보기
지갑 연결 해제
먼저 /login을 보내거나 H로 시작하는 주소를 보내세요.
명함
반려동물
지갑으로 로그인
지갑이 짧은 메시지에 서명해 주소가 본인 것임을 증명합니다. 코인은 이동하지 않으며 수수료도 없습니다.
로그인
로그아웃
먼저 지갑을 만들거나 여세요.
디지털 명함
링크 하나나 QR 코드로 연락처를 공유하세요.
건강 기록을 보관하고 잃어버렸을 때 도움이 되는 페이지를 만드세요.
링크가 있는 사람은 누구나 이 페이지를 볼 수 있습니다. 공유하고 싶은 내용만 적으세요.
사진
사진 삭제
이름
직업 또는 직함
회사
소개
전화
이메일
웹사이트
도시
명함 링크
영문 소문자, 숫자, 하이픈으로 3~40자를 쓰세요.
이미 사용 중인 링크입니다.
색상
내 HTMLCOIN 주소 표시
저장
저장됨
페이지 보기
링크 복사
삭제
완전히 삭제할까요?
연락처 저장
전화 걸기
이 페이지 신고
반려동물 추가
동물
개
고양이
새
토끼
말
품종
생일
반려동물 페이지에 내 전화번호 표시
이 반려동물을 잃어버렸습니다
잃어버린 반려동물
실종
이 반려동물을 찾으셨다면 주인에게 연락해 주세요.
건강 기록
예방접종
동물병원 방문
약
세부 내용
날짜
다음 날짜
추가
이 기록은 본인만 볼 수 있습니다.
없는 페이지입니다.
이름을 쓰세요.
이 사진은 쓸 수 없습니다. JPG나 PNG 이미지를 고르세요.
최대 5마리까지 추가할 수 있습니다.
다시 로그인하세요.
세부 내용과 날짜를 쓰세요.
실종으로 표시된 반려동물이 없습니다.
마켓
서비스, 일거리, 판매 물건
서비스
일거리
판매
서비스를 제공합니다
일할 사람을 찾습니다
물건을 팝니다
글 올리기
내 글
글 제목
가격
분류
디자인
프로그래밍
글쓰기
번역
마케팅
전자제품
집과 정원
의류
연락처
연락 방법을 하나 이상 쓰세요.
로그인한 회원만 연락처를 볼 수 있습니다.
연락처를 보려면 로그인하세요.
HTMLCOIN은 결제를 보관하거나 글을 검사하지 않습니다. 모르는 사람에게 미리 돈을 보내지 마세요.
불법 물건, 무기, 마약, 성인물, 투자 제안은 올리지 마세요.
아직 글이 없습니다.
검색
최대 10개까지 올릴 수 있습니다.
글은 60일 뒤 자동으로 닫힙니다.
제목과 설명을 쓰세요.
가격 협의
주문 및 채팅
답변 대기 중
진행 중
작업 끝으로 표시됨
완료됨
취소됨
수락
거절
작업 끝으로 표시
완료 확인
이 주문 취소
아직 아무것도 없습니다.
되돌릴 수 없습니다. 계속할까요?
작업물이나 물건을 받은 후에만 확인하세요.
이 회원 평가하기
누구나 내 후기를 읽을 수 있습니다.
별점
짧은 후기를 쓰세요
후기 보내기
이 주문은 종료되었습니다.
이 서비스 주문하기
이 일에 지원하기
구매 문의
메시지를 보내면 채팅이 열립니다. 상대 회원이 수락하거나 거절할 수 있습니다.
후기
아직 후기가 없습니다.
이 후기는 회원이 씁니다. HTMLCOIN은 확인하지 않습니다.
자신의 글은 주문할 수 없습니다.
여기에 이미 진행 중인 주문이 있습니다.
메시지를 쓰세요.
주문이 변경되었습니다. 다시 여세요.
주문이 변경되었습니다.
텔레그램으로 주문 알림 받기
텔레그램 열기
알림은 새 소식이 있다는 것만 알려 줍니다. 메시지 내용은 표시하지 않습니다.
주문 알림이 켜졌습니다. 주문이 바뀌거나 메시지가 오면 알려 드리겠습니다. 끄려면 /alerts를 보내세요.
주문 알림이 꺼졌습니다.
HTMLCOIN 주문에 새 소식이 있습니다.
이 링크는 만료되었습니다. "주문 및 채팅"을 열고 다시 시도하세요.
주문 알림
이번 라운드 참여하기
이번 라운드에 참여 중입니다
10명 중 {0}명
10명이 모이거나 두 번째 참여자 이후 10분이 지나면 휠이 돌아갑니다.
라운드 {0}
참여자
자리 {0}
최근 당첨자
아직 끝난 라운드가 없습니다.
축하합니다!
당첨되었습니다!
{0} 님이 라운드 {1}에서 당첨되었습니다.
재미로 하는 무료 라운드입니다. 참가비도 상금도 없습니다. HTMLCOIN 라운드는 열려 있지 않습니다.
참여하면 누구나 내 지갑 주소를 볼 수 있습니다.
결과 확인
결과가 맞습니다.
결과가 일치하지 않습니다. 지원팀에 알려 주세요.
당첨자를 정하는 방법
라운드가 열리기 전에 비밀 숫자를 고정하고 그 지문을 보여 줍니다. 당첨자는 그 숫자와 참여자 목록으로 정해지므로 나중에 브라우저에서 결과를 확인할 수 있습니다.
{0} 후에 휠이 돌아갑니다
럭키 스핀 라운드 {0}에서 당첨되었습니다!
무료 라운드라서 상금이 없습니다.
다음 라운드
`;var Ic=`ホーム
ウォレット
ルーレット
お知らせ
サポート
鍵はあなたの端末に残ります。私たちには見えず、失った単語を復元することもできません。
テスト版です。暗号資産は価値が下がることがあります。
読み込み中…
ネットワーク
チェーンをコピー中
チェーンは停止中
チェーンは稼働中
ノードはオフライン
全{0}ブロック中
{0}%コピー済み。ここでの最新ブロック：{1}。接続ノード：{2}。
現在ノードに接続できません。
新しいブロックが来ないため、支払いはまだ確認できません。
ここから始める
ウォレットを開いて資産を確認します。
ウォレットを作るか、12個の単語で以前のものを開きます。
ラッキールーレット
無料で試せます。コインは使いません。
アドレスを調べる
HTMLCOINアドレス
残高を見る
HTMLCOINのアドレスではありません。
確定ではありません。ノードは{0}までのブロックをコピー済みで、それより新しいコインはまだ含まれていません。
{0}時点の残高です。手元の最新ブロックの日付です。
ノードがオフラインのため、古い情報の可能性があります。
トークン残高を読み込めませんでした。
ステーキングやマイニングによる、まだ使えない分：{0} HTML
httpsでこのページを開いてください
鍵を作るには安全な接続が必要です。
あなたのHTMLCOINウォレット
ウォレットはこの端末で作られます。単語と鍵が私たちに送られることはありません。
新しいウォレットを作る
すでにウォレットがあります
テスト版
コインの受け取りと確認ができます。送金はチェーンが再び動いてから使えます。まだ大きな金額を移さないでください。
この12個の単語を書き留めてください
この順番で紙に書いてください。この単語を持つ人は誰でもコインを取り出せます。失うと、誰もウォレットを元に戻せません。
書き留めました
キャンセル
紙と合わない単語があります。確認してもう一度お試しください。
単語を確認
{0}番目の単語
続ける
最初からやり直す
ウォレットを保存
10文字以上にしてください。
2つのパスワードが違います。
この端末をロック
このパスワードが守るのは、この端末のウォレットだけです。12個の単語か秘密鍵があれば、どこでもウォレットを開けます。
新しいパスワード
パスワードをもう一度
HTMLCOINの秘密鍵ではありません。
秘密鍵で開く
秘密鍵（WIF）
12個の単語を使う
正しい単語ではありません。つづりと順番を確認してください。
以前のウォレットを開く
12個の単語
以前のウェブウォレットのパスワード
モバイルウォレットまたはこのサイトの単語なら空欄にしてください。以前のHTMLCOINウェブウォレットはパスワードを単語に組み合わせていたため、パスワードがないと別の空のウォレットが開きます。
秘密鍵を使う (WIF)
アドレスを選ぶ
ウェブウォレットは最初のアドレスを使っていました。モバイルウォレットはこの10個のどれでも使えました。
チェーンのコピーが終わるまで残高は確定しません。
戻る
更新
コピーしました
手動で選んでコピーしてください
アドレスをコピー
あなたの資産
送る
送金はチェーンが再び動いてから使えます。
受け取る
バックアップと安全
バックアップを表示
この端末から削除
パスワード
誰にも画面を見られていないことを確認してください。この単語を他のサイトに入力したり、誰かに送ったりしないでください。
表示
あなたのバックアップ
このウォレットを開くときに入力した、以前のウェブウォレットのパスワードも必要です。
一覧の{0}番目のアドレスです。
1分後に自動で閉じます。
隠す
ウォレットはこのブラウザから消えます。再び開くには12個の単語か秘密鍵が必要です。
削除
バックアップがあることを確認してください。
バックアップを紙に書いてあります
パスワードが違います。
ルーレットのデモ
あなた
プレイヤー{0}
デモの参加者は10人、当たりは1人です。
無料で回す
回転中…
このデモはプレイヤー{0}の勝ちです。
このデモはあなたの勝ちです！
これはデモです。コインの支払いも獲得もありません。HTMLCOINを使う回は開いていません。
チームからのお知らせ
新着
まだお知らせはありません。再始動の情報はここに載ります。
あなたの問い合わせ
チームが削除しました
新しい返信
終了
チームの返信待ち
返信済み
チームに質問する
12個の単語、秘密鍵、パスワードは絶対に送らないでください。
チームがそれらを尋ねることはありません。
分類
ノードとマイニング
トークン
その他
件名
メッセージ
問い合わせを送る
件名とメッセージを書いてください。
メッセージにウォレットの単語か秘密鍵が含まれています。削除してください。サポートに必要になることはありません。
別の端末の問い合わせを開く
問い合わせコード
問い合わせを開く
問い合わせを送りました
この端末に保存しました。別の端末で返信を読むには、このコードを保管してください。コードを持つ人は誰でも内容を読めます。
問い合わせ {0}
HTMLCOINチーム
訪問者
あなたの返信
返信を送る
この端末から消す
問題が起きました。もう一度お試しください。
試行回数が多すぎます。しばらくしてからお試しください。
問い合わせが見つかりません。コードを確認してください。
ノードが混み合っているかオフラインです。後でお試しください。
HRC20トークン
コントラクト
総供給量
保有者
送付回数
市場価格なし
このトークンの取引価格がないため、時価は表示していません。
ノードはまだこのトークンに達していません。
ウォレットを接続
ボタンを押してウォレットを開き、「ボットに接続」をタップしてください。鍵は端末に残ります。
ボットに接続
接続しました。チャットに戻れます。
ウォレットを接続しました
このボタンは期限切れです。もう一度/loginを送ってください。
このアドレスにHRC20トークンは見つかりませんでした。
チームが確認していない他のトークン
トークンの検索中のため、一部が表示されない場合があります。
ウォレットを接続する
HTMLとトークンの残高
すべてのHRC20トークン
1つのトークンの詳細
接続中のアドレスを表示
ウォレットの接続を解除
先に/loginを送るか、Hで始まるアドレスを送ってください。
名刺
ペット
ウォレットでログイン
ウォレットが短いメッセージに署名し、アドレスがあなたのものだと示します。コインは動かず、手数料もかかりません。
ログイン
ログアウト
先にウォレットを作るか開いてください。
デジタル名刺
連絡先を1つのリンクまたはQRコードで共有できます。
健康記録を残し、迷子のときに役立つページを作れます。
リンクを知っている人は誰でもこのページを見られます。公開したい内容だけを書いてください。
写真
写真を削除
名前
仕事または肩書き
会社
紹介
電話
メール
ウェブサイト
都市
名刺のリンク
半角の英小文字、数字、ハイフンで3～40文字にしてください。
このリンクはすでに使われています。
色
自分のHTMLCOINアドレスを表示
保存
保存しました
ページを見る
リンクをコピー
消去
完全に消去しますか？
連絡先を保存
電話する
このページを報告
ペットを追加
動物
犬
猫
鳥
うさぎ
馬
品種
生年月日
ペットのページに電話番号を表示
このペットは迷子です
迷子のペット
迷子
このペットを見つけた方は、飼い主にご連絡ください。
健康記録
予防接種
動物病院
薬
内容
日付
次回の日付
追加
この記録はあなただけが見られます。
このページはありません。
名前を書いてください。
この写真は使えません。JPGまたはPNGを選んでください。
ペットは5匹まで追加できます。
もう一度ログインしてください。
内容と日付を書いてください。
迷子として登録されたペットはいません。
マーケット
サービス、仕事、売りたい物
サービス
仕事
売ります
サービスを提供します
仕事を頼める人を探しています
物を売ります
掲載を追加
自分の掲載
掲載の題名
価格
カテゴリー
デザイン
プログラミング
文章
翻訳
マーケティング
電子機器
家と庭
衣類
連絡先
連絡方法を1つ以上書いてください。
連絡先を見られるのはログインした会員だけです。
連絡先を見るにはログインしてください。
HTMLCOINは代金を預からず、掲載内容も確認しません。知らない人に前払いしないでください。
違法な物、武器、薬物、成人向けの内容、投資の勧誘は掲載しないでください。
まだ掲載はありません。
検索
掲載は10件まで追加できます。
掲載は60日後に自動で終了します。
題名と説明を書いてください。
価格は相談
注文とチャット
返事待ち
進行中
作業済みとしてマーク
完了
キャンセル済み
承諾する
断る
作業済みにする
完了を確認する
この注文をキャンセル
まだ何もありません。
元に戻せません。続けますか?
仕事や品物を受け取ってから確認してください。
このメンバーを評価する
あなたのレビューは誰でも読めます。
星の数
短いレビューを書く
レビューを送信
この注文は終了しました。
このサービスを注文する
この仕事に応募する
購入を相談する
メッセージを送るとチャットが始まります。相手は承諾または断ることができます。
レビュー
まだレビューはありません。
レビューはメンバーが書いたものです。HTMLCOINは内容を確認しません。
自分の掲載は注文できません。
ここにはすでに進行中の注文があります。
メッセージを書いてください。
注文の状態が変わりました。もう一度開いてください。
注文の状態が変わりました。
注文のお知らせをTelegramで受け取る
Telegramを開く
お知らせは更新があることだけを伝えます。メッセージの内容は表示しません。
注文のお知らせはオンです。注文の変更やメッセージの到着をお知らせします。オフにするには /alerts を送ってください。
注文のお知らせはオフです。
HTMLCOINの注文に更新があります。
このリンクは期限切れです。「注文とチャット」を開いてもう一度お試しください。
注文のお知らせ
このラウンドに参加する
このラウンドに参加中です
10人中{0}人
10人そろうか、2人目の参加から10分たつとホイールが回ります。
ラウンド{0}
参加者
席{0}
最近の当選者
終了したラウンドはまだありません。
おめでとうございます!
当選しました!
{0}さんがラウンド{1}で当選しました。
楽しむための無料ラウンドです。参加費も賞品もありません。HTMLCOINを使うラウンドは開いていません。
参加すると、あなたのウォレットアドレスは誰にでも見えます。
結果を確認する
結果は正しいです。
結果が一致しません。サポートに連絡してください。
当選者の決め方
ラウンドを開く前に秘密の数字を固定し、その指紋を表示します。当選者はその数字と参加者の一覧から決まるため、後からブラウザーで結果を確認できます。
あと{0}でホイールが回ります
ラッキースピンのラウンド{0}で当選しました!
無料ラウンドのため、賞品はありません。
次のラウンド
`;var Nc=`首页
钱包
转盘
消息
支持
密钥留在你的设备上。我们看不到，也无法找回丢失的助记词。
测试版。加密货币可能贬值。
加载中…
网络
正在复制区块链
区块链已暂停
区块链正在运行
节点离线
共 {0} 个区块
已复制 {0}%。此处最新区块：{1}。已连接节点：{2}。
目前无法连接节点。
没有新区块，因此付款暂时无法确认。
从这里开始
打开钱包，查看资产。
创建钱包，或用 12 个单词打开旧钱包。
幸运转盘
免费试玩转盘，不使用任何币。
查询任意地址
HTMLCOIN 地址
查看余额
这不是 HTMLCOIN 地址。
并非最终结果。我们的节点已复制到 {0} 的区块，更新的币尚未计入。
{0} 的余额，这是我们最新区块的日期。
节点离线，信息可能已过时。
无法加载代币余额。
来自质押或挖矿、尚不能花费：{0} HTML
请用 https 打开本页
钱包需要安全连接才能创建密钥。
你的 HTMLCOIN 钱包
钱包在本设备上创建。你的单词和密钥绝不会发送给我们。
创建新钱包
我已有钱包
测试版
你可以接收和查看币。区块链恢复运行后才开放转账。现在请不要转入大额资金。
请抄下这 12 个单词
按此顺序写在纸上。任何拿到这些单词的人都能取走你的币。如果丢失，没有人能恢复钱包。
我已抄好
取消
有一个单词与你纸上的不符。请检查后重试。
核对你的单词
第 {0} 个单词
继续
重新开始
保存钱包
请至少使用 10 个字符。
两次输入的密码不同。
锁定本设备
此密码只保护本设备上的钱包。你的 12 个单词或私钥仍可在任何地方打开钱包。
新密码
再次输入密码
这不是 HTMLCOIN 私钥。
用私钥打开
私钥（WIF）
使用 12 个单词
这些单词无效。请检查拼写和顺序。
打开旧钱包
你的 12 个单词
旧网页钱包密码
如果单词来自手机钱包或本网站，请留空。旧的 HTMLCOIN 网页钱包会把密码混入助记词，没有密码就会打开另一个空钱包。
使用私钥 (WIF)
选择你的地址
网页钱包使用第一个地址。手机钱包可能使用这十个中的任意一个。
区块链复制完成之前，余额不是最终结果。
返回
刷新
已复制
请手动选择并复制
复制地址
你的资产
发送
区块链恢复运行后才开放转账。
接收
备份与安全
显示我的备份
从本设备移除
密码
请确保没有人看到你的屏幕。切勿在其他网站输入这些单词，也不要发给任何人。
显示
你的备份
你还需要打开此钱包时输入的旧网页钱包密码。
列表中的第 {0} 个地址。
一分钟后自动关闭。
隐藏
钱包将从此浏览器中删除。只能用 12 个单词或私钥重新打开。
移除
请确认你有备份。
我的备份已写在纸上
密码错误。
幸运转盘演示
你
玩家 {0}
十名演示玩家，一名赢家。
免费转动
转动中…
本轮演示由玩家 {0} 获胜。
本轮演示你赢了！
这只是演示。不支付也不赢取任何币。使用 HTMLCOIN 的回合尚未开放。
团队消息
新
暂无消息。重启的最新情况会显示在这里。
你的工单
已被团队删除
新回复
已关闭
等待团队回复
已回复
向团队提问
切勿发送你的 12 个单词、私钥或密码。
团队绝不会索要这些信息。
类别
节点与挖矿
代币
其他
主题
内容
发送工单
请填写主题和内容。
内容中含有钱包单词或私钥。请删除。支持人员绝不需要它。
打开其他设备上的工单
工单代码
打开工单
工单已发送
工单已保存在本设备上。如需在其他设备查看回复，请保存此代码。任何拿到代码的人都能查看工单。
工单 {0}
HTMLCOIN 团队
访客
你的回复
发送回复
在本设备上忘记
出错了，请重试。
尝试次数过多，请稍后再试。
未找到工单，请检查代码。
节点繁忙或离线，请稍后再试。
HRC20 代币
合约
总供应量
持有人
转账次数
无市场价格
我们没有此代币的交易价格，因此不显示市值。
我们的节点尚未同步到此代币。
连接钱包
点击按钮，打开钱包，然后点“连接到机器人”。密钥始终留在你的设备上。
连接到机器人
已连接，可以返回聊天。
钱包已连接
此按钮已过期，请重新发送 /login。
此地址没有找到 HRC20 代币。
其他代币，团队未核查
代币搜索仍在进行，可能有遗漏。
连接你的钱包
HTML 和代币余额
你的全部 HRC20 代币
某个代币的详情
显示已连接的地址
断开钱包
请先发送 /login，或发送以 H 开头的地址。
名片
宠物
用钱包登录
你的钱包会签署一条简短信息，证明该地址属于你。不会转移任何币，也不收费。
登录
退出登录
请先创建或打开钱包。
数字名片
用一个链接或二维码分享你的联系方式。
保存健康记录，并创建一个在宠物走失时有用的页面。
任何拿到链接的人都能看到此页面。只填写你愿意公开的内容。
照片
移除照片
名字
工作或职位
公司
介绍
电话
邮箱
网站
城市
名片链接
请使用 3 到 40 个小写字母、数字或连字符。
此链接已被使用。
颜色
显示我的 HTMLCOIN 地址
保存
已保存
查看页面
复制链接
删除
要永久删除吗？
保存联系人
拨打电话
举报此页面
添加宠物
动物
狗
猫
鸟
兔
马
品种
出生日期
在宠物页面显示我的电话号码
这只宠物走失了
走失的宠物
走失
如果你找到了这只宠物，请联系主人。
健康记录
疫苗
看兽医
药物
详情
日期
下次日期
添加
只有你能看到这些记录。
此页面不存在。
请填写名字。
无法使用这张照片。请选择 JPG 或 PNG 图片。
最多可添加 5 只宠物。
请重新登录。
请填写详情和日期。
没有标记为走失的宠物。
市场
服务、工作和出售物品
服务
工作
出售
我提供服务
我要找人做事
我要卖东西
发布信息
我的发布
信息标题
价格
分类
设计
编程
写作
翻译
营销
电子产品
家居与园艺
服装
联系方式
请至少填写一种联系方式。
只有已登录的会员能看到你的联系方式。
登录后可查看联系方式。
HTMLCOIN 不代管付款，也不审核信息。请勿向陌生人预付款。
禁止发布违法物品、武器、毒品、成人内容或投资邀约。
这里还没有信息。
搜索
最多可发布 10 条信息。
信息在 60 天后自动关闭。
请填写标题和说明。
价格面议
订单和聊天
等待答复
进行中
已标记为做完
已完成
已取消
接受
拒绝
标记为做完
确认已完成
取消此订单
这里还没有内容。
此操作无法撤销。要继续吗?
请在收到工作成果或物品后再确认。
评价此会员
所有人都能看到您的评价。
星级
写一条简短评价
发送评价
此订单已关闭。
订购此服务
申请此工作
咨询购买
您的消息会开启聊天。对方会员可以接受或拒绝。
评价
还没有评价。
这些评价由会员撰写,HTMLCOIN 不作核实。
您不能订购自己发布的内容。
您在这里已有一个未结束的订单。
请写一条消息。
订单已变更,请重新打开。
订单已变更。
在 Telegram 上接收订单提醒
打开 Telegram
提醒只会告知有新动态,绝不显示消息内容。
订单提醒已开启。订单有变化或收到消息时我会通知您。发送 /alerts 可关闭。
订单提醒已关闭。
您的 HTMLCOIN 订单有新动态。
此链接已过期。请打开“订单和聊天”后重试。
订单提醒
加入本轮
您已加入本轮
10 人中已有 {0} 人
满 10 人时转盘转动,或在第二位玩家加入 10 分钟后转动。
第 {0} 轮
玩家
位置 {0}
最近的获胜者
还没有结束的轮次。
恭喜!
您赢了!
{0} 赢得了第 {1} 轮。
免费轮次仅供娱乐,不收参加费,也没有奖品。使用 HTMLCOIN 的轮次尚未开放。
加入后,所有人都能看到您的钱包地址。
核对结果
结果正确。
结果不一致,请告知客服。
如何选出获胜者
每轮开放前,我们会锁定一个秘密数字并显示其指纹。获胜者由该数字和玩家名单得出,因此您的浏览器之后可以核对结果。
转盘将在 {0} 后转动
您赢得了幸运转盘第 {0} 轮!
这是免费轮次,因此没有奖品。
下一轮
`;var rp="about tech paper com sup h1 sub cta1 cta2 st_sync st_pause st_live st_off blocks about_h about_p tech_h t1h t1 t2h t2 t3h t3 n1 n2 n3 plan_h p1 p2 p3 p4 wallet_h wallet_p paper_h paper_p com_h com_p who_h who_p foot".split(" "),xo={en:"English",tl:"Filipino",ur:"اردو",hi:"हिन्दी",ar:"العربية",fa:"فارسی",es:"Español",pt:"Português",fr:"Français",de:"Deutsch",nl:"Nederlands",ru:"Русский",tr:"Türkçe",id:"Bahasa Indonesia",vi:"Tiếng Việt",ko:"한국어",ja:"日本語",zh:"中文"},Hc=["ur","ar","fa"];var Lc={en:Ha,tl:pc,ur:gc,hi:mc,ar:bc,fa:yc,es:wc,pt:kc,fr:vc,de:xc,nl:Tc,ru:Ec,tr:Cc,id:Bc,vi:Ac,ko:Oc,ja:Ic,zh:Nc},To=e=>e.trimEnd().split(`
`),Mc=new Map(To(Ha).map((e,t)=>[e,t])),$t="en",Sc=To(Ha),Re=()=>$t;function Eo(e){$t=Lc[e]?e:"en",Sc=To(Lc[$t]),document.documentElement.lang=$t,document.documentElement.dir=Hc.includes($t)?"rtl":"ltr"}function Rc(){let e;try{e=localStorage.getItem("hcLang")}catch{}Eo(e)}var ee=(e,...t)=>{let a=Mc.get(e);return(a===void 0?e:Sc[a]).replace(/\{(\d)\}/g,(n,r)=>t[r])};var Qu=e=>Mc.has(e),Ot=e=>Qu(e)||$t==="en"?ee(e):ee("Something went wrong. Please try again.");var qe=e=>document.createTextNode(e),Fe=Math.PI*2,Co=["#ffd034","#3d6be0","#e8623d","#7b3f9e","#16a37a","#e34d88","#0793b8","#9ac43c","#f29a2e","#5b4fd6"],Wu=["#231a00","#fff","#fff","#fff","#fff","#fff","#fff","#1c2a00","#2a1600","#fff"],La=e=>e.slice(0,6)+"…"+e.slice(-4),Bo=()=>matchMedia("(prefers-reduced-motion:reduce)").matches,Ma=new Image;Ma.src="/logo.png";var vn=[];try{vn=JSON.parse(localStorage.getItem("hcSpin"))||[]}catch{}var e0=e=>{vn=[...vn,e].slice(-40);try{localStorage.setItem("hcSpin",JSON.stringify(vn))}catch{}},_c=async e=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(e)))].map(t=>t.toString(16).padStart(2,"0")).join(""),t0=async e=>await _c(e.seed)===e.lock&&Number(BigInt("0x"+await _c(e.seed+":"+e.players.join(",")))%BigInt(e.players.length))===e.win;function Ao(e){try{let t=window.AudioContext||window.webkitAudioContext,a=Ao.ac||(Ao.ac=new t);a.resume();let n=Math.floor(a.sampleRate*.06),r=a.createBuffer(1,n,a.sampleRate),c=r.getChannelData(0);for(let l=0;l<n;l++)c[l]=(Math.random()*2-1)*(1-l/n)**4;let o=a.createGain(),i=a.currentTime+.05;o.connect(a.destination),o.gain.setValueAtTime(1e-4,i),o.gain.exponentialRampToValueAtTime(.6,i+.4),o.gain.setValueAtTime(.6,i+e-1.2),o.gain.exponentialRampToValueAtTime(1e-4,i+e);for(let l=0;l<e*50;l++){let d=a.createBufferSource(),u=a.createBiquadFilter(),h=a.createGain();d.buffer=r,d.playbackRate.value=.8+Math.random()*.5,u.type="bandpass",u.frequency.value=900+Math.random()*1800,h.gain.value=.25+Math.random()*.5,d.connect(u),u.connect(h),h.connect(o),d.start(i+Math.random()*e)}}catch{}}function n0(){if(Bo())return;let e=document.createElement("canvas"),t=e.getContext("2d"),a=e.width=innerWidth,n=e.height=innerHeight,r=Array.from({length:260},(o,i)=>({x:a/2+(Math.random()-.5)*a*.3,y:n*.35,vx:(Math.random()-.5)*18,vy:-Math.random()*17-4,s:6+Math.random()*8,c:Co[i%10],r:Math.random()*6}));e.className="conf",document.body.append(e);let c=performance.now();(function o(i){t.clearRect(0,0,a,n);for(let l of r)l.vy+=.32,l.vx*=.995,l.x+=l.vx,l.y+=l.vy,l.r+=.18,t.save(),t.translate(l.x,l.y),t.rotate(l.r),t.fillStyle=l.c,t.fillRect(-l.s/2,-l.s/4,l.s,l.s/2),t.restore();i-c<5e3?requestAnimationFrame(o):e.remove()})(c)}function jc({h:e,show:t,errBox:a,busy:n,M:r}){let c=e("canvas",{width:720,height:720,role:"img","aria-label":ee("Lucky Spin")}),o=c.getContext("2d"),i=e("div"),l=e("div"),d=e("div"),u=a(),h=e("button",{},"Join this round"),s=null,f=null,E=0,w="idle",T=0,N=performance.now(),R="",G=r.address,ne=U=>U===G();function Q(U=-1){let q=f?f.players:[],X=w==="idle"?10:q.length,Z=Fe/X;o.clearRect(0,0,720,720);let ce=o.createRadialGradient(360,360,330,360,360,358);ce.addColorStop(0,"#1b2352"),ce.addColorStop(.5,"#4a63d8"),ce.addColorStop(1,"#1b2352"),o.beginPath(),o.arc(360,360,356,0,Fe),o.fillStyle=ce,o.fill();for(let ie=0;ie<X;ie++){let I=E+ie*Z-Math.PI/2,m=q[ie];o.beginPath(),o.moveTo(360,360),o.arc(360,360,338,I,I+Z),o.closePath(),o.fillStyle="#fff",o.fill(),o.fillStyle=Co[ie%10],o.globalAlpha=m?1:.3,o.fill(),o.globalAlpha=1,o.strokeStyle="#fff",o.lineWidth=3,o.stroke(),U===ie&&(o.globalAlpha=.3+.25*Math.sin(Date.now()/120),o.fillStyle="#fff",o.fill(),o.globalAlpha=1),o.save(),o.translate(360,360),o.rotate(I+Z/2),o.textAlign="right",o.textBaseline="middle",o.fillStyle=m?Wu[ie%10]:"#232a52",o.font="700 27px system-ui,sans-serif",o.fillText(m?ne(m)?"★ "+ee("You"):La(m):ee("Spot {0}",ie+1),320,0,220),o.restore()}for(let ie=0;ie<24;ie++){let I=ie*Fe/24;o.beginPath(),o.arc(360+Math.cos(I)*347,360+Math.sin(I)*347,5,0,Fe),o.fillStyle=(ie+Math.floor(Date.now()/350))%2?"#fff":"#ffd034",o.fill()}o.beginPath(),o.arc(360,360,82,0,Fe),o.fillStyle="#fff",o.fill(),o.lineWidth=7,o.strokeStyle="#ffd034",o.stroke(),Ma.complete&&Ma.naturalWidth&&o.drawImage(Ma,304,304,112,112)}(function U(J){if(!c.isConnected&&s)return;let te=Math.min(.05,(J-N)/1e3);N=J,w==="idle"&&(Bo()||(E-=.06*te),Q(),le()),requestAnimationFrame(U)})(N);function le(){let U=document.getElementById("sc");if(!U||!s)return;let J=s.round.ends?Math.max(0,s.round.ends-Math.floor(Date.now()/1e3+T)):0,te=s.round.ends?ee("The wheel turns in {0}",Math.floor(J/60)+":"+String(J%60).padStart(2,"0")):"";U.textContent!==te&&(U.textContent=te)}function A(U){w="stop",f=U,e0(U.id);let J=Fe/U.players.length,te=E,q=-(U.win+.5)*J,X=((te-q)%Fe+Fe)%Fe+Fe*7,Z=Bo()?60:7e3,ce=performance.now();k(ee("Spinning…")),(function ie(I){if(!c.isConnected)return;let m=Math.min(1,Math.max(0,I-ce)/Z);if(E=te-X*(1-(1-m)**4),Q(),m<1)return requestAnimationFrame(ie);_(U);let g=Date.now()+6e3;(function y(){c.isConnected&&(Q(U.win),Date.now()<g?requestAnimationFrame(y):(w="idle",R="",O()))})()})(ce)}function _(U){let J=U.players[U.win],te=ne(J),q=e("button",{},"Next round"),X=e("div",{class:"win",role:"dialog","aria-modal":"true","aria-label":ee("Congratulations!")},e("div",{class:"c"},e("div",{class:"cup"},qe("🏆")),e("h2",{},te?"You won!":"Congratulations!"),e("p",{},qe(ee("{0} won round {1}.",La(J),U.id))),e("div",{class:"addr"},qe(J)),e("p",{class:"m"},"This was a free round, so there is no prize."),e("div",{class:"row"},q))),Z=()=>{X.remove(),removeEventListener("hashchange",Z)};q.onclick=Z,X.onclick=ce=>{ce.target===X&&Z()},X.onkeydown=ce=>{ce.key==="Escape"&&Z()},addEventListener("hashchange",Z),document.body.append(X),q.focus(),k(ee("{0} won round {1}.",La(J),U.id)),n0(),Ao(te?6:4)}let k=U=>i.replaceChildren(e("b",{class:"t"},qe(U)));function O(){if(!s||w!=="idle")return;f=s.round;let U=s.round.players,J=JSON.stringify([s.round,s.past.map(q=>q.id),G()]);if(J===R)return;R=J;let te=U.some(ne);i.replaceChildren(e("b",{class:"t"},qe(ee("Round {0}",s.round.id))),e("div",{class:"m"},qe(ee("{0} of 10 players",U.length))),e("b",{id:"sc",class:"pr"})),le(),h.disabled=te,h.textContent=ee(te?"You are in this round":"Join this round"),l.replaceChildren(...U.map((q,X)=>{let Z=e("i",{class:"dot"});return Z.style.background=Co[X],e("div",{class:"tok"},e("span",{},Z,qe(ne(q)?q+" ("+ee("You")+")":q)))})),U.length||l.replaceChildren(e("p",{class:"m"},qe(ee("{0} of 10 players",0)))),d.replaceChildren(...s.past.length?s.past.map(q=>{let X=e("span",{class:"m",role:"status"}),Z=e("button",{class:"b sm"},"Check the result");return Z.onclick=async()=>{X.textContent=ee(await t0(q)?"The result is correct.":"The result does not match. Please tell support.")},e("div",{class:"tok"},e("span",{},e("b",{},qe("🏆 "+La(q.players[q.win]))),e("br"),e("span",{class:"m"},qe(ee("Round {0}",q.id)+", "+ee("{0} of 10 players",q.players.length))),e("br"),X),Z)}):[e("p",{class:"m"},"No rounds have finished yet.")])}function S(U){let J=!s;s=U,T=U.now-Date.now()/1e3;let te=U.past.find(q=>U.now-q.drawn<(J?60:600)&&!vn.includes(q.id));te&&w==="idle"?A(te):O()}let F=async()=>{try{let U=await fetch("/api/m/spin");if(!U.ok)throw 0;S(await U.json())}catch{s||k(ee("Something went wrong. Please try again."))}};h.onclick=()=>{if(!r.ready())return r.signInThen("spin");n(h,u,async()=>{try{S(await r.call("spin-join",{}))}finally{R=""}}).then(()=>{R="",O()})},t(e("h2",{},"Lucky Spin"),e("div",{class:"c mid"},e("div",{class:"wheel2"},c),i,u,e("div",{class:"row mid2"},h),e("p",{class:"m"},"Everyone can see your wallet address when you join.")),e("p",{class:"m"},"The wheel turns when 10 players join, or 10 minutes after the second player."),e("p",{class:"m"},"Free rounds for fun. There is no entry fee and no prize. Rounds with HTMLCOIN are not open."),e("h2",{},"Players"),e("div",{class:"c"},l),e("h2",{},"Recent winners"),e("div",{class:"c"},d),e("h2",{},"How the winner is chosen"),e("div",{class:"c"},e("p",{},"Before a round opens we lock a secret number and show its fingerprint. The winner comes from that number and the list of players, so your browser can check the result afterwards."))),F();let W=setInterval(()=>{if(!c.isConnected)return clearInterval(W);document.hidden||F()},3e3)}var Dc="http://www.w3.org/2000/svg";function zc(e){for(let t of e.querySelectorAll("input[type=password]")){let a=document.createElement("div"),n=document.createElement("button"),r=document.createElementNS(Dc,"svg"),c=(l,d)=>{let u=document.createElementNS(Dc,l);for(let h in d)u.setAttribute(h,d[h]);return r.append(u),u};r.setAttribute("viewBox","0 0 24 24"),r.setAttribute("aria-hidden","true"),c("path",{d:"M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"}),c("circle",{cx:12,cy:12,r:3});let o=c("path",{d:"M4 20 20 4"}),i=()=>{let l=t.type==="text";n.setAttribute("aria-label",ee(l?"Hide":"Show")),n.setAttribute("aria-pressed",l),o.setAttribute("visibility",l?"visible":"hidden")};a.className="eye",n.type="button",n.append(r),t.setAttribute("autocapitalize","none"),t.setAttribute("spellcheck","false"),t.replaceWith(a),a.append(t,n),i(),n.onclick=()=>{t.type=t.type==="text"?"password":"text",i(),t.focus()}}}var En=e=>document.createTextNode(e),xn="hcTickets",Oo="hcNewsSeen",Io=(e,t)=>{try{return JSON.parse(localStorage.getItem(e))??t}catch{return t}},Tn=(e,t)=>{try{localStorage.setItem(e,JSON.stringify(t))}catch{}},Zt=async(e,t,a={})=>{let n=await fetch("/api/desk/"+e,t?{method:"POST",headers:{"Content-Type":"application/json",...a},body:JSON.stringify(t)}:{headers:a}),r=await n.json();if(!n.ok){let c=new Error(r.error||"Something went wrong");throw c.status=n.status,c}return r},Cn=e=>new Date(e*1e3).toLocaleString(Re()==="en"?"en-GB":Re(),{calendar:"gregory",day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"});function No(e){let t=e.toLowerCase().split(/[^a-z]+/).filter(Boolean);for(let a of[12,15,18,21,24])for(let n=0;n+a<=t.length;n++)if(Na(t.slice(n,n+a).join(" ")))return!0;return e.split(/[^A-Za-z0-9]+/).some(a=>{if(/^(0x)?[0-9a-f]{64}$/i.test(a)||a.length<50||a.length>53)return!1;try{return At(a),!0}catch{return!1}})}function Pc({h:e,show:t,errBox:a,busy:n}){let r=[],c={},o=()=>Io(xn,[]),i=w=>w.messages.filter(T=>T.team).length,l=()=>({news:r.filter(w=>w.id>Io(Oo,0)).length,support:o().filter(w=>c[w.code]&&i(c[w.code])>(w.seen||0)).length});function d(){let w=l();for(let T of["news","support"]){let N=document.getElementById("b-"+T);N.textContent=w[T]||"",N.hidden=!w[T],w[T]&&N.setAttribute("aria-label",w[T]+" new")}document.title=(w.news+w.support?"("+(w.news+w.support)+") ":"")+"HTMLCOIN Hub"}async function u(){try{r=(await Zt("news")).news}catch{}for(let w of o().slice(0,10))try{c[w.code]=await Zt("ticket",null,{"X-Ticket":w.code})}catch(T){T.status===404&&(c[w.code]=null)}d()}let h=w=>{if(No(w))throw new Error("Your message contains a wallet phrase or private key. Remove it. Support never needs it.")};function s(){let w=Io(Oo,0),T=e("div",{},e("p",{},"Loading…"));t(e("h2",{},"News from the team"),T),u().then(()=>{T.replaceChildren(...r.length?r.map(N=>e("article",{class:"c"},N.id>w&&e("span",{class:"tag new"},"NEW"),e("b",{class:"t"},En(N.title)),e("div",{class:"m"},Cn(N.at)),e("p",{class:"txt"},En(N.body)))):[e("div",{class:"c"},e("p",{},"No news yet. Updates about the restart will appear here."))]),r.length&&Tn(Oo,r[0].id),d()})}function f(){let w=e("select",{id:"tp"},["Wallet","Node and mining","Tokens","Other"].map(k=>e("option",{value:k},k))),T=e("input",{id:"sj",maxlength:120}),N=e("textarea",{id:"ms",maxlength:4e3}),R=a(),G=e("button",{},"Send ticket");G.onclick=()=>n(G,R,async()=>{if(!T.value.trim()||!N.value.trim())throw new Error("Write a subject and a message.");h(T.value+" "+N.value);let k=await Zt("open",{topic:w.value,subject:T.value,text:N.value});Tn(xn,[{code:k.code,subject:T.value.trim(),seen:0},...o()]),E(k.code,!0)});let ne=e("div"),Q=e("input",{id:"tc",autocomplete:"off",spellcheck:"false",autocapitalize:"characters"}),le=a(),A=e("button",{class:"b"},"Open ticket");A.onclick=()=>n(A,le,async()=>{let k=Q.value.toUpperCase().replace(/[^A-Z2-7]/g,""),O=await Zt("ticket",null,{"X-Ticket":k});o().some(S=>S.code===k)||Tn(xn,[{code:k,subject:O.subject,seen:0},...o()]),E(k)});let _=()=>ne.replaceChildren(...o().length?[e("h2",{},"Your tickets"),...o().map(k=>{let O=c[k.code],S=O&&i(O)>(k.seen||0);return e("button",{class:"b pick",onclick:()=>E(k.code)},e("b",{},En(k.subject)),e("span",{},O===null?"Removed by the team":O?S?"New reply":O.open?O.waiting?"Waiting for the team":"Answered":"Closed":""))})]:[]);_(),u().then(_),t(ne,e("h2",{},"Ask the team"),e("div",{class:"c"},e("p",{},e("b",{},"Never send your 12 words, private key or password.")," ","The team will never ask for them."),e("label",{for:"tp"},"Topic"),w,e("label",{for:"sj"},"Subject"),T,e("label",{for:"ms"},"Message"),N,R,e("div",{class:"row"},G)),e("h2",{},"Open a ticket from another device"),e("div",{class:"c"},e("label",{for:"tc"},"Ticket code"),Q,le,e("div",{class:"row"},A)))}async function E(w,T){let N=a(),R;try{R=await Zt("ticket",null,{"X-Ticket":w})}catch(Q){return N.textContent=Ot(Q.message),t(e("h2",{},"Support"),e("div",{class:"c"},N,e("div",{class:"row"},e("button",{class:"b",onclick:f},"Back"),e("button",{class:"b",onclick:()=>{Tn(xn,o().filter(le=>le.code!==w)),f()}},"Forget on this device"))))}c[w]=R,Tn(xn,o().map(Q=>Q.code===w?{...Q,seen:i(R)}:Q)),d();let G=e("textarea",{id:"rp",maxlength:4e3}),ne=e("button",{},"Send reply");ne.onclick=()=>n(ne,N,async()=>{if(!G.value.trim())throw new Error("Write a message.");h(G.value),await Zt("reply",{text:G.value},{"X-Ticket":w}),E(w)}),t(e("h2",{},En(R.subject)),T&&e("div",{class:"c warn"},e("b",{},"Ticket sent"),e("p",{},"It is saved on this device. To read the answer on another device, keep this code. Anyone with the code can read the ticket.")),e("div",{class:"c"},e("div",{class:"m"},[ee("Ticket {0}",R.id),ee(R.topic),ee(R.open?R.waiting?"Waiting for the team":"Answered":"Closed")].join(" · ")),e("div",{class:"addr"},w.match(/.{1,5}/g).join(" "))),a0(e,R),e("div",{class:"c"},e("label",{for:"rp"},"Your reply"),G,N,e("div",{class:"row"},ne,e("button",{class:"b",onclick:f},"Back"))))}return{news:s,support:f,poll:u}}var a0=(e,t)=>e("div",{class:"thread"},t.messages.map(a=>e("div",{class:"msg"+(a.team?" team":"")},e("b",{},ee(a.team?"HTMLCOIN team":"Visitor")),e("span",{class:"m"},Cn(a.at)),e("p",{class:"txt"},En(a.body)))));function Kc(e,t){let a=e(0,"M");a.addData(t),a.make();let n=a.getModuleCount(),r=8,c=4,o=document.createElement("canvas");o.className="qr",o.setAttribute("role","img"),o.setAttribute("aria-label","QR code"),o.width=o.height=(n+c*2)*r;let i=o.getContext("2d");i.fillStyle="#fff",i.fillRect(0,0,o.width,o.height),i.fillStyle="#000";for(let l=0;l<n;l++)for(let d=0;d<n;d++)a.isDark(l,d)&&i.fillRect((d+c)*r,(l+c)*r,r,r);return o}var Ho={telegram:"Telegram",x:"X",facebook:"Facebook",instagram:"Instagram",linkedin:"LinkedIn",youtube:"YouTube"};var de=e=>document.createTextNode(e),Sa="hcMember",r0=new TextEncoder,De=()=>{try{return JSON.parse(localStorage.getItem(Sa))}catch{return null}},qc=e=>{let t=r0.encode(e);return t.length<253?[t.length,...t]:[253,t.length&255,t.length>>8,...t]};function o0(e,t){let{priv:a}=e.type==="wif"?At(e.wif):bn(e.words,e.pass,e.index),n=ct(ct(new Uint8Array([...qc(`HTMLCOIN Signed Message:
`),...qc(t)]))),r=Ia.sign(n,a,{prehash:!1,format:"recovered"}),c=e.type!=="wif"||At(e.wif).compressed;return r[0]+=27+(c?4:0),btoa(String.fromCharCode(...r))}var Fc=e=>e?new Date(e+"T00:00:00Z").toLocaleDateString(Re()==="en"?"en-GB":Re(),{calendar:"gregory",timeZone:"UTC",day:"numeric",month:"short",year:"numeric"}):"",i0=["Dog","Cat","Bird","Rabbit","Horse","Other"];function Uc({h:e,show:t,errBox:a,busy:n,load:r,qr:c}){let o=null,i=async(p,b)=>{let x=De(),C=await fetch("/api/m/"+p,{headers:{"X-Member":x?x.key:"",...b?{"Content-Type":"application/json"}:{}},...b?{method:"POST",body:JSON.stringify(b)}:{}}),M=await C.json();if(C.ok)return M;throw C.status===401&&x&&(localStorage.removeItem(Sa),o&&o()),new Error(M.error||"Something went wrong. Please try again.")},l=(p,b,x,C={})=>{let{area:M,...z}=C,j=e(M?"textarea":"input",{id:p,...z});return j.value=x||"",[e("label",{for:p},b),j]},d=(p,b,x)=>{let C=e("input",{type:"checkbox",id:p});return C.checked=!!x,e("label",{class:"ck",for:p},C,e("span",{},b))},u=p=>document.getElementById(p).value.trim(),h=p=>document.getElementById(p).checked,s=p=>{if(No(Object.values(p).filter(b=>typeof b=="string"&&b.length<2e3).join(` 
 `)))throw new Error("Your message contains a wallet phrase or private key. Remove it. Support never needs it.");return p};function f(p){o=()=>f(p);let b=r(),x=e("h2",{},"Sign in with your wallet");if(!b)return t(x,e("div",{class:"c"},e("p",{},"Create or open a wallet first."),e("div",{class:"row"},e("button",{onclick:()=>{location.hash="wallet"}},"Wallet"))));let C=e("input",{id:"pw",type:"password",autocomplete:"current-password"}),M=a(),z=e("button",{},"Sign in");z.onclick=()=>n(z,M,async()=>{let j=await yn(b.box,C.value),{code:D}=await i("code"),P=`HTMLCOIN sign-in
Site: ${location.host}
Address: ${b.address}
Code: ${D}
This does not move any coins.`;localStorage.setItem(Sa,JSON.stringify(await i("login",{address:b.address,code:D,signature:o0(j,P)}))),p()}),t(x,e("div",{class:"c"},e("p",{},"Your wallet signs a short message to prove the address is yours. No coins move and no fee is paid."),e("div",{class:"addr"},de(b.address)),e("label",{for:"pw"},"Password"),C,M,e("div",{class:"row"},z)))}let E=p=>{let b=De(),x=r();return b&&(!x||x.address===b.address)?(o=()=>f(p),!0):(f(p),!1)},w=p=>e("div",{class:"row"},e("button",{class:"b",onclick:async()=>{await i("logout",{}).catch(()=>{}),localStorage.removeItem(Sa),p()}},"Sign out"));function T(p){let b,x=e("img",{class:"ph",alt:""}),C=e("input",{type:"file",id:"photo",accept:"image/jpeg,image/png,image/webp"}),M=a(),z=e("button",{class:"b",onclick:()=>{b=null,C.value="",j("")}},"Remove photo"),j=D=>{x.hidden=z.hidden=!D,D&&(x.src=D)};return C.onchange=async()=>{M.textContent="";let D=C.files[0];if(D)try{let P=await createImageBitmap(D),K=Math.min(1,700/Math.max(P.width,P.height)),$=e("canvas",{width:Math.max(1,Math.round(P.width*K)),height:Math.max(1,Math.round(P.height*K))}),H=$.getContext("2d");H.fillStyle="#fff",H.fillRect(0,0,$.width,$.height),H.drawImage(P,0,0,$.width,$.height);let V=.86,Y;do Y=$.toDataURL("image/jpeg",V),V-=.15;while(Y.length>38e4&&V>.2);b=Y.split(",")[1],j(Y)}catch{C.value="",M.textContent=ee("This photo cannot be used. Choose a JPG or PNG picture.")}},j(p),{el:[e("label",{for:"photo"},"Photo"),x,C,M,z],get:()=>b===void 0?{}:{photo:b}}}let N=p=>{let b=e("button",{class:"b"},"Copy link");return b.onclick=async()=>{try{await navigator.clipboard.writeText(p),b.textContent=ee("Copied")}catch{b.textContent=ee("Select and copy it by hand")}setTimeout(()=>{b.textContent=ee("Copy link")},1800)},b},R=p=>e("div",{class:"c"},c(p),e("div",{class:"addr"},de(p)),e("div",{class:"row"},e("a",{class:"btn",href:p},"View page"),N(p))),G=p=>t(e("div",{class:"c"},e("p",{class:"err",role:"alert"},Ot(p.message))));async function ne(p){if(!E(ne))return;t(e("h2",{},"Digital card"),e("p",{},"Loading…"));let b;try{b=(await i("card")).card}catch(K){return De()?G(K):null}let x=b||{},C=T(x.photo),M=a(),z=e("button",{},"Save"),j=K=>(K||"").replace(/^https:\/\/(www\.)?/,""),D=e("div",{class:"cols"},[0,1,2,3,4,5].map(K=>{let $=e("input",{type:"radio",name:"col",value:K,"aria-label":ee("Colour")+" "+(K+1)});return $.checked=K===(x.color||0),e("label",{class:"th"+K},$)}));z.onclick=()=>n(z,M,async()=>{let K={slug:u("slug").toLowerCase(),color:D.querySelector("input:checked").value,showAddress:h("sa")};for(let $ of["name","role","company","bio","phone","email","web","city",...Object.keys(Ho)])K[$]=u("f-"+$);if(!K.name)throw new Error("Write a name.");await i("card",{...s(K),...C.get()}),ne(!0)});let P=(K,$,H)=>l("f-"+K,$,x[K],H);t(e("h2",{},"Digital card"),p&&e("div",{class:"c warn",role:"status"},e("b",{},"Saved")),b&&R(location.origin+"/c/"+b.slug),e("div",{class:"c"},e("p",{class:"m"},"Anyone with the link can see this page. Add only what you want to share."),C.el,P("name","Name",{maxlength:80}),P("role","Job or title",{maxlength:80}),P("company","Company",{maxlength:80}),P("bio","About",{area:!0,maxlength:600}),P("phone","Phone",{type:"tel",maxlength:30}),P("email","Email",{type:"email",maxlength:120}),P("web","Website",{maxlength:200}),P("city","City",{maxlength:60}),Object.entries(Ho).map(([K,$])=>l("f-"+K,de($),j(x[K]),{maxlength:200,autocapitalize:"none"})),l("slug","Card link",x.slug,{maxlength:40,autocapitalize:"none",spellcheck:"false"}),e("p",{class:"m"},"Use 3 to 40 small letters, numbers or dashes."),e("p",{class:"lb"},"Colour"),D,d("sa","Show my HTMLCOIN address",x.address),M,e("div",{class:"row"},z,b&&e("button",{class:"b",onclick:()=>{confirm(ee("Delete this for good?"))&&n(z,M,async()=>{await i("card",{remove:1}),ne()})}},"Delete"))),w(ne))}async function Q(){let p=e("div");fetch("/api/m/lost").then(z=>z.json()).then(z=>p.replaceChildren(...z.pets.length?z.pets.map(j=>e("a",{class:"c petrow",href:"/p/"+j.tag},j.photo&&e("img",{src:j.photo,alt:"",loading:"lazy"}),e("span",{},e("b",{},de(j.name)),e("span",{class:"m"},de([ee(j.kind),j.breed,j.city].filter(Boolean).join(", ")))))):[e("div",{class:"c"},"No pets are marked as lost.")])).catch(()=>{});let b=De(),x=r(),C=[e("h2",{},"Lost pets"),p];if(o=()=>Q(),!b||x&&x.address!==b.address)return t(e("h2",{},"Pets"),e("div",{class:"c"},e("p",{},"Keep health records and make a page that helps if a pet gets lost."),e("div",{class:"row"},e("button",{onclick:()=>f(Q)},"Sign in with your wallet"))),C);let M;try{M=(await i("pets")).pets}catch(z){return De()?G(z):null}t(e("h2",{},"Pets"),M.map(z=>e("button",{class:"b pick petrow",onclick:()=>A(z)},z.photo&&e("img",{src:z.photo,alt:""}),e("span",{},e("b",{},de(z.name)),e("span",{},de([ee(z.kind),z.breed,z.lost?ee("LOST"):""].filter(Boolean).join(", ")))))),e("div",{class:"row"},M.length<5&&e("button",{onclick:()=>A(null)},"Add a pet")),w(Q),C)}let le=async p=>{let b=(await i("pets")).pets.find(x=>x.id===p);b?A(b):Q()};function A(p){let b=p||{kind:"Dog"},x=T(b.photo),C=a(),M=e("button",{},"Save"),z=e("select",{id:"pk"},i0.map(H=>e("option",{value:H},H)));z.value=b.kind,M.onclick=()=>n(M,C,async()=>{let H={kind:z.value,showPhone:h("sp"),lost:h("lo")};for(let V of["name","breed","born","city","phone","bio"])H[V]=u("p-"+V);if(!H.name)throw new Error("Write a name.");await i("pet",{...s(H),...x.get(),...p?{id:p.id}:{}}),p?await le(p.id):Q()});let j=(H,V,Y)=>l("p-"+H,V,b[H],Y),D=e("div",{class:"c"},e("p",{class:"m"},"Anyone with the link can see this page. Add only what you want to share."),x.el,j("name","Name",{maxlength:60}),e("label",{for:"pk"},"Animal"),z,j("breed","Breed",{maxlength:60}),j("born","Date of birth",{type:"date"}),j("city","City",{maxlength:60}),j("bio","About",{area:!0,maxlength:600}),j("phone","Phone",{type:"tel",maxlength:30}),d("sp","Show my phone number on the pet's page",b.showPhone),d("lo","This pet is lost",b.lost),C,e("div",{class:"row"},M,e("button",{class:"b",onclick:Q},"Back"),p&&e("button",{class:"b",onclick:()=>{confirm(ee("Delete this for good?"))&&n(M,C,async()=>{await i("pet",{id:p.id,remove:1}),Q()})}},"Delete")));if(!p)return t(e("h2",{},"Add a pet"),D);let P=a(),K=e("button",{},"Add"),$=e("select",{id:"rk"},["Vaccination","Vet visit","Medicine","Other"].map(H=>e("option",{value:H},H)));K.onclick=()=>n(K,P,async()=>{await i("record",s({pet:p.id,kind:$.value,title:u("rt"),date:u("rd"),due:u("ru")})),await le(p.id)}),t(e("h2",{},de(p.name)),R(location.origin+"/p/"+p.tag),D,e("h2",{},"Health records"),e("div",{class:"c"},e("p",{class:"m"},"Only you can see these records."),p.records.map(H=>e("div",{class:"tok"},e("span",{},e("b",{},de(H.title)),e("br"),e("span",{class:"m"},de([ee(H.kind),Fc(H.date),H.due&&ee("Next date")+": "+Fc(H.due)].filter(Boolean).join(", ")))),e("button",{class:"b sm",onclick:()=>n(K,P,async()=>{await i("record",{pet:p.id,remove:H.id}),await le(p.id)})},"Delete"))),e("label",{for:"rk"},"Health records"),$,l("rt","Details","",{maxlength:120}),l("rd","Date","",{type:"date"}),l("ru","Next date","",{type:"date"}),P,e("div",{class:"row"},K)))}let _={service:["Services","I offer a service"],job:["Jobs","I need someone for a job"],sale:["For sale","I am selling something"]},k=["Design","Programming","Writing","Translation","Marketing","Electronics","Home and garden","Clothes","Other"],O=p=>[ee(_[p.type][0]),ee(p.cat),p.city].filter(Boolean).join(", ");async function S(){o=()=>S(),t(e("h2",{},"Services, jobs and items for sale"),e("p",{},"Loading…"));let p;try{p=(await(await fetch("/api/m/market")).json()).items}catch(j){return G(j)}let b="",x=e("div"),C=e("input",{id:"mq",type:"search",placeholder:ee("Search"),"aria-label":ee("Search")}),M=e("div",{class:"row"}),z=()=>{for(let P of M.children){let K=P.dataset.t===b;P.className=K?"sm":"b sm",P.setAttribute("aria-pressed",K)}let j=C.value.trim().toLowerCase(),D=p.filter(P=>(!b||P.type===b)&&(!j||(P.title+" "+P.about+" "+P.city+" "+ee(P.cat)).toLowerCase().includes(j)));x.replaceChildren(...D.length?D.map(P=>e("a",{class:"c petrow",href:"/l/"+P.tag},P.photo&&e("img",{src:P.photo,alt:"",loading:"lazy"}),e("span",{},e("b",{},de(P.title)),e("span",{class:"m"},de(O(P))),e("span",{class:"pr"},P.price?de(P.price):"Price to be agreed"),P.rating.n>0&&e("span",{class:"m"},de(te(P.rating)))))):[e("div",{class:"c"},"No listings here yet.")])};for(let[j,D]of[["","Market"],...Object.entries(_).map(([P,K])=>[P,K[0]])])M.append(e("button",{"data-t":j,onclick:()=>{b=j,z()}},D));C.oninput=z,t(e("h2",{},"Services, jobs and items for sale"),e("div",{class:"row"},e("button",{onclick:()=>ce()},"Orders and chats"),e("button",{class:"b",onclick:()=>F()},"My listings")),M,e("p",{},C),x,e("p",{class:"m"},"HTMLCOIN does not hold payments or check listings. Do not pay a stranger in advance.")),z()}async function F(){if(!E(F))return;let p;try{p=(await i("listings")).items}catch(b){return De()?G(b):null}t(e("h2",{},"My listings"),p.map(b=>e("button",{class:"b pick petrow",onclick:()=>W(b)},b.photo&&e("img",{src:b.photo,alt:""}),e("span",{},e("b",{},de(b.title)),e("span",{},de(b.until*1e3<Date.now()?ee("Closed"):O(b)))))),e("div",{class:"row"},p.length<10&&e("button",{onclick:()=>W(null)},"Add a listing"),e("button",{class:"b",onclick:S},"Back")),e("p",{class:"m"},"A listing closes by itself after 60 days."),w(S))}function W(p){let b=p||{type:"service",cat:"Design"},x=T(b.photo),C=a(),M=e("button",{},"Save"),z=(K,$,H)=>{let V=e("select",{id:K},$.map(([Y,ae])=>e("option",{value:Y},ae)));return V.value=H,V},j=z("lt",Object.entries(_).map(([K,$])=>[K,$[1]]),b.type),D=z("lc",k.map(K=>[K,K]),b.cat),P=(K,$,H)=>l("l-"+K,$,K==="telegram"?(b[K]||"").replace("https://t.me/","@"):b[K],H);M.onclick=()=>n(M,C,async()=>{let K={type:j.value,cat:D.value};for(let $ of["title","about","price","city","telegram","email","phone"])K[$]=u("l-"+$);if(!K.title||!K.about)throw new Error("Write a title and a description.");await i("listing",{...s(K),...x.get(),...p?{id:p.id}:{}}),F()}),t(e("h2",{},p?de(p.title):"Add a listing"),p&&R(location.origin+"/l/"+p.tag),e("div",{class:"c"},e("p",{class:"m"},"Do not list anything illegal, weapons, drugs, adult content or investment offers."),e("label",{for:"lt"},"Topic"),j,e("label",{for:"lc"},"Category"),D,P("title","Title",{maxlength:90}),P("about","Details",{area:!0,maxlength:1500}),P("price","Price",{maxlength:40}),P("city","City",{maxlength:60}),x.el,e("h3",{},"Contact"),e("p",{class:"m"},"Only signed-in members can see your contact details."),P("telegram",de("Telegram"),{maxlength:80,autocapitalize:"none"}),P("email","Email",{type:"email",maxlength:120}),P("phone","Phone",{type:"tel",maxlength:30}),C,e("div",{class:"row"},M,e("button",{class:"b",onclick:F},"Back"),p&&e("button",{class:"b",onclick:()=>{confirm(ee("Delete this for good?"))&&n(M,C,async()=>{await i("listing",{id:p.id,remove:1}),F()})}},"Delete"))))}let U={new:"Waiting for an answer",work:"In progress",fin:"Marked as finished",done:"Completed",off:"Cancelled"},J={accept:"Accept",decline:"Decline",finish:"Mark as finished",confirm:"Confirm it is complete",cancel:"Cancel this order"},te=p=>"★ "+p.s+" ("+p.n+")",q=null,X=()=>e("p",{class:"m"},"Never send your 12 words, private key or password.");async function Z(){let p=De(),b=document.getElementById("b-market"),x=0;if(p)try{let C=await fetch("/api/m/unread",{headers:{"X-Member":p.key}});C.ok&&(x=(await C.json()).n)}catch{}b.textContent=x||"",b.hidden=!x}async function ce(){if(!E(ce))return;let p;try{p=(await i("orders")).items}catch(b){return De()?G(b):null}Z(),t(e("h2",{},"Orders and chats"),p.length?p.map(b=>e("button",{class:"b pick",onclick:()=>I(b.id)},e("b",{},de(b.title)),e("span",{},de(b.peer+", "+ee(U[b.state]))),b.fresh>0&&e("span",{class:"tag new"},"NEW"))):e("div",{class:"c"},"Nothing here yet."),ie(),e("div",{class:"row"},e("button",{class:"b",onclick:S},"Back")),w(S))}function ie(){let p=a(),b=e("button",{class:"b"},"Get order alerts on Telegram"),x=e("div",{class:"row"},b);return b.onclick=()=>n(b,p,async()=>{let{url:C}=await i("watch-code",{});x.replaceChildren(e("a",{class:"btn",href:C,target:"_blank",rel:"noopener",onclick:M=>{In()&&(M.preventDefault(),Ye("web_app_open_tg_link",{path_full:C.slice(12)}))}},"Open Telegram"))}),e("div",{class:"c"},x,p,e("p",{class:"m"},"The alert only says that there is news. It never shows the message."))}async function I(p){try{m(await i("order",{id:p}))}catch(b){De()&&G(b)}}function m(p,b){clearInterval(q),Z();let x=a(),C=e("div",{class:"thread"}),M=e("textarea",{id:"om",maxlength:2e3}),z=e("button",{},"Send"),j=p.state==="done"||p.state==="off",D=-1,P=Y=>{Y.messages.length!==D&&(D=Y.messages.length,C.replaceChildren(...Y.messages.map(ae=>ae.ev?e("p",{class:"m mid"},de((ae.me?ee("You"):Y.peer)+": "+ee(U[ae.ev])+", "+Cn(ae.at))):e("div",{class:"msg"+(ae.me?" team":"")},e("b",{},ae.me?"You":de(Y.peer)),e("span",{class:"m"},de(Cn(ae.at))),e("p",{class:"txt"},de(ae.body))))))};z.onclick=()=>n(z,x,async()=>{if(!M.value.trim())throw new Error("Write a message.");s({text:M.value});let Y=await i("order-say",{id:p.id,text:M.value});M.value="",P(Y)});let K=Y=>{let ae=e("button",{class:Y==="decline"||Y==="cancel"?"b":""},J[Y]);return ae.onclick=()=>{Y!=="accept"&&!confirm(ee("This cannot be undone. Continue?"))||n(ae,x,async()=>{let se;try{se=await i("order-do",{id:p.id,act:Y,from:p.state})}catch(be){if(!/^The order has changed/.test(be.message))throw be;return se=await i("order",{id:p.id}),m(se,"The order has changed.")}m(se)})},ae},$=e("select",{id:"st"},[5,4,3,2,1].map(Y=>e("option",{value:Y},de("★".repeat(Y)+"☆".repeat(5-Y))))),H=e("input",{id:"rt",maxlength:300}),V=e("button",{},"Send review");V.onclick=()=>n(V,x,async()=>{s({text:H.value}),m(await i("order-rate",{id:p.id,stars:+$.value,text:H.value}))}),t(e("h2",{},de(p.title)),e("div",{class:"c"},e("span",{class:"tag"},U[p.state]),e("b",{class:"t"},de(p.peer)),p.rating.n>0&&e("p",{class:"m"},de(te(p.rating))),p.can.includes("confirm")&&e("p",{class:"m"},"Confirm only after you have received the work or the item."),e("div",{class:"row"},p.can.filter(Y=>J[Y]).map(K)),b&&e("p",{class:"err",role:"alert"},b),x),C,p.can.includes("rate")&&e("div",{class:"c"},e("h3",{},"Rate this member"),e("p",{class:"m"},"Everyone can read your review."),e("label",{for:"st"},"Stars"),$,e("label",{for:"rt"},"Write a short review"),H,e("div",{class:"row"},V)),j?e("p",{class:"m"},"This order is closed."):e("div",{class:"c"},e("label",{for:"om"},"Message"),M,X(),e("div",{class:"row"},z)),e("div",{class:"row"},e("button",{class:"b",onclick:ce},"Back")),e("p",{class:"m"},"HTMLCOIN does not hold payments or check listings. Do not pay a stranger in advance.")),P(p),q=setInterval(async()=>{if(!C.isConnected)return clearInterval(q);if(!document.hidden)try{let Y=await i("order",{id:p.id});if(!C.isConnected)return;Y.state!==p.state&&!M.value&&!H.value?m(Y):P(Y)}catch{}},8e3)}let g={service:"Order this service",job:"Apply for this job",sale:"Ask to buy"};function y(){let p=null;try{p=JSON.parse(sessionStorage.getItem("hcOrder"))}catch{}if(!p||!g[p.type])return S();if(!E(y))return;let b=e("textarea",{id:"om",maxlength:2e3}),x=a(),C=e("button",{},"Send");C.onclick=()=>n(C,x,async()=>{if(!b.value.trim())throw new Error("Write a message.");s({text:b.value});let M=await i("order-new",{tag:p.tag,text:b.value});try{sessionStorage.removeItem("hcOrder")}catch{}m(M)}),t(e("h2",{},g[p.type]),e("div",{class:"c"},e("b",{class:"t"},de(p.title)),e("p",{class:"m"},"Your message opens a chat. The other member can accept or decline."),e("label",{for:"om"},"Message"),b,X(),x,e("div",{class:"row"},C,e("button",{class:"b",onclick:S},"Back"))))}function B(){let p=()=>{let b=null;try{b=sessionStorage.getItem("hcBack"),sessionStorage.removeItem("hcBack")}catch{}location.href=/^\/l\/[0-9a-f]{10}$/.test(b||"")?b:"/app#market"};E(p)&&p()}return{card:ne,pets:Q,market:S,signin:B,orders:ce,ask:y,unread:Z,call:i,address:()=>{let p=De();return p?p.address:""},ready:()=>{let p=De(),b=r();return!!p&&(!b||b.address===p.address)},signInThen:p=>f(()=>{location.hash="#"+p,dispatchEvent(new Event("hashchange"))})}}var _a=null;try{let e=new URL(location.href),t=e.searchParams.get("link");t&&(sessionStorage.setItem("hcLink",t),e.searchParams.delete("link"),history.replaceState(null,"",e)),_a=t||sessionStorage.getItem("hcLink")}catch{}var s0=()=>{_a=null;try{sessionStorage.removeItem("hcLink")}catch{}},So="htmlcoinWallet1",Vc=document.getElementById("main"),v=(e,t,...a)=>{let n=document.createElement(e);for(let[r,c]of Object.entries(t||{}))r.startsWith("on")?n.addEventListener(r.slice(2),c):r==="class"?n.className=c:c===!0?n.setAttribute(r,""):c!==!1&&c!=null&&n.setAttribute(r,c);return n.append(...a.flat(9).filter(r=>r!=null&&r!==!1).map(r=>typeof r=="string"?ee(r):r)),n},Ue=e=>document.createTextNode(e),Ee=(...e)=>{Vc.replaceChildren(...e.flat(9).filter(Boolean)),zc(Vc)},Lo=e=>Number(e).toLocaleString("en-US"),Mo=e=>new Date(e*1e3).toLocaleDateString(Re()==="en"?"en-GB":Re(),{calendar:"gregory",day:"numeric",month:"long",year:"numeric"}),Ro=()=>{try{let e=JSON.parse(localStorage.getItem(So));return e&&e.address&&e.box?e:null}catch{return null}},Bn=async e=>{let t=await fetch(e),a=await t.json();if(!t.ok)throw new Error(a.error||"Something went wrong");return a},An=null,Ra="home",Nt=null,Ve=async(e,t,a)=>{t.textContent="",e.disabled=!0;try{await a()}catch(n){t.textContent=Ot(n.message)}e.disabled=!1},Ge=()=>v("p",{class:"err",role:"alert"}),Gc={syncing:["Copying the chain","SYNCING"],paused:["Chain is paused","PAUSED"],live:["Chain is running","LIVE"],offline:["Node is offline","OFFLINE"]};function $c(){let e=An;if(!e)return v("div",{class:"c"},"Loading…");let[t,a]=Gc[e.state]||Gc.offline,n=e.height?Math.min(100,e.height/e.target*100):0,r=v("i");return r.style.width=n+"%",v("div",{class:"c"},v("span",{class:"tag"+(e.state==="live"?" live":"")},a),v("b",{class:"t"},t),e.height?[v("div",{class:"big"},Lo(e.height)),v("div",{class:"m"},ee("of {0} blocks",Lo(e.target))),v("div",{class:"bar",role:"img","aria-label":n.toFixed(1)+" percent copied"},r),v("div",{class:"m"},ee("{0}% copied. Latest block here: {1}. Connected nodes: {2}.",n.toFixed(1),Mo(e.tipTime),e.peers))]:v("p",{class:"m"},"We cannot reach the node right now."),e.state==="paused"&&v("p",{class:"m"},"No new blocks are arriving, so payments cannot be confirmed yet."))}function c0(){let e=v("input",{id:"look",autocomplete:"off",spellcheck:"false",placeholder:"H…"}),t=Ge(),a=v("div"),n=v("button",{},"Check balance");n.onclick=()=>Ve(n,t,async()=>{a.replaceChildren();let r=e.value.trim();if(!vo(r))throw new Error("This is not an HTMLCOIN address.");a.replaceChildren(await Zc(r))}),Ee(v("h2",{},"Network"),v("div",{id:"net"},$c()),v("h2",{},"Start here"),v("div",{class:"grid"},Jt("#wallet","Wallet",Ro()?"Open your wallet and see your assets.":"Create a wallet, or open your old one with its 12 words.","TEST","new"),Jt("#tokens","HRC20 tokens","SVM, CDEX","HRC20","new"),Jt("#market","Market","Services, jobs and items for sale","NEW","new"),Jt("#card","Digital card","Share your contact details with one link or QR code.","NEW","new"),Jt("#pets","Pets","Keep health records and make a page that helps if a pet gets lost.","NEW","new"),Jt("#spin","Lucky Spin","Try the wheel for free. No coins are used.","DEMO","new")),v("h2",{},"Check any address"),v("div",{class:"c"},v("label",{for:"look"},"HTMLCOIN address"),e,v("div",{class:"row"},n),t,a))}var Jt=(e,t,a,n,r)=>v("a",{class:"c",href:e},v("span",{class:"tag "+r},n),v("b",{class:"t"},t),v("div",{class:"m"},a)),ja=e=>e.state==="syncing"?ee("Not final. Our node has copied blocks up to {0}, so newer coins are not counted yet.",e.tipTime?Mo(e.tipTime):"…"):e.state==="paused"?ee("Balance on {0}, the latest block we have.",Mo(e.tipTime)):e.state==="offline"?"The node is offline, so this may be old.":"";async function Zc(e){let t=await Bn("/api/address/"+e),a=vo(e),n=v("div");return a.kind==="key"&&Bn("/api/tokens/"+a.hash).then(r=>n.replaceChildren(...u0(r))).catch(()=>n.replaceChildren(v("p",{class:"m"},"Token balances could not be loaded."))),v("div",{},v("div",{class:"big"},Yt(t.balance,8)+" HTML"),t.immature!=="0"&&v("div",{class:"m"},ee("Still maturing from staking or mining: {0} HTML",Yt(t.immature,8))),ja(t)&&v("p",{class:"m"},ja(t)),n)}function mt(){Nt=null;let e=Ro();if(!window.isSecureContext||!crypto.subtle)return Ee(v("div",{class:"c warn"},v("b",{},"Open this page with https"),v("p",{},"The wallet needs a secure connection before it can create keys.")));if(e)return Qc(e);Ee(v("h2",{},"Your HTMLCOIN wallet"),v("div",{class:"c"},v("p",{},"The wallet is made on this device. Your phrase and keys are never sent to us."),v("div",{class:"row"},v("button",{onclick:Jc},"Create new wallet"),v("button",{class:"b",onclick:()=>Da()},"I already have a wallet"))),v("div",{class:"c warn"},v("b",{},"Test version"),v("p",{},"You can receive and view coins. Sending opens after the chain is running again. Do not move large amounts here yet.")))}function Jc(){Nt=rc();let e=Nt.split(" ");Ee(v("h2",{},"Write down these 12 words"),v("div",{class:"c"},v("p",{},"Write them on paper, in this order. Anyone with these words can take your coins. If you lose them, nobody can bring the wallet back."),v("ol",{class:"words"},e.map((t,a)=>v("li",{},v("span",{},String(a+1)),Ue(t)))),v("div",{class:"row"},v("button",{onclick:l0},"I wrote them down"),v("button",{class:"b",onclick:mt},"Cancel"))))}function l0(){let e=Nt.split(" "),t=crypto.getRandomValues(new Uint32Array(12)),a=[...e.keys()].sort((o,i)=>t[o]-t[i]).slice(0,3).sort((o,i)=>o-i),n=Ge(),r=a.map(o=>v("input",{id:"w"+o,autocomplete:"off",autocapitalize:"none",spellcheck:"false"})),c=()=>{if(a.every((o,i)=>ko(r[i].value)===e[o])){let o=Nt;_o({type:"words",words:o,pass:"",index:0},bn(o).address)}else n.textContent=ee("One of the words does not match your paper. Check and try again.")};Ee(v("h2",{},"Check your words"),v("div",{class:"c"},a.map((o,i)=>[v("label",{for:"w"+o},ee("Word number {0}",o+1)),r[i]]),n,v("div",{class:"row"},v("button",{onclick:c},"Continue"),v("button",{class:"b",onclick:Jc},"Start again"))))}function _o(e,t){let a=v("input",{id:"p1",type:"password",autocomplete:"new-password"}),n=v("input",{id:"p2",type:"password",autocomplete:"new-password"}),r=Ge(),c=v("button",{},"Save wallet");c.onclick=()=>Ve(c,r,async()=>{if(a.value.length<10)throw new Error("Use at least 10 characters.");if(a.value!==n.value)throw new Error("The two passwords are different.");let o={address:t,box:await cc(e,a.value)};localStorage.setItem(So,JSON.stringify(o)),Nt=null,Qc(o)}),Ee(v("h2",{},"Lock this device"),v("div",{class:"c"},v("p",{},"This password protects the wallet on this device only. Your 12 words or private key can still open the wallet anywhere."),v("label",{for:"p1"},"New password"),a,v("label",{for:"p2"},"Same password again"),n,r,v("div",{class:"row"},c,v("button",{class:"b",onclick:mt},"Cancel"))))}function Da(e){let t=Ge(),a=v("button",{},"Continue");if(e){let c=v("input",{id:"k",type:"password",autocomplete:"off"});return a.onclick=()=>Ve(a,t,async()=>{let o;try{o=At(c.value)}catch{throw new Error("This is not an HTMLCOIN private key.")}_o({type:"wif",wif:c.value.trim()},o.address)}),Ee(v("h2",{},"Open with a private key"),v("div",{class:"c"},v("label",{for:"k"},"Private key (WIF)"),c,t,v("div",{class:"row"},a,v("button",{class:"b",onclick:()=>Da()},"Use 12 words"))))}let n=v("textarea",{id:"ph",autocomplete:"off",autocapitalize:"none",spellcheck:"false"}),r=v("input",{id:"op",type:"password",autocomplete:"off"});a.onclick=()=>Ve(a,t,async()=>{let c=ko(n.value);if(!Na(c))throw new Error("These words are not a valid phrase. Check the spelling and the order.");await new Promise(o=>setTimeout(o,20)),d0(c,r.value)}),Ee(v("h2",{},"Open your old wallet"),v("div",{class:"c"},v("label",{for:"ph"},"Your 12 words"),n,v("label",{for:"op"},"Old web wallet password"),r,v("p",{class:"m"},"Leave this empty if your words came from the mobile wallet or from this site. The old HTMLCOIN web wallet mixed its password into the phrase, so without it a different, empty wallet opens."),t,v("div",{class:"row"},a,v("button",{class:"b",onclick:()=>Da(!0)},"Use a private key (WIF)"),v("button",{class:"b",onclick:mt},"Cancel"))))}function d0(e,t){let a=v("div");for(let n=0;n<10;n++){let{address:r}=bn(e,t,n),c=v("b",{},"…");a.append(v("button",{class:"b pick",onclick:()=>_o({type:"words",words:e,pass:t,index:n},r)},v("span",{},r),c)),Bn("/api/address/"+r).then(o=>{c.textContent=Yt(o.balance,8)}).catch(()=>{c.textContent="?"})}Ee(v("h2",{},"Choose your address"),v("div",{class:"c"},v("p",{},"The web wallet used the first address. The mobile wallet could use any of these ten."),An&&An.state==="syncing"&&v("p",{class:"m"},"Balances are not final until the chain copy is finished."),a,v("div",{class:"row"},v("button",{class:"b",onclick:()=>Da()},"Back"))))}function u0(e){let t=r=>v("div",{class:"tok"},v("span",{},Ue(r.name)),v("b",{},Ue(Yt(r.balance,r.decimals)+" "+r.symbol))),a=e.tokens.filter(r=>r.balance!=="0"),n=a.filter(r=>!r.listed);return[v("h3",{},"HRC20 tokens"),a.length?a.filter(r=>r.listed).map(t):v("p",{class:"m"},"No HRC20 tokens were found at this address."),n.length>0&&[v("p",{class:"m"},"Other tokens, not checked by the team"),n.map(t)],!e.complete&&v("p",{class:"m"},"The token search is still running, so some tokens may be missing.")].flat(9).filter(Boolean)}function f0(e){if(!_a)return null;let t=Ge(),a=v("button",{},"Connect to the bot"),n=v("div",{class:"c warn"},v("p",{class:"addr"},Ue(e.address)),a,t);return a.onclick=()=>Ve(a,t,async()=>{let r=await fetch("/api/link",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code:_a,address:e.address})});if(!r.ok)throw new Error((await r.json()).error);s0(),n.replaceChildren(v("b",{},"Connected. You can go back to the chat.")),In()&&setTimeout(()=>Ye("web_app_close"),1200)}),n}var Xc=e=>Kc(hc,e);function Qc(e){let t=v("div",{},"Loading balance…"),a=Ge(),n=v("button",{class:"b"},"Refresh"),r=()=>Ve(n,a,async()=>t.replaceChildren(await Zc(e.address)));n.onclick=r;let c=v("button",{onclick:async()=>{try{await navigator.clipboard.writeText(e.address),c.textContent=ee("Copied")}catch{c.textContent=ee("Select and copy it by hand")}setTimeout(()=>{c.textContent=ee("Copy address")},1800)}},"Copy address");Ee(f0(e),v("h2",{},"Your assets"),v("div",{class:"c"},t,a,v("div",{class:"row"},n,v("button",{disabled:!0},"Send"))),v("p",{class:"m"},"Sending opens after the chain is running again."),v("h2",{},"Receive"),v("div",{class:"c"},Xc(e.address),v("div",{class:"addr"},e.address),c),v("h2",{},"Backup and safety"),v("div",{class:"c"},v("div",{class:"row"},v("button",{class:"b",onclick:()=>h0(e)},"Show my backup"),v("button",{class:"b",onclick:()=>p0(e)},"Remove from this device")))),r()}function Wc(e,t,a,n,r){let c=v("input",{id:"pw",type:"password",autocomplete:"current-password"}),o=Ge(),i=v("button",{},a);i.onclick=()=>Ve(i,o,()=>n(c.value)),Ee(v("h2",{},e),v("div",{class:"c warn"},v("p",{},t),r,v("label",{for:"pw"},"Password"),c,o,v("div",{class:"row"},i,v("button",{class:"b",onclick:mt},"Back"))))}var h0=e=>Wc("Show my backup","Make sure nobody can see your screen. Never type these words on another website or send them to anyone.","Show",async t=>{let a=await yn(e.box,t),n=setTimeout(()=>{document.getElementById("bk")&&mt()},6e4);Ee(v("h2",{},"Your backup"),v("div",{class:"c",id:"bk"},a.type==="wif"?v("div",{class:"addr"},a.wif):v("ol",{class:"words"},a.words.split(" ").map((r,c)=>v("li",{},v("span",{},String(c+1)),Ue(r)))),a.pass&&v("p",{},"You also need the old web wallet password that you typed when you opened this wallet."),a.index>0&&v("p",{},ee("Address number {0} in the list.",a.index+1)),v("p",{class:"m"},"This closes by itself after one minute."),v("div",{class:"row"},v("button",{onclick:()=>{clearTimeout(n),mt()}},"Hide"))))}),p0=e=>{let t=v("input",{type:"checkbox",id:"ck"});Wc("Remove from this device","The wallet is deleted from this browser. You can open it again only with your 12 words or private key.","Remove",async a=>{if(!t.checked)throw new Error("Please confirm that you have your backup.");await yn(e.box,a),localStorage.removeItem(So),mt()},v("label",{class:"ck",for:"ck"},t,"I have my backup on paper"))},za=Pc({h:v,show:Ee,errBox:Ge,busy:Ve});async function g0(){let e=v("div",{},v("p",{},"Loading…"));Ee(v("h2",{},"HRC20 tokens"),e);try{let t=await Bn("/api/hrc20"),a=n=>n===null?"…":typeof n=="number"?Lo(n):n;e.replaceChildren(...t.tokens.map(n=>v("article",{class:"c token"},v("div",{class:"thead"},v("span",{class:"coin"},Ue(n.symbol.slice(0,1))),v("div",{},v("b",{class:"t"},Ue(n.name)),v("div",{class:"m"},Ue(n.symbol))),v("div",{class:"price"},"No market price")),n.supply===null?v("p",{class:"m"},"Our node has not reached this token yet."):v("dl",{},[["Total supply",Yt(n.supply,n.decimals)+" "+n.symbol],["Holders",a(n.holders)],["Transfers",a(n.transfers)]].map(([r,c])=>v("div",{},v("dt",{},r),v("dd",{},Ue(c))))),v("div",{class:"m"},"Contract"),v("div",{class:"addr"},Ue(n.contract)))),v("p",{class:"m"},"We have no trading price for this token, so no market value is shown."),ja(t)&&v("p",{class:"m"},ja(t))||"")}catch(t){e.replaceChildren(v("p",{class:"err",role:"alert"},Ot(t.message)))}}var et=Uc({h:v,show:Ee,errBox:Ge,busy:Ve,load:Ro,qr:Xc}),Yc={home:c0,wallet:mt,tokens:g0,card:()=>et.card(),pets:()=>et.pets(),market:()=>et.market(),signin:()=>et.signin(),orders:()=>et.orders(),order:()=>et.ask(),spin:()=>jc({h:v,show:Ee,errBox:Ge,busy:Ve,M:et}),news:za.news,support:za.support};function Pa(){Ra=Yc[location.hash.slice(1)]?location.hash.slice(1):"home";for(let e of document.querySelectorAll("#nav a")){let t=e.hash.slice(1)===(/^order/.test(Ra)?"market":Ra);e.classList.toggle("on",t),t?e.setAttribute("aria-current","page"):e.removeAttribute("aria-current")}Yc[Ra](),scrollTo(0,0)}async function el(){try{An=await Bn("/api/status")}catch{An={state:"offline"}}let e=document.getElementById("net");e&&e.replaceChildren($c())}var It=document.getElementById("lang");for(let[e,t]of Object.entries(xo))It.add(new Option(t,e));function tl(){for(let e of document.querySelectorAll("[data-t]"))e.textContent=ee(e.dataset.t);It.value=Re()}It.onchange=()=>{if(Nt||[...document.querySelectorAll("#main input:not([type=checkbox]):not([type=radio]),#main textarea")].some(e=>e.value)){It.value=Re(),It.classList.add("no"),setTimeout(()=>It.classList.remove("no"),600);return}Eo(It.value);try{localStorage.setItem("hcLang",Re())}catch{}tl(),Pa()};Rc();tl();addEventListener("hashchange",Pa);document.getElementById("nav").addEventListener("click",e=>{let t=e.target.closest("a");t&&t.hash===location.hash&&Pa()});Pa();el();setInterval(el,2e4);za.poll();et.unread();setInterval(()=>{za.poll(),et.unread()},6e4);})();
/*! Bundled license information:

@scure/bip39/index.js:
  (*! scure-bip39 - MIT License (c) 2022 Patricio Palladino, Paul Miller (paulmillr.com) *)

@noble/curves/utils.js:
@noble/curves/abstract/modular.js:
@noble/curves/abstract/curve.js:
@noble/curves/abstract/der.js:
@noble/curves/abstract/weierstrass.js:
@noble/curves/secp256k1.js:
@noble/curves/utils.js:
@noble/curves/abstract/modular.js:
@noble/curves/abstract/curve.js:
@noble/curves/abstract/der.js:
@noble/curves/abstract/weierstrass.js:
@noble/curves/secp256k1.js:
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@scure/base/index.js:
  (*! scure-base - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@scure/bip32/index.js:
  (*! scure-bip32 - MIT License (c) 2022 Patricio Palladino, Paul Miller (paulmillr.com) *)
*/
