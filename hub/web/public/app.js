(()=>{var Yc=Object.defineProperty;var Gc=(t,e,r)=>e in t?Yc(t,e,{enumerable:!0,configurable:!0,writable:!0,value:r}):t[e]=r;var N=(t,e,r)=>Gc(t,typeof e!="symbol"?e+"":e,r);try{let t=new URL(location.href),e=t.searchParams.get("lang");e&&(/^[a-z]{2}$/.test(e)&&localStorage.setItem("hcLang",e),t.searchParams.delete("lang"),history.replaceState(null,"",t))}catch{}var Cn=!1;try{Cn=sessionStorage.getItem("tg")==="1"}catch{}if(/tgWebApp/.test(location.hash)){Cn=!0;try{sessionStorage.setItem("tg","1")}catch{}let t=location.hash.replace(/^#?/,"").split(/[?&]?tgWebApp/)[0];history.replaceState(null,"",location.pathname+location.search+(t?"#"+t:""))}var Oo=()=>Cn,pt=(t,e={})=>{let r=JSON.stringify(e);window.TelegramWebviewProxy?window.TelegramWebviewProxy.postEvent(t,r):window.external&&"notify"in window.external?window.external.notify(JSON.stringify({eventType:t,eventData:e})):parent!==window&&parent.postMessage(JSON.stringify({eventType:t,eventData:e}),"https://web.telegram.org")};if(Cn){pt("web_app_ready"),pt("web_app_expand"),pt("web_app_setup_swipe_behavior",{allow_vertical_swipe:!1}),pt("web_app_set_header_color",{color:"#0793b8"});let t=()=>location.pathname==="/"&&!location.hash,e=()=>pt("web_app_setup_back_button",{is_visible:!t()});e(),addEventListener("hashchange",e);let r=n=>{n==="back_button_pressed"&&(history.length>1?history.back():location.href="/")};window.Telegram={WebView:{receiveEvent:r}},window.TelegramGameProxy={receiveEvent:r},window.TelegramGameProxy_receiveEvent=r,addEventListener("message",n=>{if(n.origin==="https://web.telegram.org")try{r(JSON.parse(n.data).eventType)}catch{}})}function Io(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in t&&t.BYTES_PER_ELEMENT===1}var It=t=>t?`"${t}" `:"",Rr=(t,e)=>Object.prototype.hasOwnProperty.call(t,e);function Ce(t,e=""){if(typeof t!="number")throw new TypeError(It(e)+"expected number, got "+typeof t);if(!Number.isSafeInteger(t)||t<0)throw new RangeError(It(e)+"expected integer >= 0, got "+t);return t}function Nt(t,e="outputLen"){if(Ce(t,e),t>=2**29)throw new RangeError(It(e)+"expected fewer than 2^29 bytes");return t}function Ho(t,e=""){if(typeof t!="boolean")throw new TypeError(It(e)+"expected boolean, got type="+typeof t);return t}function Je(t,e,r=""){if(Io(t)&&(e===void 0||t.length===e))return t;e!==void 0&&Ce(e,"length");let n=Io(t),a=e!==void 0?` of length ${e}`:"",c=n?`length=${t.length}`:`type=${typeof t}`,i=It(r)+"expected Uint8Array"+a+", got "+c;throw n?new RangeError(i):new TypeError(i)}function Bn(t){if(typeof t!="function"||typeof t.create!="function")throw new TypeError("expected hash wrapped by utils.createHasher");if(Object.prototype.hasOwnProperty.call(t,"tupleMode")&&t.tupleMode)throw new TypeError("expected a byte-stream hash");if(Ce(t.outputLen),Ce(t.blockLen),t.outputLen<1||t.blockLen<1)throw new Error("hash blockLen / outputLen must be >= 1")}var $c=(t,e)=>{if(t===null||typeof t!="object"||Array.isArray(t)||Object.prototype.toString.call(t)!=="[object Object]")throw new TypeError(It(e==="object"?"":e)+"expected object, got type="+typeof t)},No=(t,e)=>{if($c(t,e),ArrayBuffer.isView(t))throw new TypeError(`"${e}" expected object, got ArrayBuffer view`);if(Rr(t,"__proto__"))throw new TypeError(`"${e}.__proto__" is not allowed`)};function gt(t,e=!0){if(e!==!0&&e!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof e);if(t.destroyed)throw new Error("hash was destroyed");if(e&&t.finished)throw new Error("digest() was already called")}function An(t,e){Je(t,void 0,"output");let r=e.outputLen;if(!(t.length>=r))throw new RangeError('"output" expected length >= '+r)}function Ne(...t){for(let e=0;e<t.length;e++)t[e].fill(0)}function Zt(t){return new DataView(t.buffer,t.byteOffset,t.byteLength)}function Zc(t){if(typeof t!="string")throw new TypeError("string expected");let e=new TextEncoder().encode(t);try{return new Uint8Array(e)}finally{Ne(e)}}function _r(t,e=""){return typeof t=="string"?Zc(t):Je(t,void 0,e)}function Lo(t,e,r="opts",n=[]){No(t,"defaults"),e!==void 0&&No(e,r);let a=Object.assign(Object.create(null),t,e);if(e===void 0)return a;let c=Object.getPrototypeOf(e);if((c===Object.prototype||c===null)&&Object.getOwnPropertyNames(e).length===Object.keys(e).length)return a;for(let i of n.concat(Object.keys(t)))if(Rr(e,i))Object.prototype.propertyIsEnumerable.call(e,i)||(a[i]=e[i]);else if(i in e){for(let o=c;o!==null;o=Object.getPrototypeOf(o))if(Rr(o,i)){if(o===Object.prototype)break;throw new TypeError(`"${i}" option must be an own property`)}}return a}function Mo(t,e){try{return Nt(t.outputLen),t.update(e).digest()}catch(r){throw t.destroy(),r}}function So(t){let e;try{return e=new Uint8Array(Nt(t.outputLen)),t.digestInto(e),e}catch(r){throw e&&Ne(e),t.destroy(),r}}function jr(t,e,r,n=!1){let a=Uint8Array.prototype,c=Object.getPrototypeOf,i=ArrayBuffer.isView,o=Object.prototype.hasOwnProperty,l=Object.getOwnPropertyDescriptor(c(a),Symbol.toStringTag).get;return Object.freeze(Object.assign((u,h)=>n&&h!==void 0||!i(u)||c(u)!==a||l.call(u)!=="Uint8Array"||o.call(u,"length")||o.call(u,"buffer")||o.call(u,"byteOffset")||o.call(u,"byteLength")||u.length>e?t(u,h):r(u,u.length),t))}function Xc(t,e,r){let n=e(void 0);return t.outputLen=n.outputLen,t.blockLen=n.blockLen,t.canXOF=n.canXOF,t.create=a=>e(a),r&&Object.assign(t,r),Object.freeze(t)}function Dr(t,e){return Xc((n,a)=>{let c=t(a);try{return c.update(n).digest()}catch(i){throw c.destroy(),i}},t,e)}function Ro(t=32){Ce(t,"bytesLength");let e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");if(t>65536)throw new RangeError(`"bytesLength" expected <= 65536, got ${t}`);return e.getRandomValues(new Uint8Array(t))}var zr=t=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,t])});var On=class{constructor(e,r){N(this,"oHash");N(this,"iHash");N(this,"blockLen");N(this,"outputLen");N(this,"canXOF",!1);N(this,"finished",!1);N(this,"destroyed",!1);if(Bn(e),Je(r,void 0,"key"),this.iHash=e.create(),typeof this.iHash.update!="function")throw new Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let n=this.blockLen,a=new Uint8Array(n),c,i;try{if(r.length>n){let o=e.create();try{c=new Uint8Array(Nt(o.outputLen)),o.update(r).digestInto(c)}finally{o.destroy()}}a.set(c??r);for(let o=0;o<a.length;o++)a[o]^=54;this.iHash.update(a),this.oHash=i=e.create();for(let o=0;o<a.length;o++)a[o]^=106;i.update(a)}catch(o){throw this.iHash.destroy(),i?.destroy(),o}finally{Ne(a),c&&Ne(c)}}update(e){return gt(this),this.iHash.update(e),this}digestInto(e){gt(this),An(e,this),this.finished=!0;let r=e.subarray(0,this.outputLen);this.iHash.digestInto(r),this.oHash.update(r),this.oHash.digestInto(r),this.destroy()}digest(){return gt(this),So(this)}_cloneInto(e){let r=e;e||(e=Object.create(Object.getPrototypeOf(this),{}));let{oHash:n,iHash:a,finished:c,destroyed:i,blockLen:o,outputLen:l,canXOF:d}=this;return e=e,e.finished=c,e.destroyed=i,e.blockLen=o,e.outputLen=l,e.canXOF=d,e.oHash=n._cloneInto(r?.oHash),e.iHash=a._cloneInto(r?.iHash),e}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},_o=(()=>{let t=((e,r,n)=>Mo(new On(e,r),n));return t.create=(e,r)=>new On(e,r),t})();function Jc(t,e,r,n){Bn(t);let a=Lo({dkLen:32,asyncTick:10},n,"opts",["c"]),{c,dkLen:i,asyncTick:o}=a;if(Ce(c,"c"),Ce(i,"dkLen"),Ce(o,"asyncTick"),c<1)throw new Error('"c" (iterations) must be >= 1');if(i<1)throw new RangeError('"dkLen" must be >= 1');if(i>(2**32-1)*t.outputLen)throw new RangeError("derived key too long");Nt(i,"dkLen");let l=_r(e,"password");try{let d=_r(r,"salt");try{let u=new Uint8Array(i),{iHash:h,oHash:s,outputLen:f}=_o.create(t,l),C=new Uint8Array(f),k=Qc(h,s,d,C);return{c,dkLen:i,asyncTick:o,DK:u,outputLen:f,eng:k}}finally{typeof r=="string"&&Ne(d)}}finally{typeof e=="string"&&Ne(l)}}function Qc(t,e,r,n){let a=new Uint8Array(4),c=Zt(a),i=t._cloneInto().update(r),o=e._cloneInto(),l=t._cloneInto,d=e._cloneInto;return{u1:(u,h)=>{c.setInt32(0,u,!1),i._cloneInto(o).update(a).digestInto(n),e._cloneInto(o).update(n).digestInto(n),h.set(n.subarray(0,h.length))},rounds:(u,h)=>{for(let s=1;s<u;s++){l.call(t,o).update(n).digestInto(n),d.call(e,o).update(n).digestInto(n);for(let f=0;f<h.length;f++)h[f]^=n[f]}},output:u=>(t.destroy(),e.destroy(),i.destroy(),o.destroy(),Ne(n),u)}}function jo(t,e,r,n){let{c:a,dkLen:c,DK:i,outputLen:o,eng:l}=Jc(t,e,r,n);for(let d=1,u=0;u<c;d++,u+=o){let h=i.subarray(u,u+o);l.u1(d,h),l.rounds(a,h)}return l.output(i)}var Wc=t=>t/2**32|0,el=t=>t>>>0;function Do(t,e,r,n){let a=Wc(r),c=el(r);t.setUint32(e,n?c:a,n),t.setUint32(e+4,n?a:c,n)}var Xt=class{constructor(e,r,n,a){N(this,"blockLen");N(this,"outputLen");N(this,"canXOF",!1);N(this,"padOffset");N(this,"isLE");N(this,"buffer");N(this,"view");N(this,"finished",!1);N(this,"length",0);N(this,"pos",0);N(this,"destroyed",!1);Ce(e,"blockLen"),Ce(r,"outputLen"),Ce(n,"padOffset"),Ho(a,"isLE"),this.blockLen=e,this.outputLen=r,this.padOffset=n,this.isLE=a,this.buffer=new Uint8Array(e),this.view=Zt(this.buffer)}update(e){gt(this),Je(e);let{view:r,buffer:n,blockLen:a}=this,c=e.length,i=!1;for(let o=0;o<c;){let l=Math.min(a-this.pos,c-o);if(l===a){if(c-o<2*a&&e.byteLength-o>=a){n.set(c===a?e:e.subarray(o,o+a)),this.process(r,0),n.fill(0),o+=a,i=!0;continue}let d=Zt(e);for(;a<=c-o;o+=a)this.process(d,o);i=!0;continue}n.set(o===0&&l===c?e:e.subarray(o,o+l),this.pos),this.pos+=l,o+=l,this.pos===a&&(this.process(r,0),this.pos=0,i=!0)}return this.length+=e.length,i&&this.roundClean(),this}digestInto(e){gt(this),An(e,this),this.finished=!0;let{buffer:r,view:n,blockLen:a,isLE:c}=this,{pos:i}=this;r[i++]=128,r.fill(0,i),this.padOffset>a-i&&(this.process(n,0),r.fill(0)),Do(n,a-8,this.length*8,c),this.process(n,0),this.roundClean();let o=this.outputLen,l=o/4,d=this.get();if(o%4||l>d.length)throw new Error("invalid outputLen");for(let u=0,h=0;u<l;u++,h+=4){let s=d[u];c?(e[h]=s,e[h+1]=s>>>8,e[h+2]=s>>>16,e[h+3]=s>>>24):(e[h]=s>>>24,e[h+1]=s>>>16,e[h+2]=s>>>8,e[h+3]=s)}}digest(){let{buffer:e,outputLen:r}=this;this.digestInto(e);let n=e.slice(0,r);return this.destroy(),n}_cloneIntoMeta(e){let{buffer:r,length:n,finished:a,destroyed:c,pos:i}=this;return e.destroyed=c,e.finished=a,e.length=n,e.pos=i,i&&e.buffer.set(r),e}clone(){return this._cloneInto()}};function Pr(t,e,r){let n=0;for(let a=2,c=0;c<t.length;a++){let i=2;for(;a%i;)i++;if(i===a){let o=e(a)%1*4294967296|0;t[c++]=o,n=(n<<5)-n+o|0}}if(n!==r)throw new Error("invalid SHA2 constants");return t}var Fr=Pr(new Uint32Array(8),Math.sqrt,-1516613119);var Kr=Uint32Array.from([1779033703,4089235720,3144134277,2227873595,1013904242,4271175723,2773480762,1595750129,1359893119,2917565137,2600822924,725511199,528734635,4215389547,1541459225,327033209]);var zo=Pr(new Int32Array(64),Math.cbrt,-366505483),In=new Int32Array(new ArrayBuffer(64)),Ur=!1;function Ko(t,e,r){t[e]=r>>>24,t[e+1]=r>>>16,t[e+2]=r>>>8,t[e+3]=r}var tl=new Int32Array(8);function Uo(t,e){let r=t[0],n=t[1],a=t[2],c=t[3],i=t[4],o=t[5],l=t[6],d=t[7],u=0,h=0;for(let s=0;s<64;s+=2){let f=s&15,C=e[f];if(s>=16){let H=e[f+1&15],j=e[f+14&15];C=(C+((H>>>7|H<<25)^(H>>>18|H<<14)^H>>>3)|0)+(e[f+9&15]+((j>>>17|j<<15)^(j>>>19|j<<13)^j>>>10)|0)|0,e[f]=C}u=((d+zo[s]|0)+C|0)+(l^i&(o^l))|0,u=u+((i>>>6|i<<26)^(i>>>11|i<<21)^(i>>>25|i<<7))|0,h=((r>>>2|r<<30)^(r>>>13|r<<19)^(r>>>22|r<<10))+(r&n^a&(r^n))|0,d=l,l=o,o=i,i=c+u|0,c=a,a=n,n=r,r=u+h|0;let k=s+1&15,T=e[k];if(s>=16){let H=e[k+1&15],j=e[k+14&15];T=(T+((H>>>7|H<<25)^(H>>>18|H<<14)^H>>>3)|0)+(e[k+9&15]+((j>>>17|j<<15)^(j>>>19|j<<13)^j>>>10)|0)|0,e[k]=T}u=((d+zo[s+1]|0)+T|0)+(l^i&(o^l))|0,u=u+((i>>>6|i<<26)^(i>>>11|i<<21)^(i>>>25|i<<7))|0,h=((r>>>2|r<<30)^(r>>>13|r<<19)^(r>>>22|r<<10))+(r&n^a&(r^n))|0,d=l,l=o,o=i,i=c+u|0,c=a,a=n,n=r,r=u+h|0}t[0]=r+t[0]|0,t[1]=n+t[1]|0,t[2]=a+t[2]|0,t[3]=c+t[3]|0,t[4]=i+t[4]|0,t[5]=o+t[5]|0,t[6]=l+t[6]|0,t[7]=d+t[7]|0}function nl(t,e,r,n,a,c){c.set(r);for(let o=0;;o+=64){let l=Math.min(64,Math.max(0,e-o)),d=0;for(;d+4<=l;d+=4){let f=o+d;a[d>>>2]=t[f]<<24|t[f+1]<<16|t[f+2]<<8|t[f+3]}for(let f=d>>>2;f<16;f++)a[f]=0;let u=0,h=24;for(;d<l;d++,h-=8)u|=t[o+d]<<h;e>=o&&l<64&&(a[d>>>2]=u|128<<h);let s=e-o<56;if(s&&(a[15]=e*8),Uo(c,a),s)break}let i=new Uint8Array(n);for(let o=0;o<n;o+=4)Ko(i,o,c[o>>>2]);return i}function rl(t,e,r,n){let a=!Ur,c=a?In:new Int32Array(16),i=a?tl:new Int32Array(8);a&&(Ur=!0);try{return nl(t,e,r,n,c,i)}finally{for(let o=0;o<16;o++)c[o]=0;for(let o=0;o<8;o++)i[o]=0;a&&(Ur=!1)}}function al(t,e){let r=t.outputLen;return jr(t,119,(n,a)=>rl(n,a,e,r))}var Vr=class extends Xt{constructor(r,n){super(64,r,8,!1);N(this,"S");let a=new Int32Array(8);a.set(n),this.S=a}get(){return this.S}_cloneInto(r){return(r||(r=new this.constructor)).S.set(this.S),this._cloneIntoMeta(r)}process(r,n){for(let a=0;a<16;a++,n+=4)In[a]=r.getInt32(n,!1);Uo(this.S,In)}roundClean(){for(let r=0;r<16;r++)In[r]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let r=0;r<8;r++)this.S[r]=0}},Yr=class extends Vr{constructor(){super(32,Fr)}};var Po=(()=>{let t=new Uint32Array(160),e=BigInt,r=e(2),n=e(3),a=e(2**32);for(let c=2,i=0;i<160;c++){let o=2;for(;c%o;)o++;if(o<c)continue;let l=e(c)<<e(192),d=e(Math.ceil(Math.cbrt(c)*2**40))<<e(24),u;do u=d,d=(r*u+l/(u*u))/n;while(d<u);t[i++]=Number(u/a),t[i++]=Number(u%a)}return t})(),Nn=new Uint32Array(16),Hn=new Uint32Array(16),ol=new Int32Array(16),qr=!1;function qo(t,e,r){let n=t[0]|0,a=t[1]|0,c=t[2]|0,i=t[3]|0,o=t[4]|0,l=t[5]|0,d=t[6]|0,u=t[7]|0,h=t[8]|0,s=t[9]|0,f=t[10]|0,C=t[11]|0,k=t[12]|0,T=t[13]|0,H=t[14]|0,j=t[15]|0;for(let ne=0;ne<80;ne++){let $=ne&15;if(ne>=16){let re=e[$+1&15],Y=r[$+1&15],J=e[$+14&15],X=r[$+14&15],ue=re>>>1^Y<<31^re>>>8^Y<<24^re>>>7,fe=re<<31^Y>>>1^re<<24^Y>>>8^re<<25^Y>>>7,I=J>>>19^X<<13^J<<3^X>>>29^J>>>6,b=J<<13^X>>>19^J>>>29^X<<3^J<<26^X>>>6,g=r[$+9&15]+r[$]+(fe>>>0)+(b>>>0);e[$]=e[$+9&15]+e[$]+ue+I+(g/2**32|0),r[$]=g}let se=h>>>14^s<<18^h>>>18^s<<14^h<<23^s>>>9,B=h<<18^s>>>14^h<<14^s>>>18^h>>>9^s<<23,R=(j>>>0)+Po[2*ne+1]+r[$]+((T^s&(C^T))>>>0)+(B>>>0),x=H+Po[2*ne]+e[$]+(k^h&(f^k))+se,O=n>>>28^a<<4^n<<30^a>>>2^n<<25^a>>>7,S=n<<4^a>>>28^n>>>2^a<<30^n>>>7^a<<25,K=n&c^o&(n^c),G=a&i^l&(a^i);H=k,j=T,k=f,T=C,f=h,C=s;let Q=(u>>>0)+R;h=d+x+(Q/2**32|0)|0,s=Q|0,d=o,u=l,o=c,l=i,c=n,i=a;let W=R+(S>>>0)+(G>>>0);n=x+O+K+(W/2**32|0)|0,a=W|0}let U=(t[1]>>>0)+(a>>>0);t[0]+=n+(U/2**32|0),t[1]=U,U=(t[3]>>>0)+(i>>>0),t[2]+=c+(U/2**32|0),t[3]=U,U=(t[5]>>>0)+(l>>>0),t[4]+=o+(U/2**32|0),t[5]=U,U=(t[7]>>>0)+(u>>>0),t[6]+=d+(U/2**32|0),t[7]=U,U=(t[9]>>>0)+(s>>>0),t[8]+=h+(U/2**32|0),t[9]=U,U=(t[11]>>>0)+(C>>>0),t[10]+=f+(U/2**32|0),t[11]=U,U=(t[13]>>>0)+(T>>>0),t[12]+=k+(U/2**32|0),t[13]=U,U=(t[15]>>>0)+(j>>>0),t[14]+=H+(U/2**32|0),t[15]=U}function Fo(t,e,r){if(r+4<=e)return t[r]<<24|t[r+1]<<16|t[r+2]<<8|t[r+3];let n=0;for(let a=0;a<4&&r+a<=e;a++)n|=(r+a<e?t[r+a]:128)<<24-8*a;return n}function il(t,e,r,n,a,c,i){a.set(r);let o=e<112?128:256;for(let d=0;d<o;d+=128){for(let u=0;u<16;u++)c[u]=Fo(t,e,d+u*8),i[u]=Fo(t,e,d+u*8+4);d+128===o&&(i[15]=e*8),qo(a,c,i)}let l=new Uint8Array(n);for(let d=0;d<n;d+=4)Ko(l,d,a[d>>>2]);return l}function sl(t,e,r,n){let a=!qr,c=a?ol:new Int32Array(16),i=a?Nn:new Uint32Array(16),o=a?Hn:new Uint32Array(16);a&&(qr=!0);try{return il(t,e,r,n,c,i,o)}finally{Ne(c,i,o),a&&(qr=!1)}}function cl(t,e){let r=t.outputLen;return jr(t,239,(n,a)=>sl(n,a,e,r))}var Gr=class extends Xt{constructor(r,n){super(128,r,16,!1);N(this,"S");this.S=new Int32Array(n)}get(){return this.S}_cloneInto(r){return(r||(r=new this.constructor)).S.set(this.S),this._cloneIntoMeta(r)}process(r,n){for(let a=0;a<16;a++,n+=8)Nn[a]=r.getUint32(n),Hn[a]=r.getUint32(n+4);qo(this.S,Nn,Hn)}roundClean(){Ne(Nn,Hn)}destroy(){this.destroyed=!0,Ne(this.buffer,this.S)}},$r=class extends Gr{constructor(){super(64,Kr)}};var Vo=al(Dr(()=>new Yr,zr(1)),Fr);var Yo=cl(Dr(()=>new $r,zr(3)),Kr);var ll=t=>t[0]==="あいこくしん";function Go(t){for(let e=0;e<t.length;e++){let r=t.charCodeAt(e);if(r>=55296&&r<=56319){if(e+1>=t.length)return!1;let n=t.charCodeAt(++e);if(n<56320||n>57343)return!1}else if(r>=56320&&r<=57343)return!1}return!0}function $o(t){if(typeof t!="string")throw new TypeError("invalid mnemonic type: "+typeof t);if(!Go(t))throw new TypeError("expected well-formed Unicode string");return t.normalize("NFKD")}function Zo(t){let e=$o(t),r=e.split(" ");if(![12,15,18,21,24].includes(r.length))throw new Error("Invalid mnemonic");return{nfkd:e,words:r}}function Xo(t){if(Je(t),![16,20,24,28,32].includes(t.length))throw new RangeError("invalid entropy length")}function Jo(t,e=128){if(Ce(e),e%32!==0||e>256)throw new RangeError("Invalid entropy");return hl(Ro(e/8),t)}var Qo=t=>{let e=8-t.length/4;return Vo(t)[0]>>e<<e};function Wo(t){if(!Array.isArray(t)||t.length!==2048||typeof t[0]!="string")throw new TypeError("Wordlist: expected array of 2048 strings");t.forEach(e=>{if(typeof e!="string")throw new TypeError("wordlist: non-string element: "+e);if(!Go(e))throw new TypeError("wordlist: expected well-formed Unicode string")})}function dl(t,e){Wo(e);let r=new Uint8Array(t.length+1);r.set(t),r[t.length]=Qo(t);let n=[],a=0,c=0;for(let i of r)a=a<<8|i,c+=8,c>=11&&(c-=11,n.push(e[a>>>c&2047]),a&=(1<<c)-1);return n}function ul(t,e){Wo(e);let r=t.length/3*4,n=new Uint8Array(r+1),a=0,c=0,i=0;for(let l of t){let d=e.indexOf(l);if(d===-1)throw new Error("Unknown word: "+l);for(a=a<<11|d,c+=11;c>=8;)c-=8,n[i++]=a>>>c&255;a&=(1<<c)-1}c>0&&(n[i]=a<<8-c);let o=n.subarray(0,r);if(n[r]!==Qo(o))throw new Error("Invalid checksum");return Uint8Array.from(o)}function fl(t,e){let{words:r}=Zo(t),n=ul(r,e);return Xo(n),n}function hl(t,e){return Xo(t),dl(t,e).join(ll(e)?"　":" ")}function ei(t,e){try{fl(t,e)}catch{return!1}return!0}var pl=t=>{if(typeof t!="string")throw new TypeError("invalid passphrase type: "+typeof t);return $o("mnemonic"+t)};function ti(t,e=""){return jo(Yo,Zo(t).nfkd,pl(e),{c:2048,dkLen:64})}var Zr=Object.freeze(`abandon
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
`));var gl=t=>t/2**32|0,ml=t=>t>>>0;function ni(t,e,r,n){let a=gl(r),c=ml(r);t.setUint32(e,n?c:a,n),t.setUint32(e+4,n?a:c,n)}function Ln(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in t&&t.BYTES_PER_ELEMENT===1}var Jt=t=>t?`"${t}" `:"";function Be(t,e=""){if(typeof t!="number")throw new TypeError(Jt(e)+"expected number, got "+typeof t);if(!Number.isSafeInteger(t)||t<0)throw new RangeError(Jt(e)+"expected integer >= 0, got "+t);return t}function Mn(t,e="outputLen"){if(Be(t,e),t>=2**29)throw new RangeError(Jt(e)+"expected fewer than 2^29 bytes");return t}function ai(t,e=""){if(typeof t!="boolean")throw new TypeError(Jt(e)+"expected boolean, got type="+typeof t);return t}function xe(t,e,r=""){if(Ln(t)&&(e===void 0||t.length===e))return t;e!==void 0&&Be(e,"length");let n=Ln(t),a=e!==void 0?` of length ${e}`:"",c=n?`length=${t.length}`:`type=${typeof t}`,i=Jt(r)+"expected Uint8Array"+a+", got "+c;throw n?new RangeError(i):new TypeError(i)}function Sn(t){if(typeof t!="function"||typeof t.create!="function")throw new TypeError("expected hash wrapped by utils.createHasher");if(Object.prototype.hasOwnProperty.call(t,"tupleMode")&&t.tupleMode)throw new TypeError("expected a byte-stream hash");if(Be(t.outputLen),Be(t.blockLen),t.outputLen<1||t.blockLen<1)throw new Error("hash blockLen / outputLen must be >= 1")}function mt(t,e=!0){if(e!==!0&&e!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof e);if(t.destroyed)throw new Error("hash was destroyed");if(e&&t.finished)throw new Error("digest() was already called")}function Rn(t,e){xe(t,void 0,"output");let r=e.outputLen;if(!(t.length>=r))throw new RangeError('"output" expected length >= '+r)}function Qe(...t){for(let e=0;e<t.length;e++)t[e].fill(0)}function bt(t){return new DataView(t.buffer,t.byteOffset,t.byteLength)}var oi=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",bl=Array.from({length:256},(t,e)=>e.toString(16).padStart(2,"0"));function _n(t){if(xe(t),oi)return t.toHex();let e=[],r="";for(let n of t)e.push(bl[n]),e.length===4096&&(r+=e.join(""),e.length=0);return r+e.join("")}function ri(t){return t>=48&&t<=57?t-48:t>=65&&t<=70?t-55:t>=97&&t<=102?t-87:void 0}function Xr(t){if(typeof t!="string")throw new TypeError("hex string expected, got "+typeof t);if(oi)try{return Uint8Array.fromHex(t)}catch(a){throw a instanceof SyntaxError?new RangeError(a.message):a}let e=t.length,r=e/2;if(e%2)throw new RangeError("hex string expected, got unpadded hex of length "+e);let n=new Uint8Array(r);for(let a=0,c=0;a<r;a++,c+=2){let i=ri(t.charCodeAt(c)),o=ri(t.charCodeAt(c+1));if(i===void 0||o===void 0){let l=t[c]+t[c+1];throw new RangeError('hex string expected, got non-hex character "'+l+'" at index '+c)}n[a]=i*16+o}return n}function yt(...t){let e=0;for(let n=0;n<t.length;n++){let a=t[n];xe(a),e+=a.length}let r=new Uint8Array(e);for(let n=0,a=0;n<t.length;n++){let c=t[n];r.set(c,a),a+=c.length}return r}function ii(t,e){try{return Mn(t.outputLen),t.update(e).digest()}catch(r){throw t.destroy(),r}}function si(t){let e;try{return e=new Uint8Array(Mn(t.outputLen)),t.digestInto(e),e}catch(r){throw e&&Qe(e),t.destroy(),r}}function Qt(t,e,r,n=!1){let a=Uint8Array.prototype,c=Object.getPrototypeOf,i=ArrayBuffer.isView,o=Object.prototype.hasOwnProperty,l=Object.getOwnPropertyDescriptor(c(a),Symbol.toStringTag).get;return Object.freeze(Object.assign((u,h)=>n&&h!==void 0||!i(u)||c(u)!==a||l.call(u)!=="Uint8Array"||o.call(u,"length")||o.call(u,"buffer")||o.call(u,"byteOffset")||o.call(u,"byteLength")||u.length>e?t(u,h):r(u,u.length),t))}function yl(t,e,r){let n=e(void 0);return t.outputLen=n.outputLen,t.blockLen=n.blockLen,t.canXOF=n.canXOF,t.create=a=>e(a),r&&Object.assign(t,r),Object.freeze(t)}function Wt(t,e){return yl((n,a)=>{let c=t(a);try{return c.update(n).digest()}catch(i){throw c.destroy(),i}},t,e)}function ci(t=32){Be(t,"bytesLength");let e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");if(t>65536)throw new RangeError(`"bytesLength" expected <= 65536, got ${t}`);return e.getRandomValues(new Uint8Array(t))}var Jr=t=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,t])});var wt=class{constructor(e,r,n,a){N(this,"blockLen");N(this,"outputLen");N(this,"canXOF",!1);N(this,"padOffset");N(this,"isLE");N(this,"buffer");N(this,"view");N(this,"finished",!1);N(this,"length",0);N(this,"pos",0);N(this,"destroyed",!1);Be(e,"blockLen"),Be(r,"outputLen"),Be(n,"padOffset"),ai(a,"isLE"),this.blockLen=e,this.outputLen=r,this.padOffset=n,this.isLE=a,this.buffer=new Uint8Array(e),this.view=bt(this.buffer)}update(e){mt(this),xe(e);let{view:r,buffer:n,blockLen:a}=this,c=e.length,i=!1;for(let o=0;o<c;){let l=Math.min(a-this.pos,c-o);if(l===a){if(c-o<2*a&&e.byteLength-o>=a){n.set(c===a?e:e.subarray(o,o+a)),this.process(r,0),n.fill(0),o+=a,i=!0;continue}let d=bt(e);for(;a<=c-o;o+=a)this.process(d,o);i=!0;continue}n.set(o===0&&l===c?e:e.subarray(o,o+l),this.pos),this.pos+=l,o+=l,this.pos===a&&(this.process(r,0),this.pos=0,i=!0)}return this.length+=e.length,i&&this.roundClean(),this}digestInto(e){mt(this),Rn(e,this),this.finished=!0;let{buffer:r,view:n,blockLen:a,isLE:c}=this,{pos:i}=this;r[i++]=128,r.fill(0,i),this.padOffset>a-i&&(this.process(n,0),r.fill(0)),ni(n,a-8,this.length*8,c),this.process(n,0),this.roundClean();let o=this.outputLen,l=o/4,d=this.get();if(o%4||l>d.length)throw new Error("invalid outputLen");for(let u=0,h=0;u<l;u++,h+=4){let s=d[u];c?(e[h]=s,e[h+1]=s>>>8,e[h+2]=s>>>16,e[h+3]=s>>>24):(e[h]=s>>>24,e[h+1]=s>>>16,e[h+2]=s>>>8,e[h+3]=s)}}digest(){let{buffer:e,outputLen:r}=this;this.digestInto(e);let n=e.slice(0,r);return this.destroy(),n}_cloneIntoMeta(e){let{buffer:r,length:n,finished:a,destroyed:c,pos:i}=this;return e.destroyed=c,e.finished=a,e.length=n,e.pos=i,i&&e.buffer.set(r),e}clone(){return this._cloneInto()}};function Qr(t,e,r){let n=0;for(let a=2,c=0;c<t.length;a++){let i=2;for(;a%i;)i++;if(i===a){let o=e(a)%1*4294967296|0;t[c++]=o,n=(n<<5)-n+o|0}}if(n!==r)throw new Error("invalid SHA2 constants");return t}var Wr=Qr(new Uint32Array(8),Math.sqrt,-1516613119);var ea=Uint32Array.from([1779033703,4089235720,3144134277,2227873595,1013904242,4271175723,2773480762,1595750129,1359893119,2917565137,2600822924,725511199,528734635,4215389547,1541459225,327033209]);var li=Qr(new Int32Array(64),Math.cbrt,-366505483),jn=new Int32Array(new ArrayBuffer(64)),ta=!1;function fi(t,e,r){t[e]=r>>>24,t[e+1]=r>>>16,t[e+2]=r>>>8,t[e+3]=r}var wl=new Int32Array(8);function hi(t,e){let r=t[0],n=t[1],a=t[2],c=t[3],i=t[4],o=t[5],l=t[6],d=t[7],u=0,h=0;for(let s=0;s<64;s+=2){let f=s&15,C=e[f];if(s>=16){let H=e[f+1&15],j=e[f+14&15];C=(C+((H>>>7|H<<25)^(H>>>18|H<<14)^H>>>3)|0)+(e[f+9&15]+((j>>>17|j<<15)^(j>>>19|j<<13)^j>>>10)|0)|0,e[f]=C}u=((d+li[s]|0)+C|0)+(l^i&(o^l))|0,u=u+((i>>>6|i<<26)^(i>>>11|i<<21)^(i>>>25|i<<7))|0,h=((r>>>2|r<<30)^(r>>>13|r<<19)^(r>>>22|r<<10))+(r&n^a&(r^n))|0,d=l,l=o,o=i,i=c+u|0,c=a,a=n,n=r,r=u+h|0;let k=s+1&15,T=e[k];if(s>=16){let H=e[k+1&15],j=e[k+14&15];T=(T+((H>>>7|H<<25)^(H>>>18|H<<14)^H>>>3)|0)+(e[k+9&15]+((j>>>17|j<<15)^(j>>>19|j<<13)^j>>>10)|0)|0,e[k]=T}u=((d+li[s+1]|0)+T|0)+(l^i&(o^l))|0,u=u+((i>>>6|i<<26)^(i>>>11|i<<21)^(i>>>25|i<<7))|0,h=((r>>>2|r<<30)^(r>>>13|r<<19)^(r>>>22|r<<10))+(r&n^a&(r^n))|0,d=l,l=o,o=i,i=c+u|0,c=a,a=n,n=r,r=u+h|0}t[0]=r+t[0]|0,t[1]=n+t[1]|0,t[2]=a+t[2]|0,t[3]=c+t[3]|0,t[4]=i+t[4]|0,t[5]=o+t[5]|0,t[6]=l+t[6]|0,t[7]=d+t[7]|0}function kl(t,e,r,n,a,c){c.set(r);for(let o=0;;o+=64){let l=Math.min(64,Math.max(0,e-o)),d=0;for(;d+4<=l;d+=4){let f=o+d;a[d>>>2]=t[f]<<24|t[f+1]<<16|t[f+2]<<8|t[f+3]}for(let f=d>>>2;f<16;f++)a[f]=0;let u=0,h=24;for(;d<l;d++,h-=8)u|=t[o+d]<<h;e>=o&&l<64&&(a[d>>>2]=u|128<<h);let s=e-o<56;if(s&&(a[15]=e*8),hi(c,a),s)break}let i=new Uint8Array(n);for(let o=0;o<n;o+=4)fi(i,o,c[o>>>2]);return i}function xl(t,e,r,n){let a=!ta,c=a?jn:new Int32Array(16),i=a?wl:new Int32Array(8);a&&(ta=!0);try{return kl(t,e,r,n,c,i)}finally{for(let o=0;o<16;o++)c[o]=0;for(let o=0;o<8;o++)i[o]=0;a&&(ta=!1)}}function vl(t,e){let r=t.outputLen;return Qt(t,119,(n,a)=>xl(n,a,e,r))}var ra=class extends wt{constructor(r,n){super(64,r,8,!1);N(this,"S");let a=new Int32Array(8);a.set(n),this.S=a}get(){return this.S}_cloneInto(r){return(r||(r=new this.constructor)).S.set(this.S),this._cloneIntoMeta(r)}process(r,n){for(let a=0;a<16;a++,n+=4)jn[a]=r.getInt32(n,!1);hi(this.S,jn)}roundClean(){for(let r=0;r<16;r++)jn[r]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let r=0;r<8;r++)this.S[r]=0}},aa=class extends ra{constructor(){super(32,Wr)}};var di=(()=>{let t=new Uint32Array(160),e=BigInt,r=e(2),n=e(3),a=e(2**32);for(let c=2,i=0;i<160;c++){let o=2;for(;c%o;)o++;if(o<c)continue;let l=e(c)<<e(192),d=e(Math.ceil(Math.cbrt(c)*2**40))<<e(24),u;do u=d,d=(r*u+l/(u*u))/n;while(d<u);t[i++]=Number(u/a),t[i++]=Number(u%a)}return t})(),Dn=new Uint32Array(16),zn=new Uint32Array(16),El=new Int32Array(16),na=!1;function pi(t,e,r){let n=t[0]|0,a=t[1]|0,c=t[2]|0,i=t[3]|0,o=t[4]|0,l=t[5]|0,d=t[6]|0,u=t[7]|0,h=t[8]|0,s=t[9]|0,f=t[10]|0,C=t[11]|0,k=t[12]|0,T=t[13]|0,H=t[14]|0,j=t[15]|0;for(let ne=0;ne<80;ne++){let $=ne&15;if(ne>=16){let re=e[$+1&15],Y=r[$+1&15],J=e[$+14&15],X=r[$+14&15],ue=re>>>1^Y<<31^re>>>8^Y<<24^re>>>7,fe=re<<31^Y>>>1^re<<24^Y>>>8^re<<25^Y>>>7,I=J>>>19^X<<13^J<<3^X>>>29^J>>>6,b=J<<13^X>>>19^J>>>29^X<<3^J<<26^X>>>6,g=r[$+9&15]+r[$]+(fe>>>0)+(b>>>0);e[$]=e[$+9&15]+e[$]+ue+I+(g/2**32|0),r[$]=g}let se=h>>>14^s<<18^h>>>18^s<<14^h<<23^s>>>9,B=h<<18^s>>>14^h<<14^s>>>18^h>>>9^s<<23,R=(j>>>0)+di[2*ne+1]+r[$]+((T^s&(C^T))>>>0)+(B>>>0),x=H+di[2*ne]+e[$]+(k^h&(f^k))+se,O=n>>>28^a<<4^n<<30^a>>>2^n<<25^a>>>7,S=n<<4^a>>>28^n>>>2^a<<30^n>>>7^a<<25,K=n&c^o&(n^c),G=a&i^l&(a^i);H=k,j=T,k=f,T=C,f=h,C=s;let Q=(u>>>0)+R;h=d+x+(Q/2**32|0)|0,s=Q|0,d=o,u=l,o=c,l=i,c=n,i=a;let W=R+(S>>>0)+(G>>>0);n=x+O+K+(W/2**32|0)|0,a=W|0}let U=(t[1]>>>0)+(a>>>0);t[0]+=n+(U/2**32|0),t[1]=U,U=(t[3]>>>0)+(i>>>0),t[2]+=c+(U/2**32|0),t[3]=U,U=(t[5]>>>0)+(l>>>0),t[4]+=o+(U/2**32|0),t[5]=U,U=(t[7]>>>0)+(u>>>0),t[6]+=d+(U/2**32|0),t[7]=U,U=(t[9]>>>0)+(s>>>0),t[8]+=h+(U/2**32|0),t[9]=U,U=(t[11]>>>0)+(C>>>0),t[10]+=f+(U/2**32|0),t[11]=U,U=(t[13]>>>0)+(T>>>0),t[12]+=k+(U/2**32|0),t[13]=U,U=(t[15]>>>0)+(j>>>0),t[14]+=H+(U/2**32|0),t[15]=U}function ui(t,e,r){if(r+4<=e)return t[r]<<24|t[r+1]<<16|t[r+2]<<8|t[r+3];let n=0;for(let a=0;a<4&&r+a<=e;a++)n|=(r+a<e?t[r+a]:128)<<24-8*a;return n}function Tl(t,e,r,n,a,c,i){a.set(r);let o=e<112?128:256;for(let d=0;d<o;d+=128){for(let u=0;u<16;u++)c[u]=ui(t,e,d+u*8),i[u]=ui(t,e,d+u*8+4);d+128===o&&(i[15]=e*8),pi(a,c,i)}let l=new Uint8Array(n);for(let d=0;d<n;d+=4)fi(l,d,a[d>>>2]);return l}function Cl(t,e,r,n){let a=!na,c=a?El:new Int32Array(16),i=a?Dn:new Uint32Array(16),o=a?zn:new Uint32Array(16);a&&(na=!0);try{return Tl(t,e,r,n,c,i,o)}finally{Qe(c,i,o),a&&(na=!1)}}function Bl(t,e){let r=t.outputLen;return Qt(t,239,(n,a)=>Cl(n,a,e,r))}var oa=class extends wt{constructor(r,n){super(128,r,16,!1);N(this,"S");this.S=new Int32Array(n)}get(){return this.S}_cloneInto(r){return(r||(r=new this.constructor)).S.set(this.S),this._cloneIntoMeta(r)}process(r,n){for(let a=0;a<16;a++,n+=8)Dn[a]=r.getUint32(n),zn[a]=r.getUint32(n+4);pi(this.S,Dn,zn)}roundClean(){Qe(Dn,zn)}destroy(){this.destroyed=!0,Qe(this.buffer,this.S)}},ia=class extends oa{constructor(){super(64,ea)}};var en=vl(Wt(()=>new aa,Jr(1)),Wr);var sa=Bl(Wt(()=>new ia,Jr(3)),ea);function Fn(t,e,r=()=>{}){if(!Array.isArray(t))throw new TypeError(`"${e}" expected array, got type=${typeof t}`);for(let n=0;n<t.length;n++)r(t[n],`${e}[${n}]`);return t}var be=(t,e,r)=>xe(t,e,r),tt=Be;function bi(t,e=""){if(typeof t!="string"){let r=e&&`"${e}" `;throw new TypeError(r+"expected string, got type="+typeof t)}return t}function We(t,e="object"){if(t===null||typeof t!="object"||Array.isArray(t)||ArrayBuffer.isView(t)||Object.prototype.toString.call(t)!=="[object Object]")throw new TypeError(e==="object"?"expected valid options object":`"${e}" expected object, got type=${typeof t}`);return t}var gi=(t,e)=>Object.prototype.hasOwnProperty.call(t,e);function pe(t,e){let r=t;if(gi(r,e))return t[e];if(e in r){for(let n=Object.getPrototypeOf(r);n!==null;n=Object.getPrototypeOf(n))if(gi(n,e)){if(n===Object.prototype)return;throw new TypeError(`param "${String(e)}" is invalid: expected own property`)}}}function kt(t,e){if(typeof t!="function")throw new TypeError(`"${e}" is invalid: expected function, got ${typeof t}`);return t}var ca=_n,Ke=(...t)=>yt(...t),Kn=t=>Xr(t),Ht=Ln,Un=t=>ci(t),Pn=BigInt(0),mi=BigInt(1),Al=t=>t?`"${t}" `:"";function Ae(t,e=""){if(typeof t!="boolean")throw new TypeError(Al(e)+"expected boolean, got type="+typeof t);return t}function qn(t){if(typeof t=="bigint"){if(!et(t))throw new RangeError("positive bigint expected, got "+t)}else tt(t);return t}function tn(t,e=""){if(typeof t!="number"){let r=e&&`"${e}" `;throw new TypeError(r+"expected number, got type="+typeof t)}if(!Number.isSafeInteger(t)){let r=e&&`"${e}" `;throw new RangeError(r+"expected safe integer, got "+t)}}function nn(t){let e=qn(t).toString(16);return e.length&1?"0"+e:e}function yi(t){if(typeof t!="string")throw new TypeError("hex string expected, got "+typeof t);return t===""?Pn:BigInt("0x"+t)}function De(t){return yi(_n(t))}function la(t){return yi(_n(Ol(xe(t)).reverse()))}function Vn(t,e){if(Be(e),e===0)throw new Error("zero output length is invalid");t=qn(t);let r=e*2,n=t.toString(16);if(n.length>r)throw new RangeError("number is too large");return Xr(n.padStart(r,"0"))}function da(t,e){return Vn(t,e).reverse()}function Ol(t){return Uint8Array.from(be(t))}function et(t){return typeof t=="bigint"&&Pn<=t}function ua(t,e,r){return et(t)&&et(e)&&et(r)&&e<=t&&t<r}function fa(t,e,r,n){if(!ua(e,r,n))throw new RangeError("expected valid "+t+": "+r+" <= n < "+n+", got "+e)}function Lt(t){if(t<Pn)throw new Error("expected non-negative bigint, got "+t);return t===Pn?0:t.toString(2).length}var rn=t=>(tt(t,"n"),(mi<<BigInt(t))-mi);function wi(t,e,r){if(Be(t,"hashLen"),Be(e,"qByteLen"),typeof r!="function")throw new TypeError("hmacFn must be a function");let n=T=>new Uint8Array(T),a=Uint8Array.of(),c=Uint8Array.of(0),i=Uint8Array.of(1),o=1e3,l=n(t),d=n(t),u=0,h=()=>{l.fill(1),d.fill(0),u=0},s=(...T)=>r(d,Ke(l,...T)),f=(T=a)=>{d=s(c,T),l=s(),T.length!==0&&(d=s(i,T),l=s())},C=()=>{if(u++>=o)throw new Error("drbg: tried max amount of iterations");let T=0,H=[];for(;T<e;){l=s();let j=l.slice();H.push(j),T+=l.length}return Ke(...H)};return(T,H)=>{h(),f(T);let j;for(;(j=H(C()))===void 0;)f();return h(),j}}function _e(t,e={},r={},n="object"){We(t,n),We(e,"fields"),We(r,"optFields");function a(i,o,l){let d=n==="object"?`param "${String(i)}"`:`"${n}.${String(i)}"`,u;if(!l&&o==="function")u=t[i];else try{u=pe(t,i)}catch{throw new TypeError(`${d} is invalid: expected own property`)}if(l&&u===void 0)return;let h=typeof u;if(h!==o||u===null)throw new TypeError(`${d} is invalid: expected ${o}, got ${h}`)}let c=(i,o)=>Object.entries(i).forEach(([l,d])=>a(l,d,o));c(e,!1),c(r,!0)}var ye=BigInt(0),le=BigInt(1),nt=BigInt(2),Ei=BigInt(3),ha=BigInt(4),Ti=BigInt(5),Il=BigInt(7),Ci=BigInt(8),Nl=BigInt(9),Hl=BigInt(15),Bi=BigInt(16),Ll=BigInt("0x10000000000000000");function He(t,e){if(e<=ye)throw new Error("mod: expected positive modulus, got "+e);let r=t%e;return r>=ye?r:e+r}function Ai(t,e,r){if(r<=le)throw new Error("pow: expected modulus > 1, got "+r);if(typeof e!="bigint")throw new TypeError("invalid exponent: expected bigint, got "+typeof e);if(e<ye)throw new Error("invalid exponent, negatives unsupported");if(e===ye)return le;if(e===le)return t;let n=t%r;if(n<ye&&(n+=r),e<Ll){let o=le;for(;e>ye;)e&le&&(o=o*n%r),n=n*n%r,e>>=le;return o}let a=[];for(;e>ye;)a.push(Number(e&Hl)),e>>=ha;let c=new Array(16);c[0]=le,c[1]=n;for(let o=2;o<16;o++)c[o]=c[o-1]*n%r;let i=c[a[a.length-1]];for(let o=a.length-2;o>=0;o--){i=i*i%r,i=i*i%r,i=i*i%r,i=i*i%r;let l=a[o];l!==0&&(i=i*c[l]%r)}return i}function Le(t,e,r){if(r<=le)throw new Error("pow2: expected modulus > 1, got "+r);if(e<ye)throw new Error("pow2: expected non-negative exponent, got "+e);let n=t;for(;e-- >ye;)n*=n,n%=r;return n}function ki(t,e){if(t===ye)throw new Error("invert: expected non-zero number");if(e<=le)throw new Error("invert: expected modulus > 1, got "+e);let r=He(t,e),n=e,a=ye,c=le;for(;r!==ye;){let o=n/r,l=n-r*o,d=a-c*o;n=r,r=l,a=c,c=d}if(n!==le)throw new Error("invert: does not exist");return He(a,e)}function Oi(t,e){if(e<=le)throw new Error("invertCt: expected prime modulus > 1, got "+e);let r=He(t,e);if(r===ye)throw new Error("invertCt: expected non-zero number");let n=Ai(r,e-nt,e);if(He(r*n,e)!==le)throw new Error("invertCt: does not exist");return n}function pa(t,e,r){let n=t;if(!n.eql(n.sqr(e),r))throw new Error("Cannot find square root")}function ga(t,e){if((t&le)===ye)throw new Error(e+": expected odd modulus, got "+t)}function Ii(t,e){let r=t,n=(r.ORDER+le)/ha,a=r.pow(e,n);return pa(r,a,e),a}function Ml(t,e){let r=t,n=(r.ORDER-Ti)/Ci,a=r.mul(e,nt),c=r.pow(a,n),i=r.mul(e,c),o=r.mul(r.mul(i,nt),c),l=r.mul(i,r.sub(o,r.ONE));return pa(r,l,e),l}function Sl(t){let e=St(t),r=Ni(t),n=r(e,e.neg(e.ONE)),a=r(e,n),c=r(e,e.neg(n)),i=(t+Il)/Bi;return((o,l)=>{let d=o,u=d.pow(l,i),h=d.mul(u,n),s=d.mul(u,a),f=d.mul(u,c),C=d.eql(d.sqr(h),l),k=d.eql(d.sqr(s),l);u=d.cmov(u,h,C),h=d.cmov(f,s,k);let T=d.eql(d.sqr(h),l),H=d.cmov(u,h,T);return pa(d,H,l),H})}function Ni(t){if(t<Ei)throw new Error("sqrt is not defined for small field");ga(t,"tonelliShanks");let e=t-le,r=0;for(;e%nt===ye;)e/=nt,r++;let n=nt,a=St(t);for(;xi(a,n)===1;)if(n++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(r===1)return Ii;let c=a.pow(n,e),i=(e+le)/nt;return function(l,d){let u=l;if(u.is0(d))return d;if(xi(u,d)!==1)throw new Error("Cannot find square root");let h=r,s=u.mul(u.ONE,c),f=u.pow(d,e),C=u.pow(d,i);for(;!u.eql(f,u.ONE);){if(u.is0(f))throw new Error("Cannot find square root: probably non-prime P");let k=1,T=u.sqr(f);for(;!u.eql(T,u.ONE);)if(k++,T=u.sqr(T),k===h)throw new Error("Cannot find square root");let H=le<<BigInt(h-k-1),j=u.pow(s,H);h=k,s=u.sqr(j),f=u.mul(f,s),C=u.mul(C,j)}return C}}function Rl(t){return ga(t,"Fp.sqrt"),t%ha===Ei?Ii:t%Ci===Ti?Ml:t%Bi===Nl?Sl(t):Ni(t)}var _l=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function Mt(t){if(We(t,"field"),typeof t.ORDER!="bigint")throw new TypeError('param "ORDER" is invalid: expected bigint, got '+typeof t.ORDER);tn(t.BYTES,"BYTES"),tn(t.BITS,"BITS");for(let e of _l)kt(t[e],"field."+e);if(t.BYTES<1||t.BITS<1)throw new Error("invalid field: expected BYTES/BITS > 0");if(t.ORDER<=le)throw new Error("invalid field: expected ORDER > 1, got "+t.ORDER);return t}function ma(t,e,r=!1){Mt(t),Fn(e,"nums"),Ae(r,"passZero");let n=t,a=new Array(e.length).fill(r?n.ZERO:void 0),c=e.reduce((o,l,d)=>n.is0(l)?o:(a[d]=o,n.mul(o,l)),n.ONE),i=n.inv(c);return e.reduceRight((o,l,d)=>n.is0(l)?o:(a[d]=n.mul(o,a[d]),n.mul(o,l)),i),a}function xi(t,e){Mt(t);let r=t;ga(r.ORDER,"FpLegendre");let n=(r.ORDER-le)/nt,a=r.pow(e,n),c=r.eql(a,r.ONE),i=r.eql(a,r.ZERO),o=r.eql(a,r.neg(r.ONE));if(!c&&!i&&!o)throw new Error("invalid Legendre symbol result");return c?1:i?0:-1}function jl(t,e){if(e!==void 0&&tt(e),t<=ye)throw new Error("invalid n length: expected positive n, got "+t);if(e!==void 0&&e<1)throw new Error("invalid n length: expected positive bit length, got "+e);let r=Lt(t);if(e!==void 0&&e<r)throw new Error(`invalid n length: expected nBitLength (${e}) >= bitLen(n) (${r})`);let n=e!==void 0?e:r,a=Math.ceil(n/8);return{nBitLength:n,nByteLength:a}}var vi=new WeakMap,Yn=class{constructor(e,r={}){N(this,"ORDER");N(this,"BITS");N(this,"BYTES");N(this,"isLE");N(this,"ZERO",ye);N(this,"ONE",le);N(this,"_lengths");N(this,"_mod");if(e<=le)throw new Error("invalid field: expected ORDER > 1, got "+e);let n;this.isLE=!1,_e(r,{},{BITS:"number",sqrt:"function",isLE:"boolean",allowedLengths:"object",modFromBytes:"boolean"});let a=pe(r,"BITS"),c=pe(r,"sqrt"),i=pe(r,"isLE"),o=pe(r,"allowedLengths"),l=pe(r,"modFromBytes");typeof a=="number"&&(n=a),typeof c=="function"&&Object.defineProperty(this,"sqrt",{value:c,enumerable:!0}),typeof i=="boolean"&&(this.isLE=i),o&&(this._lengths=Object.freeze(o.slice())),typeof l=="boolean"&&(this._mod=l);let{nBitLength:d,nByteLength:u}=jl(e,n);if(u>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=e,this.BITS=d,this.BYTES=u,Object.freeze(this)}create(e){return He(e,this.ORDER)}isValid(e){if(typeof e!="bigint")throw new TypeError("invalid field element: expected bigint, got "+typeof e);return ye<=e&&e<this.ORDER}is0(e){return e===ye}isValidNot0(e){return!this.is0(e)&&this.isValid(e)}isOdd(e){return(e&le)===le}neg(e){return He(-e,this.ORDER)}eql(e,r){return e===r}sqr(e){return He(e*e,this.ORDER)}add(e,r){return He(e+r,this.ORDER)}sub(e,r){return He(e-r,this.ORDER)}mul(e,r){return He(e*r,this.ORDER)}pow(e,r){return Ai(e,r,this.ORDER)}div(e,r){return He(e*ki(r,this.ORDER),this.ORDER)}sqrN(e){return e*e}addN(e,r){return e+r}subN(e,r){return e-r}mulN(e,r){return e*r}inv(e){return ki(e,this.ORDER)}sqrt(e){let r=vi.get(this);return r||vi.set(this,r=Rl(this.ORDER)),r(this,e)}toBytes(e){return this.isLE?da(e,this.BYTES):Vn(e,this.BYTES)}fromBytes(e,r=!1){be(e),Ae(r,"skipValidation");let{_lengths:n,BYTES:a,isLE:c,ORDER:i,_mod:o}=this;if(n){if(e.length<1||!n.includes(e.length)||e.length>a)throw new Error("Field.fromBytes: expected "+n+" bytes, got "+e.length);let d=new Uint8Array(a);d.set(e,c?0:d.length-e.length),e=d}if(e.length!==a)throw new Error("Field.fromBytes: expected "+a+" bytes, got "+e.length);let l=c?la(e):De(e);if(o&&(l=He(l,i)),!r&&!this.isValid(l))throw new Error("invalid field element: outside of range 0..ORDER");return l}invertBatch(e){return ma(this,e,!0)}cmov(e,r,n){return Ae(n,"condition"),n?r:e}};function St(t,e={}){return Object.freeze(Yn.prototype),new Yn(t,e)}function Hi(t){if(typeof t!="bigint")throw new Error("field order must be bigint");if(t<=le)throw new Error("field order must be greater than 1");let e=Lt(t-le);return Math.ceil(e/8)}function Gn(t){let e=Hi(t);return e+Math.ceil(e/2)}function $n(t,e,r=!1){be(t),Ae(r,"isLE");let n=t.length,a=Hi(e),c=Math.max(Gn(e),16);if(n<c||n>1024)throw new Error("expected "+c+"-1024 bytes of input, got "+n);let i=r?la(t):De(t),o=He(i,e-le)+le;return r?da(o,a):Vn(o,a)}var wa=BigInt(0),an=BigInt(1),Dl=BigInt(4),ba=16,Li=128,zl=5,Mi=2**31;function Rt(t){let e=t;if(typeof e!="function")throw new TypeError('"Point" expected constructor, got type='+typeof t);kt(e.fromAffine,"Point.fromAffine"),kt(e.fromBytes,"Point.fromBytes"),kt(e.fromHex,"Point.fromHex"),We(e.BASE,"Point.BASE"),We(e.ZERO,"Point.ZERO"),Mt(e.Fp),Mt(e.Fn)}function Ri(t,e){Rt(t),_i(e,t);let r=ma(t.Fp,e.map(n=>n.Z));return e.map((n,a)=>t.fromAffine(n.toAffine(r[a])))}function Pl(t,e,r=1){if(tt(t,"windowSize"),t<r||t>e)throw new RangeError("invalid window size, expected ["+r+".."+e+"], got W="+t)}function Fl(t,e){let r=t*(4*e+128);if(r>Mi)throw new RangeError("invalid window size: table would need ~"+Math.ceil(r/2**20)+" MiB, max "+Mi/2**20+" MiB")}function ka(t,e){if(t!==void 0){kt(t,"randomBytes");try{let r=t(e);if(!Ht(r)||r.length!==e)return}catch{return}return t}}function _i(t,e){Fn(t,"points"),t.forEach((r,n)=>{if(!(r instanceof e))throw new Error("invalid point at index "+n)})}function Kl(t,e,r){if(!Array.isArray(t))throw new Error("array of scalars expected");t.forEach((n,a)=>{if(!(r===void 0?e.isValid(n):et(n)&&n<r))throw new Error("invalid scalar at index "+a)})}var ji=new WeakMap;function ya(t){return ji.get(t)||1}function Ul(t,e){let r=t.double(),n=[t];for(let a=1;a<e;a++)n.push(n[a-1].add(r));return n}function ql(t,e){let r=2**e,n=r/2,a=BigInt(r-1),c=[];for(;t>wa;){let i=0;t&an&&(i=Number(t&a),i>=n&&(i-=r),t-=BigInt(i)),c.push(i),t>>=an}return c}function Vl(t,e,r){let n=2**e,a=n/2,c=BigInt(n-1),i=BigInt(e),o=[];for(let l=0;l<r;l++){let d=Number(t&c);t>>=i,d>a&&(d-=n,t+=an),o.push(d)}if(t!==wa)throw new Error("invalid wnaf");return o}function Yl(t,e,r){let n=0;for(let c of r)n=Math.max(n,c.length);let a=t;for(let c=n-1;c>=0;c--){c!==n-1&&(a=a.double());for(let i=0;i<r.length;i++){let o=r[i][c];if(o){let l=e[i][Math.abs(o)-1>>1];a=a.add(o<0?l.negate():l)}}}return a}var Zn=class{constructor(e,r){N(this,"Point");N(this,"BASE");N(this,"ZERO");N(this,"randomBytes");N(this,"wnafPrecomputes",new WeakMap);N(this,"baseCanBeBlinded");N(this,"bits");Rt(e),this.randomBytes=ka(r,ba),this.Point=e,this.BASE=e.BASE,this.ZERO=e.ZERO,this.bits=e.Fn.BITS}buildWnafTable(e,r,n){let a=Math.ceil(n/r)+1,c=2**(r-1),i=[],o=e;for(let l=0;l<a;l++){let d=o;for(let u=0;u<c;u++)i.push(d),d=d.add(o);o=i[i.length-1].double()}return{W:r,bits:n,windows:a,comp:i}}wnafCachedCT(e,r){let{W:n,windows:a,comp:c}=e,i=2**(n-1),o=Vl(r,n,a),l=this.ZERO,d=this.BASE;for(let u=0;u<a;u++){let h=o[u],s=u*i,f=Math.abs(h)-1,C=c[s];for(let T=1;T<i;T++)C=T===f?c[s+T]:C;let k=C.negate();h===0?d=d.add(c[s]):l=l.add(h<0?k:C)}return{p:l,f:d}}getWnafPrecomputes(e,r,n,a){let c=this.wnafPrecomputes.get(r),i=c?.find(o=>o.W===e&&o.bits===n);return i||(i=this.buildWnafTable(r,e,n),typeof a=="function"&&(i={...i,comp:a(i.comp)}),c||(c=[],this.wnafPrecomputes.set(r,c)),c.push(i)),i}assertPoint(e){if(!(e instanceof this.Point))throw new TypeError('"point" expected Point instance, got type='+typeof e)}validateMulInput(e,r){if(this.assertPoint(e),!ua(r,an,this.Point.Fn.ORDER))throw new Error("invalid scalar")}runCT(e,r,n,a){let c=ya(e);return c===1?this.fixedWindowCT(e,r,n):this.wnafCachedCT(this.getWnafPrecomputes(c,e,n,a),r)}mulCT(e,r,n){return this.validateMulInput(e,r),this.runCT(e,r,this.bits,n)}mulCTBlinded(e,r,n){if(this.validateMulInput(e,r),this.randomBytes===void 0)throw new Error("randomBytes is required for scalar blinding");let a=this.Point.Fn.BITS+Li,c=this.randomBytes(ba);if(!Ht(c)||c.length!==ba)throw new Error("randomBytes returned invalid byte array");c[0]=c[0]&63|128;let i=r+De(c)*this.Point.Fn.ORDER;return this.runCT(e,i,a,n)}fixedWindowCT(e,r,n){let a=zl,c=1<<a,i=rn(a),o=new Array(c);o[0]=this.ZERO;for(let u=1;u<c;u++)o[u]=o[u-1].add(e);let l=Math.ceil(n/a),d=this.ZERO;for(let u=l-1;u>=0;u--){if(u!==l-1)for(let f=0;f<a;f++)d=d.double();let h=Number(r>>BigInt(u*a)&i),s=o[0];for(let f=1;f<c;f++)s=f===h?o[f]:s;d=d.add(s)}return{p:d,f:d}}shouldBlind(e,r){return this.randomBytes===void 0?!1:r===an?!0:e!==this.BASE?!1:(this.baseCanBeBlinded===void 0&&(this.baseCanBeBlinded=this.mulUnsafe(this.BASE,this.Point.Fn.ORDER).is0()),this.baseCanBeBlinded)}mulSecret(e,r,n,a){return this.shouldBlind(e,n)?this.mulCTBlinded(e,r,a):this.mulCT(e,r,a)}mulUnsafe(e,r,n){if(this.assertPoint(e),!et(r))throw new Error("invalid scalar");let a=ya(e);if(a===1||r>=this.Point.Fn.ORDER)return Xn(this.Point,[e],[r],!0);let c=this.getWnafPrecomputes(a,e,this.bits,n);return this.wnafCachedCT(c,r).p}setWindowSize(e,r){this.assertPoint(e),Pl(r,this.bits);let n=Math.ceil((this.bits+Li)/r)+1;Fl(n*2**(r-1),this.Point.Fp.BYTES),ji.set(e,r),this.wnafPrecomputes.delete(e)}hasWindowSize(e){return ya(e)!==1}};function Xn(t,e,r,n=!1){if(Rt(t),_i(e,t),Ae(n,"allowOversized"),Kl(r,t.Fn,n?t.Fn.ORDER**Dl:void 0),e.length!==r.length)throw new Error("arrays of points and scalars must have equal length");let a=e.map(i=>Ul(i,4)),c=r.map(i=>ql(i,4));return Yl(t.ZERO,a,c)}function Si(t,e,r){if(e){if(e.ORDER!==t)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return Mt(e),e}else return St(t,{isLE:r})}function Di(t,e,r={},n){if(t!=="weierstrass"&&t!=="edwards")throw new Error('expected curve type "weierstrass" or "edwards"');if(n===void 0&&(n=t==="edwards"),!e||typeof e!="object")throw new Error(`expected valid ${t} CURVE object`);_e(r);let a=t==="weierstrass"?"b":"d",c={};for(let l of["p","n","h","Gx","Gy","a",a]){let d=pe(e,l);d!==void 0&&(c[l]=d)}for(let l of["p","n","h"]){let d=c[l];if(!(et(d)&&d!==wa))throw new Error(`CURVE.${l} must be positive bigint`)}let i=Si(c.p,pe(r,"Fp"),n),o=Si(c.n,pe(r,"Fn"),n);for(let l of["Gx","Gy","a",a])if(!i.isValid(c[l]))throw new Error(`CURVE.${l} must be valid field element of CURVE.Fp`);return e=Object.freeze({...e,...c}),{CURVE:e,Fp:i,Fn:o}}function zi(t,e){return function(n){let a=t(n);return{secretKey:a,publicKey:e(a)}}}var Jn=class{constructor(e,r){N(this,"oHash");N(this,"iHash");N(this,"blockLen");N(this,"outputLen");N(this,"canXOF",!1);N(this,"finished",!1);N(this,"destroyed",!1);if(Sn(e),xe(r,void 0,"key"),this.iHash=e.create(),typeof this.iHash.update!="function")throw new Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let n=this.blockLen,a=new Uint8Array(n),c,i;try{if(r.length>n){let o=e.create();try{c=new Uint8Array(Mn(o.outputLen)),o.update(r).digestInto(c)}finally{o.destroy()}}a.set(c??r);for(let o=0;o<a.length;o++)a[o]^=54;this.iHash.update(a),this.oHash=i=e.create();for(let o=0;o<a.length;o++)a[o]^=106;i.update(a)}catch(o){throw this.iHash.destroy(),i?.destroy(),o}finally{Qe(a),c&&Qe(c)}}update(e){return mt(this),this.iHash.update(e),this}digestInto(e){mt(this),Rn(e,this),this.finished=!0;let r=e.subarray(0,this.outputLen);this.iHash.digestInto(r),this.oHash.update(r),this.oHash.digestInto(r),this.destroy()}digest(){return mt(this),si(this)}_cloneInto(e){let r=e;e||(e=Object.create(Object.getPrototypeOf(this),{}));let{oHash:n,iHash:a,finished:c,destroyed:i,blockLen:o,outputLen:l,canXOF:d}=this;return e=e,e.finished=c,e.destroyed=i,e.blockLen=o,e.outputLen=l,e.canXOF=d,e.oHash=n._cloneInto(r?.oHash),e.iHash=a._cloneInto(r?.iHash),e}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},on=(()=>{let t=((e,r,n)=>ii(new Jn(e,r),n));return t.create=(e,r)=>new Jn(e,r),t})();var Gl=BigInt(0),xa=class extends Error{constructor(e=""){super(e)}},Ue={Err:xa,_tlv:{encode:(t,e)=>{let{Err:r}=Ue;if(tn(t,"tag"),t<0||t>255)throw new r("tlv.encode: wrong tag");if(bi(e,"data"),e.length&1)throw new r("tlv.encode: unpadded data");let n=e.length/2,a=nn(n);if(a.length/2&128)throw new r("tlv.encode: long form length too big");let c=n>127?nn(a.length/2|128):"";return nn(t)+c+a+e},decode(t,e){let{Err:r}=Ue;e=be(e,void 0,"DER data");let n=0;if(t<0||t>255)throw new r("tlv.decode: wrong tag");if(e.length<2||e[n++]!==t)throw new r("tlv.decode: wrong tlv");let a=e[n++],c=!!(a&128),i=0;if(!c)i=a;else{let l=a&127;if(!l)throw new r("tlv.decode(long): indefinite length not supported");if(l>4)throw new r("tlv.decode(long): byte length is too big");let d=e.subarray(n,n+l);if(d.length!==l)throw new r("tlv.decode: length bytes not complete");if(d[0]===0)throw new r("tlv.decode(long): zero leftmost byte");for(let u of d)i=i<<8|u;if(n+=l,i<128)throw new r("tlv.decode(long): not minimal encoding")}let o=e.subarray(n,n+i);if(o.length!==i)throw new r("tlv.decode: wrong value length");return{v:o,l:e.subarray(n+i)}}},_int:{encode(t){let{Err:e}=Ue;if(qn(t),t<Gl)throw new e("integer: negative integers are not allowed");let r=nn(t);if(Number.parseInt(r[0],16)&8&&(r="00"+r),r.length&1)throw new e("unexpected DER parsing assertion: unpadded hex");return r},decode(t){let{Err:e}=Ue;if(t.length<1)throw new e("invalid signature integer: empty");if(t[0]&128)throw new e("invalid signature integer: negative");if(t.length>1&&t[0]===0&&!(t[1]&128))throw new e("invalid signature integer: unnecessary leading zero");return De(t)}},toSig(t,e){let{Err:r,_int:n,_tlv:a}=Ue;if(e!==void 0&&(tt(e,"maxScalarBytes"),e<1))throw new r("invalid signature: maxScalarBytes must be positive");let c=be(t,void 0,"signature"),{v:i,l:o}=a.decode(48,c);if(o.length)throw new r("invalid signature: left bytes after parsing");let{v:l,l:d}=a.decode(2,i),{v:u,l:h}=a.decode(2,d);if(h.length)throw new r("invalid signature: left bytes after parsing");if(e!==void 0&&(l.length>e||u.length>e))throw new r("invalid signature: integer too large");return{r:n.decode(l),s:n.decode(u)}},hexFromSig(t){let{_tlv:e,_int:r}=Ue;_e(t,{r:"bigint",s:"bigint"},{},"sig");let n=e.encode(2,r.encode(t.r)),a=e.encode(2,r.encode(t.s)),c=n+a;return e.encode(48,c)}},Qn=(Object.freeze(Ue._tlv),Object.freeze(Ue._int),Object.freeze(Ue));var Pi=(t,e)=>(t+(t>=0?e:-e)/Fi)/e;function $l(t,e,r){fa("scalar",t,qe,r);let[[n,a],[c,i]]=e,o=Pi(i*t,r),l=Pi(-a*t,r),d=t-o*n-l*c,u=-o*a-l*i,h=d<qe,s=u<qe;h&&(d=-d),s&&(u=-u);let f=rn(Math.ceil(Lt(r)/2))+xt;if(d<qe||d>=f||u<qe||u>=f)throw new Error("splitScalar (endomorphism): failed for k");return{k1neg:h,k1:d,k2neg:s,k2:u}}function Ea(t){if(typeof t!="string")throw new TypeError("Signature format must be a string, got type="+typeof t);if(!["compact","recovered","der"].includes(t))throw new RangeError('Signature format must be "compact", "recovered", or "der"');return t}function va(t,e){_e(t);let r={};for(let n of Object.keys(e)){let a=pe(t,n);r[n]=a===void 0?e[n]:a}return Ae(r.lowS,"lowS"),Ae(r.prehash,"prehash"),r.format!==void 0&&Ea(r.format),r}var qe=BigInt(0),xt=BigInt(1),Fi=BigInt(2),Wn=BigInt(3),Zl=BigInt(4);function Ki(t,e={}){let r=Di("weierstrass",t,e),n=r.Fp,a=r.Fn,c=r.CURVE,{h:i,n:o}=c;_e(e,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object",randomBytes:"function"});let l=pe(e,"endo"),d=pe(e,"allowInfinityPoint"),u=pe(e,"clearCofactor"),h=pe(e,"isTorsionFree"),s=pe(e,"fromBytes"),f=pe(e,"toBytes"),C=pe(e,"randomBytes")??Un,k;if(l){let b=pe(l,"beta"),g=pe(l,"basises");if(!n.is0(c.a)||typeof b!="bigint"||!Array.isArray(g))throw new Error('invalid endo: expected "beta": bigint and "basises": array');k={beta:b,basises:g.map(y=>[...y])}}let T=qi(n,a);function H(){if(!n.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function j(b,g,y){if(g.is0()){if(!d)throw new RangeError("bad point: ZERO");return Uint8Array.of(0)}let{x:p,y:m}=g.toAffine(),E=n.toBytes(p);if(Ae(y,"isCompressed"),y){H();let v=!n.isOdd(m);return Ke(Ui(v),E)}else return Ke(Uint8Array.of(4),E,n.toBytes(m))}function U(b){be(b,void 0,"Point");let{publicKey:g,publicKeyUncompressed:y}=T,p=b.length,m=b[0],E=b.subarray(1);if(d&&p===1&&m===0)return{x:n.ZERO,y:n.ZERO};if(p===g&&(m===2||m===3)){let v=n.fromBytes(E);if(!n.isValid(v))throw new RangeError("bad point: is not on curve, wrong x");let A=O(v),M;try{M=n.sqrt(A)}catch(L){let P=L instanceof Error?": "+L.message:"";throw new RangeError("bad point: is not on curve, sqrt error"+P)}if(n.is0(M))throw new RangeError("bad point: y=0");H();let z=n.isOdd(M);return(m&1)===1!==z&&(M=n.neg(M)),{x:v,y:M}}else if(p===y&&m===4){let v=n.BYTES,A=n.fromBytes(E.subarray(0,v)),M=n.fromBytes(E.subarray(v,v*2));if(!S(A,M))throw new RangeError("bad point: is not on curve");if(n.is0(M))throw new RangeError("bad point: y=0");return{x:A,y:M}}else throw new RangeError(`bad point: got length ${p}, expected compressed=${g} or uncompressed=${y}`)}let ne=f===void 0?j:f,$=s===void 0?U:s,se=n.mul(c.b,Wn),B=n.is0(c.a)?b=>n.ZERO:b=>n.mul(c.a,b),R=n.eql(c.a,n.neg(n.mul(n.ONE,Wn))),x=c.b;function O(b){let g=n.sqr(b),y=n.mul(g,b);return n.add(n.add(y,n.mul(b,c.a)),c.b)}function S(b,g){let y=n.sqr(g),p=O(b);return n.eql(y,p)}if(!S(c.Gx,c.Gy))throw new Error("bad curve params: generator point");let K=n.mul(n.pow(c.a,Wn),Zl),G=n.mul(n.sqr(c.b),BigInt(27));if(n.is0(n.add(K,G)))throw new Error("bad curve params: a or b");function Q(b,g,y=!1){if(!n.isValid(g)||y&&n.is0(g))throw new RangeError(`bad point coordinate ${b}`);return typeof g=="object"&&g!==null?n.create(g):g}function W(b){if(!(b instanceof X))throw new Error("Weierstrass Point expected")}function re(b){if(!k||!k.basises)throw new Error("no endo");return $l(b,k.basises,a.ORDER)}function Y(b,g,y,p){if(!a.isValid(p))throw new RangeError("invalid scalar: out of range");if(k){let{k1neg:m,k1:E,k2neg:v,k2:A}=re(p),M=new X(n.mul(y.X,k.beta),y.Y,y.Z);b.push(m?y.negate():y,v?M.negate():M),g.push(E,A)}else b.push(y),g.push(p)}let J=new WeakSet,I=class I{constructor(g,y,p){N(this,"X");N(this,"Y");N(this,"Z");this.X=Q("x",g),this.Y=Q("y",y,!0),this.Z=Q("z",p),Object.freeze(this)}static CURVE(){return c}static fromAffine(g){let{x:y,y:p}=g||{};if(!g||!n.isValid(y)||!n.isValid(p))throw new Error("invalid affine point");if(g instanceof I)throw new Error("projective point not allowed");return n.is0(y)&&n.is0(p)?I.ZERO:new I(y,p,n.ONE)}static fromBytes(g){let y=I.fromAffine($(be(g,void 0,"point")));return y.assertValidity(),y}static fromHex(g){return I.fromBytes(Kn(g))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(g=6,y=!0){return Ae(y,"isLazy"),fe.setWindowSize(this,g),y||this.multiply(Wn),this}assertValidity(){let g=this;if(g.is0()){if(d&&n.is0(g.X)&&n.is0(g.Z))return;throw new RangeError("bad point: ZERO")}if(J.has(g))return;let{X:y,Y:p,Z:m}=g,E=n.sqr(m),v=n.mul(n.sqr(p),m),A=n.mul(n.sqr(y),y),M=n.add(n.add(A,B(n.mul(y,E))),n.mul(c.b,n.mul(E,m)));if(!n.eql(v,M))throw new RangeError("bad point: equation left != right");if(!g.isTorsionFree())throw new RangeError("bad point: not in prime-order subgroup");J.add(g)}hasEvenY(){let{y:g}=this.toAffine();if(!n.isOdd)throw new Error("Field doesn't support isOdd");return!n.isOdd(g)}equals(g){W(g);let{X:y,Y:p,Z:m}=this,{X:E,Y:v,Z:A}=g,M=n.eql(n.mul(y,A),n.mul(E,m)),z=n.eql(n.mul(p,A),n.mul(v,m));return M&&z}negate(){return new I(this.X,n.neg(this.Y),this.Z)}double(){let{X:g,Y:y,Z:p}=this;if(R){let L=n.sqr(g),P=n.sqr(y),q=n.sqr(p),V=n.mul(g,y);V=n.addN(V,V);let _=n.mul(g,p);_=n.addN(_,_);let D=n.mul(x,q);D=n.subN(D,_);let Z=n.addN(D,D);return D=n.addN(Z,D),Z=n.subN(P,D),D=n.addN(P,D),D=n.mul(Z,D),Z=n.mul(Z,V),V=n.addN(q,q),q=n.addN(q,V),_=n.mul(x,_),_=n.subN(_,q),_=n.subN(_,L),V=n.addN(_,_),_=n.addN(_,V),V=n.addN(L,L),L=n.addN(V,L),L=n.subN(L,q),L=n.mul(L,_),D=n.add(D,L),L=n.mul(y,p),L=n.addN(L,L),_=n.mul(L,_),Z=n.sub(Z,_),_=n.mul(L,P),_=n.add(_,_),_=n.add(_,_),new I(Z,D,_)}let m=n.ZERO,E=n.ZERO,v=n.ZERO,A=n.mul(g,g),M=n.mul(y,y),z=n.mul(p,p),F=n.mul(g,y);return F=n.add(F,F),v=n.mul(g,p),v=n.add(v,v),m=B(v),E=n.mul(se,z),E=n.add(m,E),m=n.sub(M,E),E=n.add(M,E),E=n.mul(m,E),m=n.mul(F,m),v=n.mul(se,v),z=B(z),F=n.sub(A,z),F=B(F),F=n.add(F,v),v=n.add(A,A),A=n.add(v,A),A=n.add(A,z),A=n.mul(A,F),E=n.add(E,A),z=n.mul(y,p),z=n.add(z,z),A=n.mul(z,F),m=n.sub(m,A),v=n.mul(z,M),v=n.add(v,v),v=n.add(v,v),new I(m,E,v)}add(g){W(g);let{X:y,Y:p,Z:m}=this,{X:E,Y:v,Z:A}=g;if(R){let Z=n.mul(y,E),oe=n.mul(p,v),ie=n.mul(m,A),ve=n.addN(y,p),he=n.addN(E,v);ve=n.mul(ve,he),he=n.addN(Z,oe),ve=n.subN(ve,he),he=n.addN(p,m);let te=n.addN(v,A);he=n.mul(he,te),te=n.addN(oe,ie),he=n.subN(he,te),te=n.addN(y,m);let ae=n.addN(E,A);te=n.mul(te,ae),ae=n.addN(Z,ie),ae=n.subN(te,ae);let me=n.mul(x,ie);return te=n.subN(ae,me),me=n.addN(te,te),te=n.addN(te,me),me=n.subN(oe,te),te=n.addN(oe,te),ae=n.mul(x,ae),oe=n.addN(ie,ie),ie=n.addN(oe,ie),ae=n.subN(ae,ie),ae=n.subN(ae,Z),oe=n.addN(ae,ae),ae=n.addN(oe,ae),oe=n.addN(Z,Z),Z=n.addN(oe,Z),Z=n.subN(Z,ie),oe=n.mul(he,ae),ie=n.mul(Z,ae),ae=n.mul(te,me),ae=n.add(ae,ie),te=n.mul(ve,te),te=n.sub(te,oe),me=n.mul(he,me),oe=n.mul(ve,Z),me=n.add(me,oe),new I(te,ae,me)}let M=n.ZERO,z=n.ZERO,F=n.ZERO,L=n.mul(y,E),P=n.mul(p,v),q=n.mul(m,A),V=n.add(y,p),_=n.add(E,v);V=n.mul(V,_),_=n.add(L,P),V=n.sub(V,_),_=n.add(y,m);let D=n.add(E,A);return _=n.mul(_,D),D=n.add(L,q),_=n.sub(_,D),D=n.add(p,m),M=n.add(v,A),D=n.mul(D,M),M=n.add(P,q),D=n.sub(D,M),F=B(_),M=n.mul(se,q),F=n.add(M,F),M=n.sub(P,F),F=n.add(P,F),z=n.mul(M,F),P=n.add(L,L),P=n.add(P,L),q=B(q),_=n.mul(se,_),P=n.add(P,q),q=n.sub(L,q),q=B(q),_=n.add(_,q),L=n.mul(P,_),z=n.add(z,L),L=n.mul(D,_),M=n.mul(V,M),M=n.sub(M,L),L=n.mul(V,P),F=n.mul(D,F),F=n.add(F,L),new I(M,z,F)}subtract(g){return W(g),this.add(g.negate())}is0(){return this.equals(I.ZERO)}multiply(g){if(!a.isValidNot0(g))throw new RangeError("invalid scalar: out of range");let{p:y,f:p}=fe.mulSecret(this,g,i,ue);return ue([y,p])[0]}multiplyUnsafe(g){let y=this,p=g;if(!a.isValid(p))throw new RangeError("invalid scalar: out of range");if(p===qe||y.is0())return I.ZERO;if(p===xt)return y;if(fe.hasWindowSize(this))return fe.mulUnsafe(y,p,ue);let m=[],E=[];return Y(m,E,y,p),Xn(I,m,E)}mulAddUnsafe(g,y,p){W(y);let m=[],E=[];return Y(m,E,this,g),Y(m,E,y,p),Xn(I,m,E)}toAffine(g){let y=this,p=g;if(p!=null&&!n.isValid(p))throw new RangeError('"invertedZ" expected valid field element');let{X:m,Y:E,Z:v}=y;if(n.eql(v,n.ONE))return{x:m,y:E};let A=y.is0();p==null&&(p=A?n.ONE:n.inv(v));let M=n.mul(m,p),z=n.mul(E,p),F=n.mul(v,p);if(A)return{x:n.ZERO,y:n.ZERO};if(!n.eql(F,n.ONE))throw new Error("invZ was invalid");return{x:M,y:z}}isTorsionFree(){return i===xt?!0:h?h(I,this):fe.mulUnsafe(this,o).is0()}clearCofactor(){return i===xt?this:u?u(I,this):i<a.ORDER?this.multiplyUnsafe(i):fe.mulUnsafe(this,i,ue)}isSmallOrder(){return i===xt?this.is0():this.clearCofactor().is0()}toBytes(g=!0){return Ae(g,"isCompressed"),this.assertValidity(),ne(I,this,g)}toHex(g=!0){return ca(this.toBytes(g))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}};N(I,"BASE",new I(c.Gx,c.Gy,n.ONE)),N(I,"ZERO",new I(n.ZERO,n.ONE,n.ZERO)),N(I,"Fp",n),N(I,"Fn",a);let X=I,ue=b=>Ri(X,b),fe=new Zn(X,C);return fe.bits>=6&&X.BASE.precompute(6),Object.freeze(X.prototype),Object.freeze(X),X}function Ui(t){return Uint8Array.of(t?2:3)}function qi(t,e){return{secretKey:e.BYTES,publicKey:1+t.BYTES,publicKeyUncompressed:1+2*t.BYTES,publicKeyHasPrefix:!0,signature:2*e.BYTES}}function Xl(t,e={}){Rt(t),_e(e,{},{randomBytes:"function"});let{Fn:r}=t,n=pe(e,"randomBytes")??Un,a=Object.assign(qi(t.Fp,r),{seed:Math.max(Gn(r.ORDER),16)});function c(f){try{let C=r.fromBytes(f);return r.isValidNot0(C)}catch{return!1}}function i(f,C){let{publicKey:k,publicKeyUncompressed:T}=a;C!==void 0&&Ae(C,"isCompressed");try{let H=f.length;return C===!0&&H!==k||C===!1&&H!==T?!1:!t.fromBytes(f).is0()}catch{return!1}}function o(f){return f=f===void 0?n(a.seed):f,$n(be(f,a.seed,"seed"),r.ORDER)}function l(f,C=!0){return t.BASE.multiply(r.fromBytes(f)).toBytes(C)}function d(f){let{secretKey:C,publicKey:k,publicKeyUncompressed:T}=a,H=r._lengths;if(!Ht(f))return;let j=be(f,void 0,"key").length,U=j===k||j===T,ne=j===C||!!H?.includes(j);if(!(U&&ne))return U}function u(f,C,k=!0){if(d(f)===!0)throw new Error("first arg must be private key");if(d(C)===!1)throw new Error("second arg must be public key");let T=r.fromBytes(f),H=t.fromBytes(C);if(H.is0())throw new Error("invalid public key: point at infinity");return H.multiply(T).toBytes(k)}let h={isValidSecretKey:c,isValidPublicKey:i,randomSecretKey:o},s=zi(o,l);return Object.freeze(h),Object.freeze(a),Object.freeze({getPublicKey:l,getSharedSecret:u,keygen:s,Point:t,utils:h,lengths:a})}function Vi(t,e,r={}){Rt(t);let n=e;Sn(n),_e(r,{},{hmac:"function",lowS:"boolean",randomBytes:"function",bits2int:"function",bits2int_modN:"function"});let a=Object.create(null);for(let I of["hmac","lowS","randomBytes","bits2int","bits2int_modN"]){let b=pe(r,I);b!==void 0&&(a[I]=b)}let c=a.randomBytes===void 0?Un:a.randomBytes,i=a.hmac===void 0?(I,b)=>on(n,I,b):a.hmac,{Fp:o,Fn:l}=t,{ORDER:d,BITS:u}=l,h=Gn(d),s=ka(c,h),{keygen:f,getPublicKey:C,getSharedSecret:k,utils:T,lengths:H}=Xl(t,a),j={prehash:!0,lowS:typeof a.lowS=="boolean"?a.lowS:!0,format:"compact",extraEntropy:!1},U=d*Fi+xt<o.ORDER;function ne(I){let b=d>>xt;return I>b}function $(I,b){if(!l.isValidNot0(b))throw new Error(`invalid signature ${I}: out of range 1..Point.Fn.ORDER`);return b}function se(){if(!o.isOdd)throw new Error("Field doesn't support isOdd")}function B(I,b,g){return se(),(I===g?0:2)|Number(o.isOdd(b))}function R(){if(U)throw new Error('"recovered" sig type is not supported for cofactor >2 curves')}function x(I,b){Ea(b);let g=H.signature,y=b==="compact"?g:b==="recovered"?g+1:void 0;return be(I,y)}class O{constructor(b,g,y){N(this,"r");N(this,"s");N(this,"recovery");if(this.r=$("r",b),this.s=$("s",g),y!=null){if(R(),![0,1,2,3].includes(y))throw new Error("invalid recovery id");this.recovery=y}Object.freeze(this)}static fromBytes(b,g=j.format){x(b,g);let y;if(g==="der"){if(b.length>2*l.BYTES+16)throw new Qn.Err("invalid signature: DER signature too long");let{r:v,s:A}=Qn.toSig(be(b),l.BYTES+1);return new O(v,A)}g==="recovered"&&(y=b[0],g="compact",b=b.subarray(1));let p=H.signature/2,m=b.subarray(0,p),E=b.subarray(p,p*2);return new O(l.fromBytes(m),l.fromBytes(E),y)}static fromHex(b,g){return this.fromBytes(Kn(b),g)}assertRecovery(){let{recovery:b}=this;if(b==null)throw new Error("invalid recovery id: must be present");return b}addRecoveryBit(b){return new O(this.r,this.s,b)}recoverPublicKey(b){let{r:g,s:y}=this,p=this.assertRecovery(),m=p===2||p===3?g+d:g;if(!o.isValid(m))throw new Error("invalid recovery id: sig.r+curve.n != R.x");let E=o.toBytes(m),v=t.fromBytes(Ke(Ui((p&1)===0),E)),A=l.inv(m),M=K(be(b,void 0,"msgHash")),z=l.create(-M*A),F=l.create(y*A),L=t.BASE.mulAddUnsafe(z,v,F);if(L.is0())throw new Error("invalid recovery: point at infinify");return L.assertValidity(),L}hasHighS(){return ne(this.s)}toBytes(b=j.format){if(Ea(b),b==="der")return Kn(Qn.hexFromSig(this));let{r:g,s:y}=this,p=l.toBytes(g),m=l.toBytes(y);return b==="recovered"?(R(),Ke(Uint8Array.of(this.assertRecovery()),p,m)):Ke(p,m)}toHex(b){return ca(this.toBytes(b))}}Object.freeze(O.prototype),Object.freeze(O);let S=a.bits2int===void 0?function(b){if(b.length>8192)throw new Error("input is too large");let g=De(b),y=b.length*8-u;return y>0?g>>BigInt(y):g}:a.bits2int,K=a.bits2int_modN===void 0?function(b){return l.create(S(b))}:a.bits2int_modN,G=rn(u);function Q(I){return fa("num < 2^"+u,I,qe,G),l.toBytes(I)}function W(I,b){return be(I,void 0,"message"),b?be(n(I),void 0,"prehashed message"):I}function re(I,b,g){let{lowS:y,prehash:p,extraEntropy:m,format:E}=va(g,j);I=W(I,p);let v=K(I),A=l.fromBytes(b);if(!l.isValidNot0(A))throw new Error("invalid private key");let M=[Q(A),Q(v)];if(m!==!1){let P=m===!0?c(H.secretKey):m;M.push(be(P,void 0,"extraEntropy"))}let z=Ke(...M),F=v;function L(P){let q=S(P);if(!l.isValidNot0(q))return;let V=t.BASE.multiply(q).toAffine(),_=l.create(V.x);if(_===qe)return;let D;if(s!==void 0){let ie=De($n(s(h),d)),ve=l.inv(l.mul(ie,q)),he=l.mul(ie,F),te=l.mul(ie,A);D=l.create(ve*l.create(he+te*_))}else{let ie=Oi(q,d);D=l.create(ie*l.create(F+_*A))}if(D===qe)return;let Z=B(V.x,V.y,_),oe=D;return y&&ne(D)&&(oe=l.neg(D),Z^=1),new O(_,oe,U?void 0:Z)}return{seed:z,k2sig:L,format:E}}function Y(I,b,g={}){let{seed:y,k2sig:p,format:m}=re(I,b,g);return wi(n.outputLen,l.BYTES,i)(y,p).toBytes(m)}let J;function X(){if(J!==void 0)return J;let I=[],b=[[t.BASE,!0],[t.BASE,!1],[t.ZERO,!0]];for(let[g,y]of b)try{let p=g.toBytes(y).length;I.includes(p)||I.push(p)}catch{}return J=I}function ue(I,b,g,y={}){let{lowS:p,prehash:m,format:E}=va(y,j);g=be(g,void 0,"publicKey");let v=X();if(!v.includes(g.length))throw new RangeError(`"publicKey" expected Uint8Array of length ${v.join(" or ")}, got length=${g.length}`);if(b=W(b,m),!Ht(I)){let A=I instanceof O?", use sig.toBytes()":"";throw new TypeError("verify expects Uint8Array signature"+A)}x(I,E);try{let A=O.fromBytes(I,E),M=t.fromBytes(g);if(M.is0()||p&&A.hasHighS())return!1;let{r:z,s:F}=A,L=K(b),P=l.inv(F),q=l.create(L*P),V=l.create(z*P),_=t.BASE.mulAddUnsafe(q,M,V);if(_.is0())return!1;let D=_.toAffine();return!(l.create(D.x)!==z||E==="recovered"&&A.recovery!==B(D.x,D.y,z))}catch{return!1}}function fe(I,b,g={}){let{prehash:y}=va(g,j);return b=W(b,y),O.fromBytes(I,"recovered").recoverPublicKey(b).toBytes()}return Object.freeze({keygen:f,getPublicKey:C,getSharedSecret:k,utils:T,lengths:H,Point:t,sign:Y,verify:ue,recoverPublicKey:fe,Signature:O,hash:n})}var Ca={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},Jl={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]};var Yi=BigInt(2);function Ql(t){let e=Ca.p,r=BigInt(3),n=BigInt(6),a=BigInt(11),c=BigInt(22),i=BigInt(23),o=BigInt(44),l=BigInt(88),d=t*t*t%e,u=d*d*t%e,h=Le(u,r,e)*u%e,s=Le(h,r,e)*u%e,f=Le(s,Yi,e)*d%e,C=Le(f,a,e)*f%e,k=Le(C,c,e)*C%e,T=Le(k,o,e)*k%e,H=Le(T,l,e)*T%e,j=Le(H,o,e)*k%e,U=Le(j,r,e)*u%e,ne=Le(U,i,e)*C%e,$=Le(ne,n,e)*d%e,se=Le($,Yi,e);if(!Ta.eql(Ta.sqr(se),t))throw new Error("Cannot find square root");return se}var Ta=St(Ca.p,{sqrt:Ql}),Wl=Ki(Ca,{Fp:Ta,endo:Jl}),_t=Vi(Wl,en);var Ba=new Int32Array(new ArrayBuffer(64)),Gi=new Int32Array(32),$i=new Int32Array(new ArrayBuffer(20)),Zi=Int32Array.from([1732584193,4023233417,2562383102,271733878,3285377520]);function ed(t,e,r){t[e]=r,t[e+1]=r>>>8,t[e+2]=r>>>16,t[e+3]=r>>>24}function Aa(t,e){let r=t[0],n=r,a=t[1],c=a,i=t[2],o=i,l=t[3],d=l,u=t[4],h=u,s,f;s=(r+e[0]|0)+(a^(i^l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[5]|0)+(c^(o|~d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[1]|0)+(a^(i^l))|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[14]|0)+(c^(o|~d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[2]|0)+(a^(i^l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[7]|0)+(c^(o|~d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[3]|0)+(a^(i^l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[0]|0)+(c^(o|~d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[4]|0)+(a^(i^l))|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[9]|0)+(c^(o|~d))|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[5]|0)+(a^(i^l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[2]|0)+(c^(o|~d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[6]|0)+(a^(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[11]|0)+(c^(o|~d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[7]|0)+(a^(i^l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[4]|0)+(c^(o|~d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[8]|0)+(a^(i^l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[13]|0)+(c^(o|~d))|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[9]|0)+(a^(i^l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[6]|0)+(c^(o|~d))|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[10]|0)+(a^(i^l))|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[15]|0)+(c^(o|~d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[11]|0)+(a^(i^l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[8]|0)+(c^(o|~d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[12]|0)+(a^(i^l))|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[1]|0)+(c^(o|~d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[13]|0)+(a^(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[10]|0)+(c^(o|~d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[14]|0)+(a^(i^l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[3]|0)+(c^(o|~d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[15]|0)+(a^(i^l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[12]|0)+(c^(o|~d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[7]|0)+(l^a&(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[6]|0)+(c&d|o&~d)|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[4]|0)+(l^a&(i^l))|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[11]|0)+(c&d|o&~d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[13]|0)+(l^a&(i^l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[3]|0)+(c&d|o&~d)|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[1]|0)+(l^a&(i^l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[7]|0)+(c&d|o&~d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[10]|0)+(l^a&(i^l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[0]|0)+(c&d|o&~d)|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[6]|0)+(l^a&(i^l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[13]|0)+(c&d|o&~d)|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[15]|0)+(l^a&(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[5]|0)+(c&d|o&~d)|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[3]|0)+(l^a&(i^l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[10]|0)+(c&d|o&~d)|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[12]|0)+(l^a&(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[14]|0)+(c&d|o&~d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[0]|0)+(l^a&(i^l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[15]|0)+(c&d|o&~d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[9]|0)+(l^a&(i^l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[8]|0)+(c&d|o&~d)|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[5]|0)+(l^a&(i^l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[12]|0)+(c&d|o&~d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[2]|0)+(l^a&(i^l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[4]|0)+(c&d|o&~d)|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[14]|0)+(l^a&(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[9]|0)+(c&d|o&~d)|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[11]|0)+(l^a&(i^l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[1]|0)+(c&d|o&~d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[8]|0)+(l^a&(i^l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[2]|0)+(c&d|o&~d)|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[3]|0)+((a|~i)^l)|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[15]|0)+((c|~o)^d)|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[10]|0)+((a|~i)^l)|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[5]|0)+((c|~o)^d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[14]|0)+((a|~i)^l)|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[1]|0)+((c|~o)^d)|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[4]|0)+((a|~i)^l)|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[3]|0)+((c|~o)^d)|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[9]|0)+((a|~i)^l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[7]|0)+((c|~o)^d)|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[15]|0)+((a|~i)^l)|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[14]|0)+((c|~o)^d)|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[8]|0)+((a|~i)^l)|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[6]|0)+((c|~o)^d)|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[1]|0)+((a|~i)^l)|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[9]|0)+((c|~o)^d)|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[2]|0)+((a|~i)^l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[11]|0)+((c|~o)^d)|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[7]|0)+((a|~i)^l)|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[8]|0)+((c|~o)^d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[0]|0)+((a|~i)^l)|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[12]|0)+((c|~o)^d)|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[6]|0)+((a|~i)^l)|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[2]|0)+((c|~o)^d)|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[13]|0)+((a|~i)^l)|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[10]|0)+((c|~o)^d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[11]|0)+((a|~i)^l)|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[0]|0)+((c|~o)^d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[5]|0)+((a|~i)^l)|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[4]|0)+((c|~o)^d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[12]|0)+((a|~i)^l)|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[13]|0)+((c|~o)^d)|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[1]|0)+(a&l|i&~l)|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[8]|0)+(d^c&(o^d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[9]|0)+(a&l|i&~l)|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[6]|0)+(d^c&(o^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[11]|0)+(a&l|i&~l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[4]|0)+(d^c&(o^d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[10]|0)+(a&l|i&~l)|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[1]|0)+(d^c&(o^d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[0]|0)+(a&l|i&~l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[3]|0)+(d^c&(o^d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[8]|0)+(a&l|i&~l)|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[11]|0)+(d^c&(o^d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[12]|0)+(a&l|i&~l)|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[15]|0)+(d^c&(o^d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[4]|0)+(a&l|i&~l)|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[0]|0)+(d^c&(o^d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[13]|0)+(a&l|i&~l)|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[5]|0)+(d^c&(o^d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[3]|0)+(a&l|i&~l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[12]|0)+(d^c&(o^d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[7]|0)+(a&l|i&~l)|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[2]|0)+(d^c&(o^d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[15]|0)+(a&l|i&~l)|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[13]|0)+(d^c&(o^d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[14]|0)+(a&l|i&~l)|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[9]|0)+(d^c&(o^d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[5]|0)+(a&l|i&~l)|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[7]|0)+(d^c&(o^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[6]|0)+(a&l|i&~l)|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[10]|0)+(d^c&(o^d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[2]|0)+(a&l|i&~l)|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[14]|0)+(d^c&(o^d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[4]|0)+(a^(i|~l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[12]|0)+(c^(o^d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[0]|0)+(a^(i|~l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[15]|0)+(c^(o^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[5]|0)+(a^(i|~l))|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[10]|0)+(c^(o^d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[9]|0)+(a^(i|~l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[4]|0)+(c^(o^d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[7]|0)+(a^(i|~l))|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[1]|0)+(c^(o^d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[12]|0)+(a^(i|~l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[5]|0)+(c^(o^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[2]|0)+(a^(i|~l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[8]|0)+(c^(o^d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[10]|0)+(a^(i|~l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[7]|0)+(c^(o^d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[14]|0)+(a^(i|~l))|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[6]|0)+(c^(o^d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[1]|0)+(a^(i|~l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[2]|0)+(c^(o^d))|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[3]|0)+(a^(i|~l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[13]|0)+(c^(o^d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[8]|0)+(a^(i|~l))|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[14]|0)+(c^(o^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[11]|0)+(a^(i|~l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[0]|0)+(c^(o^d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[6]|0)+(a^(i|~l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[3]|0)+(c^(o^d))|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[15]|0)+(a^(i|~l))|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[9]|0)+(c^(o^d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[13]|0)+(a^(i|~l))|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[11]|0)+(c^(o^d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,f=(t[1]+i|0)+d|0,t[1]=(t[2]+l|0)+h|0,t[2]=(t[3]+u|0)+n|0,t[3]=(t[4]+r|0)+c|0,t[4]=(t[0]+a|0)+o|0,t[0]=f}function td(t,e,r,n){let a=0;for(;a+4<=e;a+=4)r[a>>>2]=t[a]|t[a+1]<<8|t[a+2]<<16|t[a+3]<<24;let c=0,i=0;for(;a<e;a++,i+=8)c|=t[a]<<i;r[a>>>2]=c|128<<i;let o=e>55;if(r[o?30:14]=e*8,n.set(Zi),Aa(n,r),o){for(let d=0;d<16;d++)r[d]=r[d+16];Aa(n,r)}let l=new Uint8Array(20);for(let d=0;d<5;d++)ed(l,4*d,n[d]);return l}function nd(t,e){try{return td(t,e,Gi,$i)}finally{let r=e>55?32:16;for(let n=0;n<r;n++)Gi[n]=0;for(let n=0;n<5;n++)$i[n]=0}}var Oa=class extends wt{constructor(){super(64,20,8,!0);N(this,"S",Zi.slice())}get(){return this.S}_cloneInto(r){return(r||(r=new this.constructor)).S.set(this.S),this._cloneIntoMeta(r)}process(r,n){for(let a=0;a<16;a++,n+=4)Ba[a]=r.getInt32(n,!0);Aa(this.S,Ba)}roundClean(){for(let r=0;r<16;r++)Ba[r]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let r=0;r<5;r++)this.S[r]=0}},rd=Wt(()=>new Oa);function ad(t){return Qt(t,119,nd)}var Xi=ad(rd);var od=t=>Object.freeze(t());function id(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in t&&t.BYTES_PER_ELEMENT===1}function sn(t){if(!id(t))throw new TypeError("Uint8Array expected")}function Wi(t){if(typeof t!="function")throw new TypeError("function expected");return!0}function es(t,e){if(typeof e!="string")throw new TypeError(`${t}: string expected`);return!0}function sd(t,e="number"){if(typeof t!="number")throw new TypeError(`${e}: expected number, got ${typeof t}`);if(!Number.isSafeInteger(t))throw new RangeError(`${e}: expected safe integer, got ${t}`)}function cd(...t){let e=c=>c,r=(c,i)=>o=>c(i(o)),n=t.map(c=>c.encode).reduceRight(r,e),a=t.map(c=>c.decode).reduce(r,e);return{encode:n,decode:a}}function ld(...t){return cd(...t)}var Ji=(()=>{try{let t=new TextDecoder;return t.decode(Uint8Array.of(65,48,43,127))==="A0+"?t:void 0}catch{return}})(),Ia=8192;function dd(t){let e=t.length;if(Ji!==void 0&&e>=12)return Ji.decode(t);if(e<=Ia)return String.fromCharCode.apply(null,t);let r="";for(let n=0;n<e;n+=Ia)r+=String.fromCharCode.apply(null,t.subarray(n,n+Ia));return r}function ud(t,e){let r=t.length;if(r>128)throw new Error("alphabet: max 128 letters");let n=new Uint8Array(r),a=new Int8Array(128).fill(-1);for(let c=0;c<r;c++){let i=t.charCodeAt(c);if(t.codePointAt(c)!==i||i>127)throw new Error("alphabet: single-char ASCII letters only");n[c]=i,a[i]=c}if(e!==void 0)for(let c of Object.keys(e)){let i=c.charCodeAt(0),o=a[e[c].charCodeAt(0)];if(c.length!==1||i>127||o===void 0||o===-1)throw new Error(`alphabet: invalid alias ${c}`);a[i]=o}return{encode:c=>{let i=new Uint8Array(c.length);for(let o=0;o<c.length;o++){let l=c[o],d=n[l];if(d===void 0)throw new Error(`alphabet.encode: invalid digit ${l}`);i[o]=d}return dd(i)},decode:c=>{es("decode",c);let i=c.length,o=new Uint8Array(i);for(let l=0;l<i;l++){let d=c.charCodeAt(l),u=d<128?a[d]:-1;if(u===-1)throw new Error(`Unknown letter "${c[l]}". Allowed: ${t}`);o[l]=u}return o}}}function fd(t,e){if(sd(t),t<=0)throw new RangeError(`checksum length must be positive: ${t}`);Wi(e);let r=e;return{encode(n){sn(n);let a=r(n).slice(0,t),c=new Uint8Array(n.length+t);return c.set(n),c.set(a,n.length),c},decode(n){sn(n);let a=n.slice(0,-t),c=n.slice(-t),i=r(a).slice(0,t);for(let o=0;o<t;o++)if(i[o]!==c[o])throw new Error("Invalid checksum");return a}}}var hd=656356768;var Qi=65536,pd=2048,gd=4096,md=(t,e)=>({encode:r=>{sn(r);let n=r.length;if(n===0)return new Uint8Array(0);if(n>=Qi)throw new Error("invalid length");let a=0;for(;a<n-1&&r[a]===0;)a++;let c=Math.ceil(n/2),i=new Uint16Array(c),o=n&1;o&&(i[0]=r[0]);for(let C=o,k=o;C<n;C+=2,k++)i[k]=r[C]<<8|r[C+1];let l=[],d=0;for(;d<c;){let C=0;for(let k=d;k<c;k++){let T=C*65536+i[k],H=Math.floor(T/e);C=T-H*e,i[k]=H,H===0&&k===d&&d++}l.push(C)}let u=l.length-1,h=u*5;for(let C=l[u];h++,!(C<t);C=Math.floor(C/t));let s=new Uint8Array(a+h),f=s.length-1;for(let C=0;C<u;C++){let k=l[C];for(let T=0;T<5;T++)s[f--]=k%t,k=Math.floor(k/t)}for(let C=l[u];f>=a;C=Math.floor(C/t))s[f--]=C%t;return s},decode:r=>{sn(r);let n=r.length;if(n===0)return new Uint8Array(0);if(n>=Qi)throw new Error("invalid length");let a=0;for(;a<n-1&&r[a]===0;)a++;let c=new Uint16Array(Math.ceil(n*6/16)+1),i=0,o=0,l=n%5||5;for(;o<n;){let s=0,f=1;for(let k=o+l;o<k;o++){let T=r[o];if(T>=t)throw new Error(`invalid integer: ${T}`);s=s*t+T,f*=t}l=5;let C=s;for(let k=0;k<i;k++){let T=c[k]*f+C;C=Math.floor(T/65536),c[k]=T-C*65536}for(;C>0;C=Math.floor(C/65536))c[i++]=C%65536}let d=i===0?1:i*2-(c[i-1]<256?1:0),u=new Uint8Array(a+d),h=u.length-1;for(let s=0;s<i;s++){let f=c[s];u[h--]=f&255,h>=a&&(u[h--]=f>>8)}return u}}),bd=(t,e)=>{let r=ud(e);return{encode(n){if(sn(n),n.length>pd)throw new Error("invalid length");return r.encode(t.encode(n))},decode(n){if(es("baseN.decode",n),n.length>gd)throw new Error("invalid length");return t.decode(r.decode(n))}}},yd=md(58,hd);var wd=t=>bd(yd,t),kd=od(()=>wd("123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"));var er=t=>{Wi(t);let e=t;return ld(fd(4,r=>e(e(r))),kd)};var cn=_t.Point,jt=cn.Fn,Na=er(en),xd=Uint8Array.from("Bitcoin seed".split(""),t=>t.charCodeAt(0)),Ha={private:76066276,public:76067358},tr=2147483648,La=255,vd=t=>Xi(en(t)),Ed=t=>bt(t).getUint32(0,!1),rt=(t,e="number")=>{if(typeof t!="number")throw new TypeError(`"${e}" expected number, got type=${typeof t}`);if(!Number.isSafeInteger(t)||t<0||t>2**32-1)throw new RangeError(`"${e}" expected integer in range 0..2**32-1, got ${t}`);let r=new Uint8Array(4);return bt(r).setUint32(0,t,!1),r},Ma=(t,e="versions")=>{if(!(typeof t=="object"&&t!==null))throw new Error("versions must be an object");return rt(t.private,`${e}.private`),rt(t.public,`${e}.public`),t},nr=class t{constructor(e){N(this,"versions");N(this,"depth",0);N(this,"index",0);N(this,"parentFingerprint",0);N(this,"_chainCode",null);N(this,"_privateKey");N(this,"_publicKey");N(this,"_pubHash");if(!e||typeof e!="object")throw new Error("HDKey.constructor must not be called directly");let r=e.depth??0,n=e.index??0,a=e.parentFingerprint??0;if(!Number.isSafeInteger(r)||r<0||r>La)throw new RangeError("HDKey: depth must be an integer in range 0..255");if(rt(n,"index"),rt(a,"parentFingerprint"),r===0&&(n!==0||a!==0))throw new Error("HDKey: zero depth with non-zero index/parent fingerprint");if(this.versions=e.versions?Ma(e.versions):Ha,this.depth=r,e.chainCode&&xe(e.chainCode,32),this._chainCode=e.chainCode?Uint8Array.from(e.chainCode):null,this.index=n,this.parentFingerprint=a,e.publicKey&&e.privateKey)throw new Error("HDKey: publicKey and privateKey at same time.");if(e.privateKey){if(!_t.utils.isValidSecretKey(e.privateKey))throw new Error("Invalid private key");this._privateKey=Uint8Array.from(e.privateKey),this._publicKey=_t.getPublicKey(this._privateKey,!0)}else if(e.publicKey)this._publicKey=cn.fromBytes(e.publicKey).toBytes(!0);else throw new Error("HDKey: no public or private key provided");this._pubHash=vd(this._publicKey)}get fingerprint(){if(!this._pubHash)throw new Error("No publicKey set!");return Ed(this._pubHash)}get identifier(){return this._pubHash?Uint8Array.from(this._pubHash):void 0}get pubKeyHash(){return this._pubHash?Uint8Array.from(this._pubHash):void 0}get privateKey(){return this._privateKey?Uint8Array.from(this._privateKey):null}get publicKey(){return this._publicKey?Uint8Array.from(this._publicKey):null}get chainCode(){return this._chainCode?Uint8Array.from(this._chainCode):null}get privateExtendedKey(){let e=this._privateKey;if(!e)throw new Error("No private key");return Na.encode(this.serialize(this.versions.private,yt(Uint8Array.of(0),e)))}get publicExtendedKey(){if(!this._publicKey)throw new Error("No public key");return Na.encode(this.serialize(this.versions.public,this._publicKey))}static fromMasterSeed(e,r=Ha){if(xe(e),r=Ma(r),8*e.length<128||8*e.length>512)throw new RangeError("HDKey: seed length must be between 128 and 512 bits; 256 bits is advised, got "+e.length);let n=on(sa,xd,e),a=n.slice(0,32),c=n.slice(32);return new t({versions:r,chainCode:c,privateKey:a})}static fromExtendedKey(e,r=Ha){r=Ma(r);let n=Na.decode(e);if(n.length!==78)throw new Error(`HDKey: invalid extended key length: expected 78 bytes, got ${n.length}`);let a=bt(n),c=a.getUint32(0,!1),i={versions:r,depth:n[4],parentFingerprint:a.getUint32(5,!1),index:a.getUint32(9,!1),chainCode:n.slice(13,45)},o=n.slice(45),l=o[0]===0;if(c!==r[l?"private":"public"])throw new Error("Version mismatch");return l?new t({...i,privateKey:o.slice(1)}):new t({...i,publicKey:o})}static fromJSON(e){return t.fromExtendedKey("xpriv"in e?e.xpriv:e.xpub)}derive(e){if(!/^[mM]'?/.test(e))throw new Error('Path must start with "m" or "M"');if(/^[mM]'?$/.test(e))return this;let r=e.replace(/^[mM]'?\//,"").split("/");if(r.length>La-this.depth)throw new Error("HDKey: path exceeds the serializable depth 255");let n=this;for(let a of r){let c=/^(\d+)('?)$/.exec(a),i=c&&c[1];if(!c||c.length!==3||typeof i!="string")throw new Error("invalid child index: "+a);let o=+i;if(!Number.isSafeInteger(o)||o>=tr)throw new Error("Invalid index");c[2]==="'"&&(o+=tr),n=n.deriveChild(o)}return n}deriveChild(e){return this._deriveChild(e)}_deriveChild(e,r){if(!this._publicKey||!this._chainCode)throw new Error("No publicKey or chainCode set");let n=rt(e,"index");if(e>=tr){let u=this._privateKey;if(!u)throw new Error("Could not derive hardened child key");n=yt(Uint8Array.of(0),u,n)}else n=yt(this._publicKey,n);let a=r||on(sa,this._chainCode,n);xe(a,64);let c=a.slice(0,32),i=a.slice(32),o={versions:this.versions,chainCode:i,depth:this.depth+1,parentFingerprint:this.fingerprint,index:e};if(o.depth>La)throw new Error("HDKey: depth exceeds the serializable value 255");let l=()=>{let u=this._privateKey?4294967295:tr-1;if(e>=u)throw new Error(`HDKey: cannot retry child derivation at index ${e}`);return this.deriveChild(e+1)},d=jt.fromBytes(c,!0);if(!jt.isValid(d))return l();if(this._privateKey){let u=jt.create(jt.fromBytes(this._privateKey)+d);if(!jt.isValidNot0(u))return l();o.privateKey=jt.toBytes(u)}else{let u=cn.fromBytes(this._publicKey),h=d===0n?u:u.add(cn.BASE.multiply(d));if(h.equals(cn.ZERO))return l();o.publicKey=h.toBytes(!0)}return new t(o)}sign(e){if(!this._privateKey)throw new Error("No privateKey set!");return xe(e,32),_t.sign(e,this._privateKey,{prehash:!1})}verify(e,r){if(xe(e,32),xe(r,64),!this._publicKey)throw new Error("No publicKey set!");return _t.verify(r,e,this._publicKey,{prehash:!1})}wipePrivateData(){return this._privateKey&&(this._privateKey.fill(0),this._privateKey=void 0),this}toJSON(){return this.toPrivateJSON()}toPrivateJSON(){return{xpriv:this.privateExtendedKey,xpub:this.publicExtendedKey}}serialize(e,r){if(!this._chainCode)throw new Error("No chainCode set");return xe(r,33),yt(rt(e,"version"),new Uint8Array([this.depth]),rt(this.parentFingerprint,"parentFingerprint"),rt(this.index,"index"),this._chainCode,r)}};var Td=t=>t/2**32|0,Cd=t=>t>>>0;function ts(t,e,r,n){let a=Td(r),c=Cd(r);t.setUint32(e,n?c:a,n),t.setUint32(e+4,n?a:c,n)}function rr(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in t&&t.BYTES_PER_ELEMENT===1}var ln=t=>t?`"${t}" `:"";function Oe(t,e=""){if(typeof t!="number")throw new TypeError(ln(e)+"expected number, got "+typeof t);if(!Number.isSafeInteger(t)||t<0)throw new RangeError(ln(e)+"expected integer >= 0, got "+t);return t}function ar(t,e="outputLen"){if(Oe(t,e),t>=2**29)throw new RangeError(ln(e)+"expected fewer than 2^29 bytes");return t}function rs(t,e=""){if(typeof t!="boolean")throw new TypeError(ln(e)+"expected boolean, got type="+typeof t);return t}function ze(t,e,r=""){if(rr(t)&&(e===void 0||t.length===e))return t;e!==void 0&&Oe(e,"length");let n=rr(t),a=e!==void 0?` of length ${e}`:"",c=n?`length=${t.length}`:`type=${typeof t}`,i=ln(r)+"expected Uint8Array"+a+", got "+c;throw n?new RangeError(i):new TypeError(i)}function or(t){if(typeof t!="function"||typeof t.create!="function")throw new TypeError("expected hash wrapped by utils.createHasher");if(Object.prototype.hasOwnProperty.call(t,"tupleMode")&&t.tupleMode)throw new TypeError("expected a byte-stream hash");if(Oe(t.outputLen),Oe(t.blockLen),t.outputLen<1||t.blockLen<1)throw new Error("hash blockLen / outputLen must be >= 1")}function vt(t,e=!0){if(e!==!0&&e!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof e);if(t.destroyed)throw new Error("hash was destroyed");if(e&&t.finished)throw new Error("digest() was already called")}function ir(t,e){ze(t,void 0,"output");let r=e.outputLen;if(!(t.length>=r))throw new RangeError('"output" expected length >= '+r)}function dn(...t){for(let e=0;e<t.length;e++)t[e].fill(0)}function Sa(t){return new DataView(t.buffer,t.byteOffset,t.byteLength)}var as=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",Bd=Array.from({length:256},(t,e)=>e.toString(16).padStart(2,"0"));function sr(t){if(ze(t),as)return t.toHex();let e=[],r="";for(let n of t)e.push(Bd[n]),e.length===4096&&(r+=e.join(""),e.length=0);return r+e.join("")}function ns(t){return t>=48&&t<=57?t-48:t>=65&&t<=70?t-55:t>=97&&t<=102?t-87:void 0}function Ra(t){if(typeof t!="string")throw new TypeError("hex string expected, got "+typeof t);if(as)try{return Uint8Array.fromHex(t)}catch(a){throw a instanceof SyntaxError?new RangeError(a.message):a}let e=t.length,r=e/2;if(e%2)throw new RangeError("hex string expected, got unpadded hex of length "+e);let n=new Uint8Array(r);for(let a=0,c=0;a<r;a++,c+=2){let i=ns(t.charCodeAt(c)),o=ns(t.charCodeAt(c+1));if(i===void 0||o===void 0){let l=t[c]+t[c+1];throw new RangeError('hex string expected, got non-hex character "'+l+'" at index '+c)}n[a]=i*16+o}return n}function os(...t){let e=0;for(let n=0;n<t.length;n++){let a=t[n];ze(a),e+=a.length}let r=new Uint8Array(e);for(let n=0,a=0;n<t.length;n++){let c=t[n];r.set(c,a),a+=c.length}return r}function is(t,e){try{return ar(t.outputLen),t.update(e).digest()}catch(r){throw t.destroy(),r}}function ss(t){let e;try{return e=new Uint8Array(ar(t.outputLen)),t.digestInto(e),e}catch(r){throw e&&dn(e),t.destroy(),r}}function cr(t,e,r,n=!1){let a=Uint8Array.prototype,c=Object.getPrototypeOf,i=ArrayBuffer.isView,o=Object.prototype.hasOwnProperty,l=Object.getOwnPropertyDescriptor(c(a),Symbol.toStringTag).get;return Object.freeze(Object.assign((u,h)=>n&&h!==void 0||!i(u)||c(u)!==a||l.call(u)!=="Uint8Array"||o.call(u,"length")||o.call(u,"buffer")||o.call(u,"byteOffset")||o.call(u,"byteLength")||u.length>e?t(u,h):r(u,u.length),t))}function Ad(t,e,r){let n=e(void 0);return t.outputLen=n.outputLen,t.blockLen=n.blockLen,t.canXOF=n.canXOF,t.create=a=>e(a),r&&Object.assign(t,r),Object.freeze(t)}function lr(t,e){return Ad((n,a)=>{let c=t(a);try{return c.update(n).digest()}catch(i){throw c.destroy(),i}},t,e)}function cs(t=32){Oe(t,"bytesLength");let e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");if(t>65536)throw new RangeError(`"bytesLength" expected <= 65536, got ${t}`);return e.getRandomValues(new Uint8Array(t))}var ls=t=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,t])});var Dt=class{constructor(e,r,n,a){N(this,"blockLen");N(this,"outputLen");N(this,"canXOF",!1);N(this,"padOffset");N(this,"isLE");N(this,"buffer");N(this,"view");N(this,"finished",!1);N(this,"length",0);N(this,"pos",0);N(this,"destroyed",!1);Oe(e,"blockLen"),Oe(r,"outputLen"),Oe(n,"padOffset"),rs(a,"isLE"),this.blockLen=e,this.outputLen=r,this.padOffset=n,this.isLE=a,this.buffer=new Uint8Array(e),this.view=Sa(this.buffer)}update(e){vt(this),ze(e);let{view:r,buffer:n,blockLen:a}=this,c=e.length,i=!1;for(let o=0;o<c;){let l=Math.min(a-this.pos,c-o);if(l===a){if(c-o<2*a&&e.byteLength-o>=a){n.set(c===a?e:e.subarray(o,o+a)),this.process(r,0),n.fill(0),o+=a,i=!0;continue}let d=Sa(e);for(;a<=c-o;o+=a)this.process(d,o);i=!0;continue}n.set(o===0&&l===c?e:e.subarray(o,o+l),this.pos),this.pos+=l,o+=l,this.pos===a&&(this.process(r,0),this.pos=0,i=!0)}return this.length+=e.length,i&&this.roundClean(),this}digestInto(e){vt(this),ir(e,this),this.finished=!0;let{buffer:r,view:n,blockLen:a,isLE:c}=this,{pos:i}=this;r[i++]=128,r.fill(0,i),this.padOffset>a-i&&(this.process(n,0),r.fill(0)),ts(n,a-8,this.length*8,c),this.process(n,0),this.roundClean();let o=this.outputLen,l=o/4,d=this.get();if(o%4||l>d.length)throw new Error("invalid outputLen");for(let u=0,h=0;u<l;u++,h+=4){let s=d[u];c?(e[h]=s,e[h+1]=s>>>8,e[h+2]=s>>>16,e[h+3]=s>>>24):(e[h]=s>>>24,e[h+1]=s>>>16,e[h+2]=s>>>8,e[h+3]=s)}}digest(){let{buffer:e,outputLen:r}=this;this.digestInto(e);let n=e.slice(0,r);return this.destroy(),n}_cloneIntoMeta(e){let{buffer:r,length:n,finished:a,destroyed:c,pos:i}=this;return e.destroyed=c,e.finished=a,e.length=n,e.pos=i,i&&e.buffer.set(r),e}clone(){return this._cloneInto()}};function _a(t,e,r){let n=0;for(let a=2,c=0;c<t.length;a++){let i=2;for(;a%i;)i++;if(i===a){let o=e(a)%1*4294967296|0;t[c++]=o,n=(n<<5)-n+o|0}}if(n!==r)throw new Error("invalid SHA2 constants");return t}var ja=_a(new Uint32Array(8),Math.sqrt,-1516613119);var ds=_a(new Int32Array(64),Math.cbrt,-366505483),dr=new Int32Array(new ArrayBuffer(64)),Da=!1;function Od(t,e,r){t[e]=r>>>24,t[e+1]=r>>>16,t[e+2]=r>>>8,t[e+3]=r}var Id=new Int32Array(8);function us(t,e){let r=t[0],n=t[1],a=t[2],c=t[3],i=t[4],o=t[5],l=t[6],d=t[7],u=0,h=0;for(let s=0;s<64;s+=2){let f=s&15,C=e[f];if(s>=16){let H=e[f+1&15],j=e[f+14&15];C=(C+((H>>>7|H<<25)^(H>>>18|H<<14)^H>>>3)|0)+(e[f+9&15]+((j>>>17|j<<15)^(j>>>19|j<<13)^j>>>10)|0)|0,e[f]=C}u=((d+ds[s]|0)+C|0)+(l^i&(o^l))|0,u=u+((i>>>6|i<<26)^(i>>>11|i<<21)^(i>>>25|i<<7))|0,h=((r>>>2|r<<30)^(r>>>13|r<<19)^(r>>>22|r<<10))+(r&n^a&(r^n))|0,d=l,l=o,o=i,i=c+u|0,c=a,a=n,n=r,r=u+h|0;let k=s+1&15,T=e[k];if(s>=16){let H=e[k+1&15],j=e[k+14&15];T=(T+((H>>>7|H<<25)^(H>>>18|H<<14)^H>>>3)|0)+(e[k+9&15]+((j>>>17|j<<15)^(j>>>19|j<<13)^j>>>10)|0)|0,e[k]=T}u=((d+ds[s+1]|0)+T|0)+(l^i&(o^l))|0,u=u+((i>>>6|i<<26)^(i>>>11|i<<21)^(i>>>25|i<<7))|0,h=((r>>>2|r<<30)^(r>>>13|r<<19)^(r>>>22|r<<10))+(r&n^a&(r^n))|0,d=l,l=o,o=i,i=c+u|0,c=a,a=n,n=r,r=u+h|0}t[0]=r+t[0]|0,t[1]=n+t[1]|0,t[2]=a+t[2]|0,t[3]=c+t[3]|0,t[4]=i+t[4]|0,t[5]=o+t[5]|0,t[6]=l+t[6]|0,t[7]=d+t[7]|0}function Nd(t,e,r,n,a,c){c.set(r);for(let o=0;;o+=64){let l=Math.min(64,Math.max(0,e-o)),d=0;for(;d+4<=l;d+=4){let f=o+d;a[d>>>2]=t[f]<<24|t[f+1]<<16|t[f+2]<<8|t[f+3]}for(let f=d>>>2;f<16;f++)a[f]=0;let u=0,h=24;for(;d<l;d++,h-=8)u|=t[o+d]<<h;e>=o&&l<64&&(a[d>>>2]=u|128<<h);let s=e-o<56;if(s&&(a[15]=e*8),us(c,a),s)break}let i=new Uint8Array(n);for(let o=0;o<n;o+=4)Od(i,o,c[o>>>2]);return i}function Hd(t,e,r,n){let a=!Da,c=a?dr:new Int32Array(16),i=a?Id:new Int32Array(8);a&&(Da=!0);try{return Nd(t,e,r,n,c,i)}finally{for(let o=0;o<16;o++)c[o]=0;for(let o=0;o<8;o++)i[o]=0;a&&(Da=!1)}}function Ld(t,e){let r=t.outputLen;return cr(t,119,(n,a)=>Hd(n,a,e,r))}var za=class extends Dt{constructor(r,n){super(64,r,8,!1);N(this,"S");let a=new Int32Array(8);a.set(n),this.S=a}get(){return this.S}_cloneInto(r){return(r||(r=new this.constructor)).S.set(this.S),this._cloneIntoMeta(r)}process(r,n){for(let a=0;a<16;a++,n+=4)dr[a]=r.getInt32(n,!1);us(this.S,dr)}roundClean(){for(let r=0;r<16;r++)dr[r]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let r=0;r<8;r++)this.S[r]=0}},Pa=class extends za{constructor(){super(32,ja)}};var at=Ld(lr(()=>new Pa,ls(1)),ja);function fr(t,e,r=()=>{}){if(!Array.isArray(t))throw new TypeError(`"${e}" expected array, got type=${typeof t}`);for(let n=0;n<t.length;n++)r(t[n],`${e}[${n}]`);return t}var we=(t,e,r)=>ze(t,e,r),st=Oe;function ps(t,e=""){if(typeof t!="string"){let r=e&&`"${e}" `;throw new TypeError(r+"expected string, got type="+typeof t)}return t}function ot(t,e="object"){if(t===null||typeof t!="object"||Array.isArray(t)||ArrayBuffer.isView(t)||Object.prototype.toString.call(t)!=="[object Object]")throw new TypeError(e==="object"?"expected valid options object":`"${e}" expected object, got type=${typeof t}`);return t}var fs=(t,e)=>Object.prototype.hasOwnProperty.call(t,e);function ge(t,e){let r=t;if(fs(r,e))return t[e];if(e in r){for(let n=Object.getPrototypeOf(r);n!==null;n=Object.getPrototypeOf(n))if(fs(n,e)){if(n===Object.prototype)return;throw new TypeError(`param "${String(e)}" is invalid: expected own property`)}}}function Et(t,e){if(typeof t!="function")throw new TypeError(`"${e}" is invalid: expected function, got ${typeof t}`);return t}var Fa=sr,Ve=(...t)=>os(...t),hr=t=>Ra(t),zt=rr,pr=t=>cs(t),ur=BigInt(0),hs=BigInt(1),Md=t=>t?`"${t}" `:"";function Ie(t,e=""){if(typeof t!="boolean")throw new TypeError(Md(e)+"expected boolean, got type="+typeof t);return t}function gr(t){if(typeof t=="bigint"){if(!it(t))throw new RangeError("positive bigint expected, got "+t)}else st(t);return t}function un(t,e=""){if(typeof t!="number"){let r=e&&`"${e}" `;throw new TypeError(r+"expected number, got type="+typeof t)}if(!Number.isSafeInteger(t)){let r=e&&`"${e}" `;throw new RangeError(r+"expected safe integer, got "+t)}}function fn(t){let e=gr(t).toString(16);return e.length&1?"0"+e:e}function gs(t){if(typeof t!="string")throw new TypeError("hex string expected, got "+typeof t);return t===""?ur:BigInt("0x"+t)}function Pe(t){return gs(sr(t))}function Ka(t){return gs(sr(Sd(ze(t)).reverse()))}function mr(t,e){if(Oe(e),e===0)throw new Error("zero output length is invalid");t=gr(t);let r=e*2,n=t.toString(16);if(n.length>r)throw new RangeError("number is too large");return Ra(n.padStart(r,"0"))}function Ua(t,e){return mr(t,e).reverse()}function Sd(t){return Uint8Array.from(we(t))}function it(t){return typeof t=="bigint"&&ur<=t}function qa(t,e,r){return it(t)&&it(e)&&it(r)&&e<=t&&t<r}function Va(t,e,r,n){if(!qa(e,r,n))throw new RangeError("expected valid "+t+": "+r+" <= n < "+n+", got "+e)}function Pt(t){if(t<ur)throw new Error("expected non-negative bigint, got "+t);return t===ur?0:t.toString(2).length}var hn=t=>(st(t,"n"),(hs<<BigInt(t))-hs);function ms(t,e,r){if(Oe(t,"hashLen"),Oe(e,"qByteLen"),typeof r!="function")throw new TypeError("hmacFn must be a function");let n=T=>new Uint8Array(T),a=Uint8Array.of(),c=Uint8Array.of(0),i=Uint8Array.of(1),o=1e3,l=n(t),d=n(t),u=0,h=()=>{l.fill(1),d.fill(0),u=0},s=(...T)=>r(d,Ve(l,...T)),f=(T=a)=>{d=s(c,T),l=s(),T.length!==0&&(d=s(i,T),l=s())},C=()=>{if(u++>=o)throw new Error("drbg: tried max amount of iterations");let T=0,H=[];for(;T<e;){l=s();let j=l.slice();H.push(j),T+=l.length}return Ve(...H)};return(T,H)=>{h(),f(T);let j;for(;(j=H(C()))===void 0;)f();return h(),j}}function je(t,e={},r={},n="object"){ot(t,n),ot(e,"fields"),ot(r,"optFields");function a(i,o,l){let d=n==="object"?`param "${String(i)}"`:`"${n}.${String(i)}"`,u;if(!l&&o==="function")u=t[i];else try{u=ge(t,i)}catch{throw new TypeError(`${d} is invalid: expected own property`)}if(l&&u===void 0)return;let h=typeof u;if(h!==o||u===null)throw new TypeError(`${d} is invalid: expected ${o}, got ${h}`)}let c=(i,o)=>Object.entries(i).forEach(([l,d])=>a(l,d,o));c(e,!1),c(r,!0)}var ke=BigInt(0),de=BigInt(1),ct=BigInt(2),ks=BigInt(3),Ya=BigInt(4),xs=BigInt(5),Rd=BigInt(7),vs=BigInt(8),_d=BigInt(9),jd=BigInt(15),Es=BigInt(16),Dd=BigInt("0x10000000000000000");function Me(t,e){if(e<=ke)throw new Error("mod: expected positive modulus, got "+e);let r=t%e;return r>=ke?r:e+r}function Ts(t,e,r){if(r<=de)throw new Error("pow: expected modulus > 1, got "+r);if(typeof e!="bigint")throw new TypeError("invalid exponent: expected bigint, got "+typeof e);if(e<ke)throw new Error("invalid exponent, negatives unsupported");if(e===ke)return de;if(e===de)return t;let n=t%r;if(n<ke&&(n+=r),e<Dd){let o=de;for(;e>ke;)e&de&&(o=o*n%r),n=n*n%r,e>>=de;return o}let a=[];for(;e>ke;)a.push(Number(e&jd)),e>>=Ya;let c=new Array(16);c[0]=de,c[1]=n;for(let o=2;o<16;o++)c[o]=c[o-1]*n%r;let i=c[a[a.length-1]];for(let o=a.length-2;o>=0;o--){i=i*i%r,i=i*i%r,i=i*i%r,i=i*i%r;let l=a[o];l!==0&&(i=i*c[l]%r)}return i}function Se(t,e,r){if(r<=de)throw new Error("pow2: expected modulus > 1, got "+r);if(e<ke)throw new Error("pow2: expected non-negative exponent, got "+e);let n=t;for(;e-- >ke;)n*=n,n%=r;return n}function bs(t,e){if(t===ke)throw new Error("invert: expected non-zero number");if(e<=de)throw new Error("invert: expected modulus > 1, got "+e);let r=Me(t,e),n=e,a=ke,c=de;for(;r!==ke;){let o=n/r,l=n-r*o,d=a-c*o;n=r,r=l,a=c,c=d}if(n!==de)throw new Error("invert: does not exist");return Me(a,e)}function Cs(t,e){if(e<=de)throw new Error("invertCt: expected prime modulus > 1, got "+e);let r=Me(t,e);if(r===ke)throw new Error("invertCt: expected non-zero number");let n=Ts(r,e-ct,e);if(Me(r*n,e)!==de)throw new Error("invertCt: does not exist");return n}function Ga(t,e,r){let n=t;if(!n.eql(n.sqr(e),r))throw new Error("Cannot find square root")}function $a(t,e){if((t&de)===ke)throw new Error(e+": expected odd modulus, got "+t)}function Bs(t,e){let r=t,n=(r.ORDER+de)/Ya,a=r.pow(e,n);return Ga(r,a,e),a}function zd(t,e){let r=t,n=(r.ORDER-xs)/vs,a=r.mul(e,ct),c=r.pow(a,n),i=r.mul(e,c),o=r.mul(r.mul(i,ct),c),l=r.mul(i,r.sub(o,r.ONE));return Ga(r,l,e),l}function Pd(t){let e=Kt(t),r=As(t),n=r(e,e.neg(e.ONE)),a=r(e,n),c=r(e,e.neg(n)),i=(t+Rd)/Es;return((o,l)=>{let d=o,u=d.pow(l,i),h=d.mul(u,n),s=d.mul(u,a),f=d.mul(u,c),C=d.eql(d.sqr(h),l),k=d.eql(d.sqr(s),l);u=d.cmov(u,h,C),h=d.cmov(f,s,k);let T=d.eql(d.sqr(h),l),H=d.cmov(u,h,T);return Ga(d,H,l),H})}function As(t){if(t<ks)throw new Error("sqrt is not defined for small field");$a(t,"tonelliShanks");let e=t-de,r=0;for(;e%ct===ke;)e/=ct,r++;let n=ct,a=Kt(t);for(;ys(a,n)===1;)if(n++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(r===1)return Bs;let c=a.pow(n,e),i=(e+de)/ct;return function(l,d){let u=l;if(u.is0(d))return d;if(ys(u,d)!==1)throw new Error("Cannot find square root");let h=r,s=u.mul(u.ONE,c),f=u.pow(d,e),C=u.pow(d,i);for(;!u.eql(f,u.ONE);){if(u.is0(f))throw new Error("Cannot find square root: probably non-prime P");let k=1,T=u.sqr(f);for(;!u.eql(T,u.ONE);)if(k++,T=u.sqr(T),k===h)throw new Error("Cannot find square root");let H=de<<BigInt(h-k-1),j=u.pow(s,H);h=k,s=u.sqr(j),f=u.mul(f,s),C=u.mul(C,j)}return C}}function Fd(t){return $a(t,"Fp.sqrt"),t%Ya===ks?Bs:t%vs===xs?zd:t%Es===_d?Pd(t):As(t)}var Kd=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function Ft(t){if(ot(t,"field"),typeof t.ORDER!="bigint")throw new TypeError('param "ORDER" is invalid: expected bigint, got '+typeof t.ORDER);un(t.BYTES,"BYTES"),un(t.BITS,"BITS");for(let e of Kd)Et(t[e],"field."+e);if(t.BYTES<1||t.BITS<1)throw new Error("invalid field: expected BYTES/BITS > 0");if(t.ORDER<=de)throw new Error("invalid field: expected ORDER > 1, got "+t.ORDER);return t}function Za(t,e,r=!1){Ft(t),fr(e,"nums"),Ie(r,"passZero");let n=t,a=new Array(e.length).fill(r?n.ZERO:void 0),c=e.reduce((o,l,d)=>n.is0(l)?o:(a[d]=o,n.mul(o,l)),n.ONE),i=n.inv(c);return e.reduceRight((o,l,d)=>n.is0(l)?o:(a[d]=n.mul(o,a[d]),n.mul(o,l)),i),a}function ys(t,e){Ft(t);let r=t;$a(r.ORDER,"FpLegendre");let n=(r.ORDER-de)/ct,a=r.pow(e,n),c=r.eql(a,r.ONE),i=r.eql(a,r.ZERO),o=r.eql(a,r.neg(r.ONE));if(!c&&!i&&!o)throw new Error("invalid Legendre symbol result");return c?1:i?0:-1}function Ud(t,e){if(e!==void 0&&st(e),t<=ke)throw new Error("invalid n length: expected positive n, got "+t);if(e!==void 0&&e<1)throw new Error("invalid n length: expected positive bit length, got "+e);let r=Pt(t);if(e!==void 0&&e<r)throw new Error(`invalid n length: expected nBitLength (${e}) >= bitLen(n) (${r})`);let n=e!==void 0?e:r,a=Math.ceil(n/8);return{nBitLength:n,nByteLength:a}}var ws=new WeakMap,br=class{constructor(e,r={}){N(this,"ORDER");N(this,"BITS");N(this,"BYTES");N(this,"isLE");N(this,"ZERO",ke);N(this,"ONE",de);N(this,"_lengths");N(this,"_mod");if(e<=de)throw new Error("invalid field: expected ORDER > 1, got "+e);let n;this.isLE=!1,je(r,{},{BITS:"number",sqrt:"function",isLE:"boolean",allowedLengths:"object",modFromBytes:"boolean"});let a=ge(r,"BITS"),c=ge(r,"sqrt"),i=ge(r,"isLE"),o=ge(r,"allowedLengths"),l=ge(r,"modFromBytes");typeof a=="number"&&(n=a),typeof c=="function"&&Object.defineProperty(this,"sqrt",{value:c,enumerable:!0}),typeof i=="boolean"&&(this.isLE=i),o&&(this._lengths=Object.freeze(o.slice())),typeof l=="boolean"&&(this._mod=l);let{nBitLength:d,nByteLength:u}=Ud(e,n);if(u>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=e,this.BITS=d,this.BYTES=u,Object.freeze(this)}create(e){return Me(e,this.ORDER)}isValid(e){if(typeof e!="bigint")throw new TypeError("invalid field element: expected bigint, got "+typeof e);return ke<=e&&e<this.ORDER}is0(e){return e===ke}isValidNot0(e){return!this.is0(e)&&this.isValid(e)}isOdd(e){return(e&de)===de}neg(e){return Me(-e,this.ORDER)}eql(e,r){return e===r}sqr(e){return Me(e*e,this.ORDER)}add(e,r){return Me(e+r,this.ORDER)}sub(e,r){return Me(e-r,this.ORDER)}mul(e,r){return Me(e*r,this.ORDER)}pow(e,r){return Ts(e,r,this.ORDER)}div(e,r){return Me(e*bs(r,this.ORDER),this.ORDER)}sqrN(e){return e*e}addN(e,r){return e+r}subN(e,r){return e-r}mulN(e,r){return e*r}inv(e){return bs(e,this.ORDER)}sqrt(e){let r=ws.get(this);return r||ws.set(this,r=Fd(this.ORDER)),r(this,e)}toBytes(e){return this.isLE?Ua(e,this.BYTES):mr(e,this.BYTES)}fromBytes(e,r=!1){we(e),Ie(r,"skipValidation");let{_lengths:n,BYTES:a,isLE:c,ORDER:i,_mod:o}=this;if(n){if(e.length<1||!n.includes(e.length)||e.length>a)throw new Error("Field.fromBytes: expected "+n+" bytes, got "+e.length);let d=new Uint8Array(a);d.set(e,c?0:d.length-e.length),e=d}if(e.length!==a)throw new Error("Field.fromBytes: expected "+a+" bytes, got "+e.length);let l=c?Ka(e):Pe(e);if(o&&(l=Me(l,i)),!r&&!this.isValid(l))throw new Error("invalid field element: outside of range 0..ORDER");return l}invertBatch(e){return Za(this,e,!0)}cmov(e,r,n){return Ie(n,"condition"),n?r:e}};function Kt(t,e={}){return Object.freeze(br.prototype),new br(t,e)}function Os(t){if(typeof t!="bigint")throw new Error("field order must be bigint");if(t<=de)throw new Error("field order must be greater than 1");let e=Pt(t-de);return Math.ceil(e/8)}function yr(t){let e=Os(t);return e+Math.ceil(e/2)}function wr(t,e,r=!1){we(t),Ie(r,"isLE");let n=t.length,a=Os(e),c=Math.max(yr(e),16);if(n<c||n>1024)throw new Error("expected "+c+"-1024 bytes of input, got "+n);let i=r?Ka(t):Pe(t),o=Me(i,e-de)+de;return r?Ua(o,a):mr(o,a)}var Qa=BigInt(0),pn=BigInt(1),qd=BigInt(4),Xa=16,Is=128,Vd=5,Ns=2**31;function Ut(t){let e=t;if(typeof e!="function")throw new TypeError('"Point" expected constructor, got type='+typeof t);Et(e.fromAffine,"Point.fromAffine"),Et(e.fromBytes,"Point.fromBytes"),Et(e.fromHex,"Point.fromHex"),ot(e.BASE,"Point.BASE"),ot(e.ZERO,"Point.ZERO"),Ft(e.Fp),Ft(e.Fn)}function Ls(t,e){Ut(t),Ms(e,t);let r=Za(t.Fp,e.map(n=>n.Z));return e.map((n,a)=>t.fromAffine(n.toAffine(r[a])))}function Yd(t,e,r=1){if(st(t,"windowSize"),t<r||t>e)throw new RangeError("invalid window size, expected ["+r+".."+e+"], got W="+t)}function Gd(t,e){let r=t*(4*e+128);if(r>Ns)throw new RangeError("invalid window size: table would need ~"+Math.ceil(r/2**20)+" MiB, max "+Ns/2**20+" MiB")}function Wa(t,e){if(t!==void 0){Et(t,"randomBytes");try{let r=t(e);if(!zt(r)||r.length!==e)return}catch{return}return t}}function Ms(t,e){fr(t,"points"),t.forEach((r,n)=>{if(!(r instanceof e))throw new Error("invalid point at index "+n)})}function $d(t,e,r){if(!Array.isArray(t))throw new Error("array of scalars expected");t.forEach((n,a)=>{if(!(r===void 0?e.isValid(n):it(n)&&n<r))throw new Error("invalid scalar at index "+a)})}var Ss=new WeakMap;function Ja(t){return Ss.get(t)||1}function Zd(t,e){let r=t.double(),n=[t];for(let a=1;a<e;a++)n.push(n[a-1].add(r));return n}function Xd(t,e){let r=2**e,n=r/2,a=BigInt(r-1),c=[];for(;t>Qa;){let i=0;t&pn&&(i=Number(t&a),i>=n&&(i-=r),t-=BigInt(i)),c.push(i),t>>=pn}return c}function Jd(t,e,r){let n=2**e,a=n/2,c=BigInt(n-1),i=BigInt(e),o=[];for(let l=0;l<r;l++){let d=Number(t&c);t>>=i,d>a&&(d-=n,t+=pn),o.push(d)}if(t!==Qa)throw new Error("invalid wnaf");return o}function Qd(t,e,r){let n=0;for(let c of r)n=Math.max(n,c.length);let a=t;for(let c=n-1;c>=0;c--){c!==n-1&&(a=a.double());for(let i=0;i<r.length;i++){let o=r[i][c];if(o){let l=e[i][Math.abs(o)-1>>1];a=a.add(o<0?l.negate():l)}}}return a}var kr=class{constructor(e,r){N(this,"Point");N(this,"BASE");N(this,"ZERO");N(this,"randomBytes");N(this,"wnafPrecomputes",new WeakMap);N(this,"baseCanBeBlinded");N(this,"bits");Ut(e),this.randomBytes=Wa(r,Xa),this.Point=e,this.BASE=e.BASE,this.ZERO=e.ZERO,this.bits=e.Fn.BITS}buildWnafTable(e,r,n){let a=Math.ceil(n/r)+1,c=2**(r-1),i=[],o=e;for(let l=0;l<a;l++){let d=o;for(let u=0;u<c;u++)i.push(d),d=d.add(o);o=i[i.length-1].double()}return{W:r,bits:n,windows:a,comp:i}}wnafCachedCT(e,r){let{W:n,windows:a,comp:c}=e,i=2**(n-1),o=Jd(r,n,a),l=this.ZERO,d=this.BASE;for(let u=0;u<a;u++){let h=o[u],s=u*i,f=Math.abs(h)-1,C=c[s];for(let T=1;T<i;T++)C=T===f?c[s+T]:C;let k=C.negate();h===0?d=d.add(c[s]):l=l.add(h<0?k:C)}return{p:l,f:d}}getWnafPrecomputes(e,r,n,a){let c=this.wnafPrecomputes.get(r),i=c?.find(o=>o.W===e&&o.bits===n);return i||(i=this.buildWnafTable(r,e,n),typeof a=="function"&&(i={...i,comp:a(i.comp)}),c||(c=[],this.wnafPrecomputes.set(r,c)),c.push(i)),i}assertPoint(e){if(!(e instanceof this.Point))throw new TypeError('"point" expected Point instance, got type='+typeof e)}validateMulInput(e,r){if(this.assertPoint(e),!qa(r,pn,this.Point.Fn.ORDER))throw new Error("invalid scalar")}runCT(e,r,n,a){let c=Ja(e);return c===1?this.fixedWindowCT(e,r,n):this.wnafCachedCT(this.getWnafPrecomputes(c,e,n,a),r)}mulCT(e,r,n){return this.validateMulInput(e,r),this.runCT(e,r,this.bits,n)}mulCTBlinded(e,r,n){if(this.validateMulInput(e,r),this.randomBytes===void 0)throw new Error("randomBytes is required for scalar blinding");let a=this.Point.Fn.BITS+Is,c=this.randomBytes(Xa);if(!zt(c)||c.length!==Xa)throw new Error("randomBytes returned invalid byte array");c[0]=c[0]&63|128;let i=r+Pe(c)*this.Point.Fn.ORDER;return this.runCT(e,i,a,n)}fixedWindowCT(e,r,n){let a=Vd,c=1<<a,i=hn(a),o=new Array(c);o[0]=this.ZERO;for(let u=1;u<c;u++)o[u]=o[u-1].add(e);let l=Math.ceil(n/a),d=this.ZERO;for(let u=l-1;u>=0;u--){if(u!==l-1)for(let f=0;f<a;f++)d=d.double();let h=Number(r>>BigInt(u*a)&i),s=o[0];for(let f=1;f<c;f++)s=f===h?o[f]:s;d=d.add(s)}return{p:d,f:d}}shouldBlind(e,r){return this.randomBytes===void 0?!1:r===pn?!0:e!==this.BASE?!1:(this.baseCanBeBlinded===void 0&&(this.baseCanBeBlinded=this.mulUnsafe(this.BASE,this.Point.Fn.ORDER).is0()),this.baseCanBeBlinded)}mulSecret(e,r,n,a){return this.shouldBlind(e,n)?this.mulCTBlinded(e,r,a):this.mulCT(e,r,a)}mulUnsafe(e,r,n){if(this.assertPoint(e),!it(r))throw new Error("invalid scalar");let a=Ja(e);if(a===1||r>=this.Point.Fn.ORDER)return xr(this.Point,[e],[r],!0);let c=this.getWnafPrecomputes(a,e,this.bits,n);return this.wnafCachedCT(c,r).p}setWindowSize(e,r){this.assertPoint(e),Yd(r,this.bits);let n=Math.ceil((this.bits+Is)/r)+1;Gd(n*2**(r-1),this.Point.Fp.BYTES),Ss.set(e,r),this.wnafPrecomputes.delete(e)}hasWindowSize(e){return Ja(e)!==1}};function xr(t,e,r,n=!1){if(Ut(t),Ms(e,t),Ie(n,"allowOversized"),$d(r,t.Fn,n?t.Fn.ORDER**qd:void 0),e.length!==r.length)throw new Error("arrays of points and scalars must have equal length");let a=e.map(i=>Zd(i,4)),c=r.map(i=>Xd(i,4));return Qd(t.ZERO,a,c)}function Hs(t,e,r){if(e){if(e.ORDER!==t)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return Ft(e),e}else return Kt(t,{isLE:r})}function Rs(t,e,r={},n){if(t!=="weierstrass"&&t!=="edwards")throw new Error('expected curve type "weierstrass" or "edwards"');if(n===void 0&&(n=t==="edwards"),!e||typeof e!="object")throw new Error(`expected valid ${t} CURVE object`);je(r);let a=t==="weierstrass"?"b":"d",c={};for(let l of["p","n","h","Gx","Gy","a",a]){let d=ge(e,l);d!==void 0&&(c[l]=d)}for(let l of["p","n","h"]){let d=c[l];if(!(it(d)&&d!==Qa))throw new Error(`CURVE.${l} must be positive bigint`)}let i=Hs(c.p,ge(r,"Fp"),n),o=Hs(c.n,ge(r,"Fn"),n);for(let l of["Gx","Gy","a",a])if(!i.isValid(c[l]))throw new Error(`CURVE.${l} must be valid field element of CURVE.Fp`);return e=Object.freeze({...e,...c}),{CURVE:e,Fp:i,Fn:o}}function _s(t,e){return function(n){let a=t(n);return{secretKey:a,publicKey:e(a)}}}var vr=class{constructor(e,r){N(this,"oHash");N(this,"iHash");N(this,"blockLen");N(this,"outputLen");N(this,"canXOF",!1);N(this,"finished",!1);N(this,"destroyed",!1);if(or(e),ze(r,void 0,"key"),this.iHash=e.create(),typeof this.iHash.update!="function")throw new Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let n=this.blockLen,a=new Uint8Array(n),c,i;try{if(r.length>n){let o=e.create();try{c=new Uint8Array(ar(o.outputLen)),o.update(r).digestInto(c)}finally{o.destroy()}}a.set(c??r);for(let o=0;o<a.length;o++)a[o]^=54;this.iHash.update(a),this.oHash=i=e.create();for(let o=0;o<a.length;o++)a[o]^=106;i.update(a)}catch(o){throw this.iHash.destroy(),i?.destroy(),o}finally{dn(a),c&&dn(c)}}update(e){return vt(this),this.iHash.update(e),this}digestInto(e){vt(this),ir(e,this),this.finished=!0;let r=e.subarray(0,this.outputLen);this.iHash.digestInto(r),this.oHash.update(r),this.oHash.digestInto(r),this.destroy()}digest(){return vt(this),ss(this)}_cloneInto(e){let r=e;e||(e=Object.create(Object.getPrototypeOf(this),{}));let{oHash:n,iHash:a,finished:c,destroyed:i,blockLen:o,outputLen:l,canXOF:d}=this;return e=e,e.finished=c,e.destroyed=i,e.blockLen=o,e.outputLen=l,e.canXOF=d,e.oHash=n._cloneInto(r?.oHash),e.iHash=a._cloneInto(r?.iHash),e}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},js=(()=>{let t=((e,r,n)=>is(new vr(e,r),n));return t.create=(e,r)=>new vr(e,r),t})();var Wd=BigInt(0),eo=class extends Error{constructor(e=""){super(e)}},Ye={Err:eo,_tlv:{encode:(t,e)=>{let{Err:r}=Ye;if(un(t,"tag"),t<0||t>255)throw new r("tlv.encode: wrong tag");if(ps(e,"data"),e.length&1)throw new r("tlv.encode: unpadded data");let n=e.length/2,a=fn(n);if(a.length/2&128)throw new r("tlv.encode: long form length too big");let c=n>127?fn(a.length/2|128):"";return fn(t)+c+a+e},decode(t,e){let{Err:r}=Ye;e=we(e,void 0,"DER data");let n=0;if(t<0||t>255)throw new r("tlv.decode: wrong tag");if(e.length<2||e[n++]!==t)throw new r("tlv.decode: wrong tlv");let a=e[n++],c=!!(a&128),i=0;if(!c)i=a;else{let l=a&127;if(!l)throw new r("tlv.decode(long): indefinite length not supported");if(l>4)throw new r("tlv.decode(long): byte length is too big");let d=e.subarray(n,n+l);if(d.length!==l)throw new r("tlv.decode: length bytes not complete");if(d[0]===0)throw new r("tlv.decode(long): zero leftmost byte");for(let u of d)i=i<<8|u;if(n+=l,i<128)throw new r("tlv.decode(long): not minimal encoding")}let o=e.subarray(n,n+i);if(o.length!==i)throw new r("tlv.decode: wrong value length");return{v:o,l:e.subarray(n+i)}}},_int:{encode(t){let{Err:e}=Ye;if(gr(t),t<Wd)throw new e("integer: negative integers are not allowed");let r=fn(t);if(Number.parseInt(r[0],16)&8&&(r="00"+r),r.length&1)throw new e("unexpected DER parsing assertion: unpadded hex");return r},decode(t){let{Err:e}=Ye;if(t.length<1)throw new e("invalid signature integer: empty");if(t[0]&128)throw new e("invalid signature integer: negative");if(t.length>1&&t[0]===0&&!(t[1]&128))throw new e("invalid signature integer: unnecessary leading zero");return Pe(t)}},toSig(t,e){let{Err:r,_int:n,_tlv:a}=Ye;if(e!==void 0&&(st(e,"maxScalarBytes"),e<1))throw new r("invalid signature: maxScalarBytes must be positive");let c=we(t,void 0,"signature"),{v:i,l:o}=a.decode(48,c);if(o.length)throw new r("invalid signature: left bytes after parsing");let{v:l,l:d}=a.decode(2,i),{v:u,l:h}=a.decode(2,d);if(h.length)throw new r("invalid signature: left bytes after parsing");if(e!==void 0&&(l.length>e||u.length>e))throw new r("invalid signature: integer too large");return{r:n.decode(l),s:n.decode(u)}},hexFromSig(t){let{_tlv:e,_int:r}=Ye;je(t,{r:"bigint",s:"bigint"},{},"sig");let n=e.encode(2,r.encode(t.r)),a=e.encode(2,r.encode(t.s)),c=n+a;return e.encode(48,c)}},Er=(Object.freeze(Ye._tlv),Object.freeze(Ye._int),Object.freeze(Ye));var Ds=(t,e)=>(t+(t>=0?e:-e)/zs)/e;function eu(t,e,r){Va("scalar",t,Ge,r);let[[n,a],[c,i]]=e,o=Ds(i*t,r),l=Ds(-a*t,r),d=t-o*n-l*c,u=-o*a-l*i,h=d<Ge,s=u<Ge;h&&(d=-d),s&&(u=-u);let f=hn(Math.ceil(Pt(r)/2))+Tt;if(d<Ge||d>=f||u<Ge||u>=f)throw new Error("splitScalar (endomorphism): failed for k");return{k1neg:h,k1:d,k2neg:s,k2:u}}function no(t){if(typeof t!="string")throw new TypeError("Signature format must be a string, got type="+typeof t);if(!["compact","recovered","der"].includes(t))throw new RangeError('Signature format must be "compact", "recovered", or "der"');return t}function to(t,e){je(t);let r={};for(let n of Object.keys(e)){let a=ge(t,n);r[n]=a===void 0?e[n]:a}return Ie(r.lowS,"lowS"),Ie(r.prehash,"prehash"),r.format!==void 0&&no(r.format),r}var Ge=BigInt(0),Tt=BigInt(1),zs=BigInt(2),Tr=BigInt(3),tu=BigInt(4);function Ps(t,e={}){let r=Rs("weierstrass",t,e),n=r.Fp,a=r.Fn,c=r.CURVE,{h:i,n:o}=c;je(e,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object",randomBytes:"function"});let l=ge(e,"endo"),d=ge(e,"allowInfinityPoint"),u=ge(e,"clearCofactor"),h=ge(e,"isTorsionFree"),s=ge(e,"fromBytes"),f=ge(e,"toBytes"),C=ge(e,"randomBytes")??pr,k;if(l){let b=ge(l,"beta"),g=ge(l,"basises");if(!n.is0(c.a)||typeof b!="bigint"||!Array.isArray(g))throw new Error('invalid endo: expected "beta": bigint and "basises": array');k={beta:b,basises:g.map(y=>[...y])}}let T=Ks(n,a);function H(){if(!n.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function j(b,g,y){if(g.is0()){if(!d)throw new RangeError("bad point: ZERO");return Uint8Array.of(0)}let{x:p,y:m}=g.toAffine(),E=n.toBytes(p);if(Ie(y,"isCompressed"),y){H();let v=!n.isOdd(m);return Ve(Fs(v),E)}else return Ve(Uint8Array.of(4),E,n.toBytes(m))}function U(b){we(b,void 0,"Point");let{publicKey:g,publicKeyUncompressed:y}=T,p=b.length,m=b[0],E=b.subarray(1);if(d&&p===1&&m===0)return{x:n.ZERO,y:n.ZERO};if(p===g&&(m===2||m===3)){let v=n.fromBytes(E);if(!n.isValid(v))throw new RangeError("bad point: is not on curve, wrong x");let A=O(v),M;try{M=n.sqrt(A)}catch(L){let P=L instanceof Error?": "+L.message:"";throw new RangeError("bad point: is not on curve, sqrt error"+P)}if(n.is0(M))throw new RangeError("bad point: y=0");H();let z=n.isOdd(M);return(m&1)===1!==z&&(M=n.neg(M)),{x:v,y:M}}else if(p===y&&m===4){let v=n.BYTES,A=n.fromBytes(E.subarray(0,v)),M=n.fromBytes(E.subarray(v,v*2));if(!S(A,M))throw new RangeError("bad point: is not on curve");if(n.is0(M))throw new RangeError("bad point: y=0");return{x:A,y:M}}else throw new RangeError(`bad point: got length ${p}, expected compressed=${g} or uncompressed=${y}`)}let ne=f===void 0?j:f,$=s===void 0?U:s,se=n.mul(c.b,Tr),B=n.is0(c.a)?b=>n.ZERO:b=>n.mul(c.a,b),R=n.eql(c.a,n.neg(n.mul(n.ONE,Tr))),x=c.b;function O(b){let g=n.sqr(b),y=n.mul(g,b);return n.add(n.add(y,n.mul(b,c.a)),c.b)}function S(b,g){let y=n.sqr(g),p=O(b);return n.eql(y,p)}if(!S(c.Gx,c.Gy))throw new Error("bad curve params: generator point");let K=n.mul(n.pow(c.a,Tr),tu),G=n.mul(n.sqr(c.b),BigInt(27));if(n.is0(n.add(K,G)))throw new Error("bad curve params: a or b");function Q(b,g,y=!1){if(!n.isValid(g)||y&&n.is0(g))throw new RangeError(`bad point coordinate ${b}`);return typeof g=="object"&&g!==null?n.create(g):g}function W(b){if(!(b instanceof X))throw new Error("Weierstrass Point expected")}function re(b){if(!k||!k.basises)throw new Error("no endo");return eu(b,k.basises,a.ORDER)}function Y(b,g,y,p){if(!a.isValid(p))throw new RangeError("invalid scalar: out of range");if(k){let{k1neg:m,k1:E,k2neg:v,k2:A}=re(p),M=new X(n.mul(y.X,k.beta),y.Y,y.Z);b.push(m?y.negate():y,v?M.negate():M),g.push(E,A)}else b.push(y),g.push(p)}let J=new WeakSet,I=class I{constructor(g,y,p){N(this,"X");N(this,"Y");N(this,"Z");this.X=Q("x",g),this.Y=Q("y",y,!0),this.Z=Q("z",p),Object.freeze(this)}static CURVE(){return c}static fromAffine(g){let{x:y,y:p}=g||{};if(!g||!n.isValid(y)||!n.isValid(p))throw new Error("invalid affine point");if(g instanceof I)throw new Error("projective point not allowed");return n.is0(y)&&n.is0(p)?I.ZERO:new I(y,p,n.ONE)}static fromBytes(g){let y=I.fromAffine($(we(g,void 0,"point")));return y.assertValidity(),y}static fromHex(g){return I.fromBytes(hr(g))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(g=6,y=!0){return Ie(y,"isLazy"),fe.setWindowSize(this,g),y||this.multiply(Tr),this}assertValidity(){let g=this;if(g.is0()){if(d&&n.is0(g.X)&&n.is0(g.Z))return;throw new RangeError("bad point: ZERO")}if(J.has(g))return;let{X:y,Y:p,Z:m}=g,E=n.sqr(m),v=n.mul(n.sqr(p),m),A=n.mul(n.sqr(y),y),M=n.add(n.add(A,B(n.mul(y,E))),n.mul(c.b,n.mul(E,m)));if(!n.eql(v,M))throw new RangeError("bad point: equation left != right");if(!g.isTorsionFree())throw new RangeError("bad point: not in prime-order subgroup");J.add(g)}hasEvenY(){let{y:g}=this.toAffine();if(!n.isOdd)throw new Error("Field doesn't support isOdd");return!n.isOdd(g)}equals(g){W(g);let{X:y,Y:p,Z:m}=this,{X:E,Y:v,Z:A}=g,M=n.eql(n.mul(y,A),n.mul(E,m)),z=n.eql(n.mul(p,A),n.mul(v,m));return M&&z}negate(){return new I(this.X,n.neg(this.Y),this.Z)}double(){let{X:g,Y:y,Z:p}=this;if(R){let L=n.sqr(g),P=n.sqr(y),q=n.sqr(p),V=n.mul(g,y);V=n.addN(V,V);let _=n.mul(g,p);_=n.addN(_,_);let D=n.mul(x,q);D=n.subN(D,_);let Z=n.addN(D,D);return D=n.addN(Z,D),Z=n.subN(P,D),D=n.addN(P,D),D=n.mul(Z,D),Z=n.mul(Z,V),V=n.addN(q,q),q=n.addN(q,V),_=n.mul(x,_),_=n.subN(_,q),_=n.subN(_,L),V=n.addN(_,_),_=n.addN(_,V),V=n.addN(L,L),L=n.addN(V,L),L=n.subN(L,q),L=n.mul(L,_),D=n.add(D,L),L=n.mul(y,p),L=n.addN(L,L),_=n.mul(L,_),Z=n.sub(Z,_),_=n.mul(L,P),_=n.add(_,_),_=n.add(_,_),new I(Z,D,_)}let m=n.ZERO,E=n.ZERO,v=n.ZERO,A=n.mul(g,g),M=n.mul(y,y),z=n.mul(p,p),F=n.mul(g,y);return F=n.add(F,F),v=n.mul(g,p),v=n.add(v,v),m=B(v),E=n.mul(se,z),E=n.add(m,E),m=n.sub(M,E),E=n.add(M,E),E=n.mul(m,E),m=n.mul(F,m),v=n.mul(se,v),z=B(z),F=n.sub(A,z),F=B(F),F=n.add(F,v),v=n.add(A,A),A=n.add(v,A),A=n.add(A,z),A=n.mul(A,F),E=n.add(E,A),z=n.mul(y,p),z=n.add(z,z),A=n.mul(z,F),m=n.sub(m,A),v=n.mul(z,M),v=n.add(v,v),v=n.add(v,v),new I(m,E,v)}add(g){W(g);let{X:y,Y:p,Z:m}=this,{X:E,Y:v,Z:A}=g;if(R){let Z=n.mul(y,E),oe=n.mul(p,v),ie=n.mul(m,A),ve=n.addN(y,p),he=n.addN(E,v);ve=n.mul(ve,he),he=n.addN(Z,oe),ve=n.subN(ve,he),he=n.addN(p,m);let te=n.addN(v,A);he=n.mul(he,te),te=n.addN(oe,ie),he=n.subN(he,te),te=n.addN(y,m);let ae=n.addN(E,A);te=n.mul(te,ae),ae=n.addN(Z,ie),ae=n.subN(te,ae);let me=n.mul(x,ie);return te=n.subN(ae,me),me=n.addN(te,te),te=n.addN(te,me),me=n.subN(oe,te),te=n.addN(oe,te),ae=n.mul(x,ae),oe=n.addN(ie,ie),ie=n.addN(oe,ie),ae=n.subN(ae,ie),ae=n.subN(ae,Z),oe=n.addN(ae,ae),ae=n.addN(oe,ae),oe=n.addN(Z,Z),Z=n.addN(oe,Z),Z=n.subN(Z,ie),oe=n.mul(he,ae),ie=n.mul(Z,ae),ae=n.mul(te,me),ae=n.add(ae,ie),te=n.mul(ve,te),te=n.sub(te,oe),me=n.mul(he,me),oe=n.mul(ve,Z),me=n.add(me,oe),new I(te,ae,me)}let M=n.ZERO,z=n.ZERO,F=n.ZERO,L=n.mul(y,E),P=n.mul(p,v),q=n.mul(m,A),V=n.add(y,p),_=n.add(E,v);V=n.mul(V,_),_=n.add(L,P),V=n.sub(V,_),_=n.add(y,m);let D=n.add(E,A);return _=n.mul(_,D),D=n.add(L,q),_=n.sub(_,D),D=n.add(p,m),M=n.add(v,A),D=n.mul(D,M),M=n.add(P,q),D=n.sub(D,M),F=B(_),M=n.mul(se,q),F=n.add(M,F),M=n.sub(P,F),F=n.add(P,F),z=n.mul(M,F),P=n.add(L,L),P=n.add(P,L),q=B(q),_=n.mul(se,_),P=n.add(P,q),q=n.sub(L,q),q=B(q),_=n.add(_,q),L=n.mul(P,_),z=n.add(z,L),L=n.mul(D,_),M=n.mul(V,M),M=n.sub(M,L),L=n.mul(V,P),F=n.mul(D,F),F=n.add(F,L),new I(M,z,F)}subtract(g){return W(g),this.add(g.negate())}is0(){return this.equals(I.ZERO)}multiply(g){if(!a.isValidNot0(g))throw new RangeError("invalid scalar: out of range");let{p:y,f:p}=fe.mulSecret(this,g,i,ue);return ue([y,p])[0]}multiplyUnsafe(g){let y=this,p=g;if(!a.isValid(p))throw new RangeError("invalid scalar: out of range");if(p===Ge||y.is0())return I.ZERO;if(p===Tt)return y;if(fe.hasWindowSize(this))return fe.mulUnsafe(y,p,ue);let m=[],E=[];return Y(m,E,y,p),xr(I,m,E)}mulAddUnsafe(g,y,p){W(y);let m=[],E=[];return Y(m,E,this,g),Y(m,E,y,p),xr(I,m,E)}toAffine(g){let y=this,p=g;if(p!=null&&!n.isValid(p))throw new RangeError('"invertedZ" expected valid field element');let{X:m,Y:E,Z:v}=y;if(n.eql(v,n.ONE))return{x:m,y:E};let A=y.is0();p==null&&(p=A?n.ONE:n.inv(v));let M=n.mul(m,p),z=n.mul(E,p),F=n.mul(v,p);if(A)return{x:n.ZERO,y:n.ZERO};if(!n.eql(F,n.ONE))throw new Error("invZ was invalid");return{x:M,y:z}}isTorsionFree(){return i===Tt?!0:h?h(I,this):fe.mulUnsafe(this,o).is0()}clearCofactor(){return i===Tt?this:u?u(I,this):i<a.ORDER?this.multiplyUnsafe(i):fe.mulUnsafe(this,i,ue)}isSmallOrder(){return i===Tt?this.is0():this.clearCofactor().is0()}toBytes(g=!0){return Ie(g,"isCompressed"),this.assertValidity(),ne(I,this,g)}toHex(g=!0){return Fa(this.toBytes(g))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}};N(I,"BASE",new I(c.Gx,c.Gy,n.ONE)),N(I,"ZERO",new I(n.ZERO,n.ONE,n.ZERO)),N(I,"Fp",n),N(I,"Fn",a);let X=I,ue=b=>Ls(X,b),fe=new kr(X,C);return fe.bits>=6&&X.BASE.precompute(6),Object.freeze(X.prototype),Object.freeze(X),X}function Fs(t){return Uint8Array.of(t?2:3)}function Ks(t,e){return{secretKey:e.BYTES,publicKey:1+t.BYTES,publicKeyUncompressed:1+2*t.BYTES,publicKeyHasPrefix:!0,signature:2*e.BYTES}}function nu(t,e={}){Ut(t),je(e,{},{randomBytes:"function"});let{Fn:r}=t,n=ge(e,"randomBytes")??pr,a=Object.assign(Ks(t.Fp,r),{seed:Math.max(yr(r.ORDER),16)});function c(f){try{let C=r.fromBytes(f);return r.isValidNot0(C)}catch{return!1}}function i(f,C){let{publicKey:k,publicKeyUncompressed:T}=a;C!==void 0&&Ie(C,"isCompressed");try{let H=f.length;return C===!0&&H!==k||C===!1&&H!==T?!1:!t.fromBytes(f).is0()}catch{return!1}}function o(f){return f=f===void 0?n(a.seed):f,wr(we(f,a.seed,"seed"),r.ORDER)}function l(f,C=!0){return t.BASE.multiply(r.fromBytes(f)).toBytes(C)}function d(f){let{secretKey:C,publicKey:k,publicKeyUncompressed:T}=a,H=r._lengths;if(!zt(f))return;let j=we(f,void 0,"key").length,U=j===k||j===T,ne=j===C||!!H?.includes(j);if(!(U&&ne))return U}function u(f,C,k=!0){if(d(f)===!0)throw new Error("first arg must be private key");if(d(C)===!1)throw new Error("second arg must be public key");let T=r.fromBytes(f),H=t.fromBytes(C);if(H.is0())throw new Error("invalid public key: point at infinity");return H.multiply(T).toBytes(k)}let h={isValidSecretKey:c,isValidPublicKey:i,randomSecretKey:o},s=_s(o,l);return Object.freeze(h),Object.freeze(a),Object.freeze({getPublicKey:l,getSharedSecret:u,keygen:s,Point:t,utils:h,lengths:a})}function Us(t,e,r={}){Ut(t);let n=e;or(n),je(r,{},{hmac:"function",lowS:"boolean",randomBytes:"function",bits2int:"function",bits2int_modN:"function"});let a=Object.create(null);for(let I of["hmac","lowS","randomBytes","bits2int","bits2int_modN"]){let b=ge(r,I);b!==void 0&&(a[I]=b)}let c=a.randomBytes===void 0?pr:a.randomBytes,i=a.hmac===void 0?(I,b)=>js(n,I,b):a.hmac,{Fp:o,Fn:l}=t,{ORDER:d,BITS:u}=l,h=yr(d),s=Wa(c,h),{keygen:f,getPublicKey:C,getSharedSecret:k,utils:T,lengths:H}=nu(t,a),j={prehash:!0,lowS:typeof a.lowS=="boolean"?a.lowS:!0,format:"compact",extraEntropy:!1},U=d*zs+Tt<o.ORDER;function ne(I){let b=d>>Tt;return I>b}function $(I,b){if(!l.isValidNot0(b))throw new Error(`invalid signature ${I}: out of range 1..Point.Fn.ORDER`);return b}function se(){if(!o.isOdd)throw new Error("Field doesn't support isOdd")}function B(I,b,g){return se(),(I===g?0:2)|Number(o.isOdd(b))}function R(){if(U)throw new Error('"recovered" sig type is not supported for cofactor >2 curves')}function x(I,b){no(b);let g=H.signature,y=b==="compact"?g:b==="recovered"?g+1:void 0;return we(I,y)}class O{constructor(b,g,y){N(this,"r");N(this,"s");N(this,"recovery");if(this.r=$("r",b),this.s=$("s",g),y!=null){if(R(),![0,1,2,3].includes(y))throw new Error("invalid recovery id");this.recovery=y}Object.freeze(this)}static fromBytes(b,g=j.format){x(b,g);let y;if(g==="der"){if(b.length>2*l.BYTES+16)throw new Er.Err("invalid signature: DER signature too long");let{r:v,s:A}=Er.toSig(we(b),l.BYTES+1);return new O(v,A)}g==="recovered"&&(y=b[0],g="compact",b=b.subarray(1));let p=H.signature/2,m=b.subarray(0,p),E=b.subarray(p,p*2);return new O(l.fromBytes(m),l.fromBytes(E),y)}static fromHex(b,g){return this.fromBytes(hr(b),g)}assertRecovery(){let{recovery:b}=this;if(b==null)throw new Error("invalid recovery id: must be present");return b}addRecoveryBit(b){return new O(this.r,this.s,b)}recoverPublicKey(b){let{r:g,s:y}=this,p=this.assertRecovery(),m=p===2||p===3?g+d:g;if(!o.isValid(m))throw new Error("invalid recovery id: sig.r+curve.n != R.x");let E=o.toBytes(m),v=t.fromBytes(Ve(Fs((p&1)===0),E)),A=l.inv(m),M=K(we(b,void 0,"msgHash")),z=l.create(-M*A),F=l.create(y*A),L=t.BASE.mulAddUnsafe(z,v,F);if(L.is0())throw new Error("invalid recovery: point at infinify");return L.assertValidity(),L}hasHighS(){return ne(this.s)}toBytes(b=j.format){if(no(b),b==="der")return hr(Er.hexFromSig(this));let{r:g,s:y}=this,p=l.toBytes(g),m=l.toBytes(y);return b==="recovered"?(R(),Ve(Uint8Array.of(this.assertRecovery()),p,m)):Ve(p,m)}toHex(b){return Fa(this.toBytes(b))}}Object.freeze(O.prototype),Object.freeze(O);let S=a.bits2int===void 0?function(b){if(b.length>8192)throw new Error("input is too large");let g=Pe(b),y=b.length*8-u;return y>0?g>>BigInt(y):g}:a.bits2int,K=a.bits2int_modN===void 0?function(b){return l.create(S(b))}:a.bits2int_modN,G=hn(u);function Q(I){return Va("num < 2^"+u,I,Ge,G),l.toBytes(I)}function W(I,b){return we(I,void 0,"message"),b?we(n(I),void 0,"prehashed message"):I}function re(I,b,g){let{lowS:y,prehash:p,extraEntropy:m,format:E}=to(g,j);I=W(I,p);let v=K(I),A=l.fromBytes(b);if(!l.isValidNot0(A))throw new Error("invalid private key");let M=[Q(A),Q(v)];if(m!==!1){let P=m===!0?c(H.secretKey):m;M.push(we(P,void 0,"extraEntropy"))}let z=Ve(...M),F=v;function L(P){let q=S(P);if(!l.isValidNot0(q))return;let V=t.BASE.multiply(q).toAffine(),_=l.create(V.x);if(_===Ge)return;let D;if(s!==void 0){let ie=Pe(wr(s(h),d)),ve=l.inv(l.mul(ie,q)),he=l.mul(ie,F),te=l.mul(ie,A);D=l.create(ve*l.create(he+te*_))}else{let ie=Cs(q,d);D=l.create(ie*l.create(F+_*A))}if(D===Ge)return;let Z=B(V.x,V.y,_),oe=D;return y&&ne(D)&&(oe=l.neg(D),Z^=1),new O(_,oe,U?void 0:Z)}return{seed:z,k2sig:L,format:E}}function Y(I,b,g={}){let{seed:y,k2sig:p,format:m}=re(I,b,g);return ms(n.outputLen,l.BYTES,i)(y,p).toBytes(m)}let J;function X(){if(J!==void 0)return J;let I=[],b=[[t.BASE,!0],[t.BASE,!1],[t.ZERO,!0]];for(let[g,y]of b)try{let p=g.toBytes(y).length;I.includes(p)||I.push(p)}catch{}return J=I}function ue(I,b,g,y={}){let{lowS:p,prehash:m,format:E}=to(y,j);g=we(g,void 0,"publicKey");let v=X();if(!v.includes(g.length))throw new RangeError(`"publicKey" expected Uint8Array of length ${v.join(" or ")}, got length=${g.length}`);if(b=W(b,m),!zt(I)){let A=I instanceof O?", use sig.toBytes()":"";throw new TypeError("verify expects Uint8Array signature"+A)}x(I,E);try{let A=O.fromBytes(I,E),M=t.fromBytes(g);if(M.is0()||p&&A.hasHighS())return!1;let{r:z,s:F}=A,L=K(b),P=l.inv(F),q=l.create(L*P),V=l.create(z*P),_=t.BASE.mulAddUnsafe(q,M,V);if(_.is0())return!1;let D=_.toAffine();return!(l.create(D.x)!==z||E==="recovered"&&A.recovery!==B(D.x,D.y,z))}catch{return!1}}function fe(I,b,g={}){let{prehash:y}=to(g,j);return b=W(b,y),O.fromBytes(I,"recovered").recoverPublicKey(b).toBytes()}return Object.freeze({keygen:f,getPublicKey:C,getSharedSecret:k,utils:T,lengths:H,Point:t,sign:Y,verify:ue,recoverPublicKey:fe,Signature:O,hash:n})}var ao={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},ru={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]};var qs=BigInt(2);function au(t){let e=ao.p,r=BigInt(3),n=BigInt(6),a=BigInt(11),c=BigInt(22),i=BigInt(23),o=BigInt(44),l=BigInt(88),d=t*t*t%e,u=d*d*t%e,h=Se(u,r,e)*u%e,s=Se(h,r,e)*u%e,f=Se(s,qs,e)*d%e,C=Se(f,a,e)*f%e,k=Se(C,c,e)*C%e,T=Se(k,o,e)*k%e,H=Se(T,l,e)*T%e,j=Se(H,o,e)*k%e,U=Se(j,r,e)*u%e,ne=Se(U,i,e)*C%e,$=Se(ne,n,e)*d%e,se=Se($,qs,e);if(!ro.eql(ro.sqr(se),t))throw new Error("Cannot find square root");return se}var ro=Kt(ao.p,{sqrt:au}),ou=Ps(ao,{Fp:ro,endo:ru}),Cr=Us(ou,at);var oo=new Int32Array(new ArrayBuffer(64)),Vs=new Int32Array(32),Ys=new Int32Array(new ArrayBuffer(20)),Gs=Int32Array.from([1732584193,4023233417,2562383102,271733878,3285377520]);function iu(t,e,r){t[e]=r,t[e+1]=r>>>8,t[e+2]=r>>>16,t[e+3]=r>>>24}function io(t,e){let r=t[0],n=r,a=t[1],c=a,i=t[2],o=i,l=t[3],d=l,u=t[4],h=u,s,f;s=(r+e[0]|0)+(a^(i^l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[5]|0)+(c^(o|~d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[1]|0)+(a^(i^l))|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[14]|0)+(c^(o|~d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[2]|0)+(a^(i^l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[7]|0)+(c^(o|~d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[3]|0)+(a^(i^l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[0]|0)+(c^(o|~d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[4]|0)+(a^(i^l))|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[9]|0)+(c^(o|~d))|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[5]|0)+(a^(i^l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[2]|0)+(c^(o|~d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[6]|0)+(a^(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[11]|0)+(c^(o|~d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[7]|0)+(a^(i^l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[4]|0)+(c^(o|~d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[8]|0)+(a^(i^l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[13]|0)+(c^(o|~d))|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[9]|0)+(a^(i^l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[6]|0)+(c^(o|~d))|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[10]|0)+(a^(i^l))|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[15]|0)+(c^(o|~d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[11]|0)+(a^(i^l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[8]|0)+(c^(o|~d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[12]|0)+(a^(i^l))|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[1]|0)+(c^(o|~d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[13]|0)+(a^(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[10]|0)+(c^(o|~d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[14]|0)+(a^(i^l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[3]|0)+(c^(o|~d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=(r+e[15]|0)+(a^(i^l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1352829926|0)+e[12]|0)+(c^(o|~d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[7]|0)+(l^a&(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[6]|0)+(c&d|o&~d)|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[4]|0)+(l^a&(i^l))|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[11]|0)+(c&d|o&~d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[13]|0)+(l^a&(i^l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[3]|0)+(c&d|o&~d)|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[1]|0)+(l^a&(i^l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[7]|0)+(c&d|o&~d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[10]|0)+(l^a&(i^l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[0]|0)+(c&d|o&~d)|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[6]|0)+(l^a&(i^l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[13]|0)+(c&d|o&~d)|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[15]|0)+(l^a&(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[5]|0)+(c&d|o&~d)|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[3]|0)+(l^a&(i^l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[10]|0)+(c&d|o&~d)|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[12]|0)+(l^a&(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[14]|0)+(c&d|o&~d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[0]|0)+(l^a&(i^l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[15]|0)+(c&d|o&~d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[9]|0)+(l^a&(i^l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[8]|0)+(c&d|o&~d)|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[5]|0)+(l^a&(i^l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[12]|0)+(c&d|o&~d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[2]|0)+(l^a&(i^l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[4]|0)+(c&d|o&~d)|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[14]|0)+(l^a&(i^l))|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[9]|0)+(c&d|o&~d)|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[11]|0)+(l^a&(i^l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[1]|0)+(c&d|o&~d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1518500249|0)+e[8]|0)+(l^a&(i^l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1548603684|0)+e[2]|0)+(c&d|o&~d)|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[3]|0)+((a|~i)^l)|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[15]|0)+((c|~o)^d)|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[10]|0)+((a|~i)^l)|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[5]|0)+((c|~o)^d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[14]|0)+((a|~i)^l)|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[1]|0)+((c|~o)^d)|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[4]|0)+((a|~i)^l)|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[3]|0)+((c|~o)^d)|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[9]|0)+((a|~i)^l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[7]|0)+((c|~o)^d)|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[15]|0)+((a|~i)^l)|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[14]|0)+((c|~o)^d)|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[8]|0)+((a|~i)^l)|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[6]|0)+((c|~o)^d)|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[1]|0)+((a|~i)^l)|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[9]|0)+((c|~o)^d)|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[2]|0)+((a|~i)^l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[11]|0)+((c|~o)^d)|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[7]|0)+((a|~i)^l)|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[8]|0)+((c|~o)^d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[0]|0)+((a|~i)^l)|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[12]|0)+((c|~o)^d)|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[6]|0)+((a|~i)^l)|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[2]|0)+((c|~o)^d)|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[13]|0)+((a|~i)^l)|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[10]|0)+((c|~o)^d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[11]|0)+((a|~i)^l)|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[0]|0)+((c|~o)^d)|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[5]|0)+((a|~i)^l)|0,f=(s<<7|s>>>25)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[4]|0)+((c|~o)^d)|0,f=(s<<7|s>>>25)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+1859775393|0)+e[12]|0)+((a|~i)^l)|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+1836072691|0)+e[13]|0)+((c|~o)^d)|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[1]|0)+(a&l|i&~l)|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[8]|0)+(d^c&(o^d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[9]|0)+(a&l|i&~l)|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[6]|0)+(d^c&(o^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[11]|0)+(a&l|i&~l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[4]|0)+(d^c&(o^d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[10]|0)+(a&l|i&~l)|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[1]|0)+(d^c&(o^d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[0]|0)+(a&l|i&~l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[3]|0)+(d^c&(o^d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[8]|0)+(a&l|i&~l)|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[11]|0)+(d^c&(o^d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[12]|0)+(a&l|i&~l)|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[15]|0)+(d^c&(o^d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[4]|0)+(a&l|i&~l)|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[0]|0)+(d^c&(o^d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[13]|0)+(a&l|i&~l)|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[5]|0)+(d^c&(o^d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[3]|0)+(a&l|i&~l)|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[12]|0)+(d^c&(o^d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[7]|0)+(a&l|i&~l)|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[2]|0)+(d^c&(o^d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[15]|0)+(a&l|i&~l)|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[13]|0)+(d^c&(o^d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[14]|0)+(a&l|i&~l)|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[9]|0)+(d^c&(o^d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[5]|0)+(a&l|i&~l)|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[7]|0)+(d^c&(o^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[6]|0)+(a&l|i&~l)|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[10]|0)+(d^c&(o^d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1894007588|0)+e[2]|0)+(a&l|i&~l)|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=((n+2053994217|0)+e[14]|0)+(d^c&(o^d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[4]|0)+(a^(i|~l))|0,f=(s<<9|s>>>23)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[12]|0)+(c^(o^d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[0]|0)+(a^(i|~l))|0,f=(s<<15|s>>>17)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[15]|0)+(c^(o^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[5]|0)+(a^(i|~l))|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[10]|0)+(c^(o^d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[9]|0)+(a^(i|~l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[4]|0)+(c^(o^d))|0,f=(s<<9|s>>>23)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[7]|0)+(a^(i|~l))|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[1]|0)+(c^(o^d))|0,f=(s<<12|s>>>20)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[12]|0)+(a^(i|~l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[5]|0)+(c^(o^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[2]|0)+(a^(i|~l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[8]|0)+(c^(o^d))|0,f=(s<<14|s>>>18)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[10]|0)+(a^(i|~l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[7]|0)+(c^(o^d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[14]|0)+(a^(i|~l))|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[6]|0)+(c^(o^d))|0,f=(s<<8|s>>>24)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[1]|0)+(a^(i|~l))|0,f=(s<<12|s>>>20)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[2]|0)+(c^(o^d))|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[3]|0)+(a^(i|~l))|0,f=(s<<13|s>>>19)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[13]|0)+(c^(o^d))|0,f=(s<<6|s>>>26)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[8]|0)+(a^(i|~l))|0,f=(s<<14|s>>>18)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[14]|0)+(c^(o^d))|0,f=(s<<5|s>>>27)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[11]|0)+(a^(i|~l))|0,f=(s<<11|s>>>21)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[0]|0)+(c^(o^d))|0,f=(s<<15|s>>>17)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[6]|0)+(a^(i|~l))|0,f=(s<<8|s>>>24)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[3]|0)+(c^(o^d))|0,f=(s<<13|s>>>19)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[15]|0)+(a^(i|~l))|0,f=(s<<5|s>>>27)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[9]|0)+(c^(o^d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,s=((r+-1454113458|0)+e[13]|0)+(a^(i|~l))|0,f=(s<<6|s>>>26)+u|0,r=u,u=l,l=i<<10|i>>>22,i=a,a=f,s=(n+e[11]|0)+(c^(o^d))|0,f=(s<<11|s>>>21)+h|0,n=h,h=d,d=o<<10|o>>>22,o=c,c=f,f=(t[1]+i|0)+d|0,t[1]=(t[2]+l|0)+h|0,t[2]=(t[3]+u|0)+n|0,t[3]=(t[4]+r|0)+c|0,t[4]=(t[0]+a|0)+o|0,t[0]=f}function su(t,e,r,n){let a=0;for(;a+4<=e;a+=4)r[a>>>2]=t[a]|t[a+1]<<8|t[a+2]<<16|t[a+3]<<24;let c=0,i=0;for(;a<e;a++,i+=8)c|=t[a]<<i;r[a>>>2]=c|128<<i;let o=e>55;if(r[o?30:14]=e*8,n.set(Gs),io(n,r),o){for(let d=0;d<16;d++)r[d]=r[d+16];io(n,r)}let l=new Uint8Array(20);for(let d=0;d<5;d++)iu(l,4*d,n[d]);return l}function cu(t,e){try{return su(t,e,Vs,Ys)}finally{let r=e>55?32:16;for(let n=0;n<r;n++)Vs[n]=0;for(let n=0;n<5;n++)Ys[n]=0}}var so=class extends Dt{constructor(){super(64,20,8,!0);N(this,"S",Gs.slice())}get(){return this.S}_cloneInto(r){return(r||(r=new this.constructor)).S.set(this.S),this._cloneIntoMeta(r)}process(r,n){for(let a=0;a<16;a++,n+=4)oo[a]=r.getInt32(n,!0);io(this.S,oo)}roundClean(){for(let r=0;r<16;r++)oo[r]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let r=0;r<5;r++)this.S[r]=0}},lu=lr(()=>new so);function du(t){return cr(t,119,cu)}var $s=du(lu);var ho=er(at),fo=41,uu=100,fu=169,co=2147483648,po=t=>String(t||"").normalize("NFKD").trim().toLowerCase().split(/\s+/).join(" "),Xs=()=>Jo(Zr,128),Br=t=>ei(t,Zr),hu=t=>$s(at(t)),pu=t=>Array.from(t,e=>e.toString(16).padStart(2,"0")).join(""),Js=t=>{let e=new Uint8Array(21);return e[0]=fo,e.set(hu(t),1),ho.encode(e)};function go(t){try{let e=ho.decode(String(t).trim());return e.length!==21||e[0]!==fo&&e[0]!==uu?null:{kind:e[0]===fo?"key":"script",hash:pu(e.slice(1))}}catch{return null}}function gn(t,e="",r=0){let n=nr.fromMasterSeed(ti(t,e)).deriveChild(co+88).deriveChild(co).deriveChild(co+r);return{priv:n.privateKey,address:Js(n.publicKey)}}function Ct(t){let e=ho.decode(String(t).trim());if(e[0]!==fu||!(e.length===33||e.length===34&&e[33]===1))throw new Error("This is not an HTMLCOIN private key.");let r=e.slice(1,33);return{priv:r,compressed:e.length===34,address:Js(Cr.getPublicKey(r,e.length===34))}}var Qs=new TextEncoder,gu=new TextDecoder,Zs=6e5,lo=t=>btoa(String.fromCharCode(...t)),uo=t=>Uint8Array.from(atob(t),e=>e.charCodeAt(0));async function Ws(t,e,r){let n=await crypto.subtle.importKey("raw",Qs.encode(t.normalize("NFKC")),"PBKDF2",!1,["deriveKey"]);return crypto.subtle.deriveKey({name:"PBKDF2",hash:"SHA-256",salt:e,iterations:r},n,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"])}async function ec(t,e){let r=crypto.getRandomValues(new Uint8Array(16)),n=crypto.getRandomValues(new Uint8Array(12)),a=await crypto.subtle.encrypt({name:"AES-GCM",iv:n},await Ws(e,r,Zs),Qs.encode(JSON.stringify(t)));return{v:1,iter:Zs,salt:lo(r),iv:lo(n),ct:lo(new Uint8Array(a))}}async function mn(t,e){try{return JSON.parse(gu.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:uo(t.iv)},await Ws(e,uo(t.salt),t.iter),uo(t.ct))))}catch{throw new Error("Wrong password.")}}var qt=function(t,e){let a=t,c=bn[e],i=null,o=0,l=null,d=[],u={},h=function(B,R){o=a*4+17,i=(function(x){let O=new Array(x);for(let S=0;S<x;S+=1){O[S]=new Array(x);for(let K=0;K<x;K+=1)O[S][K]=null}return O})(o),s(0,0),s(o-7,0),s(0,o-7),k(),C(),H(B,R),a>=7&&T(B),l==null&&(l=ne(a,c,d)),j(l,R)},s=function(B,R){for(let x=-1;x<=7;x+=1)if(!(B+x<=-1||o<=B+x))for(let O=-1;O<=7;O+=1)R+O<=-1||o<=R+O||(0<=x&&x<=6&&(O==0||O==6)||0<=O&&O<=6&&(x==0||x==6)||2<=x&&x<=4&&2<=O&&O<=4?i[B+x][R+O]=!0:i[B+x][R+O]=!1)},f=function(){let B=0,R=0;for(let x=0;x<8;x+=1){h(!0,x);let O=dt.getLostPoint(u);(x==0||B>O)&&(B=O,R=x)}return R},C=function(){for(let B=8;B<o-8;B+=1)i[B][6]==null&&(i[B][6]=B%2==0);for(let B=8;B<o-8;B+=1)i[6][B]==null&&(i[6][B]=B%2==0)},k=function(){let B=dt.getPatternPosition(a);for(let R=0;R<B.length;R+=1)for(let x=0;x<B.length;x+=1){let O=B[R],S=B[x];if(i[O][S]==null)for(let K=-2;K<=2;K+=1)for(let G=-2;G<=2;G+=1)K==-2||K==2||G==-2||G==2||K==0&&G==0?i[O+K][S+G]=!0:i[O+K][S+G]=!1}},T=function(B){let R=dt.getBCHTypeNumber(a);for(let x=0;x<18;x+=1){let O=!B&&(R>>x&1)==1;i[Math.floor(x/3)][x%3+o-8-3]=O}for(let x=0;x<18;x+=1){let O=!B&&(R>>x&1)==1;i[x%3+o-8-3][Math.floor(x/3)]=O}},H=function(B,R){let x=c<<3|R,O=dt.getBCHTypeInfo(x);for(let S=0;S<15;S+=1){let K=!B&&(O>>S&1)==1;S<6?i[S][8]=K:S<8?i[S+1][8]=K:i[o-15+S][8]=K}for(let S=0;S<15;S+=1){let K=!B&&(O>>S&1)==1;S<8?i[8][o-S-1]=K:S<9?i[8][15-S-1+1]=K:i[8][15-S-1]=K}i[o-8][8]=!B},j=function(B,R){let x=-1,O=o-1,S=7,K=0,G=dt.getMaskFunction(R);for(let Q=o-1;Q>0;Q-=2)for(Q==6&&(Q-=1);;){for(let W=0;W<2;W+=1)if(i[O][Q-W]==null){let re=!1;K<B.length&&(re=(B[K]>>>S&1)==1),G(O,Q-W)&&(re=!re),i[O][Q-W]=re,S-=1,S==-1&&(K+=1,S=7)}if(O+=x,O<0||o<=O){O-=x,x=-x;break}}},U=function(B,R){let x=0,O=0,S=0,K=new Array(R.length),G=new Array(R.length);for(let Y=0;Y<R.length;Y+=1){let J=R[Y].dataCount,X=R[Y].totalCount-J;O=Math.max(O,J),S=Math.max(S,X),K[Y]=new Array(J);for(let b=0;b<K[Y].length;b+=1)K[Y][b]=255&B.getBuffer()[b+x];x+=J;let ue=dt.getErrorCorrectPolynomial(X),I=yn(K[Y],ue.getLength()-1).mod(ue);G[Y]=new Array(ue.getLength()-1);for(let b=0;b<G[Y].length;b+=1){let g=b+I.getLength()-G[Y].length;G[Y][b]=g>=0?I.getAt(g):0}}let Q=0;for(let Y=0;Y<R.length;Y+=1)Q+=R[Y].totalCount;let W=new Array(Q),re=0;for(let Y=0;Y<O;Y+=1)for(let J=0;J<R.length;J+=1)Y<K[J].length&&(W[re]=K[J][Y],re+=1);for(let Y=0;Y<S;Y+=1)for(let J=0;J<R.length;J+=1)Y<G[J].length&&(W[re]=G[J][Y],re+=1);return W},ne=function(B,R,x){let O=nc.getRSBlocks(B,R),S=rc();for(let G=0;G<x.length;G+=1){let Q=x[G];S.put(Q.getMode(),4),S.put(Q.getLength(),dt.getLengthInBits(Q.getMode(),B)),Q.write(S)}let K=0;for(let G=0;G<O.length;G+=1)K+=O[G].dataCount;if(S.getLengthInBits()>K*8)throw"code length overflow. ("+S.getLengthInBits()+">"+K*8+")";for(S.getLengthInBits()+4<=K*8&&S.put(0,4);S.getLengthInBits()%8!=0;)S.putBit(!1);for(;!(S.getLengthInBits()>=K*8||(S.put(236,8),S.getLengthInBits()>=K*8));)S.put(17,8);return U(S,O)};u.addData=function(B,R){R=R||"Byte";let x=null;switch(R){case"Numeric":x=mu(B);break;case"Alphanumeric":x=bu(B);break;case"Byte":x=yu(B);break;case"Kanji":x=wu(B);break;default:throw"mode:"+R}d.push(x),l=null},u.isDark=function(B,R){if(B<0||o<=B||R<0||o<=R)throw B+","+R;return i[B][R]},u.getModuleCount=function(){return o},u.make=function(){if(a<1){let B=1;for(;B<40;B++){let R=nc.getRSBlocks(B,c),x=rc();for(let S=0;S<d.length;S++){let K=d[S];x.put(K.getMode(),4),x.put(K.getLength(),dt.getLengthInBits(K.getMode(),B)),K.write(x)}let O=0;for(let S=0;S<R.length;S++)O+=R[S].dataCount;if(x.getLengthInBits()<=O*8)break}a=B}h(!1,f())},u.createTableTag=function(B,R){B=B||2,R=typeof R>"u"?B*4:R;let x="";x+='<table style="',x+=" border-width: 0px; border-style: none;",x+=" border-collapse: collapse;",x+=" padding: 0px; margin: "+R+"px;",x+='">',x+="<tbody>";for(let O=0;O<u.getModuleCount();O+=1){x+="<tr>";for(let S=0;S<u.getModuleCount();S+=1)x+='<td style="',x+=" border-width: 0px; border-style: none;",x+=" border-collapse: collapse;",x+=" padding: 0px; margin: 0px;",x+=" width: "+B+"px;",x+=" height: "+B+"px;",x+=" background-color: ",x+=u.isDark(O,S)?"#000000":"#ffffff",x+=";",x+='"/>';x+="</tr>"}return x+="</tbody>",x+="</table>",x},u.createSvgTag=function(B,R,x,O){let S={};typeof arguments[0]=="object"&&(S=arguments[0],B=S.cellSize,R=S.margin,x=S.alt,O=S.title),B=B||2,R=typeof R>"u"?B*4:R,x=typeof x=="string"?{text:x}:x||{},x.text=x.text||null,x.id=x.text?x.id||"qrcode-description":null,O=typeof O=="string"?{text:O}:O||{},O.text=O.text||null,O.id=O.text?O.id||"qrcode-title":null;let K=u.getModuleCount()*B+R*2,G,Q,W,re,Y="",J;for(J="l"+B+",0 0,"+B+" -"+B+",0 0,-"+B+"z ",Y+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',Y+=S.scalable?"":' width="'+K+'px" height="'+K+'px"',Y+=' viewBox="0 0 '+K+" "+K+'" ',Y+=' preserveAspectRatio="xMinYMin meet"',Y+=O.text||x.text?' role="img" aria-labelledby="'+$([O.id,x.id].join(" ").trim())+'"':"",Y+=">",Y+=O.text?'<title id="'+$(O.id)+'">'+$(O.text)+"</title>":"",Y+=x.text?'<description id="'+$(x.id)+'">'+$(x.text)+"</description>":"",Y+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',Y+='<path d="',W=0;W<u.getModuleCount();W+=1)for(re=W*B+R,G=0;G<u.getModuleCount();G+=1)u.isDark(W,G)&&(Q=G*B+R,Y+="M"+Q+","+re+J);return Y+='" stroke="transparent" fill="black"/>',Y+="</svg>",Y},u.createDataURL=function(B,R){B=B||2,R=typeof R>"u"?B*4:R;let x=u.getModuleCount()*B+R*2,O=R,S=x-R;return Eu(x,x,function(K,G){if(O<=K&&K<S&&O<=G&&G<S){let Q=Math.floor((K-O)/B),W=Math.floor((G-O)/B);return u.isDark(W,Q)?0:1}else return 1})},u.createImgTag=function(B,R,x){B=B||2,R=typeof R>"u"?B*4:R;let O=u.getModuleCount()*B+R*2,S="";return S+="<img",S+=' src="',S+=u.createDataURL(B,R),S+='"',S+=' width="',S+=O,S+='"',S+=' height="',S+=O,S+='"',x&&(S+=' alt="',S+=$(x),S+='"'),S+="/>",S};let $=function(B){let R="";for(let x=0;x<B.length;x+=1){let O=B.charAt(x);switch(O){case"<":R+="&lt;";break;case">":R+="&gt;";break;case"&":R+="&amp;";break;case'"':R+="&quot;";break;default:R+=O;break}}return R},se=function(B){B=typeof B>"u"?2:B;let x=u.getModuleCount()*1+B*2,O=B,S=x-B,K,G,Q,W,re,Y={"██":"█","█ ":"▀"," █":"▄","  ":" "},J={"██":"▀","█ ":"▀"," █":" ","  ":" "},X="";for(K=0;K<x;K+=2){for(Q=Math.floor((K-O)/1),W=Math.floor((K+1-O)/1),G=0;G<x;G+=1)re="█",O<=G&&G<S&&O<=K&&K<S&&u.isDark(Q,Math.floor((G-O)/1))&&(re=" "),O<=G&&G<S&&O<=K+1&&K+1<S&&u.isDark(W,Math.floor((G-O)/1))?re+=" ":re+="█",X+=B<1&&K+1>=S?J[re]:Y[re];X+=`
`}return x%2&&B>0?X.substring(0,X.length-x-1)+Array(x+1).join("▀"):X.substring(0,X.length-1)};return u.createASCII=function(B,R){if(B=B||1,B<2)return se(R);B-=1,R=typeof R>"u"?B*2:R;let x=u.getModuleCount()*B+R*2,O=R,S=x-R,K,G,Q,W,re=Array(B+1).join("██"),Y=Array(B+1).join("  "),J="",X="";for(K=0;K<x;K+=1){for(Q=Math.floor((K-O)/B),X="",G=0;G<x;G+=1)W=1,O<=G&&G<S&&O<=K&&K<S&&u.isDark(Q,Math.floor((G-O)/B))&&(W=0),X+=W?re:Y;for(Q=0;Q<B;Q+=1)J+=X+`
`}return J.substring(0,J.length-1)},u.renderTo2dContext=function(B,R){R=R||2;let x=u.getModuleCount();for(let O=0;O<x;O++)for(let S=0;S<x;S++)B.fillStyle=u.isDark(O,S)?"black":"white",B.fillRect(S*R,O*R,R,R)},u};qt.stringToBytes=function(t){let e=[];for(let r=0;r<t.length;r+=1){let n=t.charCodeAt(r);e.push(n&255)}return e};qt.createStringToBytes=function(t,e){let r=(function(){let a=xu(t),c=function(){let l=a.read();if(l==-1)throw"eof";return l},i=0,o={};for(;;){let l=a.read();if(l==-1)break;let d=c(),u=c(),h=c(),s=String.fromCharCode(l<<8|d),f=u<<8|h;o[s]=f,i+=1}if(i!=e)throw i+" != "+e;return o})(),n=63;return function(a){let c=[];for(let i=0;i<a.length;i+=1){let o=a.charCodeAt(i);if(o<128)c.push(o);else{let l=r[a.charAt(i)];typeof l=="number"?(l&255)==l?c.push(l):(c.push(l>>>8),c.push(l&255)):c.push(n)}}return c}};var Ee={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},bn={L:1,M:0,Q:3,H:2},lt={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},dt=(function(){let t=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,r=7973,n=21522,a={},c=function(i){let o=0;for(;i!=0;)o+=1,i>>>=1;return o};return a.getBCHTypeInfo=function(i){let o=i<<10;for(;c(o)-c(e)>=0;)o^=e<<c(o)-c(e);return(i<<10|o)^n},a.getBCHTypeNumber=function(i){let o=i<<12;for(;c(o)-c(r)>=0;)o^=r<<c(o)-c(r);return i<<12|o},a.getPatternPosition=function(i){return t[i-1]},a.getMaskFunction=function(i){switch(i){case lt.PATTERN000:return function(o,l){return(o+l)%2==0};case lt.PATTERN001:return function(o,l){return o%2==0};case lt.PATTERN010:return function(o,l){return l%3==0};case lt.PATTERN011:return function(o,l){return(o+l)%3==0};case lt.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case lt.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case lt.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case lt.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+i}},a.getErrorCorrectPolynomial=function(i){let o=yn([1],0);for(let l=0;l<i;l+=1)o=o.multiply(yn([1,ut.gexp(l)],0));return o},a.getLengthInBits=function(i,o){if(1<=o&&o<10)switch(i){case Ee.MODE_NUMBER:return 10;case Ee.MODE_ALPHA_NUM:return 9;case Ee.MODE_8BIT_BYTE:return 8;case Ee.MODE_KANJI:return 8;default:throw"mode:"+i}else if(o<27)switch(i){case Ee.MODE_NUMBER:return 12;case Ee.MODE_ALPHA_NUM:return 11;case Ee.MODE_8BIT_BYTE:return 16;case Ee.MODE_KANJI:return 10;default:throw"mode:"+i}else if(o<41)switch(i){case Ee.MODE_NUMBER:return 14;case Ee.MODE_ALPHA_NUM:return 13;case Ee.MODE_8BIT_BYTE:return 16;case Ee.MODE_KANJI:return 12;default:throw"mode:"+i}else throw"type:"+o},a.getLostPoint=function(i){let o=i.getModuleCount(),l=0;for(let h=0;h<o;h+=1)for(let s=0;s<o;s+=1){let f=0,C=i.isDark(h,s);for(let k=-1;k<=1;k+=1)if(!(h+k<0||o<=h+k))for(let T=-1;T<=1;T+=1)s+T<0||o<=s+T||k==0&&T==0||C==i.isDark(h+k,s+T)&&(f+=1);f>5&&(l+=3+f-5)}for(let h=0;h<o-1;h+=1)for(let s=0;s<o-1;s+=1){let f=0;i.isDark(h,s)&&(f+=1),i.isDark(h+1,s)&&(f+=1),i.isDark(h,s+1)&&(f+=1),i.isDark(h+1,s+1)&&(f+=1),(f==0||f==4)&&(l+=3)}for(let h=0;h<o;h+=1)for(let s=0;s<o-6;s+=1)i.isDark(h,s)&&!i.isDark(h,s+1)&&i.isDark(h,s+2)&&i.isDark(h,s+3)&&i.isDark(h,s+4)&&!i.isDark(h,s+5)&&i.isDark(h,s+6)&&(l+=40);for(let h=0;h<o;h+=1)for(let s=0;s<o-6;s+=1)i.isDark(s,h)&&!i.isDark(s+1,h)&&i.isDark(s+2,h)&&i.isDark(s+3,h)&&i.isDark(s+4,h)&&!i.isDark(s+5,h)&&i.isDark(s+6,h)&&(l+=40);let d=0;for(let h=0;h<o;h+=1)for(let s=0;s<o;s+=1)i.isDark(s,h)&&(d+=1);let u=Math.abs(100*d/o/o-50)/5;return l+=u*10,l},a})(),ut=(function(){let t=new Array(256),e=new Array(256);for(let n=0;n<8;n+=1)t[n]=1<<n;for(let n=8;n<256;n+=1)t[n]=t[n-4]^t[n-5]^t[n-6]^t[n-8];for(let n=0;n<255;n+=1)e[t[n]]=n;let r={};return r.glog=function(n){if(n<1)throw"glog("+n+")";return e[n]},r.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return t[n]},r})(),yn=function(t,e){if(typeof t.length>"u")throw t.length+"/"+e;let r=(function(){let a=0;for(;a<t.length&&t[a]==0;)a+=1;let c=new Array(t.length-a+e);for(let i=0;i<t.length-a;i+=1)c[i]=t[i+a];return c})(),n={};return n.getAt=function(a){return r[a]},n.getLength=function(){return r.length},n.multiply=function(a){let c=new Array(n.getLength()+a.getLength()-1);for(let i=0;i<n.getLength();i+=1)for(let o=0;o<a.getLength();o+=1)c[i+o]^=ut.gexp(ut.glog(n.getAt(i))+ut.glog(a.getAt(o)));return yn(c,0)},n.mod=function(a){if(n.getLength()-a.getLength()<0)return n;let c=ut.glog(n.getAt(0))-ut.glog(a.getAt(0)),i=new Array(n.getLength());for(let o=0;o<n.getLength();o+=1)i[o]=n.getAt(o);for(let o=0;o<a.getLength();o+=1)i[o]^=ut.gexp(ut.glog(a.getAt(o))+c);return yn(i,0).mod(a)},n},nc=(function(){let t=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],e=function(a,c){let i={};return i.totalCount=a,i.dataCount=c,i},r={},n=function(a,c){switch(c){case bn.L:return t[(a-1)*4+0];case bn.M:return t[(a-1)*4+1];case bn.Q:return t[(a-1)*4+2];case bn.H:return t[(a-1)*4+3];default:return}};return r.getRSBlocks=function(a,c){let i=n(a,c);if(typeof i>"u")throw"bad rs block @ typeNumber:"+a+"/errorCorrectionLevel:"+c;let o=i.length/3,l=[];for(let d=0;d<o;d+=1){let u=i[d*3+0],h=i[d*3+1],s=i[d*3+2];for(let f=0;f<u;f+=1)l.push(e(h,s))}return l},r})(),rc=function(){let t=[],e=0,r={};return r.getBuffer=function(){return t},r.getAt=function(n){let a=Math.floor(n/8);return(t[a]>>>7-n%8&1)==1},r.put=function(n,a){for(let c=0;c<a;c+=1)r.putBit((n>>>a-c-1&1)==1)},r.getLengthInBits=function(){return e},r.putBit=function(n){let a=Math.floor(e/8);t.length<=a&&t.push(0),n&&(t[a]|=128>>>e%8),e+=1},r},mu=function(t){let e=Ee.MODE_NUMBER,r=t,n={};n.getMode=function(){return e},n.getLength=function(i){return r.length},n.write=function(i){let o=r,l=0;for(;l+2<o.length;)i.put(a(o.substring(l,l+3)),10),l+=3;l<o.length&&(o.length-l==1?i.put(a(o.substring(l,l+1)),4):o.length-l==2&&i.put(a(o.substring(l,l+2)),7))};let a=function(i){let o=0;for(let l=0;l<i.length;l+=1)o=o*10+c(i.charAt(l));return o},c=function(i){if("0"<=i&&i<="9")return i.charCodeAt(0)-48;throw"illegal char :"+i};return n},bu=function(t){let e=Ee.MODE_ALPHA_NUM,r=t,n={};n.getMode=function(){return e},n.getLength=function(c){return r.length},n.write=function(c){let i=r,o=0;for(;o+1<i.length;)c.put(a(i.charAt(o))*45+a(i.charAt(o+1)),11),o+=2;o<i.length&&c.put(a(i.charAt(o)),6)};let a=function(c){if("0"<=c&&c<="9")return c.charCodeAt(0)-48;if("A"<=c&&c<="Z")return c.charCodeAt(0)-65+10;switch(c){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+c}};return n},yu=function(t){let e=Ee.MODE_8BIT_BYTE,r=t,n=qt.stringToBytes(t),a={};return a.getMode=function(){return e},a.getLength=function(c){return n.length},a.write=function(c){for(let i=0;i<n.length;i+=1)c.put(n[i],8)},a},wu=function(t){let e=Ee.MODE_KANJI,r=t,n=qt.stringToBytes;(function(i,o){let l=n(i);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("友",38726);let a=n(t),c={};return c.getMode=function(){return e},c.getLength=function(i){return~~(a.length/2)},c.write=function(i){let o=a,l=0;for(;l+1<o.length;){let d=(255&o[l])<<8|255&o[l+1];if(33088<=d&&d<=40956)d-=33088;else if(57408<=d&&d<=60351)d-=49472;else throw"illegal char at "+(l+1)+"/"+d;d=(d>>>8&255)*192+(d&255),i.put(d,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},c},ac=function(){let t=[],e={};return e.writeByte=function(r){t.push(r&255)},e.writeShort=function(r){e.writeByte(r),e.writeByte(r>>>8)},e.writeBytes=function(r,n,a){n=n||0,a=a||r.length;for(let c=0;c<a;c+=1)e.writeByte(r[c+n])},e.writeString=function(r){for(let n=0;n<r.length;n+=1)e.writeByte(r.charCodeAt(n))},e.toByteArray=function(){return t},e.toString=function(){let r="";r+="[";for(let n=0;n<t.length;n+=1)n>0&&(r+=","),r+=t[n];return r+="]",r},e},ku=function(){let t=0,e=0,r=0,n="",a={},c=function(o){n+=String.fromCharCode(i(o&63))},i=function(o){if(o<0)throw"n:"+o;if(o<26)return 65+o;if(o<52)return 97+(o-26);if(o<62)return 48+(o-52);if(o==62)return 43;if(o==63)return 47;throw"n:"+o};return a.writeByte=function(o){for(t=t<<8|o&255,e+=8,r+=1;e>=6;)c(t>>>e-6),e-=6},a.flush=function(){if(e>0&&(c(t<<6-e),t=0,e=0),r%3!=0){let o=3-r%3;for(let l=0;l<o;l+=1)n+="="}},a.toString=function(){return n},a},xu=function(t){let e=t,r=0,n=0,a=0,c={};c.read=function(){for(;a<8;){if(r>=e.length){if(a==0)return-1;throw"unexpected end of file./"+a}let l=e.charAt(r);if(r+=1,l=="=")return a=0,-1;if(l.match(/^\s$/))continue;n=n<<6|i(l.charCodeAt(0)),a+=6}let o=n>>>a-8&255;return a-=8,o};let i=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return c},vu=function(t,e){let r=t,n=e,a=new Array(t*e),c={};c.setPixel=function(d,u,h){a[u*r+d]=h},c.write=function(d){d.writeString("GIF87a"),d.writeShort(r),d.writeShort(n),d.writeByte(128),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(255),d.writeByte(255),d.writeByte(255),d.writeString(","),d.writeShort(0),d.writeShort(0),d.writeShort(r),d.writeShort(n),d.writeByte(0);let u=2,h=o(u);d.writeByte(u);let s=0;for(;h.length-s>255;)d.writeByte(255),d.writeBytes(h,s,255),s+=255;d.writeByte(h.length-s),d.writeBytes(h,s,h.length-s),d.writeByte(0),d.writeString(";")};let i=function(d){let u=d,h=0,s=0,f={};return f.write=function(C,k){if(C>>>k)throw"length over";for(;h+k>=8;)u.writeByte(255&(C<<h|s)),k-=8-h,C>>>=8-h,s=0,h=0;s=C<<h|s,h=h+k},f.flush=function(){h>0&&u.writeByte(s)},f},o=function(d){let u=1<<d,h=(1<<d)+1,s=d+1,f=l();for(let j=0;j<u;j+=1)f.add(String.fromCharCode(j));f.add(String.fromCharCode(u)),f.add(String.fromCharCode(h));let C=ac(),k=i(C);k.write(u,s);let T=0,H=String.fromCharCode(a[T]);for(T+=1;T<a.length;){let j=String.fromCharCode(a[T]);T+=1,f.contains(H+j)?H=H+j:(k.write(f.indexOf(H),s),f.size()<4095&&(f.size()==1<<s&&(s+=1),f.add(H+j)),H=j)}return k.write(f.indexOf(H),s),k.write(h,s),k.flush(),C.toByteArray()},l=function(){let d={},u=0,h={};return h.add=function(s){if(h.contains(s))throw"dup key:"+s;d[s]=u,u+=1},h.size=function(){return u},h.indexOf=function(s){return d[s]},h.contains=function(s){return typeof d[s]<"u"},h};return c},Eu=function(t,e,r){let n=vu(t,e);for(let o=0;o<e;o+=1)for(let l=0;l<t;l+=1)n.setPixel(l,o,r(l,o));let a=ac();n.write(a);let c=ku(),i=a.toByteArray();for(let o=0;o<i.length;o+=1)c.writeByte(i[o]);return c.flush(),"data:image/gif;base64,"+c},oc=qt,Th=qt.stringToBytes;function Vt(t,e){t=String(t);let r=t[0]==="-";r&&(t=t.slice(1)),t=t.padStart(e+1,"0");let n=t.slice(0,t.length-e),a=e?t.slice(-e).replace(/0+$/,""):"";return(r?"-":"")+n.replace(/\B(?=(\d{3})+$)/g,",")+(a?"."+a:"")}var Ar=`Home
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
`;var ic=`Simula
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
`;var sc=`ہوم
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
`;var cc=`होम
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
`;var lc=`الرئيسية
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
`;var dc=`خانه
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
`;var uc=`Inicio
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
`;var fc=`Início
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
`;var hc=`Accueil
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
`;var pc=`Start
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
`;var gc=`Start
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
`;var mc=`Главная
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
`;var bc=`Ana sayfa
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
`;var yc=`Beranda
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
`;var wc=`Trang chủ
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
`;var kc=`홈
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
`;var xc=`ホーム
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
`;var vc=`首页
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
`;var Vh="about tech paper com sup h1 sub cta1 cta2 st_sync st_pause st_live st_off blocks about_h about_p tech_h t1h t1 t2h t2 t3h t3 n1 n2 n3 plan_h p1 p2 p3 p4 wallet_h wallet_p paper_h paper_p com_h com_p who_h who_p foot".split(" "),mo={en:"English",tl:"Filipino",ur:"اردو",hi:"हिन्दी",ar:"العربية",fa:"فارسی",es:"Español",pt:"Português",fr:"Français",de:"Deutsch",nl:"Nederlands",ru:"Русский",tr:"Türkçe",id:"Bahasa Indonesia",vi:"Tiếng Việt",ko:"한국어",ja:"日本語",zh:"中文"},Ec=["ur","ar","fa"];var Tc={en:Ar,tl:ic,ur:sc,hi:cc,ar:lc,fa:dc,es:uc,pt:fc,fr:hc,de:pc,nl:gc,ru:mc,tr:bc,id:yc,vi:wc,ko:kc,ja:xc,zh:vc},bo=t=>t.trimEnd().split(`
`),Cc=new Map(bo(Ar).map((t,e)=>[t,e])),Yt="en",Bc=bo(Ar),Re=()=>Yt;function yo(t){Yt=Tc[t]?t:"en",Bc=bo(Tc[Yt]),document.documentElement.lang=Yt,document.documentElement.dir=Ec.includes(Yt)?"rtl":"ltr"}function Ac(){let t;try{t=localStorage.getItem("hcLang")}catch{}yo(t)}var ee=(t,...e)=>{let r=Cc.get(t);return(r===void 0?t:Bc[r]).replace(/\{(\d)\}/g,(n,a)=>e[a])};var Ku=t=>Cc.has(t),Bt=t=>Ku(t)||Yt==="en"?ee(t):ee("Something went wrong. Please try again.");var Oc="http://www.w3.org/2000/svg";function Ic(t){for(let e of t.querySelectorAll("input[type=password]")){let r=document.createElement("div"),n=document.createElement("button"),a=document.createElementNS(Oc,"svg"),c=(l,d)=>{let u=document.createElementNS(Oc,l);for(let h in d)u.setAttribute(h,d[h]);return a.append(u),u};a.setAttribute("viewBox","0 0 24 24"),a.setAttribute("aria-hidden","true"),c("path",{d:"M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"}),c("circle",{cx:12,cy:12,r:3});let i=c("path",{d:"M4 20 20 4"}),o=()=>{let l=e.type==="text";n.setAttribute("aria-label",ee(l?"Hide":"Show")),n.setAttribute("aria-pressed",l),i.setAttribute("visibility",l?"visible":"hidden")};r.className="eye",n.type="button",n.append(a),e.setAttribute("autocapitalize","none"),e.setAttribute("spellcheck","false"),e.replaceWith(r),r.append(e,n),o(),n.onclick=()=>{e.type=e.type==="text"?"password":"text",o(),e.focus()}}}var xn=t=>document.createTextNode(t),wn="hcTickets",wo="hcNewsSeen",ko=(t,e)=>{try{return JSON.parse(localStorage.getItem(t))??e}catch{return e}},kn=(t,e)=>{try{localStorage.setItem(t,JSON.stringify(e))}catch{}},Gt=async(t,e,r={})=>{let n=await fetch("/api/desk/"+t,e?{method:"POST",headers:{"Content-Type":"application/json",...r},body:JSON.stringify(e)}:{headers:r}),a=await n.json();if(!n.ok){let c=new Error(a.error||"Something went wrong");throw c.status=n.status,c}return a},vn=t=>new Date(t*1e3).toLocaleString(Re()==="en"?"en-GB":Re(),{calendar:"gregory",day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"});function xo(t){let e=t.toLowerCase().split(/[^a-z]+/).filter(Boolean);for(let r of[12,15,18,21,24])for(let n=0;n+r<=e.length;n++)if(Br(e.slice(n,n+r).join(" ")))return!0;return t.split(/[^A-Za-z0-9]+/).some(r=>{if(/^(0x)?[0-9a-f]{64}$/i.test(r)||r.length<50||r.length>53)return!1;try{return Ct(r),!0}catch{return!1}})}function Nc({h:t,show:e,errBox:r,busy:n}){let a=[],c={},i=()=>ko(wn,[]),o=k=>k.messages.filter(T=>T.team).length,l=()=>({news:a.filter(k=>k.id>ko(wo,0)).length,support:i().filter(k=>c[k.code]&&o(c[k.code])>(k.seen||0)).length});function d(){let k=l();for(let T of["news","support"]){let H=document.getElementById("b-"+T);H.textContent=k[T]||"",H.hidden=!k[T],k[T]&&H.setAttribute("aria-label",k[T]+" new")}document.title=(k.news+k.support?"("+(k.news+k.support)+") ":"")+"HTMLCOIN Hub"}async function u(){try{a=(await Gt("news")).news}catch{}for(let k of i().slice(0,10))try{c[k.code]=await Gt("ticket",null,{"X-Ticket":k.code})}catch(T){T.status===404&&(c[k.code]=null)}d()}let h=k=>{if(xo(k))throw new Error("Your message contains a wallet phrase or private key. Remove it. Support never needs it.")};function s(){let k=ko(wo,0),T=t("div",{},t("p",{},"Loading…"));e(t("h2",{},"News from the team"),T),u().then(()=>{T.replaceChildren(...a.length?a.map(H=>t("article",{class:"c"},H.id>k&&t("span",{class:"tag new"},"NEW"),t("b",{class:"t"},xn(H.title)),t("div",{class:"m"},vn(H.at)),t("p",{class:"txt"},xn(H.body)))):[t("div",{class:"c"},t("p",{},"No news yet. Updates about the restart will appear here."))]),a.length&&kn(wo,a[0].id),d()})}function f(){let k=t("select",{id:"tp"},["Wallet","Node and mining","Tokens","Other"].map(x=>t("option",{value:x},x))),T=t("input",{id:"sj",maxlength:120}),H=t("textarea",{id:"ms",maxlength:4e3}),j=r(),U=t("button",{},"Send ticket");U.onclick=()=>n(U,j,async()=>{if(!T.value.trim()||!H.value.trim())throw new Error("Write a subject and a message.");h(T.value+" "+H.value);let x=await Gt("open",{topic:k.value,subject:T.value,text:H.value});kn(wn,[{code:x.code,subject:T.value.trim(),seen:0},...i()]),C(x.code,!0)});let ne=t("div"),$=t("input",{id:"tc",autocomplete:"off",spellcheck:"false",autocapitalize:"characters"}),se=r(),B=t("button",{class:"b"},"Open ticket");B.onclick=()=>n(B,se,async()=>{let x=$.value.toUpperCase().replace(/[^A-Z2-7]/g,""),O=await Gt("ticket",null,{"X-Ticket":x});i().some(S=>S.code===x)||kn(wn,[{code:x,subject:O.subject,seen:0},...i()]),C(x)});let R=()=>ne.replaceChildren(...i().length?[t("h2",{},"Your tickets"),...i().map(x=>{let O=c[x.code],S=O&&o(O)>(x.seen||0);return t("button",{class:"b pick",onclick:()=>C(x.code)},t("b",{},xn(x.subject)),t("span",{},O===null?"Removed by the team":O?S?"New reply":O.open?O.waiting?"Waiting for the team":"Answered":"Closed":""))})]:[]);R(),u().then(R),e(ne,t("h2",{},"Ask the team"),t("div",{class:"c"},t("p",{},t("b",{},"Never send your 12 words, private key or password.")," ","The team will never ask for them."),t("label",{for:"tp"},"Topic"),k,t("label",{for:"sj"},"Subject"),T,t("label",{for:"ms"},"Message"),H,j,t("div",{class:"row"},U)),t("h2",{},"Open a ticket from another device"),t("div",{class:"c"},t("label",{for:"tc"},"Ticket code"),$,se,t("div",{class:"row"},B)))}async function C(k,T){let H=r(),j;try{j=await Gt("ticket",null,{"X-Ticket":k})}catch($){return H.textContent=Bt($.message),e(t("h2",{},"Support"),t("div",{class:"c"},H,t("div",{class:"row"},t("button",{class:"b",onclick:f},"Back"),t("button",{class:"b",onclick:()=>{kn(wn,i().filter(se=>se.code!==k)),f()}},"Forget on this device"))))}c[k]=j,kn(wn,i().map($=>$.code===k?{...$,seen:o(j)}:$)),d();let U=t("textarea",{id:"rp",maxlength:4e3}),ne=t("button",{},"Send reply");ne.onclick=()=>n(ne,H,async()=>{if(!U.value.trim())throw new Error("Write a message.");h(U.value),await Gt("reply",{text:U.value},{"X-Ticket":k}),C(k)}),e(t("h2",{},xn(j.subject)),T&&t("div",{class:"c warn"},t("b",{},"Ticket sent"),t("p",{},"It is saved on this device. To read the answer on another device, keep this code. Anyone with the code can read the ticket.")),t("div",{class:"c"},t("div",{class:"m"},[ee("Ticket {0}",j.id),ee(j.topic),ee(j.open?j.waiting?"Waiting for the team":"Answered":"Closed")].join(" · ")),t("div",{class:"addr"},k.match(/.{1,5}/g).join(" "))),Uu(t,j),t("div",{class:"c"},t("label",{for:"rp"},"Your reply"),U,H,t("div",{class:"row"},ne,t("button",{class:"b",onclick:f},"Back"))))}return{news:s,support:f,poll:u}}var Uu=(t,e)=>t("div",{class:"thread"},e.messages.map(r=>t("div",{class:"msg"+(r.team?" team":"")},t("b",{},ee(r.team?"HTMLCOIN team":"Visitor")),t("span",{class:"m"},vn(r.at)),t("p",{class:"txt"},xn(r.body)))));function Hc(t,e){let r=t(0,"M");r.addData(e),r.make();let n=r.getModuleCount(),a=8,c=4,i=document.createElement("canvas");i.className="qr",i.setAttribute("role","img"),i.setAttribute("aria-label","QR code"),i.width=i.height=(n+c*2)*a;let o=i.getContext("2d");o.fillStyle="#fff",o.fillRect(0,0,i.width,i.height),o.fillStyle="#000";for(let l=0;l<n;l++)for(let d=0;d<n;d++)r.isDark(l,d)&&o.fillRect((d+c)*a,(l+c)*a,a,a);return i}var vo={telegram:"Telegram",x:"X",facebook:"Facebook",instagram:"Instagram",linkedin:"LinkedIn",youtube:"YouTube"};var ce=t=>document.createTextNode(t),Or="hcMember",qu=new TextEncoder,$e=()=>{try{return JSON.parse(localStorage.getItem(Or))}catch{return null}},Lc=t=>{let e=qu.encode(t);return e.length<253?[e.length,...e]:[253,e.length&255,e.length>>8,...e]};function Vu(t,e){let{priv:r}=t.type==="wif"?Ct(t.wif):gn(t.words,t.pass,t.index),n=at(at(new Uint8Array([...Lc(`HTMLCOIN Signed Message:
`),...Lc(e)]))),a=Cr.sign(n,r,{prehash:!1,format:"recovered"}),c=t.type!=="wif"||Ct(t.wif).compressed;return a[0]+=27+(c?4:0),btoa(String.fromCharCode(...a))}var Mc=t=>t?new Date(t+"T00:00:00Z").toLocaleDateString(Re()==="en"?"en-GB":Re(),{calendar:"gregory",timeZone:"UTC",day:"numeric",month:"short",year:"numeric"}):"",Yu=["Dog","Cat","Bird","Rabbit","Horse","Other"];function Sc({h:t,show:e,errBox:r,busy:n,load:a,qr:c}){let i=null,o=async(p,m)=>{let E=$e(),v=await fetch("/api/m/"+p,{headers:{"X-Member":E?E.key:"",...m?{"Content-Type":"application/json"}:{}},...m?{method:"POST",body:JSON.stringify(m)}:{}}),A=await v.json();if(v.ok)return A;throw v.status===401&&E&&(localStorage.removeItem(Or),i&&i()),new Error(A.error||"Something went wrong. Please try again.")},l=(p,m,E,v={})=>{let{area:A,...M}=v,z=t(A?"textarea":"input",{id:p,...M});return z.value=E||"",[t("label",{for:p},m),z]},d=(p,m,E)=>{let v=t("input",{type:"checkbox",id:p});return v.checked=!!E,t("label",{class:"ck",for:p},v,t("span",{},m))},u=p=>document.getElementById(p).value.trim(),h=p=>document.getElementById(p).checked,s=p=>{if(xo(Object.values(p).filter(m=>typeof m=="string"&&m.length<2e3).join(` 
 `)))throw new Error("Your message contains a wallet phrase or private key. Remove it. Support never needs it.");return p};function f(p){i=()=>f(p);let m=a(),E=t("h2",{},"Sign in with your wallet");if(!m)return e(E,t("div",{class:"c"},t("p",{},"Create or open a wallet first."),t("div",{class:"row"},t("button",{onclick:()=>{location.hash="wallet"}},"Wallet"))));let v=t("input",{id:"pw",type:"password",autocomplete:"current-password"}),A=r(),M=t("button",{},"Sign in");M.onclick=()=>n(M,A,async()=>{let z=await mn(m.box,v.value),{code:F}=await o("code"),L=`HTMLCOIN sign-in
Site: ${location.host}
Address: ${m.address}
Code: ${F}
This does not move any coins.`;localStorage.setItem(Or,JSON.stringify(await o("login",{address:m.address,code:F,signature:Vu(z,L)}))),p()}),e(E,t("div",{class:"c"},t("p",{},"Your wallet signs a short message to prove the address is yours. No coins move and no fee is paid."),t("div",{class:"addr"},ce(m.address)),t("label",{for:"pw"},"Password"),v,A,t("div",{class:"row"},M)))}let C=p=>{let m=$e(),E=a();return m&&(!E||E.address===m.address)?(i=()=>f(p),!0):(f(p),!1)},k=p=>t("div",{class:"row"},t("button",{class:"b",onclick:async()=>{await o("logout",{}).catch(()=>{}),localStorage.removeItem(Or),p()}},"Sign out"));function T(p){let m,E=t("img",{class:"ph",alt:""}),v=t("input",{type:"file",id:"photo",accept:"image/jpeg,image/png,image/webp"}),A=r(),M=t("button",{class:"b",onclick:()=>{m=null,v.value="",z("")}},"Remove photo"),z=F=>{E.hidden=M.hidden=!F,F&&(E.src=F)};return v.onchange=async()=>{A.textContent="";let F=v.files[0];if(F)try{let L=await createImageBitmap(F),P=Math.min(1,700/Math.max(L.width,L.height)),q=t("canvas",{width:Math.max(1,Math.round(L.width*P)),height:Math.max(1,Math.round(L.height*P))}),V=q.getContext("2d");V.fillStyle="#fff",V.fillRect(0,0,q.width,q.height),V.drawImage(L,0,0,q.width,q.height);let _=.86,D;do D=q.toDataURL("image/jpeg",_),_-=.15;while(D.length>38e4&&_>.2);m=D.split(",")[1],z(D)}catch{v.value="",A.textContent=ee("This photo cannot be used. Choose a JPG or PNG picture.")}},z(p),{el:[t("label",{for:"photo"},"Photo"),E,v,A,M],get:()=>m===void 0?{}:{photo:m}}}let H=p=>{let m=t("button",{class:"b"},"Copy link");return m.onclick=async()=>{try{await navigator.clipboard.writeText(p),m.textContent=ee("Copied")}catch{m.textContent=ee("Select and copy it by hand")}setTimeout(()=>{m.textContent=ee("Copy link")},1800)},m},j=p=>t("div",{class:"c"},c(p),t("div",{class:"addr"},ce(p)),t("div",{class:"row"},t("a",{class:"btn",href:p},"View page"),H(p))),U=p=>e(t("div",{class:"c"},t("p",{class:"err",role:"alert"},Bt(p.message))));async function ne(p){if(!C(ne))return;e(t("h2",{},"Digital card"),t("p",{},"Loading…"));let m;try{m=(await o("card")).card}catch(P){return $e()?U(P):null}let E=m||{},v=T(E.photo),A=r(),M=t("button",{},"Save"),z=P=>(P||"").replace(/^https:\/\/(www\.)?/,""),F=t("div",{class:"cols"},[0,1,2,3,4,5].map(P=>{let q=t("input",{type:"radio",name:"col",value:P,"aria-label":ee("Colour")+" "+(P+1)});return q.checked=P===(E.color||0),t("label",{class:"th"+P},q)}));M.onclick=()=>n(M,A,async()=>{let P={slug:u("slug").toLowerCase(),color:F.querySelector("input:checked").value,showAddress:h("sa")};for(let q of["name","role","company","bio","phone","email","web","city",...Object.keys(vo)])P[q]=u("f-"+q);if(!P.name)throw new Error("Write a name.");await o("card",{...s(P),...v.get()}),ne(!0)});let L=(P,q,V)=>l("f-"+P,q,E[P],V);e(t("h2",{},"Digital card"),p&&t("div",{class:"c warn",role:"status"},t("b",{},"Saved")),m&&j(location.origin+"/c/"+m.slug),t("div",{class:"c"},t("p",{class:"m"},"Anyone with the link can see this page. Add only what you want to share."),v.el,L("name","Name",{maxlength:80}),L("role","Job or title",{maxlength:80}),L("company","Company",{maxlength:80}),L("bio","About",{area:!0,maxlength:600}),L("phone","Phone",{type:"tel",maxlength:30}),L("email","Email",{type:"email",maxlength:120}),L("web","Website",{maxlength:200}),L("city","City",{maxlength:60}),Object.entries(vo).map(([P,q])=>l("f-"+P,ce(q),z(E[P]),{maxlength:200,autocapitalize:"none"})),l("slug","Card link",E.slug,{maxlength:40,autocapitalize:"none",spellcheck:"false"}),t("p",{class:"m"},"Use 3 to 40 small letters, numbers or dashes."),t("p",{class:"lb"},"Colour"),F,d("sa","Show my HTMLCOIN address",E.address),A,t("div",{class:"row"},M,m&&t("button",{class:"b",onclick:()=>{confirm(ee("Delete this for good?"))&&n(M,A,async()=>{await o("card",{remove:1}),ne()})}},"Delete"))),k(ne))}async function $(){let p=t("div");fetch("/api/m/lost").then(M=>M.json()).then(M=>p.replaceChildren(...M.pets.length?M.pets.map(z=>t("a",{class:"c petrow",href:"/p/"+z.tag},z.photo&&t("img",{src:z.photo,alt:"",loading:"lazy"}),t("span",{},t("b",{},ce(z.name)),t("span",{class:"m"},ce([ee(z.kind),z.breed,z.city].filter(Boolean).join(", ")))))):[t("div",{class:"c"},"No pets are marked as lost.")])).catch(()=>{});let m=$e(),E=a(),v=[t("h2",{},"Lost pets"),p];if(i=()=>$(),!m||E&&E.address!==m.address)return e(t("h2",{},"Pets"),t("div",{class:"c"},t("p",{},"Keep health records and make a page that helps if a pet gets lost."),t("div",{class:"row"},t("button",{onclick:()=>f($)},"Sign in with your wallet"))),v);let A;try{A=(await o("pets")).pets}catch(M){return $e()?U(M):null}e(t("h2",{},"Pets"),A.map(M=>t("button",{class:"b pick petrow",onclick:()=>B(M)},M.photo&&t("img",{src:M.photo,alt:""}),t("span",{},t("b",{},ce(M.name)),t("span",{},ce([ee(M.kind),M.breed,M.lost?ee("LOST"):""].filter(Boolean).join(", ")))))),t("div",{class:"row"},A.length<5&&t("button",{onclick:()=>B(null)},"Add a pet")),k($),v)}let se=async p=>{let m=(await o("pets")).pets.find(E=>E.id===p);m?B(m):$()};function B(p){let m=p||{kind:"Dog"},E=T(m.photo),v=r(),A=t("button",{},"Save"),M=t("select",{id:"pk"},Yu.map(V=>t("option",{value:V},V)));M.value=m.kind,A.onclick=()=>n(A,v,async()=>{let V={kind:M.value,showPhone:h("sp"),lost:h("lo")};for(let _ of["name","breed","born","city","phone","bio"])V[_]=u("p-"+_);if(!V.name)throw new Error("Write a name.");await o("pet",{...s(V),...E.get(),...p?{id:p.id}:{}}),p?await se(p.id):$()});let z=(V,_,D)=>l("p-"+V,_,m[V],D),F=t("div",{class:"c"},t("p",{class:"m"},"Anyone with the link can see this page. Add only what you want to share."),E.el,z("name","Name",{maxlength:60}),t("label",{for:"pk"},"Animal"),M,z("breed","Breed",{maxlength:60}),z("born","Date of birth",{type:"date"}),z("city","City",{maxlength:60}),z("bio","About",{area:!0,maxlength:600}),z("phone","Phone",{type:"tel",maxlength:30}),d("sp","Show my phone number on the pet's page",m.showPhone),d("lo","This pet is lost",m.lost),v,t("div",{class:"row"},A,t("button",{class:"b",onclick:$},"Back"),p&&t("button",{class:"b",onclick:()=>{confirm(ee("Delete this for good?"))&&n(A,v,async()=>{await o("pet",{id:p.id,remove:1}),$()})}},"Delete")));if(!p)return e(t("h2",{},"Add a pet"),F);let L=r(),P=t("button",{},"Add"),q=t("select",{id:"rk"},["Vaccination","Vet visit","Medicine","Other"].map(V=>t("option",{value:V},V)));P.onclick=()=>n(P,L,async()=>{await o("record",s({pet:p.id,kind:q.value,title:u("rt"),date:u("rd"),due:u("ru")})),await se(p.id)}),e(t("h2",{},ce(p.name)),j(location.origin+"/p/"+p.tag),F,t("h2",{},"Health records"),t("div",{class:"c"},t("p",{class:"m"},"Only you can see these records."),p.records.map(V=>t("div",{class:"tok"},t("span",{},t("b",{},ce(V.title)),t("br"),t("span",{class:"m"},ce([ee(V.kind),Mc(V.date),V.due&&ee("Next date")+": "+Mc(V.due)].filter(Boolean).join(", ")))),t("button",{class:"b sm",onclick:()=>n(P,L,async()=>{await o("record",{pet:p.id,remove:V.id}),await se(p.id)})},"Delete"))),t("label",{for:"rk"},"Health records"),q,l("rt","Details","",{maxlength:120}),l("rd","Date","",{type:"date"}),l("ru","Next date","",{type:"date"}),L,t("div",{class:"row"},P)))}let R={service:["Services","I offer a service"],job:["Jobs","I need someone for a job"],sale:["For sale","I am selling something"]},x=["Design","Programming","Writing","Translation","Marketing","Electronics","Home and garden","Clothes","Other"],O=p=>[ee(R[p.type][0]),ee(p.cat),p.city].filter(Boolean).join(", ");async function S(){i=()=>S(),e(t("h2",{},"Services, jobs and items for sale"),t("p",{},"Loading…"));let p;try{p=(await(await fetch("/api/m/market")).json()).items}catch(z){return U(z)}let m="",E=t("div"),v=t("input",{id:"mq",type:"search",placeholder:ee("Search"),"aria-label":ee("Search")}),A=t("div",{class:"row"}),M=()=>{for(let L of A.children){let P=L.dataset.t===m;L.className=P?"sm":"b sm",L.setAttribute("aria-pressed",P)}let z=v.value.trim().toLowerCase(),F=p.filter(L=>(!m||L.type===m)&&(!z||(L.title+" "+L.about+" "+L.city+" "+ee(L.cat)).toLowerCase().includes(z)));E.replaceChildren(...F.length?F.map(L=>t("a",{class:"c petrow",href:"/l/"+L.tag},L.photo&&t("img",{src:L.photo,alt:"",loading:"lazy"}),t("span",{},t("b",{},ce(L.title)),t("span",{class:"m"},ce(O(L))),t("span",{class:"pr"},L.price?ce(L.price):"Price to be agreed"),L.rating.n>0&&t("span",{class:"m"},ce(re(L.rating)))))):[t("div",{class:"c"},"No listings here yet.")])};for(let[z,F]of[["","Market"],...Object.entries(R).map(([L,P])=>[L,P[0]])])A.append(t("button",{"data-t":z,onclick:()=>{m=z,M()}},F));v.oninput=M,e(t("h2",{},"Services, jobs and items for sale"),t("div",{class:"row"},t("button",{onclick:()=>ue()},"Orders and chats"),t("button",{class:"b",onclick:()=>K()},"My listings")),A,t("p",{},v),E,t("p",{class:"m"},"HTMLCOIN does not hold payments or check listings. Do not pay a stranger in advance.")),M()}async function K(){if(!C(K))return;let p;try{p=(await o("listings")).items}catch(m){return $e()?U(m):null}e(t("h2",{},"My listings"),p.map(m=>t("button",{class:"b pick petrow",onclick:()=>G(m)},m.photo&&t("img",{src:m.photo,alt:""}),t("span",{},t("b",{},ce(m.title)),t("span",{},ce(m.until*1e3<Date.now()?ee("Closed"):O(m)))))),t("div",{class:"row"},p.length<10&&t("button",{onclick:()=>G(null)},"Add a listing"),t("button",{class:"b",onclick:S},"Back")),t("p",{class:"m"},"A listing closes by itself after 60 days."),k(S))}function G(p){let m=p||{type:"service",cat:"Design"},E=T(m.photo),v=r(),A=t("button",{},"Save"),M=(P,q,V)=>{let _=t("select",{id:P},q.map(([D,Z])=>t("option",{value:D},Z)));return _.value=V,_},z=M("lt",Object.entries(R).map(([P,q])=>[P,q[1]]),m.type),F=M("lc",x.map(P=>[P,P]),m.cat),L=(P,q,V)=>l("l-"+P,q,P==="telegram"?(m[P]||"").replace("https://t.me/","@"):m[P],V);A.onclick=()=>n(A,v,async()=>{let P={type:z.value,cat:F.value};for(let q of["title","about","price","city","telegram","email","phone"])P[q]=u("l-"+q);if(!P.title||!P.about)throw new Error("Write a title and a description.");await o("listing",{...s(P),...E.get(),...p?{id:p.id}:{}}),K()}),e(t("h2",{},p?ce(p.title):"Add a listing"),p&&j(location.origin+"/l/"+p.tag),t("div",{class:"c"},t("p",{class:"m"},"Do not list anything illegal, weapons, drugs, adult content or investment offers."),t("label",{for:"lt"},"Topic"),z,t("label",{for:"lc"},"Category"),F,L("title","Title",{maxlength:90}),L("about","Details",{area:!0,maxlength:1500}),L("price","Price",{maxlength:40}),L("city","City",{maxlength:60}),E.el,t("h3",{},"Contact"),t("p",{class:"m"},"Only signed-in members can see your contact details."),L("telegram",ce("Telegram"),{maxlength:80,autocapitalize:"none"}),L("email","Email",{type:"email",maxlength:120}),L("phone","Phone",{type:"tel",maxlength:30}),v,t("div",{class:"row"},A,t("button",{class:"b",onclick:K},"Back"),p&&t("button",{class:"b",onclick:()=>{confirm(ee("Delete this for good?"))&&n(A,v,async()=>{await o("listing",{id:p.id,remove:1}),K()})}},"Delete"))))}let Q={new:"Waiting for an answer",work:"In progress",fin:"Marked as finished",done:"Completed",off:"Cancelled"},W={accept:"Accept",decline:"Decline",finish:"Mark as finished",confirm:"Confirm it is complete",cancel:"Cancel this order"},re=p=>"★ "+p.s+" ("+p.n+")",Y=null,J=()=>t("p",{class:"m"},"Never send your 12 words, private key or password.");async function X(){let p=$e(),m=document.getElementById("b-market"),E=0;if(p)try{let v=await fetch("/api/m/unread",{headers:{"X-Member":p.key}});v.ok&&(E=(await v.json()).n)}catch{}m.textContent=E||"",m.hidden=!E}async function ue(){if(!C(ue))return;let p;try{p=(await o("orders")).items}catch(m){return $e()?U(m):null}X(),e(t("h2",{},"Orders and chats"),p.length?p.map(m=>t("button",{class:"b pick",onclick:()=>fe(m.id)},t("b",{},ce(m.title)),t("span",{},ce(m.peer+", "+ee(Q[m.state]))),m.fresh>0&&t("span",{class:"tag new"},"NEW"))):t("div",{class:"c"},"Nothing here yet."),t("div",{class:"row"},t("button",{class:"b",onclick:S},"Back")),k(S))}async function fe(p){try{I(await o("order",{id:p}))}catch(m){$e()&&U(m)}}function I(p,m){clearInterval(Y),X();let E=r(),v=t("div",{class:"thread"}),A=t("textarea",{id:"om",maxlength:2e3}),M=t("button",{},"Send"),z=p.state==="done"||p.state==="off",F=-1,L=D=>{D.messages.length!==F&&(F=D.messages.length,v.replaceChildren(...D.messages.map(Z=>Z.ev?t("p",{class:"m mid"},ce((Z.me?ee("You"):D.peer)+": "+ee(Q[Z.ev])+", "+vn(Z.at))):t("div",{class:"msg"+(Z.me?" team":"")},t("b",{},Z.me?"You":ce(D.peer)),t("span",{class:"m"},ce(vn(Z.at))),t("p",{class:"txt"},ce(Z.body))))))};M.onclick=()=>n(M,E,async()=>{if(!A.value.trim())throw new Error("Write a message.");s({text:A.value});let D=await o("order-say",{id:p.id,text:A.value});A.value="",L(D)});let P=D=>{let Z=t("button",{class:D==="decline"||D==="cancel"?"b":""},W[D]);return Z.onclick=()=>{D!=="accept"&&!confirm(ee("This cannot be undone. Continue?"))||n(Z,E,async()=>{let oe;try{oe=await o("order-do",{id:p.id,act:D,from:p.state})}catch(ie){if(!/^The order has changed/.test(ie.message))throw ie;return oe=await o("order",{id:p.id}),I(oe,"The order has changed.")}I(oe)})},Z},q=t("select",{id:"st"},[5,4,3,2,1].map(D=>t("option",{value:D},ce("★".repeat(D)+"☆".repeat(5-D))))),V=t("input",{id:"rt",maxlength:300}),_=t("button",{},"Send review");_.onclick=()=>n(_,E,async()=>{s({text:V.value}),I(await o("order-rate",{id:p.id,stars:+q.value,text:V.value}))}),e(t("h2",{},ce(p.title)),t("div",{class:"c"},t("span",{class:"tag"},Q[p.state]),t("b",{class:"t"},ce(p.peer)),p.rating.n>0&&t("p",{class:"m"},ce(re(p.rating))),p.can.includes("confirm")&&t("p",{class:"m"},"Confirm only after you have received the work or the item."),t("div",{class:"row"},p.can.filter(D=>W[D]).map(P)),m&&t("p",{class:"err",role:"alert"},m),E),v,p.can.includes("rate")&&t("div",{class:"c"},t("h3",{},"Rate this member"),t("p",{class:"m"},"Everyone can read your review."),t("label",{for:"st"},"Stars"),q,t("label",{for:"rt"},"Write a short review"),V,t("div",{class:"row"},_)),z?t("p",{class:"m"},"This order is closed."):t("div",{class:"c"},t("label",{for:"om"},"Message"),A,J(),t("div",{class:"row"},M)),t("div",{class:"row"},t("button",{class:"b",onclick:ue},"Back")),t("p",{class:"m"},"HTMLCOIN does not hold payments or check listings. Do not pay a stranger in advance.")),L(p),Y=setInterval(async()=>{if(!v.isConnected)return clearInterval(Y);if(!document.hidden)try{let D=await o("order",{id:p.id});if(!v.isConnected)return;D.state!==p.state&&!A.value&&!V.value?I(D):L(D)}catch{}},8e3)}let b={service:"Order this service",job:"Apply for this job",sale:"Ask to buy"};function g(){let p=null;try{p=JSON.parse(sessionStorage.getItem("hcOrder"))}catch{}if(!p||!b[p.type])return S();if(!C(g))return;let m=t("textarea",{id:"om",maxlength:2e3}),E=r(),v=t("button",{},"Send");v.onclick=()=>n(v,E,async()=>{if(!m.value.trim())throw new Error("Write a message.");s({text:m.value});let A=await o("order-new",{tag:p.tag,text:m.value});try{sessionStorage.removeItem("hcOrder")}catch{}I(A)}),e(t("h2",{},b[p.type]),t("div",{class:"c"},t("b",{class:"t"},ce(p.title)),t("p",{class:"m"},"Your message opens a chat. The other member can accept or decline."),t("label",{for:"om"},"Message"),m,J(),E,t("div",{class:"row"},v,t("button",{class:"b",onclick:S},"Back"))))}function y(){let p=()=>{let m=null;try{m=sessionStorage.getItem("hcBack"),sessionStorage.removeItem("hcBack")}catch{}location.href=/^\/l\/[0-9a-f]{10}$/.test(m||"")?m:"/app#market"};C(p)&&p()}return{card:ne,pets:$,market:S,signin:y,orders:ue,ask:g,unread:X}}var Nr=null;try{let t=new URL(location.href),e=t.searchParams.get("link");e&&(sessionStorage.setItem("hcLink",e),t.searchParams.delete("link"),history.replaceState(null,"",t)),Nr=e||sessionStorage.getItem("hcLink")}catch{}var Gu=()=>{Nr=null;try{sessionStorage.removeItem("hcLink")}catch{}},Co="htmlcoinWallet1",Rc=document.getElementById("main"),w=(t,e,...r)=>{let n=document.createElement(t);for(let[a,c]of Object.entries(e||{}))a.startsWith("on")?n.addEventListener(a.slice(2),c):a==="class"?n.className=c:c===!0?n.setAttribute(a,""):c!==!1&&c!=null&&n.setAttribute(a,c);return n.append(...r.flat(9).filter(a=>a!=null&&a!==!1).map(a=>typeof a=="string"?ee(a):a)),n},Fe=t=>document.createTextNode(t),Te=(...t)=>{Rc.replaceChildren(...t.flat(9).filter(Boolean)),Ic(Rc)},Eo=t=>Number(t).toLocaleString("en-US"),To=t=>new Date(t*1e3).toLocaleDateString(Re()==="en"?"en-GB":Re(),{calendar:"gregory",day:"numeric",month:"long",year:"numeric"}),Bo=()=>{try{let t=JSON.parse(localStorage.getItem(Co));return t&&t.address&&t.box?t:null}catch{return null}},En=async t=>{let e=await fetch(t),r=await e.json();if(!e.ok)throw new Error(r.error||"Something went wrong");return r},Tn=null,Ir="home",Ot=null,Ze=async(t,e,r)=>{e.textContent="",t.disabled=!0;try{await r()}catch(n){e.textContent=Bt(n.message)}t.disabled=!1},Xe=()=>w("p",{class:"err",role:"alert"}),_c={syncing:["Copying the chain","SYNCING"],paused:["Chain is paused","PAUSED"],live:["Chain is running","LIVE"],offline:["Node is offline","OFFLINE"]};function Dc(){let t=Tn;if(!t)return w("div",{class:"c"},"Loading…");let[e,r]=_c[t.state]||_c.offline,n=t.height?Math.min(100,t.height/t.target*100):0,a=w("i");return a.style.width=n+"%",w("div",{class:"c"},w("span",{class:"tag"+(t.state==="live"?" live":"")},r),w("b",{class:"t"},e),t.height?[w("div",{class:"big"},Eo(t.height)),w("div",{class:"m"},ee("of {0} blocks",Eo(t.target))),w("div",{class:"bar",role:"img","aria-label":n.toFixed(1)+" percent copied"},a),w("div",{class:"m"},ee("{0}% copied. Latest block here: {1}. Connected nodes: {2}.",n.toFixed(1),To(t.tipTime),t.peers))]:w("p",{class:"m"},"We cannot reach the node right now."),t.state==="paused"&&w("p",{class:"m"},"No new blocks are arriving, so payments cannot be confirmed yet."))}function $u(){let t=w("input",{id:"look",autocomplete:"off",spellcheck:"false",placeholder:"H…"}),e=Xe(),r=w("div"),n=w("button",{},"Check balance");n.onclick=()=>Ze(n,e,async()=>{r.replaceChildren();let a=t.value.trim();if(!go(a))throw new Error("This is not an HTMLCOIN address.");r.replaceChildren(await zc(a))}),Te(w("h2",{},"Network"),w("div",{id:"net"},Dc()),w("h2",{},"Start here"),w("div",{class:"grid"},$t("#wallet","Wallet",Bo()?"Open your wallet and see your assets.":"Create a wallet, or open your old one with its 12 words.","TEST","new"),$t("#tokens","HRC20 tokens","SVM, CDEX","HRC20","new"),$t("#market","Market","Services, jobs and items for sale","NEW","new"),$t("#card","Digital card","Share your contact details with one link or QR code.","NEW","new"),$t("#pets","Pets","Keep health records and make a page that helps if a pet gets lost.","NEW","new"),$t("#spin","Lucky Spin","Try the wheel for free. No coins are used.","DEMO","new")),w("h2",{},"Check any address"),w("div",{class:"c"},w("label",{for:"look"},"HTMLCOIN address"),t,w("div",{class:"row"},n),e,r))}var $t=(t,e,r,n,a)=>w("a",{class:"c",href:t},w("span",{class:"tag "+a},n),w("b",{class:"t"},e),w("div",{class:"m"},r)),Hr=t=>t.state==="syncing"?ee("Not final. Our node has copied blocks up to {0}, so newer coins are not counted yet.",t.tipTime?To(t.tipTime):"…"):t.state==="paused"?ee("Balance on {0}, the latest block we have.",To(t.tipTime)):t.state==="offline"?"The node is offline, so this may be old.":"";async function zc(t){let e=await En("/api/address/"+t),r=go(t),n=w("div");return r.kind==="key"&&En("/api/tokens/"+r.hash).then(a=>n.replaceChildren(...Ju(a))).catch(()=>n.replaceChildren(w("p",{class:"m"},"Token balances could not be loaded."))),w("div",{},w("div",{class:"big"},Vt(e.balance,8)+" HTML"),e.immature!=="0"&&w("div",{class:"m"},ee("Still maturing from staking or mining: {0} HTML",Vt(e.immature,8))),Hr(e)&&w("p",{class:"m"},Hr(e)),n)}function ht(){Ot=null;let t=Bo();if(!window.isSecureContext||!crypto.subtle)return Te(w("div",{class:"c warn"},w("b",{},"Open this page with https"),w("p",{},"The wallet needs a secure connection before it can create keys.")));if(t)return Kc(t);Te(w("h2",{},"Your HTMLCOIN wallet"),w("div",{class:"c"},w("p",{},"The wallet is made on this device. Your phrase and keys are never sent to us."),w("div",{class:"row"},w("button",{onclick:Pc},"Create new wallet"),w("button",{class:"b",onclick:()=>Lr()},"I already have a wallet"))),w("div",{class:"c warn"},w("b",{},"Test version"),w("p",{},"You can receive and view coins. Sending opens after the chain is running again. Do not move large amounts here yet.")))}function Pc(){Ot=Xs();let t=Ot.split(" ");Te(w("h2",{},"Write down these 12 words"),w("div",{class:"c"},w("p",{},"Write them on paper, in this order. Anyone with these words can take your coins. If you lose them, nobody can bring the wallet back."),w("ol",{class:"words"},t.map((e,r)=>w("li",{},w("span",{},String(r+1)),Fe(e)))),w("div",{class:"row"},w("button",{onclick:Zu},"I wrote them down"),w("button",{class:"b",onclick:ht},"Cancel"))))}function Zu(){let t=Ot.split(" "),e=crypto.getRandomValues(new Uint32Array(12)),r=[...t.keys()].sort((i,o)=>e[i]-e[o]).slice(0,3).sort((i,o)=>i-o),n=Xe(),a=r.map(i=>w("input",{id:"w"+i,autocomplete:"off",autocapitalize:"none",spellcheck:"false"})),c=()=>{if(r.every((i,o)=>po(a[o].value)===t[i])){let i=Ot;Ao({type:"words",words:i,pass:"",index:0},gn(i).address)}else n.textContent=ee("One of the words does not match your paper. Check and try again.")};Te(w("h2",{},"Check your words"),w("div",{class:"c"},r.map((i,o)=>[w("label",{for:"w"+i},ee("Word number {0}",i+1)),a[o]]),n,w("div",{class:"row"},w("button",{onclick:c},"Continue"),w("button",{class:"b",onclick:Pc},"Start again"))))}function Ao(t,e){let r=w("input",{id:"p1",type:"password",autocomplete:"new-password"}),n=w("input",{id:"p2",type:"password",autocomplete:"new-password"}),a=Xe(),c=w("button",{},"Save wallet");c.onclick=()=>Ze(c,a,async()=>{if(r.value.length<10)throw new Error("Use at least 10 characters.");if(r.value!==n.value)throw new Error("The two passwords are different.");let i={address:e,box:await ec(t,r.value)};localStorage.setItem(Co,JSON.stringify(i)),Ot=null,Kc(i)}),Te(w("h2",{},"Lock this device"),w("div",{class:"c"},w("p",{},"This password protects the wallet on this device only. Your 12 words or private key can still open the wallet anywhere."),w("label",{for:"p1"},"New password"),r,w("label",{for:"p2"},"Same password again"),n,a,w("div",{class:"row"},c,w("button",{class:"b",onclick:ht},"Cancel"))))}function Lr(t){let e=Xe(),r=w("button",{},"Continue");if(t){let c=w("input",{id:"k",type:"password",autocomplete:"off"});return r.onclick=()=>Ze(r,e,async()=>{let i;try{i=Ct(c.value)}catch{throw new Error("This is not an HTMLCOIN private key.")}Ao({type:"wif",wif:c.value.trim()},i.address)}),Te(w("h2",{},"Open with a private key"),w("div",{class:"c"},w("label",{for:"k"},"Private key (WIF)"),c,e,w("div",{class:"row"},r,w("button",{class:"b",onclick:()=>Lr()},"Use 12 words"))))}let n=w("textarea",{id:"ph",autocomplete:"off",autocapitalize:"none",spellcheck:"false"}),a=w("input",{id:"op",type:"password",autocomplete:"off"});r.onclick=()=>Ze(r,e,async()=>{let c=po(n.value);if(!Br(c))throw new Error("These words are not a valid phrase. Check the spelling and the order.");await new Promise(i=>setTimeout(i,20)),Xu(c,a.value)}),Te(w("h2",{},"Open your old wallet"),w("div",{class:"c"},w("label",{for:"ph"},"Your 12 words"),n,w("label",{for:"op"},"Old web wallet password"),a,w("p",{class:"m"},"Leave this empty if your words came from the mobile wallet or from this site. The old HTMLCOIN web wallet mixed its password into the phrase, so without it a different, empty wallet opens."),e,w("div",{class:"row"},r,w("button",{class:"b",onclick:()=>Lr(!0)},"Use a private key (WIF)"),w("button",{class:"b",onclick:ht},"Cancel"))))}function Xu(t,e){let r=w("div");for(let n=0;n<10;n++){let{address:a}=gn(t,e,n),c=w("b",{},"…");r.append(w("button",{class:"b pick",onclick:()=>Ao({type:"words",words:t,pass:e,index:n},a)},w("span",{},a),c)),En("/api/address/"+a).then(i=>{c.textContent=Vt(i.balance,8)}).catch(()=>{c.textContent="?"})}Te(w("h2",{},"Choose your address"),w("div",{class:"c"},w("p",{},"The web wallet used the first address. The mobile wallet could use any of these ten."),Tn&&Tn.state==="syncing"&&w("p",{class:"m"},"Balances are not final until the chain copy is finished."),r,w("div",{class:"row"},w("button",{class:"b",onclick:()=>Lr()},"Back"))))}function Ju(t){let e=a=>w("div",{class:"tok"},w("span",{},Fe(a.name)),w("b",{},Fe(Vt(a.balance,a.decimals)+" "+a.symbol))),r=t.tokens.filter(a=>a.balance!=="0"),n=r.filter(a=>!a.listed);return[w("h3",{},"HRC20 tokens"),r.length?r.filter(a=>a.listed).map(e):w("p",{class:"m"},"No HRC20 tokens were found at this address."),n.length>0&&[w("p",{class:"m"},"Other tokens, not checked by the team"),n.map(e)],!t.complete&&w("p",{class:"m"},"The token search is still running, so some tokens may be missing.")].flat(9).filter(Boolean)}function Qu(t){if(!Nr)return null;let e=Xe(),r=w("button",{},"Connect to the bot"),n=w("div",{class:"c warn"},w("p",{class:"addr"},Fe(t.address)),r,e);return r.onclick=()=>Ze(r,e,async()=>{let a=await fetch("/api/link",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code:Nr,address:t.address})});if(!a.ok)throw new Error((await a.json()).error);Gu(),n.replaceChildren(w("b",{},"Connected. You can go back to the chat.")),Oo()&&setTimeout(()=>pt("web_app_close"),1200)}),n}var Fc=t=>Hc(oc,t);function Kc(t){let e=w("div",{},"Loading balance…"),r=Xe(),n=w("button",{class:"b"},"Refresh"),a=()=>Ze(n,r,async()=>e.replaceChildren(await zc(t.address)));n.onclick=a;let c=w("button",{onclick:async()=>{try{await navigator.clipboard.writeText(t.address),c.textContent=ee("Copied")}catch{c.textContent=ee("Select and copy it by hand")}setTimeout(()=>{c.textContent=ee("Copy address")},1800)}},"Copy address");Te(Qu(t),w("h2",{},"Your assets"),w("div",{class:"c"},e,r,w("div",{class:"row"},n,w("button",{disabled:!0},"Send"))),w("p",{class:"m"},"Sending opens after the chain is running again."),w("h2",{},"Receive"),w("div",{class:"c"},Fc(t.address),w("div",{class:"addr"},t.address),c),w("h2",{},"Backup and safety"),w("div",{class:"c"},w("div",{class:"row"},w("button",{class:"b",onclick:()=>Wu(t)},"Show my backup"),w("button",{class:"b",onclick:()=>e0(t)},"Remove from this device")))),a()}function Uc(t,e,r,n,a){let c=w("input",{id:"pw",type:"password",autocomplete:"current-password"}),i=Xe(),o=w("button",{},r);o.onclick=()=>Ze(o,i,()=>n(c.value)),Te(w("h2",{},t),w("div",{class:"c warn"},w("p",{},e),a,w("label",{for:"pw"},"Password"),c,i,w("div",{class:"row"},o,w("button",{class:"b",onclick:ht},"Back"))))}var Wu=t=>Uc("Show my backup","Make sure nobody can see your screen. Never type these words on another website or send them to anyone.","Show",async e=>{let r=await mn(t.box,e),n=setTimeout(()=>{document.getElementById("bk")&&ht()},6e4);Te(w("h2",{},"Your backup"),w("div",{class:"c",id:"bk"},r.type==="wif"?w("div",{class:"addr"},r.wif):w("ol",{class:"words"},r.words.split(" ").map((a,c)=>w("li",{},w("span",{},String(c+1)),Fe(a)))),r.pass&&w("p",{},"You also need the old web wallet password that you typed when you opened this wallet."),r.index>0&&w("p",{},ee("Address number {0} in the list.",r.index+1)),w("p",{class:"m"},"This closes by itself after one minute."),w("div",{class:"row"},w("button",{onclick:()=>{clearTimeout(n),ht()}},"Hide"))))}),e0=t=>{let e=w("input",{type:"checkbox",id:"ck"});Uc("Remove from this device","The wallet is deleted from this browser. You can open it again only with your 12 words or private key.","Remove",async r=>{if(!e.checked)throw new Error("Please confirm that you have your backup.");await mn(t.box,r),localStorage.removeItem(Co),ht()},w("label",{class:"ck",for:"ck"},e,"I have my backup on paper"))};function t0(){let e=w("canvas",{width:680,height:680,role:"img","aria-label":"Wheel with ten demo players"}),r=e.getContext("2d"),n=340,a=["#ffd034","#3d4fae","#cfe9f5","#7b3f9e","#0793b8"],c=["#231a00","#fff","#1c2350","#fff","#fff"];for(let d=0;d<10;d++){let u=d*2*Math.PI/10-Math.PI/2,h=u+2*Math.PI/10;r.beginPath(),r.moveTo(n,n),r.arc(n,n,n-8,u,h),r.fillStyle=a[d%5],r.fill(),r.strokeStyle="#fff",r.lineWidth=5,r.stroke(),r.save(),r.translate(n,n),r.rotate((u+h)/2),r.fillStyle=c[d%5],r.font="700 32px system-ui,sans-serif",r.textAlign="right",r.textBaseline="middle",r.fillText(d?String(d+1):ee("You"),n-36,0),r.restore()}r.beginPath(),r.arc(n,n,46,0,7),r.fillStyle="#fff",r.fill();let i=0,o=w("p",{role:"status"},"Ten demo players, one winner."),l=w("button",{},"Spin for free");l.onclick=()=>{l.disabled=!0,o.textContent=ee("Spinning…");let d=new Uint32Array(1);do crypto.getRandomValues(d);while(d[0]>=4294967290);let u=d[0]%10,h=360-(u+.5)*36;i+=360*5+(h-i%360+360)%360,e.style.transform="rotate("+i+"deg)",setTimeout(()=>{o.textContent=u?ee("Player {0} wins this demo round.",u+1):ee("You win this demo round!"),l.disabled=!1},matchMedia("(prefers-reduced-motion:reduce)").matches?50:4600)},Te(w("h2",{},"Lucky Spin demo"),w("div",{class:"c"},w("div",{class:"wheel"},e),o,l),w("p",{class:"m"},"This is only a demo. No coins are paid or won. Rounds with HTMLCOIN are not open."))}var Mr=Nc({h:w,show:Te,errBox:Xe,busy:Ze});async function n0(){let t=w("div",{},w("p",{},"Loading…"));Te(w("h2",{},"HRC20 tokens"),t);try{let e=await En("/api/hrc20"),r=n=>n===null?"…":typeof n=="number"?Eo(n):n;t.replaceChildren(...e.tokens.map(n=>w("article",{class:"c token"},w("div",{class:"thead"},w("span",{class:"coin"},Fe(n.symbol.slice(0,1))),w("div",{},w("b",{class:"t"},Fe(n.name)),w("div",{class:"m"},Fe(n.symbol))),w("div",{class:"price"},"No market price")),n.supply===null?w("p",{class:"m"},"Our node has not reached this token yet."):w("dl",{},[["Total supply",Vt(n.supply,n.decimals)+" "+n.symbol],["Holders",r(n.holders)],["Transfers",r(n.transfers)]].map(([a,c])=>w("div",{},w("dt",{},a),w("dd",{},Fe(c))))),w("div",{class:"m"},"Contract"),w("div",{class:"addr"},Fe(n.contract)))),w("p",{class:"m"},"We have no trading price for this token, so no market value is shown."),Hr(e)&&w("p",{class:"m"},Hr(e))||"")}catch(e){t.replaceChildren(w("p",{class:"err",role:"alert"},Bt(e.message)))}}var ft=Sc({h:w,show:Te,errBox:Xe,busy:Ze,load:Bo,qr:Fc}),jc={home:$u,wallet:ht,tokens:n0,card:()=>ft.card(),pets:()=>ft.pets(),market:()=>ft.market(),signin:()=>ft.signin(),orders:()=>ft.orders(),order:()=>ft.ask(),spin:t0,news:Mr.news,support:Mr.support};function Sr(){Ir=jc[location.hash.slice(1)]?location.hash.slice(1):"home";for(let t of document.querySelectorAll("#nav a")){let e=t.hash.slice(1)===(/^order/.test(Ir)?"market":Ir);t.classList.toggle("on",e),e?t.setAttribute("aria-current","page"):t.removeAttribute("aria-current")}jc[Ir](),scrollTo(0,0)}async function qc(){try{Tn=await En("/api/status")}catch{Tn={state:"offline"}}let t=document.getElementById("net");t&&t.replaceChildren(Dc())}var At=document.getElementById("lang");for(let[t,e]of Object.entries(mo))At.add(new Option(e,t));function Vc(){for(let t of document.querySelectorAll("[data-t]"))t.textContent=ee(t.dataset.t);At.value=Re()}At.onchange=()=>{if(Ot||[...document.querySelectorAll("#main input:not([type=checkbox]):not([type=radio]),#main textarea")].some(t=>t.value)){At.value=Re(),At.classList.add("no"),setTimeout(()=>At.classList.remove("no"),600);return}yo(At.value);try{localStorage.setItem("hcLang",Re())}catch{}Vc(),Sr()};Ac();Vc();addEventListener("hashchange",Sr);document.getElementById("nav").addEventListener("click",t=>{let e=t.target.closest("a");e&&e.hash===location.hash&&Sr()});Sr();qc();setInterval(qc,2e4);Mr.poll();ft.unread();setInterval(()=>{Mr.poll(),ft.unread()},6e4);})();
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
