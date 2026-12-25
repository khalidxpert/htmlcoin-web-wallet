(()=>{var qc=Object.defineProperty;var Fc=(t,e,r)=>e in t?qc(t,e,{enumerable:!0,configurable:!0,writable:!0,value:r}):t[e]=r;var B=(t,e,r)=>Fc(t,typeof e!="symbol"?e+"":e,r);try{let t=new URL(location.href),e=t.searchParams.get("lang");e&&(/^[a-z]{2}$/.test(e)&&localStorage.setItem("hcLang",e),t.searchParams.delete("lang"),history.replaceState(null,"",t))}catch{}var En=!1;try{En=sessionStorage.getItem("tg")==="1"}catch{}if(/tgWebApp/.test(location.hash)){En=!0;try{sessionStorage.setItem("tg","1")}catch{}let t=location.hash.replace(/^#?/,"").split(/[?&]?tgWebApp/)[0];history.replaceState(null,"",location.pathname+location.search+(t?"#"+t:""))}var Ao=()=>En,ft=(t,e={})=>{let r=JSON.stringify(e);window.TelegramWebviewProxy?window.TelegramWebviewProxy.postEvent(t,r):window.external&&"notify"in window.external?window.external.notify(JSON.stringify({eventType:t,eventData:e})):parent!==window&&parent.postMessage(JSON.stringify({eventType:t,eventData:e}),"https://web.telegram.org")};if(En){ft("web_app_ready"),ft("web_app_expand"),ft("web_app_setup_swipe_behavior",{allow_vertical_swipe:!1}),ft("web_app_set_header_color",{color:"#0793b8"});let t=()=>location.pathname==="/"&&!location.hash,e=()=>ft("web_app_setup_back_button",{is_visible:!t()});e(),addEventListener("hashchange",e);let r=n=>{n==="back_button_pressed"&&(history.length>1?history.back():location.href="/")};window.Telegram={WebView:{receiveEvent:r}},window.TelegramGameProxy={receiveEvent:r},window.TelegramGameProxy_receiveEvent=r,addEventListener("message",n=>{if(n.origin==="https://web.telegram.org")try{r(JSON.parse(n.data).eventType)}catch{}})}function Oo(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in t&&t.BYTES_PER_ELEMENT===1}var At=t=>t?`"${t}" `:"",Lr=(t,e)=>Object.prototype.hasOwnProperty.call(t,e);function Ce(t,e=""){if(typeof t!="number")throw new TypeError(At(e)+"expected number, got "+typeof t);if(!Number.isSafeInteger(t)||t<0)throw new RangeError(At(e)+"expected integer >= 0, got "+t);return t}function Ot(t,e="outputLen"){if(Ce(t,e),t>=2**29)throw new RangeError(At(e)+"expected fewer than 2^29 bytes");return t}function No(t,e=""){if(typeof t!="boolean")throw new TypeError(At(e)+"expected boolean, got type="+typeof t);return t}function Xe(t,e,r=""){if(Oo(t)&&(e===void 0||t.length===e))return t;e!==void 0&&Ce(e,"length");let n=Oo(t),a=e!==void 0?` of length ${e}`:"",c=n?`length=${t.length}`:`type=${typeof t}`,i=At(r)+"expected Uint8Array"+a+", got "+c;throw n?new RangeError(i):new TypeError(i)}function Tn(t){if(typeof t!="function"||typeof t.create!="function")throw new TypeError("expected hash wrapped by utils.createHasher");if(Object.prototype.hasOwnProperty.call(t,"tupleMode")&&t.tupleMode)throw new TypeError("expected a byte-stream hash");if(Ce(t.outputLen),Ce(t.blockLen),t.outputLen<1||t.blockLen<1)throw new Error("hash blockLen / outputLen must be >= 1")}var Vc=(t,e)=>{if(t===null||typeof t!="object"||Array.isArray(t)||Object.prototype.toString.call(t)!=="[object Object]")throw new TypeError(At(e==="object"?"":e)+"expected object, got type="+typeof t)},Io=(t,e)=>{if(Vc(t,e),ArrayBuffer.isView(t))throw new TypeError(`"${e}" expected object, got ArrayBuffer view`);if(Lr(t,"__proto__"))throw new TypeError(`"${e}.__proto__" is not allowed`)};function ht(t,e=!0){if(e!==!0&&e!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof e);if(t.destroyed)throw new Error("hash was destroyed");if(e&&t.finished)throw new Error("digest() was already called")}function Cn(t,e){Xe(t,void 0,"output");let r=e.outputLen;if(!(t.length>=r))throw new RangeError('"output" expected length >= '+r)}function Ne(...t){for(let e=0;e<t.length;e++)t[e].fill(0)}function $t(t){return new DataView(t.buffer,t.byteOffset,t.byteLength)}function Gc(t){if(typeof t!="string")throw new TypeError("string expected");let e=new TextEncoder().encode(t);try{return new Uint8Array(e)}finally{Ne(e)}}function Mr(t,e=""){return typeof t=="string"?Gc(t):Xe(t,void 0,e)}function Ho(t,e,r="opts",n=[]){Io(t,"defaults"),e!==void 0&&Io(e,r);let a=Object.assign(Object.create(null),t,e);if(e===void 0)return a;let c=Object.getPrototypeOf(e);if((c===Object.prototype||c===null)&&Object.getOwnPropertyNames(e).length===Object.keys(e).length)return a;for(let i of n.concat(Object.keys(t)))if(Lr(e,i))Object.prototype.propertyIsEnumerable.call(e,i)||(a[i]=e[i]);else if(i in e){for(let o=c;o!==null;o=Object.getPrototypeOf(o))if(Lr(o,i)){if(o===Object.prototype)break;throw new TypeError(`"${i}" option must be an own property`)}}return a}function Lo(t,e){try{return Ot(t.outputLen),t.update(e).digest()}catch(r){throw t.destroy(),r}}function Mo(t){let e;try{return e=new Uint8Array(Ot(t.outputLen)),t.digestInto(e),e}catch(r){throw e&&Ne(e),t.destroy(),r}}function Sr(t,e,r,n=!1){let a=Uint8Array.prototype,c=Object.getPrototypeOf,i=ArrayBuffer.isView,o=Object.prototype.hasOwnProperty,l=Object.getOwnPropertyDescriptor(c(a),Symbol.toStringTag).get;return Object.freeze(Object.assign((u,h)=>n&&h!==void 0||!i(u)||c(u)!==a||l.call(u)!=="Uint8Array"||o.call(u,"length")||o.call(u,"buffer")||o.call(u,"byteOffset")||o.call(u,"byteLength")||u.length>e?t(u,h):r(u,u.length),t))}function Yc(t,e,r){let n=e(void 0);return t.outputLen=n.outputLen,t.blockLen=n.blockLen,t.canXOF=n.canXOF,t.create=a=>e(a),r&&Object.assign(t,r),Object.freeze(t)}function Rr(t,e){return Yc((n,a)=>{let c=t(a);try{return c.update(n).digest()}catch(i){throw c.destroy(),i}},t,e)}function So(t=32){Ce(t,"bytesLength");let e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");if(t>65536)throw new RangeError(`"bytesLength" expected <= 65536, got ${t}`);return e.getRandomValues(new Uint8Array(t))}var _r=t=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,t])});var Bn=class{constructor(e,r){B(this,"oHash");B(this,"iHash");B(this,"blockLen");B(this,"outputLen");B(this,"canXOF",!1);B(this,"finished",!1);B(this,"destroyed",!1);if(Tn(e),Xe(r,void 0,"key"),this.iHash=e.create(),typeof this.iHash.update!="function")throw new Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let n=this.blockLen,a=new Uint8Array(n),c,i;try{if(r.length>n){let o=e.create();try{c=new Uint8Array(Ot(o.outputLen)),o.update(r).digestInto(c)}finally{o.destroy()}}a.set(c??r);for(let o=0;o<a.length;o++)a[o]^=54;this.iHash.update(a),this.oHash=i=e.create();for(let o=0;o<a.length;o++)a[o]^=106;i.update(a)}catch(o){throw this.iHash.destroy(),i?.destroy(),o}finally{Ne(a),c&&Ne(c)}}update(e){return ht(this),this.iHash.update(e),this}digestInto(e){ht(this),Cn(e,this),this.finished=!0;let r=e.subarray(0,this.outputLen);this.iHash.digestInto(r),this.oHash.update(r),this.oHash.digestInto(r),this.destroy()}digest(){return ht(this),Mo(this)}_cloneInto(e){let r=e;e||(e=Object.create(Object.getPrototypeOf(this),{}));let{oHash:n,iHash:a,finished:c,destroyed:i,blockLen:o,outputLen:l,canXOF:d}=this;return e=e,e.finished=c,e.destroyed=i,e.blockLen=o,e.outputLen=l,e.canXOF=d,e.oHash=n._cloneInto(r?.oHash),e.iHash=a._cloneInto(r?.iHash),e}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},Ro=(()=>{let t=((e,r,n)=>Lo(new Bn(e,r),n));return t.create=(e,r)=>new Bn(e,r),t})();function $c(t,e,r,n){Tn(t);let a=Ho({dkLen:32,asyncTick:10},n,"opts",["c"]),{c,dkLen:i,asyncTick:o}=a;if(Ce(c,"c"),Ce(i,"dkLen"),Ce(o,"asyncTick"),c<1)throw new Error('"c" (iterations) must be >= 1');if(i<1)throw new RangeError('"dkLen" must be >= 1');if(i>(2**32-1)*t.outputLen)throw new RangeError("derived key too long");Ot(i,"dkLen");let l=Mr(e,"password");try{let d=Mr(r,"salt");try{let u=new Uint8Array(i),{iHash:h,oHash:s,outputLen:f}=Ro.create(t,l),T=new Uint8Array(f),w=Zc(h,s,d,T);return{c,dkLen:i,asyncTick:o,DK:u,outputLen:f,eng:w}}finally{typeof r=="string"&&Ne(d)}}finally{typeof e=="string"&&Ne(l)}}function Zc(t,e,r,n){let a=new Uint8Array(4),c=$t(a),i=t._cloneInto().update(r),o=e._cloneInto(),l=t._cloneInto,d=e._cloneInto;return{u1:(u,h)=>{c.setInt32(0,u,!1),i._cloneInto(o).update(a).digestInto(n),e._cloneInto(o).update(n).digestInto(n),h.set(n.subarray(0,h.length))},rounds:(u,h)=>{for(let s=1;s<u;s++){l.call(t,o).update(n).digestInto(n),d.call(e,o).update(n).digestInto(n);for(let f=0;f<h.length;f++)h[f]^=n[f]}},output:u=>(t.destroy(),e.destroy(),i.destroy(),o.destroy(),Ne(n),u)}}function _o(t,e,r,n){let{c:a,dkLen:c,DK:i,outputLen:o,eng:l}=$c(t,e,r,n);for(let d=1,u=0;u<c;d++,u+=o){let h=i.subarray(u,u+o);l.u1(d,h),l.rounds(a,h)}return l.output(i)}var Xc=t=>t/2**32|0,Jc=t=>t>>>0;function jo(t,e,r,n){let a=Xc(r),c=Jc(r);t.setUint32(e,n?c:a,n),t.setUint32(e+4,n?a:c,n)}var Zt=class{constructor(e,r,n,a){B(this,"blockLen");B(this,"outputLen");B(this,"canXOF",!1);B(this,"padOffset");B(this,"isLE");B(this,"buffer");B(this,"view");B(this,"finished",!1);B(this,"length",0);B(this,"pos",0);B(this,"destroyed",!1);Ce(e,"blockLen"),Ce(r,"outputLen"),Ce(n,"padOffset"),No(a,"isLE"),this.blockLen=e,this.outputLen=r,this.padOffset=n,this.isLE=a,this.buffer=new Uint8Array(e),this.view=$t(this.buffer)}update(e){ht(this),Xe(e);let{view:r,buffer:n,blockLen:a}=this,c=e.length,i=!1;for(let o=0;o<c;){let l=Math.min(a-this.pos,c-o);if(l===a){if(c-o<2*a&&e.byteLength-o>=a){n.set(c===a?e:e.subarray(o,o+a)),this.process(r,0),n.fill(0),o+=a,i=!0;continue}let d=$t(e);for(;a<=c-o;o+=a)this.process(d,o);i=!0;continue}n.set(o===0&&l===c?e:e.subarray(o,o+l),this.pos),this.pos+=l,o+=l,this.pos===a&&(this.process(r,0),this.pos=0,i=!0)}return this.length+=e.length,i&&this.roundClean(),this}digestInto(e){ht(this),Cn(e,this),this.finished=!0;let{buffer:r,view:n,blockLen:a,isLE:c}=this,{pos:i}=this;r[i++]=128,r.fill(0,i),this.padOffset>a-i&&(this.process(n,0),r.fill(0)),jo(n,a-8,this.length*8,c),this.process(n,0),this.roundClean();let o=this.outputLen,l=o/4,d=this.get();if(o%4||l>d.length)throw new Error("invalid outputLen");for(let u=0,h=0;u<l;u++,h+=4){let s=d[u];c?(e[h]=s,e[h+1]=s>>>8,e[h+2]=s>>>16,e[h+3]=s>>>24):(e[h]=s>>>24,e[h+1]=s>>>16,e[h+2]=s>>>8,e[h+3]=s)}}digest(){let{buffer:e,outputLen:r}=this;this.digestInto(e);let n=e.slice(0,r);return this.destroy(),n}_cloneIntoMeta(e){let{buffer:r,length:n,finished:a,destroyed:c,pos:i}=this;return e.destroyed=c,e.finished=a,e.length=n,e.pos=i,i&&e.buffer.set(r),e}clone(){return this._cloneInto()}};function jr(t,e,r){let n=0;for(let a=2,c=0;c<t.length;a++){let i=2;for(;a%i;)i++;if(i===a){let o=e(a)%1*4294967296|0;t[c++]=o,n=(n<<5)-n+o|0}}if(n!==r)throw new Error("invalid SHA2 constants");return t}var Dr=jr(new Uint32Array(8),Math.sqrt,-1516613119);var zr=Uint32Array.from([1779033703,4089235720,3144134277,2227873595,1013904242,4271175723,2773480762,1595750129,1359893119,2917565137,2600822924,725511199,528734635,4215389547,1541459225,327033209]);var Do=jr(new Int32Array(64),Math.cbrt,-366505483),An=new Int32Array(new ArrayBuffer(64)),Pr=!1;function Uo(t,e,r){t[e]=r>>>24,t[e+1]=r>>>16,t[e+2]=r>>>8,t[e+3]=r}var Qc=new Int32Array(8);function Ko(t,e){let r=t[0],n=t[1],a=t[2],c=t[3],i=t[4],o=t[5],l=t[6],d=t[7],u=0,h=0;for(let s=0;s<64;s+=2){let f=s&15,T=e[f];if(s>=16){let A=e[f+1&15],L=e[f+14&15];T=(T+((A>>>7|A<<25)^(A>>>18|A<<14)^A>>>3)|0)+(e[f+9&15]+((L>>>17|L<<15)^(L>>>19|L<<13)^L>>>10)|0)|0,e[f]=T}u=((d+Do[s]|0)+T|0)+(l^i&(o^l))|0,u=u+((i>>>6|i<<26)^(i>>>11|i<<21)^(i>>>25|i<<7))|0,h=((r>>>2|r<<30)^(r>>>13|r<<19)^(r>>>22|r<<10))+(r&n^a&(r^n))|0,d=l,l=o,o=i,i=c+u|0,c=a,a=n,n=r,r=u+h|0;let w=s+1&15,v=e[w];if(s>=16){let A=e[w+1&15],L=e[w+14&15];v=(v+((A>>>7|A<<25)^(A>>>18|A<<14)^A>>>3)|0)+(e[w+9&15]+((L>>>17|L<<15)^(L>>>19|L<<13)^L>>>10)|0)|0,e[w]=v}u=((d+Do[s+1]|0)+v|0)+(l^i&(o^l))|0,u=u+((i>>>6|i<<26)^(i>>>11|i<<21)^(i>>>25|i<<7))|0,h=((r>>>2|r<<30)^(r>>>13|r<<19)^(r>>>22|r<<10))+(r&n^a&(r^n))|0,d=l,l=o,o=i,i=c+u|0,c=a,a=n,n=r,r=u+h|0}t[0]=r+t[0]|0,t[1]=n+t[1]|0,t[2]=a+t[2]|0,t[3]=c+t[3]|0,t[4]=i+t[4]|0,t[5]=o+t[5]|0,t[6]=l+t[6]|0,t[7]=d+t[7]|0}function Wc(t,e,r,n,a,c){c.set(r);for(let o=0;;o+=64){let l=Math.min(64,Math.max(0,e-o)),d=0;for(;d+4<=l;d+=4){let f=o+d;a[d>>>2]=t[f]<<24|t[f+1]<<16|t[f+2]<<8|t[f+3]}for(let f=d>>>2;f<16;f++)a[f]=0;let u=0,h=24;for(;d<l;d++,h-=8)u|=t[o+d]<<h;e>=o&&l<64&&(a[d>>>2]=u|128<<h);let s=e-o<56;if(s&&(a[15]=e*8),Ko(c,a),s)break}let i=new Uint8Array(n);for(let o=0;o<n;o+=4)Uo(i,o,c[o>>>2]);return i}function el(t,e,r,n){let a=!Pr,c=a?An:new Int32Array(16),i=a?Qc:new Int32Array(8);a&&(Pr=!0);try{return Wc(t,e,r,n,c,i)}finally{for(let o=0;o<16;o++)c[o]=0;for(let o=0;o<8;o++)i[o]=0;a&&(Pr=!1)}}function tl(t,e){let r=t.outputLen;return Sr(t,119,(n,a)=>el(n,a,e,r))}var Kr=class extends Zt{constructor(r,n){super(64,r,8,!1);B(this,"S");let a=new Int32Array(8);a.set(n),this.S=a}get(){return this.S}_cloneInto(r){return(r||(r=new this.constructor)).S.set(this.S),this._cloneIntoMeta(r)}process(r,n){for(let a=0;a<16;a++,n+=4)An[a]=r.getInt32(n,!1);Ko(this.S,An)}roundClean(){for(let r=0;r<16;r++)An[r]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let r=0;r<8;r++)this.S[r]=0}},qr=class extends Kr{constructor(){super(32,Dr)}};var zo=(()=>{let t=new Uint32Array(160),e=BigInt,r=e(2),n=e(3),a=e(2**32);for(let c=2,i=0;i<160;c++){let o=2;for(;c%o;)o++;if(o<c)continue;let l=e(c)<<e(192),d=e(Math.ceil(Math.cbrt(c)*2**40))<<e(24),u;do u=d,d=(r*u+l/(u*u))/n;while(d<u);t[i++]=Number(u/a),t[i++]=Number(u%a)}return t})(),On=new Uint32Array(16),In=new Uint32Array(16),nl=new Int32Array(16),Ur=!1;function qo(t,e,r){let n=t[0]|0,a=t[1]|0,c=t[2]|0,i=t[3]|0,o=t[4]|0,l=t[5]|0,d=t[6]|0,u=t[7]|0,h=t[8]|0,s=t[9]|0,f=t[10]|0,T=t[11]|0,w=t[12]|0,v=t[13]|0,A=t[14]|0,L=t[15]|0;for(let ae=0;ae<80;ae++){let $=ae&15;if(ae>=16){let M=e[$+1&15],_=r[$+1&15],U=e[$+14&15],K=r[$+14&15],X=M>>>1^_<<31^M>>>8^_<<24^M>>>7,Z=M<<31^_>>>1^M<<24^_>>>8^M<<25^_>>>7,x=U>>>19^K<<13^U<<3^K>>>29^U>>>6,g=U<<13^K>>>19^U>>>29^K<<3^U<<26^K>>>6,p=r[$+9&15]+r[$]+(Z>>>0)+(g>>>0);e[$]=e[$+9&15]+e[$]+X+x+(p/2**32|0),r[$]=p}let le=h>>>14^s<<18^h>>>18^s<<14^h<<23^s>>>9,E=h<<18^s>>>14^h<<14^s>>>18^h>>>9^s<<23,H=(L>>>0)+zo[2*ae+1]+r[$]+((v^s&(T^v))>>>0)+(E>>>0),k=A+zo[2*ae]+e[$]+(w^h&(f^w))+le,C=n>>>28^a<<4^n<<30^a>>>2^n<<25^a>>>7,N=n<<4^a>>>28^n>>>2^a<<30^n>>>7^a<<25,z=n&c^o&(n^c),Y=a&i^l&(a^i);A=w,L=v,w=f,v=T,f=h,T=s;let W=(u>>>0)+H;h=d+k+(W/2**32|0)|0,s=W|0,d=o,u=l,o=c,l=i,c=n,i=a;let I=H+(N>>>0)+(Y>>>0);n=k+C+z+(I/2**32|0)|0,a=I|0}let q=(t[1]>>>0)+(a>>>0);t[0]+=n+(q/2**32|0),t[1]=q,q=(t[3]>>>0)+(i>>>0),t[2]+=c+(q/2**32|0),t[3]=q,q=(t[5]>>>0)+(l>>>0),t[4]+=o+(q/2**32|0),t[5]=q,q=(t[7]>>>0)+(u>>>0),t[6]+=d+(q/2**32|0),t[7]=q,q=(t[9]>>>0)+(s>>>0),t[8]+=h+(q/2**32|0),t[9]=q,q=(t[11]>>>0)+(T>>>0),t[10]+=f+(q/2**32|0),t[11]=q,q=(t[13]>>>0)+(v>>>0),t[12]+=w+(q/2**32|0),t[13]=q,q=(t[15]>>>0)+(L>>>0),t[14]+=A+(q/2**32|0),t[15]=q}function Po(t,e,r){if(r+4<=e)return t[r]<<24|t[r+1]<<16|t[r+2]<<8|t[r+3];let n=0;for(let a=0;a<4&&r+a<=e;a++)n|=(r+a<e?t[r+a]:128)<<24-8*a;return n}function rl(t,e,r,n,a,c,i){a.set(r);let o=e<112?128:256;for(let d=0;d<o;d+=128){for(let u=0;u<16;u++)c[u]=Po(t,e,d+u*8),i[u]=Po(t,e,d+u*8+4);d+128===o&&(i[15]=e*8),qo(a,c,i)}let l=new Uint8Array(n);for(let d=0;d<n;d+=4)Uo(l,d,a[d>>>2]);return l}function al(t,e,r,n){let a=!Ur,c=a?nl:new Int32Array(16),i=a?On:new Uint32Array(16),o=a?In:new Uint32Array(16);a&&(Ur=!0);try{return rl(t,e,r,n,c,i,o)}finally{Ne(c,i,o),a&&(Ur=!1)}}function ol(t,e){let r=t.outputLen;return Sr(t,239,(n,a)=>al(n,a,e,r))}var Fr=class extends Zt{constructor(r,n){super(128,r,16,!1);B(this,"S");this.S=new Int32Array(n)}get(){return this.S}_cloneInto(r){return(r||(r=new this.constructor)).S.set(this.S),this._cloneIntoMeta(r)}process(r,n){for(let a=0;a<16;a++,n+=8)On[a]=r.getUint32(n),In[a]=r.getUint32(n+4);qo(this.S,On,In)}roundClean(){Ne(On,In)}destroy(){this.destroyed=!0,Ne(this.buffer,this.S)}},Vr=class extends Fr{constructor(){super(64,zr)}};var Fo=tl(Rr(()=>new qr,_r(1)),Dr);var Vo=ol(Rr(()=>new Vr,_r(3)),zr);var il=t=>t[0]==="あいこくしん";function Go(t){for(let e=0;e<t.length;e++){let r=t.charCodeAt(e);if(r>=55296&&r<=56319){if(e+1>=t.length)return!1;let n=t.charCodeAt(++e);if(n<56320||n>57343)return!1}else if(r>=56320&&r<=57343)return!1}return!0}function Yo(t){if(typeof t!="string")throw new TypeError("invalid mnemonic type: "+typeof t);if(!Go(t))throw new TypeError("expected well-formed Unicode string");return t.normalize("NFKD")}function $o(t){let e=Yo(t),r=e.split(" ");if(![12,15,18,21,24].includes(r.length))throw new Error("Invalid mnemonic");return{nfkd:e,words:r}}function Zo(t){if(Xe(t),![16,20,24,28,32].includes(t.length))throw new RangeError("invalid entropy length")}function Xo(t,e=128){if(Ce(e),e%32!==0||e>256)throw new RangeError("Invalid entropy");return dl(So(e/8),t)}var Jo=t=>{let e=8-t.length/4;return Fo(t)[0]>>e<<e};function Qo(t){if(!Array.isArray(t)||t.length!==2048||typeof t[0]!="string")throw new TypeError("Wordlist: expected array of 2048 strings");t.forEach(e=>{if(typeof e!="string")throw new TypeError("wordlist: non-string element: "+e);if(!Go(e))throw new TypeError("wordlist: expected well-formed Unicode string")})}function sl(t,e){Qo(e);let r=new Uint8Array(t.length+1);r.set(t),r[t.length]=Jo(t);let n=[],a=0,c=0;for(let i of r)a=a<<8|i,c+=8,c>=11&&(c-=11,n.push(e[a>>>c&2047]),a&=(1<<c)-1);return n}function cl(t,e){Qo(e);let r=t.length/3*4,n=new Uint8Array(r+1),a=0,c=0,i=0;for(let l of t){let d=e.indexOf(l);if(d===-1)throw new Error("Unknown word: "+l);for(a=a<<11|d,c+=11;c>=8;)c-=8,n[i++]=a>>>c&255;a&=(1<<c)-1}c>0&&(n[i]=a<<8-c);let o=n.subarray(0,r);if(n[r]!==Jo(o))throw new Error("Invalid checksum");return Uint8Array.from(o)}function ll(t,e){let{words:r}=$o(t),n=cl(r,e);return Zo(n),n}function dl(t,e){return Zo(t),sl(t,e).join(il(e)?"　":" ")}function Wo(t,e){try{ll(t,e)}catch{return!1}return!0}var ul=t=>{if(typeof t!="string")throw new TypeError("invalid passphrase type: "+typeof t);return Yo("mnemonic"+t)};function ei(t,e=""){return _o(Vo,$o(t).nfkd,ul(e),{c:2048,dkLen:64})}var Gr=Object.freeze(`abandon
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
`));var fl=t=>t/2**32|0,hl=t=>t>>>0;function ti(t,e,r,n){let a=fl(r),c=hl(r);t.setUint32(e,n?c:a,n),t.setUint32(e+4,n?a:c,n)}function Nn(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in t&&t.BYTES_PER_ELEMENT===1}var Xt=t=>t?`"${t}" `:"";function Be(t,e=""){if(typeof t!="number")throw new TypeError(Xt(e)+"expected number, got "+typeof t);if(!Number.isSafeInteger(t)||t<0)throw new RangeError(Xt(e)+"expected integer >= 0, got "+t);return t}function Hn(t,e="outputLen"){if(Be(t,e),t>=2**29)throw new RangeError(Xt(e)+"expected fewer than 2^29 bytes");return t}function ri(t,e=""){if(typeof t!="boolean")throw new TypeError(Xt(e)+"expected boolean, got type="+typeof t);return t}function ke(t,e,r=""){if(Nn(t)&&(e===void 0||t.length===e))return t;e!==void 0&&Be(e,"length");let n=Nn(t),a=e!==void 0?` of length ${e}`:"",c=n?`length=${t.length}`:`type=${typeof t}`,i=Xt(r)+"expected Uint8Array"+a+", got "+c;throw n?new RangeError(i):new TypeError(i)}function Ln(t){if(typeof t!="function"||typeof t.create!="function")throw new TypeError("expected hash wrapped by utils.createHasher");if(Object.prototype.hasOwnProperty.call(t,"tupleMode")&&t.tupleMode)throw new TypeError("expected a byte-stream hash");if(Be(t.outputLen),Be(t.blockLen),t.outputLen<1||t.blockLen<1)throw new Error("hash blockLen / outputLen must be >= 1")}function pt(t,e=!0){if(e!==!0&&e!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof e);if(t.destroyed)throw new Error("hash was destroyed");if(e&&t.finished)throw new Error("digest() was already called")}function Mn(t,e){ke(t,void 0,"output");let r=e.outputLen;if(!(t.length>=r))throw new RangeError('"output" expected length >= '+r)}function Je(...t){for(let e=0;e<t.length;e++)t[e].fill(0)}function gt(t){return new DataView(t.buffer,t.byteOffset,t.byteLength)}var ai=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",pl=Array.from({length:256},(t,e)=>e.toString(16).padStart(2,"0"));function Sn(t){if(ke(t),ai)return t.toHex();let e=[],r="";for(let n of t)e.push(pl[n]),e.length===4096&&(r+=e.join(""),e.length=0);return r+e.join("")}function ni(t){return t>=48&&t<=57?t-48:t>=65&&t<=70?t-55:t>=97&&t<=102?t-87:void 0}function Yr(t){if(typeof t!="string")throw new TypeError("hex string expected, got "+typeof t);if(ai)try{return Uint8Array.fromHex(t)}catch(a){throw a instanceof SyntaxError?new RangeError(a.message):a}let e=t.length,r=e/2;if(e%2)throw new RangeError("hex string expected, got unpadded hex of length "+e);let n=new Uint8Array(r);for(let a=0,c=0;a<r;a++,c+=2){let i=ni(t.charCodeAt(c)),o=ni(t.charCodeAt(c+1));if(i===void 0||o===void 0){let l=t[c]+t[c+1];throw new RangeError('hex string expected, got non-hex character "'+l+'" at index '+c)}n[a]=i*16+o}return n}function mt(...t){let e=0;for(let n=0;n<t.length;n++){let a=t[n];ke(a),e+=a.length}let r=new Uint8Array(e);for(let n=0,a=0;n<t.length;n++){let c=t[n];r.set(c,a),a+=c.length}return r}function oi(t,e){try{return Hn(t.outputLen),t.update(e).digest()}catch(r){throw t.destroy(),r}}function ii(t){let e;try{return e=new Uint8Array(Hn(t.outputLen)),t.digestInto(e),e}catch(r){throw e&&Je(e),t.destroy(),r}}function Jt(t,e,r,n=!1){let a=Uint8Array.prototype,c=Object.getPrototypeOf,i=ArrayBuffer.isView,o=Object.prototype.hasOwnProperty,l=Object.getOwnPropertyDescriptor(c(a),Symbol.toStringTag).get;return Object.freeze(Object.assign((u,h)=>n&&h!==void 0||!i(u)||c(u)!==a||l.call(u)!=="Uint8Array"||o.call(u,"length")||o.call(u,"buffer")||o.call(u,"byteOffset")||o.call(u,"byteLength")||u.length>e?t(u,h):r(u,u.length),t))}function gl(t,e,r){let n=e(void 0);return t.outputLen=n.outputLen,t.blockLen=n.blockLen,t.canXOF=n.canXOF,t.create=a=>e(a),r&&Object.assign(t,r),Object.freeze(t)}function Qt(t,e){return gl((n,a)=>{let c=t(a);try{return c.update(n).digest()}catch(i){throw c.destroy(),i}},t,e)}function si(t=32){Be(t,"bytesLength");let e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");if(t>65536)throw new RangeError(`"bytesLength" expected <= 65536, got ${t}`);return e.getRandomValues(new Uint8Array(t))}var $r=t=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,t])});var bt=class{constructor(e,r,n,a){B(this,"blockLen");B(this,"outputLen");B(this,"canXOF",!1);B(this,"padOffset");B(this,"isLE");B(this,"buffer");B(this,"view");B(this,"finished",!1);B(this,"length",0);B(this,"pos",0);B(this,"destroyed",!1);Be(e,"blockLen"),Be(r,"outputLen"),Be(n,"padOffset"),ri(a,"isLE"),this.blockLen=e,this.outputLen=r,this.padOffset=n,this.isLE=a,this.buffer=new Uint8Array(e),this.view=gt(this.buffer)}update(e){pt(this),ke(e);let{view:r,buffer:n,blockLen:a}=this,c=e.length,i=!1;for(let o=0;o<c;){let l=Math.min(a-this.pos,c-o);if(l===a){if(c-o<2*a&&e.byteLength-o>=a){n.set(c===a?e:e.subarray(o,o+a)),this.process(r,0),n.fill(0),o+=a,i=!0;continue}let d=gt(e);for(;a<=c-o;o+=a)this.process(d,o);i=!0;continue}n.set(o===0&&l===c?e:e.subarray(o,o+l),this.pos),this.pos+=l,o+=l,this.pos===a&&(this.process(r,0),this.pos=0,i=!0)}return this.length+=e.length,i&&this.roundClean(),this}digestInto(e){pt(this),Mn(e,this),this.finished=!0;let{buffer:r,view:n,blockLen:a,isLE:c}=this,{pos:i}=this;r[i++]=128,r.fill(0,i),this.padOffset>a-i&&(this.process(n,0),r.fill(0)),ti(n,a-8,this.length*8,c),this.process(n,0),this.roundClean();let o=this.outputLen,l=o/4,d=this.get();if(o%4||l>d.length)throw new Error("invalid outputLen");for(let u=0,h=0;u<l;u++,h+=4){let s=d[u];c?(e[h]=s,e[h+1]=s>>>8,e[h+2]=s>>>16,e[h+3]=s>>>24):(e[h]=s>>>24,e[h+1]=s>>>16,e[h+2]=s>>>8,e[h+3]=s)}}digest(){let{buffer:e,outputLen:r}=this;this.digestInto(e);let n=e.slice(0,r);return this.destroy(),n}_cloneIntoMeta(e){let{buffer:r,length:n,finished:a,destroyed:c,pos:i}=this;return e.destroyed=c,e.finished=a,e.length=n,e.pos=i,i&&e.buffer.set(r),e}clone(){return this._cloneInto()}};function Zr(t,e,r){let n=0;for(let a=2,c=0;c<t.length;a++){let i=2;for(;a%i;)i++;if(i===a){let o=e(a)%1*4294967296|0;t[c++]=o,n=(n<<5)-n+o|0}}if(n!==r)throw new Error("invalid SHA2 constants");return t}var Xr=Zr(new Uint32Array(8),Math.sqrt,-1516613119);var Jr=Uint32Array.from([1779033703,4089235720,3144134277,2227873595,1013904242,4271175723,2773480762,1595750129,1359893119,2917565137,2600822924,725511199,528734635,4215389547,1541459225,327033209]);var ci=Zr(new Int32Array(64),Math.cbrt,-366505483),Rn=new Int32Array(new ArrayBuffer(64)),Qr=!1;function ui(t,e,r){t[e]=r>>>24,t[e+1]=r>>>16,t[e+2]=r>>>8,t[e+3]=r}var ml=new Int32Array(8);function fi(t,e){let r=t[0],n=t[1],a=t[2],c=t[3],i=t[4],o=t[5],l=t[6],d=t[7],u=0,h=0;for(let s=0;s<64;s+=2){let f=s&15,T=e[f];if(s>=16){let A=e[f+1&15],L=e[f+14&15];T=(T+((A>>>7|A<<25)^(A>>>18|A<<14)^A>>>3)|0)+(e[f+9&15]+((L>>>17|L<<15)^(L>>>19|L<<13)^L>>>10)|0)|0,e[f]=T}u=((d+ci[s]|0)+T|0)+(l^i&(o^l))|0,u=u+((i>>>6|i<<26)^(i>>>11|i<<21)^(i>>>25|i<<7))|0,h=((r>>>2|r<<30)^(r>>>13|r<<19)^(r>>>22|r<<10))+(r&n^a&(r^n))|0,d=l,l=o,o=i,i=c+u|0,c=a,a=n,n=r,r=u+h|0;let w=s+1&15,v=e[w];if(s>=16){let A=e[w+1&15],L=e[w+14&15];v=(v+((A>>>7|A<<25)^(A>>>18|A<<14)^A>>>3)|0)+(e[w+9&15]+((L>>>17|L<<15)^(L>>>19|L<<13)^L>>>10)|0)|0,e[w]=v}u=((d+ci[s+1]|0)+v|0)+(l^i&(o^l))|0,u=u+((i>>>6|i<<26)^(i>>>11|i<<21)^(i>>>25|i<<7))|0,h=((r>>>2|r<<30)^(r>>>13|r<<19)^(r>>>22|r<<10))+(r&n^a&(r^n))|0,d=l,l=o,o=i,i=c+u|0,c=a,a=n,n=r,r=u+h|0}t[0]=r+t[0]|0,t[1]=n+t[1]|0,t[2]=a+t[2]|0,t[3]=c+t[3]|0,t[4]=i+t[4]|0,t[5]=o+t[5]|0,t[6]=l+t[6]|0,t[7]=d+t[7]|0}function bl(t,e,r,n,a,c){c.set(r);for(let o=0;;o+=64){let l=Math.min(64,Math.max(0,e-o)),d=0;for(;d+4<=l;d+=4){let f=o+d;a[d>>>2]=t[f]<<24|t[f+1]<<16|t[f+2]<<8|t[f+3]}for(let f=d>>>2;f<16;f++)a[f]=0;let u=0,h=24;for(;d<l;d++,h-=8)u|=t[o+d]<<h;e>=o&&l<64&&(a[d>>>2]=u|128<<h);let s=e-o<56;if(s&&(a[15]=e*8),fi(c,a),s)break}let i=new Uint8Array(n);for(let o=0;o<n;o+=4)ui(i,o,c[o>>>2]);return i}function yl(t,e,r,n){let a=!Qr,c=a?Rn:new Int32Array(16),i=a?ml:new Int32Array(8);a&&(Qr=!0);try{return bl(t,e,r,n,c,i)}finally{for(let o=0;o<16;o++)c[o]=0;for(let o=0;o<8;o++)i[o]=0;a&&(Qr=!1)}}function wl(t,e){let r=t.outputLen;return Jt(t,119,(n,a)=>yl(n,a,e,r))}var ea=class extends bt{constructor(r,n){super(64,r,8,!1);B(this,"S");let a=new Int32Array(8);a.set(n),this.S=a}get(){return this.S}_cloneInto(r){return(r||(r=new this.constructor)).S.set(this.S),this._cloneIntoMeta(r)}process(r,n){for(let a=0;a<16;a++,n+=4)Rn[a]=r.getInt32(n,!1);fi(this.S,Rn)}roundClean(){for(let r=0;r<16;r++)Rn[r]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let r=0;r<8;r++)this.S[r]=0}},ta=class extends ea{constructor(){super(32,Xr)}};var li=(()=>{let t=new Uint32Array(160),e=BigInt,r=e(2),n=e(3),a=e(2**32);for(let c=2,i=0;i<160;c++){let o=2;for(;c%o;)o++;if(o<c)continue;let l=e(c)<<e(192),d=e(Math.ceil(Math.cbrt(c)*2**40))<<e(24),u;do u=d,d=(r*u+l/(u*u))/n;while(d<u);t[i++]=Number(u/a),t[i++]=Number(u%a)}return t})(),_n=new Uint32Array(16),jn=new Uint32Array(16),kl=new Int32Array(16),Wr=!1;function hi(t,e,r){let n=t[0]|0,a=t[1]|0,c=t[2]|0,i=t[3]|0,o=t[4]|0,l=t[5]|0,d=t[6]|0,u=t[7]|0,h=t[8]|0,s=t[9]|0,f=t[10]|0,T=t[11]|0,w=t[12]|0,v=t[13]|0,A=t[14]|0,L=t[15]|0;for(let ae=0;ae<80;ae++){let $=ae&15;if(ae>=16){let M=e[$+1&15],_=r[$+1&15],U=e[$+14&15],K=r[$+14&15],X=M>>>1^_<<31^M>>>8^_<<24^M>>>7,Z=M<<31^_>>>1^M<<24^_>>>8^M<<25^_>>>7,x=U>>>19^K<<13^U<<3^K>>>29^U>>>6,g=U<<13^K>>>19^U>>>29^K<<3^U<<26^K>>>6,p=r[$+9&15]+r[$]+(Z>>>0)+(g>>>0);e[$]=e[$+9&15]+e[$]+X+x+(p/2**32|0),r[$]=p}let le=h>>>14^s<<18^h>>>18^s<<14^h<<23^s>>>9,E=h<<18^s>>>14^h<<14^s>>>18^h>>>9^s<<23,H=(L>>>0)+li[2*ae+1]+r[$]+((v^s&(T^v))>>>0)+(E>>>0),k=A+li[2*ae]+e[$]+(w^h&(f^w))+le,C=n>>>28^a<<4^n<<30^a>>>2^n<<25^a>>>7,N=n<<4^a>>>28^n>>>2^a<<30^n>>>7^a<<25,z=n&c^o&(n^c),Y=a&i^l&(a^i);A=w,L=v,w=f,v=T,f=h,T=s;let W=(u>>>0)+H;h=d+k+(W/2**32|0)|0,s=W|0,d=o,u=l,o=c,l=i,c=n,i=a;let I=H+(N>>>0)+(Y>>>0);n=k+C+z+(I/2**32|0)|0,a=I|0}let q=(t[1]>>>0)+(a>>>0);t[0]+=n+(q/2**32|0),t[1]=q,q=(t[3]>>>0)+(i>>>0),t[2]+=c+(q/2**32|0),t[3]=q,q=(t[5]>>>0)+(l>>>0),t[4]+=o+(q/2**32|0),t[5]=q,q=(t[7]>>>0)+(u>>>0),t[6]+=d+(q/2**32|0),t[7]=q,q=(t[9]>>>0)+(s>>>0),t[8]+=h+(q/2**32|0),t[9]=q,q=(t[11]>>>0)+(T>>>0),t[10]+=f+(q/2**32|0),t[11]=q,q=(t[13]>>>0)+(v>>>0),t[12]+=w+(q/2**32|0),t[13]=q,q=(t[15]>>>0)+(L>>>0),t[14]+=A+(q/2**32|0),t[15]=q}function di(t,e,r){if(r+4<=e)return t[r]<<24|t[r+1]<<16|t[r+2]<<8|t[r+3];let n=0;for(let a=0;a<4&&r+a<=e;a++)n|=(r+a<e?t[r+a]:128)<<24-8*a;return n}function xl(t,e,r,n,a,c,i){a.set(r);let o=e<112?128:256;for(let d=0;d<o;d+=128){for(let u=0;u<16;u++)c[u]=di(t,e,d+u*8),i[u]=di(t,e,d+u*8+4);d+128===o&&(i[15]=e*8),hi(a,c,i)}let l=new Uint8Array(n);for(let d=0;d<n;d+=4)ui(l,d,a[d>>>2]);return l}function vl(t,e,r,n){let a=!Wr,c=a?kl:new Int32Array(16),i=a?_n:new Uint32Array(16),o=a?jn:new Uint32Array(16);a&&(Wr=!0);try{return xl(t,e,r,n,c,i,o)}finally{Je(c,i,o),a&&(Wr=!1)}}function El(t,e){let r=t.outputLen;return Jt(t,239,(n,a)=>vl(n,a,e,r))}var na=class extends bt{constructor(r,n){super(128,r,16,!1);B(this,"S");this.S=new Int32Array(n)}get(){return this.S}_cloneInto(r){return(r||(r=new this.constructor)).S.set(this.S),this._cloneIntoMeta(r)}process(r,n){for(let a=0;a<16;a++,n+=8)_n[a]=r.getUint32(n),jn[a]=r.getUint32(n+4);hi(this.S,_n,jn)}roundClean(){Je(_n,jn)}destroy(){this.destroyed=!0,Je(this.buffer,this.S)}},ra=class extends na{constructor(){super(64,Jr)}};var Wt=wl(Qt(()=>new ta,$r(1)),Xr);var aa=El(Qt(()=>new ra,$r(3)),Jr);function zn(t,e,r=()=>{}){if(!Array.isArray(t))throw new TypeError(`"${e}" expected array, got type=${typeof t}`);for(let n=0;n<t.length;n++)r(t[n],`${e}[${n}]`);return t}var me=(t,e,r)=>ke(t,e,r),et=Be;function mi(t,e=""){if(typeof t!="string"){let r=e&&`"${e}" `;throw new TypeError(r+"expected string, got type="+typeof t)}return t}function Qe(t,e="object"){if(t===null||typeof t!="object"||Array.isArray(t)||ArrayBuffer.isView(t)||Object.prototype.toString.call(t)!=="[object Object]")throw new TypeError(e==="object"?"expected valid options object":`"${e}" expected object, got type=${typeof t}`);return t}var pi=(t,e)=>Object.prototype.hasOwnProperty.call(t,e);function he(t,e){let r=t;if(pi(r,e))return t[e];if(e in r){for(let n=Object.getPrototypeOf(r);n!==null;n=Object.getPrototypeOf(n))if(pi(n,e)){if(n===Object.prototype)return;throw new TypeError(`param "${String(e)}" is invalid: expected own property`)}}}function yt(t,e){if(typeof t!="function")throw new TypeError(`"${e}" is invalid: expected function, got ${typeof t}`);return t}var oa=Sn,Ke=(...t)=>mt(...t),Pn=t=>Yr(t),It=Nn,Un=t=>si(t),Dn=BigInt(0),gi=BigInt(1),Tl=t=>t?`"${t}" `:"";function Ae(t,e=""){if(typeof t!="boolean")throw new TypeError(Tl(e)+"expected boolean, got type="+typeof t);return t}function Kn(t){if(typeof t=="bigint"){if(!We(t))throw new RangeError("positive bigint expected, got "+t)}else et(t);return t}function en(t,e=""){if(typeof t!="number"){let r=e&&`"${e}" `;throw new TypeError(r+"expected number, got type="+typeof t)}if(!Number.isSafeInteger(t)){let r=e&&`"${e}" `;throw new RangeError(r+"expected safe integer, got "+t)}}function tn(t){let e=Kn(t).toString(16);return e.length&1?"0"+e:e}function bi(t){if(typeof t!="string")throw new TypeError("hex string expected, got "+typeof t);return t===""?Dn:BigInt("0x"+t)}function De(t){return bi(Sn(t))}function ia(t){return bi(Sn(Cl(ke(t)).reverse()))}function qn(t,e){if(Be(e),e===0)throw new Error("zero output length is invalid");t=Kn(t);let r=e*2,n=t.toString(16);if(n.length>r)throw new RangeError("number is too large");return Yr(n.padStart(r,"0"))}function sa(t,e){return qn(t,e).reverse()}function Cl(t){return Uint8Array.from(me(t))}function We(t){return typeof t=="bigint"&&Dn<=t}function ca(t,e,r){return We(t)&&We(e)&&We(r)&&e<=t&&t<r}function la(t,e,r,n){if(!ca(e,r,n))throw new RangeError("expected valid "+t+": "+r+" <= n < "+n+", got "+e)}function Nt(t){if(t<Dn)throw new Error("expected non-negative bigint, got "+t);return t===Dn?0:t.toString(2).length}var nn=t=>(et(t,"n"),(gi<<BigInt(t))-gi);function yi(t,e,r){if(Be(t,"hashLen"),Be(e,"qByteLen"),typeof r!="function")throw new TypeError("hmacFn must be a function");let n=v=>new Uint8Array(v),a=Uint8Array.of(),c=Uint8Array.of(0),i=Uint8Array.of(1),o=1e3,l=n(t),d=n(t),u=0,h=()=>{l.fill(1),d.fill(0),u=0},s=(...v)=>r(d,Ke(l,...v)),f=(v=a)=>{d=s(c,v),l=s(),v.length!==0&&(d=s(i,v),l=s())},T=()=>{if(u++>=o)throw new Error("drbg: tried max amount of iterations");let v=0,A=[];for(;v<e;){l=s();let L=l.slice();A.push(L),v+=l.length}return Ke(...A)};return(v,A)=>{h(),f(v);let L;for(;(L=A(T()))===void 0;)f();return h(),L}}function _e(t,e={},r={},n="object"){Qe(t,n),Qe(e,"fields"),Qe(r,"optFields");function a(i,o,l){let d=n==="object"?`param "${String(i)}"`:`"${n}.${String(i)}"`,u;if(!l&&o==="function")u=t[i];else try{u=he(t,i)}catch{throw new TypeError(`${d} is invalid: expected own property`)}if(l&&u===void 0)return;let h=typeof u;if(h!==o||u===null)throw new TypeError(`${d} is invalid: expected ${o}, got ${h}`)}let c=(i,o)=>Object.entries(i).forEach(([l,d])=>a(l,d,o));c(e,!1),c(r,!0)}var be=BigInt(0),de=BigInt(1),tt=BigInt(2),vi=BigInt(3),da=BigInt(4),Ei=BigInt(5),Bl=BigInt(7),Ti=BigInt(8),Al=BigInt(9),Ol=BigInt(15),Ci=BigInt(16),Il=BigInt("0x10000000000000000");function He(t,e){if(e<=be)throw new Error("mod: expected positive modulus, got "+e);let r=t%e;return r>=be?r:e+r}function Bi(t,e,r){if(r<=de)throw new Error("pow: expected modulus > 1, got "+r);if(typeof e!="bigint")throw new TypeError("invalid exponent: expected bigint, got "+typeof e);if(e<be)throw new Error("invalid exponent, negatives unsupported");if(e===be)return de;if(e===de)return t;let n=t%r;if(n<be&&(n+=r),e<Il){let o=de;for(;e>be;)e&de&&(o=o*n%r),n=n*n%r,e>>=de;return o}let a=[];for(;e>be;)a.push(Number(e&Ol)),e>>=da;let c=new Array(16);c[0]=de,c[1]=n;for(let o=2;o<16;o++)c[o]=c[o-1]*n%r;let i=c[a[a.length-1]];for(let o=a.length-2;o>=0;o--){i=i*i%r,i=i*i%r,i=i*i%r,i=i*i%r;let l=a[o];l!==0&&(i=i*c[l]%r)}return i}function Le(t,e,r){if(r<=de)throw new Error("pow2: expected modulus > 1, got "+r);if(e<be)throw new Error("pow2: expected non-negative exponent, got "+e);let n=t;for(;e-- >be;)n*=n,n%=r;return n}function wi(t,e){if(t===be)throw new Error("invert: expected non-zero number");if(e<=de)throw new Error("invert: expected modulus > 1, got "+e);let r=He(t,e),n=e,a=be,c=de;for(;r!==be;){let o=n/r,l=n-r*o,d=a-c*o;n=r,r=l,a=c,c=d}if(n!==de)throw new Error("invert: does not exist");return He(a,e)}function Ai(t,e){if(e<=de)throw new Error("invertCt: expected prime modulus > 1, got "+e);let r=He(t,e);if(r===be)throw new Error("invertCt: expected non-zero number");let n=Bi(r,e-tt,e);if(He(r*n,e)!==de)throw new Error("invertCt: does not exist");return n}function ua(t,e,r){let n=t;if(!n.eql(n.sqr(e),r))throw new Error("Cannot find square root")}function fa(t,e){if((t&de)===be)throw new Error(e+": expected odd modulus, got "+t)}function Oi(t,e){let r=t,n=(r.ORDER+de)/da,a=r.pow(e,n);return ua(r,a,e),a}function Nl(t,e){let r=t,n=(r.ORDER-Ei)/Ti,a=r.mul(e,tt),c=r.pow(a,n),i=r.mul(e,c),o=r.mul(r.mul(i,tt),c),l=r.mul(i,r.sub(o,r.ONE));return ua(r,l,e),l}function Hl(t){let e=Lt(t),r=Ii(t),n=r(e,e.neg(e.ONE)),a=r(e,n),c=r(e,e.neg(n)),i=(t+Bl)/Ci;return((o,l)=>{let d=o,u=d.pow(l,i),h=d.mul(u,n),s=d.mul(u,a),f=d.mul(u,c),T=d.eql(d.sqr(h),l),w=d.eql(d.sqr(s),l);u=d.cmov(u,h,T),h=d.cmov(f,s,w);let v=d.eql(d.sqr(h),l),A=d.cmov(u,h,v);return ua(d,A,l),A})}function Ii(t){if(t<vi)throw new Error("sqrt is not defined for small field");fa(t,"tonelliShanks");let e=t-de,r=0;for(;e%tt===be;)e/=tt,r++;let n=tt,a=Lt(t);for(;ki(a,n)===1;)if(n++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(r===1)return Oi;let c=a.pow(n,e),i=(e+de)/tt;return function(l,d){let u=l;if(u.is0(d))return d;if(ki(u,d)!==1)throw new Error("Cannot find square root");let h=r,s=u.mul(u.ONE,c),f=u.pow(d,e),T=u.pow(d,i);for(;!u.eql(f,u.ONE);){if(u.is0(f))throw new Error("Cannot find square root: probably non-prime P");let w=1,v=u.sqr(f);for(;!u.eql(v,u.ONE);)if(w++,v=u.sqr(v),w===h)throw new Error("Cannot find square root");let A=de<<BigInt(h-w-1),L=u.pow(s,A);h=w,s=u.sqr(L),f=u.mul(f,s),T=u.mul(T,L)}return T}}function Ll(t){return fa(t,"Fp.sqrt"),t%da===vi?Oi:t%Ti===Ei?Nl:t%Ci===Al?Hl(t):Ii(t)}var Ml=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function Ht(t){if(Qe(t,"field"),typeof t.ORDER!="bigint")throw new TypeError('param "ORDER" is invalid: expected bigint, got '+typeof t.ORDER);en(t.BYTES,"BYTES"),en(t.BITS,"BITS");for(let e of Ml)yt(t[e],"field."+e);if(t.BYTES<1||t.BITS<1)throw new Error("invalid field: expected BYTES/BITS > 0");if(t.ORDER<=de)throw new Error("invalid field: expected ORDER > 1, got "+t.ORDER);return t}function ha(t,e,r=!1){Ht(t),zn(e,"nums"),Ae(r,"passZero");let n=t,a=new Array(e.length).fill(r?n.ZERO:void 0),c=e.reduce((o,l,d)=>n.is0(l)?o:(a[d]=o,n.mul(o,l)),n.ONE),i=n.inv(c);return e.reduceRight((o,l,d)=>n.is0(l)?o:(a[d]=n.mul(o,a[d]),n.mul(o,l)),i),a}function ki(t,e){Ht(t);let r=t;fa(r.ORDER,"FpLegendre");let n=(r.ORDER-de)/tt,a=r.pow(e,n),c=r.eql(a,r.ONE),i=r.eql(a,r.ZERO),o=r.eql(a,r.neg(r.ONE));if(!c&&!i&&!o)throw new Error("invalid Legendre symbol result");return c?1:i?0:-1}function Sl(t,e){if(e!==void 0&&et(e),t<=be)throw new Error("invalid n length: expected positive n, got "+t);if(e!==void 0&&e<1)throw new Error("invalid n length: expected positive bit length, got "+e);let r=Nt(t);if(e!==void 0&&e<r)throw new Error(`invalid n length: expected nBitLength (${e}) >= bitLen(n) (${r})`);let n=e!==void 0?e:r,a=Math.ceil(n/8);return{nBitLength:n,nByteLength:a}}var xi=new WeakMap,Fn=class{constructor(e,r={}){B(this,"ORDER");B(this,"BITS");B(this,"BYTES");B(this,"isLE");B(this,"ZERO",be);B(this,"ONE",de);B(this,"_lengths");B(this,"_mod");if(e<=de)throw new Error("invalid field: expected ORDER > 1, got "+e);let n;this.isLE=!1,_e(r,{},{BITS:"number",sqrt:"function",isLE:"boolean",allowedLengths:"object",modFromBytes:"boolean"});let a=he(r,"BITS"),c=he(r,"sqrt"),i=he(r,"isLE"),o=he(r,"allowedLengths"),l=he(r,"modFromBytes");typeof a=="number"&&(n=a),typeof c=="function"&&Object.defineProperty(this,"sqrt",{value:c,enumerable:!0}),typeof i=="boolean"&&(this.isLE=i),o&&(this._lengths=Object.freeze(o.slice())),typeof l=="boolean"&&(this._mod=l);let{nBitLength:d,nByteLength:u}=Sl(e,n);if(u>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=e,this.BITS=d,this.BYTES=u,Object.freeze(this)}create(e){return He(e,this.ORDER)}isValid(e){if(typeof e!="bigint")throw new TypeError("invalid field element: expected bigint, got "+typeof e);return be<=e&&e<this.ORDER}is0(e){return e===be}isValidNot0(e){return!this.is0(e)&&this.isValid(e)}isOdd(e){return(e&de)===de}neg(e){return He(-e,this.ORDER)}eql(e,r){return e===r}sqr(e){return He(e*e,this.ORDER)}add(e,r){return He(e+r,this.ORDER)}sub(e,r){return He(e-r,this.ORDER)}mul(e,r){return He(e*r,this.ORDER)}pow(e,r){return Bi(e,r,this.ORDER)}div(e,r){return He(e*wi(r,this.ORDER),this.ORDER)}sqrN(e){return e*e}addN(e,r){return e+r}subN(e,r){return e-r}mulN(e,r){return e*r}inv(e){return wi(e,this.ORDER)}sqrt(e){let r=xi.get(this);return r||xi.set(this,r=Ll(this.ORDER)),r(this,e)}toBytes(e){return this.isLE?sa(e,this.BYTES):qn(e,this.BYTES)}fromBytes(e,r=!1){me(e),Ae(r,"skipValidation");let{_lengths:n,BYTES:a,isLE:c,ORDER:i,_mod:o}=this;if(n){if(e.length<1||!n.includes(e.length)||e.length>a)throw new Error("Field.fromBytes: expected "+n+" bytes, got "+e.length);let d=new Uint8Array(a);d.set(e,c?0:d.length-e.length),e=d}if(e.length!==a)throw new Error("Field.fromBytes: expected "+a+" bytes, got "+e.length);let l=c?ia(e):De(e);if(o&&(l=He(l,i)),!r&&!this.isValid(l))throw new Error("invalid field element: outside of range 0..ORDER");return l}invertBatch(e){return ha(this,e,!0)}cmov(e,r,n){return Ae(n,"condition"),n?r:e}};function Lt(t,e={}){return Object.freeze(Fn.prototype),new Fn(t,e)}function Ni(t){if(typeof t!="bigint")throw new Error("field order must be bigint");if(t<=de)throw new Error("field order must be greater than 1");let e=Nt(t-de);return Math.ceil(e/8)}function Vn(t){let e=Ni(t);return e+Math.ceil(e/2)}function Gn(t,e,r=!1){me(t),Ae(r,"isLE");let n=t.length,a=Ni(e),c=Math.max(Vn(e),16);if(n<c||n>1024)throw new Error("expected "+c+"-1024 bytes of input, got "+n);let i=r?ia(t):De(t),o=He(i,e-de)+de;return r?sa(o,a):qn(o,a)}var ma=BigInt(0),rn=BigInt(1),Rl=BigInt(4),pa=16,Hi=128,_l=5,Li=2**31;function Mt(t){let e=t;if(typeof e!="function")throw new TypeError('"Point" expected constructor, got type='+typeof t);yt(e.fromAffine,"Point.fromAffine"),yt(e.fromBytes,"Point.fromBytes"),yt(e.fromHex,"Point.fromHex"),Qe(e.BASE,"Point.BASE"),Qe(e.ZERO,"Point.ZERO"),Ht(e.Fp),Ht(e.Fn)}function Si(t,e){Mt(t),Ri(e,t);let r=ha(t.Fp,e.map(n=>n.Z));return e.map((n,a)=>t.fromAffine(n.toAffine(r[a])))}function jl(t,e,r=1){if(et(t,"windowSize"),t<r||t>e)throw new RangeError("invalid window size, expected ["+r+".."+e+"], got W="+t)}function Dl(t,e){let r=t*(4*e+128);if(r>Li)throw new RangeError("invalid window size: table would need ~"+Math.ceil(r/2**20)+" MiB, max "+Li/2**20+" MiB")}function ba(t,e){if(t!==void 0){yt(t,"randomBytes");try{let r=t(e);if(!It(r)||r.length!==e)return}catch{return}return t}}function Ri(t,e){zn(t,"points"),t.forEach((r,n)=>{if(!(r instanceof e))throw new Error("invalid point at index "+n)})}function zl(t,e,r){if(!Array.isArray(t))throw new Error("array of scalars expected");t.forEach((n,a)=>{if(!(r===void 0?e.isValid(n):We(n)&&n<r))throw new Error("invalid scalar at index "+a)})}var _i=new WeakMap;function ga(t){return _i.get(t)||1}function Pl(t,e){let r=t.double(),n=[t];for(let a=1;a<e;a++)n.push(n[a-1].add(r));return n}function Ul(t,e){let r=2**e,n=r/2,a=BigInt(r-1),c=[];for(;t>ma;){let i=0;t&rn&&(i=Number(t&a),i>=n&&(i-=r),t-=BigInt(i)),c.push(i),t>>=rn}return c}function Kl(t,e,r){let n=2**e,a=n/2,c=BigInt(n-1),i=BigInt(e),o=[];for(let l=0;l<r;l++){let d=Number(t&c);t>>=i,d>a&&(d-=n,t+=rn),o.push(d)}if(t!==ma)throw new Error("invalid wnaf");return o}function ql(t,e,r){let n=0;for(let c of r)n=Math.max(n,c.length);let a=t;for(let c=n-1;c>=0;c--){c!==n-1&&(a=a.double());for(let i=0;i<r.length;i++){let o=r[i][c];if(o){let l=e[i][Math.abs(o)-1>>1];a=a.add(o<0?l.negate():l)}}}return a}var Yn=class{constructor(e,r){B(this,"Point");B(this,"BASE");B(this,"ZERO");B(this,"randomBytes");B(this,"wnafPrecomputes",new WeakMap);B(this,"baseCanBeBlinded");B(this,"bits");Mt(e),this.randomBytes=ba(r,pa),this.Point=e,this.BASE=e.BASE,this.ZERO=e.ZERO,this.bits=e.Fn.BITS}buildWnafTable(e,r,n){let a=Math.ceil(n/r)+1,c=2**(r-1),i=[],o=e;for(let l=0;l<a;l++){let d=o;for(let u=0;u<c;u++)i.push(d),d=d.add(o);o=i[i.length-1].double()}return{W:r,bits:n,windows:a,comp:i}}wnafCachedCT(e,r){let{W:n,windows:a,comp:c}=e,i=2**(n-1),o=Kl(r,n,a),l=this.ZERO,d=this.BASE;for(let u=0;u<a;u++){let h=o[u],s=u*i,f=Math.abs(h)-1,T=c[s];for(let v=1;v<i;v++)T=v===f?c[s+v]:T;let w=T.negate();h===0?d=d.add(c[s]):l=l.add(h<0?w:T)}return{p:l,f:d}}getWnafPrecomputes(e,r,n,a){let c=this.wnafPrecomputes.get(r),i=c?.find(o=>o.W===e&&o.bits===n);return i||(i=this.buildWnafTable(r,e,n),typeof a=="function"&&(i={...i,comp:a(i.comp)}),c||(c=[],this.wnafPrecomputes.set(r,c)),c.push(i)),i}assertPoint(e){if(!(e instanceof this.Point))throw new TypeError('"point" expected Point instance, got type='+typeof e)}validateMulInput(e,r){if(this.assertPoint(e),!ca(r,rn,this.Point.Fn.ORDER))throw new Error("invalid scalar")}runCT(e,r,n,a){let c=ga(e);return c===1?this.fixedWindowCT(e,r,n):this.wnafCachedCT(this.getWnafPrecomputes(c,e,n,a),r)}mulCT(e,r,n){return this.validateMulInput(e,r),this.runCT(e,r,this.bits,n)}mulCTBlinded(e,r,n){if(this.validateMulInput(e,r),this.randomBytes===void 0)throw new Error("randomBytes is required for scalar blinding");let a=this.Point.Fn.BITS+Hi,c=this.randomBytes(pa);if(!It(c)||c.length!==pa)throw new Error("randomBytes returned invalid byte array");c[0]=c[0]&63|128;let i=r+De(c)*this.Point.Fn.ORDER;return this.runCT(e,i,a,n)}fixedWindowCT(e,r,n){let a=_l,c=1<<a,i=nn(a),o=new Array(c);o[0]=this.ZERO;for(let u=1;u<c;u++)o[u]=o[u-1].add(e);let l=Math.ceil(n/a),d=this.ZERO;for(let u=l-1;u>=0;u--){if(u!==l-1)for(let f=0;f<a;f++)d=d.double();let h=Number(r>>BigInt(u*a)&i),s=o[0];for(let f=1;f<c;f++)s=f===h?o[f]:s;d=d.add(s)}return{p:d,f:d}}shouldBlind(e,r){return this.randomBytes===void 0?!1:r===rn?!0:e!==this.BASE?!1:(this.baseCanBeBlinded===void 0&&(this.baseCanBeBlinded=this.mulUnsafe(this.BASE,this.Point.Fn.ORDER).is0()),this.baseCanBeBlinded)}mulSecret(e,r,n,a){return this.shouldBlind(e,n)?this.mulCTBlinded(e,r,a):this.mulCT(e,r,a)}mulUnsafe(e,r,n){if(this.assertPoint(e),!We(r))throw new Error("invalid scalar");let a=ga(e);if(a===1||r>=this.Point.Fn.ORDER)return $n(this.Point,[e],[r],!0);let c=this.getWnafPrecomputes(a,e,this.bits,n);return this.wnafCachedCT(c,r).p}setWindowSize(e,r){this.assertPoint(e),jl(r,this.bits);let n=Math.ceil((this.bits+Hi)/r)+1;Dl(n*2**(r-1),this.Point.Fp.BYTES),_i.set(e,r),this.wnafPrecomputes.delete(e)}hasWindowSize(e){return ga(e)!==1}};function $n(t,e,r,n=!1){if(Mt(t),Ri(e,t),Ae(n,"allowOversized"),zl(r,t.Fn,n?t.Fn.ORDER**Rl:void 0),e.length!==r.length)throw new Error("arrays of points and scalars must have equal length");let a=e.map(i=>Pl(i,4)),c=r.map(i=>Ul(i,4));return ql(t.ZERO,a,c)}function Mi(t,e,r){if(e){if(e.ORDER!==t)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return Ht(e),e}else return Lt(t,{isLE:r})}function ji(t,e,r={},n){if(t!=="weierstrass"&&t!=="edwards")throw new Error('expected curve type "weierstrass" or "edwards"');if(n===void 0&&(n=t==="edwards"),!e||typeof e!="object")throw new Error(`expected valid ${t} CURVE object`);_e(r);let a=t==="weierstrass"?"b":"d",c={};for(let l of["p","n","h","Gx","Gy","a",a]){let d=he(e,l);d!==void 0&&(c[l]=d)}for(let l of["p","n","h"]){let d=c[l];if(!(We(d)&&d!==ma))throw new Error(`CURVE.${l} must be positive bigint`)}let i=Mi(c.p,he(r,"Fp"),n),o=Mi(c.n,he(r,"Fn"),n);for(let l of["Gx","Gy","a",a])if(!i.isValid(c[l]))throw new Error(`CURVE.${l} must be valid field element of CURVE.Fp`);return e=Object.freeze({...e,...c}),{CURVE:e,Fp:i,Fn:o}}function Di(t,e){return function(n){let a=t(n);return{secretKey:a,publicKey:e(a)}}}var Zn=class{constructor(e,r){B(this,"oHash");B(this,"iHash");B(this,"blockLen");B(this,"outputLen");B(this,"canXOF",!1);B(this,"finished",!1);B(this,"destroyed",!1);if(Ln(e),ke(r,void 0,"key"),this.iHash=e.create(),typeof this.iHash.update!="function")throw new Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let n=this.blockLen,a=new Uint8Array(n),c,i;try{if(r.length>n){let o=e.create();try{c=new Uint8Array(Hn(o.outputLen)),o.update(r).digestInto(c)}finally{o.destroy()}}a.set(c??r);for(let o=0;o<a.length;o++)a[o]^=54;this.iHash.update(a),this.oHash=i=e.create();for(let o=0;o<a.length;o++)a[o]^=106;i.update(a)}catch(o){throw this.iHash.destroy(),i?.destroy(),o}finally{Je(a),c&&Je(c)}}update(e){return pt(this),this.iHash.update(e),this}digestInto(e){pt(this),Mn(e,this),this.finished=!0;let r=e.subarray(0,this.outputLen);this.iHash.digestInto(r),this.oHash.update(r),this.oHash.digestInto(r),this.destroy()}digest(){return pt(this),ii(this)}_cloneInto(e){let r=e;e||(e=Object.create(Object.getPrototypeOf(this),{}));let{oHash:n,iHash:a,finished:c,destroyed:i,blockLen:o,outputLen:l,canXOF:d}=this;return e=e,e.finished=c,e.destroyed=i,e.blockLen=o,e.outputLen=l,e.canXOF=d,e.oHash=n._cloneInto(r?.oHash),e.iHash=a._cloneInto(r?.iHash),e}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},an=(()=>{let t=((e,r,n)=>oi(new Zn(e,r),n));return t.create=(e,r)=>new Zn(e,r),t})();var Fl=BigInt(0),ya=class extends Error{constructor(e=""){super(e)}},qe={Err:ya,_tlv:{encode:(t,e)=>{let{Err:r}=qe;if(en(t,"tag"),t<0||t>255)throw new r("tlv.encode: wrong tag");if(mi(e,"data"),e.length&1)throw new r("tlv.encode: unpadded data");let n=e.length/2,a=tn(n);if(a.length/2&128)throw new r("tlv.encode: long form length too big");let c=n>127?tn(a.length/2|128):"";return tn(t)+c+a+e},decode(t,e){let{Err:r}=qe;e=me(e,void 0,"DER data");let n=0;if(t<0||t>255)throw new r("tlv.decode: wrong tag");if(e.length<2||e[n++]!==t)throw new r("tlv.decode: wrong tlv");let a=e[n++],c=!!(a&128),i=0;if(!c)i=a;else{let l=a&127;if(!l)throw new r("tlv.decode(long): indefinite length not supported");if(l>4)throw new r("tlv.decode(long): byte length is too big");let d=e.subarray(n,n+l);if(d.length!==l)throw new r("tlv.decode: length bytes not complete");if(d[0]===0)throw new r("tlv.decode(long): zero leftmost byte");for(let u of d)i=i<<8|u;if(n+=l,i<128)throw new r("tlv.decode(long): not minimal encoding")}let o=e.subarray(n,n+i);if(o.length!==i)throw new r("tlv.decode: wrong value length");return{v:o,l:e.subarray(n+i)}}},_int:{encode(t){let{Err:e}=qe;if(Kn(t),t<Fl)throw new e("integer: negative integers are not allowed");let r=tn(t);if(Number.parseInt(r[0],16)&8&&(r="00"+r),r.length&1)throw new e("unexpected DER parsing assertion: unpadded hex");return r},decode(t){let{Err:e}=qe;if(t.length<1)throw new e("invalid signature integer: empty");if(t[0]&128)throw new e("invalid signature integer: negative");if(t.length>1&&t[0]===0&&!(t[1]&128))throw new e("invalid signature integer: unnecessary leading zero");return De(t)}},toSig(t,e){let{Err:r,_int:n,_tlv:a}=qe;if(e!==void 0&&(et(e,"maxScalarBytes"),e<1))throw new r("invalid signature: maxScalarBytes must be positive");let c=me(t,void 0,"signature"),{v:i,l:o}=a.decode(48,c);if(o.length)throw new r("invalid signature: left bytes after parsing");let{v:l,l:d}=a.decode(2,i),{v:u,l:h}=a.decode(2,d);if(h.length)throw new r("invalid signature: left bytes after parsing");if(e!==void 0&&(l.length>e||u.length>e))throw new r("invalid signature: integer too large");return{r:n.decode(l),s:n.decode(u)}},hexFromSig(t){let{_tlv:e,_int:r}=qe;_e(t,{r:"bigint",s:"bigint"},{},"sig");let n=e.encode(2,r.encode(t.r)),a=e.encode(2,r.encode(t.s)),c=n+a;return e.encode(48,c)}},Xn=(Object.freeze(qe._tlv),Object.freeze(qe._int),Object.freeze(qe));var zi=(t,e)=>(t+(t>=0?e:-e)/Pi)/e;function Vl(t,e,r){la("scalar",t,Fe,r);let[[n,a],[c,i]]=e,o=zi(i*t,r),l=zi(-a*t,r),d=t-o*n-l*c,u=-o*a-l*i,h=d<Fe,s=u<Fe;h&&(d=-d),s&&(u=-u);let f=nn(Math.ceil(Nt(r)/2))+wt;if(d<Fe||d>=f||u<Fe||u>=f)throw new Error("splitScalar (endomorphism): failed for k");return{k1neg:h,k1:d,k2neg:s,k2:u}}function ka(t){if(typeof t!="string")throw new TypeError("Signature format must be a string, got type="+typeof t);if(!["compact","recovered","der"].includes(t))throw new RangeError('Signature format must be "compact", "recovered", or "der"');return t}function wa(t,e){_e(t);let r={};for(let n of Object.keys(e)){let a=he(t,n);r[n]=a===void 0?e[n]:a}return Ae(r.lowS,"lowS"),Ae(r.prehash,"prehash"),r.format!==void 0&&ka(r.format),r}var Fe=BigInt(0),wt=BigInt(1),Pi=BigInt(2),Jn=BigInt(3),Gl=BigInt(4);function Ui(t,e={}){let r=ji("weierstrass",t,e),n=r.Fp,a=r.Fn,c=r.CURVE,{h:i,n:o}=c;_e(e,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object",randomBytes:"function"});let l=he(e,"endo"),d=he(e,"allowInfinityPoint"),u=he(e,"clearCofactor"),h=he(e,"isTorsionFree"),s=he(e,"fromBytes"),f=he(e,"toBytes"),T=he(e,"randomBytes")??Un,w;if(l){let g=he(l,"beta"),p=he(l,"basises");if(!n.is0(c.a)||typeof g!="bigint"||!Array.isArray(p))throw new Error('invalid endo: expected "beta": bigint and "basises": array');w={beta:g,basises:p.map(m=>[...m])}}let v=qi(n,a);function A(){if(!n.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function L(g,p,m){if(p.is0()){if(!d)throw new RangeError("bad point: ZERO");return Uint8Array.of(0)}let{x:b,y:O}=p.toAffine(),S=n.toBytes(b);if(Ae(m,"isCompressed"),m){A();let R=!n.isOdd(O);return Ke(Ki(R),S)}else return Ke(Uint8Array.of(4),S,n.toBytes(O))}function q(g){me(g,void 0,"Point");let{publicKey:p,publicKeyUncompressed:m}=v,b=g.length,O=g[0],S=g.subarray(1);if(d&&b===1&&O===0)return{x:n.ZERO,y:n.ZERO};if(b===p&&(O===2||O===3)){let R=n.fromBytes(S);if(!n.isValid(R))throw new RangeError("bad point: is not on curve, wrong x");let j=C(R),P;try{P=n.sqrt(j)}catch(F){let ee=F instanceof Error?": "+F.message:"";throw new RangeError("bad point: is not on curve, sqrt error"+ee)}if(n.is0(P))throw new RangeError("bad point: y=0");A();let J=n.isOdd(P);return(O&1)===1!==J&&(P=n.neg(P)),{x:R,y:P}}else if(b===m&&O===4){let R=n.BYTES,j=n.fromBytes(S.subarray(0,R)),P=n.fromBytes(S.subarray(R,R*2));if(!N(j,P))throw new RangeError("bad point: is not on curve");if(n.is0(P))throw new RangeError("bad point: y=0");return{x:j,y:P}}else throw new RangeError(`bad point: got length ${b}, expected compressed=${p} or uncompressed=${m}`)}let ae=f===void 0?L:f,$=s===void 0?q:s,le=n.mul(c.b,Jn),E=n.is0(c.a)?g=>n.ZERO:g=>n.mul(c.a,g),H=n.eql(c.a,n.neg(n.mul(n.ONE,Jn))),k=c.b;function C(g){let p=n.sqr(g),m=n.mul(p,g);return n.add(n.add(m,n.mul(g,c.a)),c.b)}function N(g,p){let m=n.sqr(p),b=C(g);return n.eql(m,b)}if(!N(c.Gx,c.Gy))throw new Error("bad curve params: generator point");let z=n.mul(n.pow(c.a,Jn),Gl),Y=n.mul(n.sqr(c.b),BigInt(27));if(n.is0(n.add(z,Y)))throw new Error("bad curve params: a or b");function W(g,p,m=!1){if(!n.isValid(p)||m&&n.is0(p))throw new RangeError(`bad point coordinate ${g}`);return typeof p=="object"&&p!==null?n.create(p):p}function I(g){if(!(g instanceof K))throw new Error("Weierstrass Point expected")}function M(g){if(!w||!w.basises)throw new Error("no endo");return Vl(g,w.basises,a.ORDER)}function _(g,p,m,b){if(!a.isValid(b))throw new RangeError("invalid scalar: out of range");if(w){let{k1neg:O,k1:S,k2neg:R,k2:j}=M(b),P=new K(n.mul(m.X,w.beta),m.Y,m.Z);g.push(O?m.negate():m,R?P.negate():P),p.push(S,j)}else g.push(m),p.push(b)}let U=new WeakSet,x=class x{constructor(p,m,b){B(this,"X");B(this,"Y");B(this,"Z");this.X=W("x",p),this.Y=W("y",m,!0),this.Z=W("z",b),Object.freeze(this)}static CURVE(){return c}static fromAffine(p){let{x:m,y:b}=p||{};if(!p||!n.isValid(m)||!n.isValid(b))throw new Error("invalid affine point");if(p instanceof x)throw new Error("projective point not allowed");return n.is0(m)&&n.is0(b)?x.ZERO:new x(m,b,n.ONE)}static fromBytes(p){let m=x.fromAffine($(me(p,void 0,"point")));return m.assertValidity(),m}static fromHex(p){return x.fromBytes(Pn(p))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(p=6,m=!0){return Ae(m,"isLazy"),Z.setWindowSize(this,p),m||this.multiply(Jn),this}assertValidity(){let p=this;if(p.is0()){if(d&&n.is0(p.X)&&n.is0(p.Z))return;throw new RangeError("bad point: ZERO")}if(U.has(p))return;let{X:m,Y:b,Z:O}=p,S=n.sqr(O),R=n.mul(n.sqr(b),O),j=n.mul(n.sqr(m),m),P=n.add(n.add(j,E(n.mul(m,S))),n.mul(c.b,n.mul(S,O)));if(!n.eql(R,P))throw new RangeError("bad point: equation left != right");if(!p.isTorsionFree())throw new RangeError("bad point: not in prime-order subgroup");U.add(p)}hasEvenY(){let{y:p}=this.toAffine();if(!n.isOdd)throw new Error("Field doesn't support isOdd");return!n.isOdd(p)}equals(p){I(p);let{X:m,Y:b,Z:O}=this,{X:S,Y:R,Z:j}=p,P=n.eql(n.mul(m,j),n.mul(S,O)),J=n.eql(n.mul(b,j),n.mul(R,O));return P&&J}negate(){return new x(this.X,n.neg(this.Y),this.Z)}double(){let{X:p,Y:m,Z:b}=this;if(H){let F=n.sqr(p),ee=n.sqr(m),Q=n.sqr(b),ne=n.mul(p,m);ne=n.addN(ne,ne);let D=n.mul(p,b);D=n.addN(D,D);let V=n.mul(k,Q);V=n.subN(V,D);let te=n.addN(V,V);return V=n.addN(te,V),te=n.subN(ee,V),V=n.addN(ee,V),V=n.mul(te,V),te=n.mul(te,ne),ne=n.addN(Q,Q),Q=n.addN(Q,ne),D=n.mul(k,D),D=n.subN(D,Q),D=n.subN(D,F),ne=n.addN(D,D),D=n.addN(D,ne),ne=n.addN(F,F),F=n.addN(ne,F),F=n.subN(F,Q),F=n.mul(F,D),V=n.add(V,F),F=n.mul(m,b),F=n.addN(F,F),D=n.mul(F,D),te=n.sub(te,D),D=n.mul(F,ee),D=n.add(D,D),D=n.add(D,D),new x(te,V,D)}let O=n.ZERO,S=n.ZERO,R=n.ZERO,j=n.mul(p,p),P=n.mul(m,m),J=n.mul(b,b),G=n.mul(p,m);return G=n.add(G,G),R=n.mul(p,b),R=n.add(R,R),O=E(R),S=n.mul(le,J),S=n.add(O,S),O=n.sub(P,S),S=n.add(P,S),S=n.mul(O,S),O=n.mul(G,O),R=n.mul(le,R),J=E(J),G=n.sub(j,J),G=E(G),G=n.add(G,R),R=n.add(j,j),j=n.add(R,j),j=n.add(j,J),j=n.mul(j,G),S=n.add(S,j),J=n.mul(m,b),J=n.add(J,J),j=n.mul(J,G),O=n.sub(O,j),R=n.mul(J,P),R=n.add(R,R),R=n.add(R,R),new x(O,S,R)}add(p){I(p);let{X:m,Y:b,Z:O}=this,{X:S,Y:R,Z:j}=p;if(H){let te=n.mul(m,S),se=n.mul(b,R),ce=n.mul(O,j),xe=n.addN(m,b),fe=n.addN(S,R);xe=n.mul(xe,fe),fe=n.addN(te,se),xe=n.subN(xe,fe),fe=n.addN(b,O);let re=n.addN(R,j);fe=n.mul(fe,re),re=n.addN(se,ce),fe=n.subN(fe,re),re=n.addN(m,O);let ie=n.addN(S,j);re=n.mul(re,ie),ie=n.addN(te,ce),ie=n.subN(re,ie);let ge=n.mul(k,ce);return re=n.subN(ie,ge),ge=n.addN(re,re),re=n.addN(re,ge),ge=n.subN(se,re),re=n.addN(se,re),ie=n.mul(k,ie),se=n.addN(ce,ce),ce=n.addN(se,ce),ie=n.subN(ie,ce),ie=n.subN(ie,te),se=n.addN(ie,ie),ie=n.addN(se,ie),se=n.addN(te,te),te=n.addN(se,te),te=n.subN(te,ce),se=n.mul(fe,ie),ce=n.mul(te,ie),ie=n.mul(re,ge),ie=n.add(ie,ce),re=n.mul(xe,re),re=n.sub(re,se),ge=n.mul(fe,ge),se=n.mul(xe,te),ge=n.add(ge,se),new x(re,ie,ge)}let P=n.ZERO,J=n.ZERO,G=n.ZERO,F=n.mul(m,S),ee=n.mul(b,R),Q=n.mul(O,j),ne=n.add(m,b),D=n.add(S,R);ne=n.mul(ne,D),D=n.add(F,ee),ne=n.sub(ne,D),D=n.add(m,O);let V=n.add(S,j);return D=n.mul(D,V),V=n.add(F,Q),D=n.sub(D,V),V=n.add(b,O),P=n.add(R,j),V=n.mul(V,P),P=n.add(ee,Q),V=n.sub(V,P),G=E(D),P=n.mul(le,Q),G=n.add(P,G),P=n.sub(ee,G),G=n.add(ee,G),J=n.mul(P,G),ee=n.add(F,F),ee=n.add(ee,F),Q=E(Q),D=n.mul(le,D),ee=n.add(ee,Q),Q=n.sub(F,Q),Q=E(Q),D=n.add(D,Q),F=n.mul(ee,D),J=n.add(J,F),F=n.mul(V,D),P=n.mul(ne,P),P=n.sub(P,F),F=n.mul(ne,ee),G=n.mul(V,G),G=n.add(G,F),new x(P,J,G)}subtract(p){return I(p),this.add(p.negate())}is0(){return this.equals(x.ZERO)}multiply(p){if(!a.isValidNot0(p))throw new RangeError("invalid scalar: out of range");let{p:m,f:b}=Z.mulSecret(this,p,i,X);return X([m,b])[0]}multiplyUnsafe(p){let m=this,b=p;if(!a.isValid(b))throw new RangeError("invalid scalar: out of range");if(b===Fe||m.is0())return x.ZERO;if(b===wt)return m;if(Z.hasWindowSize(this))return Z.mulUnsafe(m,b,X);let O=[],S=[];return _(O,S,m,b),$n(x,O,S)}mulAddUnsafe(p,m,b){I(m);let O=[],S=[];return _(O,S,this,p),_(O,S,m,b),$n(x,O,S)}toAffine(p){let m=this,b=p;if(b!=null&&!n.isValid(b))throw new RangeError('"invertedZ" expected valid field element');let{X:O,Y:S,Z:R}=m;if(n.eql(R,n.ONE))return{x:O,y:S};let j=m.is0();b==null&&(b=j?n.ONE:n.inv(R));let P=n.mul(O,b),J=n.mul(S,b),G=n.mul(R,b);if(j)return{x:n.ZERO,y:n.ZERO};if(!n.eql(G,n.ONE))throw new Error("invZ was invalid");return{x:P,y:J}}isTorsionFree(){return i===wt?!0:h?h(x,this):Z.mulUnsafe(this,o).is0()}clearCofactor(){return i===wt?this:u?u(x,this):i<a.ORDER?this.multiplyUnsafe(i):Z.mulUnsafe(this,i,X)}isSmallOrder(){return i===wt?this.is0():this.clearCofactor().is0()}toBytes(p=!0){return Ae(p,"isCompressed"),this.assertValidity(),ae(x,this,p)}toHex(p=!0){return oa(this.toBytes(p))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}};B(x,"BASE",new x(c.Gx,c.Gy,n.ONE)),B(x,"ZERO",new x(n.ZERO,n.ONE,n.ZERO)),B(x,"Fp",n),B(x,"Fn",a);let K=x,X=g=>Si(K,g),Z=new Yn(K,T);return Z.bits>=6&&K.BASE.precompute(6),Object.freeze(K.prototype),Object.freeze(K),K}function Ki(t){return Uint8Array.of(t?2:3)}function qi(t,e){return{secretKey:e.BYTES,publicKey:1+t.BYTES,publicKeyUncompressed:1+2*t.BYTES,publicKeyHasPrefix:!0,signature:2*e.BYTES}}function Yl(t,e={}){Mt(t),_e(e,{},{randomBytes:"function"});let{Fn:r}=t,n=he(e,"randomBytes")??Un,a=Object.assign(qi(t.Fp,r),{seed:Math.max(Vn(r.ORDER),16)});function c(f){try{let T=r.fromBytes(f);return r.isValidNot0(T)}catch{return!1}}function i(f,T){let{publicKey:w,publicKeyUncompressed:v}=a;T!==void 0&&Ae(T,"isCompressed");try{let A=f.length;return T===!0&&A!==w||T===!1&&A!==v?!1:!t.fromBytes(f).is0()}catch{return!1}}function o(f){return f=f===void 0?n(a.seed):f,Gn(me(f,a.seed,"seed"),r.ORDER)}function l(f,T=!0){return t.BASE.multiply(r.fromBytes(f)).toBytes(T)}function d(f){let{secretKey:T,publicKey:w,publicKeyUncompressed:v}=a,A=r._lengths;if(!It(f))return;let L=me(f,void 0,"key").length,q=L===w||L===v,ae=L===T||!!A?.includes(L);if(!(q&&ae))return q}function u(f,T,w=!0){if(d(f)===!0)throw new Error("first arg must be private key");if(d(T)===!1)throw new Error("second arg must be public key");let v=r.fromBytes(f),A=t.fromBytes(T);if(A.is0())throw new Error("invalid public key: point at infinity");return A.multiply(v).toBytes(w)}let h={isValidSecretKey:c,isValidPublicKey:i,randomSecretKey:o},s=Di(o,l);return Object.freeze(h),Object.freeze(a),Object.freeze({getPublicKey:l,getSharedSecret:u,keygen:s,Point:t,utils:h,lengths:a})}function Fi(t,e,r={}){Mt(t);let n=e;Ln(n),_e(r,{},{hmac:"function",lowS:"boolean",randomBytes:"function",bits2int:"function",bits2int_modN:"function"});let a=Object.create(null);for(let x of["hmac","lowS","randomBytes","bits2int","bits2int_modN"]){let g=he(r,x);g!==void 0&&(a[x]=g)}let c=a.randomBytes===void 0?Un:a.randomBytes,i=a.hmac===void 0?(x,g)=>an(n,x,g):a.hmac,{Fp:o,Fn:l}=t,{ORDER:d,BITS:u}=l,h=Vn(d),s=ba(c,h),{keygen:f,getPublicKey:T,getSharedSecret:w,utils:v,lengths:A}=Yl(t,a),L={prehash:!0,lowS:typeof a.lowS=="boolean"?a.lowS:!0,format:"compact",extraEntropy:!1},q=d*Pi+wt<o.ORDER;function ae(x){let g=d>>wt;return x>g}function $(x,g){if(!l.isValidNot0(g))throw new Error(`invalid signature ${x}: out of range 1..Point.Fn.ORDER`);return g}function le(){if(!o.isOdd)throw new Error("Field doesn't support isOdd")}function E(x,g,p){return le(),(x===p?0:2)|Number(o.isOdd(g))}function H(){if(q)throw new Error('"recovered" sig type is not supported for cofactor >2 curves')}function k(x,g){ka(g);let p=A.signature,m=g==="compact"?p:g==="recovered"?p+1:void 0;return me(x,m)}class C{constructor(g,p,m){B(this,"r");B(this,"s");B(this,"recovery");if(this.r=$("r",g),this.s=$("s",p),m!=null){if(H(),![0,1,2,3].includes(m))throw new Error("invalid recovery id");this.recovery=m}Object.freeze(this)}static fromBytes(g,p=L.format){k(g,p);let m;if(p==="der"){if(g.length>2*l.BYTES+16)throw new Xn.Err("invalid signature: DER signature too long");let{r:R,s:j}=Xn.toSig(me(g),l.BYTES+1);return new C(R,j)}p==="recovered"&&(m=g[0],p="compact",g=g.subarray(1));let b=A.signature/2,O=g.subarray(0,b),S=g.subarray(b,b*2);return new C(l.fromBytes(O),l.fromBytes(S),m)}static fromHex(g,p){return this.fromBytes(Pn(g),p)}assertRecovery(){let{recovery:g}=this;if(g==null)throw new Error("invalid recovery id: must be present");return g}addRecoveryBit(g){return new C(this.r,this.s,g)}recoverPublicKey(g){let{r:p,s:m}=this,b=this.assertRecovery(),O=b===2||b===3?p+d:p;if(!o.isValid(O))throw new Error("invalid recovery id: sig.r+curve.n != R.x");let S=o.toBytes(O),R=t.fromBytes(Ke(Ki((b&1)===0),S)),j=l.inv(O),P=z(me(g,void 0,"msgHash")),J=l.create(-P*j),G=l.create(m*j),F=t.BASE.mulAddUnsafe(J,R,G);if(F.is0())throw new Error("invalid recovery: point at infinify");return F.assertValidity(),F}hasHighS(){return ae(this.s)}toBytes(g=L.format){if(ka(g),g==="der")return Pn(Xn.hexFromSig(this));let{r:p,s:m}=this,b=l.toBytes(p),O=l.toBytes(m);return g==="recovered"?(H(),Ke(Uint8Array.of(this.assertRecovery()),b,O)):Ke(b,O)}toHex(g){return oa(this.toBytes(g))}}Object.freeze(C.prototype),Object.freeze(C);let N=a.bits2int===void 0?function(g){if(g.length>8192)throw new Error("input is too large");let p=De(g),m=g.length*8-u;return m>0?p>>BigInt(m):p}:a.bits2int,z=a.bits2int_modN===void 0?function(g){return l.create(N(g))}:a.bits2int_modN,Y=nn(u);function W(x){return la("num < 2^"+u,x,Fe,Y),l.toBytes(x)}function I(x,g){return me(x,void 0,"message"),g?me(n(x),void 0,"prehashed message"):x}function M(x,g,p){let{lowS:m,prehash:b,extraEntropy:O,format:S}=wa(p,L);x=I(x,b);let R=z(x),j=l.fromBytes(g);if(!l.isValidNot0(j))throw new Error("invalid private key");let P=[W(j),W(R)];if(O!==!1){let ee=O===!0?c(A.secretKey):O;P.push(me(ee,void 0,"extraEntropy"))}let J=Ke(...P),G=R;function F(ee){let Q=N(ee);if(!l.isValidNot0(Q))return;let ne=t.BASE.multiply(Q).toAffine(),D=l.create(ne.x);if(D===Fe)return;let V;if(s!==void 0){let ce=De(Gn(s(h),d)),xe=l.inv(l.mul(ce,Q)),fe=l.mul(ce,G),re=l.mul(ce,j);V=l.create(xe*l.create(fe+re*D))}else{let ce=Ai(Q,d);V=l.create(ce*l.create(G+D*j))}if(V===Fe)return;let te=E(ne.x,ne.y,D),se=V;return m&&ae(V)&&(se=l.neg(V),te^=1),new C(D,se,q?void 0:te)}return{seed:J,k2sig:F,format:S}}function _(x,g,p={}){let{seed:m,k2sig:b,format:O}=M(x,g,p);return yi(n.outputLen,l.BYTES,i)(m,b).toBytes(O)}let U;function K(){if(U!==void 0)return U;let x=[],g=[[t.BASE,!0],[t.BASE,!1],[t.ZERO,!0]];for(let[p,m]of g)try{let b=p.toBytes(m).length;x.includes(b)||x.push(b)}catch{}return U=x}function X(x,g,p,m={}){let{lowS:b,prehash:O,format:S}=wa(m,L);p=me(p,void 0,"publicKey");let R=K();if(!R.includes(p.length))throw new RangeError(`"publicKey" expected Uint8Array of length ${R.join(" or ")}, got length=${p.length}`);if(g=I(g,O),!It(x)){let j=x instanceof C?", use sig.toBytes()":"";throw new TypeError("verify expects Uint8Array signature"+j)}k(x,S);try{let j=C.fromBytes(x,S),P=t.fromBytes(p);if(P.is0()||b&&j.hasHighS())return!1;let{r:J,s:G}=j,F=z(g),ee=l.inv(G),Q=l.create(F*ee),ne=l.create(J*ee),D=t.BASE.mulAddUnsafe(Q,P,ne);if(D.is0())return!1;let V=D.toAffine();return!(l.create(V.x)!==J||S==="recovered"&&j.recovery!==E(V.x,V.y,J))}catch{return!1}}function Z(x,g,p={}){let{prehash:m}=wa(p,L);return g=I(g,m),C.fromBytes(x,"recovered").recoverPublicKey(g).toBytes()}return Object.freeze({keygen:f,getPublicKey:T,getSharedSecret:w,utils:v,lengths:A,Point:t,sign:_,verify:X,recoverPublicKey:Z,Signature:C,hash:n})}var va={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},$l={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]};var Vi=BigInt(2);function Zl(t){let e=va.p,r=BigInt(3),n=BigInt(6),a=BigInt(11),c=BigInt(22),i=BigInt(23),o=BigInt(44),l=BigInt(88),d=t*t*t%e,u=d*d*t%e,h=Le(u,r,e)*u%e,s=Le(h,r,e)*u%e,f=Le(s,Vi,e)*d%e,T=Le(f,a,e)*f%e,w=Le(T,c,e)*T%e,v=Le(w,o,e)*w%e,A=Le(v,l,e)*v%e,L=Le(A,o,e)*w%e,q=Le(L,r,e)*u%e,ae=Le(q,i,e)*T%e,$=Le(ae,n,e)*d%e,le=Le($,Vi,e);if(!xa.eql(xa.sqr(le),t))throw new Error("Cannot find square root");return le}var xa=Lt(va.p,{sqrt:Zl}),Xl=Ui(va,{Fp:xa,endo:$l}),St=Fi(Xl,Wt);var Ea=new Int32Array(new ArrayBuffer(64)),Gi=new Int32Array(32),Yi=new Int32Array(new ArrayBuffer(20)),$i=Int32Array.from([1732584193,4023233417,2562383102,271733878,3285377520]);function Jl(t,e,r){t[e]=r,t[e+1]=r>>>8,t[e+2]=r>>>16,t[e+3]=r>>>24}function Ta(t,e){let r=t[0],n=r,a=t[1],c=a,i=t[2],o=i,l=t[3],d=l,u=t[4],h=u,s,f;s=(r+e[0]|0)+(a^(i^l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[5]|0)+(c^(o|~d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[1]|0)+(a^(i^l))|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[14]|0)+(c^(o|~d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[2]|0)+(a^(i^l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[7]|0)+(c^(o|~d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[3]|0)+(a^(i^l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[0]|0)+(c^(o|~d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[4]|0)+(a^(i^l))|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[9]|0)+(c^(o|~d))|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[5]|0)+(a^(i^l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[2]|0)+(c^(o|~d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[6]|0)+(a^(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[11]|0)+(c^(o|~d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[7]|0)+(a^(i^l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[4]|0)+(c^(o|~d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[8]|0)+(a^(i^l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[13]|0)+(c^(o|~d))|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[9]|0)+(a^(i^l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[6]|0)+(c^(o|~d))|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[10]|0)+(a^(i^l))|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[15]|0)+(c^(o|~d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[11]|0)+(a^(i^l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[8]|0)+(c^(o|~d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[12]|0)+(a^(i^l))|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[1]|0)+(c^(o|~d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[13]|0)+(a^(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[10]|0)+(c^(o|~d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[14]|0)+(a^(i^l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[3]|0)+(c^(o|~d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[15]|0)+(a^(i^l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[12]|0)+(c^(o|~d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[7]|0)+(l^a&(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[6]|0)+(c&d|o&~d)|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[4]|0)+(l^a&(i^l))|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[11]|0)+(c&d|o&~d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[13]|0)+(l^a&(i^l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[3]|0)+(c&d|o&~d)|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[1]|0)+(l^a&(i^l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[7]|0)+(c&d|o&~d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[10]|0)+(l^a&(i^l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[0]|0)+(c&d|o&~d)|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[6]|0)+(l^a&(i^l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[13]|0)+(c&d|o&~d)|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[15]|0)+(l^a&(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[5]|0)+(c&d|o&~d)|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[3]|0)+(l^a&(i^l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[10]|0)+(c&d|o&~d)|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[12]|0)+(l^a&(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[14]|0)+(c&d|o&~d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[0]|0)+(l^a&(i^l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[15]|0)+(c&d|o&~d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[9]|0)+(l^a&(i^l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[8]|0)+(c&d|o&~d)|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[5]|0)+(l^a&(i^l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[12]|0)+(c&d|o&~d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[2]|0)+(l^a&(i^l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[4]|0)+(c&d|o&~d)|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[14]|0)+(l^a&(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[9]|0)+(c&d|o&~d)|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[11]|0)+(l^a&(i^l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[1]|0)+(c&d|o&~d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[8]|0)+(l^a&(i^l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[2]|0)+(c&d|o&~d)|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[3]|0)+((a|~i)^l)|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[15]|0)+((c|~o)^d)|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[10]|0)+((a|~i)^l)|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[5]|0)+((c|~o)^d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[14]|0)+((a|~i)^l)|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[1]|0)+((c|~o)^d)|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[4]|0)+((a|~i)^l)|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[3]|0)+((c|~o)^d)|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[9]|0)+((a|~i)^l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[7]|0)+((c|~o)^d)|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[15]|0)+((a|~i)^l)|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[14]|0)+((c|~o)^d)|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[8]|0)+((a|~i)^l)|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[6]|0)+((c|~o)^d)|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[1]|0)+((a|~i)^l)|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[9]|0)+((c|~o)^d)|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[2]|0)+((a|~i)^l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[11]|0)+((c|~o)^d)|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[7]|0)+((a|~i)^l)|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[8]|0)+((c|~o)^d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[0]|0)+((a|~i)^l)|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[12]|0)+((c|~o)^d)|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[6]|0)+((a|~i)^l)|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[2]|0)+((c|~o)^d)|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[13]|0)+((a|~i)^l)|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[10]|0)+((c|~o)^d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[11]|0)+((a|~i)^l)|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[0]|0)+((c|~o)^d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[5]|0)+((a|~i)^l)|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[4]|0)+((c|~o)^d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[12]|0)+((a|~i)^l)|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[13]|0)+((c|~o)^d)|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[1]|0)+(a&l|i&~l)|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[8]|0)+(d^c&(o^d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[9]|0)+(a&l|i&~l)|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[6]|0)+(d^c&(o^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[11]|0)+(a&l|i&~l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[4]|0)+(d^c&(o^d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[10]|0)+(a&l|i&~l)|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[1]|0)+(d^c&(o^d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[0]|0)+(a&l|i&~l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[3]|0)+(d^c&(o^d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[8]|0)+(a&l|i&~l)|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[11]|0)+(d^c&(o^d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[12]|0)+(a&l|i&~l)|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[15]|0)+(d^c&(o^d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[4]|0)+(a&l|i&~l)|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[0]|0)+(d^c&(o^d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[13]|0)+(a&l|i&~l)|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[5]|0)+(d^c&(o^d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[3]|0)+(a&l|i&~l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[12]|0)+(d^c&(o^d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[7]|0)+(a&l|i&~l)|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[2]|0)+(d^c&(o^d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[15]|0)+(a&l|i&~l)|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[13]|0)+(d^c&(o^d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[14]|0)+(a&l|i&~l)|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[9]|0)+(d^c&(o^d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[5]|0)+(a&l|i&~l)|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[7]|0)+(d^c&(o^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[6]|0)+(a&l|i&~l)|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[10]|0)+(d^c&(o^d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[2]|0)+(a&l|i&~l)|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[14]|0)+(d^c&(o^d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[4]|0)+(a^(i|~l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[12]|0)+(c^(o^d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[0]|0)+(a^(i|~l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[15]|0)+(c^(o^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[5]|0)+(a^(i|~l))|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[10]|0)+(c^(o^d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[9]|0)+(a^(i|~l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[4]|0)+(c^(o^d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[7]|0)+(a^(i|~l))|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[1]|0)+(c^(o^d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[12]|0)+(a^(i|~l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[5]|0)+(c^(o^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[2]|0)+(a^(i|~l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[8]|0)+(c^(o^d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[10]|0)+(a^(i|~l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[7]|0)+(c^(o^d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[14]|0)+(a^(i|~l))|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[6]|0)+(c^(o^d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[1]|0)+(a^(i|~l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[2]|0)+(c^(o^d))|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[3]|0)+(a^(i|~l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[13]|0)+(c^(o^d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[8]|0)+(a^(i|~l))|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[14]|0)+(c^(o^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[11]|0)+(a^(i|~l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[0]|0)+(c^(o^d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[6]|0)+(a^(i|~l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[3]|0)+(c^(o^d))|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[15]|0)+(a^(i|~l))|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[9]|0)+(c^(o^d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[13]|0)+(a^(i|~l))|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[11]|0)+(c^(o^d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,f=(t[1]+i|0)+d|0,t[1]=(t[2]+l|0)+h|0,t[2]=(t[3]+u|0)+n|0,t[3]=(t[4]+r|0)+c|0,t[4]=(t[0]+a|0)+o|0,t[0]=f}function Ql(t,e,r,n){let a=0;for(;a+4<=e;a+=4)r[a>>>2]=t[a]|t[a+1]<<8|t[a+2]<<16|t[a+3]<<24;let c=0,i=0;for(;a<e;a++,i+=8)c|=t[a]<<i;r[a>>>2]=c|128<<i;let o=e>55;if(r[o?30:14]=e*8,n.set($i),Ta(n,r),o){for(let d=0;d<16;d++)r[d]=r[d+16];Ta(n,r)}let l=new Uint8Array(20);for(let d=0;d<5;d++)Jl(l,4*d,n[d]);return l}function Wl(t,e){try{return Ql(t,e,Gi,Yi)}finally{let r=e>55?32:16;for(let n=0;n<r;n++)Gi[n]=0;for(let n=0;n<5;n++)Yi[n]=0}}var Ca=class extends bt{constructor(){super(64,20,8,!0);B(this,"S",$i.slice())}get(){return this.S}_cloneInto(r){return(r||(r=new this.constructor)).S.set(this.S),this._cloneIntoMeta(r)}process(r,n){for(let a=0;a<16;a++,n+=4)Ea[a]=r.getInt32(n,!0);Ta(this.S,Ea)}roundClean(){for(let r=0;r<16;r++)Ea[r]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let r=0;r<5;r++)this.S[r]=0}},ed=Qt(()=>new Ca);function td(t){return Jt(t,119,Wl)}var Zi=td(ed);var nd=t=>Object.freeze(t());function rd(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in t&&t.BYTES_PER_ELEMENT===1}function on(t){if(!rd(t))throw new TypeError("Uint8Array expected")}function Qi(t){if(typeof t!="function")throw new TypeError("function expected");return!0}function Wi(t,e){if(typeof e!="string")throw new TypeError(`${t}: string expected`);return!0}function ad(t,e="number"){if(typeof t!="number")throw new TypeError(`${e}: expected number, got ${typeof t}`);if(!Number.isSafeInteger(t))throw new RangeError(`${e}: expected safe integer, got ${t}`)}function od(...t){let e=c=>c,r=(c,i)=>o=>c(i(o)),n=t.map(c=>c.encode).reduceRight(r,e),a=t.map(c=>c.decode).reduce(r,e);return{encode:n,decode:a}}function id(...t){return od(...t)}var Xi=(()=>{try{let t=new TextDecoder;return t.decode(Uint8Array.of(65,48,43,127))==="A0+"?t:void 0}catch{return}})(),Ba=8192;function sd(t){let e=t.length;if(Xi!==void 0&&e>=12)return Xi.decode(t);if(e<=Ba)return String.fromCharCode.apply(null,t);let r="";for(let n=0;n<e;n+=Ba)r+=String.fromCharCode.apply(null,t.subarray(n,n+Ba));return r}function cd(t,e){let r=t.length;if(r>128)throw new Error("alphabet: max 128 letters");let n=new Uint8Array(r),a=new Int8Array(128).fill(-1);for(let c=0;c<r;c++){let i=t.charCodeAt(c);if(t.codePointAt(c)!==i||i>127)throw new Error("alphabet: single-char ASCII letters only");n[c]=i,a[i]=c}if(e!==void 0)for(let c of Object.keys(e)){let i=c.charCodeAt(0),o=a[e[c].charCodeAt(0)];if(c.length!==1||i>127||o===void 0||o===-1)throw new Error(`alphabet: invalid alias ${c}`);a[i]=o}return{encode:c=>{let i=new Uint8Array(c.length);for(let o=0;o<c.length;o++){let l=c[o],d=n[l];if(d===void 0)throw new Error(`alphabet.encode: invalid digit ${l}`);i[o]=d}return sd(i)},decode:c=>{Wi("decode",c);let i=c.length,o=new Uint8Array(i);for(let l=0;l<i;l++){let d=c.charCodeAt(l),u=d<128?a[d]:-1;if(u===-1)throw new Error(`Unknown letter "${c[l]}". Allowed: ${t}`);o[l]=u}return o}}}function ld(t,e){if(ad(t),t<=0)throw new RangeError(`checksum length must be positive: ${t}`);Qi(e);let r=e;return{encode(n){on(n);let a=r(n).slice(0,t),c=new Uint8Array(n.length+t);return c.set(n),c.set(a,n.length),c},decode(n){on(n);let a=n.slice(0,-t),c=n.slice(-t),i=r(a).slice(0,t);for(let o=0;o<t;o++)if(i[o]!==c[o])throw new Error("Invalid checksum");return a}}}var dd=656356768;var Ji=65536,ud=2048,fd=4096,hd=(t,e)=>({encode:r=>{on(r);let n=r.length;if(n===0)return new Uint8Array(0);if(n>=Ji)throw new Error("invalid length");let a=0;for(;a<n-1&&r[a]===0;)a++;let c=Math.ceil(n/2),i=new Uint16Array(c),o=n&1;o&&(i[0]=r[0]);for(let T=o,w=o;T<n;T+=2,w++)i[w]=r[T]<<8|r[T+1];let l=[],d=0;for(;d<c;){let T=0;for(let w=d;w<c;w++){let v=T*65536+i[w],A=Math.floor(v/e);T=v-A*e,i[w]=A,A===0&&w===d&&d++}l.push(T)}let u=l.length-1,h=u*5;for(let T=l[u];h++,!(T<t);T=Math.floor(T/t));let s=new Uint8Array(a+h),f=s.length-1;for(let T=0;T<u;T++){let w=l[T];for(let v=0;v<5;v++)s[f--]=w%t,w=Math.floor(w/t)}for(let T=l[u];f>=a;T=Math.floor(T/t))s[f--]=T%t;return s},decode:r=>{on(r);let n=r.length;if(n===0)return new Uint8Array(0);if(n>=Ji)throw new Error("invalid length");let a=0;for(;a<n-1&&r[a]===0;)a++;let c=new Uint16Array(Math.ceil(n*6/16)+1),i=0,o=0,l=n%5||5;for(;o<n;){let s=0,f=1;for(let w=o+l;o<w;o++){let v=r[o];if(v>=t)throw new Error(`invalid integer: ${v}`);s=s*t+v,f*=t}l=5;let T=s;for(let w=0;w<i;w++){let v=c[w]*f+T;T=Math.floor(v/65536),c[w]=v-T*65536}for(;T>0;T=Math.floor(T/65536))c[i++]=T%65536}let d=i===0?1:i*2-(c[i-1]<256?1:0),u=new Uint8Array(a+d),h=u.length-1;for(let s=0;s<i;s++){let f=c[s];u[h--]=f&255,h>=a&&(u[h--]=f>>8)}return u}}),pd=(t,e)=>{let r=cd(e);return{encode(n){if(on(n),n.length>ud)throw new Error("invalid length");return r.encode(t.encode(n))},decode(n){if(Wi("baseN.decode",n),n.length>fd)throw new Error("invalid length");return t.decode(r.decode(n))}}},gd=hd(58,dd);var md=t=>pd(gd,t),bd=nd(()=>md("123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"));var Qn=t=>{Qi(t);let e=t;return id(ld(4,r=>e(e(r))),bd)};var sn=St.Point,Rt=sn.Fn,Aa=Qn(Wt),yd=Uint8Array.from("Bitcoin seed".split(""),t=>t.charCodeAt(0)),Oa={private:76066276,public:76067358},Wn=2147483648,Ia=255,wd=t=>Zi(Wt(t)),kd=t=>gt(t).getUint32(0,!1),nt=(t,e="number")=>{if(typeof t!="number")throw new TypeError(`"${e}" expected number, got type=${typeof t}`);if(!Number.isSafeInteger(t)||t<0||t>2**32-1)throw new RangeError(`"${e}" expected integer in range 0..2**32-1, got ${t}`);let r=new Uint8Array(4);return gt(r).setUint32(0,t,!1),r},Na=(t,e="versions")=>{if(!(typeof t=="object"&&t!==null))throw new Error("versions must be an object");return nt(t.private,`${e}.private`),nt(t.public,`${e}.public`),t},er=class t{constructor(e){B(this,"versions");B(this,"depth",0);B(this,"index",0);B(this,"parentFingerprint",0);B(this,"_chainCode",null);B(this,"_privateKey");B(this,"_publicKey");B(this,"_pubHash");if(!e||typeof e!="object")throw new Error("HDKey.constructor must not be called directly");let r=e.depth??0,n=e.index??0,a=e.parentFingerprint??0;if(!Number.isSafeInteger(r)||r<0||r>Ia)throw new RangeError("HDKey: depth must be an integer in range 0..255");if(nt(n,"index"),nt(a,"parentFingerprint"),r===0&&(n!==0||a!==0))throw new Error("HDKey: zero depth with non-zero index/parent fingerprint");if(this.versions=e.versions?Na(e.versions):Oa,this.depth=r,e.chainCode&&ke(e.chainCode,32),this._chainCode=e.chainCode?Uint8Array.from(e.chainCode):null,this.index=n,this.parentFingerprint=a,e.publicKey&&e.privateKey)throw new Error("HDKey: publicKey and privateKey at same time.");if(e.privateKey){if(!St.utils.isValidSecretKey(e.privateKey))throw new Error("Invalid private key");this._privateKey=Uint8Array.from(e.privateKey),this._publicKey=St.getPublicKey(this._privateKey,!0)}else if(e.publicKey)this._publicKey=sn.fromBytes(e.publicKey).toBytes(!0);else throw new Error("HDKey: no public or private key provided");this._pubHash=wd(this._publicKey)}get fingerprint(){if(!this._pubHash)throw new Error("No publicKey set!");return kd(this._pubHash)}get identifier(){return this._pubHash?Uint8Array.from(this._pubHash):void 0}get pubKeyHash(){return this._pubHash?Uint8Array.from(this._pubHash):void 0}get privateKey(){return this._privateKey?Uint8Array.from(this._privateKey):null}get publicKey(){return this._publicKey?Uint8Array.from(this._publicKey):null}get chainCode(){return this._chainCode?Uint8Array.from(this._chainCode):null}get privateExtendedKey(){let e=this._privateKey;if(!e)throw new Error("No private key");return Aa.encode(this.serialize(this.versions.private,mt(Uint8Array.of(0),e)))}get publicExtendedKey(){if(!this._publicKey)throw new Error("No public key");return Aa.encode(this.serialize(this.versions.public,this._publicKey))}static fromMasterSeed(e,r=Oa){if(ke(e),r=Na(r),8*e.length<128||8*e.length>512)throw new RangeError("HDKey: seed length must be between 128 and 512 bits; 256 bits is advised, got "+e.length);let n=an(aa,yd,e),a=n.slice(0,32),c=n.slice(32);return new t({versions:r,chainCode:c,privateKey:a})}static fromExtendedKey(e,r=Oa){r=Na(r);let n=Aa.decode(e);if(n.length!==78)throw new Error(`HDKey: invalid extended key length: expected 78 bytes, got ${n.length}`);let a=gt(n),c=a.getUint32(0,!1),i={versions:r,depth:n[4],parentFingerprint:a.getUint32(5,!1),index:a.getUint32(9,!1),chainCode:n.slice(13,45)},o=n.slice(45),l=o[0]===0;if(c!==r[l?"private":"public"])throw new Error("Version mismatch");return l?new t({...i,privateKey:o.slice(1)}):new t({...i,publicKey:o})}static fromJSON(e){return t.fromExtendedKey("xpriv"in e?e.xpriv:e.xpub)}derive(e){if(!/^[mM]'?/.test(e))throw new Error('Path must start with "m" or "M"');if(/^[mM]'?$/.test(e))return this;let r=e.replace(/^[mM]'?\//,"").split("/");if(r.length>Ia-this.depth)throw new Error("HDKey: path exceeds the serializable depth 255");let n=this;for(let a of r){let c=/^(\d+)('?)$/.exec(a),i=c&&c[1];if(!c||c.length!==3||typeof i!="string")throw new Error("invalid child index: "+a);let o=+i;if(!Number.isSafeInteger(o)||o>=Wn)throw new Error("Invalid index");c[2]==="'"&&(o+=Wn),n=n.deriveChild(o)}return n}deriveChild(e){return this._deriveChild(e)}_deriveChild(e,r){if(!this._publicKey||!this._chainCode)throw new Error("No publicKey or chainCode set");let n=nt(e,"index");if(e>=Wn){let u=this._privateKey;if(!u)throw new Error("Could not derive hardened child key");n=mt(Uint8Array.of(0),u,n)}else n=mt(this._publicKey,n);let a=r||an(aa,this._chainCode,n);ke(a,64);let c=a.slice(0,32),i=a.slice(32),o={versions:this.versions,chainCode:i,depth:this.depth+1,parentFingerprint:this.fingerprint,index:e};if(o.depth>Ia)throw new Error("HDKey: depth exceeds the serializable value 255");let l=()=>{let u=this._privateKey?4294967295:Wn-1;if(e>=u)throw new Error(`HDKey: cannot retry child derivation at index ${e}`);return this.deriveChild(e+1)},d=Rt.fromBytes(c,!0);if(!Rt.isValid(d))return l();if(this._privateKey){let u=Rt.create(Rt.fromBytes(this._privateKey)+d);if(!Rt.isValidNot0(u))return l();o.privateKey=Rt.toBytes(u)}else{let u=sn.fromBytes(this._publicKey),h=d===0n?u:u.add(sn.BASE.multiply(d));if(h.equals(sn.ZERO))return l();o.publicKey=h.toBytes(!0)}return new t(o)}sign(e){if(!this._privateKey)throw new Error("No privateKey set!");return ke(e,32),St.sign(e,this._privateKey,{prehash:!1})}verify(e,r){if(ke(e,32),ke(r,64),!this._publicKey)throw new Error("No publicKey set!");return St.verify(r,e,this._publicKey,{prehash:!1})}wipePrivateData(){return this._privateKey&&(this._privateKey.fill(0),this._privateKey=void 0),this}toJSON(){return this.toPrivateJSON()}toPrivateJSON(){return{xpriv:this.privateExtendedKey,xpub:this.publicExtendedKey}}serialize(e,r){if(!this._chainCode)throw new Error("No chainCode set");return ke(r,33),mt(nt(e,"version"),new Uint8Array([this.depth]),nt(this.parentFingerprint,"parentFingerprint"),nt(this.index,"index"),this._chainCode,r)}};var xd=t=>t/2**32|0,vd=t=>t>>>0;function es(t,e,r,n){let a=xd(r),c=vd(r);t.setUint32(e,n?c:a,n),t.setUint32(e+4,n?a:c,n)}function tr(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in t&&t.BYTES_PER_ELEMENT===1}var cn=t=>t?`"${t}" `:"";function Oe(t,e=""){if(typeof t!="number")throw new TypeError(cn(e)+"expected number, got "+typeof t);if(!Number.isSafeInteger(t)||t<0)throw new RangeError(cn(e)+"expected integer >= 0, got "+t);return t}function nr(t,e="outputLen"){if(Oe(t,e),t>=2**29)throw new RangeError(cn(e)+"expected fewer than 2^29 bytes");return t}function ns(t,e=""){if(typeof t!="boolean")throw new TypeError(cn(e)+"expected boolean, got type="+typeof t);return t}function ze(t,e,r=""){if(tr(t)&&(e===void 0||t.length===e))return t;e!==void 0&&Oe(e,"length");let n=tr(t),a=e!==void 0?` of length ${e}`:"",c=n?`length=${t.length}`:`type=${typeof t}`,i=cn(r)+"expected Uint8Array"+a+", got "+c;throw n?new RangeError(i):new TypeError(i)}function rr(t){if(typeof t!="function"||typeof t.create!="function")throw new TypeError("expected hash wrapped by utils.createHasher");if(Object.prototype.hasOwnProperty.call(t,"tupleMode")&&t.tupleMode)throw new TypeError("expected a byte-stream hash");if(Oe(t.outputLen),Oe(t.blockLen),t.outputLen<1||t.blockLen<1)throw new Error("hash blockLen / outputLen must be >= 1")}function kt(t,e=!0){if(e!==!0&&e!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof e);if(t.destroyed)throw new Error("hash was destroyed");if(e&&t.finished)throw new Error("digest() was already called")}function ar(t,e){ze(t,void 0,"output");let r=e.outputLen;if(!(t.length>=r))throw new RangeError('"output" expected length >= '+r)}function ln(...t){for(let e=0;e<t.length;e++)t[e].fill(0)}function Ha(t){return new DataView(t.buffer,t.byteOffset,t.byteLength)}var rs=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",Ed=Array.from({length:256},(t,e)=>e.toString(16).padStart(2,"0"));function or(t){if(ze(t),rs)return t.toHex();let e=[],r="";for(let n of t)e.push(Ed[n]),e.length===4096&&(r+=e.join(""),e.length=0);return r+e.join("")}function ts(t){return t>=48&&t<=57?t-48:t>=65&&t<=70?t-55:t>=97&&t<=102?t-87:void 0}function La(t){if(typeof t!="string")throw new TypeError("hex string expected, got "+typeof t);if(rs)try{return Uint8Array.fromHex(t)}catch(a){throw a instanceof SyntaxError?new RangeError(a.message):a}let e=t.length,r=e/2;if(e%2)throw new RangeError("hex string expected, got unpadded hex of length "+e);let n=new Uint8Array(r);for(let a=0,c=0;a<r;a++,c+=2){let i=ts(t.charCodeAt(c)),o=ts(t.charCodeAt(c+1));if(i===void 0||o===void 0){let l=t[c]+t[c+1];throw new RangeError('hex string expected, got non-hex character "'+l+'" at index '+c)}n[a]=i*16+o}return n}function as(...t){let e=0;for(let n=0;n<t.length;n++){let a=t[n];ze(a),e+=a.length}let r=new Uint8Array(e);for(let n=0,a=0;n<t.length;n++){let c=t[n];r.set(c,a),a+=c.length}return r}function os(t,e){try{return nr(t.outputLen),t.update(e).digest()}catch(r){throw t.destroy(),r}}function is(t){let e;try{return e=new Uint8Array(nr(t.outputLen)),t.digestInto(e),e}catch(r){throw e&&ln(e),t.destroy(),r}}function ir(t,e,r,n=!1){let a=Uint8Array.prototype,c=Object.getPrototypeOf,i=ArrayBuffer.isView,o=Object.prototype.hasOwnProperty,l=Object.getOwnPropertyDescriptor(c(a),Symbol.toStringTag).get;return Object.freeze(Object.assign((u,h)=>n&&h!==void 0||!i(u)||c(u)!==a||l.call(u)!=="Uint8Array"||o.call(u,"length")||o.call(u,"buffer")||o.call(u,"byteOffset")||o.call(u,"byteLength")||u.length>e?t(u,h):r(u,u.length),t))}function Td(t,e,r){let n=e(void 0);return t.outputLen=n.outputLen,t.blockLen=n.blockLen,t.canXOF=n.canXOF,t.create=a=>e(a),r&&Object.assign(t,r),Object.freeze(t)}function sr(t,e){return Td((n,a)=>{let c=t(a);try{return c.update(n).digest()}catch(i){throw c.destroy(),i}},t,e)}function ss(t=32){Oe(t,"bytesLength");let e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");if(t>65536)throw new RangeError(`"bytesLength" expected <= 65536, got ${t}`);return e.getRandomValues(new Uint8Array(t))}var cs=t=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,t])});var _t=class{constructor(e,r,n,a){B(this,"blockLen");B(this,"outputLen");B(this,"canXOF",!1);B(this,"padOffset");B(this,"isLE");B(this,"buffer");B(this,"view");B(this,"finished",!1);B(this,"length",0);B(this,"pos",0);B(this,"destroyed",!1);Oe(e,"blockLen"),Oe(r,"outputLen"),Oe(n,"padOffset"),ns(a,"isLE"),this.blockLen=e,this.outputLen=r,this.padOffset=n,this.isLE=a,this.buffer=new Uint8Array(e),this.view=Ha(this.buffer)}update(e){kt(this),ze(e);let{view:r,buffer:n,blockLen:a}=this,c=e.length,i=!1;for(let o=0;o<c;){let l=Math.min(a-this.pos,c-o);if(l===a){if(c-o<2*a&&e.byteLength-o>=a){n.set(c===a?e:e.subarray(o,o+a)),this.process(r,0),n.fill(0),o+=a,i=!0;continue}let d=Ha(e);for(;a<=c-o;o+=a)this.process(d,o);i=!0;continue}n.set(o===0&&l===c?e:e.subarray(o,o+l),this.pos),this.pos+=l,o+=l,this.pos===a&&(this.process(r,0),this.pos=0,i=!0)}return this.length+=e.length,i&&this.roundClean(),this}digestInto(e){kt(this),ar(e,this),this.finished=!0;let{buffer:r,view:n,blockLen:a,isLE:c}=this,{pos:i}=this;r[i++]=128,r.fill(0,i),this.padOffset>a-i&&(this.process(n,0),r.fill(0)),es(n,a-8,this.length*8,c),this.process(n,0),this.roundClean();let o=this.outputLen,l=o/4,d=this.get();if(o%4||l>d.length)throw new Error("invalid outputLen");for(let u=0,h=0;u<l;u++,h+=4){let s=d[u];c?(e[h]=s,e[h+1]=s>>>8,e[h+2]=s>>>16,e[h+3]=s>>>24):(e[h]=s>>>24,e[h+1]=s>>>16,e[h+2]=s>>>8,e[h+3]=s)}}digest(){let{buffer:e,outputLen:r}=this;this.digestInto(e);let n=e.slice(0,r);return this.destroy(),n}_cloneIntoMeta(e){let{buffer:r,length:n,finished:a,destroyed:c,pos:i}=this;return e.destroyed=c,e.finished=a,e.length=n,e.pos=i,i&&e.buffer.set(r),e}clone(){return this._cloneInto()}};function Ma(t,e,r){let n=0;for(let a=2,c=0;c<t.length;a++){let i=2;for(;a%i;)i++;if(i===a){let o=e(a)%1*4294967296|0;t[c++]=o,n=(n<<5)-n+o|0}}if(n!==r)throw new Error("invalid SHA2 constants");return t}var Sa=Ma(new Uint32Array(8),Math.sqrt,-1516613119);var ls=Ma(new Int32Array(64),Math.cbrt,-366505483),cr=new Int32Array(new ArrayBuffer(64)),Ra=!1;function Cd(t,e,r){t[e]=r>>>24,t[e+1]=r>>>16,t[e+2]=r>>>8,t[e+3]=r}var Bd=new Int32Array(8);function ds(t,e){let r=t[0],n=t[1],a=t[2],c=t[3],i=t[4],o=t[5],l=t[6],d=t[7],u=0,h=0;for(let s=0;s<64;s+=2){let f=s&15,T=e[f];if(s>=16){let A=e[f+1&15],L=e[f+14&15];T=(T+((A>>>7|A<<25)^(A>>>18|A<<14)^A>>>3)|0)+(e[f+9&15]+((L>>>17|L<<15)^(L>>>19|L<<13)^L>>>10)|0)|0,e[f]=T}u=((d+ls[s]|0)+T|0)+(l^i&(o^l))|0,u=u+((i>>>6|i<<26)^(i>>>11|i<<21)^(i>>>25|i<<7))|0,h=((r>>>2|r<<30)^(r>>>13|r<<19)^(r>>>22|r<<10))+(r&n^a&(r^n))|0,d=l,l=o,o=i,i=c+u|0,c=a,a=n,n=r,r=u+h|0;let w=s+1&15,v=e[w];if(s>=16){let A=e[w+1&15],L=e[w+14&15];v=(v+((A>>>7|A<<25)^(A>>>18|A<<14)^A>>>3)|0)+(e[w+9&15]+((L>>>17|L<<15)^(L>>>19|L<<13)^L>>>10)|0)|0,e[w]=v}u=((d+ls[s+1]|0)+v|0)+(l^i&(o^l))|0,u=u+((i>>>6|i<<26)^(i>>>11|i<<21)^(i>>>25|i<<7))|0,h=((r>>>2|r<<30)^(r>>>13|r<<19)^(r>>>22|r<<10))+(r&n^a&(r^n))|0,d=l,l=o,o=i,i=c+u|0,c=a,a=n,n=r,r=u+h|0}t[0]=r+t[0]|0,t[1]=n+t[1]|0,t[2]=a+t[2]|0,t[3]=c+t[3]|0,t[4]=i+t[4]|0,t[5]=o+t[5]|0,t[6]=l+t[6]|0,t[7]=d+t[7]|0}function Ad(t,e,r,n,a,c){c.set(r);for(let o=0;;o+=64){let l=Math.min(64,Math.max(0,e-o)),d=0;for(;d+4<=l;d+=4){let f=o+d;a[d>>>2]=t[f]<<24|t[f+1]<<16|t[f+2]<<8|t[f+3]}for(let f=d>>>2;f<16;f++)a[f]=0;let u=0,h=24;for(;d<l;d++,h-=8)u|=t[o+d]<<h;e>=o&&l<64&&(a[d>>>2]=u|128<<h);let s=e-o<56;if(s&&(a[15]=e*8),ds(c,a),s)break}let i=new Uint8Array(n);for(let o=0;o<n;o+=4)Cd(i,o,c[o>>>2]);return i}function Od(t,e,r,n){let a=!Ra,c=a?cr:new Int32Array(16),i=a?Bd:new Int32Array(8);a&&(Ra=!0);try{return Ad(t,e,r,n,c,i)}finally{for(let o=0;o<16;o++)c[o]=0;for(let o=0;o<8;o++)i[o]=0;a&&(Ra=!1)}}function Id(t,e){let r=t.outputLen;return ir(t,119,(n,a)=>Od(n,a,e,r))}var _a=class extends _t{constructor(r,n){super(64,r,8,!1);B(this,"S");let a=new Int32Array(8);a.set(n),this.S=a}get(){return this.S}_cloneInto(r){return(r||(r=new this.constructor)).S.set(this.S),this._cloneIntoMeta(r)}process(r,n){for(let a=0;a<16;a++,n+=4)cr[a]=r.getInt32(n,!1);ds(this.S,cr)}roundClean(){for(let r=0;r<16;r++)cr[r]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let r=0;r<8;r++)this.S[r]=0}},ja=class extends _a{constructor(){super(32,Sa)}};var rt=Id(sr(()=>new ja,cs(1)),Sa);function dr(t,e,r=()=>{}){if(!Array.isArray(t))throw new TypeError(`"${e}" expected array, got type=${typeof t}`);for(let n=0;n<t.length;n++)r(t[n],`${e}[${n}]`);return t}var ye=(t,e,r)=>ze(t,e,r),it=Oe;function hs(t,e=""){if(typeof t!="string"){let r=e&&`"${e}" `;throw new TypeError(r+"expected string, got type="+typeof t)}return t}function at(t,e="object"){if(t===null||typeof t!="object"||Array.isArray(t)||ArrayBuffer.isView(t)||Object.prototype.toString.call(t)!=="[object Object]")throw new TypeError(e==="object"?"expected valid options object":`"${e}" expected object, got type=${typeof t}`);return t}var us=(t,e)=>Object.prototype.hasOwnProperty.call(t,e);function pe(t,e){let r=t;if(us(r,e))return t[e];if(e in r){for(let n=Object.getPrototypeOf(r);n!==null;n=Object.getPrototypeOf(n))if(us(n,e)){if(n===Object.prototype)return;throw new TypeError(`param "${String(e)}" is invalid: expected own property`)}}}function xt(t,e){if(typeof t!="function")throw new TypeError(`"${e}" is invalid: expected function, got ${typeof t}`);return t}var Da=or,Ve=(...t)=>as(...t),ur=t=>La(t),jt=tr,fr=t=>ss(t),lr=BigInt(0),fs=BigInt(1),Nd=t=>t?`"${t}" `:"";function Ie(t,e=""){if(typeof t!="boolean")throw new TypeError(Nd(e)+"expected boolean, got type="+typeof t);return t}function hr(t){if(typeof t=="bigint"){if(!ot(t))throw new RangeError("positive bigint expected, got "+t)}else it(t);return t}function dn(t,e=""){if(typeof t!="number"){let r=e&&`"${e}" `;throw new TypeError(r+"expected number, got type="+typeof t)}if(!Number.isSafeInteger(t)){let r=e&&`"${e}" `;throw new RangeError(r+"expected safe integer, got "+t)}}function un(t){let e=hr(t).toString(16);return e.length&1?"0"+e:e}function ps(t){if(typeof t!="string")throw new TypeError("hex string expected, got "+typeof t);return t===""?lr:BigInt("0x"+t)}function Pe(t){return ps(or(t))}function za(t){return ps(or(Hd(ze(t)).reverse()))}function pr(t,e){if(Oe(e),e===0)throw new Error("zero output length is invalid");t=hr(t);let r=e*2,n=t.toString(16);if(n.length>r)throw new RangeError("number is too large");return La(n.padStart(r,"0"))}function Pa(t,e){return pr(t,e).reverse()}function Hd(t){return Uint8Array.from(ye(t))}function ot(t){return typeof t=="bigint"&&lr<=t}function Ua(t,e,r){return ot(t)&&ot(e)&&ot(r)&&e<=t&&t<r}function Ka(t,e,r,n){if(!Ua(e,r,n))throw new RangeError("expected valid "+t+": "+r+" <= n < "+n+", got "+e)}function Dt(t){if(t<lr)throw new Error("expected non-negative bigint, got "+t);return t===lr?0:t.toString(2).length}var fn=t=>(it(t,"n"),(fs<<BigInt(t))-fs);function gs(t,e,r){if(Oe(t,"hashLen"),Oe(e,"qByteLen"),typeof r!="function")throw new TypeError("hmacFn must be a function");let n=v=>new Uint8Array(v),a=Uint8Array.of(),c=Uint8Array.of(0),i=Uint8Array.of(1),o=1e3,l=n(t),d=n(t),u=0,h=()=>{l.fill(1),d.fill(0),u=0},s=(...v)=>r(d,Ve(l,...v)),f=(v=a)=>{d=s(c,v),l=s(),v.length!==0&&(d=s(i,v),l=s())},T=()=>{if(u++>=o)throw new Error("drbg: tried max amount of iterations");let v=0,A=[];for(;v<e;){l=s();let L=l.slice();A.push(L),v+=l.length}return Ve(...A)};return(v,A)=>{h(),f(v);let L;for(;(L=A(T()))===void 0;)f();return h(),L}}function je(t,e={},r={},n="object"){at(t,n),at(e,"fields"),at(r,"optFields");function a(i,o,l){let d=n==="object"?`param "${String(i)}"`:`"${n}.${String(i)}"`,u;if(!l&&o==="function")u=t[i];else try{u=pe(t,i)}catch{throw new TypeError(`${d} is invalid: expected own property`)}if(l&&u===void 0)return;let h=typeof u;if(h!==o||u===null)throw new TypeError(`${d} is invalid: expected ${o}, got ${h}`)}let c=(i,o)=>Object.entries(i).forEach(([l,d])=>a(l,d,o));c(e,!1),c(r,!0)}var we=BigInt(0),ue=BigInt(1),st=BigInt(2),ws=BigInt(3),qa=BigInt(4),ks=BigInt(5),Ld=BigInt(7),xs=BigInt(8),Md=BigInt(9),Sd=BigInt(15),vs=BigInt(16),Rd=BigInt("0x10000000000000000");function Me(t,e){if(e<=we)throw new Error("mod: expected positive modulus, got "+e);let r=t%e;return r>=we?r:e+r}function Es(t,e,r){if(r<=ue)throw new Error("pow: expected modulus > 1, got "+r);if(typeof e!="bigint")throw new TypeError("invalid exponent: expected bigint, got "+typeof e);if(e<we)throw new Error("invalid exponent, negatives unsupported");if(e===we)return ue;if(e===ue)return t;let n=t%r;if(n<we&&(n+=r),e<Rd){let o=ue;for(;e>we;)e&ue&&(o=o*n%r),n=n*n%r,e>>=ue;return o}let a=[];for(;e>we;)a.push(Number(e&Sd)),e>>=qa;let c=new Array(16);c[0]=ue,c[1]=n;for(let o=2;o<16;o++)c[o]=c[o-1]*n%r;let i=c[a[a.length-1]];for(let o=a.length-2;o>=0;o--){i=i*i%r,i=i*i%r,i=i*i%r,i=i*i%r;let l=a[o];l!==0&&(i=i*c[l]%r)}return i}function Se(t,e,r){if(r<=ue)throw new Error("pow2: expected modulus > 1, got "+r);if(e<we)throw new Error("pow2: expected non-negative exponent, got "+e);let n=t;for(;e-- >we;)n*=n,n%=r;return n}function ms(t,e){if(t===we)throw new Error("invert: expected non-zero number");if(e<=ue)throw new Error("invert: expected modulus > 1, got "+e);let r=Me(t,e),n=e,a=we,c=ue;for(;r!==we;){let o=n/r,l=n-r*o,d=a-c*o;n=r,r=l,a=c,c=d}if(n!==ue)throw new Error("invert: does not exist");return Me(a,e)}function Ts(t,e){if(e<=ue)throw new Error("invertCt: expected prime modulus > 1, got "+e);let r=Me(t,e);if(r===we)throw new Error("invertCt: expected non-zero number");let n=Es(r,e-st,e);if(Me(r*n,e)!==ue)throw new Error("invertCt: does not exist");return n}function Fa(t,e,r){let n=t;if(!n.eql(n.sqr(e),r))throw new Error("Cannot find square root")}function Va(t,e){if((t&ue)===we)throw new Error(e+": expected odd modulus, got "+t)}function Cs(t,e){let r=t,n=(r.ORDER+ue)/qa,a=r.pow(e,n);return Fa(r,a,e),a}function _d(t,e){let r=t,n=(r.ORDER-ks)/xs,a=r.mul(e,st),c=r.pow(a,n),i=r.mul(e,c),o=r.mul(r.mul(i,st),c),l=r.mul(i,r.sub(o,r.ONE));return Fa(r,l,e),l}function jd(t){let e=Pt(t),r=Bs(t),n=r(e,e.neg(e.ONE)),a=r(e,n),c=r(e,e.neg(n)),i=(t+Ld)/vs;return((o,l)=>{let d=o,u=d.pow(l,i),h=d.mul(u,n),s=d.mul(u,a),f=d.mul(u,c),T=d.eql(d.sqr(h),l),w=d.eql(d.sqr(s),l);u=d.cmov(u,h,T),h=d.cmov(f,s,w);let v=d.eql(d.sqr(h),l),A=d.cmov(u,h,v);return Fa(d,A,l),A})}function Bs(t){if(t<ws)throw new Error("sqrt is not defined for small field");Va(t,"tonelliShanks");let e=t-ue,r=0;for(;e%st===we;)e/=st,r++;let n=st,a=Pt(t);for(;bs(a,n)===1;)if(n++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(r===1)return Cs;let c=a.pow(n,e),i=(e+ue)/st;return function(l,d){let u=l;if(u.is0(d))return d;if(bs(u,d)!==1)throw new Error("Cannot find square root");let h=r,s=u.mul(u.ONE,c),f=u.pow(d,e),T=u.pow(d,i);for(;!u.eql(f,u.ONE);){if(u.is0(f))throw new Error("Cannot find square root: probably non-prime P");let w=1,v=u.sqr(f);for(;!u.eql(v,u.ONE);)if(w++,v=u.sqr(v),w===h)throw new Error("Cannot find square root");let A=ue<<BigInt(h-w-1),L=u.pow(s,A);h=w,s=u.sqr(L),f=u.mul(f,s),T=u.mul(T,L)}return T}}function Dd(t){return Va(t,"Fp.sqrt"),t%qa===ws?Cs:t%xs===ks?_d:t%vs===Md?jd(t):Bs(t)}var zd=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function zt(t){if(at(t,"field"),typeof t.ORDER!="bigint")throw new TypeError('param "ORDER" is invalid: expected bigint, got '+typeof t.ORDER);dn(t.BYTES,"BYTES"),dn(t.BITS,"BITS");for(let e of zd)xt(t[e],"field."+e);if(t.BYTES<1||t.BITS<1)throw new Error("invalid field: expected BYTES/BITS > 0");if(t.ORDER<=ue)throw new Error("invalid field: expected ORDER > 1, got "+t.ORDER);return t}function Ga(t,e,r=!1){zt(t),dr(e,"nums"),Ie(r,"passZero");let n=t,a=new Array(e.length).fill(r?n.ZERO:void 0),c=e.reduce((o,l,d)=>n.is0(l)?o:(a[d]=o,n.mul(o,l)),n.ONE),i=n.inv(c);return e.reduceRight((o,l,d)=>n.is0(l)?o:(a[d]=n.mul(o,a[d]),n.mul(o,l)),i),a}function bs(t,e){zt(t);let r=t;Va(r.ORDER,"FpLegendre");let n=(r.ORDER-ue)/st,a=r.pow(e,n),c=r.eql(a,r.ONE),i=r.eql(a,r.ZERO),o=r.eql(a,r.neg(r.ONE));if(!c&&!i&&!o)throw new Error("invalid Legendre symbol result");return c?1:i?0:-1}function Pd(t,e){if(e!==void 0&&it(e),t<=we)throw new Error("invalid n length: expected positive n, got "+t);if(e!==void 0&&e<1)throw new Error("invalid n length: expected positive bit length, got "+e);let r=Dt(t);if(e!==void 0&&e<r)throw new Error(`invalid n length: expected nBitLength (${e}) >= bitLen(n) (${r})`);let n=e!==void 0?e:r,a=Math.ceil(n/8);return{nBitLength:n,nByteLength:a}}var ys=new WeakMap,gr=class{constructor(e,r={}){B(this,"ORDER");B(this,"BITS");B(this,"BYTES");B(this,"isLE");B(this,"ZERO",we);B(this,"ONE",ue);B(this,"_lengths");B(this,"_mod");if(e<=ue)throw new Error("invalid field: expected ORDER > 1, got "+e);let n;this.isLE=!1,je(r,{},{BITS:"number",sqrt:"function",isLE:"boolean",allowedLengths:"object",modFromBytes:"boolean"});let a=pe(r,"BITS"),c=pe(r,"sqrt"),i=pe(r,"isLE"),o=pe(r,"allowedLengths"),l=pe(r,"modFromBytes");typeof a=="number"&&(n=a),typeof c=="function"&&Object.defineProperty(this,"sqrt",{value:c,enumerable:!0}),typeof i=="boolean"&&(this.isLE=i),o&&(this._lengths=Object.freeze(o.slice())),typeof l=="boolean"&&(this._mod=l);let{nBitLength:d,nByteLength:u}=Pd(e,n);if(u>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=e,this.BITS=d,this.BYTES=u,Object.freeze(this)}create(e){return Me(e,this.ORDER)}isValid(e){if(typeof e!="bigint")throw new TypeError("invalid field element: expected bigint, got "+typeof e);return we<=e&&e<this.ORDER}is0(e){return e===we}isValidNot0(e){return!this.is0(e)&&this.isValid(e)}isOdd(e){return(e&ue)===ue}neg(e){return Me(-e,this.ORDER)}eql(e,r){return e===r}sqr(e){return Me(e*e,this.ORDER)}add(e,r){return Me(e+r,this.ORDER)}sub(e,r){return Me(e-r,this.ORDER)}mul(e,r){return Me(e*r,this.ORDER)}pow(e,r){return Es(e,r,this.ORDER)}div(e,r){return Me(e*ms(r,this.ORDER),this.ORDER)}sqrN(e){return e*e}addN(e,r){return e+r}subN(e,r){return e-r}mulN(e,r){return e*r}inv(e){return ms(e,this.ORDER)}sqrt(e){let r=ys.get(this);return r||ys.set(this,r=Dd(this.ORDER)),r(this,e)}toBytes(e){return this.isLE?Pa(e,this.BYTES):pr(e,this.BYTES)}fromBytes(e,r=!1){ye(e),Ie(r,"skipValidation");let{_lengths:n,BYTES:a,isLE:c,ORDER:i,_mod:o}=this;if(n){if(e.length<1||!n.includes(e.length)||e.length>a)throw new Error("Field.fromBytes: expected "+n+" bytes, got "+e.length);let d=new Uint8Array(a);d.set(e,c?0:d.length-e.length),e=d}if(e.length!==a)throw new Error("Field.fromBytes: expected "+a+" bytes, got "+e.length);let l=c?za(e):Pe(e);if(o&&(l=Me(l,i)),!r&&!this.isValid(l))throw new Error("invalid field element: outside of range 0..ORDER");return l}invertBatch(e){return Ga(this,e,!0)}cmov(e,r,n){return Ie(n,"condition"),n?r:e}};function Pt(t,e={}){return Object.freeze(gr.prototype),new gr(t,e)}function As(t){if(typeof t!="bigint")throw new Error("field order must be bigint");if(t<=ue)throw new Error("field order must be greater than 1");let e=Dt(t-ue);return Math.ceil(e/8)}function mr(t){let e=As(t);return e+Math.ceil(e/2)}function br(t,e,r=!1){ye(t),Ie(r,"isLE");let n=t.length,a=As(e),c=Math.max(mr(e),16);if(n<c||n>1024)throw new Error("expected "+c+"-1024 bytes of input, got "+n);let i=r?za(t):Pe(t),o=Me(i,e-ue)+ue;return r?Pa(o,a):pr(o,a)}var Za=BigInt(0),hn=BigInt(1),Ud=BigInt(4),Ya=16,Os=128,Kd=5,Is=2**31;function Ut(t){let e=t;if(typeof e!="function")throw new TypeError('"Point" expected constructor, got type='+typeof t);xt(e.fromAffine,"Point.fromAffine"),xt(e.fromBytes,"Point.fromBytes"),xt(e.fromHex,"Point.fromHex"),at(e.BASE,"Point.BASE"),at(e.ZERO,"Point.ZERO"),zt(e.Fp),zt(e.Fn)}function Hs(t,e){Ut(t),Ls(e,t);let r=Ga(t.Fp,e.map(n=>n.Z));return e.map((n,a)=>t.fromAffine(n.toAffine(r[a])))}function qd(t,e,r=1){if(it(t,"windowSize"),t<r||t>e)throw new RangeError("invalid window size, expected ["+r+".."+e+"], got W="+t)}function Fd(t,e){let r=t*(4*e+128);if(r>Is)throw new RangeError("invalid window size: table would need ~"+Math.ceil(r/2**20)+" MiB, max "+Is/2**20+" MiB")}function Xa(t,e){if(t!==void 0){xt(t,"randomBytes");try{let r=t(e);if(!jt(r)||r.length!==e)return}catch{return}return t}}function Ls(t,e){dr(t,"points"),t.forEach((r,n)=>{if(!(r instanceof e))throw new Error("invalid point at index "+n)})}function Vd(t,e,r){if(!Array.isArray(t))throw new Error("array of scalars expected");t.forEach((n,a)=>{if(!(r===void 0?e.isValid(n):ot(n)&&n<r))throw new Error("invalid scalar at index "+a)})}var Ms=new WeakMap;function $a(t){return Ms.get(t)||1}function Gd(t,e){let r=t.double(),n=[t];for(let a=1;a<e;a++)n.push(n[a-1].add(r));return n}function Yd(t,e){let r=2**e,n=r/2,a=BigInt(r-1),c=[];for(;t>Za;){let i=0;t&hn&&(i=Number(t&a),i>=n&&(i-=r),t-=BigInt(i)),c.push(i),t>>=hn}return c}function $d(t,e,r){let n=2**e,a=n/2,c=BigInt(n-1),i=BigInt(e),o=[];for(let l=0;l<r;l++){let d=Number(t&c);t>>=i,d>a&&(d-=n,t+=hn),o.push(d)}if(t!==Za)throw new Error("invalid wnaf");return o}function Zd(t,e,r){let n=0;for(let c of r)n=Math.max(n,c.length);let a=t;for(let c=n-1;c>=0;c--){c!==n-1&&(a=a.double());for(let i=0;i<r.length;i++){let o=r[i][c];if(o){let l=e[i][Math.abs(o)-1>>1];a=a.add(o<0?l.negate():l)}}}return a}var yr=class{constructor(e,r){B(this,"Point");B(this,"BASE");B(this,"ZERO");B(this,"randomBytes");B(this,"wnafPrecomputes",new WeakMap);B(this,"baseCanBeBlinded");B(this,"bits");Ut(e),this.randomBytes=Xa(r,Ya),this.Point=e,this.BASE=e.BASE,this.ZERO=e.ZERO,this.bits=e.Fn.BITS}buildWnafTable(e,r,n){let a=Math.ceil(n/r)+1,c=2**(r-1),i=[],o=e;for(let l=0;l<a;l++){let d=o;for(let u=0;u<c;u++)i.push(d),d=d.add(o);o=i[i.length-1].double()}return{W:r,bits:n,windows:a,comp:i}}wnafCachedCT(e,r){let{W:n,windows:a,comp:c}=e,i=2**(n-1),o=$d(r,n,a),l=this.ZERO,d=this.BASE;for(let u=0;u<a;u++){let h=o[u],s=u*i,f=Math.abs(h)-1,T=c[s];for(let v=1;v<i;v++)T=v===f?c[s+v]:T;let w=T.negate();h===0?d=d.add(c[s]):l=l.add(h<0?w:T)}return{p:l,f:d}}getWnafPrecomputes(e,r,n,a){let c=this.wnafPrecomputes.get(r),i=c?.find(o=>o.W===e&&o.bits===n);return i||(i=this.buildWnafTable(r,e,n),typeof a=="function"&&(i={...i,comp:a(i.comp)}),c||(c=[],this.wnafPrecomputes.set(r,c)),c.push(i)),i}assertPoint(e){if(!(e instanceof this.Point))throw new TypeError('"point" expected Point instance, got type='+typeof e)}validateMulInput(e,r){if(this.assertPoint(e),!Ua(r,hn,this.Point.Fn.ORDER))throw new Error("invalid scalar")}runCT(e,r,n,a){let c=$a(e);return c===1?this.fixedWindowCT(e,r,n):this.wnafCachedCT(this.getWnafPrecomputes(c,e,n,a),r)}mulCT(e,r,n){return this.validateMulInput(e,r),this.runCT(e,r,this.bits,n)}mulCTBlinded(e,r,n){if(this.validateMulInput(e,r),this.randomBytes===void 0)throw new Error("randomBytes is required for scalar blinding");let a=this.Point.Fn.BITS+Os,c=this.randomBytes(Ya);if(!jt(c)||c.length!==Ya)throw new Error("randomBytes returned invalid byte array");c[0]=c[0]&63|128;let i=r+Pe(c)*this.Point.Fn.ORDER;return this.runCT(e,i,a,n)}fixedWindowCT(e,r,n){let a=Kd,c=1<<a,i=fn(a),o=new Array(c);o[0]=this.ZERO;for(let u=1;u<c;u++)o[u]=o[u-1].add(e);let l=Math.ceil(n/a),d=this.ZERO;for(let u=l-1;u>=0;u--){if(u!==l-1)for(let f=0;f<a;f++)d=d.double();let h=Number(r>>BigInt(u*a)&i),s=o[0];for(let f=1;f<c;f++)s=f===h?o[f]:s;d=d.add(s)}return{p:d,f:d}}shouldBlind(e,r){return this.randomBytes===void 0?!1:r===hn?!0:e!==this.BASE?!1:(this.baseCanBeBlinded===void 0&&(this.baseCanBeBlinded=this.mulUnsafe(this.BASE,this.Point.Fn.ORDER).is0()),this.baseCanBeBlinded)}mulSecret(e,r,n,a){return this.shouldBlind(e,n)?this.mulCTBlinded(e,r,a):this.mulCT(e,r,a)}mulUnsafe(e,r,n){if(this.assertPoint(e),!ot(r))throw new Error("invalid scalar");let a=$a(e);if(a===1||r>=this.Point.Fn.ORDER)return wr(this.Point,[e],[r],!0);let c=this.getWnafPrecomputes(a,e,this.bits,n);return this.wnafCachedCT(c,r).p}setWindowSize(e,r){this.assertPoint(e),qd(r,this.bits);let n=Math.ceil((this.bits+Os)/r)+1;Fd(n*2**(r-1),this.Point.Fp.BYTES),Ms.set(e,r),this.wnafPrecomputes.delete(e)}hasWindowSize(e){return $a(e)!==1}};function wr(t,e,r,n=!1){if(Ut(t),Ls(e,t),Ie(n,"allowOversized"),Vd(r,t.Fn,n?t.Fn.ORDER**Ud:void 0),e.length!==r.length)throw new Error("arrays of points and scalars must have equal length");let a=e.map(i=>Gd(i,4)),c=r.map(i=>Yd(i,4));return Zd(t.ZERO,a,c)}function Ns(t,e,r){if(e){if(e.ORDER!==t)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return zt(e),e}else return Pt(t,{isLE:r})}function Ss(t,e,r={},n){if(t!=="weierstrass"&&t!=="edwards")throw new Error('expected curve type "weierstrass" or "edwards"');if(n===void 0&&(n=t==="edwards"),!e||typeof e!="object")throw new Error(`expected valid ${t} CURVE object`);je(r);let a=t==="weierstrass"?"b":"d",c={};for(let l of["p","n","h","Gx","Gy","a",a]){let d=pe(e,l);d!==void 0&&(c[l]=d)}for(let l of["p","n","h"]){let d=c[l];if(!(ot(d)&&d!==Za))throw new Error(`CURVE.${l} must be positive bigint`)}let i=Ns(c.p,pe(r,"Fp"),n),o=Ns(c.n,pe(r,"Fn"),n);for(let l of["Gx","Gy","a",a])if(!i.isValid(c[l]))throw new Error(`CURVE.${l} must be valid field element of CURVE.Fp`);return e=Object.freeze({...e,...c}),{CURVE:e,Fp:i,Fn:o}}function Rs(t,e){return function(n){let a=t(n);return{secretKey:a,publicKey:e(a)}}}var kr=class{constructor(e,r){B(this,"oHash");B(this,"iHash");B(this,"blockLen");B(this,"outputLen");B(this,"canXOF",!1);B(this,"finished",!1);B(this,"destroyed",!1);if(rr(e),ze(r,void 0,"key"),this.iHash=e.create(),typeof this.iHash.update!="function")throw new Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let n=this.blockLen,a=new Uint8Array(n),c,i;try{if(r.length>n){let o=e.create();try{c=new Uint8Array(nr(o.outputLen)),o.update(r).digestInto(c)}finally{o.destroy()}}a.set(c??r);for(let o=0;o<a.length;o++)a[o]^=54;this.iHash.update(a),this.oHash=i=e.create();for(let o=0;o<a.length;o++)a[o]^=106;i.update(a)}catch(o){throw this.iHash.destroy(),i?.destroy(),o}finally{ln(a),c&&ln(c)}}update(e){return kt(this),this.iHash.update(e),this}digestInto(e){kt(this),ar(e,this),this.finished=!0;let r=e.subarray(0,this.outputLen);this.iHash.digestInto(r),this.oHash.update(r),this.oHash.digestInto(r),this.destroy()}digest(){return kt(this),is(this)}_cloneInto(e){let r=e;e||(e=Object.create(Object.getPrototypeOf(this),{}));let{oHash:n,iHash:a,finished:c,destroyed:i,blockLen:o,outputLen:l,canXOF:d}=this;return e=e,e.finished=c,e.destroyed=i,e.blockLen=o,e.outputLen=l,e.canXOF=d,e.oHash=n._cloneInto(r?.oHash),e.iHash=a._cloneInto(r?.iHash),e}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},_s=(()=>{let t=((e,r,n)=>os(new kr(e,r),n));return t.create=(e,r)=>new kr(e,r),t})();var Xd=BigInt(0),Ja=class extends Error{constructor(e=""){super(e)}},Ge={Err:Ja,_tlv:{encode:(t,e)=>{let{Err:r}=Ge;if(dn(t,"tag"),t<0||t>255)throw new r("tlv.encode: wrong tag");if(hs(e,"data"),e.length&1)throw new r("tlv.encode: unpadded data");let n=e.length/2,a=un(n);if(a.length/2&128)throw new r("tlv.encode: long form length too big");let c=n>127?un(a.length/2|128):"";return un(t)+c+a+e},decode(t,e){let{Err:r}=Ge;e=ye(e,void 0,"DER data");let n=0;if(t<0||t>255)throw new r("tlv.decode: wrong tag");if(e.length<2||e[n++]!==t)throw new r("tlv.decode: wrong tlv");let a=e[n++],c=!!(a&128),i=0;if(!c)i=a;else{let l=a&127;if(!l)throw new r("tlv.decode(long): indefinite length not supported");if(l>4)throw new r("tlv.decode(long): byte length is too big");let d=e.subarray(n,n+l);if(d.length!==l)throw new r("tlv.decode: length bytes not complete");if(d[0]===0)throw new r("tlv.decode(long): zero leftmost byte");for(let u of d)i=i<<8|u;if(n+=l,i<128)throw new r("tlv.decode(long): not minimal encoding")}let o=e.subarray(n,n+i);if(o.length!==i)throw new r("tlv.decode: wrong value length");return{v:o,l:e.subarray(n+i)}}},_int:{encode(t){let{Err:e}=Ge;if(hr(t),t<Xd)throw new e("integer: negative integers are not allowed");let r=un(t);if(Number.parseInt(r[0],16)&8&&(r="00"+r),r.length&1)throw new e("unexpected DER parsing assertion: unpadded hex");return r},decode(t){let{Err:e}=Ge;if(t.length<1)throw new e("invalid signature integer: empty");if(t[0]&128)throw new e("invalid signature integer: negative");if(t.length>1&&t[0]===0&&!(t[1]&128))throw new e("invalid signature integer: unnecessary leading zero");return Pe(t)}},toSig(t,e){let{Err:r,_int:n,_tlv:a}=Ge;if(e!==void 0&&(it(e,"maxScalarBytes"),e<1))throw new r("invalid signature: maxScalarBytes must be positive");let c=ye(t,void 0,"signature"),{v:i,l:o}=a.decode(48,c);if(o.length)throw new r("invalid signature: left bytes after parsing");let{v:l,l:d}=a.decode(2,i),{v:u,l:h}=a.decode(2,d);if(h.length)throw new r("invalid signature: left bytes after parsing");if(e!==void 0&&(l.length>e||u.length>e))throw new r("invalid signature: integer too large");return{r:n.decode(l),s:n.decode(u)}},hexFromSig(t){let{_tlv:e,_int:r}=Ge;je(t,{r:"bigint",s:"bigint"},{},"sig");let n=e.encode(2,r.encode(t.r)),a=e.encode(2,r.encode(t.s)),c=n+a;return e.encode(48,c)}},xr=(Object.freeze(Ge._tlv),Object.freeze(Ge._int),Object.freeze(Ge));var js=(t,e)=>(t+(t>=0?e:-e)/Ds)/e;function Jd(t,e,r){Ka("scalar",t,Ye,r);let[[n,a],[c,i]]=e,o=js(i*t,r),l=js(-a*t,r),d=t-o*n-l*c,u=-o*a-l*i,h=d<Ye,s=u<Ye;h&&(d=-d),s&&(u=-u);let f=fn(Math.ceil(Dt(r)/2))+vt;if(d<Ye||d>=f||u<Ye||u>=f)throw new Error("splitScalar (endomorphism): failed for k");return{k1neg:h,k1:d,k2neg:s,k2:u}}function Wa(t){if(typeof t!="string")throw new TypeError("Signature format must be a string, got type="+typeof t);if(!["compact","recovered","der"].includes(t))throw new RangeError('Signature format must be "compact", "recovered", or "der"');return t}function Qa(t,e){je(t);let r={};for(let n of Object.keys(e)){let a=pe(t,n);r[n]=a===void 0?e[n]:a}return Ie(r.lowS,"lowS"),Ie(r.prehash,"prehash"),r.format!==void 0&&Wa(r.format),r}var Ye=BigInt(0),vt=BigInt(1),Ds=BigInt(2),vr=BigInt(3),Qd=BigInt(4);function zs(t,e={}){let r=Ss("weierstrass",t,e),n=r.Fp,a=r.Fn,c=r.CURVE,{h:i,n:o}=c;je(e,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object",randomBytes:"function"});let l=pe(e,"endo"),d=pe(e,"allowInfinityPoint"),u=pe(e,"clearCofactor"),h=pe(e,"isTorsionFree"),s=pe(e,"fromBytes"),f=pe(e,"toBytes"),T=pe(e,"randomBytes")??fr,w;if(l){let g=pe(l,"beta"),p=pe(l,"basises");if(!n.is0(c.a)||typeof g!="bigint"||!Array.isArray(p))throw new Error('invalid endo: expected "beta": bigint and "basises": array');w={beta:g,basises:p.map(m=>[...m])}}let v=Us(n,a);function A(){if(!n.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function L(g,p,m){if(p.is0()){if(!d)throw new RangeError("bad point: ZERO");return Uint8Array.of(0)}let{x:b,y:O}=p.toAffine(),S=n.toBytes(b);if(Ie(m,"isCompressed"),m){A();let R=!n.isOdd(O);return Ve(Ps(R),S)}else return Ve(Uint8Array.of(4),S,n.toBytes(O))}function q(g){ye(g,void 0,"Point");let{publicKey:p,publicKeyUncompressed:m}=v,b=g.length,O=g[0],S=g.subarray(1);if(d&&b===1&&O===0)return{x:n.ZERO,y:n.ZERO};if(b===p&&(O===2||O===3)){let R=n.fromBytes(S);if(!n.isValid(R))throw new RangeError("bad point: is not on curve, wrong x");let j=C(R),P;try{P=n.sqrt(j)}catch(F){let ee=F instanceof Error?": "+F.message:"";throw new RangeError("bad point: is not on curve, sqrt error"+ee)}if(n.is0(P))throw new RangeError("bad point: y=0");A();let J=n.isOdd(P);return(O&1)===1!==J&&(P=n.neg(P)),{x:R,y:P}}else if(b===m&&O===4){let R=n.BYTES,j=n.fromBytes(S.subarray(0,R)),P=n.fromBytes(S.subarray(R,R*2));if(!N(j,P))throw new RangeError("bad point: is not on curve");if(n.is0(P))throw new RangeError("bad point: y=0");return{x:j,y:P}}else throw new RangeError(`bad point: got length ${b}, expected compressed=${p} or uncompressed=${m}`)}let ae=f===void 0?L:f,$=s===void 0?q:s,le=n.mul(c.b,vr),E=n.is0(c.a)?g=>n.ZERO:g=>n.mul(c.a,g),H=n.eql(c.a,n.neg(n.mul(n.ONE,vr))),k=c.b;function C(g){let p=n.sqr(g),m=n.mul(p,g);return n.add(n.add(m,n.mul(g,c.a)),c.b)}function N(g,p){let m=n.sqr(p),b=C(g);return n.eql(m,b)}if(!N(c.Gx,c.Gy))throw new Error("bad curve params: generator point");let z=n.mul(n.pow(c.a,vr),Qd),Y=n.mul(n.sqr(c.b),BigInt(27));if(n.is0(n.add(z,Y)))throw new Error("bad curve params: a or b");function W(g,p,m=!1){if(!n.isValid(p)||m&&n.is0(p))throw new RangeError(`bad point coordinate ${g}`);return typeof p=="object"&&p!==null?n.create(p):p}function I(g){if(!(g instanceof K))throw new Error("Weierstrass Point expected")}function M(g){if(!w||!w.basises)throw new Error("no endo");return Jd(g,w.basises,a.ORDER)}function _(g,p,m,b){if(!a.isValid(b))throw new RangeError("invalid scalar: out of range");if(w){let{k1neg:O,k1:S,k2neg:R,k2:j}=M(b),P=new K(n.mul(m.X,w.beta),m.Y,m.Z);g.push(O?m.negate():m,R?P.negate():P),p.push(S,j)}else g.push(m),p.push(b)}let U=new WeakSet,x=class x{constructor(p,m,b){B(this,"X");B(this,"Y");B(this,"Z");this.X=W("x",p),this.Y=W("y",m,!0),this.Z=W("z",b),Object.freeze(this)}static CURVE(){return c}static fromAffine(p){let{x:m,y:b}=p||{};if(!p||!n.isValid(m)||!n.isValid(b))throw new Error("invalid affine point");if(p instanceof x)throw new Error("projective point not allowed");return n.is0(m)&&n.is0(b)?x.ZERO:new x(m,b,n.ONE)}static fromBytes(p){let m=x.fromAffine($(ye(p,void 0,"point")));return m.assertValidity(),m}static fromHex(p){return x.fromBytes(ur(p))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(p=6,m=!0){return Ie(m,"isLazy"),Z.setWindowSize(this,p),m||this.multiply(vr),this}assertValidity(){let p=this;if(p.is0()){if(d&&n.is0(p.X)&&n.is0(p.Z))return;throw new RangeError("bad point: ZERO")}if(U.has(p))return;let{X:m,Y:b,Z:O}=p,S=n.sqr(O),R=n.mul(n.sqr(b),O),j=n.mul(n.sqr(m),m),P=n.add(n.add(j,E(n.mul(m,S))),n.mul(c.b,n.mul(S,O)));if(!n.eql(R,P))throw new RangeError("bad point: equation left != right");if(!p.isTorsionFree())throw new RangeError("bad point: not in prime-order subgroup");U.add(p)}hasEvenY(){let{y:p}=this.toAffine();if(!n.isOdd)throw new Error("Field doesn't support isOdd");return!n.isOdd(p)}equals(p){I(p);let{X:m,Y:b,Z:O}=this,{X:S,Y:R,Z:j}=p,P=n.eql(n.mul(m,j),n.mul(S,O)),J=n.eql(n.mul(b,j),n.mul(R,O));return P&&J}negate(){return new x(this.X,n.neg(this.Y),this.Z)}double(){let{X:p,Y:m,Z:b}=this;if(H){let F=n.sqr(p),ee=n.sqr(m),Q=n.sqr(b),ne=n.mul(p,m);ne=n.addN(ne,ne);let D=n.mul(p,b);D=n.addN(D,D);let V=n.mul(k,Q);V=n.subN(V,D);let te=n.addN(V,V);return V=n.addN(te,V),te=n.subN(ee,V),V=n.addN(ee,V),V=n.mul(te,V),te=n.mul(te,ne),ne=n.addN(Q,Q),Q=n.addN(Q,ne),D=n.mul(k,D),D=n.subN(D,Q),D=n.subN(D,F),ne=n.addN(D,D),D=n.addN(D,ne),ne=n.addN(F,F),F=n.addN(ne,F),F=n.subN(F,Q),F=n.mul(F,D),V=n.add(V,F),F=n.mul(m,b),F=n.addN(F,F),D=n.mul(F,D),te=n.sub(te,D),D=n.mul(F,ee),D=n.add(D,D),D=n.add(D,D),new x(te,V,D)}let O=n.ZERO,S=n.ZERO,R=n.ZERO,j=n.mul(p,p),P=n.mul(m,m),J=n.mul(b,b),G=n.mul(p,m);return G=n.add(G,G),R=n.mul(p,b),R=n.add(R,R),O=E(R),S=n.mul(le,J),S=n.add(O,S),O=n.sub(P,S),S=n.add(P,S),S=n.mul(O,S),O=n.mul(G,O),R=n.mul(le,R),J=E(J),G=n.sub(j,J),G=E(G),G=n.add(G,R),R=n.add(j,j),j=n.add(R,j),j=n.add(j,J),j=n.mul(j,G),S=n.add(S,j),J=n.mul(m,b),J=n.add(J,J),j=n.mul(J,G),O=n.sub(O,j),R=n.mul(J,P),R=n.add(R,R),R=n.add(R,R),new x(O,S,R)}add(p){I(p);let{X:m,Y:b,Z:O}=this,{X:S,Y:R,Z:j}=p;if(H){let te=n.mul(m,S),se=n.mul(b,R),ce=n.mul(O,j),xe=n.addN(m,b),fe=n.addN(S,R);xe=n.mul(xe,fe),fe=n.addN(te,se),xe=n.subN(xe,fe),fe=n.addN(b,O);let re=n.addN(R,j);fe=n.mul(fe,re),re=n.addN(se,ce),fe=n.subN(fe,re),re=n.addN(m,O);let ie=n.addN(S,j);re=n.mul(re,ie),ie=n.addN(te,ce),ie=n.subN(re,ie);let ge=n.mul(k,ce);return re=n.subN(ie,ge),ge=n.addN(re,re),re=n.addN(re,ge),ge=n.subN(se,re),re=n.addN(se,re),ie=n.mul(k,ie),se=n.addN(ce,ce),ce=n.addN(se,ce),ie=n.subN(ie,ce),ie=n.subN(ie,te),se=n.addN(ie,ie),ie=n.addN(se,ie),se=n.addN(te,te),te=n.addN(se,te),te=n.subN(te,ce),se=n.mul(fe,ie),ce=n.mul(te,ie),ie=n.mul(re,ge),ie=n.add(ie,ce),re=n.mul(xe,re),re=n.sub(re,se),ge=n.mul(fe,ge),se=n.mul(xe,te),ge=n.add(ge,se),new x(re,ie,ge)}let P=n.ZERO,J=n.ZERO,G=n.ZERO,F=n.mul(m,S),ee=n.mul(b,R),Q=n.mul(O,j),ne=n.add(m,b),D=n.add(S,R);ne=n.mul(ne,D),D=n.add(F,ee),ne=n.sub(ne,D),D=n.add(m,O);let V=n.add(S,j);return D=n.mul(D,V),V=n.add(F,Q),D=n.sub(D,V),V=n.add(b,O),P=n.add(R,j),V=n.mul(V,P),P=n.add(ee,Q),V=n.sub(V,P),G=E(D),P=n.mul(le,Q),G=n.add(P,G),P=n.sub(ee,G),G=n.add(ee,G),J=n.mul(P,G),ee=n.add(F,F),ee=n.add(ee,F),Q=E(Q),D=n.mul(le,D),ee=n.add(ee,Q),Q=n.sub(F,Q),Q=E(Q),D=n.add(D,Q),F=n.mul(ee,D),J=n.add(J,F),F=n.mul(V,D),P=n.mul(ne,P),P=n.sub(P,F),F=n.mul(ne,ee),G=n.mul(V,G),G=n.add(G,F),new x(P,J,G)}subtract(p){return I(p),this.add(p.negate())}is0(){return this.equals(x.ZERO)}multiply(p){if(!a.isValidNot0(p))throw new RangeError("invalid scalar: out of range");let{p:m,f:b}=Z.mulSecret(this,p,i,X);return X([m,b])[0]}multiplyUnsafe(p){let m=this,b=p;if(!a.isValid(b))throw new RangeError("invalid scalar: out of range");if(b===Ye||m.is0())return x.ZERO;if(b===vt)return m;if(Z.hasWindowSize(this))return Z.mulUnsafe(m,b,X);let O=[],S=[];return _(O,S,m,b),wr(x,O,S)}mulAddUnsafe(p,m,b){I(m);let O=[],S=[];return _(O,S,this,p),_(O,S,m,b),wr(x,O,S)}toAffine(p){let m=this,b=p;if(b!=null&&!n.isValid(b))throw new RangeError('"invertedZ" expected valid field element');let{X:O,Y:S,Z:R}=m;if(n.eql(R,n.ONE))return{x:O,y:S};let j=m.is0();b==null&&(b=j?n.ONE:n.inv(R));let P=n.mul(O,b),J=n.mul(S,b),G=n.mul(R,b);if(j)return{x:n.ZERO,y:n.ZERO};if(!n.eql(G,n.ONE))throw new Error("invZ was invalid");return{x:P,y:J}}isTorsionFree(){return i===vt?!0:h?h(x,this):Z.mulUnsafe(this,o).is0()}clearCofactor(){return i===vt?this:u?u(x,this):i<a.ORDER?this.multiplyUnsafe(i):Z.mulUnsafe(this,i,X)}isSmallOrder(){return i===vt?this.is0():this.clearCofactor().is0()}toBytes(p=!0){return Ie(p,"isCompressed"),this.assertValidity(),ae(x,this,p)}toHex(p=!0){return Da(this.toBytes(p))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}};B(x,"BASE",new x(c.Gx,c.Gy,n.ONE)),B(x,"ZERO",new x(n.ZERO,n.ONE,n.ZERO)),B(x,"Fp",n),B(x,"Fn",a);let K=x,X=g=>Hs(K,g),Z=new yr(K,T);return Z.bits>=6&&K.BASE.precompute(6),Object.freeze(K.prototype),Object.freeze(K),K}function Ps(t){return Uint8Array.of(t?2:3)}function Us(t,e){return{secretKey:e.BYTES,publicKey:1+t.BYTES,publicKeyUncompressed:1+2*t.BYTES,publicKeyHasPrefix:!0,signature:2*e.BYTES}}function Wd(t,e={}){Ut(t),je(e,{},{randomBytes:"function"});let{Fn:r}=t,n=pe(e,"randomBytes")??fr,a=Object.assign(Us(t.Fp,r),{seed:Math.max(mr(r.ORDER),16)});function c(f){try{let T=r.fromBytes(f);return r.isValidNot0(T)}catch{return!1}}function i(f,T){let{publicKey:w,publicKeyUncompressed:v}=a;T!==void 0&&Ie(T,"isCompressed");try{let A=f.length;return T===!0&&A!==w||T===!1&&A!==v?!1:!t.fromBytes(f).is0()}catch{return!1}}function o(f){return f=f===void 0?n(a.seed):f,br(ye(f,a.seed,"seed"),r.ORDER)}function l(f,T=!0){return t.BASE.multiply(r.fromBytes(f)).toBytes(T)}function d(f){let{secretKey:T,publicKey:w,publicKeyUncompressed:v}=a,A=r._lengths;if(!jt(f))return;let L=ye(f,void 0,"key").length,q=L===w||L===v,ae=L===T||!!A?.includes(L);if(!(q&&ae))return q}function u(f,T,w=!0){if(d(f)===!0)throw new Error("first arg must be private key");if(d(T)===!1)throw new Error("second arg must be public key");let v=r.fromBytes(f),A=t.fromBytes(T);if(A.is0())throw new Error("invalid public key: point at infinity");return A.multiply(v).toBytes(w)}let h={isValidSecretKey:c,isValidPublicKey:i,randomSecretKey:o},s=Rs(o,l);return Object.freeze(h),Object.freeze(a),Object.freeze({getPublicKey:l,getSharedSecret:u,keygen:s,Point:t,utils:h,lengths:a})}function Ks(t,e,r={}){Ut(t);let n=e;rr(n),je(r,{},{hmac:"function",lowS:"boolean",randomBytes:"function",bits2int:"function",bits2int_modN:"function"});let a=Object.create(null);for(let x of["hmac","lowS","randomBytes","bits2int","bits2int_modN"]){let g=pe(r,x);g!==void 0&&(a[x]=g)}let c=a.randomBytes===void 0?fr:a.randomBytes,i=a.hmac===void 0?(x,g)=>_s(n,x,g):a.hmac,{Fp:o,Fn:l}=t,{ORDER:d,BITS:u}=l,h=mr(d),s=Xa(c,h),{keygen:f,getPublicKey:T,getSharedSecret:w,utils:v,lengths:A}=Wd(t,a),L={prehash:!0,lowS:typeof a.lowS=="boolean"?a.lowS:!0,format:"compact",extraEntropy:!1},q=d*Ds+vt<o.ORDER;function ae(x){let g=d>>vt;return x>g}function $(x,g){if(!l.isValidNot0(g))throw new Error(`invalid signature ${x}: out of range 1..Point.Fn.ORDER`);return g}function le(){if(!o.isOdd)throw new Error("Field doesn't support isOdd")}function E(x,g,p){return le(),(x===p?0:2)|Number(o.isOdd(g))}function H(){if(q)throw new Error('"recovered" sig type is not supported for cofactor >2 curves')}function k(x,g){Wa(g);let p=A.signature,m=g==="compact"?p:g==="recovered"?p+1:void 0;return ye(x,m)}class C{constructor(g,p,m){B(this,"r");B(this,"s");B(this,"recovery");if(this.r=$("r",g),this.s=$("s",p),m!=null){if(H(),![0,1,2,3].includes(m))throw new Error("invalid recovery id");this.recovery=m}Object.freeze(this)}static fromBytes(g,p=L.format){k(g,p);let m;if(p==="der"){if(g.length>2*l.BYTES+16)throw new xr.Err("invalid signature: DER signature too long");let{r:R,s:j}=xr.toSig(ye(g),l.BYTES+1);return new C(R,j)}p==="recovered"&&(m=g[0],p="compact",g=g.subarray(1));let b=A.signature/2,O=g.subarray(0,b),S=g.subarray(b,b*2);return new C(l.fromBytes(O),l.fromBytes(S),m)}static fromHex(g,p){return this.fromBytes(ur(g),p)}assertRecovery(){let{recovery:g}=this;if(g==null)throw new Error("invalid recovery id: must be present");return g}addRecoveryBit(g){return new C(this.r,this.s,g)}recoverPublicKey(g){let{r:p,s:m}=this,b=this.assertRecovery(),O=b===2||b===3?p+d:p;if(!o.isValid(O))throw new Error("invalid recovery id: sig.r+curve.n != R.x");let S=o.toBytes(O),R=t.fromBytes(Ve(Ps((b&1)===0),S)),j=l.inv(O),P=z(ye(g,void 0,"msgHash")),J=l.create(-P*j),G=l.create(m*j),F=t.BASE.mulAddUnsafe(J,R,G);if(F.is0())throw new Error("invalid recovery: point at infinify");return F.assertValidity(),F}hasHighS(){return ae(this.s)}toBytes(g=L.format){if(Wa(g),g==="der")return ur(xr.hexFromSig(this));let{r:p,s:m}=this,b=l.toBytes(p),O=l.toBytes(m);return g==="recovered"?(H(),Ve(Uint8Array.of(this.assertRecovery()),b,O)):Ve(b,O)}toHex(g){return Da(this.toBytes(g))}}Object.freeze(C.prototype),Object.freeze(C);let N=a.bits2int===void 0?function(g){if(g.length>8192)throw new Error("input is too large");let p=Pe(g),m=g.length*8-u;return m>0?p>>BigInt(m):p}:a.bits2int,z=a.bits2int_modN===void 0?function(g){return l.create(N(g))}:a.bits2int_modN,Y=fn(u);function W(x){return Ka("num < 2^"+u,x,Ye,Y),l.toBytes(x)}function I(x,g){return ye(x,void 0,"message"),g?ye(n(x),void 0,"prehashed message"):x}function M(x,g,p){let{lowS:m,prehash:b,extraEntropy:O,format:S}=Qa(p,L);x=I(x,b);let R=z(x),j=l.fromBytes(g);if(!l.isValidNot0(j))throw new Error("invalid private key");let P=[W(j),W(R)];if(O!==!1){let ee=O===!0?c(A.secretKey):O;P.push(ye(ee,void 0,"extraEntropy"))}let J=Ve(...P),G=R;function F(ee){let Q=N(ee);if(!l.isValidNot0(Q))return;let ne=t.BASE.multiply(Q).toAffine(),D=l.create(ne.x);if(D===Ye)return;let V;if(s!==void 0){let ce=Pe(br(s(h),d)),xe=l.inv(l.mul(ce,Q)),fe=l.mul(ce,G),re=l.mul(ce,j);V=l.create(xe*l.create(fe+re*D))}else{let ce=Ts(Q,d);V=l.create(ce*l.create(G+D*j))}if(V===Ye)return;let te=E(ne.x,ne.y,D),se=V;return m&&ae(V)&&(se=l.neg(V),te^=1),new C(D,se,q?void 0:te)}return{seed:J,k2sig:F,format:S}}function _(x,g,p={}){let{seed:m,k2sig:b,format:O}=M(x,g,p);return gs(n.outputLen,l.BYTES,i)(m,b).toBytes(O)}let U;function K(){if(U!==void 0)return U;let x=[],g=[[t.BASE,!0],[t.BASE,!1],[t.ZERO,!0]];for(let[p,m]of g)try{let b=p.toBytes(m).length;x.includes(b)||x.push(b)}catch{}return U=x}function X(x,g,p,m={}){let{lowS:b,prehash:O,format:S}=Qa(m,L);p=ye(p,void 0,"publicKey");let R=K();if(!R.includes(p.length))throw new RangeError(`"publicKey" expected Uint8Array of length ${R.join(" or ")}, got length=${p.length}`);if(g=I(g,O),!jt(x)){let j=x instanceof C?", use sig.toBytes()":"";throw new TypeError("verify expects Uint8Array signature"+j)}k(x,S);try{let j=C.fromBytes(x,S),P=t.fromBytes(p);if(P.is0()||b&&j.hasHighS())return!1;let{r:J,s:G}=j,F=z(g),ee=l.inv(G),Q=l.create(F*ee),ne=l.create(J*ee),D=t.BASE.mulAddUnsafe(Q,P,ne);if(D.is0())return!1;let V=D.toAffine();return!(l.create(V.x)!==J||S==="recovered"&&j.recovery!==E(V.x,V.y,J))}catch{return!1}}function Z(x,g,p={}){let{prehash:m}=Qa(p,L);return g=I(g,m),C.fromBytes(x,"recovered").recoverPublicKey(g).toBytes()}return Object.freeze({keygen:f,getPublicKey:T,getSharedSecret:w,utils:v,lengths:A,Point:t,sign:_,verify:X,recoverPublicKey:Z,Signature:C,hash:n})}var to={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},eu={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]};var qs=BigInt(2);function tu(t){let e=to.p,r=BigInt(3),n=BigInt(6),a=BigInt(11),c=BigInt(22),i=BigInt(23),o=BigInt(44),l=BigInt(88),d=t*t*t%e,u=d*d*t%e,h=Se(u,r,e)*u%e,s=Se(h,r,e)*u%e,f=Se(s,qs,e)*d%e,T=Se(f,a,e)*f%e,w=Se(T,c,e)*T%e,v=Se(w,o,e)*w%e,A=Se(v,l,e)*v%e,L=Se(A,o,e)*w%e,q=Se(L,r,e)*u%e,ae=Se(q,i,e)*T%e,$=Se(ae,n,e)*d%e,le=Se($,qs,e);if(!eo.eql(eo.sqr(le),t))throw new Error("Cannot find square root");return le}var eo=Pt(to.p,{sqrt:tu}),nu=zs(to,{Fp:eo,endo:eu}),Er=Ks(nu,rt);var no=new Int32Array(new ArrayBuffer(64)),Fs=new Int32Array(32),Vs=new Int32Array(new ArrayBuffer(20)),Gs=Int32Array.from([1732584193,4023233417,2562383102,271733878,3285377520]);function ru(t,e,r){t[e]=r,t[e+1]=r>>>8,t[e+2]=r>>>16,t[e+3]=r>>>24}function ro(t,e){let r=t[0],n=r,a=t[1],c=a,i=t[2],o=i,l=t[3],d=l,u=t[4],h=u,s,f;s=(r+e[0]|0)+(a^(i^l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[5]|0)+(c^(o|~d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[1]|0)+(a^(i^l))|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[14]|0)+(c^(o|~d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[2]|0)+(a^(i^l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[7]|0)+(c^(o|~d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[3]|0)+(a^(i^l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[0]|0)+(c^(o|~d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[4]|0)+(a^(i^l))|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[9]|0)+(c^(o|~d))|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[5]|0)+(a^(i^l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[2]|0)+(c^(o|~d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[6]|0)+(a^(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[11]|0)+(c^(o|~d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[7]|0)+(a^(i^l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[4]|0)+(c^(o|~d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[8]|0)+(a^(i^l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[13]|0)+(c^(o|~d))|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[9]|0)+(a^(i^l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[6]|0)+(c^(o|~d))|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[10]|0)+(a^(i^l))|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[15]|0)+(c^(o|~d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[11]|0)+(a^(i^l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[8]|0)+(c^(o|~d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[12]|0)+(a^(i^l))|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[1]|0)+(c^(o|~d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[13]|0)+(a^(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[10]|0)+(c^(o|~d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[14]|0)+(a^(i^l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[3]|0)+(c^(o|~d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[15]|0)+(a^(i^l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[12]|0)+(c^(o|~d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[7]|0)+(l^a&(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[6]|0)+(c&d|o&~d)|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[4]|0)+(l^a&(i^l))|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[11]|0)+(c&d|o&~d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[13]|0)+(l^a&(i^l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[3]|0)+(c&d|o&~d)|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[1]|0)+(l^a&(i^l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[7]|0)+(c&d|o&~d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[10]|0)+(l^a&(i^l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[0]|0)+(c&d|o&~d)|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[6]|0)+(l^a&(i^l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[13]|0)+(c&d|o&~d)|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[15]|0)+(l^a&(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[5]|0)+(c&d|o&~d)|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[3]|0)+(l^a&(i^l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[10]|0)+(c&d|o&~d)|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[12]|0)+(l^a&(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[14]|0)+(c&d|o&~d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[0]|0)+(l^a&(i^l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[15]|0)+(c&d|o&~d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[9]|0)+(l^a&(i^l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[8]|0)+(c&d|o&~d)|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[5]|0)+(l^a&(i^l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[12]|0)+(c&d|o&~d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[2]|0)+(l^a&(i^l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[4]|0)+(c&d|o&~d)|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[14]|0)+(l^a&(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[9]|0)+(c&d|o&~d)|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[11]|0)+(l^a&(i^l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[1]|0)+(c&d|o&~d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[8]|0)+(l^a&(i^l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[2]|0)+(c&d|o&~d)|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[3]|0)+((a|~i)^l)|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[15]|0)+((c|~o)^d)|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[10]|0)+((a|~i)^l)|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[5]|0)+((c|~o)^d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[14]|0)+((a|~i)^l)|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[1]|0)+((c|~o)^d)|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[4]|0)+((a|~i)^l)|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[3]|0)+((c|~o)^d)|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[9]|0)+((a|~i)^l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[7]|0)+((c|~o)^d)|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[15]|0)+((a|~i)^l)|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[14]|0)+((c|~o)^d)|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[8]|0)+((a|~i)^l)|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[6]|0)+((c|~o)^d)|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[1]|0)+((a|~i)^l)|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[9]|0)+((c|~o)^d)|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[2]|0)+((a|~i)^l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[11]|0)+((c|~o)^d)|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[7]|0)+((a|~i)^l)|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[8]|0)+((c|~o)^d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[0]|0)+((a|~i)^l)|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[12]|0)+((c|~o)^d)|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[6]|0)+((a|~i)^l)|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[2]|0)+((c|~o)^d)|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[13]|0)+((a|~i)^l)|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[10]|0)+((c|~o)^d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[11]|0)+((a|~i)^l)|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[0]|0)+((c|~o)^d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[5]|0)+((a|~i)^l)|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[4]|0)+((c|~o)^d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[12]|0)+((a|~i)^l)|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[13]|0)+((c|~o)^d)|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[1]|0)+(a&l|i&~l)|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[8]|0)+(d^c&(o^d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[9]|0)+(a&l|i&~l)|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[6]|0)+(d^c&(o^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[11]|0)+(a&l|i&~l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[4]|0)+(d^c&(o^d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[10]|0)+(a&l|i&~l)|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[1]|0)+(d^c&(o^d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[0]|0)+(a&l|i&~l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[3]|0)+(d^c&(o^d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[8]|0)+(a&l|i&~l)|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[11]|0)+(d^c&(o^d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[12]|0)+(a&l|i&~l)|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[15]|0)+(d^c&(o^d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[4]|0)+(a&l|i&~l)|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[0]|0)+(d^c&(o^d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[13]|0)+(a&l|i&~l)|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[5]|0)+(d^c&(o^d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[3]|0)+(a&l|i&~l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[12]|0)+(d^c&(o^d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[7]|0)+(a&l|i&~l)|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[2]|0)+(d^c&(o^d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[15]|0)+(a&l|i&~l)|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[13]|0)+(d^c&(o^d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[14]|0)+(a&l|i&~l)|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[9]|0)+(d^c&(o^d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[5]|0)+(a&l|i&~l)|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[7]|0)+(d^c&(o^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[6]|0)+(a&l|i&~l)|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[10]|0)+(d^c&(o^d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[2]|0)+(a&l|i&~l)|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[14]|0)+(d^c&(o^d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[4]|0)+(a^(i|~l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[12]|0)+(c^(o^d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[0]|0)+(a^(i|~l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[15]|0)+(c^(o^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[5]|0)+(a^(i|~l))|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[10]|0)+(c^(o^d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[9]|0)+(a^(i|~l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[4]|0)+(c^(o^d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[7]|0)+(a^(i|~l))|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[1]|0)+(c^(o^d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[12]|0)+(a^(i|~l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[5]|0)+(c^(o^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[2]|0)+(a^(i|~l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[8]|0)+(c^(o^d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[10]|0)+(a^(i|~l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[7]|0)+(c^(o^d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[14]|0)+(a^(i|~l))|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[6]|0)+(c^(o^d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[1]|0)+(a^(i|~l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[2]|0)+(c^(o^d))|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[3]|0)+(a^(i|~l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[13]|0)+(c^(o^d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[8]|0)+(a^(i|~l))|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[14]|0)+(c^(o^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[11]|0)+(a^(i|~l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[0]|0)+(c^(o^d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[6]|0)+(a^(i|~l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[3]|0)+(c^(o^d))|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[15]|0)+(a^(i|~l))|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[9]|0)+(c^(o^d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[13]|0)+(a^(i|~l))|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[11]|0)+(c^(o^d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,f=(t[1]+i|0)+d|0,t[1]=(t[2]+l|0)+h|0,t[2]=(t[3]+u|0)+n|0,t[3]=(t[4]+r|0)+c|0,t[4]=(t[0]+a|0)+o|0,t[0]=f}function au(t,e,r,n){let a=0;for(;a+4<=e;a+=4)r[a>>>2]=t[a]|t[a+1]<<8|t[a+2]<<16|t[a+3]<<24;let c=0,i=0;for(;a<e;a++,i+=8)c|=t[a]<<i;r[a>>>2]=c|128<<i;let o=e>55;if(r[o?30:14]=e*8,n.set(Gs),ro(n,r),o){for(let d=0;d<16;d++)r[d]=r[d+16];ro(n,r)}let l=new Uint8Array(20);for(let d=0;d<5;d++)ru(l,4*d,n[d]);return l}function ou(t,e){try{return au(t,e,Fs,Vs)}finally{let r=e>55?32:16;for(let n=0;n<r;n++)Fs[n]=0;for(let n=0;n<5;n++)Vs[n]=0}}var ao=class extends _t{constructor(){super(64,20,8,!0);B(this,"S",Gs.slice())}get(){return this.S}_cloneInto(r){return(r||(r=new this.constructor)).S.set(this.S),this._cloneIntoMeta(r)}process(r,n){for(let a=0;a<16;a++,n+=4)no[a]=r.getInt32(n,!0);ro(this.S,no)}roundClean(){for(let r=0;r<16;r++)no[r]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let r=0;r<5;r++)this.S[r]=0}},iu=sr(()=>new ao);function su(t){return ir(t,119,ou)}var Ys=su(iu);var lo=Qn(rt),co=41,cu=100,lu=169,oo=2147483648,uo=t=>String(t||"").normalize("NFKD").trim().toLowerCase().split(/\s+/).join(" "),Zs=()=>Xo(Gr,128),Tr=t=>Wo(t,Gr),du=t=>Ys(rt(t)),uu=t=>Array.from(t,e=>e.toString(16).padStart(2,"0")).join(""),Xs=t=>{let e=new Uint8Array(21);return e[0]=co,e.set(du(t),1),lo.encode(e)};function fo(t){try{let e=lo.decode(String(t).trim());return e.length!==21||e[0]!==co&&e[0]!==cu?null:{kind:e[0]===co?"key":"script",hash:uu(e.slice(1))}}catch{return null}}function pn(t,e="",r=0){let n=er.fromMasterSeed(ei(t,e)).deriveChild(oo+88).deriveChild(oo).deriveChild(oo+r);return{priv:n.privateKey,address:Xs(n.publicKey)}}function Et(t){let e=lo.decode(String(t).trim());if(e[0]!==lu||!(e.length===33||e.length===34&&e[33]===1))throw new Error("This is not an HTMLCOIN private key.");let r=e.slice(1,33);return{priv:r,compressed:e.length===34,address:Xs(Er.getPublicKey(r,e.length===34))}}var Js=new TextEncoder,fu=new TextDecoder,$s=6e5,io=t=>btoa(String.fromCharCode(...t)),so=t=>Uint8Array.from(atob(t),e=>e.charCodeAt(0));async function Qs(t,e,r){let n=await crypto.subtle.importKey("raw",Js.encode(t.normalize("NFKC")),"PBKDF2",!1,["deriveKey"]);return crypto.subtle.deriveKey({name:"PBKDF2",hash:"SHA-256",salt:e,iterations:r},n,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"])}async function Ws(t,e){let r=crypto.getRandomValues(new Uint8Array(16)),n=crypto.getRandomValues(new Uint8Array(12)),a=await crypto.subtle.encrypt({name:"AES-GCM",iv:n},await Qs(e,r,$s),Js.encode(JSON.stringify(t)));return{v:1,iter:$s,salt:io(r),iv:io(n),ct:io(new Uint8Array(a))}}async function gn(t,e){try{return JSON.parse(fu.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:so(t.iv)},await Qs(e,so(t.salt),t.iter),so(t.ct))))}catch{throw new Error("Wrong password.")}}var Kt=function(t,e){let a=t,c=mn[e],i=null,o=0,l=null,d=[],u={},h=function(E,H){o=a*4+17,i=(function(k){let C=new Array(k);for(let N=0;N<k;N+=1){C[N]=new Array(k);for(let z=0;z<k;z+=1)C[N][z]=null}return C})(o),s(0,0),s(o-7,0),s(0,o-7),w(),T(),A(E,H),a>=7&&v(E),l==null&&(l=ae(a,c,d)),L(l,H)},s=function(E,H){for(let k=-1;k<=7;k+=1)if(!(E+k<=-1||o<=E+k))for(let C=-1;C<=7;C+=1)H+C<=-1||o<=H+C||(0<=k&&k<=6&&(C==0||C==6)||0<=C&&C<=6&&(k==0||k==6)||2<=k&&k<=4&&2<=C&&C<=4?i[E+k][H+C]=!0:i[E+k][H+C]=!1)},f=function(){let E=0,H=0;for(let k=0;k<8;k+=1){h(!0,k);let C=lt.getLostPoint(u);(k==0||E>C)&&(E=C,H=k)}return H},T=function(){for(let E=8;E<o-8;E+=1)i[E][6]==null&&(i[E][6]=E%2==0);for(let E=8;E<o-8;E+=1)i[6][E]==null&&(i[6][E]=E%2==0)},w=function(){let E=lt.getPatternPosition(a);for(let H=0;H<E.length;H+=1)for(let k=0;k<E.length;k+=1){let C=E[H],N=E[k];if(i[C][N]==null)for(let z=-2;z<=2;z+=1)for(let Y=-2;Y<=2;Y+=1)z==-2||z==2||Y==-2||Y==2||z==0&&Y==0?i[C+z][N+Y]=!0:i[C+z][N+Y]=!1}},v=function(E){let H=lt.getBCHTypeNumber(a);for(let k=0;k<18;k+=1){let C=!E&&(H>>k&1)==1;i[Math.floor(k/3)][k%3+o-8-3]=C}for(let k=0;k<18;k+=1){let C=!E&&(H>>k&1)==1;i[k%3+o-8-3][Math.floor(k/3)]=C}},A=function(E,H){let k=c<<3|H,C=lt.getBCHTypeInfo(k);for(let N=0;N<15;N+=1){let z=!E&&(C>>N&1)==1;N<6?i[N][8]=z:N<8?i[N+1][8]=z:i[o-15+N][8]=z}for(let N=0;N<15;N+=1){let z=!E&&(C>>N&1)==1;N<8?i[8][o-N-1]=z:N<9?i[8][15-N-1+1]=z:i[8][15-N-1]=z}i[o-8][8]=!E},L=function(E,H){let k=-1,C=o-1,N=7,z=0,Y=lt.getMaskFunction(H);for(let W=o-1;W>0;W-=2)for(W==6&&(W-=1);;){for(let I=0;I<2;I+=1)if(i[C][W-I]==null){let M=!1;z<E.length&&(M=(E[z]>>>N&1)==1),Y(C,W-I)&&(M=!M),i[C][W-I]=M,N-=1,N==-1&&(z+=1,N=7)}if(C+=k,C<0||o<=C){C-=k,k=-k;break}}},q=function(E,H){let k=0,C=0,N=0,z=new Array(H.length),Y=new Array(H.length);for(let _=0;_<H.length;_+=1){let U=H[_].dataCount,K=H[_].totalCount-U;C=Math.max(C,U),N=Math.max(N,K),z[_]=new Array(U);for(let g=0;g<z[_].length;g+=1)z[_][g]=255&E.getBuffer()[g+k];k+=U;let X=lt.getErrorCorrectPolynomial(K),x=bn(z[_],X.getLength()-1).mod(X);Y[_]=new Array(X.getLength()-1);for(let g=0;g<Y[_].length;g+=1){let p=g+x.getLength()-Y[_].length;Y[_][g]=p>=0?x.getAt(p):0}}let W=0;for(let _=0;_<H.length;_+=1)W+=H[_].totalCount;let I=new Array(W),M=0;for(let _=0;_<C;_+=1)for(let U=0;U<H.length;U+=1)_<z[U].length&&(I[M]=z[U][_],M+=1);for(let _=0;_<N;_+=1)for(let U=0;U<H.length;U+=1)_<Y[U].length&&(I[M]=Y[U][_],M+=1);return I},ae=function(E,H,k){let C=tc.getRSBlocks(E,H),N=nc();for(let Y=0;Y<k.length;Y+=1){let W=k[Y];N.put(W.getMode(),4),N.put(W.getLength(),lt.getLengthInBits(W.getMode(),E)),W.write(N)}let z=0;for(let Y=0;Y<C.length;Y+=1)z+=C[Y].dataCount;if(N.getLengthInBits()>z*8)throw"code length overflow. ("+N.getLengthInBits()+">"+z*8+")";for(N.getLengthInBits()+4<=z*8&&N.put(0,4);N.getLengthInBits()%8!=0;)N.putBit(!1);for(;!(N.getLengthInBits()>=z*8||(N.put(236,8),N.getLengthInBits()>=z*8));)N.put(17,8);return q(N,C)};u.addData=function(E,H){H=H||"Byte";let k=null;switch(H){case"Numeric":k=hu(E);break;case"Alphanumeric":k=pu(E);break;case"Byte":k=gu(E);break;case"Kanji":k=mu(E);break;default:throw"mode:"+H}d.push(k),l=null},u.isDark=function(E,H){if(E<0||o<=E||H<0||o<=H)throw E+","+H;return i[E][H]},u.getModuleCount=function(){return o},u.make=function(){if(a<1){let E=1;for(;E<40;E++){let H=tc.getRSBlocks(E,c),k=nc();for(let N=0;N<d.length;N++){let z=d[N];k.put(z.getMode(),4),k.put(z.getLength(),lt.getLengthInBits(z.getMode(),E)),z.write(k)}let C=0;for(let N=0;N<H.length;N++)C+=H[N].dataCount;if(k.getLengthInBits()<=C*8)break}a=E}h(!1,f())},u.createTableTag=function(E,H){E=E||2,H=typeof H>"u"?E*4:H;let k="";k+='<table style="',k+=" border-width: 0px; border-style: none;",k+=" border-collapse: collapse;",k+=" padding: 0px; margin: "+H+"px;",k+='">',k+="<tbody>";for(let C=0;C<u.getModuleCount();C+=1){k+="<tr>";for(let N=0;N<u.getModuleCount();N+=1)k+='<td style="',k+=" border-width: 0px; border-style: none;",k+=" border-collapse: collapse;",k+=" padding: 0px; margin: 0px;",k+=" width: "+E+"px;",k+=" height: "+E+"px;",k+=" background-color: ",k+=u.isDark(C,N)?"#000000":"#ffffff",k+=";",k+='"/>';k+="</tr>"}return k+="</tbody>",k+="</table>",k},u.createSvgTag=function(E,H,k,C){let N={};typeof arguments[0]=="object"&&(N=arguments[0],E=N.cellSize,H=N.margin,k=N.alt,C=N.title),E=E||2,H=typeof H>"u"?E*4:H,k=typeof k=="string"?{text:k}:k||{},k.text=k.text||null,k.id=k.text?k.id||"qrcode-description":null,C=typeof C=="string"?{text:C}:C||{},C.text=C.text||null,C.id=C.text?C.id||"qrcode-title":null;let z=u.getModuleCount()*E+H*2,Y,W,I,M,_="",U;for(U="l"+E+",0 0,"+E+" -"+E+",0 0,-"+E+"z ",_+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',_+=N.scalable?"":' width="'+z+'px" height="'+z+'px"',_+=' viewBox="0 0 '+z+" "+z+'" ',_+=' preserveAspectRatio="xMinYMin meet"',_+=C.text||k.text?' role="img" aria-labelledby="'+$([C.id,k.id].join(" ").trim())+'"':"",_+=">",_+=C.text?'<title id="'+$(C.id)+'">'+$(C.text)+"</title>":"",_+=k.text?'<description id="'+$(k.id)+'">'+$(k.text)+"</description>":"",_+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',_+='<path d="',I=0;I<u.getModuleCount();I+=1)for(M=I*E+H,Y=0;Y<u.getModuleCount();Y+=1)u.isDark(I,Y)&&(W=Y*E+H,_+="M"+W+","+M+U);return _+='" stroke="transparent" fill="black"/>',_+="</svg>",_},u.createDataURL=function(E,H){E=E||2,H=typeof H>"u"?E*4:H;let k=u.getModuleCount()*E+H*2,C=H,N=k-H;return ku(k,k,function(z,Y){if(C<=z&&z<N&&C<=Y&&Y<N){let W=Math.floor((z-C)/E),I=Math.floor((Y-C)/E);return u.isDark(I,W)?0:1}else return 1})},u.createImgTag=function(E,H,k){E=E||2,H=typeof H>"u"?E*4:H;let C=u.getModuleCount()*E+H*2,N="";return N+="<img",N+=' src="',N+=u.createDataURL(E,H),N+='"',N+=' width="',N+=C,N+='"',N+=' height="',N+=C,N+='"',k&&(N+=' alt="',N+=$(k),N+='"'),N+="/>",N};let $=function(E){let H="";for(let k=0;k<E.length;k+=1){let C=E.charAt(k);switch(C){case"<":H+="&lt;";break;case">":H+="&gt;";break;case"&":H+="&amp;";break;case'"':H+="&quot;";break;default:H+=C;break}}return H},le=function(E){E=typeof E>"u"?2:E;let k=u.getModuleCount()*1+E*2,C=E,N=k-E,z,Y,W,I,M,_={"██":"█","█ ":"▀"," █":"▄","  ":" "},U={"██":"▀","█ ":"▀"," █":" ","  ":" "},K="";for(z=0;z<k;z+=2){for(W=Math.floor((z-C)/1),I=Math.floor((z+1-C)/1),Y=0;Y<k;Y+=1)M="█",C<=Y&&Y<N&&C<=z&&z<N&&u.isDark(W,Math.floor((Y-C)/1))&&(M=" "),C<=Y&&Y<N&&C<=z+1&&z+1<N&&u.isDark(I,Math.floor((Y-C)/1))?M+=" ":M+="█",K+=E<1&&z+1>=N?U[M]:_[M];K+=`
`}return k%2&&E>0?K.substring(0,K.length-k-1)+Array(k+1).join("▀"):K.substring(0,K.length-1)};return u.createASCII=function(E,H){if(E=E||1,E<2)return le(H);E-=1,H=typeof H>"u"?E*2:H;let k=u.getModuleCount()*E+H*2,C=H,N=k-H,z,Y,W,I,M=Array(E+1).join("██"),_=Array(E+1).join("  "),U="",K="";for(z=0;z<k;z+=1){for(W=Math.floor((z-C)/E),K="",Y=0;Y<k;Y+=1)I=1,C<=Y&&Y<N&&C<=z&&z<N&&u.isDark(W,Math.floor((Y-C)/E))&&(I=0),K+=I?M:_;for(W=0;W<E;W+=1)U+=K+`
`}return U.substring(0,U.length-1)},u.renderTo2dContext=function(E,H){H=H||2;let k=u.getModuleCount();for(let C=0;C<k;C++)for(let N=0;N<k;N++)E.fillStyle=u.isDark(C,N)?"black":"white",E.fillRect(N*H,C*H,H,H)},u};Kt.stringToBytes=function(t){let e=[];for(let r=0;r<t.length;r+=1){let n=t.charCodeAt(r);e.push(n&255)}return e};Kt.createStringToBytes=function(t,e){let r=(function(){let a=yu(t),c=function(){let l=a.read();if(l==-1)throw"eof";return l},i=0,o={};for(;;){let l=a.read();if(l==-1)break;let d=c(),u=c(),h=c(),s=String.fromCharCode(l<<8|d),f=u<<8|h;o[s]=f,i+=1}if(i!=e)throw i+" != "+e;return o})(),n=63;return function(a){let c=[];for(let i=0;i<a.length;i+=1){let o=a.charCodeAt(i);if(o<128)c.push(o);else{let l=r[a.charAt(i)];typeof l=="number"?(l&255)==l?c.push(l):(c.push(l>>>8),c.push(l&255)):c.push(n)}}return c}};var Ee={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},mn={L:1,M:0,Q:3,H:2},ct={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},lt=(function(){let t=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,r=7973,n=21522,a={},c=function(i){let o=0;for(;i!=0;)o+=1,i>>>=1;return o};return a.getBCHTypeInfo=function(i){let o=i<<10;for(;c(o)-c(e)>=0;)o^=e<<c(o)-c(e);return(i<<10|o)^n},a.getBCHTypeNumber=function(i){let o=i<<12;for(;c(o)-c(r)>=0;)o^=r<<c(o)-c(r);return i<<12|o},a.getPatternPosition=function(i){return t[i-1]},a.getMaskFunction=function(i){switch(i){case ct.PATTERN000:return function(o,l){return(o+l)%2==0};case ct.PATTERN001:return function(o,l){return o%2==0};case ct.PATTERN010:return function(o,l){return l%3==0};case ct.PATTERN011:return function(o,l){return(o+l)%3==0};case ct.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case ct.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case ct.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case ct.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+i}},a.getErrorCorrectPolynomial=function(i){let o=bn([1],0);for(let l=0;l<i;l+=1)o=o.multiply(bn([1,dt.gexp(l)],0));return o},a.getLengthInBits=function(i,o){if(1<=o&&o<10)switch(i){case Ee.MODE_NUMBER:return 10;case Ee.MODE_ALPHA_NUM:return 9;case Ee.MODE_8BIT_BYTE:return 8;case Ee.MODE_KANJI:return 8;default:throw"mode:"+i}else if(o<27)switch(i){case Ee.MODE_NUMBER:return 12;case Ee.MODE_ALPHA_NUM:return 11;case Ee.MODE_8BIT_BYTE:return 16;case Ee.MODE_KANJI:return 10;default:throw"mode:"+i}else if(o<41)switch(i){case Ee.MODE_NUMBER:return 14;case Ee.MODE_ALPHA_NUM:return 13;case Ee.MODE_8BIT_BYTE:return 16;case Ee.MODE_KANJI:return 12;default:throw"mode:"+i}else throw"type:"+o},a.getLostPoint=function(i){let o=i.getModuleCount(),l=0;for(let h=0;h<o;h+=1)for(let s=0;s<o;s+=1){let f=0,T=i.isDark(h,s);for(let w=-1;w<=1;w+=1)if(!(h+w<0||o<=h+w))for(let v=-1;v<=1;v+=1)s+v<0||o<=s+v||w==0&&v==0||T==i.isDark(h+w,s+v)&&(f+=1);f>5&&(l+=3+f-5)}for(let h=0;h<o-1;h+=1)for(let s=0;s<o-1;s+=1){let f=0;i.isDark(h,s)&&(f+=1),i.isDark(h+1,s)&&(f+=1),i.isDark(h,s+1)&&(f+=1),i.isDark(h+1,s+1)&&(f+=1),(f==0||f==4)&&(l+=3)}for(let h=0;h<o;h+=1)for(let s=0;s<o-6;s+=1)i.isDark(h,s)&&!i.isDark(h,s+1)&&i.isDark(h,s+2)&&i.isDark(h,s+3)&&i.isDark(h,s+4)&&!i.isDark(h,s+5)&&i.isDark(h,s+6)&&(l+=40);for(let h=0;h<o;h+=1)for(let s=0;s<o-6;s+=1)i.isDark(s,h)&&!i.isDark(s+1,h)&&i.isDark(s+2,h)&&i.isDark(s+3,h)&&i.isDark(s+4,h)&&!i.isDark(s+5,h)&&i.isDark(s+6,h)&&(l+=40);let d=0;for(let h=0;h<o;h+=1)for(let s=0;s<o;s+=1)i.isDark(s,h)&&(d+=1);let u=Math.abs(100*d/o/o-50)/5;return l+=u*10,l},a})(),dt=(function(){let t=new Array(256),e=new Array(256);for(let n=0;n<8;n+=1)t[n]=1<<n;for(let n=8;n<256;n+=1)t[n]=t[n-4]^t[n-5]^t[n-6]^t[n-8];for(let n=0;n<255;n+=1)e[t[n]]=n;let r={};return r.glog=function(n){if(n<1)throw"glog("+n+")";return e[n]},r.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return t[n]},r})(),bn=function(t,e){if(typeof t.length>"u")throw t.length+"/"+e;let r=(function(){let a=0;for(;a<t.length&&t[a]==0;)a+=1;let c=new Array(t.length-a+e);for(let i=0;i<t.length-a;i+=1)c[i]=t[i+a];return c})(),n={};return n.getAt=function(a){return r[a]},n.getLength=function(){return r.length},n.multiply=function(a){let c=new Array(n.getLength()+a.getLength()-1);for(let i=0;i<n.getLength();i+=1)for(let o=0;o<a.getLength();o+=1)c[i+o]^=dt.gexp(dt.glog(n.getAt(i))+dt.glog(a.getAt(o)));return bn(c,0)},n.mod=function(a){if(n.getLength()-a.getLength()<0)return n;let c=dt.glog(n.getAt(0))-dt.glog(a.getAt(0)),i=new Array(n.getLength());for(let o=0;o<n.getLength();o+=1)i[o]=n.getAt(o);for(let o=0;o<a.getLength();o+=1)i[o]^=dt.gexp(dt.glog(a.getAt(o))+c);return bn(i,0).mod(a)},n},tc=(function(){let t=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],e=function(a,c){let i={};return i.totalCount=a,i.dataCount=c,i},r={},n=function(a,c){switch(c){case mn.L:return t[(a-1)*4+0];case mn.M:return t[(a-1)*4+1];case mn.Q:return t[(a-1)*4+2];case mn.H:return t[(a-1)*4+3];default:return}};return r.getRSBlocks=function(a,c){let i=n(a,c);if(typeof i>"u")throw"bad rs block @ typeNumber:"+a+"/errorCorrectionLevel:"+c;let o=i.length/3,l=[];for(let d=0;d<o;d+=1){let u=i[d*3+0],h=i[d*3+1],s=i[d*3+2];for(let f=0;f<u;f+=1)l.push(e(h,s))}return l},r})(),nc=function(){let t=[],e=0,r={};return r.getBuffer=function(){return t},r.getAt=function(n){let a=Math.floor(n/8);return(t[a]>>>7-n%8&1)==1},r.put=function(n,a){for(let c=0;c<a;c+=1)r.putBit((n>>>a-c-1&1)==1)},r.getLengthInBits=function(){return e},r.putBit=function(n){let a=Math.floor(e/8);t.length<=a&&t.push(0),n&&(t[a]|=128>>>e%8),e+=1},r},hu=function(t){let e=Ee.MODE_NUMBER,r=t,n={};n.getMode=function(){return e},n.getLength=function(i){return r.length},n.write=function(i){let o=r,l=0;for(;l+2<o.length;)i.put(a(o.substring(l,l+3)),10),l+=3;l<o.length&&(o.length-l==1?i.put(a(o.substring(l,l+1)),4):o.length-l==2&&i.put(a(o.substring(l,l+2)),7))};let a=function(i){let o=0;for(let l=0;l<i.length;l+=1)o=o*10+c(i.charAt(l));return o},c=function(i){if("0"<=i&&i<="9")return i.charCodeAt(0)-48;throw"illegal char :"+i};return n},pu=function(t){let e=Ee.MODE_ALPHA_NUM,r=t,n={};n.getMode=function(){return e},n.getLength=function(c){return r.length},n.write=function(c){let i=r,o=0;for(;o+1<i.length;)c.put(a(i.charAt(o))*45+a(i.charAt(o+1)),11),o+=2;o<i.length&&c.put(a(i.charAt(o)),6)};let a=function(c){if("0"<=c&&c<="9")return c.charCodeAt(0)-48;if("A"<=c&&c<="Z")return c.charCodeAt(0)-65+10;switch(c){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+c}};return n},gu=function(t){let e=Ee.MODE_8BIT_BYTE,r=t,n=Kt.stringToBytes(t),a={};return a.getMode=function(){return e},a.getLength=function(c){return n.length},a.write=function(c){for(let i=0;i<n.length;i+=1)c.put(n[i],8)},a},mu=function(t){let e=Ee.MODE_KANJI,r=t,n=Kt.stringToBytes;(function(i,o){let l=n(i);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("友",38726);let a=n(t),c={};return c.getMode=function(){return e},c.getLength=function(i){return~~(a.length/2)},c.write=function(i){let o=a,l=0;for(;l+1<o.length;){let d=(255&o[l])<<8|255&o[l+1];if(33088<=d&&d<=40956)d-=33088;else if(57408<=d&&d<=60351)d-=49472;else throw"illegal char at "+(l+1)+"/"+d;d=(d>>>8&255)*192+(d&255),i.put(d,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},c},rc=function(){let t=[],e={};return e.writeByte=function(r){t.push(r&255)},e.writeShort=function(r){e.writeByte(r),e.writeByte(r>>>8)},e.writeBytes=function(r,n,a){n=n||0,a=a||r.length;for(let c=0;c<a;c+=1)e.writeByte(r[c+n])},e.writeString=function(r){for(let n=0;n<r.length;n+=1)e.writeByte(r.charCodeAt(n))},e.toByteArray=function(){return t},e.toString=function(){let r="";r+="[";for(let n=0;n<t.length;n+=1)n>0&&(r+=","),r+=t[n];return r+="]",r},e},bu=function(){let t=0,e=0,r=0,n="",a={},c=function(o){n+=String.fromCharCode(i(o&63))},i=function(o){if(o<0)throw"n:"+o;if(o<26)return 65+o;if(o<52)return 97+(o-26);if(o<62)return 48+(o-52);if(o==62)return 43;if(o==63)return 47;throw"n:"+o};return a.writeByte=function(o){for(t=t<<8|o&255,e+=8,r+=1;e>=6;)c(t>>>e-6),e-=6},a.flush=function(){if(e>0&&(c(t<<6-e),t=0,e=0),r%3!=0){let o=3-r%3;for(let l=0;l<o;l+=1)n+="="}},a.toString=function(){return n},a},yu=function(t){let e=t,r=0,n=0,a=0,c={};c.read=function(){for(;a<8;){if(r>=e.length){if(a==0)return-1;throw"unexpected end of file./"+a}let l=e.charAt(r);if(r+=1,l=="=")return a=0,-1;if(l.match(/^\s$/))continue;n=n<<6|i(l.charCodeAt(0)),a+=6}let o=n>>>a-8&255;return a-=8,o};let i=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return c},wu=function(t,e){let r=t,n=e,a=new Array(t*e),c={};c.setPixel=function(d,u,h){a[u*r+d]=h},c.write=function(d){d.writeString("GIF87a"),d.writeShort(r),d.writeShort(n),d.writeByte(128),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(255),d.writeByte(255),d.writeByte(255),d.writeString(","),d.writeShort(0),d.writeShort(0),d.writeShort(r),d.writeShort(n),d.writeByte(0);let u=2,h=o(u);d.writeByte(u);let s=0;for(;h.length-s>255;)d.writeByte(255),d.writeBytes(h,s,255),s+=255;d.writeByte(h.length-s),d.writeBytes(h,s,h.length-s),d.writeByte(0),d.writeString(";")};let i=function(d){let u=d,h=0,s=0,f={};return f.write=function(T,w){if(T>>>w)throw"length over";for(;h+w>=8;)u.writeByte(255&(T<<h|s)),w-=8-h,T>>>=8-h,s=0,h=0;s=T<<h|s,h=h+w},f.flush=function(){h>0&&u.writeByte(s)},f},o=function(d){let u=1<<d,h=(1<<d)+1,s=d+1,f=l();for(let L=0;L<u;L+=1)f.add(String.fromCharCode(L));f.add(String.fromCharCode(u)),f.add(String.fromCharCode(h));let T=rc(),w=i(T);w.write(u,s);let v=0,A=String.fromCharCode(a[v]);for(v+=1;v<a.length;){let L=String.fromCharCode(a[v]);v+=1,f.contains(A+L)?A=A+L:(w.write(f.indexOf(A),s),f.size()<4095&&(f.size()==1<<s&&(s+=1),f.add(A+L)),A=L)}return w.write(f.indexOf(A),s),w.write(h,s),w.flush(),T.toByteArray()},l=function(){let d={},u=0,h={};return h.add=function(s){if(h.contains(s))throw"dup key:"+s;d[s]=u,u+=1},h.size=function(){return u},h.indexOf=function(s){return d[s]},h.contains=function(s){return typeof d[s]<"u"},h};return c},ku=function(t,e,r){let n=wu(t,e);for(let o=0;o<e;o+=1)for(let l=0;l<t;l+=1)n.setPixel(l,o,r(l,o));let a=rc();n.write(a);let c=bu(),i=a.toByteArray();for(let o=0;o<i.length;o+=1)c.writeByte(i[o]);return c.flush(),"data:image/gif;base64,"+c},ac=Kt,vh=Kt.stringToBytes;function qt(t,e){t=String(t);let r=t[0]==="-";r&&(t=t.slice(1)),t=t.padStart(e+1,"0");let n=t.slice(0,t.length-e),a=e?t.slice(-e).replace(/0+$/,""):"";return(r?"-":"")+n.replace(/\B(?=(\d{3})+$)/g,",")+(a?"."+a:"")}var Cr=`Home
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
`;var ic=`ہوم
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
`;var sc=`होम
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
`;var cc=`الرئيسية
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
`;var lc=`خانه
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
`;var dc=`Inicio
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
`;var uc=`Início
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
`;var fc=`Accueil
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
`;var hc=`Start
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
`;var pc=`Start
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
`;var gc=`Главная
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
`;var mc=`Ana sayfa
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
`;var bc=`Beranda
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
`;var yc=`Trang chủ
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
`;var wc=`홈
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
`;var kc=`ホーム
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
`;var xc=`首页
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
`;var qh="about tech paper com sup h1 sub cta1 cta2 st_sync st_pause st_live st_off blocks about_h about_p tech_h t1h t1 t2h t2 t3h t3 n1 n2 n3 plan_h p1 p2 p3 p4 wallet_h wallet_p paper_h paper_p com_h com_p who_h who_p foot".split(" "),ho={en:"English",tl:"Filipino",ur:"اردو",hi:"हिन्दी",ar:"العربية",fa:"فارسی",es:"Español",pt:"Português",fr:"Français",de:"Deutsch",nl:"Nederlands",ru:"Русский",tr:"Türkçe",id:"Bahasa Indonesia",vi:"Tiếng Việt",ko:"한국어",ja:"日本語",zh:"中文"},vc=["ur","ar","fa"];var Ec={en:Cr,tl:oc,ur:ic,hi:sc,ar:cc,fa:lc,es:dc,pt:uc,fr:fc,de:hc,nl:pc,ru:gc,tr:mc,id:bc,vi:yc,ko:wc,ja:kc,zh:xc},po=t=>t.trimEnd().split(`
`),Tc=new Map(po(Cr).map((t,e)=>[t,e])),Ft="en",Cc=po(Cr),Re=()=>Ft;function go(t){Ft=Ec[t]?t:"en",Cc=po(Ec[Ft]),document.documentElement.lang=Ft,document.documentElement.dir=vc.includes(Ft)?"rtl":"ltr"}function Bc(){let t;try{t=localStorage.getItem("hcLang")}catch{}go(t)}var oe=(t,...e)=>{let r=Tc.get(t);return(r===void 0?t:Cc[r]).replace(/\{(\d)\}/g,(n,a)=>e[a])};var zu=t=>Tc.has(t),Tt=t=>zu(t)||Ft==="en"?oe(t):oe("Something went wrong. Please try again.");var kn=t=>document.createTextNode(t),yn="hcTickets",mo="hcNewsSeen",bo=(t,e)=>{try{return JSON.parse(localStorage.getItem(t))??e}catch{return e}},wn=(t,e)=>{try{localStorage.setItem(t,JSON.stringify(e))}catch{}},Vt=async(t,e,r={})=>{let n=await fetch("/api/desk/"+t,e?{method:"POST",headers:{"Content-Type":"application/json",...r},body:JSON.stringify(e)}:{headers:r}),a=await n.json();if(!n.ok){let c=new Error(a.error||"Something went wrong");throw c.status=n.status,c}return a},Ac=t=>new Date(t*1e3).toLocaleString(Re()==="en"?"en-GB":Re(),{calendar:"gregory",day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"});function yo(t){let e=t.toLowerCase().split(/[^a-z]+/).filter(Boolean);for(let r of[12,15,18,21,24])for(let n=0;n+r<=e.length;n++)if(Tr(e.slice(n,n+r).join(" ")))return!0;return t.split(/[^A-Za-z0-9]+/).some(r=>{if(/^(0x)?[0-9a-f]{64}$/i.test(r)||r.length<50||r.length>53)return!1;try{return Et(r),!0}catch{return!1}})}function Oc({h:t,show:e,errBox:r,busy:n}){let a=[],c={},i=()=>bo(yn,[]),o=w=>w.messages.filter(v=>v.team).length,l=()=>({news:a.filter(w=>w.id>bo(mo,0)).length,support:i().filter(w=>c[w.code]&&o(c[w.code])>(w.seen||0)).length});function d(){let w=l();for(let v of["news","support"]){let A=document.getElementById("b-"+v);A.textContent=w[v]||"",A.hidden=!w[v],w[v]&&A.setAttribute("aria-label",w[v]+" new")}document.title=(w.news+w.support?"("+(w.news+w.support)+") ":"")+"HTMLCOIN Hub"}async function u(){try{a=(await Vt("news")).news}catch{}for(let w of i().slice(0,10))try{c[w.code]=await Vt("ticket",null,{"X-Ticket":w.code})}catch(v){v.status===404&&(c[w.code]=null)}d()}let h=w=>{if(yo(w))throw new Error("Your message contains a wallet phrase or private key. Remove it. Support never needs it.")};function s(){let w=bo(mo,0),v=t("div",{},t("p",{},"Loading…"));e(t("h2",{},"News from the team"),v),u().then(()=>{v.replaceChildren(...a.length?a.map(A=>t("article",{class:"c"},A.id>w&&t("span",{class:"tag new"},"NEW"),t("b",{class:"t"},kn(A.title)),t("div",{class:"m"},Ac(A.at)),t("p",{class:"txt"},kn(A.body)))):[t("div",{class:"c"},t("p",{},"No news yet. Updates about the restart will appear here."))]),a.length&&wn(mo,a[0].id),d()})}function f(){let w=t("select",{id:"tp"},["Wallet","Node and mining","Tokens","Other"].map(k=>t("option",{value:k},k))),v=t("input",{id:"sj",maxlength:120}),A=t("textarea",{id:"ms",maxlength:4e3}),L=r(),q=t("button",{},"Send ticket");q.onclick=()=>n(q,L,async()=>{if(!v.value.trim()||!A.value.trim())throw new Error("Write a subject and a message.");h(v.value+" "+A.value);let k=await Vt("open",{topic:w.value,subject:v.value,text:A.value});wn(yn,[{code:k.code,subject:v.value.trim(),seen:0},...i()]),T(k.code,!0)});let ae=t("div"),$=t("input",{id:"tc",autocomplete:"off",spellcheck:"false",autocapitalize:"characters"}),le=r(),E=t("button",{class:"b"},"Open ticket");E.onclick=()=>n(E,le,async()=>{let k=$.value.toUpperCase().replace(/[^A-Z2-7]/g,""),C=await Vt("ticket",null,{"X-Ticket":k});i().some(N=>N.code===k)||wn(yn,[{code:k,subject:C.subject,seen:0},...i()]),T(k)});let H=()=>ae.replaceChildren(...i().length?[t("h2",{},"Your tickets"),...i().map(k=>{let C=c[k.code],N=C&&o(C)>(k.seen||0);return t("button",{class:"b pick",onclick:()=>T(k.code)},t("b",{},kn(k.subject)),t("span",{},C===null?"Removed by the team":C?N?"New reply":C.open?C.waiting?"Waiting for the team":"Answered":"Closed":""))})]:[]);H(),u().then(H),e(ae,t("h2",{},"Ask the team"),t("div",{class:"c"},t("p",{},t("b",{},"Never send your 12 words, private key or password.")," ","The team will never ask for them."),t("label",{for:"tp"},"Topic"),w,t("label",{for:"sj"},"Subject"),v,t("label",{for:"ms"},"Message"),A,L,t("div",{class:"row"},q)),t("h2",{},"Open a ticket from another device"),t("div",{class:"c"},t("label",{for:"tc"},"Ticket code"),$,le,t("div",{class:"row"},E)))}async function T(w,v){let A=r(),L;try{L=await Vt("ticket",null,{"X-Ticket":w})}catch($){return A.textContent=Tt($.message),e(t("h2",{},"Support"),t("div",{class:"c"},A,t("div",{class:"row"},t("button",{class:"b",onclick:f},"Back"),t("button",{class:"b",onclick:()=>{wn(yn,i().filter(le=>le.code!==w)),f()}},"Forget on this device"))))}c[w]=L,wn(yn,i().map($=>$.code===w?{...$,seen:o(L)}:$)),d();let q=t("textarea",{id:"rp",maxlength:4e3}),ae=t("button",{},"Send reply");ae.onclick=()=>n(ae,A,async()=>{if(!q.value.trim())throw new Error("Write a message.");h(q.value),await Vt("reply",{text:q.value},{"X-Ticket":w}),T(w)}),e(t("h2",{},kn(L.subject)),v&&t("div",{class:"c warn"},t("b",{},"Ticket sent"),t("p",{},"It is saved on this device. To read the answer on another device, keep this code. Anyone with the code can read the ticket.")),t("div",{class:"c"},t("div",{class:"m"},[oe("Ticket {0}",L.id),oe(L.topic),oe(L.open?L.waiting?"Waiting for the team":"Answered":"Closed")].join(" · ")),t("div",{class:"addr"},w.match(/.{1,5}/g).join(" "))),Pu(t,L),t("div",{class:"c"},t("label",{for:"rp"},"Your reply"),q,A,t("div",{class:"row"},ae,t("button",{class:"b",onclick:f},"Back"))))}return{news:s,support:f,poll:u}}var Pu=(t,e)=>t("div",{class:"thread"},e.messages.map(r=>t("div",{class:"msg"+(r.team?" team":"")},t("b",{},oe(r.team?"HTMLCOIN team":"Visitor")),t("span",{class:"m"},Ac(r.at)),t("p",{class:"txt"},kn(r.body)))));function Ic(t,e){let r=t(0,"M");r.addData(e),r.make();let n=r.getModuleCount(),a=8,c=4,i=document.createElement("canvas");i.className="qr",i.setAttribute("role","img"),i.setAttribute("aria-label","QR code"),i.width=i.height=(n+c*2)*a;let o=i.getContext("2d");o.fillStyle="#fff",o.fillRect(0,0,i.width,i.height),o.fillStyle="#000";for(let l=0;l<n;l++)for(let d=0;d<n;d++)r.isDark(l,d)&&o.fillRect((d+c)*a,(l+c)*a,a,a);return i}var wo={telegram:"Telegram",x:"X",facebook:"Facebook",instagram:"Instagram",linkedin:"LinkedIn",youtube:"YouTube"};var ve=t=>document.createTextNode(t),Br="hcMember",Uu=new TextEncoder,Gt=()=>{try{return JSON.parse(localStorage.getItem(Br))}catch{return null}},Nc=t=>{let e=Uu.encode(t);return e.length<253?[e.length,...e]:[253,e.length&255,e.length>>8,...e]};function Ku(t,e){let{priv:r}=t.type==="wif"?Et(t.wif):pn(t.words,t.pass,t.index),n=rt(rt(new Uint8Array([...Nc(`HTMLCOIN Signed Message:
`),...Nc(e)]))),a=Er.sign(n,r,{prehash:!1,format:"recovered"}),c=t.type!=="wif"||Et(t.wif).compressed;return a[0]+=27+(c?4:0),btoa(String.fromCharCode(...a))}var Hc=t=>t?new Date(t+"T00:00:00Z").toLocaleDateString(Re()==="en"?"en-GB":Re(),{calendar:"gregory",timeZone:"UTC",day:"numeric",month:"short",year:"numeric"}):"",qu=["Dog","Cat","Bird","Rabbit","Horse","Other"];function Lc({h:t,show:e,errBox:r,busy:n,load:a,qr:c}){let i=null,o=async(I,M)=>{let _=Gt(),U=await fetch("/api/m/"+I,{headers:{"X-Member":_?_.key:"",...M?{"Content-Type":"application/json"}:{}},...M?{method:"POST",body:JSON.stringify(M)}:{}}),K=await U.json();if(U.ok)return K;throw U.status===401&&_&&(localStorage.removeItem(Br),i&&i()),new Error(K.error||"Something went wrong. Please try again.")},l=(I,M,_,U={})=>{let{area:K,...X}=U,Z=t(K?"textarea":"input",{id:I,...X});return Z.value=_||"",[t("label",{for:I},M),Z]},d=(I,M,_)=>{let U=t("input",{type:"checkbox",id:I});return U.checked=!!_,t("label",{class:"ck",for:I},U,t("span",{},M))},u=I=>document.getElementById(I).value.trim(),h=I=>document.getElementById(I).checked,s=I=>{if(yo(Object.values(I).filter(M=>typeof M=="string"&&M.length<2e3).join(` 
 `)))throw new Error("Your message contains a wallet phrase or private key. Remove it. Support never needs it.");return I};function f(I){i=()=>f(I);let M=a(),_=t("h2",{},"Sign in with your wallet");if(!M)return e(_,t("div",{class:"c"},t("p",{},"Create or open a wallet first."),t("div",{class:"row"},t("button",{onclick:()=>{location.hash="wallet"}},"Wallet"))));let U=t("input",{id:"pw",type:"password",autocomplete:"current-password"}),K=r(),X=t("button",{},"Sign in");X.onclick=()=>n(X,K,async()=>{let Z=await gn(M.box,U.value),{code:x}=await o("code"),g=`HTMLCOIN sign-in
Site: ${location.host}
Address: ${M.address}
Code: ${x}
This does not move any coins.`;localStorage.setItem(Br,JSON.stringify(await o("login",{address:M.address,code:x,signature:Ku(Z,g)}))),I()}),e(_,t("div",{class:"c"},t("p",{},"Your wallet signs a short message to prove the address is yours. No coins move and no fee is paid."),t("div",{class:"addr"},ve(M.address)),t("label",{for:"pw"},"Password"),U,K,t("div",{class:"row"},X)))}let T=I=>{let M=Gt(),_=a();return M&&(!_||_.address===M.address)?(i=()=>f(I),!0):(f(I),!1)},w=I=>t("div",{class:"row"},t("button",{class:"b",onclick:async()=>{await o("logout",{}).catch(()=>{}),localStorage.removeItem(Br),I()}},"Sign out"));function v(I){let M,_=t("img",{class:"ph",alt:""}),U=t("input",{type:"file",id:"photo",accept:"image/jpeg,image/png,image/webp"}),K=r(),X=t("button",{class:"b",onclick:()=>{M=null,U.value="",Z("")}},"Remove photo"),Z=x=>{_.hidden=X.hidden=!x,x&&(_.src=x)};return U.onchange=async()=>{K.textContent="";let x=U.files[0];if(x)try{let g=await createImageBitmap(x),p=Math.min(1,700/Math.max(g.width,g.height)),m=t("canvas",{width:Math.max(1,Math.round(g.width*p)),height:Math.max(1,Math.round(g.height*p))}),b=m.getContext("2d");b.fillStyle="#fff",b.fillRect(0,0,m.width,m.height),b.drawImage(g,0,0,m.width,m.height);let O=.86,S;do S=m.toDataURL("image/jpeg",O),O-=.15;while(S.length>38e4&&O>.2);M=S.split(",")[1],Z(S)}catch{U.value="",K.textContent=oe("This photo cannot be used. Choose a JPG or PNG picture.")}},Z(I),{el:[t("label",{for:"photo"},"Photo"),_,U,K,X],get:()=>M===void 0?{}:{photo:M}}}let A=I=>{let M=t("button",{class:"b"},"Copy link");return M.onclick=async()=>{try{await navigator.clipboard.writeText(I),M.textContent=oe("Copied")}catch{M.textContent=oe("Select and copy it by hand")}setTimeout(()=>{M.textContent=oe("Copy link")},1800)},M},L=I=>t("div",{class:"c"},c(I),t("div",{class:"addr"},ve(I)),t("div",{class:"row"},t("a",{class:"btn",href:I},"View page"),A(I))),q=I=>e(t("div",{class:"c"},t("p",{class:"err",role:"alert"},Tt(I.message))));async function ae(I){if(!T(ae))return;e(t("h2",{},"Digital card"),t("p",{},"Loading…"));let M;try{M=(await o("card")).card}catch(p){return Gt()?q(p):null}let _=M||{},U=v(_.photo),K=r(),X=t("button",{},"Save"),Z=p=>(p||"").replace(/^https:\/\/(www\.)?/,""),x=t("div",{class:"cols"},[0,1,2,3,4,5].map(p=>{let m=t("input",{type:"radio",name:"col",value:p,"aria-label":oe("Colour")+" "+(p+1)});return m.checked=p===(_.color||0),t("label",{class:"th"+p},m)}));X.onclick=()=>n(X,K,async()=>{let p={slug:u("slug").toLowerCase(),color:x.querySelector("input:checked").value,showAddress:h("sa")};for(let m of["name","role","company","bio","phone","email","web","city",...Object.keys(wo)])p[m]=u("f-"+m);if(!p.name)throw new Error("Write a name.");await o("card",{...s(p),...U.get()}),ae(!0)});let g=(p,m,b)=>l("f-"+p,m,_[p],b);e(t("h2",{},"Digital card"),I&&t("div",{class:"c warn",role:"status"},t("b",{},"Saved")),M&&L(location.origin+"/c/"+M.slug),t("div",{class:"c"},t("p",{class:"m"},"Anyone with the link can see this page. Add only what you want to share."),U.el,g("name","Name",{maxlength:80}),g("role","Job or title",{maxlength:80}),g("company","Company",{maxlength:80}),g("bio","About",{area:!0,maxlength:600}),g("phone","Phone",{type:"tel",maxlength:30}),g("email","Email",{type:"email",maxlength:120}),g("web","Website",{maxlength:200}),g("city","City",{maxlength:60}),Object.entries(wo).map(([p,m])=>l("f-"+p,ve(m),Z(_[p]),{maxlength:200,autocapitalize:"none"})),l("slug","Card link",_.slug,{maxlength:40,autocapitalize:"none",spellcheck:"false"}),t("p",{class:"m"},"Use 3 to 40 small letters, numbers or dashes."),t("p",{class:"lb"},"Colour"),x,d("sa","Show my HTMLCOIN address",_.address),K,t("div",{class:"row"},X,M&&t("button",{class:"b",onclick:()=>{confirm(oe("Delete this for good?"))&&n(X,K,async()=>{await o("card",{remove:1}),ae()})}},"Delete"))),w(ae))}async function $(){let I=t("div");fetch("/api/m/lost").then(X=>X.json()).then(X=>I.replaceChildren(...X.pets.length?X.pets.map(Z=>t("a",{class:"c petrow",href:"/p/"+Z.tag},Z.photo&&t("img",{src:Z.photo,alt:"",loading:"lazy"}),t("span",{},t("b",{},ve(Z.name)),t("span",{class:"m"},ve([oe(Z.kind),Z.breed,Z.city].filter(Boolean).join(", ")))))):[t("div",{class:"c"},"No pets are marked as lost.")])).catch(()=>{});let M=Gt(),_=a(),U=[t("h2",{},"Lost pets"),I];if(i=()=>$(),!M||_&&_.address!==M.address)return e(t("h2",{},"Pets"),t("div",{class:"c"},t("p",{},"Keep health records and make a page that helps if a pet gets lost."),t("div",{class:"row"},t("button",{onclick:()=>f($)},"Sign in with your wallet"))),U);let K;try{K=(await o("pets")).pets}catch(X){return Gt()?q(X):null}e(t("h2",{},"Pets"),K.map(X=>t("button",{class:"b pick petrow",onclick:()=>E(X)},X.photo&&t("img",{src:X.photo,alt:""}),t("span",{},t("b",{},ve(X.name)),t("span",{},ve([oe(X.kind),X.breed,X.lost?oe("LOST"):""].filter(Boolean).join(", ")))))),t("div",{class:"row"},K.length<5&&t("button",{onclick:()=>E(null)},"Add a pet")),w($),U)}let le=async I=>{let M=(await o("pets")).pets.find(_=>_.id===I);M?E(M):$()};function E(I){let M=I||{kind:"Dog"},_=v(M.photo),U=r(),K=t("button",{},"Save"),X=t("select",{id:"pk"},qu.map(b=>t("option",{value:b},b)));X.value=M.kind,K.onclick=()=>n(K,U,async()=>{let b={kind:X.value,showPhone:h("sp"),lost:h("lo")};for(let O of["name","breed","born","city","phone","bio"])b[O]=u("p-"+O);if(!b.name)throw new Error("Write a name.");await o("pet",{...s(b),..._.get(),...I?{id:I.id}:{}}),I?await le(I.id):$()});let Z=(b,O,S)=>l("p-"+b,O,M[b],S),x=t("div",{class:"c"},t("p",{class:"m"},"Anyone with the link can see this page. Add only what you want to share."),_.el,Z("name","Name",{maxlength:60}),t("label",{for:"pk"},"Animal"),X,Z("breed","Breed",{maxlength:60}),Z("born","Date of birth",{type:"date"}),Z("city","City",{maxlength:60}),Z("bio","About",{area:!0,maxlength:600}),Z("phone","Phone",{type:"tel",maxlength:30}),d("sp","Show my phone number on the pet's page",M.showPhone),d("lo","This pet is lost",M.lost),U,t("div",{class:"row"},K,t("button",{class:"b",onclick:$},"Back"),I&&t("button",{class:"b",onclick:()=>{confirm(oe("Delete this for good?"))&&n(K,U,async()=>{await o("pet",{id:I.id,remove:1}),$()})}},"Delete")));if(!I)return e(t("h2",{},"Add a pet"),x);let g=r(),p=t("button",{},"Add"),m=t("select",{id:"rk"},["Vaccination","Vet visit","Medicine","Other"].map(b=>t("option",{value:b},b)));p.onclick=()=>n(p,g,async()=>{await o("record",s({pet:I.id,kind:m.value,title:u("rt"),date:u("rd"),due:u("ru")})),await le(I.id)}),e(t("h2",{},ve(I.name)),L(location.origin+"/p/"+I.tag),x,t("h2",{},"Health records"),t("div",{class:"c"},t("p",{class:"m"},"Only you can see these records."),I.records.map(b=>t("div",{class:"tok"},t("span",{},t("b",{},ve(b.title)),t("br"),t("span",{class:"m"},ve([oe(b.kind),Hc(b.date),b.due&&oe("Next date")+": "+Hc(b.due)].filter(Boolean).join(", ")))),t("button",{class:"b sm",onclick:()=>n(p,g,async()=>{await o("record",{pet:I.id,remove:b.id}),await le(I.id)})},"Delete"))),t("label",{for:"rk"},"Health records"),m,l("rt","Details","",{maxlength:120}),l("rd","Date","",{type:"date"}),l("ru","Next date","",{type:"date"}),g,t("div",{class:"row"},p)))}let H={service:["Services","I offer a service"],job:["Jobs","I need someone for a job"],sale:["For sale","I am selling something"]},k=["Design","Programming","Writing","Translation","Marketing","Electronics","Home and garden","Clothes","Other"],C=I=>[oe(H[I.type][0]),oe(I.cat),I.city].filter(Boolean).join(", ");async function N(){i=()=>N(),e(t("h2",{},"Services, jobs and items for sale"),t("p",{},"Loading…"));let I;try{I=(await(await fetch("/api/m/market")).json()).items}catch(Z){return q(Z)}let M="",_=t("div"),U=t("input",{id:"mq",type:"search",placeholder:oe("Search"),"aria-label":oe("Search")}),K=t("div",{class:"row"}),X=()=>{for(let g of K.children){let p=g.dataset.t===M;g.className=p?"sm":"b sm",g.setAttribute("aria-pressed",p)}let Z=U.value.trim().toLowerCase(),x=I.filter(g=>(!M||g.type===M)&&(!Z||(g.title+" "+g.about+" "+g.city+" "+oe(g.cat)).toLowerCase().includes(Z)));_.replaceChildren(...x.length?x.map(g=>t("a",{class:"c petrow",href:"/l/"+g.tag},g.photo&&t("img",{src:g.photo,alt:"",loading:"lazy"}),t("span",{},t("b",{},ve(g.title)),t("span",{class:"m"},ve(C(g))),t("span",{class:"pr"},g.price?ve(g.price):"Price to be agreed")))):[t("div",{class:"c"},"No listings here yet.")])};for(let[Z,x]of[["","Market"],...Object.entries(H).map(([g,p])=>[g,p[0]])])K.append(t("button",{"data-t":Z,onclick:()=>{M=Z,X()}},x));U.oninput=X,e(t("h2",{},"Services, jobs and items for sale"),t("div",{class:"row"},t("button",{onclick:()=>z()},"My listings")),K,t("p",{},U),_,t("p",{class:"m"},"HTMLCOIN does not hold payments or check listings. Do not pay a stranger in advance.")),X()}async function z(){if(!T(z))return;let I;try{I=(await o("listings")).items}catch(M){return Gt()?q(M):null}e(t("h2",{},"My listings"),I.map(M=>t("button",{class:"b pick petrow",onclick:()=>Y(M)},M.photo&&t("img",{src:M.photo,alt:""}),t("span",{},t("b",{},ve(M.title)),t("span",{},ve(M.until*1e3<Date.now()?oe("Closed"):C(M)))))),t("div",{class:"row"},I.length<10&&t("button",{onclick:()=>Y(null)},"Add a listing"),t("button",{class:"b",onclick:N},"Back")),t("p",{class:"m"},"A listing closes by itself after 60 days."),w(N))}function Y(I){let M=I||{type:"service",cat:"Design"},_=v(M.photo),U=r(),K=t("button",{},"Save"),X=(p,m,b)=>{let O=t("select",{id:p},m.map(([S,R])=>t("option",{value:S},R)));return O.value=b,O},Z=X("lt",Object.entries(H).map(([p,m])=>[p,m[1]]),M.type),x=X("lc",k.map(p=>[p,p]),M.cat),g=(p,m,b)=>l("l-"+p,m,p==="telegram"?(M[p]||"").replace("https://t.me/","@"):M[p],b);K.onclick=()=>n(K,U,async()=>{let p={type:Z.value,cat:x.value};for(let m of["title","about","price","city","telegram","email","phone"])p[m]=u("l-"+m);if(!p.title||!p.about)throw new Error("Write a title and a description.");await o("listing",{...s(p),..._.get(),...I?{id:I.id}:{}}),z()}),e(t("h2",{},I?ve(I.title):"Add a listing"),I&&L(location.origin+"/l/"+I.tag),t("div",{class:"c"},t("p",{class:"m"},"Do not list anything illegal, weapons, drugs, adult content or investment offers."),t("label",{for:"lt"},"Topic"),Z,t("label",{for:"lc"},"Category"),x,g("title","Title",{maxlength:90}),g("about","Details",{area:!0,maxlength:1500}),g("price","Price",{maxlength:40}),g("city","City",{maxlength:60}),_.el,t("h3",{},"Contact"),t("p",{class:"m"},"Only signed-in members can see your contact details."),g("telegram",ve("Telegram"),{maxlength:80,autocapitalize:"none"}),g("email","Email",{type:"email",maxlength:120}),g("phone","Phone",{type:"tel",maxlength:30}),U,t("div",{class:"row"},K,t("button",{class:"b",onclick:z},"Back"),I&&t("button",{class:"b",onclick:()=>{confirm(oe("Delete this for good?"))&&n(K,U,async()=>{await o("listing",{id:I.id,remove:1}),z()})}},"Delete"))))}function W(){let I=()=>{let M=null;try{M=sessionStorage.getItem("hcBack"),sessionStorage.removeItem("hcBack")}catch{}location.href=/^\/l\/[0-9a-f]{10}$/.test(M||"")?M:"/app#market"};T(I)&&I()}return{card:ae,pets:$,market:N,signin:W}}var Or=null;try{let t=new URL(location.href),e=t.searchParams.get("link");e&&(sessionStorage.setItem("hcLink",e),t.searchParams.delete("link"),history.replaceState(null,"",t)),Or=e||sessionStorage.getItem("hcLink")}catch{}var Fu=()=>{Or=null;try{sessionStorage.removeItem("hcLink")}catch{}},Eo="htmlcoinWallet1",Vu=document.getElementById("main"),y=(t,e,...r)=>{let n=document.createElement(t);for(let[a,c]of Object.entries(e||{}))a.startsWith("on")?n.addEventListener(a.slice(2),c):a==="class"?n.className=c:c===!0?n.setAttribute(a,""):c!==!1&&c!=null&&n.setAttribute(a,c);return n.append(...r.flat(9).filter(a=>a!=null&&a!==!1).map(a=>typeof a=="string"?oe(a):a)),n},Ue=t=>document.createTextNode(t),Te=(...t)=>Vu.replaceChildren(...t.flat(9).filter(Boolean)),xo=t=>Number(t).toLocaleString("en-US"),vo=t=>new Date(t*1e3).toLocaleDateString(Re()==="en"?"en-GB":Re(),{calendar:"gregory",day:"numeric",month:"long",year:"numeric"}),To=()=>{try{let t=JSON.parse(localStorage.getItem(Eo));return t&&t.address&&t.box?t:null}catch{return null}},xn=async t=>{let e=await fetch(t),r=await e.json();if(!e.ok)throw new Error(r.error||"Something went wrong");return r},vn=null,ko="home",Bt=null,$e=async(t,e,r)=>{e.textContent="",t.disabled=!0;try{await r()}catch(n){e.textContent=Tt(n.message)}t.disabled=!1},Ze=()=>y("p",{class:"err",role:"alert"}),Mc={syncing:["Copying the chain","SYNCING"],paused:["Chain is paused","PAUSED"],live:["Chain is running","LIVE"],offline:["Node is offline","OFFLINE"]};function Rc(){let t=vn;if(!t)return y("div",{class:"c"},"Loading…");let[e,r]=Mc[t.state]||Mc.offline,n=t.height?Math.min(100,t.height/t.target*100):0,a=y("i");return a.style.width=n+"%",y("div",{class:"c"},y("span",{class:"tag"+(t.state==="live"?" live":"")},r),y("b",{class:"t"},e),t.height?[y("div",{class:"big"},xo(t.height)),y("div",{class:"m"},oe("of {0} blocks",xo(t.target))),y("div",{class:"bar",role:"img","aria-label":n.toFixed(1)+" percent copied"},a),y("div",{class:"m"},oe("{0}% copied. Latest block here: {1}. Connected nodes: {2}.",n.toFixed(1),vo(t.tipTime),t.peers))]:y("p",{class:"m"},"We cannot reach the node right now."),t.state==="paused"&&y("p",{class:"m"},"No new blocks are arriving, so payments cannot be confirmed yet."))}function Gu(){let t=y("input",{id:"look",autocomplete:"off",spellcheck:"false",placeholder:"H…"}),e=Ze(),r=y("div"),n=y("button",{},"Check balance");n.onclick=()=>$e(n,e,async()=>{r.replaceChildren();let a=t.value.trim();if(!fo(a))throw new Error("This is not an HTMLCOIN address.");r.replaceChildren(await _c(a))}),Te(y("h2",{},"Network"),y("div",{id:"net"},Rc()),y("h2",{},"Start here"),y("div",{class:"grid"},Yt("#wallet","Wallet",To()?"Open your wallet and see your assets.":"Create a wallet, or open your old one with its 12 words.","TEST","new"),Yt("#tokens","HRC20 tokens","SVM, CDEX","HRC20","new"),Yt("#market","Market","Services, jobs and items for sale","NEW","new"),Yt("#card","Digital card","Share your contact details with one link or QR code.","NEW","new"),Yt("#pets","Pets","Keep health records and make a page that helps if a pet gets lost.","NEW","new"),Yt("#spin","Lucky Spin","Try the wheel for free. No coins are used.","DEMO","new")),y("h2",{},"Check any address"),y("div",{class:"c"},y("label",{for:"look"},"HTMLCOIN address"),t,y("div",{class:"row"},n),e,r))}var Yt=(t,e,r,n,a)=>y("a",{class:"c",href:t},y("span",{class:"tag "+a},n),y("b",{class:"t"},e),y("div",{class:"m"},r)),Ir=t=>t.state==="syncing"?oe("Not final. Our node has copied blocks up to {0}, so newer coins are not counted yet.",t.tipTime?vo(t.tipTime):"…"):t.state==="paused"?oe("Balance on {0}, the latest block we have.",vo(t.tipTime)):t.state==="offline"?"The node is offline, so this may be old.":"";async function _c(t){let e=await xn("/api/address/"+t),r=fo(t),n=y("div");return r.kind==="key"&&xn("/api/tokens/"+r.hash).then(a=>n.replaceChildren(...Zu(a))).catch(()=>n.replaceChildren(y("p",{class:"m"},"Token balances could not be loaded."))),y("div",{},y("div",{class:"big"},qt(e.balance,8)+" HTML"),e.immature!=="0"&&y("div",{class:"m"},oe("Still maturing from staking or mining: {0} HTML",qt(e.immature,8))),Ir(e)&&y("p",{class:"m"},Ir(e)),n)}function ut(){Bt=null;let t=To();if(!window.isSecureContext||!crypto.subtle)return Te(y("div",{class:"c warn"},y("b",{},"Open this page with https"),y("p",{},"The wallet needs a secure connection before it can create keys.")));if(t)return zc(t);Te(y("h2",{},"Your HTMLCOIN wallet"),y("div",{class:"c"},y("p",{},"The wallet is made on this device. Your phrase and keys are never sent to us."),y("div",{class:"row"},y("button",{onclick:jc},"Create new wallet"),y("button",{class:"b",onclick:()=>Nr()},"I already have a wallet"))),y("div",{class:"c warn"},y("b",{},"Test version"),y("p",{},"You can receive and view coins. Sending opens after the chain is running again. Do not move large amounts here yet.")))}function jc(){Bt=Zs();let t=Bt.split(" ");Te(y("h2",{},"Write down these 12 words"),y("div",{class:"c"},y("p",{},"Write them on paper, in this order. Anyone with these words can take your coins. If you lose them, nobody can bring the wallet back."),y("ol",{class:"words"},t.map((e,r)=>y("li",{},y("span",{},String(r+1)),Ue(e)))),y("div",{class:"row"},y("button",{onclick:Yu},"I wrote them down"),y("button",{class:"b",onclick:ut},"Cancel"))))}function Yu(){let t=Bt.split(" "),e=crypto.getRandomValues(new Uint32Array(12)),r=[...t.keys()].sort((i,o)=>e[i]-e[o]).slice(0,3).sort((i,o)=>i-o),n=Ze(),a=r.map(i=>y("input",{id:"w"+i,autocomplete:"off",autocapitalize:"none",spellcheck:"false"})),c=()=>{if(r.every((i,o)=>uo(a[o].value)===t[i])){let i=Bt;Co({type:"words",words:i,pass:"",index:0},pn(i).address)}else n.textContent=oe("One of the words does not match your paper. Check and try again.")};Te(y("h2",{},"Check your words"),y("div",{class:"c"},r.map((i,o)=>[y("label",{for:"w"+i},oe("Word number {0}",i+1)),a[o]]),n,y("div",{class:"row"},y("button",{onclick:c},"Continue"),y("button",{class:"b",onclick:jc},"Start again"))))}function Co(t,e){let r=y("input",{id:"p1",type:"password",autocomplete:"new-password"}),n=y("input",{id:"p2",type:"password",autocomplete:"new-password"}),a=Ze(),c=y("button",{},"Save wallet");c.onclick=()=>$e(c,a,async()=>{if(r.value.length<10)throw new Error("Use at least 10 characters.");if(r.value!==n.value)throw new Error("The two passwords are different.");let i={address:e,box:await Ws(t,r.value)};localStorage.setItem(Eo,JSON.stringify(i)),Bt=null,zc(i)}),Te(y("h2",{},"Lock this device"),y("div",{class:"c"},y("p",{},"This password protects the wallet on this device only. Your 12 words or private key can still open the wallet anywhere."),y("label",{for:"p1"},"New password"),r,y("label",{for:"p2"},"Same password again"),n,a,y("div",{class:"row"},c,y("button",{class:"b",onclick:ut},"Cancel"))))}function Nr(t){let e=Ze(),r=y("button",{},"Continue");if(t){let c=y("input",{id:"k",type:"password",autocomplete:"off"});return r.onclick=()=>$e(r,e,async()=>{let i;try{i=Et(c.value)}catch{throw new Error("This is not an HTMLCOIN private key.")}Co({type:"wif",wif:c.value.trim()},i.address)}),Te(y("h2",{},"Open with a private key"),y("div",{class:"c"},y("label",{for:"k"},"Private key (WIF)"),c,e,y("div",{class:"row"},r,y("button",{class:"b",onclick:()=>Nr()},"Use 12 words"))))}let n=y("textarea",{id:"ph",autocomplete:"off",autocapitalize:"none",spellcheck:"false"}),a=y("input",{id:"op",type:"password",autocomplete:"off"});r.onclick=()=>$e(r,e,async()=>{let c=uo(n.value);if(!Tr(c))throw new Error("These words are not a valid phrase. Check the spelling and the order.");await new Promise(i=>setTimeout(i,20)),$u(c,a.value)}),Te(y("h2",{},"Open your old wallet"),y("div",{class:"c"},y("label",{for:"ph"},"Your 12 words"),n,y("label",{for:"op"},"Old web wallet password"),a,y("p",{class:"m"},"Leave this empty if your words came from the mobile wallet or from this site. The old HTMLCOIN web wallet mixed its password into the phrase, so without it a different, empty wallet opens."),e,y("div",{class:"row"},r,y("button",{class:"b",onclick:()=>Nr(!0)},"Use a private key"),y("button",{class:"b",onclick:ut},"Cancel"))))}function $u(t,e){let r=y("div");for(let n=0;n<10;n++){let{address:a}=pn(t,e,n),c=y("b",{},"…");r.append(y("button",{class:"b pick",onclick:()=>Co({type:"words",words:t,pass:e,index:n},a)},y("span",{},a),c)),xn("/api/address/"+a).then(i=>{c.textContent=qt(i.balance,8)}).catch(()=>{c.textContent="?"})}Te(y("h2",{},"Choose your address"),y("div",{class:"c"},y("p",{},"The web wallet used the first address. The mobile wallet could use any of these ten."),vn&&vn.state==="syncing"&&y("p",{class:"m"},"Balances are not final until the chain copy is finished."),r,y("div",{class:"row"},y("button",{class:"b",onclick:()=>Nr()},"Back"))))}function Zu(t){let e=a=>y("div",{class:"tok"},y("span",{},Ue(a.name)),y("b",{},Ue(qt(a.balance,a.decimals)+" "+a.symbol))),r=t.tokens.filter(a=>a.balance!=="0"),n=r.filter(a=>!a.listed);return[y("h3",{},"HRC20 tokens"),r.length?r.filter(a=>a.listed).map(e):y("p",{class:"m"},"No HRC20 tokens were found at this address."),n.length>0&&[y("p",{class:"m"},"Other tokens, not checked by the team"),n.map(e)],!t.complete&&y("p",{class:"m"},"The token search is still running, so some tokens may be missing.")].flat(9).filter(Boolean)}function Xu(t){if(!Or)return null;let e=Ze(),r=y("button",{},"Connect to the bot"),n=y("div",{class:"c warn"},y("p",{class:"addr"},Ue(t.address)),r,e);return r.onclick=()=>$e(r,e,async()=>{let a=await fetch("/api/link",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code:Or,address:t.address})});if(!a.ok)throw new Error((await a.json()).error);Fu(),n.replaceChildren(y("b",{},"Connected. You can go back to the chat.")),Ao()&&setTimeout(()=>ft("web_app_close"),1200)}),n}var Dc=t=>Ic(ac,t);function zc(t){let e=y("div",{},"Loading balance…"),r=Ze(),n=y("button",{class:"b"},"Refresh"),a=()=>$e(n,r,async()=>e.replaceChildren(await _c(t.address)));n.onclick=a;let c=y("button",{onclick:async()=>{try{await navigator.clipboard.writeText(t.address),c.textContent=oe("Copied")}catch{c.textContent=oe("Select and copy it by hand")}setTimeout(()=>{c.textContent=oe("Copy address")},1800)}},"Copy address");Te(Xu(t),y("h2",{},"Your assets"),y("div",{class:"c"},e,r,y("div",{class:"row"},n,y("button",{disabled:!0},"Send"))),y("p",{class:"m"},"Sending opens after the chain is running again."),y("h2",{},"Receive"),y("div",{class:"c"},Dc(t.address),y("div",{class:"addr"},t.address),c),y("h2",{},"Backup and safety"),y("div",{class:"c"},y("div",{class:"row"},y("button",{class:"b",onclick:()=>Ju(t)},"Show my backup"),y("button",{class:"b",onclick:()=>Qu(t)},"Remove from this device")))),a()}function Pc(t,e,r,n,a){let c=y("input",{id:"pw",type:"password",autocomplete:"current-password"}),i=Ze(),o=y("button",{},r);o.onclick=()=>$e(o,i,()=>n(c.value)),Te(y("h2",{},t),y("div",{class:"c warn"},y("p",{},e),a,y("label",{for:"pw"},"Password"),c,i,y("div",{class:"row"},o,y("button",{class:"b",onclick:ut},"Back"))))}var Ju=t=>Pc("Show my backup","Make sure nobody can see your screen. Never type these words on another website or send them to anyone.","Show",async e=>{let r=await gn(t.box,e),n=setTimeout(()=>{document.getElementById("bk")&&ut()},6e4);Te(y("h2",{},"Your backup"),y("div",{class:"c",id:"bk"},r.type==="wif"?y("div",{class:"addr"},r.wif):y("ol",{class:"words"},r.words.split(" ").map((a,c)=>y("li",{},y("span",{},String(c+1)),Ue(a)))),r.pass&&y("p",{},"You also need the old web wallet password that you typed when you opened this wallet."),r.index>0&&y("p",{},oe("Address number {0} in the list.",r.index+1)),y("p",{class:"m"},"This closes by itself after one minute."),y("div",{class:"row"},y("button",{onclick:()=>{clearTimeout(n),ut()}},"Hide"))))}),Qu=t=>{let e=y("input",{type:"checkbox",id:"ck"});Pc("Remove from this device","The wallet is deleted from this browser. You can open it again only with your 12 words or private key.","Remove",async r=>{if(!e.checked)throw new Error("Please confirm that you have your backup.");await gn(t.box,r),localStorage.removeItem(Eo),ut()},y("label",{class:"ck",for:"ck"},e,"I have my backup on paper"))};function Wu(){let e=y("canvas",{width:680,height:680,role:"img","aria-label":"Wheel with ten demo players"}),r=e.getContext("2d"),n=340,a=["#ffd034","#3d4fae","#cfe9f5","#7b3f9e","#0793b8"],c=["#231a00","#fff","#1c2350","#fff","#fff"];for(let d=0;d<10;d++){let u=d*2*Math.PI/10-Math.PI/2,h=u+2*Math.PI/10;r.beginPath(),r.moveTo(n,n),r.arc(n,n,n-8,u,h),r.fillStyle=a[d%5],r.fill(),r.strokeStyle="#fff",r.lineWidth=5,r.stroke(),r.save(),r.translate(n,n),r.rotate((u+h)/2),r.fillStyle=c[d%5],r.font="700 32px system-ui,sans-serif",r.textAlign="right",r.textBaseline="middle",r.fillText(d?String(d+1):oe("You"),n-36,0),r.restore()}r.beginPath(),r.arc(n,n,46,0,7),r.fillStyle="#fff",r.fill();let i=0,o=y("p",{role:"status"},"Ten demo players, one winner."),l=y("button",{},"Spin for free");l.onclick=()=>{l.disabled=!0,o.textContent=oe("Spinning…");let d=new Uint32Array(1);do crypto.getRandomValues(d);while(d[0]>=4294967290);let u=d[0]%10,h=360-(u+.5)*36;i+=360*5+(h-i%360+360)%360,e.style.transform="rotate("+i+"deg)",setTimeout(()=>{o.textContent=u?oe("Player {0} wins this demo round.",u+1):oe("You win this demo round!"),l.disabled=!1},matchMedia("(prefers-reduced-motion:reduce)").matches?50:4600)},Te(y("h2",{},"Lucky Spin demo"),y("div",{class:"c"},y("div",{class:"wheel"},e),o,l),y("p",{class:"m"},"This is only a demo. No coins are paid or won. Rounds with HTMLCOIN are not open."))}var Hr=Oc({h:y,show:Te,errBox:Ze,busy:$e});async function e0(){let t=y("div",{},y("p",{},"Loading…"));Te(y("h2",{},"HRC20 tokens"),t);try{let e=await xn("/api/hrc20"),r=n=>n===null?"…":typeof n=="number"?xo(n):n;t.replaceChildren(...e.tokens.map(n=>y("article",{class:"c token"},y("div",{class:"thead"},y("span",{class:"coin"},Ue(n.symbol.slice(0,1))),y("div",{},y("b",{class:"t"},Ue(n.name)),y("div",{class:"m"},Ue(n.symbol))),y("div",{class:"price"},"No market price")),n.supply===null?y("p",{class:"m"},"Our node has not reached this token yet."):y("dl",{},[["Total supply",qt(n.supply,n.decimals)+" "+n.symbol],["Holders",r(n.holders)],["Transfers",r(n.transfers)]].map(([a,c])=>y("div",{},y("dt",{},a),y("dd",{},Ue(c))))),y("div",{class:"m"},"Contract"),y("div",{class:"addr"},Ue(n.contract)))),y("p",{class:"m"},"We have no trading price for this token, so no market value is shown."),Ir(e)&&y("p",{class:"m"},Ir(e))||"")}catch(e){t.replaceChildren(y("p",{class:"err",role:"alert"},Tt(e.message)))}}var Ar=Lc({h:y,show:Te,errBox:Ze,busy:$e,load:To,qr:Dc}),Sc={home:Gu,wallet:ut,tokens:e0,card:()=>Ar.card(),pets:()=>Ar.pets(),market:()=>Ar.market(),signin:()=>Ar.signin(),spin:Wu,news:Hr.news,support:Hr.support};function Bo(){ko=Sc[location.hash.slice(1)]?location.hash.slice(1):"home";for(let t of document.querySelectorAll("#nav a")){let e=t.hash.slice(1)===ko;t.classList.toggle("on",e),e?t.setAttribute("aria-current","page"):t.removeAttribute("aria-current")}Sc[ko](),scrollTo(0,0)}async function Uc(){try{vn=await xn("/api/status")}catch{vn={state:"offline"}}let t=document.getElementById("net");t&&t.replaceChildren(Rc())}var Ct=document.getElementById("lang");for(let[t,e]of Object.entries(ho))Ct.add(new Option(e,t));function Kc(){for(let t of document.querySelectorAll("[data-t]"))t.textContent=oe(t.dataset.t);Ct.value=Re()}Ct.onchange=()=>{if(Bt||[...document.querySelectorAll("#main input:not([type=checkbox]):not([type=radio]),#main textarea")].some(t=>t.value)){Ct.value=Re(),Ct.classList.add("no"),setTimeout(()=>Ct.classList.remove("no"),600);return}go(Ct.value);try{localStorage.setItem("hcLang",Re())}catch{}Kc(),Bo()};Bc();Kc();addEventListener("hashchange",Bo);Bo();Uc();setInterval(Uc,2e4);Hr.poll();setInterval(Hr.poll,6e4);})();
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
