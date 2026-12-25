(()=>{var Nc=Object.defineProperty;var Lc=(n,e,r)=>e in n?Nc(n,e,{enumerable:!0,configurable:!0,writable:!0,value:r}):n[e]=r;var B=(n,e,r)=>Lc(n,typeof e!="symbol"?e+"":e,r);try{let n=new URL(location.href),e=n.searchParams.get("lang");e&&(/^[a-z]{2}$/.test(e)&&localStorage.setItem("hcLang",e),n.searchParams.delete("lang"),history.replaceState(null,"",n))}catch{}var bn=!1;try{bn=sessionStorage.getItem("tg")==="1"}catch{}if(/tgWebApp/.test(location.hash)){bn=!0;try{sessionStorage.setItem("tg","1")}catch{}let n=location.hash.replace(/^#?/,"").split(/[?&]?tgWebApp/)[0];history.replaceState(null,"",location.pathname+location.search+(n?"#"+n:""))}var wa=()=>bn,dt=(n,e={})=>{let r=JSON.stringify(e);window.TelegramWebviewProxy?window.TelegramWebviewProxy.postEvent(n,r):window.external&&"notify"in window.external?window.external.notify(JSON.stringify({eventType:n,eventData:e})):parent!==window&&parent.postMessage(JSON.stringify({eventType:n,eventData:e}),"https://web.telegram.org")};if(bn){dt("web_app_ready"),dt("web_app_expand"),dt("web_app_setup_swipe_behavior",{allow_vertical_swipe:!1}),dt("web_app_set_header_color",{color:"#0793b8"});let n=()=>location.pathname==="/"&&!location.hash,e=()=>dt("web_app_setup_back_button",{is_visible:!n()});e(),addEventListener("hashchange",e);let r=t=>{t==="back_button_pressed"&&(history.length>1?history.back():location.href="/")};window.Telegram={WebView:{receiveEvent:r}},window.TelegramGameProxy={receiveEvent:r},window.TelegramGameProxy_receiveEvent=r,addEventListener("message",t=>{if(t.origin==="https://web.telegram.org")try{r(JSON.parse(t.data).eventType)}catch{}})}function xa(n){return n instanceof Uint8Array||ArrayBuffer.isView(n)&&n.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in n&&n.BYTES_PER_ELEMENT===1}var Et=n=>n?`"${n}" `:"",Tr=(n,e)=>Object.prototype.hasOwnProperty.call(n,e);function Ee(n,e=""){if(typeof n!="number")throw new TypeError(Et(e)+"expected number, got "+typeof n);if(!Number.isSafeInteger(n)||n<0)throw new RangeError(Et(e)+"expected integer >= 0, got "+n);return n}function Tt(n,e="outputLen"){if(Ee(n,e),n>=2**29)throw new RangeError(Et(e)+"expected fewer than 2^29 bytes");return n}function va(n,e=""){if(typeof n!="boolean")throw new TypeError(Et(e)+"expected boolean, got type="+typeof n);return n}function $e(n,e,r=""){if(xa(n)&&(e===void 0||n.length===e))return n;e!==void 0&&Ee(e,"length");let t=xa(n),o=e!==void 0?` of length ${e}`:"",c=t?`length=${n.length}`:`type=${typeof n}`,i=Et(r)+"expected Uint8Array"+o+", got "+c;throw t?new RangeError(i):new TypeError(i)}function yn(n){if(typeof n!="function"||typeof n.create!="function")throw new TypeError("expected hash wrapped by utils.createHasher");if(Object.prototype.hasOwnProperty.call(n,"tupleMode")&&n.tupleMode)throw new TypeError("expected a byte-stream hash");if(Ee(n.outputLen),Ee(n.blockLen),n.outputLen<1||n.blockLen<1)throw new Error("hash blockLen / outputLen must be >= 1")}var Mc=(n,e)=>{if(n===null||typeof n!="object"||Array.isArray(n)||Object.prototype.toString.call(n)!=="[object Object]")throw new TypeError(Et(e==="object"?"":e)+"expected object, got type="+typeof n)},ka=(n,e)=>{if(Mc(n,e),ArrayBuffer.isView(n))throw new TypeError(`"${e}" expected object, got ArrayBuffer view`);if(Tr(n,"__proto__"))throw new TypeError(`"${e}.__proto__" is not allowed`)};function ut(n,e=!0){if(e!==!0&&e!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof e);if(n.destroyed)throw new Error("hash was destroyed");if(e&&n.finished)throw new Error("digest() was already called")}function wn(n,e){$e(n,void 0,"output");let r=e.outputLen;if(!(n.length>=r))throw new RangeError('"output" expected length >= '+r)}function Ie(...n){for(let e=0;e<n.length;e++)n[e].fill(0)}function Ft(n){return new DataView(n.buffer,n.byteOffset,n.byteLength)}function Rc(n){if(typeof n!="string")throw new TypeError("string expected");let e=new TextEncoder().encode(n);try{return new Uint8Array(e)}finally{Ie(e)}}function Br(n,e=""){return typeof n=="string"?Rc(n):$e(n,void 0,e)}function Ea(n,e,r="opts",t=[]){ka(n,"defaults"),e!==void 0&&ka(e,r);let o=Object.assign(Object.create(null),n,e);if(e===void 0)return o;let c=Object.getPrototypeOf(e);if((c===Object.prototype||c===null)&&Object.getOwnPropertyNames(e).length===Object.keys(e).length)return o;for(let i of t.concat(Object.keys(n)))if(Tr(e,i))Object.prototype.propertyIsEnumerable.call(e,i)||(o[i]=e[i]);else if(i in e){for(let a=c;a!==null;a=Object.getPrototypeOf(a))if(Tr(a,i)){if(a===Object.prototype)break;throw new TypeError(`"${i}" option must be an own property`)}}return o}function Ta(n,e){try{return Tt(n.outputLen),n.update(e).digest()}catch(r){throw n.destroy(),r}}function Ba(n){let e;try{return e=new Uint8Array(Tt(n.outputLen)),n.digestInto(e),e}catch(r){throw e&&Ie(e),n.destroy(),r}}function Cr(n,e,r,t=!1){let o=Uint8Array.prototype,c=Object.getPrototypeOf,i=ArrayBuffer.isView,a=Object.prototype.hasOwnProperty,l=Object.getOwnPropertyDescriptor(c(o),Symbol.toStringTag).get;return Object.freeze(Object.assign((u,h)=>t&&h!==void 0||!i(u)||c(u)!==o||l.call(u)!=="Uint8Array"||a.call(u,"length")||a.call(u,"buffer")||a.call(u,"byteOffset")||a.call(u,"byteLength")||u.length>e?n(u,h):r(u,u.length),n))}function Sc(n,e,r){let t=e(void 0);return n.outputLen=t.outputLen,n.blockLen=t.blockLen,n.canXOF=t.canXOF,n.create=o=>e(o),r&&Object.assign(n,r),Object.freeze(n)}function Ar(n,e){return Sc((t,o)=>{let c=n(o);try{return c.update(t).digest()}catch(i){throw c.destroy(),i}},n,e)}function Ca(n=32){Ee(n,"bytesLength");let e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");if(n>65536)throw new RangeError(`"bytesLength" expected <= 65536, got ${n}`);return e.getRandomValues(new Uint8Array(n))}var Or=n=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,n])});var xn=class{constructor(e,r){B(this,"oHash");B(this,"iHash");B(this,"blockLen");B(this,"outputLen");B(this,"canXOF",!1);B(this,"finished",!1);B(this,"destroyed",!1);if(yn(e),$e(r,void 0,"key"),this.iHash=e.create(),typeof this.iHash.update!="function")throw new Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let t=this.blockLen,o=new Uint8Array(t),c,i;try{if(r.length>t){let a=e.create();try{c=new Uint8Array(Tt(a.outputLen)),a.update(r).digestInto(c)}finally{a.destroy()}}o.set(c??r);for(let a=0;a<o.length;a++)o[a]^=54;this.iHash.update(o),this.oHash=i=e.create();for(let a=0;a<o.length;a++)o[a]^=106;i.update(o)}catch(a){throw this.iHash.destroy(),i?.destroy(),a}finally{Ie(o),c&&Ie(c)}}update(e){return ut(this),this.iHash.update(e),this}digestInto(e){ut(this),wn(e,this),this.finished=!0;let r=e.subarray(0,this.outputLen);this.iHash.digestInto(r),this.oHash.update(r),this.oHash.digestInto(r),this.destroy()}digest(){return ut(this),Ba(this)}_cloneInto(e){let r=e;e||(e=Object.create(Object.getPrototypeOf(this),{}));let{oHash:t,iHash:o,finished:c,destroyed:i,blockLen:a,outputLen:l,canXOF:d}=this;return e=e,e.finished=c,e.destroyed=i,e.blockLen=a,e.outputLen=l,e.canXOF=d,e.oHash=t._cloneInto(r?.oHash),e.iHash=o._cloneInto(r?.iHash),e}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},Aa=(()=>{let n=((e,r,t)=>Ta(new xn(e,r),t));return n.create=(e,r)=>new xn(e,r),n})();function _c(n,e,r,t){yn(n);let o=Ea({dkLen:32,asyncTick:10},t,"opts",["c"]),{c,dkLen:i,asyncTick:a}=o;if(Ee(c,"c"),Ee(i,"dkLen"),Ee(a,"asyncTick"),c<1)throw new Error('"c" (iterations) must be >= 1');if(i<1)throw new RangeError('"dkLen" must be >= 1');if(i>(2**32-1)*n.outputLen)throw new RangeError("derived key too long");Tt(i,"dkLen");let l=Br(e,"password");try{let d=Br(r,"salt");try{let u=new Uint8Array(i),{iHash:h,oHash:s,outputLen:f}=Aa.create(n,l),E=new Uint8Array(f),y=jc(h,s,d,E);return{c,dkLen:i,asyncTick:a,DK:u,outputLen:f,eng:y}}finally{typeof r=="string"&&Ie(d)}}finally{typeof e=="string"&&Ie(l)}}function jc(n,e,r,t){let o=new Uint8Array(4),c=Ft(o),i=n._cloneInto().update(r),a=e._cloneInto(),l=n._cloneInto,d=e._cloneInto;return{u1:(u,h)=>{c.setInt32(0,u,!1),i._cloneInto(a).update(o).digestInto(t),e._cloneInto(a).update(t).digestInto(t),h.set(t.subarray(0,h.length))},rounds:(u,h)=>{for(let s=1;s<u;s++){l.call(n,a).update(t).digestInto(t),d.call(e,a).update(t).digestInto(t);for(let f=0;f<h.length;f++)h[f]^=t[f]}},output:u=>(n.destroy(),e.destroy(),i.destroy(),a.destroy(),Ie(t),u)}}function Oa(n,e,r,t){let{c:o,dkLen:c,DK:i,outputLen:a,eng:l}=_c(n,e,r,t);for(let d=1,u=0;u<c;d++,u+=a){let h=i.subarray(u,u+a);l.u1(d,h),l.rounds(o,h)}return l.output(i)}var Dc=n=>n/2**32|0,zc=n=>n>>>0;function Ia(n,e,r,t){let o=Dc(r),c=zc(r);n.setUint32(e,t?c:o,t),n.setUint32(e+4,t?o:c,t)}var qt=class{constructor(e,r,t,o){B(this,"blockLen");B(this,"outputLen");B(this,"canXOF",!1);B(this,"padOffset");B(this,"isLE");B(this,"buffer");B(this,"view");B(this,"finished",!1);B(this,"length",0);B(this,"pos",0);B(this,"destroyed",!1);Ee(e,"blockLen"),Ee(r,"outputLen"),Ee(t,"padOffset"),va(o,"isLE"),this.blockLen=e,this.outputLen=r,this.padOffset=t,this.isLE=o,this.buffer=new Uint8Array(e),this.view=Ft(this.buffer)}update(e){ut(this),$e(e);let{view:r,buffer:t,blockLen:o}=this,c=e.length,i=!1;for(let a=0;a<c;){let l=Math.min(o-this.pos,c-a);if(l===o){if(c-a<2*o&&e.byteLength-a>=o){t.set(c===o?e:e.subarray(a,a+o)),this.process(r,0),t.fill(0),a+=o,i=!0;continue}let d=Ft(e);for(;o<=c-a;a+=o)this.process(d,a);i=!0;continue}t.set(a===0&&l===c?e:e.subarray(a,a+l),this.pos),this.pos+=l,a+=l,this.pos===o&&(this.process(r,0),this.pos=0,i=!0)}return this.length+=e.length,i&&this.roundClean(),this}digestInto(e){ut(this),wn(e,this),this.finished=!0;let{buffer:r,view:t,blockLen:o,isLE:c}=this,{pos:i}=this;r[i++]=128,r.fill(0,i),this.padOffset>o-i&&(this.process(t,0),r.fill(0)),Ia(t,o-8,this.length*8,c),this.process(t,0),this.roundClean();let a=this.outputLen,l=a/4,d=this.get();if(a%4||l>d.length)throw new Error("invalid outputLen");for(let u=0,h=0;u<l;u++,h+=4){let s=d[u];c?(e[h]=s,e[h+1]=s>>>8,e[h+2]=s>>>16,e[h+3]=s>>>24):(e[h]=s>>>24,e[h+1]=s>>>16,e[h+2]=s>>>8,e[h+3]=s)}}digest(){let{buffer:e,outputLen:r}=this;this.digestInto(e);let t=e.slice(0,r);return this.destroy(),t}_cloneIntoMeta(e){let{buffer:r,length:t,finished:o,destroyed:c,pos:i}=this;return e.destroyed=c,e.finished=o,e.length=t,e.pos=i,i&&e.buffer.set(r),e}clone(){return this._cloneInto()}};function Ir(n,e,r){let t=0;for(let o=2,c=0;c<n.length;o++){let i=2;for(;o%i;)i++;if(i===o){let a=e(o)%1*4294967296|0;n[c++]=a,t=(t<<5)-t+a|0}}if(t!==r)throw new Error("invalid SHA2 constants");return n}var Hr=Ir(new Uint32Array(8),Math.sqrt,-1516613119);var Nr=Uint32Array.from([1779033703,4089235720,3144134277,2227873595,1013904242,4271175723,2773480762,1595750129,1359893119,2917565137,2600822924,725511199,528734635,4215389547,1541459225,327033209]);var Ha=Ir(new Int32Array(64),Math.cbrt,-366505483),kn=new Int32Array(new ArrayBuffer(64)),Lr=!1;function Ma(n,e,r){n[e]=r>>>24,n[e+1]=r>>>16,n[e+2]=r>>>8,n[e+3]=r}var Uc=new Int32Array(8);function Ra(n,e){let r=n[0],t=n[1],o=n[2],c=n[3],i=n[4],a=n[5],l=n[6],d=n[7],u=0,h=0;for(let s=0;s<64;s+=2){let f=s&15,E=e[f];if(s>=16){let A=e[f+1&15],N=e[f+14&15];E=(E+((A>>>7|A<<25)^(A>>>18|A<<14)^A>>>3)|0)+(e[f+9&15]+((N>>>17|N<<15)^(N>>>19|N<<13)^N>>>10)|0)|0,e[f]=E}u=((d+Ha[s]|0)+E|0)+(l^i&(a^l))|0,u=u+((i>>>6|i<<26)^(i>>>11|i<<21)^(i>>>25|i<<7))|0,h=((r>>>2|r<<30)^(r>>>13|r<<19)^(r>>>22|r<<10))+(r&t^o&(r^t))|0,d=l,l=a,a=i,i=c+u|0,c=o,o=t,t=r,r=u+h|0;let y=s+1&15,k=e[y];if(s>=16){let A=e[y+1&15],N=e[y+14&15];k=(k+((A>>>7|A<<25)^(A>>>18|A<<14)^A>>>3)|0)+(e[y+9&15]+((N>>>17|N<<15)^(N>>>19|N<<13)^N>>>10)|0)|0,e[y]=k}u=((d+Ha[s+1]|0)+k|0)+(l^i&(a^l))|0,u=u+((i>>>6|i<<26)^(i>>>11|i<<21)^(i>>>25|i<<7))|0,h=((r>>>2|r<<30)^(r>>>13|r<<19)^(r>>>22|r<<10))+(r&t^o&(r^t))|0,d=l,l=a,a=i,i=c+u|0,c=o,o=t,t=r,r=u+h|0}n[0]=r+n[0]|0,n[1]=t+n[1]|0,n[2]=o+n[2]|0,n[3]=c+n[3]|0,n[4]=i+n[4]|0,n[5]=a+n[5]|0,n[6]=l+n[6]|0,n[7]=d+n[7]|0}function Pc(n,e,r,t,o,c){c.set(r);for(let a=0;;a+=64){let l=Math.min(64,Math.max(0,e-a)),d=0;for(;d+4<=l;d+=4){let f=a+d;o[d>>>2]=n[f]<<24|n[f+1]<<16|n[f+2]<<8|n[f+3]}for(let f=d>>>2;f<16;f++)o[f]=0;let u=0,h=24;for(;d<l;d++,h-=8)u|=n[a+d]<<h;e>=a&&l<64&&(o[d>>>2]=u|128<<h);let s=e-a<56;if(s&&(o[15]=e*8),Ra(c,o),s)break}let i=new Uint8Array(t);for(let a=0;a<t;a+=4)Ma(i,a,c[a>>>2]);return i}function Fc(n,e,r,t){let o=!Lr,c=o?kn:new Int32Array(16),i=o?Uc:new Int32Array(8);o&&(Lr=!0);try{return Pc(n,e,r,t,c,i)}finally{for(let a=0;a<16;a++)c[a]=0;for(let a=0;a<8;a++)i[a]=0;o&&(Lr=!1)}}function qc(n,e){let r=n.outputLen;return Cr(n,119,(t,o)=>Fc(t,o,e,r))}var Rr=class extends qt{constructor(r,t){super(64,r,8,!1);B(this,"S");let o=new Int32Array(8);o.set(t),this.S=o}get(){return this.S}_cloneInto(r){return(r||(r=new this.constructor)).S.set(this.S),this._cloneIntoMeta(r)}process(r,t){for(let o=0;o<16;o++,t+=4)kn[o]=r.getInt32(t,!1);Ra(this.S,kn)}roundClean(){for(let r=0;r<16;r++)kn[r]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let r=0;r<8;r++)this.S[r]=0}},Sr=class extends Rr{constructor(){super(32,Hr)}};var Na=(()=>{let n=new Uint32Array(160),e=BigInt,r=e(2),t=e(3),o=e(2**32);for(let c=2,i=0;i<160;c++){let a=2;for(;c%a;)a++;if(a<c)continue;let l=e(c)<<e(192),d=e(Math.ceil(Math.cbrt(c)*2**40))<<e(24),u;do u=d,d=(r*u+l/(u*u))/t;while(d<u);n[i++]=Number(u/o),n[i++]=Number(u%o)}return n})(),vn=new Uint32Array(16),En=new Uint32Array(16),Kc=new Int32Array(16),Mr=!1;function Sa(n,e,r){let t=n[0]|0,o=n[1]|0,c=n[2]|0,i=n[3]|0,a=n[4]|0,l=n[5]|0,d=n[6]|0,u=n[7]|0,h=n[8]|0,s=n[9]|0,f=n[10]|0,E=n[11]|0,y=n[12]|0,k=n[13]|0,A=n[14]|0,N=n[15]|0;for(let re=0;re<80;re++){let V=re&15;if(re>=16){let te=e[V+1&15],P=r[V+1&15],$=e[V+14&15],Z=r[V+14&15],pe=te>>>1^P<<31^te>>>8^P<<24^te>>>7,ue=te<<31^P>>>1^te<<24^P>>>8^te<<25^P>>>7,C=$>>>19^Z<<13^$<<3^Z>>>29^$>>>6,g=$<<13^Z>>>19^$>>>29^Z<<3^$<<26^Z>>>6,p=r[V+9&15]+r[V]+(ue>>>0)+(g>>>0);e[V]=e[V+9&15]+e[V]+pe+C+(p/2**32|0),r[V]=p}let ie=h>>>14^s<<18^h>>>18^s<<14^h<<23^s>>>9,v=h<<18^s>>>14^h<<14^s>>>18^h>>>9^s<<23,H=(N>>>0)+Na[2*re+1]+r[V]+((k^s&(E^k))>>>0)+(v>>>0),w=A+Na[2*re]+e[V]+(y^h&(f^y))+ie,T=t>>>28^o<<4^t<<30^o>>>2^t<<25^o>>>7,I=t<<4^o>>>28^t>>>2^o<<30^t>>>7^o<<25,j=t&c^a&(t^c),q=o&i^l&(o^i);A=y,N=k,y=f,k=E,f=h,E=s;let G=(u>>>0)+H;h=d+w+(G/2**32|0)|0,s=G|0,d=a,u=l,a=c,l=i,c=t,i=o;let Q=H+(I>>>0)+(q>>>0);t=w+T+j+(Q/2**32|0)|0,o=Q|0}let z=(n[1]>>>0)+(o>>>0);n[0]+=t+(z/2**32|0),n[1]=z,z=(n[3]>>>0)+(i>>>0),n[2]+=c+(z/2**32|0),n[3]=z,z=(n[5]>>>0)+(l>>>0),n[4]+=a+(z/2**32|0),n[5]=z,z=(n[7]>>>0)+(u>>>0),n[6]+=d+(z/2**32|0),n[7]=z,z=(n[9]>>>0)+(s>>>0),n[8]+=h+(z/2**32|0),n[9]=z,z=(n[11]>>>0)+(E>>>0),n[10]+=f+(z/2**32|0),n[11]=z,z=(n[13]>>>0)+(k>>>0),n[12]+=y+(z/2**32|0),n[13]=z,z=(n[15]>>>0)+(N>>>0),n[14]+=A+(z/2**32|0),n[15]=z}function La(n,e,r){if(r+4<=e)return n[r]<<24|n[r+1]<<16|n[r+2]<<8|n[r+3];let t=0;for(let o=0;o<4&&r+o<=e;o++)t|=(r+o<e?n[r+o]:128)<<24-8*o;return t}function Vc(n,e,r,t,o,c,i){o.set(r);let a=e<112?128:256;for(let d=0;d<a;d+=128){for(let u=0;u<16;u++)c[u]=La(n,e,d+u*8),i[u]=La(n,e,d+u*8+4);d+128===a&&(i[15]=e*8),Sa(o,c,i)}let l=new Uint8Array(t);for(let d=0;d<t;d+=4)Ma(l,d,o[d>>>2]);return l}function Yc(n,e,r,t){let o=!Mr,c=o?Kc:new Int32Array(16),i=o?vn:new Uint32Array(16),a=o?En:new Uint32Array(16);o&&(Mr=!0);try{return Vc(n,e,r,t,c,i,a)}finally{Ie(c,i,a),o&&(Mr=!1)}}function $c(n,e){let r=n.outputLen;return Cr(n,239,(t,o)=>Yc(t,o,e,r))}var _r=class extends qt{constructor(r,t){super(128,r,16,!1);B(this,"S");this.S=new Int32Array(t)}get(){return this.S}_cloneInto(r){return(r||(r=new this.constructor)).S.set(this.S),this._cloneIntoMeta(r)}process(r,t){for(let o=0;o<16;o++,t+=8)vn[o]=r.getUint32(t),En[o]=r.getUint32(t+4);Sa(this.S,vn,En)}roundClean(){Ie(vn,En)}destroy(){this.destroyed=!0,Ie(this.buffer,this.S)}},jr=class extends _r{constructor(){super(64,Nr)}};var _a=qc(Ar(()=>new Sr,Or(1)),Hr);var ja=$c(Ar(()=>new jr,Or(3)),Nr);var Zc=n=>n[0]==="あいこくしん";function Da(n){for(let e=0;e<n.length;e++){let r=n.charCodeAt(e);if(r>=55296&&r<=56319){if(e+1>=n.length)return!1;let t=n.charCodeAt(++e);if(t<56320||t>57343)return!1}else if(r>=56320&&r<=57343)return!1}return!0}function za(n){if(typeof n!="string")throw new TypeError("invalid mnemonic type: "+typeof n);if(!Da(n))throw new TypeError("expected well-formed Unicode string");return n.normalize("NFKD")}function Ua(n){let e=za(n),r=e.split(" ");if(![12,15,18,21,24].includes(r.length))throw new Error("Invalid mnemonic");return{nfkd:e,words:r}}function Pa(n){if($e(n),![16,20,24,28,32].includes(n.length))throw new RangeError("invalid entropy length")}function Fa(n,e=128){if(Ee(e),e%32!==0||e>256)throw new RangeError("Invalid entropy");return Qc(Ca(e/8),n)}var qa=n=>{let e=8-n.length/4;return _a(n)[0]>>e<<e};function Ka(n){if(!Array.isArray(n)||n.length!==2048||typeof n[0]!="string")throw new TypeError("Wordlist: expected array of 2048 strings");n.forEach(e=>{if(typeof e!="string")throw new TypeError("wordlist: non-string element: "+e);if(!Da(e))throw new TypeError("wordlist: expected well-formed Unicode string")})}function Gc(n,e){Ka(e);let r=new Uint8Array(n.length+1);r.set(n),r[n.length]=qa(n);let t=[],o=0,c=0;for(let i of r)o=o<<8|i,c+=8,c>=11&&(c-=11,t.push(e[o>>>c&2047]),o&=(1<<c)-1);return t}function Xc(n,e){Ka(e);let r=n.length/3*4,t=new Uint8Array(r+1),o=0,c=0,i=0;for(let l of n){let d=e.indexOf(l);if(d===-1)throw new Error("Unknown word: "+l);for(o=o<<11|d,c+=11;c>=8;)c-=8,t[i++]=o>>>c&255;o&=(1<<c)-1}c>0&&(t[i]=o<<8-c);let a=t.subarray(0,r);if(t[r]!==qa(a))throw new Error("Invalid checksum");return Uint8Array.from(a)}function Jc(n,e){let{words:r}=Ua(n),t=Xc(r,e);return Pa(t),t}function Qc(n,e){return Pa(n),Gc(n,e).join(Zc(e)?"　":" ")}function Va(n,e){try{Jc(n,e)}catch{return!1}return!0}var Wc=n=>{if(typeof n!="string")throw new TypeError("invalid passphrase type: "+typeof n);return za("mnemonic"+n)};function Ya(n,e=""){return Oa(ja,Ua(n).nfkd,Wc(e),{c:2048,dkLen:64})}var Dr=Object.freeze(`abandon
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
`));var el=n=>n/2**32|0,tl=n=>n>>>0;function $a(n,e,r,t){let o=el(r),c=tl(r);n.setUint32(e,t?c:o,t),n.setUint32(e+4,t?o:c,t)}function Tn(n){return n instanceof Uint8Array||ArrayBuffer.isView(n)&&n.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in n&&n.BYTES_PER_ELEMENT===1}var Kt=n=>n?`"${n}" `:"";function Be(n,e=""){if(typeof n!="number")throw new TypeError(Kt(e)+"expected number, got "+typeof n);if(!Number.isSafeInteger(n)||n<0)throw new RangeError(Kt(e)+"expected integer >= 0, got "+n);return n}function Bn(n,e="outputLen"){if(Be(n,e),n>=2**29)throw new RangeError(Kt(e)+"expected fewer than 2^29 bytes");return n}function Ga(n,e=""){if(typeof n!="boolean")throw new TypeError(Kt(e)+"expected boolean, got type="+typeof n);return n}function xe(n,e,r=""){if(Tn(n)&&(e===void 0||n.length===e))return n;e!==void 0&&Be(e,"length");let t=Tn(n),o=e!==void 0?` of length ${e}`:"",c=t?`length=${n.length}`:`type=${typeof n}`,i=Kt(r)+"expected Uint8Array"+o+", got "+c;throw t?new RangeError(i):new TypeError(i)}function Cn(n){if(typeof n!="function"||typeof n.create!="function")throw new TypeError("expected hash wrapped by utils.createHasher");if(Object.prototype.hasOwnProperty.call(n,"tupleMode")&&n.tupleMode)throw new TypeError("expected a byte-stream hash");if(Be(n.outputLen),Be(n.blockLen),n.outputLen<1||n.blockLen<1)throw new Error("hash blockLen / outputLen must be >= 1")}function ft(n,e=!0){if(e!==!0&&e!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof e);if(n.destroyed)throw new Error("hash was destroyed");if(e&&n.finished)throw new Error("digest() was already called")}function An(n,e){xe(n,void 0,"output");let r=e.outputLen;if(!(n.length>=r))throw new RangeError('"output" expected length >= '+r)}function Ze(...n){for(let e=0;e<n.length;e++)n[e].fill(0)}function ht(n){return new DataView(n.buffer,n.byteOffset,n.byteLength)}var Xa=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",nl=Array.from({length:256},(n,e)=>e.toString(16).padStart(2,"0"));function On(n){if(xe(n),Xa)return n.toHex();let e=[],r="";for(let t of n)e.push(nl[t]),e.length===4096&&(r+=e.join(""),e.length=0);return r+e.join("")}function Za(n){return n>=48&&n<=57?n-48:n>=65&&n<=70?n-55:n>=97&&n<=102?n-87:void 0}function zr(n){if(typeof n!="string")throw new TypeError("hex string expected, got "+typeof n);if(Xa)try{return Uint8Array.fromHex(n)}catch(o){throw o instanceof SyntaxError?new RangeError(o.message):o}let e=n.length,r=e/2;if(e%2)throw new RangeError("hex string expected, got unpadded hex of length "+e);let t=new Uint8Array(r);for(let o=0,c=0;o<r;o++,c+=2){let i=Za(n.charCodeAt(c)),a=Za(n.charCodeAt(c+1));if(i===void 0||a===void 0){let l=n[c]+n[c+1];throw new RangeError('hex string expected, got non-hex character "'+l+'" at index '+c)}t[o]=i*16+a}return t}function pt(...n){let e=0;for(let t=0;t<n.length;t++){let o=n[t];xe(o),e+=o.length}let r=new Uint8Array(e);for(let t=0,o=0;t<n.length;t++){let c=n[t];r.set(c,o),o+=c.length}return r}function Ja(n,e){try{return Bn(n.outputLen),n.update(e).digest()}catch(r){throw n.destroy(),r}}function Qa(n){let e;try{return e=new Uint8Array(Bn(n.outputLen)),n.digestInto(e),e}catch(r){throw e&&Ze(e),n.destroy(),r}}function Vt(n,e,r,t=!1){let o=Uint8Array.prototype,c=Object.getPrototypeOf,i=ArrayBuffer.isView,a=Object.prototype.hasOwnProperty,l=Object.getOwnPropertyDescriptor(c(o),Symbol.toStringTag).get;return Object.freeze(Object.assign((u,h)=>t&&h!==void 0||!i(u)||c(u)!==o||l.call(u)!=="Uint8Array"||a.call(u,"length")||a.call(u,"buffer")||a.call(u,"byteOffset")||a.call(u,"byteLength")||u.length>e?n(u,h):r(u,u.length),n))}function rl(n,e,r){let t=e(void 0);return n.outputLen=t.outputLen,n.blockLen=t.blockLen,n.canXOF=t.canXOF,n.create=o=>e(o),r&&Object.assign(n,r),Object.freeze(n)}function Yt(n,e){return rl((t,o)=>{let c=n(o);try{return c.update(t).digest()}catch(i){throw c.destroy(),i}},n,e)}function Wa(n=32){Be(n,"bytesLength");let e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");if(n>65536)throw new RangeError(`"bytesLength" expected <= 65536, got ${n}`);return e.getRandomValues(new Uint8Array(n))}var Ur=n=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,n])});var gt=class{constructor(e,r,t,o){B(this,"blockLen");B(this,"outputLen");B(this,"canXOF",!1);B(this,"padOffset");B(this,"isLE");B(this,"buffer");B(this,"view");B(this,"finished",!1);B(this,"length",0);B(this,"pos",0);B(this,"destroyed",!1);Be(e,"blockLen"),Be(r,"outputLen"),Be(t,"padOffset"),Ga(o,"isLE"),this.blockLen=e,this.outputLen=r,this.padOffset=t,this.isLE=o,this.buffer=new Uint8Array(e),this.view=ht(this.buffer)}update(e){ft(this),xe(e);let{view:r,buffer:t,blockLen:o}=this,c=e.length,i=!1;for(let a=0;a<c;){let l=Math.min(o-this.pos,c-a);if(l===o){if(c-a<2*o&&e.byteLength-a>=o){t.set(c===o?e:e.subarray(a,a+o)),this.process(r,0),t.fill(0),a+=o,i=!0;continue}let d=ht(e);for(;o<=c-a;a+=o)this.process(d,a);i=!0;continue}t.set(a===0&&l===c?e:e.subarray(a,a+l),this.pos),this.pos+=l,a+=l,this.pos===o&&(this.process(r,0),this.pos=0,i=!0)}return this.length+=e.length,i&&this.roundClean(),this}digestInto(e){ft(this),An(e,this),this.finished=!0;let{buffer:r,view:t,blockLen:o,isLE:c}=this,{pos:i}=this;r[i++]=128,r.fill(0,i),this.padOffset>o-i&&(this.process(t,0),r.fill(0)),$a(t,o-8,this.length*8,c),this.process(t,0),this.roundClean();let a=this.outputLen,l=a/4,d=this.get();if(a%4||l>d.length)throw new Error("invalid outputLen");for(let u=0,h=0;u<l;u++,h+=4){let s=d[u];c?(e[h]=s,e[h+1]=s>>>8,e[h+2]=s>>>16,e[h+3]=s>>>24):(e[h]=s>>>24,e[h+1]=s>>>16,e[h+2]=s>>>8,e[h+3]=s)}}digest(){let{buffer:e,outputLen:r}=this;this.digestInto(e);let t=e.slice(0,r);return this.destroy(),t}_cloneIntoMeta(e){let{buffer:r,length:t,finished:o,destroyed:c,pos:i}=this;return e.destroyed=c,e.finished=o,e.length=t,e.pos=i,i&&e.buffer.set(r),e}clone(){return this._cloneInto()}};function Pr(n,e,r){let t=0;for(let o=2,c=0;c<n.length;o++){let i=2;for(;o%i;)i++;if(i===o){let a=e(o)%1*4294967296|0;n[c++]=a,t=(t<<5)-t+a|0}}if(t!==r)throw new Error("invalid SHA2 constants");return n}var Fr=Pr(new Uint32Array(8),Math.sqrt,-1516613119);var qr=Uint32Array.from([1779033703,4089235720,3144134277,2227873595,1013904242,4271175723,2773480762,1595750129,1359893119,2917565137,2600822924,725511199,528734635,4215389547,1541459225,327033209]);var ei=Pr(new Int32Array(64),Math.cbrt,-366505483),In=new Int32Array(new ArrayBuffer(64)),Kr=!1;function ri(n,e,r){n[e]=r>>>24,n[e+1]=r>>>16,n[e+2]=r>>>8,n[e+3]=r}var ol=new Int32Array(8);function oi(n,e){let r=n[0],t=n[1],o=n[2],c=n[3],i=n[4],a=n[5],l=n[6],d=n[7],u=0,h=0;for(let s=0;s<64;s+=2){let f=s&15,E=e[f];if(s>=16){let A=e[f+1&15],N=e[f+14&15];E=(E+((A>>>7|A<<25)^(A>>>18|A<<14)^A>>>3)|0)+(e[f+9&15]+((N>>>17|N<<15)^(N>>>19|N<<13)^N>>>10)|0)|0,e[f]=E}u=((d+ei[s]|0)+E|0)+(l^i&(a^l))|0,u=u+((i>>>6|i<<26)^(i>>>11|i<<21)^(i>>>25|i<<7))|0,h=((r>>>2|r<<30)^(r>>>13|r<<19)^(r>>>22|r<<10))+(r&t^o&(r^t))|0,d=l,l=a,a=i,i=c+u|0,c=o,o=t,t=r,r=u+h|0;let y=s+1&15,k=e[y];if(s>=16){let A=e[y+1&15],N=e[y+14&15];k=(k+((A>>>7|A<<25)^(A>>>18|A<<14)^A>>>3)|0)+(e[y+9&15]+((N>>>17|N<<15)^(N>>>19|N<<13)^N>>>10)|0)|0,e[y]=k}u=((d+ei[s+1]|0)+k|0)+(l^i&(a^l))|0,u=u+((i>>>6|i<<26)^(i>>>11|i<<21)^(i>>>25|i<<7))|0,h=((r>>>2|r<<30)^(r>>>13|r<<19)^(r>>>22|r<<10))+(r&t^o&(r^t))|0,d=l,l=a,a=i,i=c+u|0,c=o,o=t,t=r,r=u+h|0}n[0]=r+n[0]|0,n[1]=t+n[1]|0,n[2]=o+n[2]|0,n[3]=c+n[3]|0,n[4]=i+n[4]|0,n[5]=a+n[5]|0,n[6]=l+n[6]|0,n[7]=d+n[7]|0}function al(n,e,r,t,o,c){c.set(r);for(let a=0;;a+=64){let l=Math.min(64,Math.max(0,e-a)),d=0;for(;d+4<=l;d+=4){let f=a+d;o[d>>>2]=n[f]<<24|n[f+1]<<16|n[f+2]<<8|n[f+3]}for(let f=d>>>2;f<16;f++)o[f]=0;let u=0,h=24;for(;d<l;d++,h-=8)u|=n[a+d]<<h;e>=a&&l<64&&(o[d>>>2]=u|128<<h);let s=e-a<56;if(s&&(o[15]=e*8),oi(c,o),s)break}let i=new Uint8Array(t);for(let a=0;a<t;a+=4)ri(i,a,c[a>>>2]);return i}function il(n,e,r,t){let o=!Kr,c=o?In:new Int32Array(16),i=o?ol:new Int32Array(8);o&&(Kr=!0);try{return al(n,e,r,t,c,i)}finally{for(let a=0;a<16;a++)c[a]=0;for(let a=0;a<8;a++)i[a]=0;o&&(Kr=!1)}}function sl(n,e){let r=n.outputLen;return Vt(n,119,(t,o)=>il(t,o,e,r))}var Yr=class extends gt{constructor(r,t){super(64,r,8,!1);B(this,"S");let o=new Int32Array(8);o.set(t),this.S=o}get(){return this.S}_cloneInto(r){return(r||(r=new this.constructor)).S.set(this.S),this._cloneIntoMeta(r)}process(r,t){for(let o=0;o<16;o++,t+=4)In[o]=r.getInt32(t,!1);oi(this.S,In)}roundClean(){for(let r=0;r<16;r++)In[r]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let r=0;r<8;r++)this.S[r]=0}},$r=class extends Yr{constructor(){super(32,Fr)}};var ti=(()=>{let n=new Uint32Array(160),e=BigInt,r=e(2),t=e(3),o=e(2**32);for(let c=2,i=0;i<160;c++){let a=2;for(;c%a;)a++;if(a<c)continue;let l=e(c)<<e(192),d=e(Math.ceil(Math.cbrt(c)*2**40))<<e(24),u;do u=d,d=(r*u+l/(u*u))/t;while(d<u);n[i++]=Number(u/o),n[i++]=Number(u%o)}return n})(),Hn=new Uint32Array(16),Nn=new Uint32Array(16),cl=new Int32Array(16),Vr=!1;function ai(n,e,r){let t=n[0]|0,o=n[1]|0,c=n[2]|0,i=n[3]|0,a=n[4]|0,l=n[5]|0,d=n[6]|0,u=n[7]|0,h=n[8]|0,s=n[9]|0,f=n[10]|0,E=n[11]|0,y=n[12]|0,k=n[13]|0,A=n[14]|0,N=n[15]|0;for(let re=0;re<80;re++){let V=re&15;if(re>=16){let te=e[V+1&15],P=r[V+1&15],$=e[V+14&15],Z=r[V+14&15],pe=te>>>1^P<<31^te>>>8^P<<24^te>>>7,ue=te<<31^P>>>1^te<<24^P>>>8^te<<25^P>>>7,C=$>>>19^Z<<13^$<<3^Z>>>29^$>>>6,g=$<<13^Z>>>19^$>>>29^Z<<3^$<<26^Z>>>6,p=r[V+9&15]+r[V]+(ue>>>0)+(g>>>0);e[V]=e[V+9&15]+e[V]+pe+C+(p/2**32|0),r[V]=p}let ie=h>>>14^s<<18^h>>>18^s<<14^h<<23^s>>>9,v=h<<18^s>>>14^h<<14^s>>>18^h>>>9^s<<23,H=(N>>>0)+ti[2*re+1]+r[V]+((k^s&(E^k))>>>0)+(v>>>0),w=A+ti[2*re]+e[V]+(y^h&(f^y))+ie,T=t>>>28^o<<4^t<<30^o>>>2^t<<25^o>>>7,I=t<<4^o>>>28^t>>>2^o<<30^t>>>7^o<<25,j=t&c^a&(t^c),q=o&i^l&(o^i);A=y,N=k,y=f,k=E,f=h,E=s;let G=(u>>>0)+H;h=d+w+(G/2**32|0)|0,s=G|0,d=a,u=l,a=c,l=i,c=t,i=o;let Q=H+(I>>>0)+(q>>>0);t=w+T+j+(Q/2**32|0)|0,o=Q|0}let z=(n[1]>>>0)+(o>>>0);n[0]+=t+(z/2**32|0),n[1]=z,z=(n[3]>>>0)+(i>>>0),n[2]+=c+(z/2**32|0),n[3]=z,z=(n[5]>>>0)+(l>>>0),n[4]+=a+(z/2**32|0),n[5]=z,z=(n[7]>>>0)+(u>>>0),n[6]+=d+(z/2**32|0),n[7]=z,z=(n[9]>>>0)+(s>>>0),n[8]+=h+(z/2**32|0),n[9]=z,z=(n[11]>>>0)+(E>>>0),n[10]+=f+(z/2**32|0),n[11]=z,z=(n[13]>>>0)+(k>>>0),n[12]+=y+(z/2**32|0),n[13]=z,z=(n[15]>>>0)+(N>>>0),n[14]+=A+(z/2**32|0),n[15]=z}function ni(n,e,r){if(r+4<=e)return n[r]<<24|n[r+1]<<16|n[r+2]<<8|n[r+3];let t=0;for(let o=0;o<4&&r+o<=e;o++)t|=(r+o<e?n[r+o]:128)<<24-8*o;return t}function ll(n,e,r,t,o,c,i){o.set(r);let a=e<112?128:256;for(let d=0;d<a;d+=128){for(let u=0;u<16;u++)c[u]=ni(n,e,d+u*8),i[u]=ni(n,e,d+u*8+4);d+128===a&&(i[15]=e*8),ai(o,c,i)}let l=new Uint8Array(t);for(let d=0;d<t;d+=4)ri(l,d,o[d>>>2]);return l}function dl(n,e,r,t){let o=!Vr,c=o?cl:new Int32Array(16),i=o?Hn:new Uint32Array(16),a=o?Nn:new Uint32Array(16);o&&(Vr=!0);try{return ll(n,e,r,t,c,i,a)}finally{Ze(c,i,a),o&&(Vr=!1)}}function ul(n,e){let r=n.outputLen;return Vt(n,239,(t,o)=>dl(t,o,e,r))}var Zr=class extends gt{constructor(r,t){super(128,r,16,!1);B(this,"S");this.S=new Int32Array(t)}get(){return this.S}_cloneInto(r){return(r||(r=new this.constructor)).S.set(this.S),this._cloneIntoMeta(r)}process(r,t){for(let o=0;o<16;o++,t+=8)Hn[o]=r.getUint32(t),Nn[o]=r.getUint32(t+4);ai(this.S,Hn,Nn)}roundClean(){Ze(Hn,Nn)}destroy(){this.destroyed=!0,Ze(this.buffer,this.S)}},Gr=class extends Zr{constructor(){super(64,qr)}};var $t=sl(Yt(()=>new $r,Ur(1)),Fr);var Xr=ul(Yt(()=>new Gr,Ur(3)),qr);function Mn(n,e,r=()=>{}){if(!Array.isArray(n))throw new TypeError(`"${e}" expected array, got type=${typeof n}`);for(let t=0;t<n.length;t++)r(n[t],`${e}[${t}]`);return n}var me=(n,e,r)=>xe(n,e,r),Je=Be;function ci(n,e=""){if(typeof n!="string"){let r=e&&`"${e}" `;throw new TypeError(r+"expected string, got type="+typeof n)}return n}function Ge(n,e="object"){if(n===null||typeof n!="object"||Array.isArray(n)||ArrayBuffer.isView(n)||Object.prototype.toString.call(n)!=="[object Object]")throw new TypeError(e==="object"?"expected valid options object":`"${e}" expected object, got type=${typeof n}`);return n}var ii=(n,e)=>Object.prototype.hasOwnProperty.call(n,e);function fe(n,e){let r=n;if(ii(r,e))return n[e];if(e in r){for(let t=Object.getPrototypeOf(r);t!==null;t=Object.getPrototypeOf(t))if(ii(t,e)){if(t===Object.prototype)return;throw new TypeError(`param "${String(e)}" is invalid: expected own property`)}}}function mt(n,e){if(typeof n!="function")throw new TypeError(`"${e}" is invalid: expected function, got ${typeof n}`);return n}var Jr=On,Ue=(...n)=>pt(...n),Rn=n=>zr(n),Bt=Tn,Sn=n=>Wa(n),Ln=BigInt(0),si=BigInt(1),fl=n=>n?`"${n}" `:"";function Ce(n,e=""){if(typeof n!="boolean")throw new TypeError(fl(e)+"expected boolean, got type="+typeof n);return n}function _n(n){if(typeof n=="bigint"){if(!Xe(n))throw new RangeError("positive bigint expected, got "+n)}else Je(n);return n}function Zt(n,e=""){if(typeof n!="number"){let r=e&&`"${e}" `;throw new TypeError(r+"expected number, got type="+typeof n)}if(!Number.isSafeInteger(n)){let r=e&&`"${e}" `;throw new RangeError(r+"expected safe integer, got "+n)}}function Gt(n){let e=_n(n).toString(16);return e.length&1?"0"+e:e}function li(n){if(typeof n!="string")throw new TypeError("hex string expected, got "+typeof n);return n===""?Ln:BigInt("0x"+n)}function _e(n){return li(On(n))}function Qr(n){return li(On(hl(xe(n)).reverse()))}function jn(n,e){if(Be(e),e===0)throw new Error("zero output length is invalid");n=_n(n);let r=e*2,t=n.toString(16);if(t.length>r)throw new RangeError("number is too large");return zr(t.padStart(r,"0"))}function Wr(n,e){return jn(n,e).reverse()}function hl(n){return Uint8Array.from(me(n))}function Xe(n){return typeof n=="bigint"&&Ln<=n}function eo(n,e,r){return Xe(n)&&Xe(e)&&Xe(r)&&e<=n&&n<r}function to(n,e,r,t){if(!eo(e,r,t))throw new RangeError("expected valid "+n+": "+r+" <= n < "+t+", got "+e)}function Ct(n){if(n<Ln)throw new Error("expected non-negative bigint, got "+n);return n===Ln?0:n.toString(2).length}var Xt=n=>(Je(n,"n"),(si<<BigInt(n))-si);function di(n,e,r){if(Be(n,"hashLen"),Be(e,"qByteLen"),typeof r!="function")throw new TypeError("hmacFn must be a function");let t=k=>new Uint8Array(k),o=Uint8Array.of(),c=Uint8Array.of(0),i=Uint8Array.of(1),a=1e3,l=t(n),d=t(n),u=0,h=()=>{l.fill(1),d.fill(0),u=0},s=(...k)=>r(d,Ue(l,...k)),f=(k=o)=>{d=s(c,k),l=s(),k.length!==0&&(d=s(i,k),l=s())},E=()=>{if(u++>=a)throw new Error("drbg: tried max amount of iterations");let k=0,A=[];for(;k<e;){l=s();let N=l.slice();A.push(N),k+=l.length}return Ue(...A)};return(k,A)=>{h(),f(k);let N;for(;(N=A(E()))===void 0;)f();return h(),N}}function Re(n,e={},r={},t="object"){Ge(n,t),Ge(e,"fields"),Ge(r,"optFields");function o(i,a,l){let d=t==="object"?`param "${String(i)}"`:`"${t}.${String(i)}"`,u;if(!l&&a==="function")u=n[i];else try{u=fe(n,i)}catch{throw new TypeError(`${d} is invalid: expected own property`)}if(l&&u===void 0)return;let h=typeof u;if(h!==a||u===null)throw new TypeError(`${d} is invalid: expected ${a}, got ${h}`)}let c=(i,a)=>Object.entries(i).forEach(([l,d])=>o(l,d,a));c(e,!1),c(r,!0)}var be=BigInt(0),se=BigInt(1),Qe=BigInt(2),pi=BigInt(3),no=BigInt(4),gi=BigInt(5),pl=BigInt(7),mi=BigInt(8),gl=BigInt(9),ml=BigInt(15),bi=BigInt(16),bl=BigInt("0x10000000000000000");function He(n,e){if(e<=be)throw new Error("mod: expected positive modulus, got "+e);let r=n%e;return r>=be?r:e+r}function yi(n,e,r){if(r<=se)throw new Error("pow: expected modulus > 1, got "+r);if(typeof e!="bigint")throw new TypeError("invalid exponent: expected bigint, got "+typeof e);if(e<be)throw new Error("invalid exponent, negatives unsupported");if(e===be)return se;if(e===se)return n;let t=n%r;if(t<be&&(t+=r),e<bl){let a=se;for(;e>be;)e&se&&(a=a*t%r),t=t*t%r,e>>=se;return a}let o=[];for(;e>be;)o.push(Number(e&ml)),e>>=no;let c=new Array(16);c[0]=se,c[1]=t;for(let a=2;a<16;a++)c[a]=c[a-1]*t%r;let i=c[o[o.length-1]];for(let a=o.length-2;a>=0;a--){i=i*i%r,i=i*i%r,i=i*i%r,i=i*i%r;let l=o[a];l!==0&&(i=i*c[l]%r)}return i}function Ne(n,e,r){if(r<=se)throw new Error("pow2: expected modulus > 1, got "+r);if(e<be)throw new Error("pow2: expected non-negative exponent, got "+e);let t=n;for(;e-- >be;)t*=t,t%=r;return t}function ui(n,e){if(n===be)throw new Error("invert: expected non-zero number");if(e<=se)throw new Error("invert: expected modulus > 1, got "+e);let r=He(n,e),t=e,o=be,c=se;for(;r!==be;){let a=t/r,l=t-r*a,d=o-c*a;t=r,r=l,o=c,c=d}if(t!==se)throw new Error("invert: does not exist");return He(o,e)}function wi(n,e){if(e<=se)throw new Error("invertCt: expected prime modulus > 1, got "+e);let r=He(n,e);if(r===be)throw new Error("invertCt: expected non-zero number");let t=yi(r,e-Qe,e);if(He(r*t,e)!==se)throw new Error("invertCt: does not exist");return t}function ro(n,e,r){let t=n;if(!t.eql(t.sqr(e),r))throw new Error("Cannot find square root")}function oo(n,e){if((n&se)===be)throw new Error(e+": expected odd modulus, got "+n)}function xi(n,e){let r=n,t=(r.ORDER+se)/no,o=r.pow(e,t);return ro(r,o,e),o}function yl(n,e){let r=n,t=(r.ORDER-gi)/mi,o=r.mul(e,Qe),c=r.pow(o,t),i=r.mul(e,c),a=r.mul(r.mul(i,Qe),c),l=r.mul(i,r.sub(a,r.ONE));return ro(r,l,e),l}function wl(n){let e=Ot(n),r=ki(n),t=r(e,e.neg(e.ONE)),o=r(e,t),c=r(e,e.neg(t)),i=(n+pl)/bi;return((a,l)=>{let d=a,u=d.pow(l,i),h=d.mul(u,t),s=d.mul(u,o),f=d.mul(u,c),E=d.eql(d.sqr(h),l),y=d.eql(d.sqr(s),l);u=d.cmov(u,h,E),h=d.cmov(f,s,y);let k=d.eql(d.sqr(h),l),A=d.cmov(u,h,k);return ro(d,A,l),A})}function ki(n){if(n<pi)throw new Error("sqrt is not defined for small field");oo(n,"tonelliShanks");let e=n-se,r=0;for(;e%Qe===be;)e/=Qe,r++;let t=Qe,o=Ot(n);for(;fi(o,t)===1;)if(t++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(r===1)return xi;let c=o.pow(t,e),i=(e+se)/Qe;return function(l,d){let u=l;if(u.is0(d))return d;if(fi(u,d)!==1)throw new Error("Cannot find square root");let h=r,s=u.mul(u.ONE,c),f=u.pow(d,e),E=u.pow(d,i);for(;!u.eql(f,u.ONE);){if(u.is0(f))throw new Error("Cannot find square root: probably non-prime P");let y=1,k=u.sqr(f);for(;!u.eql(k,u.ONE);)if(y++,k=u.sqr(k),y===h)throw new Error("Cannot find square root");let A=se<<BigInt(h-y-1),N=u.pow(s,A);h=y,s=u.sqr(N),f=u.mul(f,s),E=u.mul(E,N)}return E}}function xl(n){return oo(n,"Fp.sqrt"),n%no===pi?xi:n%mi===gi?yl:n%bi===gl?wl(n):ki(n)}var kl=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function At(n){if(Ge(n,"field"),typeof n.ORDER!="bigint")throw new TypeError('param "ORDER" is invalid: expected bigint, got '+typeof n.ORDER);Zt(n.BYTES,"BYTES"),Zt(n.BITS,"BITS");for(let e of kl)mt(n[e],"field."+e);if(n.BYTES<1||n.BITS<1)throw new Error("invalid field: expected BYTES/BITS > 0");if(n.ORDER<=se)throw new Error("invalid field: expected ORDER > 1, got "+n.ORDER);return n}function ao(n,e,r=!1){At(n),Mn(e,"nums"),Ce(r,"passZero");let t=n,o=new Array(e.length).fill(r?t.ZERO:void 0),c=e.reduce((a,l,d)=>t.is0(l)?a:(o[d]=a,t.mul(a,l)),t.ONE),i=t.inv(c);return e.reduceRight((a,l,d)=>t.is0(l)?a:(o[d]=t.mul(a,o[d]),t.mul(a,l)),i),o}function fi(n,e){At(n);let r=n;oo(r.ORDER,"FpLegendre");let t=(r.ORDER-se)/Qe,o=r.pow(e,t),c=r.eql(o,r.ONE),i=r.eql(o,r.ZERO),a=r.eql(o,r.neg(r.ONE));if(!c&&!i&&!a)throw new Error("invalid Legendre symbol result");return c?1:i?0:-1}function vl(n,e){if(e!==void 0&&Je(e),n<=be)throw new Error("invalid n length: expected positive n, got "+n);if(e!==void 0&&e<1)throw new Error("invalid n length: expected positive bit length, got "+e);let r=Ct(n);if(e!==void 0&&e<r)throw new Error(`invalid n length: expected nBitLength (${e}) >= bitLen(n) (${r})`);let t=e!==void 0?e:r,o=Math.ceil(t/8);return{nBitLength:t,nByteLength:o}}var hi=new WeakMap,Dn=class{constructor(e,r={}){B(this,"ORDER");B(this,"BITS");B(this,"BYTES");B(this,"isLE");B(this,"ZERO",be);B(this,"ONE",se);B(this,"_lengths");B(this,"_mod");if(e<=se)throw new Error("invalid field: expected ORDER > 1, got "+e);let t;this.isLE=!1,Re(r,{},{BITS:"number",sqrt:"function",isLE:"boolean",allowedLengths:"object",modFromBytes:"boolean"});let o=fe(r,"BITS"),c=fe(r,"sqrt"),i=fe(r,"isLE"),a=fe(r,"allowedLengths"),l=fe(r,"modFromBytes");typeof o=="number"&&(t=o),typeof c=="function"&&Object.defineProperty(this,"sqrt",{value:c,enumerable:!0}),typeof i=="boolean"&&(this.isLE=i),a&&(this._lengths=Object.freeze(a.slice())),typeof l=="boolean"&&(this._mod=l);let{nBitLength:d,nByteLength:u}=vl(e,t);if(u>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=e,this.BITS=d,this.BYTES=u,Object.freeze(this)}create(e){return He(e,this.ORDER)}isValid(e){if(typeof e!="bigint")throw new TypeError("invalid field element: expected bigint, got "+typeof e);return be<=e&&e<this.ORDER}is0(e){return e===be}isValidNot0(e){return!this.is0(e)&&this.isValid(e)}isOdd(e){return(e&se)===se}neg(e){return He(-e,this.ORDER)}eql(e,r){return e===r}sqr(e){return He(e*e,this.ORDER)}add(e,r){return He(e+r,this.ORDER)}sub(e,r){return He(e-r,this.ORDER)}mul(e,r){return He(e*r,this.ORDER)}pow(e,r){return yi(e,r,this.ORDER)}div(e,r){return He(e*ui(r,this.ORDER),this.ORDER)}sqrN(e){return e*e}addN(e,r){return e+r}subN(e,r){return e-r}mulN(e,r){return e*r}inv(e){return ui(e,this.ORDER)}sqrt(e){let r=hi.get(this);return r||hi.set(this,r=xl(this.ORDER)),r(this,e)}toBytes(e){return this.isLE?Wr(e,this.BYTES):jn(e,this.BYTES)}fromBytes(e,r=!1){me(e),Ce(r,"skipValidation");let{_lengths:t,BYTES:o,isLE:c,ORDER:i,_mod:a}=this;if(t){if(e.length<1||!t.includes(e.length)||e.length>o)throw new Error("Field.fromBytes: expected "+t+" bytes, got "+e.length);let d=new Uint8Array(o);d.set(e,c?0:d.length-e.length),e=d}if(e.length!==o)throw new Error("Field.fromBytes: expected "+o+" bytes, got "+e.length);let l=c?Qr(e):_e(e);if(a&&(l=He(l,i)),!r&&!this.isValid(l))throw new Error("invalid field element: outside of range 0..ORDER");return l}invertBatch(e){return ao(this,e,!0)}cmov(e,r,t){return Ce(t,"condition"),t?r:e}};function Ot(n,e={}){return Object.freeze(Dn.prototype),new Dn(n,e)}function vi(n){if(typeof n!="bigint")throw new Error("field order must be bigint");if(n<=se)throw new Error("field order must be greater than 1");let e=Ct(n-se);return Math.ceil(e/8)}function zn(n){let e=vi(n);return e+Math.ceil(e/2)}function Un(n,e,r=!1){me(n),Ce(r,"isLE");let t=n.length,o=vi(e),c=Math.max(zn(e),16);if(t<c||t>1024)throw new Error("expected "+c+"-1024 bytes of input, got "+t);let i=r?Qr(n):_e(n),a=He(i,e-se)+se;return r?Wr(a,o):jn(a,o)}var co=BigInt(0),Jt=BigInt(1),El=BigInt(4),io=16,Ei=128,Tl=5,Ti=2**31;function It(n){let e=n;if(typeof e!="function")throw new TypeError('"Point" expected constructor, got type='+typeof n);mt(e.fromAffine,"Point.fromAffine"),mt(e.fromBytes,"Point.fromBytes"),mt(e.fromHex,"Point.fromHex"),Ge(e.BASE,"Point.BASE"),Ge(e.ZERO,"Point.ZERO"),At(e.Fp),At(e.Fn)}function Ci(n,e){It(n),Ai(e,n);let r=ao(n.Fp,e.map(t=>t.Z));return e.map((t,o)=>n.fromAffine(t.toAffine(r[o])))}function Bl(n,e,r=1){if(Je(n,"windowSize"),n<r||n>e)throw new RangeError("invalid window size, expected ["+r+".."+e+"], got W="+n)}function Cl(n,e){let r=n*(4*e+128);if(r>Ti)throw new RangeError("invalid window size: table would need ~"+Math.ceil(r/2**20)+" MiB, max "+Ti/2**20+" MiB")}function lo(n,e){if(n!==void 0){mt(n,"randomBytes");try{let r=n(e);if(!Bt(r)||r.length!==e)return}catch{return}return n}}function Ai(n,e){Mn(n,"points"),n.forEach((r,t)=>{if(!(r instanceof e))throw new Error("invalid point at index "+t)})}function Al(n,e,r){if(!Array.isArray(n))throw new Error("array of scalars expected");n.forEach((t,o)=>{if(!(r===void 0?e.isValid(t):Xe(t)&&t<r))throw new Error("invalid scalar at index "+o)})}var Oi=new WeakMap;function so(n){return Oi.get(n)||1}function Ol(n,e){let r=n.double(),t=[n];for(let o=1;o<e;o++)t.push(t[o-1].add(r));return t}function Il(n,e){let r=2**e,t=r/2,o=BigInt(r-1),c=[];for(;n>co;){let i=0;n&Jt&&(i=Number(n&o),i>=t&&(i-=r),n-=BigInt(i)),c.push(i),n>>=Jt}return c}function Hl(n,e,r){let t=2**e,o=t/2,c=BigInt(t-1),i=BigInt(e),a=[];for(let l=0;l<r;l++){let d=Number(n&c);n>>=i,d>o&&(d-=t,n+=Jt),a.push(d)}if(n!==co)throw new Error("invalid wnaf");return a}function Nl(n,e,r){let t=0;for(let c of r)t=Math.max(t,c.length);let o=n;for(let c=t-1;c>=0;c--){c!==t-1&&(o=o.double());for(let i=0;i<r.length;i++){let a=r[i][c];if(a){let l=e[i][Math.abs(a)-1>>1];o=o.add(a<0?l.negate():l)}}}return o}var Pn=class{constructor(e,r){B(this,"Point");B(this,"BASE");B(this,"ZERO");B(this,"randomBytes");B(this,"wnafPrecomputes",new WeakMap);B(this,"baseCanBeBlinded");B(this,"bits");It(e),this.randomBytes=lo(r,io),this.Point=e,this.BASE=e.BASE,this.ZERO=e.ZERO,this.bits=e.Fn.BITS}buildWnafTable(e,r,t){let o=Math.ceil(t/r)+1,c=2**(r-1),i=[],a=e;for(let l=0;l<o;l++){let d=a;for(let u=0;u<c;u++)i.push(d),d=d.add(a);a=i[i.length-1].double()}return{W:r,bits:t,windows:o,comp:i}}wnafCachedCT(e,r){let{W:t,windows:o,comp:c}=e,i=2**(t-1),a=Hl(r,t,o),l=this.ZERO,d=this.BASE;for(let u=0;u<o;u++){let h=a[u],s=u*i,f=Math.abs(h)-1,E=c[s];for(let k=1;k<i;k++)E=k===f?c[s+k]:E;let y=E.negate();h===0?d=d.add(c[s]):l=l.add(h<0?y:E)}return{p:l,f:d}}getWnafPrecomputes(e,r,t,o){let c=this.wnafPrecomputes.get(r),i=c?.find(a=>a.W===e&&a.bits===t);return i||(i=this.buildWnafTable(r,e,t),typeof o=="function"&&(i={...i,comp:o(i.comp)}),c||(c=[],this.wnafPrecomputes.set(r,c)),c.push(i)),i}assertPoint(e){if(!(e instanceof this.Point))throw new TypeError('"point" expected Point instance, got type='+typeof e)}validateMulInput(e,r){if(this.assertPoint(e),!eo(r,Jt,this.Point.Fn.ORDER))throw new Error("invalid scalar")}runCT(e,r,t,o){let c=so(e);return c===1?this.fixedWindowCT(e,r,t):this.wnafCachedCT(this.getWnafPrecomputes(c,e,t,o),r)}mulCT(e,r,t){return this.validateMulInput(e,r),this.runCT(e,r,this.bits,t)}mulCTBlinded(e,r,t){if(this.validateMulInput(e,r),this.randomBytes===void 0)throw new Error("randomBytes is required for scalar blinding");let o=this.Point.Fn.BITS+Ei,c=this.randomBytes(io);if(!Bt(c)||c.length!==io)throw new Error("randomBytes returned invalid byte array");c[0]=c[0]&63|128;let i=r+_e(c)*this.Point.Fn.ORDER;return this.runCT(e,i,o,t)}fixedWindowCT(e,r,t){let o=Tl,c=1<<o,i=Xt(o),a=new Array(c);a[0]=this.ZERO;for(let u=1;u<c;u++)a[u]=a[u-1].add(e);let l=Math.ceil(t/o),d=this.ZERO;for(let u=l-1;u>=0;u--){if(u!==l-1)for(let f=0;f<o;f++)d=d.double();let h=Number(r>>BigInt(u*o)&i),s=a[0];for(let f=1;f<c;f++)s=f===h?a[f]:s;d=d.add(s)}return{p:d,f:d}}shouldBlind(e,r){return this.randomBytes===void 0?!1:r===Jt?!0:e!==this.BASE?!1:(this.baseCanBeBlinded===void 0&&(this.baseCanBeBlinded=this.mulUnsafe(this.BASE,this.Point.Fn.ORDER).is0()),this.baseCanBeBlinded)}mulSecret(e,r,t,o){return this.shouldBlind(e,t)?this.mulCTBlinded(e,r,o):this.mulCT(e,r,o)}mulUnsafe(e,r,t){if(this.assertPoint(e),!Xe(r))throw new Error("invalid scalar");let o=so(e);if(o===1||r>=this.Point.Fn.ORDER)return Fn(this.Point,[e],[r],!0);let c=this.getWnafPrecomputes(o,e,this.bits,t);return this.wnafCachedCT(c,r).p}setWindowSize(e,r){this.assertPoint(e),Bl(r,this.bits);let t=Math.ceil((this.bits+Ei)/r)+1;Cl(t*2**(r-1),this.Point.Fp.BYTES),Oi.set(e,r),this.wnafPrecomputes.delete(e)}hasWindowSize(e){return so(e)!==1}};function Fn(n,e,r,t=!1){if(It(n),Ai(e,n),Ce(t,"allowOversized"),Al(r,n.Fn,t?n.Fn.ORDER**El:void 0),e.length!==r.length)throw new Error("arrays of points and scalars must have equal length");let o=e.map(i=>Ol(i,4)),c=r.map(i=>Il(i,4));return Nl(n.ZERO,o,c)}function Bi(n,e,r){if(e){if(e.ORDER!==n)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return At(e),e}else return Ot(n,{isLE:r})}function Ii(n,e,r={},t){if(n!=="weierstrass"&&n!=="edwards")throw new Error('expected curve type "weierstrass" or "edwards"');if(t===void 0&&(t=n==="edwards"),!e||typeof e!="object")throw new Error(`expected valid ${n} CURVE object`);Re(r);let o=n==="weierstrass"?"b":"d",c={};for(let l of["p","n","h","Gx","Gy","a",o]){let d=fe(e,l);d!==void 0&&(c[l]=d)}for(let l of["p","n","h"]){let d=c[l];if(!(Xe(d)&&d!==co))throw new Error(`CURVE.${l} must be positive bigint`)}let i=Bi(c.p,fe(r,"Fp"),t),a=Bi(c.n,fe(r,"Fn"),t);for(let l of["Gx","Gy","a",o])if(!i.isValid(c[l]))throw new Error(`CURVE.${l} must be valid field element of CURVE.Fp`);return e=Object.freeze({...e,...c}),{CURVE:e,Fp:i,Fn:a}}function Hi(n,e){return function(t){let o=n(t);return{secretKey:o,publicKey:e(o)}}}var qn=class{constructor(e,r){B(this,"oHash");B(this,"iHash");B(this,"blockLen");B(this,"outputLen");B(this,"canXOF",!1);B(this,"finished",!1);B(this,"destroyed",!1);if(Cn(e),xe(r,void 0,"key"),this.iHash=e.create(),typeof this.iHash.update!="function")throw new Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let t=this.blockLen,o=new Uint8Array(t),c,i;try{if(r.length>t){let a=e.create();try{c=new Uint8Array(Bn(a.outputLen)),a.update(r).digestInto(c)}finally{a.destroy()}}o.set(c??r);for(let a=0;a<o.length;a++)o[a]^=54;this.iHash.update(o),this.oHash=i=e.create();for(let a=0;a<o.length;a++)o[a]^=106;i.update(o)}catch(a){throw this.iHash.destroy(),i?.destroy(),a}finally{Ze(o),c&&Ze(c)}}update(e){return ft(this),this.iHash.update(e),this}digestInto(e){ft(this),An(e,this),this.finished=!0;let r=e.subarray(0,this.outputLen);this.iHash.digestInto(r),this.oHash.update(r),this.oHash.digestInto(r),this.destroy()}digest(){return ft(this),Qa(this)}_cloneInto(e){let r=e;e||(e=Object.create(Object.getPrototypeOf(this),{}));let{oHash:t,iHash:o,finished:c,destroyed:i,blockLen:a,outputLen:l,canXOF:d}=this;return e=e,e.finished=c,e.destroyed=i,e.blockLen=a,e.outputLen=l,e.canXOF=d,e.oHash=t._cloneInto(r?.oHash),e.iHash=o._cloneInto(r?.iHash),e}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},Qt=(()=>{let n=((e,r,t)=>Ja(new qn(e,r),t));return n.create=(e,r)=>new qn(e,r),n})();var Ll=BigInt(0),uo=class extends Error{constructor(e=""){super(e)}},Pe={Err:uo,_tlv:{encode:(n,e)=>{let{Err:r}=Pe;if(Zt(n,"tag"),n<0||n>255)throw new r("tlv.encode: wrong tag");if(ci(e,"data"),e.length&1)throw new r("tlv.encode: unpadded data");let t=e.length/2,o=Gt(t);if(o.length/2&128)throw new r("tlv.encode: long form length too big");let c=t>127?Gt(o.length/2|128):"";return Gt(n)+c+o+e},decode(n,e){let{Err:r}=Pe;e=me(e,void 0,"DER data");let t=0;if(n<0||n>255)throw new r("tlv.decode: wrong tag");if(e.length<2||e[t++]!==n)throw new r("tlv.decode: wrong tlv");let o=e[t++],c=!!(o&128),i=0;if(!c)i=o;else{let l=o&127;if(!l)throw new r("tlv.decode(long): indefinite length not supported");if(l>4)throw new r("tlv.decode(long): byte length is too big");let d=e.subarray(t,t+l);if(d.length!==l)throw new r("tlv.decode: length bytes not complete");if(d[0]===0)throw new r("tlv.decode(long): zero leftmost byte");for(let u of d)i=i<<8|u;if(t+=l,i<128)throw new r("tlv.decode(long): not minimal encoding")}let a=e.subarray(t,t+i);if(a.length!==i)throw new r("tlv.decode: wrong value length");return{v:a,l:e.subarray(t+i)}}},_int:{encode(n){let{Err:e}=Pe;if(_n(n),n<Ll)throw new e("integer: negative integers are not allowed");let r=Gt(n);if(Number.parseInt(r[0],16)&8&&(r="00"+r),r.length&1)throw new e("unexpected DER parsing assertion: unpadded hex");return r},decode(n){let{Err:e}=Pe;if(n.length<1)throw new e("invalid signature integer: empty");if(n[0]&128)throw new e("invalid signature integer: negative");if(n.length>1&&n[0]===0&&!(n[1]&128))throw new e("invalid signature integer: unnecessary leading zero");return _e(n)}},toSig(n,e){let{Err:r,_int:t,_tlv:o}=Pe;if(e!==void 0&&(Je(e,"maxScalarBytes"),e<1))throw new r("invalid signature: maxScalarBytes must be positive");let c=me(n,void 0,"signature"),{v:i,l:a}=o.decode(48,c);if(a.length)throw new r("invalid signature: left bytes after parsing");let{v:l,l:d}=o.decode(2,i),{v:u,l:h}=o.decode(2,d);if(h.length)throw new r("invalid signature: left bytes after parsing");if(e!==void 0&&(l.length>e||u.length>e))throw new r("invalid signature: integer too large");return{r:t.decode(l),s:t.decode(u)}},hexFromSig(n){let{_tlv:e,_int:r}=Pe;Re(n,{r:"bigint",s:"bigint"},{},"sig");let t=e.encode(2,r.encode(n.r)),o=e.encode(2,r.encode(n.s)),c=t+o;return e.encode(48,c)}},Kn=(Object.freeze(Pe._tlv),Object.freeze(Pe._int),Object.freeze(Pe));var Ni=(n,e)=>(n+(n>=0?e:-e)/Li)/e;function Ml(n,e,r){to("scalar",n,Fe,r);let[[t,o],[c,i]]=e,a=Ni(i*n,r),l=Ni(-o*n,r),d=n-a*t-l*c,u=-a*o-l*i,h=d<Fe,s=u<Fe;h&&(d=-d),s&&(u=-u);let f=Xt(Math.ceil(Ct(r)/2))+bt;if(d<Fe||d>=f||u<Fe||u>=f)throw new Error("splitScalar (endomorphism): failed for k");return{k1neg:h,k1:d,k2neg:s,k2:u}}function ho(n){if(typeof n!="string")throw new TypeError("Signature format must be a string, got type="+typeof n);if(!["compact","recovered","der"].includes(n))throw new RangeError('Signature format must be "compact", "recovered", or "der"');return n}function fo(n,e){Re(n);let r={};for(let t of Object.keys(e)){let o=fe(n,t);r[t]=o===void 0?e[t]:o}return Ce(r.lowS,"lowS"),Ce(r.prehash,"prehash"),r.format!==void 0&&ho(r.format),r}var Fe=BigInt(0),bt=BigInt(1),Li=BigInt(2),Vn=BigInt(3),Rl=BigInt(4);function Mi(n,e={}){let r=Ii("weierstrass",n,e),t=r.Fp,o=r.Fn,c=r.CURVE,{h:i,n:a}=c;Re(e,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object",randomBytes:"function"});let l=fe(e,"endo"),d=fe(e,"allowInfinityPoint"),u=fe(e,"clearCofactor"),h=fe(e,"isTorsionFree"),s=fe(e,"fromBytes"),f=fe(e,"toBytes"),E=fe(e,"randomBytes")??Sn,y;if(l){let g=fe(l,"beta"),p=fe(l,"basises");if(!t.is0(c.a)||typeof g!="bigint"||!Array.isArray(p))throw new Error('invalid endo: expected "beta": bigint and "basises": array');y={beta:g,basises:p.map(m=>[...m])}}let k=Si(t,o);function A(){if(!t.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function N(g,p,m){if(p.is0()){if(!d)throw new RangeError("bad point: ZERO");return Uint8Array.of(0)}let{x,y:O}=p.toAffine(),M=t.toBytes(x);if(Ce(m,"isCompressed"),m){A();let L=!t.isOdd(O);return Ue(Ri(L),M)}else return Ue(Uint8Array.of(4),M,t.toBytes(O))}function z(g){me(g,void 0,"Point");let{publicKey:p,publicKeyUncompressed:m}=k,x=g.length,O=g[0],M=g.subarray(1);if(d&&x===1&&O===0)return{x:t.ZERO,y:t.ZERO};if(x===p&&(O===2||O===3)){let L=t.fromBytes(M);if(!t.isValid(L))throw new RangeError("bad point: is not on curve, wrong x");let R=T(L),_;try{_=t.sqrt(R)}catch(D){let X=D instanceof Error?": "+D.message:"";throw new RangeError("bad point: is not on curve, sqrt error"+X)}if(t.is0(_))throw new RangeError("bad point: y=0");A();let K=t.isOdd(_);return(O&1)===1!==K&&(_=t.neg(_)),{x:L,y:_}}else if(x===m&&O===4){let L=t.BYTES,R=t.fromBytes(M.subarray(0,L)),_=t.fromBytes(M.subarray(L,L*2));if(!I(R,_))throw new RangeError("bad point: is not on curve");if(t.is0(_))throw new RangeError("bad point: y=0");return{x:R,y:_}}else throw new RangeError(`bad point: got length ${x}, expected compressed=${p} or uncompressed=${m}`)}let re=f===void 0?N:f,V=s===void 0?z:s,ie=t.mul(c.b,Vn),v=t.is0(c.a)?g=>t.ZERO:g=>t.mul(c.a,g),H=t.eql(c.a,t.neg(t.mul(t.ONE,Vn))),w=c.b;function T(g){let p=t.sqr(g),m=t.mul(p,g);return t.add(t.add(m,t.mul(g,c.a)),c.b)}function I(g,p){let m=t.sqr(p),x=T(g);return t.eql(m,x)}if(!I(c.Gx,c.Gy))throw new Error("bad curve params: generator point");let j=t.mul(t.pow(c.a,Vn),Rl),q=t.mul(t.sqr(c.b),BigInt(27));if(t.is0(t.add(j,q)))throw new Error("bad curve params: a or b");function G(g,p,m=!1){if(!t.isValid(p)||m&&t.is0(p))throw new RangeError(`bad point coordinate ${g}`);return typeof p=="object"&&p!==null?t.create(p):p}function Q(g){if(!(g instanceof Z))throw new Error("Weierstrass Point expected")}function te(g){if(!y||!y.basises)throw new Error("no endo");return Ml(g,y.basises,o.ORDER)}function P(g,p,m,x){if(!o.isValid(x))throw new RangeError("invalid scalar: out of range");if(y){let{k1neg:O,k1:M,k2neg:L,k2:R}=te(x),_=new Z(t.mul(m.X,y.beta),m.Y,m.Z);g.push(O?m.negate():m,L?_.negate():_),p.push(M,R)}else g.push(m),p.push(x)}let $=new WeakSet,C=class C{constructor(p,m,x){B(this,"X");B(this,"Y");B(this,"Z");this.X=G("x",p),this.Y=G("y",m,!0),this.Z=G("z",x),Object.freeze(this)}static CURVE(){return c}static fromAffine(p){let{x:m,y:x}=p||{};if(!p||!t.isValid(m)||!t.isValid(x))throw new Error("invalid affine point");if(p instanceof C)throw new Error("projective point not allowed");return t.is0(m)&&t.is0(x)?C.ZERO:new C(m,x,t.ONE)}static fromBytes(p){let m=C.fromAffine(V(me(p,void 0,"point")));return m.assertValidity(),m}static fromHex(p){return C.fromBytes(Rn(p))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(p=6,m=!0){return Ce(m,"isLazy"),ue.setWindowSize(this,p),m||this.multiply(Vn),this}assertValidity(){let p=this;if(p.is0()){if(d&&t.is0(p.X)&&t.is0(p.Z))return;throw new RangeError("bad point: ZERO")}if($.has(p))return;let{X:m,Y:x,Z:O}=p,M=t.sqr(O),L=t.mul(t.sqr(x),O),R=t.mul(t.sqr(m),m),_=t.add(t.add(R,v(t.mul(m,M))),t.mul(c.b,t.mul(M,O)));if(!t.eql(L,_))throw new RangeError("bad point: equation left != right");if(!p.isTorsionFree())throw new RangeError("bad point: not in prime-order subgroup");$.add(p)}hasEvenY(){let{y:p}=this.toAffine();if(!t.isOdd)throw new Error("Field doesn't support isOdd");return!t.isOdd(p)}equals(p){Q(p);let{X:m,Y:x,Z:O}=this,{X:M,Y:L,Z:R}=p,_=t.eql(t.mul(m,R),t.mul(M,O)),K=t.eql(t.mul(x,R),t.mul(L,O));return _&&K}negate(){return new C(this.X,t.neg(this.Y),this.Z)}double(){let{X:p,Y:m,Z:x}=this;if(H){let D=t.sqr(p),X=t.sqr(m),Y=t.sqr(x),W=t.mul(p,m);W=t.addN(W,W);let S=t.mul(p,x);S=t.addN(S,S);let U=t.mul(w,Y);U=t.subN(U,S);let J=t.addN(U,U);return U=t.addN(J,U),J=t.subN(X,U),U=t.addN(X,U),U=t.mul(J,U),J=t.mul(J,W),W=t.addN(Y,Y),Y=t.addN(Y,W),S=t.mul(w,S),S=t.subN(S,Y),S=t.subN(S,D),W=t.addN(S,S),S=t.addN(S,W),W=t.addN(D,D),D=t.addN(W,D),D=t.subN(D,Y),D=t.mul(D,S),U=t.add(U,D),D=t.mul(m,x),D=t.addN(D,D),S=t.mul(D,S),J=t.sub(J,S),S=t.mul(D,X),S=t.add(S,S),S=t.add(S,S),new C(J,U,S)}let O=t.ZERO,M=t.ZERO,L=t.ZERO,R=t.mul(p,p),_=t.mul(m,m),K=t.mul(x,x),F=t.mul(p,m);return F=t.add(F,F),L=t.mul(p,x),L=t.add(L,L),O=v(L),M=t.mul(ie,K),M=t.add(O,M),O=t.sub(_,M),M=t.add(_,M),M=t.mul(O,M),O=t.mul(F,O),L=t.mul(ie,L),K=v(K),F=t.sub(R,K),F=v(F),F=t.add(F,L),L=t.add(R,R),R=t.add(L,R),R=t.add(R,K),R=t.mul(R,F),M=t.add(M,R),K=t.mul(m,x),K=t.add(K,K),R=t.mul(K,F),O=t.sub(O,R),L=t.mul(K,_),L=t.add(L,L),L=t.add(L,L),new C(O,M,L)}add(p){Q(p);let{X:m,Y:x,Z:O}=this,{X:M,Y:L,Z:R}=p;if(H){let J=t.mul(m,M),oe=t.mul(x,L),ae=t.mul(O,R),ke=t.addN(m,x),le=t.addN(M,L);ke=t.mul(ke,le),le=t.addN(J,oe),ke=t.subN(ke,le),le=t.addN(x,O);let ee=t.addN(L,R);le=t.mul(le,ee),ee=t.addN(oe,ae),le=t.subN(le,ee),ee=t.addN(m,O);let ne=t.addN(M,R);ee=t.mul(ee,ne),ne=t.addN(J,ae),ne=t.subN(ee,ne);let ge=t.mul(w,ae);return ee=t.subN(ne,ge),ge=t.addN(ee,ee),ee=t.addN(ee,ge),ge=t.subN(oe,ee),ee=t.addN(oe,ee),ne=t.mul(w,ne),oe=t.addN(ae,ae),ae=t.addN(oe,ae),ne=t.subN(ne,ae),ne=t.subN(ne,J),oe=t.addN(ne,ne),ne=t.addN(oe,ne),oe=t.addN(J,J),J=t.addN(oe,J),J=t.subN(J,ae),oe=t.mul(le,ne),ae=t.mul(J,ne),ne=t.mul(ee,ge),ne=t.add(ne,ae),ee=t.mul(ke,ee),ee=t.sub(ee,oe),ge=t.mul(le,ge),oe=t.mul(ke,J),ge=t.add(ge,oe),new C(ee,ne,ge)}let _=t.ZERO,K=t.ZERO,F=t.ZERO,D=t.mul(m,M),X=t.mul(x,L),Y=t.mul(O,R),W=t.add(m,x),S=t.add(M,L);W=t.mul(W,S),S=t.add(D,X),W=t.sub(W,S),S=t.add(m,O);let U=t.add(M,R);return S=t.mul(S,U),U=t.add(D,Y),S=t.sub(S,U),U=t.add(x,O),_=t.add(L,R),U=t.mul(U,_),_=t.add(X,Y),U=t.sub(U,_),F=v(S),_=t.mul(ie,Y),F=t.add(_,F),_=t.sub(X,F),F=t.add(X,F),K=t.mul(_,F),X=t.add(D,D),X=t.add(X,D),Y=v(Y),S=t.mul(ie,S),X=t.add(X,Y),Y=t.sub(D,Y),Y=v(Y),S=t.add(S,Y),D=t.mul(X,S),K=t.add(K,D),D=t.mul(U,S),_=t.mul(W,_),_=t.sub(_,D),D=t.mul(W,X),F=t.mul(U,F),F=t.add(F,D),new C(_,K,F)}subtract(p){return Q(p),this.add(p.negate())}is0(){return this.equals(C.ZERO)}multiply(p){if(!o.isValidNot0(p))throw new RangeError("invalid scalar: out of range");let{p:m,f:x}=ue.mulSecret(this,p,i,pe);return pe([m,x])[0]}multiplyUnsafe(p){let m=this,x=p;if(!o.isValid(x))throw new RangeError("invalid scalar: out of range");if(x===Fe||m.is0())return C.ZERO;if(x===bt)return m;if(ue.hasWindowSize(this))return ue.mulUnsafe(m,x,pe);let O=[],M=[];return P(O,M,m,x),Fn(C,O,M)}mulAddUnsafe(p,m,x){Q(m);let O=[],M=[];return P(O,M,this,p),P(O,M,m,x),Fn(C,O,M)}toAffine(p){let m=this,x=p;if(x!=null&&!t.isValid(x))throw new RangeError('"invertedZ" expected valid field element');let{X:O,Y:M,Z:L}=m;if(t.eql(L,t.ONE))return{x:O,y:M};let R=m.is0();x==null&&(x=R?t.ONE:t.inv(L));let _=t.mul(O,x),K=t.mul(M,x),F=t.mul(L,x);if(R)return{x:t.ZERO,y:t.ZERO};if(!t.eql(F,t.ONE))throw new Error("invZ was invalid");return{x:_,y:K}}isTorsionFree(){return i===bt?!0:h?h(C,this):ue.mulUnsafe(this,a).is0()}clearCofactor(){return i===bt?this:u?u(C,this):i<o.ORDER?this.multiplyUnsafe(i):ue.mulUnsafe(this,i,pe)}isSmallOrder(){return i===bt?this.is0():this.clearCofactor().is0()}toBytes(p=!0){return Ce(p,"isCompressed"),this.assertValidity(),re(C,this,p)}toHex(p=!0){return Jr(this.toBytes(p))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}};B(C,"BASE",new C(c.Gx,c.Gy,t.ONE)),B(C,"ZERO",new C(t.ZERO,t.ONE,t.ZERO)),B(C,"Fp",t),B(C,"Fn",o);let Z=C,pe=g=>Ci(Z,g),ue=new Pn(Z,E);return ue.bits>=6&&Z.BASE.precompute(6),Object.freeze(Z.prototype),Object.freeze(Z),Z}function Ri(n){return Uint8Array.of(n?2:3)}function Si(n,e){return{secretKey:e.BYTES,publicKey:1+n.BYTES,publicKeyUncompressed:1+2*n.BYTES,publicKeyHasPrefix:!0,signature:2*e.BYTES}}function Sl(n,e={}){It(n),Re(e,{},{randomBytes:"function"});let{Fn:r}=n,t=fe(e,"randomBytes")??Sn,o=Object.assign(Si(n.Fp,r),{seed:Math.max(zn(r.ORDER),16)});function c(f){try{let E=r.fromBytes(f);return r.isValidNot0(E)}catch{return!1}}function i(f,E){let{publicKey:y,publicKeyUncompressed:k}=o;E!==void 0&&Ce(E,"isCompressed");try{let A=f.length;return E===!0&&A!==y||E===!1&&A!==k?!1:!n.fromBytes(f).is0()}catch{return!1}}function a(f){return f=f===void 0?t(o.seed):f,Un(me(f,o.seed,"seed"),r.ORDER)}function l(f,E=!0){return n.BASE.multiply(r.fromBytes(f)).toBytes(E)}function d(f){let{secretKey:E,publicKey:y,publicKeyUncompressed:k}=o,A=r._lengths;if(!Bt(f))return;let N=me(f,void 0,"key").length,z=N===y||N===k,re=N===E||!!A?.includes(N);if(!(z&&re))return z}function u(f,E,y=!0){if(d(f)===!0)throw new Error("first arg must be private key");if(d(E)===!1)throw new Error("second arg must be public key");let k=r.fromBytes(f),A=n.fromBytes(E);if(A.is0())throw new Error("invalid public key: point at infinity");return A.multiply(k).toBytes(y)}let h={isValidSecretKey:c,isValidPublicKey:i,randomSecretKey:a},s=Hi(a,l);return Object.freeze(h),Object.freeze(o),Object.freeze({getPublicKey:l,getSharedSecret:u,keygen:s,Point:n,utils:h,lengths:o})}function _i(n,e,r={}){It(n);let t=e;Cn(t),Re(r,{},{hmac:"function",lowS:"boolean",randomBytes:"function",bits2int:"function",bits2int_modN:"function"});let o=Object.create(null);for(let C of["hmac","lowS","randomBytes","bits2int","bits2int_modN"]){let g=fe(r,C);g!==void 0&&(o[C]=g)}let c=o.randomBytes===void 0?Sn:o.randomBytes,i=o.hmac===void 0?(C,g)=>Qt(t,C,g):o.hmac,{Fp:a,Fn:l}=n,{ORDER:d,BITS:u}=l,h=zn(d),s=lo(c,h),{keygen:f,getPublicKey:E,getSharedSecret:y,utils:k,lengths:A}=Sl(n,o),N={prehash:!0,lowS:typeof o.lowS=="boolean"?o.lowS:!0,format:"compact",extraEntropy:!1},z=d*Li+bt<a.ORDER;function re(C){let g=d>>bt;return C>g}function V(C,g){if(!l.isValidNot0(g))throw new Error(`invalid signature ${C}: out of range 1..Point.Fn.ORDER`);return g}function ie(){if(!a.isOdd)throw new Error("Field doesn't support isOdd")}function v(C,g,p){return ie(),(C===p?0:2)|Number(a.isOdd(g))}function H(){if(z)throw new Error('"recovered" sig type is not supported for cofactor >2 curves')}function w(C,g){ho(g);let p=A.signature,m=g==="compact"?p:g==="recovered"?p+1:void 0;return me(C,m)}class T{constructor(g,p,m){B(this,"r");B(this,"s");B(this,"recovery");if(this.r=V("r",g),this.s=V("s",p),m!=null){if(H(),![0,1,2,3].includes(m))throw new Error("invalid recovery id");this.recovery=m}Object.freeze(this)}static fromBytes(g,p=N.format){w(g,p);let m;if(p==="der"){if(g.length>2*l.BYTES+16)throw new Kn.Err("invalid signature: DER signature too long");let{r:L,s:R}=Kn.toSig(me(g),l.BYTES+1);return new T(L,R)}p==="recovered"&&(m=g[0],p="compact",g=g.subarray(1));let x=A.signature/2,O=g.subarray(0,x),M=g.subarray(x,x*2);return new T(l.fromBytes(O),l.fromBytes(M),m)}static fromHex(g,p){return this.fromBytes(Rn(g),p)}assertRecovery(){let{recovery:g}=this;if(g==null)throw new Error("invalid recovery id: must be present");return g}addRecoveryBit(g){return new T(this.r,this.s,g)}recoverPublicKey(g){let{r:p,s:m}=this,x=this.assertRecovery(),O=x===2||x===3?p+d:p;if(!a.isValid(O))throw new Error("invalid recovery id: sig.r+curve.n != R.x");let M=a.toBytes(O),L=n.fromBytes(Ue(Ri((x&1)===0),M)),R=l.inv(O),_=j(me(g,void 0,"msgHash")),K=l.create(-_*R),F=l.create(m*R),D=n.BASE.mulAddUnsafe(K,L,F);if(D.is0())throw new Error("invalid recovery: point at infinify");return D.assertValidity(),D}hasHighS(){return re(this.s)}toBytes(g=N.format){if(ho(g),g==="der")return Rn(Kn.hexFromSig(this));let{r:p,s:m}=this,x=l.toBytes(p),O=l.toBytes(m);return g==="recovered"?(H(),Ue(Uint8Array.of(this.assertRecovery()),x,O)):Ue(x,O)}toHex(g){return Jr(this.toBytes(g))}}Object.freeze(T.prototype),Object.freeze(T);let I=o.bits2int===void 0?function(g){if(g.length>8192)throw new Error("input is too large");let p=_e(g),m=g.length*8-u;return m>0?p>>BigInt(m):p}:o.bits2int,j=o.bits2int_modN===void 0?function(g){return l.create(I(g))}:o.bits2int_modN,q=Xt(u);function G(C){return to("num < 2^"+u,C,Fe,q),l.toBytes(C)}function Q(C,g){return me(C,void 0,"message"),g?me(t(C),void 0,"prehashed message"):C}function te(C,g,p){let{lowS:m,prehash:x,extraEntropy:O,format:M}=fo(p,N);C=Q(C,x);let L=j(C),R=l.fromBytes(g);if(!l.isValidNot0(R))throw new Error("invalid private key");let _=[G(R),G(L)];if(O!==!1){let X=O===!0?c(A.secretKey):O;_.push(me(X,void 0,"extraEntropy"))}let K=Ue(..._),F=L;function D(X){let Y=I(X);if(!l.isValidNot0(Y))return;let W=n.BASE.multiply(Y).toAffine(),S=l.create(W.x);if(S===Fe)return;let U;if(s!==void 0){let ae=_e(Un(s(h),d)),ke=l.inv(l.mul(ae,Y)),le=l.mul(ae,F),ee=l.mul(ae,R);U=l.create(ke*l.create(le+ee*S))}else{let ae=wi(Y,d);U=l.create(ae*l.create(F+S*R))}if(U===Fe)return;let J=v(W.x,W.y,S),oe=U;return m&&re(U)&&(oe=l.neg(U),J^=1),new T(S,oe,z?void 0:J)}return{seed:K,k2sig:D,format:M}}function P(C,g,p={}){let{seed:m,k2sig:x,format:O}=te(C,g,p);return di(t.outputLen,l.BYTES,i)(m,x).toBytes(O)}let $;function Z(){if($!==void 0)return $;let C=[],g=[[n.BASE,!0],[n.BASE,!1],[n.ZERO,!0]];for(let[p,m]of g)try{let x=p.toBytes(m).length;C.includes(x)||C.push(x)}catch{}return $=C}function pe(C,g,p,m={}){let{lowS:x,prehash:O,format:M}=fo(m,N);p=me(p,void 0,"publicKey");let L=Z();if(!L.includes(p.length))throw new RangeError(`"publicKey" expected Uint8Array of length ${L.join(" or ")}, got length=${p.length}`);if(g=Q(g,O),!Bt(C)){let R=C instanceof T?", use sig.toBytes()":"";throw new TypeError("verify expects Uint8Array signature"+R)}w(C,M);try{let R=T.fromBytes(C,M),_=n.fromBytes(p);if(_.is0()||x&&R.hasHighS())return!1;let{r:K,s:F}=R,D=j(g),X=l.inv(F),Y=l.create(D*X),W=l.create(K*X),S=n.BASE.mulAddUnsafe(Y,_,W);if(S.is0())return!1;let U=S.toAffine();return!(l.create(U.x)!==K||M==="recovered"&&R.recovery!==v(U.x,U.y,K))}catch{return!1}}function ue(C,g,p={}){let{prehash:m}=fo(p,N);return g=Q(g,m),T.fromBytes(C,"recovered").recoverPublicKey(g).toBytes()}return Object.freeze({keygen:f,getPublicKey:E,getSharedSecret:y,utils:k,lengths:A,Point:n,sign:P,verify:pe,recoverPublicKey:ue,Signature:T,hash:t})}var go={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},_l={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]};var ji=BigInt(2);function jl(n){let e=go.p,r=BigInt(3),t=BigInt(6),o=BigInt(11),c=BigInt(22),i=BigInt(23),a=BigInt(44),l=BigInt(88),d=n*n*n%e,u=d*d*n%e,h=Ne(u,r,e)*u%e,s=Ne(h,r,e)*u%e,f=Ne(s,ji,e)*d%e,E=Ne(f,o,e)*f%e,y=Ne(E,c,e)*E%e,k=Ne(y,a,e)*y%e,A=Ne(k,l,e)*k%e,N=Ne(A,a,e)*y%e,z=Ne(N,r,e)*u%e,re=Ne(z,i,e)*E%e,V=Ne(re,t,e)*d%e,ie=Ne(V,ji,e);if(!po.eql(po.sqr(ie),n))throw new Error("Cannot find square root");return ie}var po=Ot(go.p,{sqrt:jl}),Dl=Mi(go,{Fp:po,endo:_l}),Ht=_i(Dl,$t);var mo=new Int32Array(new ArrayBuffer(64)),Di=new Int32Array(32),zi=new Int32Array(new ArrayBuffer(20)),Ui=Int32Array.from([1732584193,4023233417,2562383102,271733878,3285377520]);function zl(n,e,r){n[e]=r,n[e+1]=r>>>8,n[e+2]=r>>>16,n[e+3]=r>>>24}function bo(n,e){let r=n[0],t=r,o=n[1],c=o,i=n[2],a=i,l=n[3],d=l,u=n[4],h=u,s,f;s=(r+e[0]|0)+(o^(i^l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1352829926|0)+e[5]|0)+(c^(a|~d))|0,f=(s<<8|s>>>24)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[1]|0)+(o^(i^l))|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1352829926|0)+e[14]|0)+(c^(a|~d))|0,f=(s<<9|s>>>23)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[2]|0)+(o^(i^l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1352829926|0)+e[7]|0)+(c^(a|~d))|0,f=(s<<9|s>>>23)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[3]|0)+(o^(i^l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1352829926|0)+e[0]|0)+(c^(a|~d))|0,f=(s<<11|s>>>21)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[4]|0)+(o^(i^l))|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1352829926|0)+e[9]|0)+(c^(a|~d))|0,f=(s<<13|s>>>19)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[5]|0)+(o^(i^l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1352829926|0)+e[2]|0)+(c^(a|~d))|0,f=(s<<15|s>>>17)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[6]|0)+(o^(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1352829926|0)+e[11]|0)+(c^(a|~d))|0,f=(s<<15|s>>>17)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[7]|0)+(o^(i^l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1352829926|0)+e[4]|0)+(c^(a|~d))|0,f=(s<<5|s>>>27)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[8]|0)+(o^(i^l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1352829926|0)+e[13]|0)+(c^(a|~d))|0,f=(s<<7|s>>>25)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[9]|0)+(o^(i^l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1352829926|0)+e[6]|0)+(c^(a|~d))|0,f=(s<<7|s>>>25)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[10]|0)+(o^(i^l))|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1352829926|0)+e[15]|0)+(c^(a|~d))|0,f=(s<<8|s>>>24)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[11]|0)+(o^(i^l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1352829926|0)+e[8]|0)+(c^(a|~d))|0,f=(s<<11|s>>>21)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[12]|0)+(o^(i^l))|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1352829926|0)+e[1]|0)+(c^(a|~d))|0,f=(s<<14|s>>>18)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[13]|0)+(o^(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1352829926|0)+e[10]|0)+(c^(a|~d))|0,f=(s<<14|s>>>18)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[14]|0)+(o^(i^l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1352829926|0)+e[3]|0)+(c^(a|~d))|0,f=(s<<12|s>>>20)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[15]|0)+(o^(i^l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1352829926|0)+e[12]|0)+(c^(a|~d))|0,f=(s<<6|s>>>26)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[7]|0)+(l^o&(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1548603684|0)+e[6]|0)+(c&d|a&~d)|0,f=(s<<9|s>>>23)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[4]|0)+(l^o&(i^l))|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1548603684|0)+e[11]|0)+(c&d|a&~d)|0,f=(s<<13|s>>>19)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[13]|0)+(l^o&(i^l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1548603684|0)+e[3]|0)+(c&d|a&~d)|0,f=(s<<15|s>>>17)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[1]|0)+(l^o&(i^l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1548603684|0)+e[7]|0)+(c&d|a&~d)|0,f=(s<<7|s>>>25)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[10]|0)+(l^o&(i^l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1548603684|0)+e[0]|0)+(c&d|a&~d)|0,f=(s<<12|s>>>20)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[6]|0)+(l^o&(i^l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1548603684|0)+e[13]|0)+(c&d|a&~d)|0,f=(s<<8|s>>>24)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[15]|0)+(l^o&(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1548603684|0)+e[5]|0)+(c&d|a&~d)|0,f=(s<<9|s>>>23)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[3]|0)+(l^o&(i^l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1548603684|0)+e[10]|0)+(c&d|a&~d)|0,f=(s<<11|s>>>21)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[12]|0)+(l^o&(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1548603684|0)+e[14]|0)+(c&d|a&~d)|0,f=(s<<7|s>>>25)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[0]|0)+(l^o&(i^l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1548603684|0)+e[15]|0)+(c&d|a&~d)|0,f=(s<<7|s>>>25)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[9]|0)+(l^o&(i^l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1548603684|0)+e[8]|0)+(c&d|a&~d)|0,f=(s<<12|s>>>20)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[5]|0)+(l^o&(i^l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1548603684|0)+e[12]|0)+(c&d|a&~d)|0,f=(s<<7|s>>>25)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[2]|0)+(l^o&(i^l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1548603684|0)+e[4]|0)+(c&d|a&~d)|0,f=(s<<6|s>>>26)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[14]|0)+(l^o&(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1548603684|0)+e[9]|0)+(c&d|a&~d)|0,f=(s<<15|s>>>17)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[11]|0)+(l^o&(i^l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1548603684|0)+e[1]|0)+(c&d|a&~d)|0,f=(s<<13|s>>>19)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[8]|0)+(l^o&(i^l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1548603684|0)+e[2]|0)+(c&d|a&~d)|0,f=(s<<11|s>>>21)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[3]|0)+((o|~i)^l)|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1836072691|0)+e[15]|0)+((c|~a)^d)|0,f=(s<<9|s>>>23)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[10]|0)+((o|~i)^l)|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1836072691|0)+e[5]|0)+((c|~a)^d)|0,f=(s<<7|s>>>25)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[14]|0)+((o|~i)^l)|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1836072691|0)+e[1]|0)+((c|~a)^d)|0,f=(s<<15|s>>>17)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[4]|0)+((o|~i)^l)|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1836072691|0)+e[3]|0)+((c|~a)^d)|0,f=(s<<11|s>>>21)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[9]|0)+((o|~i)^l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1836072691|0)+e[7]|0)+((c|~a)^d)|0,f=(s<<8|s>>>24)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[15]|0)+((o|~i)^l)|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1836072691|0)+e[14]|0)+((c|~a)^d)|0,f=(s<<6|s>>>26)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[8]|0)+((o|~i)^l)|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1836072691|0)+e[6]|0)+((c|~a)^d)|0,f=(s<<6|s>>>26)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[1]|0)+((o|~i)^l)|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1836072691|0)+e[9]|0)+((c|~a)^d)|0,f=(s<<14|s>>>18)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[2]|0)+((o|~i)^l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1836072691|0)+e[11]|0)+((c|~a)^d)|0,f=(s<<12|s>>>20)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[7]|0)+((o|~i)^l)|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1836072691|0)+e[8]|0)+((c|~a)^d)|0,f=(s<<13|s>>>19)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[0]|0)+((o|~i)^l)|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1836072691|0)+e[12]|0)+((c|~a)^d)|0,f=(s<<5|s>>>27)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[6]|0)+((o|~i)^l)|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1836072691|0)+e[2]|0)+((c|~a)^d)|0,f=(s<<14|s>>>18)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[13]|0)+((o|~i)^l)|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1836072691|0)+e[10]|0)+((c|~a)^d)|0,f=(s<<13|s>>>19)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[11]|0)+((o|~i)^l)|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1836072691|0)+e[0]|0)+((c|~a)^d)|0,f=(s<<13|s>>>19)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[5]|0)+((o|~i)^l)|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1836072691|0)+e[4]|0)+((c|~a)^d)|0,f=(s<<7|s>>>25)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[12]|0)+((o|~i)^l)|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1836072691|0)+e[13]|0)+((c|~a)^d)|0,f=(s<<5|s>>>27)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[1]|0)+(o&l|i&~l)|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+2053994217|0)+e[8]|0)+(d^c&(a^d))|0,f=(s<<15|s>>>17)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[9]|0)+(o&l|i&~l)|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+2053994217|0)+e[6]|0)+(d^c&(a^d))|0,f=(s<<5|s>>>27)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[11]|0)+(o&l|i&~l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+2053994217|0)+e[4]|0)+(d^c&(a^d))|0,f=(s<<8|s>>>24)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[10]|0)+(o&l|i&~l)|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+2053994217|0)+e[1]|0)+(d^c&(a^d))|0,f=(s<<11|s>>>21)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[0]|0)+(o&l|i&~l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+2053994217|0)+e[3]|0)+(d^c&(a^d))|0,f=(s<<14|s>>>18)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[8]|0)+(o&l|i&~l)|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+2053994217|0)+e[11]|0)+(d^c&(a^d))|0,f=(s<<14|s>>>18)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[12]|0)+(o&l|i&~l)|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+2053994217|0)+e[15]|0)+(d^c&(a^d))|0,f=(s<<6|s>>>26)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[4]|0)+(o&l|i&~l)|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+2053994217|0)+e[0]|0)+(d^c&(a^d))|0,f=(s<<14|s>>>18)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[13]|0)+(o&l|i&~l)|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+2053994217|0)+e[5]|0)+(d^c&(a^d))|0,f=(s<<6|s>>>26)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[3]|0)+(o&l|i&~l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+2053994217|0)+e[12]|0)+(d^c&(a^d))|0,f=(s<<9|s>>>23)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[7]|0)+(o&l|i&~l)|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+2053994217|0)+e[2]|0)+(d^c&(a^d))|0,f=(s<<12|s>>>20)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[15]|0)+(o&l|i&~l)|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+2053994217|0)+e[13]|0)+(d^c&(a^d))|0,f=(s<<9|s>>>23)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[14]|0)+(o&l|i&~l)|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+2053994217|0)+e[9]|0)+(d^c&(a^d))|0,f=(s<<12|s>>>20)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[5]|0)+(o&l|i&~l)|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+2053994217|0)+e[7]|0)+(d^c&(a^d))|0,f=(s<<5|s>>>27)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[6]|0)+(o&l|i&~l)|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+2053994217|0)+e[10]|0)+(d^c&(a^d))|0,f=(s<<15|s>>>17)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[2]|0)+(o&l|i&~l)|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+2053994217|0)+e[14]|0)+(d^c&(a^d))|0,f=(s<<8|s>>>24)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[4]|0)+(o^(i|~l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(t+e[12]|0)+(c^(a^d))|0,f=(s<<8|s>>>24)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[0]|0)+(o^(i|~l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(t+e[15]|0)+(c^(a^d))|0,f=(s<<5|s>>>27)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[5]|0)+(o^(i|~l))|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(t+e[10]|0)+(c^(a^d))|0,f=(s<<12|s>>>20)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[9]|0)+(o^(i|~l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(t+e[4]|0)+(c^(a^d))|0,f=(s<<9|s>>>23)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[7]|0)+(o^(i|~l))|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(t+e[1]|0)+(c^(a^d))|0,f=(s<<12|s>>>20)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[12]|0)+(o^(i|~l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(t+e[5]|0)+(c^(a^d))|0,f=(s<<5|s>>>27)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[2]|0)+(o^(i|~l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(t+e[8]|0)+(c^(a^d))|0,f=(s<<14|s>>>18)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[10]|0)+(o^(i|~l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(t+e[7]|0)+(c^(a^d))|0,f=(s<<6|s>>>26)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[14]|0)+(o^(i|~l))|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(t+e[6]|0)+(c^(a^d))|0,f=(s<<8|s>>>24)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[1]|0)+(o^(i|~l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(t+e[2]|0)+(c^(a^d))|0,f=(s<<13|s>>>19)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[3]|0)+(o^(i|~l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(t+e[13]|0)+(c^(a^d))|0,f=(s<<6|s>>>26)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[8]|0)+(o^(i|~l))|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(t+e[14]|0)+(c^(a^d))|0,f=(s<<5|s>>>27)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[11]|0)+(o^(i|~l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(t+e[0]|0)+(c^(a^d))|0,f=(s<<15|s>>>17)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[6]|0)+(o^(i|~l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(t+e[3]|0)+(c^(a^d))|0,f=(s<<13|s>>>19)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[15]|0)+(o^(i|~l))|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(t+e[9]|0)+(c^(a^d))|0,f=(s<<11|s>>>21)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[13]|0)+(o^(i|~l))|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(t+e[11]|0)+(c^(a^d))|0,f=(s<<11|s>>>21)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,f=(n[1]+i|0)+d|0,n[1]=(n[2]+l|0)+h|0,n[2]=(n[3]+u|0)+t|0,n[3]=(n[4]+r|0)+c|0,n[4]=(n[0]+o|0)+a|0,n[0]=f}function Ul(n,e,r,t){let o=0;for(;o+4<=e;o+=4)r[o>>>2]=n[o]|n[o+1]<<8|n[o+2]<<16|n[o+3]<<24;let c=0,i=0;for(;o<e;o++,i+=8)c|=n[o]<<i;r[o>>>2]=c|128<<i;let a=e>55;if(r[a?30:14]=e*8,t.set(Ui),bo(t,r),a){for(let d=0;d<16;d++)r[d]=r[d+16];bo(t,r)}let l=new Uint8Array(20);for(let d=0;d<5;d++)zl(l,4*d,t[d]);return l}function Pl(n,e){try{return Ul(n,e,Di,zi)}finally{let r=e>55?32:16;for(let t=0;t<r;t++)Di[t]=0;for(let t=0;t<5;t++)zi[t]=0}}var yo=class extends gt{constructor(){super(64,20,8,!0);B(this,"S",Ui.slice())}get(){return this.S}_cloneInto(r){return(r||(r=new this.constructor)).S.set(this.S),this._cloneIntoMeta(r)}process(r,t){for(let o=0;o<16;o++,t+=4)mo[o]=r.getInt32(t,!0);bo(this.S,mo)}roundClean(){for(let r=0;r<16;r++)mo[r]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let r=0;r<5;r++)this.S[r]=0}},Fl=Yt(()=>new yo);function ql(n){return Vt(n,119,Pl)}var Pi=ql(Fl);var Kl=n=>Object.freeze(n());function Vl(n){return n instanceof Uint8Array||ArrayBuffer.isView(n)&&n.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in n&&n.BYTES_PER_ELEMENT===1}function Wt(n){if(!Vl(n))throw new TypeError("Uint8Array expected")}function Ki(n){if(typeof n!="function")throw new TypeError("function expected");return!0}function Vi(n,e){if(typeof e!="string")throw new TypeError(`${n}: string expected`);return!0}function Yl(n,e="number"){if(typeof n!="number")throw new TypeError(`${e}: expected number, got ${typeof n}`);if(!Number.isSafeInteger(n))throw new RangeError(`${e}: expected safe integer, got ${n}`)}function $l(...n){let e=c=>c,r=(c,i)=>a=>c(i(a)),t=n.map(c=>c.encode).reduceRight(r,e),o=n.map(c=>c.decode).reduce(r,e);return{encode:t,decode:o}}function Zl(...n){return $l(...n)}var Fi=(()=>{try{let n=new TextDecoder;return n.decode(Uint8Array.of(65,48,43,127))==="A0+"?n:void 0}catch{return}})(),wo=8192;function Gl(n){let e=n.length;if(Fi!==void 0&&e>=12)return Fi.decode(n);if(e<=wo)return String.fromCharCode.apply(null,n);let r="";for(let t=0;t<e;t+=wo)r+=String.fromCharCode.apply(null,n.subarray(t,t+wo));return r}function Xl(n,e){let r=n.length;if(r>128)throw new Error("alphabet: max 128 letters");let t=new Uint8Array(r),o=new Int8Array(128).fill(-1);for(let c=0;c<r;c++){let i=n.charCodeAt(c);if(n.codePointAt(c)!==i||i>127)throw new Error("alphabet: single-char ASCII letters only");t[c]=i,o[i]=c}if(e!==void 0)for(let c of Object.keys(e)){let i=c.charCodeAt(0),a=o[e[c].charCodeAt(0)];if(c.length!==1||i>127||a===void 0||a===-1)throw new Error(`alphabet: invalid alias ${c}`);o[i]=a}return{encode:c=>{let i=new Uint8Array(c.length);for(let a=0;a<c.length;a++){let l=c[a],d=t[l];if(d===void 0)throw new Error(`alphabet.encode: invalid digit ${l}`);i[a]=d}return Gl(i)},decode:c=>{Vi("decode",c);let i=c.length,a=new Uint8Array(i);for(let l=0;l<i;l++){let d=c.charCodeAt(l),u=d<128?o[d]:-1;if(u===-1)throw new Error(`Unknown letter "${c[l]}". Allowed: ${n}`);a[l]=u}return a}}}function Jl(n,e){if(Yl(n),n<=0)throw new RangeError(`checksum length must be positive: ${n}`);Ki(e);let r=e;return{encode(t){Wt(t);let o=r(t).slice(0,n),c=new Uint8Array(t.length+n);return c.set(t),c.set(o,t.length),c},decode(t){Wt(t);let o=t.slice(0,-n),c=t.slice(-n),i=r(o).slice(0,n);for(let a=0;a<n;a++)if(i[a]!==c[a])throw new Error("Invalid checksum");return o}}}var Ql=656356768;var qi=65536,Wl=2048,ed=4096,td=(n,e)=>({encode:r=>{Wt(r);let t=r.length;if(t===0)return new Uint8Array(0);if(t>=qi)throw new Error("invalid length");let o=0;for(;o<t-1&&r[o]===0;)o++;let c=Math.ceil(t/2),i=new Uint16Array(c),a=t&1;a&&(i[0]=r[0]);for(let E=a,y=a;E<t;E+=2,y++)i[y]=r[E]<<8|r[E+1];let l=[],d=0;for(;d<c;){let E=0;for(let y=d;y<c;y++){let k=E*65536+i[y],A=Math.floor(k/e);E=k-A*e,i[y]=A,A===0&&y===d&&d++}l.push(E)}let u=l.length-1,h=u*5;for(let E=l[u];h++,!(E<n);E=Math.floor(E/n));let s=new Uint8Array(o+h),f=s.length-1;for(let E=0;E<u;E++){let y=l[E];for(let k=0;k<5;k++)s[f--]=y%n,y=Math.floor(y/n)}for(let E=l[u];f>=o;E=Math.floor(E/n))s[f--]=E%n;return s},decode:r=>{Wt(r);let t=r.length;if(t===0)return new Uint8Array(0);if(t>=qi)throw new Error("invalid length");let o=0;for(;o<t-1&&r[o]===0;)o++;let c=new Uint16Array(Math.ceil(t*6/16)+1),i=0,a=0,l=t%5||5;for(;a<t;){let s=0,f=1;for(let y=a+l;a<y;a++){let k=r[a];if(k>=n)throw new Error(`invalid integer: ${k}`);s=s*n+k,f*=n}l=5;let E=s;for(let y=0;y<i;y++){let k=c[y]*f+E;E=Math.floor(k/65536),c[y]=k-E*65536}for(;E>0;E=Math.floor(E/65536))c[i++]=E%65536}let d=i===0?1:i*2-(c[i-1]<256?1:0),u=new Uint8Array(o+d),h=u.length-1;for(let s=0;s<i;s++){let f=c[s];u[h--]=f&255,h>=o&&(u[h--]=f>>8)}return u}}),nd=(n,e)=>{let r=Xl(e);return{encode(t){if(Wt(t),t.length>Wl)throw new Error("invalid length");return r.encode(n.encode(t))},decode(t){if(Vi("baseN.decode",t),t.length>ed)throw new Error("invalid length");return n.decode(r.decode(t))}}},rd=td(58,Ql);var od=n=>nd(rd,n),ad=Kl(()=>od("123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"));var Yn=n=>{Ki(n);let e=n;return Zl(Jl(4,r=>e(e(r))),ad)};var en=Ht.Point,Nt=en.Fn,xo=Yn($t),id=Uint8Array.from("Bitcoin seed".split(""),n=>n.charCodeAt(0)),ko={private:76066276,public:76067358},$n=2147483648,vo=255,sd=n=>Pi($t(n)),cd=n=>ht(n).getUint32(0,!1),We=(n,e="number")=>{if(typeof n!="number")throw new TypeError(`"${e}" expected number, got type=${typeof n}`);if(!Number.isSafeInteger(n)||n<0||n>2**32-1)throw new RangeError(`"${e}" expected integer in range 0..2**32-1, got ${n}`);let r=new Uint8Array(4);return ht(r).setUint32(0,n,!1),r},Eo=(n,e="versions")=>{if(!(typeof n=="object"&&n!==null))throw new Error("versions must be an object");return We(n.private,`${e}.private`),We(n.public,`${e}.public`),n},Zn=class n{constructor(e){B(this,"versions");B(this,"depth",0);B(this,"index",0);B(this,"parentFingerprint",0);B(this,"_chainCode",null);B(this,"_privateKey");B(this,"_publicKey");B(this,"_pubHash");if(!e||typeof e!="object")throw new Error("HDKey.constructor must not be called directly");let r=e.depth??0,t=e.index??0,o=e.parentFingerprint??0;if(!Number.isSafeInteger(r)||r<0||r>vo)throw new RangeError("HDKey: depth must be an integer in range 0..255");if(We(t,"index"),We(o,"parentFingerprint"),r===0&&(t!==0||o!==0))throw new Error("HDKey: zero depth with non-zero index/parent fingerprint");if(this.versions=e.versions?Eo(e.versions):ko,this.depth=r,e.chainCode&&xe(e.chainCode,32),this._chainCode=e.chainCode?Uint8Array.from(e.chainCode):null,this.index=t,this.parentFingerprint=o,e.publicKey&&e.privateKey)throw new Error("HDKey: publicKey and privateKey at same time.");if(e.privateKey){if(!Ht.utils.isValidSecretKey(e.privateKey))throw new Error("Invalid private key");this._privateKey=Uint8Array.from(e.privateKey),this._publicKey=Ht.getPublicKey(this._privateKey,!0)}else if(e.publicKey)this._publicKey=en.fromBytes(e.publicKey).toBytes(!0);else throw new Error("HDKey: no public or private key provided");this._pubHash=sd(this._publicKey)}get fingerprint(){if(!this._pubHash)throw new Error("No publicKey set!");return cd(this._pubHash)}get identifier(){return this._pubHash?Uint8Array.from(this._pubHash):void 0}get pubKeyHash(){return this._pubHash?Uint8Array.from(this._pubHash):void 0}get privateKey(){return this._privateKey?Uint8Array.from(this._privateKey):null}get publicKey(){return this._publicKey?Uint8Array.from(this._publicKey):null}get chainCode(){return this._chainCode?Uint8Array.from(this._chainCode):null}get privateExtendedKey(){let e=this._privateKey;if(!e)throw new Error("No private key");return xo.encode(this.serialize(this.versions.private,pt(Uint8Array.of(0),e)))}get publicExtendedKey(){if(!this._publicKey)throw new Error("No public key");return xo.encode(this.serialize(this.versions.public,this._publicKey))}static fromMasterSeed(e,r=ko){if(xe(e),r=Eo(r),8*e.length<128||8*e.length>512)throw new RangeError("HDKey: seed length must be between 128 and 512 bits; 256 bits is advised, got "+e.length);let t=Qt(Xr,id,e),o=t.slice(0,32),c=t.slice(32);return new n({versions:r,chainCode:c,privateKey:o})}static fromExtendedKey(e,r=ko){r=Eo(r);let t=xo.decode(e);if(t.length!==78)throw new Error(`HDKey: invalid extended key length: expected 78 bytes, got ${t.length}`);let o=ht(t),c=o.getUint32(0,!1),i={versions:r,depth:t[4],parentFingerprint:o.getUint32(5,!1),index:o.getUint32(9,!1),chainCode:t.slice(13,45)},a=t.slice(45),l=a[0]===0;if(c!==r[l?"private":"public"])throw new Error("Version mismatch");return l?new n({...i,privateKey:a.slice(1)}):new n({...i,publicKey:a})}static fromJSON(e){return n.fromExtendedKey("xpriv"in e?e.xpriv:e.xpub)}derive(e){if(!/^[mM]'?/.test(e))throw new Error('Path must start with "m" or "M"');if(/^[mM]'?$/.test(e))return this;let r=e.replace(/^[mM]'?\//,"").split("/");if(r.length>vo-this.depth)throw new Error("HDKey: path exceeds the serializable depth 255");let t=this;for(let o of r){let c=/^(\d+)('?)$/.exec(o),i=c&&c[1];if(!c||c.length!==3||typeof i!="string")throw new Error("invalid child index: "+o);let a=+i;if(!Number.isSafeInteger(a)||a>=$n)throw new Error("Invalid index");c[2]==="'"&&(a+=$n),t=t.deriveChild(a)}return t}deriveChild(e){return this._deriveChild(e)}_deriveChild(e,r){if(!this._publicKey||!this._chainCode)throw new Error("No publicKey or chainCode set");let t=We(e,"index");if(e>=$n){let u=this._privateKey;if(!u)throw new Error("Could not derive hardened child key");t=pt(Uint8Array.of(0),u,t)}else t=pt(this._publicKey,t);let o=r||Qt(Xr,this._chainCode,t);xe(o,64);let c=o.slice(0,32),i=o.slice(32),a={versions:this.versions,chainCode:i,depth:this.depth+1,parentFingerprint:this.fingerprint,index:e};if(a.depth>vo)throw new Error("HDKey: depth exceeds the serializable value 255");let l=()=>{let u=this._privateKey?4294967295:$n-1;if(e>=u)throw new Error(`HDKey: cannot retry child derivation at index ${e}`);return this.deriveChild(e+1)},d=Nt.fromBytes(c,!0);if(!Nt.isValid(d))return l();if(this._privateKey){let u=Nt.create(Nt.fromBytes(this._privateKey)+d);if(!Nt.isValidNot0(u))return l();a.privateKey=Nt.toBytes(u)}else{let u=en.fromBytes(this._publicKey),h=d===0n?u:u.add(en.BASE.multiply(d));if(h.equals(en.ZERO))return l();a.publicKey=h.toBytes(!0)}return new n(a)}sign(e){if(!this._privateKey)throw new Error("No privateKey set!");return xe(e,32),Ht.sign(e,this._privateKey,{prehash:!1})}verify(e,r){if(xe(e,32),xe(r,64),!this._publicKey)throw new Error("No publicKey set!");return Ht.verify(r,e,this._publicKey,{prehash:!1})}wipePrivateData(){return this._privateKey&&(this._privateKey.fill(0),this._privateKey=void 0),this}toJSON(){return this.toPrivateJSON()}toPrivateJSON(){return{xpriv:this.privateExtendedKey,xpub:this.publicExtendedKey}}serialize(e,r){if(!this._chainCode)throw new Error("No chainCode set");return xe(r,33),pt(We(e,"version"),new Uint8Array([this.depth]),We(this.parentFingerprint,"parentFingerprint"),We(this.index,"index"),this._chainCode,r)}};var ld=n=>n/2**32|0,dd=n=>n>>>0;function Yi(n,e,r,t){let o=ld(r),c=dd(r);n.setUint32(e,t?c:o,t),n.setUint32(e+4,t?o:c,t)}function Gn(n){return n instanceof Uint8Array||ArrayBuffer.isView(n)&&n.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in n&&n.BYTES_PER_ELEMENT===1}var tn=n=>n?`"${n}" `:"";function Ae(n,e=""){if(typeof n!="number")throw new TypeError(tn(e)+"expected number, got "+typeof n);if(!Number.isSafeInteger(n)||n<0)throw new RangeError(tn(e)+"expected integer >= 0, got "+n);return n}function Xn(n,e="outputLen"){if(Ae(n,e),n>=2**29)throw new RangeError(tn(e)+"expected fewer than 2^29 bytes");return n}function Zi(n,e=""){if(typeof n!="boolean")throw new TypeError(tn(e)+"expected boolean, got type="+typeof n);return n}function je(n,e,r=""){if(Gn(n)&&(e===void 0||n.length===e))return n;e!==void 0&&Ae(e,"length");let t=Gn(n),o=e!==void 0?` of length ${e}`:"",c=t?`length=${n.length}`:`type=${typeof n}`,i=tn(r)+"expected Uint8Array"+o+", got "+c;throw t?new RangeError(i):new TypeError(i)}function Jn(n){if(typeof n!="function"||typeof n.create!="function")throw new TypeError("expected hash wrapped by utils.createHasher");if(Object.prototype.hasOwnProperty.call(n,"tupleMode")&&n.tupleMode)throw new TypeError("expected a byte-stream hash");if(Ae(n.outputLen),Ae(n.blockLen),n.outputLen<1||n.blockLen<1)throw new Error("hash blockLen / outputLen must be >= 1")}function yt(n,e=!0){if(e!==!0&&e!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof e);if(n.destroyed)throw new Error("hash was destroyed");if(e&&n.finished)throw new Error("digest() was already called")}function Qn(n,e){je(n,void 0,"output");let r=e.outputLen;if(!(n.length>=r))throw new RangeError('"output" expected length >= '+r)}function nn(...n){for(let e=0;e<n.length;e++)n[e].fill(0)}function To(n){return new DataView(n.buffer,n.byteOffset,n.byteLength)}var Gi=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",ud=Array.from({length:256},(n,e)=>e.toString(16).padStart(2,"0"));function Wn(n){if(je(n),Gi)return n.toHex();let e=[],r="";for(let t of n)e.push(ud[t]),e.length===4096&&(r+=e.join(""),e.length=0);return r+e.join("")}function $i(n){return n>=48&&n<=57?n-48:n>=65&&n<=70?n-55:n>=97&&n<=102?n-87:void 0}function Bo(n){if(typeof n!="string")throw new TypeError("hex string expected, got "+typeof n);if(Gi)try{return Uint8Array.fromHex(n)}catch(o){throw o instanceof SyntaxError?new RangeError(o.message):o}let e=n.length,r=e/2;if(e%2)throw new RangeError("hex string expected, got unpadded hex of length "+e);let t=new Uint8Array(r);for(let o=0,c=0;o<r;o++,c+=2){let i=$i(n.charCodeAt(c)),a=$i(n.charCodeAt(c+1));if(i===void 0||a===void 0){let l=n[c]+n[c+1];throw new RangeError('hex string expected, got non-hex character "'+l+'" at index '+c)}t[o]=i*16+a}return t}function Xi(...n){let e=0;for(let t=0;t<n.length;t++){let o=n[t];je(o),e+=o.length}let r=new Uint8Array(e);for(let t=0,o=0;t<n.length;t++){let c=n[t];r.set(c,o),o+=c.length}return r}function Ji(n,e){try{return Xn(n.outputLen),n.update(e).digest()}catch(r){throw n.destroy(),r}}function Qi(n){let e;try{return e=new Uint8Array(Xn(n.outputLen)),n.digestInto(e),e}catch(r){throw e&&nn(e),n.destroy(),r}}function er(n,e,r,t=!1){let o=Uint8Array.prototype,c=Object.getPrototypeOf,i=ArrayBuffer.isView,a=Object.prototype.hasOwnProperty,l=Object.getOwnPropertyDescriptor(c(o),Symbol.toStringTag).get;return Object.freeze(Object.assign((u,h)=>t&&h!==void 0||!i(u)||c(u)!==o||l.call(u)!=="Uint8Array"||a.call(u,"length")||a.call(u,"buffer")||a.call(u,"byteOffset")||a.call(u,"byteLength")||u.length>e?n(u,h):r(u,u.length),n))}function fd(n,e,r){let t=e(void 0);return n.outputLen=t.outputLen,n.blockLen=t.blockLen,n.canXOF=t.canXOF,n.create=o=>e(o),r&&Object.assign(n,r),Object.freeze(n)}function tr(n,e){return fd((t,o)=>{let c=n(o);try{return c.update(t).digest()}catch(i){throw c.destroy(),i}},n,e)}function Wi(n=32){Ae(n,"bytesLength");let e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");if(n>65536)throw new RangeError(`"bytesLength" expected <= 65536, got ${n}`);return e.getRandomValues(new Uint8Array(n))}var es=n=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,n])});var Lt=class{constructor(e,r,t,o){B(this,"blockLen");B(this,"outputLen");B(this,"canXOF",!1);B(this,"padOffset");B(this,"isLE");B(this,"buffer");B(this,"view");B(this,"finished",!1);B(this,"length",0);B(this,"pos",0);B(this,"destroyed",!1);Ae(e,"blockLen"),Ae(r,"outputLen"),Ae(t,"padOffset"),Zi(o,"isLE"),this.blockLen=e,this.outputLen=r,this.padOffset=t,this.isLE=o,this.buffer=new Uint8Array(e),this.view=To(this.buffer)}update(e){yt(this),je(e);let{view:r,buffer:t,blockLen:o}=this,c=e.length,i=!1;for(let a=0;a<c;){let l=Math.min(o-this.pos,c-a);if(l===o){if(c-a<2*o&&e.byteLength-a>=o){t.set(c===o?e:e.subarray(a,a+o)),this.process(r,0),t.fill(0),a+=o,i=!0;continue}let d=To(e);for(;o<=c-a;a+=o)this.process(d,a);i=!0;continue}t.set(a===0&&l===c?e:e.subarray(a,a+l),this.pos),this.pos+=l,a+=l,this.pos===o&&(this.process(r,0),this.pos=0,i=!0)}return this.length+=e.length,i&&this.roundClean(),this}digestInto(e){yt(this),Qn(e,this),this.finished=!0;let{buffer:r,view:t,blockLen:o,isLE:c}=this,{pos:i}=this;r[i++]=128,r.fill(0,i),this.padOffset>o-i&&(this.process(t,0),r.fill(0)),Yi(t,o-8,this.length*8,c),this.process(t,0),this.roundClean();let a=this.outputLen,l=a/4,d=this.get();if(a%4||l>d.length)throw new Error("invalid outputLen");for(let u=0,h=0;u<l;u++,h+=4){let s=d[u];c?(e[h]=s,e[h+1]=s>>>8,e[h+2]=s>>>16,e[h+3]=s>>>24):(e[h]=s>>>24,e[h+1]=s>>>16,e[h+2]=s>>>8,e[h+3]=s)}}digest(){let{buffer:e,outputLen:r}=this;this.digestInto(e);let t=e.slice(0,r);return this.destroy(),t}_cloneIntoMeta(e){let{buffer:r,length:t,finished:o,destroyed:c,pos:i}=this;return e.destroyed=c,e.finished=o,e.length=t,e.pos=i,i&&e.buffer.set(r),e}clone(){return this._cloneInto()}};function Co(n,e,r){let t=0;for(let o=2,c=0;c<n.length;o++){let i=2;for(;o%i;)i++;if(i===o){let a=e(o)%1*4294967296|0;n[c++]=a,t=(t<<5)-t+a|0}}if(t!==r)throw new Error("invalid SHA2 constants");return n}var Ao=Co(new Uint32Array(8),Math.sqrt,-1516613119);var ts=Co(new Int32Array(64),Math.cbrt,-366505483),nr=new Int32Array(new ArrayBuffer(64)),Oo=!1;function hd(n,e,r){n[e]=r>>>24,n[e+1]=r>>>16,n[e+2]=r>>>8,n[e+3]=r}var pd=new Int32Array(8);function ns(n,e){let r=n[0],t=n[1],o=n[2],c=n[3],i=n[4],a=n[5],l=n[6],d=n[7],u=0,h=0;for(let s=0;s<64;s+=2){let f=s&15,E=e[f];if(s>=16){let A=e[f+1&15],N=e[f+14&15];E=(E+((A>>>7|A<<25)^(A>>>18|A<<14)^A>>>3)|0)+(e[f+9&15]+((N>>>17|N<<15)^(N>>>19|N<<13)^N>>>10)|0)|0,e[f]=E}u=((d+ts[s]|0)+E|0)+(l^i&(a^l))|0,u=u+((i>>>6|i<<26)^(i>>>11|i<<21)^(i>>>25|i<<7))|0,h=((r>>>2|r<<30)^(r>>>13|r<<19)^(r>>>22|r<<10))+(r&t^o&(r^t))|0,d=l,l=a,a=i,i=c+u|0,c=o,o=t,t=r,r=u+h|0;let y=s+1&15,k=e[y];if(s>=16){let A=e[y+1&15],N=e[y+14&15];k=(k+((A>>>7|A<<25)^(A>>>18|A<<14)^A>>>3)|0)+(e[y+9&15]+((N>>>17|N<<15)^(N>>>19|N<<13)^N>>>10)|0)|0,e[y]=k}u=((d+ts[s+1]|0)+k|0)+(l^i&(a^l))|0,u=u+((i>>>6|i<<26)^(i>>>11|i<<21)^(i>>>25|i<<7))|0,h=((r>>>2|r<<30)^(r>>>13|r<<19)^(r>>>22|r<<10))+(r&t^o&(r^t))|0,d=l,l=a,a=i,i=c+u|0,c=o,o=t,t=r,r=u+h|0}n[0]=r+n[0]|0,n[1]=t+n[1]|0,n[2]=o+n[2]|0,n[3]=c+n[3]|0,n[4]=i+n[4]|0,n[5]=a+n[5]|0,n[6]=l+n[6]|0,n[7]=d+n[7]|0}function gd(n,e,r,t,o,c){c.set(r);for(let a=0;;a+=64){let l=Math.min(64,Math.max(0,e-a)),d=0;for(;d+4<=l;d+=4){let f=a+d;o[d>>>2]=n[f]<<24|n[f+1]<<16|n[f+2]<<8|n[f+3]}for(let f=d>>>2;f<16;f++)o[f]=0;let u=0,h=24;for(;d<l;d++,h-=8)u|=n[a+d]<<h;e>=a&&l<64&&(o[d>>>2]=u|128<<h);let s=e-a<56;if(s&&(o[15]=e*8),ns(c,o),s)break}let i=new Uint8Array(t);for(let a=0;a<t;a+=4)hd(i,a,c[a>>>2]);return i}function md(n,e,r,t){let o=!Oo,c=o?nr:new Int32Array(16),i=o?pd:new Int32Array(8);o&&(Oo=!0);try{return gd(n,e,r,t,c,i)}finally{for(let a=0;a<16;a++)c[a]=0;for(let a=0;a<8;a++)i[a]=0;o&&(Oo=!1)}}function bd(n,e){let r=n.outputLen;return er(n,119,(t,o)=>md(t,o,e,r))}var Io=class extends Lt{constructor(r,t){super(64,r,8,!1);B(this,"S");let o=new Int32Array(8);o.set(t),this.S=o}get(){return this.S}_cloneInto(r){return(r||(r=new this.constructor)).S.set(this.S),this._cloneIntoMeta(r)}process(r,t){for(let o=0;o<16;o++,t+=4)nr[o]=r.getInt32(t,!1);ns(this.S,nr)}roundClean(){for(let r=0;r<16;r++)nr[r]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let r=0;r<8;r++)this.S[r]=0}},Ho=class extends Io{constructor(){super(32,Ao)}};var rn=bd(tr(()=>new Ho,es(1)),Ao);function or(n,e,r=()=>{}){if(!Array.isArray(n))throw new TypeError(`"${e}" expected array, got type=${typeof n}`);for(let t=0;t<n.length;t++)r(n[t],`${e}[${t}]`);return n}var ye=(n,e,r)=>je(n,e,r),nt=Ae;function as(n,e=""){if(typeof n!="string"){let r=e&&`"${e}" `;throw new TypeError(r+"expected string, got type="+typeof n)}return n}function et(n,e="object"){if(n===null||typeof n!="object"||Array.isArray(n)||ArrayBuffer.isView(n)||Object.prototype.toString.call(n)!=="[object Object]")throw new TypeError(e==="object"?"expected valid options object":`"${e}" expected object, got type=${typeof n}`);return n}var rs=(n,e)=>Object.prototype.hasOwnProperty.call(n,e);function he(n,e){let r=n;if(rs(r,e))return n[e];if(e in r){for(let t=Object.getPrototypeOf(r);t!==null;t=Object.getPrototypeOf(t))if(rs(t,e)){if(t===Object.prototype)return;throw new TypeError(`param "${String(e)}" is invalid: expected own property`)}}}function wt(n,e){if(typeof n!="function")throw new TypeError(`"${e}" is invalid: expected function, got ${typeof n}`);return n}var No=Wn,qe=(...n)=>Xi(...n),ar=n=>Bo(n),Mt=Gn,ir=n=>Wi(n),rr=BigInt(0),os=BigInt(1),yd=n=>n?`"${n}" `:"";function Oe(n,e=""){if(typeof n!="boolean")throw new TypeError(yd(e)+"expected boolean, got type="+typeof n);return n}function sr(n){if(typeof n=="bigint"){if(!tt(n))throw new RangeError("positive bigint expected, got "+n)}else nt(n);return n}function on(n,e=""){if(typeof n!="number"){let r=e&&`"${e}" `;throw new TypeError(r+"expected number, got type="+typeof n)}if(!Number.isSafeInteger(n)){let r=e&&`"${e}" `;throw new RangeError(r+"expected safe integer, got "+n)}}function an(n){let e=sr(n).toString(16);return e.length&1?"0"+e:e}function is(n){if(typeof n!="string")throw new TypeError("hex string expected, got "+typeof n);return n===""?rr:BigInt("0x"+n)}function De(n){return is(Wn(n))}function Lo(n){return is(Wn(wd(je(n)).reverse()))}function cr(n,e){if(Ae(e),e===0)throw new Error("zero output length is invalid");n=sr(n);let r=e*2,t=n.toString(16);if(t.length>r)throw new RangeError("number is too large");return Bo(t.padStart(r,"0"))}function Mo(n,e){return cr(n,e).reverse()}function wd(n){return Uint8Array.from(ye(n))}function tt(n){return typeof n=="bigint"&&rr<=n}function Ro(n,e,r){return tt(n)&&tt(e)&&tt(r)&&e<=n&&n<r}function So(n,e,r,t){if(!Ro(e,r,t))throw new RangeError("expected valid "+n+": "+r+" <= n < "+t+", got "+e)}function Rt(n){if(n<rr)throw new Error("expected non-negative bigint, got "+n);return n===rr?0:n.toString(2).length}var sn=n=>(nt(n,"n"),(os<<BigInt(n))-os);function ss(n,e,r){if(Ae(n,"hashLen"),Ae(e,"qByteLen"),typeof r!="function")throw new TypeError("hmacFn must be a function");let t=k=>new Uint8Array(k),o=Uint8Array.of(),c=Uint8Array.of(0),i=Uint8Array.of(1),a=1e3,l=t(n),d=t(n),u=0,h=()=>{l.fill(1),d.fill(0),u=0},s=(...k)=>r(d,qe(l,...k)),f=(k=o)=>{d=s(c,k),l=s(),k.length!==0&&(d=s(i,k),l=s())},E=()=>{if(u++>=a)throw new Error("drbg: tried max amount of iterations");let k=0,A=[];for(;k<e;){l=s();let N=l.slice();A.push(N),k+=l.length}return qe(...A)};return(k,A)=>{h(),f(k);let N;for(;(N=A(E()))===void 0;)f();return h(),N}}function Se(n,e={},r={},t="object"){et(n,t),et(e,"fields"),et(r,"optFields");function o(i,a,l){let d=t==="object"?`param "${String(i)}"`:`"${t}.${String(i)}"`,u;if(!l&&a==="function")u=n[i];else try{u=he(n,i)}catch{throw new TypeError(`${d} is invalid: expected own property`)}if(l&&u===void 0)return;let h=typeof u;if(h!==a||u===null)throw new TypeError(`${d} is invalid: expected ${a}, got ${h}`)}let c=(i,a)=>Object.entries(i).forEach(([l,d])=>o(l,d,a));c(e,!1),c(r,!0)}var we=BigInt(0),ce=BigInt(1),rt=BigInt(2),us=BigInt(3),_o=BigInt(4),fs=BigInt(5),xd=BigInt(7),hs=BigInt(8),kd=BigInt(9),vd=BigInt(15),ps=BigInt(16),Ed=BigInt("0x10000000000000000");function Le(n,e){if(e<=we)throw new Error("mod: expected positive modulus, got "+e);let r=n%e;return r>=we?r:e+r}function gs(n,e,r){if(r<=ce)throw new Error("pow: expected modulus > 1, got "+r);if(typeof e!="bigint")throw new TypeError("invalid exponent: expected bigint, got "+typeof e);if(e<we)throw new Error("invalid exponent, negatives unsupported");if(e===we)return ce;if(e===ce)return n;let t=n%r;if(t<we&&(t+=r),e<Ed){let a=ce;for(;e>we;)e&ce&&(a=a*t%r),t=t*t%r,e>>=ce;return a}let o=[];for(;e>we;)o.push(Number(e&vd)),e>>=_o;let c=new Array(16);c[0]=ce,c[1]=t;for(let a=2;a<16;a++)c[a]=c[a-1]*t%r;let i=c[o[o.length-1]];for(let a=o.length-2;a>=0;a--){i=i*i%r,i=i*i%r,i=i*i%r,i=i*i%r;let l=o[a];l!==0&&(i=i*c[l]%r)}return i}function Me(n,e,r){if(r<=ce)throw new Error("pow2: expected modulus > 1, got "+r);if(e<we)throw new Error("pow2: expected non-negative exponent, got "+e);let t=n;for(;e-- >we;)t*=t,t%=r;return t}function cs(n,e){if(n===we)throw new Error("invert: expected non-zero number");if(e<=ce)throw new Error("invert: expected modulus > 1, got "+e);let r=Le(n,e),t=e,o=we,c=ce;for(;r!==we;){let a=t/r,l=t-r*a,d=o-c*a;t=r,r=l,o=c,c=d}if(t!==ce)throw new Error("invert: does not exist");return Le(o,e)}function ms(n,e){if(e<=ce)throw new Error("invertCt: expected prime modulus > 1, got "+e);let r=Le(n,e);if(r===we)throw new Error("invertCt: expected non-zero number");let t=gs(r,e-rt,e);if(Le(r*t,e)!==ce)throw new Error("invertCt: does not exist");return t}function jo(n,e,r){let t=n;if(!t.eql(t.sqr(e),r))throw new Error("Cannot find square root")}function Do(n,e){if((n&ce)===we)throw new Error(e+": expected odd modulus, got "+n)}function bs(n,e){let r=n,t=(r.ORDER+ce)/_o,o=r.pow(e,t);return jo(r,o,e),o}function Td(n,e){let r=n,t=(r.ORDER-fs)/hs,o=r.mul(e,rt),c=r.pow(o,t),i=r.mul(e,c),a=r.mul(r.mul(i,rt),c),l=r.mul(i,r.sub(a,r.ONE));return jo(r,l,e),l}function Bd(n){let e=_t(n),r=ys(n),t=r(e,e.neg(e.ONE)),o=r(e,t),c=r(e,e.neg(t)),i=(n+xd)/ps;return((a,l)=>{let d=a,u=d.pow(l,i),h=d.mul(u,t),s=d.mul(u,o),f=d.mul(u,c),E=d.eql(d.sqr(h),l),y=d.eql(d.sqr(s),l);u=d.cmov(u,h,E),h=d.cmov(f,s,y);let k=d.eql(d.sqr(h),l),A=d.cmov(u,h,k);return jo(d,A,l),A})}function ys(n){if(n<us)throw new Error("sqrt is not defined for small field");Do(n,"tonelliShanks");let e=n-ce,r=0;for(;e%rt===we;)e/=rt,r++;let t=rt,o=_t(n);for(;ls(o,t)===1;)if(t++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(r===1)return bs;let c=o.pow(t,e),i=(e+ce)/rt;return function(l,d){let u=l;if(u.is0(d))return d;if(ls(u,d)!==1)throw new Error("Cannot find square root");let h=r,s=u.mul(u.ONE,c),f=u.pow(d,e),E=u.pow(d,i);for(;!u.eql(f,u.ONE);){if(u.is0(f))throw new Error("Cannot find square root: probably non-prime P");let y=1,k=u.sqr(f);for(;!u.eql(k,u.ONE);)if(y++,k=u.sqr(k),y===h)throw new Error("Cannot find square root");let A=ce<<BigInt(h-y-1),N=u.pow(s,A);h=y,s=u.sqr(N),f=u.mul(f,s),E=u.mul(E,N)}return E}}function Cd(n){return Do(n,"Fp.sqrt"),n%_o===us?bs:n%hs===fs?Td:n%ps===kd?Bd(n):ys(n)}var Ad=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function St(n){if(et(n,"field"),typeof n.ORDER!="bigint")throw new TypeError('param "ORDER" is invalid: expected bigint, got '+typeof n.ORDER);on(n.BYTES,"BYTES"),on(n.BITS,"BITS");for(let e of Ad)wt(n[e],"field."+e);if(n.BYTES<1||n.BITS<1)throw new Error("invalid field: expected BYTES/BITS > 0");if(n.ORDER<=ce)throw new Error("invalid field: expected ORDER > 1, got "+n.ORDER);return n}function zo(n,e,r=!1){St(n),or(e,"nums"),Oe(r,"passZero");let t=n,o=new Array(e.length).fill(r?t.ZERO:void 0),c=e.reduce((a,l,d)=>t.is0(l)?a:(o[d]=a,t.mul(a,l)),t.ONE),i=t.inv(c);return e.reduceRight((a,l,d)=>t.is0(l)?a:(o[d]=t.mul(a,o[d]),t.mul(a,l)),i),o}function ls(n,e){St(n);let r=n;Do(r.ORDER,"FpLegendre");let t=(r.ORDER-ce)/rt,o=r.pow(e,t),c=r.eql(o,r.ONE),i=r.eql(o,r.ZERO),a=r.eql(o,r.neg(r.ONE));if(!c&&!i&&!a)throw new Error("invalid Legendre symbol result");return c?1:i?0:-1}function Od(n,e){if(e!==void 0&&nt(e),n<=we)throw new Error("invalid n length: expected positive n, got "+n);if(e!==void 0&&e<1)throw new Error("invalid n length: expected positive bit length, got "+e);let r=Rt(n);if(e!==void 0&&e<r)throw new Error(`invalid n length: expected nBitLength (${e}) >= bitLen(n) (${r})`);let t=e!==void 0?e:r,o=Math.ceil(t/8);return{nBitLength:t,nByteLength:o}}var ds=new WeakMap,lr=class{constructor(e,r={}){B(this,"ORDER");B(this,"BITS");B(this,"BYTES");B(this,"isLE");B(this,"ZERO",we);B(this,"ONE",ce);B(this,"_lengths");B(this,"_mod");if(e<=ce)throw new Error("invalid field: expected ORDER > 1, got "+e);let t;this.isLE=!1,Se(r,{},{BITS:"number",sqrt:"function",isLE:"boolean",allowedLengths:"object",modFromBytes:"boolean"});let o=he(r,"BITS"),c=he(r,"sqrt"),i=he(r,"isLE"),a=he(r,"allowedLengths"),l=he(r,"modFromBytes");typeof o=="number"&&(t=o),typeof c=="function"&&Object.defineProperty(this,"sqrt",{value:c,enumerable:!0}),typeof i=="boolean"&&(this.isLE=i),a&&(this._lengths=Object.freeze(a.slice())),typeof l=="boolean"&&(this._mod=l);let{nBitLength:d,nByteLength:u}=Od(e,t);if(u>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=e,this.BITS=d,this.BYTES=u,Object.freeze(this)}create(e){return Le(e,this.ORDER)}isValid(e){if(typeof e!="bigint")throw new TypeError("invalid field element: expected bigint, got "+typeof e);return we<=e&&e<this.ORDER}is0(e){return e===we}isValidNot0(e){return!this.is0(e)&&this.isValid(e)}isOdd(e){return(e&ce)===ce}neg(e){return Le(-e,this.ORDER)}eql(e,r){return e===r}sqr(e){return Le(e*e,this.ORDER)}add(e,r){return Le(e+r,this.ORDER)}sub(e,r){return Le(e-r,this.ORDER)}mul(e,r){return Le(e*r,this.ORDER)}pow(e,r){return gs(e,r,this.ORDER)}div(e,r){return Le(e*cs(r,this.ORDER),this.ORDER)}sqrN(e){return e*e}addN(e,r){return e+r}subN(e,r){return e-r}mulN(e,r){return e*r}inv(e){return cs(e,this.ORDER)}sqrt(e){let r=ds.get(this);return r||ds.set(this,r=Cd(this.ORDER)),r(this,e)}toBytes(e){return this.isLE?Mo(e,this.BYTES):cr(e,this.BYTES)}fromBytes(e,r=!1){ye(e),Oe(r,"skipValidation");let{_lengths:t,BYTES:o,isLE:c,ORDER:i,_mod:a}=this;if(t){if(e.length<1||!t.includes(e.length)||e.length>o)throw new Error("Field.fromBytes: expected "+t+" bytes, got "+e.length);let d=new Uint8Array(o);d.set(e,c?0:d.length-e.length),e=d}if(e.length!==o)throw new Error("Field.fromBytes: expected "+o+" bytes, got "+e.length);let l=c?Lo(e):De(e);if(a&&(l=Le(l,i)),!r&&!this.isValid(l))throw new Error("invalid field element: outside of range 0..ORDER");return l}invertBatch(e){return zo(this,e,!0)}cmov(e,r,t){return Oe(t,"condition"),t?r:e}};function _t(n,e={}){return Object.freeze(lr.prototype),new lr(n,e)}function ws(n){if(typeof n!="bigint")throw new Error("field order must be bigint");if(n<=ce)throw new Error("field order must be greater than 1");let e=Rt(n-ce);return Math.ceil(e/8)}function dr(n){let e=ws(n);return e+Math.ceil(e/2)}function ur(n,e,r=!1){ye(n),Oe(r,"isLE");let t=n.length,o=ws(e),c=Math.max(dr(e),16);if(t<c||t>1024)throw new Error("expected "+c+"-1024 bytes of input, got "+t);let i=r?Lo(n):De(n),a=Le(i,e-ce)+ce;return r?Mo(a,o):cr(a,o)}var Fo=BigInt(0),cn=BigInt(1),Id=BigInt(4),Uo=16,xs=128,Hd=5,ks=2**31;function jt(n){let e=n;if(typeof e!="function")throw new TypeError('"Point" expected constructor, got type='+typeof n);wt(e.fromAffine,"Point.fromAffine"),wt(e.fromBytes,"Point.fromBytes"),wt(e.fromHex,"Point.fromHex"),et(e.BASE,"Point.BASE"),et(e.ZERO,"Point.ZERO"),St(e.Fp),St(e.Fn)}function Es(n,e){jt(n),Ts(e,n);let r=zo(n.Fp,e.map(t=>t.Z));return e.map((t,o)=>n.fromAffine(t.toAffine(r[o])))}function Nd(n,e,r=1){if(nt(n,"windowSize"),n<r||n>e)throw new RangeError("invalid window size, expected ["+r+".."+e+"], got W="+n)}function Ld(n,e){let r=n*(4*e+128);if(r>ks)throw new RangeError("invalid window size: table would need ~"+Math.ceil(r/2**20)+" MiB, max "+ks/2**20+" MiB")}function qo(n,e){if(n!==void 0){wt(n,"randomBytes");try{let r=n(e);if(!Mt(r)||r.length!==e)return}catch{return}return n}}function Ts(n,e){or(n,"points"),n.forEach((r,t)=>{if(!(r instanceof e))throw new Error("invalid point at index "+t)})}function Md(n,e,r){if(!Array.isArray(n))throw new Error("array of scalars expected");n.forEach((t,o)=>{if(!(r===void 0?e.isValid(t):tt(t)&&t<r))throw new Error("invalid scalar at index "+o)})}var Bs=new WeakMap;function Po(n){return Bs.get(n)||1}function Rd(n,e){let r=n.double(),t=[n];for(let o=1;o<e;o++)t.push(t[o-1].add(r));return t}function Sd(n,e){let r=2**e,t=r/2,o=BigInt(r-1),c=[];for(;n>Fo;){let i=0;n&cn&&(i=Number(n&o),i>=t&&(i-=r),n-=BigInt(i)),c.push(i),n>>=cn}return c}function _d(n,e,r){let t=2**e,o=t/2,c=BigInt(t-1),i=BigInt(e),a=[];for(let l=0;l<r;l++){let d=Number(n&c);n>>=i,d>o&&(d-=t,n+=cn),a.push(d)}if(n!==Fo)throw new Error("invalid wnaf");return a}function jd(n,e,r){let t=0;for(let c of r)t=Math.max(t,c.length);let o=n;for(let c=t-1;c>=0;c--){c!==t-1&&(o=o.double());for(let i=0;i<r.length;i++){let a=r[i][c];if(a){let l=e[i][Math.abs(a)-1>>1];o=o.add(a<0?l.negate():l)}}}return o}var fr=class{constructor(e,r){B(this,"Point");B(this,"BASE");B(this,"ZERO");B(this,"randomBytes");B(this,"wnafPrecomputes",new WeakMap);B(this,"baseCanBeBlinded");B(this,"bits");jt(e),this.randomBytes=qo(r,Uo),this.Point=e,this.BASE=e.BASE,this.ZERO=e.ZERO,this.bits=e.Fn.BITS}buildWnafTable(e,r,t){let o=Math.ceil(t/r)+1,c=2**(r-1),i=[],a=e;for(let l=0;l<o;l++){let d=a;for(let u=0;u<c;u++)i.push(d),d=d.add(a);a=i[i.length-1].double()}return{W:r,bits:t,windows:o,comp:i}}wnafCachedCT(e,r){let{W:t,windows:o,comp:c}=e,i=2**(t-1),a=_d(r,t,o),l=this.ZERO,d=this.BASE;for(let u=0;u<o;u++){let h=a[u],s=u*i,f=Math.abs(h)-1,E=c[s];for(let k=1;k<i;k++)E=k===f?c[s+k]:E;let y=E.negate();h===0?d=d.add(c[s]):l=l.add(h<0?y:E)}return{p:l,f:d}}getWnafPrecomputes(e,r,t,o){let c=this.wnafPrecomputes.get(r),i=c?.find(a=>a.W===e&&a.bits===t);return i||(i=this.buildWnafTable(r,e,t),typeof o=="function"&&(i={...i,comp:o(i.comp)}),c||(c=[],this.wnafPrecomputes.set(r,c)),c.push(i)),i}assertPoint(e){if(!(e instanceof this.Point))throw new TypeError('"point" expected Point instance, got type='+typeof e)}validateMulInput(e,r){if(this.assertPoint(e),!Ro(r,cn,this.Point.Fn.ORDER))throw new Error("invalid scalar")}runCT(e,r,t,o){let c=Po(e);return c===1?this.fixedWindowCT(e,r,t):this.wnafCachedCT(this.getWnafPrecomputes(c,e,t,o),r)}mulCT(e,r,t){return this.validateMulInput(e,r),this.runCT(e,r,this.bits,t)}mulCTBlinded(e,r,t){if(this.validateMulInput(e,r),this.randomBytes===void 0)throw new Error("randomBytes is required for scalar blinding");let o=this.Point.Fn.BITS+xs,c=this.randomBytes(Uo);if(!Mt(c)||c.length!==Uo)throw new Error("randomBytes returned invalid byte array");c[0]=c[0]&63|128;let i=r+De(c)*this.Point.Fn.ORDER;return this.runCT(e,i,o,t)}fixedWindowCT(e,r,t){let o=Hd,c=1<<o,i=sn(o),a=new Array(c);a[0]=this.ZERO;for(let u=1;u<c;u++)a[u]=a[u-1].add(e);let l=Math.ceil(t/o),d=this.ZERO;for(let u=l-1;u>=0;u--){if(u!==l-1)for(let f=0;f<o;f++)d=d.double();let h=Number(r>>BigInt(u*o)&i),s=a[0];for(let f=1;f<c;f++)s=f===h?a[f]:s;d=d.add(s)}return{p:d,f:d}}shouldBlind(e,r){return this.randomBytes===void 0?!1:r===cn?!0:e!==this.BASE?!1:(this.baseCanBeBlinded===void 0&&(this.baseCanBeBlinded=this.mulUnsafe(this.BASE,this.Point.Fn.ORDER).is0()),this.baseCanBeBlinded)}mulSecret(e,r,t,o){return this.shouldBlind(e,t)?this.mulCTBlinded(e,r,o):this.mulCT(e,r,o)}mulUnsafe(e,r,t){if(this.assertPoint(e),!tt(r))throw new Error("invalid scalar");let o=Po(e);if(o===1||r>=this.Point.Fn.ORDER)return hr(this.Point,[e],[r],!0);let c=this.getWnafPrecomputes(o,e,this.bits,t);return this.wnafCachedCT(c,r).p}setWindowSize(e,r){this.assertPoint(e),Nd(r,this.bits);let t=Math.ceil((this.bits+xs)/r)+1;Ld(t*2**(r-1),this.Point.Fp.BYTES),Bs.set(e,r),this.wnafPrecomputes.delete(e)}hasWindowSize(e){return Po(e)!==1}};function hr(n,e,r,t=!1){if(jt(n),Ts(e,n),Oe(t,"allowOversized"),Md(r,n.Fn,t?n.Fn.ORDER**Id:void 0),e.length!==r.length)throw new Error("arrays of points and scalars must have equal length");let o=e.map(i=>Rd(i,4)),c=r.map(i=>Sd(i,4));return jd(n.ZERO,o,c)}function vs(n,e,r){if(e){if(e.ORDER!==n)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return St(e),e}else return _t(n,{isLE:r})}function Cs(n,e,r={},t){if(n!=="weierstrass"&&n!=="edwards")throw new Error('expected curve type "weierstrass" or "edwards"');if(t===void 0&&(t=n==="edwards"),!e||typeof e!="object")throw new Error(`expected valid ${n} CURVE object`);Se(r);let o=n==="weierstrass"?"b":"d",c={};for(let l of["p","n","h","Gx","Gy","a",o]){let d=he(e,l);d!==void 0&&(c[l]=d)}for(let l of["p","n","h"]){let d=c[l];if(!(tt(d)&&d!==Fo))throw new Error(`CURVE.${l} must be positive bigint`)}let i=vs(c.p,he(r,"Fp"),t),a=vs(c.n,he(r,"Fn"),t);for(let l of["Gx","Gy","a",o])if(!i.isValid(c[l]))throw new Error(`CURVE.${l} must be valid field element of CURVE.Fp`);return e=Object.freeze({...e,...c}),{CURVE:e,Fp:i,Fn:a}}function As(n,e){return function(t){let o=n(t);return{secretKey:o,publicKey:e(o)}}}var pr=class{constructor(e,r){B(this,"oHash");B(this,"iHash");B(this,"blockLen");B(this,"outputLen");B(this,"canXOF",!1);B(this,"finished",!1);B(this,"destroyed",!1);if(Jn(e),je(r,void 0,"key"),this.iHash=e.create(),typeof this.iHash.update!="function")throw new Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let t=this.blockLen,o=new Uint8Array(t),c,i;try{if(r.length>t){let a=e.create();try{c=new Uint8Array(Xn(a.outputLen)),a.update(r).digestInto(c)}finally{a.destroy()}}o.set(c??r);for(let a=0;a<o.length;a++)o[a]^=54;this.iHash.update(o),this.oHash=i=e.create();for(let a=0;a<o.length;a++)o[a]^=106;i.update(o)}catch(a){throw this.iHash.destroy(),i?.destroy(),a}finally{nn(o),c&&nn(c)}}update(e){return yt(this),this.iHash.update(e),this}digestInto(e){yt(this),Qn(e,this),this.finished=!0;let r=e.subarray(0,this.outputLen);this.iHash.digestInto(r),this.oHash.update(r),this.oHash.digestInto(r),this.destroy()}digest(){return yt(this),Qi(this)}_cloneInto(e){let r=e;e||(e=Object.create(Object.getPrototypeOf(this),{}));let{oHash:t,iHash:o,finished:c,destroyed:i,blockLen:a,outputLen:l,canXOF:d}=this;return e=e,e.finished=c,e.destroyed=i,e.blockLen=a,e.outputLen=l,e.canXOF=d,e.oHash=t._cloneInto(r?.oHash),e.iHash=o._cloneInto(r?.iHash),e}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},Os=(()=>{let n=((e,r,t)=>Ji(new pr(e,r),t));return n.create=(e,r)=>new pr(e,r),n})();var Dd=BigInt(0),Ko=class extends Error{constructor(e=""){super(e)}},Ke={Err:Ko,_tlv:{encode:(n,e)=>{let{Err:r}=Ke;if(on(n,"tag"),n<0||n>255)throw new r("tlv.encode: wrong tag");if(as(e,"data"),e.length&1)throw new r("tlv.encode: unpadded data");let t=e.length/2,o=an(t);if(o.length/2&128)throw new r("tlv.encode: long form length too big");let c=t>127?an(o.length/2|128):"";return an(n)+c+o+e},decode(n,e){let{Err:r}=Ke;e=ye(e,void 0,"DER data");let t=0;if(n<0||n>255)throw new r("tlv.decode: wrong tag");if(e.length<2||e[t++]!==n)throw new r("tlv.decode: wrong tlv");let o=e[t++],c=!!(o&128),i=0;if(!c)i=o;else{let l=o&127;if(!l)throw new r("tlv.decode(long): indefinite length not supported");if(l>4)throw new r("tlv.decode(long): byte length is too big");let d=e.subarray(t,t+l);if(d.length!==l)throw new r("tlv.decode: length bytes not complete");if(d[0]===0)throw new r("tlv.decode(long): zero leftmost byte");for(let u of d)i=i<<8|u;if(t+=l,i<128)throw new r("tlv.decode(long): not minimal encoding")}let a=e.subarray(t,t+i);if(a.length!==i)throw new r("tlv.decode: wrong value length");return{v:a,l:e.subarray(t+i)}}},_int:{encode(n){let{Err:e}=Ke;if(sr(n),n<Dd)throw new e("integer: negative integers are not allowed");let r=an(n);if(Number.parseInt(r[0],16)&8&&(r="00"+r),r.length&1)throw new e("unexpected DER parsing assertion: unpadded hex");return r},decode(n){let{Err:e}=Ke;if(n.length<1)throw new e("invalid signature integer: empty");if(n[0]&128)throw new e("invalid signature integer: negative");if(n.length>1&&n[0]===0&&!(n[1]&128))throw new e("invalid signature integer: unnecessary leading zero");return De(n)}},toSig(n,e){let{Err:r,_int:t,_tlv:o}=Ke;if(e!==void 0&&(nt(e,"maxScalarBytes"),e<1))throw new r("invalid signature: maxScalarBytes must be positive");let c=ye(n,void 0,"signature"),{v:i,l:a}=o.decode(48,c);if(a.length)throw new r("invalid signature: left bytes after parsing");let{v:l,l:d}=o.decode(2,i),{v:u,l:h}=o.decode(2,d);if(h.length)throw new r("invalid signature: left bytes after parsing");if(e!==void 0&&(l.length>e||u.length>e))throw new r("invalid signature: integer too large");return{r:t.decode(l),s:t.decode(u)}},hexFromSig(n){let{_tlv:e,_int:r}=Ke;Se(n,{r:"bigint",s:"bigint"},{},"sig");let t=e.encode(2,r.encode(n.r)),o=e.encode(2,r.encode(n.s)),c=t+o;return e.encode(48,c)}},gr=(Object.freeze(Ke._tlv),Object.freeze(Ke._int),Object.freeze(Ke));var Is=(n,e)=>(n+(n>=0?e:-e)/Hs)/e;function zd(n,e,r){So("scalar",n,Ve,r);let[[t,o],[c,i]]=e,a=Is(i*n,r),l=Is(-o*n,r),d=n-a*t-l*c,u=-a*o-l*i,h=d<Ve,s=u<Ve;h&&(d=-d),s&&(u=-u);let f=sn(Math.ceil(Rt(r)/2))+xt;if(d<Ve||d>=f||u<Ve||u>=f)throw new Error("splitScalar (endomorphism): failed for k");return{k1neg:h,k1:d,k2neg:s,k2:u}}function Yo(n){if(typeof n!="string")throw new TypeError("Signature format must be a string, got type="+typeof n);if(!["compact","recovered","der"].includes(n))throw new RangeError('Signature format must be "compact", "recovered", or "der"');return n}function Vo(n,e){Se(n);let r={};for(let t of Object.keys(e)){let o=he(n,t);r[t]=o===void 0?e[t]:o}return Oe(r.lowS,"lowS"),Oe(r.prehash,"prehash"),r.format!==void 0&&Yo(r.format),r}var Ve=BigInt(0),xt=BigInt(1),Hs=BigInt(2),mr=BigInt(3),Ud=BigInt(4);function Ns(n,e={}){let r=Cs("weierstrass",n,e),t=r.Fp,o=r.Fn,c=r.CURVE,{h:i,n:a}=c;Se(e,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object",randomBytes:"function"});let l=he(e,"endo"),d=he(e,"allowInfinityPoint"),u=he(e,"clearCofactor"),h=he(e,"isTorsionFree"),s=he(e,"fromBytes"),f=he(e,"toBytes"),E=he(e,"randomBytes")??ir,y;if(l){let g=he(l,"beta"),p=he(l,"basises");if(!t.is0(c.a)||typeof g!="bigint"||!Array.isArray(p))throw new Error('invalid endo: expected "beta": bigint and "basises": array');y={beta:g,basises:p.map(m=>[...m])}}let k=Ms(t,o);function A(){if(!t.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function N(g,p,m){if(p.is0()){if(!d)throw new RangeError("bad point: ZERO");return Uint8Array.of(0)}let{x,y:O}=p.toAffine(),M=t.toBytes(x);if(Oe(m,"isCompressed"),m){A();let L=!t.isOdd(O);return qe(Ls(L),M)}else return qe(Uint8Array.of(4),M,t.toBytes(O))}function z(g){ye(g,void 0,"Point");let{publicKey:p,publicKeyUncompressed:m}=k,x=g.length,O=g[0],M=g.subarray(1);if(d&&x===1&&O===0)return{x:t.ZERO,y:t.ZERO};if(x===p&&(O===2||O===3)){let L=t.fromBytes(M);if(!t.isValid(L))throw new RangeError("bad point: is not on curve, wrong x");let R=T(L),_;try{_=t.sqrt(R)}catch(D){let X=D instanceof Error?": "+D.message:"";throw new RangeError("bad point: is not on curve, sqrt error"+X)}if(t.is0(_))throw new RangeError("bad point: y=0");A();let K=t.isOdd(_);return(O&1)===1!==K&&(_=t.neg(_)),{x:L,y:_}}else if(x===m&&O===4){let L=t.BYTES,R=t.fromBytes(M.subarray(0,L)),_=t.fromBytes(M.subarray(L,L*2));if(!I(R,_))throw new RangeError("bad point: is not on curve");if(t.is0(_))throw new RangeError("bad point: y=0");return{x:R,y:_}}else throw new RangeError(`bad point: got length ${x}, expected compressed=${p} or uncompressed=${m}`)}let re=f===void 0?N:f,V=s===void 0?z:s,ie=t.mul(c.b,mr),v=t.is0(c.a)?g=>t.ZERO:g=>t.mul(c.a,g),H=t.eql(c.a,t.neg(t.mul(t.ONE,mr))),w=c.b;function T(g){let p=t.sqr(g),m=t.mul(p,g);return t.add(t.add(m,t.mul(g,c.a)),c.b)}function I(g,p){let m=t.sqr(p),x=T(g);return t.eql(m,x)}if(!I(c.Gx,c.Gy))throw new Error("bad curve params: generator point");let j=t.mul(t.pow(c.a,mr),Ud),q=t.mul(t.sqr(c.b),BigInt(27));if(t.is0(t.add(j,q)))throw new Error("bad curve params: a or b");function G(g,p,m=!1){if(!t.isValid(p)||m&&t.is0(p))throw new RangeError(`bad point coordinate ${g}`);return typeof p=="object"&&p!==null?t.create(p):p}function Q(g){if(!(g instanceof Z))throw new Error("Weierstrass Point expected")}function te(g){if(!y||!y.basises)throw new Error("no endo");return zd(g,y.basises,o.ORDER)}function P(g,p,m,x){if(!o.isValid(x))throw new RangeError("invalid scalar: out of range");if(y){let{k1neg:O,k1:M,k2neg:L,k2:R}=te(x),_=new Z(t.mul(m.X,y.beta),m.Y,m.Z);g.push(O?m.negate():m,L?_.negate():_),p.push(M,R)}else g.push(m),p.push(x)}let $=new WeakSet,C=class C{constructor(p,m,x){B(this,"X");B(this,"Y");B(this,"Z");this.X=G("x",p),this.Y=G("y",m,!0),this.Z=G("z",x),Object.freeze(this)}static CURVE(){return c}static fromAffine(p){let{x:m,y:x}=p||{};if(!p||!t.isValid(m)||!t.isValid(x))throw new Error("invalid affine point");if(p instanceof C)throw new Error("projective point not allowed");return t.is0(m)&&t.is0(x)?C.ZERO:new C(m,x,t.ONE)}static fromBytes(p){let m=C.fromAffine(V(ye(p,void 0,"point")));return m.assertValidity(),m}static fromHex(p){return C.fromBytes(ar(p))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(p=6,m=!0){return Oe(m,"isLazy"),ue.setWindowSize(this,p),m||this.multiply(mr),this}assertValidity(){let p=this;if(p.is0()){if(d&&t.is0(p.X)&&t.is0(p.Z))return;throw new RangeError("bad point: ZERO")}if($.has(p))return;let{X:m,Y:x,Z:O}=p,M=t.sqr(O),L=t.mul(t.sqr(x),O),R=t.mul(t.sqr(m),m),_=t.add(t.add(R,v(t.mul(m,M))),t.mul(c.b,t.mul(M,O)));if(!t.eql(L,_))throw new RangeError("bad point: equation left != right");if(!p.isTorsionFree())throw new RangeError("bad point: not in prime-order subgroup");$.add(p)}hasEvenY(){let{y:p}=this.toAffine();if(!t.isOdd)throw new Error("Field doesn't support isOdd");return!t.isOdd(p)}equals(p){Q(p);let{X:m,Y:x,Z:O}=this,{X:M,Y:L,Z:R}=p,_=t.eql(t.mul(m,R),t.mul(M,O)),K=t.eql(t.mul(x,R),t.mul(L,O));return _&&K}negate(){return new C(this.X,t.neg(this.Y),this.Z)}double(){let{X:p,Y:m,Z:x}=this;if(H){let D=t.sqr(p),X=t.sqr(m),Y=t.sqr(x),W=t.mul(p,m);W=t.addN(W,W);let S=t.mul(p,x);S=t.addN(S,S);let U=t.mul(w,Y);U=t.subN(U,S);let J=t.addN(U,U);return U=t.addN(J,U),J=t.subN(X,U),U=t.addN(X,U),U=t.mul(J,U),J=t.mul(J,W),W=t.addN(Y,Y),Y=t.addN(Y,W),S=t.mul(w,S),S=t.subN(S,Y),S=t.subN(S,D),W=t.addN(S,S),S=t.addN(S,W),W=t.addN(D,D),D=t.addN(W,D),D=t.subN(D,Y),D=t.mul(D,S),U=t.add(U,D),D=t.mul(m,x),D=t.addN(D,D),S=t.mul(D,S),J=t.sub(J,S),S=t.mul(D,X),S=t.add(S,S),S=t.add(S,S),new C(J,U,S)}let O=t.ZERO,M=t.ZERO,L=t.ZERO,R=t.mul(p,p),_=t.mul(m,m),K=t.mul(x,x),F=t.mul(p,m);return F=t.add(F,F),L=t.mul(p,x),L=t.add(L,L),O=v(L),M=t.mul(ie,K),M=t.add(O,M),O=t.sub(_,M),M=t.add(_,M),M=t.mul(O,M),O=t.mul(F,O),L=t.mul(ie,L),K=v(K),F=t.sub(R,K),F=v(F),F=t.add(F,L),L=t.add(R,R),R=t.add(L,R),R=t.add(R,K),R=t.mul(R,F),M=t.add(M,R),K=t.mul(m,x),K=t.add(K,K),R=t.mul(K,F),O=t.sub(O,R),L=t.mul(K,_),L=t.add(L,L),L=t.add(L,L),new C(O,M,L)}add(p){Q(p);let{X:m,Y:x,Z:O}=this,{X:M,Y:L,Z:R}=p;if(H){let J=t.mul(m,M),oe=t.mul(x,L),ae=t.mul(O,R),ke=t.addN(m,x),le=t.addN(M,L);ke=t.mul(ke,le),le=t.addN(J,oe),ke=t.subN(ke,le),le=t.addN(x,O);let ee=t.addN(L,R);le=t.mul(le,ee),ee=t.addN(oe,ae),le=t.subN(le,ee),ee=t.addN(m,O);let ne=t.addN(M,R);ee=t.mul(ee,ne),ne=t.addN(J,ae),ne=t.subN(ee,ne);let ge=t.mul(w,ae);return ee=t.subN(ne,ge),ge=t.addN(ee,ee),ee=t.addN(ee,ge),ge=t.subN(oe,ee),ee=t.addN(oe,ee),ne=t.mul(w,ne),oe=t.addN(ae,ae),ae=t.addN(oe,ae),ne=t.subN(ne,ae),ne=t.subN(ne,J),oe=t.addN(ne,ne),ne=t.addN(oe,ne),oe=t.addN(J,J),J=t.addN(oe,J),J=t.subN(J,ae),oe=t.mul(le,ne),ae=t.mul(J,ne),ne=t.mul(ee,ge),ne=t.add(ne,ae),ee=t.mul(ke,ee),ee=t.sub(ee,oe),ge=t.mul(le,ge),oe=t.mul(ke,J),ge=t.add(ge,oe),new C(ee,ne,ge)}let _=t.ZERO,K=t.ZERO,F=t.ZERO,D=t.mul(m,M),X=t.mul(x,L),Y=t.mul(O,R),W=t.add(m,x),S=t.add(M,L);W=t.mul(W,S),S=t.add(D,X),W=t.sub(W,S),S=t.add(m,O);let U=t.add(M,R);return S=t.mul(S,U),U=t.add(D,Y),S=t.sub(S,U),U=t.add(x,O),_=t.add(L,R),U=t.mul(U,_),_=t.add(X,Y),U=t.sub(U,_),F=v(S),_=t.mul(ie,Y),F=t.add(_,F),_=t.sub(X,F),F=t.add(X,F),K=t.mul(_,F),X=t.add(D,D),X=t.add(X,D),Y=v(Y),S=t.mul(ie,S),X=t.add(X,Y),Y=t.sub(D,Y),Y=v(Y),S=t.add(S,Y),D=t.mul(X,S),K=t.add(K,D),D=t.mul(U,S),_=t.mul(W,_),_=t.sub(_,D),D=t.mul(W,X),F=t.mul(U,F),F=t.add(F,D),new C(_,K,F)}subtract(p){return Q(p),this.add(p.negate())}is0(){return this.equals(C.ZERO)}multiply(p){if(!o.isValidNot0(p))throw new RangeError("invalid scalar: out of range");let{p:m,f:x}=ue.mulSecret(this,p,i,pe);return pe([m,x])[0]}multiplyUnsafe(p){let m=this,x=p;if(!o.isValid(x))throw new RangeError("invalid scalar: out of range");if(x===Ve||m.is0())return C.ZERO;if(x===xt)return m;if(ue.hasWindowSize(this))return ue.mulUnsafe(m,x,pe);let O=[],M=[];return P(O,M,m,x),hr(C,O,M)}mulAddUnsafe(p,m,x){Q(m);let O=[],M=[];return P(O,M,this,p),P(O,M,m,x),hr(C,O,M)}toAffine(p){let m=this,x=p;if(x!=null&&!t.isValid(x))throw new RangeError('"invertedZ" expected valid field element');let{X:O,Y:M,Z:L}=m;if(t.eql(L,t.ONE))return{x:O,y:M};let R=m.is0();x==null&&(x=R?t.ONE:t.inv(L));let _=t.mul(O,x),K=t.mul(M,x),F=t.mul(L,x);if(R)return{x:t.ZERO,y:t.ZERO};if(!t.eql(F,t.ONE))throw new Error("invZ was invalid");return{x:_,y:K}}isTorsionFree(){return i===xt?!0:h?h(C,this):ue.mulUnsafe(this,a).is0()}clearCofactor(){return i===xt?this:u?u(C,this):i<o.ORDER?this.multiplyUnsafe(i):ue.mulUnsafe(this,i,pe)}isSmallOrder(){return i===xt?this.is0():this.clearCofactor().is0()}toBytes(p=!0){return Oe(p,"isCompressed"),this.assertValidity(),re(C,this,p)}toHex(p=!0){return No(this.toBytes(p))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}};B(C,"BASE",new C(c.Gx,c.Gy,t.ONE)),B(C,"ZERO",new C(t.ZERO,t.ONE,t.ZERO)),B(C,"Fp",t),B(C,"Fn",o);let Z=C,pe=g=>Es(Z,g),ue=new fr(Z,E);return ue.bits>=6&&Z.BASE.precompute(6),Object.freeze(Z.prototype),Object.freeze(Z),Z}function Ls(n){return Uint8Array.of(n?2:3)}function Ms(n,e){return{secretKey:e.BYTES,publicKey:1+n.BYTES,publicKeyUncompressed:1+2*n.BYTES,publicKeyHasPrefix:!0,signature:2*e.BYTES}}function Pd(n,e={}){jt(n),Se(e,{},{randomBytes:"function"});let{Fn:r}=n,t=he(e,"randomBytes")??ir,o=Object.assign(Ms(n.Fp,r),{seed:Math.max(dr(r.ORDER),16)});function c(f){try{let E=r.fromBytes(f);return r.isValidNot0(E)}catch{return!1}}function i(f,E){let{publicKey:y,publicKeyUncompressed:k}=o;E!==void 0&&Oe(E,"isCompressed");try{let A=f.length;return E===!0&&A!==y||E===!1&&A!==k?!1:!n.fromBytes(f).is0()}catch{return!1}}function a(f){return f=f===void 0?t(o.seed):f,ur(ye(f,o.seed,"seed"),r.ORDER)}function l(f,E=!0){return n.BASE.multiply(r.fromBytes(f)).toBytes(E)}function d(f){let{secretKey:E,publicKey:y,publicKeyUncompressed:k}=o,A=r._lengths;if(!Mt(f))return;let N=ye(f,void 0,"key").length,z=N===y||N===k,re=N===E||!!A?.includes(N);if(!(z&&re))return z}function u(f,E,y=!0){if(d(f)===!0)throw new Error("first arg must be private key");if(d(E)===!1)throw new Error("second arg must be public key");let k=r.fromBytes(f),A=n.fromBytes(E);if(A.is0())throw new Error("invalid public key: point at infinity");return A.multiply(k).toBytes(y)}let h={isValidSecretKey:c,isValidPublicKey:i,randomSecretKey:a},s=As(a,l);return Object.freeze(h),Object.freeze(o),Object.freeze({getPublicKey:l,getSharedSecret:u,keygen:s,Point:n,utils:h,lengths:o})}function Rs(n,e,r={}){jt(n);let t=e;Jn(t),Se(r,{},{hmac:"function",lowS:"boolean",randomBytes:"function",bits2int:"function",bits2int_modN:"function"});let o=Object.create(null);for(let C of["hmac","lowS","randomBytes","bits2int","bits2int_modN"]){let g=he(r,C);g!==void 0&&(o[C]=g)}let c=o.randomBytes===void 0?ir:o.randomBytes,i=o.hmac===void 0?(C,g)=>Os(t,C,g):o.hmac,{Fp:a,Fn:l}=n,{ORDER:d,BITS:u}=l,h=dr(d),s=qo(c,h),{keygen:f,getPublicKey:E,getSharedSecret:y,utils:k,lengths:A}=Pd(n,o),N={prehash:!0,lowS:typeof o.lowS=="boolean"?o.lowS:!0,format:"compact",extraEntropy:!1},z=d*Hs+xt<a.ORDER;function re(C){let g=d>>xt;return C>g}function V(C,g){if(!l.isValidNot0(g))throw new Error(`invalid signature ${C}: out of range 1..Point.Fn.ORDER`);return g}function ie(){if(!a.isOdd)throw new Error("Field doesn't support isOdd")}function v(C,g,p){return ie(),(C===p?0:2)|Number(a.isOdd(g))}function H(){if(z)throw new Error('"recovered" sig type is not supported for cofactor >2 curves')}function w(C,g){Yo(g);let p=A.signature,m=g==="compact"?p:g==="recovered"?p+1:void 0;return ye(C,m)}class T{constructor(g,p,m){B(this,"r");B(this,"s");B(this,"recovery");if(this.r=V("r",g),this.s=V("s",p),m!=null){if(H(),![0,1,2,3].includes(m))throw new Error("invalid recovery id");this.recovery=m}Object.freeze(this)}static fromBytes(g,p=N.format){w(g,p);let m;if(p==="der"){if(g.length>2*l.BYTES+16)throw new gr.Err("invalid signature: DER signature too long");let{r:L,s:R}=gr.toSig(ye(g),l.BYTES+1);return new T(L,R)}p==="recovered"&&(m=g[0],p="compact",g=g.subarray(1));let x=A.signature/2,O=g.subarray(0,x),M=g.subarray(x,x*2);return new T(l.fromBytes(O),l.fromBytes(M),m)}static fromHex(g,p){return this.fromBytes(ar(g),p)}assertRecovery(){let{recovery:g}=this;if(g==null)throw new Error("invalid recovery id: must be present");return g}addRecoveryBit(g){return new T(this.r,this.s,g)}recoverPublicKey(g){let{r:p,s:m}=this,x=this.assertRecovery(),O=x===2||x===3?p+d:p;if(!a.isValid(O))throw new Error("invalid recovery id: sig.r+curve.n != R.x");let M=a.toBytes(O),L=n.fromBytes(qe(Ls((x&1)===0),M)),R=l.inv(O),_=j(ye(g,void 0,"msgHash")),K=l.create(-_*R),F=l.create(m*R),D=n.BASE.mulAddUnsafe(K,L,F);if(D.is0())throw new Error("invalid recovery: point at infinify");return D.assertValidity(),D}hasHighS(){return re(this.s)}toBytes(g=N.format){if(Yo(g),g==="der")return ar(gr.hexFromSig(this));let{r:p,s:m}=this,x=l.toBytes(p),O=l.toBytes(m);return g==="recovered"?(H(),qe(Uint8Array.of(this.assertRecovery()),x,O)):qe(x,O)}toHex(g){return No(this.toBytes(g))}}Object.freeze(T.prototype),Object.freeze(T);let I=o.bits2int===void 0?function(g){if(g.length>8192)throw new Error("input is too large");let p=De(g),m=g.length*8-u;return m>0?p>>BigInt(m):p}:o.bits2int,j=o.bits2int_modN===void 0?function(g){return l.create(I(g))}:o.bits2int_modN,q=sn(u);function G(C){return So("num < 2^"+u,C,Ve,q),l.toBytes(C)}function Q(C,g){return ye(C,void 0,"message"),g?ye(t(C),void 0,"prehashed message"):C}function te(C,g,p){let{lowS:m,prehash:x,extraEntropy:O,format:M}=Vo(p,N);C=Q(C,x);let L=j(C),R=l.fromBytes(g);if(!l.isValidNot0(R))throw new Error("invalid private key");let _=[G(R),G(L)];if(O!==!1){let X=O===!0?c(A.secretKey):O;_.push(ye(X,void 0,"extraEntropy"))}let K=qe(..._),F=L;function D(X){let Y=I(X);if(!l.isValidNot0(Y))return;let W=n.BASE.multiply(Y).toAffine(),S=l.create(W.x);if(S===Ve)return;let U;if(s!==void 0){let ae=De(ur(s(h),d)),ke=l.inv(l.mul(ae,Y)),le=l.mul(ae,F),ee=l.mul(ae,R);U=l.create(ke*l.create(le+ee*S))}else{let ae=ms(Y,d);U=l.create(ae*l.create(F+S*R))}if(U===Ve)return;let J=v(W.x,W.y,S),oe=U;return m&&re(U)&&(oe=l.neg(U),J^=1),new T(S,oe,z?void 0:J)}return{seed:K,k2sig:D,format:M}}function P(C,g,p={}){let{seed:m,k2sig:x,format:O}=te(C,g,p);return ss(t.outputLen,l.BYTES,i)(m,x).toBytes(O)}let $;function Z(){if($!==void 0)return $;let C=[],g=[[n.BASE,!0],[n.BASE,!1],[n.ZERO,!0]];for(let[p,m]of g)try{let x=p.toBytes(m).length;C.includes(x)||C.push(x)}catch{}return $=C}function pe(C,g,p,m={}){let{lowS:x,prehash:O,format:M}=Vo(m,N);p=ye(p,void 0,"publicKey");let L=Z();if(!L.includes(p.length))throw new RangeError(`"publicKey" expected Uint8Array of length ${L.join(" or ")}, got length=${p.length}`);if(g=Q(g,O),!Mt(C)){let R=C instanceof T?", use sig.toBytes()":"";throw new TypeError("verify expects Uint8Array signature"+R)}w(C,M);try{let R=T.fromBytes(C,M),_=n.fromBytes(p);if(_.is0()||x&&R.hasHighS())return!1;let{r:K,s:F}=R,D=j(g),X=l.inv(F),Y=l.create(D*X),W=l.create(K*X),S=n.BASE.mulAddUnsafe(Y,_,W);if(S.is0())return!1;let U=S.toAffine();return!(l.create(U.x)!==K||M==="recovered"&&R.recovery!==v(U.x,U.y,K))}catch{return!1}}function ue(C,g,p={}){let{prehash:m}=Vo(p,N);return g=Q(g,m),T.fromBytes(C,"recovered").recoverPublicKey(g).toBytes()}return Object.freeze({keygen:f,getPublicKey:E,getSharedSecret:y,utils:k,lengths:A,Point:n,sign:P,verify:pe,recoverPublicKey:ue,Signature:T,hash:t})}var Zo={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},Fd={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]};var Ss=BigInt(2);function qd(n){let e=Zo.p,r=BigInt(3),t=BigInt(6),o=BigInt(11),c=BigInt(22),i=BigInt(23),a=BigInt(44),l=BigInt(88),d=n*n*n%e,u=d*d*n%e,h=Me(u,r,e)*u%e,s=Me(h,r,e)*u%e,f=Me(s,Ss,e)*d%e,E=Me(f,o,e)*f%e,y=Me(E,c,e)*E%e,k=Me(y,a,e)*y%e,A=Me(k,l,e)*k%e,N=Me(A,a,e)*y%e,z=Me(N,r,e)*u%e,re=Me(z,i,e)*E%e,V=Me(re,t,e)*d%e,ie=Me(V,Ss,e);if(!$o.eql($o.sqr(ie),n))throw new Error("Cannot find square root");return ie}var $o=_t(Zo.p,{sqrt:qd}),Kd=Ns(Zo,{Fp:$o,endo:Fd}),_s=Rs(Kd,rn);var Go=new Int32Array(new ArrayBuffer(64)),js=new Int32Array(32),Ds=new Int32Array(new ArrayBuffer(20)),zs=Int32Array.from([1732584193,4023233417,2562383102,271733878,3285377520]);function Vd(n,e,r){n[e]=r,n[e+1]=r>>>8,n[e+2]=r>>>16,n[e+3]=r>>>24}function Xo(n,e){let r=n[0],t=r,o=n[1],c=o,i=n[2],a=i,l=n[3],d=l,u=n[4],h=u,s,f;s=(r+e[0]|0)+(o^(i^l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1352829926|0)+e[5]|0)+(c^(a|~d))|0,f=(s<<8|s>>>24)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[1]|0)+(o^(i^l))|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1352829926|0)+e[14]|0)+(c^(a|~d))|0,f=(s<<9|s>>>23)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[2]|0)+(o^(i^l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1352829926|0)+e[7]|0)+(c^(a|~d))|0,f=(s<<9|s>>>23)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[3]|0)+(o^(i^l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1352829926|0)+e[0]|0)+(c^(a|~d))|0,f=(s<<11|s>>>21)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[4]|0)+(o^(i^l))|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1352829926|0)+e[9]|0)+(c^(a|~d))|0,f=(s<<13|s>>>19)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[5]|0)+(o^(i^l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1352829926|0)+e[2]|0)+(c^(a|~d))|0,f=(s<<15|s>>>17)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[6]|0)+(o^(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1352829926|0)+e[11]|0)+(c^(a|~d))|0,f=(s<<15|s>>>17)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[7]|0)+(o^(i^l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1352829926|0)+e[4]|0)+(c^(a|~d))|0,f=(s<<5|s>>>27)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[8]|0)+(o^(i^l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1352829926|0)+e[13]|0)+(c^(a|~d))|0,f=(s<<7|s>>>25)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[9]|0)+(o^(i^l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1352829926|0)+e[6]|0)+(c^(a|~d))|0,f=(s<<7|s>>>25)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[10]|0)+(o^(i^l))|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1352829926|0)+e[15]|0)+(c^(a|~d))|0,f=(s<<8|s>>>24)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[11]|0)+(o^(i^l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1352829926|0)+e[8]|0)+(c^(a|~d))|0,f=(s<<11|s>>>21)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[12]|0)+(o^(i^l))|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1352829926|0)+e[1]|0)+(c^(a|~d))|0,f=(s<<14|s>>>18)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[13]|0)+(o^(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1352829926|0)+e[10]|0)+(c^(a|~d))|0,f=(s<<14|s>>>18)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[14]|0)+(o^(i^l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1352829926|0)+e[3]|0)+(c^(a|~d))|0,f=(s<<12|s>>>20)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=(r+e[15]|0)+(o^(i^l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1352829926|0)+e[12]|0)+(c^(a|~d))|0,f=(s<<6|s>>>26)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[7]|0)+(l^o&(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1548603684|0)+e[6]|0)+(c&d|a&~d)|0,f=(s<<9|s>>>23)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[4]|0)+(l^o&(i^l))|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1548603684|0)+e[11]|0)+(c&d|a&~d)|0,f=(s<<13|s>>>19)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[13]|0)+(l^o&(i^l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1548603684|0)+e[3]|0)+(c&d|a&~d)|0,f=(s<<15|s>>>17)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[1]|0)+(l^o&(i^l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1548603684|0)+e[7]|0)+(c&d|a&~d)|0,f=(s<<7|s>>>25)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[10]|0)+(l^o&(i^l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1548603684|0)+e[0]|0)+(c&d|a&~d)|0,f=(s<<12|s>>>20)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[6]|0)+(l^o&(i^l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1548603684|0)+e[13]|0)+(c&d|a&~d)|0,f=(s<<8|s>>>24)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[15]|0)+(l^o&(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1548603684|0)+e[5]|0)+(c&d|a&~d)|0,f=(s<<9|s>>>23)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[3]|0)+(l^o&(i^l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1548603684|0)+e[10]|0)+(c&d|a&~d)|0,f=(s<<11|s>>>21)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[12]|0)+(l^o&(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1548603684|0)+e[14]|0)+(c&d|a&~d)|0,f=(s<<7|s>>>25)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[0]|0)+(l^o&(i^l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1548603684|0)+e[15]|0)+(c&d|a&~d)|0,f=(s<<7|s>>>25)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[9]|0)+(l^o&(i^l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1548603684|0)+e[8]|0)+(c&d|a&~d)|0,f=(s<<12|s>>>20)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[5]|0)+(l^o&(i^l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1548603684|0)+e[12]|0)+(c&d|a&~d)|0,f=(s<<7|s>>>25)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[2]|0)+(l^o&(i^l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1548603684|0)+e[4]|0)+(c&d|a&~d)|0,f=(s<<6|s>>>26)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[14]|0)+(l^o&(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1548603684|0)+e[9]|0)+(c&d|a&~d)|0,f=(s<<15|s>>>17)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[11]|0)+(l^o&(i^l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1548603684|0)+e[1]|0)+(c&d|a&~d)|0,f=(s<<13|s>>>19)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1518500249|0)+e[8]|0)+(l^o&(i^l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1548603684|0)+e[2]|0)+(c&d|a&~d)|0,f=(s<<11|s>>>21)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[3]|0)+((o|~i)^l)|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1836072691|0)+e[15]|0)+((c|~a)^d)|0,f=(s<<9|s>>>23)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[10]|0)+((o|~i)^l)|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1836072691|0)+e[5]|0)+((c|~a)^d)|0,f=(s<<7|s>>>25)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[14]|0)+((o|~i)^l)|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1836072691|0)+e[1]|0)+((c|~a)^d)|0,f=(s<<15|s>>>17)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[4]|0)+((o|~i)^l)|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1836072691|0)+e[3]|0)+((c|~a)^d)|0,f=(s<<11|s>>>21)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[9]|0)+((o|~i)^l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1836072691|0)+e[7]|0)+((c|~a)^d)|0,f=(s<<8|s>>>24)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[15]|0)+((o|~i)^l)|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1836072691|0)+e[14]|0)+((c|~a)^d)|0,f=(s<<6|s>>>26)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[8]|0)+((o|~i)^l)|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1836072691|0)+e[6]|0)+((c|~a)^d)|0,f=(s<<6|s>>>26)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[1]|0)+((o|~i)^l)|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1836072691|0)+e[9]|0)+((c|~a)^d)|0,f=(s<<14|s>>>18)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[2]|0)+((o|~i)^l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1836072691|0)+e[11]|0)+((c|~a)^d)|0,f=(s<<12|s>>>20)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[7]|0)+((o|~i)^l)|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1836072691|0)+e[8]|0)+((c|~a)^d)|0,f=(s<<13|s>>>19)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[0]|0)+((o|~i)^l)|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1836072691|0)+e[12]|0)+((c|~a)^d)|0,f=(s<<5|s>>>27)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[6]|0)+((o|~i)^l)|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1836072691|0)+e[2]|0)+((c|~a)^d)|0,f=(s<<14|s>>>18)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[13]|0)+((o|~i)^l)|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1836072691|0)+e[10]|0)+((c|~a)^d)|0,f=(s<<13|s>>>19)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[11]|0)+((o|~i)^l)|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1836072691|0)+e[0]|0)+((c|~a)^d)|0,f=(s<<13|s>>>19)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[5]|0)+((o|~i)^l)|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1836072691|0)+e[4]|0)+((c|~a)^d)|0,f=(s<<7|s>>>25)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+1859775393|0)+e[12]|0)+((o|~i)^l)|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+1836072691|0)+e[13]|0)+((c|~a)^d)|0,f=(s<<5|s>>>27)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[1]|0)+(o&l|i&~l)|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+2053994217|0)+e[8]|0)+(d^c&(a^d))|0,f=(s<<15|s>>>17)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[9]|0)+(o&l|i&~l)|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+2053994217|0)+e[6]|0)+(d^c&(a^d))|0,f=(s<<5|s>>>27)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[11]|0)+(o&l|i&~l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+2053994217|0)+e[4]|0)+(d^c&(a^d))|0,f=(s<<8|s>>>24)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[10]|0)+(o&l|i&~l)|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+2053994217|0)+e[1]|0)+(d^c&(a^d))|0,f=(s<<11|s>>>21)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[0]|0)+(o&l|i&~l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+2053994217|0)+e[3]|0)+(d^c&(a^d))|0,f=(s<<14|s>>>18)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[8]|0)+(o&l|i&~l)|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+2053994217|0)+e[11]|0)+(d^c&(a^d))|0,f=(s<<14|s>>>18)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[12]|0)+(o&l|i&~l)|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+2053994217|0)+e[15]|0)+(d^c&(a^d))|0,f=(s<<6|s>>>26)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[4]|0)+(o&l|i&~l)|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+2053994217|0)+e[0]|0)+(d^c&(a^d))|0,f=(s<<14|s>>>18)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[13]|0)+(o&l|i&~l)|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+2053994217|0)+e[5]|0)+(d^c&(a^d))|0,f=(s<<6|s>>>26)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[3]|0)+(o&l|i&~l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+2053994217|0)+e[12]|0)+(d^c&(a^d))|0,f=(s<<9|s>>>23)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[7]|0)+(o&l|i&~l)|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+2053994217|0)+e[2]|0)+(d^c&(a^d))|0,f=(s<<12|s>>>20)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[15]|0)+(o&l|i&~l)|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+2053994217|0)+e[13]|0)+(d^c&(a^d))|0,f=(s<<9|s>>>23)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[14]|0)+(o&l|i&~l)|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+2053994217|0)+e[9]|0)+(d^c&(a^d))|0,f=(s<<12|s>>>20)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[5]|0)+(o&l|i&~l)|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+2053994217|0)+e[7]|0)+(d^c&(a^d))|0,f=(s<<5|s>>>27)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[6]|0)+(o&l|i&~l)|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+2053994217|0)+e[10]|0)+(d^c&(a^d))|0,f=(s<<15|s>>>17)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1894007588|0)+e[2]|0)+(o&l|i&~l)|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=((t+2053994217|0)+e[14]|0)+(d^c&(a^d))|0,f=(s<<8|s>>>24)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[4]|0)+(o^(i|~l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(t+e[12]|0)+(c^(a^d))|0,f=(s<<8|s>>>24)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[0]|0)+(o^(i|~l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(t+e[15]|0)+(c^(a^d))|0,f=(s<<5|s>>>27)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[5]|0)+(o^(i|~l))|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(t+e[10]|0)+(c^(a^d))|0,f=(s<<12|s>>>20)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[9]|0)+(o^(i|~l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(t+e[4]|0)+(c^(a^d))|0,f=(s<<9|s>>>23)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[7]|0)+(o^(i|~l))|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(t+e[1]|0)+(c^(a^d))|0,f=(s<<12|s>>>20)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[12]|0)+(o^(i|~l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(t+e[5]|0)+(c^(a^d))|0,f=(s<<5|s>>>27)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[2]|0)+(o^(i|~l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(t+e[8]|0)+(c^(a^d))|0,f=(s<<14|s>>>18)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[10]|0)+(o^(i|~l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(t+e[7]|0)+(c^(a^d))|0,f=(s<<6|s>>>26)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[14]|0)+(o^(i|~l))|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(t+e[6]|0)+(c^(a^d))|0,f=(s<<8|s>>>24)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[1]|0)+(o^(i|~l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(t+e[2]|0)+(c^(a^d))|0,f=(s<<13|s>>>19)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[3]|0)+(o^(i|~l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(t+e[13]|0)+(c^(a^d))|0,f=(s<<6|s>>>26)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[8]|0)+(o^(i|~l))|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(t+e[14]|0)+(c^(a^d))|0,f=(s<<5|s>>>27)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[11]|0)+(o^(i|~l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(t+e[0]|0)+(c^(a^d))|0,f=(s<<15|s>>>17)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[6]|0)+(o^(i|~l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(t+e[3]|0)+(c^(a^d))|0,f=(s<<13|s>>>19)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[15]|0)+(o^(i|~l))|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(t+e[9]|0)+(c^(a^d))|0,f=(s<<11|s>>>21)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,s=((r+-1454113458|0)+e[13]|0)+(o^(i|~l))|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=o,o=f,s=(t+e[11]|0)+(c^(a^d))|0,f=(s<<11|s>>>21)+h|0,t=h,h=d,d=a<<10|a>>>22,a=c,c=f,f=(n[1]+i|0)+d|0,n[1]=(n[2]+l|0)+h|0,n[2]=(n[3]+u|0)+t|0,n[3]=(n[4]+r|0)+c|0,n[4]=(n[0]+o|0)+a|0,n[0]=f}function Yd(n,e,r,t){let o=0;for(;o+4<=e;o+=4)r[o>>>2]=n[o]|n[o+1]<<8|n[o+2]<<16|n[o+3]<<24;let c=0,i=0;for(;o<e;o++,i+=8)c|=n[o]<<i;r[o>>>2]=c|128<<i;let a=e>55;if(r[a?30:14]=e*8,t.set(zs),Xo(t,r),a){for(let d=0;d<16;d++)r[d]=r[d+16];Xo(t,r)}let l=new Uint8Array(20);for(let d=0;d<5;d++)Vd(l,4*d,t[d]);return l}function $d(n,e){try{return Yd(n,e,js,Ds)}finally{let r=e>55?32:16;for(let t=0;t<r;t++)js[t]=0;for(let t=0;t<5;t++)Ds[t]=0}}var Jo=class extends Lt{constructor(){super(64,20,8,!0);B(this,"S",zs.slice())}get(){return this.S}_cloneInto(r){return(r||(r=new this.constructor)).S.set(this.S),this._cloneIntoMeta(r)}process(r,t){for(let o=0;o<16;o++,t+=4)Go[o]=r.getInt32(t,!0);Xo(this.S,Go)}roundClean(){for(let r=0;r<16;r++)Go[r]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let r=0;r<5;r++)this.S[r]=0}},Zd=tr(()=>new Jo);function Gd(n){return er(n,119,$d)}var Us=Gd(Zd);var na=Yn(rn),ta=41,Xd=100,Jd=169,Qo=2147483648,ra=n=>String(n||"").normalize("NFKD").trim().toLowerCase().split(/\s+/).join(" "),Fs=()=>Fa(Dr,128),br=n=>Va(n,Dr),Qd=n=>Us(rn(n)),Wd=n=>Array.from(n,e=>e.toString(16).padStart(2,"0")).join(""),qs=n=>{let e=new Uint8Array(21);return e[0]=ta,e.set(Qd(n),1),na.encode(e)};function oa(n){try{let e=na.decode(String(n).trim());return e.length!==21||e[0]!==ta&&e[0]!==Xd?null:{kind:e[0]===ta?"key":"script",hash:Wd(e.slice(1))}}catch{return null}}function aa(n,e="",r=0){let t=Zn.fromMasterSeed(Ya(n,e)).deriveChild(Qo+88).deriveChild(Qo).deriveChild(Qo+r);return{priv:t.privateKey,address:qs(t.publicKey)}}function yr(n){let e=na.decode(String(n).trim());if(e[0]!==Jd||!(e.length===33||e.length===34&&e[33]===1))throw new Error("This is not an HTMLCOIN private key.");let r=e.slice(1,33);return{priv:r,address:qs(_s.getPublicKey(r,e.length===34))}}var Ks=new TextEncoder,eu=new TextDecoder,Ps=6e5,Wo=n=>btoa(String.fromCharCode(...n)),ea=n=>Uint8Array.from(atob(n),e=>e.charCodeAt(0));async function Vs(n,e,r){let t=await crypto.subtle.importKey("raw",Ks.encode(n.normalize("NFKC")),"PBKDF2",!1,["deriveKey"]);return crypto.subtle.deriveKey({name:"PBKDF2",hash:"SHA-256",salt:e,iterations:r},t,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"])}async function Ys(n,e){let r=crypto.getRandomValues(new Uint8Array(16)),t=crypto.getRandomValues(new Uint8Array(12)),o=await crypto.subtle.encrypt({name:"AES-GCM",iv:t},await Vs(e,r,Ps),Ks.encode(JSON.stringify(n)));return{v:1,iter:Ps,salt:Wo(r),iv:Wo(t),ct:Wo(new Uint8Array(o))}}async function ia(n,e){try{return JSON.parse(eu.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:ea(n.iv)},await Vs(e,ea(n.salt),n.iter),ea(n.ct))))}catch{throw new Error("Wrong password.")}}var Dt=function(n,e){let o=n,c=ln[e],i=null,a=0,l=null,d=[],u={},h=function(v,H){a=o*4+17,i=(function(w){let T=new Array(w);for(let I=0;I<w;I+=1){T[I]=new Array(w);for(let j=0;j<w;j+=1)T[I][j]=null}return T})(a),s(0,0),s(a-7,0),s(0,a-7),y(),E(),A(v,H),o>=7&&k(v),l==null&&(l=re(o,c,d)),N(l,H)},s=function(v,H){for(let w=-1;w<=7;w+=1)if(!(v+w<=-1||a<=v+w))for(let T=-1;T<=7;T+=1)H+T<=-1||a<=H+T||(0<=w&&w<=6&&(T==0||T==6)||0<=T&&T<=6&&(w==0||w==6)||2<=w&&w<=4&&2<=T&&T<=4?i[v+w][H+T]=!0:i[v+w][H+T]=!1)},f=function(){let v=0,H=0;for(let w=0;w<8;w+=1){h(!0,w);let T=at.getLostPoint(u);(w==0||v>T)&&(v=T,H=w)}return H},E=function(){for(let v=8;v<a-8;v+=1)i[v][6]==null&&(i[v][6]=v%2==0);for(let v=8;v<a-8;v+=1)i[6][v]==null&&(i[6][v]=v%2==0)},y=function(){let v=at.getPatternPosition(o);for(let H=0;H<v.length;H+=1)for(let w=0;w<v.length;w+=1){let T=v[H],I=v[w];if(i[T][I]==null)for(let j=-2;j<=2;j+=1)for(let q=-2;q<=2;q+=1)j==-2||j==2||q==-2||q==2||j==0&&q==0?i[T+j][I+q]=!0:i[T+j][I+q]=!1}},k=function(v){let H=at.getBCHTypeNumber(o);for(let w=0;w<18;w+=1){let T=!v&&(H>>w&1)==1;i[Math.floor(w/3)][w%3+a-8-3]=T}for(let w=0;w<18;w+=1){let T=!v&&(H>>w&1)==1;i[w%3+a-8-3][Math.floor(w/3)]=T}},A=function(v,H){let w=c<<3|H,T=at.getBCHTypeInfo(w);for(let I=0;I<15;I+=1){let j=!v&&(T>>I&1)==1;I<6?i[I][8]=j:I<8?i[I+1][8]=j:i[a-15+I][8]=j}for(let I=0;I<15;I+=1){let j=!v&&(T>>I&1)==1;I<8?i[8][a-I-1]=j:I<9?i[8][15-I-1+1]=j:i[8][15-I-1]=j}i[a-8][8]=!v},N=function(v,H){let w=-1,T=a-1,I=7,j=0,q=at.getMaskFunction(H);for(let G=a-1;G>0;G-=2)for(G==6&&(G-=1);;){for(let Q=0;Q<2;Q+=1)if(i[T][G-Q]==null){let te=!1;j<v.length&&(te=(v[j]>>>I&1)==1),q(T,G-Q)&&(te=!te),i[T][G-Q]=te,I-=1,I==-1&&(j+=1,I=7)}if(T+=w,T<0||a<=T){T-=w,w=-w;break}}},z=function(v,H){let w=0,T=0,I=0,j=new Array(H.length),q=new Array(H.length);for(let P=0;P<H.length;P+=1){let $=H[P].dataCount,Z=H[P].totalCount-$;T=Math.max(T,$),I=Math.max(I,Z),j[P]=new Array($);for(let g=0;g<j[P].length;g+=1)j[P][g]=255&v.getBuffer()[g+w];w+=$;let pe=at.getErrorCorrectPolynomial(Z),C=dn(j[P],pe.getLength()-1).mod(pe);q[P]=new Array(pe.getLength()-1);for(let g=0;g<q[P].length;g+=1){let p=g+C.getLength()-q[P].length;q[P][g]=p>=0?C.getAt(p):0}}let G=0;for(let P=0;P<H.length;P+=1)G+=H[P].totalCount;let Q=new Array(G),te=0;for(let P=0;P<T;P+=1)for(let $=0;$<H.length;$+=1)P<j[$].length&&(Q[te]=j[$][P],te+=1);for(let P=0;P<I;P+=1)for(let $=0;$<H.length;$+=1)P<q[$].length&&(Q[te]=q[$][P],te+=1);return Q},re=function(v,H,w){let T=$s.getRSBlocks(v,H),I=Zs();for(let q=0;q<w.length;q+=1){let G=w[q];I.put(G.getMode(),4),I.put(G.getLength(),at.getLengthInBits(G.getMode(),v)),G.write(I)}let j=0;for(let q=0;q<T.length;q+=1)j+=T[q].dataCount;if(I.getLengthInBits()>j*8)throw"code length overflow. ("+I.getLengthInBits()+">"+j*8+")";for(I.getLengthInBits()+4<=j*8&&I.put(0,4);I.getLengthInBits()%8!=0;)I.putBit(!1);for(;!(I.getLengthInBits()>=j*8||(I.put(236,8),I.getLengthInBits()>=j*8));)I.put(17,8);return z(I,T)};u.addData=function(v,H){H=H||"Byte";let w=null;switch(H){case"Numeric":w=nu(v);break;case"Alphanumeric":w=ru(v);break;case"Byte":w=ou(v);break;case"Kanji":w=au(v);break;default:throw"mode:"+H}d.push(w),l=null},u.isDark=function(v,H){if(v<0||a<=v||H<0||a<=H)throw v+","+H;return i[v][H]},u.getModuleCount=function(){return a},u.make=function(){if(o<1){let v=1;for(;v<40;v++){let H=$s.getRSBlocks(v,c),w=Zs();for(let I=0;I<d.length;I++){let j=d[I];w.put(j.getMode(),4),w.put(j.getLength(),at.getLengthInBits(j.getMode(),v)),j.write(w)}let T=0;for(let I=0;I<H.length;I++)T+=H[I].dataCount;if(w.getLengthInBits()<=T*8)break}o=v}h(!1,f())},u.createTableTag=function(v,H){v=v||2,H=typeof H>"u"?v*4:H;let w="";w+='<table style="',w+=" border-width: 0px; border-style: none;",w+=" border-collapse: collapse;",w+=" padding: 0px; margin: "+H+"px;",w+='">',w+="<tbody>";for(let T=0;T<u.getModuleCount();T+=1){w+="<tr>";for(let I=0;I<u.getModuleCount();I+=1)w+='<td style="',w+=" border-width: 0px; border-style: none;",w+=" border-collapse: collapse;",w+=" padding: 0px; margin: 0px;",w+=" width: "+v+"px;",w+=" height: "+v+"px;",w+=" background-color: ",w+=u.isDark(T,I)?"#000000":"#ffffff",w+=";",w+='"/>';w+="</tr>"}return w+="</tbody>",w+="</table>",w},u.createSvgTag=function(v,H,w,T){let I={};typeof arguments[0]=="object"&&(I=arguments[0],v=I.cellSize,H=I.margin,w=I.alt,T=I.title),v=v||2,H=typeof H>"u"?v*4:H,w=typeof w=="string"?{text:w}:w||{},w.text=w.text||null,w.id=w.text?w.id||"qrcode-description":null,T=typeof T=="string"?{text:T}:T||{},T.text=T.text||null,T.id=T.text?T.id||"qrcode-title":null;let j=u.getModuleCount()*v+H*2,q,G,Q,te,P="",$;for($="l"+v+",0 0,"+v+" -"+v+",0 0,-"+v+"z ",P+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',P+=I.scalable?"":' width="'+j+'px" height="'+j+'px"',P+=' viewBox="0 0 '+j+" "+j+'" ',P+=' preserveAspectRatio="xMinYMin meet"',P+=T.text||w.text?' role="img" aria-labelledby="'+V([T.id,w.id].join(" ").trim())+'"':"",P+=">",P+=T.text?'<title id="'+V(T.id)+'">'+V(T.text)+"</title>":"",P+=w.text?'<description id="'+V(w.id)+'">'+V(w.text)+"</description>":"",P+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',P+='<path d="',Q=0;Q<u.getModuleCount();Q+=1)for(te=Q*v+H,q=0;q<u.getModuleCount();q+=1)u.isDark(Q,q)&&(G=q*v+H,P+="M"+G+","+te+$);return P+='" stroke="transparent" fill="black"/>',P+="</svg>",P},u.createDataURL=function(v,H){v=v||2,H=typeof H>"u"?v*4:H;let w=u.getModuleCount()*v+H*2,T=H,I=w-H;return lu(w,w,function(j,q){if(T<=j&&j<I&&T<=q&&q<I){let G=Math.floor((j-T)/v),Q=Math.floor((q-T)/v);return u.isDark(Q,G)?0:1}else return 1})},u.createImgTag=function(v,H,w){v=v||2,H=typeof H>"u"?v*4:H;let T=u.getModuleCount()*v+H*2,I="";return I+="<img",I+=' src="',I+=u.createDataURL(v,H),I+='"',I+=' width="',I+=T,I+='"',I+=' height="',I+=T,I+='"',w&&(I+=' alt="',I+=V(w),I+='"'),I+="/>",I};let V=function(v){let H="";for(let w=0;w<v.length;w+=1){let T=v.charAt(w);switch(T){case"<":H+="&lt;";break;case">":H+="&gt;";break;case"&":H+="&amp;";break;case'"':H+="&quot;";break;default:H+=T;break}}return H},ie=function(v){v=typeof v>"u"?2:v;let w=u.getModuleCount()*1+v*2,T=v,I=w-v,j,q,G,Q,te,P={"██":"█","█ ":"▀"," █":"▄","  ":" "},$={"██":"▀","█ ":"▀"," █":" ","  ":" "},Z="";for(j=0;j<w;j+=2){for(G=Math.floor((j-T)/1),Q=Math.floor((j+1-T)/1),q=0;q<w;q+=1)te="█",T<=q&&q<I&&T<=j&&j<I&&u.isDark(G,Math.floor((q-T)/1))&&(te=" "),T<=q&&q<I&&T<=j+1&&j+1<I&&u.isDark(Q,Math.floor((q-T)/1))?te+=" ":te+="█",Z+=v<1&&j+1>=I?$[te]:P[te];Z+=`
`}return w%2&&v>0?Z.substring(0,Z.length-w-1)+Array(w+1).join("▀"):Z.substring(0,Z.length-1)};return u.createASCII=function(v,H){if(v=v||1,v<2)return ie(H);v-=1,H=typeof H>"u"?v*2:H;let w=u.getModuleCount()*v+H*2,T=H,I=w-H,j,q,G,Q,te=Array(v+1).join("██"),P=Array(v+1).join("  "),$="",Z="";for(j=0;j<w;j+=1){for(G=Math.floor((j-T)/v),Z="",q=0;q<w;q+=1)Q=1,T<=q&&q<I&&T<=j&&j<I&&u.isDark(G,Math.floor((q-T)/v))&&(Q=0),Z+=Q?te:P;for(G=0;G<v;G+=1)$+=Z+`
`}return $.substring(0,$.length-1)},u.renderTo2dContext=function(v,H){H=H||2;let w=u.getModuleCount();for(let T=0;T<w;T++)for(let I=0;I<w;I++)v.fillStyle=u.isDark(T,I)?"black":"white",v.fillRect(I*H,T*H,H,H)},u};Dt.stringToBytes=function(n){let e=[];for(let r=0;r<n.length;r+=1){let t=n.charCodeAt(r);e.push(t&255)}return e};Dt.createStringToBytes=function(n,e){let r=(function(){let o=su(n),c=function(){let l=o.read();if(l==-1)throw"eof";return l},i=0,a={};for(;;){let l=o.read();if(l==-1)break;let d=c(),u=c(),h=c(),s=String.fromCharCode(l<<8|d),f=u<<8|h;a[s]=f,i+=1}if(i!=e)throw i+" != "+e;return a})(),t=63;return function(o){let c=[];for(let i=0;i<o.length;i+=1){let a=o.charCodeAt(i);if(a<128)c.push(a);else{let l=r[o.charAt(i)];typeof l=="number"?(l&255)==l?c.push(l):(c.push(l>>>8),c.push(l&255)):c.push(t)}}return c}};var ve={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},ln={L:1,M:0,Q:3,H:2},ot={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},at=(function(){let n=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,r=7973,t=21522,o={},c=function(i){let a=0;for(;i!=0;)a+=1,i>>>=1;return a};return o.getBCHTypeInfo=function(i){let a=i<<10;for(;c(a)-c(e)>=0;)a^=e<<c(a)-c(e);return(i<<10|a)^t},o.getBCHTypeNumber=function(i){let a=i<<12;for(;c(a)-c(r)>=0;)a^=r<<c(a)-c(r);return i<<12|a},o.getPatternPosition=function(i){return n[i-1]},o.getMaskFunction=function(i){switch(i){case ot.PATTERN000:return function(a,l){return(a+l)%2==0};case ot.PATTERN001:return function(a,l){return a%2==0};case ot.PATTERN010:return function(a,l){return l%3==0};case ot.PATTERN011:return function(a,l){return(a+l)%3==0};case ot.PATTERN100:return function(a,l){return(Math.floor(a/2)+Math.floor(l/3))%2==0};case ot.PATTERN101:return function(a,l){return a*l%2+a*l%3==0};case ot.PATTERN110:return function(a,l){return(a*l%2+a*l%3)%2==0};case ot.PATTERN111:return function(a,l){return(a*l%3+(a+l)%2)%2==0};default:throw"bad maskPattern:"+i}},o.getErrorCorrectPolynomial=function(i){let a=dn([1],0);for(let l=0;l<i;l+=1)a=a.multiply(dn([1,it.gexp(l)],0));return a},o.getLengthInBits=function(i,a){if(1<=a&&a<10)switch(i){case ve.MODE_NUMBER:return 10;case ve.MODE_ALPHA_NUM:return 9;case ve.MODE_8BIT_BYTE:return 8;case ve.MODE_KANJI:return 8;default:throw"mode:"+i}else if(a<27)switch(i){case ve.MODE_NUMBER:return 12;case ve.MODE_ALPHA_NUM:return 11;case ve.MODE_8BIT_BYTE:return 16;case ve.MODE_KANJI:return 10;default:throw"mode:"+i}else if(a<41)switch(i){case ve.MODE_NUMBER:return 14;case ve.MODE_ALPHA_NUM:return 13;case ve.MODE_8BIT_BYTE:return 16;case ve.MODE_KANJI:return 12;default:throw"mode:"+i}else throw"type:"+a},o.getLostPoint=function(i){let a=i.getModuleCount(),l=0;for(let h=0;h<a;h+=1)for(let s=0;s<a;s+=1){let f=0,E=i.isDark(h,s);for(let y=-1;y<=1;y+=1)if(!(h+y<0||a<=h+y))for(let k=-1;k<=1;k+=1)s+k<0||a<=s+k||y==0&&k==0||E==i.isDark(h+y,s+k)&&(f+=1);f>5&&(l+=3+f-5)}for(let h=0;h<a-1;h+=1)for(let s=0;s<a-1;s+=1){let f=0;i.isDark(h,s)&&(f+=1),i.isDark(h+1,s)&&(f+=1),i.isDark(h,s+1)&&(f+=1),i.isDark(h+1,s+1)&&(f+=1),(f==0||f==4)&&(l+=3)}for(let h=0;h<a;h+=1)for(let s=0;s<a-6;s+=1)i.isDark(h,s)&&!i.isDark(h,s+1)&&i.isDark(h,s+2)&&i.isDark(h,s+3)&&i.isDark(h,s+4)&&!i.isDark(h,s+5)&&i.isDark(h,s+6)&&(l+=40);for(let h=0;h<a;h+=1)for(let s=0;s<a-6;s+=1)i.isDark(s,h)&&!i.isDark(s+1,h)&&i.isDark(s+2,h)&&i.isDark(s+3,h)&&i.isDark(s+4,h)&&!i.isDark(s+5,h)&&i.isDark(s+6,h)&&(l+=40);let d=0;for(let h=0;h<a;h+=1)for(let s=0;s<a;s+=1)i.isDark(s,h)&&(d+=1);let u=Math.abs(100*d/a/a-50)/5;return l+=u*10,l},o})(),it=(function(){let n=new Array(256),e=new Array(256);for(let t=0;t<8;t+=1)n[t]=1<<t;for(let t=8;t<256;t+=1)n[t]=n[t-4]^n[t-5]^n[t-6]^n[t-8];for(let t=0;t<255;t+=1)e[n[t]]=t;let r={};return r.glog=function(t){if(t<1)throw"glog("+t+")";return e[t]},r.gexp=function(t){for(;t<0;)t+=255;for(;t>=256;)t-=255;return n[t]},r})(),dn=function(n,e){if(typeof n.length>"u")throw n.length+"/"+e;let r=(function(){let o=0;for(;o<n.length&&n[o]==0;)o+=1;let c=new Array(n.length-o+e);for(let i=0;i<n.length-o;i+=1)c[i]=n[i+o];return c})(),t={};return t.getAt=function(o){return r[o]},t.getLength=function(){return r.length},t.multiply=function(o){let c=new Array(t.getLength()+o.getLength()-1);for(let i=0;i<t.getLength();i+=1)for(let a=0;a<o.getLength();a+=1)c[i+a]^=it.gexp(it.glog(t.getAt(i))+it.glog(o.getAt(a)));return dn(c,0)},t.mod=function(o){if(t.getLength()-o.getLength()<0)return t;let c=it.glog(t.getAt(0))-it.glog(o.getAt(0)),i=new Array(t.getLength());for(let a=0;a<t.getLength();a+=1)i[a]=t.getAt(a);for(let a=0;a<o.getLength();a+=1)i[a]^=it.gexp(it.glog(o.getAt(a))+c);return dn(i,0).mod(o)},t},$s=(function(){let n=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],e=function(o,c){let i={};return i.totalCount=o,i.dataCount=c,i},r={},t=function(o,c){switch(c){case ln.L:return n[(o-1)*4+0];case ln.M:return n[(o-1)*4+1];case ln.Q:return n[(o-1)*4+2];case ln.H:return n[(o-1)*4+3];default:return}};return r.getRSBlocks=function(o,c){let i=t(o,c);if(typeof i>"u")throw"bad rs block @ typeNumber:"+o+"/errorCorrectionLevel:"+c;let a=i.length/3,l=[];for(let d=0;d<a;d+=1){let u=i[d*3+0],h=i[d*3+1],s=i[d*3+2];for(let f=0;f<u;f+=1)l.push(e(h,s))}return l},r})(),Zs=function(){let n=[],e=0,r={};return r.getBuffer=function(){return n},r.getAt=function(t){let o=Math.floor(t/8);return(n[o]>>>7-t%8&1)==1},r.put=function(t,o){for(let c=0;c<o;c+=1)r.putBit((t>>>o-c-1&1)==1)},r.getLengthInBits=function(){return e},r.putBit=function(t){let o=Math.floor(e/8);n.length<=o&&n.push(0),t&&(n[o]|=128>>>e%8),e+=1},r},nu=function(n){let e=ve.MODE_NUMBER,r=n,t={};t.getMode=function(){return e},t.getLength=function(i){return r.length},t.write=function(i){let a=r,l=0;for(;l+2<a.length;)i.put(o(a.substring(l,l+3)),10),l+=3;l<a.length&&(a.length-l==1?i.put(o(a.substring(l,l+1)),4):a.length-l==2&&i.put(o(a.substring(l,l+2)),7))};let o=function(i){let a=0;for(let l=0;l<i.length;l+=1)a=a*10+c(i.charAt(l));return a},c=function(i){if("0"<=i&&i<="9")return i.charCodeAt(0)-48;throw"illegal char :"+i};return t},ru=function(n){let e=ve.MODE_ALPHA_NUM,r=n,t={};t.getMode=function(){return e},t.getLength=function(c){return r.length},t.write=function(c){let i=r,a=0;for(;a+1<i.length;)c.put(o(i.charAt(a))*45+o(i.charAt(a+1)),11),a+=2;a<i.length&&c.put(o(i.charAt(a)),6)};let o=function(c){if("0"<=c&&c<="9")return c.charCodeAt(0)-48;if("A"<=c&&c<="Z")return c.charCodeAt(0)-65+10;switch(c){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+c}};return t},ou=function(n){let e=ve.MODE_8BIT_BYTE,r=n,t=Dt.stringToBytes(n),o={};return o.getMode=function(){return e},o.getLength=function(c){return t.length},o.write=function(c){for(let i=0;i<t.length;i+=1)c.put(t[i],8)},o},au=function(n){let e=ve.MODE_KANJI,r=n,t=Dt.stringToBytes;(function(i,a){let l=t(i);if(l.length!=2||(l[0]<<8|l[1])!=a)throw"sjis not supported."})("友",38726);let o=t(n),c={};return c.getMode=function(){return e},c.getLength=function(i){return~~(o.length/2)},c.write=function(i){let a=o,l=0;for(;l+1<a.length;){let d=(255&a[l])<<8|255&a[l+1];if(33088<=d&&d<=40956)d-=33088;else if(57408<=d&&d<=60351)d-=49472;else throw"illegal char at "+(l+1)+"/"+d;d=(d>>>8&255)*192+(d&255),i.put(d,13),l+=2}if(l<a.length)throw"illegal char at "+(l+1)},c},Gs=function(){let n=[],e={};return e.writeByte=function(r){n.push(r&255)},e.writeShort=function(r){e.writeByte(r),e.writeByte(r>>>8)},e.writeBytes=function(r,t,o){t=t||0,o=o||r.length;for(let c=0;c<o;c+=1)e.writeByte(r[c+t])},e.writeString=function(r){for(let t=0;t<r.length;t+=1)e.writeByte(r.charCodeAt(t))},e.toByteArray=function(){return n},e.toString=function(){let r="";r+="[";for(let t=0;t<n.length;t+=1)t>0&&(r+=","),r+=n[t];return r+="]",r},e},iu=function(){let n=0,e=0,r=0,t="",o={},c=function(a){t+=String.fromCharCode(i(a&63))},i=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return o.writeByte=function(a){for(n=n<<8|a&255,e+=8,r+=1;e>=6;)c(n>>>e-6),e-=6},o.flush=function(){if(e>0&&(c(n<<6-e),n=0,e=0),r%3!=0){let a=3-r%3;for(let l=0;l<a;l+=1)t+="="}},o.toString=function(){return t},o},su=function(n){let e=n,r=0,t=0,o=0,c={};c.read=function(){for(;o<8;){if(r>=e.length){if(o==0)return-1;throw"unexpected end of file./"+o}let l=e.charAt(r);if(r+=1,l=="=")return o=0,-1;if(l.match(/^\s$/))continue;t=t<<6|i(l.charCodeAt(0)),o+=6}let a=t>>>o-8&255;return o-=8,a};let i=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return c},cu=function(n,e){let r=n,t=e,o=new Array(n*e),c={};c.setPixel=function(d,u,h){o[u*r+d]=h},c.write=function(d){d.writeString("GIF87a"),d.writeShort(r),d.writeShort(t),d.writeByte(128),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(255),d.writeByte(255),d.writeByte(255),d.writeString(","),d.writeShort(0),d.writeShort(0),d.writeShort(r),d.writeShort(t),d.writeByte(0);let u=2,h=a(u);d.writeByte(u);let s=0;for(;h.length-s>255;)d.writeByte(255),d.writeBytes(h,s,255),s+=255;d.writeByte(h.length-s),d.writeBytes(h,s,h.length-s),d.writeByte(0),d.writeString(";")};let i=function(d){let u=d,h=0,s=0,f={};return f.write=function(E,y){if(E>>>y)throw"length over";for(;h+y>=8;)u.writeByte(255&(E<<h|s)),y-=8-h,E>>>=8-h,s=0,h=0;s=E<<h|s,h=h+y},f.flush=function(){h>0&&u.writeByte(s)},f},a=function(d){let u=1<<d,h=(1<<d)+1,s=d+1,f=l();for(let N=0;N<u;N+=1)f.add(String.fromCharCode(N));f.add(String.fromCharCode(u)),f.add(String.fromCharCode(h));let E=Gs(),y=i(E);y.write(u,s);let k=0,A=String.fromCharCode(o[k]);for(k+=1;k<o.length;){let N=String.fromCharCode(o[k]);k+=1,f.contains(A+N)?A=A+N:(y.write(f.indexOf(A),s),f.size()<4095&&(f.size()==1<<s&&(s+=1),f.add(A+N)),A=N)}return y.write(f.indexOf(A),s),y.write(h,s),y.flush(),E.toByteArray()},l=function(){let d={},u=0,h={};return h.add=function(s){if(h.contains(s))throw"dup key:"+s;d[s]=u,u+=1},h.size=function(){return u},h.indexOf=function(s){return d[s]},h.contains=function(s){return typeof d[s]<"u"},h};return c},lu=function(n,e,r){let t=cu(n,e);for(let a=0;a<e;a+=1)for(let l=0;l<n;l+=1)t.setPixel(l,a,r(l,a));let o=Gs();t.write(o);let c=iu(),i=o.toByteArray();for(let a=0;a<i.length;a+=1)c.writeByte(i[a]);return c.flush(),"data:image/gif;base64,"+c},Xs=Dt,dh=Dt.stringToBytes;function zt(n,e){n=String(n);let r=n[0]==="-";r&&(n=n.slice(1)),n=n.padStart(e+1,"0");let t=n.slice(0,n.length-e),o=e?n.slice(-e).replace(/0+$/,""):"";return(r?"-":"")+t.replace(/\B(?=(\d{3})+$)/g,",")+(o?"."+o:"")}var wr=`Home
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
`;var Js=`Simula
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
`;var Qs=`ہوم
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
`;var Ws=`होम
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
`;var ec=`الرئيسية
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
`;var tc=`خانه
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
`;var nc=`Inicio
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
`;var rc=`Início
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
`;var oc=`Accueil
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
`;var ac=`Start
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
`;var ic=`Start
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
`;var sc=`Главная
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
`;var cc=`Ana sayfa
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
`;var lc=`Beranda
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
`;var dc=`Trang chủ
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
`;var uc=`홈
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
`;var fc=`ホーム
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
`;var hc=`首页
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
`;var Nh="about tech paper com sup h1 sub cta1 cta2 st_sync st_pause st_live st_off blocks about_h about_p tech_h t1h t1 t2h t2 t3h t3 n1 n2 n3 plan_h p1 p2 p3 p4 wallet_h wallet_p paper_h paper_p com_h com_p who_h who_p foot".split(" "),sa={en:"English",tl:"Filipino",ur:"اردو",hi:"हिन्दी",ar:"العربية",fa:"فارسی",es:"Español",pt:"Português",fr:"Français",de:"Deutsch",nl:"Nederlands",ru:"Русский",tr:"Türkçe",id:"Bahasa Indonesia",vi:"Tiếng Việt",ko:"한국어",ja:"日本語",zh:"中文"},pc=["ur","ar","fa"];var gc={en:wr,tl:Js,ur:Qs,hi:Ws,ar:ec,fa:tc,es:nc,pt:rc,fr:oc,de:ac,nl:ic,ru:sc,tr:cc,id:lc,vi:dc,ko:uc,ja:fc,zh:hc},ca=n=>n.trimEnd().split(`
`),mc=new Map(ca(wr).map((n,e)=>[n,e])),Ut="en",bc=ca(wr),Ye=()=>Ut;function la(n){Ut=gc[n]?n:"en",bc=ca(gc[Ut]),document.documentElement.lang=Ut,document.documentElement.dir=pc.includes(Ut)?"rtl":"ltr"}function yc(){let n;try{n=localStorage.getItem("hcLang")}catch{}la(n)}var de=(n,...e)=>{let r=mc.get(n);return(r===void 0?n:bc[r]).replace(/\{(\d)\}/g,(t,o)=>e[o])};var Ou=n=>mc.has(n),un=n=>Ou(n)||Ut==="en"?de(n):de("Something went wrong. Please try again.");var pn=n=>document.createTextNode(n),fn="hcTickets",da="hcNewsSeen",ua=(n,e)=>{try{return JSON.parse(localStorage.getItem(n))??e}catch{return e}},hn=(n,e)=>{try{localStorage.setItem(n,JSON.stringify(e))}catch{}},Pt=async(n,e,r={})=>{let t=await fetch("/api/desk/"+n,e?{method:"POST",headers:{"Content-Type":"application/json",...r},body:JSON.stringify(e)}:{headers:r}),o=await t.json();if(!t.ok){let c=new Error(o.error||"Something went wrong");throw c.status=t.status,c}return o},wc=n=>new Date(n*1e3).toLocaleString(Ye()==="en"?"en-GB":Ye(),{calendar:"gregory",day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"});function Iu(n){let e=n.toLowerCase().split(/[^a-z]+/).filter(Boolean);for(let r of[12,15,18,21,24])for(let t=0;t+r<=e.length;t++)if(br(e.slice(t,t+r).join(" ")))return!0;return n.split(/[^A-Za-z0-9]+/).some(r=>{if(/^(0x)?[0-9a-f]{64}$/i.test(r)||r.length<50||r.length>53)return!1;try{return yr(r),!0}catch{return!1}})}function xc({h:n,show:e,errBox:r,busy:t}){let o=[],c={},i=()=>ua(fn,[]),a=y=>y.messages.filter(k=>k.team).length,l=()=>({news:o.filter(y=>y.id>ua(da,0)).length,support:i().filter(y=>c[y.code]&&a(c[y.code])>(y.seen||0)).length});function d(){let y=l();for(let k of["news","support"]){let A=document.getElementById("b-"+k);A.textContent=y[k]||"",A.hidden=!y[k],y[k]&&A.setAttribute("aria-label",y[k]+" new")}document.title=(y.news+y.support?"("+(y.news+y.support)+") ":"")+"HTMLCOIN Hub"}async function u(){try{o=(await Pt("news")).news}catch{}for(let y of i().slice(0,10))try{c[y.code]=await Pt("ticket",null,{"X-Ticket":y.code})}catch(k){k.status===404&&(c[y.code]=null)}d()}let h=y=>{if(Iu(y))throw new Error("Your message contains a wallet phrase or private key. Remove it. Support never needs it.")};function s(){let y=ua(da,0),k=n("div",{},n("p",{},"Loading…"));e(n("h2",{},"News from the team"),k),u().then(()=>{k.replaceChildren(...o.length?o.map(A=>n("article",{class:"c"},A.id>y&&n("span",{class:"tag new"},"NEW"),n("b",{class:"t"},pn(A.title)),n("div",{class:"m"},wc(A.at)),n("p",{class:"txt"},pn(A.body)))):[n("div",{class:"c"},n("p",{},"No news yet. Updates about the restart will appear here."))]),o.length&&hn(da,o[0].id),d()})}function f(){let y=n("select",{id:"tp"},["Wallet","Node and mining","Tokens","Other"].map(w=>n("option",{value:w},w))),k=n("input",{id:"sj",maxlength:120}),A=n("textarea",{id:"ms",maxlength:4e3}),N=r(),z=n("button",{},"Send ticket");z.onclick=()=>t(z,N,async()=>{if(!k.value.trim()||!A.value.trim())throw new Error("Write a subject and a message.");h(k.value+" "+A.value);let w=await Pt("open",{topic:y.value,subject:k.value,text:A.value});hn(fn,[{code:w.code,subject:k.value.trim(),seen:0},...i()]),E(w.code,!0)});let re=n("div"),V=n("input",{id:"tc",autocomplete:"off",spellcheck:"false",autocapitalize:"characters"}),ie=r(),v=n("button",{class:"b"},"Open ticket");v.onclick=()=>t(v,ie,async()=>{let w=V.value.toUpperCase().replace(/[^A-Z2-7]/g,""),T=await Pt("ticket",null,{"X-Ticket":w});i().some(I=>I.code===w)||hn(fn,[{code:w,subject:T.subject,seen:0},...i()]),E(w)});let H=()=>re.replaceChildren(...i().length?[n("h2",{},"Your tickets"),...i().map(w=>{let T=c[w.code],I=T&&a(T)>(w.seen||0);return n("button",{class:"b pick",onclick:()=>E(w.code)},n("b",{},pn(w.subject)),n("span",{},T===null?"Removed by the team":T?I?"New reply":T.open?T.waiting?"Waiting for the team":"Answered":"Closed":""))})]:[]);H(),u().then(H),e(re,n("h2",{},"Ask the team"),n("div",{class:"c"},n("p",{},n("b",{},"Never send your 12 words, private key or password.")," ","The team will never ask for them."),n("label",{for:"tp"},"Topic"),y,n("label",{for:"sj"},"Subject"),k,n("label",{for:"ms"},"Message"),A,N,n("div",{class:"row"},z)),n("h2",{},"Open a ticket from another device"),n("div",{class:"c"},n("label",{for:"tc"},"Ticket code"),V,ie,n("div",{class:"row"},v)))}async function E(y,k){let A=r(),N;try{N=await Pt("ticket",null,{"X-Ticket":y})}catch(V){return A.textContent=un(V.message),e(n("h2",{},"Support"),n("div",{class:"c"},A,n("div",{class:"row"},n("button",{class:"b",onclick:f},"Back"),n("button",{class:"b",onclick:()=>{hn(fn,i().filter(ie=>ie.code!==y)),f()}},"Forget on this device"))))}c[y]=N,hn(fn,i().map(V=>V.code===y?{...V,seen:a(N)}:V)),d();let z=n("textarea",{id:"rp",maxlength:4e3}),re=n("button",{},"Send reply");re.onclick=()=>t(re,A,async()=>{if(!z.value.trim())throw new Error("Write a message.");h(z.value),await Pt("reply",{text:z.value},{"X-Ticket":y}),E(y)}),e(n("h2",{},pn(N.subject)),k&&n("div",{class:"c warn"},n("b",{},"Ticket sent"),n("p",{},"It is saved on this device. To read the answer on another device, keep this code. Anyone with the code can read the ticket.")),n("div",{class:"c"},n("div",{class:"m"},[de("Ticket {0}",N.id),de(N.topic),de(N.open?N.waiting?"Waiting for the team":"Answered":"Closed")].join(" · ")),n("div",{class:"addr"},y.match(/.{1,5}/g).join(" "))),Hu(n,N),n("div",{class:"c"},n("label",{for:"rp"},"Your reply"),z,A,n("div",{class:"row"},re,n("button",{class:"b",onclick:f},"Back"))))}return{news:s,support:f,poll:u}}var Hu=(n,e)=>n("div",{class:"thread"},e.messages.map(r=>n("div",{class:"msg"+(r.team?" team":"")},n("b",{},de(r.team?"HTMLCOIN team":"Visitor")),n("span",{class:"m"},wc(r.at)),n("p",{class:"txt"},pn(r.body)))));var xr=null;try{let n=new URL(location.href),e=n.searchParams.get("link");e&&(sessionStorage.setItem("hcLink",e),n.searchParams.delete("link"),history.replaceState(null,"",n)),xr=e||sessionStorage.getItem("hcLink")}catch{}var Nu=()=>{xr=null;try{sessionStorage.removeItem("hcLink")}catch{}},ma="htmlcoinWallet1",Lu=document.getElementById("main"),b=(n,e,...r)=>{let t=document.createElement(n);for(let[o,c]of Object.entries(e||{}))o.startsWith("on")?t.addEventListener(o.slice(2),c):o==="class"?t.className=c:c===!0?t.setAttribute(o,""):c!==!1&&c!=null&&t.setAttribute(o,c);return t.append(...r.flat(9).filter(o=>o!=null&&o!==!1).map(o=>typeof o=="string"?de(o):o)),t},ze=n=>document.createTextNode(n),Te=(...n)=>Lu.replaceChildren(...n.flat(9).filter(Boolean)),pa=n=>Number(n).toLocaleString("en-US"),ga=n=>new Date(n*1e3).toLocaleDateString(Ye()==="en"?"en-GB":Ye(),{calendar:"gregory",day:"numeric",month:"long",year:"numeric"}),Ec=()=>{try{let n=JSON.parse(localStorage.getItem(ma));return n&&n.address&&n.box?n:null}catch{return null}},gn=async n=>{let e=await fetch(n),r=await e.json();if(!e.ok)throw new Error(r.error||"Something went wrong");return r},mn=null,fa="home",vt=null,st=async(n,e,r)=>{e.textContent="",n.disabled=!0;try{await r()}catch(t){e.textContent=un(t.message)}n.disabled=!1},lt=()=>b("p",{class:"err",role:"alert"}),kc={syncing:["Copying the chain","SYNCING"],paused:["Chain is paused","PAUSED"],live:["Chain is running","LIVE"],offline:["Node is offline","OFFLINE"]};function Tc(){let n=mn;if(!n)return b("div",{class:"c"},"Loading…");let[e,r]=kc[n.state]||kc.offline,t=n.height?Math.min(100,n.height/n.target*100):0,o=b("i");return o.style.width=t+"%",b("div",{class:"c"},b("span",{class:"tag"+(n.state==="live"?" live":"")},r),b("b",{class:"t"},e),n.height?[b("div",{class:"big"},pa(n.height)),b("div",{class:"m"},de("of {0} blocks",pa(n.target))),b("div",{class:"bar",role:"img","aria-label":t.toFixed(1)+" percent copied"},o),b("div",{class:"m"},de("{0}% copied. Latest block here: {1}. Connected nodes: {2}.",t.toFixed(1),ga(n.tipTime),n.peers))]:b("p",{class:"m"},"We cannot reach the node right now."),n.state==="paused"&&b("p",{class:"m"},"No new blocks are arriving, so payments cannot be confirmed yet."))}function Mu(){let n=b("input",{id:"look",autocomplete:"off",spellcheck:"false",placeholder:"H…"}),e=lt(),r=b("div"),t=b("button",{},"Check balance");t.onclick=()=>st(t,e,async()=>{r.replaceChildren();let o=n.value.trim();if(!oa(o))throw new Error("This is not an HTMLCOIN address.");r.replaceChildren(await Bc(o))}),Te(b("h2",{},"Network"),b("div",{id:"net"},Tc()),b("h2",{},"Start here"),b("div",{class:"grid"},ha("#wallet","Wallet",Ec()?"Open your wallet and see your assets.":"Create a wallet, or open your old one with its 12 words.","TEST","new"),ha("#tokens","HRC20 tokens","SVM, CDEX","HRC20","new"),ha("#spin","Lucky Spin","Try the wheel for free. No coins are used.","DEMO","new")),b("h2",{},"Check any address"),b("div",{class:"c"},b("label",{for:"look"},"HTMLCOIN address"),n,b("div",{class:"row"},t),e,r))}var ha=(n,e,r,t,o)=>b("a",{class:"c",href:n},b("span",{class:"tag "+o},t),b("b",{class:"t"},e),b("div",{class:"m"},r)),kr=n=>n.state==="syncing"?de("Not final. Our node has copied blocks up to {0}, so newer coins are not counted yet.",n.tipTime?ga(n.tipTime):"…"):n.state==="paused"?de("Balance on {0}, the latest block we have.",ga(n.tipTime)):n.state==="offline"?"The node is offline, so this may be old.":"";async function Bc(n){let e=await gn("/api/address/"+n),r=oa(n),t=b("div");return r.kind==="key"&&gn("/api/tokens/"+r.hash).then(o=>t.replaceChildren(..._u(o))).catch(()=>t.replaceChildren(b("p",{class:"m"},"Token balances could not be loaded."))),b("div",{},b("div",{class:"big"},zt(e.balance,8)+" HTML"),e.immature!=="0"&&b("div",{class:"m"},de("Still maturing from staking or mining: {0} HTML",zt(e.immature,8))),kr(e)&&b("p",{class:"m"},kr(e)),t)}function ct(){vt=null;let n=Ec();if(!window.isSecureContext||!crypto.subtle)return Te(b("div",{class:"c warn"},b("b",{},"Open this page with https"),b("p",{},"The wallet needs a secure connection before it can create keys.")));if(n)return Ac(n);Te(b("h2",{},"Your HTMLCOIN wallet"),b("div",{class:"c"},b("p",{},"The wallet is made on this device. Your phrase and keys are never sent to us."),b("div",{class:"row"},b("button",{onclick:Cc},"Create new wallet"),b("button",{class:"b",onclick:()=>vr()},"I already have a wallet"))),b("div",{class:"c warn"},b("b",{},"Test version"),b("p",{},"You can receive and view coins. Sending opens after the chain is running again. Do not move large amounts here yet.")))}function Cc(){vt=Fs();let n=vt.split(" ");Te(b("h2",{},"Write down these 12 words"),b("div",{class:"c"},b("p",{},"Write them on paper, in this order. Anyone with these words can take your coins. If you lose them, nobody can bring the wallet back."),b("ol",{class:"words"},n.map((e,r)=>b("li",{},b("span",{},String(r+1)),ze(e)))),b("div",{class:"row"},b("button",{onclick:Ru},"I wrote them down"),b("button",{class:"b",onclick:ct},"Cancel"))))}function Ru(){let n=vt.split(" "),e=crypto.getRandomValues(new Uint32Array(12)),r=[...n.keys()].sort((i,a)=>e[i]-e[a]).slice(0,3).sort((i,a)=>i-a),t=lt(),o=r.map(i=>b("input",{id:"w"+i,autocomplete:"off",autocapitalize:"none",spellcheck:"false"})),c=()=>{if(r.every((i,a)=>ra(o[a].value)===n[i])){let i=vt;ba({type:"words",words:i,pass:"",index:0},aa(i).address)}else t.textContent=de("One of the words does not match your paper. Check and try again.")};Te(b("h2",{},"Check your words"),b("div",{class:"c"},r.map((i,a)=>[b("label",{for:"w"+i},de("Word number {0}",i+1)),o[a]]),t,b("div",{class:"row"},b("button",{onclick:c},"Continue"),b("button",{class:"b",onclick:Cc},"Start again"))))}function ba(n,e){let r=b("input",{id:"p1",type:"password",autocomplete:"new-password"}),t=b("input",{id:"p2",type:"password",autocomplete:"new-password"}),o=lt(),c=b("button",{},"Save wallet");c.onclick=()=>st(c,o,async()=>{if(r.value.length<10)throw new Error("Use at least 10 characters.");if(r.value!==t.value)throw new Error("The two passwords are different.");let i={address:e,box:await Ys(n,r.value)};localStorage.setItem(ma,JSON.stringify(i)),vt=null,Ac(i)}),Te(b("h2",{},"Lock this device"),b("div",{class:"c"},b("p",{},"This password protects the wallet on this device only. Your 12 words or private key can still open the wallet anywhere."),b("label",{for:"p1"},"New password"),r,b("label",{for:"p2"},"Same password again"),t,o,b("div",{class:"row"},c,b("button",{class:"b",onclick:ct},"Cancel"))))}function vr(n){let e=lt(),r=b("button",{},"Continue");if(n){let c=b("input",{id:"k",type:"password",autocomplete:"off"});return r.onclick=()=>st(r,e,async()=>{let i;try{i=yr(c.value)}catch{throw new Error("This is not an HTMLCOIN private key.")}ba({type:"wif",wif:c.value.trim()},i.address)}),Te(b("h2",{},"Open with a private key"),b("div",{class:"c"},b("label",{for:"k"},"Private key (WIF)"),c,e,b("div",{class:"row"},r,b("button",{class:"b",onclick:()=>vr()},"Use 12 words"))))}let t=b("textarea",{id:"ph",autocomplete:"off",autocapitalize:"none",spellcheck:"false"}),o=b("input",{id:"op",type:"password",autocomplete:"off"});r.onclick=()=>st(r,e,async()=>{let c=ra(t.value);if(!br(c))throw new Error("These words are not a valid phrase. Check the spelling and the order.");await new Promise(i=>setTimeout(i,20)),Su(c,o.value)}),Te(b("h2",{},"Open your old wallet"),b("div",{class:"c"},b("label",{for:"ph"},"Your 12 words"),t,b("label",{for:"op"},"Old web wallet password"),o,b("p",{class:"m"},"Leave this empty if your words came from the mobile wallet or from this site. The old HTMLCOIN web wallet mixed its password into the phrase, so without it a different, empty wallet opens."),e,b("div",{class:"row"},r,b("button",{class:"b",onclick:()=>vr(!0)},"Use a private key"),b("button",{class:"b",onclick:ct},"Cancel"))))}function Su(n,e){let r=b("div");for(let t=0;t<10;t++){let{address:o}=aa(n,e,t),c=b("b",{},"…");r.append(b("button",{class:"b pick",onclick:()=>ba({type:"words",words:n,pass:e,index:t},o)},b("span",{},o),c)),gn("/api/address/"+o).then(i=>{c.textContent=zt(i.balance,8)}).catch(()=>{c.textContent="?"})}Te(b("h2",{},"Choose your address"),b("div",{class:"c"},b("p",{},"The web wallet used the first address. The mobile wallet could use any of these ten."),mn&&mn.state==="syncing"&&b("p",{class:"m"},"Balances are not final until the chain copy is finished."),r,b("div",{class:"row"},b("button",{class:"b",onclick:()=>vr()},"Back"))))}function _u(n){let e=o=>b("div",{class:"tok"},b("span",{},ze(o.name)),b("b",{},ze(zt(o.balance,o.decimals)+" "+o.symbol))),r=n.tokens.filter(o=>o.balance!=="0"),t=r.filter(o=>!o.listed);return[b("h3",{},"HRC20 tokens"),r.length?r.filter(o=>o.listed).map(e):b("p",{class:"m"},"No HRC20 tokens were found at this address."),t.length>0&&[b("p",{class:"m"},"Other tokens, not checked by the team"),t.map(e)],!n.complete&&b("p",{class:"m"},"The token search is still running, so some tokens may be missing.")].flat(9).filter(Boolean)}function ju(n){if(!xr)return null;let e=lt(),r=b("button",{},"Connect to the bot"),t=b("div",{class:"c warn"},b("p",{class:"addr"},ze(n.address)),r,e);return r.onclick=()=>st(r,e,async()=>{let o=await fetch("/api/link",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code:xr,address:n.address})});if(!o.ok)throw new Error((await o.json()).error);Nu(),t.replaceChildren(b("b",{},"Connected. You can go back to the chat.")),wa()&&setTimeout(()=>dt("web_app_close"),1200)}),t}function Du(n){let e=Xs(0,"M");e.addData(n),e.make();let r=e.getModuleCount(),t=8,o=4,c=b("canvas",{class:"qr",role:"img","aria-label":"QR code of your address"});c.width=c.height=(r+o*2)*t;let i=c.getContext("2d");i.fillStyle="#fff",i.fillRect(0,0,c.width,c.height),i.fillStyle="#000";for(let a=0;a<r;a++)for(let l=0;l<r;l++)e.isDark(a,l)&&i.fillRect((l+o)*t,(a+o)*t,t,t);return c}function Ac(n){let e=b("div",{},"Loading balance…"),r=lt(),t=b("button",{class:"b"},"Refresh"),o=()=>st(t,r,async()=>e.replaceChildren(await Bc(n.address)));t.onclick=o;let c=b("button",{onclick:async()=>{try{await navigator.clipboard.writeText(n.address),c.textContent=de("Copied")}catch{c.textContent=de("Select and copy it by hand")}setTimeout(()=>{c.textContent=de("Copy address")},1800)}},"Copy address");Te(ju(n),b("h2",{},"Your assets"),b("div",{class:"c"},e,r,b("div",{class:"row"},t,b("button",{disabled:!0},"Send"))),b("p",{class:"m"},"Sending opens after the chain is running again."),b("h2",{},"Receive"),b("div",{class:"c"},Du(n.address),b("div",{class:"addr"},n.address),c),b("h2",{},"Backup and safety"),b("div",{class:"c"},b("div",{class:"row"},b("button",{class:"b",onclick:()=>zu(n)},"Show my backup"),b("button",{class:"b",onclick:()=>Uu(n)},"Remove from this device")))),o()}function Oc(n,e,r,t,o){let c=b("input",{id:"pw",type:"password",autocomplete:"current-password"}),i=lt(),a=b("button",{},r);a.onclick=()=>st(a,i,()=>t(c.value)),Te(b("h2",{},n),b("div",{class:"c warn"},b("p",{},e),o,b("label",{for:"pw"},"Password"),c,i,b("div",{class:"row"},a,b("button",{class:"b",onclick:ct},"Back"))))}var zu=n=>Oc("Show my backup","Make sure nobody can see your screen. Never type these words on another website or send them to anyone.","Show",async e=>{let r=await ia(n.box,e),t=setTimeout(()=>{document.getElementById("bk")&&ct()},6e4);Te(b("h2",{},"Your backup"),b("div",{class:"c",id:"bk"},r.type==="wif"?b("div",{class:"addr"},r.wif):b("ol",{class:"words"},r.words.split(" ").map((o,c)=>b("li",{},b("span",{},String(c+1)),ze(o)))),r.pass&&b("p",{},"You also need the old web wallet password that you typed when you opened this wallet."),r.index>0&&b("p",{},de("Address number {0} in the list.",r.index+1)),b("p",{class:"m"},"This closes by itself after one minute."),b("div",{class:"row"},b("button",{onclick:()=>{clearTimeout(t),ct()}},"Hide"))))}),Uu=n=>{let e=b("input",{type:"checkbox",id:"ck"});Oc("Remove from this device","The wallet is deleted from this browser. You can open it again only with your 12 words or private key.","Remove",async r=>{if(!e.checked)throw new Error("Please confirm that you have your backup.");await ia(n.box,r),localStorage.removeItem(ma),ct()},b("label",{class:"ck",for:"ck"},e,"I have my backup on paper"))};function Pu(){let e=b("canvas",{width:680,height:680,role:"img","aria-label":"Wheel with ten demo players"}),r=e.getContext("2d"),t=340,o=["#ffd034","#3d4fae","#cfe9f5","#7b3f9e","#0793b8"],c=["#231a00","#fff","#1c2350","#fff","#fff"];for(let d=0;d<10;d++){let u=d*2*Math.PI/10-Math.PI/2,h=u+2*Math.PI/10;r.beginPath(),r.moveTo(t,t),r.arc(t,t,t-8,u,h),r.fillStyle=o[d%5],r.fill(),r.strokeStyle="#fff",r.lineWidth=5,r.stroke(),r.save(),r.translate(t,t),r.rotate((u+h)/2),r.fillStyle=c[d%5],r.font="700 32px system-ui,sans-serif",r.textAlign="right",r.textBaseline="middle",r.fillText(d?String(d+1):de("You"),t-36,0),r.restore()}r.beginPath(),r.arc(t,t,46,0,7),r.fillStyle="#fff",r.fill();let i=0,a=b("p",{role:"status"},"Ten demo players, one winner."),l=b("button",{},"Spin for free");l.onclick=()=>{l.disabled=!0,a.textContent=de("Spinning…");let d=new Uint32Array(1);do crypto.getRandomValues(d);while(d[0]>=4294967290);let u=d[0]%10,h=360-(u+.5)*36;i+=360*5+(h-i%360+360)%360,e.style.transform="rotate("+i+"deg)",setTimeout(()=>{a.textContent=u?de("Player {0} wins this demo round.",u+1):de("You win this demo round!"),l.disabled=!1},matchMedia("(prefers-reduced-motion:reduce)").matches?50:4600)},Te(b("h2",{},"Lucky Spin demo"),b("div",{class:"c"},b("div",{class:"wheel"},e),a,l),b("p",{class:"m"},"This is only a demo. No coins are paid or won. Rounds with HTMLCOIN are not open."))}var Er=xc({h:b,show:Te,errBox:lt,busy:st});async function Fu(){let n=b("div",{},b("p",{},"Loading…"));Te(b("h2",{},"HRC20 tokens"),n);try{let e=await gn("/api/hrc20"),r=t=>t===null?"…":typeof t=="number"?pa(t):t;n.replaceChildren(...e.tokens.map(t=>b("article",{class:"c token"},b("div",{class:"thead"},b("span",{class:"coin"},ze(t.symbol.slice(0,1))),b("div",{},b("b",{class:"t"},ze(t.name)),b("div",{class:"m"},ze(t.symbol))),b("div",{class:"price"},"No market price")),t.supply===null?b("p",{class:"m"},"Our node has not reached this token yet."):b("dl",{},[["Total supply",zt(t.supply,t.decimals)+" "+t.symbol],["Holders",r(t.holders)],["Transfers",r(t.transfers)]].map(([o,c])=>b("div",{},b("dt",{},o),b("dd",{},ze(c))))),b("div",{class:"m"},"Contract"),b("div",{class:"addr"},ze(t.contract)))),b("p",{class:"m"},"We have no trading price for this token, so no market value is shown."),kr(e)&&b("p",{class:"m"},kr(e))||"")}catch(e){n.replaceChildren(b("p",{class:"err",role:"alert"},un(e.message)))}}var vc={home:Mu,wallet:ct,tokens:Fu,spin:Pu,news:Er.news,support:Er.support};function ya(){fa=vc[location.hash.slice(1)]?location.hash.slice(1):"home";for(let n of document.querySelectorAll("#nav a")){let e=n.hash.slice(1)===fa;n.classList.toggle("on",e),e?n.setAttribute("aria-current","page"):n.removeAttribute("aria-current")}vc[fa](),scrollTo(0,0)}async function Ic(){try{mn=await gn("/api/status")}catch{mn={state:"offline"}}let n=document.getElementById("net");n&&n.replaceChildren(Tc())}var kt=document.getElementById("lang");for(let[n,e]of Object.entries(sa))kt.add(new Option(e,n));function Hc(){for(let n of document.querySelectorAll("[data-t]"))n.textContent=de(n.dataset.t);kt.value=Ye()}kt.onchange=()=>{if(vt||[...document.querySelectorAll("#main input:not([type=checkbox]),#main textarea")].some(n=>n.value)){kt.value=Ye(),kt.classList.add("no"),setTimeout(()=>kt.classList.remove("no"),600);return}la(kt.value);try{localStorage.setItem("hcLang",Ye())}catch{}Hc(),ya()};yc();Hc();addEventListener("hashchange",ya);ya();Ic();setInterval(Ic,2e4);Er.poll();setInterval(Er.poll,6e4);})();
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
