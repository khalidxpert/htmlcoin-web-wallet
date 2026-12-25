(()=>{var qc=Object.defineProperty;var Kc=(t,e,r)=>e in t?qc(t,e,{enumerable:!0,configurable:!0,writable:!0,value:r}):t[e]=r;var A=(t,e,r)=>Kc(t,typeof e!="symbol"?e+"":e,r);try{let t=new URL(location.href),e=t.searchParams.get("lang");e&&(/^[a-z]{2}$/.test(e)&&localStorage.setItem("hcLang",e),t.searchParams.delete("lang"),history.replaceState(null,"",t))}catch{}var En=!1;try{En=sessionStorage.getItem("tg")==="1"}catch{}if(/tgWebApp/.test(location.hash)){En=!0;try{sessionStorage.setItem("tg","1")}catch{}let t=location.hash.replace(/^#?/,"").split(/[?&]?tgWebApp/)[0];history.replaceState(null,"",location.pathname+location.search+(t?"#"+t:""))}var Ca=()=>En,ft=(t,e={})=>{let r=JSON.stringify(e);window.TelegramWebviewProxy?window.TelegramWebviewProxy.postEvent(t,r):window.external&&"notify"in window.external?window.external.notify(JSON.stringify({eventType:t,eventData:e})):parent!==window&&parent.postMessage(JSON.stringify({eventType:t,eventData:e}),"https://web.telegram.org")};if(En){ft("web_app_ready"),ft("web_app_expand"),ft("web_app_setup_swipe_behavior",{allow_vertical_swipe:!1}),ft("web_app_set_header_color",{color:"#0793b8"});let t=()=>location.pathname==="/"&&!location.hash,e=()=>ft("web_app_setup_back_button",{is_visible:!t()});e(),addEventListener("hashchange",e);let r=n=>{n==="back_button_pressed"&&(history.length>1?history.back():location.href="/")};window.Telegram={WebView:{receiveEvent:r}},window.TelegramGameProxy={receiveEvent:r},window.TelegramGameProxy_receiveEvent=r,addEventListener("message",n=>{if(n.origin==="https://web.telegram.org")try{r(JSON.parse(n.data).eventType)}catch{}})}function Aa(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in t&&t.BYTES_PER_ELEMENT===1}var At=t=>t?`"${t}" `:"",Hr=(t,e)=>Object.prototype.hasOwnProperty.call(t,e);function Te(t,e=""){if(typeof t!="number")throw new TypeError(At(e)+"expected number, got "+typeof t);if(!Number.isSafeInteger(t)||t<0)throw new RangeError(At(e)+"expected integer >= 0, got "+t);return t}function Ot(t,e="outputLen"){if(Te(t,e),t>=2**29)throw new RangeError(At(e)+"expected fewer than 2^29 bytes");return t}function Ia(t,e=""){if(typeof t!="boolean")throw new TypeError(At(e)+"expected boolean, got type="+typeof t);return t}function Xe(t,e,r=""){if(Aa(t)&&(e===void 0||t.length===e))return t;e!==void 0&&Te(e,"length");let n=Aa(t),o=e!==void 0?` of length ${e}`:"",c=n?`length=${t.length}`:`type=${typeof t}`,i=At(r)+"expected Uint8Array"+o+", got "+c;throw n?new RangeError(i):new TypeError(i)}function Tn(t){if(typeof t!="function"||typeof t.create!="function")throw new TypeError("expected hash wrapped by utils.createHasher");if(Object.prototype.hasOwnProperty.call(t,"tupleMode")&&t.tupleMode)throw new TypeError("expected a byte-stream hash");if(Te(t.outputLen),Te(t.blockLen),t.outputLen<1||t.blockLen<1)throw new Error("hash blockLen / outputLen must be >= 1")}var Vc=(t,e)=>{if(t===null||typeof t!="object"||Array.isArray(t)||Object.prototype.toString.call(t)!=="[object Object]")throw new TypeError(At(e==="object"?"":e)+"expected object, got type="+typeof t)},Oa=(t,e)=>{if(Vc(t,e),ArrayBuffer.isView(t))throw new TypeError(`"${e}" expected object, got ArrayBuffer view`);if(Hr(t,"__proto__"))throw new TypeError(`"${e}.__proto__" is not allowed`)};function ht(t,e=!0){if(e!==!0&&e!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof e);if(t.destroyed)throw new Error("hash was destroyed");if(e&&t.finished)throw new Error("digest() was already called")}function Bn(t,e){Xe(t,void 0,"output");let r=e.outputLen;if(!(t.length>=r))throw new RangeError('"output" expected length >= '+r)}function Ie(...t){for(let e=0;e<t.length;e++)t[e].fill(0)}function Gt(t){return new DataView(t.buffer,t.byteOffset,t.byteLength)}function Gc(t){if(typeof t!="string")throw new TypeError("string expected");let e=new TextEncoder().encode(t);try{return new Uint8Array(e)}finally{Ie(e)}}function Lr(t,e=""){return typeof t=="string"?Gc(t):Xe(t,void 0,e)}function Na(t,e,r="opts",n=[]){Oa(t,"defaults"),e!==void 0&&Oa(e,r);let o=Object.assign(Object.create(null),t,e);if(e===void 0)return o;let c=Object.getPrototypeOf(e);if((c===Object.prototype||c===null)&&Object.getOwnPropertyNames(e).length===Object.keys(e).length)return o;for(let i of n.concat(Object.keys(t)))if(Hr(e,i))Object.prototype.propertyIsEnumerable.call(e,i)||(o[i]=e[i]);else if(i in e){for(let a=c;a!==null;a=Object.getPrototypeOf(a))if(Hr(a,i)){if(a===Object.prototype)break;throw new TypeError(`"${i}" option must be an own property`)}}return o}function Ha(t,e){try{return Ot(t.outputLen),t.update(e).digest()}catch(r){throw t.destroy(),r}}function La(t){let e;try{return e=new Uint8Array(Ot(t.outputLen)),t.digestInto(e),e}catch(r){throw e&&Ie(e),t.destroy(),r}}function Mr(t,e,r,n=!1){let o=Uint8Array.prototype,c=Object.getPrototypeOf,i=ArrayBuffer.isView,a=Object.prototype.hasOwnProperty,l=Object.getOwnPropertyDescriptor(c(o),Symbol.toStringTag).get;return Object.freeze(Object.assign((u,h)=>n&&h!==void 0||!i(u)||c(u)!==o||l.call(u)!=="Uint8Array"||a.call(u,"length")||a.call(u,"buffer")||a.call(u,"byteOffset")||a.call(u,"byteLength")||u.length>e?t(u,h):r(u,u.length),t))}function Yc(t,e,r){let n=e(void 0);return t.outputLen=n.outputLen,t.blockLen=n.blockLen,t.canXOF=n.canXOF,t.create=o=>e(o),r&&Object.assign(t,r),Object.freeze(t)}function Sr(t,e){return Yc((n,o)=>{let c=t(o);try{return c.update(n).digest()}catch(i){throw c.destroy(),i}},t,e)}function Ma(t=32){Te(t,"bytesLength");let e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");if(t>65536)throw new RangeError(`"bytesLength" expected <= 65536, got ${t}`);return e.getRandomValues(new Uint8Array(t))}var Rr=t=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,t])});var Cn=class{constructor(e,r){A(this,"oHash");A(this,"iHash");A(this,"blockLen");A(this,"outputLen");A(this,"canXOF",!1);A(this,"finished",!1);A(this,"destroyed",!1);if(Tn(e),Xe(r,void 0,"key"),this.iHash=e.create(),typeof this.iHash.update!="function")throw new Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let n=this.blockLen,o=new Uint8Array(n),c,i;try{if(r.length>n){let a=e.create();try{c=new Uint8Array(Ot(a.outputLen)),a.update(r).digestInto(c)}finally{a.destroy()}}o.set(c??r);for(let a=0;a<o.length;a++)o[a]^=54;this.iHash.update(o),this.oHash=i=e.create();for(let a=0;a<o.length;a++)o[a]^=106;i.update(o)}catch(a){throw this.iHash.destroy(),i?.destroy(),a}finally{Ie(o),c&&Ie(c)}}update(e){return ht(this),this.iHash.update(e),this}digestInto(e){ht(this),Bn(e,this),this.finished=!0;let r=e.subarray(0,this.outputLen);this.iHash.digestInto(r),this.oHash.update(r),this.oHash.digestInto(r),this.destroy()}digest(){return ht(this),La(this)}_cloneInto(e){let r=e;e||(e=Object.create(Object.getPrototypeOf(this),{}));let{oHash:n,iHash:o,finished:c,destroyed:i,blockLen:a,outputLen:l,canXOF:d}=this;return e=e,e.finished=c,e.destroyed=i,e.blockLen=a,e.outputLen=l,e.canXOF=d,e.oHash=n._cloneInto(r?.oHash),e.iHash=o._cloneInto(r?.iHash),e}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},Sa=(()=>{let t=((e,r,n)=>Ha(new Cn(e,r),n));return t.create=(e,r)=>new Cn(e,r),t})();function $c(t,e,r,n){Tn(t);let o=Na({dkLen:32,asyncTick:10},n,"opts",["c"]),{c,dkLen:i,asyncTick:a}=o;if(Te(c,"c"),Te(i,"dkLen"),Te(a,"asyncTick"),c<1)throw new Error('"c" (iterations) must be >= 1');if(i<1)throw new RangeError('"dkLen" must be >= 1');if(i>(2**32-1)*t.outputLen)throw new RangeError("derived key too long");Ot(i,"dkLen");let l=Lr(e,"password");try{let d=Lr(r,"salt");try{let u=new Uint8Array(i),{iHash:h,oHash:s,outputLen:f}=Sa.create(t,l),C=new Uint8Array(f),x=Zc(h,s,d,C);return{c,dkLen:i,asyncTick:a,DK:u,outputLen:f,eng:x}}finally{typeof r=="string"&&Ie(d)}}finally{typeof e=="string"&&Ie(l)}}function Zc(t,e,r,n){let o=new Uint8Array(4),c=Gt(o),i=t._cloneInto().update(r),a=e._cloneInto(),l=t._cloneInto,d=e._cloneInto;return{u1:(u,h)=>{c.setInt32(0,u,!1),i._cloneInto(a).update(o).digestInto(n),e._cloneInto(a).update(n).digestInto(n),h.set(n.subarray(0,h.length))},rounds:(u,h)=>{for(let s=1;s<u;s++){l.call(t,a).update(n).digestInto(n),d.call(e,a).update(n).digestInto(n);for(let f=0;f<h.length;f++)h[f]^=n[f]}},output:u=>(t.destroy(),e.destroy(),i.destroy(),a.destroy(),Ie(n),u)}}function Ra(t,e,r,n){let{c:o,dkLen:c,DK:i,outputLen:a,eng:l}=$c(t,e,r,n);for(let d=1,u=0;u<c;d++,u+=a){let h=i.subarray(u,u+a);l.u1(d,h),l.rounds(o,h)}return l.output(i)}var Xc=t=>t/2**32|0,Jc=t=>t>>>0;function _a(t,e,r,n){let o=Xc(r),c=Jc(r);t.setUint32(e,n?c:o,n),t.setUint32(e+4,n?o:c,n)}var Yt=class{constructor(e,r,n,o){A(this,"blockLen");A(this,"outputLen");A(this,"canXOF",!1);A(this,"padOffset");A(this,"isLE");A(this,"buffer");A(this,"view");A(this,"finished",!1);A(this,"length",0);A(this,"pos",0);A(this,"destroyed",!1);Te(e,"blockLen"),Te(r,"outputLen"),Te(n,"padOffset"),Ia(o,"isLE"),this.blockLen=e,this.outputLen=r,this.padOffset=n,this.isLE=o,this.buffer=new Uint8Array(e),this.view=Gt(this.buffer)}update(e){ht(this),Xe(e);let{view:r,buffer:n,blockLen:o}=this,c=e.length,i=!1;for(let a=0;a<c;){let l=Math.min(o-this.pos,c-a);if(l===o){if(c-a<2*o&&e.byteLength-a>=o){n.set(c===o?e:e.subarray(a,a+o)),this.process(r,0),n.fill(0),a+=o,i=!0;continue}let d=Gt(e);for(;o<=c-a;a+=o)this.process(d,a);i=!0;continue}n.set(a===0&&l===c?e:e.subarray(a,a+l),this.pos),this.pos+=l,a+=l,this.pos===o&&(this.process(r,0),this.pos=0,i=!0)}return this.length+=e.length,i&&this.roundClean(),this}digestInto(e){ht(this),Bn(e,this),this.finished=!0;let{buffer:r,view:n,blockLen:o,isLE:c}=this,{pos:i}=this;r[i++]=128,r.fill(0,i),this.padOffset>o-i&&(this.process(n,0),r.fill(0)),_a(n,o-8,this.length*8,c),this.process(n,0),this.roundClean();let a=this.outputLen,l=a/4,d=this.get();if(a%4||l>d.length)throw new Error("invalid outputLen");for(let u=0,h=0;u<l;u++,h+=4){let s=d[u];c?(e[h]=s,e[h+1]=s>>>8,e[h+2]=s>>>16,e[h+3]=s>>>24):(e[h]=s>>>24,e[h+1]=s>>>16,e[h+2]=s>>>8,e[h+3]=s)}}digest(){let{buffer:e,outputLen:r}=this;this.digestInto(e);let n=e.slice(0,r);return this.destroy(),n}_cloneIntoMeta(e){let{buffer:r,length:n,finished:o,destroyed:c,pos:i}=this;return e.destroyed=c,e.finished=o,e.length=n,e.pos=i,i&&e.buffer.set(r),e}clone(){return this._cloneInto()}};function _r(t,e,r){let n=0;for(let o=2,c=0;c<t.length;o++){let i=2;for(;o%i;)i++;if(i===o){let a=e(o)%1*4294967296|0;t[c++]=a,n=(n<<5)-n+a|0}}if(n!==r)throw new Error("invalid SHA2 constants");return t}var Dr=_r(new Uint32Array(8),Math.sqrt,-1516613119);var jr=Uint32Array.from([1779033703,4089235720,3144134277,2227873595,1013904242,4271175723,2773480762,1595750129,1359893119,2917565137,2600822924,725511199,528734635,4215389547,1541459225,327033209]);var Da=_r(new Int32Array(64),Math.cbrt,-366505483),An=new Int32Array(new ArrayBuffer(64)),zr=!1;function Pa(t,e,r){t[e]=r>>>24,t[e+1]=r>>>16,t[e+2]=r>>>8,t[e+3]=r}var Qc=new Int32Array(8);function Ua(t,e){let r=t[0],n=t[1],o=t[2],c=t[3],i=t[4],a=t[5],l=t[6],d=t[7],u=0,h=0;for(let s=0;s<64;s+=2){let f=s&15,C=e[f];if(s>=16){let O=e[f+1&15],H=e[f+14&15];C=(C+((O>>>7|O<<25)^(O>>>18|O<<14)^O>>>3)|0)+(e[f+9&15]+((H>>>17|H<<15)^(H>>>19|H<<13)^H>>>10)|0)|0,e[f]=C}u=((d+Da[s]|0)+C|0)+(l^i&(a^l))|0,u=u+((i>>>6|i<<26)^(i>>>11|i<<21)^(i>>>25|i<<7))|0,h=((r>>>2|r<<30)^(r>>>13|r<<19)^(r>>>22|r<<10))+(r&n^o&(r^n))|0,d=l,l=a,a=i,i=c+u|0,c=o,o=n,n=r,r=u+h|0;let x=s+1&15,v=e[x];if(s>=16){let O=e[x+1&15],H=e[x+14&15];v=(v+((O>>>7|O<<25)^(O>>>18|O<<14)^O>>>3)|0)+(e[x+9&15]+((H>>>17|H<<15)^(H>>>19|H<<13)^H>>>10)|0)|0,e[x]=v}u=((d+Da[s+1]|0)+v|0)+(l^i&(a^l))|0,u=u+((i>>>6|i<<26)^(i>>>11|i<<21)^(i>>>25|i<<7))|0,h=((r>>>2|r<<30)^(r>>>13|r<<19)^(r>>>22|r<<10))+(r&n^o&(r^n))|0,d=l,l=a,a=i,i=c+u|0,c=o,o=n,n=r,r=u+h|0}t[0]=r+t[0]|0,t[1]=n+t[1]|0,t[2]=o+t[2]|0,t[3]=c+t[3]|0,t[4]=i+t[4]|0,t[5]=a+t[5]|0,t[6]=l+t[6]|0,t[7]=d+t[7]|0}function Wc(t,e,r,n,o,c){c.set(r);for(let a=0;;a+=64){let l=Math.min(64,Math.max(0,e-a)),d=0;for(;d+4<=l;d+=4){let f=a+d;o[d>>>2]=t[f]<<24|t[f+1]<<16|t[f+2]<<8|t[f+3]}for(let f=d>>>2;f<16;f++)o[f]=0;let u=0,h=24;for(;d<l;d++,h-=8)u|=t[a+d]<<h;e>=a&&l<64&&(o[d>>>2]=u|128<<h);let s=e-a<56;if(s&&(o[15]=e*8),Ua(c,o),s)break}let i=new Uint8Array(n);for(let a=0;a<n;a+=4)Pa(i,a,c[a>>>2]);return i}function el(t,e,r,n){let o=!zr,c=o?An:new Int32Array(16),i=o?Qc:new Int32Array(8);o&&(zr=!0);try{return Wc(t,e,r,n,c,i)}finally{for(let a=0;a<16;a++)c[a]=0;for(let a=0;a<8;a++)i[a]=0;o&&(zr=!1)}}function tl(t,e){let r=t.outputLen;return Mr(t,119,(n,o)=>el(n,o,e,r))}var Ur=class extends Yt{constructor(r,n){super(64,r,8,!1);A(this,"S");let o=new Int32Array(8);o.set(n),this.S=o}get(){return this.S}_cloneInto(r){return(r||(r=new this.constructor)).S.set(this.S),this._cloneIntoMeta(r)}process(r,n){for(let o=0;o<16;o++,n+=4)An[o]=r.getInt32(n,!1);Ua(this.S,An)}roundClean(){for(let r=0;r<16;r++)An[r]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let r=0;r<8;r++)this.S[r]=0}},Fr=class extends Ur{constructor(){super(32,Dr)}};var ja=(()=>{let t=new Uint32Array(160),e=BigInt,r=e(2),n=e(3),o=e(2**32);for(let c=2,i=0;i<160;c++){let a=2;for(;c%a;)a++;if(a<c)continue;let l=e(c)<<e(192),d=e(Math.ceil(Math.cbrt(c)*2**40))<<e(24),u;do u=d,d=(r*u+l/(u*u))/n;while(d<u);t[i++]=Number(u/o),t[i++]=Number(u%o)}return t})(),On=new Uint32Array(16),In=new Uint32Array(16),nl=new Int32Array(16),Pr=!1;function Fa(t,e,r){let n=t[0]|0,o=t[1]|0,c=t[2]|0,i=t[3]|0,a=t[4]|0,l=t[5]|0,d=t[6]|0,u=t[7]|0,h=t[8]|0,s=t[9]|0,f=t[10]|0,C=t[11]|0,x=t[12]|0,v=t[13]|0,O=t[14]|0,H=t[15]|0;for(let ne=0;ne<80;ne++){let Y=ne&15;if(ne>=16){let Z=e[Y+1&15],D=r[Y+1&15],V=e[Y+14&15],F=r[Y+14&15],le=Z>>>1^D<<31^Z>>>8^D<<24^Z>>>7,ce=Z<<31^D>>>1^Z<<24^D>>>8^Z<<25^D>>>7,I=V>>>19^F<<13^V<<3^F>>>29^V>>>6,m=V<<13^F>>>19^V>>>29^F<<3^V<<26^F>>>6,p=r[Y+9&15]+r[Y]+(ce>>>0)+(m>>>0);e[Y]=e[Y+9&15]+e[Y]+le+I+(p/2**32|0),r[Y]=p}let se=h>>>14^s<<18^h>>>18^s<<14^h<<23^s>>>9,T=h<<18^s>>>14^h<<14^s>>>18^h>>>9^s<<23,k=(H>>>0)+ja[2*ne+1]+r[Y]+((v^s&(C^v))>>>0)+(T>>>0),g=O+ja[2*ne]+e[Y]+(x^h&(f^x))+se,y=n>>>28^o<<4^n<<30^o>>>2^n<<25^o>>>7,B=n<<4^o>>>28^n>>>2^o<<30^n>>>7^o<<25,M=n&c^a&(n^c),j=o&i^l&(o^i);O=x,H=v,x=f,v=C,f=h,C=s;let q=(u>>>0)+k;h=d+g+(q/2**32|0)|0,s=q|0,d=a,u=l,a=c,l=i,c=n,i=o;let $=k+(B>>>0)+(j>>>0);n=g+y+M+($/2**32|0)|0,o=$|0}let P=(t[1]>>>0)+(o>>>0);t[0]+=n+(P/2**32|0),t[1]=P,P=(t[3]>>>0)+(i>>>0),t[2]+=c+(P/2**32|0),t[3]=P,P=(t[5]>>>0)+(l>>>0),t[4]+=a+(P/2**32|0),t[5]=P,P=(t[7]>>>0)+(u>>>0),t[6]+=d+(P/2**32|0),t[7]=P,P=(t[9]>>>0)+(s>>>0),t[8]+=h+(P/2**32|0),t[9]=P,P=(t[11]>>>0)+(C>>>0),t[10]+=f+(P/2**32|0),t[11]=P,P=(t[13]>>>0)+(v>>>0),t[12]+=x+(P/2**32|0),t[13]=P,P=(t[15]>>>0)+(H>>>0),t[14]+=O+(P/2**32|0),t[15]=P}function za(t,e,r){if(r+4<=e)return t[r]<<24|t[r+1]<<16|t[r+2]<<8|t[r+3];let n=0;for(let o=0;o<4&&r+o<=e;o++)n|=(r+o<e?t[r+o]:128)<<24-8*o;return n}function rl(t,e,r,n,o,c,i){o.set(r);let a=e<112?128:256;for(let d=0;d<a;d+=128){for(let u=0;u<16;u++)c[u]=za(t,e,d+u*8),i[u]=za(t,e,d+u*8+4);d+128===a&&(i[15]=e*8),Fa(o,c,i)}let l=new Uint8Array(n);for(let d=0;d<n;d+=4)Pa(l,d,o[d>>>2]);return l}function ol(t,e,r,n){let o=!Pr,c=o?nl:new Int32Array(16),i=o?On:new Uint32Array(16),a=o?In:new Uint32Array(16);o&&(Pr=!0);try{return rl(t,e,r,n,c,i,a)}finally{Ie(c,i,a),o&&(Pr=!1)}}function al(t,e){let r=t.outputLen;return Mr(t,239,(n,o)=>ol(n,o,e,r))}var qr=class extends Yt{constructor(r,n){super(128,r,16,!1);A(this,"S");this.S=new Int32Array(n)}get(){return this.S}_cloneInto(r){return(r||(r=new this.constructor)).S.set(this.S),this._cloneIntoMeta(r)}process(r,n){for(let o=0;o<16;o++,n+=8)On[o]=r.getUint32(n),In[o]=r.getUint32(n+4);Fa(this.S,On,In)}roundClean(){Ie(On,In)}destroy(){this.destroyed=!0,Ie(this.buffer,this.S)}},Kr=class extends qr{constructor(){super(64,jr)}};var qa=tl(Sr(()=>new Fr,Rr(1)),Dr);var Ka=al(Sr(()=>new Kr,Rr(3)),jr);var il=t=>t[0]==="あいこくしん";function Va(t){for(let e=0;e<t.length;e++){let r=t.charCodeAt(e);if(r>=55296&&r<=56319){if(e+1>=t.length)return!1;let n=t.charCodeAt(++e);if(n<56320||n>57343)return!1}else if(r>=56320&&r<=57343)return!1}return!0}function Ga(t){if(typeof t!="string")throw new TypeError("invalid mnemonic type: "+typeof t);if(!Va(t))throw new TypeError("expected well-formed Unicode string");return t.normalize("NFKD")}function Ya(t){let e=Ga(t),r=e.split(" ");if(![12,15,18,21,24].includes(r.length))throw new Error("Invalid mnemonic");return{nfkd:e,words:r}}function $a(t){if(Xe(t),![16,20,24,28,32].includes(t.length))throw new RangeError("invalid entropy length")}function Za(t,e=128){if(Te(e),e%32!==0||e>256)throw new RangeError("Invalid entropy");return dl(Ma(e/8),t)}var Xa=t=>{let e=8-t.length/4;return qa(t)[0]>>e<<e};function Ja(t){if(!Array.isArray(t)||t.length!==2048||typeof t[0]!="string")throw new TypeError("Wordlist: expected array of 2048 strings");t.forEach(e=>{if(typeof e!="string")throw new TypeError("wordlist: non-string element: "+e);if(!Va(e))throw new TypeError("wordlist: expected well-formed Unicode string")})}function sl(t,e){Ja(e);let r=new Uint8Array(t.length+1);r.set(t),r[t.length]=Xa(t);let n=[],o=0,c=0;for(let i of r)o=o<<8|i,c+=8,c>=11&&(c-=11,n.push(e[o>>>c&2047]),o&=(1<<c)-1);return n}function cl(t,e){Ja(e);let r=t.length/3*4,n=new Uint8Array(r+1),o=0,c=0,i=0;for(let l of t){let d=e.indexOf(l);if(d===-1)throw new Error("Unknown word: "+l);for(o=o<<11|d,c+=11;c>=8;)c-=8,n[i++]=o>>>c&255;o&=(1<<c)-1}c>0&&(n[i]=o<<8-c);let a=n.subarray(0,r);if(n[r]!==Xa(a))throw new Error("Invalid checksum");return Uint8Array.from(a)}function ll(t,e){let{words:r}=Ya(t),n=cl(r,e);return $a(n),n}function dl(t,e){return $a(t),sl(t,e).join(il(e)?"　":" ")}function Qa(t,e){try{ll(t,e)}catch{return!1}return!0}var ul=t=>{if(typeof t!="string")throw new TypeError("invalid passphrase type: "+typeof t);return Ga("mnemonic"+t)};function Wa(t,e=""){return Ra(Ka,Ya(t).nfkd,ul(e),{c:2048,dkLen:64})}var Vr=Object.freeze(`abandon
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
`));var fl=t=>t/2**32|0,hl=t=>t>>>0;function ei(t,e,r,n){let o=fl(r),c=hl(r);t.setUint32(e,n?c:o,n),t.setUint32(e+4,n?o:c,n)}function Nn(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in t&&t.BYTES_PER_ELEMENT===1}var $t=t=>t?`"${t}" `:"";function Be(t,e=""){if(typeof t!="number")throw new TypeError($t(e)+"expected number, got "+typeof t);if(!Number.isSafeInteger(t)||t<0)throw new RangeError($t(e)+"expected integer >= 0, got "+t);return t}function Hn(t,e="outputLen"){if(Be(t,e),t>=2**29)throw new RangeError($t(e)+"expected fewer than 2^29 bytes");return t}function ni(t,e=""){if(typeof t!="boolean")throw new TypeError($t(e)+"expected boolean, got type="+typeof t);return t}function ke(t,e,r=""){if(Nn(t)&&(e===void 0||t.length===e))return t;e!==void 0&&Be(e,"length");let n=Nn(t),o=e!==void 0?` of length ${e}`:"",c=n?`length=${t.length}`:`type=${typeof t}`,i=$t(r)+"expected Uint8Array"+o+", got "+c;throw n?new RangeError(i):new TypeError(i)}function Ln(t){if(typeof t!="function"||typeof t.create!="function")throw new TypeError("expected hash wrapped by utils.createHasher");if(Object.prototype.hasOwnProperty.call(t,"tupleMode")&&t.tupleMode)throw new TypeError("expected a byte-stream hash");if(Be(t.outputLen),Be(t.blockLen),t.outputLen<1||t.blockLen<1)throw new Error("hash blockLen / outputLen must be >= 1")}function pt(t,e=!0){if(e!==!0&&e!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof e);if(t.destroyed)throw new Error("hash was destroyed");if(e&&t.finished)throw new Error("digest() was already called")}function Mn(t,e){ke(t,void 0,"output");let r=e.outputLen;if(!(t.length>=r))throw new RangeError('"output" expected length >= '+r)}function Je(...t){for(let e=0;e<t.length;e++)t[e].fill(0)}function gt(t){return new DataView(t.buffer,t.byteOffset,t.byteLength)}var ri=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",pl=Array.from({length:256},(t,e)=>e.toString(16).padStart(2,"0"));function Sn(t){if(ke(t),ri)return t.toHex();let e=[],r="";for(let n of t)e.push(pl[n]),e.length===4096&&(r+=e.join(""),e.length=0);return r+e.join("")}function ti(t){return t>=48&&t<=57?t-48:t>=65&&t<=70?t-55:t>=97&&t<=102?t-87:void 0}function Gr(t){if(typeof t!="string")throw new TypeError("hex string expected, got "+typeof t);if(ri)try{return Uint8Array.fromHex(t)}catch(o){throw o instanceof SyntaxError?new RangeError(o.message):o}let e=t.length,r=e/2;if(e%2)throw new RangeError("hex string expected, got unpadded hex of length "+e);let n=new Uint8Array(r);for(let o=0,c=0;o<r;o++,c+=2){let i=ti(t.charCodeAt(c)),a=ti(t.charCodeAt(c+1));if(i===void 0||a===void 0){let l=t[c]+t[c+1];throw new RangeError('hex string expected, got non-hex character "'+l+'" at index '+c)}n[o]=i*16+a}return n}function mt(...t){let e=0;for(let n=0;n<t.length;n++){let o=t[n];ke(o),e+=o.length}let r=new Uint8Array(e);for(let n=0,o=0;n<t.length;n++){let c=t[n];r.set(c,o),o+=c.length}return r}function oi(t,e){try{return Hn(t.outputLen),t.update(e).digest()}catch(r){throw t.destroy(),r}}function ai(t){let e;try{return e=new Uint8Array(Hn(t.outputLen)),t.digestInto(e),e}catch(r){throw e&&Je(e),t.destroy(),r}}function Zt(t,e,r,n=!1){let o=Uint8Array.prototype,c=Object.getPrototypeOf,i=ArrayBuffer.isView,a=Object.prototype.hasOwnProperty,l=Object.getOwnPropertyDescriptor(c(o),Symbol.toStringTag).get;return Object.freeze(Object.assign((u,h)=>n&&h!==void 0||!i(u)||c(u)!==o||l.call(u)!=="Uint8Array"||a.call(u,"length")||a.call(u,"buffer")||a.call(u,"byteOffset")||a.call(u,"byteLength")||u.length>e?t(u,h):r(u,u.length),t))}function gl(t,e,r){let n=e(void 0);return t.outputLen=n.outputLen,t.blockLen=n.blockLen,t.canXOF=n.canXOF,t.create=o=>e(o),r&&Object.assign(t,r),Object.freeze(t)}function Xt(t,e){return gl((n,o)=>{let c=t(o);try{return c.update(n).digest()}catch(i){throw c.destroy(),i}},t,e)}function ii(t=32){Be(t,"bytesLength");let e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");if(t>65536)throw new RangeError(`"bytesLength" expected <= 65536, got ${t}`);return e.getRandomValues(new Uint8Array(t))}var Yr=t=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,t])});var bt=class{constructor(e,r,n,o){A(this,"blockLen");A(this,"outputLen");A(this,"canXOF",!1);A(this,"padOffset");A(this,"isLE");A(this,"buffer");A(this,"view");A(this,"finished",!1);A(this,"length",0);A(this,"pos",0);A(this,"destroyed",!1);Be(e,"blockLen"),Be(r,"outputLen"),Be(n,"padOffset"),ni(o,"isLE"),this.blockLen=e,this.outputLen=r,this.padOffset=n,this.isLE=o,this.buffer=new Uint8Array(e),this.view=gt(this.buffer)}update(e){pt(this),ke(e);let{view:r,buffer:n,blockLen:o}=this,c=e.length,i=!1;for(let a=0;a<c;){let l=Math.min(o-this.pos,c-a);if(l===o){if(c-a<2*o&&e.byteLength-a>=o){n.set(c===o?e:e.subarray(a,a+o)),this.process(r,0),n.fill(0),a+=o,i=!0;continue}let d=gt(e);for(;o<=c-a;a+=o)this.process(d,a);i=!0;continue}n.set(a===0&&l===c?e:e.subarray(a,a+l),this.pos),this.pos+=l,a+=l,this.pos===o&&(this.process(r,0),this.pos=0,i=!0)}return this.length+=e.length,i&&this.roundClean(),this}digestInto(e){pt(this),Mn(e,this),this.finished=!0;let{buffer:r,view:n,blockLen:o,isLE:c}=this,{pos:i}=this;r[i++]=128,r.fill(0,i),this.padOffset>o-i&&(this.process(n,0),r.fill(0)),ei(n,o-8,this.length*8,c),this.process(n,0),this.roundClean();let a=this.outputLen,l=a/4,d=this.get();if(a%4||l>d.length)throw new Error("invalid outputLen");for(let u=0,h=0;u<l;u++,h+=4){let s=d[u];c?(e[h]=s,e[h+1]=s>>>8,e[h+2]=s>>>16,e[h+3]=s>>>24):(e[h]=s>>>24,e[h+1]=s>>>16,e[h+2]=s>>>8,e[h+3]=s)}}digest(){let{buffer:e,outputLen:r}=this;this.digestInto(e);let n=e.slice(0,r);return this.destroy(),n}_cloneIntoMeta(e){let{buffer:r,length:n,finished:o,destroyed:c,pos:i}=this;return e.destroyed=c,e.finished=o,e.length=n,e.pos=i,i&&e.buffer.set(r),e}clone(){return this._cloneInto()}};function $r(t,e,r){let n=0;for(let o=2,c=0;c<t.length;o++){let i=2;for(;o%i;)i++;if(i===o){let a=e(o)%1*4294967296|0;t[c++]=a,n=(n<<5)-n+a|0}}if(n!==r)throw new Error("invalid SHA2 constants");return t}var Zr=$r(new Uint32Array(8),Math.sqrt,-1516613119);var Xr=Uint32Array.from([1779033703,4089235720,3144134277,2227873595,1013904242,4271175723,2773480762,1595750129,1359893119,2917565137,2600822924,725511199,528734635,4215389547,1541459225,327033209]);var si=$r(new Int32Array(64),Math.cbrt,-366505483),Rn=new Int32Array(new ArrayBuffer(64)),Jr=!1;function di(t,e,r){t[e]=r>>>24,t[e+1]=r>>>16,t[e+2]=r>>>8,t[e+3]=r}var ml=new Int32Array(8);function ui(t,e){let r=t[0],n=t[1],o=t[2],c=t[3],i=t[4],a=t[5],l=t[6],d=t[7],u=0,h=0;for(let s=0;s<64;s+=2){let f=s&15,C=e[f];if(s>=16){let O=e[f+1&15],H=e[f+14&15];C=(C+((O>>>7|O<<25)^(O>>>18|O<<14)^O>>>3)|0)+(e[f+9&15]+((H>>>17|H<<15)^(H>>>19|H<<13)^H>>>10)|0)|0,e[f]=C}u=((d+si[s]|0)+C|0)+(l^i&(a^l))|0,u=u+((i>>>6|i<<26)^(i>>>11|i<<21)^(i>>>25|i<<7))|0,h=((r>>>2|r<<30)^(r>>>13|r<<19)^(r>>>22|r<<10))+(r&n^o&(r^n))|0,d=l,l=a,a=i,i=c+u|0,c=o,o=n,n=r,r=u+h|0;let x=s+1&15,v=e[x];if(s>=16){let O=e[x+1&15],H=e[x+14&15];v=(v+((O>>>7|O<<25)^(O>>>18|O<<14)^O>>>3)|0)+(e[x+9&15]+((H>>>17|H<<15)^(H>>>19|H<<13)^H>>>10)|0)|0,e[x]=v}u=((d+si[s+1]|0)+v|0)+(l^i&(a^l))|0,u=u+((i>>>6|i<<26)^(i>>>11|i<<21)^(i>>>25|i<<7))|0,h=((r>>>2|r<<30)^(r>>>13|r<<19)^(r>>>22|r<<10))+(r&n^o&(r^n))|0,d=l,l=a,a=i,i=c+u|0,c=o,o=n,n=r,r=u+h|0}t[0]=r+t[0]|0,t[1]=n+t[1]|0,t[2]=o+t[2]|0,t[3]=c+t[3]|0,t[4]=i+t[4]|0,t[5]=a+t[5]|0,t[6]=l+t[6]|0,t[7]=d+t[7]|0}function bl(t,e,r,n,o,c){c.set(r);for(let a=0;;a+=64){let l=Math.min(64,Math.max(0,e-a)),d=0;for(;d+4<=l;d+=4){let f=a+d;o[d>>>2]=t[f]<<24|t[f+1]<<16|t[f+2]<<8|t[f+3]}for(let f=d>>>2;f<16;f++)o[f]=0;let u=0,h=24;for(;d<l;d++,h-=8)u|=t[a+d]<<h;e>=a&&l<64&&(o[d>>>2]=u|128<<h);let s=e-a<56;if(s&&(o[15]=e*8),ui(c,o),s)break}let i=new Uint8Array(n);for(let a=0;a<n;a+=4)di(i,a,c[a>>>2]);return i}function yl(t,e,r,n){let o=!Jr,c=o?Rn:new Int32Array(16),i=o?ml:new Int32Array(8);o&&(Jr=!0);try{return bl(t,e,r,n,c,i)}finally{for(let a=0;a<16;a++)c[a]=0;for(let a=0;a<8;a++)i[a]=0;o&&(Jr=!1)}}function wl(t,e){let r=t.outputLen;return Zt(t,119,(n,o)=>yl(n,o,e,r))}var Wr=class extends bt{constructor(r,n){super(64,r,8,!1);A(this,"S");let o=new Int32Array(8);o.set(n),this.S=o}get(){return this.S}_cloneInto(r){return(r||(r=new this.constructor)).S.set(this.S),this._cloneIntoMeta(r)}process(r,n){for(let o=0;o<16;o++,n+=4)Rn[o]=r.getInt32(n,!1);ui(this.S,Rn)}roundClean(){for(let r=0;r<16;r++)Rn[r]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let r=0;r<8;r++)this.S[r]=0}},eo=class extends Wr{constructor(){super(32,Zr)}};var ci=(()=>{let t=new Uint32Array(160),e=BigInt,r=e(2),n=e(3),o=e(2**32);for(let c=2,i=0;i<160;c++){let a=2;for(;c%a;)a++;if(a<c)continue;let l=e(c)<<e(192),d=e(Math.ceil(Math.cbrt(c)*2**40))<<e(24),u;do u=d,d=(r*u+l/(u*u))/n;while(d<u);t[i++]=Number(u/o),t[i++]=Number(u%o)}return t})(),_n=new Uint32Array(16),Dn=new Uint32Array(16),kl=new Int32Array(16),Qr=!1;function fi(t,e,r){let n=t[0]|0,o=t[1]|0,c=t[2]|0,i=t[3]|0,a=t[4]|0,l=t[5]|0,d=t[6]|0,u=t[7]|0,h=t[8]|0,s=t[9]|0,f=t[10]|0,C=t[11]|0,x=t[12]|0,v=t[13]|0,O=t[14]|0,H=t[15]|0;for(let ne=0;ne<80;ne++){let Y=ne&15;if(ne>=16){let Z=e[Y+1&15],D=r[Y+1&15],V=e[Y+14&15],F=r[Y+14&15],le=Z>>>1^D<<31^Z>>>8^D<<24^Z>>>7,ce=Z<<31^D>>>1^Z<<24^D>>>8^Z<<25^D>>>7,I=V>>>19^F<<13^V<<3^F>>>29^V>>>6,m=V<<13^F>>>19^V>>>29^F<<3^V<<26^F>>>6,p=r[Y+9&15]+r[Y]+(ce>>>0)+(m>>>0);e[Y]=e[Y+9&15]+e[Y]+le+I+(p/2**32|0),r[Y]=p}let se=h>>>14^s<<18^h>>>18^s<<14^h<<23^s>>>9,T=h<<18^s>>>14^h<<14^s>>>18^h>>>9^s<<23,k=(H>>>0)+ci[2*ne+1]+r[Y]+((v^s&(C^v))>>>0)+(T>>>0),g=O+ci[2*ne]+e[Y]+(x^h&(f^x))+se,y=n>>>28^o<<4^n<<30^o>>>2^n<<25^o>>>7,B=n<<4^o>>>28^n>>>2^o<<30^n>>>7^o<<25,M=n&c^a&(n^c),j=o&i^l&(o^i);O=x,H=v,x=f,v=C,f=h,C=s;let q=(u>>>0)+k;h=d+g+(q/2**32|0)|0,s=q|0,d=a,u=l,a=c,l=i,c=n,i=o;let $=k+(B>>>0)+(j>>>0);n=g+y+M+($/2**32|0)|0,o=$|0}let P=(t[1]>>>0)+(o>>>0);t[0]+=n+(P/2**32|0),t[1]=P,P=(t[3]>>>0)+(i>>>0),t[2]+=c+(P/2**32|0),t[3]=P,P=(t[5]>>>0)+(l>>>0),t[4]+=a+(P/2**32|0),t[5]=P,P=(t[7]>>>0)+(u>>>0),t[6]+=d+(P/2**32|0),t[7]=P,P=(t[9]>>>0)+(s>>>0),t[8]+=h+(P/2**32|0),t[9]=P,P=(t[11]>>>0)+(C>>>0),t[10]+=f+(P/2**32|0),t[11]=P,P=(t[13]>>>0)+(v>>>0),t[12]+=x+(P/2**32|0),t[13]=P,P=(t[15]>>>0)+(H>>>0),t[14]+=O+(P/2**32|0),t[15]=P}function li(t,e,r){if(r+4<=e)return t[r]<<24|t[r+1]<<16|t[r+2]<<8|t[r+3];let n=0;for(let o=0;o<4&&r+o<=e;o++)n|=(r+o<e?t[r+o]:128)<<24-8*o;return n}function xl(t,e,r,n,o,c,i){o.set(r);let a=e<112?128:256;for(let d=0;d<a;d+=128){for(let u=0;u<16;u++)c[u]=li(t,e,d+u*8),i[u]=li(t,e,d+u*8+4);d+128===a&&(i[15]=e*8),fi(o,c,i)}let l=new Uint8Array(n);for(let d=0;d<n;d+=4)di(l,d,o[d>>>2]);return l}function vl(t,e,r,n){let o=!Qr,c=o?kl:new Int32Array(16),i=o?_n:new Uint32Array(16),a=o?Dn:new Uint32Array(16);o&&(Qr=!0);try{return xl(t,e,r,n,c,i,a)}finally{Je(c,i,a),o&&(Qr=!1)}}function El(t,e){let r=t.outputLen;return Zt(t,239,(n,o)=>vl(n,o,e,r))}var to=class extends bt{constructor(r,n){super(128,r,16,!1);A(this,"S");this.S=new Int32Array(n)}get(){return this.S}_cloneInto(r){return(r||(r=new this.constructor)).S.set(this.S),this._cloneIntoMeta(r)}process(r,n){for(let o=0;o<16;o++,n+=8)_n[o]=r.getUint32(n),Dn[o]=r.getUint32(n+4);fi(this.S,_n,Dn)}roundClean(){Je(_n,Dn)}destroy(){this.destroyed=!0,Je(this.buffer,this.S)}},no=class extends to{constructor(){super(64,Xr)}};var Jt=wl(Xt(()=>new eo,Yr(1)),Zr);var ro=El(Xt(()=>new no,Yr(3)),Xr);function zn(t,e,r=()=>{}){if(!Array.isArray(t))throw new TypeError(`"${e}" expected array, got type=${typeof t}`);for(let n=0;n<t.length;n++)r(t[n],`${e}[${n}]`);return t}var me=(t,e,r)=>ke(t,e,r),et=Be;function gi(t,e=""){if(typeof t!="string"){let r=e&&`"${e}" `;throw new TypeError(r+"expected string, got type="+typeof t)}return t}function Qe(t,e="object"){if(t===null||typeof t!="object"||Array.isArray(t)||ArrayBuffer.isView(t)||Object.prototype.toString.call(t)!=="[object Object]")throw new TypeError(e==="object"?"expected valid options object":`"${e}" expected object, got type=${typeof t}`);return t}var hi=(t,e)=>Object.prototype.hasOwnProperty.call(t,e);function he(t,e){let r=t;if(hi(r,e))return t[e];if(e in r){for(let n=Object.getPrototypeOf(r);n!==null;n=Object.getPrototypeOf(n))if(hi(n,e)){if(n===Object.prototype)return;throw new TypeError(`param "${String(e)}" is invalid: expected own property`)}}}function yt(t,e){if(typeof t!="function")throw new TypeError(`"${e}" is invalid: expected function, got ${typeof t}`);return t}var oo=Sn,Fe=(...t)=>mt(...t),Pn=t=>Gr(t),It=Nn,Un=t=>ii(t),jn=BigInt(0),pi=BigInt(1),Tl=t=>t?`"${t}" `:"";function Ce(t,e=""){if(typeof t!="boolean")throw new TypeError(Tl(e)+"expected boolean, got type="+typeof t);return t}function Fn(t){if(typeof t=="bigint"){if(!We(t))throw new RangeError("positive bigint expected, got "+t)}else et(t);return t}function Qt(t,e=""){if(typeof t!="number"){let r=e&&`"${e}" `;throw new TypeError(r+"expected number, got type="+typeof t)}if(!Number.isSafeInteger(t)){let r=e&&`"${e}" `;throw new RangeError(r+"expected safe integer, got "+t)}}function Wt(t){let e=Fn(t).toString(16);return e.length&1?"0"+e:e}function mi(t){if(typeof t!="string")throw new TypeError("hex string expected, got "+typeof t);return t===""?jn:BigInt("0x"+t)}function De(t){return mi(Sn(t))}function ao(t){return mi(Sn(Bl(ke(t)).reverse()))}function qn(t,e){if(Be(e),e===0)throw new Error("zero output length is invalid");t=Fn(t);let r=e*2,n=t.toString(16);if(n.length>r)throw new RangeError("number is too large");return Gr(n.padStart(r,"0"))}function io(t,e){return qn(t,e).reverse()}function Bl(t){return Uint8Array.from(me(t))}function We(t){return typeof t=="bigint"&&jn<=t}function so(t,e,r){return We(t)&&We(e)&&We(r)&&e<=t&&t<r}function co(t,e,r,n){if(!so(e,r,n))throw new RangeError("expected valid "+t+": "+r+" <= n < "+n+", got "+e)}function Nt(t){if(t<jn)throw new Error("expected non-negative bigint, got "+t);return t===jn?0:t.toString(2).length}var en=t=>(et(t,"n"),(pi<<BigInt(t))-pi);function bi(t,e,r){if(Be(t,"hashLen"),Be(e,"qByteLen"),typeof r!="function")throw new TypeError("hmacFn must be a function");let n=v=>new Uint8Array(v),o=Uint8Array.of(),c=Uint8Array.of(0),i=Uint8Array.of(1),a=1e3,l=n(t),d=n(t),u=0,h=()=>{l.fill(1),d.fill(0),u=0},s=(...v)=>r(d,Fe(l,...v)),f=(v=o)=>{d=s(c,v),l=s(),v.length!==0&&(d=s(i,v),l=s())},C=()=>{if(u++>=a)throw new Error("drbg: tried max amount of iterations");let v=0,O=[];for(;v<e;){l=s();let H=l.slice();O.push(H),v+=l.length}return Fe(...O)};return(v,O)=>{h(),f(v);let H;for(;(H=O(C()))===void 0;)f();return h(),H}}function Re(t,e={},r={},n="object"){Qe(t,n),Qe(e,"fields"),Qe(r,"optFields");function o(i,a,l){let d=n==="object"?`param "${String(i)}"`:`"${n}.${String(i)}"`,u;if(!l&&a==="function")u=t[i];else try{u=he(t,i)}catch{throw new TypeError(`${d} is invalid: expected own property`)}if(l&&u===void 0)return;let h=typeof u;if(h!==a||u===null)throw new TypeError(`${d} is invalid: expected ${a}, got ${h}`)}let c=(i,a)=>Object.entries(i).forEach(([l,d])=>o(l,d,a));c(e,!1),c(r,!0)}var be=BigInt(0),de=BigInt(1),tt=BigInt(2),xi=BigInt(3),lo=BigInt(4),vi=BigInt(5),Cl=BigInt(7),Ei=BigInt(8),Al=BigInt(9),Ol=BigInt(15),Ti=BigInt(16),Il=BigInt("0x10000000000000000");function Ne(t,e){if(e<=be)throw new Error("mod: expected positive modulus, got "+e);let r=t%e;return r>=be?r:e+r}function Bi(t,e,r){if(r<=de)throw new Error("pow: expected modulus > 1, got "+r);if(typeof e!="bigint")throw new TypeError("invalid exponent: expected bigint, got "+typeof e);if(e<be)throw new Error("invalid exponent, negatives unsupported");if(e===be)return de;if(e===de)return t;let n=t%r;if(n<be&&(n+=r),e<Il){let a=de;for(;e>be;)e&de&&(a=a*n%r),n=n*n%r,e>>=de;return a}let o=[];for(;e>be;)o.push(Number(e&Ol)),e>>=lo;let c=new Array(16);c[0]=de,c[1]=n;for(let a=2;a<16;a++)c[a]=c[a-1]*n%r;let i=c[o[o.length-1]];for(let a=o.length-2;a>=0;a--){i=i*i%r,i=i*i%r,i=i*i%r,i=i*i%r;let l=o[a];l!==0&&(i=i*c[l]%r)}return i}function He(t,e,r){if(r<=de)throw new Error("pow2: expected modulus > 1, got "+r);if(e<be)throw new Error("pow2: expected non-negative exponent, got "+e);let n=t;for(;e-- >be;)n*=n,n%=r;return n}function yi(t,e){if(t===be)throw new Error("invert: expected non-zero number");if(e<=de)throw new Error("invert: expected modulus > 1, got "+e);let r=Ne(t,e),n=e,o=be,c=de;for(;r!==be;){let a=n/r,l=n-r*a,d=o-c*a;n=r,r=l,o=c,c=d}if(n!==de)throw new Error("invert: does not exist");return Ne(o,e)}function Ci(t,e){if(e<=de)throw new Error("invertCt: expected prime modulus > 1, got "+e);let r=Ne(t,e);if(r===be)throw new Error("invertCt: expected non-zero number");let n=Bi(r,e-tt,e);if(Ne(r*n,e)!==de)throw new Error("invertCt: does not exist");return n}function uo(t,e,r){let n=t;if(!n.eql(n.sqr(e),r))throw new Error("Cannot find square root")}function fo(t,e){if((t&de)===be)throw new Error(e+": expected odd modulus, got "+t)}function Ai(t,e){let r=t,n=(r.ORDER+de)/lo,o=r.pow(e,n);return uo(r,o,e),o}function Nl(t,e){let r=t,n=(r.ORDER-vi)/Ei,o=r.mul(e,tt),c=r.pow(o,n),i=r.mul(e,c),a=r.mul(r.mul(i,tt),c),l=r.mul(i,r.sub(a,r.ONE));return uo(r,l,e),l}function Hl(t){let e=Lt(t),r=Oi(t),n=r(e,e.neg(e.ONE)),o=r(e,n),c=r(e,e.neg(n)),i=(t+Cl)/Ti;return((a,l)=>{let d=a,u=d.pow(l,i),h=d.mul(u,n),s=d.mul(u,o),f=d.mul(u,c),C=d.eql(d.sqr(h),l),x=d.eql(d.sqr(s),l);u=d.cmov(u,h,C),h=d.cmov(f,s,x);let v=d.eql(d.sqr(h),l),O=d.cmov(u,h,v);return uo(d,O,l),O})}function Oi(t){if(t<xi)throw new Error("sqrt is not defined for small field");fo(t,"tonelliShanks");let e=t-de,r=0;for(;e%tt===be;)e/=tt,r++;let n=tt,o=Lt(t);for(;wi(o,n)===1;)if(n++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(r===1)return Ai;let c=o.pow(n,e),i=(e+de)/tt;return function(l,d){let u=l;if(u.is0(d))return d;if(wi(u,d)!==1)throw new Error("Cannot find square root");let h=r,s=u.mul(u.ONE,c),f=u.pow(d,e),C=u.pow(d,i);for(;!u.eql(f,u.ONE);){if(u.is0(f))throw new Error("Cannot find square root: probably non-prime P");let x=1,v=u.sqr(f);for(;!u.eql(v,u.ONE);)if(x++,v=u.sqr(v),x===h)throw new Error("Cannot find square root");let O=de<<BigInt(h-x-1),H=u.pow(s,O);h=x,s=u.sqr(H),f=u.mul(f,s),C=u.mul(C,H)}return C}}function Ll(t){return fo(t,"Fp.sqrt"),t%lo===xi?Ai:t%Ei===vi?Nl:t%Ti===Al?Hl(t):Oi(t)}var Ml=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function Ht(t){if(Qe(t,"field"),typeof t.ORDER!="bigint")throw new TypeError('param "ORDER" is invalid: expected bigint, got '+typeof t.ORDER);Qt(t.BYTES,"BYTES"),Qt(t.BITS,"BITS");for(let e of Ml)yt(t[e],"field."+e);if(t.BYTES<1||t.BITS<1)throw new Error("invalid field: expected BYTES/BITS > 0");if(t.ORDER<=de)throw new Error("invalid field: expected ORDER > 1, got "+t.ORDER);return t}function ho(t,e,r=!1){Ht(t),zn(e,"nums"),Ce(r,"passZero");let n=t,o=new Array(e.length).fill(r?n.ZERO:void 0),c=e.reduce((a,l,d)=>n.is0(l)?a:(o[d]=a,n.mul(a,l)),n.ONE),i=n.inv(c);return e.reduceRight((a,l,d)=>n.is0(l)?a:(o[d]=n.mul(a,o[d]),n.mul(a,l)),i),o}function wi(t,e){Ht(t);let r=t;fo(r.ORDER,"FpLegendre");let n=(r.ORDER-de)/tt,o=r.pow(e,n),c=r.eql(o,r.ONE),i=r.eql(o,r.ZERO),a=r.eql(o,r.neg(r.ONE));if(!c&&!i&&!a)throw new Error("invalid Legendre symbol result");return c?1:i?0:-1}function Sl(t,e){if(e!==void 0&&et(e),t<=be)throw new Error("invalid n length: expected positive n, got "+t);if(e!==void 0&&e<1)throw new Error("invalid n length: expected positive bit length, got "+e);let r=Nt(t);if(e!==void 0&&e<r)throw new Error(`invalid n length: expected nBitLength (${e}) >= bitLen(n) (${r})`);let n=e!==void 0?e:r,o=Math.ceil(n/8);return{nBitLength:n,nByteLength:o}}var ki=new WeakMap,Kn=class{constructor(e,r={}){A(this,"ORDER");A(this,"BITS");A(this,"BYTES");A(this,"isLE");A(this,"ZERO",be);A(this,"ONE",de);A(this,"_lengths");A(this,"_mod");if(e<=de)throw new Error("invalid field: expected ORDER > 1, got "+e);let n;this.isLE=!1,Re(r,{},{BITS:"number",sqrt:"function",isLE:"boolean",allowedLengths:"object",modFromBytes:"boolean"});let o=he(r,"BITS"),c=he(r,"sqrt"),i=he(r,"isLE"),a=he(r,"allowedLengths"),l=he(r,"modFromBytes");typeof o=="number"&&(n=o),typeof c=="function"&&Object.defineProperty(this,"sqrt",{value:c,enumerable:!0}),typeof i=="boolean"&&(this.isLE=i),a&&(this._lengths=Object.freeze(a.slice())),typeof l=="boolean"&&(this._mod=l);let{nBitLength:d,nByteLength:u}=Sl(e,n);if(u>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=e,this.BITS=d,this.BYTES=u,Object.freeze(this)}create(e){return Ne(e,this.ORDER)}isValid(e){if(typeof e!="bigint")throw new TypeError("invalid field element: expected bigint, got "+typeof e);return be<=e&&e<this.ORDER}is0(e){return e===be}isValidNot0(e){return!this.is0(e)&&this.isValid(e)}isOdd(e){return(e&de)===de}neg(e){return Ne(-e,this.ORDER)}eql(e,r){return e===r}sqr(e){return Ne(e*e,this.ORDER)}add(e,r){return Ne(e+r,this.ORDER)}sub(e,r){return Ne(e-r,this.ORDER)}mul(e,r){return Ne(e*r,this.ORDER)}pow(e,r){return Bi(e,r,this.ORDER)}div(e,r){return Ne(e*yi(r,this.ORDER),this.ORDER)}sqrN(e){return e*e}addN(e,r){return e+r}subN(e,r){return e-r}mulN(e,r){return e*r}inv(e){return yi(e,this.ORDER)}sqrt(e){let r=ki.get(this);return r||ki.set(this,r=Ll(this.ORDER)),r(this,e)}toBytes(e){return this.isLE?io(e,this.BYTES):qn(e,this.BYTES)}fromBytes(e,r=!1){me(e),Ce(r,"skipValidation");let{_lengths:n,BYTES:o,isLE:c,ORDER:i,_mod:a}=this;if(n){if(e.length<1||!n.includes(e.length)||e.length>o)throw new Error("Field.fromBytes: expected "+n+" bytes, got "+e.length);let d=new Uint8Array(o);d.set(e,c?0:d.length-e.length),e=d}if(e.length!==o)throw new Error("Field.fromBytes: expected "+o+" bytes, got "+e.length);let l=c?ao(e):De(e);if(a&&(l=Ne(l,i)),!r&&!this.isValid(l))throw new Error("invalid field element: outside of range 0..ORDER");return l}invertBatch(e){return ho(this,e,!0)}cmov(e,r,n){return Ce(n,"condition"),n?r:e}};function Lt(t,e={}){return Object.freeze(Kn.prototype),new Kn(t,e)}function Ii(t){if(typeof t!="bigint")throw new Error("field order must be bigint");if(t<=de)throw new Error("field order must be greater than 1");let e=Nt(t-de);return Math.ceil(e/8)}function Vn(t){let e=Ii(t);return e+Math.ceil(e/2)}function Gn(t,e,r=!1){me(t),Ce(r,"isLE");let n=t.length,o=Ii(e),c=Math.max(Vn(e),16);if(n<c||n>1024)throw new Error("expected "+c+"-1024 bytes of input, got "+n);let i=r?ao(t):De(t),a=Ne(i,e-de)+de;return r?io(a,o):qn(a,o)}var mo=BigInt(0),tn=BigInt(1),Rl=BigInt(4),po=16,Ni=128,_l=5,Hi=2**31;function Mt(t){let e=t;if(typeof e!="function")throw new TypeError('"Point" expected constructor, got type='+typeof t);yt(e.fromAffine,"Point.fromAffine"),yt(e.fromBytes,"Point.fromBytes"),yt(e.fromHex,"Point.fromHex"),Qe(e.BASE,"Point.BASE"),Qe(e.ZERO,"Point.ZERO"),Ht(e.Fp),Ht(e.Fn)}function Mi(t,e){Mt(t),Si(e,t);let r=ho(t.Fp,e.map(n=>n.Z));return e.map((n,o)=>t.fromAffine(n.toAffine(r[o])))}function Dl(t,e,r=1){if(et(t,"windowSize"),t<r||t>e)throw new RangeError("invalid window size, expected ["+r+".."+e+"], got W="+t)}function jl(t,e){let r=t*(4*e+128);if(r>Hi)throw new RangeError("invalid window size: table would need ~"+Math.ceil(r/2**20)+" MiB, max "+Hi/2**20+" MiB")}function bo(t,e){if(t!==void 0){yt(t,"randomBytes");try{let r=t(e);if(!It(r)||r.length!==e)return}catch{return}return t}}function Si(t,e){zn(t,"points"),t.forEach((r,n)=>{if(!(r instanceof e))throw new Error("invalid point at index "+n)})}function zl(t,e,r){if(!Array.isArray(t))throw new Error("array of scalars expected");t.forEach((n,o)=>{if(!(r===void 0?e.isValid(n):We(n)&&n<r))throw new Error("invalid scalar at index "+o)})}var Ri=new WeakMap;function go(t){return Ri.get(t)||1}function Pl(t,e){let r=t.double(),n=[t];for(let o=1;o<e;o++)n.push(n[o-1].add(r));return n}function Ul(t,e){let r=2**e,n=r/2,o=BigInt(r-1),c=[];for(;t>mo;){let i=0;t&tn&&(i=Number(t&o),i>=n&&(i-=r),t-=BigInt(i)),c.push(i),t>>=tn}return c}function Fl(t,e,r){let n=2**e,o=n/2,c=BigInt(n-1),i=BigInt(e),a=[];for(let l=0;l<r;l++){let d=Number(t&c);t>>=i,d>o&&(d-=n,t+=tn),a.push(d)}if(t!==mo)throw new Error("invalid wnaf");return a}function ql(t,e,r){let n=0;for(let c of r)n=Math.max(n,c.length);let o=t;for(let c=n-1;c>=0;c--){c!==n-1&&(o=o.double());for(let i=0;i<r.length;i++){let a=r[i][c];if(a){let l=e[i][Math.abs(a)-1>>1];o=o.add(a<0?l.negate():l)}}}return o}var Yn=class{constructor(e,r){A(this,"Point");A(this,"BASE");A(this,"ZERO");A(this,"randomBytes");A(this,"wnafPrecomputes",new WeakMap);A(this,"baseCanBeBlinded");A(this,"bits");Mt(e),this.randomBytes=bo(r,po),this.Point=e,this.BASE=e.BASE,this.ZERO=e.ZERO,this.bits=e.Fn.BITS}buildWnafTable(e,r,n){let o=Math.ceil(n/r)+1,c=2**(r-1),i=[],a=e;for(let l=0;l<o;l++){let d=a;for(let u=0;u<c;u++)i.push(d),d=d.add(a);a=i[i.length-1].double()}return{W:r,bits:n,windows:o,comp:i}}wnafCachedCT(e,r){let{W:n,windows:o,comp:c}=e,i=2**(n-1),a=Fl(r,n,o),l=this.ZERO,d=this.BASE;for(let u=0;u<o;u++){let h=a[u],s=u*i,f=Math.abs(h)-1,C=c[s];for(let v=1;v<i;v++)C=v===f?c[s+v]:C;let x=C.negate();h===0?d=d.add(c[s]):l=l.add(h<0?x:C)}return{p:l,f:d}}getWnafPrecomputes(e,r,n,o){let c=this.wnafPrecomputes.get(r),i=c?.find(a=>a.W===e&&a.bits===n);return i||(i=this.buildWnafTable(r,e,n),typeof o=="function"&&(i={...i,comp:o(i.comp)}),c||(c=[],this.wnafPrecomputes.set(r,c)),c.push(i)),i}assertPoint(e){if(!(e instanceof this.Point))throw new TypeError('"point" expected Point instance, got type='+typeof e)}validateMulInput(e,r){if(this.assertPoint(e),!so(r,tn,this.Point.Fn.ORDER))throw new Error("invalid scalar")}runCT(e,r,n,o){let c=go(e);return c===1?this.fixedWindowCT(e,r,n):this.wnafCachedCT(this.getWnafPrecomputes(c,e,n,o),r)}mulCT(e,r,n){return this.validateMulInput(e,r),this.runCT(e,r,this.bits,n)}mulCTBlinded(e,r,n){if(this.validateMulInput(e,r),this.randomBytes===void 0)throw new Error("randomBytes is required for scalar blinding");let o=this.Point.Fn.BITS+Ni,c=this.randomBytes(po);if(!It(c)||c.length!==po)throw new Error("randomBytes returned invalid byte array");c[0]=c[0]&63|128;let i=r+De(c)*this.Point.Fn.ORDER;return this.runCT(e,i,o,n)}fixedWindowCT(e,r,n){let o=_l,c=1<<o,i=en(o),a=new Array(c);a[0]=this.ZERO;for(let u=1;u<c;u++)a[u]=a[u-1].add(e);let l=Math.ceil(n/o),d=this.ZERO;for(let u=l-1;u>=0;u--){if(u!==l-1)for(let f=0;f<o;f++)d=d.double();let h=Number(r>>BigInt(u*o)&i),s=a[0];for(let f=1;f<c;f++)s=f===h?a[f]:s;d=d.add(s)}return{p:d,f:d}}shouldBlind(e,r){return this.randomBytes===void 0?!1:r===tn?!0:e!==this.BASE?!1:(this.baseCanBeBlinded===void 0&&(this.baseCanBeBlinded=this.mulUnsafe(this.BASE,this.Point.Fn.ORDER).is0()),this.baseCanBeBlinded)}mulSecret(e,r,n,o){return this.shouldBlind(e,n)?this.mulCTBlinded(e,r,o):this.mulCT(e,r,o)}mulUnsafe(e,r,n){if(this.assertPoint(e),!We(r))throw new Error("invalid scalar");let o=go(e);if(o===1||r>=this.Point.Fn.ORDER)return $n(this.Point,[e],[r],!0);let c=this.getWnafPrecomputes(o,e,this.bits,n);return this.wnafCachedCT(c,r).p}setWindowSize(e,r){this.assertPoint(e),Dl(r,this.bits);let n=Math.ceil((this.bits+Ni)/r)+1;jl(n*2**(r-1),this.Point.Fp.BYTES),Ri.set(e,r),this.wnafPrecomputes.delete(e)}hasWindowSize(e){return go(e)!==1}};function $n(t,e,r,n=!1){if(Mt(t),Si(e,t),Ce(n,"allowOversized"),zl(r,t.Fn,n?t.Fn.ORDER**Rl:void 0),e.length!==r.length)throw new Error("arrays of points and scalars must have equal length");let o=e.map(i=>Pl(i,4)),c=r.map(i=>Ul(i,4));return ql(t.ZERO,o,c)}function Li(t,e,r){if(e){if(e.ORDER!==t)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return Ht(e),e}else return Lt(t,{isLE:r})}function _i(t,e,r={},n){if(t!=="weierstrass"&&t!=="edwards")throw new Error('expected curve type "weierstrass" or "edwards"');if(n===void 0&&(n=t==="edwards"),!e||typeof e!="object")throw new Error(`expected valid ${t} CURVE object`);Re(r);let o=t==="weierstrass"?"b":"d",c={};for(let l of["p","n","h","Gx","Gy","a",o]){let d=he(e,l);d!==void 0&&(c[l]=d)}for(let l of["p","n","h"]){let d=c[l];if(!(We(d)&&d!==mo))throw new Error(`CURVE.${l} must be positive bigint`)}let i=Li(c.p,he(r,"Fp"),n),a=Li(c.n,he(r,"Fn"),n);for(let l of["Gx","Gy","a",o])if(!i.isValid(c[l]))throw new Error(`CURVE.${l} must be valid field element of CURVE.Fp`);return e=Object.freeze({...e,...c}),{CURVE:e,Fp:i,Fn:a}}function Di(t,e){return function(n){let o=t(n);return{secretKey:o,publicKey:e(o)}}}var Zn=class{constructor(e,r){A(this,"oHash");A(this,"iHash");A(this,"blockLen");A(this,"outputLen");A(this,"canXOF",!1);A(this,"finished",!1);A(this,"destroyed",!1);if(Ln(e),ke(r,void 0,"key"),this.iHash=e.create(),typeof this.iHash.update!="function")throw new Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let n=this.blockLen,o=new Uint8Array(n),c,i;try{if(r.length>n){let a=e.create();try{c=new Uint8Array(Hn(a.outputLen)),a.update(r).digestInto(c)}finally{a.destroy()}}o.set(c??r);for(let a=0;a<o.length;a++)o[a]^=54;this.iHash.update(o),this.oHash=i=e.create();for(let a=0;a<o.length;a++)o[a]^=106;i.update(o)}catch(a){throw this.iHash.destroy(),i?.destroy(),a}finally{Je(o),c&&Je(c)}}update(e){return pt(this),this.iHash.update(e),this}digestInto(e){pt(this),Mn(e,this),this.finished=!0;let r=e.subarray(0,this.outputLen);this.iHash.digestInto(r),this.oHash.update(r),this.oHash.digestInto(r),this.destroy()}digest(){return pt(this),ai(this)}_cloneInto(e){let r=e;e||(e=Object.create(Object.getPrototypeOf(this),{}));let{oHash:n,iHash:o,finished:c,destroyed:i,blockLen:a,outputLen:l,canXOF:d}=this;return e=e,e.finished=c,e.destroyed=i,e.blockLen=a,e.outputLen=l,e.canXOF=d,e.oHash=n._cloneInto(r?.oHash),e.iHash=o._cloneInto(r?.iHash),e}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},nn=(()=>{let t=((e,r,n)=>oi(new Zn(e,r),n));return t.create=(e,r)=>new Zn(e,r),t})();var Kl=BigInt(0),yo=class extends Error{constructor(e=""){super(e)}},qe={Err:yo,_tlv:{encode:(t,e)=>{let{Err:r}=qe;if(Qt(t,"tag"),t<0||t>255)throw new r("tlv.encode: wrong tag");if(gi(e,"data"),e.length&1)throw new r("tlv.encode: unpadded data");let n=e.length/2,o=Wt(n);if(o.length/2&128)throw new r("tlv.encode: long form length too big");let c=n>127?Wt(o.length/2|128):"";return Wt(t)+c+o+e},decode(t,e){let{Err:r}=qe;e=me(e,void 0,"DER data");let n=0;if(t<0||t>255)throw new r("tlv.decode: wrong tag");if(e.length<2||e[n++]!==t)throw new r("tlv.decode: wrong tlv");let o=e[n++],c=!!(o&128),i=0;if(!c)i=o;else{let l=o&127;if(!l)throw new r("tlv.decode(long): indefinite length not supported");if(l>4)throw new r("tlv.decode(long): byte length is too big");let d=e.subarray(n,n+l);if(d.length!==l)throw new r("tlv.decode: length bytes not complete");if(d[0]===0)throw new r("tlv.decode(long): zero leftmost byte");for(let u of d)i=i<<8|u;if(n+=l,i<128)throw new r("tlv.decode(long): not minimal encoding")}let a=e.subarray(n,n+i);if(a.length!==i)throw new r("tlv.decode: wrong value length");return{v:a,l:e.subarray(n+i)}}},_int:{encode(t){let{Err:e}=qe;if(Fn(t),t<Kl)throw new e("integer: negative integers are not allowed");let r=Wt(t);if(Number.parseInt(r[0],16)&8&&(r="00"+r),r.length&1)throw new e("unexpected DER parsing assertion: unpadded hex");return r},decode(t){let{Err:e}=qe;if(t.length<1)throw new e("invalid signature integer: empty");if(t[0]&128)throw new e("invalid signature integer: negative");if(t.length>1&&t[0]===0&&!(t[1]&128))throw new e("invalid signature integer: unnecessary leading zero");return De(t)}},toSig(t,e){let{Err:r,_int:n,_tlv:o}=qe;if(e!==void 0&&(et(e,"maxScalarBytes"),e<1))throw new r("invalid signature: maxScalarBytes must be positive");let c=me(t,void 0,"signature"),{v:i,l:a}=o.decode(48,c);if(a.length)throw new r("invalid signature: left bytes after parsing");let{v:l,l:d}=o.decode(2,i),{v:u,l:h}=o.decode(2,d);if(h.length)throw new r("invalid signature: left bytes after parsing");if(e!==void 0&&(l.length>e||u.length>e))throw new r("invalid signature: integer too large");return{r:n.decode(l),s:n.decode(u)}},hexFromSig(t){let{_tlv:e,_int:r}=qe;Re(t,{r:"bigint",s:"bigint"},{},"sig");let n=e.encode(2,r.encode(t.r)),o=e.encode(2,r.encode(t.s)),c=n+o;return e.encode(48,c)}},Xn=(Object.freeze(qe._tlv),Object.freeze(qe._int),Object.freeze(qe));var ji=(t,e)=>(t+(t>=0?e:-e)/zi)/e;function Vl(t,e,r){co("scalar",t,Ke,r);let[[n,o],[c,i]]=e,a=ji(i*t,r),l=ji(-o*t,r),d=t-a*n-l*c,u=-a*o-l*i,h=d<Ke,s=u<Ke;h&&(d=-d),s&&(u=-u);let f=en(Math.ceil(Nt(r)/2))+wt;if(d<Ke||d>=f||u<Ke||u>=f)throw new Error("splitScalar (endomorphism): failed for k");return{k1neg:h,k1:d,k2neg:s,k2:u}}function ko(t){if(typeof t!="string")throw new TypeError("Signature format must be a string, got type="+typeof t);if(!["compact","recovered","der"].includes(t))throw new RangeError('Signature format must be "compact", "recovered", or "der"');return t}function wo(t,e){Re(t);let r={};for(let n of Object.keys(e)){let o=he(t,n);r[n]=o===void 0?e[n]:o}return Ce(r.lowS,"lowS"),Ce(r.prehash,"prehash"),r.format!==void 0&&ko(r.format),r}var Ke=BigInt(0),wt=BigInt(1),zi=BigInt(2),Jn=BigInt(3),Gl=BigInt(4);function Pi(t,e={}){let r=_i("weierstrass",t,e),n=r.Fp,o=r.Fn,c=r.CURVE,{h:i,n:a}=c;Re(e,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object",randomBytes:"function"});let l=he(e,"endo"),d=he(e,"allowInfinityPoint"),u=he(e,"clearCofactor"),h=he(e,"isTorsionFree"),s=he(e,"fromBytes"),f=he(e,"toBytes"),C=he(e,"randomBytes")??Un,x;if(l){let m=he(l,"beta"),p=he(l,"basises");if(!n.is0(c.a)||typeof m!="bigint"||!Array.isArray(p))throw new Error('invalid endo: expected "beta": bigint and "basises": array');x={beta:m,basises:p.map(b=>[...b])}}let v=Fi(n,o);function O(){if(!n.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function H(m,p,b){if(p.is0()){if(!d)throw new RangeError("bad point: ZERO");return Uint8Array.of(0)}let{x:E,y:N}=p.toAffine(),S=n.toBytes(E);if(Ce(b,"isCompressed"),b){O();let L=!n.isOdd(N);return Fe(Ui(L),S)}else return Fe(Uint8Array.of(4),S,n.toBytes(N))}function P(m){me(m,void 0,"Point");let{publicKey:p,publicKeyUncompressed:b}=v,E=m.length,N=m[0],S=m.subarray(1);if(d&&E===1&&N===0)return{x:n.ZERO,y:n.ZERO};if(E===p&&(N===2||N===3)){let L=n.fromBytes(S);if(!n.isValid(L))throw new RangeError("bad point: is not on curve, wrong x");let R=y(L),z;try{z=n.sqrt(R)}catch(U){let Q=U instanceof Error?": "+U.message:"";throw new RangeError("bad point: is not on curve, sqrt error"+Q)}if(n.is0(z))throw new RangeError("bad point: y=0");O();let X=n.isOdd(z);return(N&1)===1!==X&&(z=n.neg(z)),{x:L,y:z}}else if(E===b&&N===4){let L=n.BYTES,R=n.fromBytes(S.subarray(0,L)),z=n.fromBytes(S.subarray(L,L*2));if(!B(R,z))throw new RangeError("bad point: is not on curve");if(n.is0(z))throw new RangeError("bad point: y=0");return{x:R,y:z}}else throw new RangeError(`bad point: got length ${E}, expected compressed=${p} or uncompressed=${b}`)}let ne=f===void 0?H:f,Y=s===void 0?P:s,se=n.mul(c.b,Jn),T=n.is0(c.a)?m=>n.ZERO:m=>n.mul(c.a,m),k=n.eql(c.a,n.neg(n.mul(n.ONE,Jn))),g=c.b;function y(m){let p=n.sqr(m),b=n.mul(p,m);return n.add(n.add(b,n.mul(m,c.a)),c.b)}function B(m,p){let b=n.sqr(p),E=y(m);return n.eql(b,E)}if(!B(c.Gx,c.Gy))throw new Error("bad curve params: generator point");let M=n.mul(n.pow(c.a,Jn),Gl),j=n.mul(n.sqr(c.b),BigInt(27));if(n.is0(n.add(M,j)))throw new Error("bad curve params: a or b");function q(m,p,b=!1){if(!n.isValid(p)||b&&n.is0(p))throw new RangeError(`bad point coordinate ${m}`);return typeof p=="object"&&p!==null?n.create(p):p}function $(m){if(!(m instanceof F))throw new Error("Weierstrass Point expected")}function Z(m){if(!x||!x.basises)throw new Error("no endo");return Vl(m,x.basises,o.ORDER)}function D(m,p,b,E){if(!o.isValid(E))throw new RangeError("invalid scalar: out of range");if(x){let{k1neg:N,k1:S,k2neg:L,k2:R}=Z(E),z=new F(n.mul(b.X,x.beta),b.Y,b.Z);m.push(N?b.negate():b,L?z.negate():z),p.push(S,R)}else m.push(b),p.push(E)}let V=new WeakSet,I=class I{constructor(p,b,E){A(this,"X");A(this,"Y");A(this,"Z");this.X=q("x",p),this.Y=q("y",b,!0),this.Z=q("z",E),Object.freeze(this)}static CURVE(){return c}static fromAffine(p){let{x:b,y:E}=p||{};if(!p||!n.isValid(b)||!n.isValid(E))throw new Error("invalid affine point");if(p instanceof I)throw new Error("projective point not allowed");return n.is0(b)&&n.is0(E)?I.ZERO:new I(b,E,n.ONE)}static fromBytes(p){let b=I.fromAffine(Y(me(p,void 0,"point")));return b.assertValidity(),b}static fromHex(p){return I.fromBytes(Pn(p))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(p=6,b=!0){return Ce(b,"isLazy"),ce.setWindowSize(this,p),b||this.multiply(Jn),this}assertValidity(){let p=this;if(p.is0()){if(d&&n.is0(p.X)&&n.is0(p.Z))return;throw new RangeError("bad point: ZERO")}if(V.has(p))return;let{X:b,Y:E,Z:N}=p,S=n.sqr(N),L=n.mul(n.sqr(E),N),R=n.mul(n.sqr(b),b),z=n.add(n.add(R,T(n.mul(b,S))),n.mul(c.b,n.mul(S,N)));if(!n.eql(L,z))throw new RangeError("bad point: equation left != right");if(!p.isTorsionFree())throw new RangeError("bad point: not in prime-order subgroup");V.add(p)}hasEvenY(){let{y:p}=this.toAffine();if(!n.isOdd)throw new Error("Field doesn't support isOdd");return!n.isOdd(p)}equals(p){$(p);let{X:b,Y:E,Z:N}=this,{X:S,Y:L,Z:R}=p,z=n.eql(n.mul(b,R),n.mul(S,N)),X=n.eql(n.mul(E,R),n.mul(L,N));return z&&X}negate(){return new I(this.X,n.neg(this.Y),this.Z)}double(){let{X:p,Y:b,Z:E}=this;if(k){let U=n.sqr(p),Q=n.sqr(b),J=n.sqr(E),ee=n.mul(p,b);ee=n.addN(ee,ee);let _=n.mul(p,E);_=n.addN(_,_);let K=n.mul(g,J);K=n.subN(K,_);let W=n.addN(K,K);return K=n.addN(W,K),W=n.subN(Q,K),K=n.addN(Q,K),K=n.mul(W,K),W=n.mul(W,ee),ee=n.addN(J,J),J=n.addN(J,ee),_=n.mul(g,_),_=n.subN(_,J),_=n.subN(_,U),ee=n.addN(_,_),_=n.addN(_,ee),ee=n.addN(U,U),U=n.addN(ee,U),U=n.subN(U,J),U=n.mul(U,_),K=n.add(K,U),U=n.mul(b,E),U=n.addN(U,U),_=n.mul(U,_),W=n.sub(W,_),_=n.mul(U,Q),_=n.add(_,_),_=n.add(_,_),new I(W,K,_)}let N=n.ZERO,S=n.ZERO,L=n.ZERO,R=n.mul(p,p),z=n.mul(b,b),X=n.mul(E,E),G=n.mul(p,b);return G=n.add(G,G),L=n.mul(p,E),L=n.add(L,L),N=T(L),S=n.mul(se,X),S=n.add(N,S),N=n.sub(z,S),S=n.add(z,S),S=n.mul(N,S),N=n.mul(G,N),L=n.mul(se,L),X=T(X),G=n.sub(R,X),G=T(G),G=n.add(G,L),L=n.add(R,R),R=n.add(L,R),R=n.add(R,X),R=n.mul(R,G),S=n.add(S,R),X=n.mul(b,E),X=n.add(X,X),R=n.mul(X,G),N=n.sub(N,R),L=n.mul(X,z),L=n.add(L,L),L=n.add(L,L),new I(N,S,L)}add(p){$(p);let{X:b,Y:E,Z:N}=this,{X:S,Y:L,Z:R}=p;if(k){let W=n.mul(b,S),ae=n.mul(E,L),ie=n.mul(N,R),xe=n.addN(b,E),fe=n.addN(S,L);xe=n.mul(xe,fe),fe=n.addN(W,ae),xe=n.subN(xe,fe),fe=n.addN(E,N);let te=n.addN(L,R);fe=n.mul(fe,te),te=n.addN(ae,ie),fe=n.subN(fe,te),te=n.addN(b,N);let re=n.addN(S,R);te=n.mul(te,re),re=n.addN(W,ie),re=n.subN(te,re);let ge=n.mul(g,ie);return te=n.subN(re,ge),ge=n.addN(te,te),te=n.addN(te,ge),ge=n.subN(ae,te),te=n.addN(ae,te),re=n.mul(g,re),ae=n.addN(ie,ie),ie=n.addN(ae,ie),re=n.subN(re,ie),re=n.subN(re,W),ae=n.addN(re,re),re=n.addN(ae,re),ae=n.addN(W,W),W=n.addN(ae,W),W=n.subN(W,ie),ae=n.mul(fe,re),ie=n.mul(W,re),re=n.mul(te,ge),re=n.add(re,ie),te=n.mul(xe,te),te=n.sub(te,ae),ge=n.mul(fe,ge),ae=n.mul(xe,W),ge=n.add(ge,ae),new I(te,re,ge)}let z=n.ZERO,X=n.ZERO,G=n.ZERO,U=n.mul(b,S),Q=n.mul(E,L),J=n.mul(N,R),ee=n.add(b,E),_=n.add(S,L);ee=n.mul(ee,_),_=n.add(U,Q),ee=n.sub(ee,_),_=n.add(b,N);let K=n.add(S,R);return _=n.mul(_,K),K=n.add(U,J),_=n.sub(_,K),K=n.add(E,N),z=n.add(L,R),K=n.mul(K,z),z=n.add(Q,J),K=n.sub(K,z),G=T(_),z=n.mul(se,J),G=n.add(z,G),z=n.sub(Q,G),G=n.add(Q,G),X=n.mul(z,G),Q=n.add(U,U),Q=n.add(Q,U),J=T(J),_=n.mul(se,_),Q=n.add(Q,J),J=n.sub(U,J),J=T(J),_=n.add(_,J),U=n.mul(Q,_),X=n.add(X,U),U=n.mul(K,_),z=n.mul(ee,z),z=n.sub(z,U),U=n.mul(ee,Q),G=n.mul(K,G),G=n.add(G,U),new I(z,X,G)}subtract(p){return $(p),this.add(p.negate())}is0(){return this.equals(I.ZERO)}multiply(p){if(!o.isValidNot0(p))throw new RangeError("invalid scalar: out of range");let{p:b,f:E}=ce.mulSecret(this,p,i,le);return le([b,E])[0]}multiplyUnsafe(p){let b=this,E=p;if(!o.isValid(E))throw new RangeError("invalid scalar: out of range");if(E===Ke||b.is0())return I.ZERO;if(E===wt)return b;if(ce.hasWindowSize(this))return ce.mulUnsafe(b,E,le);let N=[],S=[];return D(N,S,b,E),$n(I,N,S)}mulAddUnsafe(p,b,E){$(b);let N=[],S=[];return D(N,S,this,p),D(N,S,b,E),$n(I,N,S)}toAffine(p){let b=this,E=p;if(E!=null&&!n.isValid(E))throw new RangeError('"invertedZ" expected valid field element');let{X:N,Y:S,Z:L}=b;if(n.eql(L,n.ONE))return{x:N,y:S};let R=b.is0();E==null&&(E=R?n.ONE:n.inv(L));let z=n.mul(N,E),X=n.mul(S,E),G=n.mul(L,E);if(R)return{x:n.ZERO,y:n.ZERO};if(!n.eql(G,n.ONE))throw new Error("invZ was invalid");return{x:z,y:X}}isTorsionFree(){return i===wt?!0:h?h(I,this):ce.mulUnsafe(this,a).is0()}clearCofactor(){return i===wt?this:u?u(I,this):i<o.ORDER?this.multiplyUnsafe(i):ce.mulUnsafe(this,i,le)}isSmallOrder(){return i===wt?this.is0():this.clearCofactor().is0()}toBytes(p=!0){return Ce(p,"isCompressed"),this.assertValidity(),ne(I,this,p)}toHex(p=!0){return oo(this.toBytes(p))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}};A(I,"BASE",new I(c.Gx,c.Gy,n.ONE)),A(I,"ZERO",new I(n.ZERO,n.ONE,n.ZERO)),A(I,"Fp",n),A(I,"Fn",o);let F=I,le=m=>Mi(F,m),ce=new Yn(F,C);return ce.bits>=6&&F.BASE.precompute(6),Object.freeze(F.prototype),Object.freeze(F),F}function Ui(t){return Uint8Array.of(t?2:3)}function Fi(t,e){return{secretKey:e.BYTES,publicKey:1+t.BYTES,publicKeyUncompressed:1+2*t.BYTES,publicKeyHasPrefix:!0,signature:2*e.BYTES}}function Yl(t,e={}){Mt(t),Re(e,{},{randomBytes:"function"});let{Fn:r}=t,n=he(e,"randomBytes")??Un,o=Object.assign(Fi(t.Fp,r),{seed:Math.max(Vn(r.ORDER),16)});function c(f){try{let C=r.fromBytes(f);return r.isValidNot0(C)}catch{return!1}}function i(f,C){let{publicKey:x,publicKeyUncompressed:v}=o;C!==void 0&&Ce(C,"isCompressed");try{let O=f.length;return C===!0&&O!==x||C===!1&&O!==v?!1:!t.fromBytes(f).is0()}catch{return!1}}function a(f){return f=f===void 0?n(o.seed):f,Gn(me(f,o.seed,"seed"),r.ORDER)}function l(f,C=!0){return t.BASE.multiply(r.fromBytes(f)).toBytes(C)}function d(f){let{secretKey:C,publicKey:x,publicKeyUncompressed:v}=o,O=r._lengths;if(!It(f))return;let H=me(f,void 0,"key").length,P=H===x||H===v,ne=H===C||!!O?.includes(H);if(!(P&&ne))return P}function u(f,C,x=!0){if(d(f)===!0)throw new Error("first arg must be private key");if(d(C)===!1)throw new Error("second arg must be public key");let v=r.fromBytes(f),O=t.fromBytes(C);if(O.is0())throw new Error("invalid public key: point at infinity");return O.multiply(v).toBytes(x)}let h={isValidSecretKey:c,isValidPublicKey:i,randomSecretKey:a},s=Di(a,l);return Object.freeze(h),Object.freeze(o),Object.freeze({getPublicKey:l,getSharedSecret:u,keygen:s,Point:t,utils:h,lengths:o})}function qi(t,e,r={}){Mt(t);let n=e;Ln(n),Re(r,{},{hmac:"function",lowS:"boolean",randomBytes:"function",bits2int:"function",bits2int_modN:"function"});let o=Object.create(null);for(let I of["hmac","lowS","randomBytes","bits2int","bits2int_modN"]){let m=he(r,I);m!==void 0&&(o[I]=m)}let c=o.randomBytes===void 0?Un:o.randomBytes,i=o.hmac===void 0?(I,m)=>nn(n,I,m):o.hmac,{Fp:a,Fn:l}=t,{ORDER:d,BITS:u}=l,h=Vn(d),s=bo(c,h),{keygen:f,getPublicKey:C,getSharedSecret:x,utils:v,lengths:O}=Yl(t,o),H={prehash:!0,lowS:typeof o.lowS=="boolean"?o.lowS:!0,format:"compact",extraEntropy:!1},P=d*zi+wt<a.ORDER;function ne(I){let m=d>>wt;return I>m}function Y(I,m){if(!l.isValidNot0(m))throw new Error(`invalid signature ${I}: out of range 1..Point.Fn.ORDER`);return m}function se(){if(!a.isOdd)throw new Error("Field doesn't support isOdd")}function T(I,m,p){return se(),(I===p?0:2)|Number(a.isOdd(m))}function k(){if(P)throw new Error('"recovered" sig type is not supported for cofactor >2 curves')}function g(I,m){ko(m);let p=O.signature,b=m==="compact"?p:m==="recovered"?p+1:void 0;return me(I,b)}class y{constructor(m,p,b){A(this,"r");A(this,"s");A(this,"recovery");if(this.r=Y("r",m),this.s=Y("s",p),b!=null){if(k(),![0,1,2,3].includes(b))throw new Error("invalid recovery id");this.recovery=b}Object.freeze(this)}static fromBytes(m,p=H.format){g(m,p);let b;if(p==="der"){if(m.length>2*l.BYTES+16)throw new Xn.Err("invalid signature: DER signature too long");let{r:L,s:R}=Xn.toSig(me(m),l.BYTES+1);return new y(L,R)}p==="recovered"&&(b=m[0],p="compact",m=m.subarray(1));let E=O.signature/2,N=m.subarray(0,E),S=m.subarray(E,E*2);return new y(l.fromBytes(N),l.fromBytes(S),b)}static fromHex(m,p){return this.fromBytes(Pn(m),p)}assertRecovery(){let{recovery:m}=this;if(m==null)throw new Error("invalid recovery id: must be present");return m}addRecoveryBit(m){return new y(this.r,this.s,m)}recoverPublicKey(m){let{r:p,s:b}=this,E=this.assertRecovery(),N=E===2||E===3?p+d:p;if(!a.isValid(N))throw new Error("invalid recovery id: sig.r+curve.n != R.x");let S=a.toBytes(N),L=t.fromBytes(Fe(Ui((E&1)===0),S)),R=l.inv(N),z=M(me(m,void 0,"msgHash")),X=l.create(-z*R),G=l.create(b*R),U=t.BASE.mulAddUnsafe(X,L,G);if(U.is0())throw new Error("invalid recovery: point at infinify");return U.assertValidity(),U}hasHighS(){return ne(this.s)}toBytes(m=H.format){if(ko(m),m==="der")return Pn(Xn.hexFromSig(this));let{r:p,s:b}=this,E=l.toBytes(p),N=l.toBytes(b);return m==="recovered"?(k(),Fe(Uint8Array.of(this.assertRecovery()),E,N)):Fe(E,N)}toHex(m){return oo(this.toBytes(m))}}Object.freeze(y.prototype),Object.freeze(y);let B=o.bits2int===void 0?function(m){if(m.length>8192)throw new Error("input is too large");let p=De(m),b=m.length*8-u;return b>0?p>>BigInt(b):p}:o.bits2int,M=o.bits2int_modN===void 0?function(m){return l.create(B(m))}:o.bits2int_modN,j=en(u);function q(I){return co("num < 2^"+u,I,Ke,j),l.toBytes(I)}function $(I,m){return me(I,void 0,"message"),m?me(n(I),void 0,"prehashed message"):I}function Z(I,m,p){let{lowS:b,prehash:E,extraEntropy:N,format:S}=wo(p,H);I=$(I,E);let L=M(I),R=l.fromBytes(m);if(!l.isValidNot0(R))throw new Error("invalid private key");let z=[q(R),q(L)];if(N!==!1){let Q=N===!0?c(O.secretKey):N;z.push(me(Q,void 0,"extraEntropy"))}let X=Fe(...z),G=L;function U(Q){let J=B(Q);if(!l.isValidNot0(J))return;let ee=t.BASE.multiply(J).toAffine(),_=l.create(ee.x);if(_===Ke)return;let K;if(s!==void 0){let ie=De(Gn(s(h),d)),xe=l.inv(l.mul(ie,J)),fe=l.mul(ie,G),te=l.mul(ie,R);K=l.create(xe*l.create(fe+te*_))}else{let ie=Ci(J,d);K=l.create(ie*l.create(G+_*R))}if(K===Ke)return;let W=T(ee.x,ee.y,_),ae=K;return b&&ne(K)&&(ae=l.neg(K),W^=1),new y(_,ae,P?void 0:W)}return{seed:X,k2sig:U,format:S}}function D(I,m,p={}){let{seed:b,k2sig:E,format:N}=Z(I,m,p);return bi(n.outputLen,l.BYTES,i)(b,E).toBytes(N)}let V;function F(){if(V!==void 0)return V;let I=[],m=[[t.BASE,!0],[t.BASE,!1],[t.ZERO,!0]];for(let[p,b]of m)try{let E=p.toBytes(b).length;I.includes(E)||I.push(E)}catch{}return V=I}function le(I,m,p,b={}){let{lowS:E,prehash:N,format:S}=wo(b,H);p=me(p,void 0,"publicKey");let L=F();if(!L.includes(p.length))throw new RangeError(`"publicKey" expected Uint8Array of length ${L.join(" or ")}, got length=${p.length}`);if(m=$(m,N),!It(I)){let R=I instanceof y?", use sig.toBytes()":"";throw new TypeError("verify expects Uint8Array signature"+R)}g(I,S);try{let R=y.fromBytes(I,S),z=t.fromBytes(p);if(z.is0()||E&&R.hasHighS())return!1;let{r:X,s:G}=R,U=M(m),Q=l.inv(G),J=l.create(U*Q),ee=l.create(X*Q),_=t.BASE.mulAddUnsafe(J,z,ee);if(_.is0())return!1;let K=_.toAffine();return!(l.create(K.x)!==X||S==="recovered"&&R.recovery!==T(K.x,K.y,X))}catch{return!1}}function ce(I,m,p={}){let{prehash:b}=wo(p,H);return m=$(m,b),y.fromBytes(I,"recovered").recoverPublicKey(m).toBytes()}return Object.freeze({keygen:f,getPublicKey:C,getSharedSecret:x,utils:v,lengths:O,Point:t,sign:D,verify:le,recoverPublicKey:ce,Signature:y,hash:n})}var vo={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},$l={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]};var Ki=BigInt(2);function Zl(t){let e=vo.p,r=BigInt(3),n=BigInt(6),o=BigInt(11),c=BigInt(22),i=BigInt(23),a=BigInt(44),l=BigInt(88),d=t*t*t%e,u=d*d*t%e,h=He(u,r,e)*u%e,s=He(h,r,e)*u%e,f=He(s,Ki,e)*d%e,C=He(f,o,e)*f%e,x=He(C,c,e)*C%e,v=He(x,a,e)*x%e,O=He(v,l,e)*v%e,H=He(O,a,e)*x%e,P=He(H,r,e)*u%e,ne=He(P,i,e)*C%e,Y=He(ne,n,e)*d%e,se=He(Y,Ki,e);if(!xo.eql(xo.sqr(se),t))throw new Error("Cannot find square root");return se}var xo=Lt(vo.p,{sqrt:Zl}),Xl=Pi(vo,{Fp:xo,endo:$l}),St=qi(Xl,Jt);var Eo=new Int32Array(new ArrayBuffer(64)),Vi=new Int32Array(32),Gi=new Int32Array(new ArrayBuffer(20)),Yi=Int32Array.from([1732584193,4023233417,2562383102,271733878,3285377520]);function Jl(t,e,r){t[e]=r,t[e+1]=r>>>8,t[e+2]=r>>>16,t[e+3]=r>>>24}function To(t,e){let r=t[0],n=r,o=t[1],c=o,i=t[2],a=i,l=t[3],d=l,u=t[4],h=u,s,f;s=(r+e[0]|0)+(o^(i^l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1352829926|0)+e[5]|0)+(c^(a|~d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[1]|0)+(o^(i^l))|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1352829926|0)+e[14]|0)+(c^(a|~d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[2]|0)+(o^(i^l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1352829926|0)+e[7]|0)+(c^(a|~d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[3]|0)+(o^(i^l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1352829926|0)+e[0]|0)+(c^(a|~d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[4]|0)+(o^(i^l))|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1352829926|0)+e[9]|0)+(c^(a|~d))|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[5]|0)+(o^(i^l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1352829926|0)+e[2]|0)+(c^(a|~d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[6]|0)+(o^(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1352829926|0)+e[11]|0)+(c^(a|~d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[7]|0)+(o^(i^l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1352829926|0)+e[4]|0)+(c^(a|~d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[8]|0)+(o^(i^l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1352829926|0)+e[13]|0)+(c^(a|~d))|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[9]|0)+(o^(i^l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1352829926|0)+e[6]|0)+(c^(a|~d))|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[10]|0)+(o^(i^l))|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1352829926|0)+e[15]|0)+(c^(a|~d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[11]|0)+(o^(i^l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1352829926|0)+e[8]|0)+(c^(a|~d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[12]|0)+(o^(i^l))|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1352829926|0)+e[1]|0)+(c^(a|~d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[13]|0)+(o^(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1352829926|0)+e[10]|0)+(c^(a|~d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[14]|0)+(o^(i^l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1352829926|0)+e[3]|0)+(c^(a|~d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[15]|0)+(o^(i^l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1352829926|0)+e[12]|0)+(c^(a|~d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[7]|0)+(l^o&(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1548603684|0)+e[6]|0)+(c&d|a&~d)|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[4]|0)+(l^o&(i^l))|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1548603684|0)+e[11]|0)+(c&d|a&~d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[13]|0)+(l^o&(i^l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1548603684|0)+e[3]|0)+(c&d|a&~d)|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[1]|0)+(l^o&(i^l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1548603684|0)+e[7]|0)+(c&d|a&~d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[10]|0)+(l^o&(i^l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1548603684|0)+e[0]|0)+(c&d|a&~d)|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[6]|0)+(l^o&(i^l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1548603684|0)+e[13]|0)+(c&d|a&~d)|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[15]|0)+(l^o&(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1548603684|0)+e[5]|0)+(c&d|a&~d)|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[3]|0)+(l^o&(i^l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1548603684|0)+e[10]|0)+(c&d|a&~d)|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[12]|0)+(l^o&(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1548603684|0)+e[14]|0)+(c&d|a&~d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[0]|0)+(l^o&(i^l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1548603684|0)+e[15]|0)+(c&d|a&~d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[9]|0)+(l^o&(i^l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1548603684|0)+e[8]|0)+(c&d|a&~d)|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[5]|0)+(l^o&(i^l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1548603684|0)+e[12]|0)+(c&d|a&~d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[2]|0)+(l^o&(i^l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1548603684|0)+e[4]|0)+(c&d|a&~d)|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[14]|0)+(l^o&(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1548603684|0)+e[9]|0)+(c&d|a&~d)|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[11]|0)+(l^o&(i^l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1548603684|0)+e[1]|0)+(c&d|a&~d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[8]|0)+(l^o&(i^l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1548603684|0)+e[2]|0)+(c&d|a&~d)|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[3]|0)+((o|~i)^l)|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1836072691|0)+e[15]|0)+((c|~a)^d)|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[10]|0)+((o|~i)^l)|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1836072691|0)+e[5]|0)+((c|~a)^d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[14]|0)+((o|~i)^l)|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1836072691|0)+e[1]|0)+((c|~a)^d)|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[4]|0)+((o|~i)^l)|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1836072691|0)+e[3]|0)+((c|~a)^d)|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[9]|0)+((o|~i)^l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1836072691|0)+e[7]|0)+((c|~a)^d)|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[15]|0)+((o|~i)^l)|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1836072691|0)+e[14]|0)+((c|~a)^d)|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[8]|0)+((o|~i)^l)|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1836072691|0)+e[6]|0)+((c|~a)^d)|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[1]|0)+((o|~i)^l)|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1836072691|0)+e[9]|0)+((c|~a)^d)|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[2]|0)+((o|~i)^l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1836072691|0)+e[11]|0)+((c|~a)^d)|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[7]|0)+((o|~i)^l)|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1836072691|0)+e[8]|0)+((c|~a)^d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[0]|0)+((o|~i)^l)|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1836072691|0)+e[12]|0)+((c|~a)^d)|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[6]|0)+((o|~i)^l)|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1836072691|0)+e[2]|0)+((c|~a)^d)|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[13]|0)+((o|~i)^l)|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1836072691|0)+e[10]|0)+((c|~a)^d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[11]|0)+((o|~i)^l)|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1836072691|0)+e[0]|0)+((c|~a)^d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[5]|0)+((o|~i)^l)|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1836072691|0)+e[4]|0)+((c|~a)^d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[12]|0)+((o|~i)^l)|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1836072691|0)+e[13]|0)+((c|~a)^d)|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[1]|0)+(o&l|i&~l)|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+2053994217|0)+e[8]|0)+(d^c&(a^d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[9]|0)+(o&l|i&~l)|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+2053994217|0)+e[6]|0)+(d^c&(a^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[11]|0)+(o&l|i&~l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+2053994217|0)+e[4]|0)+(d^c&(a^d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[10]|0)+(o&l|i&~l)|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+2053994217|0)+e[1]|0)+(d^c&(a^d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[0]|0)+(o&l|i&~l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+2053994217|0)+e[3]|0)+(d^c&(a^d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[8]|0)+(o&l|i&~l)|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+2053994217|0)+e[11]|0)+(d^c&(a^d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[12]|0)+(o&l|i&~l)|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+2053994217|0)+e[15]|0)+(d^c&(a^d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[4]|0)+(o&l|i&~l)|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+2053994217|0)+e[0]|0)+(d^c&(a^d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[13]|0)+(o&l|i&~l)|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+2053994217|0)+e[5]|0)+(d^c&(a^d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[3]|0)+(o&l|i&~l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+2053994217|0)+e[12]|0)+(d^c&(a^d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[7]|0)+(o&l|i&~l)|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+2053994217|0)+e[2]|0)+(d^c&(a^d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[15]|0)+(o&l|i&~l)|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+2053994217|0)+e[13]|0)+(d^c&(a^d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[14]|0)+(o&l|i&~l)|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+2053994217|0)+e[9]|0)+(d^c&(a^d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[5]|0)+(o&l|i&~l)|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+2053994217|0)+e[7]|0)+(d^c&(a^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[6]|0)+(o&l|i&~l)|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+2053994217|0)+e[10]|0)+(d^c&(a^d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[2]|0)+(o&l|i&~l)|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+2053994217|0)+e[14]|0)+(d^c&(a^d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[4]|0)+(o^(i|~l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(n+e[12]|0)+(c^(a^d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[0]|0)+(o^(i|~l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(n+e[15]|0)+(c^(a^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[5]|0)+(o^(i|~l))|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(n+e[10]|0)+(c^(a^d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[9]|0)+(o^(i|~l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(n+e[4]|0)+(c^(a^d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[7]|0)+(o^(i|~l))|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(n+e[1]|0)+(c^(a^d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[12]|0)+(o^(i|~l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(n+e[5]|0)+(c^(a^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[2]|0)+(o^(i|~l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(n+e[8]|0)+(c^(a^d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[10]|0)+(o^(i|~l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(n+e[7]|0)+(c^(a^d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[14]|0)+(o^(i|~l))|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(n+e[6]|0)+(c^(a^d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[1]|0)+(o^(i|~l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(n+e[2]|0)+(c^(a^d))|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[3]|0)+(o^(i|~l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(n+e[13]|0)+(c^(a^d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[8]|0)+(o^(i|~l))|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(n+e[14]|0)+(c^(a^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[11]|0)+(o^(i|~l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(n+e[0]|0)+(c^(a^d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[6]|0)+(o^(i|~l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(n+e[3]|0)+(c^(a^d))|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[15]|0)+(o^(i|~l))|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(n+e[9]|0)+(c^(a^d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[13]|0)+(o^(i|~l))|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(n+e[11]|0)+(c^(a^d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,f=(t[1]+i|0)+d|0,t[1]=(t[2]+l|0)+h|0,t[2]=(t[3]+u|0)+n|0,t[3]=(t[4]+r|0)+c|0,t[4]=(t[0]+o|0)+a|0,t[0]=f}function Ql(t,e,r,n){let o=0;for(;o+4<=e;o+=4)r[o>>>2]=t[o]|t[o+1]<<8|t[o+2]<<16|t[o+3]<<24;let c=0,i=0;for(;o<e;o++,i+=8)c|=t[o]<<i;r[o>>>2]=c|128<<i;let a=e>55;if(r[a?30:14]=e*8,n.set(Yi),To(n,r),a){for(let d=0;d<16;d++)r[d]=r[d+16];To(n,r)}let l=new Uint8Array(20);for(let d=0;d<5;d++)Jl(l,4*d,n[d]);return l}function Wl(t,e){try{return Ql(t,e,Vi,Gi)}finally{let r=e>55?32:16;for(let n=0;n<r;n++)Vi[n]=0;for(let n=0;n<5;n++)Gi[n]=0}}var Bo=class extends bt{constructor(){super(64,20,8,!0);A(this,"S",Yi.slice())}get(){return this.S}_cloneInto(r){return(r||(r=new this.constructor)).S.set(this.S),this._cloneIntoMeta(r)}process(r,n){for(let o=0;o<16;o++,n+=4)Eo[o]=r.getInt32(n,!0);To(this.S,Eo)}roundClean(){for(let r=0;r<16;r++)Eo[r]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let r=0;r<5;r++)this.S[r]=0}},ed=Xt(()=>new Bo);function td(t){return Zt(t,119,Wl)}var $i=td(ed);var nd=t=>Object.freeze(t());function rd(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in t&&t.BYTES_PER_ELEMENT===1}function rn(t){if(!rd(t))throw new TypeError("Uint8Array expected")}function Ji(t){if(typeof t!="function")throw new TypeError("function expected");return!0}function Qi(t,e){if(typeof e!="string")throw new TypeError(`${t}: string expected`);return!0}function od(t,e="number"){if(typeof t!="number")throw new TypeError(`${e}: expected number, got ${typeof t}`);if(!Number.isSafeInteger(t))throw new RangeError(`${e}: expected safe integer, got ${t}`)}function ad(...t){let e=c=>c,r=(c,i)=>a=>c(i(a)),n=t.map(c=>c.encode).reduceRight(r,e),o=t.map(c=>c.decode).reduce(r,e);return{encode:n,decode:o}}function id(...t){return ad(...t)}var Zi=(()=>{try{let t=new TextDecoder;return t.decode(Uint8Array.of(65,48,43,127))==="A0+"?t:void 0}catch{return}})(),Co=8192;function sd(t){let e=t.length;if(Zi!==void 0&&e>=12)return Zi.decode(t);if(e<=Co)return String.fromCharCode.apply(null,t);let r="";for(let n=0;n<e;n+=Co)r+=String.fromCharCode.apply(null,t.subarray(n,n+Co));return r}function cd(t,e){let r=t.length;if(r>128)throw new Error("alphabet: max 128 letters");let n=new Uint8Array(r),o=new Int8Array(128).fill(-1);for(let c=0;c<r;c++){let i=t.charCodeAt(c);if(t.codePointAt(c)!==i||i>127)throw new Error("alphabet: single-char ASCII letters only");n[c]=i,o[i]=c}if(e!==void 0)for(let c of Object.keys(e)){let i=c.charCodeAt(0),a=o[e[c].charCodeAt(0)];if(c.length!==1||i>127||a===void 0||a===-1)throw new Error(`alphabet: invalid alias ${c}`);o[i]=a}return{encode:c=>{let i=new Uint8Array(c.length);for(let a=0;a<c.length;a++){let l=c[a],d=n[l];if(d===void 0)throw new Error(`alphabet.encode: invalid digit ${l}`);i[a]=d}return sd(i)},decode:c=>{Qi("decode",c);let i=c.length,a=new Uint8Array(i);for(let l=0;l<i;l++){let d=c.charCodeAt(l),u=d<128?o[d]:-1;if(u===-1)throw new Error(`Unknown letter "${c[l]}". Allowed: ${t}`);a[l]=u}return a}}}function ld(t,e){if(od(t),t<=0)throw new RangeError(`checksum length must be positive: ${t}`);Ji(e);let r=e;return{encode(n){rn(n);let o=r(n).slice(0,t),c=new Uint8Array(n.length+t);return c.set(n),c.set(o,n.length),c},decode(n){rn(n);let o=n.slice(0,-t),c=n.slice(-t),i=r(o).slice(0,t);for(let a=0;a<t;a++)if(i[a]!==c[a])throw new Error("Invalid checksum");return o}}}var dd=656356768;var Xi=65536,ud=2048,fd=4096,hd=(t,e)=>({encode:r=>{rn(r);let n=r.length;if(n===0)return new Uint8Array(0);if(n>=Xi)throw new Error("invalid length");let o=0;for(;o<n-1&&r[o]===0;)o++;let c=Math.ceil(n/2),i=new Uint16Array(c),a=n&1;a&&(i[0]=r[0]);for(let C=a,x=a;C<n;C+=2,x++)i[x]=r[C]<<8|r[C+1];let l=[],d=0;for(;d<c;){let C=0;for(let x=d;x<c;x++){let v=C*65536+i[x],O=Math.floor(v/e);C=v-O*e,i[x]=O,O===0&&x===d&&d++}l.push(C)}let u=l.length-1,h=u*5;for(let C=l[u];h++,!(C<t);C=Math.floor(C/t));let s=new Uint8Array(o+h),f=s.length-1;for(let C=0;C<u;C++){let x=l[C];for(let v=0;v<5;v++)s[f--]=x%t,x=Math.floor(x/t)}for(let C=l[u];f>=o;C=Math.floor(C/t))s[f--]=C%t;return s},decode:r=>{rn(r);let n=r.length;if(n===0)return new Uint8Array(0);if(n>=Xi)throw new Error("invalid length");let o=0;for(;o<n-1&&r[o]===0;)o++;let c=new Uint16Array(Math.ceil(n*6/16)+1),i=0,a=0,l=n%5||5;for(;a<n;){let s=0,f=1;for(let x=a+l;a<x;a++){let v=r[a];if(v>=t)throw new Error(`invalid integer: ${v}`);s=s*t+v,f*=t}l=5;let C=s;for(let x=0;x<i;x++){let v=c[x]*f+C;C=Math.floor(v/65536),c[x]=v-C*65536}for(;C>0;C=Math.floor(C/65536))c[i++]=C%65536}let d=i===0?1:i*2-(c[i-1]<256?1:0),u=new Uint8Array(o+d),h=u.length-1;for(let s=0;s<i;s++){let f=c[s];u[h--]=f&255,h>=o&&(u[h--]=f>>8)}return u}}),pd=(t,e)=>{let r=cd(e);return{encode(n){if(rn(n),n.length>ud)throw new Error("invalid length");return r.encode(t.encode(n))},decode(n){if(Qi("baseN.decode",n),n.length>fd)throw new Error("invalid length");return t.decode(r.decode(n))}}},gd=hd(58,dd);var md=t=>pd(gd,t),bd=nd(()=>md("123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"));var Qn=t=>{Ji(t);let e=t;return id(ld(4,r=>e(e(r))),bd)};var on=St.Point,Rt=on.Fn,Ao=Qn(Jt),yd=Uint8Array.from("Bitcoin seed".split(""),t=>t.charCodeAt(0)),Oo={private:76066276,public:76067358},Wn=2147483648,Io=255,wd=t=>$i(Jt(t)),kd=t=>gt(t).getUint32(0,!1),nt=(t,e="number")=>{if(typeof t!="number")throw new TypeError(`"${e}" expected number, got type=${typeof t}`);if(!Number.isSafeInteger(t)||t<0||t>2**32-1)throw new RangeError(`"${e}" expected integer in range 0..2**32-1, got ${t}`);let r=new Uint8Array(4);return gt(r).setUint32(0,t,!1),r},No=(t,e="versions")=>{if(!(typeof t=="object"&&t!==null))throw new Error("versions must be an object");return nt(t.private,`${e}.private`),nt(t.public,`${e}.public`),t},er=class t{constructor(e){A(this,"versions");A(this,"depth",0);A(this,"index",0);A(this,"parentFingerprint",0);A(this,"_chainCode",null);A(this,"_privateKey");A(this,"_publicKey");A(this,"_pubHash");if(!e||typeof e!="object")throw new Error("HDKey.constructor must not be called directly");let r=e.depth??0,n=e.index??0,o=e.parentFingerprint??0;if(!Number.isSafeInteger(r)||r<0||r>Io)throw new RangeError("HDKey: depth must be an integer in range 0..255");if(nt(n,"index"),nt(o,"parentFingerprint"),r===0&&(n!==0||o!==0))throw new Error("HDKey: zero depth with non-zero index/parent fingerprint");if(this.versions=e.versions?No(e.versions):Oo,this.depth=r,e.chainCode&&ke(e.chainCode,32),this._chainCode=e.chainCode?Uint8Array.from(e.chainCode):null,this.index=n,this.parentFingerprint=o,e.publicKey&&e.privateKey)throw new Error("HDKey: publicKey and privateKey at same time.");if(e.privateKey){if(!St.utils.isValidSecretKey(e.privateKey))throw new Error("Invalid private key");this._privateKey=Uint8Array.from(e.privateKey),this._publicKey=St.getPublicKey(this._privateKey,!0)}else if(e.publicKey)this._publicKey=on.fromBytes(e.publicKey).toBytes(!0);else throw new Error("HDKey: no public or private key provided");this._pubHash=wd(this._publicKey)}get fingerprint(){if(!this._pubHash)throw new Error("No publicKey set!");return kd(this._pubHash)}get identifier(){return this._pubHash?Uint8Array.from(this._pubHash):void 0}get pubKeyHash(){return this._pubHash?Uint8Array.from(this._pubHash):void 0}get privateKey(){return this._privateKey?Uint8Array.from(this._privateKey):null}get publicKey(){return this._publicKey?Uint8Array.from(this._publicKey):null}get chainCode(){return this._chainCode?Uint8Array.from(this._chainCode):null}get privateExtendedKey(){let e=this._privateKey;if(!e)throw new Error("No private key");return Ao.encode(this.serialize(this.versions.private,mt(Uint8Array.of(0),e)))}get publicExtendedKey(){if(!this._publicKey)throw new Error("No public key");return Ao.encode(this.serialize(this.versions.public,this._publicKey))}static fromMasterSeed(e,r=Oo){if(ke(e),r=No(r),8*e.length<128||8*e.length>512)throw new RangeError("HDKey: seed length must be between 128 and 512 bits; 256 bits is advised, got "+e.length);let n=nn(ro,yd,e),o=n.slice(0,32),c=n.slice(32);return new t({versions:r,chainCode:c,privateKey:o})}static fromExtendedKey(e,r=Oo){r=No(r);let n=Ao.decode(e);if(n.length!==78)throw new Error(`HDKey: invalid extended key length: expected 78 bytes, got ${n.length}`);let o=gt(n),c=o.getUint32(0,!1),i={versions:r,depth:n[4],parentFingerprint:o.getUint32(5,!1),index:o.getUint32(9,!1),chainCode:n.slice(13,45)},a=n.slice(45),l=a[0]===0;if(c!==r[l?"private":"public"])throw new Error("Version mismatch");return l?new t({...i,privateKey:a.slice(1)}):new t({...i,publicKey:a})}static fromJSON(e){return t.fromExtendedKey("xpriv"in e?e.xpriv:e.xpub)}derive(e){if(!/^[mM]'?/.test(e))throw new Error('Path must start with "m" or "M"');if(/^[mM]'?$/.test(e))return this;let r=e.replace(/^[mM]'?\//,"").split("/");if(r.length>Io-this.depth)throw new Error("HDKey: path exceeds the serializable depth 255");let n=this;for(let o of r){let c=/^(\d+)('?)$/.exec(o),i=c&&c[1];if(!c||c.length!==3||typeof i!="string")throw new Error("invalid child index: "+o);let a=+i;if(!Number.isSafeInteger(a)||a>=Wn)throw new Error("Invalid index");c[2]==="'"&&(a+=Wn),n=n.deriveChild(a)}return n}deriveChild(e){return this._deriveChild(e)}_deriveChild(e,r){if(!this._publicKey||!this._chainCode)throw new Error("No publicKey or chainCode set");let n=nt(e,"index");if(e>=Wn){let u=this._privateKey;if(!u)throw new Error("Could not derive hardened child key");n=mt(Uint8Array.of(0),u,n)}else n=mt(this._publicKey,n);let o=r||nn(ro,this._chainCode,n);ke(o,64);let c=o.slice(0,32),i=o.slice(32),a={versions:this.versions,chainCode:i,depth:this.depth+1,parentFingerprint:this.fingerprint,index:e};if(a.depth>Io)throw new Error("HDKey: depth exceeds the serializable value 255");let l=()=>{let u=this._privateKey?4294967295:Wn-1;if(e>=u)throw new Error(`HDKey: cannot retry child derivation at index ${e}`);return this.deriveChild(e+1)},d=Rt.fromBytes(c,!0);if(!Rt.isValid(d))return l();if(this._privateKey){let u=Rt.create(Rt.fromBytes(this._privateKey)+d);if(!Rt.isValidNot0(u))return l();a.privateKey=Rt.toBytes(u)}else{let u=on.fromBytes(this._publicKey),h=d===0n?u:u.add(on.BASE.multiply(d));if(h.equals(on.ZERO))return l();a.publicKey=h.toBytes(!0)}return new t(a)}sign(e){if(!this._privateKey)throw new Error("No privateKey set!");return ke(e,32),St.sign(e,this._privateKey,{prehash:!1})}verify(e,r){if(ke(e,32),ke(r,64),!this._publicKey)throw new Error("No publicKey set!");return St.verify(r,e,this._publicKey,{prehash:!1})}wipePrivateData(){return this._privateKey&&(this._privateKey.fill(0),this._privateKey=void 0),this}toJSON(){return this.toPrivateJSON()}toPrivateJSON(){return{xpriv:this.privateExtendedKey,xpub:this.publicExtendedKey}}serialize(e,r){if(!this._chainCode)throw new Error("No chainCode set");return ke(r,33),mt(nt(e,"version"),new Uint8Array([this.depth]),nt(this.parentFingerprint,"parentFingerprint"),nt(this.index,"index"),this._chainCode,r)}};var xd=t=>t/2**32|0,vd=t=>t>>>0;function Wi(t,e,r,n){let o=xd(r),c=vd(r);t.setUint32(e,n?c:o,n),t.setUint32(e+4,n?o:c,n)}function tr(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in t&&t.BYTES_PER_ELEMENT===1}var an=t=>t?`"${t}" `:"";function Ae(t,e=""){if(typeof t!="number")throw new TypeError(an(e)+"expected number, got "+typeof t);if(!Number.isSafeInteger(t)||t<0)throw new RangeError(an(e)+"expected integer >= 0, got "+t);return t}function nr(t,e="outputLen"){if(Ae(t,e),t>=2**29)throw new RangeError(an(e)+"expected fewer than 2^29 bytes");return t}function ts(t,e=""){if(typeof t!="boolean")throw new TypeError(an(e)+"expected boolean, got type="+typeof t);return t}function je(t,e,r=""){if(tr(t)&&(e===void 0||t.length===e))return t;e!==void 0&&Ae(e,"length");let n=tr(t),o=e!==void 0?` of length ${e}`:"",c=n?`length=${t.length}`:`type=${typeof t}`,i=an(r)+"expected Uint8Array"+o+", got "+c;throw n?new RangeError(i):new TypeError(i)}function rr(t){if(typeof t!="function"||typeof t.create!="function")throw new TypeError("expected hash wrapped by utils.createHasher");if(Object.prototype.hasOwnProperty.call(t,"tupleMode")&&t.tupleMode)throw new TypeError("expected a byte-stream hash");if(Ae(t.outputLen),Ae(t.blockLen),t.outputLen<1||t.blockLen<1)throw new Error("hash blockLen / outputLen must be >= 1")}function kt(t,e=!0){if(e!==!0&&e!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof e);if(t.destroyed)throw new Error("hash was destroyed");if(e&&t.finished)throw new Error("digest() was already called")}function or(t,e){je(t,void 0,"output");let r=e.outputLen;if(!(t.length>=r))throw new RangeError('"output" expected length >= '+r)}function sn(...t){for(let e=0;e<t.length;e++)t[e].fill(0)}function Ho(t){return new DataView(t.buffer,t.byteOffset,t.byteLength)}var ns=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",Ed=Array.from({length:256},(t,e)=>e.toString(16).padStart(2,"0"));function ar(t){if(je(t),ns)return t.toHex();let e=[],r="";for(let n of t)e.push(Ed[n]),e.length===4096&&(r+=e.join(""),e.length=0);return r+e.join("")}function es(t){return t>=48&&t<=57?t-48:t>=65&&t<=70?t-55:t>=97&&t<=102?t-87:void 0}function Lo(t){if(typeof t!="string")throw new TypeError("hex string expected, got "+typeof t);if(ns)try{return Uint8Array.fromHex(t)}catch(o){throw o instanceof SyntaxError?new RangeError(o.message):o}let e=t.length,r=e/2;if(e%2)throw new RangeError("hex string expected, got unpadded hex of length "+e);let n=new Uint8Array(r);for(let o=0,c=0;o<r;o++,c+=2){let i=es(t.charCodeAt(c)),a=es(t.charCodeAt(c+1));if(i===void 0||a===void 0){let l=t[c]+t[c+1];throw new RangeError('hex string expected, got non-hex character "'+l+'" at index '+c)}n[o]=i*16+a}return n}function rs(...t){let e=0;for(let n=0;n<t.length;n++){let o=t[n];je(o),e+=o.length}let r=new Uint8Array(e);for(let n=0,o=0;n<t.length;n++){let c=t[n];r.set(c,o),o+=c.length}return r}function os(t,e){try{return nr(t.outputLen),t.update(e).digest()}catch(r){throw t.destroy(),r}}function as(t){let e;try{return e=new Uint8Array(nr(t.outputLen)),t.digestInto(e),e}catch(r){throw e&&sn(e),t.destroy(),r}}function ir(t,e,r,n=!1){let o=Uint8Array.prototype,c=Object.getPrototypeOf,i=ArrayBuffer.isView,a=Object.prototype.hasOwnProperty,l=Object.getOwnPropertyDescriptor(c(o),Symbol.toStringTag).get;return Object.freeze(Object.assign((u,h)=>n&&h!==void 0||!i(u)||c(u)!==o||l.call(u)!=="Uint8Array"||a.call(u,"length")||a.call(u,"buffer")||a.call(u,"byteOffset")||a.call(u,"byteLength")||u.length>e?t(u,h):r(u,u.length),t))}function Td(t,e,r){let n=e(void 0);return t.outputLen=n.outputLen,t.blockLen=n.blockLen,t.canXOF=n.canXOF,t.create=o=>e(o),r&&Object.assign(t,r),Object.freeze(t)}function sr(t,e){return Td((n,o)=>{let c=t(o);try{return c.update(n).digest()}catch(i){throw c.destroy(),i}},t,e)}function is(t=32){Ae(t,"bytesLength");let e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");if(t>65536)throw new RangeError(`"bytesLength" expected <= 65536, got ${t}`);return e.getRandomValues(new Uint8Array(t))}var ss=t=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,t])});var _t=class{constructor(e,r,n,o){A(this,"blockLen");A(this,"outputLen");A(this,"canXOF",!1);A(this,"padOffset");A(this,"isLE");A(this,"buffer");A(this,"view");A(this,"finished",!1);A(this,"length",0);A(this,"pos",0);A(this,"destroyed",!1);Ae(e,"blockLen"),Ae(r,"outputLen"),Ae(n,"padOffset"),ts(o,"isLE"),this.blockLen=e,this.outputLen=r,this.padOffset=n,this.isLE=o,this.buffer=new Uint8Array(e),this.view=Ho(this.buffer)}update(e){kt(this),je(e);let{view:r,buffer:n,blockLen:o}=this,c=e.length,i=!1;for(let a=0;a<c;){let l=Math.min(o-this.pos,c-a);if(l===o){if(c-a<2*o&&e.byteLength-a>=o){n.set(c===o?e:e.subarray(a,a+o)),this.process(r,0),n.fill(0),a+=o,i=!0;continue}let d=Ho(e);for(;o<=c-a;a+=o)this.process(d,a);i=!0;continue}n.set(a===0&&l===c?e:e.subarray(a,a+l),this.pos),this.pos+=l,a+=l,this.pos===o&&(this.process(r,0),this.pos=0,i=!0)}return this.length+=e.length,i&&this.roundClean(),this}digestInto(e){kt(this),or(e,this),this.finished=!0;let{buffer:r,view:n,blockLen:o,isLE:c}=this,{pos:i}=this;r[i++]=128,r.fill(0,i),this.padOffset>o-i&&(this.process(n,0),r.fill(0)),Wi(n,o-8,this.length*8,c),this.process(n,0),this.roundClean();let a=this.outputLen,l=a/4,d=this.get();if(a%4||l>d.length)throw new Error("invalid outputLen");for(let u=0,h=0;u<l;u++,h+=4){let s=d[u];c?(e[h]=s,e[h+1]=s>>>8,e[h+2]=s>>>16,e[h+3]=s>>>24):(e[h]=s>>>24,e[h+1]=s>>>16,e[h+2]=s>>>8,e[h+3]=s)}}digest(){let{buffer:e,outputLen:r}=this;this.digestInto(e);let n=e.slice(0,r);return this.destroy(),n}_cloneIntoMeta(e){let{buffer:r,length:n,finished:o,destroyed:c,pos:i}=this;return e.destroyed=c,e.finished=o,e.length=n,e.pos=i,i&&e.buffer.set(r),e}clone(){return this._cloneInto()}};function Mo(t,e,r){let n=0;for(let o=2,c=0;c<t.length;o++){let i=2;for(;o%i;)i++;if(i===o){let a=e(o)%1*4294967296|0;t[c++]=a,n=(n<<5)-n+a|0}}if(n!==r)throw new Error("invalid SHA2 constants");return t}var So=Mo(new Uint32Array(8),Math.sqrt,-1516613119);var cs=Mo(new Int32Array(64),Math.cbrt,-366505483),cr=new Int32Array(new ArrayBuffer(64)),Ro=!1;function Bd(t,e,r){t[e]=r>>>24,t[e+1]=r>>>16,t[e+2]=r>>>8,t[e+3]=r}var Cd=new Int32Array(8);function ls(t,e){let r=t[0],n=t[1],o=t[2],c=t[3],i=t[4],a=t[5],l=t[6],d=t[7],u=0,h=0;for(let s=0;s<64;s+=2){let f=s&15,C=e[f];if(s>=16){let O=e[f+1&15],H=e[f+14&15];C=(C+((O>>>7|O<<25)^(O>>>18|O<<14)^O>>>3)|0)+(e[f+9&15]+((H>>>17|H<<15)^(H>>>19|H<<13)^H>>>10)|0)|0,e[f]=C}u=((d+cs[s]|0)+C|0)+(l^i&(a^l))|0,u=u+((i>>>6|i<<26)^(i>>>11|i<<21)^(i>>>25|i<<7))|0,h=((r>>>2|r<<30)^(r>>>13|r<<19)^(r>>>22|r<<10))+(r&n^o&(r^n))|0,d=l,l=a,a=i,i=c+u|0,c=o,o=n,n=r,r=u+h|0;let x=s+1&15,v=e[x];if(s>=16){let O=e[x+1&15],H=e[x+14&15];v=(v+((O>>>7|O<<25)^(O>>>18|O<<14)^O>>>3)|0)+(e[x+9&15]+((H>>>17|H<<15)^(H>>>19|H<<13)^H>>>10)|0)|0,e[x]=v}u=((d+cs[s+1]|0)+v|0)+(l^i&(a^l))|0,u=u+((i>>>6|i<<26)^(i>>>11|i<<21)^(i>>>25|i<<7))|0,h=((r>>>2|r<<30)^(r>>>13|r<<19)^(r>>>22|r<<10))+(r&n^o&(r^n))|0,d=l,l=a,a=i,i=c+u|0,c=o,o=n,n=r,r=u+h|0}t[0]=r+t[0]|0,t[1]=n+t[1]|0,t[2]=o+t[2]|0,t[3]=c+t[3]|0,t[4]=i+t[4]|0,t[5]=a+t[5]|0,t[6]=l+t[6]|0,t[7]=d+t[7]|0}function Ad(t,e,r,n,o,c){c.set(r);for(let a=0;;a+=64){let l=Math.min(64,Math.max(0,e-a)),d=0;for(;d+4<=l;d+=4){let f=a+d;o[d>>>2]=t[f]<<24|t[f+1]<<16|t[f+2]<<8|t[f+3]}for(let f=d>>>2;f<16;f++)o[f]=0;let u=0,h=24;for(;d<l;d++,h-=8)u|=t[a+d]<<h;e>=a&&l<64&&(o[d>>>2]=u|128<<h);let s=e-a<56;if(s&&(o[15]=e*8),ls(c,o),s)break}let i=new Uint8Array(n);for(let a=0;a<n;a+=4)Bd(i,a,c[a>>>2]);return i}function Od(t,e,r,n){let o=!Ro,c=o?cr:new Int32Array(16),i=o?Cd:new Int32Array(8);o&&(Ro=!0);try{return Ad(t,e,r,n,c,i)}finally{for(let a=0;a<16;a++)c[a]=0;for(let a=0;a<8;a++)i[a]=0;o&&(Ro=!1)}}function Id(t,e){let r=t.outputLen;return ir(t,119,(n,o)=>Od(n,o,e,r))}var _o=class extends _t{constructor(r,n){super(64,r,8,!1);A(this,"S");let o=new Int32Array(8);o.set(n),this.S=o}get(){return this.S}_cloneInto(r){return(r||(r=new this.constructor)).S.set(this.S),this._cloneIntoMeta(r)}process(r,n){for(let o=0;o<16;o++,n+=4)cr[o]=r.getInt32(n,!1);ls(this.S,cr)}roundClean(){for(let r=0;r<16;r++)cr[r]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let r=0;r<8;r++)this.S[r]=0}},Do=class extends _o{constructor(){super(32,So)}};var rt=Id(sr(()=>new Do,ss(1)),So);function dr(t,e,r=()=>{}){if(!Array.isArray(t))throw new TypeError(`"${e}" expected array, got type=${typeof t}`);for(let n=0;n<t.length;n++)r(t[n],`${e}[${n}]`);return t}var ye=(t,e,r)=>je(t,e,r),it=Ae;function fs(t,e=""){if(typeof t!="string"){let r=e&&`"${e}" `;throw new TypeError(r+"expected string, got type="+typeof t)}return t}function ot(t,e="object"){if(t===null||typeof t!="object"||Array.isArray(t)||ArrayBuffer.isView(t)||Object.prototype.toString.call(t)!=="[object Object]")throw new TypeError(e==="object"?"expected valid options object":`"${e}" expected object, got type=${typeof t}`);return t}var ds=(t,e)=>Object.prototype.hasOwnProperty.call(t,e);function pe(t,e){let r=t;if(ds(r,e))return t[e];if(e in r){for(let n=Object.getPrototypeOf(r);n!==null;n=Object.getPrototypeOf(n))if(ds(n,e)){if(n===Object.prototype)return;throw new TypeError(`param "${String(e)}" is invalid: expected own property`)}}}function xt(t,e){if(typeof t!="function")throw new TypeError(`"${e}" is invalid: expected function, got ${typeof t}`);return t}var jo=ar,Ve=(...t)=>rs(...t),ur=t=>Lo(t),Dt=tr,fr=t=>is(t),lr=BigInt(0),us=BigInt(1),Nd=t=>t?`"${t}" `:"";function Oe(t,e=""){if(typeof t!="boolean")throw new TypeError(Nd(e)+"expected boolean, got type="+typeof t);return t}function hr(t){if(typeof t=="bigint"){if(!at(t))throw new RangeError("positive bigint expected, got "+t)}else it(t);return t}function cn(t,e=""){if(typeof t!="number"){let r=e&&`"${e}" `;throw new TypeError(r+"expected number, got type="+typeof t)}if(!Number.isSafeInteger(t)){let r=e&&`"${e}" `;throw new RangeError(r+"expected safe integer, got "+t)}}function ln(t){let e=hr(t).toString(16);return e.length&1?"0"+e:e}function hs(t){if(typeof t!="string")throw new TypeError("hex string expected, got "+typeof t);return t===""?lr:BigInt("0x"+t)}function ze(t){return hs(ar(t))}function zo(t){return hs(ar(Hd(je(t)).reverse()))}function pr(t,e){if(Ae(e),e===0)throw new Error("zero output length is invalid");t=hr(t);let r=e*2,n=t.toString(16);if(n.length>r)throw new RangeError("number is too large");return Lo(n.padStart(r,"0"))}function Po(t,e){return pr(t,e).reverse()}function Hd(t){return Uint8Array.from(ye(t))}function at(t){return typeof t=="bigint"&&lr<=t}function Uo(t,e,r){return at(t)&&at(e)&&at(r)&&e<=t&&t<r}function Fo(t,e,r,n){if(!Uo(e,r,n))throw new RangeError("expected valid "+t+": "+r+" <= n < "+n+", got "+e)}function jt(t){if(t<lr)throw new Error("expected non-negative bigint, got "+t);return t===lr?0:t.toString(2).length}var dn=t=>(it(t,"n"),(us<<BigInt(t))-us);function ps(t,e,r){if(Ae(t,"hashLen"),Ae(e,"qByteLen"),typeof r!="function")throw new TypeError("hmacFn must be a function");let n=v=>new Uint8Array(v),o=Uint8Array.of(),c=Uint8Array.of(0),i=Uint8Array.of(1),a=1e3,l=n(t),d=n(t),u=0,h=()=>{l.fill(1),d.fill(0),u=0},s=(...v)=>r(d,Ve(l,...v)),f=(v=o)=>{d=s(c,v),l=s(),v.length!==0&&(d=s(i,v),l=s())},C=()=>{if(u++>=a)throw new Error("drbg: tried max amount of iterations");let v=0,O=[];for(;v<e;){l=s();let H=l.slice();O.push(H),v+=l.length}return Ve(...O)};return(v,O)=>{h(),f(v);let H;for(;(H=O(C()))===void 0;)f();return h(),H}}function _e(t,e={},r={},n="object"){ot(t,n),ot(e,"fields"),ot(r,"optFields");function o(i,a,l){let d=n==="object"?`param "${String(i)}"`:`"${n}.${String(i)}"`,u;if(!l&&a==="function")u=t[i];else try{u=pe(t,i)}catch{throw new TypeError(`${d} is invalid: expected own property`)}if(l&&u===void 0)return;let h=typeof u;if(h!==a||u===null)throw new TypeError(`${d} is invalid: expected ${a}, got ${h}`)}let c=(i,a)=>Object.entries(i).forEach(([l,d])=>o(l,d,a));c(e,!1),c(r,!0)}var we=BigInt(0),ue=BigInt(1),st=BigInt(2),ys=BigInt(3),qo=BigInt(4),ws=BigInt(5),Ld=BigInt(7),ks=BigInt(8),Md=BigInt(9),Sd=BigInt(15),xs=BigInt(16),Rd=BigInt("0x10000000000000000");function Le(t,e){if(e<=we)throw new Error("mod: expected positive modulus, got "+e);let r=t%e;return r>=we?r:e+r}function vs(t,e,r){if(r<=ue)throw new Error("pow: expected modulus > 1, got "+r);if(typeof e!="bigint")throw new TypeError("invalid exponent: expected bigint, got "+typeof e);if(e<we)throw new Error("invalid exponent, negatives unsupported");if(e===we)return ue;if(e===ue)return t;let n=t%r;if(n<we&&(n+=r),e<Rd){let a=ue;for(;e>we;)e&ue&&(a=a*n%r),n=n*n%r,e>>=ue;return a}let o=[];for(;e>we;)o.push(Number(e&Sd)),e>>=qo;let c=new Array(16);c[0]=ue,c[1]=n;for(let a=2;a<16;a++)c[a]=c[a-1]*n%r;let i=c[o[o.length-1]];for(let a=o.length-2;a>=0;a--){i=i*i%r,i=i*i%r,i=i*i%r,i=i*i%r;let l=o[a];l!==0&&(i=i*c[l]%r)}return i}function Me(t,e,r){if(r<=ue)throw new Error("pow2: expected modulus > 1, got "+r);if(e<we)throw new Error("pow2: expected non-negative exponent, got "+e);let n=t;for(;e-- >we;)n*=n,n%=r;return n}function gs(t,e){if(t===we)throw new Error("invert: expected non-zero number");if(e<=ue)throw new Error("invert: expected modulus > 1, got "+e);let r=Le(t,e),n=e,o=we,c=ue;for(;r!==we;){let a=n/r,l=n-r*a,d=o-c*a;n=r,r=l,o=c,c=d}if(n!==ue)throw new Error("invert: does not exist");return Le(o,e)}function Es(t,e){if(e<=ue)throw new Error("invertCt: expected prime modulus > 1, got "+e);let r=Le(t,e);if(r===we)throw new Error("invertCt: expected non-zero number");let n=vs(r,e-st,e);if(Le(r*n,e)!==ue)throw new Error("invertCt: does not exist");return n}function Ko(t,e,r){let n=t;if(!n.eql(n.sqr(e),r))throw new Error("Cannot find square root")}function Vo(t,e){if((t&ue)===we)throw new Error(e+": expected odd modulus, got "+t)}function Ts(t,e){let r=t,n=(r.ORDER+ue)/qo,o=r.pow(e,n);return Ko(r,o,e),o}function _d(t,e){let r=t,n=(r.ORDER-ws)/ks,o=r.mul(e,st),c=r.pow(o,n),i=r.mul(e,c),a=r.mul(r.mul(i,st),c),l=r.mul(i,r.sub(a,r.ONE));return Ko(r,l,e),l}function Dd(t){let e=Pt(t),r=Bs(t),n=r(e,e.neg(e.ONE)),o=r(e,n),c=r(e,e.neg(n)),i=(t+Ld)/xs;return((a,l)=>{let d=a,u=d.pow(l,i),h=d.mul(u,n),s=d.mul(u,o),f=d.mul(u,c),C=d.eql(d.sqr(h),l),x=d.eql(d.sqr(s),l);u=d.cmov(u,h,C),h=d.cmov(f,s,x);let v=d.eql(d.sqr(h),l),O=d.cmov(u,h,v);return Ko(d,O,l),O})}function Bs(t){if(t<ys)throw new Error("sqrt is not defined for small field");Vo(t,"tonelliShanks");let e=t-ue,r=0;for(;e%st===we;)e/=st,r++;let n=st,o=Pt(t);for(;ms(o,n)===1;)if(n++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(r===1)return Ts;let c=o.pow(n,e),i=(e+ue)/st;return function(l,d){let u=l;if(u.is0(d))return d;if(ms(u,d)!==1)throw new Error("Cannot find square root");let h=r,s=u.mul(u.ONE,c),f=u.pow(d,e),C=u.pow(d,i);for(;!u.eql(f,u.ONE);){if(u.is0(f))throw new Error("Cannot find square root: probably non-prime P");let x=1,v=u.sqr(f);for(;!u.eql(v,u.ONE);)if(x++,v=u.sqr(v),x===h)throw new Error("Cannot find square root");let O=ue<<BigInt(h-x-1),H=u.pow(s,O);h=x,s=u.sqr(H),f=u.mul(f,s),C=u.mul(C,H)}return C}}function jd(t){return Vo(t,"Fp.sqrt"),t%qo===ys?Ts:t%ks===ws?_d:t%xs===Md?Dd(t):Bs(t)}var zd=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function zt(t){if(ot(t,"field"),typeof t.ORDER!="bigint")throw new TypeError('param "ORDER" is invalid: expected bigint, got '+typeof t.ORDER);cn(t.BYTES,"BYTES"),cn(t.BITS,"BITS");for(let e of zd)xt(t[e],"field."+e);if(t.BYTES<1||t.BITS<1)throw new Error("invalid field: expected BYTES/BITS > 0");if(t.ORDER<=ue)throw new Error("invalid field: expected ORDER > 1, got "+t.ORDER);return t}function Go(t,e,r=!1){zt(t),dr(e,"nums"),Oe(r,"passZero");let n=t,o=new Array(e.length).fill(r?n.ZERO:void 0),c=e.reduce((a,l,d)=>n.is0(l)?a:(o[d]=a,n.mul(a,l)),n.ONE),i=n.inv(c);return e.reduceRight((a,l,d)=>n.is0(l)?a:(o[d]=n.mul(a,o[d]),n.mul(a,l)),i),o}function ms(t,e){zt(t);let r=t;Vo(r.ORDER,"FpLegendre");let n=(r.ORDER-ue)/st,o=r.pow(e,n),c=r.eql(o,r.ONE),i=r.eql(o,r.ZERO),a=r.eql(o,r.neg(r.ONE));if(!c&&!i&&!a)throw new Error("invalid Legendre symbol result");return c?1:i?0:-1}function Pd(t,e){if(e!==void 0&&it(e),t<=we)throw new Error("invalid n length: expected positive n, got "+t);if(e!==void 0&&e<1)throw new Error("invalid n length: expected positive bit length, got "+e);let r=jt(t);if(e!==void 0&&e<r)throw new Error(`invalid n length: expected nBitLength (${e}) >= bitLen(n) (${r})`);let n=e!==void 0?e:r,o=Math.ceil(n/8);return{nBitLength:n,nByteLength:o}}var bs=new WeakMap,gr=class{constructor(e,r={}){A(this,"ORDER");A(this,"BITS");A(this,"BYTES");A(this,"isLE");A(this,"ZERO",we);A(this,"ONE",ue);A(this,"_lengths");A(this,"_mod");if(e<=ue)throw new Error("invalid field: expected ORDER > 1, got "+e);let n;this.isLE=!1,_e(r,{},{BITS:"number",sqrt:"function",isLE:"boolean",allowedLengths:"object",modFromBytes:"boolean"});let o=pe(r,"BITS"),c=pe(r,"sqrt"),i=pe(r,"isLE"),a=pe(r,"allowedLengths"),l=pe(r,"modFromBytes");typeof o=="number"&&(n=o),typeof c=="function"&&Object.defineProperty(this,"sqrt",{value:c,enumerable:!0}),typeof i=="boolean"&&(this.isLE=i),a&&(this._lengths=Object.freeze(a.slice())),typeof l=="boolean"&&(this._mod=l);let{nBitLength:d,nByteLength:u}=Pd(e,n);if(u>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=e,this.BITS=d,this.BYTES=u,Object.freeze(this)}create(e){return Le(e,this.ORDER)}isValid(e){if(typeof e!="bigint")throw new TypeError("invalid field element: expected bigint, got "+typeof e);return we<=e&&e<this.ORDER}is0(e){return e===we}isValidNot0(e){return!this.is0(e)&&this.isValid(e)}isOdd(e){return(e&ue)===ue}neg(e){return Le(-e,this.ORDER)}eql(e,r){return e===r}sqr(e){return Le(e*e,this.ORDER)}add(e,r){return Le(e+r,this.ORDER)}sub(e,r){return Le(e-r,this.ORDER)}mul(e,r){return Le(e*r,this.ORDER)}pow(e,r){return vs(e,r,this.ORDER)}div(e,r){return Le(e*gs(r,this.ORDER),this.ORDER)}sqrN(e){return e*e}addN(e,r){return e+r}subN(e,r){return e-r}mulN(e,r){return e*r}inv(e){return gs(e,this.ORDER)}sqrt(e){let r=bs.get(this);return r||bs.set(this,r=jd(this.ORDER)),r(this,e)}toBytes(e){return this.isLE?Po(e,this.BYTES):pr(e,this.BYTES)}fromBytes(e,r=!1){ye(e),Oe(r,"skipValidation");let{_lengths:n,BYTES:o,isLE:c,ORDER:i,_mod:a}=this;if(n){if(e.length<1||!n.includes(e.length)||e.length>o)throw new Error("Field.fromBytes: expected "+n+" bytes, got "+e.length);let d=new Uint8Array(o);d.set(e,c?0:d.length-e.length),e=d}if(e.length!==o)throw new Error("Field.fromBytes: expected "+o+" bytes, got "+e.length);let l=c?zo(e):ze(e);if(a&&(l=Le(l,i)),!r&&!this.isValid(l))throw new Error("invalid field element: outside of range 0..ORDER");return l}invertBatch(e){return Go(this,e,!0)}cmov(e,r,n){return Oe(n,"condition"),n?r:e}};function Pt(t,e={}){return Object.freeze(gr.prototype),new gr(t,e)}function Cs(t){if(typeof t!="bigint")throw new Error("field order must be bigint");if(t<=ue)throw new Error("field order must be greater than 1");let e=jt(t-ue);return Math.ceil(e/8)}function mr(t){let e=Cs(t);return e+Math.ceil(e/2)}function br(t,e,r=!1){ye(t),Oe(r,"isLE");let n=t.length,o=Cs(e),c=Math.max(mr(e),16);if(n<c||n>1024)throw new Error("expected "+c+"-1024 bytes of input, got "+n);let i=r?zo(t):ze(t),a=Le(i,e-ue)+ue;return r?Po(a,o):pr(a,o)}var Zo=BigInt(0),un=BigInt(1),Ud=BigInt(4),Yo=16,As=128,Fd=5,Os=2**31;function Ut(t){let e=t;if(typeof e!="function")throw new TypeError('"Point" expected constructor, got type='+typeof t);xt(e.fromAffine,"Point.fromAffine"),xt(e.fromBytes,"Point.fromBytes"),xt(e.fromHex,"Point.fromHex"),ot(e.BASE,"Point.BASE"),ot(e.ZERO,"Point.ZERO"),zt(e.Fp),zt(e.Fn)}function Ns(t,e){Ut(t),Hs(e,t);let r=Go(t.Fp,e.map(n=>n.Z));return e.map((n,o)=>t.fromAffine(n.toAffine(r[o])))}function qd(t,e,r=1){if(it(t,"windowSize"),t<r||t>e)throw new RangeError("invalid window size, expected ["+r+".."+e+"], got W="+t)}function Kd(t,e){let r=t*(4*e+128);if(r>Os)throw new RangeError("invalid window size: table would need ~"+Math.ceil(r/2**20)+" MiB, max "+Os/2**20+" MiB")}function Xo(t,e){if(t!==void 0){xt(t,"randomBytes");try{let r=t(e);if(!Dt(r)||r.length!==e)return}catch{return}return t}}function Hs(t,e){dr(t,"points"),t.forEach((r,n)=>{if(!(r instanceof e))throw new Error("invalid point at index "+n)})}function Vd(t,e,r){if(!Array.isArray(t))throw new Error("array of scalars expected");t.forEach((n,o)=>{if(!(r===void 0?e.isValid(n):at(n)&&n<r))throw new Error("invalid scalar at index "+o)})}var Ls=new WeakMap;function $o(t){return Ls.get(t)||1}function Gd(t,e){let r=t.double(),n=[t];for(let o=1;o<e;o++)n.push(n[o-1].add(r));return n}function Yd(t,e){let r=2**e,n=r/2,o=BigInt(r-1),c=[];for(;t>Zo;){let i=0;t&un&&(i=Number(t&o),i>=n&&(i-=r),t-=BigInt(i)),c.push(i),t>>=un}return c}function $d(t,e,r){let n=2**e,o=n/2,c=BigInt(n-1),i=BigInt(e),a=[];for(let l=0;l<r;l++){let d=Number(t&c);t>>=i,d>o&&(d-=n,t+=un),a.push(d)}if(t!==Zo)throw new Error("invalid wnaf");return a}function Zd(t,e,r){let n=0;for(let c of r)n=Math.max(n,c.length);let o=t;for(let c=n-1;c>=0;c--){c!==n-1&&(o=o.double());for(let i=0;i<r.length;i++){let a=r[i][c];if(a){let l=e[i][Math.abs(a)-1>>1];o=o.add(a<0?l.negate():l)}}}return o}var yr=class{constructor(e,r){A(this,"Point");A(this,"BASE");A(this,"ZERO");A(this,"randomBytes");A(this,"wnafPrecomputes",new WeakMap);A(this,"baseCanBeBlinded");A(this,"bits");Ut(e),this.randomBytes=Xo(r,Yo),this.Point=e,this.BASE=e.BASE,this.ZERO=e.ZERO,this.bits=e.Fn.BITS}buildWnafTable(e,r,n){let o=Math.ceil(n/r)+1,c=2**(r-1),i=[],a=e;for(let l=0;l<o;l++){let d=a;for(let u=0;u<c;u++)i.push(d),d=d.add(a);a=i[i.length-1].double()}return{W:r,bits:n,windows:o,comp:i}}wnafCachedCT(e,r){let{W:n,windows:o,comp:c}=e,i=2**(n-1),a=$d(r,n,o),l=this.ZERO,d=this.BASE;for(let u=0;u<o;u++){let h=a[u],s=u*i,f=Math.abs(h)-1,C=c[s];for(let v=1;v<i;v++)C=v===f?c[s+v]:C;let x=C.negate();h===0?d=d.add(c[s]):l=l.add(h<0?x:C)}return{p:l,f:d}}getWnafPrecomputes(e,r,n,o){let c=this.wnafPrecomputes.get(r),i=c?.find(a=>a.W===e&&a.bits===n);return i||(i=this.buildWnafTable(r,e,n),typeof o=="function"&&(i={...i,comp:o(i.comp)}),c||(c=[],this.wnafPrecomputes.set(r,c)),c.push(i)),i}assertPoint(e){if(!(e instanceof this.Point))throw new TypeError('"point" expected Point instance, got type='+typeof e)}validateMulInput(e,r){if(this.assertPoint(e),!Uo(r,un,this.Point.Fn.ORDER))throw new Error("invalid scalar")}runCT(e,r,n,o){let c=$o(e);return c===1?this.fixedWindowCT(e,r,n):this.wnafCachedCT(this.getWnafPrecomputes(c,e,n,o),r)}mulCT(e,r,n){return this.validateMulInput(e,r),this.runCT(e,r,this.bits,n)}mulCTBlinded(e,r,n){if(this.validateMulInput(e,r),this.randomBytes===void 0)throw new Error("randomBytes is required for scalar blinding");let o=this.Point.Fn.BITS+As,c=this.randomBytes(Yo);if(!Dt(c)||c.length!==Yo)throw new Error("randomBytes returned invalid byte array");c[0]=c[0]&63|128;let i=r+ze(c)*this.Point.Fn.ORDER;return this.runCT(e,i,o,n)}fixedWindowCT(e,r,n){let o=Fd,c=1<<o,i=dn(o),a=new Array(c);a[0]=this.ZERO;for(let u=1;u<c;u++)a[u]=a[u-1].add(e);let l=Math.ceil(n/o),d=this.ZERO;for(let u=l-1;u>=0;u--){if(u!==l-1)for(let f=0;f<o;f++)d=d.double();let h=Number(r>>BigInt(u*o)&i),s=a[0];for(let f=1;f<c;f++)s=f===h?a[f]:s;d=d.add(s)}return{p:d,f:d}}shouldBlind(e,r){return this.randomBytes===void 0?!1:r===un?!0:e!==this.BASE?!1:(this.baseCanBeBlinded===void 0&&(this.baseCanBeBlinded=this.mulUnsafe(this.BASE,this.Point.Fn.ORDER).is0()),this.baseCanBeBlinded)}mulSecret(e,r,n,o){return this.shouldBlind(e,n)?this.mulCTBlinded(e,r,o):this.mulCT(e,r,o)}mulUnsafe(e,r,n){if(this.assertPoint(e),!at(r))throw new Error("invalid scalar");let o=$o(e);if(o===1||r>=this.Point.Fn.ORDER)return wr(this.Point,[e],[r],!0);let c=this.getWnafPrecomputes(o,e,this.bits,n);return this.wnafCachedCT(c,r).p}setWindowSize(e,r){this.assertPoint(e),qd(r,this.bits);let n=Math.ceil((this.bits+As)/r)+1;Kd(n*2**(r-1),this.Point.Fp.BYTES),Ls.set(e,r),this.wnafPrecomputes.delete(e)}hasWindowSize(e){return $o(e)!==1}};function wr(t,e,r,n=!1){if(Ut(t),Hs(e,t),Oe(n,"allowOversized"),Vd(r,t.Fn,n?t.Fn.ORDER**Ud:void 0),e.length!==r.length)throw new Error("arrays of points and scalars must have equal length");let o=e.map(i=>Gd(i,4)),c=r.map(i=>Yd(i,4));return Zd(t.ZERO,o,c)}function Is(t,e,r){if(e){if(e.ORDER!==t)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return zt(e),e}else return Pt(t,{isLE:r})}function Ms(t,e,r={},n){if(t!=="weierstrass"&&t!=="edwards")throw new Error('expected curve type "weierstrass" or "edwards"');if(n===void 0&&(n=t==="edwards"),!e||typeof e!="object")throw new Error(`expected valid ${t} CURVE object`);_e(r);let o=t==="weierstrass"?"b":"d",c={};for(let l of["p","n","h","Gx","Gy","a",o]){let d=pe(e,l);d!==void 0&&(c[l]=d)}for(let l of["p","n","h"]){let d=c[l];if(!(at(d)&&d!==Zo))throw new Error(`CURVE.${l} must be positive bigint`)}let i=Is(c.p,pe(r,"Fp"),n),a=Is(c.n,pe(r,"Fn"),n);for(let l of["Gx","Gy","a",o])if(!i.isValid(c[l]))throw new Error(`CURVE.${l} must be valid field element of CURVE.Fp`);return e=Object.freeze({...e,...c}),{CURVE:e,Fp:i,Fn:a}}function Ss(t,e){return function(n){let o=t(n);return{secretKey:o,publicKey:e(o)}}}var kr=class{constructor(e,r){A(this,"oHash");A(this,"iHash");A(this,"blockLen");A(this,"outputLen");A(this,"canXOF",!1);A(this,"finished",!1);A(this,"destroyed",!1);if(rr(e),je(r,void 0,"key"),this.iHash=e.create(),typeof this.iHash.update!="function")throw new Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let n=this.blockLen,o=new Uint8Array(n),c,i;try{if(r.length>n){let a=e.create();try{c=new Uint8Array(nr(a.outputLen)),a.update(r).digestInto(c)}finally{a.destroy()}}o.set(c??r);for(let a=0;a<o.length;a++)o[a]^=54;this.iHash.update(o),this.oHash=i=e.create();for(let a=0;a<o.length;a++)o[a]^=106;i.update(o)}catch(a){throw this.iHash.destroy(),i?.destroy(),a}finally{sn(o),c&&sn(c)}}update(e){return kt(this),this.iHash.update(e),this}digestInto(e){kt(this),or(e,this),this.finished=!0;let r=e.subarray(0,this.outputLen);this.iHash.digestInto(r),this.oHash.update(r),this.oHash.digestInto(r),this.destroy()}digest(){return kt(this),as(this)}_cloneInto(e){let r=e;e||(e=Object.create(Object.getPrototypeOf(this),{}));let{oHash:n,iHash:o,finished:c,destroyed:i,blockLen:a,outputLen:l,canXOF:d}=this;return e=e,e.finished=c,e.destroyed=i,e.blockLen=a,e.outputLen=l,e.canXOF=d,e.oHash=n._cloneInto(r?.oHash),e.iHash=o._cloneInto(r?.iHash),e}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},Rs=(()=>{let t=((e,r,n)=>os(new kr(e,r),n));return t.create=(e,r)=>new kr(e,r),t})();var Xd=BigInt(0),Jo=class extends Error{constructor(e=""){super(e)}},Ge={Err:Jo,_tlv:{encode:(t,e)=>{let{Err:r}=Ge;if(cn(t,"tag"),t<0||t>255)throw new r("tlv.encode: wrong tag");if(fs(e,"data"),e.length&1)throw new r("tlv.encode: unpadded data");let n=e.length/2,o=ln(n);if(o.length/2&128)throw new r("tlv.encode: long form length too big");let c=n>127?ln(o.length/2|128):"";return ln(t)+c+o+e},decode(t,e){let{Err:r}=Ge;e=ye(e,void 0,"DER data");let n=0;if(t<0||t>255)throw new r("tlv.decode: wrong tag");if(e.length<2||e[n++]!==t)throw new r("tlv.decode: wrong tlv");let o=e[n++],c=!!(o&128),i=0;if(!c)i=o;else{let l=o&127;if(!l)throw new r("tlv.decode(long): indefinite length not supported");if(l>4)throw new r("tlv.decode(long): byte length is too big");let d=e.subarray(n,n+l);if(d.length!==l)throw new r("tlv.decode: length bytes not complete");if(d[0]===0)throw new r("tlv.decode(long): zero leftmost byte");for(let u of d)i=i<<8|u;if(n+=l,i<128)throw new r("tlv.decode(long): not minimal encoding")}let a=e.subarray(n,n+i);if(a.length!==i)throw new r("tlv.decode: wrong value length");return{v:a,l:e.subarray(n+i)}}},_int:{encode(t){let{Err:e}=Ge;if(hr(t),t<Xd)throw new e("integer: negative integers are not allowed");let r=ln(t);if(Number.parseInt(r[0],16)&8&&(r="00"+r),r.length&1)throw new e("unexpected DER parsing assertion: unpadded hex");return r},decode(t){let{Err:e}=Ge;if(t.length<1)throw new e("invalid signature integer: empty");if(t[0]&128)throw new e("invalid signature integer: negative");if(t.length>1&&t[0]===0&&!(t[1]&128))throw new e("invalid signature integer: unnecessary leading zero");return ze(t)}},toSig(t,e){let{Err:r,_int:n,_tlv:o}=Ge;if(e!==void 0&&(it(e,"maxScalarBytes"),e<1))throw new r("invalid signature: maxScalarBytes must be positive");let c=ye(t,void 0,"signature"),{v:i,l:a}=o.decode(48,c);if(a.length)throw new r("invalid signature: left bytes after parsing");let{v:l,l:d}=o.decode(2,i),{v:u,l:h}=o.decode(2,d);if(h.length)throw new r("invalid signature: left bytes after parsing");if(e!==void 0&&(l.length>e||u.length>e))throw new r("invalid signature: integer too large");return{r:n.decode(l),s:n.decode(u)}},hexFromSig(t){let{_tlv:e,_int:r}=Ge;_e(t,{r:"bigint",s:"bigint"},{},"sig");let n=e.encode(2,r.encode(t.r)),o=e.encode(2,r.encode(t.s)),c=n+o;return e.encode(48,c)}},xr=(Object.freeze(Ge._tlv),Object.freeze(Ge._int),Object.freeze(Ge));var _s=(t,e)=>(t+(t>=0?e:-e)/Ds)/e;function Jd(t,e,r){Fo("scalar",t,Ye,r);let[[n,o],[c,i]]=e,a=_s(i*t,r),l=_s(-o*t,r),d=t-a*n-l*c,u=-a*o-l*i,h=d<Ye,s=u<Ye;h&&(d=-d),s&&(u=-u);let f=dn(Math.ceil(jt(r)/2))+vt;if(d<Ye||d>=f||u<Ye||u>=f)throw new Error("splitScalar (endomorphism): failed for k");return{k1neg:h,k1:d,k2neg:s,k2:u}}function Wo(t){if(typeof t!="string")throw new TypeError("Signature format must be a string, got type="+typeof t);if(!["compact","recovered","der"].includes(t))throw new RangeError('Signature format must be "compact", "recovered", or "der"');return t}function Qo(t,e){_e(t);let r={};for(let n of Object.keys(e)){let o=pe(t,n);r[n]=o===void 0?e[n]:o}return Oe(r.lowS,"lowS"),Oe(r.prehash,"prehash"),r.format!==void 0&&Wo(r.format),r}var Ye=BigInt(0),vt=BigInt(1),Ds=BigInt(2),vr=BigInt(3),Qd=BigInt(4);function js(t,e={}){let r=Ms("weierstrass",t,e),n=r.Fp,o=r.Fn,c=r.CURVE,{h:i,n:a}=c;_e(e,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object",randomBytes:"function"});let l=pe(e,"endo"),d=pe(e,"allowInfinityPoint"),u=pe(e,"clearCofactor"),h=pe(e,"isTorsionFree"),s=pe(e,"fromBytes"),f=pe(e,"toBytes"),C=pe(e,"randomBytes")??fr,x;if(l){let m=pe(l,"beta"),p=pe(l,"basises");if(!n.is0(c.a)||typeof m!="bigint"||!Array.isArray(p))throw new Error('invalid endo: expected "beta": bigint and "basises": array');x={beta:m,basises:p.map(b=>[...b])}}let v=Ps(n,o);function O(){if(!n.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function H(m,p,b){if(p.is0()){if(!d)throw new RangeError("bad point: ZERO");return Uint8Array.of(0)}let{x:E,y:N}=p.toAffine(),S=n.toBytes(E);if(Oe(b,"isCompressed"),b){O();let L=!n.isOdd(N);return Ve(zs(L),S)}else return Ve(Uint8Array.of(4),S,n.toBytes(N))}function P(m){ye(m,void 0,"Point");let{publicKey:p,publicKeyUncompressed:b}=v,E=m.length,N=m[0],S=m.subarray(1);if(d&&E===1&&N===0)return{x:n.ZERO,y:n.ZERO};if(E===p&&(N===2||N===3)){let L=n.fromBytes(S);if(!n.isValid(L))throw new RangeError("bad point: is not on curve, wrong x");let R=y(L),z;try{z=n.sqrt(R)}catch(U){let Q=U instanceof Error?": "+U.message:"";throw new RangeError("bad point: is not on curve, sqrt error"+Q)}if(n.is0(z))throw new RangeError("bad point: y=0");O();let X=n.isOdd(z);return(N&1)===1!==X&&(z=n.neg(z)),{x:L,y:z}}else if(E===b&&N===4){let L=n.BYTES,R=n.fromBytes(S.subarray(0,L)),z=n.fromBytes(S.subarray(L,L*2));if(!B(R,z))throw new RangeError("bad point: is not on curve");if(n.is0(z))throw new RangeError("bad point: y=0");return{x:R,y:z}}else throw new RangeError(`bad point: got length ${E}, expected compressed=${p} or uncompressed=${b}`)}let ne=f===void 0?H:f,Y=s===void 0?P:s,se=n.mul(c.b,vr),T=n.is0(c.a)?m=>n.ZERO:m=>n.mul(c.a,m),k=n.eql(c.a,n.neg(n.mul(n.ONE,vr))),g=c.b;function y(m){let p=n.sqr(m),b=n.mul(p,m);return n.add(n.add(b,n.mul(m,c.a)),c.b)}function B(m,p){let b=n.sqr(p),E=y(m);return n.eql(b,E)}if(!B(c.Gx,c.Gy))throw new Error("bad curve params: generator point");let M=n.mul(n.pow(c.a,vr),Qd),j=n.mul(n.sqr(c.b),BigInt(27));if(n.is0(n.add(M,j)))throw new Error("bad curve params: a or b");function q(m,p,b=!1){if(!n.isValid(p)||b&&n.is0(p))throw new RangeError(`bad point coordinate ${m}`);return typeof p=="object"&&p!==null?n.create(p):p}function $(m){if(!(m instanceof F))throw new Error("Weierstrass Point expected")}function Z(m){if(!x||!x.basises)throw new Error("no endo");return Jd(m,x.basises,o.ORDER)}function D(m,p,b,E){if(!o.isValid(E))throw new RangeError("invalid scalar: out of range");if(x){let{k1neg:N,k1:S,k2neg:L,k2:R}=Z(E),z=new F(n.mul(b.X,x.beta),b.Y,b.Z);m.push(N?b.negate():b,L?z.negate():z),p.push(S,R)}else m.push(b),p.push(E)}let V=new WeakSet,I=class I{constructor(p,b,E){A(this,"X");A(this,"Y");A(this,"Z");this.X=q("x",p),this.Y=q("y",b,!0),this.Z=q("z",E),Object.freeze(this)}static CURVE(){return c}static fromAffine(p){let{x:b,y:E}=p||{};if(!p||!n.isValid(b)||!n.isValid(E))throw new Error("invalid affine point");if(p instanceof I)throw new Error("projective point not allowed");return n.is0(b)&&n.is0(E)?I.ZERO:new I(b,E,n.ONE)}static fromBytes(p){let b=I.fromAffine(Y(ye(p,void 0,"point")));return b.assertValidity(),b}static fromHex(p){return I.fromBytes(ur(p))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(p=6,b=!0){return Oe(b,"isLazy"),ce.setWindowSize(this,p),b||this.multiply(vr),this}assertValidity(){let p=this;if(p.is0()){if(d&&n.is0(p.X)&&n.is0(p.Z))return;throw new RangeError("bad point: ZERO")}if(V.has(p))return;let{X:b,Y:E,Z:N}=p,S=n.sqr(N),L=n.mul(n.sqr(E),N),R=n.mul(n.sqr(b),b),z=n.add(n.add(R,T(n.mul(b,S))),n.mul(c.b,n.mul(S,N)));if(!n.eql(L,z))throw new RangeError("bad point: equation left != right");if(!p.isTorsionFree())throw new RangeError("bad point: not in prime-order subgroup");V.add(p)}hasEvenY(){let{y:p}=this.toAffine();if(!n.isOdd)throw new Error("Field doesn't support isOdd");return!n.isOdd(p)}equals(p){$(p);let{X:b,Y:E,Z:N}=this,{X:S,Y:L,Z:R}=p,z=n.eql(n.mul(b,R),n.mul(S,N)),X=n.eql(n.mul(E,R),n.mul(L,N));return z&&X}negate(){return new I(this.X,n.neg(this.Y),this.Z)}double(){let{X:p,Y:b,Z:E}=this;if(k){let U=n.sqr(p),Q=n.sqr(b),J=n.sqr(E),ee=n.mul(p,b);ee=n.addN(ee,ee);let _=n.mul(p,E);_=n.addN(_,_);let K=n.mul(g,J);K=n.subN(K,_);let W=n.addN(K,K);return K=n.addN(W,K),W=n.subN(Q,K),K=n.addN(Q,K),K=n.mul(W,K),W=n.mul(W,ee),ee=n.addN(J,J),J=n.addN(J,ee),_=n.mul(g,_),_=n.subN(_,J),_=n.subN(_,U),ee=n.addN(_,_),_=n.addN(_,ee),ee=n.addN(U,U),U=n.addN(ee,U),U=n.subN(U,J),U=n.mul(U,_),K=n.add(K,U),U=n.mul(b,E),U=n.addN(U,U),_=n.mul(U,_),W=n.sub(W,_),_=n.mul(U,Q),_=n.add(_,_),_=n.add(_,_),new I(W,K,_)}let N=n.ZERO,S=n.ZERO,L=n.ZERO,R=n.mul(p,p),z=n.mul(b,b),X=n.mul(E,E),G=n.mul(p,b);return G=n.add(G,G),L=n.mul(p,E),L=n.add(L,L),N=T(L),S=n.mul(se,X),S=n.add(N,S),N=n.sub(z,S),S=n.add(z,S),S=n.mul(N,S),N=n.mul(G,N),L=n.mul(se,L),X=T(X),G=n.sub(R,X),G=T(G),G=n.add(G,L),L=n.add(R,R),R=n.add(L,R),R=n.add(R,X),R=n.mul(R,G),S=n.add(S,R),X=n.mul(b,E),X=n.add(X,X),R=n.mul(X,G),N=n.sub(N,R),L=n.mul(X,z),L=n.add(L,L),L=n.add(L,L),new I(N,S,L)}add(p){$(p);let{X:b,Y:E,Z:N}=this,{X:S,Y:L,Z:R}=p;if(k){let W=n.mul(b,S),ae=n.mul(E,L),ie=n.mul(N,R),xe=n.addN(b,E),fe=n.addN(S,L);xe=n.mul(xe,fe),fe=n.addN(W,ae),xe=n.subN(xe,fe),fe=n.addN(E,N);let te=n.addN(L,R);fe=n.mul(fe,te),te=n.addN(ae,ie),fe=n.subN(fe,te),te=n.addN(b,N);let re=n.addN(S,R);te=n.mul(te,re),re=n.addN(W,ie),re=n.subN(te,re);let ge=n.mul(g,ie);return te=n.subN(re,ge),ge=n.addN(te,te),te=n.addN(te,ge),ge=n.subN(ae,te),te=n.addN(ae,te),re=n.mul(g,re),ae=n.addN(ie,ie),ie=n.addN(ae,ie),re=n.subN(re,ie),re=n.subN(re,W),ae=n.addN(re,re),re=n.addN(ae,re),ae=n.addN(W,W),W=n.addN(ae,W),W=n.subN(W,ie),ae=n.mul(fe,re),ie=n.mul(W,re),re=n.mul(te,ge),re=n.add(re,ie),te=n.mul(xe,te),te=n.sub(te,ae),ge=n.mul(fe,ge),ae=n.mul(xe,W),ge=n.add(ge,ae),new I(te,re,ge)}let z=n.ZERO,X=n.ZERO,G=n.ZERO,U=n.mul(b,S),Q=n.mul(E,L),J=n.mul(N,R),ee=n.add(b,E),_=n.add(S,L);ee=n.mul(ee,_),_=n.add(U,Q),ee=n.sub(ee,_),_=n.add(b,N);let K=n.add(S,R);return _=n.mul(_,K),K=n.add(U,J),_=n.sub(_,K),K=n.add(E,N),z=n.add(L,R),K=n.mul(K,z),z=n.add(Q,J),K=n.sub(K,z),G=T(_),z=n.mul(se,J),G=n.add(z,G),z=n.sub(Q,G),G=n.add(Q,G),X=n.mul(z,G),Q=n.add(U,U),Q=n.add(Q,U),J=T(J),_=n.mul(se,_),Q=n.add(Q,J),J=n.sub(U,J),J=T(J),_=n.add(_,J),U=n.mul(Q,_),X=n.add(X,U),U=n.mul(K,_),z=n.mul(ee,z),z=n.sub(z,U),U=n.mul(ee,Q),G=n.mul(K,G),G=n.add(G,U),new I(z,X,G)}subtract(p){return $(p),this.add(p.negate())}is0(){return this.equals(I.ZERO)}multiply(p){if(!o.isValidNot0(p))throw new RangeError("invalid scalar: out of range");let{p:b,f:E}=ce.mulSecret(this,p,i,le);return le([b,E])[0]}multiplyUnsafe(p){let b=this,E=p;if(!o.isValid(E))throw new RangeError("invalid scalar: out of range");if(E===Ye||b.is0())return I.ZERO;if(E===vt)return b;if(ce.hasWindowSize(this))return ce.mulUnsafe(b,E,le);let N=[],S=[];return D(N,S,b,E),wr(I,N,S)}mulAddUnsafe(p,b,E){$(b);let N=[],S=[];return D(N,S,this,p),D(N,S,b,E),wr(I,N,S)}toAffine(p){let b=this,E=p;if(E!=null&&!n.isValid(E))throw new RangeError('"invertedZ" expected valid field element');let{X:N,Y:S,Z:L}=b;if(n.eql(L,n.ONE))return{x:N,y:S};let R=b.is0();E==null&&(E=R?n.ONE:n.inv(L));let z=n.mul(N,E),X=n.mul(S,E),G=n.mul(L,E);if(R)return{x:n.ZERO,y:n.ZERO};if(!n.eql(G,n.ONE))throw new Error("invZ was invalid");return{x:z,y:X}}isTorsionFree(){return i===vt?!0:h?h(I,this):ce.mulUnsafe(this,a).is0()}clearCofactor(){return i===vt?this:u?u(I,this):i<o.ORDER?this.multiplyUnsafe(i):ce.mulUnsafe(this,i,le)}isSmallOrder(){return i===vt?this.is0():this.clearCofactor().is0()}toBytes(p=!0){return Oe(p,"isCompressed"),this.assertValidity(),ne(I,this,p)}toHex(p=!0){return jo(this.toBytes(p))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}};A(I,"BASE",new I(c.Gx,c.Gy,n.ONE)),A(I,"ZERO",new I(n.ZERO,n.ONE,n.ZERO)),A(I,"Fp",n),A(I,"Fn",o);let F=I,le=m=>Ns(F,m),ce=new yr(F,C);return ce.bits>=6&&F.BASE.precompute(6),Object.freeze(F.prototype),Object.freeze(F),F}function zs(t){return Uint8Array.of(t?2:3)}function Ps(t,e){return{secretKey:e.BYTES,publicKey:1+t.BYTES,publicKeyUncompressed:1+2*t.BYTES,publicKeyHasPrefix:!0,signature:2*e.BYTES}}function Wd(t,e={}){Ut(t),_e(e,{},{randomBytes:"function"});let{Fn:r}=t,n=pe(e,"randomBytes")??fr,o=Object.assign(Ps(t.Fp,r),{seed:Math.max(mr(r.ORDER),16)});function c(f){try{let C=r.fromBytes(f);return r.isValidNot0(C)}catch{return!1}}function i(f,C){let{publicKey:x,publicKeyUncompressed:v}=o;C!==void 0&&Oe(C,"isCompressed");try{let O=f.length;return C===!0&&O!==x||C===!1&&O!==v?!1:!t.fromBytes(f).is0()}catch{return!1}}function a(f){return f=f===void 0?n(o.seed):f,br(ye(f,o.seed,"seed"),r.ORDER)}function l(f,C=!0){return t.BASE.multiply(r.fromBytes(f)).toBytes(C)}function d(f){let{secretKey:C,publicKey:x,publicKeyUncompressed:v}=o,O=r._lengths;if(!Dt(f))return;let H=ye(f,void 0,"key").length,P=H===x||H===v,ne=H===C||!!O?.includes(H);if(!(P&&ne))return P}function u(f,C,x=!0){if(d(f)===!0)throw new Error("first arg must be private key");if(d(C)===!1)throw new Error("second arg must be public key");let v=r.fromBytes(f),O=t.fromBytes(C);if(O.is0())throw new Error("invalid public key: point at infinity");return O.multiply(v).toBytes(x)}let h={isValidSecretKey:c,isValidPublicKey:i,randomSecretKey:a},s=Ss(a,l);return Object.freeze(h),Object.freeze(o),Object.freeze({getPublicKey:l,getSharedSecret:u,keygen:s,Point:t,utils:h,lengths:o})}function Us(t,e,r={}){Ut(t);let n=e;rr(n),_e(r,{},{hmac:"function",lowS:"boolean",randomBytes:"function",bits2int:"function",bits2int_modN:"function"});let o=Object.create(null);for(let I of["hmac","lowS","randomBytes","bits2int","bits2int_modN"]){let m=pe(r,I);m!==void 0&&(o[I]=m)}let c=o.randomBytes===void 0?fr:o.randomBytes,i=o.hmac===void 0?(I,m)=>Rs(n,I,m):o.hmac,{Fp:a,Fn:l}=t,{ORDER:d,BITS:u}=l,h=mr(d),s=Xo(c,h),{keygen:f,getPublicKey:C,getSharedSecret:x,utils:v,lengths:O}=Wd(t,o),H={prehash:!0,lowS:typeof o.lowS=="boolean"?o.lowS:!0,format:"compact",extraEntropy:!1},P=d*Ds+vt<a.ORDER;function ne(I){let m=d>>vt;return I>m}function Y(I,m){if(!l.isValidNot0(m))throw new Error(`invalid signature ${I}: out of range 1..Point.Fn.ORDER`);return m}function se(){if(!a.isOdd)throw new Error("Field doesn't support isOdd")}function T(I,m,p){return se(),(I===p?0:2)|Number(a.isOdd(m))}function k(){if(P)throw new Error('"recovered" sig type is not supported for cofactor >2 curves')}function g(I,m){Wo(m);let p=O.signature,b=m==="compact"?p:m==="recovered"?p+1:void 0;return ye(I,b)}class y{constructor(m,p,b){A(this,"r");A(this,"s");A(this,"recovery");if(this.r=Y("r",m),this.s=Y("s",p),b!=null){if(k(),![0,1,2,3].includes(b))throw new Error("invalid recovery id");this.recovery=b}Object.freeze(this)}static fromBytes(m,p=H.format){g(m,p);let b;if(p==="der"){if(m.length>2*l.BYTES+16)throw new xr.Err("invalid signature: DER signature too long");let{r:L,s:R}=xr.toSig(ye(m),l.BYTES+1);return new y(L,R)}p==="recovered"&&(b=m[0],p="compact",m=m.subarray(1));let E=O.signature/2,N=m.subarray(0,E),S=m.subarray(E,E*2);return new y(l.fromBytes(N),l.fromBytes(S),b)}static fromHex(m,p){return this.fromBytes(ur(m),p)}assertRecovery(){let{recovery:m}=this;if(m==null)throw new Error("invalid recovery id: must be present");return m}addRecoveryBit(m){return new y(this.r,this.s,m)}recoverPublicKey(m){let{r:p,s:b}=this,E=this.assertRecovery(),N=E===2||E===3?p+d:p;if(!a.isValid(N))throw new Error("invalid recovery id: sig.r+curve.n != R.x");let S=a.toBytes(N),L=t.fromBytes(Ve(zs((E&1)===0),S)),R=l.inv(N),z=M(ye(m,void 0,"msgHash")),X=l.create(-z*R),G=l.create(b*R),U=t.BASE.mulAddUnsafe(X,L,G);if(U.is0())throw new Error("invalid recovery: point at infinify");return U.assertValidity(),U}hasHighS(){return ne(this.s)}toBytes(m=H.format){if(Wo(m),m==="der")return ur(xr.hexFromSig(this));let{r:p,s:b}=this,E=l.toBytes(p),N=l.toBytes(b);return m==="recovered"?(k(),Ve(Uint8Array.of(this.assertRecovery()),E,N)):Ve(E,N)}toHex(m){return jo(this.toBytes(m))}}Object.freeze(y.prototype),Object.freeze(y);let B=o.bits2int===void 0?function(m){if(m.length>8192)throw new Error("input is too large");let p=ze(m),b=m.length*8-u;return b>0?p>>BigInt(b):p}:o.bits2int,M=o.bits2int_modN===void 0?function(m){return l.create(B(m))}:o.bits2int_modN,j=dn(u);function q(I){return Fo("num < 2^"+u,I,Ye,j),l.toBytes(I)}function $(I,m){return ye(I,void 0,"message"),m?ye(n(I),void 0,"prehashed message"):I}function Z(I,m,p){let{lowS:b,prehash:E,extraEntropy:N,format:S}=Qo(p,H);I=$(I,E);let L=M(I),R=l.fromBytes(m);if(!l.isValidNot0(R))throw new Error("invalid private key");let z=[q(R),q(L)];if(N!==!1){let Q=N===!0?c(O.secretKey):N;z.push(ye(Q,void 0,"extraEntropy"))}let X=Ve(...z),G=L;function U(Q){let J=B(Q);if(!l.isValidNot0(J))return;let ee=t.BASE.multiply(J).toAffine(),_=l.create(ee.x);if(_===Ye)return;let K;if(s!==void 0){let ie=ze(br(s(h),d)),xe=l.inv(l.mul(ie,J)),fe=l.mul(ie,G),te=l.mul(ie,R);K=l.create(xe*l.create(fe+te*_))}else{let ie=Es(J,d);K=l.create(ie*l.create(G+_*R))}if(K===Ye)return;let W=T(ee.x,ee.y,_),ae=K;return b&&ne(K)&&(ae=l.neg(K),W^=1),new y(_,ae,P?void 0:W)}return{seed:X,k2sig:U,format:S}}function D(I,m,p={}){let{seed:b,k2sig:E,format:N}=Z(I,m,p);return ps(n.outputLen,l.BYTES,i)(b,E).toBytes(N)}let V;function F(){if(V!==void 0)return V;let I=[],m=[[t.BASE,!0],[t.BASE,!1],[t.ZERO,!0]];for(let[p,b]of m)try{let E=p.toBytes(b).length;I.includes(E)||I.push(E)}catch{}return V=I}function le(I,m,p,b={}){let{lowS:E,prehash:N,format:S}=Qo(b,H);p=ye(p,void 0,"publicKey");let L=F();if(!L.includes(p.length))throw new RangeError(`"publicKey" expected Uint8Array of length ${L.join(" or ")}, got length=${p.length}`);if(m=$(m,N),!Dt(I)){let R=I instanceof y?", use sig.toBytes()":"";throw new TypeError("verify expects Uint8Array signature"+R)}g(I,S);try{let R=y.fromBytes(I,S),z=t.fromBytes(p);if(z.is0()||E&&R.hasHighS())return!1;let{r:X,s:G}=R,U=M(m),Q=l.inv(G),J=l.create(U*Q),ee=l.create(X*Q),_=t.BASE.mulAddUnsafe(J,z,ee);if(_.is0())return!1;let K=_.toAffine();return!(l.create(K.x)!==X||S==="recovered"&&R.recovery!==T(K.x,K.y,X))}catch{return!1}}function ce(I,m,p={}){let{prehash:b}=Qo(p,H);return m=$(m,b),y.fromBytes(I,"recovered").recoverPublicKey(m).toBytes()}return Object.freeze({keygen:f,getPublicKey:C,getSharedSecret:x,utils:v,lengths:O,Point:t,sign:D,verify:le,recoverPublicKey:ce,Signature:y,hash:n})}var ta={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},eu={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]};var Fs=BigInt(2);function tu(t){let e=ta.p,r=BigInt(3),n=BigInt(6),o=BigInt(11),c=BigInt(22),i=BigInt(23),a=BigInt(44),l=BigInt(88),d=t*t*t%e,u=d*d*t%e,h=Me(u,r,e)*u%e,s=Me(h,r,e)*u%e,f=Me(s,Fs,e)*d%e,C=Me(f,o,e)*f%e,x=Me(C,c,e)*C%e,v=Me(x,a,e)*x%e,O=Me(v,l,e)*v%e,H=Me(O,a,e)*x%e,P=Me(H,r,e)*u%e,ne=Me(P,i,e)*C%e,Y=Me(ne,n,e)*d%e,se=Me(Y,Fs,e);if(!ea.eql(ea.sqr(se),t))throw new Error("Cannot find square root");return se}var ea=Pt(ta.p,{sqrt:tu}),nu=js(ta,{Fp:ea,endo:eu}),Er=Us(nu,rt);var na=new Int32Array(new ArrayBuffer(64)),qs=new Int32Array(32),Ks=new Int32Array(new ArrayBuffer(20)),Vs=Int32Array.from([1732584193,4023233417,2562383102,271733878,3285377520]);function ru(t,e,r){t[e]=r,t[e+1]=r>>>8,t[e+2]=r>>>16,t[e+3]=r>>>24}function ra(t,e){let r=t[0],n=r,o=t[1],c=o,i=t[2],a=i,l=t[3],d=l,u=t[4],h=u,s,f;s=(r+e[0]|0)+(o^(i^l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1352829926|0)+e[5]|0)+(c^(a|~d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[1]|0)+(o^(i^l))|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1352829926|0)+e[14]|0)+(c^(a|~d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[2]|0)+(o^(i^l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1352829926|0)+e[7]|0)+(c^(a|~d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[3]|0)+(o^(i^l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1352829926|0)+e[0]|0)+(c^(a|~d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[4]|0)+(o^(i^l))|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1352829926|0)+e[9]|0)+(c^(a|~d))|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[5]|0)+(o^(i^l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1352829926|0)+e[2]|0)+(c^(a|~d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[6]|0)+(o^(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1352829926|0)+e[11]|0)+(c^(a|~d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[7]|0)+(o^(i^l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1352829926|0)+e[4]|0)+(c^(a|~d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[8]|0)+(o^(i^l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1352829926|0)+e[13]|0)+(c^(a|~d))|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[9]|0)+(o^(i^l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1352829926|0)+e[6]|0)+(c^(a|~d))|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[10]|0)+(o^(i^l))|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1352829926|0)+e[15]|0)+(c^(a|~d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[11]|0)+(o^(i^l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1352829926|0)+e[8]|0)+(c^(a|~d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[12]|0)+(o^(i^l))|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1352829926|0)+e[1]|0)+(c^(a|~d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[13]|0)+(o^(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1352829926|0)+e[10]|0)+(c^(a|~d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[14]|0)+(o^(i^l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1352829926|0)+e[3]|0)+(c^(a|~d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[15]|0)+(o^(i^l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1352829926|0)+e[12]|0)+(c^(a|~d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[7]|0)+(l^o&(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1548603684|0)+e[6]|0)+(c&d|a&~d)|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[4]|0)+(l^o&(i^l))|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1548603684|0)+e[11]|0)+(c&d|a&~d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[13]|0)+(l^o&(i^l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1548603684|0)+e[3]|0)+(c&d|a&~d)|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[1]|0)+(l^o&(i^l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1548603684|0)+e[7]|0)+(c&d|a&~d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[10]|0)+(l^o&(i^l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1548603684|0)+e[0]|0)+(c&d|a&~d)|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[6]|0)+(l^o&(i^l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1548603684|0)+e[13]|0)+(c&d|a&~d)|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[15]|0)+(l^o&(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1548603684|0)+e[5]|0)+(c&d|a&~d)|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[3]|0)+(l^o&(i^l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1548603684|0)+e[10]|0)+(c&d|a&~d)|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[12]|0)+(l^o&(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1548603684|0)+e[14]|0)+(c&d|a&~d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[0]|0)+(l^o&(i^l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1548603684|0)+e[15]|0)+(c&d|a&~d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[9]|0)+(l^o&(i^l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1548603684|0)+e[8]|0)+(c&d|a&~d)|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[5]|0)+(l^o&(i^l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1548603684|0)+e[12]|0)+(c&d|a&~d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[2]|0)+(l^o&(i^l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1548603684|0)+e[4]|0)+(c&d|a&~d)|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[14]|0)+(l^o&(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1548603684|0)+e[9]|0)+(c&d|a&~d)|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[11]|0)+(l^o&(i^l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1548603684|0)+e[1]|0)+(c&d|a&~d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[8]|0)+(l^o&(i^l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1548603684|0)+e[2]|0)+(c&d|a&~d)|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[3]|0)+((o|~i)^l)|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1836072691|0)+e[15]|0)+((c|~a)^d)|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[10]|0)+((o|~i)^l)|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1836072691|0)+e[5]|0)+((c|~a)^d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[14]|0)+((o|~i)^l)|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1836072691|0)+e[1]|0)+((c|~a)^d)|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[4]|0)+((o|~i)^l)|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1836072691|0)+e[3]|0)+((c|~a)^d)|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[9]|0)+((o|~i)^l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1836072691|0)+e[7]|0)+((c|~a)^d)|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[15]|0)+((o|~i)^l)|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1836072691|0)+e[14]|0)+((c|~a)^d)|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[8]|0)+((o|~i)^l)|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1836072691|0)+e[6]|0)+((c|~a)^d)|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[1]|0)+((o|~i)^l)|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1836072691|0)+e[9]|0)+((c|~a)^d)|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[2]|0)+((o|~i)^l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1836072691|0)+e[11]|0)+((c|~a)^d)|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[7]|0)+((o|~i)^l)|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1836072691|0)+e[8]|0)+((c|~a)^d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[0]|0)+((o|~i)^l)|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1836072691|0)+e[12]|0)+((c|~a)^d)|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[6]|0)+((o|~i)^l)|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1836072691|0)+e[2]|0)+((c|~a)^d)|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[13]|0)+((o|~i)^l)|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1836072691|0)+e[10]|0)+((c|~a)^d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[11]|0)+((o|~i)^l)|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1836072691|0)+e[0]|0)+((c|~a)^d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[5]|0)+((o|~i)^l)|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1836072691|0)+e[4]|0)+((c|~a)^d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[12]|0)+((o|~i)^l)|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+1836072691|0)+e[13]|0)+((c|~a)^d)|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[1]|0)+(o&l|i&~l)|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+2053994217|0)+e[8]|0)+(d^c&(a^d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[9]|0)+(o&l|i&~l)|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+2053994217|0)+e[6]|0)+(d^c&(a^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[11]|0)+(o&l|i&~l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+2053994217|0)+e[4]|0)+(d^c&(a^d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[10]|0)+(o&l|i&~l)|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+2053994217|0)+e[1]|0)+(d^c&(a^d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[0]|0)+(o&l|i&~l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+2053994217|0)+e[3]|0)+(d^c&(a^d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[8]|0)+(o&l|i&~l)|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+2053994217|0)+e[11]|0)+(d^c&(a^d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[12]|0)+(o&l|i&~l)|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+2053994217|0)+e[15]|0)+(d^c&(a^d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[4]|0)+(o&l|i&~l)|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+2053994217|0)+e[0]|0)+(d^c&(a^d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[13]|0)+(o&l|i&~l)|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+2053994217|0)+e[5]|0)+(d^c&(a^d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[3]|0)+(o&l|i&~l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+2053994217|0)+e[12]|0)+(d^c&(a^d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[7]|0)+(o&l|i&~l)|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+2053994217|0)+e[2]|0)+(d^c&(a^d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[15]|0)+(o&l|i&~l)|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+2053994217|0)+e[13]|0)+(d^c&(a^d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[14]|0)+(o&l|i&~l)|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+2053994217|0)+e[9]|0)+(d^c&(a^d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[5]|0)+(o&l|i&~l)|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+2053994217|0)+e[7]|0)+(d^c&(a^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[6]|0)+(o&l|i&~l)|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+2053994217|0)+e[10]|0)+(d^c&(a^d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[2]|0)+(o&l|i&~l)|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((n+2053994217|0)+e[14]|0)+(d^c&(a^d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[4]|0)+(o^(i|~l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(n+e[12]|0)+(c^(a^d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[0]|0)+(o^(i|~l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(n+e[15]|0)+(c^(a^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[5]|0)+(o^(i|~l))|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(n+e[10]|0)+(c^(a^d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[9]|0)+(o^(i|~l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(n+e[4]|0)+(c^(a^d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[7]|0)+(o^(i|~l))|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(n+e[1]|0)+(c^(a^d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[12]|0)+(o^(i|~l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(n+e[5]|0)+(c^(a^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[2]|0)+(o^(i|~l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(n+e[8]|0)+(c^(a^d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[10]|0)+(o^(i|~l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(n+e[7]|0)+(c^(a^d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[14]|0)+(o^(i|~l))|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(n+e[6]|0)+(c^(a^d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[1]|0)+(o^(i|~l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(n+e[2]|0)+(c^(a^d))|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[3]|0)+(o^(i|~l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(n+e[13]|0)+(c^(a^d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[8]|0)+(o^(i|~l))|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(n+e[14]|0)+(c^(a^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[11]|0)+(o^(i|~l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(n+e[0]|0)+(c^(a^d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[6]|0)+(o^(i|~l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(n+e[3]|0)+(c^(a^d))|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[15]|0)+(o^(i|~l))|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(n+e[9]|0)+(c^(a^d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[13]|0)+(o^(i|~l))|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(n+e[11]|0)+(c^(a^d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=a<<10|a>>>22,a=c,c=f,f=(t[1]+i|0)+d|0,t[1]=(t[2]+l|0)+h|0,t[2]=(t[3]+u|0)+n|0,t[3]=(t[4]+r|0)+c|0,t[4]=(t[0]+o|0)+a|0,t[0]=f}function ou(t,e,r,n){let o=0;for(;o+4<=e;o+=4)r[o>>>2]=t[o]|t[o+1]<<8|t[o+2]<<16|t[o+3]<<24;let c=0,i=0;for(;o<e;o++,i+=8)c|=t[o]<<i;r[o>>>2]=c|128<<i;let a=e>55;if(r[a?30:14]=e*8,n.set(Vs),ra(n,r),a){for(let d=0;d<16;d++)r[d]=r[d+16];ra(n,r)}let l=new Uint8Array(20);for(let d=0;d<5;d++)ru(l,4*d,n[d]);return l}function au(t,e){try{return ou(t,e,qs,Ks)}finally{let r=e>55?32:16;for(let n=0;n<r;n++)qs[n]=0;for(let n=0;n<5;n++)Ks[n]=0}}var oa=class extends _t{constructor(){super(64,20,8,!0);A(this,"S",Vs.slice())}get(){return this.S}_cloneInto(r){return(r||(r=new this.constructor)).S.set(this.S),this._cloneIntoMeta(r)}process(r,n){for(let o=0;o<16;o++,n+=4)na[o]=r.getInt32(n,!0);ra(this.S,na)}roundClean(){for(let r=0;r<16;r++)na[r]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let r=0;r<5;r++)this.S[r]=0}},iu=sr(()=>new oa);function su(t){return ir(t,119,au)}var Gs=su(iu);var la=Qn(rt),ca=41,cu=100,lu=169,aa=2147483648,da=t=>String(t||"").normalize("NFKD").trim().toLowerCase().split(/\s+/).join(" "),$s=()=>Za(Vr,128),Tr=t=>Qa(t,Vr),du=t=>Gs(rt(t)),uu=t=>Array.from(t,e=>e.toString(16).padStart(2,"0")).join(""),Zs=t=>{let e=new Uint8Array(21);return e[0]=ca,e.set(du(t),1),la.encode(e)};function ua(t){try{let e=la.decode(String(t).trim());return e.length!==21||e[0]!==ca&&e[0]!==cu?null:{kind:e[0]===ca?"key":"script",hash:uu(e.slice(1))}}catch{return null}}function fn(t,e="",r=0){let n=er.fromMasterSeed(Wa(t,e)).deriveChild(aa+88).deriveChild(aa).deriveChild(aa+r);return{priv:n.privateKey,address:Zs(n.publicKey)}}function Et(t){let e=la.decode(String(t).trim());if(e[0]!==lu||!(e.length===33||e.length===34&&e[33]===1))throw new Error("This is not an HTMLCOIN private key.");let r=e.slice(1,33);return{priv:r,compressed:e.length===34,address:Zs(Er.getPublicKey(r,e.length===34))}}var Xs=new TextEncoder,fu=new TextDecoder,Ys=6e5,ia=t=>btoa(String.fromCharCode(...t)),sa=t=>Uint8Array.from(atob(t),e=>e.charCodeAt(0));async function Js(t,e,r){let n=await crypto.subtle.importKey("raw",Xs.encode(t.normalize("NFKC")),"PBKDF2",!1,["deriveKey"]);return crypto.subtle.deriveKey({name:"PBKDF2",hash:"SHA-256",salt:e,iterations:r},n,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"])}async function Qs(t,e){let r=crypto.getRandomValues(new Uint8Array(16)),n=crypto.getRandomValues(new Uint8Array(12)),o=await crypto.subtle.encrypt({name:"AES-GCM",iv:n},await Js(e,r,Ys),Xs.encode(JSON.stringify(t)));return{v:1,iter:Ys,salt:ia(r),iv:ia(n),ct:ia(new Uint8Array(o))}}async function hn(t,e){try{return JSON.parse(fu.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:sa(t.iv)},await Js(e,sa(t.salt),t.iter),sa(t.ct))))}catch{throw new Error("Wrong password.")}}var Ft=function(t,e){let o=t,c=pn[e],i=null,a=0,l=null,d=[],u={},h=function(T,k){a=o*4+17,i=(function(g){let y=new Array(g);for(let B=0;B<g;B+=1){y[B]=new Array(g);for(let M=0;M<g;M+=1)y[B][M]=null}return y})(a),s(0,0),s(a-7,0),s(0,a-7),x(),C(),O(T,k),o>=7&&v(T),l==null&&(l=ne(o,c,d)),H(l,k)},s=function(T,k){for(let g=-1;g<=7;g+=1)if(!(T+g<=-1||a<=T+g))for(let y=-1;y<=7;y+=1)k+y<=-1||a<=k+y||(0<=g&&g<=6&&(y==0||y==6)||0<=y&&y<=6&&(g==0||g==6)||2<=g&&g<=4&&2<=y&&y<=4?i[T+g][k+y]=!0:i[T+g][k+y]=!1)},f=function(){let T=0,k=0;for(let g=0;g<8;g+=1){h(!0,g);let y=lt.getLostPoint(u);(g==0||T>y)&&(T=y,k=g)}return k},C=function(){for(let T=8;T<a-8;T+=1)i[T][6]==null&&(i[T][6]=T%2==0);for(let T=8;T<a-8;T+=1)i[6][T]==null&&(i[6][T]=T%2==0)},x=function(){let T=lt.getPatternPosition(o);for(let k=0;k<T.length;k+=1)for(let g=0;g<T.length;g+=1){let y=T[k],B=T[g];if(i[y][B]==null)for(let M=-2;M<=2;M+=1)for(let j=-2;j<=2;j+=1)M==-2||M==2||j==-2||j==2||M==0&&j==0?i[y+M][B+j]=!0:i[y+M][B+j]=!1}},v=function(T){let k=lt.getBCHTypeNumber(o);for(let g=0;g<18;g+=1){let y=!T&&(k>>g&1)==1;i[Math.floor(g/3)][g%3+a-8-3]=y}for(let g=0;g<18;g+=1){let y=!T&&(k>>g&1)==1;i[g%3+a-8-3][Math.floor(g/3)]=y}},O=function(T,k){let g=c<<3|k,y=lt.getBCHTypeInfo(g);for(let B=0;B<15;B+=1){let M=!T&&(y>>B&1)==1;B<6?i[B][8]=M:B<8?i[B+1][8]=M:i[a-15+B][8]=M}for(let B=0;B<15;B+=1){let M=!T&&(y>>B&1)==1;B<8?i[8][a-B-1]=M:B<9?i[8][15-B-1+1]=M:i[8][15-B-1]=M}i[a-8][8]=!T},H=function(T,k){let g=-1,y=a-1,B=7,M=0,j=lt.getMaskFunction(k);for(let q=a-1;q>0;q-=2)for(q==6&&(q-=1);;){for(let $=0;$<2;$+=1)if(i[y][q-$]==null){let Z=!1;M<T.length&&(Z=(T[M]>>>B&1)==1),j(y,q-$)&&(Z=!Z),i[y][q-$]=Z,B-=1,B==-1&&(M+=1,B=7)}if(y+=g,y<0||a<=y){y-=g,g=-g;break}}},P=function(T,k){let g=0,y=0,B=0,M=new Array(k.length),j=new Array(k.length);for(let D=0;D<k.length;D+=1){let V=k[D].dataCount,F=k[D].totalCount-V;y=Math.max(y,V),B=Math.max(B,F),M[D]=new Array(V);for(let m=0;m<M[D].length;m+=1)M[D][m]=255&T.getBuffer()[m+g];g+=V;let le=lt.getErrorCorrectPolynomial(F),I=gn(M[D],le.getLength()-1).mod(le);j[D]=new Array(le.getLength()-1);for(let m=0;m<j[D].length;m+=1){let p=m+I.getLength()-j[D].length;j[D][m]=p>=0?I.getAt(p):0}}let q=0;for(let D=0;D<k.length;D+=1)q+=k[D].totalCount;let $=new Array(q),Z=0;for(let D=0;D<y;D+=1)for(let V=0;V<k.length;V+=1)D<M[V].length&&($[Z]=M[V][D],Z+=1);for(let D=0;D<B;D+=1)for(let V=0;V<k.length;V+=1)D<j[V].length&&($[Z]=j[V][D],Z+=1);return $},ne=function(T,k,g){let y=ec.getRSBlocks(T,k),B=tc();for(let j=0;j<g.length;j+=1){let q=g[j];B.put(q.getMode(),4),B.put(q.getLength(),lt.getLengthInBits(q.getMode(),T)),q.write(B)}let M=0;for(let j=0;j<y.length;j+=1)M+=y[j].dataCount;if(B.getLengthInBits()>M*8)throw"code length overflow. ("+B.getLengthInBits()+">"+M*8+")";for(B.getLengthInBits()+4<=M*8&&B.put(0,4);B.getLengthInBits()%8!=0;)B.putBit(!1);for(;!(B.getLengthInBits()>=M*8||(B.put(236,8),B.getLengthInBits()>=M*8));)B.put(17,8);return P(B,y)};u.addData=function(T,k){k=k||"Byte";let g=null;switch(k){case"Numeric":g=hu(T);break;case"Alphanumeric":g=pu(T);break;case"Byte":g=gu(T);break;case"Kanji":g=mu(T);break;default:throw"mode:"+k}d.push(g),l=null},u.isDark=function(T,k){if(T<0||a<=T||k<0||a<=k)throw T+","+k;return i[T][k]},u.getModuleCount=function(){return a},u.make=function(){if(o<1){let T=1;for(;T<40;T++){let k=ec.getRSBlocks(T,c),g=tc();for(let B=0;B<d.length;B++){let M=d[B];g.put(M.getMode(),4),g.put(M.getLength(),lt.getLengthInBits(M.getMode(),T)),M.write(g)}let y=0;for(let B=0;B<k.length;B++)y+=k[B].dataCount;if(g.getLengthInBits()<=y*8)break}o=T}h(!1,f())},u.createTableTag=function(T,k){T=T||2,k=typeof k>"u"?T*4:k;let g="";g+='<table style="',g+=" border-width: 0px; border-style: none;",g+=" border-collapse: collapse;",g+=" padding: 0px; margin: "+k+"px;",g+='">',g+="<tbody>";for(let y=0;y<u.getModuleCount();y+=1){g+="<tr>";for(let B=0;B<u.getModuleCount();B+=1)g+='<td style="',g+=" border-width: 0px; border-style: none;",g+=" border-collapse: collapse;",g+=" padding: 0px; margin: 0px;",g+=" width: "+T+"px;",g+=" height: "+T+"px;",g+=" background-color: ",g+=u.isDark(y,B)?"#000000":"#ffffff",g+=";",g+='"/>';g+="</tr>"}return g+="</tbody>",g+="</table>",g},u.createSvgTag=function(T,k,g,y){let B={};typeof arguments[0]=="object"&&(B=arguments[0],T=B.cellSize,k=B.margin,g=B.alt,y=B.title),T=T||2,k=typeof k>"u"?T*4:k,g=typeof g=="string"?{text:g}:g||{},g.text=g.text||null,g.id=g.text?g.id||"qrcode-description":null,y=typeof y=="string"?{text:y}:y||{},y.text=y.text||null,y.id=y.text?y.id||"qrcode-title":null;let M=u.getModuleCount()*T+k*2,j,q,$,Z,D="",V;for(V="l"+T+",0 0,"+T+" -"+T+",0 0,-"+T+"z ",D+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',D+=B.scalable?"":' width="'+M+'px" height="'+M+'px"',D+=' viewBox="0 0 '+M+" "+M+'" ',D+=' preserveAspectRatio="xMinYMin meet"',D+=y.text||g.text?' role="img" aria-labelledby="'+Y([y.id,g.id].join(" ").trim())+'"':"",D+=">",D+=y.text?'<title id="'+Y(y.id)+'">'+Y(y.text)+"</title>":"",D+=g.text?'<description id="'+Y(g.id)+'">'+Y(g.text)+"</description>":"",D+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',D+='<path d="',$=0;$<u.getModuleCount();$+=1)for(Z=$*T+k,j=0;j<u.getModuleCount();j+=1)u.isDark($,j)&&(q=j*T+k,D+="M"+q+","+Z+V);return D+='" stroke="transparent" fill="black"/>',D+="</svg>",D},u.createDataURL=function(T,k){T=T||2,k=typeof k>"u"?T*4:k;let g=u.getModuleCount()*T+k*2,y=k,B=g-k;return ku(g,g,function(M,j){if(y<=M&&M<B&&y<=j&&j<B){let q=Math.floor((M-y)/T),$=Math.floor((j-y)/T);return u.isDark($,q)?0:1}else return 1})},u.createImgTag=function(T,k,g){T=T||2,k=typeof k>"u"?T*4:k;let y=u.getModuleCount()*T+k*2,B="";return B+="<img",B+=' src="',B+=u.createDataURL(T,k),B+='"',B+=' width="',B+=y,B+='"',B+=' height="',B+=y,B+='"',g&&(B+=' alt="',B+=Y(g),B+='"'),B+="/>",B};let Y=function(T){let k="";for(let g=0;g<T.length;g+=1){let y=T.charAt(g);switch(y){case"<":k+="&lt;";break;case">":k+="&gt;";break;case"&":k+="&amp;";break;case'"':k+="&quot;";break;default:k+=y;break}}return k},se=function(T){T=typeof T>"u"?2:T;let g=u.getModuleCount()*1+T*2,y=T,B=g-T,M,j,q,$,Z,D={"██":"█","█ ":"▀"," █":"▄","  ":" "},V={"██":"▀","█ ":"▀"," █":" ","  ":" "},F="";for(M=0;M<g;M+=2){for(q=Math.floor((M-y)/1),$=Math.floor((M+1-y)/1),j=0;j<g;j+=1)Z="█",y<=j&&j<B&&y<=M&&M<B&&u.isDark(q,Math.floor((j-y)/1))&&(Z=" "),y<=j&&j<B&&y<=M+1&&M+1<B&&u.isDark($,Math.floor((j-y)/1))?Z+=" ":Z+="█",F+=T<1&&M+1>=B?V[Z]:D[Z];F+=`
`}return g%2&&T>0?F.substring(0,F.length-g-1)+Array(g+1).join("▀"):F.substring(0,F.length-1)};return u.createASCII=function(T,k){if(T=T||1,T<2)return se(k);T-=1,k=typeof k>"u"?T*2:k;let g=u.getModuleCount()*T+k*2,y=k,B=g-k,M,j,q,$,Z=Array(T+1).join("██"),D=Array(T+1).join("  "),V="",F="";for(M=0;M<g;M+=1){for(q=Math.floor((M-y)/T),F="",j=0;j<g;j+=1)$=1,y<=j&&j<B&&y<=M&&M<B&&u.isDark(q,Math.floor((j-y)/T))&&($=0),F+=$?Z:D;for(q=0;q<T;q+=1)V+=F+`
`}return V.substring(0,V.length-1)},u.renderTo2dContext=function(T,k){k=k||2;let g=u.getModuleCount();for(let y=0;y<g;y++)for(let B=0;B<g;B++)T.fillStyle=u.isDark(y,B)?"black":"white",T.fillRect(B*k,y*k,k,k)},u};Ft.stringToBytes=function(t){let e=[];for(let r=0;r<t.length;r+=1){let n=t.charCodeAt(r);e.push(n&255)}return e};Ft.createStringToBytes=function(t,e){let r=(function(){let o=yu(t),c=function(){let l=o.read();if(l==-1)throw"eof";return l},i=0,a={};for(;;){let l=o.read();if(l==-1)break;let d=c(),u=c(),h=c(),s=String.fromCharCode(l<<8|d),f=u<<8|h;a[s]=f,i+=1}if(i!=e)throw i+" != "+e;return a})(),n=63;return function(o){let c=[];for(let i=0;i<o.length;i+=1){let a=o.charCodeAt(i);if(a<128)c.push(a);else{let l=r[o.charAt(i)];typeof l=="number"?(l&255)==l?c.push(l):(c.push(l>>>8),c.push(l&255)):c.push(n)}}return c}};var ve={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},pn={L:1,M:0,Q:3,H:2},ct={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},lt=(function(){let t=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,r=7973,n=21522,o={},c=function(i){let a=0;for(;i!=0;)a+=1,i>>>=1;return a};return o.getBCHTypeInfo=function(i){let a=i<<10;for(;c(a)-c(e)>=0;)a^=e<<c(a)-c(e);return(i<<10|a)^n},o.getBCHTypeNumber=function(i){let a=i<<12;for(;c(a)-c(r)>=0;)a^=r<<c(a)-c(r);return i<<12|a},o.getPatternPosition=function(i){return t[i-1]},o.getMaskFunction=function(i){switch(i){case ct.PATTERN000:return function(a,l){return(a+l)%2==0};case ct.PATTERN001:return function(a,l){return a%2==0};case ct.PATTERN010:return function(a,l){return l%3==0};case ct.PATTERN011:return function(a,l){return(a+l)%3==0};case ct.PATTERN100:return function(a,l){return(Math.floor(a/2)+Math.floor(l/3))%2==0};case ct.PATTERN101:return function(a,l){return a*l%2+a*l%3==0};case ct.PATTERN110:return function(a,l){return(a*l%2+a*l%3)%2==0};case ct.PATTERN111:return function(a,l){return(a*l%3+(a+l)%2)%2==0};default:throw"bad maskPattern:"+i}},o.getErrorCorrectPolynomial=function(i){let a=gn([1],0);for(let l=0;l<i;l+=1)a=a.multiply(gn([1,dt.gexp(l)],0));return a},o.getLengthInBits=function(i,a){if(1<=a&&a<10)switch(i){case ve.MODE_NUMBER:return 10;case ve.MODE_ALPHA_NUM:return 9;case ve.MODE_8BIT_BYTE:return 8;case ve.MODE_KANJI:return 8;default:throw"mode:"+i}else if(a<27)switch(i){case ve.MODE_NUMBER:return 12;case ve.MODE_ALPHA_NUM:return 11;case ve.MODE_8BIT_BYTE:return 16;case ve.MODE_KANJI:return 10;default:throw"mode:"+i}else if(a<41)switch(i){case ve.MODE_NUMBER:return 14;case ve.MODE_ALPHA_NUM:return 13;case ve.MODE_8BIT_BYTE:return 16;case ve.MODE_KANJI:return 12;default:throw"mode:"+i}else throw"type:"+a},o.getLostPoint=function(i){let a=i.getModuleCount(),l=0;for(let h=0;h<a;h+=1)for(let s=0;s<a;s+=1){let f=0,C=i.isDark(h,s);for(let x=-1;x<=1;x+=1)if(!(h+x<0||a<=h+x))for(let v=-1;v<=1;v+=1)s+v<0||a<=s+v||x==0&&v==0||C==i.isDark(h+x,s+v)&&(f+=1);f>5&&(l+=3+f-5)}for(let h=0;h<a-1;h+=1)for(let s=0;s<a-1;s+=1){let f=0;i.isDark(h,s)&&(f+=1),i.isDark(h+1,s)&&(f+=1),i.isDark(h,s+1)&&(f+=1),i.isDark(h+1,s+1)&&(f+=1),(f==0||f==4)&&(l+=3)}for(let h=0;h<a;h+=1)for(let s=0;s<a-6;s+=1)i.isDark(h,s)&&!i.isDark(h,s+1)&&i.isDark(h,s+2)&&i.isDark(h,s+3)&&i.isDark(h,s+4)&&!i.isDark(h,s+5)&&i.isDark(h,s+6)&&(l+=40);for(let h=0;h<a;h+=1)for(let s=0;s<a-6;s+=1)i.isDark(s,h)&&!i.isDark(s+1,h)&&i.isDark(s+2,h)&&i.isDark(s+3,h)&&i.isDark(s+4,h)&&!i.isDark(s+5,h)&&i.isDark(s+6,h)&&(l+=40);let d=0;for(let h=0;h<a;h+=1)for(let s=0;s<a;s+=1)i.isDark(s,h)&&(d+=1);let u=Math.abs(100*d/a/a-50)/5;return l+=u*10,l},o})(),dt=(function(){let t=new Array(256),e=new Array(256);for(let n=0;n<8;n+=1)t[n]=1<<n;for(let n=8;n<256;n+=1)t[n]=t[n-4]^t[n-5]^t[n-6]^t[n-8];for(let n=0;n<255;n+=1)e[t[n]]=n;let r={};return r.glog=function(n){if(n<1)throw"glog("+n+")";return e[n]},r.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return t[n]},r})(),gn=function(t,e){if(typeof t.length>"u")throw t.length+"/"+e;let r=(function(){let o=0;for(;o<t.length&&t[o]==0;)o+=1;let c=new Array(t.length-o+e);for(let i=0;i<t.length-o;i+=1)c[i]=t[i+o];return c})(),n={};return n.getAt=function(o){return r[o]},n.getLength=function(){return r.length},n.multiply=function(o){let c=new Array(n.getLength()+o.getLength()-1);for(let i=0;i<n.getLength();i+=1)for(let a=0;a<o.getLength();a+=1)c[i+a]^=dt.gexp(dt.glog(n.getAt(i))+dt.glog(o.getAt(a)));return gn(c,0)},n.mod=function(o){if(n.getLength()-o.getLength()<0)return n;let c=dt.glog(n.getAt(0))-dt.glog(o.getAt(0)),i=new Array(n.getLength());for(let a=0;a<n.getLength();a+=1)i[a]=n.getAt(a);for(let a=0;a<o.getLength();a+=1)i[a]^=dt.gexp(dt.glog(o.getAt(a))+c);return gn(i,0).mod(o)},n},ec=(function(){let t=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],e=function(o,c){let i={};return i.totalCount=o,i.dataCount=c,i},r={},n=function(o,c){switch(c){case pn.L:return t[(o-1)*4+0];case pn.M:return t[(o-1)*4+1];case pn.Q:return t[(o-1)*4+2];case pn.H:return t[(o-1)*4+3];default:return}};return r.getRSBlocks=function(o,c){let i=n(o,c);if(typeof i>"u")throw"bad rs block @ typeNumber:"+o+"/errorCorrectionLevel:"+c;let a=i.length/3,l=[];for(let d=0;d<a;d+=1){let u=i[d*3+0],h=i[d*3+1],s=i[d*3+2];for(let f=0;f<u;f+=1)l.push(e(h,s))}return l},r})(),tc=function(){let t=[],e=0,r={};return r.getBuffer=function(){return t},r.getAt=function(n){let o=Math.floor(n/8);return(t[o]>>>7-n%8&1)==1},r.put=function(n,o){for(let c=0;c<o;c+=1)r.putBit((n>>>o-c-1&1)==1)},r.getLengthInBits=function(){return e},r.putBit=function(n){let o=Math.floor(e/8);t.length<=o&&t.push(0),n&&(t[o]|=128>>>e%8),e+=1},r},hu=function(t){let e=ve.MODE_NUMBER,r=t,n={};n.getMode=function(){return e},n.getLength=function(i){return r.length},n.write=function(i){let a=r,l=0;for(;l+2<a.length;)i.put(o(a.substring(l,l+3)),10),l+=3;l<a.length&&(a.length-l==1?i.put(o(a.substring(l,l+1)),4):a.length-l==2&&i.put(o(a.substring(l,l+2)),7))};let o=function(i){let a=0;for(let l=0;l<i.length;l+=1)a=a*10+c(i.charAt(l));return a},c=function(i){if("0"<=i&&i<="9")return i.charCodeAt(0)-48;throw"illegal char :"+i};return n},pu=function(t){let e=ve.MODE_ALPHA_NUM,r=t,n={};n.getMode=function(){return e},n.getLength=function(c){return r.length},n.write=function(c){let i=r,a=0;for(;a+1<i.length;)c.put(o(i.charAt(a))*45+o(i.charAt(a+1)),11),a+=2;a<i.length&&c.put(o(i.charAt(a)),6)};let o=function(c){if("0"<=c&&c<="9")return c.charCodeAt(0)-48;if("A"<=c&&c<="Z")return c.charCodeAt(0)-65+10;switch(c){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+c}};return n},gu=function(t){let e=ve.MODE_8BIT_BYTE,r=t,n=Ft.stringToBytes(t),o={};return o.getMode=function(){return e},o.getLength=function(c){return n.length},o.write=function(c){for(let i=0;i<n.length;i+=1)c.put(n[i],8)},o},mu=function(t){let e=ve.MODE_KANJI,r=t,n=Ft.stringToBytes;(function(i,a){let l=n(i);if(l.length!=2||(l[0]<<8|l[1])!=a)throw"sjis not supported."})("友",38726);let o=n(t),c={};return c.getMode=function(){return e},c.getLength=function(i){return~~(o.length/2)},c.write=function(i){let a=o,l=0;for(;l+1<a.length;){let d=(255&a[l])<<8|255&a[l+1];if(33088<=d&&d<=40956)d-=33088;else if(57408<=d&&d<=60351)d-=49472;else throw"illegal char at "+(l+1)+"/"+d;d=(d>>>8&255)*192+(d&255),i.put(d,13),l+=2}if(l<a.length)throw"illegal char at "+(l+1)},c},nc=function(){let t=[],e={};return e.writeByte=function(r){t.push(r&255)},e.writeShort=function(r){e.writeByte(r),e.writeByte(r>>>8)},e.writeBytes=function(r,n,o){n=n||0,o=o||r.length;for(let c=0;c<o;c+=1)e.writeByte(r[c+n])},e.writeString=function(r){for(let n=0;n<r.length;n+=1)e.writeByte(r.charCodeAt(n))},e.toByteArray=function(){return t},e.toString=function(){let r="";r+="[";for(let n=0;n<t.length;n+=1)n>0&&(r+=","),r+=t[n];return r+="]",r},e},bu=function(){let t=0,e=0,r=0,n="",o={},c=function(a){n+=String.fromCharCode(i(a&63))},i=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return o.writeByte=function(a){for(t=t<<8|a&255,e+=8,r+=1;e>=6;)c(t>>>e-6),e-=6},o.flush=function(){if(e>0&&(c(t<<6-e),t=0,e=0),r%3!=0){let a=3-r%3;for(let l=0;l<a;l+=1)n+="="}},o.toString=function(){return n},o},yu=function(t){let e=t,r=0,n=0,o=0,c={};c.read=function(){for(;o<8;){if(r>=e.length){if(o==0)return-1;throw"unexpected end of file./"+o}let l=e.charAt(r);if(r+=1,l=="=")return o=0,-1;if(l.match(/^\s$/))continue;n=n<<6|i(l.charCodeAt(0)),o+=6}let a=n>>>o-8&255;return o-=8,a};let i=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return c},wu=function(t,e){let r=t,n=e,o=new Array(t*e),c={};c.setPixel=function(d,u,h){o[u*r+d]=h},c.write=function(d){d.writeString("GIF87a"),d.writeShort(r),d.writeShort(n),d.writeByte(128),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(255),d.writeByte(255),d.writeByte(255),d.writeString(","),d.writeShort(0),d.writeShort(0),d.writeShort(r),d.writeShort(n),d.writeByte(0);let u=2,h=a(u);d.writeByte(u);let s=0;for(;h.length-s>255;)d.writeByte(255),d.writeBytes(h,s,255),s+=255;d.writeByte(h.length-s),d.writeBytes(h,s,h.length-s),d.writeByte(0),d.writeString(";")};let i=function(d){let u=d,h=0,s=0,f={};return f.write=function(C,x){if(C>>>x)throw"length over";for(;h+x>=8;)u.writeByte(255&(C<<h|s)),x-=8-h,C>>>=8-h,s=0,h=0;s=C<<h|s,h=h+x},f.flush=function(){h>0&&u.writeByte(s)},f},a=function(d){let u=1<<d,h=(1<<d)+1,s=d+1,f=l();for(let H=0;H<u;H+=1)f.add(String.fromCharCode(H));f.add(String.fromCharCode(u)),f.add(String.fromCharCode(h));let C=nc(),x=i(C);x.write(u,s);let v=0,O=String.fromCharCode(o[v]);for(v+=1;v<o.length;){let H=String.fromCharCode(o[v]);v+=1,f.contains(O+H)?O=O+H:(x.write(f.indexOf(O),s),f.size()<4095&&(f.size()==1<<s&&(s+=1),f.add(O+H)),O=H)}return x.write(f.indexOf(O),s),x.write(h,s),x.flush(),C.toByteArray()},l=function(){let d={},u=0,h={};return h.add=function(s){if(h.contains(s))throw"dup key:"+s;d[s]=u,u+=1},h.size=function(){return u},h.indexOf=function(s){return d[s]},h.contains=function(s){return typeof d[s]<"u"},h};return c},ku=function(t,e,r){let n=wu(t,e);for(let a=0;a<e;a+=1)for(let l=0;l<t;l+=1)n.setPixel(l,a,r(l,a));let o=nc();n.write(o);let c=bu(),i=o.toByteArray();for(let a=0;a<i.length;a+=1)c.writeByte(i[a]);return c.flush(),"data:image/gif;base64,"+c},rc=Ft,vh=Ft.stringToBytes;function qt(t,e){t=String(t);let r=t[0]==="-";r&&(t=t.slice(1)),t=t.padStart(e+1,"0");let n=t.slice(0,t.length-e),o=e?t.slice(-e).replace(/0+$/,""):"";return(r?"-":"")+n.replace(/\B(?=(\d{3})+$)/g,",")+(o?"."+o:"")}var Br=`Home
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
`;var oc=`Simula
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
Gumamit ng private key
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
`;var ac=`ہوم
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
پرائیویٹ کی استعمال کریں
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
`;var ic=`होम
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
निजी कुंजी इस्तेमाल करें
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
`;var sc=`الرئيسية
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
استخدام مفتاح خاص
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
`;var cc=`خانه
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
استفاده از کلید خصوصی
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
`;var lc=`Inicio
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
Usar una clave privada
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
`;var dc=`Início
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
Usar uma chave privada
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
`;var uc=`Accueil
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
Utiliser une clé privée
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
`;var fc=`Start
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
Privaten Schlüssel verwenden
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
`;var hc=`Start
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
Een privésleutel gebruiken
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
`;var pc=`Главная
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
Использовать приватный ключ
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
`;var gc=`Ana sayfa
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
Özel anahtar kullan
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
`;var mc=`Beranda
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
Gunakan kunci pribadi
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
`;var bc=`Trang chủ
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
Dùng khóa riêng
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
`;var yc=`홈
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
개인 키 사용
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
`;var wc=`ホーム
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
秘密鍵を使う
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
`;var kc=`首页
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
使用私钥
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
`;var qh="about tech paper com sup h1 sub cta1 cta2 st_sync st_pause st_live st_off blocks about_h about_p tech_h t1h t1 t2h t2 t3h t3 n1 n2 n3 plan_h p1 p2 p3 p4 wallet_h wallet_p paper_h paper_p com_h com_p who_h who_p foot".split(" "),fa={en:"English",tl:"Filipino",ur:"اردو",hi:"हिन्दी",ar:"العربية",fa:"فارسی",es:"Español",pt:"Português",fr:"Français",de:"Deutsch",nl:"Nederlands",ru:"Русский",tr:"Türkçe",id:"Bahasa Indonesia",vi:"Tiếng Việt",ko:"한국어",ja:"日本語",zh:"中文"},xc=["ur","ar","fa"];var vc={en:Br,tl:oc,ur:ac,hi:ic,ar:sc,fa:cc,es:lc,pt:dc,fr:uc,de:fc,nl:hc,ru:pc,tr:gc,id:mc,vi:bc,ko:yc,ja:wc,zh:kc},ha=t=>t.trimEnd().split(`
`),Ec=new Map(ha(Br).map((t,e)=>[t,e])),Kt="en",Tc=ha(Br),Se=()=>Kt;function pa(t){Kt=vc[t]?t:"en",Tc=ha(vc[Kt]),document.documentElement.lang=Kt,document.documentElement.dir=xc.includes(Kt)?"rtl":"ltr"}function Bc(){let t;try{t=localStorage.getItem("hcLang")}catch{}pa(t)}var oe=(t,...e)=>{let r=Ec.get(t);return(r===void 0?t:Tc[r]).replace(/\{(\d)\}/g,(n,o)=>e[o])};var zu=t=>Ec.has(t),Tt=t=>zu(t)||Kt==="en"?oe(t):oe("Something went wrong. Please try again.");var yn=t=>document.createTextNode(t),mn="hcTickets",ga="hcNewsSeen",ma=(t,e)=>{try{return JSON.parse(localStorage.getItem(t))??e}catch{return e}},bn=(t,e)=>{try{localStorage.setItem(t,JSON.stringify(e))}catch{}},Vt=async(t,e,r={})=>{let n=await fetch("/api/desk/"+t,e?{method:"POST",headers:{"Content-Type":"application/json",...r},body:JSON.stringify(e)}:{headers:r}),o=await n.json();if(!n.ok){let c=new Error(o.error||"Something went wrong");throw c.status=n.status,c}return o},Cc=t=>new Date(t*1e3).toLocaleString(Se()==="en"?"en-GB":Se(),{calendar:"gregory",day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"});function ba(t){let e=t.toLowerCase().split(/[^a-z]+/).filter(Boolean);for(let r of[12,15,18,21,24])for(let n=0;n+r<=e.length;n++)if(Tr(e.slice(n,n+r).join(" ")))return!0;return t.split(/[^A-Za-z0-9]+/).some(r=>{if(/^(0x)?[0-9a-f]{64}$/i.test(r)||r.length<50||r.length>53)return!1;try{return Et(r),!0}catch{return!1}})}function Ac({h:t,show:e,errBox:r,busy:n}){let o=[],c={},i=()=>ma(mn,[]),a=x=>x.messages.filter(v=>v.team).length,l=()=>({news:o.filter(x=>x.id>ma(ga,0)).length,support:i().filter(x=>c[x.code]&&a(c[x.code])>(x.seen||0)).length});function d(){let x=l();for(let v of["news","support"]){let O=document.getElementById("b-"+v);O.textContent=x[v]||"",O.hidden=!x[v],x[v]&&O.setAttribute("aria-label",x[v]+" new")}document.title=(x.news+x.support?"("+(x.news+x.support)+") ":"")+"HTMLCOIN Hub"}async function u(){try{o=(await Vt("news")).news}catch{}for(let x of i().slice(0,10))try{c[x.code]=await Vt("ticket",null,{"X-Ticket":x.code})}catch(v){v.status===404&&(c[x.code]=null)}d()}let h=x=>{if(ba(x))throw new Error("Your message contains a wallet phrase or private key. Remove it. Support never needs it.")};function s(){let x=ma(ga,0),v=t("div",{},t("p",{},"Loading…"));e(t("h2",{},"News from the team"),v),u().then(()=>{v.replaceChildren(...o.length?o.map(O=>t("article",{class:"c"},O.id>x&&t("span",{class:"tag new"},"NEW"),t("b",{class:"t"},yn(O.title)),t("div",{class:"m"},Cc(O.at)),t("p",{class:"txt"},yn(O.body)))):[t("div",{class:"c"},t("p",{},"No news yet. Updates about the restart will appear here."))]),o.length&&bn(ga,o[0].id),d()})}function f(){let x=t("select",{id:"tp"},["Wallet","Node and mining","Tokens","Other"].map(g=>t("option",{value:g},g))),v=t("input",{id:"sj",maxlength:120}),O=t("textarea",{id:"ms",maxlength:4e3}),H=r(),P=t("button",{},"Send ticket");P.onclick=()=>n(P,H,async()=>{if(!v.value.trim()||!O.value.trim())throw new Error("Write a subject and a message.");h(v.value+" "+O.value);let g=await Vt("open",{topic:x.value,subject:v.value,text:O.value});bn(mn,[{code:g.code,subject:v.value.trim(),seen:0},...i()]),C(g.code,!0)});let ne=t("div"),Y=t("input",{id:"tc",autocomplete:"off",spellcheck:"false",autocapitalize:"characters"}),se=r(),T=t("button",{class:"b"},"Open ticket");T.onclick=()=>n(T,se,async()=>{let g=Y.value.toUpperCase().replace(/[^A-Z2-7]/g,""),y=await Vt("ticket",null,{"X-Ticket":g});i().some(B=>B.code===g)||bn(mn,[{code:g,subject:y.subject,seen:0},...i()]),C(g)});let k=()=>ne.replaceChildren(...i().length?[t("h2",{},"Your tickets"),...i().map(g=>{let y=c[g.code],B=y&&a(y)>(g.seen||0);return t("button",{class:"b pick",onclick:()=>C(g.code)},t("b",{},yn(g.subject)),t("span",{},y===null?"Removed by the team":y?B?"New reply":y.open?y.waiting?"Waiting for the team":"Answered":"Closed":""))})]:[]);k(),u().then(k),e(ne,t("h2",{},"Ask the team"),t("div",{class:"c"},t("p",{},t("b",{},"Never send your 12 words, private key or password.")," ","The team will never ask for them."),t("label",{for:"tp"},"Topic"),x,t("label",{for:"sj"},"Subject"),v,t("label",{for:"ms"},"Message"),O,H,t("div",{class:"row"},P)),t("h2",{},"Open a ticket from another device"),t("div",{class:"c"},t("label",{for:"tc"},"Ticket code"),Y,se,t("div",{class:"row"},T)))}async function C(x,v){let O=r(),H;try{H=await Vt("ticket",null,{"X-Ticket":x})}catch(Y){return O.textContent=Tt(Y.message),e(t("h2",{},"Support"),t("div",{class:"c"},O,t("div",{class:"row"},t("button",{class:"b",onclick:f},"Back"),t("button",{class:"b",onclick:()=>{bn(mn,i().filter(se=>se.code!==x)),f()}},"Forget on this device"))))}c[x]=H,bn(mn,i().map(Y=>Y.code===x?{...Y,seen:a(H)}:Y)),d();let P=t("textarea",{id:"rp",maxlength:4e3}),ne=t("button",{},"Send reply");ne.onclick=()=>n(ne,O,async()=>{if(!P.value.trim())throw new Error("Write a message.");h(P.value),await Vt("reply",{text:P.value},{"X-Ticket":x}),C(x)}),e(t("h2",{},yn(H.subject)),v&&t("div",{class:"c warn"},t("b",{},"Ticket sent"),t("p",{},"It is saved on this device. To read the answer on another device, keep this code. Anyone with the code can read the ticket.")),t("div",{class:"c"},t("div",{class:"m"},[oe("Ticket {0}",H.id),oe(H.topic),oe(H.open?H.waiting?"Waiting for the team":"Answered":"Closed")].join(" · ")),t("div",{class:"addr"},x.match(/.{1,5}/g).join(" "))),Pu(t,H),t("div",{class:"c"},t("label",{for:"rp"},"Your reply"),P,O,t("div",{class:"row"},ne,t("button",{class:"b",onclick:f},"Back"))))}return{news:s,support:f,poll:u}}var Pu=(t,e)=>t("div",{class:"thread"},e.messages.map(r=>t("div",{class:"msg"+(r.team?" team":"")},t("b",{},oe(r.team?"HTMLCOIN team":"Visitor")),t("span",{class:"m"},Cc(r.at)),t("p",{class:"txt"},yn(r.body)))));function Oc(t,e){let r=t(0,"M");r.addData(e),r.make();let n=r.getModuleCount(),o=8,c=4,i=document.createElement("canvas");i.className="qr",i.setAttribute("role","img"),i.setAttribute("aria-label","QR code"),i.width=i.height=(n+c*2)*o;let a=i.getContext("2d");a.fillStyle="#fff",a.fillRect(0,0,i.width,i.height),a.fillStyle="#000";for(let l=0;l<n;l++)for(let d=0;d<n;d++)r.isDark(l,d)&&a.fillRect((d+c)*o,(l+c)*o,o,o);return i}var ya={telegram:"Telegram",x:"X",facebook:"Facebook",instagram:"Instagram",linkedin:"LinkedIn",youtube:"YouTube"};var Pe=t=>document.createTextNode(t),Cr="hcMember",Uu=new TextEncoder,wn=()=>{try{return JSON.parse(localStorage.getItem(Cr))}catch{return null}},Ic=t=>{let e=Uu.encode(t);return e.length<253?[e.length,...e]:[253,e.length&255,e.length>>8,...e]};function Fu(t,e){let{priv:r}=t.type==="wif"?Et(t.wif):fn(t.words,t.pass,t.index),n=rt(rt(new Uint8Array([...Ic(`HTMLCOIN Signed Message:
`),...Ic(e)]))),o=Er.sign(n,r,{prehash:!1,format:"recovered"}),c=t.type!=="wif"||Et(t.wif).compressed;return o[0]+=27+(c?4:0),btoa(String.fromCharCode(...o))}var Nc=t=>t?new Date(t+"T00:00:00Z").toLocaleDateString(Se()==="en"?"en-GB":Se(),{calendar:"gregory",timeZone:"UTC",day:"numeric",month:"short",year:"numeric"}):"",qu=["Dog","Cat","Bird","Rabbit","Horse","Other"];function Hc({h:t,show:e,errBox:r,busy:n,load:o,qr:c}){let i=null,a=async(k,g)=>{let y=wn(),B=await fetch("/api/m/"+k,{headers:{"X-Member":y?y.key:"",...g?{"Content-Type":"application/json"}:{}},...g?{method:"POST",body:JSON.stringify(g)}:{}}),M=await B.json();if(B.ok)return M;throw B.status===401&&y&&(localStorage.removeItem(Cr),i&&i()),new Error(M.error||"Something went wrong. Please try again.")},l=(k,g,y,B={})=>{let{area:M,...j}=B,q=t(M?"textarea":"input",{id:k,...j});return q.value=y||"",[t("label",{for:k},g),q]},d=(k,g,y)=>{let B=t("input",{type:"checkbox",id:k});return B.checked=!!y,t("label",{class:"ck",for:k},B,t("span",{},g))},u=k=>document.getElementById(k).value.trim(),h=k=>document.getElementById(k).checked,s=k=>{if(ba(Object.values(k).filter(g=>typeof g=="string"&&g.length<2e3).join(` 
 `)))throw new Error("Your message contains a wallet phrase or private key. Remove it. Support never needs it.");return k};function f(k){i=()=>f(k);let g=o(),y=t("h2",{},"Sign in with your wallet");if(!g)return e(y,t("div",{class:"c"},t("p",{},"Create or open a wallet first."),t("div",{class:"row"},t("button",{onclick:()=>{location.hash="wallet"}},"Wallet"))));let B=t("input",{id:"pw",type:"password",autocomplete:"current-password"}),M=r(),j=t("button",{},"Sign in");j.onclick=()=>n(j,M,async()=>{let q=await hn(g.box,B.value),{code:$}=await a("code"),Z=`HTMLCOIN sign-in
Site: ${location.host}
Address: ${g.address}
Code: ${$}
This does not move any coins.`;localStorage.setItem(Cr,JSON.stringify(await a("login",{address:g.address,code:$,signature:Fu(q,Z)}))),k()}),e(y,t("div",{class:"c"},t("p",{},"Your wallet signs a short message to prove the address is yours. No coins move and no fee is paid."),t("div",{class:"addr"},Pe(g.address)),t("label",{for:"pw"},"Password"),B,M,t("div",{class:"row"},j)))}let C=k=>{let g=wn(),y=o();return g&&(!y||y.address===g.address)?(i=()=>f(k),!0):(f(k),!1)},x=k=>t("div",{class:"row"},t("button",{class:"b",onclick:async()=>{await a("logout",{}).catch(()=>{}),localStorage.removeItem(Cr),k()}},"Sign out"));function v(k){let g,y=t("img",{class:"ph",alt:""}),B=t("input",{type:"file",id:"photo",accept:"image/jpeg,image/png,image/webp"}),M=r(),j=t("button",{class:"b",onclick:()=>{g=null,B.value="",q("")}},"Remove photo"),q=$=>{y.hidden=j.hidden=!$,$&&(y.src=$)};return B.onchange=async()=>{M.textContent="";let $=B.files[0];if($)try{let Z=await createImageBitmap($),D=Math.min(1,700/Math.max(Z.width,Z.height)),V=t("canvas",{width:Math.max(1,Math.round(Z.width*D)),height:Math.max(1,Math.round(Z.height*D))}),F=V.getContext("2d");F.fillStyle="#fff",F.fillRect(0,0,V.width,V.height),F.drawImage(Z,0,0,V.width,V.height);let le=.86,ce;do ce=V.toDataURL("image/jpeg",le),le-=.15;while(ce.length>38e4&&le>.2);g=ce.split(",")[1],q(ce)}catch{B.value="",M.textContent=oe("This photo cannot be used. Choose a JPG or PNG picture.")}},q(k),{el:[t("label",{for:"photo"},"Photo"),y,B,M,j],get:()=>g===void 0?{}:{photo:g}}}let O=k=>{let g=t("button",{class:"b"},"Copy link");return g.onclick=async()=>{try{await navigator.clipboard.writeText(k),g.textContent=oe("Copied")}catch{g.textContent=oe("Select and copy it by hand")}setTimeout(()=>{g.textContent=oe("Copy link")},1800)},g},H=k=>t("div",{class:"c"},c(k),t("div",{class:"addr"},Pe(k)),t("div",{class:"row"},t("a",{class:"btn",href:k},"View page"),O(k))),P=k=>e(t("div",{class:"c"},t("p",{class:"err",role:"alert"},Tt(k.message))));async function ne(k){if(!C(ne))return;e(t("h2",{},"Digital card"),t("p",{},"Loading…"));let g;try{g=(await a("card")).card}catch(D){return wn()?P(D):null}let y=g||{},B=v(y.photo),M=r(),j=t("button",{},"Save"),q=D=>(D||"").replace(/^https:\/\/(www\.)?/,""),$=t("div",{class:"cols"},[0,1,2,3,4,5].map(D=>{let V=t("input",{type:"radio",name:"col",value:D,"aria-label":oe("Colour")+" "+(D+1)});return V.checked=D===(y.color||0),t("label",{class:"th"+D},V)}));j.onclick=()=>n(j,M,async()=>{let D={slug:u("slug").toLowerCase(),color:$.querySelector("input:checked").value,showAddress:h("sa")};for(let V of["name","role","company","bio","phone","email","web","city",...Object.keys(ya)])D[V]=u("f-"+V);if(!D.name)throw new Error("Write a name.");await a("card",{...s(D),...B.get()}),ne(!0)});let Z=(D,V,F)=>l("f-"+D,V,y[D],F);e(t("h2",{},"Digital card"),k&&t("div",{class:"c warn",role:"status"},t("b",{},"Saved")),g&&H(location.origin+"/c/"+g.slug),t("div",{class:"c"},t("p",{class:"m"},"Anyone with the link can see this page. Add only what you want to share."),B.el,Z("name","Name",{maxlength:80}),Z("role","Job or title",{maxlength:80}),Z("company","Company",{maxlength:80}),Z("bio","About",{area:!0,maxlength:600}),Z("phone","Phone",{type:"tel",maxlength:30}),Z("email","Email",{type:"email",maxlength:120}),Z("web","Website",{maxlength:200}),Z("city","City",{maxlength:60}),Object.entries(ya).map(([D,V])=>l("f-"+D,Pe(V),q(y[D]),{maxlength:200,autocapitalize:"none"})),l("slug","Card link",y.slug,{maxlength:40,autocapitalize:"none",spellcheck:"false"}),t("p",{class:"m"},"Use 3 to 40 small letters, numbers or dashes."),t("p",{class:"lb"},"Colour"),$,d("sa","Show my HTMLCOIN address",y.address),M,t("div",{class:"row"},j,g&&t("button",{class:"b",onclick:()=>{confirm(oe("Delete this for good?"))&&n(j,M,async()=>{await a("card",{remove:1}),ne()})}},"Delete"))),x(ne))}async function Y(){let k=t("div");fetch("/api/m/lost").then(j=>j.json()).then(j=>k.replaceChildren(...j.pets.length?j.pets.map(q=>t("a",{class:"c petrow",href:"/p/"+q.tag},q.photo&&t("img",{src:q.photo,alt:"",loading:"lazy"}),t("span",{},t("b",{},Pe(q.name)),t("span",{class:"m"},Pe([oe(q.kind),q.breed,q.city].filter(Boolean).join(", ")))))):[t("div",{class:"c"},"No pets are marked as lost.")])).catch(()=>{});let g=wn(),y=o(),B=[t("h2",{},"Lost pets"),k];if(i=()=>Y(),!g||y&&y.address!==g.address)return e(t("h2",{},"Pets"),t("div",{class:"c"},t("p",{},"Keep health records and make a page that helps if a pet gets lost."),t("div",{class:"row"},t("button",{onclick:()=>f(Y)},"Sign in with your wallet"))),B);let M;try{M=(await a("pets")).pets}catch(j){return wn()?P(j):null}e(t("h2",{},"Pets"),M.map(j=>t("button",{class:"b pick petrow",onclick:()=>T(j)},j.photo&&t("img",{src:j.photo,alt:""}),t("span",{},t("b",{},Pe(j.name)),t("span",{},Pe([oe(j.kind),j.breed,j.lost?oe("LOST"):""].filter(Boolean).join(", ")))))),t("div",{class:"row"},M.length<5&&t("button",{onclick:()=>T(null)},"Add a pet")),x(Y),B)}let se=async k=>{let g=(await a("pets")).pets.find(y=>y.id===k);g?T(g):Y()};function T(k){let g=k||{kind:"Dog"},y=v(g.photo),B=r(),M=t("button",{},"Save"),j=t("select",{id:"pk"},qu.map(F=>t("option",{value:F},F)));j.value=g.kind,M.onclick=()=>n(M,B,async()=>{let F={kind:j.value,showPhone:h("sp"),lost:h("lo")};for(let le of["name","breed","born","city","phone","bio"])F[le]=u("p-"+le);if(!F.name)throw new Error("Write a name.");await a("pet",{...s(F),...y.get(),...k?{id:k.id}:{}}),k?await se(k.id):Y()});let q=(F,le,ce)=>l("p-"+F,le,g[F],ce),$=t("div",{class:"c"},t("p",{class:"m"},"Anyone with the link can see this page. Add only what you want to share."),y.el,q("name","Name",{maxlength:60}),t("label",{for:"pk"},"Animal"),j,q("breed","Breed",{maxlength:60}),q("born","Date of birth",{type:"date"}),q("city","City",{maxlength:60}),q("bio","About",{area:!0,maxlength:600}),q("phone","Phone",{type:"tel",maxlength:30}),d("sp","Show my phone number on the pet's page",g.showPhone),d("lo","This pet is lost",g.lost),B,t("div",{class:"row"},M,t("button",{class:"b",onclick:Y},"Back"),k&&t("button",{class:"b",onclick:()=>{confirm(oe("Delete this for good?"))&&n(M,B,async()=>{await a("pet",{id:k.id,remove:1}),Y()})}},"Delete")));if(!k)return e(t("h2",{},"Add a pet"),$);let Z=r(),D=t("button",{},"Add"),V=t("select",{id:"rk"},["Vaccination","Vet visit","Medicine","Other"].map(F=>t("option",{value:F},F)));D.onclick=()=>n(D,Z,async()=>{await a("record",s({pet:k.id,kind:V.value,title:u("rt"),date:u("rd"),due:u("ru")})),await se(k.id)}),e(t("h2",{},Pe(k.name)),H(location.origin+"/p/"+k.tag),$,t("h2",{},"Health records"),t("div",{class:"c"},t("p",{class:"m"},"Only you can see these records."),k.records.map(F=>t("div",{class:"tok"},t("span",{},t("b",{},Pe(F.title)),t("br"),t("span",{class:"m"},Pe([oe(F.kind),Nc(F.date),F.due&&oe("Next date")+": "+Nc(F.due)].filter(Boolean).join(", ")))),t("button",{class:"b sm",onclick:()=>n(D,Z,async()=>{await a("record",{pet:k.id,remove:F.id}),await se(k.id)})},"Delete"))),t("label",{for:"rk"},"Health records"),V,l("rt","Details","",{maxlength:120}),l("rd","Date","",{type:"date"}),l("ru","Next date","",{type:"date"}),Z,t("div",{class:"row"},D)))}return{card:ne,pets:Y}}var Ar=null;try{let t=new URL(location.href),e=t.searchParams.get("link");e&&(sessionStorage.setItem("hcLink",e),t.searchParams.delete("link"),history.replaceState(null,"",t)),Ar=e||sessionStorage.getItem("hcLink")}catch{}var Ku=()=>{Ar=null;try{sessionStorage.removeItem("hcLink")}catch{}},va="htmlcoinWallet1",Vu=document.getElementById("main"),w=(t,e,...r)=>{let n=document.createElement(t);for(let[o,c]of Object.entries(e||{}))o.startsWith("on")?n.addEventListener(o.slice(2),c):o==="class"?n.className=c:c===!0?n.setAttribute(o,""):c!==!1&&c!=null&&n.setAttribute(o,c);return n.append(...r.flat(9).filter(o=>o!=null&&o!==!1).map(o=>typeof o=="string"?oe(o):o)),n},Ue=t=>document.createTextNode(t),Ee=(...t)=>Vu.replaceChildren(...t.flat(9).filter(Boolean)),ka=t=>Number(t).toLocaleString("en-US"),xa=t=>new Date(t*1e3).toLocaleDateString(Se()==="en"?"en-GB":Se(),{calendar:"gregory",day:"numeric",month:"long",year:"numeric"}),Ea=()=>{try{let t=JSON.parse(localStorage.getItem(va));return t&&t.address&&t.box?t:null}catch{return null}},xn=async t=>{let e=await fetch(t),r=await e.json();if(!e.ok)throw new Error(r.error||"Something went wrong");return r},vn=null,wa="home",Ct=null,$e=async(t,e,r)=>{e.textContent="",t.disabled=!0;try{await r()}catch(n){e.textContent=Tt(n.message)}t.disabled=!1},Ze=()=>w("p",{class:"err",role:"alert"}),Lc={syncing:["Copying the chain","SYNCING"],paused:["Chain is paused","PAUSED"],live:["Chain is running","LIVE"],offline:["Node is offline","OFFLINE"]};function Rc(){let t=vn;if(!t)return w("div",{class:"c"},"Loading…");let[e,r]=Lc[t.state]||Lc.offline,n=t.height?Math.min(100,t.height/t.target*100):0,o=w("i");return o.style.width=n+"%",w("div",{class:"c"},w("span",{class:"tag"+(t.state==="live"?" live":"")},r),w("b",{class:"t"},e),t.height?[w("div",{class:"big"},ka(t.height)),w("div",{class:"m"},oe("of {0} blocks",ka(t.target))),w("div",{class:"bar",role:"img","aria-label":n.toFixed(1)+" percent copied"},o),w("div",{class:"m"},oe("{0}% copied. Latest block here: {1}. Connected nodes: {2}.",n.toFixed(1),xa(t.tipTime),t.peers))]:w("p",{class:"m"},"We cannot reach the node right now."),t.state==="paused"&&w("p",{class:"m"},"No new blocks are arriving, so payments cannot be confirmed yet."))}function Gu(){let t=w("input",{id:"look",autocomplete:"off",spellcheck:"false",placeholder:"H…"}),e=Ze(),r=w("div"),n=w("button",{},"Check balance");n.onclick=()=>$e(n,e,async()=>{r.replaceChildren();let o=t.value.trim();if(!ua(o))throw new Error("This is not an HTMLCOIN address.");r.replaceChildren(await _c(o))}),Ee(w("h2",{},"Network"),w("div",{id:"net"},Rc()),w("h2",{},"Start here"),w("div",{class:"grid"},kn("#wallet","Wallet",Ea()?"Open your wallet and see your assets.":"Create a wallet, or open your old one with its 12 words.","TEST","new"),kn("#tokens","HRC20 tokens","SVM, CDEX","HRC20","new"),kn("#card","Digital card","Share your contact details with one link or QR code.","NEW","new"),kn("#pets","Pets","Keep health records and make a page that helps if a pet gets lost.","NEW","new"),kn("#spin","Lucky Spin","Try the wheel for free. No coins are used.","DEMO","new")),w("h2",{},"Check any address"),w("div",{class:"c"},w("label",{for:"look"},"HTMLCOIN address"),t,w("div",{class:"row"},n),e,r))}var kn=(t,e,r,n,o)=>w("a",{class:"c",href:t},w("span",{class:"tag "+o},n),w("b",{class:"t"},e),w("div",{class:"m"},r)),Or=t=>t.state==="syncing"?oe("Not final. Our node has copied blocks up to {0}, so newer coins are not counted yet.",t.tipTime?xa(t.tipTime):"…"):t.state==="paused"?oe("Balance on {0}, the latest block we have.",xa(t.tipTime)):t.state==="offline"?"The node is offline, so this may be old.":"";async function _c(t){let e=await xn("/api/address/"+t),r=ua(t),n=w("div");return r.kind==="key"&&xn("/api/tokens/"+r.hash).then(o=>n.replaceChildren(...Zu(o))).catch(()=>n.replaceChildren(w("p",{class:"m"},"Token balances could not be loaded."))),w("div",{},w("div",{class:"big"},qt(e.balance,8)+" HTML"),e.immature!=="0"&&w("div",{class:"m"},oe("Still maturing from staking or mining: {0} HTML",qt(e.immature,8))),Or(e)&&w("p",{class:"m"},Or(e)),n)}function ut(){Ct=null;let t=Ea();if(!window.isSecureContext||!crypto.subtle)return Ee(w("div",{class:"c warn"},w("b",{},"Open this page with https"),w("p",{},"The wallet needs a secure connection before it can create keys.")));if(t)return zc(t);Ee(w("h2",{},"Your HTMLCOIN wallet"),w("div",{class:"c"},w("p",{},"The wallet is made on this device. Your phrase and keys are never sent to us."),w("div",{class:"row"},w("button",{onclick:Dc},"Create new wallet"),w("button",{class:"b",onclick:()=>Ir()},"I already have a wallet"))),w("div",{class:"c warn"},w("b",{},"Test version"),w("p",{},"You can receive and view coins. Sending opens after the chain is running again. Do not move large amounts here yet.")))}function Dc(){Ct=$s();let t=Ct.split(" ");Ee(w("h2",{},"Write down these 12 words"),w("div",{class:"c"},w("p",{},"Write them on paper, in this order. Anyone with these words can take your coins. If you lose them, nobody can bring the wallet back."),w("ol",{class:"words"},t.map((e,r)=>w("li",{},w("span",{},String(r+1)),Ue(e)))),w("div",{class:"row"},w("button",{onclick:Yu},"I wrote them down"),w("button",{class:"b",onclick:ut},"Cancel"))))}function Yu(){let t=Ct.split(" "),e=crypto.getRandomValues(new Uint32Array(12)),r=[...t.keys()].sort((i,a)=>e[i]-e[a]).slice(0,3).sort((i,a)=>i-a),n=Ze(),o=r.map(i=>w("input",{id:"w"+i,autocomplete:"off",autocapitalize:"none",spellcheck:"false"})),c=()=>{if(r.every((i,a)=>da(o[a].value)===t[i])){let i=Ct;Ta({type:"words",words:i,pass:"",index:0},fn(i).address)}else n.textContent=oe("One of the words does not match your paper. Check and try again.")};Ee(w("h2",{},"Check your words"),w("div",{class:"c"},r.map((i,a)=>[w("label",{for:"w"+i},oe("Word number {0}",i+1)),o[a]]),n,w("div",{class:"row"},w("button",{onclick:c},"Continue"),w("button",{class:"b",onclick:Dc},"Start again"))))}function Ta(t,e){let r=w("input",{id:"p1",type:"password",autocomplete:"new-password"}),n=w("input",{id:"p2",type:"password",autocomplete:"new-password"}),o=Ze(),c=w("button",{},"Save wallet");c.onclick=()=>$e(c,o,async()=>{if(r.value.length<10)throw new Error("Use at least 10 characters.");if(r.value!==n.value)throw new Error("The two passwords are different.");let i={address:e,box:await Qs(t,r.value)};localStorage.setItem(va,JSON.stringify(i)),Ct=null,zc(i)}),Ee(w("h2",{},"Lock this device"),w("div",{class:"c"},w("p",{},"This password protects the wallet on this device only. Your 12 words or private key can still open the wallet anywhere."),w("label",{for:"p1"},"New password"),r,w("label",{for:"p2"},"Same password again"),n,o,w("div",{class:"row"},c,w("button",{class:"b",onclick:ut},"Cancel"))))}function Ir(t){let e=Ze(),r=w("button",{},"Continue");if(t){let c=w("input",{id:"k",type:"password",autocomplete:"off"});return r.onclick=()=>$e(r,e,async()=>{let i;try{i=Et(c.value)}catch{throw new Error("This is not an HTMLCOIN private key.")}Ta({type:"wif",wif:c.value.trim()},i.address)}),Ee(w("h2",{},"Open with a private key"),w("div",{class:"c"},w("label",{for:"k"},"Private key (WIF)"),c,e,w("div",{class:"row"},r,w("button",{class:"b",onclick:()=>Ir()},"Use 12 words"))))}let n=w("textarea",{id:"ph",autocomplete:"off",autocapitalize:"none",spellcheck:"false"}),o=w("input",{id:"op",type:"password",autocomplete:"off"});r.onclick=()=>$e(r,e,async()=>{let c=da(n.value);if(!Tr(c))throw new Error("These words are not a valid phrase. Check the spelling and the order.");await new Promise(i=>setTimeout(i,20)),$u(c,o.value)}),Ee(w("h2",{},"Open your old wallet"),w("div",{class:"c"},w("label",{for:"ph"},"Your 12 words"),n,w("label",{for:"op"},"Old web wallet password"),o,w("p",{class:"m"},"Leave this empty if your words came from the mobile wallet or from this site. The old HTMLCOIN web wallet mixed its password into the phrase, so without it a different, empty wallet opens."),e,w("div",{class:"row"},r,w("button",{class:"b",onclick:()=>Ir(!0)},"Use a private key"),w("button",{class:"b",onclick:ut},"Cancel"))))}function $u(t,e){let r=w("div");for(let n=0;n<10;n++){let{address:o}=fn(t,e,n),c=w("b",{},"…");r.append(w("button",{class:"b pick",onclick:()=>Ta({type:"words",words:t,pass:e,index:n},o)},w("span",{},o),c)),xn("/api/address/"+o).then(i=>{c.textContent=qt(i.balance,8)}).catch(()=>{c.textContent="?"})}Ee(w("h2",{},"Choose your address"),w("div",{class:"c"},w("p",{},"The web wallet used the first address. The mobile wallet could use any of these ten."),vn&&vn.state==="syncing"&&w("p",{class:"m"},"Balances are not final until the chain copy is finished."),r,w("div",{class:"row"},w("button",{class:"b",onclick:()=>Ir()},"Back"))))}function Zu(t){let e=o=>w("div",{class:"tok"},w("span",{},Ue(o.name)),w("b",{},Ue(qt(o.balance,o.decimals)+" "+o.symbol))),r=t.tokens.filter(o=>o.balance!=="0"),n=r.filter(o=>!o.listed);return[w("h3",{},"HRC20 tokens"),r.length?r.filter(o=>o.listed).map(e):w("p",{class:"m"},"No HRC20 tokens were found at this address."),n.length>0&&[w("p",{class:"m"},"Other tokens, not checked by the team"),n.map(e)],!t.complete&&w("p",{class:"m"},"The token search is still running, so some tokens may be missing.")].flat(9).filter(Boolean)}function Xu(t){if(!Ar)return null;let e=Ze(),r=w("button",{},"Connect to the bot"),n=w("div",{class:"c warn"},w("p",{class:"addr"},Ue(t.address)),r,e);return r.onclick=()=>$e(r,e,async()=>{let o=await fetch("/api/link",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code:Ar,address:t.address})});if(!o.ok)throw new Error((await o.json()).error);Ku(),n.replaceChildren(w("b",{},"Connected. You can go back to the chat.")),Ca()&&setTimeout(()=>ft("web_app_close"),1200)}),n}var jc=t=>Oc(rc,t);function zc(t){let e=w("div",{},"Loading balance…"),r=Ze(),n=w("button",{class:"b"},"Refresh"),o=()=>$e(n,r,async()=>e.replaceChildren(await _c(t.address)));n.onclick=o;let c=w("button",{onclick:async()=>{try{await navigator.clipboard.writeText(t.address),c.textContent=oe("Copied")}catch{c.textContent=oe("Select and copy it by hand")}setTimeout(()=>{c.textContent=oe("Copy address")},1800)}},"Copy address");Ee(Xu(t),w("h2",{},"Your assets"),w("div",{class:"c"},e,r,w("div",{class:"row"},n,w("button",{disabled:!0},"Send"))),w("p",{class:"m"},"Sending opens after the chain is running again."),w("h2",{},"Receive"),w("div",{class:"c"},jc(t.address),w("div",{class:"addr"},t.address),c),w("h2",{},"Backup and safety"),w("div",{class:"c"},w("div",{class:"row"},w("button",{class:"b",onclick:()=>Ju(t)},"Show my backup"),w("button",{class:"b",onclick:()=>Qu(t)},"Remove from this device")))),o()}function Pc(t,e,r,n,o){let c=w("input",{id:"pw",type:"password",autocomplete:"current-password"}),i=Ze(),a=w("button",{},r);a.onclick=()=>$e(a,i,()=>n(c.value)),Ee(w("h2",{},t),w("div",{class:"c warn"},w("p",{},e),o,w("label",{for:"pw"},"Password"),c,i,w("div",{class:"row"},a,w("button",{class:"b",onclick:ut},"Back"))))}var Ju=t=>Pc("Show my backup","Make sure nobody can see your screen. Never type these words on another website or send them to anyone.","Show",async e=>{let r=await hn(t.box,e),n=setTimeout(()=>{document.getElementById("bk")&&ut()},6e4);Ee(w("h2",{},"Your backup"),w("div",{class:"c",id:"bk"},r.type==="wif"?w("div",{class:"addr"},r.wif):w("ol",{class:"words"},r.words.split(" ").map((o,c)=>w("li",{},w("span",{},String(c+1)),Ue(o)))),r.pass&&w("p",{},"You also need the old web wallet password that you typed when you opened this wallet."),r.index>0&&w("p",{},oe("Address number {0} in the list.",r.index+1)),w("p",{class:"m"},"This closes by itself after one minute."),w("div",{class:"row"},w("button",{onclick:()=>{clearTimeout(n),ut()}},"Hide"))))}),Qu=t=>{let e=w("input",{type:"checkbox",id:"ck"});Pc("Remove from this device","The wallet is deleted from this browser. You can open it again only with your 12 words or private key.","Remove",async r=>{if(!e.checked)throw new Error("Please confirm that you have your backup.");await hn(t.box,r),localStorage.removeItem(va),ut()},w("label",{class:"ck",for:"ck"},e,"I have my backup on paper"))};function Wu(){let e=w("canvas",{width:680,height:680,role:"img","aria-label":"Wheel with ten demo players"}),r=e.getContext("2d"),n=340,o=["#ffd034","#3d4fae","#cfe9f5","#7b3f9e","#0793b8"],c=["#231a00","#fff","#1c2350","#fff","#fff"];for(let d=0;d<10;d++){let u=d*2*Math.PI/10-Math.PI/2,h=u+2*Math.PI/10;r.beginPath(),r.moveTo(n,n),r.arc(n,n,n-8,u,h),r.fillStyle=o[d%5],r.fill(),r.strokeStyle="#fff",r.lineWidth=5,r.stroke(),r.save(),r.translate(n,n),r.rotate((u+h)/2),r.fillStyle=c[d%5],r.font="700 32px system-ui,sans-serif",r.textAlign="right",r.textBaseline="middle",r.fillText(d?String(d+1):oe("You"),n-36,0),r.restore()}r.beginPath(),r.arc(n,n,46,0,7),r.fillStyle="#fff",r.fill();let i=0,a=w("p",{role:"status"},"Ten demo players, one winner."),l=w("button",{},"Spin for free");l.onclick=()=>{l.disabled=!0,a.textContent=oe("Spinning…");let d=new Uint32Array(1);do crypto.getRandomValues(d);while(d[0]>=4294967290);let u=d[0]%10,h=360-(u+.5)*36;i+=360*5+(h-i%360+360)%360,e.style.transform="rotate("+i+"deg)",setTimeout(()=>{a.textContent=u?oe("Player {0} wins this demo round.",u+1):oe("You win this demo round!"),l.disabled=!1},matchMedia("(prefers-reduced-motion:reduce)").matches?50:4600)},Ee(w("h2",{},"Lucky Spin demo"),w("div",{class:"c"},w("div",{class:"wheel"},e),a,l),w("p",{class:"m"},"This is only a demo. No coins are paid or won. Rounds with HTMLCOIN are not open."))}var Nr=Ac({h:w,show:Ee,errBox:Ze,busy:$e});async function e0(){let t=w("div",{},w("p",{},"Loading…"));Ee(w("h2",{},"HRC20 tokens"),t);try{let e=await xn("/api/hrc20"),r=n=>n===null?"…":typeof n=="number"?ka(n):n;t.replaceChildren(...e.tokens.map(n=>w("article",{class:"c token"},w("div",{class:"thead"},w("span",{class:"coin"},Ue(n.symbol.slice(0,1))),w("div",{},w("b",{class:"t"},Ue(n.name)),w("div",{class:"m"},Ue(n.symbol))),w("div",{class:"price"},"No market price")),n.supply===null?w("p",{class:"m"},"Our node has not reached this token yet."):w("dl",{},[["Total supply",qt(n.supply,n.decimals)+" "+n.symbol],["Holders",r(n.holders)],["Transfers",r(n.transfers)]].map(([o,c])=>w("div",{},w("dt",{},o),w("dd",{},Ue(c))))),w("div",{class:"m"},"Contract"),w("div",{class:"addr"},Ue(n.contract)))),w("p",{class:"m"},"We have no trading price for this token, so no market value is shown."),Or(e)&&w("p",{class:"m"},Or(e))||"")}catch(e){t.replaceChildren(w("p",{class:"err",role:"alert"},Tt(e.message)))}}var Mc=Hc({h:w,show:Ee,errBox:Ze,busy:$e,load:Ea,qr:jc}),Sc={home:Gu,wallet:ut,tokens:e0,card:()=>Mc.card(),pets:()=>Mc.pets(),spin:Wu,news:Nr.news,support:Nr.support};function Ba(){wa=Sc[location.hash.slice(1)]?location.hash.slice(1):"home";for(let t of document.querySelectorAll("#nav a")){let e=t.hash.slice(1)===wa;t.classList.toggle("on",e),e?t.setAttribute("aria-current","page"):t.removeAttribute("aria-current")}Sc[wa](),scrollTo(0,0)}async function Uc(){try{vn=await xn("/api/status")}catch{vn={state:"offline"}}let t=document.getElementById("net");t&&t.replaceChildren(Rc())}var Bt=document.getElementById("lang");for(let[t,e]of Object.entries(fa))Bt.add(new Option(e,t));function Fc(){for(let t of document.querySelectorAll("[data-t]"))t.textContent=oe(t.dataset.t);Bt.value=Se()}Bt.onchange=()=>{if(Ct||[...document.querySelectorAll("#main input:not([type=checkbox]):not([type=radio]),#main textarea")].some(t=>t.value)){Bt.value=Se(),Bt.classList.add("no"),setTimeout(()=>Bt.classList.remove("no"),600);return}pa(Bt.value);try{localStorage.setItem("hcLang",Se())}catch{}Fc(),Ba()};Bc();Fc();addEventListener("hashchange",Ba);Ba();Uc();setInterval(Uc,2e4);Nr.poll();setInterval(Nr.poll,6e4);})();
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
