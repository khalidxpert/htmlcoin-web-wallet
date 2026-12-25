(()=>{var Il=Object.defineProperty;var Ml=(e,t,a)=>t in e?Il(e,t,{enumerable:!0,configurable:!0,writable:!0,value:a}):e[t]=a;var R=(e,t,a)=>Ml(e,typeof t!="symbol"?t+"":t,a);try{let e=new URL(location.href),t=e.searchParams.get("lang");t&&(/^[a-z]{2}$/.test(t)&&localStorage.setItem("hcLang",t),e.searchParams.delete("lang"),history.replaceState(null,"",e))}catch{}var zn=!1;try{zn=sessionStorage.getItem("tg")==="1"}catch{}if(/tgWebApp/.test(location.hash)){zn=!0;try{sessionStorage.setItem("tg","1")}catch{}let e=location.hash.replace(/^#?/,"").split(/[?&]?tgWebApp/)[0];history.replaceState(null,"",location.pathname+location.search+(e?"#"+e:""))}var jn=()=>zn,et=(e,t={})=>{let a=JSON.stringify(t);window.TelegramWebviewProxy?window.TelegramWebviewProxy.postEvent(e,a):window.external&&"notify"in window.external?window.external.notify(JSON.stringify({eventType:e,eventData:t})):parent!==window&&parent.postMessage(JSON.stringify({eventType:e,eventData:t}),"https://web.telegram.org")};if(zn){et("web_app_ready"),et("web_app_expand"),et("web_app_setup_swipe_behavior",{allow_vertical_swipe:!1}),et("web_app_set_header_color",{color:"#0793b8"});let e=()=>location.pathname==="/"&&!location.hash,t=()=>et("web_app_setup_back_button",{is_visible:!e()});t(),addEventListener("hashchange",t);let a=n=>{n==="back_button_pressed"&&(history.length>1?history.back():location.href="/")};window.Telegram={WebView:{receiveEvent:a}},window.TelegramGameProxy={receiveEvent:a},window.TelegramGameProxy_receiveEvent=a,addEventListener("message",n=>{if(n.origin==="https://web.telegram.org")try{a(JSON.parse(n.data).eventType)}catch{}})}function ri(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in e&&e.BYTES_PER_ELEMENT===1}var Kt=e=>e?`"${e}" `:"",Wa=(e,t)=>Object.prototype.hasOwnProperty.call(e,t);function Ae(e,t=""){if(typeof e!="number")throw new TypeError(Kt(t)+"expected number, got "+typeof e);if(!Number.isSafeInteger(e)||e<0)throw new RangeError(Kt(t)+"expected integer >= 0, got "+e);return e}function Ft(e,t="outputLen"){if(Ae(e,t),e>=2**29)throw new RangeError(Kt(t)+"expected fewer than 2^29 bytes");return e}function ii(e,t=""){if(typeof e!="boolean")throw new TypeError(Kt(t)+"expected boolean, got type="+typeof e);return e}function ut(e,t,a=""){if(ri(e)&&(t===void 0||e.length===t))return e;t!==void 0&&Ae(t,"length");let n=ri(e),r=t!==void 0?` of length ${t}`:"",c=n?`length=${e.length}`:`type=${typeof e}`,o=Kt(a)+"expected Uint8Array"+r+", got "+c;throw n?new RangeError(o):new TypeError(o)}function Dn(e){if(typeof e!="function"||typeof e.create!="function")throw new TypeError("expected hash wrapped by utils.createHasher");if(Object.prototype.hasOwnProperty.call(e,"tupleMode")&&e.tupleMode)throw new TypeError("expected a byte-stream hash");if(Ae(e.outputLen),Ae(e.blockLen),e.outputLen<1||e.blockLen<1)throw new Error("hash blockLen / outputLen must be >= 1")}var Sl=(e,t)=>{if(e===null||typeof e!="object"||Array.isArray(e)||Object.prototype.toString.call(e)!=="[object Object]")throw new TypeError(Kt(t==="object"?"":t)+"expected object, got type="+typeof e)},oi=(e,t)=>{if(Sl(e,t),ArrayBuffer.isView(e))throw new TypeError(`"${t}" expected object, got ArrayBuffer view`);if(Wa(e,"__proto__"))throw new TypeError(`"${t}.__proto__" is not allowed`)};function At(e,t=!0){if(t!==!0&&t!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof t);if(e.destroyed)throw new Error("hash was destroyed");if(t&&e.finished)throw new Error("digest() was already called")}function _n(e,t){ut(e,void 0,"output");let a=t.outputLen;if(!(e.length>=a))throw new RangeError('"output" expected length >= '+a)}function Se(...e){for(let t=0;t<e.length;t++)e[t].fill(0)}function sn(e){return new DataView(e.buffer,e.byteOffset,e.byteLength)}function Rl(e){if(typeof e!="string")throw new TypeError("string expected");let t=new TextEncoder().encode(e);try{return new Uint8Array(t)}finally{Se(t)}}function er(e,t=""){return typeof e=="string"?Rl(e):ut(e,void 0,t)}function si(e,t,a="opts",n=[]){oi(e,"defaults"),t!==void 0&&oi(t,a);let r=Object.assign(Object.create(null),e,t);if(t===void 0)return r;let c=Object.getPrototypeOf(t);if((c===Object.prototype||c===null)&&Object.getOwnPropertyNames(t).length===Object.keys(t).length)return r;for(let o of n.concat(Object.keys(e)))if(Wa(t,o))Object.prototype.propertyIsEnumerable.call(t,o)||(r[o]=t[o]);else if(o in t){for(let i=c;i!==null;i=Object.getPrototypeOf(i))if(Wa(i,o)){if(i===Object.prototype)break;throw new TypeError(`"${o}" option must be an own property`)}}return r}function ci(e,t){try{return Ft(e.outputLen),e.update(t).digest()}catch(a){throw e.destroy(),a}}function li(e){let t;try{return t=new Uint8Array(Ft(e.outputLen)),e.digestInto(t),t}catch(a){throw t&&Se(t),e.destroy(),a}}function tr(e,t,a,n=!1){let r=Uint8Array.prototype,c=Object.getPrototypeOf,o=ArrayBuffer.isView,i=Object.prototype.hasOwnProperty,l=Object.getOwnPropertyDescriptor(c(r),Symbol.toStringTag).get;return Object.freeze(Object.assign((u,f)=>n&&f!==void 0||!o(u)||c(u)!==r||l.call(u)!=="Uint8Array"||i.call(u,"length")||i.call(u,"buffer")||i.call(u,"byteOffset")||i.call(u,"byteLength")||u.length>t?e(u,f):a(u,u.length),e))}function zl(e,t,a){let n=t(void 0);return e.outputLen=n.outputLen,e.blockLen=n.blockLen,e.canXOF=n.canXOF,e.create=r=>t(r),a&&Object.assign(e,a),Object.freeze(e)}function nr(e,t){return zl((n,r)=>{let c=e(r);try{return c.update(n).digest()}catch(o){throw c.destroy(),o}},e,t)}function di(e=32){Ae(e,"bytesLength");let t=typeof globalThis=="object"?globalThis.crypto:null;if(typeof t?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");if(e>65536)throw new RangeError(`"bytesLength" expected <= 65536, got ${e}`);return t.getRandomValues(new Uint8Array(e))}var ar=e=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,e])});var Pn=class{constructor(t,a){R(this,"oHash");R(this,"iHash");R(this,"blockLen");R(this,"outputLen");R(this,"canXOF",!1);R(this,"finished",!1);R(this,"destroyed",!1);if(Dn(t),ut(a,void 0,"key"),this.iHash=t.create(),typeof this.iHash.update!="function")throw new Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let n=this.blockLen,r=new Uint8Array(n),c,o;try{if(a.length>n){let i=t.create();try{c=new Uint8Array(Ft(i.outputLen)),i.update(a).digestInto(c)}finally{i.destroy()}}r.set(c??a);for(let i=0;i<r.length;i++)r[i]^=54;this.iHash.update(r),this.oHash=o=t.create();for(let i=0;i<r.length;i++)r[i]^=106;o.update(r)}catch(i){throw this.iHash.destroy(),o?.destroy(),i}finally{Se(r),c&&Se(c)}}update(t){return At(this),this.iHash.update(t),this}digestInto(t){At(this),_n(t,this),this.finished=!0;let a=t.subarray(0,this.outputLen);this.iHash.digestInto(a),this.oHash.update(a),this.oHash.digestInto(a),this.destroy()}digest(){return At(this),li(this)}_cloneInto(t){let a=t;t||(t=Object.create(Object.getPrototypeOf(this),{}));let{oHash:n,iHash:r,finished:c,destroyed:o,blockLen:i,outputLen:l,canXOF:d}=this;return t=t,t.finished=c,t.destroyed=o,t.blockLen=i,t.outputLen=l,t.canXOF=d,t.oHash=n._cloneInto(a?.oHash),t.iHash=r._cloneInto(a?.iHash),t}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},ui=(()=>{let e=((t,a,n)=>ci(new Pn(t,a),n));return e.create=(t,a)=>new Pn(t,a),e})();function jl(e,t,a,n){Dn(e);let r=si({dkLen:32,asyncTick:10},n,"opts",["c"]),{c,dkLen:o,asyncTick:i}=r;if(Ae(c,"c"),Ae(o,"dkLen"),Ae(i,"asyncTick"),c<1)throw new Error('"c" (iterations) must be >= 1');if(o<1)throw new RangeError('"dkLen" must be >= 1');if(o>(2**32-1)*e.outputLen)throw new RangeError("derived key too long");Ft(o,"dkLen");let l=er(t,"password");try{let d=er(a,"salt");try{let u=new Uint8Array(o),{iHash:f,oHash:s,outputLen:h}=ui.create(e,l),y=new Uint8Array(h),k=Dl(f,s,d,y);return{c,dkLen:o,asyncTick:i,DK:u,outputLen:h,eng:k}}finally{typeof a=="string"&&Se(d)}}finally{typeof t=="string"&&Se(l)}}function Dl(e,t,a,n){let r=new Uint8Array(4),c=sn(r),o=e._cloneInto().update(a),i=t._cloneInto(),l=e._cloneInto,d=t._cloneInto;return{u1:(u,f)=>{c.setInt32(0,u,!1),o._cloneInto(i).update(r).digestInto(n),t._cloneInto(i).update(n).digestInto(n),f.set(n.subarray(0,f.length))},rounds:(u,f)=>{for(let s=1;s<u;s++){l.call(e,i).update(n).digestInto(n),d.call(t,i).update(n).digestInto(n);for(let h=0;h<f.length;h++)f[h]^=n[h]}},output:u=>(e.destroy(),t.destroy(),o.destroy(),i.destroy(),Se(n),u)}}function hi(e,t,a,n){let{c:r,dkLen:c,DK:o,outputLen:i,eng:l}=jl(e,t,a,n);for(let d=1,u=0;u<c;d++,u+=i){let f=o.subarray(u,u+i);l.u1(d,f),l.rounds(r,f)}return l.output(o)}var _l=e=>e/2**32|0,Pl=e=>e>>>0;function fi(e,t,a,n){let r=_l(a),c=Pl(a);e.setUint32(t,n?c:r,n),e.setUint32(t+4,n?r:c,n)}var cn=class{constructor(t,a,n,r){R(this,"blockLen");R(this,"outputLen");R(this,"canXOF",!1);R(this,"padOffset");R(this,"isLE");R(this,"buffer");R(this,"view");R(this,"finished",!1);R(this,"length",0);R(this,"pos",0);R(this,"destroyed",!1);Ae(t,"blockLen"),Ae(a,"outputLen"),Ae(n,"padOffset"),ii(r,"isLE"),this.blockLen=t,this.outputLen=a,this.padOffset=n,this.isLE=r,this.buffer=new Uint8Array(t),this.view=sn(this.buffer)}update(t){At(this),ut(t);let{view:a,buffer:n,blockLen:r}=this,c=t.length,o=!1;for(let i=0;i<c;){let l=Math.min(r-this.pos,c-i);if(l===r){if(c-i<2*r&&t.byteLength-i>=r){n.set(c===r?t:t.subarray(i,i+r)),this.process(a,0),n.fill(0),i+=r,o=!0;continue}let d=sn(t);for(;r<=c-i;i+=r)this.process(d,i);o=!0;continue}n.set(i===0&&l===c?t:t.subarray(i,i+l),this.pos),this.pos+=l,i+=l,this.pos===r&&(this.process(a,0),this.pos=0,o=!0)}return this.length+=t.length,o&&this.roundClean(),this}digestInto(t){At(this),_n(t,this),this.finished=!0;let{buffer:a,view:n,blockLen:r,isLE:c}=this,{pos:o}=this;a[o++]=128,a.fill(0,o),this.padOffset>r-o&&(this.process(n,0),a.fill(0)),fi(n,r-8,this.length*8,c),this.process(n,0),this.roundClean();let i=this.outputLen,l=i/4,d=this.get();if(i%4||l>d.length)throw new Error("invalid outputLen");for(let u=0,f=0;u<l;u++,f+=4){let s=d[u];c?(t[f]=s,t[f+1]=s>>>8,t[f+2]=s>>>16,t[f+3]=s>>>24):(t[f]=s>>>24,t[f+1]=s>>>16,t[f+2]=s>>>8,t[f+3]=s)}}digest(){let{buffer:t,outputLen:a}=this;this.digestInto(t);let n=t.slice(0,a);return this.destroy(),n}_cloneIntoMeta(t){let{buffer:a,length:n,finished:r,destroyed:c,pos:o}=this;return t.destroyed=c,t.finished=r,t.length=n,t.pos=o,o&&t.buffer.set(a),t}clone(){return this._cloneInto()}};function rr(e,t,a){let n=0;for(let r=2,c=0;c<e.length;r++){let o=2;for(;r%o;)o++;if(o===r){let i=t(r)%1*4294967296|0;e[c++]=i,n=(n<<5)-n+i|0}}if(n!==a)throw new Error("invalid SHA2 constants");return e}var or=rr(new Uint32Array(8),Math.sqrt,-1516613119);var ir=Uint32Array.from([1779033703,4089235720,3144134277,2227873595,1013904242,4271175723,2773480762,1595750129,1359893119,2917565137,2600822924,725511199,528734635,4215389547,1541459225,327033209]);var pi=rr(new Int32Array(64),Math.cbrt,-366505483),qn=new Int32Array(new ArrayBuffer(64)),sr=!1;function bi(e,t,a){e[t]=a>>>24,e[t+1]=a>>>16,e[t+2]=a>>>8,e[t+3]=a}var ql=new Int32Array(8);function yi(e,t){let a=e[0],n=e[1],r=e[2],c=e[3],o=e[4],i=e[5],l=e[6],d=e[7],u=0,f=0;for(let s=0;s<64;s+=2){let h=s&15,y=t[h];if(s>=16){let b=t[h+1&15],O=t[h+14&15];y=(y+((b>>>7|b<<25)^(b>>>18|b<<14)^b>>>3)|0)+(t[h+9&15]+((O>>>17|O<<15)^(O>>>19|O<<13)^O>>>10)|0)|0,t[h]=y}u=((d+pi[s]|0)+y|0)+(l^o&(i^l))|0,u=u+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))|0,f=((a>>>2|a<<30)^(a>>>13|a<<19)^(a>>>22|a<<10))+(a&n^r&(a^n))|0,d=l,l=i,i=o,o=c+u|0,c=r,r=n,n=a,a=u+f|0;let k=s+1&15,C=t[k];if(s>=16){let b=t[k+1&15],O=t[k+14&15];C=(C+((b>>>7|b<<25)^(b>>>18|b<<14)^b>>>3)|0)+(t[k+9&15]+((O>>>17|O<<15)^(O>>>19|O<<13)^O>>>10)|0)|0,t[k]=C}u=((d+pi[s+1]|0)+C|0)+(l^o&(i^l))|0,u=u+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))|0,f=((a>>>2|a<<30)^(a>>>13|a<<19)^(a>>>22|a<<10))+(a&n^r&(a^n))|0,d=l,l=i,i=o,o=c+u|0,c=r,r=n,n=a,a=u+f|0}e[0]=a+e[0]|0,e[1]=n+e[1]|0,e[2]=r+e[2]|0,e[3]=c+e[3]|0,e[4]=o+e[4]|0,e[5]=i+e[5]|0,e[6]=l+e[6]|0,e[7]=d+e[7]|0}function Kl(e,t,a,n,r,c){c.set(a);for(let i=0;;i+=64){let l=Math.min(64,Math.max(0,t-i)),d=0;for(;d+4<=l;d+=4){let h=i+d;r[d>>>2]=e[h]<<24|e[h+1]<<16|e[h+2]<<8|e[h+3]}for(let h=d>>>2;h<16;h++)r[h]=0;let u=0,f=24;for(;d<l;d++,f-=8)u|=e[i+d]<<f;t>=i&&l<64&&(r[d>>>2]=u|128<<f);let s=t-i<56;if(s&&(r[15]=t*8),yi(c,r),s)break}let o=new Uint8Array(n);for(let i=0;i<n;i+=4)bi(o,i,c[i>>>2]);return o}function Fl(e,t,a,n){let r=!sr,c=r?qn:new Int32Array(16),o=r?ql:new Int32Array(8);r&&(sr=!0);try{return Kl(e,t,a,n,c,o)}finally{for(let i=0;i<16;i++)c[i]=0;for(let i=0;i<8;i++)o[i]=0;r&&(sr=!1)}}function Ul(e,t){let a=e.outputLen;return tr(e,119,(n,r)=>Fl(n,r,t,a))}var lr=class extends cn{constructor(a,n){super(64,a,8,!1);R(this,"S");let r=new Int32Array(8);r.set(n),this.S=r}get(){return this.S}_cloneInto(a){return(a||(a=new this.constructor)).S.set(this.S),this._cloneIntoMeta(a)}process(a,n){for(let r=0;r<16;r++,n+=4)qn[r]=a.getInt32(n,!1);yi(this.S,qn)}roundClean(){for(let a=0;a<16;a++)qn[a]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let a=0;a<8;a++)this.S[a]=0}},dr=class extends lr{constructor(){super(32,or)}};var gi=(()=>{let e=new Uint32Array(160),t=BigInt,a=t(2),n=t(3),r=t(2**32);for(let c=2,o=0;o<160;c++){let i=2;for(;c%i;)i++;if(i<c)continue;let l=t(c)<<t(192),d=t(Math.ceil(Math.cbrt(c)*2**40))<<t(24),u;do u=d,d=(a*u+l/(u*u))/n;while(d<u);e[o++]=Number(u/r),e[o++]=Number(u%r)}return e})(),Kn=new Uint32Array(16),Fn=new Uint32Array(16),Vl=new Int32Array(16),cr=!1;function wi(e,t,a){let n=e[0]|0,r=e[1]|0,c=e[2]|0,o=e[3]|0,i=e[4]|0,l=e[5]|0,d=e[6]|0,u=e[7]|0,f=e[8]|0,s=e[9]|0,h=e[10]|0,y=e[11]|0,k=e[12]|0,C=e[13]|0,b=e[14]|0,O=e[15]|0;for(let ee=0;ee<80;ee++){let F=ee&15;if(ee>=16){let G=t[F+1&15],V=a[F+1&15],Q=t[F+14&15],X=a[F+14&15],ce=G>>>1^V<<31^G>>>8^V<<24^G>>>7,ie=G<<31^V>>>1^G<<24^V>>>8^G<<25^V>>>7,L=Q>>>19^X<<13^Q<<3^X>>>29^Q>>>6,m=Q<<13^X>>>19^Q>>>29^X<<3^Q<<26^X>>>6,g=a[F+9&15]+a[F]+(ie>>>0)+(m>>>0);t[F]=t[F+9&15]+t[F]+ce+L+(g/2**32|0),a[F]=g}let te=f>>>14^s<<18^f>>>18^s<<14^f<<23^s>>>9,H=f<<18^s>>>14^f<<14^s>>>18^f>>>9^s<<23,I=(O>>>0)+gi[2*ee+1]+a[F]+((C^s&(y^C))>>>0)+(H>>>0),T=b+gi[2*ee]+t[F]+(k^f&(h^k))+te,A=n>>>28^r<<4^n<<30^r>>>2^n<<25^r>>>7,M=n<<4^r>>>28^n>>>2^r<<30^n>>>7^r<<25,U=n&c^i&(n^c),W=r&o^l&(r^o);b=k,O=C,k=h,C=y,h=f,y=s;let ne=(u>>>0)+I;f=d+T+(ne/2**32|0)|0,s=ne|0,d=i,u=l,i=c,l=o,c=n,o=r;let ae=I+(M>>>0)+(W>>>0);n=T+A+U+(ae/2**32|0)|0,r=ae|0}let j=(e[1]>>>0)+(r>>>0);e[0]+=n+(j/2**32|0),e[1]=j,j=(e[3]>>>0)+(o>>>0),e[2]+=c+(j/2**32|0),e[3]=j,j=(e[5]>>>0)+(l>>>0),e[4]+=i+(j/2**32|0),e[5]=j,j=(e[7]>>>0)+(u>>>0),e[6]+=d+(j/2**32|0),e[7]=j,j=(e[9]>>>0)+(s>>>0),e[8]+=f+(j/2**32|0),e[9]=j,j=(e[11]>>>0)+(y>>>0),e[10]+=h+(j/2**32|0),e[11]=j,j=(e[13]>>>0)+(C>>>0),e[12]+=k+(j/2**32|0),e[13]=j,j=(e[15]>>>0)+(O>>>0),e[14]+=b+(j/2**32|0),e[15]=j}function mi(e,t,a){if(a+4<=t)return e[a]<<24|e[a+1]<<16|e[a+2]<<8|e[a+3];let n=0;for(let r=0;r<4&&a+r<=t;r++)n|=(a+r<t?e[a+r]:128)<<24-8*r;return n}function Gl(e,t,a,n,r,c,o){r.set(a);let i=t<112?128:256;for(let d=0;d<i;d+=128){for(let u=0;u<16;u++)c[u]=mi(e,t,d+u*8),o[u]=mi(e,t,d+u*8+4);d+128===i&&(o[15]=t*8),wi(r,c,o)}let l=new Uint8Array(n);for(let d=0;d<n;d+=4)bi(l,d,r[d>>>2]);return l}function Yl(e,t,a,n){let r=!cr,c=r?Vl:new Int32Array(16),o=r?Kn:new Uint32Array(16),i=r?Fn:new Uint32Array(16);r&&(cr=!0);try{return Gl(e,t,a,n,c,o,i)}finally{Se(c,o,i),r&&(cr=!1)}}function Zl(e,t){let a=e.outputLen;return tr(e,239,(n,r)=>Yl(n,r,t,a))}var ur=class extends cn{constructor(a,n){super(128,a,16,!1);R(this,"S");this.S=new Int32Array(n)}get(){return this.S}_cloneInto(a){return(a||(a=new this.constructor)).S.set(this.S),this._cloneIntoMeta(a)}process(a,n){for(let r=0;r<16;r++,n+=8)Kn[r]=a.getUint32(n),Fn[r]=a.getUint32(n+4);wi(this.S,Kn,Fn)}roundClean(){Se(Kn,Fn)}destroy(){this.destroyed=!0,Se(this.buffer,this.S)}},hr=class extends ur{constructor(){super(64,ir)}};var ki=Ul(nr(()=>new dr,ar(1)),or);var vi=Zl(nr(()=>new hr,ar(3)),ir);var $l=e=>e[0]==="あいこくしん";function xi(e){for(let t=0;t<e.length;t++){let a=e.charCodeAt(t);if(a>=55296&&a<=56319){if(t+1>=e.length)return!1;let n=e.charCodeAt(++t);if(n<56320||n>57343)return!1}else if(a>=56320&&a<=57343)return!1}return!0}function Ti(e){if(typeof e!="string")throw new TypeError("invalid mnemonic type: "+typeof e);if(!xi(e))throw new TypeError("expected well-formed Unicode string");return e.normalize("NFKD")}function Ci(e){let t=Ti(e),a=t.split(" ");if(![12,15,18,21,24].includes(a.length))throw new Error("Invalid mnemonic");return{nfkd:t,words:a}}function Ei(e){if(ut(e),![16,20,24,28,32].includes(e.length))throw new RangeError("invalid entropy length")}function Hi(e,t=128){if(Ae(t),t%32!==0||t>256)throw new RangeError("Invalid entropy");return Wl(di(t/8),e)}var Ai=e=>{let t=8-e.length/4;return ki(e)[0]>>t<<t};function Oi(e){if(!Array.isArray(e)||e.length!==2048||typeof e[0]!="string")throw new TypeError("Wordlist: expected array of 2048 strings");e.forEach(t=>{if(typeof t!="string")throw new TypeError("wordlist: non-string element: "+t);if(!xi(t))throw new TypeError("wordlist: expected well-formed Unicode string")})}function Jl(e,t){Oi(t);let a=new Uint8Array(e.length+1);a.set(e),a[e.length]=Ai(e);let n=[],r=0,c=0;for(let o of a)r=r<<8|o,c+=8,c>=11&&(c-=11,n.push(t[r>>>c&2047]),r&=(1<<c)-1);return n}function Xl(e,t){Oi(t);let a=e.length/3*4,n=new Uint8Array(a+1),r=0,c=0,o=0;for(let l of e){let d=t.indexOf(l);if(d===-1)throw new Error("Unknown word: "+l);for(r=r<<11|d,c+=11;c>=8;)c-=8,n[o++]=r>>>c&255;r&=(1<<c)-1}c>0&&(n[o]=r<<8-c);let i=n.subarray(0,a);if(n[a]!==Ai(i))throw new Error("Invalid checksum");return Uint8Array.from(i)}function Ql(e,t){let{words:a}=Ci(e),n=Xl(a,t);return Ei(n),n}function Wl(e,t){return Ei(e),Jl(e,t).join($l(t)?"　":" ")}function Bi(e,t){try{Ql(e,t)}catch{return!1}return!0}var ed=e=>{if(typeof e!="string")throw new TypeError("invalid passphrase type: "+typeof e);return Ti("mnemonic"+e)};function Ni(e,t=""){return hi(vi,Ci(e).nfkd,ed(t),{c:2048,dkLen:64})}var fr=Object.freeze(`abandon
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
`));var td=e=>e/2**32|0,nd=e=>e>>>0;function Li(e,t,a,n){let r=td(a),c=nd(a);e.setUint32(t,n?c:r,n),e.setUint32(t+4,n?r:c,n)}function Un(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in e&&e.BYTES_PER_ELEMENT===1}var ln=e=>e?`"${e}" `:"";function Oe(e,t=""){if(typeof e!="number")throw new TypeError(ln(t)+"expected number, got "+typeof e);if(!Number.isSafeInteger(e)||e<0)throw new RangeError(ln(t)+"expected integer >= 0, got "+e);return e}function Vn(e,t="outputLen"){if(Oe(e,t),e>=2**29)throw new RangeError(ln(t)+"expected fewer than 2^29 bytes");return e}function Mi(e,t=""){if(typeof e!="boolean")throw new TypeError(ln(t)+"expected boolean, got type="+typeof e);return e}function Ce(e,t,a=""){if(Un(e)&&(t===void 0||e.length===t))return e;t!==void 0&&Oe(t,"length");let n=Un(e),r=t!==void 0?` of length ${t}`:"",c=n?`length=${e.length}`:`type=${typeof e}`,o=ln(a)+"expected Uint8Array"+r+", got "+c;throw n?new RangeError(o):new TypeError(o)}function Gn(e){if(typeof e!="function"||typeof e.create!="function")throw new TypeError("expected hash wrapped by utils.createHasher");if(Object.prototype.hasOwnProperty.call(e,"tupleMode")&&e.tupleMode)throw new TypeError("expected a byte-stream hash");if(Oe(e.outputLen),Oe(e.blockLen),e.outputLen<1||e.blockLen<1)throw new Error("hash blockLen / outputLen must be >= 1")}function Ot(e,t=!0){if(t!==!0&&t!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof t);if(e.destroyed)throw new Error("hash was destroyed");if(t&&e.finished)throw new Error("digest() was already called")}function Yn(e,t){Ce(e,void 0,"output");let a=t.outputLen;if(!(e.length>=a))throw new RangeError('"output" expected length >= '+a)}function ht(...e){for(let t=0;t<e.length;t++)e[t].fill(0)}function Bt(e){return new DataView(e.buffer,e.byteOffset,e.byteLength)}var Si=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",ad=Array.from({length:256},(e,t)=>t.toString(16).padStart(2,"0"));function Zn(e){if(Ce(e),Si)return e.toHex();let t=[],a="";for(let n of e)t.push(ad[n]),t.length===4096&&(a+=t.join(""),t.length=0);return a+t.join("")}function Ii(e){return e>=48&&e<=57?e-48:e>=65&&e<=70?e-55:e>=97&&e<=102?e-87:void 0}function pr(e){if(typeof e!="string")throw new TypeError("hex string expected, got "+typeof e);if(Si)try{return Uint8Array.fromHex(e)}catch(r){throw r instanceof SyntaxError?new RangeError(r.message):r}let t=e.length,a=t/2;if(t%2)throw new RangeError("hex string expected, got unpadded hex of length "+t);let n=new Uint8Array(a);for(let r=0,c=0;r<a;r++,c+=2){let o=Ii(e.charCodeAt(c)),i=Ii(e.charCodeAt(c+1));if(o===void 0||i===void 0){let l=e[c]+e[c+1];throw new RangeError('hex string expected, got non-hex character "'+l+'" at index '+c)}n[r]=o*16+i}return n}function Nt(...e){let t=0;for(let n=0;n<e.length;n++){let r=e[n];Ce(r),t+=r.length}let a=new Uint8Array(t);for(let n=0,r=0;n<e.length;n++){let c=e[n];a.set(c,r),r+=c.length}return a}function Ri(e,t){try{return Vn(e.outputLen),e.update(t).digest()}catch(a){throw e.destroy(),a}}function zi(e){let t;try{return t=new Uint8Array(Vn(e.outputLen)),e.digestInto(t),t}catch(a){throw t&&ht(t),e.destroy(),a}}function dn(e,t,a,n=!1){let r=Uint8Array.prototype,c=Object.getPrototypeOf,o=ArrayBuffer.isView,i=Object.prototype.hasOwnProperty,l=Object.getOwnPropertyDescriptor(c(r),Symbol.toStringTag).get;return Object.freeze(Object.assign((u,f)=>n&&f!==void 0||!o(u)||c(u)!==r||l.call(u)!=="Uint8Array"||i.call(u,"length")||i.call(u,"buffer")||i.call(u,"byteOffset")||i.call(u,"byteLength")||u.length>t?e(u,f):a(u,u.length),e))}function rd(e,t,a){let n=t(void 0);return e.outputLen=n.outputLen,e.blockLen=n.blockLen,e.canXOF=n.canXOF,e.create=r=>t(r),a&&Object.assign(e,a),Object.freeze(e)}function un(e,t){return rd((n,r)=>{let c=e(r);try{return c.update(n).digest()}catch(o){throw c.destroy(),o}},e,t)}function ji(e=32){Oe(e,"bytesLength");let t=typeof globalThis=="object"?globalThis.crypto:null;if(typeof t?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");if(e>65536)throw new RangeError(`"bytesLength" expected <= 65536, got ${e}`);return t.getRandomValues(new Uint8Array(e))}var gr=e=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,e])});var Lt=class{constructor(t,a,n,r){R(this,"blockLen");R(this,"outputLen");R(this,"canXOF",!1);R(this,"padOffset");R(this,"isLE");R(this,"buffer");R(this,"view");R(this,"finished",!1);R(this,"length",0);R(this,"pos",0);R(this,"destroyed",!1);Oe(t,"blockLen"),Oe(a,"outputLen"),Oe(n,"padOffset"),Mi(r,"isLE"),this.blockLen=t,this.outputLen=a,this.padOffset=n,this.isLE=r,this.buffer=new Uint8Array(t),this.view=Bt(this.buffer)}update(t){Ot(this),Ce(t);let{view:a,buffer:n,blockLen:r}=this,c=t.length,o=!1;for(let i=0;i<c;){let l=Math.min(r-this.pos,c-i);if(l===r){if(c-i<2*r&&t.byteLength-i>=r){n.set(c===r?t:t.subarray(i,i+r)),this.process(a,0),n.fill(0),i+=r,o=!0;continue}let d=Bt(t);for(;r<=c-i;i+=r)this.process(d,i);o=!0;continue}n.set(i===0&&l===c?t:t.subarray(i,i+l),this.pos),this.pos+=l,i+=l,this.pos===r&&(this.process(a,0),this.pos=0,o=!0)}return this.length+=t.length,o&&this.roundClean(),this}digestInto(t){Ot(this),Yn(t,this),this.finished=!0;let{buffer:a,view:n,blockLen:r,isLE:c}=this,{pos:o}=this;a[o++]=128,a.fill(0,o),this.padOffset>r-o&&(this.process(n,0),a.fill(0)),Li(n,r-8,this.length*8,c),this.process(n,0),this.roundClean();let i=this.outputLen,l=i/4,d=this.get();if(i%4||l>d.length)throw new Error("invalid outputLen");for(let u=0,f=0;u<l;u++,f+=4){let s=d[u];c?(t[f]=s,t[f+1]=s>>>8,t[f+2]=s>>>16,t[f+3]=s>>>24):(t[f]=s>>>24,t[f+1]=s>>>16,t[f+2]=s>>>8,t[f+3]=s)}}digest(){let{buffer:t,outputLen:a}=this;this.digestInto(t);let n=t.slice(0,a);return this.destroy(),n}_cloneIntoMeta(t){let{buffer:a,length:n,finished:r,destroyed:c,pos:o}=this;return t.destroyed=c,t.finished=r,t.length=n,t.pos=o,o&&t.buffer.set(a),t}clone(){return this._cloneInto()}};function mr(e,t,a){let n=0;for(let r=2,c=0;c<e.length;r++){let o=2;for(;r%o;)o++;if(o===r){let i=t(r)%1*4294967296|0;e[c++]=i,n=(n<<5)-n+i|0}}if(n!==a)throw new Error("invalid SHA2 constants");return e}var br=mr(new Uint32Array(8),Math.sqrt,-1516613119);var yr=Uint32Array.from([1779033703,4089235720,3144134277,2227873595,1013904242,4271175723,2773480762,1595750129,1359893119,2917565137,2600822924,725511199,528734635,4215389547,1541459225,327033209]);var Di=mr(new Int32Array(64),Math.cbrt,-366505483),$n=new Int32Array(new ArrayBuffer(64)),wr=!1;function qi(e,t,a){e[t]=a>>>24,e[t+1]=a>>>16,e[t+2]=a>>>8,e[t+3]=a}var od=new Int32Array(8);function Ki(e,t){let a=e[0],n=e[1],r=e[2],c=e[3],o=e[4],i=e[5],l=e[6],d=e[7],u=0,f=0;for(let s=0;s<64;s+=2){let h=s&15,y=t[h];if(s>=16){let b=t[h+1&15],O=t[h+14&15];y=(y+((b>>>7|b<<25)^(b>>>18|b<<14)^b>>>3)|0)+(t[h+9&15]+((O>>>17|O<<15)^(O>>>19|O<<13)^O>>>10)|0)|0,t[h]=y}u=((d+Di[s]|0)+y|0)+(l^o&(i^l))|0,u=u+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))|0,f=((a>>>2|a<<30)^(a>>>13|a<<19)^(a>>>22|a<<10))+(a&n^r&(a^n))|0,d=l,l=i,i=o,o=c+u|0,c=r,r=n,n=a,a=u+f|0;let k=s+1&15,C=t[k];if(s>=16){let b=t[k+1&15],O=t[k+14&15];C=(C+((b>>>7|b<<25)^(b>>>18|b<<14)^b>>>3)|0)+(t[k+9&15]+((O>>>17|O<<15)^(O>>>19|O<<13)^O>>>10)|0)|0,t[k]=C}u=((d+Di[s+1]|0)+C|0)+(l^o&(i^l))|0,u=u+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))|0,f=((a>>>2|a<<30)^(a>>>13|a<<19)^(a>>>22|a<<10))+(a&n^r&(a^n))|0,d=l,l=i,i=o,o=c+u|0,c=r,r=n,n=a,a=u+f|0}e[0]=a+e[0]|0,e[1]=n+e[1]|0,e[2]=r+e[2]|0,e[3]=c+e[3]|0,e[4]=o+e[4]|0,e[5]=i+e[5]|0,e[6]=l+e[6]|0,e[7]=d+e[7]|0}function id(e,t,a,n,r,c){c.set(a);for(let i=0;;i+=64){let l=Math.min(64,Math.max(0,t-i)),d=0;for(;d+4<=l;d+=4){let h=i+d;r[d>>>2]=e[h]<<24|e[h+1]<<16|e[h+2]<<8|e[h+3]}for(let h=d>>>2;h<16;h++)r[h]=0;let u=0,f=24;for(;d<l;d++,f-=8)u|=e[i+d]<<f;t>=i&&l<64&&(r[d>>>2]=u|128<<f);let s=t-i<56;if(s&&(r[15]=t*8),Ki(c,r),s)break}let o=new Uint8Array(n);for(let i=0;i<n;i+=4)qi(o,i,c[i>>>2]);return o}function sd(e,t,a,n){let r=!wr,c=r?$n:new Int32Array(16),o=r?od:new Int32Array(8);r&&(wr=!0);try{return id(e,t,a,n,c,o)}finally{for(let i=0;i<16;i++)c[i]=0;for(let i=0;i<8;i++)o[i]=0;r&&(wr=!1)}}function cd(e,t){let a=e.outputLen;return dn(e,119,(n,r)=>sd(n,r,t,a))}var vr=class extends Lt{constructor(a,n){super(64,a,8,!1);R(this,"S");let r=new Int32Array(8);r.set(n),this.S=r}get(){return this.S}_cloneInto(a){return(a||(a=new this.constructor)).S.set(this.S),this._cloneIntoMeta(a)}process(a,n){for(let r=0;r<16;r++,n+=4)$n[r]=a.getInt32(n,!1);Ki(this.S,$n)}roundClean(){for(let a=0;a<16;a++)$n[a]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let a=0;a<8;a++)this.S[a]=0}},xr=class extends vr{constructor(){super(32,br)}};var _i=(()=>{let e=new Uint32Array(160),t=BigInt,a=t(2),n=t(3),r=t(2**32);for(let c=2,o=0;o<160;c++){let i=2;for(;c%i;)i++;if(i<c)continue;let l=t(c)<<t(192),d=t(Math.ceil(Math.cbrt(c)*2**40))<<t(24),u;do u=d,d=(a*u+l/(u*u))/n;while(d<u);e[o++]=Number(u/r),e[o++]=Number(u%r)}return e})(),Jn=new Uint32Array(16),Xn=new Uint32Array(16),ld=new Int32Array(16),kr=!1;function Fi(e,t,a){let n=e[0]|0,r=e[1]|0,c=e[2]|0,o=e[3]|0,i=e[4]|0,l=e[5]|0,d=e[6]|0,u=e[7]|0,f=e[8]|0,s=e[9]|0,h=e[10]|0,y=e[11]|0,k=e[12]|0,C=e[13]|0,b=e[14]|0,O=e[15]|0;for(let ee=0;ee<80;ee++){let F=ee&15;if(ee>=16){let G=t[F+1&15],V=a[F+1&15],Q=t[F+14&15],X=a[F+14&15],ce=G>>>1^V<<31^G>>>8^V<<24^G>>>7,ie=G<<31^V>>>1^G<<24^V>>>8^G<<25^V>>>7,L=Q>>>19^X<<13^Q<<3^X>>>29^Q>>>6,m=Q<<13^X>>>19^Q>>>29^X<<3^Q<<26^X>>>6,g=a[F+9&15]+a[F]+(ie>>>0)+(m>>>0);t[F]=t[F+9&15]+t[F]+ce+L+(g/2**32|0),a[F]=g}let te=f>>>14^s<<18^f>>>18^s<<14^f<<23^s>>>9,H=f<<18^s>>>14^f<<14^s>>>18^f>>>9^s<<23,I=(O>>>0)+_i[2*ee+1]+a[F]+((C^s&(y^C))>>>0)+(H>>>0),T=b+_i[2*ee]+t[F]+(k^f&(h^k))+te,A=n>>>28^r<<4^n<<30^r>>>2^n<<25^r>>>7,M=n<<4^r>>>28^n>>>2^r<<30^n>>>7^r<<25,U=n&c^i&(n^c),W=r&o^l&(r^o);b=k,O=C,k=h,C=y,h=f,y=s;let ne=(u>>>0)+I;f=d+T+(ne/2**32|0)|0,s=ne|0,d=i,u=l,i=c,l=o,c=n,o=r;let ae=I+(M>>>0)+(W>>>0);n=T+A+U+(ae/2**32|0)|0,r=ae|0}let j=(e[1]>>>0)+(r>>>0);e[0]+=n+(j/2**32|0),e[1]=j,j=(e[3]>>>0)+(o>>>0),e[2]+=c+(j/2**32|0),e[3]=j,j=(e[5]>>>0)+(l>>>0),e[4]+=i+(j/2**32|0),e[5]=j,j=(e[7]>>>0)+(u>>>0),e[6]+=d+(j/2**32|0),e[7]=j,j=(e[9]>>>0)+(s>>>0),e[8]+=f+(j/2**32|0),e[9]=j,j=(e[11]>>>0)+(y>>>0),e[10]+=h+(j/2**32|0),e[11]=j,j=(e[13]>>>0)+(C>>>0),e[12]+=k+(j/2**32|0),e[13]=j,j=(e[15]>>>0)+(O>>>0),e[14]+=b+(j/2**32|0),e[15]=j}function Pi(e,t,a){if(a+4<=t)return e[a]<<24|e[a+1]<<16|e[a+2]<<8|e[a+3];let n=0;for(let r=0;r<4&&a+r<=t;r++)n|=(a+r<t?e[a+r]:128)<<24-8*r;return n}function dd(e,t,a,n,r,c,o){r.set(a);let i=t<112?128:256;for(let d=0;d<i;d+=128){for(let u=0;u<16;u++)c[u]=Pi(e,t,d+u*8),o[u]=Pi(e,t,d+u*8+4);d+128===i&&(o[15]=t*8),Fi(r,c,o)}let l=new Uint8Array(n);for(let d=0;d<n;d+=4)qi(l,d,r[d>>>2]);return l}function ud(e,t,a,n){let r=!kr,c=r?ld:new Int32Array(16),o=r?Jn:new Uint32Array(16),i=r?Xn:new Uint32Array(16);r&&(kr=!0);try{return dd(e,t,a,n,c,o,i)}finally{ht(c,o,i),r&&(kr=!1)}}function hd(e,t){let a=e.outputLen;return dn(e,239,(n,r)=>ud(n,r,t,a))}var Tr=class extends Lt{constructor(a,n){super(128,a,16,!1);R(this,"S");this.S=new Int32Array(n)}get(){return this.S}_cloneInto(a){return(a||(a=new this.constructor)).S.set(this.S),this._cloneIntoMeta(a)}process(a,n){for(let r=0;r<16;r++,n+=8)Jn[r]=a.getUint32(n),Xn[r]=a.getUint32(n+4);Fi(this.S,Jn,Xn)}roundClean(){ht(Jn,Xn)}destroy(){this.destroyed=!0,ht(this.buffer,this.S)}},Cr=class extends Tr{constructor(){super(64,yr)}};var hn=cd(un(()=>new xr,gr(1)),br);var Er=hd(un(()=>new Cr,gr(3)),yr);function Wn(e,t,a=()=>{}){if(!Array.isArray(e))throw new TypeError(`"${t}" expected array, got type=${typeof e}`);for(let n=0;n<e.length;n++)a(e[n],`${t}[${n}]`);return e}var we=(e,t,a)=>Ce(e,t,a),gt=Oe;function Gi(e,t=""){if(typeof e!="string"){let a=t&&`"${t}" `;throw new TypeError(a+"expected string, got type="+typeof e)}return e}function ft(e,t="object"){if(e===null||typeof e!="object"||Array.isArray(e)||ArrayBuffer.isView(e)||Object.prototype.toString.call(e)!=="[object Object]")throw new TypeError(t==="object"?"expected valid options object":`"${t}" expected object, got type=${typeof e}`);return e}var Ui=(e,t)=>Object.prototype.hasOwnProperty.call(e,t);function pe(e,t){let a=e;if(Ui(a,t))return e[t];if(t in a){for(let n=Object.getPrototypeOf(a);n!==null;n=Object.getPrototypeOf(n))if(Ui(n,t)){if(n===Object.prototype)return;throw new TypeError(`param "${String(t)}" is invalid: expected own property`)}}}function It(e,t){if(typeof e!="function")throw new TypeError(`"${t}" is invalid: expected function, got ${typeof e}`);return e}var Hr=Zn,tt=(...e)=>Nt(...e),ea=e=>pr(e),Ut=Un,ta=e=>ji(e),Qn=BigInt(0),Vi=BigInt(1),fd=e=>e?`"${e}" `:"";function Be(e,t=""){if(typeof e!="boolean")throw new TypeError(fd(t)+"expected boolean, got type="+typeof e);return e}function na(e){if(typeof e=="bigint"){if(!pt(e))throw new RangeError("positive bigint expected, got "+e)}else gt(e);return e}function fn(e,t=""){if(typeof e!="number"){let a=t&&`"${t}" `;throw new TypeError(a+"expected number, got type="+typeof e)}if(!Number.isSafeInteger(e)){let a=t&&`"${t}" `;throw new RangeError(a+"expected safe integer, got "+e)}}function pn(e){let t=na(e).toString(16);return t.length&1?"0"+t:t}function Yi(e){if(typeof e!="string")throw new TypeError("hex string expected, got "+typeof e);return e===""?Qn:BigInt("0x"+e)}function Ze(e){return Yi(Zn(e))}function Ar(e){return Yi(Zn(pd(Ce(e)).reverse()))}function aa(e,t){if(Oe(t),t===0)throw new Error("zero output length is invalid");e=na(e);let a=t*2,n=e.toString(16);if(n.length>a)throw new RangeError("number is too large");return pr(n.padStart(a,"0"))}function Or(e,t){return aa(e,t).reverse()}function pd(e){return Uint8Array.from(we(e))}function pt(e){return typeof e=="bigint"&&Qn<=e}function Br(e,t,a){return pt(e)&&pt(t)&&pt(a)&&t<=e&&e<a}function Nr(e,t,a,n){if(!Br(t,a,n))throw new RangeError("expected valid "+e+": "+a+" <= n < "+n+", got "+t)}function Vt(e){if(e<Qn)throw new Error("expected non-negative bigint, got "+e);return e===Qn?0:e.toString(2).length}var gn=e=>(gt(e,"n"),(Vi<<BigInt(e))-Vi);function Zi(e,t,a){if(Oe(e,"hashLen"),Oe(t,"qByteLen"),typeof a!="function")throw new TypeError("hmacFn must be a function");let n=C=>new Uint8Array(C),r=Uint8Array.of(),c=Uint8Array.of(0),o=Uint8Array.of(1),i=1e3,l=n(e),d=n(e),u=0,f=()=>{l.fill(1),d.fill(0),u=0},s=(...C)=>a(d,tt(l,...C)),h=(C=r)=>{d=s(c,C),l=s(),C.length!==0&&(d=s(o,C),l=s())},y=()=>{if(u++>=i)throw new Error("drbg: tried max amount of iterations");let C=0,b=[];for(;C<t;){l=s();let O=l.slice();b.push(O),C+=l.length}return tt(...b)};return(C,b)=>{f(),h(C);let O;for(;(O=b(y()))===void 0;)h();return f(),O}}function Ue(e,t={},a={},n="object"){ft(e,n),ft(t,"fields"),ft(a,"optFields");function r(o,i,l){let d=n==="object"?`param "${String(o)}"`:`"${n}.${String(o)}"`,u;if(!l&&i==="function")u=e[o];else try{u=pe(e,o)}catch{throw new TypeError(`${d} is invalid: expected own property`)}if(l&&u===void 0)return;let f=typeof u;if(f!==i||u===null)throw new TypeError(`${d} is invalid: expected ${i}, got ${f}`)}let c=(o,i)=>Object.entries(o).forEach(([l,d])=>r(l,d,i));c(t,!1),c(a,!0)}var ke=BigInt(0),ue=BigInt(1),mt=BigInt(2),Qi=BigInt(3),Lr=BigInt(4),Wi=BigInt(5),gd=BigInt(7),es=BigInt(8),md=BigInt(9),bd=BigInt(15),ts=BigInt(16),yd=BigInt("0x10000000000000000");function Re(e,t){if(t<=ke)throw new Error("mod: expected positive modulus, got "+t);let a=e%t;return a>=ke?a:t+a}function ns(e,t,a){if(a<=ue)throw new Error("pow: expected modulus > 1, got "+a);if(typeof t!="bigint")throw new TypeError("invalid exponent: expected bigint, got "+typeof t);if(t<ke)throw new Error("invalid exponent, negatives unsupported");if(t===ke)return ue;if(t===ue)return e;let n=e%a;if(n<ke&&(n+=a),t<yd){let i=ue;for(;t>ke;)t&ue&&(i=i*n%a),n=n*n%a,t>>=ue;return i}let r=[];for(;t>ke;)r.push(Number(t&bd)),t>>=Lr;let c=new Array(16);c[0]=ue,c[1]=n;for(let i=2;i<16;i++)c[i]=c[i-1]*n%a;let o=c[r[r.length-1]];for(let i=r.length-2;i>=0;i--){o=o*o%a,o=o*o%a,o=o*o%a,o=o*o%a;let l=r[i];l!==0&&(o=o*c[l]%a)}return o}function ze(e,t,a){if(a<=ue)throw new Error("pow2: expected modulus > 1, got "+a);if(t<ke)throw new Error("pow2: expected non-negative exponent, got "+t);let n=e;for(;t-- >ke;)n*=n,n%=a;return n}function $i(e,t){if(e===ke)throw new Error("invert: expected non-zero number");if(t<=ue)throw new Error("invert: expected modulus > 1, got "+t);let a=Re(e,t),n=t,r=ke,c=ue;for(;a!==ke;){let i=n/a,l=n-a*i,d=r-c*i;n=a,a=l,r=c,c=d}if(n!==ue)throw new Error("invert: does not exist");return Re(r,t)}function as(e,t){if(t<=ue)throw new Error("invertCt: expected prime modulus > 1, got "+t);let a=Re(e,t);if(a===ke)throw new Error("invertCt: expected non-zero number");let n=ns(a,t-mt,t);if(Re(a*n,t)!==ue)throw new Error("invertCt: does not exist");return n}function Ir(e,t,a){let n=e;if(!n.eql(n.sqr(t),a))throw new Error("Cannot find square root")}function Mr(e,t){if((e&ue)===ke)throw new Error(t+": expected odd modulus, got "+e)}function rs(e,t){let a=e,n=(a.ORDER+ue)/Lr,r=a.pow(t,n);return Ir(a,r,t),r}function wd(e,t){let a=e,n=(a.ORDER-Wi)/es,r=a.mul(t,mt),c=a.pow(r,n),o=a.mul(t,c),i=a.mul(a.mul(o,mt),c),l=a.mul(o,a.sub(i,a.ONE));return Ir(a,l,t),l}function kd(e){let t=Yt(e),a=os(e),n=a(t,t.neg(t.ONE)),r=a(t,n),c=a(t,t.neg(n)),o=(e+gd)/ts;return((i,l)=>{let d=i,u=d.pow(l,o),f=d.mul(u,n),s=d.mul(u,r),h=d.mul(u,c),y=d.eql(d.sqr(f),l),k=d.eql(d.sqr(s),l);u=d.cmov(u,f,y),f=d.cmov(h,s,k);let C=d.eql(d.sqr(f),l),b=d.cmov(u,f,C);return Ir(d,b,l),b})}function os(e){if(e<Qi)throw new Error("sqrt is not defined for small field");Mr(e,"tonelliShanks");let t=e-ue,a=0;for(;t%mt===ke;)t/=mt,a++;let n=mt,r=Yt(e);for(;Ji(r,n)===1;)if(n++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(a===1)return rs;let c=r.pow(n,t),o=(t+ue)/mt;return function(l,d){let u=l;if(u.is0(d))return d;if(Ji(u,d)!==1)throw new Error("Cannot find square root");let f=a,s=u.mul(u.ONE,c),h=u.pow(d,t),y=u.pow(d,o);for(;!u.eql(h,u.ONE);){if(u.is0(h))throw new Error("Cannot find square root: probably non-prime P");let k=1,C=u.sqr(h);for(;!u.eql(C,u.ONE);)if(k++,C=u.sqr(C),k===f)throw new Error("Cannot find square root");let b=ue<<BigInt(f-k-1),O=u.pow(s,b);f=k,s=u.sqr(O),h=u.mul(h,s),y=u.mul(y,O)}return y}}function vd(e){return Mr(e,"Fp.sqrt"),e%Lr===Qi?rs:e%es===Wi?wd:e%ts===md?kd(e):os(e)}var xd=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function Gt(e){if(ft(e,"field"),typeof e.ORDER!="bigint")throw new TypeError('param "ORDER" is invalid: expected bigint, got '+typeof e.ORDER);fn(e.BYTES,"BYTES"),fn(e.BITS,"BITS");for(let t of xd)It(e[t],"field."+t);if(e.BYTES<1||e.BITS<1)throw new Error("invalid field: expected BYTES/BITS > 0");if(e.ORDER<=ue)throw new Error("invalid field: expected ORDER > 1, got "+e.ORDER);return e}function Sr(e,t,a=!1){Gt(e),Wn(t,"nums"),Be(a,"passZero");let n=e,r=new Array(t.length).fill(a?n.ZERO:void 0),c=t.reduce((i,l,d)=>n.is0(l)?i:(r[d]=i,n.mul(i,l)),n.ONE),o=n.inv(c);return t.reduceRight((i,l,d)=>n.is0(l)?i:(r[d]=n.mul(i,r[d]),n.mul(i,l)),o),r}function Ji(e,t){Gt(e);let a=e;Mr(a.ORDER,"FpLegendre");let n=(a.ORDER-ue)/mt,r=a.pow(t,n),c=a.eql(r,a.ONE),o=a.eql(r,a.ZERO),i=a.eql(r,a.neg(a.ONE));if(!c&&!o&&!i)throw new Error("invalid Legendre symbol result");return c?1:o?0:-1}function Td(e,t){if(t!==void 0&&gt(t),e<=ke)throw new Error("invalid n length: expected positive n, got "+e);if(t!==void 0&&t<1)throw new Error("invalid n length: expected positive bit length, got "+t);let a=Vt(e);if(t!==void 0&&t<a)throw new Error(`invalid n length: expected nBitLength (${t}) >= bitLen(n) (${a})`);let n=t!==void 0?t:a,r=Math.ceil(n/8);return{nBitLength:n,nByteLength:r}}var Xi=new WeakMap,ra=class{constructor(t,a={}){R(this,"ORDER");R(this,"BITS");R(this,"BYTES");R(this,"isLE");R(this,"ZERO",ke);R(this,"ONE",ue);R(this,"_lengths");R(this,"_mod");if(t<=ue)throw new Error("invalid field: expected ORDER > 1, got "+t);let n;this.isLE=!1,Ue(a,{},{BITS:"number",sqrt:"function",isLE:"boolean",allowedLengths:"object",modFromBytes:"boolean"});let r=pe(a,"BITS"),c=pe(a,"sqrt"),o=pe(a,"isLE"),i=pe(a,"allowedLengths"),l=pe(a,"modFromBytes");typeof r=="number"&&(n=r),typeof c=="function"&&Object.defineProperty(this,"sqrt",{value:c,enumerable:!0}),typeof o=="boolean"&&(this.isLE=o),i&&(this._lengths=Object.freeze(i.slice())),typeof l=="boolean"&&(this._mod=l);let{nBitLength:d,nByteLength:u}=Td(t,n);if(u>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=t,this.BITS=d,this.BYTES=u,Object.freeze(this)}create(t){return Re(t,this.ORDER)}isValid(t){if(typeof t!="bigint")throw new TypeError("invalid field element: expected bigint, got "+typeof t);return ke<=t&&t<this.ORDER}is0(t){return t===ke}isValidNot0(t){return!this.is0(t)&&this.isValid(t)}isOdd(t){return(t&ue)===ue}neg(t){return Re(-t,this.ORDER)}eql(t,a){return t===a}sqr(t){return Re(t*t,this.ORDER)}add(t,a){return Re(t+a,this.ORDER)}sub(t,a){return Re(t-a,this.ORDER)}mul(t,a){return Re(t*a,this.ORDER)}pow(t,a){return ns(t,a,this.ORDER)}div(t,a){return Re(t*$i(a,this.ORDER),this.ORDER)}sqrN(t){return t*t}addN(t,a){return t+a}subN(t,a){return t-a}mulN(t,a){return t*a}inv(t){return $i(t,this.ORDER)}sqrt(t){let a=Xi.get(this);return a||Xi.set(this,a=vd(this.ORDER)),a(this,t)}toBytes(t){return this.isLE?Or(t,this.BYTES):aa(t,this.BYTES)}fromBytes(t,a=!1){we(t),Be(a,"skipValidation");let{_lengths:n,BYTES:r,isLE:c,ORDER:o,_mod:i}=this;if(n){if(t.length<1||!n.includes(t.length)||t.length>r)throw new Error("Field.fromBytes: expected "+n+" bytes, got "+t.length);let d=new Uint8Array(r);d.set(t,c?0:d.length-t.length),t=d}if(t.length!==r)throw new Error("Field.fromBytes: expected "+r+" bytes, got "+t.length);let l=c?Ar(t):Ze(t);if(i&&(l=Re(l,o)),!a&&!this.isValid(l))throw new Error("invalid field element: outside of range 0..ORDER");return l}invertBatch(t){return Sr(this,t,!0)}cmov(t,a,n){return Be(n,"condition"),n?a:t}};function Yt(e,t={}){return Object.freeze(ra.prototype),new ra(e,t)}function is(e){if(typeof e!="bigint")throw new Error("field order must be bigint");if(e<=ue)throw new Error("field order must be greater than 1");let t=Vt(e-ue);return Math.ceil(t/8)}function oa(e){let t=is(e);return t+Math.ceil(t/2)}function ia(e,t,a=!1){we(e),Be(a,"isLE");let n=e.length,r=is(t),c=Math.max(oa(t),16);if(n<c||n>1024)throw new Error("expected "+c+"-1024 bytes of input, got "+n);let o=a?Ar(e):Ze(e),i=Re(o,t-ue)+ue;return a?Or(i,r):aa(i,r)}var jr=BigInt(0),mn=BigInt(1),Cd=BigInt(4),Rr=16,ss=128,Ed=5,cs=2**31;function Zt(e){let t=e;if(typeof t!="function")throw new TypeError('"Point" expected constructor, got type='+typeof e);It(t.fromAffine,"Point.fromAffine"),It(t.fromBytes,"Point.fromBytes"),It(t.fromHex,"Point.fromHex"),ft(t.BASE,"Point.BASE"),ft(t.ZERO,"Point.ZERO"),Gt(t.Fp),Gt(t.Fn)}function ds(e,t){Zt(e),us(t,e);let a=Sr(e.Fp,t.map(n=>n.Z));return t.map((n,r)=>e.fromAffine(n.toAffine(a[r])))}function Hd(e,t,a=1){if(gt(e,"windowSize"),e<a||e>t)throw new RangeError("invalid window size, expected ["+a+".."+t+"], got W="+e)}function Ad(e,t){let a=e*(4*t+128);if(a>cs)throw new RangeError("invalid window size: table would need ~"+Math.ceil(a/2**20)+" MiB, max "+cs/2**20+" MiB")}function Dr(e,t){if(e!==void 0){It(e,"randomBytes");try{let a=e(t);if(!Ut(a)||a.length!==t)return}catch{return}return e}}function us(e,t){Wn(e,"points"),e.forEach((a,n)=>{if(!(a instanceof t))throw new Error("invalid point at index "+n)})}function Od(e,t,a){if(!Array.isArray(e))throw new Error("array of scalars expected");e.forEach((n,r)=>{if(!(a===void 0?t.isValid(n):pt(n)&&n<a))throw new Error("invalid scalar at index "+r)})}var hs=new WeakMap;function zr(e){return hs.get(e)||1}function Bd(e,t){let a=e.double(),n=[e];for(let r=1;r<t;r++)n.push(n[r-1].add(a));return n}function Nd(e,t){let a=2**t,n=a/2,r=BigInt(a-1),c=[];for(;e>jr;){let o=0;e&mn&&(o=Number(e&r),o>=n&&(o-=a),e-=BigInt(o)),c.push(o),e>>=mn}return c}function Ld(e,t,a){let n=2**t,r=n/2,c=BigInt(n-1),o=BigInt(t),i=[];for(let l=0;l<a;l++){let d=Number(e&c);e>>=o,d>r&&(d-=n,e+=mn),i.push(d)}if(e!==jr)throw new Error("invalid wnaf");return i}function Id(e,t,a){let n=0;for(let c of a)n=Math.max(n,c.length);let r=e;for(let c=n-1;c>=0;c--){c!==n-1&&(r=r.double());for(let o=0;o<a.length;o++){let i=a[o][c];if(i){let l=t[o][Math.abs(i)-1>>1];r=r.add(i<0?l.negate():l)}}}return r}var sa=class{constructor(t,a){R(this,"Point");R(this,"BASE");R(this,"ZERO");R(this,"randomBytes");R(this,"wnafPrecomputes",new WeakMap);R(this,"baseCanBeBlinded");R(this,"bits");Zt(t),this.randomBytes=Dr(a,Rr),this.Point=t,this.BASE=t.BASE,this.ZERO=t.ZERO,this.bits=t.Fn.BITS}buildWnafTable(t,a,n){let r=Math.ceil(n/a)+1,c=2**(a-1),o=[],i=t;for(let l=0;l<r;l++){let d=i;for(let u=0;u<c;u++)o.push(d),d=d.add(i);i=o[o.length-1].double()}return{W:a,bits:n,windows:r,comp:o}}wnafCachedCT(t,a){let{W:n,windows:r,comp:c}=t,o=2**(n-1),i=Ld(a,n,r),l=this.ZERO,d=this.BASE;for(let u=0;u<r;u++){let f=i[u],s=u*o,h=Math.abs(f)-1,y=c[s];for(let C=1;C<o;C++)y=C===h?c[s+C]:y;let k=y.negate();f===0?d=d.add(c[s]):l=l.add(f<0?k:y)}return{p:l,f:d}}getWnafPrecomputes(t,a,n,r){let c=this.wnafPrecomputes.get(a),o=c?.find(i=>i.W===t&&i.bits===n);return o||(o=this.buildWnafTable(a,t,n),typeof r=="function"&&(o={...o,comp:r(o.comp)}),c||(c=[],this.wnafPrecomputes.set(a,c)),c.push(o)),o}assertPoint(t){if(!(t instanceof this.Point))throw new TypeError('"point" expected Point instance, got type='+typeof t)}validateMulInput(t,a){if(this.assertPoint(t),!Br(a,mn,this.Point.Fn.ORDER))throw new Error("invalid scalar")}runCT(t,a,n,r){let c=zr(t);return c===1?this.fixedWindowCT(t,a,n):this.wnafCachedCT(this.getWnafPrecomputes(c,t,n,r),a)}mulCT(t,a,n){return this.validateMulInput(t,a),this.runCT(t,a,this.bits,n)}mulCTBlinded(t,a,n){if(this.validateMulInput(t,a),this.randomBytes===void 0)throw new Error("randomBytes is required for scalar blinding");let r=this.Point.Fn.BITS+ss,c=this.randomBytes(Rr);if(!Ut(c)||c.length!==Rr)throw new Error("randomBytes returned invalid byte array");c[0]=c[0]&63|128;let o=a+Ze(c)*this.Point.Fn.ORDER;return this.runCT(t,o,r,n)}fixedWindowCT(t,a,n){let r=Ed,c=1<<r,o=gn(r),i=new Array(c);i[0]=this.ZERO;for(let u=1;u<c;u++)i[u]=i[u-1].add(t);let l=Math.ceil(n/r),d=this.ZERO;for(let u=l-1;u>=0;u--){if(u!==l-1)for(let h=0;h<r;h++)d=d.double();let f=Number(a>>BigInt(u*r)&o),s=i[0];for(let h=1;h<c;h++)s=h===f?i[h]:s;d=d.add(s)}return{p:d,f:d}}shouldBlind(t,a){return this.randomBytes===void 0?!1:a===mn?!0:t!==this.BASE?!1:(this.baseCanBeBlinded===void 0&&(this.baseCanBeBlinded=this.mulUnsafe(this.BASE,this.Point.Fn.ORDER).is0()),this.baseCanBeBlinded)}mulSecret(t,a,n,r){return this.shouldBlind(t,n)?this.mulCTBlinded(t,a,r):this.mulCT(t,a,r)}mulUnsafe(t,a,n){if(this.assertPoint(t),!pt(a))throw new Error("invalid scalar");let r=zr(t);if(r===1||a>=this.Point.Fn.ORDER)return ca(this.Point,[t],[a],!0);let c=this.getWnafPrecomputes(r,t,this.bits,n);return this.wnafCachedCT(c,a).p}setWindowSize(t,a){this.assertPoint(t),Hd(a,this.bits);let n=Math.ceil((this.bits+ss)/a)+1;Ad(n*2**(a-1),this.Point.Fp.BYTES),hs.set(t,a),this.wnafPrecomputes.delete(t)}hasWindowSize(t){return zr(t)!==1}};function ca(e,t,a,n=!1){if(Zt(e),us(t,e),Be(n,"allowOversized"),Od(a,e.Fn,n?e.Fn.ORDER**Cd:void 0),t.length!==a.length)throw new Error("arrays of points and scalars must have equal length");let r=t.map(o=>Bd(o,4)),c=a.map(o=>Nd(o,4));return Id(e.ZERO,r,c)}function ls(e,t,a){if(t){if(t.ORDER!==e)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return Gt(t),t}else return Yt(e,{isLE:a})}function fs(e,t,a={},n){if(e!=="weierstrass"&&e!=="edwards")throw new Error('expected curve type "weierstrass" or "edwards"');if(n===void 0&&(n=e==="edwards"),!t||typeof t!="object")throw new Error(`expected valid ${e} CURVE object`);Ue(a);let r=e==="weierstrass"?"b":"d",c={};for(let l of["p","n","h","Gx","Gy","a",r]){let d=pe(t,l);d!==void 0&&(c[l]=d)}for(let l of["p","n","h"]){let d=c[l];if(!(pt(d)&&d!==jr))throw new Error(`CURVE.${l} must be positive bigint`)}let o=ls(c.p,pe(a,"Fp"),n),i=ls(c.n,pe(a,"Fn"),n);for(let l of["Gx","Gy","a",r])if(!o.isValid(c[l]))throw new Error(`CURVE.${l} must be valid field element of CURVE.Fp`);return t=Object.freeze({...t,...c}),{CURVE:t,Fp:o,Fn:i}}function ps(e,t){return function(n){let r=e(n);return{secretKey:r,publicKey:t(r)}}}var la=class{constructor(t,a){R(this,"oHash");R(this,"iHash");R(this,"blockLen");R(this,"outputLen");R(this,"canXOF",!1);R(this,"finished",!1);R(this,"destroyed",!1);if(Gn(t),Ce(a,void 0,"key"),this.iHash=t.create(),typeof this.iHash.update!="function")throw new Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let n=this.blockLen,r=new Uint8Array(n),c,o;try{if(a.length>n){let i=t.create();try{c=new Uint8Array(Vn(i.outputLen)),i.update(a).digestInto(c)}finally{i.destroy()}}r.set(c??a);for(let i=0;i<r.length;i++)r[i]^=54;this.iHash.update(r),this.oHash=o=t.create();for(let i=0;i<r.length;i++)r[i]^=106;o.update(r)}catch(i){throw this.iHash.destroy(),o?.destroy(),i}finally{ht(r),c&&ht(c)}}update(t){return Ot(this),this.iHash.update(t),this}digestInto(t){Ot(this),Yn(t,this),this.finished=!0;let a=t.subarray(0,this.outputLen);this.iHash.digestInto(a),this.oHash.update(a),this.oHash.digestInto(a),this.destroy()}digest(){return Ot(this),zi(this)}_cloneInto(t){let a=t;t||(t=Object.create(Object.getPrototypeOf(this),{}));let{oHash:n,iHash:r,finished:c,destroyed:o,blockLen:i,outputLen:l,canXOF:d}=this;return t=t,t.finished=c,t.destroyed=o,t.blockLen=i,t.outputLen=l,t.canXOF=d,t.oHash=n._cloneInto(a?.oHash),t.iHash=r._cloneInto(a?.iHash),t}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},bn=(()=>{let e=((t,a,n)=>Ri(new la(t,a),n));return e.create=(t,a)=>new la(t,a),e})();var Md=BigInt(0),_r=class extends Error{constructor(t=""){super(t)}},nt={Err:_r,_tlv:{encode:(e,t)=>{let{Err:a}=nt;if(fn(e,"tag"),e<0||e>255)throw new a("tlv.encode: wrong tag");if(Gi(t,"data"),t.length&1)throw new a("tlv.encode: unpadded data");let n=t.length/2,r=pn(n);if(r.length/2&128)throw new a("tlv.encode: long form length too big");let c=n>127?pn(r.length/2|128):"";return pn(e)+c+r+t},decode(e,t){let{Err:a}=nt;t=we(t,void 0,"DER data");let n=0;if(e<0||e>255)throw new a("tlv.decode: wrong tag");if(t.length<2||t[n++]!==e)throw new a("tlv.decode: wrong tlv");let r=t[n++],c=!!(r&128),o=0;if(!c)o=r;else{let l=r&127;if(!l)throw new a("tlv.decode(long): indefinite length not supported");if(l>4)throw new a("tlv.decode(long): byte length is too big");let d=t.subarray(n,n+l);if(d.length!==l)throw new a("tlv.decode: length bytes not complete");if(d[0]===0)throw new a("tlv.decode(long): zero leftmost byte");for(let u of d)o=o<<8|u;if(n+=l,o<128)throw new a("tlv.decode(long): not minimal encoding")}let i=t.subarray(n,n+o);if(i.length!==o)throw new a("tlv.decode: wrong value length");return{v:i,l:t.subarray(n+o)}}},_int:{encode(e){let{Err:t}=nt;if(na(e),e<Md)throw new t("integer: negative integers are not allowed");let a=pn(e);if(Number.parseInt(a[0],16)&8&&(a="00"+a),a.length&1)throw new t("unexpected DER parsing assertion: unpadded hex");return a},decode(e){let{Err:t}=nt;if(e.length<1)throw new t("invalid signature integer: empty");if(e[0]&128)throw new t("invalid signature integer: negative");if(e.length>1&&e[0]===0&&!(e[1]&128))throw new t("invalid signature integer: unnecessary leading zero");return Ze(e)}},toSig(e,t){let{Err:a,_int:n,_tlv:r}=nt;if(t!==void 0&&(gt(t,"maxScalarBytes"),t<1))throw new a("invalid signature: maxScalarBytes must be positive");let c=we(e,void 0,"signature"),{v:o,l:i}=r.decode(48,c);if(i.length)throw new a("invalid signature: left bytes after parsing");let{v:l,l:d}=r.decode(2,o),{v:u,l:f}=r.decode(2,d);if(f.length)throw new a("invalid signature: left bytes after parsing");if(t!==void 0&&(l.length>t||u.length>t))throw new a("invalid signature: integer too large");return{r:n.decode(l),s:n.decode(u)}},hexFromSig(e){let{_tlv:t,_int:a}=nt;Ue(e,{r:"bigint",s:"bigint"},{},"sig");let n=t.encode(2,a.encode(e.r)),r=t.encode(2,a.encode(e.s)),c=n+r;return t.encode(48,c)}},da=(Object.freeze(nt._tlv),Object.freeze(nt._int),Object.freeze(nt));var gs=(e,t)=>(e+(e>=0?t:-t)/ms)/t;function Sd(e,t,a){Nr("scalar",e,at,a);let[[n,r],[c,o]]=t,i=gs(o*e,a),l=gs(-r*e,a),d=e-i*n-l*c,u=-i*r-l*o,f=d<at,s=u<at;f&&(d=-d),s&&(u=-u);let h=gn(Math.ceil(Vt(a)/2))+Mt;if(d<at||d>=h||u<at||u>=h)throw new Error("splitScalar (endomorphism): failed for k");return{k1neg:f,k1:d,k2neg:s,k2:u}}function qr(e){if(typeof e!="string")throw new TypeError("Signature format must be a string, got type="+typeof e);if(!["compact","recovered","der"].includes(e))throw new RangeError('Signature format must be "compact", "recovered", or "der"');return e}function Pr(e,t){Ue(e);let a={};for(let n of Object.keys(t)){let r=pe(e,n);a[n]=r===void 0?t[n]:r}return Be(a.lowS,"lowS"),Be(a.prehash,"prehash"),a.format!==void 0&&qr(a.format),a}var at=BigInt(0),Mt=BigInt(1),ms=BigInt(2),ua=BigInt(3),Rd=BigInt(4);function bs(e,t={}){let a=fs("weierstrass",e,t),n=a.Fp,r=a.Fn,c=a.CURVE,{h:o,n:i}=c;Ue(t,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object",randomBytes:"function"});let l=pe(t,"endo"),d=pe(t,"allowInfinityPoint"),u=pe(t,"clearCofactor"),f=pe(t,"isTorsionFree"),s=pe(t,"fromBytes"),h=pe(t,"toBytes"),y=pe(t,"randomBytes")??ta,k;if(l){let m=pe(l,"beta"),g=pe(l,"basises");if(!n.is0(c.a)||typeof m!="bigint"||!Array.isArray(g))throw new Error('invalid endo: expected "beta": bigint and "basises": array');k={beta:m,basises:g.map(v=>[...v])}}let C=ws(n,r);function b(){if(!n.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function O(m,g,v){if(g.is0()){if(!d)throw new RangeError("bad point: ZERO");return Uint8Array.of(0)}let{x:B,y:p}=g.toAffine(),w=n.toBytes(B);if(Be(v,"isCompressed"),v){b();let E=!n.isOdd(p);return tt(ys(E),w)}else return tt(Uint8Array.of(4),w,n.toBytes(p))}function j(m){we(m,void 0,"Point");let{publicKey:g,publicKeyUncompressed:v}=C,B=m.length,p=m[0],w=m.subarray(1);if(d&&B===1&&p===0)return{x:n.ZERO,y:n.ZERO};if(B===g&&(p===2||p===3)){let E=n.fromBytes(w);if(!n.isValid(E))throw new RangeError("bad point: is not on curve, wrong x");let N=A(E),z;try{z=n.sqrt(N)}catch(_){let q=_ instanceof Error?": "+_.message:"";throw new RangeError("bad point: is not on curve, sqrt error"+q)}if(n.is0(z))throw new RangeError("bad point: y=0");b();let P=n.isOdd(z);return(p&1)===1!==P&&(z=n.neg(z)),{x:E,y:z}}else if(B===v&&p===4){let E=n.BYTES,N=n.fromBytes(w.subarray(0,E)),z=n.fromBytes(w.subarray(E,E*2));if(!M(N,z))throw new RangeError("bad point: is not on curve");if(n.is0(z))throw new RangeError("bad point: y=0");return{x:N,y:z}}else throw new RangeError(`bad point: got length ${B}, expected compressed=${g} or uncompressed=${v}`)}let ee=h===void 0?O:h,F=s===void 0?j:s,te=n.mul(c.b,ua),H=n.is0(c.a)?m=>n.ZERO:m=>n.mul(c.a,m),I=n.eql(c.a,n.neg(n.mul(n.ONE,ua))),T=c.b;function A(m){let g=n.sqr(m),v=n.mul(g,m);return n.add(n.add(v,n.mul(m,c.a)),c.b)}function M(m,g){let v=n.sqr(g),B=A(m);return n.eql(v,B)}if(!M(c.Gx,c.Gy))throw new Error("bad curve params: generator point");let U=n.mul(n.pow(c.a,ua),Rd),W=n.mul(n.sqr(c.b),BigInt(27));if(n.is0(n.add(U,W)))throw new Error("bad curve params: a or b");function ne(m,g,v=!1){if(!n.isValid(g)||v&&n.is0(g))throw new RangeError(`bad point coordinate ${m}`);return typeof g=="object"&&g!==null?n.create(g):g}function ae(m){if(!(m instanceof X))throw new Error("Weierstrass Point expected")}function G(m){if(!k||!k.basises)throw new Error("no endo");return Sd(m,k.basises,r.ORDER)}function V(m,g,v,B){if(!r.isValid(B))throw new RangeError("invalid scalar: out of range");if(k){let{k1neg:p,k1:w,k2neg:E,k2:N}=G(B),z=new X(n.mul(v.X,k.beta),v.Y,v.Z);m.push(p?v.negate():v,E?z.negate():z),g.push(w,N)}else m.push(v),g.push(B)}let Q=new WeakSet,L=class L{constructor(g,v,B){R(this,"X");R(this,"Y");R(this,"Z");this.X=ne("x",g),this.Y=ne("y",v,!0),this.Z=ne("z",B),Object.freeze(this)}static CURVE(){return c}static fromAffine(g){let{x:v,y:B}=g||{};if(!g||!n.isValid(v)||!n.isValid(B))throw new Error("invalid affine point");if(g instanceof L)throw new Error("projective point not allowed");return n.is0(v)&&n.is0(B)?L.ZERO:new L(v,B,n.ONE)}static fromBytes(g){let v=L.fromAffine(F(we(g,void 0,"point")));return v.assertValidity(),v}static fromHex(g){return L.fromBytes(ea(g))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(g=6,v=!0){return Be(v,"isLazy"),ie.setWindowSize(this,g),v||this.multiply(ua),this}assertValidity(){let g=this;if(g.is0()){if(d&&n.is0(g.X)&&n.is0(g.Z))return;throw new RangeError("bad point: ZERO")}if(Q.has(g))return;let{X:v,Y:B,Z:p}=g,w=n.sqr(p),E=n.mul(n.sqr(B),p),N=n.mul(n.sqr(v),v),z=n.add(n.add(N,H(n.mul(v,w))),n.mul(c.b,n.mul(w,p)));if(!n.eql(E,z))throw new RangeError("bad point: equation left != right");if(!g.isTorsionFree())throw new RangeError("bad point: not in prime-order subgroup");Q.add(g)}hasEvenY(){let{y:g}=this.toAffine();if(!n.isOdd)throw new Error("Field doesn't support isOdd");return!n.isOdd(g)}equals(g){ae(g);let{X:v,Y:B,Z:p}=this,{X:w,Y:E,Z:N}=g,z=n.eql(n.mul(v,N),n.mul(w,p)),P=n.eql(n.mul(B,N),n.mul(E,p));return z&&P}negate(){return new L(this.X,n.neg(this.Y),this.Z)}double(){let{X:g,Y:v,Z:B}=this;if(I){let _=n.sqr(g),q=n.sqr(v),K=n.sqr(B),J=n.mul(g,v);J=n.addN(J,J);let S=n.mul(g,B);S=n.addN(S,S);let Z=n.mul(T,K);Z=n.subN(Z,S);let $=n.addN(Z,Z);return Z=n.addN($,Z),$=n.subN(q,Z),Z=n.addN(q,Z),Z=n.mul($,Z),$=n.mul($,J),J=n.addN(K,K),K=n.addN(K,J),S=n.mul(T,S),S=n.subN(S,K),S=n.subN(S,_),J=n.addN(S,S),S=n.addN(S,J),J=n.addN(_,_),_=n.addN(J,_),_=n.subN(_,K),_=n.mul(_,S),Z=n.add(Z,_),_=n.mul(v,B),_=n.addN(_,_),S=n.mul(_,S),$=n.sub($,S),S=n.mul(_,q),S=n.add(S,S),S=n.add(S,S),new L($,Z,S)}let p=n.ZERO,w=n.ZERO,E=n.ZERO,N=n.mul(g,g),z=n.mul(v,v),P=n.mul(B,B),D=n.mul(g,v);return D=n.add(D,D),E=n.mul(g,B),E=n.add(E,E),p=H(E),w=n.mul(te,P),w=n.add(p,w),p=n.sub(z,w),w=n.add(z,w),w=n.mul(p,w),p=n.mul(D,p),E=n.mul(te,E),P=H(P),D=n.sub(N,P),D=H(D),D=n.add(D,E),E=n.add(N,N),N=n.add(E,N),N=n.add(N,P),N=n.mul(N,D),w=n.add(w,N),P=n.mul(v,B),P=n.add(P,P),N=n.mul(P,D),p=n.sub(p,N),E=n.mul(P,z),E=n.add(E,E),E=n.add(E,E),new L(p,w,E)}add(g){ae(g);let{X:v,Y:B,Z:p}=this,{X:w,Y:E,Z:N}=g;if(I){let $=n.mul(v,w),re=n.mul(B,E),le=n.mul(p,N),ye=n.addN(v,B),fe=n.addN(w,E);ye=n.mul(ye,fe),fe=n.addN($,re),ye=n.subN(ye,fe),fe=n.addN(B,p);let oe=n.addN(E,N);fe=n.mul(fe,oe),oe=n.addN(re,le),fe=n.subN(fe,oe),oe=n.addN(v,p);let se=n.addN(w,N);oe=n.mul(oe,se),se=n.addN($,le),se=n.subN(oe,se);let be=n.mul(T,le);return oe=n.subN(se,be),be=n.addN(oe,oe),oe=n.addN(oe,be),be=n.subN(re,oe),oe=n.addN(re,oe),se=n.mul(T,se),re=n.addN(le,le),le=n.addN(re,le),se=n.subN(se,le),se=n.subN(se,$),re=n.addN(se,se),se=n.addN(re,se),re=n.addN($,$),$=n.addN(re,$),$=n.subN($,le),re=n.mul(fe,se),le=n.mul($,se),se=n.mul(oe,be),se=n.add(se,le),oe=n.mul(ye,oe),oe=n.sub(oe,re),be=n.mul(fe,be),re=n.mul(ye,$),be=n.add(be,re),new L(oe,se,be)}let z=n.ZERO,P=n.ZERO,D=n.ZERO,_=n.mul(v,w),q=n.mul(B,E),K=n.mul(p,N),J=n.add(v,B),S=n.add(w,E);J=n.mul(J,S),S=n.add(_,q),J=n.sub(J,S),S=n.add(v,p);let Z=n.add(w,N);return S=n.mul(S,Z),Z=n.add(_,K),S=n.sub(S,Z),Z=n.add(B,p),z=n.add(E,N),Z=n.mul(Z,z),z=n.add(q,K),Z=n.sub(Z,z),D=H(S),z=n.mul(te,K),D=n.add(z,D),z=n.sub(q,D),D=n.add(q,D),P=n.mul(z,D),q=n.add(_,_),q=n.add(q,_),K=H(K),S=n.mul(te,S),q=n.add(q,K),K=n.sub(_,K),K=H(K),S=n.add(S,K),_=n.mul(q,S),P=n.add(P,_),_=n.mul(Z,S),z=n.mul(J,z),z=n.sub(z,_),_=n.mul(J,q),D=n.mul(Z,D),D=n.add(D,_),new L(z,P,D)}subtract(g){return ae(g),this.add(g.negate())}is0(){return this.equals(L.ZERO)}multiply(g){if(!r.isValidNot0(g))throw new RangeError("invalid scalar: out of range");let{p:v,f:B}=ie.mulSecret(this,g,o,ce);return ce([v,B])[0]}multiplyUnsafe(g){let v=this,B=g;if(!r.isValid(B))throw new RangeError("invalid scalar: out of range");if(B===at||v.is0())return L.ZERO;if(B===Mt)return v;if(ie.hasWindowSize(this))return ie.mulUnsafe(v,B,ce);let p=[],w=[];return V(p,w,v,B),ca(L,p,w)}mulAddUnsafe(g,v,B){ae(v);let p=[],w=[];return V(p,w,this,g),V(p,w,v,B),ca(L,p,w)}toAffine(g){let v=this,B=g;if(B!=null&&!n.isValid(B))throw new RangeError('"invertedZ" expected valid field element');let{X:p,Y:w,Z:E}=v;if(n.eql(E,n.ONE))return{x:p,y:w};let N=v.is0();B==null&&(B=N?n.ONE:n.inv(E));let z=n.mul(p,B),P=n.mul(w,B),D=n.mul(E,B);if(N)return{x:n.ZERO,y:n.ZERO};if(!n.eql(D,n.ONE))throw new Error("invZ was invalid");return{x:z,y:P}}isTorsionFree(){return o===Mt?!0:f?f(L,this):ie.mulUnsafe(this,i).is0()}clearCofactor(){return o===Mt?this:u?u(L,this):o<r.ORDER?this.multiplyUnsafe(o):ie.mulUnsafe(this,o,ce)}isSmallOrder(){return o===Mt?this.is0():this.clearCofactor().is0()}toBytes(g=!0){return Be(g,"isCompressed"),this.assertValidity(),ee(L,this,g)}toHex(g=!0){return Hr(this.toBytes(g))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}};R(L,"BASE",new L(c.Gx,c.Gy,n.ONE)),R(L,"ZERO",new L(n.ZERO,n.ONE,n.ZERO)),R(L,"Fp",n),R(L,"Fn",r);let X=L,ce=m=>ds(X,m),ie=new sa(X,y);return ie.bits>=6&&X.BASE.precompute(6),Object.freeze(X.prototype),Object.freeze(X),X}function ys(e){return Uint8Array.of(e?2:3)}function ws(e,t){return{secretKey:t.BYTES,publicKey:1+e.BYTES,publicKeyUncompressed:1+2*e.BYTES,publicKeyHasPrefix:!0,signature:2*t.BYTES}}function zd(e,t={}){Zt(e),Ue(t,{},{randomBytes:"function"});let{Fn:a}=e,n=pe(t,"randomBytes")??ta,r=Object.assign(ws(e.Fp,a),{seed:Math.max(oa(a.ORDER),16)});function c(h){try{let y=a.fromBytes(h);return a.isValidNot0(y)}catch{return!1}}function o(h,y){let{publicKey:k,publicKeyUncompressed:C}=r;y!==void 0&&Be(y,"isCompressed");try{let b=h.length;return y===!0&&b!==k||y===!1&&b!==C?!1:!e.fromBytes(h).is0()}catch{return!1}}function i(h){return h=h===void 0?n(r.seed):h,ia(we(h,r.seed,"seed"),a.ORDER)}function l(h,y=!0){return e.BASE.multiply(a.fromBytes(h)).toBytes(y)}function d(h){let{secretKey:y,publicKey:k,publicKeyUncompressed:C}=r,b=a._lengths;if(!Ut(h))return;let O=we(h,void 0,"key").length,j=O===k||O===C,ee=O===y||!!b?.includes(O);if(!(j&&ee))return j}function u(h,y,k=!0){if(d(h)===!0)throw new Error("first arg must be private key");if(d(y)===!1)throw new Error("second arg must be public key");let C=a.fromBytes(h),b=e.fromBytes(y);if(b.is0())throw new Error("invalid public key: point at infinity");return b.multiply(C).toBytes(k)}let f={isValidSecretKey:c,isValidPublicKey:o,randomSecretKey:i},s=ps(i,l);return Object.freeze(f),Object.freeze(r),Object.freeze({getPublicKey:l,getSharedSecret:u,keygen:s,Point:e,utils:f,lengths:r})}function ks(e,t,a={}){Zt(e);let n=t;Gn(n),Ue(a,{},{hmac:"function",lowS:"boolean",randomBytes:"function",bits2int:"function",bits2int_modN:"function"});let r=Object.create(null);for(let L of["hmac","lowS","randomBytes","bits2int","bits2int_modN"]){let m=pe(a,L);m!==void 0&&(r[L]=m)}let c=r.randomBytes===void 0?ta:r.randomBytes,o=r.hmac===void 0?(L,m)=>bn(n,L,m):r.hmac,{Fp:i,Fn:l}=e,{ORDER:d,BITS:u}=l,f=oa(d),s=Dr(c,f),{keygen:h,getPublicKey:y,getSharedSecret:k,utils:C,lengths:b}=zd(e,r),O={prehash:!0,lowS:typeof r.lowS=="boolean"?r.lowS:!0,format:"compact",extraEntropy:!1},j=d*ms+Mt<i.ORDER;function ee(L){let m=d>>Mt;return L>m}function F(L,m){if(!l.isValidNot0(m))throw new Error(`invalid signature ${L}: out of range 1..Point.Fn.ORDER`);return m}function te(){if(!i.isOdd)throw new Error("Field doesn't support isOdd")}function H(L,m,g){return te(),(L===g?0:2)|Number(i.isOdd(m))}function I(){if(j)throw new Error('"recovered" sig type is not supported for cofactor >2 curves')}function T(L,m){qr(m);let g=b.signature,v=m==="compact"?g:m==="recovered"?g+1:void 0;return we(L,v)}class A{constructor(m,g,v){R(this,"r");R(this,"s");R(this,"recovery");if(this.r=F("r",m),this.s=F("s",g),v!=null){if(I(),![0,1,2,3].includes(v))throw new Error("invalid recovery id");this.recovery=v}Object.freeze(this)}static fromBytes(m,g=O.format){T(m,g);let v;if(g==="der"){if(m.length>2*l.BYTES+16)throw new da.Err("invalid signature: DER signature too long");let{r:E,s:N}=da.toSig(we(m),l.BYTES+1);return new A(E,N)}g==="recovered"&&(v=m[0],g="compact",m=m.subarray(1));let B=b.signature/2,p=m.subarray(0,B),w=m.subarray(B,B*2);return new A(l.fromBytes(p),l.fromBytes(w),v)}static fromHex(m,g){return this.fromBytes(ea(m),g)}assertRecovery(){let{recovery:m}=this;if(m==null)throw new Error("invalid recovery id: must be present");return m}addRecoveryBit(m){return new A(this.r,this.s,m)}recoverPublicKey(m){let{r:g,s:v}=this,B=this.assertRecovery(),p=B===2||B===3?g+d:g;if(!i.isValid(p))throw new Error("invalid recovery id: sig.r+curve.n != R.x");let w=i.toBytes(p),E=e.fromBytes(tt(ys((B&1)===0),w)),N=l.inv(p),z=U(we(m,void 0,"msgHash")),P=l.create(-z*N),D=l.create(v*N),_=e.BASE.mulAddUnsafe(P,E,D);if(_.is0())throw new Error("invalid recovery: point at infinify");return _.assertValidity(),_}hasHighS(){return ee(this.s)}toBytes(m=O.format){if(qr(m),m==="der")return ea(da.hexFromSig(this));let{r:g,s:v}=this,B=l.toBytes(g),p=l.toBytes(v);return m==="recovered"?(I(),tt(Uint8Array.of(this.assertRecovery()),B,p)):tt(B,p)}toHex(m){return Hr(this.toBytes(m))}}Object.freeze(A.prototype),Object.freeze(A);let M=r.bits2int===void 0?function(m){if(m.length>8192)throw new Error("input is too large");let g=Ze(m),v=m.length*8-u;return v>0?g>>BigInt(v):g}:r.bits2int,U=r.bits2int_modN===void 0?function(m){return l.create(M(m))}:r.bits2int_modN,W=gn(u);function ne(L){return Nr("num < 2^"+u,L,at,W),l.toBytes(L)}function ae(L,m){return we(L,void 0,"message"),m?we(n(L),void 0,"prehashed message"):L}function G(L,m,g){let{lowS:v,prehash:B,extraEntropy:p,format:w}=Pr(g,O);L=ae(L,B);let E=U(L),N=l.fromBytes(m);if(!l.isValidNot0(N))throw new Error("invalid private key");let z=[ne(N),ne(E)];if(p!==!1){let q=p===!0?c(b.secretKey):p;z.push(we(q,void 0,"extraEntropy"))}let P=tt(...z),D=E;function _(q){let K=M(q);if(!l.isValidNot0(K))return;let J=e.BASE.multiply(K).toAffine(),S=l.create(J.x);if(S===at)return;let Z;if(s!==void 0){let le=Ze(ia(s(f),d)),ye=l.inv(l.mul(le,K)),fe=l.mul(le,D),oe=l.mul(le,N);Z=l.create(ye*l.create(fe+oe*S))}else{let le=as(K,d);Z=l.create(le*l.create(D+S*N))}if(Z===at)return;let $=H(J.x,J.y,S),re=Z;return v&&ee(Z)&&(re=l.neg(Z),$^=1),new A(S,re,j?void 0:$)}return{seed:P,k2sig:_,format:w}}function V(L,m,g={}){let{seed:v,k2sig:B,format:p}=G(L,m,g);return Zi(n.outputLen,l.BYTES,o)(v,B).toBytes(p)}let Q;function X(){if(Q!==void 0)return Q;let L=[],m=[[e.BASE,!0],[e.BASE,!1],[e.ZERO,!0]];for(let[g,v]of m)try{let B=g.toBytes(v).length;L.includes(B)||L.push(B)}catch{}return Q=L}function ce(L,m,g,v={}){let{lowS:B,prehash:p,format:w}=Pr(v,O);g=we(g,void 0,"publicKey");let E=X();if(!E.includes(g.length))throw new RangeError(`"publicKey" expected Uint8Array of length ${E.join(" or ")}, got length=${g.length}`);if(m=ae(m,p),!Ut(L)){let N=L instanceof A?", use sig.toBytes()":"";throw new TypeError("verify expects Uint8Array signature"+N)}T(L,w);try{let N=A.fromBytes(L,w),z=e.fromBytes(g);if(z.is0()||B&&N.hasHighS())return!1;let{r:P,s:D}=N,_=U(m),q=l.inv(D),K=l.create(_*q),J=l.create(P*q),S=e.BASE.mulAddUnsafe(K,z,J);if(S.is0())return!1;let Z=S.toAffine();return!(l.create(Z.x)!==P||w==="recovered"&&N.recovery!==H(Z.x,Z.y,P))}catch{return!1}}function ie(L,m,g={}){let{prehash:v}=Pr(g,O);return m=ae(m,v),A.fromBytes(L,"recovered").recoverPublicKey(m).toBytes()}return Object.freeze({keygen:h,getPublicKey:y,getSharedSecret:k,utils:C,lengths:b,Point:e,sign:V,verify:ce,recoverPublicKey:ie,Signature:A,hash:n})}var Fr={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},jd={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]};var vs=BigInt(2);function Dd(e){let t=Fr.p,a=BigInt(3),n=BigInt(6),r=BigInt(11),c=BigInt(22),o=BigInt(23),i=BigInt(44),l=BigInt(88),d=e*e*e%t,u=d*d*e%t,f=ze(u,a,t)*u%t,s=ze(f,a,t)*u%t,h=ze(s,vs,t)*d%t,y=ze(h,r,t)*h%t,k=ze(y,c,t)*y%t,C=ze(k,i,t)*k%t,b=ze(C,l,t)*C%t,O=ze(b,i,t)*k%t,j=ze(O,a,t)*u%t,ee=ze(j,o,t)*y%t,F=ze(ee,n,t)*d%t,te=ze(F,vs,t);if(!Kr.eql(Kr.sqr(te),e))throw new Error("Cannot find square root");return te}var Kr=Yt(Fr.p,{sqrt:Dd}),_d=bs(Fr,{Fp:Kr,endo:jd}),$t=ks(_d,hn);var Ur=new Int32Array(new ArrayBuffer(64)),xs=new Int32Array(32),Ts=new Int32Array(new ArrayBuffer(20)),Cs=Int32Array.from([1732584193,4023233417,2562383102,271733878,3285377520]);function Pd(e,t,a){e[t]=a,e[t+1]=a>>>8,e[t+2]=a>>>16,e[t+3]=a>>>24}function Vr(e,t){let a=e[0],n=a,r=e[1],c=r,o=e[2],i=o,l=e[3],d=l,u=e[4],f=u,s,h;s=(a+t[0]|0)+(r^(o^l))|0,h=(s<<11|s>>>21)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1352829926|0)+t[5]|0)+(c^(i|~d))|0,h=(s<<8|s>>>24)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=(a+t[1]|0)+(r^(o^l))|0,h=(s<<14|s>>>18)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1352829926|0)+t[14]|0)+(c^(i|~d))|0,h=(s<<9|s>>>23)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=(a+t[2]|0)+(r^(o^l))|0,h=(s<<15|s>>>17)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1352829926|0)+t[7]|0)+(c^(i|~d))|0,h=(s<<9|s>>>23)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=(a+t[3]|0)+(r^(o^l))|0,h=(s<<12|s>>>20)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1352829926|0)+t[0]|0)+(c^(i|~d))|0,h=(s<<11|s>>>21)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=(a+t[4]|0)+(r^(o^l))|0,h=(s<<5|s>>>27)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1352829926|0)+t[9]|0)+(c^(i|~d))|0,h=(s<<13|s>>>19)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=(a+t[5]|0)+(r^(o^l))|0,h=(s<<8|s>>>24)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1352829926|0)+t[2]|0)+(c^(i|~d))|0,h=(s<<15|s>>>17)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=(a+t[6]|0)+(r^(o^l))|0,h=(s<<7|s>>>25)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1352829926|0)+t[11]|0)+(c^(i|~d))|0,h=(s<<15|s>>>17)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=(a+t[7]|0)+(r^(o^l))|0,h=(s<<9|s>>>23)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1352829926|0)+t[4]|0)+(c^(i|~d))|0,h=(s<<5|s>>>27)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=(a+t[8]|0)+(r^(o^l))|0,h=(s<<11|s>>>21)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1352829926|0)+t[13]|0)+(c^(i|~d))|0,h=(s<<7|s>>>25)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=(a+t[9]|0)+(r^(o^l))|0,h=(s<<13|s>>>19)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1352829926|0)+t[6]|0)+(c^(i|~d))|0,h=(s<<7|s>>>25)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=(a+t[10]|0)+(r^(o^l))|0,h=(s<<14|s>>>18)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1352829926|0)+t[15]|0)+(c^(i|~d))|0,h=(s<<8|s>>>24)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=(a+t[11]|0)+(r^(o^l))|0,h=(s<<15|s>>>17)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1352829926|0)+t[8]|0)+(c^(i|~d))|0,h=(s<<11|s>>>21)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=(a+t[12]|0)+(r^(o^l))|0,h=(s<<6|s>>>26)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1352829926|0)+t[1]|0)+(c^(i|~d))|0,h=(s<<14|s>>>18)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=(a+t[13]|0)+(r^(o^l))|0,h=(s<<7|s>>>25)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1352829926|0)+t[10]|0)+(c^(i|~d))|0,h=(s<<14|s>>>18)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=(a+t[14]|0)+(r^(o^l))|0,h=(s<<9|s>>>23)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1352829926|0)+t[3]|0)+(c^(i|~d))|0,h=(s<<12|s>>>20)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=(a+t[15]|0)+(r^(o^l))|0,h=(s<<8|s>>>24)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1352829926|0)+t[12]|0)+(c^(i|~d))|0,h=(s<<6|s>>>26)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1518500249|0)+t[7]|0)+(l^r&(o^l))|0,h=(s<<7|s>>>25)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1548603684|0)+t[6]|0)+(c&d|i&~d)|0,h=(s<<9|s>>>23)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1518500249|0)+t[4]|0)+(l^r&(o^l))|0,h=(s<<6|s>>>26)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1548603684|0)+t[11]|0)+(c&d|i&~d)|0,h=(s<<13|s>>>19)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1518500249|0)+t[13]|0)+(l^r&(o^l))|0,h=(s<<8|s>>>24)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1548603684|0)+t[3]|0)+(c&d|i&~d)|0,h=(s<<15|s>>>17)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1518500249|0)+t[1]|0)+(l^r&(o^l))|0,h=(s<<13|s>>>19)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1548603684|0)+t[7]|0)+(c&d|i&~d)|0,h=(s<<7|s>>>25)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1518500249|0)+t[10]|0)+(l^r&(o^l))|0,h=(s<<11|s>>>21)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1548603684|0)+t[0]|0)+(c&d|i&~d)|0,h=(s<<12|s>>>20)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1518500249|0)+t[6]|0)+(l^r&(o^l))|0,h=(s<<9|s>>>23)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1548603684|0)+t[13]|0)+(c&d|i&~d)|0,h=(s<<8|s>>>24)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1518500249|0)+t[15]|0)+(l^r&(o^l))|0,h=(s<<7|s>>>25)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1548603684|0)+t[5]|0)+(c&d|i&~d)|0,h=(s<<9|s>>>23)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1518500249|0)+t[3]|0)+(l^r&(o^l))|0,h=(s<<15|s>>>17)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1548603684|0)+t[10]|0)+(c&d|i&~d)|0,h=(s<<11|s>>>21)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1518500249|0)+t[12]|0)+(l^r&(o^l))|0,h=(s<<7|s>>>25)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1548603684|0)+t[14]|0)+(c&d|i&~d)|0,h=(s<<7|s>>>25)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1518500249|0)+t[0]|0)+(l^r&(o^l))|0,h=(s<<12|s>>>20)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1548603684|0)+t[15]|0)+(c&d|i&~d)|0,h=(s<<7|s>>>25)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1518500249|0)+t[9]|0)+(l^r&(o^l))|0,h=(s<<15|s>>>17)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1548603684|0)+t[8]|0)+(c&d|i&~d)|0,h=(s<<12|s>>>20)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1518500249|0)+t[5]|0)+(l^r&(o^l))|0,h=(s<<9|s>>>23)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1548603684|0)+t[12]|0)+(c&d|i&~d)|0,h=(s<<7|s>>>25)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1518500249|0)+t[2]|0)+(l^r&(o^l))|0,h=(s<<11|s>>>21)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1548603684|0)+t[4]|0)+(c&d|i&~d)|0,h=(s<<6|s>>>26)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1518500249|0)+t[14]|0)+(l^r&(o^l))|0,h=(s<<7|s>>>25)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1548603684|0)+t[9]|0)+(c&d|i&~d)|0,h=(s<<15|s>>>17)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1518500249|0)+t[11]|0)+(l^r&(o^l))|0,h=(s<<13|s>>>19)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1548603684|0)+t[1]|0)+(c&d|i&~d)|0,h=(s<<13|s>>>19)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1518500249|0)+t[8]|0)+(l^r&(o^l))|0,h=(s<<12|s>>>20)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1548603684|0)+t[2]|0)+(c&d|i&~d)|0,h=(s<<11|s>>>21)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1859775393|0)+t[3]|0)+((r|~o)^l)|0,h=(s<<11|s>>>21)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1836072691|0)+t[15]|0)+((c|~i)^d)|0,h=(s<<9|s>>>23)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1859775393|0)+t[10]|0)+((r|~o)^l)|0,h=(s<<13|s>>>19)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1836072691|0)+t[5]|0)+((c|~i)^d)|0,h=(s<<7|s>>>25)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1859775393|0)+t[14]|0)+((r|~o)^l)|0,h=(s<<6|s>>>26)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1836072691|0)+t[1]|0)+((c|~i)^d)|0,h=(s<<15|s>>>17)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1859775393|0)+t[4]|0)+((r|~o)^l)|0,h=(s<<7|s>>>25)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1836072691|0)+t[3]|0)+((c|~i)^d)|0,h=(s<<11|s>>>21)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1859775393|0)+t[9]|0)+((r|~o)^l)|0,h=(s<<14|s>>>18)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1836072691|0)+t[7]|0)+((c|~i)^d)|0,h=(s<<8|s>>>24)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1859775393|0)+t[15]|0)+((r|~o)^l)|0,h=(s<<9|s>>>23)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1836072691|0)+t[14]|0)+((c|~i)^d)|0,h=(s<<6|s>>>26)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1859775393|0)+t[8]|0)+((r|~o)^l)|0,h=(s<<13|s>>>19)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1836072691|0)+t[6]|0)+((c|~i)^d)|0,h=(s<<6|s>>>26)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1859775393|0)+t[1]|0)+((r|~o)^l)|0,h=(s<<15|s>>>17)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1836072691|0)+t[9]|0)+((c|~i)^d)|0,h=(s<<14|s>>>18)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1859775393|0)+t[2]|0)+((r|~o)^l)|0,h=(s<<14|s>>>18)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1836072691|0)+t[11]|0)+((c|~i)^d)|0,h=(s<<12|s>>>20)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1859775393|0)+t[7]|0)+((r|~o)^l)|0,h=(s<<8|s>>>24)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1836072691|0)+t[8]|0)+((c|~i)^d)|0,h=(s<<13|s>>>19)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1859775393|0)+t[0]|0)+((r|~o)^l)|0,h=(s<<13|s>>>19)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1836072691|0)+t[12]|0)+((c|~i)^d)|0,h=(s<<5|s>>>27)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1859775393|0)+t[6]|0)+((r|~o)^l)|0,h=(s<<6|s>>>26)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1836072691|0)+t[2]|0)+((c|~i)^d)|0,h=(s<<14|s>>>18)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1859775393|0)+t[13]|0)+((r|~o)^l)|0,h=(s<<5|s>>>27)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1836072691|0)+t[10]|0)+((c|~i)^d)|0,h=(s<<13|s>>>19)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1859775393|0)+t[11]|0)+((r|~o)^l)|0,h=(s<<12|s>>>20)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1836072691|0)+t[0]|0)+((c|~i)^d)|0,h=(s<<13|s>>>19)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1859775393|0)+t[5]|0)+((r|~o)^l)|0,h=(s<<7|s>>>25)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1836072691|0)+t[4]|0)+((c|~i)^d)|0,h=(s<<7|s>>>25)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1859775393|0)+t[12]|0)+((r|~o)^l)|0,h=(s<<5|s>>>27)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1836072691|0)+t[13]|0)+((c|~i)^d)|0,h=(s<<5|s>>>27)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1894007588|0)+t[1]|0)+(r&l|o&~l)|0,h=(s<<11|s>>>21)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+2053994217|0)+t[8]|0)+(d^c&(i^d))|0,h=(s<<15|s>>>17)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1894007588|0)+t[9]|0)+(r&l|o&~l)|0,h=(s<<12|s>>>20)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+2053994217|0)+t[6]|0)+(d^c&(i^d))|0,h=(s<<5|s>>>27)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1894007588|0)+t[11]|0)+(r&l|o&~l)|0,h=(s<<14|s>>>18)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+2053994217|0)+t[4]|0)+(d^c&(i^d))|0,h=(s<<8|s>>>24)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1894007588|0)+t[10]|0)+(r&l|o&~l)|0,h=(s<<15|s>>>17)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+2053994217|0)+t[1]|0)+(d^c&(i^d))|0,h=(s<<11|s>>>21)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1894007588|0)+t[0]|0)+(r&l|o&~l)|0,h=(s<<14|s>>>18)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+2053994217|0)+t[3]|0)+(d^c&(i^d))|0,h=(s<<14|s>>>18)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1894007588|0)+t[8]|0)+(r&l|o&~l)|0,h=(s<<15|s>>>17)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+2053994217|0)+t[11]|0)+(d^c&(i^d))|0,h=(s<<14|s>>>18)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1894007588|0)+t[12]|0)+(r&l|o&~l)|0,h=(s<<9|s>>>23)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+2053994217|0)+t[15]|0)+(d^c&(i^d))|0,h=(s<<6|s>>>26)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1894007588|0)+t[4]|0)+(r&l|o&~l)|0,h=(s<<8|s>>>24)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+2053994217|0)+t[0]|0)+(d^c&(i^d))|0,h=(s<<14|s>>>18)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1894007588|0)+t[13]|0)+(r&l|o&~l)|0,h=(s<<9|s>>>23)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+2053994217|0)+t[5]|0)+(d^c&(i^d))|0,h=(s<<6|s>>>26)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1894007588|0)+t[3]|0)+(r&l|o&~l)|0,h=(s<<14|s>>>18)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+2053994217|0)+t[12]|0)+(d^c&(i^d))|0,h=(s<<9|s>>>23)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1894007588|0)+t[7]|0)+(r&l|o&~l)|0,h=(s<<5|s>>>27)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+2053994217|0)+t[2]|0)+(d^c&(i^d))|0,h=(s<<12|s>>>20)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1894007588|0)+t[15]|0)+(r&l|o&~l)|0,h=(s<<6|s>>>26)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+2053994217|0)+t[13]|0)+(d^c&(i^d))|0,h=(s<<9|s>>>23)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1894007588|0)+t[14]|0)+(r&l|o&~l)|0,h=(s<<8|s>>>24)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+2053994217|0)+t[9]|0)+(d^c&(i^d))|0,h=(s<<12|s>>>20)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1894007588|0)+t[5]|0)+(r&l|o&~l)|0,h=(s<<6|s>>>26)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+2053994217|0)+t[7]|0)+(d^c&(i^d))|0,h=(s<<5|s>>>27)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1894007588|0)+t[6]|0)+(r&l|o&~l)|0,h=(s<<5|s>>>27)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+2053994217|0)+t[10]|0)+(d^c&(i^d))|0,h=(s<<15|s>>>17)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1894007588|0)+t[2]|0)+(r&l|o&~l)|0,h=(s<<12|s>>>20)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+2053994217|0)+t[14]|0)+(d^c&(i^d))|0,h=(s<<8|s>>>24)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1454113458|0)+t[4]|0)+(r^(o|~l))|0,h=(s<<9|s>>>23)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=(n+t[12]|0)+(c^(i^d))|0,h=(s<<8|s>>>24)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1454113458|0)+t[0]|0)+(r^(o|~l))|0,h=(s<<15|s>>>17)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=(n+t[15]|0)+(c^(i^d))|0,h=(s<<5|s>>>27)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1454113458|0)+t[5]|0)+(r^(o|~l))|0,h=(s<<5|s>>>27)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=(n+t[10]|0)+(c^(i^d))|0,h=(s<<12|s>>>20)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1454113458|0)+t[9]|0)+(r^(o|~l))|0,h=(s<<11|s>>>21)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=(n+t[4]|0)+(c^(i^d))|0,h=(s<<9|s>>>23)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1454113458|0)+t[7]|0)+(r^(o|~l))|0,h=(s<<6|s>>>26)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=(n+t[1]|0)+(c^(i^d))|0,h=(s<<12|s>>>20)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1454113458|0)+t[12]|0)+(r^(o|~l))|0,h=(s<<8|s>>>24)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=(n+t[5]|0)+(c^(i^d))|0,h=(s<<5|s>>>27)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1454113458|0)+t[2]|0)+(r^(o|~l))|0,h=(s<<13|s>>>19)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=(n+t[8]|0)+(c^(i^d))|0,h=(s<<14|s>>>18)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1454113458|0)+t[10]|0)+(r^(o|~l))|0,h=(s<<12|s>>>20)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=(n+t[7]|0)+(c^(i^d))|0,h=(s<<6|s>>>26)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1454113458|0)+t[14]|0)+(r^(o|~l))|0,h=(s<<5|s>>>27)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=(n+t[6]|0)+(c^(i^d))|0,h=(s<<8|s>>>24)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1454113458|0)+t[1]|0)+(r^(o|~l))|0,h=(s<<12|s>>>20)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=(n+t[2]|0)+(c^(i^d))|0,h=(s<<13|s>>>19)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1454113458|0)+t[3]|0)+(r^(o|~l))|0,h=(s<<13|s>>>19)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=(n+t[13]|0)+(c^(i^d))|0,h=(s<<6|s>>>26)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1454113458|0)+t[8]|0)+(r^(o|~l))|0,h=(s<<14|s>>>18)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=(n+t[14]|0)+(c^(i^d))|0,h=(s<<5|s>>>27)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1454113458|0)+t[11]|0)+(r^(o|~l))|0,h=(s<<11|s>>>21)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=(n+t[0]|0)+(c^(i^d))|0,h=(s<<15|s>>>17)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1454113458|0)+t[6]|0)+(r^(o|~l))|0,h=(s<<8|s>>>24)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=(n+t[3]|0)+(c^(i^d))|0,h=(s<<13|s>>>19)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1454113458|0)+t[15]|0)+(r^(o|~l))|0,h=(s<<5|s>>>27)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=(n+t[9]|0)+(c^(i^d))|0,h=(s<<11|s>>>21)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1454113458|0)+t[13]|0)+(r^(o|~l))|0,h=(s<<6|s>>>26)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=(n+t[11]|0)+(c^(i^d))|0,h=(s<<11|s>>>21)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,h=(e[1]+o|0)+d|0,e[1]=(e[2]+l|0)+f|0,e[2]=(e[3]+u|0)+n|0,e[3]=(e[4]+a|0)+c|0,e[4]=(e[0]+r|0)+i|0,e[0]=h}function qd(e,t,a,n){let r=0;for(;r+4<=t;r+=4)a[r>>>2]=e[r]|e[r+1]<<8|e[r+2]<<16|e[r+3]<<24;let c=0,o=0;for(;r<t;r++,o+=8)c|=e[r]<<o;a[r>>>2]=c|128<<o;let i=t>55;if(a[i?30:14]=t*8,n.set(Cs),Vr(n,a),i){for(let d=0;d<16;d++)a[d]=a[d+16];Vr(n,a)}let l=new Uint8Array(20);for(let d=0;d<5;d++)Pd(l,4*d,n[d]);return l}function Kd(e,t){try{return qd(e,t,xs,Ts)}finally{let a=t>55?32:16;for(let n=0;n<a;n++)xs[n]=0;for(let n=0;n<5;n++)Ts[n]=0}}var Gr=class extends Lt{constructor(){super(64,20,8,!0);R(this,"S",Cs.slice())}get(){return this.S}_cloneInto(a){return(a||(a=new this.constructor)).S.set(this.S),this._cloneIntoMeta(a)}process(a,n){for(let r=0;r<16;r++,n+=4)Ur[r]=a.getInt32(n,!0);Vr(this.S,Ur)}roundClean(){for(let a=0;a<16;a++)Ur[a]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let a=0;a<5;a++)this.S[a]=0}},Fd=un(()=>new Gr);function Ud(e){return dn(e,119,Kd)}var Es=Ud(Fd);var Vd=e=>Object.freeze(e());function Gd(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in e&&e.BYTES_PER_ELEMENT===1}function yn(e){if(!Gd(e))throw new TypeError("Uint8Array expected")}function Os(e){if(typeof e!="function")throw new TypeError("function expected");return!0}function Bs(e,t){if(typeof t!="string")throw new TypeError(`${e}: string expected`);return!0}function Yd(e,t="number"){if(typeof e!="number")throw new TypeError(`${t}: expected number, got ${typeof e}`);if(!Number.isSafeInteger(e))throw new RangeError(`${t}: expected safe integer, got ${e}`)}function Zd(...e){let t=c=>c,a=(c,o)=>i=>c(o(i)),n=e.map(c=>c.encode).reduceRight(a,t),r=e.map(c=>c.decode).reduce(a,t);return{encode:n,decode:r}}function $d(...e){return Zd(...e)}var Hs=(()=>{try{let e=new TextDecoder;return e.decode(Uint8Array.of(65,48,43,127))==="A0+"?e:void 0}catch{return}})(),Yr=8192;function Jd(e){let t=e.length;if(Hs!==void 0&&t>=12)return Hs.decode(e);if(t<=Yr)return String.fromCharCode.apply(null,e);let a="";for(let n=0;n<t;n+=Yr)a+=String.fromCharCode.apply(null,e.subarray(n,n+Yr));return a}function Xd(e,t){let a=e.length;if(a>128)throw new Error("alphabet: max 128 letters");let n=new Uint8Array(a),r=new Int8Array(128).fill(-1);for(let c=0;c<a;c++){let o=e.charCodeAt(c);if(e.codePointAt(c)!==o||o>127)throw new Error("alphabet: single-char ASCII letters only");n[c]=o,r[o]=c}if(t!==void 0)for(let c of Object.keys(t)){let o=c.charCodeAt(0),i=r[t[c].charCodeAt(0)];if(c.length!==1||o>127||i===void 0||i===-1)throw new Error(`alphabet: invalid alias ${c}`);r[o]=i}return{encode:c=>{let o=new Uint8Array(c.length);for(let i=0;i<c.length;i++){let l=c[i],d=n[l];if(d===void 0)throw new Error(`alphabet.encode: invalid digit ${l}`);o[i]=d}return Jd(o)},decode:c=>{Bs("decode",c);let o=c.length,i=new Uint8Array(o);for(let l=0;l<o;l++){let d=c.charCodeAt(l),u=d<128?r[d]:-1;if(u===-1)throw new Error(`Unknown letter "${c[l]}". Allowed: ${e}`);i[l]=u}return i}}}function Qd(e,t){if(Yd(e),e<=0)throw new RangeError(`checksum length must be positive: ${e}`);Os(t);let a=t;return{encode(n){yn(n);let r=a(n).slice(0,e),c=new Uint8Array(n.length+e);return c.set(n),c.set(r,n.length),c},decode(n){yn(n);let r=n.slice(0,-e),c=n.slice(-e),o=a(r).slice(0,e);for(let i=0;i<e;i++)if(o[i]!==c[i])throw new Error("Invalid checksum");return r}}}var Wd=656356768;var As=65536,eu=2048,tu=4096,nu=(e,t)=>({encode:a=>{yn(a);let n=a.length;if(n===0)return new Uint8Array(0);if(n>=As)throw new Error("invalid length");let r=0;for(;r<n-1&&a[r]===0;)r++;let c=Math.ceil(n/2),o=new Uint16Array(c),i=n&1;i&&(o[0]=a[0]);for(let y=i,k=i;y<n;y+=2,k++)o[k]=a[y]<<8|a[y+1];let l=[],d=0;for(;d<c;){let y=0;for(let k=d;k<c;k++){let C=y*65536+o[k],b=Math.floor(C/t);y=C-b*t,o[k]=b,b===0&&k===d&&d++}l.push(y)}let u=l.length-1,f=u*5;for(let y=l[u];f++,!(y<e);y=Math.floor(y/e));let s=new Uint8Array(r+f),h=s.length-1;for(let y=0;y<u;y++){let k=l[y];for(let C=0;C<5;C++)s[h--]=k%e,k=Math.floor(k/e)}for(let y=l[u];h>=r;y=Math.floor(y/e))s[h--]=y%e;return s},decode:a=>{yn(a);let n=a.length;if(n===0)return new Uint8Array(0);if(n>=As)throw new Error("invalid length");let r=0;for(;r<n-1&&a[r]===0;)r++;let c=new Uint16Array(Math.ceil(n*6/16)+1),o=0,i=0,l=n%5||5;for(;i<n;){let s=0,h=1;for(let k=i+l;i<k;i++){let C=a[i];if(C>=e)throw new Error(`invalid integer: ${C}`);s=s*e+C,h*=e}l=5;let y=s;for(let k=0;k<o;k++){let C=c[k]*h+y;y=Math.floor(C/65536),c[k]=C-y*65536}for(;y>0;y=Math.floor(y/65536))c[o++]=y%65536}let d=o===0?1:o*2-(c[o-1]<256?1:0),u=new Uint8Array(r+d),f=u.length-1;for(let s=0;s<o;s++){let h=c[s];u[f--]=h&255,f>=r&&(u[f--]=h>>8)}return u}}),au=(e,t)=>{let a=Xd(t);return{encode(n){if(yn(n),n.length>eu)throw new Error("invalid length");return a.encode(e.encode(n))},decode(n){if(Bs("baseN.decode",n),n.length>tu)throw new Error("invalid length");return e.decode(a.decode(n))}}},ru=nu(58,Wd);var ou=e=>au(ru,e),iu=Vd(()=>ou("123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"));var ha=e=>{Os(e);let t=e;return $d(Qd(4,a=>t(t(a))),iu)};var wn=$t.Point,Jt=wn.Fn,Zr=ha(hn),su=Uint8Array.from("Bitcoin seed".split(""),e=>e.charCodeAt(0)),$r={private:76066276,public:76067358},fa=2147483648,Jr=255,cu=e=>Es(hn(e)),lu=e=>Bt(e).getUint32(0,!1),bt=(e,t="number")=>{if(typeof e!="number")throw new TypeError(`"${t}" expected number, got type=${typeof e}`);if(!Number.isSafeInteger(e)||e<0||e>2**32-1)throw new RangeError(`"${t}" expected integer in range 0..2**32-1, got ${e}`);let a=new Uint8Array(4);return Bt(a).setUint32(0,e,!1),a},Xr=(e,t="versions")=>{if(!(typeof e=="object"&&e!==null))throw new Error("versions must be an object");return bt(e.private,`${t}.private`),bt(e.public,`${t}.public`),e},pa=class e{constructor(t){R(this,"versions");R(this,"depth",0);R(this,"index",0);R(this,"parentFingerprint",0);R(this,"_chainCode",null);R(this,"_privateKey");R(this,"_publicKey");R(this,"_pubHash");if(!t||typeof t!="object")throw new Error("HDKey.constructor must not be called directly");let a=t.depth??0,n=t.index??0,r=t.parentFingerprint??0;if(!Number.isSafeInteger(a)||a<0||a>Jr)throw new RangeError("HDKey: depth must be an integer in range 0..255");if(bt(n,"index"),bt(r,"parentFingerprint"),a===0&&(n!==0||r!==0))throw new Error("HDKey: zero depth with non-zero index/parent fingerprint");if(this.versions=t.versions?Xr(t.versions):$r,this.depth=a,t.chainCode&&Ce(t.chainCode,32),this._chainCode=t.chainCode?Uint8Array.from(t.chainCode):null,this.index=n,this.parentFingerprint=r,t.publicKey&&t.privateKey)throw new Error("HDKey: publicKey and privateKey at same time.");if(t.privateKey){if(!$t.utils.isValidSecretKey(t.privateKey))throw new Error("Invalid private key");this._privateKey=Uint8Array.from(t.privateKey),this._publicKey=$t.getPublicKey(this._privateKey,!0)}else if(t.publicKey)this._publicKey=wn.fromBytes(t.publicKey).toBytes(!0);else throw new Error("HDKey: no public or private key provided");this._pubHash=cu(this._publicKey)}get fingerprint(){if(!this._pubHash)throw new Error("No publicKey set!");return lu(this._pubHash)}get identifier(){return this._pubHash?Uint8Array.from(this._pubHash):void 0}get pubKeyHash(){return this._pubHash?Uint8Array.from(this._pubHash):void 0}get privateKey(){return this._privateKey?Uint8Array.from(this._privateKey):null}get publicKey(){return this._publicKey?Uint8Array.from(this._publicKey):null}get chainCode(){return this._chainCode?Uint8Array.from(this._chainCode):null}get privateExtendedKey(){let t=this._privateKey;if(!t)throw new Error("No private key");return Zr.encode(this.serialize(this.versions.private,Nt(Uint8Array.of(0),t)))}get publicExtendedKey(){if(!this._publicKey)throw new Error("No public key");return Zr.encode(this.serialize(this.versions.public,this._publicKey))}static fromMasterSeed(t,a=$r){if(Ce(t),a=Xr(a),8*t.length<128||8*t.length>512)throw new RangeError("HDKey: seed length must be between 128 and 512 bits; 256 bits is advised, got "+t.length);let n=bn(Er,su,t),r=n.slice(0,32),c=n.slice(32);return new e({versions:a,chainCode:c,privateKey:r})}static fromExtendedKey(t,a=$r){a=Xr(a);let n=Zr.decode(t);if(n.length!==78)throw new Error(`HDKey: invalid extended key length: expected 78 bytes, got ${n.length}`);let r=Bt(n),c=r.getUint32(0,!1),o={versions:a,depth:n[4],parentFingerprint:r.getUint32(5,!1),index:r.getUint32(9,!1),chainCode:n.slice(13,45)},i=n.slice(45),l=i[0]===0;if(c!==a[l?"private":"public"])throw new Error("Version mismatch");return l?new e({...o,privateKey:i.slice(1)}):new e({...o,publicKey:i})}static fromJSON(t){return e.fromExtendedKey("xpriv"in t?t.xpriv:t.xpub)}derive(t){if(!/^[mM]'?/.test(t))throw new Error('Path must start with "m" or "M"');if(/^[mM]'?$/.test(t))return this;let a=t.replace(/^[mM]'?\//,"").split("/");if(a.length>Jr-this.depth)throw new Error("HDKey: path exceeds the serializable depth 255");let n=this;for(let r of a){let c=/^(\d+)('?)$/.exec(r),o=c&&c[1];if(!c||c.length!==3||typeof o!="string")throw new Error("invalid child index: "+r);let i=+o;if(!Number.isSafeInteger(i)||i>=fa)throw new Error("Invalid index");c[2]==="'"&&(i+=fa),n=n.deriveChild(i)}return n}deriveChild(t){return this._deriveChild(t)}_deriveChild(t,a){if(!this._publicKey||!this._chainCode)throw new Error("No publicKey or chainCode set");let n=bt(t,"index");if(t>=fa){let u=this._privateKey;if(!u)throw new Error("Could not derive hardened child key");n=Nt(Uint8Array.of(0),u,n)}else n=Nt(this._publicKey,n);let r=a||bn(Er,this._chainCode,n);Ce(r,64);let c=r.slice(0,32),o=r.slice(32),i={versions:this.versions,chainCode:o,depth:this.depth+1,parentFingerprint:this.fingerprint,index:t};if(i.depth>Jr)throw new Error("HDKey: depth exceeds the serializable value 255");let l=()=>{let u=this._privateKey?4294967295:fa-1;if(t>=u)throw new Error(`HDKey: cannot retry child derivation at index ${t}`);return this.deriveChild(t+1)},d=Jt.fromBytes(c,!0);if(!Jt.isValid(d))return l();if(this._privateKey){let u=Jt.create(Jt.fromBytes(this._privateKey)+d);if(!Jt.isValidNot0(u))return l();i.privateKey=Jt.toBytes(u)}else{let u=wn.fromBytes(this._publicKey),f=d===0n?u:u.add(wn.BASE.multiply(d));if(f.equals(wn.ZERO))return l();i.publicKey=f.toBytes(!0)}return new e(i)}sign(t){if(!this._privateKey)throw new Error("No privateKey set!");return Ce(t,32),$t.sign(t,this._privateKey,{prehash:!1})}verify(t,a){if(Ce(t,32),Ce(a,64),!this._publicKey)throw new Error("No publicKey set!");return $t.verify(a,t,this._publicKey,{prehash:!1})}wipePrivateData(){return this._privateKey&&(this._privateKey.fill(0),this._privateKey=void 0),this}toJSON(){return this.toPrivateJSON()}toPrivateJSON(){return{xpriv:this.privateExtendedKey,xpub:this.publicExtendedKey}}serialize(t,a){if(!this._chainCode)throw new Error("No chainCode set");return Ce(a,33),Nt(bt(t,"version"),new Uint8Array([this.depth]),bt(this.parentFingerprint,"parentFingerprint"),bt(this.index,"index"),this._chainCode,a)}};var du=e=>e/2**32|0,uu=e=>e>>>0;function Ns(e,t,a,n){let r=du(a),c=uu(a);e.setUint32(t,n?c:r,n),e.setUint32(t+4,n?r:c,n)}function ga(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in e&&e.BYTES_PER_ELEMENT===1}var kn=e=>e?`"${e}" `:"";function Ne(e,t=""){if(typeof e!="number")throw new TypeError(kn(t)+"expected number, got "+typeof e);if(!Number.isSafeInteger(e)||e<0)throw new RangeError(kn(t)+"expected integer >= 0, got "+e);return e}function ma(e,t="outputLen"){if(Ne(e,t),e>=2**29)throw new RangeError(kn(t)+"expected fewer than 2^29 bytes");return e}function Is(e,t=""){if(typeof e!="boolean")throw new TypeError(kn(t)+"expected boolean, got type="+typeof e);return e}function $e(e,t,a=""){if(ga(e)&&(t===void 0||e.length===t))return e;t!==void 0&&Ne(t,"length");let n=ga(e),r=t!==void 0?` of length ${t}`:"",c=n?`length=${e.length}`:`type=${typeof e}`,o=kn(a)+"expected Uint8Array"+r+", got "+c;throw n?new RangeError(o):new TypeError(o)}function ba(e){if(typeof e!="function"||typeof e.create!="function")throw new TypeError("expected hash wrapped by utils.createHasher");if(Object.prototype.hasOwnProperty.call(e,"tupleMode")&&e.tupleMode)throw new TypeError("expected a byte-stream hash");if(Ne(e.outputLen),Ne(e.blockLen),e.outputLen<1||e.blockLen<1)throw new Error("hash blockLen / outputLen must be >= 1")}function St(e,t=!0){if(t!==!0&&t!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof t);if(e.destroyed)throw new Error("hash was destroyed");if(t&&e.finished)throw new Error("digest() was already called")}function ya(e,t){$e(e,void 0,"output");let a=t.outputLen;if(!(e.length>=a))throw new RangeError('"output" expected length >= '+a)}function vn(...e){for(let t=0;t<e.length;t++)e[t].fill(0)}function Qr(e){return new DataView(e.buffer,e.byteOffset,e.byteLength)}var Ms=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",hu=Array.from({length:256},(e,t)=>t.toString(16).padStart(2,"0"));function wa(e){if($e(e),Ms)return e.toHex();let t=[],a="";for(let n of e)t.push(hu[n]),t.length===4096&&(a+=t.join(""),t.length=0);return a+t.join("")}function Ls(e){return e>=48&&e<=57?e-48:e>=65&&e<=70?e-55:e>=97&&e<=102?e-87:void 0}function Wr(e){if(typeof e!="string")throw new TypeError("hex string expected, got "+typeof e);if(Ms)try{return Uint8Array.fromHex(e)}catch(r){throw r instanceof SyntaxError?new RangeError(r.message):r}let t=e.length,a=t/2;if(t%2)throw new RangeError("hex string expected, got unpadded hex of length "+t);let n=new Uint8Array(a);for(let r=0,c=0;r<a;r++,c+=2){let o=Ls(e.charCodeAt(c)),i=Ls(e.charCodeAt(c+1));if(o===void 0||i===void 0){let l=e[c]+e[c+1];throw new RangeError('hex string expected, got non-hex character "'+l+'" at index '+c)}n[r]=o*16+i}return n}function Ss(...e){let t=0;for(let n=0;n<e.length;n++){let r=e[n];$e(r),t+=r.length}let a=new Uint8Array(t);for(let n=0,r=0;n<e.length;n++){let c=e[n];a.set(c,r),r+=c.length}return a}function Rs(e,t){try{return ma(e.outputLen),e.update(t).digest()}catch(a){throw e.destroy(),a}}function zs(e){let t;try{return t=new Uint8Array(ma(e.outputLen)),e.digestInto(t),t}catch(a){throw t&&vn(t),e.destroy(),a}}function ka(e,t,a,n=!1){let r=Uint8Array.prototype,c=Object.getPrototypeOf,o=ArrayBuffer.isView,i=Object.prototype.hasOwnProperty,l=Object.getOwnPropertyDescriptor(c(r),Symbol.toStringTag).get;return Object.freeze(Object.assign((u,f)=>n&&f!==void 0||!o(u)||c(u)!==r||l.call(u)!=="Uint8Array"||i.call(u,"length")||i.call(u,"buffer")||i.call(u,"byteOffset")||i.call(u,"byteLength")||u.length>t?e(u,f):a(u,u.length),e))}function fu(e,t,a){let n=t(void 0);return e.outputLen=n.outputLen,e.blockLen=n.blockLen,e.canXOF=n.canXOF,e.create=r=>t(r),a&&Object.assign(e,a),Object.freeze(e)}function va(e,t){return fu((n,r)=>{let c=e(r);try{return c.update(n).digest()}catch(o){throw c.destroy(),o}},e,t)}function js(e=32){Ne(e,"bytesLength");let t=typeof globalThis=="object"?globalThis.crypto:null;if(typeof t?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");if(e>65536)throw new RangeError(`"bytesLength" expected <= 65536, got ${e}`);return t.getRandomValues(new Uint8Array(e))}var Ds=e=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,e])});var Xt=class{constructor(t,a,n,r){R(this,"blockLen");R(this,"outputLen");R(this,"canXOF",!1);R(this,"padOffset");R(this,"isLE");R(this,"buffer");R(this,"view");R(this,"finished",!1);R(this,"length",0);R(this,"pos",0);R(this,"destroyed",!1);Ne(t,"blockLen"),Ne(a,"outputLen"),Ne(n,"padOffset"),Is(r,"isLE"),this.blockLen=t,this.outputLen=a,this.padOffset=n,this.isLE=r,this.buffer=new Uint8Array(t),this.view=Qr(this.buffer)}update(t){St(this),$e(t);let{view:a,buffer:n,blockLen:r}=this,c=t.length,o=!1;for(let i=0;i<c;){let l=Math.min(r-this.pos,c-i);if(l===r){if(c-i<2*r&&t.byteLength-i>=r){n.set(c===r?t:t.subarray(i,i+r)),this.process(a,0),n.fill(0),i+=r,o=!0;continue}let d=Qr(t);for(;r<=c-i;i+=r)this.process(d,i);o=!0;continue}n.set(i===0&&l===c?t:t.subarray(i,i+l),this.pos),this.pos+=l,i+=l,this.pos===r&&(this.process(a,0),this.pos=0,o=!0)}return this.length+=t.length,o&&this.roundClean(),this}digestInto(t){St(this),ya(t,this),this.finished=!0;let{buffer:a,view:n,blockLen:r,isLE:c}=this,{pos:o}=this;a[o++]=128,a.fill(0,o),this.padOffset>r-o&&(this.process(n,0),a.fill(0)),Ns(n,r-8,this.length*8,c),this.process(n,0),this.roundClean();let i=this.outputLen,l=i/4,d=this.get();if(i%4||l>d.length)throw new Error("invalid outputLen");for(let u=0,f=0;u<l;u++,f+=4){let s=d[u];c?(t[f]=s,t[f+1]=s>>>8,t[f+2]=s>>>16,t[f+3]=s>>>24):(t[f]=s>>>24,t[f+1]=s>>>16,t[f+2]=s>>>8,t[f+3]=s)}}digest(){let{buffer:t,outputLen:a}=this;this.digestInto(t);let n=t.slice(0,a);return this.destroy(),n}_cloneIntoMeta(t){let{buffer:a,length:n,finished:r,destroyed:c,pos:o}=this;return t.destroyed=c,t.finished=r,t.length=n,t.pos=o,o&&t.buffer.set(a),t}clone(){return this._cloneInto()}};function eo(e,t,a){let n=0;for(let r=2,c=0;c<e.length;r++){let o=2;for(;r%o;)o++;if(o===r){let i=t(r)%1*4294967296|0;e[c++]=i,n=(n<<5)-n+i|0}}if(n!==a)throw new Error("invalid SHA2 constants");return e}var to=eo(new Uint32Array(8),Math.sqrt,-1516613119);var _s=eo(new Int32Array(64),Math.cbrt,-366505483),xa=new Int32Array(new ArrayBuffer(64)),no=!1;function pu(e,t,a){e[t]=a>>>24,e[t+1]=a>>>16,e[t+2]=a>>>8,e[t+3]=a}var gu=new Int32Array(8);function Ps(e,t){let a=e[0],n=e[1],r=e[2],c=e[3],o=e[4],i=e[5],l=e[6],d=e[7],u=0,f=0;for(let s=0;s<64;s+=2){let h=s&15,y=t[h];if(s>=16){let b=t[h+1&15],O=t[h+14&15];y=(y+((b>>>7|b<<25)^(b>>>18|b<<14)^b>>>3)|0)+(t[h+9&15]+((O>>>17|O<<15)^(O>>>19|O<<13)^O>>>10)|0)|0,t[h]=y}u=((d+_s[s]|0)+y|0)+(l^o&(i^l))|0,u=u+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))|0,f=((a>>>2|a<<30)^(a>>>13|a<<19)^(a>>>22|a<<10))+(a&n^r&(a^n))|0,d=l,l=i,i=o,o=c+u|0,c=r,r=n,n=a,a=u+f|0;let k=s+1&15,C=t[k];if(s>=16){let b=t[k+1&15],O=t[k+14&15];C=(C+((b>>>7|b<<25)^(b>>>18|b<<14)^b>>>3)|0)+(t[k+9&15]+((O>>>17|O<<15)^(O>>>19|O<<13)^O>>>10)|0)|0,t[k]=C}u=((d+_s[s+1]|0)+C|0)+(l^o&(i^l))|0,u=u+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))|0,f=((a>>>2|a<<30)^(a>>>13|a<<19)^(a>>>22|a<<10))+(a&n^r&(a^n))|0,d=l,l=i,i=o,o=c+u|0,c=r,r=n,n=a,a=u+f|0}e[0]=a+e[0]|0,e[1]=n+e[1]|0,e[2]=r+e[2]|0,e[3]=c+e[3]|0,e[4]=o+e[4]|0,e[5]=i+e[5]|0,e[6]=l+e[6]|0,e[7]=d+e[7]|0}function mu(e,t,a,n,r,c){c.set(a);for(let i=0;;i+=64){let l=Math.min(64,Math.max(0,t-i)),d=0;for(;d+4<=l;d+=4){let h=i+d;r[d>>>2]=e[h]<<24|e[h+1]<<16|e[h+2]<<8|e[h+3]}for(let h=d>>>2;h<16;h++)r[h]=0;let u=0,f=24;for(;d<l;d++,f-=8)u|=e[i+d]<<f;t>=i&&l<64&&(r[d>>>2]=u|128<<f);let s=t-i<56;if(s&&(r[15]=t*8),Ps(c,r),s)break}let o=new Uint8Array(n);for(let i=0;i<n;i+=4)pu(o,i,c[i>>>2]);return o}function bu(e,t,a,n){let r=!no,c=r?xa:new Int32Array(16),o=r?gu:new Int32Array(8);r&&(no=!0);try{return mu(e,t,a,n,c,o)}finally{for(let i=0;i<16;i++)c[i]=0;for(let i=0;i<8;i++)o[i]=0;r&&(no=!1)}}function yu(e,t){let a=e.outputLen;return ka(e,119,(n,r)=>bu(n,r,t,a))}var ao=class extends Xt{constructor(a,n){super(64,a,8,!1);R(this,"S");let r=new Int32Array(8);r.set(n),this.S=r}get(){return this.S}_cloneInto(a){return(a||(a=new this.constructor)).S.set(this.S),this._cloneIntoMeta(a)}process(a,n){for(let r=0;r<16;r++,n+=4)xa[r]=a.getInt32(n,!1);Ps(this.S,xa)}roundClean(){for(let a=0;a<16;a++)xa[a]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let a=0;a<8;a++)this.S[a]=0}},ro=class extends ao{constructor(){super(32,to)}};var je=yu(va(()=>new ro,Ds(1)),to);function Ca(e,t,a=()=>{}){if(!Array.isArray(e))throw new TypeError(`"${t}" expected array, got type=${typeof e}`);for(let n=0;n<e.length;n++)a(e[n],`${t}[${n}]`);return e}var ve=(e,t,a)=>$e(e,t,a),kt=Ne;function Fs(e,t=""){if(typeof e!="string"){let a=t&&`"${t}" `;throw new TypeError(a+"expected string, got type="+typeof e)}return e}function yt(e,t="object"){if(e===null||typeof e!="object"||Array.isArray(e)||ArrayBuffer.isView(e)||Object.prototype.toString.call(e)!=="[object Object]")throw new TypeError(t==="object"?"expected valid options object":`"${t}" expected object, got type=${typeof e}`);return e}var qs=(e,t)=>Object.prototype.hasOwnProperty.call(e,t);function ge(e,t){let a=e;if(qs(a,t))return e[t];if(t in a){for(let n=Object.getPrototypeOf(a);n!==null;n=Object.getPrototypeOf(n))if(qs(n,t)){if(n===Object.prototype)return;throw new TypeError(`param "${String(t)}" is invalid: expected own property`)}}}function Rt(e,t){if(typeof e!="function")throw new TypeError(`"${t}" is invalid: expected function, got ${typeof e}`);return e}var oo=wa,rt=(...e)=>Ss(...e),Ea=e=>Wr(e),Qt=ga,Ha=e=>js(e),Ta=BigInt(0),Ks=BigInt(1),wu=e=>e?`"${e}" `:"";function Le(e,t=""){if(typeof e!="boolean")throw new TypeError(wu(t)+"expected boolean, got type="+typeof e);return e}function Aa(e){if(typeof e=="bigint"){if(!wt(e))throw new RangeError("positive bigint expected, got "+e)}else kt(e);return e}function xn(e,t=""){if(typeof e!="number"){let a=t&&`"${t}" `;throw new TypeError(a+"expected number, got type="+typeof e)}if(!Number.isSafeInteger(e)){let a=t&&`"${t}" `;throw new RangeError(a+"expected safe integer, got "+e)}}function Tn(e){let t=Aa(e).toString(16);return t.length&1?"0"+t:t}function Us(e){if(typeof e!="string")throw new TypeError("hex string expected, got "+typeof e);return e===""?Ta:BigInt("0x"+e)}function Je(e){return Us(wa(e))}function io(e){return Us(wa(ku($e(e)).reverse()))}function Oa(e,t){if(Ne(t),t===0)throw new Error("zero output length is invalid");e=Aa(e);let a=t*2,n=e.toString(16);if(n.length>a)throw new RangeError("number is too large");return Wr(n.padStart(a,"0"))}function so(e,t){return Oa(e,t).reverse()}function ku(e){return Uint8Array.from(ve(e))}function wt(e){return typeof e=="bigint"&&Ta<=e}function co(e,t,a){return wt(e)&&wt(t)&&wt(a)&&t<=e&&e<a}function lo(e,t,a,n){if(!co(t,a,n))throw new RangeError("expected valid "+e+": "+a+" <= n < "+n+", got "+t)}function Wt(e){if(e<Ta)throw new Error("expected non-negative bigint, got "+e);return e===Ta?0:e.toString(2).length}var Cn=e=>(kt(e,"n"),(Ks<<BigInt(e))-Ks);function Vs(e,t,a){if(Ne(e,"hashLen"),Ne(t,"qByteLen"),typeof a!="function")throw new TypeError("hmacFn must be a function");let n=C=>new Uint8Array(C),r=Uint8Array.of(),c=Uint8Array.of(0),o=Uint8Array.of(1),i=1e3,l=n(e),d=n(e),u=0,f=()=>{l.fill(1),d.fill(0),u=0},s=(...C)=>a(d,rt(l,...C)),h=(C=r)=>{d=s(c,C),l=s(),C.length!==0&&(d=s(o,C),l=s())},y=()=>{if(u++>=i)throw new Error("drbg: tried max amount of iterations");let C=0,b=[];for(;C<t;){l=s();let O=l.slice();b.push(O),C+=l.length}return rt(...b)};return(C,b)=>{f(),h(C);let O;for(;(O=b(y()))===void 0;)h();return f(),O}}function Ve(e,t={},a={},n="object"){yt(e,n),yt(t,"fields"),yt(a,"optFields");function r(o,i,l){let d=n==="object"?`param "${String(o)}"`:`"${n}.${String(o)}"`,u;if(!l&&i==="function")u=e[o];else try{u=ge(e,o)}catch{throw new TypeError(`${d} is invalid: expected own property`)}if(l&&u===void 0)return;let f=typeof u;if(f!==i||u===null)throw new TypeError(`${d} is invalid: expected ${i}, got ${f}`)}let c=(o,i)=>Object.entries(o).forEach(([l,d])=>r(l,d,i));c(t,!1),c(a,!0)}var xe=BigInt(0),he=BigInt(1),vt=BigInt(2),$s=BigInt(3),uo=BigInt(4),Js=BigInt(5),vu=BigInt(7),Xs=BigInt(8),xu=BigInt(9),Tu=BigInt(15),Qs=BigInt(16),Cu=BigInt("0x10000000000000000");function De(e,t){if(t<=xe)throw new Error("mod: expected positive modulus, got "+t);let a=e%t;return a>=xe?a:t+a}function Ws(e,t,a){if(a<=he)throw new Error("pow: expected modulus > 1, got "+a);if(typeof t!="bigint")throw new TypeError("invalid exponent: expected bigint, got "+typeof t);if(t<xe)throw new Error("invalid exponent, negatives unsupported");if(t===xe)return he;if(t===he)return e;let n=e%a;if(n<xe&&(n+=a),t<Cu){let i=he;for(;t>xe;)t&he&&(i=i*n%a),n=n*n%a,t>>=he;return i}let r=[];for(;t>xe;)r.push(Number(t&Tu)),t>>=uo;let c=new Array(16);c[0]=he,c[1]=n;for(let i=2;i<16;i++)c[i]=c[i-1]*n%a;let o=c[r[r.length-1]];for(let i=r.length-2;i>=0;i--){o=o*o%a,o=o*o%a,o=o*o%a,o=o*o%a;let l=r[i];l!==0&&(o=o*c[l]%a)}return o}function _e(e,t,a){if(a<=he)throw new Error("pow2: expected modulus > 1, got "+a);if(t<xe)throw new Error("pow2: expected non-negative exponent, got "+t);let n=e;for(;t-- >xe;)n*=n,n%=a;return n}function Gs(e,t){if(e===xe)throw new Error("invert: expected non-zero number");if(t<=he)throw new Error("invert: expected modulus > 1, got "+t);let a=De(e,t),n=t,r=xe,c=he;for(;a!==xe;){let i=n/a,l=n-a*i,d=r-c*i;n=a,a=l,r=c,c=d}if(n!==he)throw new Error("invert: does not exist");return De(r,t)}function ec(e,t){if(t<=he)throw new Error("invertCt: expected prime modulus > 1, got "+t);let a=De(e,t);if(a===xe)throw new Error("invertCt: expected non-zero number");let n=Ws(a,t-vt,t);if(De(a*n,t)!==he)throw new Error("invertCt: does not exist");return n}function ho(e,t,a){let n=e;if(!n.eql(n.sqr(t),a))throw new Error("Cannot find square root")}function fo(e,t){if((e&he)===xe)throw new Error(t+": expected odd modulus, got "+e)}function tc(e,t){let a=e,n=(a.ORDER+he)/uo,r=a.pow(t,n);return ho(a,r,t),r}function Eu(e,t){let a=e,n=(a.ORDER-Js)/Xs,r=a.mul(t,vt),c=a.pow(r,n),o=a.mul(t,c),i=a.mul(a.mul(o,vt),c),l=a.mul(o,a.sub(i,a.ONE));return ho(a,l,t),l}function Hu(e){let t=tn(e),a=nc(e),n=a(t,t.neg(t.ONE)),r=a(t,n),c=a(t,t.neg(n)),o=(e+vu)/Qs;return((i,l)=>{let d=i,u=d.pow(l,o),f=d.mul(u,n),s=d.mul(u,r),h=d.mul(u,c),y=d.eql(d.sqr(f),l),k=d.eql(d.sqr(s),l);u=d.cmov(u,f,y),f=d.cmov(h,s,k);let C=d.eql(d.sqr(f),l),b=d.cmov(u,f,C);return ho(d,b,l),b})}function nc(e){if(e<$s)throw new Error("sqrt is not defined for small field");fo(e,"tonelliShanks");let t=e-he,a=0;for(;t%vt===xe;)t/=vt,a++;let n=vt,r=tn(e);for(;Ys(r,n)===1;)if(n++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(a===1)return tc;let c=r.pow(n,t),o=(t+he)/vt;return function(l,d){let u=l;if(u.is0(d))return d;if(Ys(u,d)!==1)throw new Error("Cannot find square root");let f=a,s=u.mul(u.ONE,c),h=u.pow(d,t),y=u.pow(d,o);for(;!u.eql(h,u.ONE);){if(u.is0(h))throw new Error("Cannot find square root: probably non-prime P");let k=1,C=u.sqr(h);for(;!u.eql(C,u.ONE);)if(k++,C=u.sqr(C),k===f)throw new Error("Cannot find square root");let b=he<<BigInt(f-k-1),O=u.pow(s,b);f=k,s=u.sqr(O),h=u.mul(h,s),y=u.mul(y,O)}return y}}function Au(e){return fo(e,"Fp.sqrt"),e%uo===$s?tc:e%Xs===Js?Eu:e%Qs===xu?Hu(e):nc(e)}var Ou=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function en(e){if(yt(e,"field"),typeof e.ORDER!="bigint")throw new TypeError('param "ORDER" is invalid: expected bigint, got '+typeof e.ORDER);xn(e.BYTES,"BYTES"),xn(e.BITS,"BITS");for(let t of Ou)Rt(e[t],"field."+t);if(e.BYTES<1||e.BITS<1)throw new Error("invalid field: expected BYTES/BITS > 0");if(e.ORDER<=he)throw new Error("invalid field: expected ORDER > 1, got "+e.ORDER);return e}function po(e,t,a=!1){en(e),Ca(t,"nums"),Le(a,"passZero");let n=e,r=new Array(t.length).fill(a?n.ZERO:void 0),c=t.reduce((i,l,d)=>n.is0(l)?i:(r[d]=i,n.mul(i,l)),n.ONE),o=n.inv(c);return t.reduceRight((i,l,d)=>n.is0(l)?i:(r[d]=n.mul(i,r[d]),n.mul(i,l)),o),r}function Ys(e,t){en(e);let a=e;fo(a.ORDER,"FpLegendre");let n=(a.ORDER-he)/vt,r=a.pow(t,n),c=a.eql(r,a.ONE),o=a.eql(r,a.ZERO),i=a.eql(r,a.neg(a.ONE));if(!c&&!o&&!i)throw new Error("invalid Legendre symbol result");return c?1:o?0:-1}function Bu(e,t){if(t!==void 0&&kt(t),e<=xe)throw new Error("invalid n length: expected positive n, got "+e);if(t!==void 0&&t<1)throw new Error("invalid n length: expected positive bit length, got "+t);let a=Wt(e);if(t!==void 0&&t<a)throw new Error(`invalid n length: expected nBitLength (${t}) >= bitLen(n) (${a})`);let n=t!==void 0?t:a,r=Math.ceil(n/8);return{nBitLength:n,nByteLength:r}}var Zs=new WeakMap,Ba=class{constructor(t,a={}){R(this,"ORDER");R(this,"BITS");R(this,"BYTES");R(this,"isLE");R(this,"ZERO",xe);R(this,"ONE",he);R(this,"_lengths");R(this,"_mod");if(t<=he)throw new Error("invalid field: expected ORDER > 1, got "+t);let n;this.isLE=!1,Ve(a,{},{BITS:"number",sqrt:"function",isLE:"boolean",allowedLengths:"object",modFromBytes:"boolean"});let r=ge(a,"BITS"),c=ge(a,"sqrt"),o=ge(a,"isLE"),i=ge(a,"allowedLengths"),l=ge(a,"modFromBytes");typeof r=="number"&&(n=r),typeof c=="function"&&Object.defineProperty(this,"sqrt",{value:c,enumerable:!0}),typeof o=="boolean"&&(this.isLE=o),i&&(this._lengths=Object.freeze(i.slice())),typeof l=="boolean"&&(this._mod=l);let{nBitLength:d,nByteLength:u}=Bu(t,n);if(u>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=t,this.BITS=d,this.BYTES=u,Object.freeze(this)}create(t){return De(t,this.ORDER)}isValid(t){if(typeof t!="bigint")throw new TypeError("invalid field element: expected bigint, got "+typeof t);return xe<=t&&t<this.ORDER}is0(t){return t===xe}isValidNot0(t){return!this.is0(t)&&this.isValid(t)}isOdd(t){return(t&he)===he}neg(t){return De(-t,this.ORDER)}eql(t,a){return t===a}sqr(t){return De(t*t,this.ORDER)}add(t,a){return De(t+a,this.ORDER)}sub(t,a){return De(t-a,this.ORDER)}mul(t,a){return De(t*a,this.ORDER)}pow(t,a){return Ws(t,a,this.ORDER)}div(t,a){return De(t*Gs(a,this.ORDER),this.ORDER)}sqrN(t){return t*t}addN(t,a){return t+a}subN(t,a){return t-a}mulN(t,a){return t*a}inv(t){return Gs(t,this.ORDER)}sqrt(t){let a=Zs.get(this);return a||Zs.set(this,a=Au(this.ORDER)),a(this,t)}toBytes(t){return this.isLE?so(t,this.BYTES):Oa(t,this.BYTES)}fromBytes(t,a=!1){ve(t),Le(a,"skipValidation");let{_lengths:n,BYTES:r,isLE:c,ORDER:o,_mod:i}=this;if(n){if(t.length<1||!n.includes(t.length)||t.length>r)throw new Error("Field.fromBytes: expected "+n+" bytes, got "+t.length);let d=new Uint8Array(r);d.set(t,c?0:d.length-t.length),t=d}if(t.length!==r)throw new Error("Field.fromBytes: expected "+r+" bytes, got "+t.length);let l=c?io(t):Je(t);if(i&&(l=De(l,o)),!a&&!this.isValid(l))throw new Error("invalid field element: outside of range 0..ORDER");return l}invertBatch(t){return po(this,t,!0)}cmov(t,a,n){return Le(n,"condition"),n?a:t}};function tn(e,t={}){return Object.freeze(Ba.prototype),new Ba(e,t)}function ac(e){if(typeof e!="bigint")throw new Error("field order must be bigint");if(e<=he)throw new Error("field order must be greater than 1");let t=Wt(e-he);return Math.ceil(t/8)}function Na(e){let t=ac(e);return t+Math.ceil(t/2)}function La(e,t,a=!1){ve(e),Le(a,"isLE");let n=e.length,r=ac(t),c=Math.max(Na(t),16);if(n<c||n>1024)throw new Error("expected "+c+"-1024 bytes of input, got "+n);let o=a?io(e):Je(e),i=De(o,t-he)+he;return a?so(i,r):Oa(i,r)}var bo=BigInt(0),En=BigInt(1),Nu=BigInt(4),go=16,rc=128,Lu=5,oc=2**31;function nn(e){let t=e;if(typeof t!="function")throw new TypeError('"Point" expected constructor, got type='+typeof e);Rt(t.fromAffine,"Point.fromAffine"),Rt(t.fromBytes,"Point.fromBytes"),Rt(t.fromHex,"Point.fromHex"),yt(t.BASE,"Point.BASE"),yt(t.ZERO,"Point.ZERO"),en(t.Fp),en(t.Fn)}function sc(e,t){nn(e),cc(t,e);let a=po(e.Fp,t.map(n=>n.Z));return t.map((n,r)=>e.fromAffine(n.toAffine(a[r])))}function Iu(e,t,a=1){if(kt(e,"windowSize"),e<a||e>t)throw new RangeError("invalid window size, expected ["+a+".."+t+"], got W="+e)}function Mu(e,t){let a=e*(4*t+128);if(a>oc)throw new RangeError("invalid window size: table would need ~"+Math.ceil(a/2**20)+" MiB, max "+oc/2**20+" MiB")}function yo(e,t){if(e!==void 0){Rt(e,"randomBytes");try{let a=e(t);if(!Qt(a)||a.length!==t)return}catch{return}return e}}function cc(e,t){Ca(e,"points"),e.forEach((a,n)=>{if(!(a instanceof t))throw new Error("invalid point at index "+n)})}function Su(e,t,a){if(!Array.isArray(e))throw new Error("array of scalars expected");e.forEach((n,r)=>{if(!(a===void 0?t.isValid(n):wt(n)&&n<a))throw new Error("invalid scalar at index "+r)})}var lc=new WeakMap;function mo(e){return lc.get(e)||1}function Ru(e,t){let a=e.double(),n=[e];for(let r=1;r<t;r++)n.push(n[r-1].add(a));return n}function zu(e,t){let a=2**t,n=a/2,r=BigInt(a-1),c=[];for(;e>bo;){let o=0;e&En&&(o=Number(e&r),o>=n&&(o-=a),e-=BigInt(o)),c.push(o),e>>=En}return c}function ju(e,t,a){let n=2**t,r=n/2,c=BigInt(n-1),o=BigInt(t),i=[];for(let l=0;l<a;l++){let d=Number(e&c);e>>=o,d>r&&(d-=n,e+=En),i.push(d)}if(e!==bo)throw new Error("invalid wnaf");return i}function Du(e,t,a){let n=0;for(let c of a)n=Math.max(n,c.length);let r=e;for(let c=n-1;c>=0;c--){c!==n-1&&(r=r.double());for(let o=0;o<a.length;o++){let i=a[o][c];if(i){let l=t[o][Math.abs(i)-1>>1];r=r.add(i<0?l.negate():l)}}}return r}var Ia=class{constructor(t,a){R(this,"Point");R(this,"BASE");R(this,"ZERO");R(this,"randomBytes");R(this,"wnafPrecomputes",new WeakMap);R(this,"baseCanBeBlinded");R(this,"bits");nn(t),this.randomBytes=yo(a,go),this.Point=t,this.BASE=t.BASE,this.ZERO=t.ZERO,this.bits=t.Fn.BITS}buildWnafTable(t,a,n){let r=Math.ceil(n/a)+1,c=2**(a-1),o=[],i=t;for(let l=0;l<r;l++){let d=i;for(let u=0;u<c;u++)o.push(d),d=d.add(i);i=o[o.length-1].double()}return{W:a,bits:n,windows:r,comp:o}}wnafCachedCT(t,a){let{W:n,windows:r,comp:c}=t,o=2**(n-1),i=ju(a,n,r),l=this.ZERO,d=this.BASE;for(let u=0;u<r;u++){let f=i[u],s=u*o,h=Math.abs(f)-1,y=c[s];for(let C=1;C<o;C++)y=C===h?c[s+C]:y;let k=y.negate();f===0?d=d.add(c[s]):l=l.add(f<0?k:y)}return{p:l,f:d}}getWnafPrecomputes(t,a,n,r){let c=this.wnafPrecomputes.get(a),o=c?.find(i=>i.W===t&&i.bits===n);return o||(o=this.buildWnafTable(a,t,n),typeof r=="function"&&(o={...o,comp:r(o.comp)}),c||(c=[],this.wnafPrecomputes.set(a,c)),c.push(o)),o}assertPoint(t){if(!(t instanceof this.Point))throw new TypeError('"point" expected Point instance, got type='+typeof t)}validateMulInput(t,a){if(this.assertPoint(t),!co(a,En,this.Point.Fn.ORDER))throw new Error("invalid scalar")}runCT(t,a,n,r){let c=mo(t);return c===1?this.fixedWindowCT(t,a,n):this.wnafCachedCT(this.getWnafPrecomputes(c,t,n,r),a)}mulCT(t,a,n){return this.validateMulInput(t,a),this.runCT(t,a,this.bits,n)}mulCTBlinded(t,a,n){if(this.validateMulInput(t,a),this.randomBytes===void 0)throw new Error("randomBytes is required for scalar blinding");let r=this.Point.Fn.BITS+rc,c=this.randomBytes(go);if(!Qt(c)||c.length!==go)throw new Error("randomBytes returned invalid byte array");c[0]=c[0]&63|128;let o=a+Je(c)*this.Point.Fn.ORDER;return this.runCT(t,o,r,n)}fixedWindowCT(t,a,n){let r=Lu,c=1<<r,o=Cn(r),i=new Array(c);i[0]=this.ZERO;for(let u=1;u<c;u++)i[u]=i[u-1].add(t);let l=Math.ceil(n/r),d=this.ZERO;for(let u=l-1;u>=0;u--){if(u!==l-1)for(let h=0;h<r;h++)d=d.double();let f=Number(a>>BigInt(u*r)&o),s=i[0];for(let h=1;h<c;h++)s=h===f?i[h]:s;d=d.add(s)}return{p:d,f:d}}shouldBlind(t,a){return this.randomBytes===void 0?!1:a===En?!0:t!==this.BASE?!1:(this.baseCanBeBlinded===void 0&&(this.baseCanBeBlinded=this.mulUnsafe(this.BASE,this.Point.Fn.ORDER).is0()),this.baseCanBeBlinded)}mulSecret(t,a,n,r){return this.shouldBlind(t,n)?this.mulCTBlinded(t,a,r):this.mulCT(t,a,r)}mulUnsafe(t,a,n){if(this.assertPoint(t),!wt(a))throw new Error("invalid scalar");let r=mo(t);if(r===1||a>=this.Point.Fn.ORDER)return Ma(this.Point,[t],[a],!0);let c=this.getWnafPrecomputes(r,t,this.bits,n);return this.wnafCachedCT(c,a).p}setWindowSize(t,a){this.assertPoint(t),Iu(a,this.bits);let n=Math.ceil((this.bits+rc)/a)+1;Mu(n*2**(a-1),this.Point.Fp.BYTES),lc.set(t,a),this.wnafPrecomputes.delete(t)}hasWindowSize(t){return mo(t)!==1}};function Ma(e,t,a,n=!1){if(nn(e),cc(t,e),Le(n,"allowOversized"),Su(a,e.Fn,n?e.Fn.ORDER**Nu:void 0),t.length!==a.length)throw new Error("arrays of points and scalars must have equal length");let r=t.map(o=>Ru(o,4)),c=a.map(o=>zu(o,4));return Du(e.ZERO,r,c)}function ic(e,t,a){if(t){if(t.ORDER!==e)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return en(t),t}else return tn(e,{isLE:a})}function dc(e,t,a={},n){if(e!=="weierstrass"&&e!=="edwards")throw new Error('expected curve type "weierstrass" or "edwards"');if(n===void 0&&(n=e==="edwards"),!t||typeof t!="object")throw new Error(`expected valid ${e} CURVE object`);Ve(a);let r=e==="weierstrass"?"b":"d",c={};for(let l of["p","n","h","Gx","Gy","a",r]){let d=ge(t,l);d!==void 0&&(c[l]=d)}for(let l of["p","n","h"]){let d=c[l];if(!(wt(d)&&d!==bo))throw new Error(`CURVE.${l} must be positive bigint`)}let o=ic(c.p,ge(a,"Fp"),n),i=ic(c.n,ge(a,"Fn"),n);for(let l of["Gx","Gy","a",r])if(!o.isValid(c[l]))throw new Error(`CURVE.${l} must be valid field element of CURVE.Fp`);return t=Object.freeze({...t,...c}),{CURVE:t,Fp:o,Fn:i}}function uc(e,t){return function(n){let r=e(n);return{secretKey:r,publicKey:t(r)}}}var Sa=class{constructor(t,a){R(this,"oHash");R(this,"iHash");R(this,"blockLen");R(this,"outputLen");R(this,"canXOF",!1);R(this,"finished",!1);R(this,"destroyed",!1);if(ba(t),$e(a,void 0,"key"),this.iHash=t.create(),typeof this.iHash.update!="function")throw new Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let n=this.blockLen,r=new Uint8Array(n),c,o;try{if(a.length>n){let i=t.create();try{c=new Uint8Array(ma(i.outputLen)),i.update(a).digestInto(c)}finally{i.destroy()}}r.set(c??a);for(let i=0;i<r.length;i++)r[i]^=54;this.iHash.update(r),this.oHash=o=t.create();for(let i=0;i<r.length;i++)r[i]^=106;o.update(r)}catch(i){throw this.iHash.destroy(),o?.destroy(),i}finally{vn(r),c&&vn(c)}}update(t){return St(this),this.iHash.update(t),this}digestInto(t){St(this),ya(t,this),this.finished=!0;let a=t.subarray(0,this.outputLen);this.iHash.digestInto(a),this.oHash.update(a),this.oHash.digestInto(a),this.destroy()}digest(){return St(this),zs(this)}_cloneInto(t){let a=t;t||(t=Object.create(Object.getPrototypeOf(this),{}));let{oHash:n,iHash:r,finished:c,destroyed:o,blockLen:i,outputLen:l,canXOF:d}=this;return t=t,t.finished=c,t.destroyed=o,t.blockLen=i,t.outputLen=l,t.canXOF=d,t.oHash=n._cloneInto(a?.oHash),t.iHash=r._cloneInto(a?.iHash),t}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},hc=(()=>{let e=((t,a,n)=>Rs(new Sa(t,a),n));return e.create=(t,a)=>new Sa(t,a),e})();var _u=BigInt(0),wo=class extends Error{constructor(t=""){super(t)}},ot={Err:wo,_tlv:{encode:(e,t)=>{let{Err:a}=ot;if(xn(e,"tag"),e<0||e>255)throw new a("tlv.encode: wrong tag");if(Fs(t,"data"),t.length&1)throw new a("tlv.encode: unpadded data");let n=t.length/2,r=Tn(n);if(r.length/2&128)throw new a("tlv.encode: long form length too big");let c=n>127?Tn(r.length/2|128):"";return Tn(e)+c+r+t},decode(e,t){let{Err:a}=ot;t=ve(t,void 0,"DER data");let n=0;if(e<0||e>255)throw new a("tlv.decode: wrong tag");if(t.length<2||t[n++]!==e)throw new a("tlv.decode: wrong tlv");let r=t[n++],c=!!(r&128),o=0;if(!c)o=r;else{let l=r&127;if(!l)throw new a("tlv.decode(long): indefinite length not supported");if(l>4)throw new a("tlv.decode(long): byte length is too big");let d=t.subarray(n,n+l);if(d.length!==l)throw new a("tlv.decode: length bytes not complete");if(d[0]===0)throw new a("tlv.decode(long): zero leftmost byte");for(let u of d)o=o<<8|u;if(n+=l,o<128)throw new a("tlv.decode(long): not minimal encoding")}let i=t.subarray(n,n+o);if(i.length!==o)throw new a("tlv.decode: wrong value length");return{v:i,l:t.subarray(n+o)}}},_int:{encode(e){let{Err:t}=ot;if(Aa(e),e<_u)throw new t("integer: negative integers are not allowed");let a=Tn(e);if(Number.parseInt(a[0],16)&8&&(a="00"+a),a.length&1)throw new t("unexpected DER parsing assertion: unpadded hex");return a},decode(e){let{Err:t}=ot;if(e.length<1)throw new t("invalid signature integer: empty");if(e[0]&128)throw new t("invalid signature integer: negative");if(e.length>1&&e[0]===0&&!(e[1]&128))throw new t("invalid signature integer: unnecessary leading zero");return Je(e)}},toSig(e,t){let{Err:a,_int:n,_tlv:r}=ot;if(t!==void 0&&(kt(t,"maxScalarBytes"),t<1))throw new a("invalid signature: maxScalarBytes must be positive");let c=ve(e,void 0,"signature"),{v:o,l:i}=r.decode(48,c);if(i.length)throw new a("invalid signature: left bytes after parsing");let{v:l,l:d}=r.decode(2,o),{v:u,l:f}=r.decode(2,d);if(f.length)throw new a("invalid signature: left bytes after parsing");if(t!==void 0&&(l.length>t||u.length>t))throw new a("invalid signature: integer too large");return{r:n.decode(l),s:n.decode(u)}},hexFromSig(e){let{_tlv:t,_int:a}=ot;Ve(e,{r:"bigint",s:"bigint"},{},"sig");let n=t.encode(2,a.encode(e.r)),r=t.encode(2,a.encode(e.s)),c=n+r;return t.encode(48,c)}},Ra=(Object.freeze(ot._tlv),Object.freeze(ot._int),Object.freeze(ot));var fc=(e,t)=>(e+(e>=0?t:-t)/pc)/t;function Pu(e,t,a){lo("scalar",e,it,a);let[[n,r],[c,o]]=t,i=fc(o*e,a),l=fc(-r*e,a),d=e-i*n-l*c,u=-i*r-l*o,f=d<it,s=u<it;f&&(d=-d),s&&(u=-u);let h=Cn(Math.ceil(Wt(a)/2))+zt;if(d<it||d>=h||u<it||u>=h)throw new Error("splitScalar (endomorphism): failed for k");return{k1neg:f,k1:d,k2neg:s,k2:u}}function vo(e){if(typeof e!="string")throw new TypeError("Signature format must be a string, got type="+typeof e);if(!["compact","recovered","der"].includes(e))throw new RangeError('Signature format must be "compact", "recovered", or "der"');return e}function ko(e,t){Ve(e);let a={};for(let n of Object.keys(t)){let r=ge(e,n);a[n]=r===void 0?t[n]:r}return Le(a.lowS,"lowS"),Le(a.prehash,"prehash"),a.format!==void 0&&vo(a.format),a}var it=BigInt(0),zt=BigInt(1),pc=BigInt(2),za=BigInt(3),qu=BigInt(4);function gc(e,t={}){let a=dc("weierstrass",e,t),n=a.Fp,r=a.Fn,c=a.CURVE,{h:o,n:i}=c;Ve(t,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object",randomBytes:"function"});let l=ge(t,"endo"),d=ge(t,"allowInfinityPoint"),u=ge(t,"clearCofactor"),f=ge(t,"isTorsionFree"),s=ge(t,"fromBytes"),h=ge(t,"toBytes"),y=ge(t,"randomBytes")??Ha,k;if(l){let m=ge(l,"beta"),g=ge(l,"basises");if(!n.is0(c.a)||typeof m!="bigint"||!Array.isArray(g))throw new Error('invalid endo: expected "beta": bigint and "basises": array');k={beta:m,basises:g.map(v=>[...v])}}let C=bc(n,r);function b(){if(!n.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function O(m,g,v){if(g.is0()){if(!d)throw new RangeError("bad point: ZERO");return Uint8Array.of(0)}let{x:B,y:p}=g.toAffine(),w=n.toBytes(B);if(Le(v,"isCompressed"),v){b();let E=!n.isOdd(p);return rt(mc(E),w)}else return rt(Uint8Array.of(4),w,n.toBytes(p))}function j(m){ve(m,void 0,"Point");let{publicKey:g,publicKeyUncompressed:v}=C,B=m.length,p=m[0],w=m.subarray(1);if(d&&B===1&&p===0)return{x:n.ZERO,y:n.ZERO};if(B===g&&(p===2||p===3)){let E=n.fromBytes(w);if(!n.isValid(E))throw new RangeError("bad point: is not on curve, wrong x");let N=A(E),z;try{z=n.sqrt(N)}catch(_){let q=_ instanceof Error?": "+_.message:"";throw new RangeError("bad point: is not on curve, sqrt error"+q)}if(n.is0(z))throw new RangeError("bad point: y=0");b();let P=n.isOdd(z);return(p&1)===1!==P&&(z=n.neg(z)),{x:E,y:z}}else if(B===v&&p===4){let E=n.BYTES,N=n.fromBytes(w.subarray(0,E)),z=n.fromBytes(w.subarray(E,E*2));if(!M(N,z))throw new RangeError("bad point: is not on curve");if(n.is0(z))throw new RangeError("bad point: y=0");return{x:N,y:z}}else throw new RangeError(`bad point: got length ${B}, expected compressed=${g} or uncompressed=${v}`)}let ee=h===void 0?O:h,F=s===void 0?j:s,te=n.mul(c.b,za),H=n.is0(c.a)?m=>n.ZERO:m=>n.mul(c.a,m),I=n.eql(c.a,n.neg(n.mul(n.ONE,za))),T=c.b;function A(m){let g=n.sqr(m),v=n.mul(g,m);return n.add(n.add(v,n.mul(m,c.a)),c.b)}function M(m,g){let v=n.sqr(g),B=A(m);return n.eql(v,B)}if(!M(c.Gx,c.Gy))throw new Error("bad curve params: generator point");let U=n.mul(n.pow(c.a,za),qu),W=n.mul(n.sqr(c.b),BigInt(27));if(n.is0(n.add(U,W)))throw new Error("bad curve params: a or b");function ne(m,g,v=!1){if(!n.isValid(g)||v&&n.is0(g))throw new RangeError(`bad point coordinate ${m}`);return typeof g=="object"&&g!==null?n.create(g):g}function ae(m){if(!(m instanceof X))throw new Error("Weierstrass Point expected")}function G(m){if(!k||!k.basises)throw new Error("no endo");return Pu(m,k.basises,r.ORDER)}function V(m,g,v,B){if(!r.isValid(B))throw new RangeError("invalid scalar: out of range");if(k){let{k1neg:p,k1:w,k2neg:E,k2:N}=G(B),z=new X(n.mul(v.X,k.beta),v.Y,v.Z);m.push(p?v.negate():v,E?z.negate():z),g.push(w,N)}else m.push(v),g.push(B)}let Q=new WeakSet,L=class L{constructor(g,v,B){R(this,"X");R(this,"Y");R(this,"Z");this.X=ne("x",g),this.Y=ne("y",v,!0),this.Z=ne("z",B),Object.freeze(this)}static CURVE(){return c}static fromAffine(g){let{x:v,y:B}=g||{};if(!g||!n.isValid(v)||!n.isValid(B))throw new Error("invalid affine point");if(g instanceof L)throw new Error("projective point not allowed");return n.is0(v)&&n.is0(B)?L.ZERO:new L(v,B,n.ONE)}static fromBytes(g){let v=L.fromAffine(F(ve(g,void 0,"point")));return v.assertValidity(),v}static fromHex(g){return L.fromBytes(Ea(g))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(g=6,v=!0){return Le(v,"isLazy"),ie.setWindowSize(this,g),v||this.multiply(za),this}assertValidity(){let g=this;if(g.is0()){if(d&&n.is0(g.X)&&n.is0(g.Z))return;throw new RangeError("bad point: ZERO")}if(Q.has(g))return;let{X:v,Y:B,Z:p}=g,w=n.sqr(p),E=n.mul(n.sqr(B),p),N=n.mul(n.sqr(v),v),z=n.add(n.add(N,H(n.mul(v,w))),n.mul(c.b,n.mul(w,p)));if(!n.eql(E,z))throw new RangeError("bad point: equation left != right");if(!g.isTorsionFree())throw new RangeError("bad point: not in prime-order subgroup");Q.add(g)}hasEvenY(){let{y:g}=this.toAffine();if(!n.isOdd)throw new Error("Field doesn't support isOdd");return!n.isOdd(g)}equals(g){ae(g);let{X:v,Y:B,Z:p}=this,{X:w,Y:E,Z:N}=g,z=n.eql(n.mul(v,N),n.mul(w,p)),P=n.eql(n.mul(B,N),n.mul(E,p));return z&&P}negate(){return new L(this.X,n.neg(this.Y),this.Z)}double(){let{X:g,Y:v,Z:B}=this;if(I){let _=n.sqr(g),q=n.sqr(v),K=n.sqr(B),J=n.mul(g,v);J=n.addN(J,J);let S=n.mul(g,B);S=n.addN(S,S);let Z=n.mul(T,K);Z=n.subN(Z,S);let $=n.addN(Z,Z);return Z=n.addN($,Z),$=n.subN(q,Z),Z=n.addN(q,Z),Z=n.mul($,Z),$=n.mul($,J),J=n.addN(K,K),K=n.addN(K,J),S=n.mul(T,S),S=n.subN(S,K),S=n.subN(S,_),J=n.addN(S,S),S=n.addN(S,J),J=n.addN(_,_),_=n.addN(J,_),_=n.subN(_,K),_=n.mul(_,S),Z=n.add(Z,_),_=n.mul(v,B),_=n.addN(_,_),S=n.mul(_,S),$=n.sub($,S),S=n.mul(_,q),S=n.add(S,S),S=n.add(S,S),new L($,Z,S)}let p=n.ZERO,w=n.ZERO,E=n.ZERO,N=n.mul(g,g),z=n.mul(v,v),P=n.mul(B,B),D=n.mul(g,v);return D=n.add(D,D),E=n.mul(g,B),E=n.add(E,E),p=H(E),w=n.mul(te,P),w=n.add(p,w),p=n.sub(z,w),w=n.add(z,w),w=n.mul(p,w),p=n.mul(D,p),E=n.mul(te,E),P=H(P),D=n.sub(N,P),D=H(D),D=n.add(D,E),E=n.add(N,N),N=n.add(E,N),N=n.add(N,P),N=n.mul(N,D),w=n.add(w,N),P=n.mul(v,B),P=n.add(P,P),N=n.mul(P,D),p=n.sub(p,N),E=n.mul(P,z),E=n.add(E,E),E=n.add(E,E),new L(p,w,E)}add(g){ae(g);let{X:v,Y:B,Z:p}=this,{X:w,Y:E,Z:N}=g;if(I){let $=n.mul(v,w),re=n.mul(B,E),le=n.mul(p,N),ye=n.addN(v,B),fe=n.addN(w,E);ye=n.mul(ye,fe),fe=n.addN($,re),ye=n.subN(ye,fe),fe=n.addN(B,p);let oe=n.addN(E,N);fe=n.mul(fe,oe),oe=n.addN(re,le),fe=n.subN(fe,oe),oe=n.addN(v,p);let se=n.addN(w,N);oe=n.mul(oe,se),se=n.addN($,le),se=n.subN(oe,se);let be=n.mul(T,le);return oe=n.subN(se,be),be=n.addN(oe,oe),oe=n.addN(oe,be),be=n.subN(re,oe),oe=n.addN(re,oe),se=n.mul(T,se),re=n.addN(le,le),le=n.addN(re,le),se=n.subN(se,le),se=n.subN(se,$),re=n.addN(se,se),se=n.addN(re,se),re=n.addN($,$),$=n.addN(re,$),$=n.subN($,le),re=n.mul(fe,se),le=n.mul($,se),se=n.mul(oe,be),se=n.add(se,le),oe=n.mul(ye,oe),oe=n.sub(oe,re),be=n.mul(fe,be),re=n.mul(ye,$),be=n.add(be,re),new L(oe,se,be)}let z=n.ZERO,P=n.ZERO,D=n.ZERO,_=n.mul(v,w),q=n.mul(B,E),K=n.mul(p,N),J=n.add(v,B),S=n.add(w,E);J=n.mul(J,S),S=n.add(_,q),J=n.sub(J,S),S=n.add(v,p);let Z=n.add(w,N);return S=n.mul(S,Z),Z=n.add(_,K),S=n.sub(S,Z),Z=n.add(B,p),z=n.add(E,N),Z=n.mul(Z,z),z=n.add(q,K),Z=n.sub(Z,z),D=H(S),z=n.mul(te,K),D=n.add(z,D),z=n.sub(q,D),D=n.add(q,D),P=n.mul(z,D),q=n.add(_,_),q=n.add(q,_),K=H(K),S=n.mul(te,S),q=n.add(q,K),K=n.sub(_,K),K=H(K),S=n.add(S,K),_=n.mul(q,S),P=n.add(P,_),_=n.mul(Z,S),z=n.mul(J,z),z=n.sub(z,_),_=n.mul(J,q),D=n.mul(Z,D),D=n.add(D,_),new L(z,P,D)}subtract(g){return ae(g),this.add(g.negate())}is0(){return this.equals(L.ZERO)}multiply(g){if(!r.isValidNot0(g))throw new RangeError("invalid scalar: out of range");let{p:v,f:B}=ie.mulSecret(this,g,o,ce);return ce([v,B])[0]}multiplyUnsafe(g){let v=this,B=g;if(!r.isValid(B))throw new RangeError("invalid scalar: out of range");if(B===it||v.is0())return L.ZERO;if(B===zt)return v;if(ie.hasWindowSize(this))return ie.mulUnsafe(v,B,ce);let p=[],w=[];return V(p,w,v,B),Ma(L,p,w)}mulAddUnsafe(g,v,B){ae(v);let p=[],w=[];return V(p,w,this,g),V(p,w,v,B),Ma(L,p,w)}toAffine(g){let v=this,B=g;if(B!=null&&!n.isValid(B))throw new RangeError('"invertedZ" expected valid field element');let{X:p,Y:w,Z:E}=v;if(n.eql(E,n.ONE))return{x:p,y:w};let N=v.is0();B==null&&(B=N?n.ONE:n.inv(E));let z=n.mul(p,B),P=n.mul(w,B),D=n.mul(E,B);if(N)return{x:n.ZERO,y:n.ZERO};if(!n.eql(D,n.ONE))throw new Error("invZ was invalid");return{x:z,y:P}}isTorsionFree(){return o===zt?!0:f?f(L,this):ie.mulUnsafe(this,i).is0()}clearCofactor(){return o===zt?this:u?u(L,this):o<r.ORDER?this.multiplyUnsafe(o):ie.mulUnsafe(this,o,ce)}isSmallOrder(){return o===zt?this.is0():this.clearCofactor().is0()}toBytes(g=!0){return Le(g,"isCompressed"),this.assertValidity(),ee(L,this,g)}toHex(g=!0){return oo(this.toBytes(g))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}};R(L,"BASE",new L(c.Gx,c.Gy,n.ONE)),R(L,"ZERO",new L(n.ZERO,n.ONE,n.ZERO)),R(L,"Fp",n),R(L,"Fn",r);let X=L,ce=m=>sc(X,m),ie=new Ia(X,y);return ie.bits>=6&&X.BASE.precompute(6),Object.freeze(X.prototype),Object.freeze(X),X}function mc(e){return Uint8Array.of(e?2:3)}function bc(e,t){return{secretKey:t.BYTES,publicKey:1+e.BYTES,publicKeyUncompressed:1+2*e.BYTES,publicKeyHasPrefix:!0,signature:2*t.BYTES}}function Ku(e,t={}){nn(e),Ve(t,{},{randomBytes:"function"});let{Fn:a}=e,n=ge(t,"randomBytes")??Ha,r=Object.assign(bc(e.Fp,a),{seed:Math.max(Na(a.ORDER),16)});function c(h){try{let y=a.fromBytes(h);return a.isValidNot0(y)}catch{return!1}}function o(h,y){let{publicKey:k,publicKeyUncompressed:C}=r;y!==void 0&&Le(y,"isCompressed");try{let b=h.length;return y===!0&&b!==k||y===!1&&b!==C?!1:!e.fromBytes(h).is0()}catch{return!1}}function i(h){return h=h===void 0?n(r.seed):h,La(ve(h,r.seed,"seed"),a.ORDER)}function l(h,y=!0){return e.BASE.multiply(a.fromBytes(h)).toBytes(y)}function d(h){let{secretKey:y,publicKey:k,publicKeyUncompressed:C}=r,b=a._lengths;if(!Qt(h))return;let O=ve(h,void 0,"key").length,j=O===k||O===C,ee=O===y||!!b?.includes(O);if(!(j&&ee))return j}function u(h,y,k=!0){if(d(h)===!0)throw new Error("first arg must be private key");if(d(y)===!1)throw new Error("second arg must be public key");let C=a.fromBytes(h),b=e.fromBytes(y);if(b.is0())throw new Error("invalid public key: point at infinity");return b.multiply(C).toBytes(k)}let f={isValidSecretKey:c,isValidPublicKey:o,randomSecretKey:i},s=uc(i,l);return Object.freeze(f),Object.freeze(r),Object.freeze({getPublicKey:l,getSharedSecret:u,keygen:s,Point:e,utils:f,lengths:r})}function yc(e,t,a={}){nn(e);let n=t;ba(n),Ve(a,{},{hmac:"function",lowS:"boolean",randomBytes:"function",bits2int:"function",bits2int_modN:"function"});let r=Object.create(null);for(let L of["hmac","lowS","randomBytes","bits2int","bits2int_modN"]){let m=ge(a,L);m!==void 0&&(r[L]=m)}let c=r.randomBytes===void 0?Ha:r.randomBytes,o=r.hmac===void 0?(L,m)=>hc(n,L,m):r.hmac,{Fp:i,Fn:l}=e,{ORDER:d,BITS:u}=l,f=Na(d),s=yo(c,f),{keygen:h,getPublicKey:y,getSharedSecret:k,utils:C,lengths:b}=Ku(e,r),O={prehash:!0,lowS:typeof r.lowS=="boolean"?r.lowS:!0,format:"compact",extraEntropy:!1},j=d*pc+zt<i.ORDER;function ee(L){let m=d>>zt;return L>m}function F(L,m){if(!l.isValidNot0(m))throw new Error(`invalid signature ${L}: out of range 1..Point.Fn.ORDER`);return m}function te(){if(!i.isOdd)throw new Error("Field doesn't support isOdd")}function H(L,m,g){return te(),(L===g?0:2)|Number(i.isOdd(m))}function I(){if(j)throw new Error('"recovered" sig type is not supported for cofactor >2 curves')}function T(L,m){vo(m);let g=b.signature,v=m==="compact"?g:m==="recovered"?g+1:void 0;return ve(L,v)}class A{constructor(m,g,v){R(this,"r");R(this,"s");R(this,"recovery");if(this.r=F("r",m),this.s=F("s",g),v!=null){if(I(),![0,1,2,3].includes(v))throw new Error("invalid recovery id");this.recovery=v}Object.freeze(this)}static fromBytes(m,g=O.format){T(m,g);let v;if(g==="der"){if(m.length>2*l.BYTES+16)throw new Ra.Err("invalid signature: DER signature too long");let{r:E,s:N}=Ra.toSig(ve(m),l.BYTES+1);return new A(E,N)}g==="recovered"&&(v=m[0],g="compact",m=m.subarray(1));let B=b.signature/2,p=m.subarray(0,B),w=m.subarray(B,B*2);return new A(l.fromBytes(p),l.fromBytes(w),v)}static fromHex(m,g){return this.fromBytes(Ea(m),g)}assertRecovery(){let{recovery:m}=this;if(m==null)throw new Error("invalid recovery id: must be present");return m}addRecoveryBit(m){return new A(this.r,this.s,m)}recoverPublicKey(m){let{r:g,s:v}=this,B=this.assertRecovery(),p=B===2||B===3?g+d:g;if(!i.isValid(p))throw new Error("invalid recovery id: sig.r+curve.n != R.x");let w=i.toBytes(p),E=e.fromBytes(rt(mc((B&1)===0),w)),N=l.inv(p),z=U(ve(m,void 0,"msgHash")),P=l.create(-z*N),D=l.create(v*N),_=e.BASE.mulAddUnsafe(P,E,D);if(_.is0())throw new Error("invalid recovery: point at infinify");return _.assertValidity(),_}hasHighS(){return ee(this.s)}toBytes(m=O.format){if(vo(m),m==="der")return Ea(Ra.hexFromSig(this));let{r:g,s:v}=this,B=l.toBytes(g),p=l.toBytes(v);return m==="recovered"?(I(),rt(Uint8Array.of(this.assertRecovery()),B,p)):rt(B,p)}toHex(m){return oo(this.toBytes(m))}}Object.freeze(A.prototype),Object.freeze(A);let M=r.bits2int===void 0?function(m){if(m.length>8192)throw new Error("input is too large");let g=Je(m),v=m.length*8-u;return v>0?g>>BigInt(v):g}:r.bits2int,U=r.bits2int_modN===void 0?function(m){return l.create(M(m))}:r.bits2int_modN,W=Cn(u);function ne(L){return lo("num < 2^"+u,L,it,W),l.toBytes(L)}function ae(L,m){return ve(L,void 0,"message"),m?ve(n(L),void 0,"prehashed message"):L}function G(L,m,g){let{lowS:v,prehash:B,extraEntropy:p,format:w}=ko(g,O);L=ae(L,B);let E=U(L),N=l.fromBytes(m);if(!l.isValidNot0(N))throw new Error("invalid private key");let z=[ne(N),ne(E)];if(p!==!1){let q=p===!0?c(b.secretKey):p;z.push(ve(q,void 0,"extraEntropy"))}let P=rt(...z),D=E;function _(q){let K=M(q);if(!l.isValidNot0(K))return;let J=e.BASE.multiply(K).toAffine(),S=l.create(J.x);if(S===it)return;let Z;if(s!==void 0){let le=Je(La(s(f),d)),ye=l.inv(l.mul(le,K)),fe=l.mul(le,D),oe=l.mul(le,N);Z=l.create(ye*l.create(fe+oe*S))}else{let le=ec(K,d);Z=l.create(le*l.create(D+S*N))}if(Z===it)return;let $=H(J.x,J.y,S),re=Z;return v&&ee(Z)&&(re=l.neg(Z),$^=1),new A(S,re,j?void 0:$)}return{seed:P,k2sig:_,format:w}}function V(L,m,g={}){let{seed:v,k2sig:B,format:p}=G(L,m,g);return Vs(n.outputLen,l.BYTES,o)(v,B).toBytes(p)}let Q;function X(){if(Q!==void 0)return Q;let L=[],m=[[e.BASE,!0],[e.BASE,!1],[e.ZERO,!0]];for(let[g,v]of m)try{let B=g.toBytes(v).length;L.includes(B)||L.push(B)}catch{}return Q=L}function ce(L,m,g,v={}){let{lowS:B,prehash:p,format:w}=ko(v,O);g=ve(g,void 0,"publicKey");let E=X();if(!E.includes(g.length))throw new RangeError(`"publicKey" expected Uint8Array of length ${E.join(" or ")}, got length=${g.length}`);if(m=ae(m,p),!Qt(L)){let N=L instanceof A?", use sig.toBytes()":"";throw new TypeError("verify expects Uint8Array signature"+N)}T(L,w);try{let N=A.fromBytes(L,w),z=e.fromBytes(g);if(z.is0()||B&&N.hasHighS())return!1;let{r:P,s:D}=N,_=U(m),q=l.inv(D),K=l.create(_*q),J=l.create(P*q),S=e.BASE.mulAddUnsafe(K,z,J);if(S.is0())return!1;let Z=S.toAffine();return!(l.create(Z.x)!==P||w==="recovered"&&N.recovery!==H(Z.x,Z.y,P))}catch{return!1}}function ie(L,m,g={}){let{prehash:v}=ko(g,O);return m=ae(m,v),A.fromBytes(L,"recovered").recoverPublicKey(m).toBytes()}return Object.freeze({keygen:h,getPublicKey:y,getSharedSecret:k,utils:C,lengths:b,Point:e,sign:V,verify:ce,recoverPublicKey:ie,Signature:A,hash:n})}var To={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},Fu={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]};var wc=BigInt(2);function Uu(e){let t=To.p,a=BigInt(3),n=BigInt(6),r=BigInt(11),c=BigInt(22),o=BigInt(23),i=BigInt(44),l=BigInt(88),d=e*e*e%t,u=d*d*e%t,f=_e(u,a,t)*u%t,s=_e(f,a,t)*u%t,h=_e(s,wc,t)*d%t,y=_e(h,r,t)*h%t,k=_e(y,c,t)*y%t,C=_e(k,i,t)*k%t,b=_e(C,l,t)*C%t,O=_e(b,i,t)*k%t,j=_e(O,a,t)*u%t,ee=_e(j,o,t)*y%t,F=_e(ee,n,t)*d%t,te=_e(F,wc,t);if(!xo.eql(xo.sqr(te),e))throw new Error("Cannot find square root");return te}var xo=tn(To.p,{sqrt:Uu}),Vu=gc(To,{Fp:xo,endo:Fu}),jt=yc(Vu,je);var Co=new Int32Array(new ArrayBuffer(64)),kc=new Int32Array(32),vc=new Int32Array(new ArrayBuffer(20)),xc=Int32Array.from([1732584193,4023233417,2562383102,271733878,3285377520]);function Gu(e,t,a){e[t]=a,e[t+1]=a>>>8,e[t+2]=a>>>16,e[t+3]=a>>>24}function Eo(e,t){let a=e[0],n=a,r=e[1],c=r,o=e[2],i=o,l=e[3],d=l,u=e[4],f=u,s,h;s=(a+t[0]|0)+(r^(o^l))|0,h=(s<<11|s>>>21)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1352829926|0)+t[5]|0)+(c^(i|~d))|0,h=(s<<8|s>>>24)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=(a+t[1]|0)+(r^(o^l))|0,h=(s<<14|s>>>18)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1352829926|0)+t[14]|0)+(c^(i|~d))|0,h=(s<<9|s>>>23)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=(a+t[2]|0)+(r^(o^l))|0,h=(s<<15|s>>>17)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1352829926|0)+t[7]|0)+(c^(i|~d))|0,h=(s<<9|s>>>23)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=(a+t[3]|0)+(r^(o^l))|0,h=(s<<12|s>>>20)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1352829926|0)+t[0]|0)+(c^(i|~d))|0,h=(s<<11|s>>>21)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=(a+t[4]|0)+(r^(o^l))|0,h=(s<<5|s>>>27)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1352829926|0)+t[9]|0)+(c^(i|~d))|0,h=(s<<13|s>>>19)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=(a+t[5]|0)+(r^(o^l))|0,h=(s<<8|s>>>24)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1352829926|0)+t[2]|0)+(c^(i|~d))|0,h=(s<<15|s>>>17)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=(a+t[6]|0)+(r^(o^l))|0,h=(s<<7|s>>>25)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1352829926|0)+t[11]|0)+(c^(i|~d))|0,h=(s<<15|s>>>17)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=(a+t[7]|0)+(r^(o^l))|0,h=(s<<9|s>>>23)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1352829926|0)+t[4]|0)+(c^(i|~d))|0,h=(s<<5|s>>>27)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=(a+t[8]|0)+(r^(o^l))|0,h=(s<<11|s>>>21)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1352829926|0)+t[13]|0)+(c^(i|~d))|0,h=(s<<7|s>>>25)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=(a+t[9]|0)+(r^(o^l))|0,h=(s<<13|s>>>19)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1352829926|0)+t[6]|0)+(c^(i|~d))|0,h=(s<<7|s>>>25)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=(a+t[10]|0)+(r^(o^l))|0,h=(s<<14|s>>>18)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1352829926|0)+t[15]|0)+(c^(i|~d))|0,h=(s<<8|s>>>24)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=(a+t[11]|0)+(r^(o^l))|0,h=(s<<15|s>>>17)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1352829926|0)+t[8]|0)+(c^(i|~d))|0,h=(s<<11|s>>>21)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=(a+t[12]|0)+(r^(o^l))|0,h=(s<<6|s>>>26)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1352829926|0)+t[1]|0)+(c^(i|~d))|0,h=(s<<14|s>>>18)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=(a+t[13]|0)+(r^(o^l))|0,h=(s<<7|s>>>25)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1352829926|0)+t[10]|0)+(c^(i|~d))|0,h=(s<<14|s>>>18)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=(a+t[14]|0)+(r^(o^l))|0,h=(s<<9|s>>>23)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1352829926|0)+t[3]|0)+(c^(i|~d))|0,h=(s<<12|s>>>20)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=(a+t[15]|0)+(r^(o^l))|0,h=(s<<8|s>>>24)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1352829926|0)+t[12]|0)+(c^(i|~d))|0,h=(s<<6|s>>>26)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1518500249|0)+t[7]|0)+(l^r&(o^l))|0,h=(s<<7|s>>>25)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1548603684|0)+t[6]|0)+(c&d|i&~d)|0,h=(s<<9|s>>>23)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1518500249|0)+t[4]|0)+(l^r&(o^l))|0,h=(s<<6|s>>>26)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1548603684|0)+t[11]|0)+(c&d|i&~d)|0,h=(s<<13|s>>>19)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1518500249|0)+t[13]|0)+(l^r&(o^l))|0,h=(s<<8|s>>>24)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1548603684|0)+t[3]|0)+(c&d|i&~d)|0,h=(s<<15|s>>>17)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1518500249|0)+t[1]|0)+(l^r&(o^l))|0,h=(s<<13|s>>>19)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1548603684|0)+t[7]|0)+(c&d|i&~d)|0,h=(s<<7|s>>>25)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1518500249|0)+t[10]|0)+(l^r&(o^l))|0,h=(s<<11|s>>>21)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1548603684|0)+t[0]|0)+(c&d|i&~d)|0,h=(s<<12|s>>>20)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1518500249|0)+t[6]|0)+(l^r&(o^l))|0,h=(s<<9|s>>>23)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1548603684|0)+t[13]|0)+(c&d|i&~d)|0,h=(s<<8|s>>>24)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1518500249|0)+t[15]|0)+(l^r&(o^l))|0,h=(s<<7|s>>>25)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1548603684|0)+t[5]|0)+(c&d|i&~d)|0,h=(s<<9|s>>>23)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1518500249|0)+t[3]|0)+(l^r&(o^l))|0,h=(s<<15|s>>>17)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1548603684|0)+t[10]|0)+(c&d|i&~d)|0,h=(s<<11|s>>>21)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1518500249|0)+t[12]|0)+(l^r&(o^l))|0,h=(s<<7|s>>>25)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1548603684|0)+t[14]|0)+(c&d|i&~d)|0,h=(s<<7|s>>>25)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1518500249|0)+t[0]|0)+(l^r&(o^l))|0,h=(s<<12|s>>>20)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1548603684|0)+t[15]|0)+(c&d|i&~d)|0,h=(s<<7|s>>>25)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1518500249|0)+t[9]|0)+(l^r&(o^l))|0,h=(s<<15|s>>>17)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1548603684|0)+t[8]|0)+(c&d|i&~d)|0,h=(s<<12|s>>>20)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1518500249|0)+t[5]|0)+(l^r&(o^l))|0,h=(s<<9|s>>>23)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1548603684|0)+t[12]|0)+(c&d|i&~d)|0,h=(s<<7|s>>>25)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1518500249|0)+t[2]|0)+(l^r&(o^l))|0,h=(s<<11|s>>>21)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1548603684|0)+t[4]|0)+(c&d|i&~d)|0,h=(s<<6|s>>>26)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1518500249|0)+t[14]|0)+(l^r&(o^l))|0,h=(s<<7|s>>>25)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1548603684|0)+t[9]|0)+(c&d|i&~d)|0,h=(s<<15|s>>>17)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1518500249|0)+t[11]|0)+(l^r&(o^l))|0,h=(s<<13|s>>>19)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1548603684|0)+t[1]|0)+(c&d|i&~d)|0,h=(s<<13|s>>>19)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1518500249|0)+t[8]|0)+(l^r&(o^l))|0,h=(s<<12|s>>>20)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1548603684|0)+t[2]|0)+(c&d|i&~d)|0,h=(s<<11|s>>>21)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1859775393|0)+t[3]|0)+((r|~o)^l)|0,h=(s<<11|s>>>21)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1836072691|0)+t[15]|0)+((c|~i)^d)|0,h=(s<<9|s>>>23)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1859775393|0)+t[10]|0)+((r|~o)^l)|0,h=(s<<13|s>>>19)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1836072691|0)+t[5]|0)+((c|~i)^d)|0,h=(s<<7|s>>>25)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1859775393|0)+t[14]|0)+((r|~o)^l)|0,h=(s<<6|s>>>26)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1836072691|0)+t[1]|0)+((c|~i)^d)|0,h=(s<<15|s>>>17)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1859775393|0)+t[4]|0)+((r|~o)^l)|0,h=(s<<7|s>>>25)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1836072691|0)+t[3]|0)+((c|~i)^d)|0,h=(s<<11|s>>>21)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1859775393|0)+t[9]|0)+((r|~o)^l)|0,h=(s<<14|s>>>18)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1836072691|0)+t[7]|0)+((c|~i)^d)|0,h=(s<<8|s>>>24)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1859775393|0)+t[15]|0)+((r|~o)^l)|0,h=(s<<9|s>>>23)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1836072691|0)+t[14]|0)+((c|~i)^d)|0,h=(s<<6|s>>>26)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1859775393|0)+t[8]|0)+((r|~o)^l)|0,h=(s<<13|s>>>19)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1836072691|0)+t[6]|0)+((c|~i)^d)|0,h=(s<<6|s>>>26)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1859775393|0)+t[1]|0)+((r|~o)^l)|0,h=(s<<15|s>>>17)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1836072691|0)+t[9]|0)+((c|~i)^d)|0,h=(s<<14|s>>>18)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1859775393|0)+t[2]|0)+((r|~o)^l)|0,h=(s<<14|s>>>18)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1836072691|0)+t[11]|0)+((c|~i)^d)|0,h=(s<<12|s>>>20)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1859775393|0)+t[7]|0)+((r|~o)^l)|0,h=(s<<8|s>>>24)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1836072691|0)+t[8]|0)+((c|~i)^d)|0,h=(s<<13|s>>>19)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1859775393|0)+t[0]|0)+((r|~o)^l)|0,h=(s<<13|s>>>19)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1836072691|0)+t[12]|0)+((c|~i)^d)|0,h=(s<<5|s>>>27)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1859775393|0)+t[6]|0)+((r|~o)^l)|0,h=(s<<6|s>>>26)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1836072691|0)+t[2]|0)+((c|~i)^d)|0,h=(s<<14|s>>>18)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1859775393|0)+t[13]|0)+((r|~o)^l)|0,h=(s<<5|s>>>27)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1836072691|0)+t[10]|0)+((c|~i)^d)|0,h=(s<<13|s>>>19)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1859775393|0)+t[11]|0)+((r|~o)^l)|0,h=(s<<12|s>>>20)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1836072691|0)+t[0]|0)+((c|~i)^d)|0,h=(s<<13|s>>>19)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1859775393|0)+t[5]|0)+((r|~o)^l)|0,h=(s<<7|s>>>25)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1836072691|0)+t[4]|0)+((c|~i)^d)|0,h=(s<<7|s>>>25)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+1859775393|0)+t[12]|0)+((r|~o)^l)|0,h=(s<<5|s>>>27)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+1836072691|0)+t[13]|0)+((c|~i)^d)|0,h=(s<<5|s>>>27)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1894007588|0)+t[1]|0)+(r&l|o&~l)|0,h=(s<<11|s>>>21)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+2053994217|0)+t[8]|0)+(d^c&(i^d))|0,h=(s<<15|s>>>17)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1894007588|0)+t[9]|0)+(r&l|o&~l)|0,h=(s<<12|s>>>20)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+2053994217|0)+t[6]|0)+(d^c&(i^d))|0,h=(s<<5|s>>>27)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1894007588|0)+t[11]|0)+(r&l|o&~l)|0,h=(s<<14|s>>>18)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+2053994217|0)+t[4]|0)+(d^c&(i^d))|0,h=(s<<8|s>>>24)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1894007588|0)+t[10]|0)+(r&l|o&~l)|0,h=(s<<15|s>>>17)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+2053994217|0)+t[1]|0)+(d^c&(i^d))|0,h=(s<<11|s>>>21)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1894007588|0)+t[0]|0)+(r&l|o&~l)|0,h=(s<<14|s>>>18)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+2053994217|0)+t[3]|0)+(d^c&(i^d))|0,h=(s<<14|s>>>18)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1894007588|0)+t[8]|0)+(r&l|o&~l)|0,h=(s<<15|s>>>17)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+2053994217|0)+t[11]|0)+(d^c&(i^d))|0,h=(s<<14|s>>>18)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1894007588|0)+t[12]|0)+(r&l|o&~l)|0,h=(s<<9|s>>>23)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+2053994217|0)+t[15]|0)+(d^c&(i^d))|0,h=(s<<6|s>>>26)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1894007588|0)+t[4]|0)+(r&l|o&~l)|0,h=(s<<8|s>>>24)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+2053994217|0)+t[0]|0)+(d^c&(i^d))|0,h=(s<<14|s>>>18)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1894007588|0)+t[13]|0)+(r&l|o&~l)|0,h=(s<<9|s>>>23)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+2053994217|0)+t[5]|0)+(d^c&(i^d))|0,h=(s<<6|s>>>26)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1894007588|0)+t[3]|0)+(r&l|o&~l)|0,h=(s<<14|s>>>18)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+2053994217|0)+t[12]|0)+(d^c&(i^d))|0,h=(s<<9|s>>>23)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1894007588|0)+t[7]|0)+(r&l|o&~l)|0,h=(s<<5|s>>>27)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+2053994217|0)+t[2]|0)+(d^c&(i^d))|0,h=(s<<12|s>>>20)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1894007588|0)+t[15]|0)+(r&l|o&~l)|0,h=(s<<6|s>>>26)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+2053994217|0)+t[13]|0)+(d^c&(i^d))|0,h=(s<<9|s>>>23)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1894007588|0)+t[14]|0)+(r&l|o&~l)|0,h=(s<<8|s>>>24)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+2053994217|0)+t[9]|0)+(d^c&(i^d))|0,h=(s<<12|s>>>20)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1894007588|0)+t[5]|0)+(r&l|o&~l)|0,h=(s<<6|s>>>26)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+2053994217|0)+t[7]|0)+(d^c&(i^d))|0,h=(s<<5|s>>>27)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1894007588|0)+t[6]|0)+(r&l|o&~l)|0,h=(s<<5|s>>>27)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+2053994217|0)+t[10]|0)+(d^c&(i^d))|0,h=(s<<15|s>>>17)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1894007588|0)+t[2]|0)+(r&l|o&~l)|0,h=(s<<12|s>>>20)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=((n+2053994217|0)+t[14]|0)+(d^c&(i^d))|0,h=(s<<8|s>>>24)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1454113458|0)+t[4]|0)+(r^(o|~l))|0,h=(s<<9|s>>>23)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=(n+t[12]|0)+(c^(i^d))|0,h=(s<<8|s>>>24)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1454113458|0)+t[0]|0)+(r^(o|~l))|0,h=(s<<15|s>>>17)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=(n+t[15]|0)+(c^(i^d))|0,h=(s<<5|s>>>27)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1454113458|0)+t[5]|0)+(r^(o|~l))|0,h=(s<<5|s>>>27)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=(n+t[10]|0)+(c^(i^d))|0,h=(s<<12|s>>>20)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1454113458|0)+t[9]|0)+(r^(o|~l))|0,h=(s<<11|s>>>21)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=(n+t[4]|0)+(c^(i^d))|0,h=(s<<9|s>>>23)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1454113458|0)+t[7]|0)+(r^(o|~l))|0,h=(s<<6|s>>>26)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=(n+t[1]|0)+(c^(i^d))|0,h=(s<<12|s>>>20)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1454113458|0)+t[12]|0)+(r^(o|~l))|0,h=(s<<8|s>>>24)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=(n+t[5]|0)+(c^(i^d))|0,h=(s<<5|s>>>27)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1454113458|0)+t[2]|0)+(r^(o|~l))|0,h=(s<<13|s>>>19)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=(n+t[8]|0)+(c^(i^d))|0,h=(s<<14|s>>>18)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1454113458|0)+t[10]|0)+(r^(o|~l))|0,h=(s<<12|s>>>20)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=(n+t[7]|0)+(c^(i^d))|0,h=(s<<6|s>>>26)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1454113458|0)+t[14]|0)+(r^(o|~l))|0,h=(s<<5|s>>>27)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=(n+t[6]|0)+(c^(i^d))|0,h=(s<<8|s>>>24)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1454113458|0)+t[1]|0)+(r^(o|~l))|0,h=(s<<12|s>>>20)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=(n+t[2]|0)+(c^(i^d))|0,h=(s<<13|s>>>19)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1454113458|0)+t[3]|0)+(r^(o|~l))|0,h=(s<<13|s>>>19)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=(n+t[13]|0)+(c^(i^d))|0,h=(s<<6|s>>>26)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1454113458|0)+t[8]|0)+(r^(o|~l))|0,h=(s<<14|s>>>18)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=(n+t[14]|0)+(c^(i^d))|0,h=(s<<5|s>>>27)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1454113458|0)+t[11]|0)+(r^(o|~l))|0,h=(s<<11|s>>>21)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=(n+t[0]|0)+(c^(i^d))|0,h=(s<<15|s>>>17)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1454113458|0)+t[6]|0)+(r^(o|~l))|0,h=(s<<8|s>>>24)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=(n+t[3]|0)+(c^(i^d))|0,h=(s<<13|s>>>19)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1454113458|0)+t[15]|0)+(r^(o|~l))|0,h=(s<<5|s>>>27)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=(n+t[9]|0)+(c^(i^d))|0,h=(s<<11|s>>>21)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,s=((a+-1454113458|0)+t[13]|0)+(r^(o|~l))|0,h=(s<<6|s>>>26)+u|0,a=u,u=l,l=o<<10|o>>>22,o=r,r=h,s=(n+t[11]|0)+(c^(i^d))|0,h=(s<<11|s>>>21)+f|0,n=f,f=d,d=i<<10|i>>>22,i=c,c=h,h=(e[1]+o|0)+d|0,e[1]=(e[2]+l|0)+f|0,e[2]=(e[3]+u|0)+n|0,e[3]=(e[4]+a|0)+c|0,e[4]=(e[0]+r|0)+i|0,e[0]=h}function Yu(e,t,a,n){let r=0;for(;r+4<=t;r+=4)a[r>>>2]=e[r]|e[r+1]<<8|e[r+2]<<16|e[r+3]<<24;let c=0,o=0;for(;r<t;r++,o+=8)c|=e[r]<<o;a[r>>>2]=c|128<<o;let i=t>55;if(a[i?30:14]=t*8,n.set(xc),Eo(n,a),i){for(let d=0;d<16;d++)a[d]=a[d+16];Eo(n,a)}let l=new Uint8Array(20);for(let d=0;d<5;d++)Gu(l,4*d,n[d]);return l}function Zu(e,t){try{return Yu(e,t,kc,vc)}finally{let a=t>55?32:16;for(let n=0;n<a;n++)kc[n]=0;for(let n=0;n<5;n++)vc[n]=0}}var Ho=class extends Xt{constructor(){super(64,20,8,!0);R(this,"S",xc.slice())}get(){return this.S}_cloneInto(a){return(a||(a=new this.constructor)).S.set(this.S),this._cloneIntoMeta(a)}process(a,n){for(let r=0;r<16;r++,n+=4)Co[r]=a.getInt32(n,!0);Eo(this.S,Co)}roundClean(){for(let a=0;a<16;a++)Co[a]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let a=0;a<5;a++)this.S[a]=0}},$u=va(()=>new Ho);function Ju(e){return ka(e,119,Zu)}var Tc=Ju($u);var Lo=ha(je),No=41,Xu=100,Qu=169,Ao=2147483648,Io=e=>String(e||"").normalize("NFKD").trim().toLowerCase().split(/\s+/).join(" "),Ec=()=>Hi(fr,128),ja=e=>Bi(e,fr),Wu=e=>Tc(je(e)),Da=e=>Array.from(e,t=>t.toString(16).padStart(2,"0")).join(""),_a=e=>{let t=new Uint8Array(21);return t[0]=No,t.set(Wu(e),1),Lo.encode(t)};function Dt(e){try{let t=Lo.decode(String(e).trim());return t.length!==21||t[0]!==No&&t[0]!==Xu?null:{kind:t[0]===No?"key":"script",hash:Da(t.slice(1))}}catch{return null}}function _t(e,t="",a=0){let n=pa.fromMasterSeed(Ni(e,t)).deriveChild(Ao+88).deriveChild(Ao).deriveChild(Ao+a);return{priv:n.privateKey,address:_a(n.publicKey)}}function st(e){let t=Lo.decode(String(e).trim());if(t[0]!==Qu||!(t.length===33||t.length===34&&t[33]===1))throw new Error("This is not an HTMLCOIN private key.");let a=t.slice(1,33);return{priv:a,compressed:t.length===34,address:_a(jt.getPublicKey(a,t.length===34))}}var Hc=new TextEncoder,e0=new TextDecoder,Cc=6e5,Oo=e=>btoa(String.fromCharCode(...e)),Bo=e=>Uint8Array.from(atob(e),t=>t.charCodeAt(0));async function Ac(e,t,a){let n=await crypto.subtle.importKey("raw",Hc.encode(e.normalize("NFKC")),"PBKDF2",!1,["deriveKey"]);return crypto.subtle.deriveKey({name:"PBKDF2",hash:"SHA-256",salt:t,iterations:a},n,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"])}async function Oc(e,t){let a=crypto.getRandomValues(new Uint8Array(16)),n=crypto.getRandomValues(new Uint8Array(12)),r=await crypto.subtle.encrypt({name:"AES-GCM",iv:n},await Ac(t,a,Cc),Hc.encode(JSON.stringify(e)));return{v:1,iter:Cc,salt:Oo(a),iv:Oo(n),ct:Oo(new Uint8Array(r))}}async function ct(e,t){try{return JSON.parse(e0.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:Bo(e.iv)},await Ac(t,Bo(e.salt),e.iter),Bo(e.ct))))}catch{throw new Error("Wrong password.")}}var an=function(e,t){let r=e,c=Hn[t],o=null,i=0,l=null,d=[],u={},f=function(H,I){i=r*4+17,o=(function(T){let A=new Array(T);for(let M=0;M<T;M+=1){A[M]=new Array(T);for(let U=0;U<T;U+=1)A[M][U]=null}return A})(i),s(0,0),s(i-7,0),s(0,i-7),k(),y(),b(H,I),r>=7&&C(H),l==null&&(l=ee(r,c,d)),O(l,I)},s=function(H,I){for(let T=-1;T<=7;T+=1)if(!(H+T<=-1||i<=H+T))for(let A=-1;A<=7;A+=1)I+A<=-1||i<=I+A||(0<=T&&T<=6&&(A==0||A==6)||0<=A&&A<=6&&(T==0||T==6)||2<=T&&T<=4&&2<=A&&A<=4?o[H+T][I+A]=!0:o[H+T][I+A]=!1)},h=function(){let H=0,I=0;for(let T=0;T<8;T+=1){f(!0,T);let A=Tt.getLostPoint(u);(T==0||H>A)&&(H=A,I=T)}return I},y=function(){for(let H=8;H<i-8;H+=1)o[H][6]==null&&(o[H][6]=H%2==0);for(let H=8;H<i-8;H+=1)o[6][H]==null&&(o[6][H]=H%2==0)},k=function(){let H=Tt.getPatternPosition(r);for(let I=0;I<H.length;I+=1)for(let T=0;T<H.length;T+=1){let A=H[I],M=H[T];if(o[A][M]==null)for(let U=-2;U<=2;U+=1)for(let W=-2;W<=2;W+=1)U==-2||U==2||W==-2||W==2||U==0&&W==0?o[A+U][M+W]=!0:o[A+U][M+W]=!1}},C=function(H){let I=Tt.getBCHTypeNumber(r);for(let T=0;T<18;T+=1){let A=!H&&(I>>T&1)==1;o[Math.floor(T/3)][T%3+i-8-3]=A}for(let T=0;T<18;T+=1){let A=!H&&(I>>T&1)==1;o[T%3+i-8-3][Math.floor(T/3)]=A}},b=function(H,I){let T=c<<3|I,A=Tt.getBCHTypeInfo(T);for(let M=0;M<15;M+=1){let U=!H&&(A>>M&1)==1;M<6?o[M][8]=U:M<8?o[M+1][8]=U:o[i-15+M][8]=U}for(let M=0;M<15;M+=1){let U=!H&&(A>>M&1)==1;M<8?o[8][i-M-1]=U:M<9?o[8][15-M-1+1]=U:o[8][15-M-1]=U}o[i-8][8]=!H},O=function(H,I){let T=-1,A=i-1,M=7,U=0,W=Tt.getMaskFunction(I);for(let ne=i-1;ne>0;ne-=2)for(ne==6&&(ne-=1);;){for(let ae=0;ae<2;ae+=1)if(o[A][ne-ae]==null){let G=!1;U<H.length&&(G=(H[U]>>>M&1)==1),W(A,ne-ae)&&(G=!G),o[A][ne-ae]=G,M-=1,M==-1&&(U+=1,M=7)}if(A+=T,A<0||i<=A){A-=T,T=-T;break}}},j=function(H,I){let T=0,A=0,M=0,U=new Array(I.length),W=new Array(I.length);for(let V=0;V<I.length;V+=1){let Q=I[V].dataCount,X=I[V].totalCount-Q;A=Math.max(A,Q),M=Math.max(M,X),U[V]=new Array(Q);for(let m=0;m<U[V].length;m+=1)U[V][m]=255&H.getBuffer()[m+T];T+=Q;let ce=Tt.getErrorCorrectPolynomial(X),L=An(U[V],ce.getLength()-1).mod(ce);W[V]=new Array(ce.getLength()-1);for(let m=0;m<W[V].length;m+=1){let g=m+L.getLength()-W[V].length;W[V][m]=g>=0?L.getAt(g):0}}let ne=0;for(let V=0;V<I.length;V+=1)ne+=I[V].totalCount;let ae=new Array(ne),G=0;for(let V=0;V<A;V+=1)for(let Q=0;Q<I.length;Q+=1)V<U[Q].length&&(ae[G]=U[Q][V],G+=1);for(let V=0;V<M;V+=1)for(let Q=0;Q<I.length;Q+=1)V<W[Q].length&&(ae[G]=W[Q][V],G+=1);return ae},ee=function(H,I,T){let A=Bc.getRSBlocks(H,I),M=Nc();for(let W=0;W<T.length;W+=1){let ne=T[W];M.put(ne.getMode(),4),M.put(ne.getLength(),Tt.getLengthInBits(ne.getMode(),H)),ne.write(M)}let U=0;for(let W=0;W<A.length;W+=1)U+=A[W].dataCount;if(M.getLengthInBits()>U*8)throw"code length overflow. ("+M.getLengthInBits()+">"+U*8+")";for(M.getLengthInBits()+4<=U*8&&M.put(0,4);M.getLengthInBits()%8!=0;)M.putBit(!1);for(;!(M.getLengthInBits()>=U*8||(M.put(236,8),M.getLengthInBits()>=U*8));)M.put(17,8);return j(M,A)};u.addData=function(H,I){I=I||"Byte";let T=null;switch(I){case"Numeric":T=t0(H);break;case"Alphanumeric":T=n0(H);break;case"Byte":T=a0(H);break;case"Kanji":T=r0(H);break;default:throw"mode:"+I}d.push(T),l=null},u.isDark=function(H,I){if(H<0||i<=H||I<0||i<=I)throw H+","+I;return o[H][I]},u.getModuleCount=function(){return i},u.make=function(){if(r<1){let H=1;for(;H<40;H++){let I=Bc.getRSBlocks(H,c),T=Nc();for(let M=0;M<d.length;M++){let U=d[M];T.put(U.getMode(),4),T.put(U.getLength(),Tt.getLengthInBits(U.getMode(),H)),U.write(T)}let A=0;for(let M=0;M<I.length;M++)A+=I[M].dataCount;if(T.getLengthInBits()<=A*8)break}r=H}f(!1,h())},u.createTableTag=function(H,I){H=H||2,I=typeof I>"u"?H*4:I;let T="";T+='<table style="',T+=" border-width: 0px; border-style: none;",T+=" border-collapse: collapse;",T+=" padding: 0px; margin: "+I+"px;",T+='">',T+="<tbody>";for(let A=0;A<u.getModuleCount();A+=1){T+="<tr>";for(let M=0;M<u.getModuleCount();M+=1)T+='<td style="',T+=" border-width: 0px; border-style: none;",T+=" border-collapse: collapse;",T+=" padding: 0px; margin: 0px;",T+=" width: "+H+"px;",T+=" height: "+H+"px;",T+=" background-color: ",T+=u.isDark(A,M)?"#000000":"#ffffff",T+=";",T+='"/>';T+="</tr>"}return T+="</tbody>",T+="</table>",T},u.createSvgTag=function(H,I,T,A){let M={};typeof arguments[0]=="object"&&(M=arguments[0],H=M.cellSize,I=M.margin,T=M.alt,A=M.title),H=H||2,I=typeof I>"u"?H*4:I,T=typeof T=="string"?{text:T}:T||{},T.text=T.text||null,T.id=T.text?T.id||"qrcode-description":null,A=typeof A=="string"?{text:A}:A||{},A.text=A.text||null,A.id=A.text?A.id||"qrcode-title":null;let U=u.getModuleCount()*H+I*2,W,ne,ae,G,V="",Q;for(Q="l"+H+",0 0,"+H+" -"+H+",0 0,-"+H+"z ",V+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',V+=M.scalable?"":' width="'+U+'px" height="'+U+'px"',V+=' viewBox="0 0 '+U+" "+U+'" ',V+=' preserveAspectRatio="xMinYMin meet"',V+=A.text||T.text?' role="img" aria-labelledby="'+F([A.id,T.id].join(" ").trim())+'"':"",V+=">",V+=A.text?'<title id="'+F(A.id)+'">'+F(A.text)+"</title>":"",V+=T.text?'<description id="'+F(T.id)+'">'+F(T.text)+"</description>":"",V+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',V+='<path d="',ae=0;ae<u.getModuleCount();ae+=1)for(G=ae*H+I,W=0;W<u.getModuleCount();W+=1)u.isDark(ae,W)&&(ne=W*H+I,V+="M"+ne+","+G+Q);return V+='" stroke="transparent" fill="black"/>',V+="</svg>",V},u.createDataURL=function(H,I){H=H||2,I=typeof I>"u"?H*4:I;let T=u.getModuleCount()*H+I*2,A=I,M=T-I;return c0(T,T,function(U,W){if(A<=U&&U<M&&A<=W&&W<M){let ne=Math.floor((U-A)/H),ae=Math.floor((W-A)/H);return u.isDark(ae,ne)?0:1}else return 1})},u.createImgTag=function(H,I,T){H=H||2,I=typeof I>"u"?H*4:I;let A=u.getModuleCount()*H+I*2,M="";return M+="<img",M+=' src="',M+=u.createDataURL(H,I),M+='"',M+=' width="',M+=A,M+='"',M+=' height="',M+=A,M+='"',T&&(M+=' alt="',M+=F(T),M+='"'),M+="/>",M};let F=function(H){let I="";for(let T=0;T<H.length;T+=1){let A=H.charAt(T);switch(A){case"<":I+="&lt;";break;case">":I+="&gt;";break;case"&":I+="&amp;";break;case'"':I+="&quot;";break;default:I+=A;break}}return I},te=function(H){H=typeof H>"u"?2:H;let T=u.getModuleCount()*1+H*2,A=H,M=T-H,U,W,ne,ae,G,V={"██":"█","█ ":"▀"," █":"▄","  ":" "},Q={"██":"▀","█ ":"▀"," █":" ","  ":" "},X="";for(U=0;U<T;U+=2){for(ne=Math.floor((U-A)/1),ae=Math.floor((U+1-A)/1),W=0;W<T;W+=1)G="█",A<=W&&W<M&&A<=U&&U<M&&u.isDark(ne,Math.floor((W-A)/1))&&(G=" "),A<=W&&W<M&&A<=U+1&&U+1<M&&u.isDark(ae,Math.floor((W-A)/1))?G+=" ":G+="█",X+=H<1&&U+1>=M?Q[G]:V[G];X+=`
`}return T%2&&H>0?X.substring(0,X.length-T-1)+Array(T+1).join("▀"):X.substring(0,X.length-1)};return u.createASCII=function(H,I){if(H=H||1,H<2)return te(I);H-=1,I=typeof I>"u"?H*2:I;let T=u.getModuleCount()*H+I*2,A=I,M=T-I,U,W,ne,ae,G=Array(H+1).join("██"),V=Array(H+1).join("  "),Q="",X="";for(U=0;U<T;U+=1){for(ne=Math.floor((U-A)/H),X="",W=0;W<T;W+=1)ae=1,A<=W&&W<M&&A<=U&&U<M&&u.isDark(ne,Math.floor((W-A)/H))&&(ae=0),X+=ae?G:V;for(ne=0;ne<H;ne+=1)Q+=X+`
`}return Q.substring(0,Q.length-1)},u.renderTo2dContext=function(H,I){I=I||2;let T=u.getModuleCount();for(let A=0;A<T;A++)for(let M=0;M<T;M++)H.fillStyle=u.isDark(A,M)?"black":"white",H.fillRect(M*I,A*I,I,I)},u};an.stringToBytes=function(e){let t=[];for(let a=0;a<e.length;a+=1){let n=e.charCodeAt(a);t.push(n&255)}return t};an.createStringToBytes=function(e,t){let a=(function(){let r=i0(e),c=function(){let l=r.read();if(l==-1)throw"eof";return l},o=0,i={};for(;;){let l=r.read();if(l==-1)break;let d=c(),u=c(),f=c(),s=String.fromCharCode(l<<8|d),h=u<<8|f;i[s]=h,o+=1}if(o!=t)throw o+" != "+t;return i})(),n=63;return function(r){let c=[];for(let o=0;o<r.length;o+=1){let i=r.charCodeAt(o);if(i<128)c.push(i);else{let l=a[r.charAt(o)];typeof l=="number"?(l&255)==l?c.push(l):(c.push(l>>>8),c.push(l&255)):c.push(n)}}return c}};var Ee={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},Hn={L:1,M:0,Q:3,H:2},xt={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},Tt=(function(){let e=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,a=7973,n=21522,r={},c=function(o){let i=0;for(;o!=0;)i+=1,o>>>=1;return i};return r.getBCHTypeInfo=function(o){let i=o<<10;for(;c(i)-c(t)>=0;)i^=t<<c(i)-c(t);return(o<<10|i)^n},r.getBCHTypeNumber=function(o){let i=o<<12;for(;c(i)-c(a)>=0;)i^=a<<c(i)-c(a);return o<<12|i},r.getPatternPosition=function(o){return e[o-1]},r.getMaskFunction=function(o){switch(o){case xt.PATTERN000:return function(i,l){return(i+l)%2==0};case xt.PATTERN001:return function(i,l){return i%2==0};case xt.PATTERN010:return function(i,l){return l%3==0};case xt.PATTERN011:return function(i,l){return(i+l)%3==0};case xt.PATTERN100:return function(i,l){return(Math.floor(i/2)+Math.floor(l/3))%2==0};case xt.PATTERN101:return function(i,l){return i*l%2+i*l%3==0};case xt.PATTERN110:return function(i,l){return(i*l%2+i*l%3)%2==0};case xt.PATTERN111:return function(i,l){return(i*l%3+(i+l)%2)%2==0};default:throw"bad maskPattern:"+o}},r.getErrorCorrectPolynomial=function(o){let i=An([1],0);for(let l=0;l<o;l+=1)i=i.multiply(An([1,Ct.gexp(l)],0));return i},r.getLengthInBits=function(o,i){if(1<=i&&i<10)switch(o){case Ee.MODE_NUMBER:return 10;case Ee.MODE_ALPHA_NUM:return 9;case Ee.MODE_8BIT_BYTE:return 8;case Ee.MODE_KANJI:return 8;default:throw"mode:"+o}else if(i<27)switch(o){case Ee.MODE_NUMBER:return 12;case Ee.MODE_ALPHA_NUM:return 11;case Ee.MODE_8BIT_BYTE:return 16;case Ee.MODE_KANJI:return 10;default:throw"mode:"+o}else if(i<41)switch(o){case Ee.MODE_NUMBER:return 14;case Ee.MODE_ALPHA_NUM:return 13;case Ee.MODE_8BIT_BYTE:return 16;case Ee.MODE_KANJI:return 12;default:throw"mode:"+o}else throw"type:"+i},r.getLostPoint=function(o){let i=o.getModuleCount(),l=0;for(let f=0;f<i;f+=1)for(let s=0;s<i;s+=1){let h=0,y=o.isDark(f,s);for(let k=-1;k<=1;k+=1)if(!(f+k<0||i<=f+k))for(let C=-1;C<=1;C+=1)s+C<0||i<=s+C||k==0&&C==0||y==o.isDark(f+k,s+C)&&(h+=1);h>5&&(l+=3+h-5)}for(let f=0;f<i-1;f+=1)for(let s=0;s<i-1;s+=1){let h=0;o.isDark(f,s)&&(h+=1),o.isDark(f+1,s)&&(h+=1),o.isDark(f,s+1)&&(h+=1),o.isDark(f+1,s+1)&&(h+=1),(h==0||h==4)&&(l+=3)}for(let f=0;f<i;f+=1)for(let s=0;s<i-6;s+=1)o.isDark(f,s)&&!o.isDark(f,s+1)&&o.isDark(f,s+2)&&o.isDark(f,s+3)&&o.isDark(f,s+4)&&!o.isDark(f,s+5)&&o.isDark(f,s+6)&&(l+=40);for(let f=0;f<i;f+=1)for(let s=0;s<i-6;s+=1)o.isDark(s,f)&&!o.isDark(s+1,f)&&o.isDark(s+2,f)&&o.isDark(s+3,f)&&o.isDark(s+4,f)&&!o.isDark(s+5,f)&&o.isDark(s+6,f)&&(l+=40);let d=0;for(let f=0;f<i;f+=1)for(let s=0;s<i;s+=1)o.isDark(s,f)&&(d+=1);let u=Math.abs(100*d/i/i-50)/5;return l+=u*10,l},r})(),Ct=(function(){let e=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)e[n]=1<<n;for(let n=8;n<256;n+=1)e[n]=e[n-4]^e[n-5]^e[n-6]^e[n-8];for(let n=0;n<255;n+=1)t[e[n]]=n;let a={};return a.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},a.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return e[n]},a})(),An=function(e,t){if(typeof e.length>"u")throw e.length+"/"+t;let a=(function(){let r=0;for(;r<e.length&&e[r]==0;)r+=1;let c=new Array(e.length-r+t);for(let o=0;o<e.length-r;o+=1)c[o]=e[o+r];return c})(),n={};return n.getAt=function(r){return a[r]},n.getLength=function(){return a.length},n.multiply=function(r){let c=new Array(n.getLength()+r.getLength()-1);for(let o=0;o<n.getLength();o+=1)for(let i=0;i<r.getLength();i+=1)c[o+i]^=Ct.gexp(Ct.glog(n.getAt(o))+Ct.glog(r.getAt(i)));return An(c,0)},n.mod=function(r){if(n.getLength()-r.getLength()<0)return n;let c=Ct.glog(n.getAt(0))-Ct.glog(r.getAt(0)),o=new Array(n.getLength());for(let i=0;i<n.getLength();i+=1)o[i]=n.getAt(i);for(let i=0;i<r.getLength();i+=1)o[i]^=Ct.gexp(Ct.glog(r.getAt(i))+c);return An(o,0).mod(r)},n},Bc=(function(){let e=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(r,c){let o={};return o.totalCount=r,o.dataCount=c,o},a={},n=function(r,c){switch(c){case Hn.L:return e[(r-1)*4+0];case Hn.M:return e[(r-1)*4+1];case Hn.Q:return e[(r-1)*4+2];case Hn.H:return e[(r-1)*4+3];default:return}};return a.getRSBlocks=function(r,c){let o=n(r,c);if(typeof o>"u")throw"bad rs block @ typeNumber:"+r+"/errorCorrectionLevel:"+c;let i=o.length/3,l=[];for(let d=0;d<i;d+=1){let u=o[d*3+0],f=o[d*3+1],s=o[d*3+2];for(let h=0;h<u;h+=1)l.push(t(f,s))}return l},a})(),Nc=function(){let e=[],t=0,a={};return a.getBuffer=function(){return e},a.getAt=function(n){let r=Math.floor(n/8);return(e[r]>>>7-n%8&1)==1},a.put=function(n,r){for(let c=0;c<r;c+=1)a.putBit((n>>>r-c-1&1)==1)},a.getLengthInBits=function(){return t},a.putBit=function(n){let r=Math.floor(t/8);e.length<=r&&e.push(0),n&&(e[r]|=128>>>t%8),t+=1},a},t0=function(e){let t=Ee.MODE_NUMBER,a=e,n={};n.getMode=function(){return t},n.getLength=function(o){return a.length},n.write=function(o){let i=a,l=0;for(;l+2<i.length;)o.put(r(i.substring(l,l+3)),10),l+=3;l<i.length&&(i.length-l==1?o.put(r(i.substring(l,l+1)),4):i.length-l==2&&o.put(r(i.substring(l,l+2)),7))};let r=function(o){let i=0;for(let l=0;l<o.length;l+=1)i=i*10+c(o.charAt(l));return i},c=function(o){if("0"<=o&&o<="9")return o.charCodeAt(0)-48;throw"illegal char :"+o};return n},n0=function(e){let t=Ee.MODE_ALPHA_NUM,a=e,n={};n.getMode=function(){return t},n.getLength=function(c){return a.length},n.write=function(c){let o=a,i=0;for(;i+1<o.length;)c.put(r(o.charAt(i))*45+r(o.charAt(i+1)),11),i+=2;i<o.length&&c.put(r(o.charAt(i)),6)};let r=function(c){if("0"<=c&&c<="9")return c.charCodeAt(0)-48;if("A"<=c&&c<="Z")return c.charCodeAt(0)-65+10;switch(c){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+c}};return n},a0=function(e){let t=Ee.MODE_8BIT_BYTE,a=e,n=an.stringToBytes(e),r={};return r.getMode=function(){return t},r.getLength=function(c){return n.length},r.write=function(c){for(let o=0;o<n.length;o+=1)c.put(n[o],8)},r},r0=function(e){let t=Ee.MODE_KANJI,a=e,n=an.stringToBytes;(function(o,i){let l=n(o);if(l.length!=2||(l[0]<<8|l[1])!=i)throw"sjis not supported."})("友",38726);let r=n(e),c={};return c.getMode=function(){return t},c.getLength=function(o){return~~(r.length/2)},c.write=function(o){let i=r,l=0;for(;l+1<i.length;){let d=(255&i[l])<<8|255&i[l+1];if(33088<=d&&d<=40956)d-=33088;else if(57408<=d&&d<=60351)d-=49472;else throw"illegal char at "+(l+1)+"/"+d;d=(d>>>8&255)*192+(d&255),o.put(d,13),l+=2}if(l<i.length)throw"illegal char at "+(l+1)},c},Lc=function(){let e=[],t={};return t.writeByte=function(a){e.push(a&255)},t.writeShort=function(a){t.writeByte(a),t.writeByte(a>>>8)},t.writeBytes=function(a,n,r){n=n||0,r=r||a.length;for(let c=0;c<r;c+=1)t.writeByte(a[c+n])},t.writeString=function(a){for(let n=0;n<a.length;n+=1)t.writeByte(a.charCodeAt(n))},t.toByteArray=function(){return e},t.toString=function(){let a="";a+="[";for(let n=0;n<e.length;n+=1)n>0&&(a+=","),a+=e[n];return a+="]",a},t},o0=function(){let e=0,t=0,a=0,n="",r={},c=function(i){n+=String.fromCharCode(o(i&63))},o=function(i){if(i<0)throw"n:"+i;if(i<26)return 65+i;if(i<52)return 97+(i-26);if(i<62)return 48+(i-52);if(i==62)return 43;if(i==63)return 47;throw"n:"+i};return r.writeByte=function(i){for(e=e<<8|i&255,t+=8,a+=1;t>=6;)c(e>>>t-6),t-=6},r.flush=function(){if(t>0&&(c(e<<6-t),e=0,t=0),a%3!=0){let i=3-a%3;for(let l=0;l<i;l+=1)n+="="}},r.toString=function(){return n},r},i0=function(e){let t=e,a=0,n=0,r=0,c={};c.read=function(){for(;r<8;){if(a>=t.length){if(r==0)return-1;throw"unexpected end of file./"+r}let l=t.charAt(a);if(a+=1,l=="=")return r=0,-1;if(l.match(/^\s$/))continue;n=n<<6|o(l.charCodeAt(0)),r+=6}let i=n>>>r-8&255;return r-=8,i};let o=function(i){if(65<=i&&i<=90)return i-65;if(97<=i&&i<=122)return i-97+26;if(48<=i&&i<=57)return i-48+52;if(i==43)return 62;if(i==47)return 63;throw"c:"+i};return c},s0=function(e,t){let a=e,n=t,r=new Array(e*t),c={};c.setPixel=function(d,u,f){r[u*a+d]=f},c.write=function(d){d.writeString("GIF87a"),d.writeShort(a),d.writeShort(n),d.writeByte(128),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(255),d.writeByte(255),d.writeByte(255),d.writeString(","),d.writeShort(0),d.writeShort(0),d.writeShort(a),d.writeShort(n),d.writeByte(0);let u=2,f=i(u);d.writeByte(u);let s=0;for(;f.length-s>255;)d.writeByte(255),d.writeBytes(f,s,255),s+=255;d.writeByte(f.length-s),d.writeBytes(f,s,f.length-s),d.writeByte(0),d.writeString(";")};let o=function(d){let u=d,f=0,s=0,h={};return h.write=function(y,k){if(y>>>k)throw"length over";for(;f+k>=8;)u.writeByte(255&(y<<f|s)),k-=8-f,y>>>=8-f,s=0,f=0;s=y<<f|s,f=f+k},h.flush=function(){f>0&&u.writeByte(s)},h},i=function(d){let u=1<<d,f=(1<<d)+1,s=d+1,h=l();for(let O=0;O<u;O+=1)h.add(String.fromCharCode(O));h.add(String.fromCharCode(u)),h.add(String.fromCharCode(f));let y=Lc(),k=o(y);k.write(u,s);let C=0,b=String.fromCharCode(r[C]);for(C+=1;C<r.length;){let O=String.fromCharCode(r[C]);C+=1,h.contains(b+O)?b=b+O:(k.write(h.indexOf(b),s),h.size()<4095&&(h.size()==1<<s&&(s+=1),h.add(b+O)),b=O)}return k.write(h.indexOf(b),s),k.write(f,s),k.flush(),y.toByteArray()},l=function(){let d={},u=0,f={};return f.add=function(s){if(f.contains(s))throw"dup key:"+s;d[s]=u,u+=1},f.size=function(){return u},f.indexOf=function(s){return d[s]},f.contains=function(s){return typeof d[s]<"u"},f};return c},c0=function(e,t,a){let n=s0(e,t);for(let i=0;i<t;i+=1)for(let l=0;l<e;l+=1)n.setPixel(l,i,a(l,i));let r=Lc();n.write(r);let c=o0(),o=r.toByteArray();for(let i=0;i<o.length;i+=1)c.writeByte(o[i]);return c.flush(),"data:image/gif;base64,"+c},Ic=an,wp=an.stringToBytes;function Ie(e,t){e=String(e);let a=e[0]==="-";a&&(e=e.slice(1)),e=e.padStart(t+1,"0");let n=e.slice(0,e.length-t),r=t?e.slice(-t).replace(/0+$/,""):"";return(a?"-":"")+n.replace(/\B(?=(\d{3})+$)/g,",")+(r?"."+r:"")}var qa=`Home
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
`;var Mc=`Simula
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
Puwede kang tumanggap at tumingin ng coin. Hindi pa bukas ang pagpapadala. Huwag munang maglipat ng malaking halaga rito.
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
Hindi pa bukas ang pagpapadala. Sinusubukan muna namin ito.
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
Wala pang balita.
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
Botohan
Gumawa ng mga panukala at bumoto gamit ang iyong wallet.
Bagong panukala
Bukas sa pagboto
Tapos na ang botohan
Hindi tinanggap ng team
Magtatapos sa {0}
{0} wallet ang bumoto
Oo
Hindi
Walang pinapanigan
Ang boto mo
Pumirma at bumoto
Pumili ng isang sagot.
Naitala na ang boto mo. Puwede mo itong baguhin hanggang sa katapusan.
Nakikita ng lahat ang address, balanse at boto mo.
Bawat boto ay binibilang ayon sa balanse ng HTML sa block {0}.
Bibilangin ang mga balanse kapag naabot ng node namin ang block na ito.
Hanggang {0} HTML lang ang bilang ng isang wallet. Hindi bababa sa {1} wallet na may HTML ang dapat bumoto.
Resulta: {0}
Kulang ang mga wallet na bumoto.
Tabla ang botohan.
Ang team ang magpapasya kung paano isasagawa ang resulta. Walang coin na gagalaw sa pagboto.
Ano ang dapat pagpasyahan?
Mga pagpipilian, isa bawat linya. Iwanang blangko para sa Oo, Hindi at Walang pinapanigan.
Mga araw ng pagboto
Ipadala ang panukala
Sinusuri ng team ang panukala bago buksan ang botohan.
Wala pang panukala.
Sarado na ang pagboto sa panukalang ito.
May 2 ka nang panukalang naghihintay.
Sino ang bumoto
Gumamit ng 2 hanggang 6 na magkakaibang pagpipilian.
Lahat ng boto na may pirma
Launchpad
Gumawa ng sarili mong HRC20 token pagkatapos suriin ng team ang proyekto mo.
Bagong token
Mga token ko
Pangalan ng token
Simbolo
Mga decimal
Mapupunta sa wallet mo ang lahat ng token. Hindi nagbabago ang supply: walang makakadagdag, makakapigil ng paglilipat o makakabawi ng token.
Ipadala para suriin
Huwag bumili ng token dahil lang nakalista ito rito. Puwedeng mawala ang buong halaga ng mga token.
Hindi pa nagagawa
Nagawa na ang token
Naghihintay sa network
Gawin ang token
Magbubukas ang paggawa ng token kapag natapos ng node namin ang pagkopya ng chain.
Bayad sa team
Bayad sa network, hanggang
Babayaran mo
Babalik sa wallet mo ang hindi nagamit na gas pagkalipas ng ilang block.
Kulang ang HTML sa wallet mo.
Hanggang 3 bukas na proyekto lang ang puwede.
Gumamit ng 3 hanggang 30 letrang Ingles o numero para sa pangalan.
Gumamit ng 2 hanggang 8 letrang Ingles o numero para sa simbolo.
May gumagamit na ng simbolong ito.
Isulat ang supply bilang buong numero.
Hindi nagtagumpay ang huling subok. Walang nagawang token, pero nagamit ang bayad sa network.
Wala pang token dito.
Source code ng contract
Gumawa
Hindi ito tinanggap ng network. Walang nagawang token.
Susuriin muli ng team ang proyekto pagkatapos ng pagbabago.
I-edit
Malapit na
Magdadala kami ng launchpad sa HTMLCOIN. Dito magsisimula ang mga bagong HRC20 token.
Puwedeng ilarawan ng sinuman ang isang token: pangalan, simbolo, supply at layunin.
Sinusuri ng team ang bawat proyekto bago ito lumabas.
Kasabay ng launchpad, magsisimula kami ng DAO, isang decentralised autonomous organisation. Sama-samang magpapasya ang komunidad tungkol sa HTMLCOIN.
Gumagawa ang mga miyembro ng panukala tungkol sa kinabukasan ng HTMLCOIN.
Bumoboto ka gamit ang wallet mo. Libre ito at walang coin na gagalaw.
Mas mabigat ang boto kapag mas maraming HTML, na may hangganan sa bawat wallet.
May pirma at nakikita ng lahat ang bawat boto, kaya masusuri ng sinuman ang resulta.
Iaanunsyo sa balita ang petsa ng pagbubukas.
Malapit na: ang launchpad at DAO ng HTMLCOIN
Ano ang handa na sa HTMLCOIN Hub
Wallet: buksan ang luma o gumawa ng bago, at tingnan ang balanse mong HTML at HRC20.
Market: mag-alok ng serbisyo, maghanap ng trabaho at magbenta, na may order, pribadong chat at review.
Digital card at profile ng alaga na may link at QR code.
Lucky Spin: libreng round kasama ang ibang miyembro.
Telegram bot: ang buong hub bilang app, na may balanse at abiso ng order.
Aklat ng tulong, paghahanap sa site, white paper at suporta, sa 18 wika.
Kinokopya ng node namin ang chain. Magbubukas ang pagpapadala ng coin kapag nasubukan na namin ito.
Aklat ng tulong
Maghanap sa tulong, mga pahina, token at listing
Walang nakita. Sumubok ng ibang salita o magtanong sa support.
Magbasa pa
Magandang balita: tumatakbo ang chain ng HTMLCOIN
Nagpatuloy ang ibang node. Noong Disyembre 25, 2026, lumampas ang network sa block 4,357,620, at may dumarating pa ring bagong block halos bawat minuto.
Iilang node lang ang alam naming napapanahon. Kailangan ng chain ng mas maraming hiwalay na node, miner at staker.
`;var Sc=`ہوم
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
آپ کوائن وصول کر سکتے اور دیکھ سکتے ہیں۔ بھیجنا ابھی نہیں کھلا۔ ابھی یہاں بڑی رقم نہ لائیں۔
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
بھیجنا ابھی نہیں کھلا۔ ہم پہلے اسے آزما رہے ہیں۔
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
ابھی کوئی خبر نہیں۔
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
ووٹنگ
تجویز دیں اور اپنے والٹ سے ووٹ دیں۔
نئی تجویز
ووٹنگ کھلی ہے
ووٹنگ ختم ہو گئی
ٹیم نے منظور نہیں کی
{0} کو ختم ہوگی
{0} والٹس نے ووٹ دیا
ہاں
نہیں
غیر جانبدار
آپ کا ووٹ
دستخط کریں اور ووٹ دیں
ایک جواب چنیں۔
آپ کا ووٹ محفوظ ہے۔ آپ اسے آخر تک بدل سکتے ہیں۔
آپ کا ایڈریس، بیلنس اور ووٹ سب دیکھ سکتے ہیں۔
ہر ووٹ کا وزن بلاک {0} پر HTML بیلنس سے ہوتا ہے۔
بیلنس تب گنے جائیں گے جب ہمارا نوڈ اس بلاک تک پہنچے گا۔
ایک والٹ زیادہ سے زیادہ {0} HTML تک گنا جاتا ہے۔ HTML والے کم از کم {1} والٹس کا ووٹ ضروری ہے۔
نتیجہ: {0}
کافی والٹس نے ووٹ نہیں دیا۔
ووٹ برابر رہے۔
نتیجے پر عمل کیسے ہو، یہ ٹیم طے کرتی ہے۔ ووٹ سے کوئی کوائن نہیں ہلتا۔
کس بات کا فیصلہ ہونا چاہیے؟
جوابات، ہر لائن میں ایک۔ ہاں، نہیں اور غیر جانبدار کے لیے خالی چھوڑ دیں۔
ووٹنگ کے دن
تجویز بھیجیں
ووٹنگ کھلنے سے پہلے ٹیم تجویز دیکھتی ہے۔
ابھی کوئی تجویز نہیں۔
اس تجویز پر ووٹنگ بند ہے۔
آپ کی 2 تجاویز پہلے سے انتظار میں ہیں۔
کس نے ووٹ دیا
2 سے 6 مختلف جوابات لکھیں۔
دستخط کے ساتھ تمام ووٹ
لانچ پیڈ
ٹیم کے پروجیکٹ دیکھنے کے بعد اپنا HRC20 ٹوکن بنائیں۔
نیا ٹوکن
میرے ٹوکن
ٹوکن کا نام
علامت
اعشاریہ ہندسے
تمام ٹوکن آپ کے والٹ میں جائیں گے۔ سپلائی مقرر ہے: کوئی مزید نہیں بنا سکتا، منتقلی نہیں روک سکتا، نہ ٹوکن واپس لے سکتا ہے۔
جانچ کے لیے بھیجیں
کوئی ٹوکن صرف اس لیے نہ خریدیں کہ وہ یہاں درج ہے۔ ٹوکن کی پوری قیمت ختم ہو سکتی ہے۔
ابھی نہیں بنا
ٹوکن بن گیا
نیٹ ورک کا انتظار ہے
ٹوکن بنائیں
ٹوکن بنانا تب کھلے گا جب ہمارا نوڈ چین کی کاپی مکمل کر لے گا۔
ٹیم کی فیس
نیٹ ورک فیس، زیادہ سے زیادہ
آپ ادا کریں گے
بچی ہوئی گیس کچھ بلاکس کے بعد آپ کے والٹ میں واپس آ جاتی ہے۔
آپ کے والٹ میں کافی HTML نہیں ہے۔
آپ زیادہ سے زیادہ 3 کھلے پروجیکٹ رکھ سکتے ہیں۔
نام کے لیے 3 سے 30 انگریزی حروف یا ہندسے استعمال کریں۔
علامت کے لیے 2 سے 8 انگریزی حروف یا ہندسے استعمال کریں۔
یہ علامت پہلے سے استعمال میں ہے۔
سپلائی پورے عدد میں لکھیں۔
پچھلی کوشش ناکام رہی۔ ٹوکن نہیں بنا، لیکن نیٹ ورک فیس لگ گئی۔
یہاں ابھی کوئی ٹوکن نہیں۔
کنٹریکٹ کا سورس کوڈ
بنانے والا
نیٹ ورک نے اسے قبول نہیں کیا۔ ٹوکن نہیں بنا۔
تبدیلی کے بعد ٹیم پروجیکٹ کو دوبارہ دیکھتی ہے۔
تبدیل کریں
جلد آ رہا ہے
ہم HTMLCOIN پر لانچ پیڈ لا رہے ہیں۔ نئے HRC20 ٹوکن یہیں سے شروع ہوں گے۔
کوئی بھی ٹوکن کی تفصیل دے سکتا ہے: نام، علامت، سپلائی اور مقصد۔
سامنے آنے سے پہلے ٹیم ہر پروجیکٹ دیکھتی ہے۔
لانچ پیڈ کے ساتھ ہم DAO شروع کریں گے، یعنی ڈی سنٹرلائزڈ آٹونومس آرگنائزیشن۔ HTMLCOIN کے فیصلے کمیونٹی مل کر کرے گی۔
ممبرز HTMLCOIN کے مستقبل کے بارے میں تجاویز دیتے ہیں۔
آپ اپنے والٹ سے ووٹ دیتے ہیں۔ یہ مفت ہے اور کوئی کوائن نہیں ہلتا۔
زیادہ HTML سے ووٹ کا وزن بڑھتا ہے، ہر والٹ کی ایک حد کے ساتھ۔
ہر ووٹ پر دستخط ہوتے ہیں اور وہ سب کے سامنے ہوتا ہے، اس لیے کوئی بھی نتیجہ چیک کر سکتا ہے۔
کھلنے کی تاریخ خبروں میں بتائی جائے گی۔
جلد آ رہا ہے: HTMLCOIN کا لانچ پیڈ اور DAO
HTMLCOIN ہب میں کیا تیار ہے
والٹ: پرانا والٹ کھولیں یا نیا بنائیں، اور اپنا HTML اور HRC20 بیلنس دیکھیں۔
مارکیٹ: سروس دیں، کام ڈھونڈیں اور چیزیں بیچیں، آرڈر، نجی چیٹ اور ریویو کے ساتھ۔
لنک اور QR کوڈ کے ساتھ ڈیجیٹل کارڈ اور پالتو جانوروں کی پروفائل۔
لکی اسپن: دوسرے ممبرز کے ساتھ مفت راؤنڈ۔
ٹیلیگرام بوٹ: پورا ہب ایک ایپ کی طرح، بیلنس اور آرڈر کی اطلاع کے ساتھ۔
مدد کی کتاب، سائٹ میں تلاش، وائٹ پیپر اور سپورٹ، 18 زبانوں میں۔
ہمارا نوڈ چین کاپی کر رہا ہے۔ کوائن بھیجنا آزمائش کے بعد کھلے گا۔
مدد کی کتاب
مدد، صفحات، ٹوکن اور لسٹنگ میں تلاش کریں
کچھ نہیں ملا۔ کوئی اور لفظ آزمائیں یا سپورٹ سے پوچھیں۔
مزید پڑھیں
اچھی خبر: HTMLCOIN چین چل رہی ہے
دوسرے نوڈ چلتے رہے۔ 25 دسمبر 2026 کو نیٹ ورک بلاک 4,357,620 سے آگے نکل چکا تھا، اور اب بھی تقریباً ہر منٹ نیا بلاک آتا ہے۔
ہمیں صرف چند تازہ نوڈز کا علم ہے۔ چین کو مزید آزاد نوڈز، مائنرز اور سٹیکرز چاہییں۔
`;var Rc=`होम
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
आप कॉइन पा सकते और देख सकते हैं। भेजना अभी नहीं खुला है। अभी यहाँ बड़ी रकम न लाएँ।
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
भेजना अभी नहीं खुला है। हम पहले इसे परख रहे हैं।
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
अभी कोई समाचार नहीं।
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
मतदान
प्रस्ताव दें और अपने वॉलेट से वोट करें।
नया प्रस्ताव
मतदान खुला है
मतदान समाप्त हो गया
टीम ने स्वीकार नहीं किया
{0} को समाप्त होगा
{0} वॉलेट ने वोट दिया
हाँ
नहीं
तटस्थ
आपका वोट
हस्ताक्षर करें और वोट दें
एक जवाब चुनें।
आपका वोट सहेज लिया गया है। आप इसे अंत तक बदल सकते हैं।
आपका पता, बैलेंस और वोट सब देख सकते हैं।
हर वोट का वज़न ब्लॉक {0} पर HTML बैलेंस से होता है।
बैलेंस तब गिने जाएँगे जब हमारा नोड इस ब्लॉक तक पहुँचेगा।
एक वॉलेट ज़्यादा से ज़्यादा {0} HTML तक गिना जाता है। HTML वाले कम से कम {1} वॉलेट का वोट ज़रूरी है।
नतीजा: {0}
पर्याप्त वॉलेट ने वोट नहीं दिया।
वोट बराबर रहे।
नतीजे पर अमल कैसे हो, यह टीम तय करती है। वोट से कोई कॉइन नहीं हिलता।
किस बात का फ़ैसला होना चाहिए?
विकल्प, हर लाइन में एक। हाँ, नहीं और तटस्थ के लिए खाली छोड़ दें।
मतदान के दिन
प्रस्ताव भेजें
मतदान खुलने से पहले टीम प्रस्ताव देखती है।
अभी कोई प्रस्ताव नहीं।
इस प्रस्ताव पर मतदान बंद है।
आपके 2 प्रस्ताव पहले से इंतज़ार में हैं।
किसने वोट दिया
2 से 6 अलग-अलग विकल्प लिखें।
हस्ताक्षर के साथ सभी वोट
लॉन्चपैड
टीम के प्रोजेक्ट जाँचने के बाद अपना HRC20 टोकन बनाएँ।
नया टोकन
मेरे टोकन
टोकन का नाम
प्रतीक
दशमलव अंक
सभी टोकन आपके वॉलेट में जाएँगे। सप्लाई तय है: कोई और नहीं बना सकता, ट्रांसफ़र नहीं रोक सकता, न टोकन वापस ले सकता है।
जाँच के लिए भेजें
कोई टोकन सिर्फ़ इसलिए न खरीदें कि वह यहाँ सूचीबद्ध है। टोकन की पूरी कीमत खत्म हो सकती है।
अभी नहीं बना
टोकन बन गया
नेटवर्क का इंतज़ार है
टोकन बनाएँ
टोकन बनाना तब खुलेगा जब हमारा नोड चेन की कॉपी पूरी कर लेगा।
टीम की फ़ीस
नेटवर्क फ़ीस, अधिकतम
आप भुगतान करेंगे
बची हुई गैस कुछ ब्लॉक बाद आपके वॉलेट में लौट आती है।
आपके वॉलेट में पर्याप्त HTML नहीं है।
आप अधिकतम 3 खुले प्रोजेक्ट रख सकते हैं।
नाम के लिए 3 से 30 अंग्रेज़ी अक्षर या अंक लिखें।
प्रतीक के लिए 2 से 8 अंग्रेज़ी अक्षर या अंक लिखें।
यह प्रतीक पहले से इस्तेमाल में है।
सप्लाई पूर्ण संख्या में लिखें।
पिछली कोशिश नाकाम रही। टोकन नहीं बना, लेकिन नेटवर्क फ़ीस लग गई।
यहाँ अभी कोई टोकन नहीं।
कॉन्ट्रैक्ट का सोर्स कोड
बनाने वाला
नेटवर्क ने इसे स्वीकार नहीं किया। टोकन नहीं बना।
बदलाव के बाद टीम प्रोजेक्ट को फिर जाँचती है।
बदलें
जल्द आ रहा है
हम HTMLCOIN पर लॉन्चपैड ला रहे हैं। नए HRC20 टोकन यहीं से शुरू होंगे।
कोई भी टोकन का विवरण दे सकता है: नाम, प्रतीक, सप्लाई और उद्देश्य।
दिखने से पहले टीम हर प्रोजेक्ट जाँचती है।
लॉन्चपैड के साथ हम DAO शुरू करेंगे, यानी विकेंद्रीकृत स्वायत्त संगठन। HTMLCOIN के फ़ैसले समुदाय मिलकर करेगा।
सदस्य HTMLCOIN के भविष्य के बारे में प्रस्ताव देते हैं।
आप अपने वॉलेट से वोट करते हैं। यह मुफ़्त है और कोई कॉइन नहीं हिलता।
ज़्यादा HTML से वोट का वज़न बढ़ता है, हर वॉलेट की एक सीमा के साथ।
हर वोट पर हस्ताक्षर होते हैं और वह सार्वजनिक होता है, इसलिए कोई भी नतीजा जाँच सकता है।
खुलने की तारीख समाचार में बताई जाएगी।
जल्द आ रहा है: HTMLCOIN का लॉन्चपैड और DAO
HTMLCOIN हब में क्या तैयार है
वॉलेट: पुराना वॉलेट खोलें या नया बनाएँ, और अपना HTML और HRC20 बैलेंस देखें।
मार्केट: सेवा दें, काम ढूँढें और चीज़ें बेचें, ऑर्डर, निजी चैट और रिव्यू के साथ।
लिंक और QR कोड के साथ डिजिटल कार्ड और पालतू प्रोफ़ाइल।
लकी स्पिन: दूसरे सदस्यों के साथ मुफ़्त राउंड।
टेलीग्राम बॉट: पूरा हब एक ऐप की तरह, बैलेंस और ऑर्डर सूचना के साथ।
सहायता पुस्तक, साइट में खोज, व्हाइट पेपर और सहायता, 18 भाषाओं में।
हमारा नोड चेन कॉपी कर रहा है। कॉइन भेजना परखने के बाद खुलेगा।
सहायता पुस्तक
सहायता, पेज, टोकन और लिस्टिंग में खोजें
कुछ नहीं मिला। कोई और शब्द आज़माएँ या सहायता से पूछें।
और पढ़ें
अच्छी ख़बर: HTMLCOIN चेन चल रही है
दूसरे नोड चलते रहे। 25 दिसंबर 2026 को नेटवर्क ब्लॉक 4,357,620 से आगे निकल चुका था, और अब भी लगभग हर मिनट नया ब्लॉक आता है।
हमें सिर्फ़ कुछ ही ताज़ा नोड पता हैं। चेन को और स्वतंत्र नोड, माइनर और स्टेकर चाहिए।
`;var zc=`الرئيسية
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
يمكنك استلام العملات وعرضها. الإرسال غير مفتوح بعد. لا تنقل مبالغ كبيرة إلى هنا الآن.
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
الإرسال غير مفتوح بعد. نحن نختبره أولًا.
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
لا توجد أخبار بعد.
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
التصويت
قدّم مقترحات وصوّت بمحفظتك.
مقترح جديد
مفتوح للتصويت
انتهى التصويت
لم يقبله الفريق
ينتهي في {0}
عدد المحافظ المصوّتة: {0}
نعم
لا
امتناع
صوتك
وقّع وصوّت
اختر إجابة واحدة.
تم حفظ صوتك. يمكنك تغييره حتى النهاية.
عنوانك ورصيدك وصوتك ظاهرة للجميع.
يُحتسب كل صوت حسب رصيد HTML عند الكتلة {0}.
تُحتسب الأرصدة عندما تصل عقدتنا إلى هذه الكتلة.
تُحتسب المحفظة الواحدة بحد أقصى {0} HTML. يجب أن تصوّت {1} محافظ على الأقل تملك HTML.
النتيجة: {0}
لم يصوّت عدد كافٍ من المحافظ.
انتهى التصويت بالتعادل.
يقرر الفريق كيفية تنفيذ النتيجة. التصويت نفسه لا ينقل أي عملات.
ما الذي يجب اتخاذ قرار بشأنه؟
الخيارات، واحد في كل سطر. اتركه فارغًا لنعم ولا وامتناع.
أيام التصويت
إرسال المقترح
يراجع الفريق المقترح قبل فتح التصويت.
لا توجد مقترحات بعد.
التصويت على هذا المقترح مغلق.
لديك مقترحان قيد الانتظار بالفعل.
من صوّت
استخدم من 2 إلى 6 خيارات مختلفة.
كل الأصوات مع التوقيعات
منصة الإطلاق
أنشئ رمز HRC20 الخاص بك بعد أن يراجع الفريق مشروعك.
رمز جديد
رموزي
اسم الرمز
الاختصار
المنازل العشرية
تذهب كل الرموز إلى محفظتك. الكمية ثابتة: لا يمكن لأحد إصدار المزيد أو إيقاف التحويلات أو استرداد الرموز.
إرسال للمراجعة
لا تشترِ رمزًا لمجرد أنه مدرج هنا. قد تفقد الرموز كل قيمتها.
لم يُنشأ بعد
تم إنشاء الرمز
في انتظار الشبكة
إنشاء الرمز
يُفتح إنشاء الرموز عندما تنتهي عقدتنا من نسخ السلسلة.
رسوم الفريق
رسوم الشبكة كحد أقصى
ستدفع
يعود الغاز غير المستخدم إلى محفظتك بعد عدة كتل.
لا يوجد HTML كافٍ في محفظتك.
يمكنك امتلاك 3 مشاريع مفتوحة كحد أقصى.
استخدم من 3 إلى 30 حرفًا إنجليزيًا أو رقمًا للاسم.
استخدم من 2 إلى 8 أحرف إنجليزية أو أرقام للاختصار.
هذا الاختصار مستخدم بالفعل.
اكتب الكمية كعدد صحيح.
فشلت المحاولة الأخيرة. لم يُنشأ أي رمز، لكن رسوم الشبكة استُهلكت.
لا توجد رموز هنا بعد.
الشيفرة المصدرية للعقد
المنشئ
لم تقبل الشبكة هذا. لم يُنشأ أي رمز.
بعد أي تغيير يراجع الفريق المشروع مرة أخرى.
تعديل
قريبًا
نُحضر منصة إطلاق إلى HTMLCOIN. ستبدأ رموز HRC20 الجديدة من هنا.
يمكن لأي شخص وصف رمز: اسمه واختصاره وكميته وهدفه.
يراجع الفريق كل مشروع قبل ظهوره.
مع منصة الإطلاق سنبدأ DAO، أي منظمة لامركزية ذاتية الإدارة. سيقرر المجتمع معًا بشأن HTMLCOIN.
يقدّم الأعضاء مقترحات حول مستقبل HTMLCOIN.
تصوّت بمحفظتك. التصويت مجاني ولا تتحرك أي عملات.
كلما زاد رصيد HTML زاد وزن الصوت، مع حد لكل محفظة.
كل صوت موقّع وعلني، لذلك يستطيع أي شخص التحقق من النتيجة.
سيُعلن موعد الافتتاح في الأخبار.
قريبًا: منصة الإطلاق وDAO من HTMLCOIN
ما الجاهز في HTMLCOIN Hub
المحفظة: افتح محفظتك القديمة أو أنشئ جديدة، وشاهد أرصدة HTML وHRC20.
السوق: اعرض خدمات واعثر على عمل وبِع السلع، مع الطلبات والمحادثة الخاصة والتقييمات.
بطاقة رقمية وملفات للحيوانات الأليفة برابط ورمز QR.
الدوران المحظوظ: جولات مجانية مع أعضاء آخرين.
بوت تيليجرام: المركز كله كتطبيق، مع الأرصدة وتنبيهات الطلبات.
كتاب مساعدة وبحث في الموقع وورقة بيضاء ودعم، بـ18 لغة.
عقدتنا تنسخ السلسلة. يُفتح إرسال العملات بعد أن نختبره.
كتاب المساعدة
ابحث في المساعدة والصفحات والرموز والإعلانات
لم يُعثر على شيء. جرّب كلمة أخرى أو اسأل الدعم.
اقرأ المزيد
خبر سار: سلسلة HTMLCOIN تعمل
واصلت عقد أخرى العمل. في 25 ديسمبر 2026 تجاوزت الشبكة الكتلة 4,357,620، وما زالت كتلة جديدة تصل كل دقيقة تقريبًا.
لا نعرف سوى عدد قليل من العقد المحدّثة. تحتاج السلسلة إلى المزيد من العقد والمعدّنين والمشاركين المستقلين.
`;var jc=`خانه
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
می‌توانید کوین دریافت کنید و ببینید. ارسال هنوز باز نیست. فعلاً مبلغ زیادی به اینجا منتقل نکنید.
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
ارسال هنوز باز نیست. نخست آن را آزمایش می‌کنیم.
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
هنوز خبری نیست.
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
رأی‌گیری
پیشنهاد بدهید و با کیف پول خود رأی دهید.
پیشنهاد تازه
باز برای رأی‌گیری
رأی‌گیری پایان یافت
تیم آن را نپذیرفت
پایان در {0}
{0} کیف پول رأی داده‌اند
بله
خیر
ممتنع
رأی شما
امضا و رأی دادن
یک پاسخ را انتخاب کنید.
رأی شما ثبت شد. تا پایان می‌توانید آن را تغییر دهید.
نشانی، موجودی و رأی شما برای همه دیده می‌شود.
وزن هر رأی برابر موجودی HTML در بلوک {0} است.
موجودی‌ها وقتی شمرده می‌شوند که گره ما به این بلوک برسد.
هر کیف پول حداکثر {0} HTML شمرده می‌شود. دست‌کم {1} کیف پول دارای HTML باید رأی دهند.
نتیجه: {0}
تعداد کافی کیف پول رأی نداده‌اند.
رأی‌ها برابر شد.
تیم تصمیم می‌گیرد نتیجه چگونه اجرا شود. خود رأی هیچ کوینی را جابه‌جا نمی‌کند.
درباره چه چیزی باید تصمیم گرفت؟
گزینه‌ها، هر خط یکی. برای بله، خیر و ممتنع خالی بگذارید.
روزهای رأی‌گیری
ارسال پیشنهاد
تیم پیش از باز شدن رأی‌گیری پیشنهاد را بررسی می‌کند.
هنوز پیشنهادی نیست.
رأی‌گیری درباره این پیشنهاد بسته است.
شما 2 پیشنهاد در انتظار دارید.
چه کسانی رأی دادند
از 2 تا 6 گزینه متفاوت استفاده کنید.
همه رأی‌ها با امضا
سکوی عرضه
پس از بررسی پروژه توسط تیم، توکن HRC20 خود را بسازید.
توکن تازه
توکن‌های من
نام توکن
نماد
رقم‌های اعشار
همه توکن‌ها به کیف پول شما می‌رود. عرضه ثابت است: هیچ‌کس نمی‌تواند بیشتر بسازد، انتقال را متوقف کند یا توکن‌ها را پس بگیرد.
ارسال برای بررسی
توکنی را فقط به این دلیل که اینجا فهرست شده نخرید. توکن‌ها ممکن است همه ارزش خود را از دست بدهند.
هنوز ساخته نشده
توکن ساخته شد
در انتظار شبکه
ساخت توکن
ساخت توکن وقتی باز می‌شود که گره ما کپی زنجیره را تمام کند.
کارمزد تیم
کارمزد شبکه، حداکثر
پرداخت شما
گاز استفاده‌نشده پس از چند بلوک به کیف پول شما برمی‌گردد.
کیف پول شما HTML کافی ندارد.
حداکثر 3 پروژه باز می‌توانید داشته باشید.
برای نام از 3 تا 30 حرف انگلیسی یا رقم استفاده کنید.
برای نماد از 2 تا 8 حرف انگلیسی یا رقم استفاده کنید.
این نماد قبلاً استفاده شده است.
عرضه را به صورت عدد صحیح بنویسید.
آخرین تلاش ناموفق بود. توکنی ساخته نشد، اما کارمزد شبکه مصرف شد.
هنوز توکنی اینجا نیست.
کد منبع قرارداد
سازنده
شبکه این را نپذیرفت. توکنی ساخته نشد.
پس از هر تغییر، تیم پروژه را دوباره بررسی می‌کند.
ویرایش
به‌زودی
سکوی عرضه را به HTMLCOIN می‌آوریم. توکن‌های HRC20 تازه از اینجا آغاز می‌شوند.
هر کسی می‌تواند توکنی را شرح دهد: نام، نماد، عرضه و هدف.
تیم هر پروژه را پیش از نمایش بررسی می‌کند.
همراه سکوی عرضه یک DAO آغاز می‌کنیم، یعنی سازمان خودگردان غیرمتمرکز. جامعه با هم درباره HTMLCOIN تصمیم می‌گیرد.
اعضا درباره آینده HTMLCOIN پیشنهاد می‌دهند.
با کیف پول خود رأی می‌دهید. رایگان است و هیچ کوینی جابه‌جا نمی‌شود.
HTML بیشتر به رأی وزن بیشتری می‌دهد، با سقفی برای هر کیف پول.
هر رأی امضاشده و همگانی است، پس هر کسی می‌تواند نتیجه را بررسی کند.
تاریخ گشایش در خبرها اعلام می‌شود.
به‌زودی: سکوی عرضه و DAO در HTMLCOIN
چه چیزهایی در هاب HTMLCOIN آماده است
کیف پول: کیف پول قدیمی را باز کنید یا یکی تازه بسازید و موجودی HTML و HRC20 را ببینید.
بازار: خدمت ارائه دهید، کار پیدا کنید و کالا بفروشید، با سفارش، گفتگوی خصوصی و نظر.
کارت دیجیتال و پرونده حیوان خانگی با پیوند و کد QR.
چرخ شانس: دورهای رایگان با اعضای دیگر.
ربات تلگرام: کل هاب مانند یک برنامه، با موجودی و هشدار سفارش.
کتاب راهنما، جستجو در سایت، سپیدنامه و پشتیبانی، به 18 زبان.
گره ما زنجیره را کپی می‌کند. ارسال کوین پس از آزمایش باز می‌شود.
کتاب راهنما
جستجو در راهنما، صفحه‌ها، توکن‌ها و آگهی‌ها
چیزی پیدا نشد. واژه دیگری را امتحان کنید یا از پشتیبانی بپرسید.
بیشتر بخوانید
خبر خوب: زنجیره HTMLCOIN در حال کار است
گره‌های دیگر به کار ادامه دادند. در 25 دسامبر 2026 شبکه از بلوک 4,357,620 گذشت و هنوز تقریباً هر دقیقه بلوک تازه‌ای می‌رسد.
ما فقط چند گره به‌روز را می‌شناسیم. زنجیره به گره‌ها، ماینرها و سهام‌گذاران مستقل بیشتری نیاز دارد.
`;var Dc=`Inicio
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
Puedes recibir y ver monedas. El envío aún no está abierto. No traigas grandes cantidades todavía.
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
El envío aún no está abierto. Primero lo estamos probando.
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
Aún no hay noticias.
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
Votación
Haz propuestas y vota con tu monedero.
Nueva propuesta
Abierta a votación
La votación ha terminado
No aceptada por el equipo
Termina el {0}
Han votado {0} monederos
Sí
No
Abstención
Tu voto
Firmar y votar
Elige una respuesta.
Tu voto está guardado. Puedes cambiarlo hasta el final.
Tu dirección, saldo y voto son públicos.
Cada voto cuenta con el saldo de HTML en el bloque {0}.
Los saldos se cuentan cuando nuestro nodo llegue a este bloque.
Un monedero cuenta como máximo {0} HTML. Deben votar al menos {1} monederos con HTML.
Resultado: {0}
No han votado suficientes monederos.
La votación está empatada.
El equipo decide cómo aplicar el resultado. El voto en sí no mueve monedas.
¿Qué hay que decidir?
Opciones, una por línea. Déjalo vacío para Sí, No y Abstención.
Días de votación
Enviar propuesta
El equipo revisa la propuesta antes de abrir la votación.
Aún no hay propuestas.
La votación de esta propuesta está cerrada.
Ya tienes 2 propuestas en espera.
Quién ha votado
Usa de 2 a 6 opciones distintas.
Todos los votos con firmas
Lanzamientos
Crea tu propio token HRC20 cuando el equipo haya revisado tu proyecto.
Nuevo token
Mis tokens
Nombre del token
Símbolo
Decimales
Todos los tokens van a tu monedero. El suministro es fijo: nadie puede crear más, parar las transferencias ni recuperar tokens.
Enviar a revisión
No compres un token solo porque aparece aquí. Los tokens pueden perder todo su valor.
Aún sin crear
Token creado
Esperando a la red
Crear el token
La creación de tokens se abre cuando nuestro nodo termine de copiar la cadena.
Comisión del equipo
Comisión de red, como máximo
Pagas
El gas no usado vuelve a tu monedero tras algunos bloques.
Tu monedero no tiene suficiente HTML.
Puedes tener hasta 3 proyectos abiertos.
Usa de 3 a 30 letras inglesas o números para el nombre.
Usa de 2 a 8 letras inglesas o números para el símbolo.
Este símbolo ya está en uso.
Escribe el suministro como número entero.
El último intento falló. No se creó ningún token, pero se gastó la comisión de red.
Aún no hay tokens aquí.
Código fuente del contrato
Creador
La red no aceptó esto. No se creó ningún token.
Tras un cambio, el equipo revisa el proyecto de nuevo.
Editar
Próximamente
Traemos una plataforma de lanzamientos a HTMLCOIN. Los nuevos tokens HRC20 empezarán aquí.
Cualquiera puede describir un token: nombre, símbolo, suministro y propósito.
El equipo revisa cada proyecto antes de que aparezca.
Junto con los lanzamientos iniciaremos una DAO, una organización autónoma descentralizada. La comunidad decidirá unida sobre HTMLCOIN.
Los miembros hacen propuestas sobre el futuro de HTMLCOIN.
Votas con tu monedero. Es gratis y no se mueve ninguna moneda.
Más HTML da más peso al voto, con un límite por monedero.
Cada voto está firmado y es público, así que cualquiera puede comprobar el resultado.
La fecha de apertura se anunciará en las noticias.
Próximamente: lanzamientos y DAO de HTMLCOIN
Qué está listo en el HTMLCOIN Hub
Monedero: abre el antiguo o crea uno nuevo, y mira tus saldos de HTML y HRC20.
Mercado: ofrece servicios, busca trabajo y vende artículos, con pedidos, chat privado y reseñas.
Tarjeta digital y perfiles de mascotas con enlace y código QR.
Lucky Spin: rondas gratis con otros miembros.
Bot de Telegram: todo el hub como una app, con saldos y avisos de pedidos.
Un libro de ayuda, buscador, libro blanco y soporte, en 18 idiomas.
Nuestro nodo está copiando la cadena. El envío de monedas se abre cuando lo hayamos probado.
Libro de ayuda
Busca en ayuda, páginas, tokens y anuncios
No se encontró nada. Prueba otra palabra o pregunta a soporte.
Leer más
Buenas noticias: la cadena de HTMLCOIN funciona
Otros nodos siguieron trabajando. El 25 de diciembre de 2026 la red pasó del bloque 4,357,620, y sigue llegando un bloque nuevo cada minuto más o menos.
Solo conocemos unos pocos nodos al día. La cadena necesita más nodos, mineros y stakers independientes.
`;var _c=`Início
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
Você pode receber e ver moedas. O envio ainda não está aberto. Não traga grandes quantias por enquanto.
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
O envio ainda não está aberto. Estamos testando primeiro.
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
Ainda não há notícias.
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
Votação
Faça propostas e vote com sua carteira.
Nova proposta
Aberta para votação
A votação terminou
Não aceita pela equipe
Termina em {0}
{0} carteiras votaram
Sim
Não
Abstenção
Seu voto
Assinar e votar
Escolha uma resposta.
Seu voto foi salvo. Você pode mudá-lo até o fim.
Seu endereço, saldo e voto são públicos.
Cada voto conta com o saldo de HTML no bloco {0}.
Os saldos são contados quando nosso nó chegar a este bloco.
Uma carteira conta no máximo {0} HTML. Pelo menos {1} carteiras com HTML precisam votar.
Resultado: {0}
Poucas carteiras votaram.
A votação terminou empatada.
A equipe decide como aplicar o resultado. O voto em si não move moedas.
O que deve ser decidido?
Opções, uma por linha. Deixe vazio para Sim, Não e Abstenção.
Dias de votação
Enviar proposta
A equipe verifica a proposta antes de abrir a votação.
Ainda não há propostas.
A votação desta proposta está encerrada.
Você já tem 2 propostas em espera.
Quem votou
Use de 2 a 6 opções diferentes.
Todos os votos com assinaturas
Lançamentos
Crie seu próprio token HRC20 depois que a equipe verificar seu projeto.
Novo token
Meus tokens
Nome do token
Símbolo
Casas decimais
Todos os tokens vão para a sua carteira. A oferta é fixa: ninguém pode criar mais, parar transferências ou tomar tokens de volta.
Enviar para análise
Não compre um token só porque ele está listado aqui. Tokens podem perder todo o valor.
Ainda não criado
Token criado
Aguardando a rede
Criar o token
A criação de tokens abre quando nosso nó terminar de copiar a cadeia.
Taxa da equipe
Taxa de rede, no máximo
Você paga
O gás não usado volta para a sua carteira após alguns blocos.
Sua carteira não tem HTML suficiente.
Você pode ter até 3 projetos abertos.
Use de 3 a 30 letras inglesas ou números no nome.
Use de 2 a 8 letras inglesas ou números no símbolo.
Este símbolo já está em uso.
Escreva a oferta como número inteiro.
A última tentativa falhou. Nenhum token foi criado, mas a taxa de rede foi gasta.
Ainda não há tokens aqui.
Código-fonte do contrato
Criador
A rede não aceitou isto. Nenhum token foi criado.
Depois de uma mudança, a equipe verifica o projeto de novo.
Editar
Em breve
Vamos trazer uma plataforma de lançamentos para a HTMLCOIN. Novos tokens HRC20 começarão aqui.
Qualquer pessoa pode descrever um token: nome, símbolo, oferta e finalidade.
A equipe verifica cada projeto antes de ele aparecer.
Junto com os lançamentos, vamos iniciar uma DAO, uma organização autônoma descentralizada. A comunidade decidirá unida sobre a HTMLCOIN.
Os membros fazem propostas sobre o futuro da HTMLCOIN.
Você vota com sua carteira. É grátis e nenhuma moeda se move.
Mais HTML dá mais peso ao voto, com um limite por carteira.
Cada voto é assinado e público, então qualquer pessoa pode conferir o resultado.
A data de abertura será anunciada nas notícias.
Em breve: lançamentos e DAO da HTMLCOIN
O que está pronto no HTMLCOIN Hub
Carteira: abra a antiga ou crie uma nova e veja seus saldos de HTML e HRC20.
Mercado: ofereça serviços, encontre trabalho e venda itens, com pedidos, conversa privada e avaliações.
Cartão digital e perfis de pets com link e código QR.
Lucky Spin: rodadas grátis com outros membros.
Bot do Telegram: todo o hub como um app, com saldos e avisos de pedidos.
Um livro de ajuda, busca no site, white paper e suporte, em 18 idiomas.
Nosso nó está copiando a cadeia. O envio de moedas abre depois que testarmos.
Livro de ajuda
Busque em ajuda, páginas, tokens e anúncios
Nada encontrado. Tente outra palavra ou pergunte ao suporte.
Ler mais
Boa notícia: a cadeia da HTMLCOIN está funcionando
Outros nós continuaram trabalhando. Em 25 de dezembro de 2026 a rede passou do bloco 4,357,620, e um novo bloco ainda chega a cada minuto, mais ou menos.
Conhecemos apenas alguns nós atualizados. A cadeia precisa de mais nós, mineradores e stakers independentes.
`;var Pc=`Accueil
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
Vous pouvez recevoir et voir des pièces. L'envoi n'est pas encore ouvert. N'apportez pas encore de gros montants ici.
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
L'envoi n'est pas encore ouvert. Nous le testons d'abord.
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
Pas encore d'actualités.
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
Votes
Faites des propositions et votez avec votre portefeuille.
Nouvelle proposition
Vote ouvert
Le vote est terminé
Refusée par l'équipe
Se termine le {0}
{0} portefeuilles ont voté
Oui
Non
Abstention
Votre vote
Signer et voter
Choisissez une réponse.
Votre vote est enregistré. Vous pouvez le changer jusqu'à la fin.
Votre adresse, votre solde et votre vote sont publics.
Chaque vote compte avec le solde HTML au bloc {0}.
Les soldes seront comptés quand notre nœud atteindra ce bloc.
Un portefeuille compte pour {0} HTML au maximum. Au moins {1} portefeuilles avec des HTML doivent voter.
Résultat : {0}
Trop peu de portefeuilles ont voté.
Le vote est à égalité.
L'équipe décide comment appliquer le résultat. Le vote lui-même ne déplace aucune pièce.
Que faut-il décider ?
Choix, un par ligne. Laissez vide pour Oui, Non et Abstention.
Jours de vote
Envoyer la proposition
L'équipe vérifie la proposition avant l'ouverture du vote.
Pas encore de propositions.
Le vote sur cette proposition est fermé.
Vous avez déjà 2 propositions en attente.
Qui a voté
Indiquez de 2 à 6 choix différents.
Tous les votes avec signatures
Lancements
Créez votre propre jeton HRC20 une fois votre projet vérifié par l'équipe.
Nouveau jeton
Mes jetons
Nom du jeton
Symbole
Décimales
Tous les jetons vont dans votre portefeuille. L'offre est fixe : personne ne peut en créer d'autres, bloquer les transferts ou reprendre des jetons.
Envoyer pour vérification
N'achetez pas un jeton seulement parce qu'il figure ici. Les jetons peuvent perdre toute leur valeur.
Pas encore créé
Jeton créé
En attente du réseau
Créer le jeton
La création de jetons ouvrira quand notre nœud aura fini de copier la chaîne.
Frais de l'équipe
Frais de réseau, au maximum
Vous payez
Le gaz non utilisé revient dans votre portefeuille après quelques blocs.
Votre portefeuille n'a pas assez de HTML.
Vous pouvez avoir jusqu'à 3 projets ouverts.
Utilisez de 3 à 30 lettres anglaises ou chiffres pour le nom.
Utilisez de 2 à 8 lettres anglaises ou chiffres pour le symbole.
Ce symbole est déjà utilisé.
Écrivez l'offre en nombre entier.
Le dernier essai a échoué. Aucun jeton n'a été créé, mais les frais de réseau ont été dépensés.
Pas encore de jetons ici.
Code source du contrat
Créateur
Le réseau n'a pas accepté ceci. Aucun jeton n'a été créé.
Après un changement, l'équipe vérifie à nouveau le projet.
Modifier
Bientôt
Nous préparons une plateforme de lancement pour HTMLCOIN. Les nouveaux jetons HRC20 débuteront ici.
Chacun peut décrire un jeton : son nom, son symbole, son offre et son but.
L'équipe vérifie chaque projet avant qu'il n'apparaisse.
Avec les lancements, nous ouvrirons une DAO, une organisation autonome décentralisée. La communauté décidera ensemble de HTMLCOIN.
Les membres font des propositions sur l'avenir de HTMLCOIN.
Vous votez avec votre portefeuille. C'est gratuit et aucune pièce ne bouge.
Plus de HTML donne plus de poids au vote, avec une limite par portefeuille.
Chaque vote est signé et public, chacun peut donc vérifier le résultat.
La date d'ouverture sera annoncée dans les actualités.
Bientôt : les lancements et la DAO de HTMLCOIN
Ce qui est prêt dans le HTMLCOIN Hub
Portefeuille : ouvrez l'ancien ou créez-en un, et voyez vos soldes HTML et HRC20.
Marché : proposez des services, trouvez du travail et vendez, avec commandes, discussion privée et avis.
Carte numérique et profils d'animaux avec lien et code QR.
Lucky Spin : des tours gratuits avec d'autres membres.
Bot Telegram : tout le hub comme une application, avec soldes et alertes de commande.
Un livre d'aide, une recherche, un livre blanc et une assistance, en 18 langues.
Notre nœud copie la chaîne. L'envoi de pièces ouvrira une fois testé.
Livre d'aide
Chercher dans l'aide, les pages, les jetons et les annonces
Rien trouvé. Essayez un autre mot ou demandez à l'assistance.
Lire la suite
Bonne nouvelle : la chaîne HTMLCOIN fonctionne
D'autres nœuds ont continué. Le 25 décembre 2026, le réseau a dépassé le bloc 4,357,620, et un nouveau bloc arrive encore environ chaque minute.
Nous ne connaissons que quelques nœuds à jour. La chaîne a besoin de plus de nœuds, de mineurs et de stakers indépendants.
`;var qc=`Start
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
Sie können Coins empfangen und ansehen. Das Senden ist noch nicht offen. Bringen Sie noch keine großen Beträge hierher.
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
Das Senden ist noch nicht offen. Wir testen es zuerst.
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
Noch keine Neuigkeiten.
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
Abstimmung
Machen Sie Vorschläge und stimmen Sie mit Ihrer Wallet ab.
Neuer Vorschlag
Abstimmung läuft
Abstimmung beendet
Vom Team nicht angenommen
Endet am {0}
{0} Wallets haben abgestimmt
Ja
Nein
Enthaltung
Ihre Stimme
Signieren und abstimmen
Wählen Sie eine Antwort.
Ihre Stimme ist gespeichert. Sie können sie bis zum Ende ändern.
Ihre Adresse, Ihr Guthaben und Ihre Stimme sind öffentlich.
Jede Stimme zählt mit dem HTML-Guthaben bei Block {0}.
Guthaben werden gezählt, sobald unser Node diesen Block erreicht.
Eine Wallet zählt höchstens mit {0} HTML. Mindestens {1} Wallets mit HTML müssen abstimmen.
Ergebnis: {0}
Zu wenige Wallets haben abgestimmt.
Die Abstimmung endet unentschieden.
Das Team entscheidet, wie das Ergebnis umgesetzt wird. Die Abstimmung selbst bewegt keine Coins.
Was soll entschieden werden?
Antworten, eine pro Zeile. Leer lassen für Ja, Nein und Enthaltung.
Tage für die Abstimmung
Vorschlag senden
Das Team prüft einen Vorschlag, bevor die Abstimmung beginnt.
Noch keine Vorschläge.
Die Abstimmung über diesen Vorschlag ist geschlossen.
Sie haben bereits 2 wartende Vorschläge.
Wer abgestimmt hat
Verwenden Sie 2 bis 6 verschiedene Antworten.
Alle Stimmen mit Signaturen
Startrampe
Erstellen Sie Ihren eigenen HRC20-Token, nachdem das Team Ihr Projekt geprüft hat.
Neuer Token
Meine Tokens
Name des Tokens
Kürzel
Nachkommastellen
Alle Tokens gehen in Ihre Wallet. Die Menge ist fest: Niemand kann mehr erzeugen, Übertragungen stoppen oder Tokens zurückholen.
Zur Prüfung senden
Kaufen Sie keinen Token nur, weil er hier steht. Tokens können ihren ganzen Wert verlieren.
Noch nicht erstellt
Token erstellt
Wartet auf das Netzwerk
Den Token erstellen
Tokens können erstellt werden, sobald unser Node die Chain fertig kopiert hat.
Teamgebühr
Netzwerkgebühr, höchstens
Sie zahlen
Nicht verbrauchtes Gas kommt nach einigen Blöcken in Ihre Wallet zurück.
Ihre Wallet hat nicht genug HTML.
Sie können bis zu 3 offene Projekte haben.
Verwenden Sie 3 bis 30 englische Buchstaben oder Ziffern für den Namen.
Verwenden Sie 2 bis 8 englische Buchstaben oder Ziffern für das Kürzel.
Dieses Kürzel ist bereits vergeben.
Schreiben Sie die Menge als ganze Zahl.
Der letzte Versuch ist fehlgeschlagen. Es wurde kein Token erstellt, aber die Netzwerkgebühr wurde verbraucht.
Hier gibt es noch keine Tokens.
Quellcode des Vertrags
Ersteller
Das Netzwerk hat dies nicht angenommen. Es wurde kein Token erstellt.
Nach einer Änderung prüft das Team das Projekt erneut.
Bearbeiten
Demnächst
Wir bringen eine Startrampe zu HTMLCOIN. Neue HRC20-Tokens werden hier starten.
Jeder kann einen Token beschreiben: Name, Kürzel, Menge und Zweck.
Das Team prüft jedes Projekt, bevor es erscheint.
Zusammen mit der Startrampe starten wir eine DAO, eine dezentrale autonome Organisation. Die Community entscheidet gemeinsam über HTMLCOIN.
Mitglieder machen Vorschläge zur Zukunft von HTMLCOIN.
Sie stimmen mit Ihrer Wallet ab. Das ist kostenlos, und keine Coins bewegen sich.
Mehr HTML gibt einer Stimme mehr Gewicht, mit einer Grenze pro Wallet.
Jede Stimme ist signiert und öffentlich, also kann jeder das Ergebnis prüfen.
Das Startdatum wird in den Neuigkeiten bekannt gegeben.
Demnächst: Startrampe und DAO von HTMLCOIN
Was im HTMLCOIN Hub fertig ist
Wallet: alte Wallet öffnen oder neue erstellen und HTML- und HRC20-Guthaben sehen.
Markt: Leistungen anbieten, Jobs finden und Artikel verkaufen, mit Aufträgen, privatem Chat und Bewertungen.
Digitale Karte und Haustierprofile mit Link und QR-Code.
Lucky Spin: kostenlose Runden mit anderen Mitgliedern.
Telegram-Bot: der ganze Hub als App, mit Guthaben und Auftragshinweisen.
Hilfebuch, Suche, Whitepaper und Support in 18 Sprachen.
Unser Node kopiert die Chain. Das Senden von Coins öffnet, sobald wir es getestet haben.
Hilfebuch
Hilfe, Seiten, Tokens und Anzeigen durchsuchen
Nichts gefunden. Versuchen Sie ein anderes Wort oder fragen Sie den Support.
Mehr lesen
Gute Nachricht: Die HTMLCOIN-Chain läuft
Andere Nodes liefen weiter. Am 25. Dezember 2026 lag das Netzwerk über Block 4,357,620, und noch immer kommt etwa jede Minute ein neuer Block.
Wir kennen nur wenige aktuelle Nodes. Die Chain braucht mehr unabhängige Nodes, Miner und Staker.
`;var Kc=`Start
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
Je kunt munten ontvangen en bekijken. Versturen is nog niet open. Breng hier nog geen grote bedragen heen.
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
Versturen is nog niet open. We testen het eerst.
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
Nog geen nieuws.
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
Stemmen
Doe voorstellen en stem met je wallet.
Nieuw voorstel
Open voor stemmen
De stemming is afgelopen
Niet geaccepteerd door het team
Eindigt op {0}
{0} wallets hebben gestemd
Ja
Nee
Onthouding
Jouw stem
Ondertekenen en stemmen
Kies één antwoord.
Je stem is opgeslagen. Je kunt hem tot het einde wijzigen.
Je adres, saldo en stem zijn openbaar.
Elke stem telt met het HTML-saldo bij blok {0}.
Saldi worden geteld zodra onze node dit blok bereikt.
Eén wallet telt voor hoogstens {0} HTML. Minstens {1} wallets met HTML moeten stemmen.
Uitslag: {0}
Te weinig wallets hebben gestemd.
De stemming is gelijk geëindigd.
Het team beslist hoe de uitslag wordt uitgevoerd. De stemming zelf verplaatst geen munten.
Wat moet er worden besloten?
Keuzes, één per regel. Laat leeg voor Ja, Nee en Onthouding.
Dagen om te stemmen
Voorstel versturen
Het team bekijkt een voorstel voordat de stemming opent.
Nog geen voorstellen.
De stemming over dit voorstel is gesloten.
Je hebt al 2 voorstellen in de wacht.
Wie heeft gestemd
Gebruik 2 tot 6 verschillende keuzes.
Alle stemmen met handtekeningen
Lanceerplatform
Maak je eigen HRC20-token nadat het team je project heeft bekeken.
Nieuwe token
Mijn tokens
Naam van de token
Symbool
Decimalen
Alle tokens gaan naar je wallet. Het aantal staat vast: niemand kan er meer maken, overdrachten stoppen of tokens terughalen.
Versturen ter controle
Koop een token niet alleen omdat hij hier staat. Tokens kunnen al hun waarde verliezen.
Nog niet gemaakt
Token gemaakt
Wacht op het netwerk
De token maken
Tokens maken kan zodra onze node de chain helemaal heeft gekopieerd.
Teamkosten
Netwerkkosten, hoogstens
Je betaalt
Ongebruikt gas komt na een aantal blokken terug in je wallet.
Je wallet heeft niet genoeg HTML.
Je kunt hoogstens 3 open projecten hebben.
Gebruik 3 tot 30 Engelse letters of cijfers voor de naam.
Gebruik 2 tot 8 Engelse letters of cijfers voor het symbool.
Dit symbool is al in gebruik.
Schrijf het aantal als een geheel getal.
De laatste poging is mislukt. Er is geen token gemaakt, maar de netwerkkosten zijn wel gebruikt.
Hier staan nog geen tokens.
Broncode van het contract
Maker
Het netwerk accepteerde dit niet. Er is geen token gemaakt.
Na een wijziging bekijkt het team het project opnieuw.
Bewerken
Binnenkort
We brengen een lanceerplatform naar HTMLCOIN. Nieuwe HRC20-tokens beginnen hier.
Iedereen kan een token beschrijven: naam, symbool, aantal en doel.
Het team bekijkt elk project voordat het verschijnt.
Samen met het lanceerplatform starten we een DAO, een gedecentraliseerde autonome organisatie. De community beslist samen over HTMLCOIN.
Leden doen voorstellen over de toekomst van HTMLCOIN.
Je stemt met je wallet. Het is gratis en er bewegen geen munten.
Meer HTML geeft een stem meer gewicht, met een grens per wallet.
Elke stem is ondertekend en openbaar, dus iedereen kan de uitslag controleren.
De openingsdatum wordt in het nieuws bekendgemaakt.
Binnenkort: het lanceerplatform en de DAO van HTMLCOIN
Wat klaar is in de HTMLCOIN Hub
Wallet: open je oude of maak een nieuwe, en bekijk je HTML- en HRC20-saldi.
Markt: bied diensten aan, vind werk en verkoop spullen, met bestellingen, privéchat en beoordelingen.
Digitale kaart en dierenprofielen met link en QR-code.
Lucky Spin: gratis rondes met andere leden.
Telegram-bot: de hele hub als app, met saldi en bestelmeldingen.
Een hulpboek, zoeken op de site, een whitepaper en support, in 18 talen.
Onze node kopieert de chain. Munten versturen kan nadat we het hebben getest.
Hulpboek
Zoek in hulp, pagina's, tokens en advertenties
Niets gevonden. Probeer een ander woord of vraag support.
Lees meer
Goed nieuws: de HTMLCOIN-chain draait
Andere nodes werkten door. Op 25 december 2026 was het netwerk voorbij blok 4,357,620, en er komt nog steeds ongeveer elke minuut een nieuw blok.
We kennen maar enkele nodes die bij zijn. De chain heeft meer onafhankelijke nodes, miners en stakers nodig.
`;var Fc=`Главная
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
Вы можете получать и видеть монеты. Отправка ещё не открыта. Пока не переводите сюда крупные суммы.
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
Отправка ещё не открыта. Сначала мы её тестируем.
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
Новостей пока нет.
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
Голосование
Вносите предложения и голосуйте своим кошельком.
Новое предложение
Идёт голосование
Голосование завершено
Не принято командой
Завершится {0}
Проголосовало кошельков: {0}
Да
Нет
Воздержаться
Ваш голос
Подписать и проголосовать
Выберите один ответ.
Ваш голос сохранён. Его можно изменить до окончания.
Ваш адрес, баланс и голос видны всем.
Вес каждого голоса равен балансу HTML на блоке {0}.
Балансы будут учтены, когда наш узел дойдёт до этого блока.
Один кошелёк учитывается не более чем на {0} HTML. Должно проголосовать не менее {1} кошельков с HTML.
Результат: {0}
Проголосовало слишком мало кошельков.
Голоса разделились поровну.
Как исполнить результат, решает команда. Само голосование не перемещает монеты.
Что нужно решить?
Варианты, по одному в строке. Оставьте пустым для «Да», «Нет» и «Воздержаться».
Дней на голосование
Отправить предложение
Команда проверяет предложение до начала голосования.
Предложений пока нет.
Голосование по этому предложению закрыто.
У вас уже есть 2 предложения на рассмотрении.
Кто голосовал
Укажите от 2 до 6 разных вариантов.
Все голоса с подписями
Лаунчпад
Создайте свой токен HRC20 после того, как команда проверит ваш проект.
Новый токен
Мои токены
Название токена
Символ
Знаков после запятой
Все токены поступят на ваш кошелёк. Количество постоянно: никто не сможет выпустить новые, остановить переводы или забрать токены.
Отправить на проверку
Не покупайте токен только потому, что он есть в этом списке. Токены могут полностью обесцениться.
Ещё не создан
Токен создан
Ожидает сеть
Создать токен
Создание токенов откроется, когда наш узел закончит копировать сеть.
Комиссия команды
Комиссия сети, не более
Вы платите
Неиспользованный газ вернётся на ваш кошелёк через несколько блоков.
На вашем кошельке недостаточно HTML.
Можно иметь не более 3 открытых проектов.
Для названия используйте от 3 до 30 английских букв или цифр.
Для символа используйте от 2 до 8 английских букв или цифр.
Этот символ уже занят.
Напишите количество целым числом.
Последняя попытка не удалась. Токен не создан, но комиссия сети потрачена.
Токенов пока нет.
Исходный код контракта
Создатель
Сеть не приняла это. Токен не создан.
После изменения команда проверяет проект заново.
Изменить
Скоро
Мы готовим лаунчпад для HTMLCOIN. Новые токены HRC20 будут стартовать здесь.
Любой может описать токен: название, символ, количество и назначение.
Команда проверяет каждый проект до его появления.
Вместе с лаунчпадом мы запустим DAO, децентрализованную автономную организацию. Сообщество будет вместе решать судьбу HTMLCOIN.
Участники вносят предложения о будущем HTMLCOIN.
Вы голосуете своим кошельком. Это бесплатно, монеты не перемещаются.
Чем больше HTML, тем весомее голос, но для каждого кошелька есть предел.
Каждый голос подписан и открыт, поэтому любой может проверить результат.
Дату открытия объявим в новостях.
Скоро: лаунчпад и DAO HTMLCOIN
Что уже готово в HTMLCOIN Hub
Кошелёк: откройте старый или создайте новый и смотрите балансы HTML и HRC20.
Рынок: предлагайте услуги, ищите работу и продавайте вещи, с заказами, личным чатом и отзывами.
Цифровая визитка и профили питомцев со ссылкой и QR-кодом.
Lucky Spin: бесплатные раунды с другими участниками.
Telegram-бот: весь хаб как приложение, с балансами и уведомлениями о заказах.
Книга помощи, поиск по сайту, белая книга и поддержка на 18 языках.
Наш узел копирует сеть. Отправка монет откроется, когда мы её проверим.
Книга помощи
Искать в помощи, страницах, токенах и объявлениях
Ничего не найдено. Попробуйте другое слово или спросите поддержку.
Подробнее
Хорошая новость: сеть HTMLCOIN работает
Другие узлы продолжали работать. 25 декабря 2026 года сеть прошла блок 4,357,620, и новый блок по-прежнему появляется примерно раз в минуту.
Мы знаем лишь несколько актуальных узлов. Сети нужно больше независимых узлов, майнеров и стейкеров.
`;var Uc=`Ana sayfa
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
Coin alabilir ve görebilirsiniz. Gönderim henüz açık değil. Şimdilik buraya büyük tutarlar taşımayın.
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
Gönderim henüz açık değil. Önce test ediyoruz.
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
Henüz haber yok.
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
Oylama
Öneri yapın ve cüzdanınızla oy verin.
Yeni öneri
Oylamaya açık
Oylama sona erdi
Ekip kabul etmedi
Bitiş: {0}
{0} cüzdan oy verdi
Evet
Hayır
Çekimser
Oyunuz
İmzala ve oy ver
Bir yanıt seçin.
Oyunuz kaydedildi. Bitişe kadar değiştirebilirsiniz.
Adresiniz, bakiyeniz ve oyunuz herkese açıktır.
Her oy, {0}. bloktaki HTML bakiyesiyle sayılır.
Bakiyeler, düğümümüz bu bloğa ulaştığında sayılır.
Bir cüzdan en fazla {0} HTML olarak sayılır. HTML içeren en az {1} cüzdan oy vermelidir.
Sonuç: {0}
Yeterli sayıda cüzdan oy vermedi.
Oylama berabere bitti.
Sonucun nasıl uygulanacağına ekip karar verir. Oylamanın kendisi coin taşımaz.
Neye karar verilmeli?
Seçenekler, her satırda bir tane. Evet, Hayır ve Çekimser için boş bırakın.
Oylama günü sayısı
Öneriyi gönder
Oylama açılmadan önce ekip öneriyi inceler.
Henüz öneri yok.
Bu önerinin oylaması kapalı.
Zaten bekleyen 2 öneriniz var.
Kimler oy verdi
2 ile 6 arasında farklı seçenek yazın.
İmzalarıyla birlikte tüm oylar
Lansman
Ekip projenizi inceledikten sonra kendi HRC20 tokeninizi oluşturun.
Yeni token
Tokenlerim
Token adı
Sembol
Ondalık basamak
Tüm tokenler cüzdanınıza gider. Arz sabittir: kimse yenisini üretemez, transferleri durduramaz veya tokenleri geri alamaz.
İncelemeye gönder
Bir tokeni yalnızca burada listelendiği için satın almayın. Tokenler tüm değerini kaybedebilir.
Henüz oluşturulmadı
Token oluşturuldu
Ağ bekleniyor
Tokeni oluştur
Token oluşturma, düğümümüz zinciri kopyalamayı bitirince açılır.
Ekip ücreti
Ağ ücreti, en fazla
Ödeyeceğiniz
Kullanılmayan gaz birkaç blok sonra cüzdanınıza döner.
Cüzdanınızda yeterli HTML yok.
En fazla 3 açık projeniz olabilir.
Ad için 3 ile 30 arasında İngilizce harf veya rakam kullanın.
Sembol için 2 ile 8 arasında İngilizce harf veya rakam kullanın.
Bu sembol zaten kullanılıyor.
Arzı tam sayı olarak yazın.
Son deneme başarısız oldu. Token oluşturulmadı, ancak ağ ücreti harcandı.
Burada henüz token yok.
Sözleşme kaynak kodu
Oluşturan
Ağ bunu kabul etmedi. Token oluşturulmadı.
Bir değişiklikten sonra ekip projeyi yeniden inceler.
Düzenle
Yakında
HTMLCOIN'e bir lansman platformu getiriyoruz. Yeni HRC20 tokenler burada başlayacak.
Herkes bir tokeni tanımlayabilir: adı, sembolü, arzı ve amacı.
Ekip, yayınlanmadan önce her projeyi inceler.
Lansman platformuyla birlikte bir DAO, yani merkeziyetsiz özerk organizasyon başlatacağız. HTMLCOIN hakkında topluluk birlikte karar verecek.
Üyeler HTMLCOIN'in geleceği için öneriler yapar.
Cüzdanınızla oy verirsiniz. Ücretsizdir ve hiçbir coin hareket etmez.
Daha çok HTML oya daha çok ağırlık verir, her cüzdan için bir sınır vardır.
Her oy imzalı ve herkese açıktır, böylece sonucu herkes kontrol edebilir.
Açılış tarihi haberlerde duyurulacak.
Yakında: HTMLCOIN lansman platformu ve DAO
HTMLCOIN Hub'da neler hazır
Cüzdan: eskisini açın veya yenisini oluşturun, HTML ve HRC20 bakiyelerinizi görün.
Pazar: hizmet sunun, iş bulun ve ürün satın; sipariş, özel sohbet ve yorumlarla.
Bağlantı ve QR kodlu dijital kart ve evcil hayvan profilleri.
Lucky Spin: diğer üyelerle ücretsiz turlar.
Telegram botu: tüm hub bir uygulama gibi, bakiyeler ve sipariş bildirimleriyle.
18 dilde yardım kitabı, site araması, teknik belge ve destek.
Düğümümüz zinciri kopyalıyor. Coin gönderimi, biz test ettikten sonra açılır.
Yardım kitabı
Yardım, sayfa, token ve ilanlarda ara
Hiçbir şey bulunamadı. Başka bir kelime deneyin veya desteğe sorun.
Devamını oku
İyi haber: HTMLCOIN zinciri çalışıyor
Diğer düğümler çalışmaya devam etti. 25 Aralık 2026'da ağ 4,357,620. bloğu geçti ve hâlâ yaklaşık her dakika yeni bir blok geliyor.
Güncel olan yalnızca birkaç düğüm biliyoruz. Zincirin daha çok bağımsız düğüme, madenciye ve stakera ihtiyacı var.
`;var Vc=`Beranda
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
Anda dapat menerima dan melihat koin. Pengiriman belum dibuka. Jangan pindahkan jumlah besar ke sini dulu.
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
Pengiriman belum dibuka. Kami mengujinya dulu.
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
Belum ada berita.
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
Pemungutan suara
Buat usulan dan beri suara dengan dompet Anda.
Usulan baru
Terbuka untuk pemungutan suara
Pemungutan suara selesai
Tidak diterima oleh tim
Berakhir pada {0}
{0} dompet telah memilih
Ya
Tidak
Abstain
Suara Anda
Tanda tangani dan pilih
Pilih satu jawaban.
Suara Anda tersimpan. Anda dapat mengubahnya sampai akhir.
Alamat, saldo, dan suara Anda bersifat publik.
Setiap suara dihitung dengan saldo HTML di blok {0}.
Saldo dihitung saat node kami mencapai blok ini.
Satu dompet dihitung paling banyak {0} HTML. Sedikitnya {1} dompet yang berisi HTML harus memilih.
Hasil: {0}
Dompet yang memilih belum cukup.
Hasil suara seri.
Tim memutuskan cara menjalankan hasilnya. Pemungutan suara ini tidak memindahkan koin.
Apa yang harus diputuskan?
Pilihan, satu per baris. Kosongkan untuk Ya, Tidak, dan Abstain.
Lama pemungutan suara (hari)
Kirim usulan
Tim memeriksa usulan sebelum pemungutan suara dibuka.
Belum ada usulan.
Pemungutan suara untuk usulan ini sudah ditutup.
Anda sudah punya 2 usulan yang menunggu.
Siapa yang memilih
Gunakan 2 sampai 6 pilihan yang berbeda.
Semua suara beserta tanda tangan
Peluncuran
Buat token HRC20 Anda sendiri setelah tim memeriksa proyek Anda.
Token baru
Token saya
Nama token
Simbol
Angka desimal
Semua token masuk ke dompet Anda. Jumlahnya tetap: tidak ada yang bisa membuat lebih banyak, menghentikan transfer, atau mengambil token kembali.
Kirim untuk diperiksa
Jangan membeli token hanya karena terdaftar di sini. Token bisa kehilangan seluruh nilainya.
Belum dibuat
Token sudah dibuat
Menunggu jaringan
Buat tokennya
Pembuatan token dibuka saat node kami selesai menyalin chain.
Biaya tim
Biaya jaringan, paling banyak
Anda membayar
Gas yang tidak terpakai kembali ke dompet Anda setelah beberapa blok.
HTML di dompet Anda tidak cukup.
Anda dapat memiliki hingga 3 proyek terbuka.
Gunakan 3 sampai 30 huruf Inggris atau angka untuk nama.
Gunakan 2 sampai 8 huruf Inggris atau angka untuk simbol.
Simbol ini sudah dipakai.
Tulis jumlahnya sebagai bilangan bulat.
Percobaan terakhir gagal. Tidak ada token yang dibuat, tetapi biaya jaringan terpakai.
Belum ada token di sini.
Kode sumber kontrak
Pembuat
Jaringan tidak menerima ini. Tidak ada token yang dibuat.
Setelah perubahan, tim memeriksa proyek lagi.
Ubah
Segera hadir
Kami menghadirkan halaman peluncuran untuk HTMLCOIN. Token HRC20 baru akan dimulai di sini.
Siapa pun dapat menjelaskan token: nama, simbol, jumlah, dan tujuannya.
Tim memeriksa setiap proyek sebelum ditampilkan.
Bersama halaman peluncuran, kami akan memulai DAO, organisasi otonom terdesentralisasi. Komunitas akan memutuskan HTMLCOIN bersama-sama.
Anggota membuat usulan tentang masa depan HTMLCOIN.
Anda memilih dengan dompet Anda. Gratis dan tidak ada koin yang berpindah.
Makin banyak HTML, makin besar bobot suara, dengan batas untuk setiap dompet.
Setiap suara ditandatangani dan bersifat publik, sehingga siapa pun dapat memeriksa hasilnya.
Tanggal pembukaan akan diumumkan di berita.
Segera hadir: peluncuran token dan DAO HTMLCOIN
Apa yang sudah siap di HTMLCOIN Hub
Dompet: buka yang lama atau buat baru, dan lihat saldo HTML dan HRC20 Anda.
Pasar: tawarkan jasa, cari kerja, dan jual barang, dengan pesanan, obrolan pribadi, dan ulasan.
Kartu digital dan profil hewan dengan tautan dan kode QR.
Lucky Spin: babak gratis bersama anggota lain.
Bot Telegram: seluruh hub sebagai aplikasi, dengan saldo dan kabar pesanan.
Buku bantuan, pencarian situs, white paper, dan dukungan, dalam 18 bahasa.
Node kami sedang menyalin chain. Pengiriman koin dibuka setelah kami mengujinya.
Buku bantuan
Cari di bantuan, halaman, token, dan iklan
Tidak ada hasil. Coba kata lain atau tanya dukungan.
Baca selengkapnya
Kabar baik: chain HTMLCOIN berjalan
Node lain tetap bekerja. Pada 25 Desember 2026 jaringan melewati blok 4,357,620, dan blok baru masih datang kira-kira setiap menit.
Kami hanya mengetahui beberapa node yang mutakhir. Chain memerlukan lebih banyak node, penambang, dan staker independen.
`;var Gc=`Trang chủ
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
Bạn có thể nhận và xem coin. Chưa mở gửi coin. Đừng chuyển số tiền lớn vào đây lúc này.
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
Chưa mở gửi coin. Chúng tôi đang thử nghiệm trước.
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
Chưa có tin tức.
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
Bỏ phiếu
Đưa ra đề xuất và bỏ phiếu bằng ví của bạn.
Đề xuất mới
Đang mở bỏ phiếu
Đã kết thúc bỏ phiếu
Đội ngũ không chấp nhận
Kết thúc vào {0}
{0} ví đã bỏ phiếu
Có
Không
Phiếu trắng
Phiếu của bạn
Ký và bỏ phiếu
Hãy chọn một câu trả lời.
Đã lưu phiếu của bạn. Bạn có thể đổi cho đến khi kết thúc.
Địa chỉ, số dư và phiếu của bạn được công khai.
Mỗi phiếu được tính theo số dư HTML tại khối {0}.
Số dư sẽ được tính khi nút của chúng tôi đến khối này.
Mỗi ví được tính tối đa {0} HTML. Cần ít nhất {1} ví có HTML bỏ phiếu.
Kết quả: {0}
Chưa đủ số ví bỏ phiếu.
Kết quả hòa.
Đội ngũ quyết định cách thực hiện kết quả. Việc bỏ phiếu không di chuyển coin nào.
Cần quyết định điều gì?
Các lựa chọn, mỗi dòng một mục. Để trống nếu dùng Có, Không và Phiếu trắng.
Số ngày bỏ phiếu
Gửi đề xuất
Đội ngũ kiểm tra đề xuất trước khi mở bỏ phiếu.
Chưa có đề xuất nào.
Đã đóng bỏ phiếu cho đề xuất này.
Bạn đã có 2 đề xuất đang chờ.
Ai đã bỏ phiếu
Dùng từ 2 đến 6 lựa chọn khác nhau.
Tất cả phiếu kèm chữ ký
Bệ phóng
Tạo token HRC20 của riêng bạn sau khi đội ngũ kiểm tra dự án.
Token mới
Token của tôi
Tên token
Ký hiệu
Số chữ số thập phân
Tất cả token vào ví của bạn. Tổng cung cố định: không ai có thể tạo thêm, chặn chuyển token hoặc lấy lại token.
Gửi để kiểm tra
Đừng mua token chỉ vì nó có trong danh sách này. Token có thể mất toàn bộ giá trị.
Chưa được tạo
Đã tạo token
Đang chờ mạng
Tạo token này
Việc tạo token sẽ mở khi nút của chúng tôi sao chép xong chuỗi.
Phí của đội ngũ
Phí mạng, tối đa
Bạn trả
Gas chưa dùng sẽ trở về ví của bạn sau một số khối.
Ví của bạn không đủ HTML.
Bạn có thể có tối đa 3 dự án đang mở.
Dùng từ 3 đến 30 chữ cái tiếng Anh hoặc chữ số cho tên.
Dùng từ 2 đến 8 chữ cái tiếng Anh hoặc chữ số cho ký hiệu.
Ký hiệu này đã được dùng.
Viết tổng cung bằng số nguyên.
Lần thử trước thất bại. Không có token nào được tạo, nhưng phí mạng đã bị dùng.
Chưa có token nào ở đây.
Mã nguồn hợp đồng
Người tạo
Mạng không chấp nhận. Không có token nào được tạo.
Sau khi thay đổi, đội ngũ sẽ kiểm tra lại dự án.
Sửa
Sắp ra mắt
Chúng tôi mang bệ phóng đến HTMLCOIN. Các token HRC20 mới sẽ bắt đầu tại đây.
Ai cũng có thể mô tả một token: tên, ký hiệu, tổng cung và mục đích.
Đội ngũ kiểm tra từng dự án trước khi hiển thị.
Cùng với bệ phóng, chúng tôi sẽ mở DAO, tổ chức tự trị phi tập trung. Cộng đồng sẽ cùng nhau quyết định về HTMLCOIN.
Thành viên đưa ra đề xuất về tương lai của HTMLCOIN.
Bạn bỏ phiếu bằng ví. Miễn phí và không có coin nào di chuyển.
Càng nhiều HTML thì phiếu càng nặng, có giới hạn cho mỗi ví.
Mỗi phiếu đều có chữ ký và công khai, nên ai cũng kiểm tra được kết quả.
Ngày mở sẽ được thông báo trong mục tin tức.
Sắp ra mắt: bệ phóng và DAO của HTMLCOIN
Những gì đã sẵn sàng trong HTMLCOIN Hub
Ví: mở ví cũ hoặc tạo ví mới, xem số dư HTML và HRC20.
Chợ: cung cấp dịch vụ, tìm việc và bán hàng, có đơn hàng, trò chuyện riêng và đánh giá.
Danh thiếp số và hồ sơ thú cưng có liên kết và mã QR.
Lucky Spin: các vòng miễn phí cùng thành viên khác.
Bot Telegram: toàn bộ hub như một ứng dụng, có số dư và thông báo đơn hàng.
Sách trợ giúp, tìm kiếm, sách trắng và hỗ trợ bằng 18 ngôn ngữ.
Nút của chúng tôi đang sao chép chuỗi. Việc gửi coin sẽ mở sau khi chúng tôi thử nghiệm xong.
Sách trợ giúp
Tìm trong trợ giúp, trang, token và tin đăng
Không tìm thấy gì. Hãy thử từ khác hoặc hỏi bộ phận hỗ trợ.
Đọc thêm
Tin vui: chuỗi HTMLCOIN đang hoạt động
Các nút khác vẫn hoạt động. Ngày 25 tháng 12 năm 2026, mạng đã vượt khối 4,357,620 và khoảng mỗi phút vẫn có một khối mới.
Chúng tôi chỉ biết vài nút đang cập nhật. Chuỗi cần thêm nút, thợ đào và người stake độc lập.
`;var Yc=`홈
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
코인을 받고 볼 수 있습니다. 전송은 아직 열리지 않았습니다. 아직 큰 금액을 옮기지 마세요.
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
전송은 아직 열리지 않았습니다. 먼저 시험하고 있습니다.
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
아직 소식이 없습니다.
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
투표
제안을 올리고 지갑으로 투표하세요.
새 제안
투표 진행 중
투표 종료
팀에서 승인하지 않음
{0}에 종료
{0}개 지갑이 투표함
찬성
반대
기권
내 투표
서명하고 투표하기
답을 하나 선택하세요.
투표가 저장되었습니다. 종료 전까지 바꿀 수 있습니다.
내 주소, 잔액, 투표 내용은 공개됩니다.
각 표는 블록 {0}의 HTML 잔액으로 계산됩니다.
우리 노드가 이 블록에 도달하면 잔액이 계산됩니다.
지갑 하나는 최대 {0} HTML까지 계산됩니다. HTML이 있는 지갑이 최소 {1}개 투표해야 합니다.
결과: {0}
투표한 지갑이 부족합니다.
동률입니다.
결과를 어떻게 실행할지는 팀이 결정합니다. 투표 자체로 코인이 이동하지는 않습니다.
무엇을 결정해야 하나요?
선택지를 한 줄에 하나씩 쓰세요. 찬성, 반대, 기권을 쓰려면 비워 두세요.
투표 기간(일)
제안 보내기
투표를 열기 전에 팀이 제안을 확인합니다.
아직 제안이 없습니다.
이 제안의 투표는 종료되었습니다.
이미 대기 중인 제안이 2개 있습니다.
투표한 지갑
서로 다른 선택지를 2~6개 입력하세요.
서명이 포함된 전체 투표
런치패드
팀이 프로젝트를 확인한 뒤 나만의 HRC20 토큰을 만드세요.
새 토큰
내 토큰
토큰 이름
심볼
소수 자릿수
모든 토큰은 내 지갑으로 들어옵니다. 공급량은 고정이며 누구도 추가 발행, 전송 중지, 토큰 회수를 할 수 없습니다.
검토 요청하기
여기에 있다는 이유만으로 토큰을 사지 마세요. 토큰은 가치를 모두 잃을 수 있습니다.
아직 생성되지 않음
토큰 생성됨
네트워크 대기 중
토큰 만들기
토큰 생성은 우리 노드가 체인 복사를 마치면 열립니다.
팀 수수료
네트워크 수수료(최대)
지불 금액
사용하지 않은 가스는 몇 블록 후 지갑으로 돌아옵니다.
지갑에 HTML이 부족합니다.
진행 중인 프로젝트는 최대 3개까지 가능합니다.
이름은 영문자 또는 숫자 3~30자로 쓰세요.
심볼은 영문자 또는 숫자 2~8자로 쓰세요.
이미 사용 중인 심볼입니다.
공급량은 정수로 쓰세요.
지난 시도가 실패했습니다. 토큰은 만들어지지 않았지만 네트워크 수수료는 사용되었습니다.
아직 토큰이 없습니다.
계약 소스 코드
만든 사람
네트워크가 받아들이지 않았습니다. 토큰이 만들어지지 않았습니다.
변경 후에는 팀이 프로젝트를 다시 확인합니다.
수정
곧 공개
HTMLCOIN에 런치패드를 선보입니다. 새로운 HRC20 토큰이 여기서 시작됩니다.
누구나 토큰의 이름, 심볼, 공급량, 목적을 소개할 수 있습니다.
팀이 모든 프로젝트를 공개 전에 확인합니다.
런치패드와 함께 탈중앙화 자율 조직인 DAO를 시작합니다. HTMLCOIN의 일을 커뮤니티가 함께 결정합니다.
회원은 HTMLCOIN의 미래에 대해 제안합니다.
지갑으로 투표합니다. 무료이며 코인은 움직이지 않습니다.
HTML이 많을수록 표의 비중이 커지며 지갑마다 한도가 있습니다.
모든 표는 서명되고 공개되므로 누구나 결과를 확인할 수 있습니다.
공개 날짜는 소식에서 알려 드립니다.
곧 공개: HTMLCOIN 런치패드와 DAO
HTMLCOIN 허브에 준비된 기능
지갑: 예전 지갑을 열거나 새로 만들고 HTML과 HRC20 잔액을 확인하세요.
마켓: 서비스 제공, 일자리 찾기, 물품 판매를 주문, 비공개 채팅, 후기와 함께 이용하세요.
링크와 QR 코드가 있는 디지털 명함과 반려동물 프로필.
럭키 스핀: 다른 회원과 함께하는 무료 라운드.
텔레그램 봇: 허브 전체를 앱처럼, 잔액과 주문 알림까지.
도움말 책, 사이트 검색, 백서, 지원을 18개 언어로 제공합니다.
우리 노드가 체인을 복사하고 있습니다. 코인 전송은 시험을 마친 후 열립니다.
도움말 책
도움말, 페이지, 토큰, 게시글 검색
찾은 결과가 없습니다. 다른 단어로 찾거나 지원팀에 문의하세요.
더 읽기
좋은 소식: HTMLCOIN 체인이 작동하고 있습니다
다른 노드들은 계속 작동했습니다. 2026년 12월 25일 네트워크는 블록 4,357,620을 넘었으며 지금도 약 1분마다 새 블록이 나옵니다.
최신 상태인 노드는 몇 개만 알고 있습니다. 체인에는 더 많은 독립 노드, 채굴자, 스테이커가 필요합니다.
`;var Zc=`ホーム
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
コインの受け取りと確認ができます。送付はまだ開いていません。まだ大きな金額を移さないでください。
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
送付はまだ開いていません。先にテストしています。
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
お知らせはまだありません。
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
投票
提案を出し、ウォレットで投票できます。
新しい提案
投票受付中
投票は終了しました
チームは承認しませんでした
{0}に終了
{0}個のウォレットが投票
賛成
反対
棄権
あなたの投票
署名して投票する
答えを1つ選んでください。
投票を保存しました。終了まで変更できます。
アドレス、残高、投票内容は公開されます。
各票はブロック{0}時点のHTML残高で数えます。
残高は、当方のノードがこのブロックに届いた時点で数えます。
1つのウォレットは最大{0} HTMLまで数えます。HTMLを持つウォレットが{1}個以上投票する必要があります。
結果:{0}
投票したウォレットが足りません。
同数でした。
結果の実行方法はチームが決めます。投票そのものでコインは動きません。
何を決めますか?
選択肢を1行に1つずつ書いてください。賛成・反対・棄権にする場合は空欄のままにします。
投票の日数
提案を送る
投票を始める前にチームが提案を確認します。
提案はまだありません。
この提案の投票は締め切られました。
確認待ちの提案がすでに2件あります。
投票したウォレット
異なる選択肢を2~6個書いてください。
署名付きのすべての投票
ローンチパッド
チームがプロジェクトを確認した後、自分のHRC20トークンを作れます。
新しいトークン
自分のトークン
トークン名
シンボル
小数点以下の桁数
すべてのトークンはあなたのウォレットに入ります。発行量は固定で、追加発行、送付の停止、回収は誰にもできません。
確認を依頼する
ここに載っているという理由だけでトークンを買わないでください。価値がすべて失われることがあります。
まだ作成されていません
トークン作成済み
ネットワーク待ち
トークンを作成する
トークンの作成は、ノードがチェーンのコピーを終えると開きます。
チーム手数料
ネットワーク手数料(最大)
支払額
使われなかったガスは、数ブロック後にウォレットへ戻ります。
ウォレットのHTMLが足りません。
進行中のプロジェクトは3件までです。
名前は英字または数字3~30文字で入力してください。
シンボルは英字または数字2~8文字で入力してください。
このシンボルはすでに使われています。
発行量は整数で入力してください。
前回は失敗しました。トークンは作られませんでしたが、ネットワーク手数料は使われました。
トークンはまだありません。
コントラクトのソースコード
作成者
ネットワークに受け付けられませんでした。トークンは作られていません。
変更すると、チームがもう一度プロジェクトを確認します。
編集
近日公開
HTMLCOINにローンチパッドを用意しています。新しいHRC20トークンはここから始まります。
名前、シンボル、発行量、目的など、誰でもトークンを紹介できます。
公開する前に、チームが各プロジェクトを確認します。
ローンチパッドと一緒に、分散型自律組織であるDAOを始めます。HTMLCOINのことはコミュニティが一緒に決めます。
メンバーがHTMLCOINの将来について提案します。
ウォレットで投票します。無料で、コインは動きません。
HTMLが多いほど票の重みが増えますが、ウォレットごとに上限があります。
すべての票は署名され公開されるので、誰でも結果を確認できます。
公開日はお知らせで発表します。
近日公開:HTMLCOINのローンチパッドとDAO
HTMLCOINハブで使えるもの
ウォレット:古いものを開くか新しく作り、HTMLとHRC20の残高を確認できます。
マーケット:サービスの提供、仕事探し、販売を、注文、非公開チャット、レビュー付きで行えます。
リンクとQRコード付きのデジタル名刺とペットのプロフィール。
ラッキースピン:ほかのメンバーと遊ぶ無料ラウンド。
Telegramボット:ハブ全体をアプリのように使え、残高と注文のお知らせも届きます。
ヘルプブック、サイト内検索、ホワイトペーパー、サポートを18言語で用意しています。
ノードがチェーンをコピーしています。コインの送付は、テストが終わってから開きます。
ヘルプブック
ヘルプ、ページ、トークン、掲載を検索
見つかりませんでした。別の言葉を試すか、サポートに聞いてください。
続きを読む
良いお知らせ:HTMLCOINのチェーンは動いています
ほかのノードは動き続けていました。2026年12月25日にネットワークはブロック4,357,620を超え、今も約1分ごとに新しいブロックが届きます。
最新の状態にあるノードは、わずかしか確認できていません。独立したノード、マイナー、ステーカーがもっと必要です。
`;var $c=`首页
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
您可以接收和查看币。发送尚未开放。请暂时不要把大额资金转到这里。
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
发送尚未开放。我们正在先行测试。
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
还没有新闻。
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
投票
提出提案并用您的钱包投票。
新提案
正在投票
投票已结束
团队未接受
{0} 结束
已有 {0} 个钱包投票
赞成
反对
弃权
您的投票
签名并投票
请选择一个答案。
您的投票已保存,结束前可以更改。
您的地址、余额和投票是公开的。
每票按区块 {0} 时的 HTML 余额计算。
当我们的节点到达该区块时才会计算余额。
单个钱包最多按 {0} HTML 计算。至少需要 {1} 个持有 HTML 的钱包投票。
结果:{0}
投票的钱包数量不足。
投票结果持平。
如何执行结果由团队决定。投票本身不会转移任何币。
需要决定什么?
选项,每行一个。留空则使用赞成、反对和弃权。
投票天数
发送提案
开放投票前,团队会先审核提案。
还没有提案。
此提案的投票已关闭。
您已有 2 个提案在等待审核。
谁投了票
请填写 2 到 6 个不同的选项。
所有投票及签名
发射台
团队审核您的项目后,即可创建您自己的 HRC20 代币。
新代币
我的代币
代币名称
符号
小数位数
所有代币都会进入您的钱包。总量固定:任何人都不能增发、停止转账或收回代币。
提交审核
不要仅仅因为代币列在这里就购买。代币可能失去全部价值。
尚未创建
代币已创建
等待网络确认
创建该代币
我们的节点复制完链后,将开放代币创建。
团队费用
网络费用上限
您支付
未使用的 gas 会在若干区块后退回您的钱包。
您的钱包没有足够的 HTML。
您最多可以有 3 个进行中的项目。
名称请使用 3 到 30 个英文字母或数字。
符号请使用 2 到 8 个英文字母或数字。
此符号已被使用。
总量请填写整数。
上次尝试失败。没有创建代币,但网络费用已被消耗。
这里还没有代币。
合约源代码
创建者
网络没有接受此交易。没有创建代币。
修改后,团队会重新审核项目。
编辑
即将推出
我们将为 HTMLCOIN 带来发射台。新的 HRC20 代币将从这里开始。
任何人都可以介绍代币:名称、符号、总量和用途。
每个项目在展示前都由团队审核。
与发射台一起,我们将启动 DAO,即去中心化自治组织。社区将共同决定 HTMLCOIN 的事务。
会员就 HTMLCOIN 的未来提出提案。
您用钱包投票。免费,且不会转移任何币。
HTML 越多,投票权重越大,但每个钱包有上限。
每张票都有签名并公开,任何人都可以核对结果。
开放日期将在新闻中公布。
即将推出:HTMLCOIN 发射台和 DAO
HTMLCOIN 中心已有的功能
钱包:打开旧钱包或新建钱包,查看 HTML 和 HRC20 余额。
市场:提供服务、找工作、出售物品,并有订单、私聊和评价。
带链接和二维码的电子名片与宠物资料。
幸运转盘:与其他会员一起参加免费轮次。
Telegram 机器人:像应用一样使用整个中心,并有余额和订单提醒。
帮助手册、站内搜索、白皮书和支持,提供 18 种语言。
我们的节点正在复制链。测试完成后会开放发送币。
帮助手册
搜索帮助、页面、代币和发布内容
没有找到结果。请换个词或咨询客服。
阅读更多
好消息:HTMLCOIN 链正在运行
其他节点一直在运行。2026 年 12 月 25 日,网络已超过区块 4,357,620,目前仍约每分钟产生一个新区块。
我们只知道少数几个保持最新的节点。链需要更多独立的节点、矿工和质押者。
`;var Pp="about tech paper com sup h1 sub cta1 cta2 st_sync st_pause st_live st_off blocks about_h about_p tech_h t1h t1 t2h t2 t3h t3 n1 n2 n3 plan_h p1 p2 p3 p4 wallet_h wallet_p paper_h paper_p com_h com_p who_h who_p foot".split(" "),Mo={en:"English",tl:"Filipino",ur:"اردو",hi:"हिन्दी",ar:"العربية",fa:"فارسی",es:"Español",pt:"Português",fr:"Français",de:"Deutsch",nl:"Nederlands",ru:"Русский",tr:"Türkçe",id:"Bahasa Indonesia",vi:"Tiếng Việt",ko:"한국어",ja:"日本語",zh:"中文"},Jc=["ur","ar","fa"];var Xc={en:qa,tl:Mc,ur:Sc,hi:Rc,ar:zc,fa:jc,es:Dc,pt:_c,fr:Pc,de:qc,nl:Kc,ru:Fc,tr:Uc,id:Vc,vi:Gc,ko:Yc,ja:Zc,zh:$c},So=e=>e.trimEnd().split(`
`),Qc=new Map(So(qa).map((e,t)=>[e,t])),rn="en",Wc=So(qa),Me=()=>rn;function Ro(e){rn=Xc[e]?e:"en",Wc=So(Xc[rn]),document.documentElement.lang=rn,document.documentElement.dir=Jc.includes(rn)?"rtl":"ltr"}function el(){let e;try{e=localStorage.getItem("hcLang")}catch{}Ro(e)}var Y=(e,...t)=>{let a=Qc.get(e);return(a===void 0?e:Wc[a]).replace(/\{(\d)\}/g,(n,r)=>t[r])};var A0=e=>Qc.has(e),Ge=e=>A0(e)||rn==="en"?Y(e):Y("Something went wrong. Please try again.");var zo=e=>document.createTextNode(e),On=async e=>{let t=await fetch(e);if(!t.ok)throw 0;return t.json()},Bn=e=>e.normalize("NFKD").replace(/[\u0300-\u036f\u064b-\u065f]/g,"").toLowerCase(),tl=[["wallet","Wallet","Open your wallet and see your assets."],["market","Market","Services, jobs and items for sale"],["orders","Orders and chats","Market"],["card","Digital card","Share your contact details with one link or QR code."],["pets","Pets","Keep health records and make a page that helps if a pet gets lost."],["tokens","HRC20 tokens","SVM, CDEX"],["spin","Lucky Spin","Try the wheel for free. No coins are used."],["launch","Launchpad","Make your own HRC20 token after the team has checked your project."],["dao","Voting","Make proposals and vote with your wallet."],["news","News","News from the team"],["support","Support","Ask the team"]],jo="",Do=(e,t)=>{let a=e("input",{type:"search",class:"find",placeholder:Y("Search help, pages, tokens and listings"),"aria-label":Y("Search"),maxlength:80,autocomplete:"off"});return a.value=jo,a.oninput=()=>{jo=a.value,t&&t()},a};function nl({h:e,show:t,assets:a}){let n=e("div",{"aria-live":"polite"}),r=[],c=!1,o=null,i=Do(e,()=>{clearTimeout(o),o=setTimeout(l,200)});async function l(){let u=jo.trim();if(!u)return n.replaceChildren(...tl.map(([h,y,k])=>d({href:"#"+h,a:Y(y),b:Y(k)})),d({href:"/help",a:Y("Help book"),b:""}));if(Dt(u)){let h=e("div",{class:"c"},e("p",{},"Loading…"));n.replaceChildren(h);try{h.replaceChildren(e("div",{class:"addr"},zo(u)),await a(u))}catch{h.replaceChildren(e("p",{class:"err"},"The node is busy or offline. Try again soon."))}return}let f=Bn(u).split(/\s+/).filter(Boolean),s=r.map(h=>{let y=Bn(h.a),k=y+" "+Bn(h.b)+" "+(h.k||"");return f.every(C=>k.includes(C))?[f.filter(C=>y.includes(C)).length,h]:null}).filter(Boolean).sort((h,y)=>y[0]-h[0]).slice(0,30);n.replaceChildren(...s.length?s.map(h=>d(h[1])):[e("div",{class:"c"},c?"Nothing found. Try another word or ask support.":"Loading…")])}let d=u=>e("a",{class:"c hit",href:u.href},u.tag&&e("span",{class:"tag"},u.tag),e("b",{class:"t"},zo(u.a)),u.b&&e("span",{class:"m"},zo(u.b.length>180?u.b.slice(0,180)+"…":u.b)));t(e("h2",{},"Search"),i,n),r=tl.map(([u,f,s])=>({href:"#"+u,a:Y(f),b:Y(s),k:Bn(f+" "+s)})),l(),i.focus(),Promise.allSettled([On("/faq/"+Me()+".json").then(u=>u.pages.forEach(([,f],s)=>{for(let h=0;h<f.length;h+=2)r.push({href:"/help#p"+(s+2),a:f[h].slice(2),b:f[h+1],tag:"Help book"})})),On("/api/m/market").then(u=>u.items.forEach(f=>r.push({href:"/l/"+f.tag,a:f.title,b:f.about,k:Bn(f.city+" "+Y(f.cat)),tag:"Market"}))),On("/api/hrc20").then(u=>u.tokens.forEach(f=>r.push({href:"#tokens",a:f.name+" ("+f.symbol+")",b:f.contract,tag:"HRC20 tokens"}))),On("/api/m/launch").then(u=>(u.items||[]).forEach(f=>r.push({href:"#launch",a:f.name+" ("+f.symbol+")",b:f.about,k:f.contract,tag:"Launchpad"}))),On("/api/desk/news").then(u=>u.news.forEach(f=>r.push({href:"#news",a:Y(f.title),b:f.body.split(`
`).map(s=>Y(s)).join(" "),tag:"News"})))]).then(()=>{c=!0,i.isConnected&&l()})}var O0=["Anyone can describe a token: its name, symbol, supply and purpose.","The team checks each project before it appears.","All tokens go to your wallet. The supply is fixed: nobody can make more, stop transfers or take tokens back."],B0=["Members make proposals about the future of HTMLCOIN.","You vote with your wallet. It is free and no coins move.","More HTML gives a vote more weight, with a limit for each wallet.","Every vote is signed and public, so anyone can check the result."],_o=(e,t)=>[e("h2",{},t==="dao"?"DAO":"Launchpad"),e("div",{class:"c warn"},e("span",{class:"tag new"},"Coming soon"),e("b",{class:"t"},t==="dao"?"Voting":"HRC20 tokens"),e("p",{},t==="dao"?"Together with the launchpad we will start a DAO, a decentralised autonomous organisation. The community will decide on HTMLCOIN together.":"We are bringing a launchpad to HTMLCOIN. New HRC20 tokens will start here."),e("ul",{},(t==="dao"?B0:O0).map(a=>e("li",{},a))),e("p",{class:"m"},"The opening date will be announced in the news."),e("div",{class:"row"},e("a",{class:"btn",href:"#news"},"News")))];var N0=e=>Uint8Array.from(e.match(/../g)||[],t=>parseInt(t,16)),L0=e=>e.match(/../g).reverse().join(""),lt=(e,t)=>{let a="";e=BigInt(e);for(let n=0;n<t;n++)a+=Number(e&255n).toString(16).padStart(2,"0"),e>>=8n;return a},Ka=e=>e<253?lt(e,1):e<65536?"fd"+lt(e,2):"fe"+lt(e,4),Fa=e=>{let t=e.length/2;return t<76?lt(t,1)+e:t<256?"4c"+lt(t,1)+e:"4d"+lt(t,2)+e},al=e=>{let t="";for(e=BigInt(e);e;e>>=8n)t+=lt(e&255n,1);return Fa(parseInt(t.slice(-2),16)&128?t+"00":t)},Ua=e=>{let t=Dt(e);if(!t)throw new Error("This is not an HTMLCOIN address.");return t.kind==="key"?"76a914"+t.hash+"88ac":"a914"+t.hash+"87"},rl=(e,t,a)=>"0104"+al(t)+al(a)+Fa(e)+"c1";function ol(e,t,a,n,r=0n){let c=t.reduce((l,d)=>l+BigInt(d.sat),0n),o=[],i=0n;for(let l of e){o.push(l),i+=BigInt(l.sat);let d=20+o.length*149+t.reduce((f,s)=>f+s.script.length/2+12,0)+34,u=BigInt(Math.ceil(d*n/1e3))+BigInt(r);if(i>=c+u){let f=i-c-u,s=f>=200000n;return{used:o,outs:s?[...t,{script:Ua(a),sat:f}]:t,fee:s?u:u+f}}}return null}function il({used:e,outs:t},a,n=!0){let r=jt.getPublicKey(a,n),c=Ua(_a(r)),o=l=>"02000000"+Ka(e.length)+e.map((d,u)=>L0(d.txid)+lt(d.n,4)+(l(u)===""?"00":Ka(l(u).length/2)+l(u))+"ffffffff").join("")+Ka(t.length)+t.map(d=>lt(d.sat,8)+Ka(d.script.length/2)+d.script).join("")+"00000000",i=e.map((l,d)=>{let u=je(je(N0(o(s=>s===d?c:"")+"01000000"))),f=jt.sign(u,a,{prehash:!1,format:"der",lowS:!0});return Fa(Da(f)+"01")+Fa(Da(r))});return o(l=>i[l])}var Pe=e=>document.createTextNode(e),Po=e=>Ie(e,8)+" HTML",sl={target:"_blank",rel:"noopener nofollow ugc"};function cl({h:e,show:t,errBox:a,busy:n,load:r,M:c}){let o=b=>b.contract?"Token created":b.txid?"Waiting for the network":b.state==="ok"?"Not created yet":b.state==="wait"?"Waiting for the team":"Not accepted by the team",i=b=>e("span",{class:"tag"+(b.contract?" live":"")},o(b)),l=(b,O)=>e("button",{class:"b pick petrow",onclick:O},b.photo&&e("img",{src:b.photo,alt:"",loading:"lazy"}),e("span",{},i(b),e("b",{},Pe(b.name+" ("+b.symbol+")")),e("span",{},Pe(Y("Total supply")+": "+Ie(b.supply,0))))),d=()=>e("p",{class:"m"},"Do not buy a token only because it is listed here. Tokens can lose all their value."),u=!1;async function f(){let b;if(c.ready())b=await c.call("launch");else{let O=await fetch("/api/m/launch");if(b=await O.json(),!O.ok)throw new Error(b.error)}return u=b.live,b}let s=b=>t(e("div",{class:"c"},e("p",{class:"err",role:"alert"},Ge(b.message)),e("div",{class:"row"},e("button",{class:"b",onclick:h},"Back"))));async function h(){t(e("h2",{},"Launchpad"),e("p",{},"Loading…"));let b;try{b=await f()}catch(O){return s(O)}t(e("h2",{},"Launchpad"),e("p",{},"Make your own HRC20 token after the team has checked your project."),e("div",{class:"row"},e("button",{onclick:()=>c.ready()?k(null):c.signInThen("launch")},"New token")),!b.live&&e("p",{class:"m"},"Token creation opens when our node has finished copying the chain."),b.mine.length>0&&[e("h2",{},"My tokens"),b.mine.map(O=>l(O,()=>y(O,!0))),e("h2",{},"HRC20 tokens")],b.items.length?b.items.map(O=>l(O,()=>y(O,b.mine.some(j=>j.tag===O.tag)))):e("div",{class:"c"},"No tokens here yet."),d())}function y(b,O){t(e("h2",{},Pe(b.name)),e("div",{class:"c"},i(b),e("b",{class:"t"},Pe(b.symbol)),b.photo&&e("img",{class:"ph",src:b.photo,alt:""}),e("p",{class:"txt lft"},Pe(b.about)),e("dl",{},[["Total supply",Ie(b.supply,0)+" "+b.symbol],["Decimals",String(b.dec)],["Creator",b.by]].map(([j,ee])=>e("div",{},e("dt",{},j),e("dd",{},Pe(ee))))),b.contract&&[e("div",{class:"m"},"Contract"),e("div",{class:"addr"},Pe(b.contract))],e("div",{class:"row"},b.web&&e("a",{class:"btn b",href:b.web,...sl},"Website"),b.telegram&&e("a",{class:"btn b",href:b.telegram,...sl},Pe("Telegram")))),e("p",{class:"m"},"All tokens go to your wallet. The supply is fixed: nobody can make more, stop transfers or take tokens back."),e("p",{},e("a",{href:"/token.sol",target:"_blank"},"Contract source code")),d(),O&&!b.contract&&!b.txid&&e("div",{class:"c"},b.failed&&e("p",{class:"err"},"The last try failed. No token was made, but the network fee was used."),b.state==="ok"&&!u&&e("p",{class:"m"},"Token creation opens when our node has finished copying the chain."),e("div",{class:"row"},b.state==="ok"&&e("button",{disabled:!u,onclick:()=>C(b)},"Create the token"),e("button",{class:"b",onclick:()=>k(b)},"Edit"))),e("div",{class:"row"},e("button",{class:"b",onclick:h},"Back")))}function k(b){let O=b||{dec:8},j=c.photoField(O.photo),ee=a(),F=e("button",{},"Send for review"),te=(I,T,A)=>c.field("k-"+I,T,O[I]===void 0?"":String(O[I]),A),H=I=>document.getElementById("k-"+I).value.trim();F.onclick=()=>n(F,ee,async()=>{let I={};for(let T of["name","symbol","supply","dec","about","web","telegram"])I[T]=H(T);await c.call("launch-save",{...c.guard(I),...j.get(),...b?{tag:b.tag}:{}}),h()}),t(e("h2",{},b?Pe(b.name):"New token"),e("div",{class:"c"},b&&e("p",{class:"m"},"After a change the team checks the project again."),te("name","Token name",{maxlength:30}),te("symbol","Symbol",{maxlength:8,autocapitalize:"characters"}),te("supply","Total supply",{inputmode:"numeric",maxlength:20}),te("dec","Decimals",{type:"number",min:0,max:18}),e("p",{class:"m"},"All tokens go to your wallet. The supply is fixed: nobody can make more, stop transfers or take tokens back."),te("about","About",{area:!0,maxlength:3e3}),te("web","Website",{maxlength:200}),te("telegram",Pe("Telegram"),{maxlength:80,autocapitalize:"none"}),j.el,ee,e("div",{class:"row"},F,e("button",{class:"b",onclick:h},"Back"),b&&e("button",{class:"b",onclick:()=>{confirm(Y("Delete this for good?"))&&n(F,ee,async()=>{await c.call("launch-save",{tag:b.tag,remove:1}),h()})}},"Delete"))))}async function C(b){t(e("h2",{},"Create the token"),e("p",{},"Loading…"));let O=r(),j,ee;if(!O||O.address!==b.a)return c.signInThen("launch");try{j=await c.call("launch-plan",{tag:b.tag});let I=BigInt(j.gas)*BigInt(j.price),T=[{script:rl(j.data,j.gas,j.price),sat:0n}];if(j.fee!=="0"&&T.push({script:Ua(j.company),sat:BigInt(j.fee)}),ee=ol(j.coins,T,O.address,j.rate,I),!ee)throw new Error("Your wallet does not have enough HTML.")}catch(I){return s(I)}let F=e("input",{id:"pw",type:"password",autocomplete:"current-password"}),te=a(),H=e("button",{},"Create the token");H.onclick=()=>n(H,te,async()=>{let I=await ct(O.box,F.value),T=I.type==="wif"?st(I.wif):_t(I.words,I.pass,I.index);await c.call("launch-send",{tag:b.tag,hex:il(ee,T.priv,T.compressed!==!1)}),h()}),t(e("h2",{},"Create the token"),e("div",{class:"c warn"},e("b",{class:"t"},Pe(b.name+" ("+b.symbol+")")),e("dl",{},[["Total supply",Ie(b.supply,0)+" "+b.symbol],["Team fee",Po(j.fee)],["Network fee, at most",Po(ee.fee)],["You pay",Po(ee.fee+BigInt(j.fee))]].map(([I,T])=>e("div",{},e("dt",{},I),e("dd",{},Pe(T))))),e("p",{class:"m"},"Unused gas comes back to your wallet after some blocks."),e("p",{},"This cannot be undone. Continue?"),e("label",{for:"pw"},"Password"),F,te,e("div",{class:"row"},H,e("button",{class:"b",onclick:h},"Cancel"))))}return h}var In=e=>document.createTextNode(e),Nn="hcTickets",qo="hcNewsSeen",Ko=(e,t)=>{try{return JSON.parse(localStorage.getItem(e))??t}catch{return t}},Ln=(e,t)=>{try{localStorage.setItem(e,JSON.stringify(t))}catch{}},on=async(e,t,a={})=>{let n=await fetch("/api/desk/"+e,t?{method:"POST",headers:{"Content-Type":"application/json",...a},body:JSON.stringify(t)}:{headers:a}),r=await n.json();if(!n.ok){let c=new Error(r.error||"Something went wrong");throw c.status=n.status,c}return r},Et=e=>new Date(e*1e3).toLocaleString(Me()==="en"?"en-GB":Me(),{calendar:"gregory",day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"});function Fo(e){let t=e.toLowerCase().split(/[^a-z]+/).filter(Boolean);for(let a of[12,15,18,21,24])for(let n=0;n+a<=t.length;n++)if(ja(t.slice(n,n+a).join(" ")))return!0;return e.split(/[^A-Za-z0-9]+/).some(a=>{if(/^(0x)?[0-9a-f]{64}$/i.test(a)||a.length<50||a.length>53)return!1;try{return st(a),!0}catch{return!1}})}function ll({h:e,show:t,errBox:a,busy:n}){let r=[],c={},o=()=>Ko(Nn,[]),i=k=>k.messages.filter(C=>C.team).length,l=()=>({news:r.filter(k=>k.id>Ko(qo,0)).length,support:o().filter(k=>c[k.code]&&i(c[k.code])>(k.seen||0)).length});function d(){let k=l();for(let C of["news","support"]){let b=document.getElementById("b-"+C);b.textContent=k[C]||"",b.hidden=!k[C],k[C]&&b.setAttribute("aria-label",k[C]+" new")}document.title=(k.news+k.support?"("+(k.news+k.support)+") ":"")+"HTMLCOIN Hub"}async function u(){try{r=(await on("news")).news}catch{}for(let k of o().slice(0,10))try{c[k.code]=await on("ticket",null,{"X-Ticket":k.code})}catch(C){C.status===404&&(c[k.code]=null)}d()}let f=k=>{if(Fo(k))throw new Error("Your message contains a wallet phrase or private key. Remove it. Support never needs it.")};function s(){let k=Ko(qo,0),C=e("div",{},e("p",{},"Loading…"));t(e("h2",{},"News from the team"),C),u().then(()=>{C.replaceChildren(...r.length?r.map(b=>e("article",{class:"c"},b.id>k&&e("span",{class:"tag new"},"NEW"),e("b",{class:"t"},In(Y(b.title))),e("div",{class:"m"},Et(b.at)),e("p",{class:"txt"},In(b.body.split(`
`).map(O=>Y(O)).join(`
`))))):[e("div",{class:"c"},e("p",{},"No news yet."))]),r.length&&Ln(qo,r[0].id),d()})}function h(){let k=e("select",{id:"tp"},["Wallet","Node and mining","Tokens","Other"].map(T=>e("option",{value:T},T))),C=e("input",{id:"sj",maxlength:120}),b=e("textarea",{id:"ms",maxlength:4e3}),O=a(),j=e("button",{},"Send ticket");j.onclick=()=>n(j,O,async()=>{if(!C.value.trim()||!b.value.trim())throw new Error("Write a subject and a message.");f(C.value+" "+b.value);let T=await on("open",{topic:k.value,subject:C.value,text:b.value});Ln(Nn,[{code:T.code,subject:C.value.trim(),seen:0},...o()]),y(T.code,!0)});let ee=e("div"),F=e("input",{id:"tc",autocomplete:"off",spellcheck:"false",autocapitalize:"characters"}),te=a(),H=e("button",{class:"b"},"Open ticket");H.onclick=()=>n(H,te,async()=>{let T=F.value.toUpperCase().replace(/[^A-Z2-7]/g,""),A=await on("ticket",null,{"X-Ticket":T});o().some(M=>M.code===T)||Ln(Nn,[{code:T,subject:A.subject,seen:0},...o()]),y(T)});let I=()=>ee.replaceChildren(...o().length?[e("h2",{},"Your tickets"),...o().map(T=>{let A=c[T.code],M=A&&i(A)>(T.seen||0);return e("button",{class:"b pick",onclick:()=>y(T.code)},e("b",{},In(T.subject)),e("span",{},A===null?"Removed by the team":A?M?"New reply":A.open?A.waiting?"Waiting for the team":"Answered":"Closed":""))})]:[]);I(),u().then(I),t(ee,e("h2",{},"Ask the team"),e("div",{class:"c"},e("p",{},e("b",{},"Never send your 12 words, private key or password.")," ","The team will never ask for them."),e("label",{for:"tp"},"Topic"),k,e("label",{for:"sj"},"Subject"),C,e("label",{for:"ms"},"Message"),b,O,e("div",{class:"row"},j)),e("h2",{},"Open a ticket from another device"),e("div",{class:"c"},e("label",{for:"tc"},"Ticket code"),F,te,e("div",{class:"row"},H)))}async function y(k,C){let b=a(),O;try{O=await on("ticket",null,{"X-Ticket":k})}catch(F){return b.textContent=Ge(F.message),t(e("h2",{},"Support"),e("div",{class:"c"},b,e("div",{class:"row"},e("button",{class:"b",onclick:h},"Back"),e("button",{class:"b",onclick:()=>{Ln(Nn,o().filter(te=>te.code!==k)),h()}},"Forget on this device"))))}c[k]=O,Ln(Nn,o().map(F=>F.code===k?{...F,seen:i(O)}:F)),d();let j=e("textarea",{id:"rp",maxlength:4e3}),ee=e("button",{},"Send reply");ee.onclick=()=>n(ee,b,async()=>{if(!j.value.trim())throw new Error("Write a message.");f(j.value),await on("reply",{text:j.value},{"X-Ticket":k}),y(k)}),t(e("h2",{},In(O.subject)),C&&e("div",{class:"c warn"},e("b",{},"Ticket sent"),e("p",{},"It is saved on this device. To read the answer on another device, keep this code. Anyone with the code can read the ticket.")),e("div",{class:"c"},e("div",{class:"m"},[Y("Ticket {0}",O.id),Y(O.topic),Y(O.open?O.waiting?"Waiting for the team":"Answered":"Closed")].join(" · ")),e("div",{class:"addr"},k.match(/.{1,5}/g).join(" "))),I0(e,O),e("div",{class:"c"},e("label",{for:"rp"},"Your reply"),j,b,e("div",{class:"row"},ee,e("button",{class:"b",onclick:h},"Back"))))}return{news:s,support:h,poll:u}}var I0=(e,t)=>e("div",{class:"thread"},t.messages.map(a=>e("div",{class:"msg"+(a.team?" team":"")},e("b",{},Y(a.team?"HTMLCOIN team":"Visitor")),e("span",{class:"m"},Et(a.at)),e("p",{class:"txt"},In(a.body)))));var He=e=>document.createTextNode(e),dl=e=>Ie(e,8).replace(/\.\d+$/,"")+" HTML",Uo=e=>Number(e).toLocaleString("en-US"),M0=e=>[...je(new TextEncoder().encode(e))].map(t=>t.toString(16).padStart(2,"0")).join(""),S0=e=>e.slice(0,6)+"…"+e.slice(-4),Vo=async(e,t)=>{let a=await fetch("/api/m/"+e,t?{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)}:{}),n=await a.json();if(!a.ok)throw new Error(n.error);return n};function ul({h:e,show:t,errBox:a,busy:n,load:r,sign:c,M:o}){let i=y=>t(e("div",{class:"c"},e("p",{class:"err",role:"alert"},Ge(y.message)),e("div",{class:"row"},e("button",{class:"b",onclick:u},"Back")))),l=y=>e("span",{class:"tag"+(y.state==="open"?" live":"")},{open:"Open for voting",done:"Voting has ended",wait:"Waiting for the team",no:"Not accepted by the team"}[y.state]),d=y=>y.result==="win"?Y("Result: {0}",Y(y.options[y.winner])):y.result==="few"?Y("Not enough wallets voted."):y.result==="tie"?Y("The vote is a tie."):"";async function u(){t(e("h2",{},"Voting"),e("p",{},"Loading…"));let y;try{y=o.ready()?await o.call("dao"):await Vo("dao")}catch(k){return i(k)}t(e("h2",{},"Voting"),e("p",{},"Make proposals and vote with your wallet."),e("div",{class:"row"},e("button",{onclick:f},"New proposal")),y.items.length?y.items.map(k=>e("button",{class:"b pick",onclick:()=>s(k.id)},l(k),e("b",{},He(k.title)),e("span",{},He([k.state==="open"?Y("Ends on {0}",Et(k.ends)):d(k),Y("{0} wallets voted",Uo(k.votes))].filter(Boolean).join(" · "))))):e("div",{class:"c"},"No proposals yet."),y.mine.map(k=>e("div",{class:"c"},l(k),e("b",{class:"t"},He(k.title)))))}function f(){if(!o.ready())return o.signInThen("dao");let y=(F,te)=>e("input",{id:F,maxlength:te}),k=y("dt",120),C=e("textarea",{id:"da",maxlength:4e3}),b=e("textarea",{id:"do",maxlength:400}),O=e("select",{id:"dd"},[3,7,14,30].map(F=>e("option",{value:F},He(String(F))))),j=a(),ee=e("button",{},"Send proposal");O.value=7,ee.onclick=()=>n(ee,j,async()=>{let F={title:k.value,about:C.value,options:b.value.split(`
`).map(te=>te.trim()).filter(Boolean),days:+O.value};if(!F.title.trim()||!F.about.trim())throw new Error("Write a title and a description.");o.guard({x:[F.title,F.about,...F.options].join(`
`)}),await o.call("dao-new",F),u()}),t(e("h2",{},"New proposal"),e("div",{class:"c"},e("p",{class:"m"},"The team checks a proposal before voting opens."),e("label",{for:"dt"},"What should be decided?"),k,e("label",{for:"da"},"Details"),C,e("label",{for:"do"},"Choices, one per line. Leave it empty for Yes, No and Abstain."),b,e("label",{for:"dd"},"Days to vote"),O,j,e("div",{class:"row"},ee,e("button",{class:"b",onclick:u},"Back"))))}async function s(y,k){let C;try{C=typeof y=="object"?y:await Vo("dao-get",{id:y})}catch(b){return i(b)}h(C,k)}function h(y,k){let C=y.sums.reduce((F,te)=>F+BigInt(te),0n),b=r(),O=b&&y.list.find(F=>F.a===b.address),j=y.options.map((F,te)=>{let H=C?Number(y.sums[te])/Number(C)*100:0,I=e("i");return I.style.width=H+"%",e("div",{class:"opt"},e("div",{class:"tok"},e("b",{},F),e("span",{},He(H.toFixed(1)+"%"))),e("div",{class:"bar"},I),e("div",{class:"m"},He(dl(y.sums[te]))))}),ee=null;if(y.state==="open"&&!b)ee=e("div",{class:"c"},e("p",{},"Create or open a wallet first."),e("div",{class:"row"},e("button",{onclick:()=>{location.hash="wallet"}},"Wallet")));else if(y.state==="open"){let F=y.options.map((T,A)=>{let M=e("input",{type:"radio",name:"dv",id:"dv"+A,value:A});return O&&O.c===A&&(M.checked=!0),e("label",{class:"ck",for:"dv"+A},M,e("span",{},T))}),te=e("input",{id:"pw",type:"password",autocomplete:"current-password"}),H=a(),I=e("button",{},"Sign and vote");I.onclick=()=>n(I,H,async()=>{let T=document.querySelector("input[name=dv]:checked");if(!T)throw new Error("Choose one answer.");if(M0(JSON.stringify([y.title,y.about,y.options]))!==y.hash)throw new Error("Something went wrong. Please try again.");let A=await ct(b.box,te.value),M=Math.floor(Date.now()/1e3),U=+T.value,W=`HTMLCOIN vote
Site: ${location.host}
Proposal: ${y.id}
Text: ${y.hash}
Choice: ${U+1}
Time: ${M}
Address: ${b.address}
This does not move any coins.`;s(await Vo("dao-vote",{id:y.id,address:b.address,choice:U,time:M,signature:c(A,W)}),!0)}),ee=e("div",{class:"c"},e("h3",{},"Your vote"),F,e("p",{class:"m"},"Your address, balance and vote are public."),e("div",{class:"addr"},He(b.address)),e("label",{for:"pw"},"Password"),te,H,e("div",{class:"row"},I))}t(k&&e("div",{class:"c warn",role:"status"},e("b",{},"Your vote is saved. You can change it until the end.")),e("h2",{},He(y.title)),e("div",{class:"c"},l(y),e("b",{class:"t"},He(Y(y.state==="open"?"Ends on {0}":"Voting has ended",Et(y.ends)))),e("p",{class:"txt lft"},He(y.about))),e("div",{class:"c"},y.result&&e("p",{class:"pr",role:"status"},He(d(y))),j,e("p",{class:"m"},He(Y("{0} wallets voted",Uo(y.votes)))),y.waiting>0&&e("p",{class:"m"},"Balances are counted when our node reaches this block.")),ee,e("div",{class:"c"},e("p",{class:"m"},He(Y("Each vote counts with the HTML balance at block {0}.",Uo(y.snap)))),e("p",{class:"m"},He(Y("One wallet counts for at most {0} HTML. At least {1} wallets with HTML must vote.",Ie(y.cap,8).replace(/\.\d+$/,""),y.quorum))),e("p",{class:"m"},"The team decides how to carry out the result. The vote itself moves no coins.")),y.list.length>0&&[e("h2",{},"Who voted"),e("div",{class:"c"},y.list.map(F=>e("div",{class:"tok"},e("span",{},He(S0(F.a)),e("br"),e("span",{class:"m"},He(F.w===null?"…":dl(F.w)))),e("b",{},y.options[F.c]))),e("p",{},e("a",{href:"/api/m/dao/"+y.id,target:"_blank",rel:"noopener"},"All votes with signatures")))],e("div",{class:"row"},e("button",{class:"b",onclick:u},"Back")))}return u}var Xe=e=>document.createTextNode(e),Qe=Math.PI*2,Yo=["#ffd034","#3d6be0","#e8623d","#7b3f9e","#16a37a","#e34d88","#0793b8","#9ac43c","#f29a2e","#5b4fd6"],R0=["#231a00","#fff","#fff","#fff","#fff","#fff","#fff","#1c2a00","#2a1600","#fff"],Go=e=>e.slice(0,6)+"…"+e.slice(-4),Zo=()=>matchMedia("(prefers-reduced-motion:reduce)").matches,Va=new Image;Va.src="/logo.png";var Mn=[];try{Mn=JSON.parse(localStorage.getItem("hcSpin"))||[]}catch{}var z0=e=>{Mn=[...Mn,e].slice(-40);try{localStorage.setItem("hcSpin",JSON.stringify(Mn))}catch{}},hl=async e=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(e)))].map(t=>t.toString(16).padStart(2,"0")).join(""),j0=async e=>await hl(e.seed)===e.lock&&Number(BigInt("0x"+await hl(e.seed+":"+e.players.join(",")))%BigInt(e.players.length))===e.win;function $o(e){try{let t=window.AudioContext||window.webkitAudioContext,a=$o.ac||($o.ac=new t);a.resume();let n=Math.floor(a.sampleRate*.06),r=a.createBuffer(1,n,a.sampleRate),c=r.getChannelData(0);for(let l=0;l<n;l++)c[l]=(Math.random()*2-1)*(1-l/n)**4;let o=a.createGain(),i=a.currentTime+.05;o.connect(a.destination),o.gain.setValueAtTime(1e-4,i),o.gain.exponentialRampToValueAtTime(.6,i+.4),o.gain.setValueAtTime(.6,i+e-1.2),o.gain.exponentialRampToValueAtTime(1e-4,i+e);for(let l=0;l<e*50;l++){let d=a.createBufferSource(),u=a.createBiquadFilter(),f=a.createGain();d.buffer=r,d.playbackRate.value=.8+Math.random()*.5,u.type="bandpass",u.frequency.value=900+Math.random()*1800,f.gain.value=.25+Math.random()*.5,d.connect(u),u.connect(f),f.connect(o),d.start(i+Math.random()*e)}}catch{}}function D0(){if(Zo())return;let e=document.createElement("canvas"),t=e.getContext("2d"),a=e.width=innerWidth,n=e.height=innerHeight,r=Array.from({length:260},(o,i)=>({x:a/2+(Math.random()-.5)*a*.3,y:n*.35,vx:(Math.random()-.5)*18,vy:-Math.random()*17-4,s:6+Math.random()*8,c:Yo[i%10],r:Math.random()*6}));e.className="conf",document.body.append(e);let c=performance.now();(function o(i){t.clearRect(0,0,a,n);for(let l of r)l.vy+=.32,l.vx*=.995,l.x+=l.vx,l.y+=l.vy,l.r+=.18,t.save(),t.translate(l.x,l.y),t.rotate(l.r),t.fillStyle=l.c,t.fillRect(-l.s/2,-l.s/4,l.s,l.s/2),t.restore();i-c<5e3?requestAnimationFrame(o):e.remove()})(c)}function fl({h:e,show:t,errBox:a,busy:n,M:r}){let c=e("canvas",{width:720,height:720,role:"img","aria-label":Y("Lucky Spin")}),o=c.getContext("2d"),i=e("div"),l=e("div"),d=e("div"),u=a(),f=e("button",{},"Join this round"),s=e("button",{class:"b"},"Spin for free"),h=null,y=null,k=0,C="idle",b=0,O=performance.now(),j="",ee=(G,V)=>G&&G.demo?Y("Player {0}",V):Go(V),F=r.address,te=G=>G===F();function H(G=-1){let X=y?y.players:[],ce=C==="idle"?10:X.length,ie=Qe/ce;o.clearRect(0,0,720,720);let L=o.createRadialGradient(360,360,330,360,360,358);L.addColorStop(0,"#1b2352"),L.addColorStop(.5,"#4a63d8"),L.addColorStop(1,"#1b2352"),o.beginPath(),o.arc(360,360,356,0,Qe),o.fillStyle=L,o.fill();for(let m=0;m<ce;m++){let g=k+m*ie-Math.PI/2,v=X[m];o.beginPath(),o.moveTo(360,360),o.arc(360,360,338,g,g+ie),o.closePath(),o.fillStyle="#fff",o.fill(),o.fillStyle=Yo[m%10],o.globalAlpha=v?1:.3,o.fill(),o.globalAlpha=1,o.strokeStyle="#fff",o.lineWidth=3,o.stroke(),G===m&&(o.globalAlpha=.3+.25*Math.sin(Date.now()/120),o.fillStyle="#fff",o.fill(),o.globalAlpha=1),o.save(),o.translate(360,360),o.rotate(g+ie/2),o.textAlign="right",o.textBaseline="middle",o.fillStyle=v?R0[m%10]:"#232a52",o.font="700 27px system-ui,sans-serif",o.fillText(v?te(v)?"★ "+Y("You"):ee(y,v):Y("Spot {0}",m+1),320,0,220),o.restore()}for(let m=0;m<24;m++){let g=m*Qe/24;o.beginPath(),o.arc(360+Math.cos(g)*347,360+Math.sin(g)*347,5,0,Qe),o.fillStyle=(m+Math.floor(Date.now()/350))%2?"#fff":"#ffd034",o.fill()}o.beginPath(),o.arc(360,360,82,0,Qe),o.fillStyle="#fff",o.fill(),o.lineWidth=7,o.strokeStyle="#ffd034",o.stroke(),Va.complete&&Va.naturalWidth&&o.drawImage(Va,304,304,112,112)}(function G(V){if(!c.isConnected&&h)return;let Q=Math.min(.05,(V-O)/1e3);O=V,C==="idle"&&(Zo()||(k-=.06*Q),H(),I()),requestAnimationFrame(G)})(O);function I(){let G=document.getElementById("sc");if(!G||!h)return;let V=h.round.ends?Math.max(0,h.round.ends-Math.floor(Date.now()/1e3+b)):0,Q=h.round.ends?Y("The wheel turns in {0}",Math.floor(V/60)+":"+String(V%60).padStart(2,"0")):"";G.textContent!==Q&&(G.textContent=Q)}function T(G){C="stop",y=G,s.disabled=!0,G.demo||z0(G.id);let V=Qe/G.players.length,Q=k,X=-(G.win+.5)*V,ce=((Q-X)%Qe+Qe)%Qe+Qe*7,ie=Zo()?60:7e3,L=performance.now();M(Y("Spinning…")),(function m(g){if(!c.isConnected)return;let v=Math.min(1,Math.max(0,g-L)/ie);if(k=Q-ce*(1-(1-v)**4),H(),v<1)return requestAnimationFrame(m);A(G);let B=Date.now()+6e3;(function p(){c.isConnected&&(H(G.win),Date.now()<B?requestAnimationFrame(p):(C="idle",s.disabled=!1,j="",U()))})()})(L)}function A(G){let V=G.players[G.win],Q=te(V),X=G.demo?Y("Player {0} wins this demo round.",V):Y("{0} won round {1}.",Go(V),G.id),ce=e("button",{},"Next round"),ie=e("div",{class:"win",role:"dialog","aria-modal":"true","aria-label":Y("Congratulations!")},e("div",{class:"c"},e("div",{class:"cup"},Xe("🏆")),e("h2",{},G.demo?"Lucky Spin demo":Q?"You won!":"Congratulations!"),e("p",{},Xe(X)),!G.demo&&e("div",{class:"addr"},Xe(V)),e("p",{class:"m"},G.demo?"This is only a demo. No coins are paid or won. Rounds with HTMLCOIN are not open.":"This was a free round, so there is no prize."),e("div",{class:"row"},ce))),L=()=>{ie.remove(),removeEventListener("hashchange",L)};ce.onclick=L,ie.onclick=m=>{m.target===ie&&L()},ie.onkeydown=m=>{m.key==="Escape"&&L()},addEventListener("hashchange",L),document.body.append(ie),ce.focus(),M(X),D0(),$o(Q?6:4)}let M=G=>i.replaceChildren(e("b",{class:"t"},Xe(G)));function U(){if(!h||C!=="idle")return;y=h.round;let G=h.round.players,V=JSON.stringify([h.round,h.past.map(X=>X.id),F()]);if(V===j)return;j=V;let Q=G.some(te);i.replaceChildren(e("b",{class:"t"},Xe(Y("Round {0}",h.round.id))),e("div",{class:"m"},Xe(Y("{0} of 10 players",G.length))),e("b",{id:"sc",class:"pr"})),I(),f.disabled=Q,f.textContent=Y(Q?"You are in this round":"Join this round"),l.replaceChildren(...G.map((X,ce)=>{let ie=e("i",{class:"dot"});return ie.style.background=Yo[ce],e("div",{class:"tok"},e("span",{},ie,Xe(te(X)?X+" ("+Y("You")+")":X)))})),G.length||l.replaceChildren(e("p",{class:"m"},Xe(Y("{0} of 10 players",0)))),d.replaceChildren(...h.past.length?h.past.map(X=>{let ce=e("span",{class:"m",role:"status"}),ie=e("button",{class:"b sm"},"Check the result");return ie.onclick=async()=>{ce.textContent=Y(await j0(X)?"The result is correct.":"The result does not match. Please tell support.")},e("div",{class:"tok"},e("span",{},e("b",{},Xe("🏆 "+Go(X.players[X.win]))),e("br"),e("span",{class:"m"},Xe(Y("Round {0}",X.id)+", "+Y("{0} of 10 players",X.players.length))),e("br"),ce),ie)}):[e("p",{class:"m"},"No rounds have finished yet.")])}function W(G){let V=!h;h=G,b=G.now-Date.now()/1e3;let Q=G.past.find(X=>G.now-X.drawn<(V?60:600)&&!Mn.includes(X.id));Q&&C==="idle"?T(Q):U()}let ne=async()=>{try{let G=await fetch("/api/m/spin");if(!G.ok)throw 0;W(await G.json())}catch{h||M(Y("Something went wrong. Please try again."))}};s.onclick=()=>{if(C!=="idle")return;let G=new Uint32Array(1);do crypto.getRandomValues(G);while(G[0]>=4294967290);T({demo:!0,players:Array.from({length:10},(V,Q)=>String(Q+1)),win:G[0]%10})},f.onclick=()=>{if(!r.ready())return r.signInThen("spin");n(f,u,async()=>{try{W(await r.call("spin-join",{}))}finally{j=""}}).then(()=>{j="",U()})},t(e("h2",{},"Lucky Spin"),e("div",{class:"c mid"},e("div",{class:"wheel2"},c),i,u,e("div",{class:"row mid2"},f,s),e("p",{class:"m"},"Ten demo players, one winner."),e("p",{class:"m"},"Everyone can see your wallet address when you join.")),e("p",{class:"m"},"The wheel turns when 10 players join, or 10 minutes after the second player."),e("p",{class:"m"},"Free rounds for fun. There is no entry fee and no prize. Rounds with HTMLCOIN are not open."),e("h2",{},"Players"),e("div",{class:"c"},l),e("h2",{},"Recent winners"),e("div",{class:"c"},d),e("h2",{},"How the winner is chosen"),e("div",{class:"c"},e("p",{},"Before a round opens we lock a secret number and show its fingerprint. The winner comes from that number and the list of players, so your browser can check the result afterwards."))),ne();let ae=setInterval(()=>{if(!c.isConnected)return clearInterval(ae);document.hidden||ne()},3e3)}var pl="http://www.w3.org/2000/svg";function gl(e){for(let t of e.querySelectorAll("input[type=password]")){let a=document.createElement("div"),n=document.createElement("button"),r=document.createElementNS(pl,"svg"),c=(l,d)=>{let u=document.createElementNS(pl,l);for(let f in d)u.setAttribute(f,d[f]);return r.append(u),u};r.setAttribute("viewBox","0 0 24 24"),r.setAttribute("aria-hidden","true"),c("path",{d:"M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"}),c("circle",{cx:12,cy:12,r:3});let o=c("path",{d:"M4 20 20 4"}),i=()=>{let l=t.type==="text";n.setAttribute("aria-label",Y(l?"Hide":"Show")),n.setAttribute("aria-pressed",l),o.setAttribute("visibility",l?"visible":"hidden")};a.className="eye",n.type="button",n.append(r),t.setAttribute("autocapitalize","none"),t.setAttribute("spellcheck","false"),t.replaceWith(a),a.append(t,n),i(),n.onclick=()=>{t.type=t.type==="text"?"password":"text",i(),t.focus()}}}function ml(e,t){let a=e(0,"M");a.addData(t),a.make();let n=a.getModuleCount(),r=8,c=4,o=document.createElement("canvas");o.className="qr",o.setAttribute("role","img"),o.setAttribute("aria-label","QR code"),o.width=o.height=(n+c*2)*r;let i=o.getContext("2d");i.fillStyle="#fff",i.fillRect(0,0,o.width,o.height),i.fillStyle="#000";for(let l=0;l<n;l++)for(let d=0;d<n;d++)a.isDark(l,d)&&i.fillRect((d+c)*r,(l+c)*r,r,r);return o}var Jo={telegram:"Telegram",x:"X",facebook:"Facebook",instagram:"Instagram",linkedin:"LinkedIn",youtube:"YouTube"};var de=e=>document.createTextNode(e),Ga="hcMember",_0=new TextEncoder,Ye=()=>{try{return JSON.parse(localStorage.getItem(Ga))}catch{return null}},bl=e=>{let t=_0.encode(e);return t.length<253?[t.length,...t]:[253,t.length&255,t.length>>8,...t]};function yl(e,t){let{priv:a}=e.type==="wif"?st(e.wif):_t(e.words,e.pass,e.index),n=je(je(new Uint8Array([...bl(`HTMLCOIN Signed Message:
`),...bl(t)]))),r=jt.sign(n,a,{prehash:!1,format:"recovered"}),c=e.type!=="wif"||st(e.wif).compressed;return r[0]+=27+(c?4:0),btoa(String.fromCharCode(...r))}var wl=e=>e?new Date(e+"T00:00:00Z").toLocaleDateString(Me()==="en"?"en-GB":Me(),{calendar:"gregory",timeZone:"UTC",day:"numeric",month:"short",year:"numeric"}):"",P0=["Dog","Cat","Bird","Rabbit","Horse","Other"];function kl({h:e,show:t,errBox:a,busy:n,load:r,qr:c}){let o=null,i=async(p,w)=>{let E=Ye(),N=await fetch("/api/m/"+p,{headers:{"X-Member":E?E.key:"",...w?{"Content-Type":"application/json"}:{}},...w?{method:"POST",body:JSON.stringify(w)}:{}}),z=await N.json();if(N.ok)return z;throw N.status===401&&E&&(localStorage.removeItem(Ga),o&&o()),new Error(z.error||"Something went wrong. Please try again.")},l=(p,w,E,N={})=>{let{area:z,...P}=N,D=e(z?"textarea":"input",{id:p,...P});return D.value=E||"",[e("label",{for:p},w),D]},d=(p,w,E)=>{let N=e("input",{type:"checkbox",id:p});return N.checked=!!E,e("label",{class:"ck",for:p},N,e("span",{},w))},u=p=>document.getElementById(p).value.trim(),f=p=>document.getElementById(p).checked,s=p=>{if(Fo(Object.values(p).filter(w=>typeof w=="string"&&w.length<2e3).join(` 
 `)))throw new Error("Your message contains a wallet phrase or private key. Remove it. Support never needs it.");return p};function h(p){o=()=>h(p);let w=r(),E=e("h2",{},"Sign in with your wallet");if(!w)return t(E,e("div",{class:"c"},e("p",{},"Create or open a wallet first."),e("div",{class:"row"},e("button",{onclick:()=>{location.hash="wallet"}},"Wallet"))));let N=e("input",{id:"pw",type:"password",autocomplete:"current-password"}),z=a(),P=e("button",{},"Sign in");P.onclick=()=>n(P,z,async()=>{let D=await ct(w.box,N.value),{code:_}=await i("code"),q=`HTMLCOIN sign-in
Site: ${location.host}
Address: ${w.address}
Code: ${_}
This does not move any coins.`;localStorage.setItem(Ga,JSON.stringify(await i("login",{address:w.address,code:_,signature:yl(D,q)}))),p()}),t(E,e("div",{class:"c"},e("p",{},"Your wallet signs a short message to prove the address is yours. No coins move and no fee is paid."),e("div",{class:"addr"},de(w.address)),e("label",{for:"pw"},"Password"),N,z,e("div",{class:"row"},P)))}let y=p=>{let w=Ye(),E=r();return w&&(!E||E.address===w.address)?(o=()=>h(p),!0):(h(p),!1)},k=p=>e("div",{class:"row"},e("button",{class:"b",onclick:async()=>{await i("logout",{}).catch(()=>{}),localStorage.removeItem(Ga),p()}},"Sign out"));function C(p){let w,E=e("img",{class:"ph",alt:""}),N=e("input",{type:"file",id:"photo",accept:"image/jpeg,image/png,image/webp"}),z=a(),P=e("button",{class:"b",onclick:()=>{w=null,N.value="",D("")}},"Remove photo"),D=_=>{E.hidden=P.hidden=!_,_&&(E.src=_)};return N.onchange=async()=>{z.textContent="";let _=N.files[0];if(_)try{let q=await createImageBitmap(_),K=Math.min(1,700/Math.max(q.width,q.height)),J=e("canvas",{width:Math.max(1,Math.round(q.width*K)),height:Math.max(1,Math.round(q.height*K))}),S=J.getContext("2d");S.fillStyle="#fff",S.fillRect(0,0,J.width,J.height),S.drawImage(q,0,0,J.width,J.height);let Z=.86,$;do $=J.toDataURL("image/jpeg",Z),Z-=.15;while($.length>38e4&&Z>.2);w=$.split(",")[1],D($)}catch{N.value="",z.textContent=Y("This photo cannot be used. Choose a JPG or PNG picture.")}},D(p),{el:[e("label",{for:"photo"},"Photo"),E,N,z,P],get:()=>w===void 0?{}:{photo:w}}}let b=p=>{let w=e("button",{class:"b"},"Copy link");return w.onclick=async()=>{try{await navigator.clipboard.writeText(p),w.textContent=Y("Copied")}catch{w.textContent=Y("Select and copy it by hand")}setTimeout(()=>{w.textContent=Y("Copy link")},1800)},w},O=p=>e("div",{class:"c"},c(p),e("div",{class:"addr"},de(p)),e("div",{class:"row"},e("a",{class:"btn",href:p},"View page"),b(p))),j=p=>t(e("div",{class:"c"},e("p",{class:"err",role:"alert"},Ge(p.message))));async function ee(p){if(!y(ee))return;t(e("h2",{},"Digital card"),e("p",{},"Loading…"));let w;try{w=(await i("card")).card}catch(K){return Ye()?j(K):null}let E=w||{},N=C(E.photo),z=a(),P=e("button",{},"Save"),D=K=>(K||"").replace(/^https:\/\/(www\.)?/,""),_=e("div",{class:"cols"},[0,1,2,3,4,5].map(K=>{let J=e("input",{type:"radio",name:"col",value:K,"aria-label":Y("Colour")+" "+(K+1)});return J.checked=K===(E.color||0),e("label",{class:"th"+K},J)}));P.onclick=()=>n(P,z,async()=>{let K={slug:u("slug").toLowerCase(),color:_.querySelector("input:checked").value,showAddress:f("sa")};for(let J of["name","role","company","bio","phone","email","web","city",...Object.keys(Jo)])K[J]=u("f-"+J);if(!K.name)throw new Error("Write a name.");await i("card",{...s(K),...N.get()}),ee(!0)});let q=(K,J,S)=>l("f-"+K,J,E[K],S);t(e("h2",{},"Digital card"),p&&e("div",{class:"c warn",role:"status"},e("b",{},"Saved")),w&&O(location.origin+"/c/"+w.slug),e("div",{class:"c"},e("p",{class:"m"},"Anyone with the link can see this page. Add only what you want to share."),N.el,q("name","Name",{maxlength:80}),q("role","Job or title",{maxlength:80}),q("company","Company",{maxlength:80}),q("bio","About",{area:!0,maxlength:600}),q("phone","Phone",{type:"tel",maxlength:30}),q("email","Email",{type:"email",maxlength:120}),q("web","Website",{maxlength:200}),q("city","City",{maxlength:60}),Object.entries(Jo).map(([K,J])=>l("f-"+K,de(J),D(E[K]),{maxlength:200,autocapitalize:"none"})),l("slug","Card link",E.slug,{maxlength:40,autocapitalize:"none",spellcheck:"false"}),e("p",{class:"m"},"Use 3 to 40 small letters, numbers or dashes."),e("p",{class:"lb"},"Colour"),_,d("sa","Show my HTMLCOIN address",E.address),z,e("div",{class:"row"},P,w&&e("button",{class:"b",onclick:()=>{confirm(Y("Delete this for good?"))&&n(P,z,async()=>{await i("card",{remove:1}),ee()})}},"Delete"))),k(ee))}async function F(){let p=e("div");fetch("/api/m/lost").then(P=>P.json()).then(P=>p.replaceChildren(...P.pets.length?P.pets.map(D=>e("a",{class:"c petrow",href:"/p/"+D.tag},D.photo&&e("img",{src:D.photo,alt:"",loading:"lazy"}),e("span",{},e("b",{},de(D.name)),e("span",{class:"m"},de([Y(D.kind),D.breed,D.city].filter(Boolean).join(", ")))))):[e("div",{class:"c"},"No pets are marked as lost.")])).catch(()=>{});let w=Ye(),E=r(),N=[e("h2",{},"Lost pets"),p];if(o=()=>F(),!w||E&&E.address!==w.address)return t(e("h2",{},"Pets"),e("div",{class:"c"},e("p",{},"Keep health records and make a page that helps if a pet gets lost."),e("div",{class:"row"},e("button",{onclick:()=>h(F)},"Sign in with your wallet"))),N);let z;try{z=(await i("pets")).pets}catch(P){return Ye()?j(P):null}t(e("h2",{},"Pets"),z.map(P=>e("button",{class:"b pick petrow",onclick:()=>H(P)},P.photo&&e("img",{src:P.photo,alt:""}),e("span",{},e("b",{},de(P.name)),e("span",{},de([Y(P.kind),P.breed,P.lost?Y("LOST"):""].filter(Boolean).join(", ")))))),e("div",{class:"row"},z.length<5&&e("button",{onclick:()=>H(null)},"Add a pet")),k(F),N)}let te=async p=>{let w=(await i("pets")).pets.find(E=>E.id===p);w?H(w):F()};function H(p){let w=p||{kind:"Dog"},E=C(w.photo),N=a(),z=e("button",{},"Save"),P=e("select",{id:"pk"},P0.map(S=>e("option",{value:S},S)));P.value=w.kind,z.onclick=()=>n(z,N,async()=>{let S={kind:P.value,showPhone:f("sp"),lost:f("lo")};for(let Z of["name","breed","born","city","phone","bio"])S[Z]=u("p-"+Z);if(!S.name)throw new Error("Write a name.");await i("pet",{...s(S),...E.get(),...p?{id:p.id}:{}}),p?await te(p.id):F()});let D=(S,Z,$)=>l("p-"+S,Z,w[S],$),_=e("div",{class:"c"},e("p",{class:"m"},"Anyone with the link can see this page. Add only what you want to share."),E.el,D("name","Name",{maxlength:60}),e("label",{for:"pk"},"Animal"),P,D("breed","Breed",{maxlength:60}),D("born","Date of birth",{type:"date"}),D("city","City",{maxlength:60}),D("bio","About",{area:!0,maxlength:600}),D("phone","Phone",{type:"tel",maxlength:30}),d("sp","Show my phone number on the pet's page",w.showPhone),d("lo","This pet is lost",w.lost),N,e("div",{class:"row"},z,e("button",{class:"b",onclick:F},"Back"),p&&e("button",{class:"b",onclick:()=>{confirm(Y("Delete this for good?"))&&n(z,N,async()=>{await i("pet",{id:p.id,remove:1}),F()})}},"Delete")));if(!p)return t(e("h2",{},"Add a pet"),_);let q=a(),K=e("button",{},"Add"),J=e("select",{id:"rk"},["Vaccination","Vet visit","Medicine","Other"].map(S=>e("option",{value:S},S)));K.onclick=()=>n(K,q,async()=>{await i("record",s({pet:p.id,kind:J.value,title:u("rt"),date:u("rd"),due:u("ru")})),await te(p.id)}),t(e("h2",{},de(p.name)),O(location.origin+"/p/"+p.tag),_,e("h2",{},"Health records"),e("div",{class:"c"},e("p",{class:"m"},"Only you can see these records."),p.records.map(S=>e("div",{class:"tok"},e("span",{},e("b",{},de(S.title)),e("br"),e("span",{class:"m"},de([Y(S.kind),wl(S.date),S.due&&Y("Next date")+": "+wl(S.due)].filter(Boolean).join(", ")))),e("button",{class:"b sm",onclick:()=>n(K,q,async()=>{await i("record",{pet:p.id,remove:S.id}),await te(p.id)})},"Delete"))),e("label",{for:"rk"},"Health records"),J,l("rt","Details","",{maxlength:120}),l("rd","Date","",{type:"date"}),l("ru","Next date","",{type:"date"}),q,e("div",{class:"row"},K)))}let I={service:["Services","I offer a service"],job:["Jobs","I need someone for a job"],sale:["For sale","I am selling something"]},T=["Design","Programming","Writing","Translation","Marketing","Electronics","Home and garden","Clothes","Other"],A=p=>[Y(I[p.type][0]),Y(p.cat),p.city].filter(Boolean).join(", ");async function M(){o=()=>M(),t(e("h2",{},"Services, jobs and items for sale"),e("p",{},"Loading…"));let p;try{p=(await(await fetch("/api/m/market")).json()).items}catch(D){return j(D)}let w="",E=e("div"),N=e("input",{id:"mq",type:"search",placeholder:Y("Search"),"aria-label":Y("Search")}),z=e("div",{class:"row"}),P=()=>{for(let q of z.children){let K=q.dataset.t===w;q.className=K?"sm":"b sm",q.setAttribute("aria-pressed",K)}let D=N.value.trim().toLowerCase(),_=p.filter(q=>(!w||q.type===w)&&(!D||(q.title+" "+q.about+" "+q.city+" "+Y(q.cat)).toLowerCase().includes(D)));E.replaceChildren(..._.length?_.map(q=>e("a",{class:"c petrow",href:"/l/"+q.tag},q.photo&&e("img",{src:q.photo,alt:"",loading:"lazy"}),e("span",{},e("b",{},de(q.title)),e("span",{class:"m"},de(A(q))),e("span",{class:"pr"},q.price?de(q.price):"Price to be agreed"),q.rating.n>0&&e("span",{class:"m"},de(G(q.rating)))))):[e("div",{class:"c"},"No listings here yet.")])};for(let[D,_]of[["","Market"],...Object.entries(I).map(([q,K])=>[q,K[0]])])z.append(e("button",{"data-t":D,onclick:()=>{w=D,P()}},_));N.oninput=P,t(e("h2",{},"Services, jobs and items for sale"),e("div",{class:"row"},e("button",{onclick:()=>ce()},"Orders and chats"),e("button",{class:"b",onclick:()=>U()},"My listings")),z,e("p",{},N),E,e("p",{class:"m"},"HTMLCOIN does not hold payments or check listings. Do not pay a stranger in advance.")),P()}async function U(){if(!y(U))return;let p;try{p=(await i("listings")).items}catch(w){return Ye()?j(w):null}t(e("h2",{},"My listings"),p.map(w=>e("button",{class:"b pick petrow",onclick:()=>W(w)},w.photo&&e("img",{src:w.photo,alt:""}),e("span",{},e("b",{},de(w.title)),e("span",{},de(w.until*1e3<Date.now()?Y("Closed"):A(w)))))),e("div",{class:"row"},p.length<10&&e("button",{onclick:()=>W(null)},"Add a listing"),e("button",{class:"b",onclick:M},"Back")),e("p",{class:"m"},"A listing closes by itself after 60 days."),k(M))}function W(p){let w=p||{type:"service",cat:"Design"},E=C(w.photo),N=a(),z=e("button",{},"Save"),P=(K,J,S)=>{let Z=e("select",{id:K},J.map(([$,re])=>e("option",{value:$},re)));return Z.value=S,Z},D=P("lt",Object.entries(I).map(([K,J])=>[K,J[1]]),w.type),_=P("lc",T.map(K=>[K,K]),w.cat),q=(K,J,S)=>l("l-"+K,J,K==="telegram"?(w[K]||"").replace("https://t.me/","@"):w[K],S);z.onclick=()=>n(z,N,async()=>{let K={type:D.value,cat:_.value};for(let J of["title","about","price","city","telegram","email","phone"])K[J]=u("l-"+J);if(!K.title||!K.about)throw new Error("Write a title and a description.");await i("listing",{...s(K),...E.get(),...p?{id:p.id}:{}}),U()}),t(e("h2",{},p?de(p.title):"Add a listing"),p&&O(location.origin+"/l/"+p.tag),e("div",{class:"c"},e("p",{class:"m"},"Do not list anything illegal, weapons, drugs, adult content or investment offers."),e("label",{for:"lt"},"Topic"),D,e("label",{for:"lc"},"Category"),_,q("title","Title",{maxlength:90}),q("about","Details",{area:!0,maxlength:1500}),q("price","Price",{maxlength:40}),q("city","City",{maxlength:60}),E.el,e("h3",{},"Contact"),e("p",{class:"m"},"Only signed-in members can see your contact details."),q("telegram",de("Telegram"),{maxlength:80,autocapitalize:"none"}),q("email","Email",{type:"email",maxlength:120}),q("phone","Phone",{type:"tel",maxlength:30}),N,e("div",{class:"row"},z,e("button",{class:"b",onclick:U},"Back"),p&&e("button",{class:"b",onclick:()=>{confirm(Y("Delete this for good?"))&&n(z,N,async()=>{await i("listing",{id:p.id,remove:1}),U()})}},"Delete"))))}let ne={new:"Waiting for an answer",work:"In progress",fin:"Marked as finished",done:"Completed",off:"Cancelled"},ae={accept:"Accept",decline:"Decline",finish:"Mark as finished",confirm:"Confirm it is complete",cancel:"Cancel this order"},G=p=>"★ "+p.s+" ("+p.n+")",V=null,Q=()=>e("p",{class:"m"},"Never send your 12 words, private key or password.");async function X(){let p=Ye(),w=document.getElementById("b-market"),E=0;if(p)try{let N=await fetch("/api/m/unread",{headers:{"X-Member":p.key}});N.ok&&(E=(await N.json()).n)}catch{}w.textContent=E||"",w.hidden=!E}async function ce(){if(!y(ce))return;let p;try{p=(await i("orders")).items}catch(w){return Ye()?j(w):null}X(),t(e("h2",{},"Orders and chats"),p.length?p.map(w=>e("button",{class:"b pick",onclick:()=>L(w.id)},e("b",{},de(w.title)),e("span",{},de(w.peer+", "+Y(ne[w.state]))),w.fresh>0&&e("span",{class:"tag new"},"NEW"))):e("div",{class:"c"},"Nothing here yet."),ie(),e("div",{class:"row"},e("button",{class:"b",onclick:M},"Back")),k(M))}function ie(){let p=a(),w=e("button",{class:"b"},"Get order alerts on Telegram"),E=e("div",{class:"row"},w);return w.onclick=()=>n(w,p,async()=>{let{url:N}=await i("watch-code",{});E.replaceChildren(e("a",{class:"btn",href:N,target:"_blank",rel:"noopener",onclick:z=>{jn()&&(z.preventDefault(),et("web_app_open_tg_link",{path_full:N.slice(12)}))}},"Open Telegram"))}),e("div",{class:"c"},E,p,e("p",{class:"m"},"The alert only says that there is news. It never shows the message."))}async function L(p){try{m(await i("order",{id:p}))}catch(w){Ye()&&j(w)}}function m(p,w){clearInterval(V),X();let E=a(),N=e("div",{class:"thread"}),z=e("textarea",{id:"om",maxlength:2e3}),P=e("button",{},"Send"),D=p.state==="done"||p.state==="off",_=-1,q=$=>{$.messages.length!==_&&(_=$.messages.length,N.replaceChildren(...$.messages.map(re=>re.ev?e("p",{class:"m mid"},de((re.me?Y("You"):$.peer)+": "+Y(ne[re.ev])+", "+Et(re.at))):e("div",{class:"msg"+(re.me?" team":"")},e("b",{},re.me?"You":de($.peer)),e("span",{class:"m"},de(Et(re.at))),e("p",{class:"txt"},de(re.body))))))};P.onclick=()=>n(P,E,async()=>{if(!z.value.trim())throw new Error("Write a message.");s({text:z.value});let $=await i("order-say",{id:p.id,text:z.value});z.value="",q($)});let K=$=>{let re=e("button",{class:$==="decline"||$==="cancel"?"b":""},ae[$]);return re.onclick=()=>{$!=="accept"&&!confirm(Y("This cannot be undone. Continue?"))||n(re,E,async()=>{let le;try{le=await i("order-do",{id:p.id,act:$,from:p.state})}catch(ye){if(!/^The order has changed/.test(ye.message))throw ye;return le=await i("order",{id:p.id}),m(le,"The order has changed.")}m(le)})},re},J=e("select",{id:"st"},[5,4,3,2,1].map($=>e("option",{value:$},de("★".repeat($)+"☆".repeat(5-$))))),S=e("input",{id:"rt",maxlength:300}),Z=e("button",{},"Send review");Z.onclick=()=>n(Z,E,async()=>{s({text:S.value}),m(await i("order-rate",{id:p.id,stars:+J.value,text:S.value}))}),t(e("h2",{},de(p.title)),e("div",{class:"c"},e("span",{class:"tag"},ne[p.state]),e("b",{class:"t"},de(p.peer)),p.rating.n>0&&e("p",{class:"m"},de(G(p.rating))),p.can.includes("confirm")&&e("p",{class:"m"},"Confirm only after you have received the work or the item."),e("div",{class:"row"},p.can.filter($=>ae[$]).map(K)),w&&e("p",{class:"err",role:"alert"},w),E),N,p.can.includes("rate")&&e("div",{class:"c"},e("h3",{},"Rate this member"),e("p",{class:"m"},"Everyone can read your review."),e("label",{for:"st"},"Stars"),J,e("label",{for:"rt"},"Write a short review"),S,e("div",{class:"row"},Z)),D?e("p",{class:"m"},"This order is closed."):e("div",{class:"c"},e("label",{for:"om"},"Message"),z,Q(),e("div",{class:"row"},P)),e("div",{class:"row"},e("button",{class:"b",onclick:ce},"Back")),e("p",{class:"m"},"HTMLCOIN does not hold payments or check listings. Do not pay a stranger in advance.")),q(p),V=setInterval(async()=>{if(!N.isConnected)return clearInterval(V);if(!document.hidden)try{let $=await i("order",{id:p.id});if(!N.isConnected)return;$.state!==p.state&&!z.value&&!S.value?m($):q($)}catch{}},8e3)}let g={service:"Order this service",job:"Apply for this job",sale:"Ask to buy"};function v(){let p=null;try{p=JSON.parse(sessionStorage.getItem("hcOrder"))}catch{}if(!p||!g[p.type])return M();if(!y(v))return;let w=e("textarea",{id:"om",maxlength:2e3}),E=a(),N=e("button",{},"Send");N.onclick=()=>n(N,E,async()=>{if(!w.value.trim())throw new Error("Write a message.");s({text:w.value});let z=await i("order-new",{tag:p.tag,text:w.value});try{sessionStorage.removeItem("hcOrder")}catch{}m(z)}),t(e("h2",{},g[p.type]),e("div",{class:"c"},e("b",{class:"t"},de(p.title)),e("p",{class:"m"},"Your message opens a chat. The other member can accept or decline."),e("label",{for:"om"},"Message"),w,Q(),E,e("div",{class:"row"},N,e("button",{class:"b",onclick:M},"Back"))))}function B(){let p=()=>{let w=null;try{w=sessionStorage.getItem("hcBack"),sessionStorage.removeItem("hcBack")}catch{}location.href=/^\/l\/[0-9a-f]{10}$/.test(w||"")?w:"/app#market"};y(p)&&p()}return{card:ee,pets:F,market:M,signin:B,orders:ce,ask:v,unread:X,call:i,address:()=>{let p=Ye();return p?p.address:""},guard:s,field:l,photoField:C,sign:yl,ready:()=>{let p=Ye(),w=r();return!!p&&(!w||w.address===p.address)},signInThen:p=>h(()=>{location.hash="#"+p,dispatchEvent(new Event("hashchange"))})}}var Za=null;try{let e=new URL(location.href),t=e.searchParams.get("link");t&&(sessionStorage.setItem("hcLink",t),e.searchParams.delete("link"),history.replaceState(null,"",e)),Za=t||sessionStorage.getItem("hcLink")}catch{}var q0=()=>{Za=null;try{sessionStorage.removeItem("hcLink")}catch{}},ei="htmlcoinWallet1",vl=document.getElementById("main"),x=(e,t,...a)=>{let n=document.createElement(e);for(let[r,c]of Object.entries(t||{}))r.startsWith("on")?n.addEventListener(r.slice(2),c):r==="class"?n.className=c:c===!0?n.setAttribute(r,""):c!==!1&&c!=null&&n.setAttribute(r,c);return n.append(...a.flat(9).filter(r=>r!=null&&r!==!1).map(r=>typeof r=="string"?Y(r):r)),n},We=e=>document.createTextNode(e),me=(...e)=>{vl.replaceChildren(...e.flat(9).filter(Boolean)),gl(vl)},Xo=e=>Number(e).toLocaleString("en-US"),Qo=e=>new Date(e*1e3).toLocaleDateString(Me()==="en"?"en-GB":Me(),{calendar:"gregory",day:"numeric",month:"long",year:"numeric"}),Rn=()=>{try{let e=JSON.parse(localStorage.getItem(ei));return e&&e.address&&e.box?e:null}catch{return null}},Sn=async e=>{let t=await fetch(e),a=await t.json();if(!t.ok)throw new Error(a.error||"Something went wrong");return a},Te=null,Ya="home",qt=null,Ke=async(e,t,a)=>{t.textContent="",e.disabled=!0;try{await a()}catch(n){t.textContent=Ge(n.message)}e.disabled=!1},Fe=()=>x("p",{class:"err",role:"alert"}),xl={syncing:["Copying the chain","SYNCING"],paused:["Chain is paused","PAUSED"],live:["Chain is running","LIVE"],offline:["Node is offline","OFFLINE"]};function El(){let e=Te;if(!e)return x("div",{class:"c"},"Loading…");let[t,a]=xl[e.state]||xl.offline,n=e.height?Math.min(100,e.height/e.target*100):0,r=x("i");return r.style.width=n+"%",x("div",{class:"c"},x("span",{class:"tag"+(e.state==="live"?" live":"")},a),x("b",{class:"t"},t),e.height?[x("div",{class:"big"},Xo(e.height)),x("div",{class:"m"},Y("of {0} blocks",Xo(e.target))),x("div",{class:"bar",role:"img","aria-label":n.toFixed(1)+" percent copied"},r),x("div",{class:"m"},Y("{0}% copied. Latest block here: {1}. Connected nodes: {2}.",n.toFixed(1),Qo(e.tipTime),e.peers))]:x("p",{class:"m"},"We cannot reach the node right now."),e.state==="paused"&&x("p",{class:"m"},"No new blocks are arriving, so payments cannot be confirmed yet."))}var Wo=e=>!(Te&&Te.open&&Te.open[e]),Hl=()=>Te&&Te.open&&(!Te.open.dao||!Te.open.launch)?x("a",{class:"c soonb",href:"#news"},x("span",{class:"tag new"},"Coming soon"),x("b",{class:"t"},"Coming soon: the HTMLCOIN launchpad and DAO"),x("p",{},"We are bringing a launchpad to HTMLCOIN. New HRC20 tokens will start here."),x("p",{},"Together with the launchpad we will start a DAO, a decentralised autonomous organisation. The community will decide on HTMLCOIN together."),x("u",{},"Read more")):"";function K0(){let e=x("input",{id:"look",autocomplete:"off",spellcheck:"false",placeholder:"H…"}),t=Fe(),a=x("div"),n=x("button",{},"Check balance");n.onclick=()=>Ke(n,t,async()=>{a.replaceChildren();let c=e.value.trim();if(!Dt(c))throw new Error("This is not an HTMLCOIN address.");a.replaceChildren(await ti(c))});let r=Do(x);r.onkeydown=c=>{c.key==="Enter"&&(location.hash="search")},me(x("div",{class:"findrow"},r,x("button",{onclick:()=>{location.hash="search"}},"Search")),x("div",{id:"soon"},Hl()),x("h2",{},"Network"),x("div",{id:"net"},El()),x("h2",{},"Start here"),x("div",{class:"grid"},dt("#wallet","Wallet",Rn()?"Open your wallet and see your assets.":"Create a wallet, or open your old one with its 12 words.","TEST","new"),dt("#tokens","HRC20 tokens","SVM, CDEX","HRC20","new"),dt("#market","Market","Services, jobs and items for sale","NEW","new"),dt("#card","Digital card","Share your contact details with one link or QR code.","NEW","new"),dt("#pets","Pets","Keep health records and make a page that helps if a pet gets lost.","NEW","new"),dt("#spin","Lucky Spin","Try the wheel for free. No coins are used.","DEMO","new"),dt("#launch","Launchpad","Make your own HRC20 token after the team has checked your project.",Wo("launch")?"Coming soon":"HRC20","new"),dt("#dao","Voting","Make proposals and vote with your wallet.",Wo("dao")?"Coming soon":"DAO","new"),dt("/help","Help book","Search help, pages, tokens and listings","FAQ","new")),x("h2",{},"Check any address"),x("div",{class:"c"},x("label",{for:"look"},"HTMLCOIN address"),e,x("div",{class:"row"},n),t,a))}var dt=(e,t,a,n,r)=>x("a",{class:"c",href:e},x("span",{class:"tag "+r},n),x("b",{class:"t"},t),x("div",{class:"m"},a)),$a=e=>e.state==="syncing"?Y("Not final. Our node has copied blocks up to {0}, so newer coins are not counted yet.",e.tipTime?Qo(e.tipTime):"…"):e.state==="paused"?Y("Balance on {0}, the latest block we have.",Qo(e.tipTime)):e.state==="offline"?"The node is offline, so this may be old.":"";async function ti(e){let t=await Sn("/api/address/"+e),a=Dt(e),n=x("div");return a.kind==="key"&&Sn("/api/tokens/"+a.hash).then(r=>n.replaceChildren(...V0(r))).catch(()=>n.replaceChildren(x("p",{class:"m"},"Token balances could not be loaded."))),x("div",{},x("div",{class:"big"},Ie(t.balance,8)+" HTML"),t.immature!=="0"&&x("div",{class:"m"},Y("Still maturing from staking or mining: {0} HTML",Ie(t.immature,8))),$a(t)&&x("p",{class:"m"},$a(t)),n)}function Ht(){qt=null;let e=Rn();if(!window.isSecureContext||!crypto.subtle)return me(x("div",{class:"c warn"},x("b",{},"Open this page with https"),x("p",{},"The wallet needs a secure connection before it can create keys.")));if(e)return Bl(e);me(x("h2",{},"Your HTMLCOIN wallet"),x("div",{class:"c"},x("p",{},"The wallet is made on this device. Your phrase and keys are never sent to us."),x("div",{class:"row"},x("button",{onclick:Al},"Create new wallet"),x("button",{class:"b",onclick:()=>Ja()},"I already have a wallet"))),x("div",{class:"c warn"},x("b",{},"Test version"),x("p",{},"You can receive and view coins. Sending is not open yet. Do not move large amounts here yet.")))}function Al(){qt=Ec();let e=qt.split(" ");me(x("h2",{},"Write down these 12 words"),x("div",{class:"c"},x("p",{},"Write them on paper, in this order. Anyone with these words can take your coins. If you lose them, nobody can bring the wallet back."),x("ol",{class:"words"},e.map((t,a)=>x("li",{},x("span",{},String(a+1)),We(t)))),x("div",{class:"row"},x("button",{onclick:F0},"I wrote them down"),x("button",{class:"b",onclick:Ht},"Cancel"))))}function F0(){let e=qt.split(" "),t=crypto.getRandomValues(new Uint32Array(12)),a=[...e.keys()].sort((o,i)=>t[o]-t[i]).slice(0,3).sort((o,i)=>o-i),n=Fe(),r=a.map(o=>x("input",{id:"w"+o,autocomplete:"off",autocapitalize:"none",spellcheck:"false"})),c=()=>{if(a.every((o,i)=>Io(r[i].value)===e[o])){let o=qt;ni({type:"words",words:o,pass:"",index:0},_t(o).address)}else n.textContent=Y("One of the words does not match your paper. Check and try again.")};me(x("h2",{},"Check your words"),x("div",{class:"c"},a.map((o,i)=>[x("label",{for:"w"+o},Y("Word number {0}",o+1)),r[i]]),n,x("div",{class:"row"},x("button",{onclick:c},"Continue"),x("button",{class:"b",onclick:Al},"Start again"))))}function ni(e,t){let a=x("input",{id:"p1",type:"password",autocomplete:"new-password"}),n=x("input",{id:"p2",type:"password",autocomplete:"new-password"}),r=Fe(),c=x("button",{},"Save wallet");c.onclick=()=>Ke(c,r,async()=>{if(a.value.length<10)throw new Error("Use at least 10 characters.");if(a.value!==n.value)throw new Error("The two passwords are different.");let o={address:t,box:await Oc(e,a.value)};localStorage.setItem(ei,JSON.stringify(o)),qt=null,Bl(o)}),me(x("h2",{},"Lock this device"),x("div",{class:"c"},x("p",{},"This password protects the wallet on this device only. Your 12 words or private key can still open the wallet anywhere."),x("label",{for:"p1"},"New password"),a,x("label",{for:"p2"},"Same password again"),n,r,x("div",{class:"row"},c,x("button",{class:"b",onclick:Ht},"Cancel"))))}function Ja(e){let t=Fe(),a=x("button",{},"Continue");if(e){let c=x("input",{id:"k",type:"password",autocomplete:"off"});return a.onclick=()=>Ke(a,t,async()=>{let o;try{o=st(c.value)}catch{throw new Error("This is not an HTMLCOIN private key.")}ni({type:"wif",wif:c.value.trim()},o.address)}),me(x("h2",{},"Open with a private key"),x("div",{class:"c"},x("label",{for:"k"},"Private key (WIF)"),c,t,x("div",{class:"row"},a,x("button",{class:"b",onclick:()=>Ja()},"Use 12 words"))))}let n=x("textarea",{id:"ph",autocomplete:"off",autocapitalize:"none",spellcheck:"false"}),r=x("input",{id:"op",type:"password",autocomplete:"off"});a.onclick=()=>Ke(a,t,async()=>{let c=Io(n.value);if(!ja(c))throw new Error("These words are not a valid phrase. Check the spelling and the order.");await new Promise(o=>setTimeout(o,20)),U0(c,r.value)}),me(x("h2",{},"Open your old wallet"),x("div",{class:"c"},x("label",{for:"ph"},"Your 12 words"),n,x("label",{for:"op"},"Old web wallet password"),r,x("p",{class:"m"},"Leave this empty if your words came from the mobile wallet or from this site. The old HTMLCOIN web wallet mixed its password into the phrase, so without it a different, empty wallet opens."),t,x("div",{class:"row"},a,x("button",{class:"b",onclick:()=>Ja(!0)},"Use a private key (WIF)"),x("button",{class:"b",onclick:Ht},"Cancel"))))}function U0(e,t){let a=x("div");for(let n=0;n<10;n++){let{address:r}=_t(e,t,n),c=x("b",{},"…");a.append(x("button",{class:"b pick",onclick:()=>ni({type:"words",words:e,pass:t,index:n},r)},x("span",{},r),c)),Sn("/api/address/"+r).then(o=>{c.textContent=Ie(o.balance,8)}).catch(()=>{c.textContent="?"})}me(x("h2",{},"Choose your address"),x("div",{class:"c"},x("p",{},"The web wallet used the first address. The mobile wallet could use any of these ten."),Te&&Te.state==="syncing"&&x("p",{class:"m"},"Balances are not final until the chain copy is finished."),a,x("div",{class:"row"},x("button",{class:"b",onclick:()=>Ja()},"Back"))))}function V0(e){let t=r=>x("div",{class:"tok"},x("span",{},We(r.name)),x("b",{},We(Ie(r.balance,r.decimals)+" "+r.symbol))),a=e.tokens.filter(r=>r.balance!=="0"),n=a.filter(r=>!r.listed);return[x("h3",{},"HRC20 tokens"),a.length?a.filter(r=>r.listed).map(t):x("p",{class:"m"},"No HRC20 tokens were found at this address."),n.length>0&&[x("p",{class:"m"},"Other tokens, not checked by the team"),n.map(t)],!e.complete&&x("p",{class:"m"},"The token search is still running, so some tokens may be missing.")].flat(9).filter(Boolean)}function G0(e){if(!Za)return null;let t=Fe(),a=x("button",{},"Connect to the bot"),n=x("div",{class:"c warn"},x("p",{class:"addr"},We(e.address)),a,t);return a.onclick=()=>Ke(a,t,async()=>{let r=await fetch("/api/link",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code:Za,address:e.address})});if(!r.ok)throw new Error((await r.json()).error);q0(),n.replaceChildren(x("b",{},"Connected. You can go back to the chat.")),jn()&&setTimeout(()=>et("web_app_close"),1200)}),n}var Ol=e=>ml(Ic,e);function Bl(e){let t=x("div",{},"Loading balance…"),a=Fe(),n=x("button",{class:"b"},"Refresh"),r=()=>Ke(n,a,async()=>t.replaceChildren(await ti(e.address)));n.onclick=r;let c=x("button",{onclick:async()=>{try{await navigator.clipboard.writeText(e.address),c.textContent=Y("Copied")}catch{c.textContent=Y("Select and copy it by hand")}setTimeout(()=>{c.textContent=Y("Copy address")},1800)}},"Copy address");me(G0(e),x("h2",{},"Your assets"),x("div",{class:"c"},t,a,x("div",{class:"row"},n,x("button",{disabled:!0},"Send"))),x("p",{class:"m"},"Sending is not open yet. We are testing it first."),x("h2",{},"Receive"),x("div",{class:"c"},Ol(e.address),x("div",{class:"addr"},e.address),c),x("h2",{},"New token"),x("div",{class:"c"},x("p",{},"Make your own HRC20 token after the team has checked your project."),x("div",{class:"row"},x("button",{onclick:()=>{location.hash="launch"}},"New token"),Wo("launch")&&x("span",{class:"m"},"Coming soon"))),x("h2",{},"Backup and safety"),x("div",{class:"c"},x("div",{class:"row"},x("button",{class:"b",onclick:()=>Y0(e)},"Show my backup"),x("button",{class:"b",onclick:()=>Z0(e)},"Remove from this device")))),r()}function Nl(e,t,a,n,r){let c=x("input",{id:"pw",type:"password",autocomplete:"current-password"}),o=Fe(),i=x("button",{},a);i.onclick=()=>Ke(i,o,()=>n(c.value)),me(x("h2",{},e),x("div",{class:"c warn"},x("p",{},t),r,x("label",{for:"pw"},"Password"),c,o,x("div",{class:"row"},i,x("button",{class:"b",onclick:Ht},"Back"))))}var Y0=e=>Nl("Show my backup","Make sure nobody can see your screen. Never type these words on another website or send them to anyone.","Show",async t=>{let a=await ct(e.box,t),n=setTimeout(()=>{document.getElementById("bk")&&Ht()},6e4);me(x("h2",{},"Your backup"),x("div",{class:"c",id:"bk"},a.type==="wif"?x("div",{class:"addr"},a.wif):x("ol",{class:"words"},a.words.split(" ").map((r,c)=>x("li",{},x("span",{},String(c+1)),We(r)))),a.pass&&x("p",{},"You also need the old web wallet password that you typed when you opened this wallet."),a.index>0&&x("p",{},Y("Address number {0} in the list.",a.index+1)),x("p",{class:"m"},"This closes by itself after one minute."),x("div",{class:"row"},x("button",{onclick:()=>{clearTimeout(n),Ht()}},"Hide"))))}),Z0=e=>{let t=x("input",{type:"checkbox",id:"ck"});Nl("Remove from this device","The wallet is deleted from this browser. You can open it again only with your 12 words or private key.","Remove",async a=>{if(!t.checked)throw new Error("Please confirm that you have your backup.");await ct(e.box,a),localStorage.removeItem(ei),Ht()},x("label",{class:"ck",for:"ck"},t,"I have my backup on paper"))},Xa=ll({h:x,show:me,errBox:Fe,busy:Ke});async function $0(){let e=x("div",{},x("p",{},"Loading…"));me(x("h2",{},"HRC20 tokens"),e);try{let t=await Sn("/api/hrc20"),a=n=>n===null?"…":typeof n=="number"?Xo(n):n;e.replaceChildren(...t.tokens.map(n=>x("article",{class:"c token"},x("div",{class:"thead"},x("span",{class:"coin"},We(n.symbol.slice(0,1))),x("div",{},x("b",{class:"t"},We(n.name)),x("div",{class:"m"},We(n.symbol))),x("div",{class:"price"},"No market price")),n.supply===null?x("p",{class:"m"},"Our node has not reached this token yet."):x("dl",{},[["Total supply",Ie(n.supply,n.decimals)+" "+n.symbol],["Holders",a(n.holders)],["Transfers",a(n.transfers)]].map(([r,c])=>x("div",{},x("dt",{},r),x("dd",{},We(c))))),x("div",{class:"m"},"Contract"),x("div",{class:"addr"},We(n.contract)))),x("p",{class:"m"},"We have no trading price for this token, so no market value is shown."),$a(t)&&x("p",{class:"m"},$a(t))||"")}catch(t){e.replaceChildren(x("p",{class:"err",role:"alert"},Ge(t.message)))}}var qe=kl({h:x,show:me,errBox:Fe,busy:Ke,load:Rn,qr:Ol}),J0=ul({h:x,show:me,errBox:Fe,busy:Ke,load:Rn,sign:qe.sign,M:qe}),X0=cl({h:x,show:me,errBox:Fe,busy:Ke,load:Rn,M:qe}),Tl=(e,t)=>()=>Te&&Te.open&&!Te.open[e]?me(_o(x,e)):Te&&Te.open?t():(me(x("p",{},"Loading…")),ai().then(()=>{location.hash==="#"+e&&(Te.open&&Te.open[e]?t():me(_o(x,e)))})),Cl={search:()=>nl({h:x,show:me,assets:ti}),dao:Tl("dao",J0),launch:Tl("launch",X0),home:K0,wallet:Ht,tokens:$0,card:()=>qe.card(),pets:()=>qe.pets(),market:()=>qe.market(),signin:()=>qe.signin(),orders:()=>qe.orders(),order:()=>qe.ask(),spin:()=>fl({h:x,show:me,errBox:Fe,busy:Ke,M:qe}),news:Xa.news,support:Xa.support};function Qa(){Ya=Cl[location.hash.slice(1)]?location.hash.slice(1):"home";for(let e of document.querySelectorAll("#nav a")){let t=e.hash.slice(1)===(/^order/.test(Ya)?"market":Ya);e.classList.toggle("on",t),t?e.setAttribute("aria-current","page"):e.removeAttribute("aria-current")}Cl[Ya](),scrollTo(0,0)}async function ai(){try{Te=await Sn("/api/status")}catch{Te={state:"offline"}}let e=document.getElementById("net");e&&e.replaceChildren(El());let t=document.getElementById("soon");t&&t.replaceChildren(Hl())}var Pt=document.getElementById("lang");for(let[e,t]of Object.entries(Mo))Pt.add(new Option(t,e));function Ll(){for(let e of document.querySelectorAll("[data-t]"))e.textContent=Y(e.dataset.t);Pt.value=Me()}Pt.onchange=()=>{if(qt||[...document.querySelectorAll("#main input:not([type=checkbox]):not([type=radio]),#main textarea")].some(e=>e.value)){Pt.value=Me(),Pt.classList.add("no"),setTimeout(()=>Pt.classList.remove("no"),600);return}Ro(Pt.value);try{localStorage.setItem("hcLang",Me())}catch{}Ll(),Qa()};el();Ll();addEventListener("hashchange",Qa);document.getElementById("nav").addEventListener("click",e=>{let t=e.target.closest("a");t&&t.hash===location.hash&&Qa()});Qa();ai();setInterval(ai,2e4);Xa.poll();qe.unread();setInterval(()=>{Xa.poll(),qe.unread()},6e4);})();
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
