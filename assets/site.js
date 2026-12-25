/*! anyzap | MIT License | (c) 2024 Lokuyow | https://github.com/Lokuyow/anyzap
Includes parts of nostr-components (MIT, (c) 2025 saiy2k), and the libraries named in THIRD_PARTY_LICENSES.txt */
"use strict";(()=>{function d(t,e={},...n){let o=document.createElement(t),{class:i,label:r,...s}=e;return i&&(o.className=i),r&&o.setAttribute("aria-label",r),Object.assign(o,s),o.append(...n.filter(a=>a!==void 0)),o}var Eo=new Intl.NumberFormat(void 0,{numberingSystem:"latn"}),Mr=Eo.formatToParts(1e6).find(({type:t})=>t==="group")?.value??",",V=t=>Eo.format(t);function So(t){let e=t.normalize("NFKC").replaceAll(Mr,"").replace(/\s/g,"");return/^\d+$/.test(e)?Number(e):NaN}var ko=t=>V(Math.floor(t/1e3)),_r=[["year",365*24*3600],["month",720*3600],["day",24*3600],["hour",3600],["minute",60]];function To(t,e){let n=Math.max(0,Date.now()/1e3-t),[o,i]=_r.find(([,s])=>n>=s)??["second",1];return new Intl.RelativeTimeFormat(e,{style:"short",numeric:"auto"}).format(o==="second"?0:-Math.floor(n/i),o)}function wt(t){if(t)try{let e=new URL(t);return e.protocol==="https:"||e.protocol==="http:"?e.href:void 0}catch{return}}function fn(t){let[e=0,n=0,o=0]=t.map(i=>i<=.04045?i/12.92:((i+.055)/1.055)**2.4);return .2126*e+.7152*n+.0722*o}var Ir=.179;function Pe(t,e){let n=e?.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i)?.[1];if(!n)return;let o=n.length===3?[...n].map(r=>r+r).join(""):n,i=fn([0,2,4].map(r=>parseInt(o.slice(r,r+2),16)/255));t.style.setProperty("--button",`#${o}`),t.style.setProperty("--on-button",i>Ir?"#000":"#fff"),t.style.setProperty("--bolt","currentColor")}var re="any-zap",Ao=["target","to","relays","show","view","heading","color","theme","amount-colors","anonymous","lang"];function Ro(t){return t.localName===re?!1:t.hasAttribute("data-anyzap-target")?!0:t.hasAttribute("data-nzv-id")?!t.hasAttribute("data-zap-view-id"):t.hasAttribute("data-npub")&&!window.nostrZap}function xt(t){let e=t.localName===re;if(!e&&!t.hasAttribute("data-anyzap-target"))return Or(t);let n=a=>Lo(t,e?a:`data-anyzap-${a}`),o=n("target");if(!o)throw new Error("The element names nothing to zap");let i=n("view"),r=n("theme"),s=t.getAttribute(e?"anonymous":"data-anyzap-anonymous");return{target:o==="page"?zr():o,to:n("to"),relays:n("relays")?.split(","),heading:n("heading"),view:Hr(i)?i:"list",amountColors:n("amount-colors")!=="false",anonymous:s!==null&&s!=="false",lang:n("lang"),color:n("color"),theme:r==="light"||r==="dark"?r:void 0}}function Or(t){let e=i=>Lo(t,`data-${i}`),n=e("nzv-id"),o=n??e("naddr")??e("note-id")??e("npub");if(!o)throw new Error("The element names nothing to zap");return{target:o,to:e("npub"),relays:(e("relay-urls")??e("relays"))?.split(","),heading:e("title"),view:n?"list":"send",amountColors:e("zap-color-mode")?.toLowerCase()!=="false",anonymous:e("anon")==="true",color:e("button-color")}}var Lo=(t,e)=>t.getAttribute(e)?.trim()||void 0,Hr=t=>t==="list"||t==="send";function zr(){return[document.querySelector('link[rel="canonical"][href]')?.href,document.querySelector('meta[property="og:url"]')?.content].map(wt).find(e=>e!==void 0)??document.location.href}function pn(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"}function Be(t,e=""){if(!Number.isSafeInteger(t)||t<0){let n=e&&`"${e}" `;throw new Error(`${n}expected integer >= 0, got ${t}`)}}function O(t,e,n=""){let o=pn(t),i=t?.length,r=e!==void 0;if(!o||r&&i!==e){let s=n&&`"${n}" `,a=r?` of length ${e}`:"",c=o?`length=${i}`:`type=${typeof t}`;throw new Error(s+"expected Uint8Array"+a+", got "+c)}return t}function mn(t,e=!0){if(t.destroyed)throw new Error("Hash instance has been destroyed");if(e&&t.finished)throw new Error("Hash#digest() has already been called")}function No(t,e){O(t,void 0,"digestInto() output");let n=e.outputLen;if(t.length<n)throw new Error('"digestInto() output" expected to be of length >='+n)}function nt(...t){for(let e=0;e<t.length;e++)t[e].fill(0)}function vt(t){return new DataView(t.buffer,t.byteOffset,t.byteLength)}function te(t,e){return t<<32-e|t>>>e}var Po=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",Ur=Array.from({length:256},(t,e)=>e.toString(16).padStart(2,"0"));function _(t){if(O(t),Po)return t.toHex();let e="";for(let n=0;n<t.length;n++)e+=Ur[t[n]];return e}var he={_0:48,_9:57,A:65,F:70,a:97,f:102};function Co(t){if(t>=he._0&&t<=he._9)return t-he._0;if(t>=he.A&&t<=he.F)return t-(he.A-10);if(t>=he.a&&t<=he.f)return t-(he.a-10)}function I(t){if(typeof t!="string")throw new Error("hex string expected, got "+typeof t);if(Po)return Uint8Array.fromHex(t);let e=t.length,n=e/2;if(e%2)throw new Error("hex string expected, got unpadded hex of length "+e);let o=new Uint8Array(n);for(let i=0,r=0;i<n;i++,r+=2){let s=Co(t.charCodeAt(r)),a=Co(t.charCodeAt(r+1));if(s===void 0||a===void 0){let c=t[r]+t[r+1];throw new Error('hex string expected, got non-hex character "'+c+'" at index '+r)}o[i]=s*16+a}return o}function se(...t){let e=0;for(let o=0;o<t.length;o++){let i=t[o];O(i),e+=i.length}let n=new Uint8Array(e);for(let o=0,i=0;o<t.length;o++){let r=t[o];n.set(r,i),i+=r.length}return n}function Bo(t,e={}){let n=(i,r)=>t(r).update(i).digest(),o=t(void 0);return n.outputLen=o.outputLen,n.blockLen=o.blockLen,n.create=i=>t(i),Object.assign(n,e),Object.freeze(n)}function ot(t=32){let e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");return e.getRandomValues(new Uint8Array(t))}var Mo=t=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,t])});function Ho(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"}function zo(t,e){return Array.isArray(e)?e.length===0?!0:t?e.every(n=>typeof n=="string"):e.every(n=>Number.isSafeInteger(n)):!1}function Zr(t){if(typeof t!="function")throw new Error("function expected");return!0}function rt(t,e){if(typeof e!="string")throw new Error(`${t}: string expected`);return!0}function Uo(t){if(!Number.isSafeInteger(t))throw new Error(`invalid integer: ${t}`)}function gn(t){if(!Array.isArray(t))throw new Error("array expected")}function Zo(t,e){if(!zo(!0,e))throw new Error(`${t}: array of strings expected`)}function Do(t,e){if(!zo(!1,e))throw new Error(`${t}: array of numbers expected`)}function Dr(...t){let e=r=>r,n=(r,s)=>a=>r(s(a)),o=t.map(r=>r.encode).reduceRight(n,e),i=t.map(r=>r.decode).reduce(n,e);return{encode:o,decode:i}}function $r(t){let e=typeof t=="string"?t.split(""):t,n=e.length;Zo("alphabet",e);let o=new Map(e.map((i,r)=>[i,r]));return{encode:i=>(gn(i),i.map(r=>{if(!Number.isSafeInteger(r)||r<0||r>=n)throw new Error(`alphabet.encode: digit index outside alphabet "${r}". Allowed: ${t}`);return e[r]})),decode:i=>(gn(i),i.map(r=>{rt("alphabet.decode",r);let s=o.get(r);if(s===void 0)throw new Error(`Unknown letter: "${r}". Allowed: ${t}`);return s}))}}function qr(t=""){return rt("join",t),{encode:e=>(Zo("join.decode",e),e.join(t)),decode:e=>(rt("join.decode",e),e.split(t))}}var $o=(t,e)=>e===0?t:$o(e,t%e),St=(t,e)=>t+(e-$o(t,e)),Et=(()=>{let t=[];for(let e=0;e<40;e++)t.push(2**e);return t})();function bn(t,e,n,o){if(gn(t),e<=0||e>32)throw new Error(`convertRadix2: wrong from=${e}`);if(n<=0||n>32)throw new Error(`convertRadix2: wrong to=${n}`);if(St(e,n)>32)throw new Error(`convertRadix2: carry overflow from=${e} to=${n} carryBits=${St(e,n)}`);let i=0,r=0,s=Et[e],a=Et[n]-1,c=[];for(let l of t){if(Uo(l),l>=s)throw new Error(`convertRadix2: invalid data word=${l} from=${e}`);if(i=i<<e|l,r+e>32)throw new Error(`convertRadix2: carry overflow pos=${r} from=${e}`);for(r+=e;r>=n;r-=n)c.push((i>>r-n&a)>>>0);let h=Et[r];if(h===void 0)throw new Error("invalid carry");i&=h-1}if(i=i<<n-r&a,!o&&r>=e)throw new Error("Excess padding");if(!o&&i>0)throw new Error(`Non-zero padding: ${i}`);return o&&r>0&&c.push(i>>>0),c}function Vr(t,e=!1){if(Uo(t),t<=0||t>32)throw new Error("radix2: bits should be in (0..32]");if(St(8,t)>32||St(t,8)>32)throw new Error("radix2: carry overflow");return{encode:n=>{if(!Ho(n))throw new Error("radix2.encode input should be Uint8Array");return bn(Array.from(n),8,t,!e)},decode:n=>(Do("radix2.decode",n),Uint8Array.from(bn(n,t,8,e)))}}function _o(t){return Zr(t),function(...e){try{return t.apply(null,e)}catch{}}}var yn=Dr($r("qpzry9x8gf2tvdw0s3jn54khce6mua7l"),qr("")),Io=[996825010,642813549,513874426,1027748829,705979059];function it(t){let e=t>>25,n=(t&33554431)<<5;for(let o=0;o<Io.length;o++)(e>>o&1)===1&&(n^=Io[o]);return n}function Oo(t,e,n=1){let o=t.length,i=1;for(let r=0;r<o;r++){let s=t.charCodeAt(r);if(s<33||s>126)throw new Error(`Invalid prefix (${t})`);i=it(i)^s>>5}i=it(i);for(let r=0;r<o;r++)i=it(i)^t.charCodeAt(r)&31;for(let r of e)i=it(i)^r;for(let r=0;r<6;r++)i=it(i);return i^=n,yn.encode(bn([i%Et[30]],30,5,!1))}function Wr(t){let e=t==="bech32"?1:734539939,n=Vr(5),o=n.decode,i=n.encode,r=_o(o);function s(u,f,p=90){rt("bech32.encode prefix",u),Ho(f)&&(f=Array.from(f)),Do("bech32.encode",f);let m=u.length;if(m===0)throw new TypeError(`Invalid prefix length ${m}`);let b=m+7+f.length;if(p!==!1&&b>p)throw new TypeError(`Length ${b} exceeds limit ${p}`);let y=u.toLowerCase(),B=Oo(y,f,e);return`${y}1${yn.encode(f)}${B}`}function a(u,f=90){rt("bech32.decode input",u);let p=u.length;if(p<8||f!==!1&&p>f)throw new TypeError(`invalid string length: ${p} (${u}). Expected (8..${f})`);let m=u.toLowerCase();if(u!==m&&u!==u.toUpperCase())throw new Error("String must be lowercase or uppercase");let b=m.lastIndexOf("1");if(b===0||b===-1)throw new Error('Letter "1" must be present between prefix and data only');let y=m.slice(0,b),B=m.slice(b+1);if(B.length<6)throw new Error("Data must be at least 6 characters long");let A=yn.decode(B).slice(0,-6),q=Oo(y,A,e);if(!B.endsWith(q))throw new Error(`Invalid checksum in ${u}: expected "${q}"`);return{prefix:y,words:A}}let c=_o(a);function l(u){let{prefix:f,words:p}=a(u,!1);return{prefix:f,words:p,bytes:o(p)}}function h(u,f){return s(u,i(f))}return{encode:s,decode:a,encodeFromBytes:h,decodeToBytes:l,decodeUnsafe:c,fromWords:o,fromWordsUnsafe:r,toWords:i}}var ae=Wr("bech32");var kt=new TextDecoder("utf-8"),Tt=new TextEncoder;var qo=5e3;function jr(t){let e=new Uint8Array(4);return e[0]=t>>24&255,e[1]=t>>16&255,e[2]=t>>8&255,e[3]=t&255,e}function Vo(t){let{prefix:e,words:n}=ae.decode(t,qo),o=new Uint8Array(ae.fromWords(n));switch(e){case"nprofile":{let i=wn(o);if(!i[0]?.[0])throw new Error("missing TLV 0 for nprofile");if(i[0][0].length!==32)throw new Error("TLV 0 should be 32 bytes");return{type:"nprofile",data:{pubkey:_(i[0][0]),relays:i[1]?i[1].map(r=>kt.decode(r)):[]}}}case"nevent":{let i=wn(o);if(!i[0]?.[0])throw new Error("missing TLV 0 for nevent");if(i[0][0].length!==32)throw new Error("TLV 0 should be 32 bytes");if(i[2]&&i[2][0].length!==32)throw new Error("TLV 2 should be 32 bytes");if(i[3]&&i[3][0].length!==4)throw new Error("TLV 3 should be 4 bytes");return{type:"nevent",data:{id:_(i[0][0]),relays:i[1]?i[1].map(r=>kt.decode(r)):[],author:i[2]?.[0]?_(i[2][0]):void 0,kind:i[3]?.[0]?parseInt(_(i[3][0]),16):void 0}}}case"naddr":{let i=wn(o);if(!i[0]?.[0])throw new Error("missing TLV 0 for naddr");if(!i[2]?.[0])throw new Error("missing TLV 2 for naddr");if(i[2][0].length!==32)throw new Error("TLV 2 should be 32 bytes");if(!i[3]?.[0])throw new Error("missing TLV 3 for naddr");if(i[3][0].length!==4)throw new Error("TLV 3 should be 4 bytes");return{type:"naddr",data:{identifier:kt.decode(i[0][0]),pubkey:_(i[2][0]),kind:parseInt(_(i[3][0]),16),relays:i[1]?i[1].map(r=>kt.decode(r)):[]}}}case"nsec":return{type:e,data:o};case"npub":case"note":return{type:e,data:_(o)};default:throw new Error(`unknown prefix ${e}`)}}function wn(t){let e={},n=t;for(;n.length>0;){if(n.length<2)throw new Error("not enough data to read TLV");let o=n[0],i=n[1],r=n.slice(2,2+i);if(n=n.slice(2+i),r.length<i)throw new Error(`not enough data to read on TLV ${o}`);e[o]=e[o]||[],e[o].push(r)}return e}function D(t){return Fr("npub",I(t))}function At(t,e){let n=ae.toWords(e);return ae.encode(t,n,qo)}function Fr(t,e){return At(t,e)}function Wo(t){let e=En({0:[I(t.pubkey)],1:(t.relays||[]).map(n=>Tt.encode(n))});return At("nprofile",e)}function xn(t){let e;t.kind!==void 0&&(e=jr(t.kind));let n=En({0:[I(t.id)],1:(t.relays||[]).map(o=>Tt.encode(o)),2:t.author?[I(t.author)]:[],3:e?[new Uint8Array(e)]:[]});return At("nevent",n)}function vn(t){let e=new ArrayBuffer(4);new DataView(e).setUint32(0,t.kind,!1);let n=En({0:[Tt.encode(t.identifier)],1:(t.relays||[]).map(o=>Tt.encode(o)),2:[I(t.pubkey)],3:[new Uint8Array(e)]});return At("naddr",n)}function En(t){let e=[];return Object.entries(t).reverse().forEach(([n,o])=>{o.forEach(i=>{if(i.length>255)throw new Error(`TLV ${n} value is too long (${i.length} bytes, max 255)`);let r=new Uint8Array(i.length+2);r.set([parseInt(n)],0),r.set([i.length],1),r.set(i,2),e.push(r)})}),se(...e)}var G=["wss://relay.damus.io","wss://nos.lol","wss://relay.ditto.pub"],Rt=["wss://purplepag.es","wss://directory.yabu.me","wss://relay.ditto.pub","wss://relay.damus.io"];var j=[21,100,200,500,1e3,2e3,5e3,1e4],Sn=100,st=[[1e4,"zap-amount-10k"],[5e3,"zap-amount-5k"],[2e3,"zap-amount-2k"],[1e3,"zap-amount-1k"],[500,"zap-amount-500"],[200,"zap-amount-200"],[100,"zap-amount-100"]],Kr=5e3;function Me(t,e){let n=e?st.find(([o])=>t>=o)?.[1]:void 0;return[...n?[n]:[],...t>=Kr?["big"]:[]]}var kn="lightning:",Tn=[["Blixt","blixtwallet:lightning:"],["BlueWallet","bluewallet:lightning:"],["Muun","muun:"],["Phoenix","phoenix:lightning:"],["ZEUS","zeusln:"]];function jo(t,e,n){return t&e^~t&n}function Fo(t,e,n){return t&e^t&n^e&n}var Lt=class{blockLen;outputLen;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(e,n,o,i){this.blockLen=e,this.outputLen=n,this.padOffset=o,this.isLE=i,this.buffer=new Uint8Array(e),this.view=vt(this.buffer)}update(e){mn(this),O(e);let{view:n,buffer:o,blockLen:i}=this,r=e.length;for(let s=0;s<r;){let a=Math.min(i-this.pos,r-s);if(a===i){let c=vt(e);for(;i<=r-s;s+=i)this.process(c,s);continue}o.set(e.subarray(s,s+a),this.pos),this.pos+=a,s+=a,this.pos===i&&(this.process(n,0),this.pos=0)}return this.length+=e.length,this.roundClean(),this}digestInto(e){mn(this),No(e,this),this.finished=!0;let{buffer:n,view:o,blockLen:i,isLE:r}=this,{pos:s}=this;n[s++]=128,nt(this.buffer.subarray(s)),this.padOffset>i-s&&(this.process(o,0),s=0);for(let u=s;u<i;u++)n[u]=0;o.setBigUint64(i-8,BigInt(this.length*8),r),this.process(o,0);let a=vt(e),c=this.outputLen;if(c%4)throw new Error("_sha2: outputLen must be aligned to 32bit");let l=c/4,h=this.get();if(l>h.length)throw new Error("_sha2: outputLen bigger than state");for(let u=0;u<l;u++)a.setUint32(4*u,h[u],r)}digest(){let{buffer:e,outputLen:n}=this;this.digestInto(e);let o=e.slice(0,n);return this.destroy(),o}_cloneInto(e){e||=new this.constructor,e.set(...this.get());let{blockLen:n,buffer:o,length:i,finished:r,destroyed:s,pos:a}=this;return e.destroyed=s,e.finished=r,e.length=i,e.pos=a,i%n&&e.buffer.set(o),e}clone(){return this._cloneInto()}},ue=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]);var Gr=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),be=new Uint32Array(64),An=class extends Lt{constructor(e){super(64,e,8,!1)}get(){let{A:e,B:n,C:o,D:i,E:r,F:s,G:a,H:c}=this;return[e,n,o,i,r,s,a,c]}set(e,n,o,i,r,s,a,c){this.A=e|0,this.B=n|0,this.C=o|0,this.D=i|0,this.E=r|0,this.F=s|0,this.G=a|0,this.H=c|0}process(e,n){for(let u=0;u<16;u++,n+=4)be[u]=e.getUint32(n,!1);for(let u=16;u<64;u++){let f=be[u-15],p=be[u-2],m=te(f,7)^te(f,18)^f>>>3,b=te(p,17)^te(p,19)^p>>>10;be[u]=b+be[u-7]+m+be[u-16]|0}let{A:o,B:i,C:r,D:s,E:a,F:c,G:l,H:h}=this;for(let u=0;u<64;u++){let f=te(a,6)^te(a,11)^te(a,25),p=h+f+jo(a,c,l)+Gr[u]+be[u]|0,b=(te(o,2)^te(o,13)^te(o,22))+Fo(o,i,r)|0;h=l,l=c,c=a,a=s+p|0,s=r,r=i,i=o,o=p+b|0}o=o+this.A|0,i=i+this.B|0,r=r+this.C|0,s=s+this.D|0,a=a+this.E|0,c=c+this.F|0,l=l+this.G|0,h=h+this.H|0,this.set(o,i,r,s,a,c,l,h)}roundClean(){nt(be)}destroy(){this.set(0,0,0,0,0,0,0,0),nt(this.buffer)}},Rn=class extends An{A=ue[0]|0;B=ue[1]|0;C=ue[2]|0;D=ue[3]|0;E=ue[4]|0;F=ue[5]|0;G=ue[6]|0;H=ue[7]|0;constructor(){super(32)}};var Se=Bo(()=>new Rn,Mo(1));var Cn=BigInt(0),Ln=BigInt(1);function Nn(t,e=""){if(typeof t!="boolean"){let n=e&&`"${e}" `;throw new Error(n+"expected boolean, got type="+typeof t)}return t}function Yr(t){if(typeof t=="bigint"){if(!Jr(t))throw new Error("positive bigint expected, got "+t)}else Be(t);return t}function Ko(t){if(typeof t!="string")throw new Error("hex string expected, got "+typeof t);return t===""?Cn:BigInt("0x"+t)}function _e(t){return Ko(_(t))}function Pn(t){return Ko(_(Xr(O(t)).reverse()))}function Ct(t,e){Be(e),t=Yr(t);let n=I(t.toString(16).padStart(e*2,"0"));if(n.length!==e)throw new Error("number too large");return n}function Bn(t,e){return Ct(t,e).reverse()}function Xr(t){return Uint8Array.from(t)}function Go(t){return Uint8Array.from(t,(e,n)=>{let o=e.charCodeAt(0);if(e.length!==1||o>127)throw new Error(`string contains non-ASCII character "${t[n]}" with code ${o} at position ${n}`);return o})}var Jr=t=>typeof t=="bigint"&&Cn<=t;function Mn(t){let e;for(e=0;t>Cn;t>>=Ln,e+=1);return e}var Nt=t=>(Ln<<BigInt(t))-Ln;function Pt(t,e={},n={}){if(!t||typeof t!="object")throw new Error("expected valid options object");function o(r,s,a){let c=t[r];if(a&&c===void 0)return;let l=typeof c;if(l!==s||c===null)throw new Error(`param "${r}" is invalid: expected ${s}, got ${l}`)}let i=(r,s)=>Object.entries(r).forEach(([a,c])=>o(a,c,s));i(e,!1),i(n,!0)}function _n(t){let e=new WeakMap;return(n,...o)=>{let i=e.get(n);if(i!==void 0)return i;let r=t(n,...o);return e.set(n,r),r}}var $=BigInt(0),U=BigInt(1),ke=BigInt(2),Jo=BigInt(3),Qo=BigInt(4),ei=BigInt(5),Qr=BigInt(7),ti=BigInt(8),es=BigInt(9),ni=BigInt(16);function ne(t,e){let n=t%e;return n>=$?n:e+n}function F(t,e,n){let o=t;for(;e-- >$;)o*=o,o%=n;return o}function Yo(t,e){if(t===$)throw new Error("invert: expected non-zero number");if(e<=$)throw new Error("invert: expected positive modulus, got "+e);let n=ne(t,e),o=e,i=$,r=U,s=U,a=$;for(;n!==$;){let l=o/n,h=o%n,u=i-s*l,f=r-a*l;o=n,n=h,i=s,r=a,s=u,a=f}if(o!==U)throw new Error("invert: does not exist");return ne(i,e)}function On(t,e,n){if(!t.eql(t.sqr(e),n))throw new Error("Cannot find square root")}function oi(t,e){let n=(t.ORDER+U)/Qo,o=t.pow(e,n);return On(t,o,e),o}function ts(t,e){let n=(t.ORDER-ei)/ti,o=t.mul(e,ke),i=t.pow(o,n),r=t.mul(e,i),s=t.mul(t.mul(r,ke),i),a=t.mul(r,t.sub(s,t.ONE));return On(t,a,e),a}function ns(t){let e=Ie(t),n=ii(t),o=n(e,e.neg(e.ONE)),i=n(e,o),r=n(e,e.neg(o)),s=(t+Qr)/ni;return(a,c)=>{let l=a.pow(c,s),h=a.mul(l,o),u=a.mul(l,i),f=a.mul(l,r),p=a.eql(a.sqr(h),c),m=a.eql(a.sqr(u),c);l=a.cmov(l,h,p),h=a.cmov(f,u,m);let b=a.eql(a.sqr(h),c),y=a.cmov(l,h,b);return On(a,y,c),y}}function ii(t){if(t<Jo)throw new Error("sqrt is not defined for small field");let e=t-U,n=0;for(;e%ke===$;)e/=ke,n++;let o=ke,i=Ie(t);for(;Xo(i,o)===1;)if(o++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(n===1)return oi;let r=i.pow(o,e),s=(e+U)/ke;return function(c,l){if(c.is0(l))return l;if(Xo(c,l)!==1)throw new Error("Cannot find square root");let h=n,u=c.mul(c.ONE,r),f=c.pow(l,e),p=c.pow(l,s);for(;!c.eql(f,c.ONE);){if(c.is0(f))return c.ZERO;let m=1,b=c.sqr(f);for(;!c.eql(b,c.ONE);)if(m++,b=c.sqr(b),m===h)throw new Error("Cannot find square root");let y=U<<BigInt(h-m-1),B=c.pow(u,y);h=m,u=c.sqr(B),f=c.mul(f,u),p=c.mul(p,B)}return p}}function os(t){return t%Qo===Jo?oi:t%ti===ei?ts:t%ni===es?ns(t):ii(t)}var is=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function ri(t){let e={ORDER:"bigint",BYTES:"number",BITS:"number"},n=is.reduce((o,i)=>(o[i]="function",o),e);return Pt(t,n),t}function rs(t,e,n){if(n<$)throw new Error("invalid exponent, negatives unsupported");if(n===$)return t.ONE;if(n===U)return e;let o=t.ONE,i=e;for(;n>$;)n&U&&(o=t.mul(o,i)),i=t.sqr(i),n>>=U;return o}function Hn(t,e,n=!1){let o=new Array(e.length).fill(n?t.ZERO:void 0),i=e.reduce((s,a,c)=>t.is0(a)?s:(o[c]=s,t.mul(s,a)),t.ONE),r=t.inv(i);return e.reduceRight((s,a,c)=>t.is0(a)?s:(o[c]=t.mul(s,o[c]),t.mul(s,a)),r),o}function Xo(t,e){let n=(t.ORDER-U)/ke,o=t.pow(e,n),i=t.eql(o,t.ONE),r=t.eql(o,t.ZERO),s=t.eql(o,t.neg(t.ONE));if(!i&&!r&&!s)throw new Error("invalid Legendre symbol result");return i?1:r?0:-1}function ss(t,e){e!==void 0&&Be(e);let n=e!==void 0?e:t.toString(2).length,o=Math.ceil(n/8);return{nBitLength:n,nByteLength:o}}var In=class{ORDER;BITS;BYTES;isLE;ZERO=$;ONE=U;_lengths;_sqrt;_mod;constructor(e,n={}){if(e<=$)throw new Error("invalid field: expected ORDER > 0, got "+e);let o;this.isLE=!1,n!=null&&typeof n=="object"&&(typeof n.BITS=="number"&&(o=n.BITS),typeof n.sqrt=="function"&&(this.sqrt=n.sqrt),typeof n.isLE=="boolean"&&(this.isLE=n.isLE),n.allowedLengths&&(this._lengths=n.allowedLengths?.slice()),typeof n.modFromBytes=="boolean"&&(this._mod=n.modFromBytes));let{nBitLength:i,nByteLength:r}=ss(e,o);if(r>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=e,this.BITS=i,this.BYTES=r,this._sqrt=void 0,Object.preventExtensions(this)}create(e){return ne(e,this.ORDER)}isValid(e){if(typeof e!="bigint")throw new Error("invalid field element: expected bigint, got "+typeof e);return $<=e&&e<this.ORDER}is0(e){return e===$}isValidNot0(e){return!this.is0(e)&&this.isValid(e)}isOdd(e){return(e&U)===U}neg(e){return ne(-e,this.ORDER)}eql(e,n){return e===n}sqr(e){return ne(e*e,this.ORDER)}add(e,n){return ne(e+n,this.ORDER)}sub(e,n){return ne(e-n,this.ORDER)}mul(e,n){return ne(e*n,this.ORDER)}pow(e,n){return rs(this,e,n)}div(e,n){return ne(e*Yo(n,this.ORDER),this.ORDER)}sqrN(e){return e*e}addN(e,n){return e+n}subN(e,n){return e-n}mulN(e,n){return e*n}inv(e){return Yo(e,this.ORDER)}sqrt(e){return this._sqrt||(this._sqrt=os(this.ORDER)),this._sqrt(this,e)}toBytes(e){return this.isLE?Bn(e,this.BYTES):Ct(e,this.BYTES)}fromBytes(e,n=!1){O(e);let{_lengths:o,BYTES:i,isLE:r,ORDER:s,_mod:a}=this;if(o){if(!o.includes(e.length)||e.length>i)throw new Error("Field.fromBytes: expected "+o+" bytes, got "+e.length);let l=new Uint8Array(i);l.set(e,r?0:l.length-e.length),e=l}if(e.length!==i)throw new Error("Field.fromBytes: expected "+i+" bytes, got "+e.length);let c=r?Pn(e):_e(e);if(a&&(c=ne(c,s)),!n&&!this.isValid(c))throw new Error("invalid field element: outside of range 0..ORDER");return c}invertBatch(e){return Hn(this,e)}cmov(e,n,o){return o?n:e}};function Ie(t,e={}){return new In(t,e)}function si(t){if(typeof t!="bigint")throw new Error("field order must be bigint");let e=t.toString(2).length;return Math.ceil(e/8)}function as(t){let e=si(t);return e+Math.ceil(e/2)}function ai(t,e,n=!1){O(t);let o=t.length,i=si(e),r=as(e);if(o<16||o<r||o>1024)throw new Error("expected "+r+"-1024 bytes of input, got "+o);let s=n?Pn(t):_e(t),a=ne(s,e-U)+U;return n?Bn(a,i):Ct(a,i)}var Oe=BigInt(0),Te=BigInt(1);function at(t,e){let n=e.negate();return t?n:e}function Dn(t,e){let n=Hn(t.Fp,e.map(o=>o.Z));return e.map((o,i)=>t.fromAffine(o.toAffine(n[i])))}function hi(t,e){if(!Number.isSafeInteger(t)||t<=0||t>e)throw new Error("invalid window size, expected [1.."+e+"], got W="+t)}function zn(t,e){hi(t,e);let n=Math.ceil(e/t)+1,o=2**(t-1),i=2**t,r=Nt(t),s=BigInt(t);return{windows:n,windowSize:o,mask:r,maxNumber:i,shiftBy:s}}function ci(t,e,n){let{windowSize:o,mask:i,maxNumber:r,shiftBy:s}=n,a=Number(t&i),c=t>>s;a>o&&(a-=r,c+=Te);let l=e*o,h=l+Math.abs(a)-1,u=a===0,f=a<0,p=e%2!==0;return{nextN:c,offset:h,isZero:u,isNeg:f,isNegF:p,offsetF:l}}var Un=new WeakMap,ui=new WeakMap;function Zn(t){return ui.get(t)||1}function li(t){if(t!==Oe)throw new Error("invalid wNAF")}var Bt=class{BASE;ZERO;Fn;bits;constructor(e,n){this.BASE=e.BASE,this.ZERO=e.ZERO,this.Fn=e.Fn,this.bits=n}_unsafeLadder(e,n,o=this.ZERO){let i=e;for(;n>Oe;)n&Te&&(o=o.add(i)),i=i.double(),n>>=Te;return o}precomputeWindow(e,n){let{windows:o,windowSize:i}=zn(n,this.bits),r=[],s=e,a=s;for(let c=0;c<o;c++){a=s,r.push(a);for(let l=1;l<i;l++)a=a.add(s),r.push(a);s=a.double()}return r}wNAF(e,n,o){if(!this.Fn.isValid(o))throw new Error("invalid scalar");let i=this.ZERO,r=this.BASE,s=zn(e,this.bits);for(let a=0;a<s.windows;a++){let{nextN:c,offset:l,isZero:h,isNeg:u,isNegF:f,offsetF:p}=ci(o,a,s);o=c,h?r=r.add(at(f,n[p])):i=i.add(at(u,n[l]))}return li(o),{p:i,f:r}}wNAFUnsafe(e,n,o,i=this.ZERO){let r=zn(e,this.bits);for(let s=0;s<r.windows&&o!==Oe;s++){let{nextN:a,offset:c,isZero:l,isNeg:h}=ci(o,s,r);if(o=a,!l){let u=n[c];i=i.add(h?u.negate():u)}}return li(o),i}getPrecomputes(e,n,o){let i=Un.get(n);return i||(i=this.precomputeWindow(n,e),e!==1&&(typeof o=="function"&&(i=o(i)),Un.set(n,i))),i}cached(e,n,o){let i=Zn(e);return this.wNAF(i,this.getPrecomputes(i,e,o),n)}unsafe(e,n,o,i){let r=Zn(e);return r===1?this._unsafeLadder(e,n,i):this.wNAFUnsafe(r,this.getPrecomputes(r,e,o),n,i)}createCache(e,n){hi(n,this.bits),ui.set(e,n),Un.delete(e)}hasCache(e){return Zn(e)!==1}};function fi(t,e,n,o){let i=e,r=t.ZERO,s=t.ZERO;for(;n>Oe||o>Oe;)n&Te&&(r=r.add(i)),o&Te&&(s=s.add(i)),i=i.double(),n>>=Te,o>>=Te;return{p1:r,p2:s}}function di(t,e,n){if(e){if(e.ORDER!==t)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return ri(e),e}else return Ie(t,{isLE:n})}function pi(t,e,n={},o){if(o===void 0&&(o=t==="edwards"),!e||typeof e!="object")throw new Error(`expected valid ${t} CURVE object`);for(let c of["p","n","h"]){let l=e[c];if(!(typeof l=="bigint"&&l>Oe))throw new Error(`CURVE.${c} must be positive bigint`)}let i=di(e.p,n.Fp,o),r=di(e.n,n.Fn,o),a=["Gx","Gy","a",t==="weierstrass"?"b":"d"];for(let c of a)if(!i.isValid(e[c]))throw new Error(`CURVE.${c} must be valid field element of CURVE.Fp`);return e=Object.freeze(Object.assign({},e)),{CURVE:e,Fp:i,Fn:r}}function $n(t,e){return function(o){let i=t(o);return{secretKey:i,publicKey:e(i)}}}var mi=(t,e)=>(t+(t>=0?e:-e)/ls)/e;function cs(t,e,n){let[[o,i],[r,s]]=e,a=mi(s*t,n),c=mi(-i*t,n),l=t-a*o-c*r,h=-a*i-c*s,u=l<ct,f=h<ct;u&&(l=-l),f&&(h=-h);let p=Nt(Math.ceil(Mn(n)/2))+_t;if(l<ct||l>=p||h<ct||h>=p)throw new Error("splitScalar (endomorphism): failed, k="+t);return{k1neg:u,k1:l,k2neg:f,k2:h}}var ct=BigInt(0),_t=BigInt(1),ls=BigInt(2),Mt=BigInt(3),ds=BigInt(4);function gi(t,e={}){let n=pi("weierstrass",t,e),{Fp:o,Fn:i}=n,r=n.CURVE,{h:s,n:a}=r;Pt(e,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object"});let{endo:c}=e;if(c&&(!o.is0(r.a)||typeof c.beta!="bigint"||!Array.isArray(c.basises)))throw new Error('invalid endo: expected "beta": bigint and "basises": array');let l=us(o,i);function h(){if(!o.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function u(L,g,w){let{x:v,y:E}=g.toAffine(),C=o.toBytes(v);if(Nn(w,"isCompressed"),w){h();let T=!o.isOdd(E);return se(hs(T),C)}else return se(Uint8Array.of(4),C,o.toBytes(E))}function f(L){O(L,void 0,"Point");let{publicKey:g,publicKeyUncompressed:w}=l,v=L.length,E=L[0],C=L.subarray(1);if(v===g&&(E===2||E===3)){let T=o.fromBytes(C);if(!o.isValid(T))throw new Error("bad point: is not on curve, wrong x");let S=b(T),x;try{x=o.sqrt(S)}catch(K){let H=K instanceof Error?": "+K.message:"";throw new Error("bad point: is not on curve, sqrt error"+H)}h();let k=o.isOdd(x);return(E&1)===1!==k&&(x=o.neg(x)),{x:T,y:x}}else if(v===w&&E===4){let T=o.BYTES,S=o.fromBytes(C.subarray(0,T)),x=o.fromBytes(C.subarray(T,T*2));if(!y(S,x))throw new Error("bad point: is not on curve");return{x:S,y:x}}else throw new Error(`bad point: got length ${v}, expected compressed=${g} or uncompressed=${w}`)}let p=e.toBytes||u,m=e.fromBytes||f;function b(L){let g=o.sqr(L),w=o.mul(g,L);return o.add(o.add(w,o.mul(L,r.a)),r.b)}function y(L,g){let w=o.sqr(g),v=b(L);return o.eql(w,v)}if(!y(r.Gx,r.Gy))throw new Error("bad curve params: generator point");let B=o.mul(o.pow(r.a,Mt),ds),A=o.mul(o.sqr(r.b),BigInt(27));if(o.is0(o.add(B,A)))throw new Error("bad curve params: a or b");function q(L,g,w=!1){if(!o.isValid(g)||w&&o.is0(g))throw new Error(`bad point coordinate ${L}`);return g}function gt(L){if(!(L instanceof M))throw new Error("Weierstrass Point expected")}function bt(L){if(!c||!c.basises)throw new Error("no endo");return cs(L,c.basises,i.ORDER)}let yt=_n((L,g)=>{let{X:w,Y:v,Z:E}=L;if(o.eql(E,o.ONE))return{x:w,y:v};let C=L.is0();g==null&&(g=C?o.ONE:o.inv(E));let T=o.mul(w,g),S=o.mul(v,g),x=o.mul(E,g);if(C)return{x:o.ZERO,y:o.ZERO};if(!o.eql(x,o.ONE))throw new Error("invZ was invalid");return{x:T,y:S}}),Br=_n(L=>{if(L.is0()){if(e.allowInfinityPoint&&!o.is0(L.Y))return;throw new Error("bad point: ZERO")}let{x:g,y:w}=L.toAffine();if(!o.isValid(g)||!o.isValid(w))throw new Error("bad point: x or y not field elements");if(!y(g,w))throw new Error("bad point: equation left != right");if(!L.isTorsionFree())throw new Error("bad point: not in prime-order subgroup");return!0});function xo(L,g,w,v,E){return w=new M(o.mul(w.X,L),w.Y,w.Z),g=at(v,g),w=at(E,w),g.add(w)}class M{static BASE=new M(r.Gx,r.Gy,o.ONE);static ZERO=new M(o.ZERO,o.ONE,o.ZERO);static Fp=o;static Fn=i;X;Y;Z;constructor(g,w,v){this.X=q("x",g),this.Y=q("y",w,!0),this.Z=q("z",v),Object.freeze(this)}static CURVE(){return r}static fromAffine(g){let{x:w,y:v}=g||{};if(!g||!o.isValid(w)||!o.isValid(v))throw new Error("invalid affine point");if(g instanceof M)throw new Error("projective point not allowed");return o.is0(w)&&o.is0(v)?M.ZERO:new M(w,v,o.ONE)}static fromBytes(g){let w=M.fromAffine(m(O(g,void 0,"point")));return w.assertValidity(),w}static fromHex(g){return M.fromBytes(I(g))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(g=8,w=!0){return tt.createCache(this,g),w||this.multiply(Mt),this}assertValidity(){Br(this)}hasEvenY(){let{y:g}=this.toAffine();if(!o.isOdd)throw new Error("Field doesn't support isOdd");return!o.isOdd(g)}equals(g){gt(g);let{X:w,Y:v,Z:E}=this,{X:C,Y:T,Z:S}=g,x=o.eql(o.mul(w,S),o.mul(C,E)),k=o.eql(o.mul(v,S),o.mul(T,E));return x&&k}negate(){return new M(this.X,o.neg(this.Y),this.Z)}double(){let{a:g,b:w}=r,v=o.mul(w,Mt),{X:E,Y:C,Z:T}=this,S=o.ZERO,x=o.ZERO,k=o.ZERO,R=o.mul(E,E),K=o.mul(C,C),H=o.mul(T,T),N=o.mul(E,C);return N=o.add(N,N),k=o.mul(E,T),k=o.add(k,k),S=o.mul(g,k),x=o.mul(v,H),x=o.add(S,x),S=o.sub(K,x),x=o.add(K,x),x=o.mul(S,x),S=o.mul(N,S),k=o.mul(v,k),H=o.mul(g,H),N=o.sub(R,H),N=o.mul(g,N),N=o.add(N,k),k=o.add(R,R),R=o.add(k,R),R=o.add(R,H),R=o.mul(R,N),x=o.add(x,R),H=o.mul(C,T),H=o.add(H,H),R=o.mul(H,N),S=o.sub(S,R),k=o.mul(H,K),k=o.add(k,k),k=o.add(k,k),new M(S,x,k)}add(g){gt(g);let{X:w,Y:v,Z:E}=this,{X:C,Y:T,Z:S}=g,x=o.ZERO,k=o.ZERO,R=o.ZERO,K=r.a,H=o.mul(r.b,Mt),N=o.mul(w,C),Q=o.mul(v,T),ee=o.mul(E,S),Ne=o.add(w,v),Z=o.add(C,T);Ne=o.mul(Ne,Z),Z=o.add(N,Q),Ne=o.sub(Ne,Z),Z=o.add(w,E);let ie=o.add(C,S);return Z=o.mul(Z,ie),ie=o.add(N,ee),Z=o.sub(Z,ie),ie=o.add(v,E),x=o.add(T,S),ie=o.mul(ie,x),x=o.add(Q,ee),ie=o.sub(ie,x),R=o.mul(K,Z),x=o.mul(H,ee),R=o.add(x,R),x=o.sub(Q,R),R=o.add(Q,R),k=o.mul(x,R),Q=o.add(N,N),Q=o.add(Q,N),ee=o.mul(K,ee),Z=o.mul(H,Z),Q=o.add(Q,ee),ee=o.sub(N,ee),ee=o.mul(K,ee),Z=o.add(Z,ee),N=o.mul(Q,Z),k=o.add(k,N),N=o.mul(ie,Z),x=o.mul(Ne,x),x=o.sub(x,N),N=o.mul(Ne,Q),R=o.mul(ie,R),R=o.add(R,N),new M(x,k,R)}subtract(g){return this.add(g.negate())}is0(){return this.equals(M.ZERO)}multiply(g){let{endo:w}=e;if(!i.isValidNot0(g))throw new Error("invalid scalar: out of range");let v,E,C=T=>tt.cached(this,T,S=>Dn(M,S));if(w){let{k1neg:T,k1:S,k2neg:x,k2:k}=bt(g),{p:R,f:K}=C(S),{p:H,f:N}=C(k);E=K.add(N),v=xo(w.beta,R,H,T,x)}else{let{p:T,f:S}=C(g);v=T,E=S}return Dn(M,[v,E])[0]}multiplyUnsafe(g){let{endo:w}=e,v=this;if(!i.isValid(g))throw new Error("invalid scalar: out of range");if(g===ct||v.is0())return M.ZERO;if(g===_t)return v;if(tt.hasCache(this))return this.multiply(g);if(w){let{k1neg:E,k1:C,k2neg:T,k2:S}=bt(g),{p1:x,p2:k}=fi(M,v,C,S);return xo(w.beta,x,k,E,T)}else return tt.unsafe(v,g)}toAffine(g){return yt(this,g)}isTorsionFree(){let{isTorsionFree:g}=e;return s===_t?!0:g?g(M,this):tt.unsafe(this,a).is0()}clearCofactor(){let{clearCofactor:g}=e;return s===_t?this:g?g(M,this):this.multiplyUnsafe(s)}isSmallOrder(){return this.multiplyUnsafe(s).is0()}toBytes(g=!0){return Nn(g,"isCompressed"),this.assertValidity(),p(M,this,g)}toHex(g=!0){return _(this.toBytes(g))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}}let vo=i.BITS,tt=new Bt(M,e.endo?Math.ceil(vo/2):vo);return M.BASE.precompute(8),M}function hs(t){return Uint8Array.of(t?2:3)}function us(t,e){return{secretKey:e.BYTES,publicKey:1+t.BYTES,publicKeyUncompressed:1+2*t.BYTES,publicKeyHasPrefix:!0,signature:2*e.BYTES}}var Ht={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},fs={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]},ps=BigInt(0),qn=BigInt(2);function ms(t){let e=Ht.p,n=BigInt(3),o=BigInt(6),i=BigInt(11),r=BigInt(22),s=BigInt(23),a=BigInt(44),c=BigInt(88),l=t*t*t%e,h=l*l*t%e,u=F(h,n,e)*h%e,f=F(u,n,e)*h%e,p=F(f,qn,e)*l%e,m=F(p,i,e)*p%e,b=F(m,r,e)*m%e,y=F(b,a,e)*b%e,B=F(y,c,e)*y%e,A=F(B,a,e)*b%e,q=F(A,n,e)*h%e,gt=F(q,s,e)*m%e,bt=F(gt,o,e)*l%e,yt=F(bt,qn,e);if(!It.eql(It.sqr(yt),t))throw new Error("Cannot find square root");return yt}var It=Ie(Ht.p,{sqrt:ms}),He=gi(Ht,{Fp:It,endo:fs});var bi={};function Ot(t,...e){let n=bi[t];if(n===void 0){let o=Se(Go(t));n=se(o,o),bi[t]=n}return Se(se(n,...e))}var Wn=t=>t.toBytes(!0).slice(1),jn=t=>t%qn===ps;function Vn(t){let{Fn:e,BASE:n}=He,o=e.fromBytes(t),i=n.multiply(o);return{scalar:jn(i.y)?o:e.neg(o),bytes:Wn(i)}}function wi(t){let e=It;if(!e.isValidNot0(t))throw new Error("invalid x: Fail if x \u2265 p");let n=e.create(t*t),o=e.create(n*t+BigInt(7)),i=e.sqrt(o);jn(i)||(i=e.neg(i));let r=He.fromAffine({x:t,y:i});return r.assertValidity(),r}var lt=_e;function xi(...t){return He.Fn.create(lt(Ot("BIP0340/challenge",...t)))}function yi(t){return Vn(t).bytes}function gs(t,e,n=ot(32)){let{Fn:o}=He,i=O(t,void 0,"message"),{bytes:r,scalar:s}=Vn(e),a=O(n,32,"auxRand"),c=o.toBytes(s^lt(Ot("BIP0340/aux",a))),l=Ot("BIP0340/nonce",c,r,i),{bytes:h,scalar:u}=Vn(l),f=xi(h,r,i),p=new Uint8Array(64);if(p.set(h,0),p.set(o.toBytes(o.create(u+f*s)),32),!vi(p,i,r))throw new Error("sign: Invalid signature produced");return p}function vi(t,e,n){let{Fp:o,Fn:i,BASE:r}=He,s=O(t,64,"signature"),a=O(e,void 0,"message"),c=O(n,32,"publicKey");try{let l=wi(lt(c)),h=lt(s.subarray(0,32));if(!o.isValidNot0(h))return!1;let u=lt(s.subarray(32,64));if(!i.isValidNot0(u))return!1;let f=xi(i.toBytes(h),Wn(l),a),p=r.multiplyUnsafe(u).add(l.multiplyUnsafe(i.neg(f))),{x:m,y:b}=p.toAffine();return!(p.is0()||!jn(b)||m!==h)}catch{return!1}}var Y=(()=>{let n=(o=ot(48))=>ai(o,Ht.n);return{keygen:$n(n,yi),getPublicKey:yi,sign:gs,verify:vi,Point:He,utils:{randomSecretKey:n,taggedHash:Ot,lift_x:wi,pointToBytes:Wn},lengths:{secretKey:32,publicKey:32,publicKeyHasPrefix:!1,signature:64,seed:48}}})();var El=new TextDecoder("utf-8"),bs=new TextEncoder;function ys(t){if(t.length!==64)return!1;for(let e=0;e<64;e++){let n=t.charCodeAt(e);if(isNaN(n)||n<48||n>102||n>57&&n<97)return!1}return!0}var ze=Symbol("verified"),ws=t=>t instanceof Object;function xs(t){if(!ws(t)||typeof t.kind!="number"||typeof t.content!="string"||typeof t.created_at!="number"||typeof t.pubkey!="string"||!ys(t.pubkey)||!Array.isArray(t.tags))return!1;for(let e=0;e<t.tags.length;e++){let n=t.tags[e];if(!Array.isArray(n))return!1;for(let o=0;o<n.length;o++)if(typeof n[o]!="string")return!1}return!0}var vs=class{generateSecretKey(){return Y.utils.randomSecretKey()}getPublicKey(t){return _(Y.getPublicKey(t))}finalizeEvent(t,e){let n=t;return n.pubkey=_(Y.getPublicKey(e)),n.id=Fn(n),n.sig=_(Y.sign(I(Fn(n)),e)),n[ze]=!0,n}verifyEvent(t){if(typeof t[ze]=="boolean")return t[ze];try{let e=Fn(t);if(e!==t.id)return t[ze]=!1,!1;let n=Y.verify(I(t.sig),I(e),I(t.pubkey));return t[ze]=n,n}catch{return t[ze]=!1,!1}}};function Es(t){if(!xs(t))throw new Error("can't serialize event with wrong or missing properties");return JSON.stringify([0,t.pubkey,t.created_at,t.kind,t.tags,t.content])}function Fn(t){let e=Se(bs.encode(Es(t)));return _(e)}var zt=new vs,Ei=zt.generateSecretKey,kl=zt.getPublicKey,Si=zt.finalizeEvent,Kn=zt.verifyEvent;var Ss={titleTo:t=>`To ${t}`,close:"Close",back:"Back",zap:"Send a Zap",zapShort:"Zap",zapAmount:t=>`Send ${t} sats`,received:"Received Zaps",openList:"Open the list of Zaps",loading:"Loading...",empty:["No Zaps yet!","Send the first Zap!"],more:"Show more",showing:t=>`Showing ${t} Zaps`,noneVerified:"No Zaps could be verified yet.",openUnverified:"See the unverified Zaps",unreachable:"Couldn't reach the relays.",retry:"Try again",anonymousSender:"anonymous",nameless:"nameless",unverified:"unverified",unverifiedHint:"This can't be shown to come from the recipient's current wallet. It may be from a wallet they used before, for somebody else, or fake.",openPost:"Open the zapped post",sendTo:"To",you:"You",preview:"This is how it will look",extensionAccount:"Extension account",showName:"Show my name",amount:"Amount in sats",pickAmount:"Pick an amount",comment:"Comment (optional)",anonymous:"Zap anonymously",publicNamed:"Anyone will be able to see your name, the amount and your comment.",publicAnonymous:"Your name won't be shown. Anyone will be able to see the amount and your comment.",noExtension:"No Nostr extension was found, so this Zap will be anonymous.",split:t=>`This post asks to split Zaps between ${t} people. This Zap will go to the author alone.`,doubts:{contact:"The relay names this account as its contact. That may not be where its operator wants to receive money, so check who it is first.",otherAdmin:"This Zap goes to somebody other than the administrator that the relay names. Check who it is first.",unknownAdmin:"It couldn't be checked whether this account runs the relay. Check who it is first.",chosen:"Whoever placed this button chose the recipient, who may not be the owner of what you are zapping."},checkingRecipient:"Checking the recipient...",confirmContact:"Zap this account",gettingInvoice:"Getting an invoice...",wholeSats:"Enter a whole number of sats.",range:(t,e)=>`The recipient's wallet accepts ${t} to ${e} sats.`,payment:"Payment",payTo:t=>`to ${t}`,waiting:"Waiting for the payment... If you have paid already, you can close this. Don't pay again.",copy:"Copy invoice",copied:"Copied!",copyFailed:"Couldn't copy",browserWallet:"Pay with the browser wallet",browserWalletFailed:"The browser wallet didn't pay. You can pay with the QR code instead.",wallet:"Lightning wallet",defaultWallet:"Default wallet",otherWallet:"Another wallet",openWallet:"Open wallet",sent:"Payment sent. Waiting for the Zap to arrive...",arrived:"Your Zap has arrived",errors:{noPost:"Couldn't find the post to zap on the relays.",noRecipient:"This page doesn't say who receives its Zaps, so there is nobody to zap.",relayUnreachable:"Couldn't read the relay's information, so there is nobody to zap.",noRelayContact:"The relay doesn't say whose it is, so there is nobody to zap.",noProfile:"Couldn't find the recipient's profile on the relays.",noAddress:"The recipient has no Lightning address, so they can't receive Zaps.",walletUnreachable:"Couldn't reach the recipient's Lightning wallet.",zapsUnsupported:"The recipient's wallet doesn't support Zaps.",walletInvalid:"The recipient's wallet sent an invalid answer.",walletRefused:"The recipient's wallet refused the request.",wrongAmount:"The recipient's wallet sent an invoice for a different amount, so it isn't shown.",notSigned:"The Zap wasn't signed. Try again, or send it anonymously.",badSignature:"The Nostr extension returned an invalid signature."},unknownError:"Something went wrong. Please try again."},ks={titleTo:t=>`${t} \u3078\u306EZap`,close:"\u9589\u3058\u308B",back:"\u623B\u308B",zap:"Zap\u3092\u9001\u308B",zapShort:"Zap",zapAmount:t=>`${t} sats\u3092\u9001\u308B`,received:"\u5C4A\u3044\u305FZap",openList:"Zap\u306E\u4E00\u89A7\u3092\u958B\u304F",loading:"\u8AAD\u307F\u8FBC\u307F\u4E2D...",empty:["\u307E\u3060Zap\u304C\u3042\u308A\u307E\u305B\u3093","\u6700\u521D\u306EZap\u3092\u9001\u308D\u3046\uFF01"],more:"\u3082\u3063\u3068\u898B\u308B",showing:t=>`${t}\u4EF6\u306EZap\u3092\u8868\u793A\u3057\u3066\u3044\u307E\u3059`,noneVerified:"\u78BA\u8A8D\u3067\u304D\u305FZap\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093\u3002",openUnverified:"\u672A\u78BA\u8A8D\u306EZap\u3092\u898B\u308B",unreachable:"\u30EA\u30EC\u30FC\u306B\u3064\u306A\u304C\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",retry:"\u3082\u3046\u4E00\u5EA6\u8A66\u3059",anonymousSender:"\u533F\u540D",nameless:"\u540D\u524D\u306A\u3057",unverified:"\u672A\u78BA\u8A8D",unverifiedHint:"\u53D7\u53D6\u4EBA\u304C\u4ECA\u4F7F\u3063\u3066\u3044\u308B\u30A6\u30A9\u30EC\u30C3\u30C8\u304B\u3089\u51FA\u305F\u3082\u306E\u3060\u3068\u78BA\u8A8D\u3067\u304D\u307E\u305B\u3093\u3002\u4EE5\u524D\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3084\u5225\u306E\u4EBA\u306B\u5C4A\u3044\u305F\u3082\u306E\u304B\u3001\u507D\u306EZap\u306E\u53EF\u80FD\u6027\u304C\u3042\u308A\u307E\u3059\u3002",openPost:"Zap\u3055\u308C\u305F\u6295\u7A3F\u3092\u958B\u304F",sendTo:"\u9001\u308A\u5148",you:"\u3042\u306A\u305F",preview:"\u3053\u3046\u8868\u793A\u3055\u308C\u307E\u3059",extensionAccount:"\u62E1\u5F35\u6A5F\u80FD\u306E\u30A2\u30AB\u30A6\u30F3\u30C8",showName:"\u540D\u524D\u3092\u8868\u793A",amount:"\u91D1\u984D\uFF08sats\uFF09",pickAmount:"\u91D1\u984D\u3092\u9078\u3076",comment:"\u30B3\u30E1\u30F3\u30C8\uFF08\u4EFB\u610F\uFF09",anonymous:"\u533F\u540D\u3067\u9001\u308B",publicNamed:"\u3042\u306A\u305F\u306E\u540D\u524D\u3001\u91D1\u984D\u3001\u30B3\u30E1\u30F3\u30C8\u306F\u8AB0\u3067\u3082\u898B\u3089\u308C\u307E\u3059\u3002",publicAnonymous:"\u540D\u524D\u306F\u51FA\u307E\u305B\u3093\u3002\u91D1\u984D\u3068\u30B3\u30E1\u30F3\u30C8\u306F\u8AB0\u3067\u3082\u898B\u3089\u308C\u307E\u3059\u3002",noExtension:"Nostr\u306E\u62E1\u5F35\u6A5F\u80FD\u304C\u898B\u3064\u304B\u3089\u306A\u3044\u305F\u3081\u3001\u533F\u540D\u306EZap\u306B\u306A\u308A\u307E\u3059\u3002",split:t=>`\u3053\u306E\u6295\u7A3F\u306FZap\u3092${t}\u4EBA\u3067\u5206\u3051\u308B\u8A2D\u5B9A\u3067\u3059\u304C\u3001\u3053\u306EZap\u306F\u6295\u7A3F\u8005\u3060\u3051\u306B\u5C4A\u304D\u307E\u3059\u3002`,doubts:{contact:"\u30EA\u30EC\u30FC\u304C\u9023\u7D61\u5148\u3068\u3057\u3066\u516C\u958B\u3057\u3066\u3044\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002\u904B\u55B6\u8005\u306E\u53D7\u53D6\u53E3\u3068\u306F\u9650\u3089\u306A\u3044\u306E\u3067\u3001\u5148\u306B\u8AB0\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304B\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",otherAdmin:"\u3053\u306EZap\u306F\u3001\u30EA\u30EC\u30FC\u304C\u516C\u958B\u3057\u3066\u3044\u308B\u7BA1\u7406\u8005\u3068\u306F\u5225\u306E\u4EBA\u306B\u5C4A\u304D\u307E\u3059\u3002\u5148\u306B\u8AB0\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304B\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",unknownAdmin:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u30EA\u30EC\u30FC\u306E\u7BA1\u7406\u8005\u304B\u3069\u3046\u304B\u3092\u78BA\u304B\u3081\u3089\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u5148\u306B\u8AB0\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304B\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",chosen:"\u53D7\u3051\u53D6\u308B\u4EBA\u306F\u3001\u3053\u306E\u30DC\u30BF\u30F3\u3092\u7F6E\u3044\u305F\u4EBA\u304C\u6C7A\u3081\u3066\u3044\u307E\u3059\u3002\u5B9B\u5148\u306E\u6301\u3061\u4E3B\u3068\u306F\u9650\u308A\u307E\u305B\u3093\u3002"},checkingRecipient:"\u53D7\u53D6\u4EBA\u3092\u78BA\u8A8D\u4E2D...",confirmContact:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u306B\u9001\u308B",gettingInvoice:"\u30A4\u30F3\u30DC\u30A4\u30B9\u3092\u53D6\u5F97\u4E2D...",wholeSats:"sats\u3092\u6574\u6570\u3067\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",range:(t,e)=>`\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304C\u53D7\u3051\u53D6\u308C\u308B\u306E\u306F${t}\u301C${e} sats\u3067\u3059\u3002`,payment:"\u652F\u6255\u3044",payTo:t=>`\u5B9B\u5148: ${t}`,waiting:"\u652F\u6255\u3044\u3092\u5F85\u3063\u3066\u3044\u307E\u3059... \u652F\u6255\u3044\u6E08\u307F\u306A\u3089\u9589\u3058\u3066\u304B\u307E\u3044\u307E\u305B\u3093\u3002\u3082\u3046\u4E00\u5EA6\u6255\u3046\u5FC5\u8981\u306F\u3042\u308A\u307E\u305B\u3093\u3002",copy:"\u30A4\u30F3\u30DC\u30A4\u30B9\u3092\u30B3\u30D4\u30FC",copied:"\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F",copyFailed:"\u30B3\u30D4\u30FC\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F",browserWallet:"\u30D6\u30E9\u30A6\u30B6\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3067\u6255\u3046",browserWalletFailed:"\u30D6\u30E9\u30A6\u30B6\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3067\u306F\u652F\u6255\u308F\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002QR\u30B3\u30FC\u30C9\u3067\u3082\u652F\u6255\u3048\u307E\u3059\u3002",wallet:"\u30E9\u30A4\u30C8\u30CB\u30F3\u30B0\u30A6\u30A9\u30EC\u30C3\u30C8",defaultWallet:"\u6A19\u6E96\u306E\u30A6\u30A9\u30EC\u30C3\u30C8",otherWallet:"\u307B\u304B\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3092\u9078\u3076",openWallet:"\u30A6\u30A9\u30EC\u30C3\u30C8\u3092\u958B\u304F",sent:"\u652F\u6255\u3044\u307E\u3057\u305F\u3002Zap\u304C\u5C4A\u304F\u306E\u3092\u5F85\u3063\u3066\u3044\u307E\u3059...",arrived:"Zap\u304C\u5C4A\u304D\u307E\u3057\u305F",errors:{noPost:"Zap\u3059\u308B\u6295\u7A3F\u304C\u30EA\u30EC\u30FC\u306B\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",noRecipient:"\u3053\u306E\u30DA\u30FC\u30B8\u306B\u306FZap\u306E\u53D7\u53D6\u4EBA\u304C\u8A2D\u5B9A\u3055\u308C\u3066\u3044\u306A\u3044\u305F\u3081\u3001\u9001\u308A\u5148\u304C\u3042\u308A\u307E\u305B\u3093\u3002",relayUnreachable:"\u30EA\u30EC\u30FC\u306E\u60C5\u5831\u3092\u8AAD\u3081\u306A\u3044\u305F\u3081\u3001Zap\u306E\u9001\u308A\u5148\u304C\u5206\u304B\u308A\u307E\u305B\u3093\u3002",noRelayContact:"\u30EA\u30EC\u30FC\u304C\u7BA1\u7406\u8005\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u516C\u958B\u3057\u3066\u3044\u306A\u3044\u305F\u3081\u3001Zap\u306E\u9001\u308A\u5148\u304C\u3042\u308A\u307E\u305B\u3093\u3002",noProfile:"\u53D7\u53D6\u4EBA\u306E\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u304C\u30EA\u30EC\u30FC\u306B\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",noAddress:"\u53D7\u53D6\u4EBA\u304C\u30E9\u30A4\u30C8\u30CB\u30F3\u30B0\u30A2\u30C9\u30EC\u30B9\u3092\u8A2D\u5B9A\u3057\u3066\u3044\u306A\u3044\u305F\u3081\u3001Zap\u3092\u9001\u308C\u307E\u305B\u3093\u3002",walletUnreachable:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306B\u3064\u306A\u304C\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",zapsUnsupported:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306FZap\u306B\u5BFE\u5FDC\u3057\u3066\u3044\u307E\u305B\u3093\u3002",walletInvalid:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304B\u3089\u6B63\u3057\u3044\u5FDC\u7B54\u304C\u3042\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",walletRefused:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306B\u65AD\u3089\u308C\u307E\u3057\u305F\u3002",wrongAmount:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304B\u3089\u9055\u3046\u91D1\u984D\u306E\u30A4\u30F3\u30DC\u30A4\u30B9\u304C\u5C4A\u3044\u305F\u305F\u3081\u3001\u8868\u793A\u3057\u307E\u305B\u3093\u3002",notSigned:"\u7F72\u540D\u3055\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u8A66\u3059\u304B\u3001\u533F\u540D\u3067\u9001\u3063\u3066\u304F\u3060\u3055\u3044\u3002",badSignature:"Nostr\u306E\u62E1\u5F35\u6A5F\u80FD\u304B\u3089\u6B63\u3057\u3044\u7F72\u540D\u304C\u8FD4\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002"},unknownError:"\u3046\u307E\u304F\u3044\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u8A66\u3057\u3066\u304F\u3060\u3055\u3044\u3002"},Ts={en:Ss,ja:ks};function Ue(t){let e=t?[t]:navigator.languages;for(let n of e){let o=n.toLowerCase().split("-")[0];if(o==="ja"||o==="en")return o}return"en"}var X=t=>Ts[t];function dt(t,e){if(t.length<=e)return t;let n=[...t];return n.length>e?`${n.slice(0,e-1).join("")}\u2026`:t}var Ut=(t,e,n)=>t.length>e?`${t.slice(0,e-n-1)}\u2026${t.slice(-n)}`:t;function fe(t,e){if(!(t instanceof P))return e.unknownError;let n=e.errors[t.code];return t.detail?`${n} (${t.detail})`:n}var P=class extends Error{code;detail;constructor(e,n){super(n?`${e}: ${n}`:e),this.code=e,this.detail=n}},As=/^[0-9a-f]{64}$/i,Rs=/^([a-z0-9._+-]+)@([a-z0-9-]+(?:\.[a-z0-9-]+)+(?::\d+)?)$/i,Ls=90,Cs=50,ki=t=>Ut(t,Ls,Cs);function Xn(t){let e=t.lud16?.match(Rs);if(e){let[n,o,i]=e;return{url:`https://${i}/.well-known/lnurlp/${encodeURIComponent(o.toLowerCase())}`,label:ki(n)}}if(t.lud06)try{let{prefix:n,words:o}=ae.decode(t.lud06.toLowerCase(),2e3),i=new URL(new TextDecoder().decode(ae.fromWords(o)));if(n==="lnurl"&&i.protocol==="https:")return{url:i.href,label:ki(i.host)}}catch{}}var Ns=t=>ae.encode("lnurl",ae.toWords(new TextEncoder().encode(t)),2e3),Ps=300*1e3,Gn=new Map;function Ti(t){let e=Gn.get(t.url);if(e&&e.expiresAt>Date.now())return e.provider;let n=Bs(t);return Gn.set(t.url,{provider:n,expiresAt:Date.now()+Ps}),n.catch(()=>Gn.delete(t.url)),n}async function Bs(t){let e=await Ri(t.url),{callback:n,allowsNostr:o,nostrPubkey:i,minSendable:r,maxSendable:s,commentAllowed:a}=e;if(o!==!0||typeof i!="string"||!As.test(i))throw new P("zapsUnsupported");if(typeof n!="string"||!Is(n))throw new P("walletInvalid");return{label:t.label,lnurl:Ns(t.url),callback:n,nostrPubkey:i.toLowerCase(),minMsats:Number(r)||1e3,maxMsats:Number(s)||1/0,commentAllowed:Number(a)||0}}async function Ai(t,e,n){let o=new URL(t.callback);o.searchParams.set("amount",String(n)),o.searchParams.set("nostr",JSON.stringify(e)),o.searchParams.set("lnurl",t.lnurl);let i=e.content;i&&i.length<=t.commentAllowed&&o.searchParams.set("comment",i);let{pr:r}=await Ri(o.href);if(typeof r!="string")throw new P("walletInvalid");if(Jn(r)!==n)throw new P("wrongAmount");return r}var Ms=21e6*1e8*1e3;function Jn(t){let e=_s(t);return e!==void 0&&e<=Ms?e:void 0}function _s(t){let e=t.match(/^lnbc(\d+)([munp]?)1[02-9ac-hj-np-z]+$/i);if(!e)return;let n=BigInt(e[1]);switch(e[2].toLowerCase()){case"m":return Number(n*100000000n);case"u":return Number(n*100000n);case"n":return Number(n*100n);case"p":return n%10n===0n?Number(n/10n):void 0;default:return Number(n*100000000000n)}}function Is(t){try{return new URL(t).protocol==="https:"}catch{return!1}}async function Ri(t){let e;try{e=await(await fetch(t,{signal:AbortSignal.timeout(15e3),credentials:"omit"})).json()}catch{throw new P("walletUnreachable")}if(!e||typeof e!="object")throw new P("walletInvalid");let n=e;if(n.status==="ERROR")throw new P("walletRefused",typeof n.reason=="string"?n.reason.slice(0,200):void 0);return n}var W=(t,e)=>t.tags.find(n=>n[0]===e)?.[1];var Os=1440*60,Zt=({signer:t,recipient:e},n)=>t===n.signer&&e===n.pubkey;function Li(t){let{target:e,recipient:n,kind:o,msats:i,comment:r,relays:s,lnurl:a}=t,c=[["relays",...s],["amount",String(i)],["lnurl",a],["p",n]];return e.eventId&&c.push(["e",e.eventId]),e.address&&c.push(["a",e.address]),o!==void 0&&c.push(["k",String(o)]),{kind:9734,created_at:Math.floor(Date.now()/1e3),content:r,tags:c}}function Ci(t){return Si({...t,tags:[...t.tags,["anon"]]},Ei())}async function Ni(t){let e;try{e=await window.nostr?.signEvent(t)}catch{}if(!e)throw new P("notSigned");let{id:n,pubkey:o,created_at:i,kind:r,tags:s,content:a,sig:c}=e,l={id:n,pubkey:o,created_at:i,kind:r,tags:s,content:a,sig:c};if(!(r===t.kind&&a===t.content&&JSON.stringify(s)===JSON.stringify(t.tags))||!Kn(l))throw new P("badSignature");return l}function Pi(t,e){if(t.kind!==9735||t.created_at>Date.now()/1e3+Os)return;let n=W(t,"bolt11"),o=W(t,"description");if(!n||!o)return;let i=Hs(o);if(!i)return;let r=Jn(n),s=W(i,"amount");if(!r||s!==void 0&&Number(s)!==r)return;let a=W(i,"e"),c=W(i,"a");if(e.type==="profile"&&W(i,"p")===e.pubkey||e.type==="event"&&a===e.eventId||e.address!==void 0&&c===e.address)return{id:t.id,createdAt:t.created_at,signer:t.pubkey,recipient:W(i,"p"),sender:i.tags.some(h=>h[0]==="anon")?void 0:i.pubkey,comment:i.content.trim(),msats:r,invoice:n.toLowerCase(),zappedEventId:a,zappedAddress:c}}function Hs(t){let e=t.replace(/[\u0000-\u001f]/g,n=>`\\u${n.charCodeAt(0).toString(16).padStart(4,"0")}`);for(let n of new Set([t,e]))try{let o=JSON.parse(n),i=typeof o=="string"?JSON.parse(o):o;if(i.kind===9734&&Kn(i))return i}catch{}}function Qn(t){let e=t.tags.filter(o=>o[0]==="zap"&&/^[0-9a-f]{64}$/.test(o[1]??"")),n=e.some(o=>o[3]);return e.filter(o=>!n||Number(o[3])>0).map(o=>({pubkey:o[1],relay:o[2]||void 0}))}var zs=600,Ze=class{#e;#o;#t;#n;#s;#i=new Set;#c=new AbortController;#r=Math.floor(Date.now()/1e3);#a=1/0;#d=!1;#l;#p;constructor(e,n,o,i){this.#e=e,this.#o=n.then(r=>this.#t=r),this.#o.catch(()=>{}),this.#n=[{relays:o,hasAnswered:!1,isDone:!1}],this.#s=i}get#f(){return this.#n.flatMap(({relays:e})=>e)}addRelays(e){let n=this.#f,o=e.filter(r=>!n.includes(r));if(o.length===0||this.#c.signal.aborted)return!1;let i={relays:o,hasAnswered:!1,isDone:!1};return this.#n.push(i),this.#d&&this.#t&&this.#m(i,this.#t),this.#l&&this.listen(),!0}async loadMore(){this.#d=!0;let e=await this.#o,n=({until:o=1/0})=>o;for(;;){let o=this.#n.filter(({isDone:l})=>!l);if(o.length===0)return"end";let i=Math.max(...o.map(n));if(i<this.#a)return this.#a=i,"more";let r=o.filter(l=>n(l)===i),s=l=>Promise.all(l.map(h=>h.loading??this.#m(h,e))),a=await s(r),c=r.filter((l,h)=>!a[h]);if(c.length>0&&c.length===r.length){let l=await s(o.filter(f=>!r.includes(f))),h=c.some(({hasAnswered:f})=>f),u=this.#n.some(({hasAnswered:f})=>f);if(!l.some(Boolean)&&(h||!u))return"unreachable"}if(this.#c.signal.aborted)return"end";for(let l of c)l.isDone=!0}}#m(e,n){return e.loading=this.#u(e,n).finally(()=>e.loading=void 0),e.loading}async#u(e,{receiptFilter:n}){let{relays:o,until:i}=e,r=new Map,s=!1;if(!await this.#e.collect(o,{...n,limit:20,until:i},l=>{r.set(l.id,l.created_at),s=this.#h(l)||s},{timeoutMs:8e3,signal:this.#c.signal}))return!1;if(e.hasAnswered=!0,r.size<20)return e.isDone=!0,!0;let c=[...r.values()].sort((l,h)=>h-l)[19];return e.until=s||c!==i?c:c-1,!0}listen({reconnect:e=!1}={}){if(this.#c.signal.aborted)return;if(!this.#t){this.#o.then(()=>this.listen()).catch(()=>{});return}this.#l?.(),e&&!this.#n.some(({loading:o})=>o)&&this.#e.disconnect(this.#f);let n=this.#p?{kinds:[9735],"#p":[this.#p]}:this.#t.receiptFilter;this.#l=this.#e.subscribe(this.#f,{...n,since:this.#r-zs},o=>this.#h(o))}expectFrom(e){e!==this.#p&&(this.#p=e,this.listen())}close(){this.#c.abort(),this.#l?.()}#h(e){if(!this.#t||this.#c.signal.aborted||this.#i.has(e.id))return!1;this.#i.add(e.id);let n=Pi(e,this.#t);if(!n)return!0;let o=`${n.signer} ${n.invoice}`;return this.#i.has(o)||this.#s(n),this.#i.add(o),!0}};async function Bi(t,e,n,o){return n.length===0||!await Zs(t,e,n,o)?G:n.some(i=>G.includes(i))?n:[...n,G[0]]}function Zs(t,e,n,o){let i={kinds:[9735],"#p":[e],limit:1};return new Promise(r=>{let s=n.map(async a=>{await t.collect([a],i,()=>{},{timeoutMs:3e3,signal:o})&&r(!0)});Promise.all(s).then(()=>r(!1))})}var Wl=new TextDecoder("utf-8"),Ds=new TextEncoder;function $e(t){try{t.indexOf("://")===-1&&(t="wss://"+t);let e=new URL(t);return e.protocol==="http:"?e.protocol="ws:":e.protocol==="https:"&&(e.protocol="wss:"),e.pathname=e.pathname.replace(/\/+/g,"/"),e.pathname.endsWith("/")&&(e.pathname=e.pathname.slice(0,-1)),(e.port==="80"&&e.protocol==="ws:"||e.port==="443"&&e.protocol==="wss:")&&(e.port=""),e.searchParams.sort(),e.hash="",e.toString()}catch{throw new Error(`Invalid URL: ${t}`)}}function $s(t){if(t.length!==64)return!1;for(let e=0;e<64;e++){let n=t.charCodeAt(e);if(isNaN(n)||n<48||n>102||n>57&&n<97)return!1}return!0}var De=Symbol("verified"),qs=t=>t instanceof Object;function Vs(t){if(!qs(t)||typeof t.kind!="number"||typeof t.content!="string"||typeof t.created_at!="number"||typeof t.pubkey!="string"||!$s(t.pubkey)||!Array.isArray(t.tags))return!1;for(let e=0;e<t.tags.length;e++){let n=t.tags[e];if(!Array.isArray(n))return!1;for(let o=0;o<n.length;o++)if(typeof n[o]!="string")return!1}return!0}var Ws=class{generateSecretKey(){return Y.utils.randomSecretKey()}getPublicKey(t){return _(Y.getPublicKey(t))}finalizeEvent(t,e){let n=t;return n.pubkey=_(Y.getPublicKey(e)),n.id=to(n),n.sig=_(Y.sign(I(to(n)),e)),n[De]=!0,n}verifyEvent(t){if(typeof t[De]=="boolean")return t[De];try{let e=to(t);if(e!==t.id)return t[De]=!1,!1;let n=Y.verify(I(t.sig),I(e),I(t.pubkey));return t[De]=n,n}catch{return t[De]=!1,!1}}};function js(t){if(!Vs(t))throw new Error("can't serialize event with wrong or missing properties");return JSON.stringify([0,t.pubkey,t.created_at,t.kind,t.tags,t.content])}function to(t){let e=Se(Ds.encode(js(t)));return _(e)}var Dt=new Ws,Fl=Dt.generateSecretKey,Kl=Dt.getPublicKey,Gl=Dt.finalizeEvent,Fs=Dt.verifyEvent,Ks=22242;function Gs(t,e){if(t.ids&&t.ids.indexOf(e.id)===-1||t.kinds&&t.kinds.indexOf(e.kind)===-1||t.authors&&t.authors.indexOf(e.pubkey)===-1)return!1;for(let n in t)if(n[0]==="#"){let o=n.slice(1),i=t[`#${o}`];if(i&&!e.tags.find(([r,s])=>r===n.slice(1)&&i.indexOf(s)!==-1))return!1}return!(t.since&&e.created_at<t.since||t.until&&e.created_at>t.until)}function Ys(t,e){for(let n=0;n<t.length;n++)if(Gs(t[n],e))return!0;return!1}function Xs(t,e){let n=e.length+3,o=t.indexOf(`"${e}":`)+n,i=t.slice(o).indexOf('"')+o+1;return t.slice(i,i+64)}function Js(t){let e=t.slice(0,22).indexOf('"EVENT"');if(e===-1)return null;let n=t.slice(e+7+1).indexOf('"');if(n===-1)return null;let o=e+7+1+n,i=t.slice(o+1,80).indexOf('"');if(i===-1)return null;let r=o+1+i;return t.slice(o+1,r)}function Qs(t,e){return{kind:Ks,created_at:Math.floor(Date.now()/1e3),tags:[["relay",t],["challenge",e]],content:""}}var no=class extends Error{constructor(t,e){super(`Tried to send message '${t} on a closed connection to ${e}.`),this.name="SendingOnClosedConnection"}},Mi=class{url;_connected=!1;onclose=null;onnotice=t=>console.debug(`NOTICE from ${this.url}: ${t}`);onauth;baseEoseTimeout=4400;publishTimeout=4400;pingFrequency=29e3;pingTimeout=2e4;resubscribeBackoff=[1e4,1e4,1e4,2e4,2e4,3e4,6e4];openSubs=new Map;enablePing;enableReconnect;idleTimeout=0;idleSince=Date.now();ongoingOperations=0;reconnectTimeoutHandle;pingIntervalHandle;reconnectAttempts=0;skipReconnection=!1;idleTimeoutHandle;connectionPromise;openCountRequests=new Map;openEventPublishes=new Map;ws;challenge;authPromise;serial=0;verifyEvent;_WebSocket;constructor(t,e){this.url=$e(t),this.verifyEvent=e.verifyEvent,this._WebSocket=e.websocketImplementation||WebSocket,this.enablePing=e.enablePing,this.enableReconnect=e.enableReconnect||!1,e.idleTimeout&&(this.idleTimeout=e.idleTimeout)}static async connect(t,e){let n=new Mi(t,e);return await n.connect(e),n}closeAllSubscriptions(t){for(let[e,n]of this.openSubs)n.close(t);this.openSubs.clear();for(let[e,n]of this.openEventPublishes)n.reject(new Error(t));this.openEventPublishes.clear();for(let[e,n]of this.openCountRequests)n.reject(new Error(t));this.openCountRequests.clear()}get connected(){return this._connected}clearIdleTimeout(){this.idleTimeoutHandle&&(clearTimeout(this.idleTimeoutHandle),this.idleTimeoutHandle=void 0)}scheduleIdleClose(){this.clearIdleTimeout(),this.idleTimeout>0&&(this.idleTimeoutHandle=setTimeout(()=>{this.ongoingOperations===0&&this.idleSince&&this.close()},this.idleTimeout))}async reconnect(){let t=this.resubscribeBackoff[Math.min(this.reconnectAttempts,this.resubscribeBackoff.length-1)];this.reconnectAttempts++,this.reconnectTimeoutHandle=setTimeout(async()=>{try{await this.connect()}catch{}},t)}handleHardClose(t){this.ws&&(this.ws.onopen=null,this.ws.onerror=null,this.ws.onclose=null),this.pingIntervalHandle&&(clearInterval(this.pingIntervalHandle),this.pingIntervalHandle=void 0),this._connected=!1,this.connectionPromise=void 0,this.idleSince=void 0,this.clearIdleTimeout(),this.enableReconnect&&!this.skipReconnection?this.reconnect():(this.onclose?.(),this.closeAllSubscriptions(t))}async connect(t){let e;return this.connectionPromise?this.connectionPromise:(this.challenge=void 0,this.authPromise=void 0,this.skipReconnection=!1,this.connectionPromise=new Promise((n,o)=>{t?.timeout&&(e=setTimeout(()=>{o("connection timed out"),this.connectionPromise=void 0,this.reconnectAttempts===0&&(this.skipReconnection=!0),this.ws?.close?.(),this.handleHardClose("relay connection timed out")},t.timeout)),t?.abort&&(t.abort.onabort=o);try{this.ws=new this._WebSocket(this.url)}catch(i){clearTimeout(e),o(i);return}this.ws.onopen=()=>{this.reconnectTimeoutHandle&&(clearTimeout(this.reconnectTimeoutHandle),this.reconnectTimeoutHandle=void 0),clearTimeout(e),this._connected=!0;let i=this.reconnectAttempts>0;this.reconnectAttempts=0;for(let r of this.openSubs.values()){r.eosed=!1;let s=i?r.lastEmitted:void 0,a;if(s!==void 0){a=r.filters.map(l=>l.since),r.filters=r.filters.map(l=>({...l}));let c=Math.min(Math.floor(Date.now()/1e3),s);for(let l of r.filters)l.since=c}if(r.fire(),a)for(let c=0;c<r.filters.length;c++){let l=a[c];l===void 0?delete r.filters[c].since:r.filters[c].since=l}}this.enablePing&&(this.pingIntervalHandle=setInterval(()=>this.pingpong(),this.pingFrequency)),n()},this.ws.onerror=()=>{clearTimeout(e),o("connection failed"),this.connectionPromise=void 0,this.reconnectAttempts===0&&(this.skipReconnection=!0),this.ws?.close?.(),this.handleHardClose("relay connection failed")},this.ws.onclose=i=>{clearTimeout(e),o(i.message||"websocket closed"),this.handleHardClose("relay connection closed")},this.ws.onmessage=this._onmessage.bind(this)}),this.connectionPromise)}waitForPingPong(){return new Promise(t=>{this.ws.once("pong",()=>t(!0)),this.ws.ping()})}waitForDummyReq(){return new Promise((t,e)=>{if(!this.connectionPromise)return e(new Error(`no connection to ${this.url}, can't ping`));try{let n=this.subscribe([{ids:["aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"],limit:1}],{label:"<forced-ping>",oneose:()=>{t(!0),n.close()},onclose(){t(!0)},eoseTimeout:this.pingTimeout+1e3})}catch(n){e(n)}})}async pingpong(){this.ws?.readyState===1&&(await Promise.any([this.ws&&this.ws.ping&&this.ws.once?this.waitForPingPong():this.waitForDummyReq(),new Promise(e=>setTimeout(()=>e(!1),this.pingTimeout))])||this.ws?.readyState===this._WebSocket.OPEN&&this.ws?.close())}async send(t){if(!this.connectionPromise)throw new no(t,this.url);this.connectionPromise.then(()=>{this.ws?.send(t)})}async auth(t){let e=this.challenge;if(!e)throw new Error("can't perform auth, no challenge was received");if(this.authPromise)return this.authPromise;let n=new Promise(async(o,i)=>{try{let r=await t(Qs(this.url,e)),s=setTimeout(()=>{let a=this.openEventPublishes.get(r.id);a&&(a.reject(new Error("auth timed out")),this.openEventPublishes.delete(r.id))},this.publishTimeout);this.openEventPublishes.set(r.id,{resolve:o,reject:i,timeout:s});try{await this.send('["AUTH",'+JSON.stringify(r)+"]")}catch(a){throw clearTimeout(s),this.openEventPublishes.delete(r.id),a}}catch(r){i(r)}});return n.catch(()=>{this.authPromise===n&&(this.authPromise=void 0)}),this.authPromise=n,n}async publish(t){this.idleSince=void 0,this.clearIdleTimeout(),this.ongoingOperations++;let e=new Promise((n,o)=>{let i=setTimeout(()=>{let r=this.openEventPublishes.get(t.id);r&&(r.reject(new Error("publish timed out")),this.openEventPublishes.delete(t.id))},this.publishTimeout);this.openEventPublishes.set(t.id,{resolve:n,reject:o,timeout:i})});try{await this.send('["EVENT",'+JSON.stringify(t)+"]")}catch(n){let o=this.openEventPublishes.get(t.id);o&&(o.reject(n),this.openEventPublishes.delete(t.id))}return this.ongoingOperations--,this.ongoingOperations===0&&(this.idleSince=Date.now(),this.scheduleIdleClose()),e}async count(t,e){return(await this.countWithHLL(t,e)).count}async countWithHLL(t,e){this.serial++;let n=e?.id||"count:"+this.serial,o=new Promise((i,r)=>{this.openCountRequests.set(n,{resolve:i,reject:r})});try{await this.send('["COUNT","'+n+'",'+JSON.stringify(t).substring(1))}catch(i){let r=this.openCountRequests.get(n);r&&(r.reject(i),this.openCountRequests.delete(n))}return o}subscribe(t,e){e.label!=="<forced-ping>"&&(this.idleSince=void 0,this.clearIdleTimeout(),this.ongoingOperations++);let n=this.prepareSubscription(t,e);return n.fire(),e.abort&&(e.abort.onabort=()=>n.close(String(e.abort.reason||"<aborted>"))),n}prepareSubscription(t,e){this.serial++;let n=e.id||(e.label?e.label+":":"sub:")+this.serial,o=new ea(this,n,t,e);return this.openSubs.set(n,o),o}close(){this.skipReconnection=!0,this.reconnectTimeoutHandle&&(clearTimeout(this.reconnectTimeoutHandle),this.reconnectTimeoutHandle=void 0),this.pingIntervalHandle&&(clearInterval(this.pingIntervalHandle),this.pingIntervalHandle=void 0),this.closeAllSubscriptions("relay connection closed by us"),this._connected=!1,this.connectionPromise=void 0,this.idleSince=void 0,this.clearIdleTimeout(),this.onclose?.(),this.ws&&(this.ws.onopen=null,this.ws.onerror=null,this.ws.onclose=null,this.ws.readyState!==this._WebSocket.CLOSING&&this.ws.readyState!==this._WebSocket.CLOSED&&this.ws.close())}_onmessage(t){let e=t.data;if(!e)return;let n=Js(e);if(n){let o=this.openSubs.get(n);if(!o)return;let i=Xs(e,"id"),r=o.alreadyHaveEvent?.(i);if(o.receivedEvent?.(this,i),r)return}try{let o=JSON.parse(e);switch(o[0]){case"EVENT":{let i=this.openSubs.get(o[1]),r=o[2];Ys(i.filters,r)&&this.verifyEvent(r,this.url)?((!i.lastEmitted||i.lastEmitted<r.created_at)&&(i.lastEmitted=r.created_at),i.onevent(r)):i.oninvalidevent?.(r);return}case"COUNT":{let i=o[1],r=o[2],s=this.openCountRequests.get(i);s&&(s.resolve(r),this.openCountRequests.delete(i));return}case"EOSE":{let i=this.openSubs.get(o[1]);if(!i)return;i.receivedEose();return}case"OK":{let i=o[1],r=o[2],s=o[3],a=this.openEventPublishes.get(i);a&&(clearTimeout(a.timeout),r?a.resolve(s):a.reject(new Error(s)),this.openEventPublishes.delete(i));return}case"CLOSED":{let i=o[1],r=this.openSubs.get(i);if(!r){let s=this.openCountRequests.get(i);s&&(s.reject(new Error(o[2])),this.openCountRequests.delete(i));return}r.closed=!0,r.close(o[2]);return}case"NOTICE":{this.onnotice(o[1]);return}case"AUTH":{this.challenge=o[1],this.onauth&&this.auth(this.onauth).catch(i=>{i instanceof no||console.warn("automatic auth failed:",i)});return}default:{this.openSubs.get(o[1])?.oncustom?.(o);return}}}catch(o){try{let[i,r,s]=JSON.parse(e);console.warn(`[nostr] relay ${this.url} error processing message:`,o,s)}catch{console.warn(`[nostr] relay ${this.url} error processing message:`,o)}return}}},ea=class{relay;id;lastEmitted;closed=!1;eosed=!1;filters;alreadyHaveEvent;receivedEvent;onevent;oninvalidevent;oneose;onclose;oncustom;eoseTimeout;eoseTimeoutHandle;constructor(t,e,n,o){if(n.length===0)throw new Error("subscription can't be created with zero filters");this.relay=t,this.filters=n,this.id=e,this.alreadyHaveEvent=o.alreadyHaveEvent,this.receivedEvent=o.receivedEvent,this.eoseTimeout=o.eoseTimeout||t.baseEoseTimeout,this.oneose=o.oneose,this.onclose=o.onclose,this.oninvalidevent=o.oninvalidevent,this.onevent=o.onevent||(i=>{console.warn(`onevent() callback not defined for subscription '${this.id}' in relay ${this.relay.url}. event received:`,i)})}fire(){this.relay.send('["REQ","'+this.id+'",'+JSON.stringify(this.filters).substring(1)).catch(()=>{clearTimeout(this.eoseTimeoutHandle),this.close("relay connection closed")}),this.eoseTimeoutHandle=setTimeout(this.receivedEose.bind(this),this.eoseTimeout)}receivedEose(){this.eosed||(clearTimeout(this.eoseTimeoutHandle),this.eosed=!0,this.oneose?.())}close(t="closed by caller"){!this.closed&&this.relay.connected&&(this.relay.send('["CLOSE",'+JSON.stringify(this.id)+"]").catch(e=>{e instanceof no||console.warn("sending CLOSE failed:",e)}),this.closed=!0),this.relay.openSubs.delete(this.id),this.id.startsWith("<forced-ping>")||(this.relay.ongoingOperations--,this.relay.ongoingOperations===0&&(this.relay.idleSince=Date.now(),this.relay.scheduleIdleClose())),this.onclose?.(t)}},pe=256,ta=pe*2,Yl=new TextEncoder;function na(t,e){switch(e){case"reactions":return{"#e":[t],kinds:[7]};case"reposts":return{"#e":[t],kinds:[6]};case"quotes":return{"#q":[t],kinds:[1,1111]};case"replies":return{"#e":[t],kinds:[1]};case"comments":return{"#E":[t],kinds:[1111]};case"followers":return{"#p":[t],kinds:[3]}}}function oa(){return new Uint8Array(pe)}function ia(t){if(t.length!==ta||!/^[0-9a-f]+$/.test(t))return;let e=new Uint8Array(pe);for(let n=0;n<pe;n++)e[n]=parseInt(t.slice(n*2,n*2+2),16);return e}function ra(t){if(t.length!==pe)throw new Error(`invalid number of registers ${t.length}`);let e="";for(let n=0;n<pe;n++)e+=t[n].toString(16).padStart(2,"0");return e}function sa(t,e){if(t.length===0&&(t=oa()),t.length!==pe)throw new Error(`invalid number of registers ${t.length}`);if(e.length!==pe)throw new Error(`invalid number of registers ${e.length}`);for(let n=0;n<pe;n++)e[n]>t[n]&&(t[n]=e[n]);return t}var aa=class{relays=new Map;seenOn=new Map;trackRelays=!1;verifyEvent;enablePing;enableReconnect;idleTimeout=2e4;automaticallyAuth;onRelayConnectionFailure;onRelayConnectionSuccess;allowConnectingToRelay;maxWaitForConnection;_WebSocket;constructor(t){this.verifyEvent=t.verifyEvent,this._WebSocket=t.websocketImplementation,this.enablePing=t.enablePing,this.enableReconnect=t.enableReconnect||!1,t.idleTimeout&&(this.idleTimeout=t.idleTimeout),this.automaticallyAuth=t.automaticallyAuth,this.onRelayConnectionFailure=t.onRelayConnectionFailure,this.onRelayConnectionSuccess=t.onRelayConnectionSuccess,this.allowConnectingToRelay=t.allowConnectingToRelay,this.maxWaitForConnection=t.maxWaitForConnection||3e3}async ensureRelay(t,e){t=$e(t);let n=this.relays.get(t);if(n||(n=new Mi(t,{verifyEvent:this.verifyEvent,websocketImplementation:this._WebSocket,enablePing:this.enablePing,enableReconnect:this.enableReconnect,idleTimeout:this.idleTimeout}),n.onclose=()=>{this.relays.delete(t)},this.relays.set(t,n)),this.automaticallyAuth){let o=this.automaticallyAuth(t);o&&(n.onauth=o)}try{await n.connect({timeout:e?.connectionTimeout,abort:e?.abort})}catch(o){throw this.relays.delete(t),o}return n}close(t){t.map($e).forEach(e=>{this.relays.get(e)?.close(),this.relays.delete(e)})}subscribe(t,e,n){let o=[],i=[];for(let r=0;r<t.length;r++){let s=$e(t[r]);o.find(a=>a.url===s)||i.indexOf(s)===-1&&(i.push(s),o.push({url:s,filter:e}))}return this.subscribeMap(o,n)}subscribeMany(t,e,n){return this.subscribe(t,e,n)}subscribeMap(t,e){let n=new Map;for(let p of t){let{url:m,filter:b}=p;n.has(m)||n.set(m,[]),n.get(m).push(b)}let o=Array.from(n.entries()).map(([p,m])=>({url:p,filters:m}));this.trackRelays&&(e.receivedEvent=(p,m)=>{let b=this.seenOn.get(m);b||(b=new Set,this.seenOn.set(m,b)),b.add(p)});let i=new Set,r=[],s=[],a=p=>{s[p]||(s[p]=!0,s.filter(m=>m).length===o.length&&(e.oneose?.(),a=()=>{}))},c=[],l=(p,m,b)=>{c[p]||(a(p),c[p]={url:m,reason:b},c.filter(y=>y).length===o.length&&(e.onclose?.(c),l=()=>{}))},h=p=>e.alreadyHaveEvent?.(p)?!0:i.has(p),u=function(p){i.add(p.id),e.onevent?.call(this,p)},f=Promise.all(o.map(async({url:p,filters:m},b)=>{if(this.allowConnectingToRelay?.(p,["read",m])===!1){l(b,p,"connection skipped by allowConnectingToRelay");return}let y;try{y=await this.ensureRelay(p,{connectionTimeout:this.maxWaitForConnection<(e.maxWait||0)?Math.max(e.maxWait*.8,e.maxWait-1e3):this.maxWaitForConnection,abort:e.abort})}catch(A){this.onRelayConnectionFailure?.(p),l(b,p,A?.message||String(A));return}this.onRelayConnectionSuccess?.(p);let B=y.subscribe(m,{...e,oneose:()=>a(b),onclose:A=>{A.startsWith("auth-required: ")&&e.onauth?y.auth(e.onauth).then(()=>{y.subscribe(m,{...e,oneose:()=>a(b),onclose:q=>{l(b,p,q)},onevent:e.onevent&&u,alreadyHaveEvent:h,eoseTimeout:e.maxWait,abort:e.abort})}).catch(q=>{l(b,p,`auth was required and attempted, but failed with: ${q}`)}):l(b,p,A)},onevent:e.onevent&&u,alreadyHaveEvent:h,eoseTimeout:e.maxWait,abort:e.abort});r.push(B)}));return{async close(p){await f,r.forEach(m=>{m.close(p)})}}}subscribeEose(t,e,n){let o;return o=this.subscribe(t,e,{...n,oneose(){let i="closed automatically on eose";o?o.close(i):n.onclose?.(t.map(r=>({url:r,reason:i})))}}),o}subscribeManyEose(t,e,n){return this.subscribeEose(t,e,n)}async querySync(t,e,n){return new Promise(async o=>{let i=[];this.subscribeEose(t,e,{...n,onevent(r){i.push(r)},onclose(r){o(i)}})})}async get(t,e,n){e.limit=1;let o=await this.querySync(t,e,n);return o.sort((i,r)=>r.created_at-i.created_at),o[0]||null}async countMany(t,e,n,o){let i=na(e,n),r=[];for(let l=0;l<t.length;l++){let h=$e(t[l]);r.indexOf(h)===-1&&r.push(h)}let s=await Promise.all(r.map(async l=>{if(this.allowConnectingToRelay?.(l,["read",[i]])===!1)return null;let h;try{h=await this.ensureRelay(l,{connectionTimeout:this.maxWaitForConnection<(o?.maxWait||0)?Math.max(o.maxWait*.8,o.maxWait-1e3):this.maxWaitForConnection,abort:o?.abort})}catch{return this.onRelayConnectionFailure?.(l),null}return this.onRelayConnectionSuccess?.(l),h.countWithHLL([i],{id:o?.id}).catch(()=>null)})),a=0,c;for(let l of s){if(!l||(l.count>a&&(a=l.count),!l.hll||l.hll.length!==512))continue;let h=ia(l.hll);h&&(c=sa(c||new Uint8Array(0),h))}return c?{count:a,hll:ra(c)}:{count:a}}publish(t,e,n){return t.map($e).map(async(o,i,r)=>{if(r.indexOf(o)!==i)return Promise.reject("duplicate url");if(this.allowConnectingToRelay?.(o,["write",e])===!1)return Promise.reject("connection skipped by allowConnectingToRelay");let s;try{s=await this.ensureRelay(o,{connectionTimeout:this.maxWaitForConnection<(n?.maxWait||0)?Math.max(n.maxWait*.8,n.maxWait-1e3):this.maxWaitForConnection,abort:n?.abort})}catch(a){return this.onRelayConnectionFailure?.(o),Promise.reject("connection failure: "+String(a))}return s.publish(e).catch(async a=>{if(a instanceof Error&&a.message.startsWith("auth-required: ")&&n?.onauth)return await s.auth(n.onauth),s.publish(e);throw a}).then(a=>{if(this.trackRelays){let c=this.seenOn.get(e.id);c||(c=new Set,this.seenOn.set(e.id,c)),c.add(s)}return a})})}listConnectionStatus(){let t=new Map;return this.relays.forEach((e,n)=>t.set(n,e.connected)),t}destroy(){this.relays.forEach(t=>t.close()),this.relays=new Map}pruneIdleRelays(t=1e4){let e=[];for(let[n,o]of this.relays)o.idleSince&&Date.now()-o.idleSince>=t&&(this.relays.delete(n),e.push(n),o.close());return e}},_i;try{_i=WebSocket}catch{}var Ii=class extends aa{constructor(t){super({verifyEvent:Fs,websocketImplementation:_i,maxWaitForConnection:3e3,...t})}};function Oi(){let t=new Ii;return{collect(e,n,o,{timeoutMs:i,signal:r}){return e.length===0||r?.aborted?Promise.resolve(!1):new Promise(s=>{let a=new Set,c=[],l=0,h=!1,u=!1,f=b=>{if(!u){u=!0,clearTimeout(m),r?.removeEventListener("abort",p);for(let y of c)y.close();s(b)}},p=()=>f(!0),m=setTimeout(()=>f(h),i);r?.addEventListener("abort",p);for(let b of e){let y=!1;l++;let B=t.subscribe([b],n,{maxWait:i,alreadyHaveEvent:A=>a.has(A),onevent:A=>{u||(a.add(A.id),h=!0,o(A))},oneose:()=>queueMicrotask(()=>{h||=!y,--l===0&&f(h)}),onclose:()=>y=!0});c.push(B)}})},subscribe(e,n,o){let i=!1,r=t.subscribe(e,n,{onevent:s=>{i||o(s)}});return()=>{i=!0,r.close()}},disconnect(e){t.close(e)}}}var ca=/^(localhost|.*\.(local|localhost|onion)|127\..*|10\..*|192\.168\..*|169\.254\..*|172\.(1[6-9]|2\d|3[01])\..*|\[.*\])$/;function z(t,{publicOnly:e=!1}={}){let n=new Set;for(let o of t){let i;try{i=new URL(o.trim())}catch{continue}i.protocol!=="wss:"&&(e||i.protocol!=="ws:")||e&&ca.test(i.hostname)||(i.hash="",n.add(i.pathname==="/"&&!i.search?i.origin:i.href))}return[...n]}var la=50,da=200,ha=300*1e3,ua=200,fa=5,pa=12,ma=4;function Ae(t,e){return e?t.created_at!==e.created_at?t.created_at>e.created_at:t.id<e.id:!0}function ga(t){let e={};try{let i=JSON.parse(t.content);i&&typeof i=="object"&&(e=i)}catch{}let n=i=>{let r=e[i];return typeof r=="string"&&r.trim()?r.trim():void 0},o=n("display_name")??n("name");return{name:o&&dt(o.replace(/\s+/g," "),ua),picture:n("picture"),nip05:n("nip05"),lud16:n("lud16"),lud06:n("lud06")}}var Re=t=>Hi(t,"read").slice(0,fa),Vt=t=>Hi(t,"write").slice(0,ma),Hi=(t,e)=>z(t.tags.filter(([n,o,i])=>n==="r"&&o&&i!==e).map(([,n])=>n),{publicOnly:!0});async function zi(t,e,n,o){let i;return await t.collect(z(n),{kinds:[10002],authors:[e]},r=>{Ae(r,i)&&(i=r)},o),i}var $t=class{#e=new Map;add(e,n){let o=this.#e.get(e)??new Set;return this.#e.set(e,o.add(n)),()=>{o.delete(n),o.size===0&&this.#e.get(e)===o&&this.#e.delete(e)}}call(e,n){for(let o of[...this.#e.get(e)??[]])o(n)}},qt=class{#e;#o=new Map;#t=new Map;#n=new $t;#s=new $t;#i=new Map;#c=new Map;#r;constructor(e){this.#e=e}get(e){return this.#o.get(e)?.profile}watch(e,n){let o=this.#n.add(e,n),i=this.get(e);return i&&n(i),o}watchRelayList(e,n){let o=this.#s.add(e,n),i=this.#t.get(e);return i&&n(i),o}load(e,n,{force:o=!1}={}){let i=this.#i.get(e);if(i)return i;if(!o&&Date.now()-(this.#c.get(e)??-1/0)<ha)return Promise.resolve();let r=this.#r??=this.#a();r.pubkeys.add(e);for(let a of n)r.relays.add(a);let s=r.settled.finally(()=>{this.#i.delete(e),this.#c.set(e,Date.now())});return this.#i.set(e,s),s}#a(){let e={pubkeys:new Set,relays:new Set,settled:Promise.resolve()};return e.settled=new Promise(n=>setTimeout(n,la)).then(()=>(this.#r=void 0,this.#d([...e.pubkeys],z([...Rt,...e.relays])))),e}async#d(e,n){let o=new Set,i=new Set,r=[],s,a=()=>{s=void 0;let c=new Map;for(let h of e){let u=this.#t.get(h);for(let f of u?Re(u):[])n.includes(f)||o.has(`${f} ${h}`)||c.set(f,[...c.get(f)??[],h])}let l=[...c].sort((h,u)=>u[1].length-h[1].length);for(let[h,u]of l)if(!(!i.has(h)&&i.size>=pa)){i.add(h);for(let f of u)o.add(`${h} ${f}`);r.push(this.#e.collect([h],{kinds:[0,10002],authors:u},f=>this.#l(f),{timeoutMs:8e3}))}};await this.#e.collect(n,{kinds:[0,10002],authors:e},c=>{this.#l(c),c.kind===10002&&(s??=setTimeout(a,da))},{timeoutMs:8e3}),clearTimeout(s),a(),await Promise.all(r)}#l(e){if(e.kind===10002){if(!Ae(e,this.#t.get(e.pubkey)))return;this.#t.set(e.pubkey,e),this.#s.call(e.pubkey,e);return}if(e.kind!==0||!Ae(e,this.#o.get(e.pubkey)?.event))return;let n=ga(e);this.#o.set(e.pubkey,{event:e,profile:n}),this.#n.call(e.pubkey,n)}};var ba=39735;function qe(t,e){let n=t.trim().replace(/^nostr:/i,"");if(/^https?:/i.test(n)){if(!e)throw new P("noRecipient");return Ui("page",va(n),e)}if(/^wss?:/i.test(n)){if(!e)throw new Error("The recipient of a relay has to be looked up first");return Ui("relay",ro(n),e)}let o=Vo(n),i={label:Le(n),link:`https://njump.me/${n}`},r=[9735];switch(o.type){case"npub":case"nprofile":{let s=o.type==="npub"?o.data:o.data.pubkey,a=o.type==="npub"?[]:o.data.relays??[],c={...i,type:"profile",pubkey:s,relayHints:a};if(!e||e===s)return{...c,receiptFilter:{kinds:r,"#p":[s]}};let l=`0:${s}:`;return{...c,address:l,receiptFilter:{kinds:r,"#a":[l]}}}case"note":return{...i,type:"event",eventId:o.data,relayHints:[],receiptFilter:{kinds:r,"#e":[o.data]}};case"nevent":{let{id:s,author:a,kind:c,relays:l=[]}=o.data;return{...i,type:"event",eventId:s,pubkey:a,kind:c,relayHints:l,receiptFilter:{kinds:r,"#e":[s]}}}case"naddr":{let{kind:s,pubkey:a,identifier:c,relays:l=[]}=o.data,h=`${s}:${a}:${c}`;return{...i,type:"address",pubkey:a,address:h,kind:s,relayHints:l,receiptFilter:{kinds:r,"#a":[h]}}}default:throw new Error(`Unsupported identifier: ${o.type}`)}}function Ui(t,e,n){let o=`${ba}:${n}:${e}`;return{...oo(e),type:t,pubkey:n,address:o,url:e,relayHints:[],receiptFilter:{kinds:[9735],"#a":[o]}}}var ya=36,wa=24,oo=t=>{let e=t.replace(/^\w+:\/\//,""),[n]=e.split(/[/?#]/,1);return{label:Ut(n,ya,wa)+xa(e.slice(n.length)),link:`https://${e}`}};function xa(t){try{let e=decodeURI(t);return/[\p{C}\p{Z}]/u.test(e)?t:e}catch{return t}}function ce(t){return/^wss?:/i.test(t.trim())?{type:"relay",...oo(ro(t.trim()))}:qe(t,"0".repeat(64))}async function Ve(t,e){return e||!/^wss?:/i.test(t.trim())?qe(t,e):{...qe(t,await io(ro(t.trim()))),isContact:!0}}async function io(t,e=15e3){let n;try{n=await(await fetch(t.replace(/^wss:/,"https:"),{headers:{accept:"application/nostr+json"},signal:AbortSignal.timeout(e),credentials:"omit"})).json()}catch{throw new P("relayUnreachable")}let o=n?.pubkey;if(typeof o!="string"||!/^[0-9a-f]{64}$/i.test(o))throw new P("noRelayContact");return o.toLowerCase()}function J(t){let e=qe(t);if(e.type!=="profile"||!e.pubkey)throw new Error("Not an npub");return e.pubkey}function Zi(t){let e=t.match(/^39735:[0-9a-f]{64}:((?:https|wss):\/\/.+)$/)?.[1];if(e)try{return oo(new URL(e).href.replace(/\/$/,""))}catch{return}}function ro(t){let e=new URL(t);if(e.protocol!=="wss:"&&e.protocol!=="ws:")throw new Error("Not a relay");return`wss://${e.host}${e.pathname.replace(/\/+/g,"/").replace(/\/$/,"")}`}function va(t){let e=new URL(t);if(e.protocol!=="https:"&&e.protocol!=="http:")throw new Error("Not a web page");if(/^((m|www|mobile)\.)?(x|twitter)\.com$/.test(e.hostname)){let[,a,c]=e.pathname.match(/^\/([^/]+)\/status\/(\d+)\/?$/)??[];if(a)return`https://x.com/${a.toLowerCase()}/status/${c}`}let n=Ea(e);if(n&&/^[\w-]{11}$/.test(n))return`https://www.youtube.com/watch?v=${n}`;let o=e.hostname.replace(/^(?:(?:m|mobile)\.)+/,"")+(e.port&&`:${e.port}`),i=e.pathname.replace(/\/+/g,"/").replace(/\/$/,""),r=new URLSearchParams(e.search);for(let a of[...r.keys()])/^(utm_.*|fbclid|gclid|mc_cid)$/i.test(a)&&r.delete(a);r.sort();let s=r.toString();return`https://${o}${i}${s&&`?${s}`}`}function Ea({hostname:t,pathname:e,searchParams:n}){if(t==="youtu.be")return e.split("/")[1];if(/^((www|m)\.)?youtube\.com$/.test(t))return e==="/watch"?n.get("v"):e.startsWith("/shorts/")?e.split("/")[2]:void 0}var Le=t=>t.length>20?`${t.slice(0,12)}...${t.slice(-4)}`:t;var we=class{target;event;#e;#o;#t;#n;#s;#i;#c;#r;#a;#d;#l=!1;constructor(e){this.#e=e,this.#o=e.client,this.#t=e.listener,this.#n=e.signal,this.#n.addEventListener("abort",()=>this.#s?.()),this.#d=this.#p(e.force)}async settled(){let e=await this.#d;if(!this.#a)throw new P(this.#r?"walletUnreachable":"noAddress");return{target:this.target,pubkey:e,provider:await this.#a}}retry(){return this.#l?(this.#d=this.#p(!0),!0):!this.#c||!this.#r||this.#a?!1:(this.#u(this.#c,this.#i),!0)}#p(e){this.#l=!1;let n=this.#f(e);return n.catch(o=>{this.#l=!0,this.#w(o)}),n}async#f(e){let{profiles:n,pubkey:o,relays:i}=this.#e,r=this.target=await this.#e.target,s=z(r.relayHints,{publicOnly:!0}).slice(0,3),a=z([...i,...s]);r.isContact&&!this.#n.aborted&&this.#t.onDoubt?.("contact");let c=this.#h(r,a);o&&this.#t.onDoubt&&this.#m(r,o,c);let l=o,h=a;if(!l){let f=await c,p=f?Qn(f):[],[m]=p;m&&p.length===1?(l=m.pubkey,m.relay&&(h=[...a,...z([m.relay],{publicOnly:!0})])):(l=f?.pubkey??(r.type==="event"?void 0:r.pubkey),p.length>1&&!this.#n.aborted&&this.#t.onSplit?.(p.length))}if(!l)throw new P("noPost");if(this.#n.aborted)return l;this.#s?.();let u=[n.watch(l,f=>{this.#i=l,this.#c=f,this.#t.onProfile?.(f,l),this.#u(f,l)}),n.watchRelayList(l,f=>this.#t.onRelayList?.(f,l))];if(this.#s=()=>u.forEach(f=>f()),await Promise.all([c,n.load(l,h,{force:e})]),!this.#c)throw new P("noProfile");if(!Xn(this.#c))throw new P("noAddress");return l}async#m(e,n,o){let i;if(e.type==="relay"){let r=await io(e.url,5e3).catch(()=>{});r!==n&&(i=r?"otherAdmin":"unknownAdmin")}else if(e.type==="page")i="chosen";else if(e.type==="event"||e.pubkey!==n){let r=await o;(r?[r,...Qn(r)]:[]).some(a=>a.pubkey===n)||(i="chosen")}this.#n.aborted||this.#t.onDoubt?.(i)}#u(e,n){let o=Xn(e);if(o&&o.url===this.#r&&this.#a||(this.#r=o?.url,this.#a=void 0,this.#t.onProvider(void 0,n),!o))return;let i=Ti(o);this.#a=i,i.then(r=>{this.#a===i&&!this.#n.aborted&&this.#t.onProvider(r,n)},r=>{this.#a===i&&(this.#a=void 0,this.#w(r))})}async#h(e,n){let{type:o,eventId:i,address:r,kind:s,pubkey:a}=e;if(o!=="event"&&o!=="address")return;let c=i?{ids:[i]}:{kinds:[s],authors:[a],"#d":[r.split(":").slice(2).join(":")]};await this.#b(n,c);let l=this.#e.pubkey,h=l&&(!this.#t.onDoubt||o==="address"&&l===a);if(this.event||!a||h||this.#n.aborted)return this.event;let u=await zi(this.#o,a,[...Rt,...n],{timeoutMs:3e3,signal:this.#n});return await this.#b(u?Re(u).filter(f=>!n.includes(f)):[],c),this.event}async#b(e,n){let o=new AbortController,i=()=>o.abort();this.#n.addEventListener("abort",i),await this.#o.collect(e,n,r=>{Ae(r,this.event)&&(this.event=r),n.ids&&i()},{timeoutMs:n.ids?8e3:3e3,signal:o.signal}),this.#n.removeEventListener("abort",i)}#w(e){this.#n.aborted||this.#t.onError?.(e)}};var ka=100,$i=300,xe=class{#e;#o;#t;#n=new Map;#s=new Map;#i=new Set;constructor(e,n,o){this.#e=e,this.#o=n,this.#t=o}watch(e,n){let o=Zi(e);if(o){n({text:o.label,url:o.link});return}let i=this.#s.get(e);if(i){i.push(n);let r=this.#n.get(e);r&&n(qi(r));return}this.#s.set(e,[n]),this.#i.size===0&&setTimeout(()=>this.#c(),ka),this.#i.add(e)}addRelays(e){let n=e.filter(i=>!this.#o.includes(i));if(n.length===0||this.#t.aborted)return;this.#o=[...this.#o,...n];let o=[...this.#s.keys()].filter(i=>!this.#n.has(i)&&!this.#i.has(i));this.#r(o,n)}#c(){let e=[...this.#i];this.#i.clear(),this.#r(e,this.#o)}#r(e,n){let o={timeoutMs:8e3,signal:this.#t},i=e.filter(s=>/^[0-9a-f]{64}$/.test(s));i.length>0&&this.#e.collect(n,{ids:i},s=>this.#a(s.id,s),o);let r=e.map(s=>s.match(/^(\d+):([0-9a-f]{64}):(.*)$/s)).filter(s=>s!==null);if(r.length>0){let s=l=>[...new Set(r.map(h=>h[l]))],a={kinds:s(1).map(Number),authors:s(2),"#d":s(3)},c=l=>this.#a(`${l.kind}:${l.pubkey}:${W(l,"d")??""}`,l);this.#e.collect(n,a,c,o)}}#a(e,n){if(!(this.#t.aborted||!Ae(n,this.#n.get(e)))){this.#n.set(e,n);for(let o of this.#s.get(e)??[])o(qi(n))}}};function Vi(t){let[e,n,...o]=t.split(":");try{return`https://njump.me/${n?vn({kind:Number(e),pubkey:n,identifier:o.join(":")}):xn({id:t})}`}catch{return}}function qi(t){let{id:e,kind:n,pubkey:o}=t,i=W(t,"d"),s=n>=3e4&&n<4e4&&i!==void 0?vn({kind:n,pubkey:o,identifier:i}):xn({id:e,kind:n,author:o});return{text:Ta(t),url:`https://njump.me/${s}`}}function Ta(t){if(t.kind===40)try{let{name:n}=JSON.parse(t.content);if(typeof n=="string")return dt(n,$i)}catch{}let e=t.kind===1?void 0:W(t,"title")??W(t,"name")??W(t,"alt");return dt(e||t.content,$i)||`kind ${t.kind}`}var so;function oe(){if(!so){let t=Oi();so={client:t,profiles:new qt(t)}}return so}var We=`/*
 * For the widget in the page and for the dialog: the cards of the Zaps, their colors, and the
 * main button.
 *
 * Sizes are in px, because rem would follow the page that the widget is in, and many pages change
 * what a rem is.
 */

.look {
  --button: #0f0f0f;
  --on-button: #fff;
  --bolt: #ffca28;
  /* Behind a Zap without a color. Works on light and on dark. */
  --plain: rgb(128 132 140 / 0.16);
  --plain-line: rgb(128 132 140 / 0.55);
  --caution: #8a4b00;

  &.dark {
    --button: #fff;
    --on-button: #0f0f0f;
    --bolt: #c98500;
    --caution: #ffb95e;
  }
}

*,
*::before {
  box-sizing: border-box;
}

[hidden] {
  display: none !important;
}

p {
  margin: 0;
}

button {
  border: none;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
}

:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 2px;
}

.icon {
  flex-shrink: 0;
  width: 1em;
  height: 1em;
}

/* Said by screen readers, and shown to nobody else. */
.said {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

/* The main button */

.zap-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  min-height: 40px;
  padding: 8px 16px 8px 13px;
  border-radius: 6px;
  background: var(--button);
  color: var(--on-button);
  font-size: 15px;
  font-weight: 700;
  line-height: 1.3;
  text-align: center;
  text-decoration: none;

  & .bolt {
    color: var(--bolt);
  }

  &:hover {
    opacity: 0.85;
  }

  &:focus-visible {
    outline-color: var(--button);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &.busy {
    cursor: progress;
  }
}

/* A list of Zaps */

.cards {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.card {
  overflow: hidden;
  border-radius: 6px;
  background: var(--body, var(--plain));
  color: var(--on-body, inherit);
  font-size: 15px;
  line-height: 1.55;

  &.is-unverified {
    outline: 1px dashed var(--plain-line);
    outline-offset: -1px;
  }
}

.card-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 11px;
  min-height: 52px;
  padding: 7px 14px 7px 11px;
  background: var(--top, transparent);
  color: var(--on-top, inherit);
}

/* The picture and the name stay side by side. In a narrow place, the amount goes below them. */
.from {
  display: flex;
  flex: 1 1 140px;
  align-items: center;
  gap: 11px;
  min-width: 0;

  & > a:first-child {
    display: block;
    flex-shrink: 0;
    border-radius: 50%;
  }
}

.avatar {
  display: block;
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #fff;
  object-fit: cover;
}

.sender {
  flex: 1;
  min-width: 0;
  line-height: 1.3;
}

.sender-name {
  display: block;
  width: fit-content;
  max-width: 100%;
  overflow: hidden;
  color: inherit;
  font-weight: 700;
  text-decoration: none;
  text-overflow: ellipsis;
  white-space: nowrap;

  &:is(a):hover {
    text-decoration: underline;
  }

  &.skeleton {
    width: 110px;
  }
}

.sender-details {
  display: flex;
  gap: 8px;
  overflow: hidden;
  font-size: 12px;
  white-space: nowrap;

  & > :not(.unverified) {
    opacity: 0.9;
  }
}

time,
.unverified {
  flex-shrink: 0;
}

.sender-id {
  overflow: hidden;
  text-overflow: ellipsis;

  &:empty {
    display: none;
  }
}

.unverified {
  color: var(--caution);
  font-weight: 700;
  cursor: help;
}

.amount {
  /* A number that is wider than the card would be cut off, so then it may break. */
  max-width: 100%;
  margin-left: auto;
  font-size: 22px;
  font-weight: 900;
  line-height: 1.15;
  letter-spacing: -0.01em;
  text-align: end;
  overflow-wrap: anywhere;

  & small {
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0;
  }
}

.comment {
  /* Holds the longest comment that this form takes. Longer ones from elsewhere scroll. */
  max-height: 340px;
  padding: 8px 14px 10px;
  overflow-y: auto;
  overflow-wrap: anywhere;
  font-weight: 500;
  white-space: pre-wrap;
  /* No last line of a single letter, where the browser can. */
  text-wrap: pretty;
}

.reference {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 32px;
  padding: 0 14px;
  border-top: 1px solid color-mix(in srgb, currentColor 22%, transparent);
  color: inherit;
  font-size: 13px;
  text-decoration: none;

  & span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &:hover span {
    text-decoration: underline;
  }

  &:focus-visible {
    outline-offset: -3px;
  }
}

/* The largest Zaps take more room. */

.card.big {
  & .avatar {
    width: 44px;
    height: 44px;
  }

  & .amount {
    font-size: 29px;

    & small {
      font-size: 13px;
    }
  }

  & .comment {
    padding: 11px 16px 14px;
    font-size: 19px;
    font-weight: 700;
    line-height: 1.5;
  }
}

/* The smallest, and those that nobody vouches for, take less. */

.card:not([class*="zap-amount-"], .big) {
  & .card-top {
    padding-bottom: 5px;
  }

  & .avatar {
    width: 32px;
    height: 32px;
    margin: 0 2px;
  }

  & .amount {
    font-size: 17px;
    font-weight: 700;
  }

  & .comment {
    padding: 0 14px 10px 58px;
    font-weight: 400;
  }
}

/*
 * The colors by amount. These are those of nostr-zap-view and must stay as they are. If something
 * is hard to read on one of them, change the text and not the color.
 */

.zap-amount-100 {
  --top: #1565c0;
  --body: #1e88e5;
  --on-top: #fff;
  --on-body: #000;
}

.zap-amount-200 {
  --top: #00b8d4;
  --body: #00e5ff;
  --on-top: #000;
  --on-body: #000;
}

.zap-amount-500 {
  --top: #00bfa5;
  --body: #1de9b6;
  --on-top: #000;
  --on-body: #000;
}

.zap-amount-1k {
  --top: #ffb300;
  --body: #ffca28;
  --on-top: #000;
  --on-body: #000;
}

.zap-amount-2k {
  --top: #e65100;
  --body: #f57c00;
  --on-top: #000;
  --on-body: #000;
}

.zap-amount-5k {
  --top: #c2185b;
  --body: #e91e63;
  --on-top: #fff;
  --on-body: #fff;
}

.zap-amount-10k {
  --top: #d00000;
  --body: #e62117;
  --on-top: #fff;
  --on-body: #fff;
}

.skeleton {
  border-radius: 3px;
  background: var(--plain-line);
  color: transparent !important;
  animation: skeleton 1.6s ease-in-out infinite alternate;
}

@keyframes skeleton {
  to {
    opacity: 0.4;
  }
}

@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
  }
}
`;var Wi=`:host {
  all: initial;
}

.dialog {
  --ink: #0f0f0f;
  --paper: #fff;
  --soft: #5b5f66;
  --line: #dcdde0;
  --field: #f3f4f5;
  --edge: #85888f;
  --error: #c00000;
  --good: #e2f4ea;
  --caution-soft: #fff6e5;

  width: 400px;
  max-width: calc(100vw - 16px);
  /* Hangs from the top, so that what appears further down doesn't move the buttons above it. */
  --above: max(8px, min(9dvh, 80px));
  max-height: min(740px, calc(100dvh - var(--above) - 8px));
  margin: var(--above) auto auto;
  padding: 0;
  border: none;
  border-radius: 14px;
  overflow: hidden;
  background: var(--paper);
  color: var(--ink);
  color-scheme: light;
  font: 15px/1.5 system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Hiragino Sans", "Noto Sans JP",
    "Yu Gothic UI", Meiryo, sans-serif;
  text-align: start;

  &.dark {
    --ink: #f1f1f2;
    --paper: #1a1b1e;
    --soft: #a9adb4;
    --line: #36383d;
    --field: #292b30;
    --edge: #7d818a;
    --error: #ff9a90;
    --good: #143d2a;
    --caution-soft: #3a2c12;

    color-scheme: dark;
  }

  &[open] {
    display: flex;
    flex-direction: column;
  }

  &.is-list {
    height: 100dvh;
  }

  &::backdrop {
    background: rgb(0 0 0 / 0.55);
  }
}

input,
select,
textarea {
  font: inherit;
  color: inherit;
}

:focus-visible {
  outline-color: var(--ink);
}

/* Header */

header {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
  min-height: 64px;
  padding: 10px 8px;
}

.heading {
  flex: 1;
  min-width: 0;
  padding: 0 10px;

  .back-button:not([hidden]) + & {
    padding-left: 0;
  }
}

.dialog-title {
  margin: 0;
  font-size: 18px;
  font-weight: 900;
  line-height: 1.35;
}

.dialog-title:not(.said),
.zapped {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.zapped {
  color: var(--soft);
  font-size: 13px;

  & a {
    color: inherit;
    text-decoration: none;
  }

  & a:hover {
    text-decoration: underline;
  }
}

.close-button,
.back-button {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  align-self: flex-start;
  width: 44px;
  height: 44px;
  padding: 0;
  border-radius: 8px;
  font-size: 20px;

  &:hover {
    background: var(--field);
  }

  &:focus-visible {
    outline-offset: -2px;
  }
}

/* Views */

/* The dialog is as high as what it holds. "flex: 1" would start from 0%, which some versions of
   Safari take for 0 there, and then only the header is left. */
.view {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  min-height: 0;
  outline: none;
}

.footer {
  padding: 10px 14px 14px;
  border-top: 1px solid var(--line);
}

.wide {
  width: 100%;
  min-height: 50px;
  border-radius: 8px;
  font-size: 17px;
}

.secondary-button {
  min-height: 46px;
  padding: 8px 14px;
  border-radius: 8px;
  background: var(--field);
  font-weight: 700;

  &:hover {
    background: var(--line);
  }

  &:disabled {
    opacity: 0.5;
    cursor: progress;
  }
}

.notice {
  margin: 0 14px 12px;
  padding: 10px 14px;
  border-radius: 6px;
  background: var(--good);
  font-weight: 700;
  text-align: center;

  &:empty {
    margin: 0;
    padding: 0;
  }
}

/* The list */

.dialog-list {
  flex: 1 1 auto;
  grid-auto-rows: max-content;
  align-content: start;
  padding: 4px 14px 14px;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;

  &:focus-visible {
    outline-offset: -2px;
  }

  /* The bolt and the words under it stand in the middle of the free space. */
  &.is-empty {
    align-content: center;
  }
}

.card.just-arrived {
  animation: just-arrived 3s ease-out;
}

@keyframes just-arrived {
  0%,
  60% {
    box-shadow: 0 0 0 2px var(--paper), 0 0 0 5px var(--ink);
  }
}

.list-end {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 14px 10px;
  text-align: center;

  &:only-child {
    min-height: 240px;
  }

  &.empty {
    gap: 2px;
    font-weight: 700;
  }

  & .waiting-bolt {
    width: 56px;
    margin-bottom: 16px;
  }

  & .invitation {
    color: var(--soft);
    font-size: 14px;
    font-weight: 400;
  }
}

.loading-spinner {
  width: 26px;
  height: 26px;
  border: 3px solid var(--line);
  border-top-color: var(--ink);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* Sending */

.send-view,
.invoice-view {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 14px;
  padding: 4px 18px 18px;
  overflow-y: auto;
  overscroll-behavior: contain;

  & > * {
    flex-shrink: 0;
  }
}

.recipient {
  display: flex;
  align-items: center;
  gap: 11px;
  line-height: 1.35;

  & .avatar {
    width: 40px;
    height: 40px;
  }

  & > div {
    flex: 1;
    min-width: 0;
  }

  & small {
    display: block;
    color: var(--soft);
    font-size: 12px;
  }
}

.recipient-name {
  display: -webkit-box;
  width: fit-content;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  color: inherit;
  font-weight: 700;
  overflow-wrap: anywhere;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }

  &.skeleton {
    width: 140px;
  }
}

.recipient-address {
  min-height: 17px;
  color: var(--soft);
  font-size: 12.5px;
  overflow-wrap: anywhere;
}

.about {
  /* Nothing above: the form scrolls, and what is above its edge can't be reached. */
  margin-bottom: -2px;

  & strong {
    display: block;
    overflow-wrap: anywhere;
  }
}

.fields {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 14px;
}

/* The Zap as it will look, which is also where it is written */

.card.draft {
  border-radius: 10px;

  & .card-top {
    display: block;
    padding: 12px 16px 14px;
  }

  & .you {
    display: flex;
    align-items: center;
    gap: 11px;
    line-height: 1.3;

    & .sender-name:focus-visible {
      outline-offset: -2px;
    }
  }

  & .sender-hint {
    display: block;
    font-size: 12px;
    opacity: 0.9;
  }

  & .show-me {
    flex-shrink: 0;
    min-height: 36px;
    padding: 6px 12px;
    border: 1.5px solid currentColor;
    border-radius: 8px;
    font-size: 13px;
    font-weight: 700;

    &:hover {
      background: rgb(128 132 140 / 0.25);
    }

    &[aria-disabled="true"] {
      opacity: 0.6;
      cursor: progress;
    }
  }

  & .avatar {
    width: 36px;
    height: 36px;
    margin: 0;
  }

  & .comment {
    display: block;
    width: 100%;
    min-height: 78px;
    max-height: 200px;
    padding: 13px 16px 14px;
    border: none;
    border-radius: 0;
    background: none;
    /* An iPhone zooms in on smaller text than this. */
    font-size: 16px;
    resize: none;

    &::placeholder {
      color: inherit;
      opacity: 0.85;
    }

    &:focus-visible {
      outline: 2px solid currentColor;
      outline-offset: -5px;
    }
  }
}

.card.draft.big .comment {
  font-size: 19px;
}

.sats {
  display: flex;
  align-items: baseline;
  gap: 7px;
  margin-top: 8px;
  font-size: 46px;
  font-weight: 900;
  line-height: 1.1;
  letter-spacing: -0.02em;
  cursor: text;

  & small {
    font-size: 17px;
    font-weight: 700;
    letter-spacing: 0;
  }

  &.is-long {
    font-size: 28px;
  }
}

/* The input is as wide as what is in it, because the invisible copy next to it is. */
.typed {
  display: inline-grid;
  min-width: 1.2em;
  max-width: calc(100% - 50px);
  border-bottom: 2px dashed color-mix(in srgb, currentColor 60%, transparent);

  &:focus-within {
    border-bottom-style: solid;
    border-bottom-color: currentColor;
  }

  & > * {
    grid-area: 1 / 1;
    min-width: 0;
    padding: 0 2px 2px 0;
    font-variant-numeric: tabular-nums;
  }

  & span {
    visibility: hidden;
    white-space: pre;
  }

  & input {
    width: 0;
    min-width: 100%;
    border: none;
    border-radius: 0;
    background: none;
    letter-spacing: inherit;
    line-height: inherit;

    &:focus-visible {
      outline: none;
    }

    &::selection {
      background: var(--on-top, var(--ink));
      color: var(--top, var(--paper));
    }
  }
}

/* The scale. Each stop is a radio button, so a finger that scrolls past can't change the amount. */

.scale {
  position: relative;
  display: grid;
  grid-template-columns: repeat(8, minmax(0, 1fr));
  margin: 0;
  padding: 0;
  border: none;
  touch-action: pan-y;
  user-select: none;
  -webkit-user-select: none;
}

.stop {
  position: relative;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  height: 50px;
  color: var(--soft);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;

  &::before {
    content: "";
    position: absolute;
    top: 11px;
    right: 0;
    left: 0;
    height: 10px;
    background: var(--top, var(--line));
  }

  &:first-of-type::before {
    border-radius: 5px 0 0 5px;
  }

  &:last-of-type::before {
    border-radius: 0 5px 5px 0;
  }

  & input {
    position: absolute;
    inset: 0;
    margin: 0;
    opacity: 0;
    cursor: pointer;
  }

  & span {
    padding: 0 5px 1px;
    border-radius: 4px;
  }

  &:hover {
    color: var(--ink);
  }

  & input:checked + span {
    color: var(--ink);
    font-weight: 900;
  }

  & input:focus-visible + span {
    outline: 2px solid var(--ink);
  }
}

.knob {
  position: absolute;
  top: 2px;
  left: calc((var(--at) + 0.5) * 12.5%);
  width: 28px;
  height: 28px;
  margin-left: -14px;
  border: 7px solid var(--top, var(--edge));
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 0 0 1.5px var(--paper), 0 2px 7px rgb(0 0 0 / 0.4);
  pointer-events: none;
  transition: left 0.12s;
}

.check {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 32px;
  cursor: pointer;

  & input {
    flex-shrink: 0;
    width: 20px;
    height: 20px;
    margin: 0;
    accent-color: var(--ink);
  }
}

.consent {
  display: grid;
  gap: 6px;
  padding: 12px 14px;
  border-radius: 8px;
  border-left: 5px solid #ffb300;
  background: var(--caution-soft);
  font-size: 14px;

  & .check {
    font-weight: 700;
  }
}

.fine {
  display: grid;
  gap: 4px;
  color: var(--soft);
  font-size: 13px;
  line-height: 1.55;
}

.error {
  color: var(--error);
  font-weight: 700;
  overflow-wrap: anywhere;

  &:empty {
    display: none;
  }
}

/* Paying */

.invoice-view {
  gap: 10px;
}

.due {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 2px 12px;
  padding: 12px 16px;
  background: var(--top, var(--plain));
  color: var(--on-top, inherit);

  & .amount {
    margin: 0;
    font-size: 29px;
  }

  & .payee {
    min-width: 0;
    font-size: 13px;
    overflow-wrap: anywhere;
  }
}

.qr {
  align-self: center;
  width: min(256px, 100%);
  padding: 4px;
  border-radius: 8px;
  background: #fff;
  color: #000;
  cursor: pointer;

  & svg {
    display: block;
    width: 100%;
  }
}

.status {
  font-size: 13.5px;
}

.invoice-view .zap-button {
  min-height: 48px;
  border-radius: 8px;
}

.pay-row {
  display: flex;
  gap: 8px;

  & > select {
    flex: 1 1 172px;
  }

  /* On the smallest screens the name in the select gives way, and not this. */
  & > a {
    flex: 1 1 140px;
    padding: 8px 10px;
    white-space: nowrap;
  }

  & .secondary-button {
    display: grid;
    place-items: center;
    color: inherit;
    text-decoration: none;
  }
}

select {
  width: 100%;
  min-width: 0;
  min-height: 48px;
  padding: 8px 10px;
  border: 1px solid var(--edge);
  border-radius: 8px;
  background: var(--paper);
  font-size: 16px;
}
`;var Wt=`/* The small bolt where no Zap has arrived yet. Its colors go with light and with dark. */

.waiting-bolt {
  display: block;
  flex-shrink: 0;

  & .body {
    fill: #ffb300;
    stroke: #ffb300;
    stroke-linejoin: round;
    stroke-width: 11;
  }

  & .face {
    fill: #3d2b00;
    animation: look-around 6s ease-in-out var(--loops, infinite);
  }

  & .eyes {
    transform-origin: 33.5px 32px;
    animation: blink 6s ease-in-out var(--loops, infinite);
  }

  & .mouth {
    fill: none;
    stroke: #3d2b00;
    stroke-linecap: round;
    stroke-width: 1.6;
  }
}

@keyframes blink {
  0%,
  44%,
  48%,
  90%,
  94%,
  100% {
    transform: none;
  }

  46%,
  92% {
    transform: scaleY(0.18);
  }
}

@keyframes look-around {
  0%,
  18%,
  72%,
  100% {
    transform: none;
  }

  26%,
  42% {
    transform: translateX(-2px);
  }

  52%,
  66% {
    transform: translateX(2px);
  }
}
`;var Ca=.18,Na=.4;function ji(t){if(!t.startsWith("rgb")){let s=d("span",{hidden:!0});s.style.color=`color-mix(in srgb, ${t}, ${t})`,document.documentElement.append(s),t=getComputedStyle(s).color.replace("color(srgb",""),s.remove()}let e=t.startsWith("rgb")?255:1,[n=0,o=0,i=0,r=1]=(t.match(/[\d.]+(?:e-?\d+)?/gi)??[]).map(Number);return{luminance:fn([n,o,i].map(s=>s/e)),alpha:r}}function Pa(t){for(let e=t;e;e=e.parentElement){let{backgroundColor:n,backgroundImage:o}=getComputedStyle(e);if(o!=="none")return;let{luminance:i,alpha:r}=ji(n);if(r>.5)return i}}function je(t){let e=ji(getComputedStyle(t).color).luminance;return e<=Ca?"light":e>Na||e>(Pa(t)??1)?"dark":"light"}function jt(t){let e=d("span",{class:"theme-sensor"});return e.setAttribute("aria-hidden","true"),e.addEventListener("transitionend",t),e}var Fi="http://www.w3.org/2000/svg";function ht(t,e,n=!1){let o=document.createElementNS(Fi,"svg");o.setAttribute("class",`icon ${t}`),o.setAttribute("viewBox","0 0 24 24"),o.setAttribute("aria-hidden","true");let i=document.createElementNS(Fi,"path");return i.setAttribute("d",e),i.setAttribute(n?"fill":"stroke","none"),i.setAttribute(n?"stroke":"fill","currentColor"),n&&i.setAttribute("stroke-width","2.4"),o.append(i),o}var ve=()=>ht("bolt","M13.5 1.5 4 13.6h6.2L8.8 22.5 20 9.6h-7z"),Ki=()=>ht("cross","m5 5 14 14M19 5 5 19",!0),Gi=()=>ht("arrow-left","M20 12H5m7-7-7 7 7 7",!0),Yi=()=>ht("chevron-down","m5 9 7 7 7-7",!0),Xi=()=>ht("arrow-turn","M5 4v11h13m-5-5 5 5-5 5",!0);var Ce=(t=>(t[t.Border=-1]="Border",t[t.Data=0]="Data",t[t.Function=1]="Function",t[t.Position=2]="Position",t[t.Timing=3]="Timing",t[t.Alignment=4]="Alignment",t))(Ce||{}),Ba=[0,1],Qi=[1,0],er=[2,3],tr=[3,2],Ma={L:Ba,M:Qi,Q:er,H:tr},_a=/^\d*$/,Ia=/^[A-Z0-9 $%*+./:-]*$/,ao="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",uo=1,fo=40,Ji=3,Oa=3,Ft=40,Ha=10,nr=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],or=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],co=class{constructor(e,n,o,i){if(this.version=e,this.ecc=n,e<uo||e>fo)throw new RangeError("Version value out of range");if(i<-1||i>7)throw new RangeError("Mask value out of range");this.size=e*4+17;let r=Array.from({length:this.size}).fill(!1);for(let a=0;a<this.size;a++)this.modules.push(r.slice()),this.types.push(r.map(()=>0));this.drawFunctionPatterns();let s=this.addEccAndInterleave(o);if(this.drawCodewords(s),i===-1){let a=1e9;for(let c=0;c<8;c++){this.applyMask(c),this.drawFormatBits(c);let l=this.getPenaltyScore();l<a&&(i=c,a=l),this.applyMask(c)}}this.mask=i,this.applyMask(i),this.drawFormatBits(i)}size;mask;modules=[];types=[];getModule(e,n){return e>=0&&e<this.size&&n>=0&&n<this.size&&this.modules[n][e]}drawFunctionPatterns(){for(let o=0;o<this.size;o++)this.setFunctionModule(6,o,o%2===0,Ce.Timing),this.setFunctionModule(o,6,o%2===0,Ce.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),n=e.length;for(let o=0;o<n;o++)for(let i=0;i<n;i++)o===0&&i===0||o===0&&i===n-1||o===n-1&&i===0||this.drawAlignmentPattern(e[o],e[i]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let n=this.ecc[1]<<3|e,o=n;for(let r=0;r<10;r++)o=o<<1^(o>>>9)*1335;let i=(n<<10|o)^21522;for(let r=0;r<=5;r++)this.setFunctionModule(8,r,me(i,r));this.setFunctionModule(8,7,me(i,6)),this.setFunctionModule(8,8,me(i,7)),this.setFunctionModule(7,8,me(i,8));for(let r=9;r<15;r++)this.setFunctionModule(14-r,8,me(i,r));for(let r=0;r<8;r++)this.setFunctionModule(this.size-1-r,8,me(i,r));for(let r=8;r<15;r++)this.setFunctionModule(8,this.size-15+r,me(i,r));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let o=0;o<12;o++)e=e<<1^(e>>>11)*7973;let n=this.version<<12|e;for(let o=0;o<18;o++){let i=me(n,o),r=this.size-11+o%3,s=Math.floor(o/3);this.setFunctionModule(r,s,i),this.setFunctionModule(s,r,i)}}drawFinderPattern(e,n){for(let o=-4;o<=4;o++)for(let i=-4;i<=4;i++){let r=Math.max(Math.abs(i),Math.abs(o)),s=e+i,a=n+o;s>=0&&s<this.size&&a>=0&&a<this.size&&this.setFunctionModule(s,a,r!==2&&r!==4,Ce.Position)}}drawAlignmentPattern(e,n){for(let o=-2;o<=2;o++)for(let i=-2;i<=2;i++)this.setFunctionModule(e+i,n+o,Math.max(Math.abs(i),Math.abs(o))!==1,Ce.Alignment)}setFunctionModule(e,n,o,i=Ce.Function){this.modules[n][e]=o,this.types[n][e]=i}addEccAndInterleave(e){let n=this.version,o=this.ecc;if(e.length!==Kt(n,o))throw new RangeError("Invalid argument");let i=or[o[0]][n],r=nr[o[0]][n],s=Math.floor(lo(n)/8),a=i-s%i,c=Math.floor(s/i),l=[],h=ja(r);for(let f=0,p=0;f<i;f++){let m=e.slice(p,p+c-r+(f<a?0:1));p+=m.length;let b=Fa(m,h);f<a&&m.push(0),l.push(m.concat(b))}let u=[];for(let f=0;f<l[0].length;f++)l.forEach((p,m)=>{(f!==c-r||m>=a)&&u.push(p[f])});return u}drawCodewords(e){if(e.length!==Math.floor(lo(this.version)/8))throw new RangeError("Invalid argument");let n=0;for(let o=this.size-1;o>=1;o-=2){o===6&&(o=5);for(let i=0;i<this.size;i++)for(let r=0;r<2;r++){let s=o-r,c=(o+1&2)===0?this.size-1-i:i;!this.types[c][s]&&n<e.length*8&&(this.modules[c][s]=me(e[n>>>3],7-(n&7)),n++)}}}applyMask(e){if(e<0||e>7)throw new RangeError("Mask value out of range");for(let n=0;n<this.size;n++)for(let o=0;o<this.size;o++){let i;switch(e){case 0:i=(o+n)%2===0;break;case 1:i=n%2===0;break;case 2:i=o%3===0;break;case 3:i=(o+n)%3===0;break;case 4:i=(Math.floor(o/3)+Math.floor(n/2))%2===0;break;case 5:i=o*n%2+o*n%3===0;break;case 6:i=(o*n%2+o*n%3)%2===0;break;case 7:i=((o+n)%2+o*n%3)%2===0;break;default:throw new Error("Unreachable")}!this.types[n][o]&&i&&(this.modules[n][o]=!this.modules[n][o])}}getPenaltyScore(){let e=0;for(let r=0;r<this.size;r++){let s=!1,a=0,c=[0,0,0,0,0,0,0];for(let l=0;l<this.size;l++)this.modules[r][l]===s?(a++,a===5?e+=Ji:a>5&&e++):(this.finderPenaltyAddHistory(a,c),s||(e+=this.finderPenaltyCountPatterns(c)*Ft),s=this.modules[r][l],a=1);e+=this.finderPenaltyTerminateAndCount(s,a,c)*Ft}for(let r=0;r<this.size;r++){let s=!1,a=0,c=[0,0,0,0,0,0,0];for(let l=0;l<this.size;l++)this.modules[l][r]===s?(a++,a===5?e+=Ji:a>5&&e++):(this.finderPenaltyAddHistory(a,c),s||(e+=this.finderPenaltyCountPatterns(c)*Ft),s=this.modules[l][r],a=1);e+=this.finderPenaltyTerminateAndCount(s,a,c)*Ft}for(let r=0;r<this.size-1;r++)for(let s=0;s<this.size-1;s++){let a=this.modules[r][s];a===this.modules[r][s+1]&&a===this.modules[r+1][s]&&a===this.modules[r+1][s+1]&&(e+=Oa)}let n=0;for(let r of this.modules)n=r.reduce((s,a)=>s+(a?1:0),n);let o=this.size*this.size,i=Math.ceil(Math.abs(n*20-o*10)/o)-1;return e+=i*Ha,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,n=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,o=[6];for(let i=this.size-7;o.length<e;i-=n)o.splice(1,0,i);return o}}finderPenaltyCountPatterns(e){let n=e[1],o=n>0&&e[2]===n&&e[3]===n*3&&e[4]===n&&e[5]===n;return(o&&e[0]>=n*4&&e[6]>=n?1:0)+(o&&e[6]>=n*4&&e[0]>=n?1:0)}finderPenaltyTerminateAndCount(e,n,o){return e&&(this.finderPenaltyAddHistory(n,o),n=0),n+=this.size,this.finderPenaltyAddHistory(n,o),this.finderPenaltyCountPatterns(o)}finderPenaltyAddHistory(e,n){n[0]===0&&(e+=this.size),n.pop(),n.unshift(e)}};function ge(t,e,n){if(e<0||e>31||t>>>e)throw new RangeError("Value out of range");for(let o=e-1;o>=0;o--)n.push(t>>>o&1)}function me(t,e){return(t>>>e&1)!==0}var ut=class{constructor(e,n,o){if(this.mode=e,this.numChars=n,this.bitData=o,n<0)throw new RangeError("Invalid argument");this.bitData=o.slice()}getData(){return this.bitData.slice()}},za=[1,10,12,14],Ua=[2,9,11,13],Za=[4,8,16,16];function ir(t,e){return t[Math.floor((e+7)/17)+1]}function rr(t){let e=[];for(let n of t)ge(n,8,e);return new ut(Za,t.length,e)}function Da(t){if(!sr(t))throw new RangeError("String contains non-numeric characters");let e=[];for(let n=0;n<t.length;){let o=Math.min(t.length-n,3);ge(Number.parseInt(t.substring(n,n+o),10),o*3+1,e),n+=o}return new ut(za,t.length,e)}function $a(t){if(!ar(t))throw new RangeError("String contains unencodable characters in alphanumeric mode");let e=[],n;for(n=0;n+2<=t.length;n+=2){let o=ao.indexOf(t.charAt(n))*45;o+=ao.indexOf(t.charAt(n+1)),ge(o,11,e)}return n<t.length&&ge(ao.indexOf(t.charAt(n)),6,e),new ut(Ua,t.length,e)}function qa(t){return t===""?[]:sr(t)?[Da(t)]:ar(t)?[$a(t)]:[rr(Wa(t))]}function sr(t){return _a.test(t)}function ar(t){return Ia.test(t)}function Va(t,e){let n=0;for(let o of t){let i=ir(o.mode,e);if(o.numChars>=1<<i)return Number.POSITIVE_INFINITY;n+=4+i+o.bitData.length}return n}function Wa(t){t=encodeURI(t);let e=[];for(let n=0;n<t.length;n++)t.charAt(n)!=="%"?e.push(t.charCodeAt(n)):(e.push(Number.parseInt(t.substring(n+1,n+3),16)),n+=2);return e}function lo(t){if(t<uo||t>fo)throw new RangeError("Version number out of range");let e=(16*t+128)*t+64;if(t>=2){let n=Math.floor(t/7)+2;e-=(25*n-10)*n-55,t>=7&&(e-=36)}return e}function Kt(t,e){return Math.floor(lo(t)/8)-nr[e[0]][t]*or[e[0]][t]}function ja(t){if(t<1||t>255)throw new RangeError("Degree out of range");let e=[];for(let o=0;o<t-1;o++)e.push(0);e.push(1);let n=1;for(let o=0;o<t;o++){for(let i=0;i<e.length;i++)e[i]=ho(e[i],n),i+1<e.length&&(e[i]^=e[i+1]);n=ho(n,2)}return e}function Fa(t,e){let n=e.map(o=>0);for(let o of t){let i=o^n.shift();n.push(0),e.forEach((r,s)=>n[s]^=ho(r,i))}return n}function ho(t,e){if(t>>>8||e>>>8)throw new RangeError("Byte out of range");let n=0;for(let o=7;o>=0;o--)n=n<<1^(n>>>7)*285,n^=(e>>>o&1)*t;return n}function Ka(t,e,n=1,o=40,i=-1,r=!0){if(!(uo<=n&&n<=o&&o<=fo)||i<-1||i>7)throw new RangeError("Invalid value");let s,a;for(s=n;;s++){let u=Kt(s,e)*8,f=Va(t,s);if(f<=u){a=f;break}if(s>=o)throw new RangeError("Data too long")}for(let u of[Qi,er,tr])r&&a<=Kt(s,u)*8&&(e=u);let c=[];for(let u of t){ge(u.mode[0],4,c),ge(u.numChars,ir(u.mode,s),c);for(let f of u.getData())c.push(f)}let l=Kt(s,e)*8;ge(0,Math.min(4,l-c.length),c),ge(0,(8-c.length%8)%8,c);for(let u=236;c.length<l;u^=253)ge(u,8,c);let h=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((u,f)=>h[f>>>3]|=u<<7-(f&7)),new co(s,e,h,i)}function cr(t,e){let{ecc:n="L",boostEcc:o=!1,minVersion:i=1,maxVersion:r=40,maskPattern:s=-1,border:a=1}=e||{},c=typeof t=="string"?qa(t):Array.isArray(t)?[rr(t)]:void 0;if(!c)throw new Error(`uqr only supports encoding string and binary data, but got: ${typeof t}`);let l=Ka(c,Ma[n],i,r,s,o),h=Ga({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},a);return e?.invert&&(h.data=h.data.map(u=>u.map(f=>!f))),e?.onEncoded?.(h),h}function Ga(t,e=1){if(!e)return t;let{size:n}=t,o=n+e*2;t.size=o,t.data.forEach(r=>{for(let s=0;s<e;s++)r.unshift(!1),r.push(!1)});for(let r=0;r<e;r++)t.data.unshift(Array.from({length:o},s=>!1)),t.data.push(Array.from({length:o},s=>!1));let i=Ce.Border;t.types.forEach(r=>{for(let s=0;s<e;s++)r.unshift(i),r.push(i)});for(let r=0;r<e;r++)t.types.unshift(Array.from({length:o},s=>i)),t.types.push(Array.from({length:o},s=>i));return t}function Gt(t){let{data:e,size:n}=cr(t,{border:2}),o=e.flatMap((a,c)=>a.map((l,h)=>l?`M${h} ${c}h1v1h-1z`:"")).join(""),i="http://www.w3.org/2000/svg",r=document.createElementNS(i,"svg");r.setAttribute("viewBox",`0 0 ${n} ${n}`),r.setAttribute("shape-rendering","crispEdges");let s=document.createElementNS(i,"path");return s.setAttribute("d",o),r.append(s),r}var lr="anyzap.wallet",Yt=class{#e=d("span",{class:"number"});#o=d("div",{class:"payee"});#t=d("div",{},this.#o,d("div",{class:"amount"},this.#e,d("small",{}," sats")));#n=d("div",{class:"qr",onclick:()=>this.#h()});#s=d("button",{type:"button",class:"secondary-button",onclick:()=>this.#h()});#i=d("button",{type:"button",class:"zap-button",onclick:()=>this.#b()});#c=d("option",{value:kn});#r=d("select",{name:"wallet"},this.#c);#a=d("a");#d=d("p",{class:"status",role:"status"});#l;#p;#f;#m;element=d("div",{class:"invoice-view"},this.#t,this.#n,this.#d,this.#i,d("div",{class:"pay-row"},this.#r,this.#a),this.#s);constructor(e,n,o){this.#l=e,this.#p=n,this.#f=o,this.#n.setAttribute("aria-hidden","true"),this.#i.textContent=e.browserWallet,this.#a.textContent=e.openWallet,this.#r.append(...Tn.map(([r,s])=>d("option",{value:s},r))),this.#r.setAttribute("aria-label",e.wallet);let i=Ya(lr);Tn.some(([,r])=>r===i)&&(this.#r.value=i),this.#r.addEventListener("change",()=>this.#u()),this.#a.addEventListener("click",()=>Xa(lr,this.#r.value)),this.#a.addEventListener("pointerenter",()=>this.#u()),this.#a.addEventListener("focus",()=>{this.#u(),this.#a.hidden&&this.#i.focus()})}show(e){this.#m=e;let n=e.msats/1e3;this.#e.textContent=V(n),this.#t.className=["card due",...Me(n,this.#p)].join(" "),this.#o.textContent=this.#l.payTo(e.payee),this.#n.replaceChildren(Gt(`lightning:${e.bolt11}`.toUpperCase())),this.#s.textContent=this.#l.copy,this.#d.textContent=this.#l.waiting,this.#u()}clear(){this.#m=void 0}#u(){let e=!!window.webln;this.#i.hidden=!e,this.#c.textContent=e?this.#l.otherWallet:this.#l.defaultWallet,this.#a.hidden=e&&this.#r.value===kn,this.#a.className=e?"secondary-button":"zap-button",this.#a.href=this.#r.value+(this.#m?.bolt11??"")}async#h(){if(this.#m){try{await navigator.clipboard.writeText(this.#m.bolt11),this.#s.textContent=this.#l.copied}catch{this.#s.textContent=this.#l.copyFailed}setTimeout(()=>this.#s.textContent=this.#l.copy,2e3)}}async#b(){let{webln:e}=window,n=this.#m;if(!(!e||!n)){this.#i.disabled=!0,this.#d.textContent=this.#l.waiting;try{if(await e.enable(),n!==this.#m)return;await e.sendPayment(n.bolt11),n===this.#m&&this.#f()}catch{n===this.#m&&(this.#d.textContent=this.#l.browserWalletFailed)}finally{this.#i.disabled=!1}}}};function Ya(t){try{return localStorage.getItem(t)}catch{return null}}function Xa(t,e){try{localStorage.setItem(t,e)}catch{}}var Ja=/^(?:([\w.+-]+)@)?([\w_-]+(\.[\w_-]+)+)$/;var dr;try{dr=fetch}catch{}async function hr(t){let e=t.match(Ja);if(!e)return null;let[,n="_",o]=e;try{let i=`https://${o}/.well-known/nostr.json?name=${n}`,r=await dr(i,{redirect:"manual"});if(r.status!==200)throw Error("Wrong response code");let s=await r.json(),a=s.names[n];return a?{pubkey:a,relays:s.relays?.[a]}:null}catch{return null}}var ft='data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path fill="%23b9bcc2" d="M0 0h48v48H0z"/><circle cx="24" cy="19" r="8" fill="%23fff"/><path d="M8 48c0-13 8-19 16-19s16 6 16 19z" fill="%23fff"/></svg>%0A';function le(t){let e=d("img",{class:"avatar",src:ft,alt:"",width:t,height:t,loading:"lazy",referrerPolicy:"no-referrer"});return e.addEventListener("error",()=>{e.src!==ft&&(e.src=ft)}),e}function de(t,e){t.src=wt(e)??ft}var Fe=class{receipt;element;#e;#o;constructor(e,n){this.receipt=e,this.#e=n;let{sender:o,comment:i,msats:r,createdAt:s}=e,{text:a,language:c}=n,l=le(44),h=o?ec(ur(o),l):l,u=d(o?"a":"span",{class:"sender-name"}),f=d("span",{class:"sender-id"});o?(h.tabIndex=-1,h.setAttribute("aria-hidden","true"),Object.assign(u,{href:ur(o),target:"_blank",rel:"noopener noreferrer"}),this.#n(o,l,u,f)):u.textContent=a.anonymousSender;let p=new Date(s*1e3),m=d("time",{dateTime:p.toISOString(),title:p.toLocaleString()},To(s,c));this.#o=d("span",{class:"unverified",title:a.unverifiedHint,hidden:!0},a.unverified),this.element=d("li",{class:"card"},d("div",{class:"card-top"},d("div",{class:"from"},h,d("div",{class:"sender"},u,d("div",{class:"sender-details"},m,this.#o,f))),d("div",{class:"amount"},d("span",{class:"number"},V(Math.floor(r/1e3))),d("small",{}," sats"))),i?d("p",{class:"comment"},i):void 0,this.#t())}setVerified(e){this.#o.hidden=e!==!1,this.element.className=["card",...e?Me(this.receipt.msats/1e3,this.#e.amountColors):[],...e===!1?["is-unverified"]:[]].join(" ")}#t(){let{references:e,text:n}=this.#e,o=this.receipt.zappedAddress??this.receipt.zappedEventId;if(!e||!o)return;let i=d("span",{},n.openPost),r=d("a",{class:"reference",target:"_blank",rel:"noopener noreferrer"},Xi(),i),s=({text:c,url:l})=>{r.href=l,i.textContent=c},a=Vi(o);return a&&(r.href=a),e.watch(o,s),r}#n(e,n,o,i){let{profiles:r,relays:s,signal:a,text:c,checkNames:l}=this.#e;o.classList.add("skeleton"),o.textContent="...";let h=p=>{o.classList.remove("skeleton"),o.textContent=p??c.nameless,o.title=p??"",p||(i.textContent=Le(D(e)))},u,f=r.watch(e,p=>{i.textContent="",h(p.name),de(n,p.picture);let{nip05:m}=p;u=m,l&&tc(m,e).then(b=>{b&&m===u&&(i.textContent=b)})});a.addEventListener("abort",f),r.load(e,s).then(()=>{r.get(e)||h(void 0)})}},ur=t=>`https://njump.me/${Wo({pubkey:t})}`;function ec(t,e){return d("a",{href:t,target:"_blank",rel:"noopener noreferrer"},e)}async function tc(t,e){return t&&(await hr(t).catch(()=>null))?.pubkey===e?t.replace(/^_@/,"@"):void 0}var nc="http://www.w3.org/2000/svg";function Ke(t,e,...n){let o=document.createElementNS(nc,t);for(let[i,r]of Object.entries(e))o.setAttribute(i,r);return o.append(...n),o}var fr=t=>Ke("circle",{cx:t,cy:"32",r:"2.5"});function Xt(){return Ke("svg",{class:"waiting-bolt",viewBox:"11 8 45 54","aria-hidden":"true"},Ke("path",{class:"body",d:"M35 14 17 36h14l-3 20 22-26H35z"}),Ke("g",{class:"face"},Ke("g",{class:"eyes"},fr("28"),fr("39")),Ke("path",{class:"mouth",d:"M31.5 36.5q2 2 4 0"})))}function Jt({empty:[t,e]}){return[d("div",{},t),d("div",{class:"invitation"},e)]}var Qt=class{#e;#o=[];#t=d("li",{class:"list-end"});#n;#s;#i="";#c=!1;#r=!1;element=d("ul",{class:"cards dialog-list",tabIndex:0},this.#t);constructor(e){this.#e=e,this.element.setAttribute("aria-label",e.text.received),this.element.setAttribute("role","list"),this.#n=new IntersectionObserver(n=>{n.some(o=>o.isIntersecting)&&this.#d()},{root:this.element,rootMargin:"400px"}),e.signal.addEventListener("abort",()=>this.#n.disconnect())}start(){this.#d()}resume(){this.#c?this.#r=!0:this.#d()}add(e){let n=new Fe(e,this.#e),o=this.#o.findIndex(({receipt:i})=>i.createdAt<e.createdAt);o===-1&&(o=this.#o.length),this.element.insertBefore(n.element,this.#o[o]?.element??this.#t),this.#o.splice(o,0,n),this.#a(n),this.#t.classList.contains("empty")&&this.#l("nothing")}setPayee(e){this.#s=e,this.#o.forEach(n=>this.#a(n))}#a(e){let n=this.#s;e.setVerified(n===void 0?void 0:n!==null&&Zt(e.receipt,n))}highlight(e){let n=this.#o.find(({receipt:{id:o}})=>o===e.id);n&&(n.element.classList.add("just-arrived"),n.element.scrollIntoView({block:"nearest"}))}async#d(){if(this.#c)return;this.#c=!0,this.#r=!1,this.#n.unobserve(this.#t),this.#l("loading");let e=await this.#e.feed.loadMore().catch(n=>(this.#i=fe(n,this.#e.text),"failed"));if(this.#c=!1,!this.#e.signal.aborted){if(this.#r)return this.#d();e==="more"?this.#n.observe(this.#t):e==="unreachable"?this.#l("unreachable"):e==="failed"?this.#l("failed"):this.#l(this.#o.length===0?"empty":"nothing")}}#l(e){let{text:n}=this.#e;this.#t.className=`list-end ${e}`,this.#t.hidden=e==="nothing",this.element.classList.toggle("is-empty",e==="empty");let o={loading:[d("div",{class:"loading-spinner",role:"img",label:n.loading})],nothing:[],failed:[d("div",{role:"alert"},this.#i)],empty:[Xt(),...Jt(n)],unreachable:[d("div",{role:"alert"},n.unreachable),d("button",{type:"button",class:"secondary-button",onclick:()=>{this.#d()}},n.retry)]};this.#t.replaceChildren(...o[e])}};var en=class{#e;#o=d("span",{});input=d("input",{type:"text",name:"amount",inputMode:"numeric",autocomplete:"off",maxLength:14});element;constructor(e,n){this.#e=n;let{input:o}=this;o.setAttribute("aria-label",e),this.#o.setAttribute("aria-hidden","true"),this.element=d("label",{class:"sats"},d("span",{class:"typed"},this.#o,o),d("small",{},"sats")),o.addEventListener("input",i=>{i.isComposing||this.#t(),this.#n(),n()}),o.addEventListener("compositionend",()=>{this.#t(),this.#n(),n()})}get sats(){return So(this.input.value)}set sats(e){this.input.value=V(e),this.#n(),this.#e()}#t(){let{input:e}=this,{sats:n}=this;if(Number.isNaN(n))return;let o=(e.value.slice(e.selectionEnd??e.value.length).normalize("NFKC").match(/\d/g)??[]).length,i=V(n);if(i===e.value)return;let r=i.length;for(let s=o;s>0&&r>0;r--)/\d/.test(i[r-1])&&s--;e.value=i,e.setSelectionRange(r,r)}#n(){this.#o.textContent=this.input.value,this.element.classList.toggle("is-long",this.input.value.length>7)}};var oc=8;function ic(t){let e=j.findIndex(i=>t<i);if(e===0)return 0;if(e===-1)return j.length-1;let[n,o]=[j[e-1],j[e]];return e-1+Math.log(t/n)/Math.log(o/n)}var rc=t=>t>=1e3?`${t/1e3}k`:String(t),tn=class{#e;#o;#t;#n=d("span",{class:"knob"});element;constructor(e,n,o){this.#e=o,this.#o=n,this.#t=j.map(i=>{let r=d("input",{type:"radio",name:"scale",value:String(i),label:`${V(i)} sats`});return r.addEventListener("change",()=>o(i)),r}),this.element=d("fieldset",{class:"scale"},d("legend",{class:"said"},e),...this.#t.map((i,r)=>d("label",{class:`stop ${this.#s(j[r])}`},i,d("span",{},rc(j[r])))),this.#n),this.#i()}show(e){this.#t.forEach((n,o)=>n.checked=j[o]===e),this.#n.hidden=!(e>0),!this.#n.hidden&&(this.#n.className=`knob ${this.#s(e)}`,this.#n.style.setProperty("--at",String(ic(e))))}#s(e){return this.#o&&st.find(([n])=>e>=n)?.[1]||""}#i(){let{element:e}=this,n,o=!1;e.addEventListener("pointerdown",i=>{n=i.isPrimary&&i.button===0?i.clientX:void 0,o=!1}),e.addEventListener("pointermove",i=>{if(n===void 0||!i.isPrimary)return;if(i.buttons===0)return void(n=void 0);if(!o&&Math.abs(i.clientX-n)<oc)return;o=!0,e.setPointerCapture(i.pointerId);let{left:r,width:s}=e.getBoundingClientRect(),a=Math.floor((i.clientX-r)/s*j.length),c=j[Math.min(Math.max(a,0),j.length-1)];this.#t[j.indexOf(c)].checked||this.#e(c)});for(let i of["pointerup","pointercancel"])e.addEventListener(i,()=>{n=void 0,setTimeout(()=>o=!1)});e.addEventListener("click",i=>{o&&i.detail>0&&i.preventDefault()},{capture:!0})}};var sc=3e4,po,nn=class{#e;#o=le(36);#t=d("b",{class:"sender-name",tabIndex:-1});#n=d("span",{class:"sender-hint"});#s=d("button",{type:"button",class:"show-me",onclick:()=>{this.#f()}});element;#i=!0;#c=!1;#r=!1;#a;#d=!1;#l;#p;constructor(e){this.#e=e,this.#s.textContent=e.text.showName,this.element=d("div",{class:"you"},this.#o,d("div",{class:"sender"},this.#t,this.#n),this.#s),e.signal.addEventListener("abort",()=>this.#l?.()),po&&this.show(po),this.#u()}update(e){let n=!!window.nostr?.getPublicKey;e===this.#i&&n===this.#c||(this.#i=e,this.#c=n,this.#u())}show(e){po=e;let{profiles:n,relays:o,signal:i}=this.#e;e===this.#a||i.aborted||(this.#a=e,this.#d=!0,this.#l?.(),this.#l=n.watch(e,()=>this.#u()),n.load(e,o).then(()=>{e===this.#a&&(this.#d=!1,this.#u())}),this.#u())}async#f(){if(this.#r)return;this.#m(!0);let e=async()=>{let o=await window.nostr.getPublicKey();if(!/^[0-9a-f]{64}$/.test(o))throw new Error("no public key");if(this.#a)return;let i=this.#s.getRootNode().activeElement===this.#s;this.show(o),i&&this.#t.focus()},n=new Promise((o,i)=>setTimeout(i,sc));try{await Promise.race([e(),n])}catch{this.#s.textContent=this.#e.text.retry}this.#m(!1)}#m(e){this.#r=e,this.#s.setAttribute("aria-disabled",String(e))}#u(){let{text:e,profiles:n}=this.#e,o=this.#i?void 0:this.#a,i=o?n.get(o):void 0,r=o!==void 0&&!i&&this.#d,s=!this.#i&&!o&&this.#c,a=this.#i?e.anonymousSender:e.you;this.#t.textContent=r?"...":o?i?.name??e.nameless:a,this.#t.title=i?.name??"",this.#t.classList.toggle("skeleton",r),this.#n.textContent=o&&!i?.name?Le(D(o)):s?e.extensionAccount:e.preview,this.#s.hidden=!s,i?.picture!==this.#p&&(this.#p=i?.picture,de(this.#o,i?.picture))}};var on=class{#e;#o;#t=le(40);#n=d("a",{class:"recipient-name skeleton",target:"_blank",rel:"noopener noreferrer"},"...");#s=d("div",{class:"recipient-address"});recipient;#i;#c;#r=d("textarea",{class:"comment",name:"comment",rows:2,maxLength:300});#a;#d;#l=d("input",{type:"checkbox",name:"anonymous"});#p=d("label",{class:"check",hidden:!0},this.#l);#f=d("input",{type:"checkbox",name:"confirm"});#m=d("div",{class:"consent",hidden:!0});#u;#h=d("p",{class:"error",role:"alert"});#b=d("span");#w=d("button",{type:"submit",class:"zap-button wide",disabled:!0},ve(),this.#b);#E=d("p",{hidden:!0});#v=d("p",{hidden:!0});#T=d("p",{role:"status"});#N;#R=!1;#y;#g=!1;#S=!1;#k=!1;element;constructor(e){this.#e=e;let n=this.#o=e.text;this.recipient=d("div",{class:"recipient"},this.#t,d("div",{},d("small",{},n.sendTo),this.#n,this.#s)),this.#c=new en(n.amount,()=>this.#C()),this.#d=new tn(n.pickAmount,e.amountColors,o=>{this.#k=!0,this.#c.sats=o}),this.#r.placeholder=n.comment,this.#r.setAttribute("aria-label",n.comment),this.#i=new nn(e),this.#a=d("div",{class:"card draft"},d("div",{class:"card-top"},this.#i.element,this.#c.element),this.#r),this.#p.append(n.anonymous),this.#l.checked=e.anonymous,this.#l.addEventListener("change",()=>this.#C()),this.#f.addEventListener("change",()=>this.#C()),this.#r.addEventListener("input",()=>this.#B()),this.#u=d("div",{class:"fields"},this.#a,this.#d.element,this.#p,this.#m),this.element=d("form",{class:"send-view",noValidate:!0},e.about,this.#u,this.#h,this.#w,d("div",{class:"fine"},this.#v,this.#E,this.#T)),this.element.addEventListener("input",()=>this.#k=!0),this.element.addEventListener("submit",o=>{o.preventDefault(),this.#L()}),this.#c.sats=Sn,this.refresh()}async#L(){if(this.#w.disabled)return;let e=this.#x();e&&(this.#g=!0,this.#h.textContent="",this.#C(),await this.#e.onSubmit(e),this.#g=!1,this.#C(),this.#h.textContent&&this.#w.focus())}refresh(){let e=!!window.nostr;e===this.#S||this.#g||(this.#S=e,e&&this.#k&&(this.#l.checked=!0),this.#p.hidden=!e,this.#C())}showSender(e){this.#i.show(e)}reset(){this.#c.sats=Sn,this.#r.value="",this.#r.style.height="",this.#k=!1}setProfile(e,n){this.#n.href=`https://njump.me/${n}`,this.#n.classList.remove("skeleton"),this.#n.textContent=e.name??this.#o.nameless,this.#n.title=e.name??"",de(this.#t,e.picture)}setProvider(e){this.#y=e,this.#s.textContent=e?.label??"",e&&(this.#h.textContent=""),this.#C()}showSplit(e){this.#v.textContent=this.#o.split(e),this.#v.hidden=!1}awaitCheck(){this.#R=!0,this.#C()}setDoubt(e){let{doubts:n,confirmContact:o}=this.#o;this.#R=!1,e!==this.#N&&(this.#f.checked=!1),this.#N=e;let i=e==="chosen";if(this.#E.hidden=!i,this.#E.textContent=i?n.chosen:"",this.#m.hidden=!e||i,e&&!i){let r=d("label",{class:"check"},this.#f,o);this.#m.replaceChildren(d("p",{},n[e]),r)}this.#C()}focus(){return window.matchMedia("(hover: hover) and (pointer: fine)").matches?(this.#c.input.select(),this.#c.input.focus(),!0):!1}showError(e){this.#n.classList.remove("skeleton"),this.#n.textContent==="..."&&(this.#n.textContent=""),this.#h.textContent=e}clearError(){this.#h.textContent=""}#x(){let{sats:e}=this.#c,{minMsats:n,maxMsats:o}=this.#y??{minMsats:1e3,maxMsats:1/0};if(!Number.isInteger(e)||!Number.isSafeInteger(e*1e3)||e<1){this.showError(this.#o.wholeSats);return}if(e*1e3<n||e*1e3>o){let i=V(Math.ceil(n/1e3)),r=V(Math.floor(o/1e3));this.showError(this.#o.range(i,r));return}return{msats:e*1e3,comment:this.#r.value.trim(),anonymous:this.#A}}get#A(){return!this.#S||this.#l.checked}#B(){this.#r.clientWidth!==0&&(this.#r.style.height="auto",this.#r.style.height=`${this.#r.scrollHeight}px`)}#C(){let{sats:e}=this.#c;this.#d.show(e),this.#a.className=["card draft",...Me(e,this.#e.amountColors)].join(" "),this.#B();let n=!this.#m.hidden&&!this.#f.checked;this.#w.disabled=this.#g||!this.#y||this.#R||n,this.#w.classList.toggle("busy",this.#g),this.#u.inert=this.#g;let{gettingInvoice:o,checkingRecipient:i,zapAmount:r,zap:s,publicNamed:a,publicAnonymous:c,noExtension:l}=this.#o;this.#i.update(this.#A);let h=this.#A?c:a,u=this.#S?h:`${l} ${h}`;this.#T.textContent!==u&&(this.#T.textContent=u);let f=e>0?r(V(e)):s,p=this.#R&&this.#y!==void 0;this.#b.textContent=this.#g?o:p?i:f}};var rn={isShownByPage:!1},Ge=class{#e=new AbortController;#o=d("div");#t;#n=d("button",{type:"button",class:"back-button"},Gi());#s=d("button",{type:"button",class:"zap-button wide"},ve());#i=d("h2",{id:"title"});#c=d("p",{class:"notice",role:"status"});#r;#a;#d;#l;#p;#f;#m;#u;#h;#b;#w;#E;#v;#T=0;constructor(e,{place:n=document.body,onReceipt:o}={}){let{client:i,profiles:r}=oe(),{signal:s}=this.#e,a=Ue(e.lang),c=this.#d=X(a),l=e.to?J(e.to):void 0,h=ce(e.target),u=Ve(e.target,l),f=z(e.relays??[]);this.#l=f.length>0?f:G,this.#p=Promise.resolve(this.#l);let p=e.amountColors??!0;this.#f=new Ze(i,u,this.#l,y=>{this.#L(y),o?.(y)});let m=h.type==="profile"?new xe(i,this.#l,s):void 0;this.#u=new Qt({feed:this.#f,profiles:r,relays:this.#l,references:m,checkNames:!0,amountColors:p,text:c,language:a,signal:s}),this.#h=new on({text:c,anonymous:e.anonymous??!1,amountColors:p,profiles:r,relays:this.#l,signal:s,about:this.#N(e.heading,h,l!==void 0),onSubmit:y=>this.#k(y)}),l&&this.#h.awaitCheck(),this.#b=new Yt(c,p,()=>{this.#y("list"),this.#h.reset(),this.#g(c.sent),this.#x()}),this.#m=new we({client:i,profiles:r,target:u,pubkey:l,relays:this.#l,force:!0,signal:s,listener:{onProfile:(y,B)=>this.#h.setProfile(y,D(B)),onProvider:(y,B)=>{this.#h.setProvider(y),this.#u.setPayee(y&&{pubkey:B,signer:y.nostrPubkey})},onRelayList:(y,B)=>{if(f.length>0)return;let A=Vt(y);this.#p=Bi(i,B,A,s),this.#f.addRelays(A)&&this.#u.resume(),m?.addRelays(Re(y))},onSplit:y=>this.#h.showSplit(y),onDoubt:y=>this.#h.setDoubt(y==="chosen"&&rn.isShownByPage?void 0:y),onError:y=>{this.#h.showError(fe(y,c)),this.#h.setProvider(void 0),this.#u.setPayee(null)}}}),this.#r={list:d("div",{class:"view"},this.#u.element,d("div",{class:"footer"},this.#s)),send:d("div",{class:"view"},this.#h.element),invoice:d("div",{class:"view"},this.#b.element)};for(let y of Object.values(this.#r))y.tabIndex=-1;let b=c.titleTo(h.label);this.#a={list:{title:e.heading?.trim()||c.received,below:d("p",{class:"zapped"},pr(h))},send:{title:b,isHidden:!0,below:this.#h.recipient},invoice:{title:c.payment,below:d("p",{class:"zapped"},b)}},this.#t=this.#R(e.theme??je(n),a),Pe(this.#t,e.color),this.#y(e.view??"list"),this.#E=setInterval(()=>this.#h.refresh(),300),document.body.append(this.#o),this.#t.showModal(),this.#x(),this.#u.start(),this.#f.listen()}close(){this.#t.close()}#N(e,n,o){let i=e?.trim(),r=n.type==="profile"&&!o;if(!(!i&&r))return d("div",{class:"about"},i?d("strong",{},i):void 0,r?void 0:d("p",{class:"zapped"},pr(n,this.#d.titleTo(n.label))))}#R(e,n){let o=d("button",{type:"button",class:"close-button",label:this.#d.close},Ki());this.#n.setAttribute("aria-label",this.#d.back),this.#s.append(this.#d.zap);let i=d("dialog",{class:`look dialog ${e}`,lang:n},d("header",{},this.#n,d("div",{class:"heading"},this.#i,...Object.values(this.#a).map(({below:l})=>l)),o),this.#c,...Object.values(this.#r));i.setAttribute("aria-labelledby","title"),this.#o.attachShadow({mode:"open"}).append(d("style",{},We+Wt+Wi),i);let{signal:r}=this.#e;o.addEventListener("click",()=>this.close()),this.#n.addEventListener("click",()=>{this.#T++,this.#y(this.#r.invoice.hidden?"list":"send"),this.#x()}),this.#s.addEventListener("click",()=>{this.#m.retry()&&this.#h.clearError(),this.#y("send"),this.#x()});let s=performance.now(),a=!1;i.addEventListener("pointerdown",l=>{a=l.target===i&&performance.now()-s>500}),i.addEventListener("click",l=>{l.target===i&&a&&this.close()}),i.addEventListener("close",()=>this.#A()),window.addEventListener("popstate",()=>this.close(),{signal:r});let c=0;return document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?c=Date.now():this.#f.listen({reconnect:Date.now()-c>3e3})},{signal:r}),i}#y(e){for(let[i,r]of Object.entries(this.#r))r.hidden=i!==e;for(let[i,{below:r}]of Object.entries(this.#a))r.hidden=i!==e;let{title:n,isHidden:o}=this.#a[e];this.#i.textContent=n,this.#i.className=`dialog-title${o?" said":""}`,this.#t.classList.toggle("is-list",e==="list"),this.#n.hidden=e==="list",e!=="list"&&this.#g(""),e!=="invoice"&&this.#b.clear()}#g(e){this.#c.textContent=e}#S(e){this.#w=e,clearInterval(this.#v),this.#f.expectFrom(e?.recipient),e&&(this.#v=setInterval(()=>this.#f.listen(),1e4))}async#k({msats:e,comment:n,anonymous:o}){let i=++this.#T,r=()=>i!==this.#T||this.#e.signal.aborted;try{let{target:s,pubkey:a,provider:c}=await this.#m.settled(),l=await this.#p;if(r())return;let h=Li({target:s,recipient:a,kind:this.#m.event?.kind??s.kind,msats:e,comment:n,relays:l,lnurl:c.lnurl}),u=o?Ci(h):await Ni(h);if(o||this.#h.showSender(u.pubkey),r())return;let f=await Ai(c,u,e);if(r())return;this.#S({bolt11:f.toLowerCase(),providerKey:c.nostrPubkey,recipient:a}),this.#y("invoice"),this.#b.show({bolt11:f,msats:e,payee:c.label}),this.#x()}catch(s){r()||this.#h.showError(fe(s,this.#d))}}#L(e){this.#u.add(e);let n=this.#w;!n||e.invoice!==n.bolt11||e.signer!==n.providerKey||(this.#S(void 0),this.#y("list"),this.#h.reset(),this.#g(this.#d.arrived),this.#u.highlight(e),this.#x())}#x(){!this.#r.send.hidden&&this.#h.focus()||(this.#r.list.hidden?Object.values(this.#r).find(e=>!e.hidden)?.focus():this.#u.element.focus())}#A(){clearInterval(this.#v),clearInterval(this.#E),this.#b.clear(),this.#e.abort(),this.#f.close(),this.#o.remove()}};function pr({label:t,link:e},n=t){return d("a",{href:e,target:"_blank",rel:"noopener noreferrer",title:t},n)}var sn=`/* The widget in somebody else's page. It takes that page's font and text color. */

:host {
  display: block;
}

:host([hidden]) {
  display: none !important;
}

.look {
  font-size: 15px;
  font-style: normal;
  font-weight: 400;
  line-height: 1.4;
  letter-spacing: normal;
  text-align: start;
  text-indent: 0;
  text-shadow: none;
  text-transform: none;
  white-space: normal;
  word-break: normal;

  /* The page named its look itself, so its text color may not fit. */
  &.is-named {
    color: #0f0f0f;

    &.dark {
      color: #f1f1f2;
    }
  }
}

.theme-sensor {
  position: absolute;
  transition: color 1ms;
}

/* The list */

.list-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
  margin-bottom: 12px;
  overflow-wrap: anywhere;

  & strong {
    font-size: 18px;
    font-weight: 900;
  }
}

/* As high as two cards, so that the page doesn't move if there is nothing to show after all. */
.waiting,
.message,
.empty {
  height: 110px;
}

.waiting {
  display: grid;
  gap: 6px;

  & span {
    border-radius: 6px;
    background: var(--plain);
    animation: skeleton 1.6s ease-in-out infinite alternate;
  }
}

.message,
.empty {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px 20px;
  height: auto;
  min-height: 110px;
  padding: 12px 16px;
  border-radius: 6px;
  background: var(--plain);
  font-weight: 700;
  text-align: center;
  overflow-wrap: anywhere;
}

.empty {
  & .waiting-bolt {
    /* Somebody may be reading next to it, so it rests after a while. */
    --loops: 3;

    width: 42px;
  }

  & .invitation {
    font-size: 14px;
    font-weight: 400;
    opacity: 0.75;
  }
}

.list-foot {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;

  & > * {
    margin-top: 6px;
  }
}

.more {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  min-height: 44px;
  padding: 8px 20px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 700;

  &:hover {
    background: var(--plain);
  }

  &.quiet {
    font-weight: 400;
    text-decoration: underline;
  }

  &[aria-disabled="true"] {
    opacity: 0.65;
    cursor: progress;
  }
}

/* One row */

.row {
  display: flex;
  align-items: center;
  gap: 8px;

  & .zap-button {
    flex-shrink: 0;
    min-height: 34px;
    padding: 6px 12px 6px 9px;
    border-radius: 5px;
    font-size: 14px;
  }
}

/* What doesn't fit wraps to a second line, which is cut off. So the row never pushes the page down. */
.supporters {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  min-width: 0;
  height: 34px;
  padding: 0;
  border-radius: 5px;
  overflow: hidden;
  text-align: start;
}

.chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 9px 0 5px;
  border-radius: 5px;
  background: var(--top, var(--plain));
  color: var(--on-top, inherit);
  font-size: 14px;
  font-weight: 800;
  white-space: nowrap;

  & .avatar {
    width: 24px;
    height: 24px;
  }
}
`;var Ye=class{#e;#o=new Map;#t=d("ul",{class:"cards",hidden:!0});#n=d("div",{class:"waiting"},d("span"),d("span"));#s=d("p",{hidden:!0});#i=d("span");#c=Yi();#r=d("button",{type:"button",class:"more",hidden:!0,onclick:()=>this.#m()},this.#i,this.#c);#a;#d=d("p",{class:"said",role:"status"});element;#l=5;#p;#f;constructor(e){this.#e=e;let{text:n}=e.card;this.#t.setAttribute("aria-label",n.received),this.#t.setAttribute("role","list"),this.#a=d("button",{type:"button",class:"more quiet",hidden:!0,onclick:()=>e.onOpen()},n.openUnverified),this.element=d("div",{},this.#t,this.#n,d("div",{class:"list-foot"},this.#s,this.#r,this.#a),this.#d)}get limit(){return this.#l}update(e){this.#p=e;let{text:n}=this.#e.card,{verified:o,hasUnverified:i,state:r,failure:s}=e,a=o.slice(0,this.#l);this.#u(a);let c=r==="unreachable"||r==="failed",l=r==="unreachable"?n.unreachable:r==="failed"?s:"";this.#t.hidden=a.length===0,this.#n.hidden=a.length>0,r==="loading"?(this.#n.className="waiting",this.#n.replaceChildren(d("span"),d("span"))):a.length>0?this.#n.replaceChildren():c||i?(this.#n.className="message",this.#n.replaceChildren(c?l:n.noneVerified)):this.#n.className!=="empty"&&(this.#n.className="empty",this.#n.replaceChildren(Xt(),d("div",{},...Jt(n)))),this.#s.hidden=!c||a.length===0,this.#s.textContent=this.#s.hidden?"":l;let h=r==="loading",u=this.#r.matches(":focus"),f=r==="unreachable";if(h||(this.#r.hidden=!(f||r==="more"||o.length>a.length)),this.#r.setAttribute("aria-disabled",String(h)),this.#i.textContent=h?n.loading:f?n.retry:n.more,this.#c.toggleAttribute("hidden",h||f),this.#a.hidden=!i||!this.#r.hidden&&a.length>0,h||this.#f===void 0)return;let p=this.#t.children[this.#f];this.#f=void 0,this.#d.textContent=n.showing(a.length),u&&this.#r.hidden&&(p?.querySelector("a")??this.#a).focus()}#m(){let e=this.#p;if(!e||e.state==="loading")return;this.#f=this.#t.childElementCount;let{verified:n,state:o}=e;if(o==="unreachable")return this.#e.onMore();this.#l=Math.min(this.#l,n.length)+10,n.length>this.#l||o==="end"?this.update(e):this.#e.onMore()}#u(e){let n=e.map(o=>this.#o.get(o.id)??this.#h(o));for(let[o,{element:i}]of n.entries()){let r=this.#t.children[o];r!==i&&this.#t.insertBefore(i,r??null)}for(;this.#t.childElementCount>n.length;)this.#t.lastElementChild.remove()}#h(e){let n=new Fe(e,this.#e.card);return n.setVerified(!0),this.#o.set(e.id,n),n}};var Xe=class{limit=10;element;#e;#o=new Map;constructor(e,n){this.#e=e,this.element=d("button",{type:"button",class:"supporters",hidden:!0,onclick:n})}update({verified:e}){this.element.replaceChildren(...e.slice(0,this.limit).map(n=>this.#t(n)),d("span",{class:"said"},this.#e.text.openList)),this.element.hidden=e.length===0}#t({id:e,sender:n,msats:o}){let i=this.#o.get(e);if(i)return i;let{profiles:r,relays:s,amountColors:a,text:c,signal:l}=this.#e,h=le(24),u=a&&st.find(([m])=>o/1e3>=m)?.[1],f=d("span",{class:`chip ${u||""}`},h,ko(o),d("span",{class:"said"}," sats")),p=m=>{h.alt=m,f.title=m};if(p(n?c.nameless:c.anonymousSender),n){let m=r.watch(n,b=>{p(b.name??c.nameless),de(h,b.picture)});l.addEventListener("abort",m),r.load(n,s)}return this.#o.set(e,f),f}};function mr(){customElements.get(re)||customElements.define(re,class extends HTMLElement{static observedAttributes=Ao;#e;#o=!1;connectedCallback(){this.#t()}open(t){return this.#o&&this.#n(),this.#e?.open(t)}disconnectedCallback(){this.#t()}attributeChangedCallback(){this.#t()}#t(){this.#o||(this.#o=!0,queueMicrotask(()=>{this.#o&&this.#n()}))}#n(){if(this.#o=!1,this.#e?.close(),this.#e=void 0,!!this.isConnected)try{let t=this.shadowRoot??this.attachShadow({mode:"open"});this.#e=new mo(this,t,xt(this))}catch(t){console.error("[anyzap]",t)}}})}var mo=class{#e;#o;#t;#n;#s=new AbortController;#i;#c;#r;#a;#d;#l=[];#p;#f=()=>{};#m=new Promise(e=>this.#f=e);#u="loading";#h="";#b=!1;#w;#E=!1;constructor(e,n,o){this.#e=e,this.#o=o,this.#t=Ue(o.lang);let i=this.#n=X(this.#t),r=z(o.relays??[]);this.#r=r.length>0,this.#c=this.#r?r:G;let s=e.getAttribute("show"),a=s==="row",c=this.#T(a?i.zapShort:i.zap,s==="button"?o.view:"send"),l=()=>{this.open("list")},h=d("div",{lang:this.#t});s==="button"?h.append(c):a?(this.#i=new Xe(this.#N(),l),h.append(d("div",{class:"row"},this.#i.element,c))):(this.#i=new Ye({card:this.#N(),onMore:()=>{this.#S()},onOpen:l}),h.append(d("div",{class:"list-head"},d("strong",{},i.received),c),this.#i.element));let u=()=>h.className=`look ${this.#v}${o.theme?" is-named":""}`;u(),h.append(jt(u)),Pe(h,o.color),n.replaceChildren(d("style",{},We+Wt+sn),h),this.#i&&this.#R()}close(){this.#s.abort()}open(e=this.#o.view){return new Ge({...this.#o,view:e},{place:this.#e,onReceipt:n=>this.#k(n)})}get#v(){return this.#o.theme??je(this.#e)}#T(e,n){let o=d("slot"),i=d("span",{},e),r=ve(),s=()=>{let a=this.#e.textContent?.trim();i.hidden=!!a,r.toggleAttribute("hidden",!!a?.includes("\u26A1"))};return o.addEventListener("slotchange",s),s(),d("button",{type:"button",class:"zap-button",onclick:()=>{this.open(n)}},r,i,o)}#N(){let{client:e,profiles:n}=oe(),{signal:o}=this.#s;return ce(this.#o.target).type==="profile"&&(this.#a=new xe(e,this.#c,o)),{profiles:n,relays:this.#c,references:this.#a,checkNames:!1,amountColors:this.#o.amountColors??!0,text:this.#n,language:this.#t,signal:o}}#R(){let e=new IntersectionObserver(n=>{n.some(o=>o.isIntersecting)&&(e.disconnect(),this.#y())},{rootMargin:"200px"});e.observe(this.#e),this.#s.signal.addEventListener("abort",()=>e.disconnect())}#y(){let{client:e,profiles:n}=oe(),{signal:o}=this.#s,{target:i,to:r}=this.#o,s=r?J(r):void 0,a=Ve(i,s),c=this.#d=new Ze(e,a,this.#c,l=>this.#k(l));o.addEventListener("abort",()=>c.close()),new we({client:e,profiles:n,target:a,pubkey:s,relays:this.#c,force:!1,signal:o,listener:{onProvider:(l,h)=>{l&&this.#g({pubkey:h,signer:l.nostrPubkey})},onRelayList:l=>{this.#r||(this.#a?.addRelays(Re(l)),c.addRelays(Vt(l))&&(this.#u==="loading"?this.#E=!0:this.#S()))},onError:()=>this.#g(null)}}),this.#S()}#g(e){this.#p=e,this.#f(),this.#x()}async#S(){let e=this.#d,{signal:n}=this.#s;if(!e)return;this.#u="loading",this.#x();let o="more";for(let i=0;i<3&&this.#L.length<=this.#i.limit;i++){if(this.#E=!1,o=await e.loadMore().catch(r=>(this.#h=fe(r,this.#n),"failed")),this.#l.length>0&&await this.#m,n.aborted)return;if(!this.#E&&(o!=="more"||!this.#p))break}this.#u=o==="end"&&this.#E?"more":o,this.#b=!0,this.#x()}#k(e){this.#s.signal.aborted||this.#l.some(({id:n})=>n===e.id)||(this.#l.push(e),this.#l.sort((n,o)=>o.createdAt-n.createdAt),this.#x())}get#L(){let e=this.#p;return e?this.#l.filter(n=>Zt(n,e)):[]}#x(){let e=this.#L;if(!this.#b){if(e.length===0||this.#w)return;this.#w=setTimeout(()=>{this.#b=!0,this.#x()},1500),this.#s.signal.addEventListener("abort",()=>clearTimeout(this.#w));return}this.#i?.update({verified:e,hasUnverified:this.#p!==void 0&&e.length<this.#l.length,state:this.#u,failure:this.#h})}};var gr=Symbol.for("anyzap");function bc(t){let e=t.composedPath().find(n=>n instanceof Element&&Ro(n));if(e)try{new Ge(xt(e),{place:e.parentElement??document.body}),t.preventDefault()}catch(n){console.error("[anyzap]",n)}}function yc(){if(typeof document>"u")return;let t=document;t[gr]||(t[gr]=!0,document.addEventListener("click",bc,{capture:!0}),mr())}yc();var wc=/(?:npub|nprofile|note|nevent|naddr)1[02-9ac-hj-np-z]{20,}/i,br=String.raw`(?:[\p{L}\p{N}-]+\.)+[\p{L}\p{N}-]{2,}(?::\d+)?`,xc=new RegExp(`^${br}(?:[/?#]\\S*)?$`,"u"),vc=new RegExp(`^([\\w.+-]+)@(${br})$`,"u");function yr(t){let e=t.trim();if(/(?:nsec|ncryptsec)1/i.test(e))return"secret";let n=/^https?:/i.test(e)?e:xc.test(e)?`https://${e}`:void 0;if(n){let r=an(n);if(!r)return"unknown";let s=e.match(wc)?.[0],a=s&&an(s);if(a)return{...a,other:r};let c=new URL(n),l=c.pathname==="/"&&!c.search?an(`wss://${c.host}`):void 0;return{...r,other:l}}let[,o,i]=e.match(vc)??[];return o&&i?{name:o,domain:i}:an(e)??"unknown"}function an(t){try{let{type:e}=ce(t);return{id:t.replace(/^nostr:/i,""),type:e}}catch{return}}async function wr(t,e,n){let o=new URL(`https://${e}/.well-known/nostr.json`);o.searchParams.set("name",t.toLowerCase());try{let i=await fetch(o,{signal:n,credentials:"omit"}),{names:r}=await i.json(),s=r?.[t.toLowerCase()]??r?.[t];return typeof s=="string"&&/^[0-9a-f]{64}$/i.test(s)?s.toLowerCase():void 0}catch{return}}var Ec=300,Sc=[0,300,1e3,3e3],pt=class{#e;#o;#t;#n=d("span",{class:"need",hidden:!0});#s=d("span");#i=d("button",{type:"button",class:"link-button",hidden:!0});element;#c;#r;constructor(e){this.#e=e;let{text:n,label:o,placeholder:i}=e;this.#o=d("input",{type:"text",placeholder:i,autocomplete:"off",autocapitalize:"off",spellcheck:!1}),this.#t=d("button",{type:"button",hidden:!0,onclick:()=>this.#a()},n.mine),this.element=d("div",{class:"field"},d("label",{},d("span",{class:"field-label"},o,this.#n),this.#o),this.#t,d("p",{class:"status",role:"status"},this.#s," ",this.#i)),this.#o.addEventListener("input",()=>{clearTimeout(this.#c),this.#c=setTimeout(()=>this.#l(),Ec)});for(let r of Sc)setTimeout(()=>this.#t.hidden=!window.nostr?.getPublicKey,r)}setNeed(e){let{needed:n,optional:o}=this.#e.text;this.#n.hidden=e===void 0,this.#n.textContent=e?n:o,this.#n.classList.toggle("is-needed",e===!0),this.#o.setAttribute("aria-required",String(e===!0))}get value(){return this.#o.value}set(e){this.#o.value=e,this.#l()}async#a(){try{this.set(D(await window.nostr.getPublicKey()))}catch{this.#d(this.#e.text.noKey,"bad")}}#d(e,n=""){this.#s.textContent=e,this.#s.className=n,this.#i.hidden=!0}#l(){clearTimeout(this.#c),this.#r?.abort();let{text:e,accountsOnly:n,onRead:o}=this.#e;if(!this.#o.value.trim()){this.#d(""),o(void 0);return}let i=yr(this.#o.value);i==="secret"?(this.#o.value="",this.#d(e.secret,"bad"),o(void 0)):i==="unknown"?(this.#d(n?e.notAccount:e.unknown,"bad"),o(void 0)):"name"in i?this.#p(i.name,i.domain):this.#f(i,i.other)}async#p(e,n){let{text:o,onRead:i}=this.#e,{signal:r}=this.#r=new AbortController;this.#d(o.looking),i(void 0);let s=await wr(e,n,r);r.aborted||(s?this.#f({id:D(s),type:"profile"}):this.#d(o.nameNotFound,"bad"))}#f(e,n){let{text:o,accountsOnly:i,onRead:r}=this.#e;if(i){if(e.type!=="profile"){this.#d(o.notAccount,"bad"),r(void 0);return}this.#d(""),r({...e,id:D(J(e.id))});return}this.#d(o.recognized[e.type],"good"),n&&(this.#i.textContent=o.readAs[n.type],this.#i.onclick=()=>this.#f(n,e),this.#i.hidden=!1),r(e)}};var Je=class{#e;#o;#t=le(44);#n=d("a",{class:"person-name",target:"_blank",rel:"noopener noreferrer"});#s=d("div",{class:"person-id"});#i=d("div",{class:"person-id"});#c=d("div",{class:"person",hidden:!0},this.#t,d("div",{},this.#n,this.#i,this.#s));#r=d("p",{class:"status",role:"status"});element=d("div",{},this.#c,this.#r);#a;constructor(e,n){this.#e=e,this.#o=n}say(e){this.#a?.abort(),this.#c.hidden=!0,this.#d("",e)}check(e,n,o,i={}){this.#a?.abort();let r=this.#a=new AbortController,{signal:s}=r,{client:a,profiles:c}=oe(),l=n?J(n):void 0,h;this.#c.hidden=!0,this.#i.textContent="",this.#d("",this.#e.checking),new we({client:a,profiles:c,target:Ve(e,l),pubkey:l,relays:o.length>0?o:G,force:!0,signal:s,listener:{onProfile:(u,f)=>{let p=D(f);this.#n.textContent=u.name??this.#o.nameless,this.#n.title=u.name??"",this.#n.href=`https://njump.me/${p}`,this.#s.textContent=Le(p),de(this.#t,u.picture),this.#c.hidden=!1,h!==f&&(h=f,i.onFound?.(f))},onProvider:u=>{this.#i.textContent=u?.label??"",u?this.#d("good",this.#e.ready):this.#d("",this.#e.checking)},onDoubt:u=>i.onDoubt?.(u),onError:u=>{let{notReady:f,fixAddress:p}=this.#e,m=u instanceof P&&["noAddress","zapsUnsupported"].includes(u.code);this.#d("bad",[f,fe(u,this.#o),m?p:""].join(" ")),u instanceof P&&["noRelayContact","relayUnreachable"].includes(u.code)&&i.onNobody?.()}}})}#d(e,n){this.#r.className=`status ${e}`,this.#r.textContent=n}};var xr="http://www.w3.org/2000/svg",kc={ja:[[1e4,"\u3081\u3061\u3083\u304F\u3061\u3083\u52A9\u304B\u308A\u307E\u3057\u305F\uFF01"],[1e3,"\u3044\u3064\u3082\u898B\u3066\u307E\u3059\u3001\u5FDC\u63F4\u3057\u3066\u307E\u3059\uFF01"],[21,"\u30CA\u30A4\u30B9\u26A1"]],en:[[1e4,"This helped so much!"],[1e3,"Love your work, keep it up!"],[21,"Nice \u26A1"]]};function vr(t,e,n,o){let i=X(e),r={profiles:oe().profiles,relays:[],checkNames:!1,amountColors:!0,text:i,language:e,signal:new AbortController().signal},s=kc[e].map(([f,p],m)=>({id:String(m),createdAt:Math.floor(Date.now()/1e3)-60*(3+m*50),signer:"",comment:p,msats:f*1e3,invoice:"",recipient:""})),a=t==="row"?i.zapShort:i.zap,c=d("span",{class:"zap-button"},ve(),n||a),l=d("div",{});if(t==="button")l.append(c);else{let f=t==="row"?new Xe(r,()=>{}):new Ye({card:r,onMore(){},onOpen(){}});f.update({verified:s,hasUnverified:!1,state:"end",failure:""});let p=t==="list"?d("div",{class:"list-head"},d("strong",{},i.received),c):void 0;l.append(...p?[p,f.element]:[d("div",{class:"row"},f.element,c)])}let h=d("div",{class:"sample"});h.inert=!0;let u=()=>l.className=`look ${h.isConnected?je(h):"dark"}`;return u(),requestAnimationFrame(u),l.append(jt(u)),Pe(l,o),h.attachShadow({mode:"open"}).append(d("style",{},We+sn),l),h}function Er(t){let e=document.createElementNS(xr,"svg");e.setAttribute("viewBox","0 0 72 48"),e.setAttribute("aria-hidden","true");let n={list:[[8,6,56,10,"#d00000"],[8,19,56,10,"#ffb300"],[8,32,56,10,"#1565c0"]],row:[[3,18,16,12,"#d00000"],[22,18,16,12,"#ffb300"],[43,18,26,12,"#0f0f0f"]],button:[[20,17,32,14,"#0f0f0f"]]};for(let[o,i,r,s,a]of n[t]){let c=document.createElementNS(xr,"rect");for(let[l,h]of Object.entries({x:o,y:i,width:r,height:s,fill:a,rx:2}))c.setAttribute(l,String(h));e.append(c)}return e}var Tc=8,cn=30,Ac="https://cdn.jsdelivr.net/npm/anyzap@1";function mt(t){let{id:e,npub:n,relays:o,color:i,perPage:r,show:s}=t;return{target:r?"page":e,...n&&{to:n},...o.length>0&&{relays:o.join(",")},...s!=="list"&&{show:s},...i&&{color:i}}}function kr(t){return[`<any-zap
${Object.entries(mt(t)).map(([n,o])=>`  ${n}="${Sr(o)}"`).join(`
`)}>${Sr(t.label??"")}</any-zap>`,`<script src="${Ac}" async><\/script>`].join(`
`)}var Sr=t=>t.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function ln(t){let e=t.replace(/(?![\u200c\u200d\ufe0e\ufe0f])[\p{DI}\p{Cs}]/gu,"").replace(/[\s\p{Cc}]+/gu," ").replace(new RegExp("(\\p{M}{3})\\p{M}+","gu"),"$1").trim().slice(0,cn).replace(new RegExp("\\p{Cs}$","u"),"").trim();return/[\p{L}\p{N}\p{P}\p{S}]/u.test(e)?e:void 0}function Tr(t,{id:e,npub:n,relays:o,color:i,label:r}){let s=new URLSearchParams({target:e});n&&s.set("to",n),o.length>0&&s.set("relays",o.join(",")),i&&s.set("color",i.slice(1)),r&&s.set("label",r);let a=new URL(t);return a.hash=s.toString().replaceAll("%3A",":").replaceAll("%2F","/").replaceAll("%2C",","),a.href}function Ar(t){let e=new URLSearchParams(t.replace(/^#/,"")),n=e.get("target")??"",o=e.get("to")??void 0;try{let{type:r}=ce(n);if(o===void 0&&r==="page")return;o!==void 0&&J(o)}catch{return}let i=e.get("color")??"";return{id:n,npub:o,relays:z((e.get("relays")??"").split(","),{publicOnly:!0}).slice(0,Tc),color:/^[0-9a-f]{6}$/i.test(i)?`#${i}`:void 0,label:ln(e.get("label")??"")}}var Rc={otherLanguage:"English",headline:["\u4F55\u306B\u3067\u3082Zap\u3067\u304D\u308B","\u30DC\u30BF\u30F3\u3092\u4F5C\u308B\u3002"],tagline:"ID\u304BURL\u3092\u5165\u308C\u308B\u3068\u3001\u57CB\u3081\u8FBC\u307F\u30B3\u30FC\u30C9\u3068\u30EA\u30F3\u30AF\u304C\u3067\u304D\u307E\u3059\u3002\u30ED\u30B0\u30A4\u30F3\u4E0D\u8981\u3002",source:"GitHub\u3067\u898B\u308B",readme:"\u8A73\u3057\u3044\u4F7F\u3044\u65B9",what:"\u4F55\u306BZap\u3067\u304D\u308B\u3088\u3046\u306B\u3057\u307E\u3059\u304B\uFF1F",whatHint:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3001\u6295\u7A3F\u3001\u8A18\u4E8B\u3001Web\u30DA\u30FC\u30B8\u3001\u30EA\u30EC\u30FC\u306E\u3069\u308C\u3067\u3082\u3001ID\u304BURL\u3092\u305D\u306E\u307E\u307E\u8CBC\u3063\u3066\u304F\u3060\u3055\u3044\u3002",whatLabel:"\u5BFE\u8C61\u306EID\u304BURL",mine:"\u62E1\u5F35\u6A5F\u80FD\u304B\u3089\u81EA\u5206\u306E\u516C\u958B\u9375\u3092\u5165\u308C\u308B",noKey:"\u62E1\u5F35\u6A5F\u80FD\u304B\u3089\u516C\u958B\u9375\u3092\u8AAD\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002",recognized:{profile:"Nostr\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002",event:"Nostr\u306E\u6295\u7A3F\u3067\u3059\u3002",address:"Nostr\u306E\u8A18\u4E8B\u306A\u3069\u3067\u3059\u3002",page:"Web\u30DA\u30FC\u30B8\u3067\u3059\u3002",relay:"Nostr\u306E\u30EA\u30EC\u30FC\u3067\u3059\u3002"},readAs:{profile:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3068\u3057\u3066\u6271\u3046",event:"\u6295\u7A3F\u3068\u3057\u3066\u6271\u3046",address:"\u8A18\u4E8B\u3068\u3057\u3066\u6271\u3046",page:"Web\u30DA\u30FC\u30B8\u3068\u3057\u3066\u6271\u3046",relay:"\u30EA\u30EC\u30FC\u3068\u3057\u3066\u6271\u3046"},looking:"\u540D\u524D\u3092\u8ABF\u3079\u3066\u3044\u307E\u3059...",nameNotFound:"\u3053\u306E\u540D\u524D\u306ENostr\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002npub\u3092\u8CBC\u3063\u3066\u307F\u3066\u304F\u3060\u3055\u3044\u3002",unknown:"\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002npub\u3001note\u3001nevent\u3001naddr\u3001Web\u30DA\u30FC\u30B8\u3084\u30EA\u30EC\u30FC\u306E\u30A2\u30C9\u30EC\u30B9\u3092\u8CBC\u308C\u307E\u3059\u3002",secret:"\u305D\u308C\u306F\u79D8\u5BC6\u9375\u3067\u3059\u3002\u5165\u529B\u6B04\u304B\u3089\u6D88\u3057\u307E\u3057\u305F\u3002\u3069\u3053\u306B\u3082\u9001\u3063\u3066\u3044\u307E\u305B\u3093\u304C\u3001\u79D8\u5BC6\u9375\u306F\u3069\u306E\u30B5\u30A4\u30C8\u306B\u3082\u8CBC\u3089\u306A\u3044\u3067\u304F\u3060\u3055\u3044\u3002\u4F7F\u3046\u306E\u306Fnpub\u3067\u59CB\u307E\u308B\u516C\u958B\u9375\u3067\u3059\u3002",pageScope:"\u3069\u306E\u30DA\u30FC\u30B8\u3078\u306EZap\u306B\u3057\u307E\u3059\u304B\uFF1F",accountScope:"\u4F55\u3078\u306EZap\u306B\u3057\u307E\u3059\u304B\uFF1F",thisPage:"\u4E0A\u306B\u5165\u308C\u305FURL",thisAccount:"\u4E0A\u306B\u5165\u308C\u305F\u30A2\u30AB\u30A6\u30F3\u30C8",eachPage:"\u30B3\u30FC\u30C9\u3092\u8CBC\u3063\u305F\u305D\u308C\u305E\u308C\u306E\u30DA\u30FC\u30B8\uFF08\u30D6\u30ED\u30B0\u5411\u3051\uFF09",eachPageHint:"\u30D6\u30ED\u30B0\u306E\u30C6\u30F3\u30D7\u30EC\u30FC\u30C8\u306B1\u56DE\u8CBC\u308C\u3070\u3001\u8A18\u4E8B\u3054\u3068\u306B\u96C6\u307E\u308A\u307E\u3059\u3002",who:"\u3060\u308C\u304C\u53D7\u3051\u53D6\u308A\u307E\u3059\u304B\uFF1F",whoStart:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3084\u6295\u7A3F\u3078\u306EZap\u306A\u3089\u3001\u7A7A\u306E\u307E\u307E\u3067\u6301\u3061\u4E3B\u306B\u5C4A\u304D\u307E\u3059\u3002Web\u30DA\u30FC\u30B8\u306E\u5834\u5408\u306F\u5FC5\u305A\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoOwner:"\u7A7A\u306E\u307E\u307E\u306A\u3089\u3001\u5BFE\u8C61\u306E\u6301\u3061\u4E3B\u306B\u5C4A\u304D\u307E\u3059\u3002\u5225\u306E\u4EBA\u304C\u53D7\u3051\u53D6\u308B\u3068\u304D\u3060\u3051\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoNeeded:"\u3053\u306E\u30DA\u30FC\u30B8\u3078\u306EZap\u3092\u53D7\u3051\u53D6\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoRelay:"\u7A7A\u306E\u307E\u307E\u306A\u3089\u3001\u30EA\u30EC\u30FC\u304C\u516C\u958B\u3057\u3066\u3044\u308B\u9023\u7D61\u5148\u304C\u5019\u88DC\u306B\u306A\u308A\u307E\u3059\u3002",relayNobody:"\u30EA\u30EC\u30FC\u304B\u3089\u306F\u7BA1\u7406\u8005\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u5206\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002Zap\u3092\u53D7\u3051\u53D6\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoLabel:"\u53D7\u3051\u53D6\u308B\u4EBA\u306E\u516C\u958B\u9375\uFF08npub\uFF09",needed:"\u5FC5\u9808",optional:"\u4EFB\u610F",notAccount:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002npub\u304B\u3001\u540D\u524D@\u30C9\u30E1\u30A4\u30F3\u306E\u5F62\u3067\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",checking:"Zap\u3092\u53D7\u3051\u53D6\u308C\u308B\u304B\u78BA\u8A8D\u3057\u3066\u3044\u307E\u3059...",ready:"Zap\u3092\u53D7\u3051\u53D6\u308C\u307E\u3059\u3002",notReady:"\u3053\u306E\u307E\u307E\u3067\u306FZap\u3092\u53D7\u3051\u53D6\u308C\u307E\u305B\u3093\u3002",fixAddress:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u306E\u6301\u3061\u4E3B\u304C\u3001\u81EA\u5206\u306ENostr\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u306BZap\u5BFE\u5FDC\u306ELightning\u30A2\u30C9\u30EC\u30B9\u3092\u8A2D\u5B9A\u3059\u308B\u3068\u3001\u53D7\u3051\u53D6\u308C\u308B\u3088\u3046\u306B\u306A\u308A\u307E\u3059\u3002",contact:"\u30EA\u30EC\u30FC\u304C\u9023\u7D61\u5148\u3068\u3057\u3066\u516C\u958B\u3057\u3066\u3044\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002\u53D7\u53D6\u4EBA\u306B\u3057\u306A\u3044\u5834\u5408\u3001\u9001\u308B\u4EBA\u306B\u6BCE\u56DE\u78BA\u8A8D\u3057\u3066\u3082\u3089\u3044\u307E\u3059\u3002",adopt:"\u3053\u306E\u4EBA\u3092\u53D7\u53D6\u4EBA\u306B\u3059\u308B",otherAdmin:"\u30EA\u30EC\u30FC\u304C\u516C\u958B\u3057\u3066\u3044\u308B\u7BA1\u7406\u8005\u3068\u306F\u5225\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002\u9001\u308B\u4EBA\u306B\u306F\u305D\u306E\u3053\u3068\u3092\u4F1D\u3048\u3001\u78BA\u8A8D\u3057\u3066\u3082\u3089\u3044\u307E\u3059\u3002",unknownAdmin:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u30EA\u30EC\u30FC\u306E\u7BA1\u7406\u8005\u304B\u3069\u3046\u304B\u3092\u78BA\u304B\u3081\u3089\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u9001\u308B\u4EBA\u306B\u306F\u305D\u306E\u3053\u3068\u3092\u4F1D\u3048\u3001\u78BA\u8A8D\u3057\u3066\u3082\u3089\u3044\u307E\u3059\u3002",look:"\u3069\u3046\u898B\u305B\u307E\u3059\u304B\uFF1F",shows:{list:"\u7E26\u306E\u4E00\u89A7",row:"1\u884C\u306B\u4E26\u3079\u308B",button:"\u30DC\u30BF\u30F3\u3060\u3051"},showHints:{list:"\u5C4A\u3044\u305FZap\u304C\u3001\u30DA\u30FC\u30B8\u306E\u4E2D\u306B\u7E26\u306B\u4E26\u3073\u307E\u3059\u3002",row:"\u4E26\u3093\u3060Zap\u3092\u62BC\u3059\u3068\u3001\u4E00\u89A7\u304C\u30C0\u30A4\u30A2\u30ED\u30B0\u3067\u958B\u304D\u307E\u3059\u3002",button:"\u62BC\u3059\u3068\u3001\u5C4A\u3044\u305FZap\u306E\u4E00\u89A7\u3068\u9001\u308B\u753B\u9762\u304C\u30C0\u30A4\u30A2\u30ED\u30B0\u3067\u958B\u304D\u307E\u3059\u3002"},label:"\u30DC\u30BF\u30F3\u306E\u6587\u5B57",labelHint:(t,e)=>`${e}\u6587\u5B57\u307E\u3067\u3002\u7A7A\u306E\u307E\u307E\u306A\u3089\u300C${t}\u300D\u306B\u306A\u308A\u307E\u3059\u3002`,color:"\u30DC\u30BF\u30F3\u306E\u8272",colorHint:"\u9078\u3070\u306A\u3051\u308C\u3070\u3001\u8CBC\u3063\u305F\u30DA\u30FC\u30B8\u306B\u5408\u308F\u305B\u3066\u9ED2\u304B\u767D\u306B\u306A\u308A\u307E\u3059\u3002",standard:"\u6A19\u6E96\u306B\u623B\u3059",preview:"\u30D7\u30EC\u30D3\u30E5\u30FC",lightPage:"\u660E\u308B\u3044\u30DA\u30FC\u30B8",darkPage:"\u6697\u3044\u30DA\u30FC\u30B8",sample:"\u898B\u672C\u3067\u3059\u30021\u30682\u304C\u6C7A\u307E\u308B\u3068\u3001\u3053\u3053\u306B\u672C\u7269\u304C\u51FA\u307E\u3059\u3002",resultWaiting:"1\u30682\u304C\u6C7A\u307E\u308B\u3068\u3001\u3053\u3053\u306B\u30B3\u30FC\u30C9\u3068\u30EA\u30F3\u30AF\u304C\u51FA\u307E\u3059\u3002",previewHint:"\u672C\u7269\u306E\u30A6\u30A3\u30B8\u30A7\u30C3\u30C8\u3067\u3059\u3002\u652F\u6255\u3046\u3068\u5B9F\u969B\u306B\u5C4A\u304D\u307E\u3059\u3002",previewScope:"\u30D7\u30EC\u30D3\u30E5\u30FC\u3068\u30EA\u30F3\u30AF\u306F\u30011\u3067\u5165\u308C\u305F\u3082\u306E\u5B9B\u3066\u306EZap\u3092\u8868\u793A\u3057\u307E\u3059\u3002",use:"\u4F7F\u3046",code:"\u30B5\u30A4\u30C8\u306B\u8CBC\u308B",codeHint:"HTML\u3092\u8CBC\u308C\u308B\u5834\u6240\u306B\u3001\u3053\u306E\u307E\u307E1\u56DE\u8CBC\u3063\u3066\u304F\u3060\u3055\u3044\u3002",copy:"\u30B3\u30D4\u30FC",copied:"\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F",copyFailed:"\u30B3\u30D4\u30FC\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F",link:"\u30EA\u30F3\u30AF\u304BQR\u3067\u914D\u308B",linkHint:"\u30B5\u30A4\u30C8\u304C\u306A\u304F\u3066\u3082\u4F7F\u3048\u307E\u3059\u3002\u958B\u3044\u305F\u30DA\u30FC\u30B8\u306E\u30DC\u30BF\u30F3\u304B\u3089\u9001\u308C\u307E\u3059\u3002\u30DC\u30BF\u30F3\u306E\u6587\u5B57\u3068\u8272\u3082\u3001\u3053\u3053\u3067\u9078\u3093\u3060\u3082\u306E\u306B\u306A\u308A\u307E\u3059\u3002",openLink:"\u958B\u304F",saveQr:"QR\u3092\u753B\u50CF\u3067\u4FDD\u5B58",linkLabel:"\u30EA\u30F3\u30AF",by:"\u4F5C\u3063\u305F\u4EBA:",ownZaps:"anyzap\u306B\u5C4A\u3044\u305FZap",ownZapsHint:"\u3053\u306E\u30A6\u30A3\u30B8\u30A7\u30C3\u30C8\u305D\u306E\u3082\u306E\u3078\u306E\u5FDC\u63F4\u3067\u3059\u3002",zapUs:"anyzap\u306BZap\u3092\u9001\u308B",zapFor:"Zap\u306E\u5B9B\u5148",recipient:"\u53D7\u3051\u53D6\u308B\u4EBA",chosen:"\u53D7\u3051\u53D6\u308B\u4EBA\u306F\u3001\u3053\u306E\u30EA\u30F3\u30AF\u3092\u4F5C\u3063\u305F\u4EBA\u304C\u6C7A\u3081\u3066\u3044\u307E\u3059\u3002\u5B9B\u5148\u306E\u6301\u3061\u4E3B\u3068\u306F\u9650\u3089\u306A\u3044\u306E\u3067\u3001\u9001\u308B\u524D\u306B\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",badLink:"\u3053\u306E\u30EA\u30F3\u30AF\u306F\u6B63\u3057\u304F\u306A\u3044\u304B\u3001\u9014\u4E2D\u3067\u5207\u308C\u3066\u3044\u307E\u3059\u3002\u9001\u3063\u3066\u304F\u308C\u305F\u4EBA\u306B\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",makeYours:"\u81EA\u5206\u306E\u30EA\u30F3\u30AF\u3092\u4F5C\u308B"},Lc={otherLanguage:"\u65E5\u672C\u8A9E",headline:["Make anything","zappable."],tagline:"Enter an ID or URL to get embed code and a link. No login.",source:"View on GitHub",readme:"Documentation",what:"What should people zap?",whatHint:"An account, a post, an article, a web page or a relay. Paste its ID or address as it is.",whatLabel:"ID or address of the target",mine:"Fill in my npub from the extension",noKey:"Couldn't read your public key from the extension.",recognized:{profile:"This is a Nostr account.",event:"This is a Nostr post.",address:"This is an article or the like on Nostr.",page:"This is a web page.",relay:"This is a Nostr relay."},readAs:{profile:"Use the account instead",event:"Use the post instead",address:"Use the article instead",page:"Use the web page instead",relay:"Use it as a relay instead"},looking:"Looking up the name...",nameNotFound:"Couldn't find a Nostr account with this name. Try pasting the npub.",unknown:"Couldn't read this. You can paste an npub, note, nevent or naddr, or the address of a web page or relay.",secret:"That is a secret key. It was removed from the field and sent nowhere, but never paste it into any site. What you need is the public key, which starts with npub.",pageScope:"Which page are the Zaps for?",accountScope:"What are the Zaps for?",thisPage:"The address entered above",thisAccount:"The account entered above",eachPage:"Each page that has the code (for blogs)",eachPageHint:"Paste it once into a blog's template, and every article collects its own Zaps.",who:"Who receives the Zaps?",whoStart:"Leave this empty for an account or a post, and its owner receives the Zaps. A web page always needs it.",whoOwner:"Leave this empty, and the owner receives the Zaps. Fill it in only if somebody else should.",whoNeeded:"Enter the account that receives the Zaps for this page.",whoRelay:"If this stays empty, the contact that the relay names is suggested.",relayNobody:"The relay doesn't say who runs it. Enter the account that receives the Zaps.",whoLabel:"Public key of the recipient (npub)",needed:"Required",optional:"Optional",notAccount:"This isn't an account. Enter an npub, or a name like name@domain.",checking:"Checking whether Zaps can be received...",ready:"Ready to receive Zaps.",notReady:"Zaps can't be received yet.",fixAddress:"The owner of this account can change that by adding a Lightning address that supports Zaps to their Nostr profile.",contact:"The relay names this account as its contact. Unless you make it the recipient, everyone who sends a Zap has to confirm it.",adopt:"Make this the recipient",otherAdmin:"This isn't the administrator that the relay names. Everyone who sends a Zap is told so, and has to confirm it.",unknownAdmin:"It couldn't be checked whether this account runs the relay. Everyone who sends a Zap is told so, and has to confirm it.",look:"How should it look?",shows:{list:"A list",row:"One row",button:"Button only"},showHints:{list:"Received Zaps are listed in the page itself.",row:"Pressing the Zaps opens the whole list in a dialog.",button:"Pressing it opens a dialog with the received Zaps and the form to send one."},label:"Text of the button",labelHint:(t,e)=>`Up to ${e} characters. If this stays empty, it says \u201C${t}\u201D.`,color:"Color of the button",colorHint:"Unless you choose one, it is black or white, whichever fits the page.",standard:"Reset",preview:"Preview",lightPage:"Light page",darkPage:"Dark page",sample:"This is an example. The real one appears here after steps 1 and 2.",resultWaiting:"The code and the link appear here after steps 1 and 2.",previewHint:"This is the real widget. A payment really arrives.",previewScope:"The preview and the link show Zaps for what you entered in step 1.",use:"Use it",code:"Put it on a site",codeHint:"Paste this once, anywhere that takes HTML.",copy:"Copy",copied:"Copied!",copyFailed:"Couldn't copy",link:"Share a link or QR code",linkHint:"Works without a site. It opens a page with a button to send a Zap, in the text and color that you chose.",openLink:"Open",saveQr:"Save the QR code",linkLabel:"Link",by:"Created by",ownZaps:"Zaps for anyzap",ownZapsHint:"They support the widget itself.",zapUs:"Zap anyzap",zapFor:"Zap for",recipient:"Who receives it",chosen:"Whoever made this link chose the recipient. That may not be the owner of what you are zapping, so check before you send.",badLink:"This link isn't valid, or a part of it is missing. Ask whoever sent it to you.",makeYours:"Make your own link"},Qe=t=>({en:Lc,ja:Rc})[t];var Rr="#0f0f0f",Lr=["list","row","button"],Cc=300,Nc=2e3,Ee=1024,dn=class{#e;#o;#t;#n;#s;#i=d("fieldset",{hidden:!0});#c=d("div",{class:"note",hidden:!0});#r=d("p",{class:"hint"});#a=d("input",{type:"color",value:Rr});#d=d("button",{type:"button",class:"link-button",hidden:!0});#l=d("span",{class:"hint"});#p=d("input",{type:"text",maxLength:cn});#f;#m;#u;#h=d("div",{class:"stage-page"});#b;#w;#E=d("code");#v;#T=d("a",{class:"button",target:"_blank",rel:"noopener"});#N=d("p",{class:"hint",role:"status"});#R=d("div",{class:"qr"});element;#y;#g;#S=!1;#k=!1;#L=!1;#x="list";#A;#B="";#C;constructor(e,n){let o=this.#e=Qe(e);this.#o=n,this.#u=e,this.#t=new Je(o,X(e)),this.#v=d("input",{type:"text",readOnly:!0,label:o.linkLabel}),this.#n=new pt({text:o,label:o.whatLabel,placeholder:"npub1... / https://... / wss://...",onRead:i=>{this.#y=i,this.#L=!1,this.#k=!1,this.#Z(),this.#P()}}),this.#s=new pt({text:o,label:o.whoLabel,placeholder:"npub1... / name@domain",accountsOnly:!0,onRead:i=>{this.#g=i?.id,this.#S=!i&&this.#s.value.trim()!=="",this.#P()}}),this.#w=d("p",{class:"hint",hidden:!0},o.previewScope),this.#b=d("p",{class:"hint"}),this.#f=d("p",{class:"hint waiting"},o.resultWaiting),this.#m=this.#U(),this.element=d("div",{class:"setup"},d("div",{class:"steps"},go("1",o.what,d("p",{class:"hint"},o.whatHint),this.#n.element,this.#i),go("2",o.who,this.#r,this.#s.element,this.#t.element,this.#c),this.#H()),this.#z(),d("div",{class:"results"},d("h2",{class:"said"},o.use),this.#f,this.#m)),this.#P()}restore(e){this.#p.value=e.#p.value,this.#a.value=e.#a.value,this.#A=e.#A,this.#n.set(e.#n.value),this.#s.set(e.#s.value);for(let n of["kind","scope","page"]){let o=r=>[...r.element.querySelectorAll(`input[name="${n}"]`)],i=o(this)[o(e).findIndex(({checked:r})=>r)];i&&(i.checked=!0,i.dispatchEvent(new Event("change")))}e.#t.say("")}#H(){let{look:e,shows:n,label:o,color:i,colorHint:r,standard:s}=this.#e,a=bo("kind",Lr.map(l=>[n[l],l]),"list",l=>{this.#x=l,this.#P()});a.forEach((l,h)=>l.append(Er(Lr[h]))),this.#p.addEventListener("input",()=>this.#P()),this.#a.addEventListener("input",()=>{this.#A=this.#a.value,this.#P()});let c=()=>{this.#a.value=Rr,this.#A=void 0,this.#P()};return this.#d.textContent=s,this.#d.addEventListener("click",()=>{this.#a.focus(),c()}),go("3",e,d("fieldset",{class:"kinds"},d("legend",{class:"said"},e),...a),this.#N,d("label",{class:"field"},d("span",{class:"field-label"},o),this.#p,this.#l),d("div",{class:"field"},d("label",{},d("span",{class:"field-label"},i),this.#a),this.#d,d("p",{class:"hint"},r)))}#z(){let{preview:e,lightPage:n,darkPage:o}=this.#e,i=bo("page",[[n,!1],[o,!0]],!0,r=>{this.#h.classList.toggle("is-light",!r)});return d("div",{class:"stage"},d("div",{class:"stage-inside"},d("div",{class:"stage-head"},d("h2",{},e),d("fieldset",{class:"pages"},d("legend",{class:"said"},e),...i)),this.#h,this.#b,this.#w))}#U(){let e=this.#e;return this.#v.addEventListener("focus",()=>this.#v.select()),this.#T.textContent=e.openLink,d("div",{hidden:!0},d("section",{},d("h3",{},e.code),d("p",{class:"hint"},e.codeHint),d("pre",{tabIndex:0},this.#E),this.#M("main-button",()=>this.#E.textContent??"")),d("section",{},d("h3",{},e.link),d("p",{class:"hint"},e.linkHint),d("div",{class:"field-row"},this.#v,this.#T),this.#M("main-button",()=>this.#v.value),this.#R,d("button",{type:"button",onclick:()=>this.#j()},e.saveQr)))}#M(e,n){let{copy:o,copied:i,copyFailed:r}=this.#e,s=d("button",{type:"button",class:e},o);return s.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(n()),s.textContent=i}catch{s.textContent=r}setTimeout(()=>s.textContent=o,Nc)}),s}#Z(){let{pageScope:e,accountScope:n,thisPage:o,thisAccount:i,eachPage:r,eachPageHint:s}=this.#e,a=this.#y?.type;if(this.#i.hidden=a!=="profile"&&a!=="page",this.#i.hidden)return;let c=a==="page",l=[[c?o:i,!1],[r,!0]];this.#i.replaceChildren(d("legend",{},c?e:n),...bo("scope",l,this.#L,h=>{this.#L=h,this.#P()}),d("p",{class:"hint"},s))}get#_(){return!this.#S&&(this.#g!==void 0||!this.#I)}get#I(){return this.#k||this.#y?.type==="page"}get#D(){let e=this.#y;if(!e||!this.#_)return;let n=this.#L&&e.type==="profile"?D(J(e.id)):void 0;return{id:e.id,npub:this.#g??n,relays:[],color:this.#A,perPage:this.#L,show:this.#x,label:ln(this.#p.value)}}#P(){this.#s.setNeed(this.#y&&this.#I),this.#r.textContent=this.#$(),this.#V();let{zap:e,zapShort:n}=X(this.#u);this.#N.textContent=this.#e.showHints[this.#x],this.#l.textContent=this.#e.labelHint(this.#x==="row"?n:e,cn),this.#d.hidden=this.#A===void 0;let o=this.#D;if(this.#f.hidden=o!==void 0,this.#m.hidden=o===void 0,clearTimeout(this.#C),this.#b.textContent=o?this.#e.previewHint:this.#e.sample,!o){this.#w.hidden=!0,this.#h.replaceChildren(vr(this.#x,this.#u,ln(this.#p.value),this.#A));return}this.#w.hidden=!o.perPage,this.#E.textContent=kr(o);let i=Tr(this.#o,this.#O(o));i!==this.#v.value&&(this.#v.value=i,this.#T.href=i,this.#R.replaceChildren(Gt(i))),this.#C=setTimeout(()=>this.#q(o),Cc)}#$(){let{whoStart:e,whoNeeded:n,whoRelay:o,whoOwner:i,relayNobody:r}=this.#e;if(this.#k)return r;switch(this.#y?.type){case void 0:return e;case"page":return n;case"relay":return o;default:return i}}#O(e){return{...e,npub:this.#g}}#q(e){let n=this.#h.querySelector(re)??document.createElement(re),o={...mt({...this.#O(e),perPage:!1}),lang:this.#u};for(let r of n.getAttributeNames())r in o||n.removeAttribute(r);for(let[r,s]of Object.entries(o))n.getAttribute(r)!==s&&n.setAttribute(r,s);let i=e.label??"";n.textContent!==i&&(n.textContent=i),n.isConnected||this.#h.replaceChildren(n)}#V(){let e=this.#y,n=this.#_?e?.id??this.#g:void 0,o=n?`${n} ${this.#g??""}`:"";if(n||this.#t.say(""),o===this.#B||(this.#B=o,this.#c.hidden=!0,!n))return;let i=!1;this.#t.check(n,this.#g,[],{onDoubt:r=>{i=r==="contact";let{otherAdmin:s,unknownAdmin:a}=this.#e,c=r==="otherAdmin"?s:r==="unknownAdmin"?a:void 0;c&&(this.#c.replaceChildren(d("p",{},c)),this.#c.hidden=!1)},onNobody:()=>{this.#k=!0,this.#P()},onFound:r=>{i&&this.#W(D(r))}})}#W(e){let{contact:n,adopt:o}=this.#e,i=()=>this.#s.set(e);this.#c.replaceChildren(d("p",{},n),d("button",{type:"button",onclick:i},o)),this.#c.hidden=!1}#j(){let e=this.#R.querySelector("svg");if(!e)return;let n=new Image;n.onload=()=>{let i=d("canvas",{width:Ee,height:Ee}),r=i.getContext("2d");r.fillStyle="#fff",r.fillRect(0,0,Ee,Ee),r.imageSmoothingEnabled=!1,r.drawImage(n,0,0,Ee,Ee),d("a",{href:i.toDataURL("image/png"),download:"zap-qr.png"}).click()};let o=e.cloneNode(!0);o.setAttribute("width",String(Ee)),o.setAttribute("height",String(Ee)),n.src=`data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(o))}`}};function go(t,e,...n){return d("section",{},d("h2",{},d("span",{class:"number"},t),e),...n)}function bo(t,e,n,o){return e.map(([i,r])=>{let s=d("input",{type:"radio",name:t,checked:r===n});return s.addEventListener("change",()=>o(r)),d("label",{class:"choice"},s,d("span",{},i))})}function Cr(t,e,n){let o=Qe(t),i=Ar(e),r=d("p",{class:"make-yours"},d("a",{href:n.href},o.makeYours));if(!i)return{element:d("section",{class:"share"},d("p",{role:"alert"},o.badLink),r),close(){}};let{id:s,npub:a,relays:c}=i,l=new AbortController,{type:h,label:u,link:f}=ce(s),p=d("a",{class:"share-target",href:f,target:"_blank",rel:"noopener noreferrer"},u);(h==="event"||h==="address")&&Pc(i,p,l.signal);let m=new Je(o,X(t)),b=d("p",{class:"note",hidden:!a||h==="relay"},a?o.chosen:"");m.check(s,a,c,{onDoubt:A=>{a&&((A==="otherAdmin"||A==="unknownAdmin")&&(b.textContent=X(t).doubts[A]),b.hidden=!A)}}),rn.isShownByPage=!0;let y=document.createElement(re),B=mt({...i,perPage:!1,show:"list"});for(let[A,q]of Object.entries(B))y.setAttribute(A,q);return y.setAttribute("lang",t),y.textContent=i.label??"",{element:d("section",{class:"share"},d("h2",{},o.zapFor),p,d("h2",{},o.recipient),m.element,b,y,r),close(){rn.isShownByPage=!1,l.abort()}}}function Pc({id:t,relays:e},n,o){let{eventId:i,address:r,relayHints:s}=qe(t),a=z(s,{publicOnly:!0}).slice(0,3),c=z([...e.length>0?e:G,...a]);new xe(oe().client,c,o).watch(i??r,h=>n.textContent=h.text)}var wo=document.querySelector("main"),et=wo.dataset.page==="share",yo=new URL(et?"../":"./",document.location.href.replace(/[?#].*/,"")),Nr="https://github.com/Lokuyow/anyzap",hn,un;function Pr(t){let e=Qe(t);document.documentElement.lang=t;let n=t==="ja"?"en":"ja",o={target:"_blank",rel:"noopener"};hn?.close(),hn=void 0;let i;if(et)hn=Cr(t,document.location.hash,yo),i=hn.element;else{let h=un;un=new dn(t,new URL("zap/",yo)),h&&un.restore(h),i=un.element}let r=d("nav",{},d(et?"h1":"span",{class:"brand"},d("a",{href:yo.href},"anyzap")),d("button",{type:"button",class:"link-button",lang:n,onclick:()=>Pr(n)},e.otherLanguage)),[s,a]=e.headline,c=et?d("header",{class:"slim"},r):d("header",{},r,d("h1",{},d("span",{},s)," ",d("span",{},a)),d("p",{},e.tagline));if(wo.replaceChildren(c,i),et)return;let l=document.createElement("any-zap");for(let[h,u]of Object.entries(Bc))l.setAttribute(h,u);l.setAttribute("lang",t),l.setAttribute("heading",e.ownZaps),l.textContent=e.zapUs,wo.append(d("div",{class:"own-zaps"},d("section",{},d("h2",{},e.ownZaps),d("p",{class:"hint"},e.ownZapsHint),l)),d("footer",{},d("p",{},d("a",{href:Nr,...o},e.source)," \u30FB ",d("a",{href:`${Nr}#readme`,...o},e.readme)),d("p",{},`${e.by} `,d("a",{href:"https://lokuyow.github.io/",...o},"Lokuyow"))))}var Bc={show:"row",target:"https://lokuyow.github.io/anyzap/",to:"npub1a3pvwe2p3v7mnjz6hle63r628wl9w567aw7u23fzqs062v5vqcqqu3sgh3"},Mc=Ue(void 0);Pr(Mc);et&&window.addEventListener("hashchange",()=>document.location.reload());})();
