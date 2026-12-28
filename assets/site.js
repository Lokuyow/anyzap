/*! anyzap | MIT License | (c) 2024 Lokuyow | https://github.com/Lokuyow/anyzap
Includes parts of nostr-components (MIT, (c) 2025 saiy2k), and the libraries named in THIRD_PARTY_LICENSES.txt */
"use strict";(()=>{function d(t,e={},...n){let i=document.createElement(t),{class:o,label:r,...s}=e;return o&&(i.className=o),r&&i.setAttribute("aria-label",r),Object.assign(i,s),i.append(...n.filter(a=>a!==void 0)),i}var Mi=new Intl.NumberFormat(void 0,{numberingSystem:"latn"}),is=Mi.formatToParts(1e6).find(({type:t})=>t==="group")?.value??",",j=t=>Mi.format(t);function Ii(t){let e=t.normalize("NFKC").replaceAll(is,"").replace(/\s/g,"");return/^\d+$/.test(e)?Number(e):NaN}var _i=t=>j(Math.floor(t/1e3)),os=[["year",365*24*3600],["month",720*3600],["day",24*3600],["hour",3600],["minute",60]];function Oi(t,e){let n=Math.max(0,Date.now()/1e3-t),[i,o]=os.find(([,s])=>n>=s)??["second",1];return new Intl.RelativeTimeFormat(e,{style:"short",numeric:"auto"}).format(i==="second"?0:-Math.floor(n/o),i)}function Ie(t){if(t)try{let e=new URL(t);return e.protocol==="https:"||e.protocol==="http:"?e.href:void 0}catch{return}}function yn(t){let[e=0,n=0,i=0]=t.map(o=>o<=.04045?o/12.92:((o+.055)/1.055)**2.4);return .2126*e+.7152*n+.0722*i}var rs=.179;function _e(t,e){let n=e?.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i)?.[1];if(!n)return;let i=n.length===3?[...n].map(r=>r+r).join(""):n,o=yn([0,2,4].map(r=>parseInt(i.slice(r,r+2),16)/255));t.style.setProperty("--button",`#${i}`),t.style.setProperty("--on-button",o>rs?"#000":"#fff"),t.style.setProperty("--bolt","currentColor")}var le="any-zap",Hi=["target","to","relays","show","view","heading","color","theme","amount-colors","anonymous","lang"];function zi(t){return t.localName===le?!1:t.hasAttribute("data-anyzap-target")?!0:t.hasAttribute("data-nzv-id")?!t.hasAttribute("data-zap-view-id"):t.hasAttribute("data-npub")&&!window.nostrZap}function kt(t){let e=t.localName===le;if(!e&&!t.hasAttribute("data-anyzap-target"))return ss(t);let n=a=>Ui(t,e?a:`data-anyzap-${a}`),i=n("target");if(!i)throw new Error("The element names nothing to zap");let o=n("view"),r=n("theme"),s=t.getAttribute(e?"anonymous":"data-anyzap-anonymous");return{target:i==="page"?cs():i,to:n("to"),relays:n("relays")?.split(","),heading:n("heading"),view:as(o)?o:"list",amountColors:n("amount-colors")!=="false",anonymous:s!==null&&s!=="false",lang:n("lang"),color:n("color"),theme:r==="light"||r==="dark"?r:void 0}}function ss(t){let e=o=>Ui(t,`data-${o}`),n=e("nzv-id"),i=n??e("naddr")??e("note-id")??e("npub");if(!i)throw new Error("The element names nothing to zap");return{target:i,to:e("npub"),relays:(e("relay-urls")??e("relays"))?.split(","),heading:e("title"),view:n?"list":"send",amountColors:e("zap-color-mode")?.toLowerCase()!=="false",anonymous:e("anon")==="true",color:e("button-color")}}var Ui=(t,e)=>t.getAttribute(e)?.trim()||void 0,as=t=>t==="list"||t==="send";function cs(){return[document.querySelector('link[rel="canonical"][href]')?.href,document.querySelector('meta[property="og:url"]')?.content].map(Ie).find(e=>e!==void 0)??document.location.href}function wn(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"}function Oe(t,e=""){if(!Number.isSafeInteger(t)||t<0){let n=e&&`"${e}" `;throw new Error(`${n}expected integer >= 0, got ${t}`)}}function H(t,e,n=""){let i=wn(t),o=t?.length,r=e!==void 0;if(!i||r&&o!==e){let s=n&&`"${n}" `,a=r?` of length ${e}`:"",c=i?`length=${o}`:`type=${typeof t}`;throw new Error(s+"expected Uint8Array"+a+", got "+c)}return t}function xn(t,e=!0){if(t.destroyed)throw new Error("Hash instance has been destroyed");if(e&&t.finished)throw new Error("Hash#digest() has already been called")}function $i(t,e){H(t,void 0,"digestInto() output");let n=e.outputLen;if(t.length<n)throw new Error('"digestInto() output" expected to be of length >='+n)}function at(...t){for(let e=0;e<t.length;e++)t[e].fill(0)}function St(t){return new DataView(t.buffer,t.byteOffset,t.byteLength)}function se(t,e){return t<<32-e|t>>>e}var Di=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",ls=Array.from({length:256},(t,e)=>e.toString(16).padStart(2,"0"));function I(t){if(H(t),Di)return t.toHex();let e="";for(let n=0;n<t.length;n++)e+=ls[t[n]];return e}var fe={_0:48,_9:57,A:65,F:70,a:97,f:102};function Zi(t){if(t>=fe._0&&t<=fe._9)return t-fe._0;if(t>=fe.A&&t<=fe.F)return t-(fe.A-10);if(t>=fe.a&&t<=fe.f)return t-(fe.a-10)}function _(t){if(typeof t!="string")throw new Error("hex string expected, got "+typeof t);if(Di)return Uint8Array.fromHex(t);let e=t.length,n=e/2;if(e%2)throw new Error("hex string expected, got unpadded hex of length "+e);let i=new Uint8Array(n);for(let o=0,r=0;o<n;o++,r+=2){let s=Zi(t.charCodeAt(r)),a=Zi(t.charCodeAt(r+1));if(s===void 0||a===void 0){let c=t[r]+t[r+1];throw new Error('hex string expected, got non-hex character "'+c+'" at index '+r)}i[o]=s*16+a}return i}function de(...t){let e=0;for(let i=0;i<t.length;i++){let o=t[i];H(o),e+=o.length}let n=new Uint8Array(e);for(let i=0,o=0;i<t.length;i++){let r=t[i];n.set(r,o),o+=r.length}return n}function qi(t,e={}){let n=(o,r)=>t(r).update(o).digest(),i=t(void 0);return n.outputLen=i.outputLen,n.blockLen=i.blockLen,n.create=o=>t(o),Object.assign(n,e),Object.freeze(n)}function ct(t=32){let e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");return e.getRandomValues(new Uint8Array(t))}var Vi=t=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,t])});function Sn(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"}function ds(t){if(!Sn(t))throw new Error("Uint8Array expected")}function Ki(t,e){return Array.isArray(e)?e.length===0?!0:t?e.every(n=>typeof n=="string"):e.every(n=>Number.isSafeInteger(n)):!1}function Gi(t){if(typeof t!="function")throw new Error("function expected");return!0}function He(t,e){if(typeof e!="string")throw new Error(`${t}: string expected`);return!0}function Yi(t){if(!Number.isSafeInteger(t))throw new Error(`invalid integer: ${t}`)}function vn(t){if(!Array.isArray(t))throw new Error("array expected")}function Xi(t,e){if(!Ki(!0,e))throw new Error(`${t}: array of strings expected`)}function Ji(t,e){if(!Ki(!1,e))throw new Error(`${t}: array of numbers expected`)}function Qi(...t){let e=r=>r,n=(r,s)=>a=>r(s(a)),i=t.map(r=>r.encode).reduceRight(n,e),o=t.map(r=>r.decode).reduce(n,e);return{encode:i,decode:o}}function eo(t){let e=typeof t=="string"?t.split(""):t,n=e.length;Xi("alphabet",e);let i=new Map(e.map((o,r)=>[o,r]));return{encode:o=>(vn(o),o.map(r=>{if(!Number.isSafeInteger(r)||r<0||r>=n)throw new Error(`alphabet.encode: digit index outside alphabet "${r}". Allowed: ${t}`);return e[r]})),decode:o=>(vn(o),o.map(r=>{He("alphabet.decode",r);let s=i.get(r);if(s===void 0)throw new Error(`Unknown letter: "${r}". Allowed: ${t}`);return s}))}}function to(t=""){return He("join",t),{encode:e=>(Xi("join.decode",e),e.join(t)),decode:e=>(He("join.decode",e),e.split(t))}}function hs(t){return Gi(t),{encode:e=>e,decode:e=>t(e)}}var no=(t,e)=>e===0?t:no(e,t%e),Tt=(t,e)=>t+(e-no(t,e)),At=(()=>{let t=[];for(let e=0;e<40;e++)t.push(2**e);return t})();function En(t,e,n,i){if(vn(t),e<=0||e>32)throw new Error(`convertRadix2: wrong from=${e}`);if(n<=0||n>32)throw new Error(`convertRadix2: wrong to=${n}`);if(Tt(e,n)>32)throw new Error(`convertRadix2: carry overflow from=${e} to=${n} carryBits=${Tt(e,n)}`);let o=0,r=0,s=At[e],a=At[n]-1,c=[];for(let l of t){if(Yi(l),l>=s)throw new Error(`convertRadix2: invalid data word=${l} from=${e}`);if(o=o<<e|l,r+e>32)throw new Error(`convertRadix2: carry overflow pos=${r} from=${e}`);for(r+=e;r>=n;r-=n)c.push((o>>r-n&a)>>>0);let h=At[r];if(h===void 0)throw new Error("invalid carry");o&=h-1}if(o=o<<n-r&a,!i&&r>=e)throw new Error("Excess padding");if(!i&&o>0)throw new Error(`Non-zero padding: ${o}`);return i&&r>0&&c.push(o>>>0),c}function io(t,e=!1){if(Yi(t),t<=0||t>32)throw new Error("radix2: bits should be in (0..32]");if(Tt(8,t)>32||Tt(t,8)>32)throw new Error("radix2: carry overflow");return{encode:n=>{if(!Sn(n))throw new Error("radix2.encode input should be Uint8Array");return En(Array.from(n),8,t,!e)},decode:n=>(Ji("radix2.decode",n),Uint8Array.from(En(n,t,8,e)))}}function Wi(t){return Gi(t),function(...e){try{return t.apply(null,e)}catch{}}}var kn=Qi(eo("qpzry9x8gf2tvdw0s3jn54khce6mua7l"),to("")),ji=[996825010,642813549,513874426,1027748829,705979059];function lt(t){let e=t>>25,n=(t&33554431)<<5;for(let i=0;i<ji.length;i++)(e>>i&1)===1&&(n^=ji[i]);return n}function Fi(t,e,n=1){let i=t.length,o=1;for(let r=0;r<i;r++){let s=t.charCodeAt(r);if(s<33||s>126)throw new Error(`Invalid prefix (${t})`);o=lt(o)^s>>5}o=lt(o);for(let r=0;r<i;r++)o=lt(o)^t.charCodeAt(r)&31;for(let r of e)o=lt(o)^r;for(let r=0;r<6;r++)o=lt(o);return o^=n,kn.encode(En([o%At[30]],30,5,!1))}function us(t){let e=t==="bech32"?1:734539939,n=io(5),i=n.decode,o=n.encode,r=Wi(i);function s(u,p,f=90){He("bech32.encode prefix",u),Sn(p)&&(p=Array.from(p)),Ji("bech32.encode",p);let m=u.length;if(m===0)throw new TypeError(`Invalid prefix length ${m}`);let b=m+7+p.length;if(f!==!1&&b>f)throw new TypeError(`Length ${b} exceeds limit ${f}`);let x=u.toLowerCase(),B=Fi(x,p,e);return`${x}1${kn.encode(p)}${B}`}function a(u,p=90){He("bech32.decode input",u);let f=u.length;if(f<8||p!==!1&&f>p)throw new TypeError(`invalid string length: ${f} (${u}). Expected (8..${p})`);let m=u.toLowerCase();if(u!==m&&u!==u.toUpperCase())throw new Error("String must be lowercase or uppercase");let b=m.lastIndexOf("1");if(b===0||b===-1)throw new Error('Letter "1" must be present between prefix and data only');let x=m.slice(0,b),B=m.slice(b+1);if(B.length<6)throw new Error("Data must be at least 6 characters long");let y=kn.decode(B).slice(0,-6),O=Fi(x,y,e);if(!B.endsWith(O))throw new Error(`Invalid checksum in ${u}: expected "${O}"`);return{prefix:x,words:y}}let c=Wi(a);function l(u){let{prefix:p,words:f}=a(u,!1);return{prefix:p,words:f,bytes:i(f)}}function h(u,p){return s(u,o(p))}return{encode:s,decode:a,encodeFromBytes:h,decodeToBytes:l,decodeUnsafe:c,fromWords:i,fromWordsUnsafe:r,toWords:o}}var Q=us("bech32");var fs=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",ps={encode(t){return ds(t),t.toHex()},decode(t){return He("hex",t),Uint8Array.fromHex(t)}},An=fs?ps:Qi(io(4),eo("0123456789abcdef"),to(""),hs(t=>{if(typeof t!="string"||t.length%2!==0)throw new TypeError(`hex.decode: expected string, got ${typeof t} with length ${t.length}`);return t.toLowerCase()}));var Rt=new TextDecoder("utf-8"),Lt=new TextEncoder;var oo=5e3;function ms(t){let e=new Uint8Array(4);return e[0]=t>>24&255,e[1]=t>>16&255,e[2]=t>>8&255,e[3]=t&255,e}function Rn(t){let{prefix:e,words:n}=Q.decode(t,oo),i=new Uint8Array(Q.fromWords(n));switch(e){case"nprofile":{let o=Tn(i);if(!o[0]?.[0])throw new Error("missing TLV 0 for nprofile");if(o[0][0].length!==32)throw new Error("TLV 0 should be 32 bytes");return{type:"nprofile",data:{pubkey:I(o[0][0]),relays:o[1]?o[1].map(r=>Rt.decode(r)):[]}}}case"nevent":{let o=Tn(i);if(!o[0]?.[0])throw new Error("missing TLV 0 for nevent");if(o[0][0].length!==32)throw new Error("TLV 0 should be 32 bytes");if(o[2]&&o[2][0].length!==32)throw new Error("TLV 2 should be 32 bytes");if(o[3]&&o[3][0].length!==4)throw new Error("TLV 3 should be 4 bytes");return{type:"nevent",data:{id:I(o[0][0]),relays:o[1]?o[1].map(r=>Rt.decode(r)):[],author:o[2]?.[0]?I(o[2][0]):void 0,kind:o[3]?.[0]?parseInt(I(o[3][0]),16):void 0}}}case"naddr":{let o=Tn(i);if(!o[0]?.[0])throw new Error("missing TLV 0 for naddr");if(!o[2]?.[0])throw new Error("missing TLV 2 for naddr");if(o[2][0].length!==32)throw new Error("TLV 2 should be 32 bytes");if(!o[3]?.[0])throw new Error("missing TLV 3 for naddr");if(o[3][0].length!==4)throw new Error("TLV 3 should be 4 bytes");return{type:"naddr",data:{identifier:Rt.decode(o[0][0]),pubkey:I(o[2][0]),kind:parseInt(I(o[3][0]),16),relays:o[1]?o[1].map(r=>Rt.decode(r)):[]}}}case"nsec":return{type:e,data:i};case"npub":case"note":return{type:e,data:I(i)};default:throw new Error(`unknown prefix ${e}`)}}function Tn(t){let e={},n=t;for(;n.length>0;){if(n.length<2)throw new Error("not enough data to read TLV");let i=n[0],o=n[1],r=n.slice(2,2+o);if(n=n.slice(2+o),r.length<o)throw new Error(`not enough data to read on TLV ${i}`);e[i]=e[i]||[],e[i].push(r)}return e}function $(t){return gs("npub",_(t))}function Ct(t,e){let n=Q.toWords(e);return Q.encode(t,n,oo)}function gs(t,e){return Ct(t,e)}function ro(t){let e=Pn({0:[_(t.pubkey)],1:(t.relays||[]).map(n=>Lt.encode(n))});return Ct("nprofile",e)}function Ln(t){let e;t.kind!==void 0&&(e=ms(t.kind));let n=Pn({0:[_(t.id)],1:(t.relays||[]).map(i=>Lt.encode(i)),2:t.author?[_(t.author)]:[],3:e?[new Uint8Array(e)]:[]});return Ct("nevent",n)}function Cn(t){let e=new ArrayBuffer(4);new DataView(e).setUint32(0,t.kind,!1);let n=Pn({0:[Lt.encode(t.identifier)],1:(t.relays||[]).map(i=>Lt.encode(i)),2:[_(t.pubkey)],3:[new Uint8Array(e)]});return Ct("naddr",n)}function Pn(t){let e=[];return Object.entries(t).reverse().forEach(([n,i])=>{i.forEach(o=>{if(o.length>255)throw new Error(`TLV ${n} value is too long (${o.length} bytes, max 255)`);let r=new Uint8Array(o.length+2);r.set([parseInt(n)],0),r.set([o.length],1),r.set(o,2),e.push(r)})}),de(...e)}var Nn,Bn=new Set,z=()=>Nn;function Mn(t){let e=t?.pubkey===Nn?.pubkey;if(Nn=t,!e)for(let n of[...Bn])n()}function ze(t){return Bn.add(t),()=>{Bn.delete(t)}}var ee=["wss://relay.damus.io","wss://nos.lol","wss://relay.ditto.pub"],Pt=["wss://directory.yabu.me","wss://purplepag.es","wss://indexer.coracle.social","wss://user.kindpag.es","wss://profiles.nostr1.com"];var G=[21,100,200,500,1e3,2e3,5e3,1e4],In=100,dt=[[1e4,"zap-amount-10k"],[5e3,"zap-amount-5k"],[2e3,"zap-amount-2k"],[1e3,"zap-amount-1k"],[500,"zap-amount-500"],[200,"zap-amount-200"],[100,"zap-amount-100"]],bs=5e3;function Ue(t,e){let n=e?dt.find(([i])=>t>=i)?.[1]:void 0;return[...n?[n]:[],...t>=bs?["big"]:[]]}var _n="lightning:",On=[["Blixt","blixtwallet:lightning:"],["BlueWallet","bluewallet:lightning:"],["Muun","muun:"],["Phoenix","phoenix:lightning:"],["ZEUS","zeusln:"]];function so(t,e,n){return t&e^~t&n}function ao(t,e,n){return t&e^t&n^e&n}var Nt=class{blockLen;outputLen;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(e,n,i,o){this.blockLen=e,this.outputLen=n,this.padOffset=i,this.isLE=o,this.buffer=new Uint8Array(e),this.view=St(this.buffer)}update(e){xn(this),H(e);let{view:n,buffer:i,blockLen:o}=this,r=e.length;for(let s=0;s<r;){let a=Math.min(o-this.pos,r-s);if(a===o){let c=St(e);for(;o<=r-s;s+=o)this.process(c,s);continue}i.set(e.subarray(s,s+a),this.pos),this.pos+=a,s+=a,this.pos===o&&(this.process(n,0),this.pos=0)}return this.length+=e.length,this.roundClean(),this}digestInto(e){xn(this),$i(e,this),this.finished=!0;let{buffer:n,view:i,blockLen:o,isLE:r}=this,{pos:s}=this;n[s++]=128,at(this.buffer.subarray(s)),this.padOffset>o-s&&(this.process(i,0),s=0);for(let u=s;u<o;u++)n[u]=0;i.setBigUint64(o-8,BigInt(this.length*8),r),this.process(i,0);let a=St(e),c=this.outputLen;if(c%4)throw new Error("_sha2: outputLen must be aligned to 32bit");let l=c/4,h=this.get();if(l>h.length)throw new Error("_sha2: outputLen bigger than state");for(let u=0;u<l;u++)a.setUint32(4*u,h[u],r)}digest(){let{buffer:e,outputLen:n}=this;this.digestInto(e);let i=e.slice(0,n);return this.destroy(),i}_cloneInto(e){e||=new this.constructor,e.set(...this.get());let{blockLen:n,buffer:i,length:o,finished:r,destroyed:s,pos:a}=this;return e.destroyed=s,e.finished=r,e.length=o,e.pos=a,o%n&&e.buffer.set(i),e}clone(){return this._cloneInto()}},pe=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]);var ys=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),we=new Uint32Array(64),Hn=class extends Nt{constructor(e){super(64,e,8,!1)}get(){let{A:e,B:n,C:i,D:o,E:r,F:s,G:a,H:c}=this;return[e,n,i,o,r,s,a,c]}set(e,n,i,o,r,s,a,c){this.A=e|0,this.B=n|0,this.C=i|0,this.D=o|0,this.E=r|0,this.F=s|0,this.G=a|0,this.H=c|0}process(e,n){for(let u=0;u<16;u++,n+=4)we[u]=e.getUint32(n,!1);for(let u=16;u<64;u++){let p=we[u-15],f=we[u-2],m=se(p,7)^se(p,18)^p>>>3,b=se(f,17)^se(f,19)^f>>>10;we[u]=b+we[u-7]+m+we[u-16]|0}let{A:i,B:o,C:r,D:s,E:a,F:c,G:l,H:h}=this;for(let u=0;u<64;u++){let p=se(a,6)^se(a,11)^se(a,25),f=h+p+so(a,c,l)+ys[u]+we[u]|0,b=(se(i,2)^se(i,13)^se(i,22))+ao(i,o,r)|0;h=l,l=c,c=a,a=s+f|0,s=r,r=o,o=i,i=f+b|0}i=i+this.A|0,o=o+this.B|0,r=r+this.C|0,s=s+this.D|0,a=a+this.E|0,c=c+this.F|0,l=l+this.G|0,h=h+this.H|0,this.set(i,o,r,s,a,c,l,h)}roundClean(){at(we)}destroy(){this.set(0,0,0,0,0,0,0,0),at(this.buffer)}},zn=class extends Hn{A=pe[0]|0;B=pe[1]|0;C=pe[2]|0;D=pe[3]|0;E=pe[4]|0;F=pe[5]|0;G=pe[6]|0;H=pe[7]|0;constructor(){super(32)}};var Re=qi(()=>new zn,Vi(1));var Zn=BigInt(0),Un=BigInt(1);function $n(t,e=""){if(typeof t!="boolean"){let n=e&&`"${e}" `;throw new Error(n+"expected boolean, got type="+typeof t)}return t}function ws(t){if(typeof t=="bigint"){if(!vs(t))throw new Error("positive bigint expected, got "+t)}else Oe(t);return t}function co(t){if(typeof t!="string")throw new Error("hex string expected, got "+typeof t);return t===""?Zn:BigInt("0x"+t)}function Ze(t){return co(I(t))}function Dn(t){return co(I(xs(H(t)).reverse()))}function Bt(t,e){Oe(e),t=ws(t);let n=_(t.toString(16).padStart(e*2,"0"));if(n.length!==e)throw new Error("number too large");return n}function qn(t,e){return Bt(t,e).reverse()}function xs(t){return Uint8Array.from(t)}function lo(t){return Uint8Array.from(t,(e,n)=>{let i=e.charCodeAt(0);if(e.length!==1||i>127)throw new Error(`string contains non-ASCII character "${t[n]}" with code ${i} at position ${n}`);return i})}var vs=t=>typeof t=="bigint"&&Zn<=t;function Vn(t){let e;for(e=0;t>Zn;t>>=Un,e+=1);return e}var Mt=t=>(Un<<BigInt(t))-Un;function It(t,e={},n={}){if(!t||typeof t!="object")throw new Error("expected valid options object");function i(r,s,a){let c=t[r];if(a&&c===void 0)return;let l=typeof c;if(l!==s||c===null)throw new Error(`param "${r}" is invalid: expected ${s}, got ${l}`)}let o=(r,s)=>Object.entries(r).forEach(([a,c])=>i(a,c,s));o(e,!1),o(n,!0)}function Wn(t){let e=new WeakMap;return(n,...i)=>{let o=e.get(n);if(o!==void 0)return o;let r=t(n,...i);return e.set(n,r),r}}var V=BigInt(0),D=BigInt(1),Le=BigInt(2),fo=BigInt(3),po=BigInt(4),mo=BigInt(5),Es=BigInt(7),go=BigInt(8),ks=BigInt(9),bo=BigInt(16);function ae(t,e){let n=t%e;return n>=V?n:e+n}function Y(t,e,n){let i=t;for(;e-- >V;)i*=i,i%=n;return i}function ho(t,e){if(t===V)throw new Error("invert: expected non-zero number");if(e<=V)throw new Error("invert: expected positive modulus, got "+e);let n=ae(t,e),i=e,o=V,r=D,s=D,a=V;for(;n!==V;){let l=i/n,h=i%n,u=o-s*l,p=r-a*l;i=n,n=h,o=s,r=a,s=u,a=p}if(i!==D)throw new Error("invert: does not exist");return ae(o,e)}function Fn(t,e,n){if(!t.eql(t.sqr(e),n))throw new Error("Cannot find square root")}function yo(t,e){let n=(t.ORDER+D)/po,i=t.pow(e,n);return Fn(t,i,e),i}function Ss(t,e){let n=(t.ORDER-mo)/go,i=t.mul(e,Le),o=t.pow(i,n),r=t.mul(e,o),s=t.mul(t.mul(r,Le),o),a=t.mul(r,t.sub(s,t.ONE));return Fn(t,a,e),a}function As(t){let e=$e(t),n=wo(t),i=n(e,e.neg(e.ONE)),o=n(e,i),r=n(e,e.neg(i)),s=(t+Es)/bo;return(a,c)=>{let l=a.pow(c,s),h=a.mul(l,i),u=a.mul(l,o),p=a.mul(l,r),f=a.eql(a.sqr(h),c),m=a.eql(a.sqr(u),c);l=a.cmov(l,h,f),h=a.cmov(p,u,m);let b=a.eql(a.sqr(h),c),x=a.cmov(l,h,b);return Fn(a,x,c),x}}function wo(t){if(t<fo)throw new Error("sqrt is not defined for small field");let e=t-D,n=0;for(;e%Le===V;)e/=Le,n++;let i=Le,o=$e(t);for(;uo(o,i)===1;)if(i++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(n===1)return yo;let r=o.pow(i,e),s=(e+D)/Le;return function(c,l){if(c.is0(l))return l;if(uo(c,l)!==1)throw new Error("Cannot find square root");let h=n,u=c.mul(c.ONE,r),p=c.pow(l,e),f=c.pow(l,s);for(;!c.eql(p,c.ONE);){if(c.is0(p))return c.ZERO;let m=1,b=c.sqr(p);for(;!c.eql(b,c.ONE);)if(m++,b=c.sqr(b),m===h)throw new Error("Cannot find square root");let x=D<<BigInt(h-m-1),B=c.pow(u,x);h=m,u=c.sqr(B),p=c.mul(p,u),f=c.mul(f,B)}return f}}function Ts(t){return t%po===fo?yo:t%go===mo?Ss:t%bo===ks?As(t):wo(t)}var Rs=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function xo(t){let e={ORDER:"bigint",BYTES:"number",BITS:"number"},n=Rs.reduce((i,o)=>(i[o]="function",i),e);return It(t,n),t}function Ls(t,e,n){if(n<V)throw new Error("invalid exponent, negatives unsupported");if(n===V)return t.ONE;if(n===D)return e;let i=t.ONE,o=e;for(;n>V;)n&D&&(i=t.mul(i,o)),o=t.sqr(o),n>>=D;return i}function Kn(t,e,n=!1){let i=new Array(e.length).fill(n?t.ZERO:void 0),o=e.reduce((s,a,c)=>t.is0(a)?s:(i[c]=s,t.mul(s,a)),t.ONE),r=t.inv(o);return e.reduceRight((s,a,c)=>t.is0(a)?s:(i[c]=t.mul(s,i[c]),t.mul(s,a)),r),i}function uo(t,e){let n=(t.ORDER-D)/Le,i=t.pow(e,n),o=t.eql(i,t.ONE),r=t.eql(i,t.ZERO),s=t.eql(i,t.neg(t.ONE));if(!o&&!r&&!s)throw new Error("invalid Legendre symbol result");return o?1:r?0:-1}function Cs(t,e){e!==void 0&&Oe(e);let n=e!==void 0?e:t.toString(2).length,i=Math.ceil(n/8);return{nBitLength:n,nByteLength:i}}var jn=class{ORDER;BITS;BYTES;isLE;ZERO=V;ONE=D;_lengths;_sqrt;_mod;constructor(e,n={}){if(e<=V)throw new Error("invalid field: expected ORDER > 0, got "+e);let i;this.isLE=!1,n!=null&&typeof n=="object"&&(typeof n.BITS=="number"&&(i=n.BITS),typeof n.sqrt=="function"&&(this.sqrt=n.sqrt),typeof n.isLE=="boolean"&&(this.isLE=n.isLE),n.allowedLengths&&(this._lengths=n.allowedLengths?.slice()),typeof n.modFromBytes=="boolean"&&(this._mod=n.modFromBytes));let{nBitLength:o,nByteLength:r}=Cs(e,i);if(r>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=e,this.BITS=o,this.BYTES=r,this._sqrt=void 0,Object.preventExtensions(this)}create(e){return ae(e,this.ORDER)}isValid(e){if(typeof e!="bigint")throw new Error("invalid field element: expected bigint, got "+typeof e);return V<=e&&e<this.ORDER}is0(e){return e===V}isValidNot0(e){return!this.is0(e)&&this.isValid(e)}isOdd(e){return(e&D)===D}neg(e){return ae(-e,this.ORDER)}eql(e,n){return e===n}sqr(e){return ae(e*e,this.ORDER)}add(e,n){return ae(e+n,this.ORDER)}sub(e,n){return ae(e-n,this.ORDER)}mul(e,n){return ae(e*n,this.ORDER)}pow(e,n){return Ls(this,e,n)}div(e,n){return ae(e*ho(n,this.ORDER),this.ORDER)}sqrN(e){return e*e}addN(e,n){return e+n}subN(e,n){return e-n}mulN(e,n){return e*n}inv(e){return ho(e,this.ORDER)}sqrt(e){return this._sqrt||(this._sqrt=Ts(this.ORDER)),this._sqrt(this,e)}toBytes(e){return this.isLE?qn(e,this.BYTES):Bt(e,this.BYTES)}fromBytes(e,n=!1){H(e);let{_lengths:i,BYTES:o,isLE:r,ORDER:s,_mod:a}=this;if(i){if(!i.includes(e.length)||e.length>o)throw new Error("Field.fromBytes: expected "+i+" bytes, got "+e.length);let l=new Uint8Array(o);l.set(e,r?0:l.length-e.length),e=l}if(e.length!==o)throw new Error("Field.fromBytes: expected "+o+" bytes, got "+e.length);let c=r?Dn(e):Ze(e);if(a&&(c=ae(c,s)),!n&&!this.isValid(c))throw new Error("invalid field element: outside of range 0..ORDER");return c}invertBatch(e){return Kn(this,e)}cmov(e,n,i){return i?n:e}};function $e(t,e={}){return new jn(t,e)}function vo(t){if(typeof t!="bigint")throw new Error("field order must be bigint");let e=t.toString(2).length;return Math.ceil(e/8)}function Ps(t){let e=vo(t);return e+Math.ceil(e/2)}function Eo(t,e,n=!1){H(t);let i=t.length,o=vo(e),r=Ps(e);if(i<16||i<r||i>1024)throw new Error("expected "+r+"-1024 bytes of input, got "+i);let s=n?Dn(t):Ze(t),a=ae(s,e-D)+D;return n?qn(a,o):Bt(a,o)}var De=BigInt(0),Ce=BigInt(1);function ht(t,e){let n=e.negate();return t?n:e}function Jn(t,e){let n=Kn(t.Fp,e.map(i=>i.Z));return e.map((i,o)=>t.fromAffine(i.toAffine(n[o])))}function To(t,e){if(!Number.isSafeInteger(t)||t<=0||t>e)throw new Error("invalid window size, expected [1.."+e+"], got W="+t)}function Gn(t,e){To(t,e);let n=Math.ceil(e/t)+1,i=2**(t-1),o=2**t,r=Mt(t),s=BigInt(t);return{windows:n,windowSize:i,mask:r,maxNumber:o,shiftBy:s}}function ko(t,e,n){let{windowSize:i,mask:o,maxNumber:r,shiftBy:s}=n,a=Number(t&o),c=t>>s;a>i&&(a-=r,c+=Ce);let l=e*i,h=l+Math.abs(a)-1,u=a===0,p=a<0,f=e%2!==0;return{nextN:c,offset:h,isZero:u,isNeg:p,isNegF:f,offsetF:l}}var Yn=new WeakMap,Ro=new WeakMap;function Xn(t){return Ro.get(t)||1}function So(t){if(t!==De)throw new Error("invalid wNAF")}var _t=class{BASE;ZERO;Fn;bits;constructor(e,n){this.BASE=e.BASE,this.ZERO=e.ZERO,this.Fn=e.Fn,this.bits=n}_unsafeLadder(e,n,i=this.ZERO){let o=e;for(;n>De;)n&Ce&&(i=i.add(o)),o=o.double(),n>>=Ce;return i}precomputeWindow(e,n){let{windows:i,windowSize:o}=Gn(n,this.bits),r=[],s=e,a=s;for(let c=0;c<i;c++){a=s,r.push(a);for(let l=1;l<o;l++)a=a.add(s),r.push(a);s=a.double()}return r}wNAF(e,n,i){if(!this.Fn.isValid(i))throw new Error("invalid scalar");let o=this.ZERO,r=this.BASE,s=Gn(e,this.bits);for(let a=0;a<s.windows;a++){let{nextN:c,offset:l,isZero:h,isNeg:u,isNegF:p,offsetF:f}=ko(i,a,s);i=c,h?r=r.add(ht(p,n[f])):o=o.add(ht(u,n[l]))}return So(i),{p:o,f:r}}wNAFUnsafe(e,n,i,o=this.ZERO){let r=Gn(e,this.bits);for(let s=0;s<r.windows&&i!==De;s++){let{nextN:a,offset:c,isZero:l,isNeg:h}=ko(i,s,r);if(i=a,!l){let u=n[c];o=o.add(h?u.negate():u)}}return So(i),o}getPrecomputes(e,n,i){let o=Yn.get(n);return o||(o=this.precomputeWindow(n,e),e!==1&&(typeof i=="function"&&(o=i(o)),Yn.set(n,o))),o}cached(e,n,i){let o=Xn(e);return this.wNAF(o,this.getPrecomputes(o,e,i),n)}unsafe(e,n,i,o){let r=Xn(e);return r===1?this._unsafeLadder(e,n,o):this.wNAFUnsafe(r,this.getPrecomputes(r,e,i),n,o)}createCache(e,n){To(n,this.bits),Ro.set(e,n),Yn.delete(e)}hasCache(e){return Xn(e)!==1}};function Lo(t,e,n,i){let o=e,r=t.ZERO,s=t.ZERO;for(;n>De||i>De;)n&Ce&&(r=r.add(o)),i&Ce&&(s=s.add(o)),o=o.double(),n>>=Ce,i>>=Ce;return{p1:r,p2:s}}function Ao(t,e,n){if(e){if(e.ORDER!==t)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return xo(e),e}else return $e(t,{isLE:n})}function Co(t,e,n={},i){if(i===void 0&&(i=t==="edwards"),!e||typeof e!="object")throw new Error(`expected valid ${t} CURVE object`);for(let c of["p","n","h"]){let l=e[c];if(!(typeof l=="bigint"&&l>De))throw new Error(`CURVE.${c} must be positive bigint`)}let o=Ao(e.p,n.Fp,i),r=Ao(e.n,n.Fn,i),a=["Gx","Gy","a",t==="weierstrass"?"b":"d"];for(let c of a)if(!o.isValid(e[c]))throw new Error(`CURVE.${c} must be valid field element of CURVE.Fp`);return e=Object.freeze(Object.assign({},e)),{CURVE:e,Fp:o,Fn:r}}function Qn(t,e){return function(i){let o=t(i);return{secretKey:o,publicKey:e(o)}}}var Po=(t,e)=>(t+(t>=0?e:-e)/Bs)/e;function Ns(t,e,n){let[[i,o],[r,s]]=e,a=Po(s*t,n),c=Po(-o*t,n),l=t-a*i-c*r,h=-a*o-c*s,u=l<ut,p=h<ut;u&&(l=-l),p&&(h=-h);let f=Mt(Math.ceil(Vn(n)/2))+Ht;if(l<ut||l>=f||h<ut||h>=f)throw new Error("splitScalar (endomorphism): failed, k="+t);return{k1neg:u,k1:l,k2neg:p,k2:h}}var ut=BigInt(0),Ht=BigInt(1),Bs=BigInt(2),Ot=BigInt(3),Ms=BigInt(4);function No(t,e={}){let n=Co("weierstrass",t,e),{Fp:i,Fn:o}=n,r=n.CURVE,{h:s,n:a}=r;It(e,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object"});let{endo:c}=e;if(c&&(!i.is0(r.a)||typeof c.beta!="bigint"||!Array.isArray(c.basises)))throw new Error('invalid endo: expected "beta": bigint and "basises": array');let l=_s(i,o);function h(){if(!i.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function u(C,g,w){let{x:E,y:k}=g.toAffine(),P=i.toBytes(E);if($n(w,"isCompressed"),w){h();let R=!i.isOdd(k);return de(Is(R),P)}else return de(Uint8Array.of(4),P,i.toBytes(k))}function p(C){H(C,void 0,"Point");let{publicKey:g,publicKeyUncompressed:w}=l,E=C.length,k=C[0],P=C.subarray(1);if(E===g&&(k===2||k===3)){let R=i.fromBytes(P);if(!i.isValid(R))throw new Error("bad point: is not on curve, wrong x");let S=b(R),v;try{v=i.sqrt(S)}catch(J){let U=J instanceof Error?": "+J.message:"";throw new Error("bad point: is not on curve, sqrt error"+U)}h();let A=i.isOdd(v);return(k&1)===1!==A&&(v=i.neg(v)),{x:R,y:v}}else if(E===w&&k===4){let R=i.BYTES,S=i.fromBytes(P.subarray(0,R)),v=i.fromBytes(P.subarray(R,R*2));if(!x(S,v))throw new Error("bad point: is not on curve");return{x:S,y:v}}else throw new Error(`bad point: got length ${E}, expected compressed=${g} or uncompressed=${w}`)}let f=e.toBytes||u,m=e.fromBytes||p;function b(C){let g=i.sqr(C),w=i.mul(g,C);return i.add(i.add(w,i.mul(C,r.a)),r.b)}function x(C,g){let w=i.sqr(g),E=b(C);return i.eql(w,E)}if(!x(r.Gx,r.Gy))throw new Error("bad curve params: generator point");let B=i.mul(i.pow(r.a,Ot),Ms),y=i.mul(i.sqr(r.b),BigInt(27));if(i.is0(i.add(B,y)))throw new Error("bad curve params: a or b");function O(C,g,w=!1){if(!i.isValid(g)||w&&i.is0(g))throw new Error(`bad point coordinate ${C}`);return g}function Te(C){if(!(C instanceof M))throw new Error("Weierstrass Point expected")}function vt(C){if(!c||!c.basises)throw new Error("no endo");return Ns(C,c.basises,o.ORDER)}let Et=Wn((C,g)=>{let{X:w,Y:E,Z:k}=C;if(i.eql(k,i.ONE))return{x:w,y:E};let P=C.is0();g==null&&(g=P?i.ONE:i.inv(k));let R=i.mul(w,g),S=i.mul(E,g),v=i.mul(k,g);if(P)return{x:i.ZERO,y:i.ZERO};if(!i.eql(v,i.ONE))throw new Error("invZ was invalid");return{x:R,y:S}}),ns=Wn(C=>{if(C.is0()){if(e.allowInfinityPoint&&!i.is0(C.Y))return;throw new Error("bad point: ZERO")}let{x:g,y:w}=C.toAffine();if(!i.isValid(g)||!i.isValid(w))throw new Error("bad point: x or y not field elements");if(!x(g,w))throw new Error("bad point: equation left != right");if(!C.isTorsionFree())throw new Error("bad point: not in prime-order subgroup");return!0});function Ni(C,g,w,E,k){return w=new M(i.mul(w.X,C),w.Y,w.Z),g=ht(E,g),w=ht(k,w),g.add(w)}class M{static BASE=new M(r.Gx,r.Gy,i.ONE);static ZERO=new M(i.ZERO,i.ONE,i.ZERO);static Fp=i;static Fn=o;X;Y;Z;constructor(g,w,E){this.X=O("x",g),this.Y=O("y",w,!0),this.Z=O("z",E),Object.freeze(this)}static CURVE(){return r}static fromAffine(g){let{x:w,y:E}=g||{};if(!g||!i.isValid(w)||!i.isValid(E))throw new Error("invalid affine point");if(g instanceof M)throw new Error("projective point not allowed");return i.is0(w)&&i.is0(E)?M.ZERO:new M(w,E,i.ONE)}static fromBytes(g){let w=M.fromAffine(m(H(g,void 0,"point")));return w.assertValidity(),w}static fromHex(g){return M.fromBytes(_(g))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(g=8,w=!0){return st.createCache(this,g),w||this.multiply(Ot),this}assertValidity(){ns(this)}hasEvenY(){let{y:g}=this.toAffine();if(!i.isOdd)throw new Error("Field doesn't support isOdd");return!i.isOdd(g)}equals(g){Te(g);let{X:w,Y:E,Z:k}=this,{X:P,Y:R,Z:S}=g,v=i.eql(i.mul(w,S),i.mul(P,k)),A=i.eql(i.mul(E,S),i.mul(R,k));return v&&A}negate(){return new M(this.X,i.neg(this.Y),this.Z)}double(){let{a:g,b:w}=r,E=i.mul(w,Ot),{X:k,Y:P,Z:R}=this,S=i.ZERO,v=i.ZERO,A=i.ZERO,L=i.mul(k,k),J=i.mul(P,P),U=i.mul(R,R),N=i.mul(k,P);return N=i.add(N,N),A=i.mul(k,R),A=i.add(A,A),S=i.mul(g,A),v=i.mul(E,U),v=i.add(S,v),S=i.sub(J,v),v=i.add(J,v),v=i.mul(S,v),S=i.mul(N,S),A=i.mul(E,A),U=i.mul(g,U),N=i.sub(L,U),N=i.mul(g,N),N=i.add(N,A),A=i.add(L,L),L=i.add(A,L),L=i.add(L,U),L=i.mul(L,N),v=i.add(v,L),U=i.mul(P,R),U=i.add(U,U),L=i.mul(U,N),S=i.sub(S,L),A=i.mul(U,J),A=i.add(A,A),A=i.add(A,A),new M(S,v,A)}add(g){Te(g);let{X:w,Y:E,Z:k}=this,{X:P,Y:R,Z:S}=g,v=i.ZERO,A=i.ZERO,L=i.ZERO,J=r.a,U=i.mul(r.b,Ot),N=i.mul(w,P),oe=i.mul(E,R),re=i.mul(k,S),Me=i.add(w,E),q=i.add(P,R);Me=i.mul(Me,q),q=i.add(N,oe),Me=i.sub(Me,q),q=i.add(w,k);let ce=i.add(P,S);return q=i.mul(q,ce),ce=i.add(N,re),q=i.sub(q,ce),ce=i.add(E,k),v=i.add(R,S),ce=i.mul(ce,v),v=i.add(oe,re),ce=i.sub(ce,v),L=i.mul(J,q),v=i.mul(U,re),L=i.add(v,L),v=i.sub(oe,L),L=i.add(oe,L),A=i.mul(v,L),oe=i.add(N,N),oe=i.add(oe,N),re=i.mul(J,re),q=i.mul(U,q),oe=i.add(oe,re),re=i.sub(N,re),re=i.mul(J,re),q=i.add(q,re),N=i.mul(oe,q),A=i.add(A,N),N=i.mul(ce,q),v=i.mul(Me,v),v=i.sub(v,N),N=i.mul(Me,oe),L=i.mul(ce,L),L=i.add(L,N),new M(v,A,L)}subtract(g){return this.add(g.negate())}is0(){return this.equals(M.ZERO)}multiply(g){let{endo:w}=e;if(!o.isValidNot0(g))throw new Error("invalid scalar: out of range");let E,k,P=R=>st.cached(this,R,S=>Jn(M,S));if(w){let{k1neg:R,k1:S,k2neg:v,k2:A}=vt(g),{p:L,f:J}=P(S),{p:U,f:N}=P(A);k=J.add(N),E=Ni(w.beta,L,U,R,v)}else{let{p:R,f:S}=P(g);E=R,k=S}return Jn(M,[E,k])[0]}multiplyUnsafe(g){let{endo:w}=e,E=this;if(!o.isValid(g))throw new Error("invalid scalar: out of range");if(g===ut||E.is0())return M.ZERO;if(g===Ht)return E;if(st.hasCache(this))return this.multiply(g);if(w){let{k1neg:k,k1:P,k2neg:R,k2:S}=vt(g),{p1:v,p2:A}=Lo(M,E,P,S);return Ni(w.beta,v,A,k,R)}else return st.unsafe(E,g)}toAffine(g){return Et(this,g)}isTorsionFree(){let{isTorsionFree:g}=e;return s===Ht?!0:g?g(M,this):st.unsafe(this,a).is0()}clearCofactor(){let{clearCofactor:g}=e;return s===Ht?this:g?g(M,this):this.multiplyUnsafe(s)}isSmallOrder(){return this.multiplyUnsafe(s).is0()}toBytes(g=!0){return $n(g,"isCompressed"),this.assertValidity(),f(M,this,g)}toHex(g=!0){return I(this.toBytes(g))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}}let Bi=o.BITS,st=new _t(M,e.endo?Math.ceil(Bi/2):Bi);return M.BASE.precompute(8),M}function Is(t){return Uint8Array.of(t?2:3)}function _s(t,e){return{secretKey:e.BYTES,publicKey:1+t.BYTES,publicKeyUncompressed:1+2*t.BYTES,publicKeyHasPrefix:!0,signature:2*e.BYTES}}var Zt={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},Os={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]},Hs=BigInt(0),ei=BigInt(2);function zs(t){let e=Zt.p,n=BigInt(3),i=BigInt(6),o=BigInt(11),r=BigInt(22),s=BigInt(23),a=BigInt(44),c=BigInt(88),l=t*t*t%e,h=l*l*t%e,u=Y(h,n,e)*h%e,p=Y(u,n,e)*h%e,f=Y(p,ei,e)*l%e,m=Y(f,o,e)*f%e,b=Y(m,r,e)*m%e,x=Y(b,a,e)*b%e,B=Y(x,c,e)*x%e,y=Y(B,a,e)*b%e,O=Y(y,n,e)*h%e,Te=Y(O,s,e)*m%e,vt=Y(Te,i,e)*l%e,Et=Y(vt,ei,e);if(!zt.eql(zt.sqr(Et),t))throw new Error("Cannot find square root");return Et}var zt=$e(Zt.p,{sqrt:zs}),qe=No(Zt,{Fp:zt,endo:Os});var Bo={};function Ut(t,...e){let n=Bo[t];if(n===void 0){let i=Re(lo(t));n=de(i,i),Bo[t]=n}return Re(de(n,...e))}var ni=t=>t.toBytes(!0).slice(1),ii=t=>t%ei===Hs;function ti(t){let{Fn:e,BASE:n}=qe,i=e.fromBytes(t),o=n.multiply(i);return{scalar:ii(o.y)?i:e.neg(i),bytes:ni(o)}}function Io(t){let e=zt;if(!e.isValidNot0(t))throw new Error("invalid x: Fail if x \u2265 p");let n=e.create(t*t),i=e.create(n*t+BigInt(7)),o=e.sqrt(i);ii(o)||(o=e.neg(o));let r=qe.fromAffine({x:t,y:o});return r.assertValidity(),r}var ft=Ze;function _o(...t){return qe.Fn.create(ft(Ut("BIP0340/challenge",...t)))}function Mo(t){return ti(t).bytes}function Us(t,e,n=ct(32)){let{Fn:i}=qe,o=H(t,void 0,"message"),{bytes:r,scalar:s}=ti(e),a=H(n,32,"auxRand"),c=i.toBytes(s^ft(Ut("BIP0340/aux",a))),l=Ut("BIP0340/nonce",c,r,o),{bytes:h,scalar:u}=ti(l),p=_o(h,r,o),f=new Uint8Array(64);if(f.set(h,0),f.set(i.toBytes(i.create(u+p*s)),32),!Oo(f,o,r))throw new Error("sign: Invalid signature produced");return f}function Oo(t,e,n){let{Fp:i,Fn:o,BASE:r}=qe,s=H(t,64,"signature"),a=H(e,void 0,"message"),c=H(n,32,"publicKey");try{let l=Io(ft(c)),h=ft(s.subarray(0,32));if(!i.isValidNot0(h))return!1;let u=ft(s.subarray(32,64));if(!o.isValidNot0(u))return!1;let p=_o(o.toBytes(h),ni(l),a),f=r.multiplyUnsafe(u).add(l.multiplyUnsafe(o.neg(p))),{x:m,y:b}=f.toAffine();return!(f.is0()||!ii(b)||m!==h)}catch{return!1}}var te=(()=>{let n=(i=ct(48))=>Eo(i,Zt.n);return{keygen:Qn(n,Mo),getPublicKey:Mo,sign:Us,verify:Oo,Point:qe,utils:{randomSecretKey:n,taggedHash:Ut,lift_x:Io,pointToBytes:ni},lengths:{secretKey:32,publicKey:32,publicKeyHasPrefix:!1,signature:64,seed:48}}})();var nd=new TextDecoder("utf-8"),Zs=new TextEncoder;function $s(t){if(t.length!==64)return!1;for(let e=0;e<64;e++){let n=t.charCodeAt(e);if(isNaN(n)||n<48||n>102||n>57&&n<97)return!1}return!0}var Ve=Symbol("verified"),Ds=t=>t instanceof Object;function qs(t){if(!Ds(t)||typeof t.kind!="number"||typeof t.content!="string"||typeof t.created_at!="number"||typeof t.pubkey!="string"||!$s(t.pubkey)||!Array.isArray(t.tags))return!1;for(let e=0;e<t.tags.length;e++){let n=t.tags[e];if(!Array.isArray(n))return!1;for(let i=0;i<n.length;i++)if(typeof n[i]!="string")return!1}return!0}var Vs=class{generateSecretKey(){return te.utils.randomSecretKey()}getPublicKey(t){return I(te.getPublicKey(t))}finalizeEvent(t,e){let n=t;return n.pubkey=I(te.getPublicKey(e)),n.id=oi(n),n.sig=I(te.sign(_(oi(n)),e)),n[Ve]=!0,n}verifyEvent(t){if(typeof t[Ve]=="boolean")return t[Ve];try{let e=oi(t);if(e!==t.id)return t[Ve]=!1,!1;let n=te.verify(_(t.sig),_(e),_(t.pubkey));return t[Ve]=n,n}catch{return t[Ve]=!1,!1}}};function Ws(t){if(!qs(t))throw new Error("can't serialize event with wrong or missing properties");return JSON.stringify([0,t.pubkey,t.created_at,t.kind,t.tags,t.content])}function oi(t){let e=Re(Zs.encode(Ws(t)));return I(e)}var $t=new Vs,Ho=$t.generateSecretKey,od=$t.getPublicKey,zo=$t.finalizeEvent,ri=$t.verifyEvent;var js={titleTo:t=>`To ${t}`,close:"Close",back:"Back",zap:"Send a Zap",zapShort:"Zap",zapAmount:t=>`Send ${t} sats`,received:"Received Zaps",openList:"Open the list of Zaps",loading:"Loading...",empty:["No Zaps yet!","Send the first Zap!"],more:"Show more",showing:t=>`Showing ${t} Zaps`,noneVerified:"No Zaps could be verified yet.",openUnverified:"See the unverified Zaps",unreachable:"Couldn't reach the relays.",retry:"Try again",anonymousSender:"anonymous",nameless:"nameless",unverified:"unverified",unverifiedHint:"This can't be shown to come from the recipient's current wallet. It may be from a wallet they used before, for somebody else, or fake.",openPost:"Open the zapped post",sendTo:"To",you:"You",preview:"This is how it will look",extensionAccount:"Extension account",showName:"Show my name",logIn:"Log in to show my name",change:"Change",changeAccount:"Change the account",amount:"Amount in sats",pickAmount:"Pick an amount",comment:"Comment (optional)",anonymous:"Zap anonymously",publicNamed:"Anyone will be able to see your name, the amount and your comment.",publicAnonymous:"Your name won't be shown. Anyone will be able to see the amount and your comment.",approveInApp:"Approve it in your signer app",approveInNosskey:"Approve it in Nosskey",split:t=>`This post asks to split Zaps between ${t} people. This Zap will go to the author alone.`,doubts:{contact:"The relay names this account as its contact. That may not be where its operator wants to receive money, so check who it is first.",otherAdmin:"This Zap goes to somebody other than the administrator that the relay names. Check who it is first.",unknownAdmin:"It couldn't be checked whether this account runs the relay. Check who it is first."},checkingRecipient:"Checking the recipient...",confirmContact:"Zap this account",gettingInvoice:"Getting an invoice...",wholeSats:"Enter a whole number of sats.",range:(t,e)=>`The recipient's wallet accepts ${t} to ${e} sats.`,payment:"Payment",payTo:t=>`to ${t}`,waiting:"Waiting for the payment... If you have paid already, you can close this. Don't pay again.",copy:"Copy invoice",copied:"Copied!",copyFailed:"Couldn't copy",browserWallet:"Pay with the browser wallet",browserWalletFailed:"The browser wallet didn't pay. You can pay with the QR code instead.",wallet:"Lightning wallet",defaultWallet:"Default wallet",otherWallet:"Another wallet",openWallet:"Open wallet",sent:"Payment sent. Waiting for the Zap to arrive...",arrived:"Your Zap has arrived",errors:{noPost:"Couldn't find the post to zap on the relays.",noRecipient:"This page doesn't say who receives its Zaps, so there is nobody to zap.",relayUnreachable:"Couldn't read the relay's information, so there is nobody to zap.",noRelayContact:"The relay doesn't say whose it is, so there is nobody to zap.",noProfile:"Couldn't find the recipient's profile on the relays.",noAddress:"The recipient has no Lightning address, so they can't receive Zaps.",walletUnreachable:"Couldn't reach the recipient's Lightning wallet.",zapsUnsupported:"The recipient's wallet doesn't support Zaps.",walletInvalid:"The recipient's wallet sent an invalid answer.",walletRefused:"The recipient's wallet refused the request.",wrongAmount:"The recipient's wallet sent an invoice for a different amount, so it isn't shown.",notAZap:"The recipient's wallet returned a plain payment invoice instead of a Zap, so it isn't shown.",notSigned:"The Zap wasn't signed. Try again, or send it anonymously.",badSignature:"The signature that came back is invalid."},unknownError:"Something went wrong. Please try again."},Fs={titleTo:t=>`${t} \u3078\u306EZap`,close:"\u9589\u3058\u308B",back:"\u623B\u308B",zap:"Zap\u3092\u9001\u308B",zapShort:"Zap",zapAmount:t=>`${t} sats\u3092\u9001\u308B`,received:"\u5C4A\u3044\u305FZap",openList:"Zap\u306E\u4E00\u89A7\u3092\u958B\u304F",loading:"\u8AAD\u307F\u8FBC\u307F\u4E2D...",empty:["\u307E\u3060Zap\u304C\u3042\u308A\u307E\u305B\u3093","\u6700\u521D\u306EZap\u3092\u9001\u308D\u3046\uFF01"],more:"\u3082\u3063\u3068\u898B\u308B",showing:t=>`${t}\u4EF6\u306EZap\u3092\u8868\u793A\u3057\u3066\u3044\u307E\u3059`,noneVerified:"\u78BA\u8A8D\u3067\u304D\u305FZap\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093\u3002",openUnverified:"\u672A\u78BA\u8A8D\u306EZap\u3092\u898B\u308B",unreachable:"\u30EA\u30EC\u30FC\u306B\u3064\u306A\u304C\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",retry:"\u3082\u3046\u4E00\u5EA6\u8A66\u3059",anonymousSender:"\u533F\u540D",nameless:"\u540D\u524D\u306A\u3057",unverified:"\u672A\u78BA\u8A8D",unverifiedHint:"\u53D7\u53D6\u4EBA\u304C\u4ECA\u4F7F\u3063\u3066\u3044\u308B\u30A6\u30A9\u30EC\u30C3\u30C8\u304B\u3089\u51FA\u305F\u3082\u306E\u3060\u3068\u78BA\u8A8D\u3067\u304D\u307E\u305B\u3093\u3002\u4EE5\u524D\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3084\u5225\u306E\u4EBA\u306B\u5C4A\u3044\u305F\u3082\u306E\u304B\u3001\u507D\u306EZap\u306E\u53EF\u80FD\u6027\u304C\u3042\u308A\u307E\u3059\u3002",openPost:"Zap\u3055\u308C\u305F\u6295\u7A3F\u3092\u958B\u304F",sendTo:"\u9001\u308A\u5148",you:"\u3042\u306A\u305F",preview:"\u3053\u3046\u8868\u793A\u3055\u308C\u307E\u3059",extensionAccount:"\u62E1\u5F35\u6A5F\u80FD\u306E\u30A2\u30AB\u30A6\u30F3\u30C8",showName:"\u540D\u524D\u3092\u8868\u793A",logIn:"\u30ED\u30B0\u30A4\u30F3\u3057\u3066\u540D\u524D\u3092\u51FA\u3059",change:"\u5909\u66F4",changeAccount:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u5909\u66F4",amount:"\u91D1\u984D\uFF08sats\uFF09",pickAmount:"\u91D1\u984D\u3092\u9078\u3076",comment:"\u30B3\u30E1\u30F3\u30C8\uFF08\u4EFB\u610F\uFF09",anonymous:"\u533F\u540D\u3067\u9001\u308B",publicNamed:"\u3042\u306A\u305F\u306E\u540D\u524D\u3001\u91D1\u984D\u3001\u30B3\u30E1\u30F3\u30C8\u306F\u8AB0\u3067\u3082\u898B\u3089\u308C\u307E\u3059\u3002",publicAnonymous:"\u540D\u524D\u306F\u51FA\u307E\u305B\u3093\u3002\u91D1\u984D\u3068\u30B3\u30E1\u30F3\u30C8\u306F\u8AB0\u3067\u3082\u898B\u3089\u308C\u307E\u3059\u3002",approveInApp:"\u7F72\u540D\u30A2\u30D7\u30EA\u3067\u8A31\u53EF\u3057\u3066\u304F\u3060\u3055\u3044",approveInNosskey:"Nosskey\u3067\u8A31\u53EF\u3057\u3066\u304F\u3060\u3055\u3044",split:t=>`\u3053\u306E\u6295\u7A3F\u306FZap\u3092${t}\u4EBA\u3067\u5206\u3051\u308B\u8A2D\u5B9A\u3067\u3059\u304C\u3001\u3053\u306EZap\u306F\u6295\u7A3F\u8005\u3060\u3051\u306B\u5C4A\u304D\u307E\u3059\u3002`,doubts:{contact:"\u30EA\u30EC\u30FC\u304C\u9023\u7D61\u5148\u3068\u3057\u3066\u516C\u958B\u3057\u3066\u3044\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002\u904B\u55B6\u8005\u306E\u53D7\u53D6\u53E3\u3068\u306F\u9650\u3089\u306A\u3044\u306E\u3067\u3001\u5148\u306B\u8AB0\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304B\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",otherAdmin:"\u3053\u306EZap\u306F\u3001\u30EA\u30EC\u30FC\u304C\u516C\u958B\u3057\u3066\u3044\u308B\u7BA1\u7406\u8005\u3068\u306F\u5225\u306E\u4EBA\u306B\u5C4A\u304D\u307E\u3059\u3002\u5148\u306B\u8AB0\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304B\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",unknownAdmin:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u30EA\u30EC\u30FC\u306E\u7BA1\u7406\u8005\u304B\u3069\u3046\u304B\u3092\u78BA\u304B\u3081\u3089\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u5148\u306B\u8AB0\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304B\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002"},checkingRecipient:"\u53D7\u53D6\u4EBA\u3092\u78BA\u8A8D\u4E2D...",confirmContact:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u306B\u9001\u308B",gettingInvoice:"\u30A4\u30F3\u30DC\u30A4\u30B9\u3092\u53D6\u5F97\u4E2D...",wholeSats:"sats\u3092\u6574\u6570\u3067\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",range:(t,e)=>`\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304C\u53D7\u3051\u53D6\u308C\u308B\u306E\u306F${t}\u301C${e} sats\u3067\u3059\u3002`,payment:"\u652F\u6255\u3044",payTo:t=>`\u5B9B\u5148: ${t}`,waiting:"\u652F\u6255\u3044\u3092\u5F85\u3063\u3066\u3044\u307E\u3059... \u652F\u6255\u3044\u6E08\u307F\u306A\u3089\u9589\u3058\u3066\u304B\u307E\u3044\u307E\u305B\u3093\u3002\u3082\u3046\u4E00\u5EA6\u6255\u3046\u5FC5\u8981\u306F\u3042\u308A\u307E\u305B\u3093\u3002",copy:"\u30A4\u30F3\u30DC\u30A4\u30B9\u3092\u30B3\u30D4\u30FC",copied:"\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F",copyFailed:"\u30B3\u30D4\u30FC\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F",browserWallet:"\u30D6\u30E9\u30A6\u30B6\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3067\u6255\u3046",browserWalletFailed:"\u30D6\u30E9\u30A6\u30B6\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3067\u306F\u652F\u6255\u308F\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002QR\u30B3\u30FC\u30C9\u3067\u3082\u652F\u6255\u3048\u307E\u3059\u3002",wallet:"\u30E9\u30A4\u30C8\u30CB\u30F3\u30B0\u30A6\u30A9\u30EC\u30C3\u30C8",defaultWallet:"\u6A19\u6E96\u306E\u30A6\u30A9\u30EC\u30C3\u30C8",otherWallet:"\u307B\u304B\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3092\u9078\u3076",openWallet:"\u30A6\u30A9\u30EC\u30C3\u30C8\u3092\u958B\u304F",sent:"\u652F\u6255\u3044\u307E\u3057\u305F\u3002Zap\u304C\u5C4A\u304F\u306E\u3092\u5F85\u3063\u3066\u3044\u307E\u3059...",arrived:"Zap\u304C\u5C4A\u304D\u307E\u3057\u305F",errors:{noPost:"Zap\u3059\u308B\u6295\u7A3F\u304C\u30EA\u30EC\u30FC\u306B\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",noRecipient:"\u3053\u306E\u30DA\u30FC\u30B8\u306B\u306FZap\u306E\u53D7\u53D6\u4EBA\u304C\u8A2D\u5B9A\u3055\u308C\u3066\u3044\u306A\u3044\u305F\u3081\u3001\u9001\u308A\u5148\u304C\u3042\u308A\u307E\u305B\u3093\u3002",relayUnreachable:"\u30EA\u30EC\u30FC\u306E\u60C5\u5831\u3092\u8AAD\u3081\u306A\u3044\u305F\u3081\u3001Zap\u306E\u9001\u308A\u5148\u304C\u5206\u304B\u308A\u307E\u305B\u3093\u3002",noRelayContact:"\u30EA\u30EC\u30FC\u304C\u7BA1\u7406\u8005\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u516C\u958B\u3057\u3066\u3044\u306A\u3044\u305F\u3081\u3001Zap\u306E\u9001\u308A\u5148\u304C\u3042\u308A\u307E\u305B\u3093\u3002",noProfile:"\u53D7\u53D6\u4EBA\u306E\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u304C\u30EA\u30EC\u30FC\u306B\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",noAddress:"\u53D7\u53D6\u4EBA\u304C\u30E9\u30A4\u30C8\u30CB\u30F3\u30B0\u30A2\u30C9\u30EC\u30B9\u3092\u8A2D\u5B9A\u3057\u3066\u3044\u306A\u3044\u305F\u3081\u3001Zap\u3092\u9001\u308C\u307E\u305B\u3093\u3002",walletUnreachable:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306B\u3064\u306A\u304C\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",zapsUnsupported:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306FZap\u306B\u5BFE\u5FDC\u3057\u3066\u3044\u307E\u305B\u3093\u3002",walletInvalid:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304B\u3089\u6B63\u3057\u3044\u5FDC\u7B54\u304C\u3042\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",walletRefused:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306B\u65AD\u3089\u308C\u307E\u3057\u305F\u3002",wrongAmount:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304B\u3089\u9055\u3046\u91D1\u984D\u306E\u30A4\u30F3\u30DC\u30A4\u30B9\u304C\u5C4A\u3044\u305F\u305F\u3081\u3001\u8868\u793A\u3057\u307E\u305B\u3093\u3002",notAZap:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304CZap\u3067\u306F\u306A\u3044\u901A\u5E38\u306E\u30A4\u30F3\u30DC\u30A4\u30B9\u3092\u8FD4\u3057\u305F\u305F\u3081\u3001\u8868\u793A\u3057\u307E\u305B\u3093\u3002",notSigned:"\u7F72\u540D\u3055\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u8A66\u3059\u304B\u3001\u533F\u540D\u3067\u9001\u3063\u3066\u304F\u3060\u3055\u3044\u3002",badSignature:"\u6B63\u3057\u3044\u7F72\u540D\u304C\u8FD4\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002"},unknownError:"\u3046\u307E\u304F\u3044\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u8A66\u3057\u3066\u304F\u3060\u3055\u3044\u3002"},Ks={en:js,ja:Fs};function We(t){let e=t?[t]:navigator.languages;for(let n of e){let i=n.toLowerCase().split("-")[0];if(i==="ja"||i==="en")return i}return"en"}var F=t=>Ks[t];function pt(t,e){if(t.length<=e)return t;let n=[...t];return n.length>e?`${n.slice(0,e-1).join("")}\u2026`:t}var Dt=(t,e,n)=>t.length>e?`${t.slice(0,e-n-1)}\u2026${t.slice(-n)}`:t;function me(t,e){if(!(t instanceof T))return e.unknownError;let n=e.errors[t.code];return t.detail?`${n} (${t.detail})`:n}var T=class extends Error{code;detail;constructor(e,n){super(n?`${e}: ${n}`:e),this.code=e,this.detail=n}},Gs=/^[0-9a-f]{64}$/i,Ys=/^([a-z0-9._+-]+)@([a-z0-9-]+(?:\.[a-z0-9-]+)+(?::\d+)?)$/i,Xs="be1d89794bf92de5dd64c1e60f6a2c70c140abac9932418fee30c5c637fe9479",Js=/(?:^|\.)(?:wallet|livingroom)ofsatoshi\.com$/i,Zo=new Set;function $o(t){if(Zo.has(t.callback)||t.nostrPubkey.toLowerCase()===Xs)return!0;try{return Js.test(new URL(t.callback).hostname)}catch{return!1}}function Do(t){Zo.add(t.callback)}var Qs=90,ea=50,Uo=t=>Dt(t,Qs,ea);function ci(t){let e=t.lud16?.match(Ys);if(e){let[n,i,o]=e;return{url:`https://${o}/.well-known/lnurlp/${encodeURIComponent(i.toLowerCase())}`,label:Uo(n)}}if(t.lud06)try{let{prefix:n,words:i}=Q.decode(t.lud06.toLowerCase(),2e3),o=new URL(new TextDecoder().decode(Q.fromWords(i)));if(n==="lnurl"&&o.protocol==="https:")return{url:o.href,label:Uo(o.host)}}catch{}}var ta=t=>Q.encode("lnurl",Q.toWords(new TextEncoder().encode(t)),2e3),na=300*1e3,si=new Map;function qo(t){let e=si.get(t.url);if(e&&e.expiresAt>Date.now())return e.provider;let n=ia(t);return si.set(t.url,{provider:n,expiresAt:Date.now()+na}),n.catch(()=>si.delete(t.url)),n}async function ia(t){let e=await Wo(t.url),{callback:n,allowsNostr:i,nostrPubkey:o,minSendable:r,maxSendable:s,commentAllowed:a,metadata:c}=e;if(i!==!0||typeof o!="string"||!Gs.test(o))throw new T("zapsUnsupported");if(typeof n!="string"||!ca(n))throw new T("walletInvalid");return{label:t.label,lnurl:ta(t.url),callback:n,nostrPubkey:o.toLowerCase(),minMsats:Number(r)||1e3,maxMsats:Number(s)||1/0,commentAllowed:Number(a)||0,metadataHash:typeof c=="string"?await sa(c):void 0}}async function Vo(t,e,n){let i=new URL(t.callback);i.searchParams.set("amount",String(n)),i.searchParams.set("nostr",JSON.stringify(e)),i.searchParams.set("lnurl",t.lnurl);let o=e.content;o&&o.length<=t.commentAllowed&&i.searchParams.set("comment",o);let{pr:r}=await Wo(i.href);if(typeof r!="string")throw new T("walletInvalid");if(li(r)!==n)throw new T("wrongAmount");if(t.metadataHash&&ra(r)===t.metadataHash)throw new T("notAZap");return r}var oa=21e6*1e8*1e3;function li(t){let e=aa(t);return e!==void 0&&e<=oa?e:void 0}function ra(t){let e=t.toLowerCase();if(!e.includes("1"))return;let n=Q.decodeUnsafe(e,!1);if(!n||!/^ln(?:bc|tb|bcrt)/.test(n.prefix))return;let{words:i}=n,o=i.length-104;for(let r=7;r+3<=o;){let s=i[r],a=i[r+1]<<5|i[r+2],c=r+3;if(r=c+a,r>o)return;if(s===23&&a===52){let l=Q.fromWordsUnsafe(i.slice(c,r));return l?.length===32?An.encode(l):void 0}}}async function sa(t){let e=globalThis.crypto?.subtle;if(e)try{let n=await e.digest("SHA-256",new TextEncoder().encode(t));return An.encode(new Uint8Array(n))}catch{return}}function aa(t){let e=t.match(/^lnbc(\d+)([munp]?)1[02-9ac-hj-np-z]+$/i);if(!e)return;let n=BigInt(e[1]);switch(e[2].toLowerCase()){case"m":return Number(n*100000000n);case"u":return Number(n*100000n);case"n":return Number(n*100n);case"p":return n%10n===0n?Number(n/10n):void 0;default:return Number(n*100000000000n)}}function ca(t){try{return new URL(t).protocol==="https:"}catch{return!1}}async function Wo(t){let e;try{e=await(await fetch(t,{signal:AbortSignal.timeout(15e3),credentials:"omit"})).json()}catch{throw new T("walletUnreachable")}if(!e||typeof e!="object")throw new T("walletInvalid");let n=e;if(n.status==="ERROR")throw new T("walletRefused",typeof n.reason=="string"?n.reason.slice(0,200):void 0);return n}var K=(t,e)=>t.tags.find(n=>n[0]===e)?.[1];var la=1440*60,qt=({signer:t,recipient:e},n)=>t===n.signer&&e===n.pubkey;function jo(t){let{target:e,recipient:n,address:i=e.address,kind:o,msats:r,comment:s,relays:a,lnurl:c}=t,l=[["relays",...a],["amount",String(r)],["lnurl",c],["p",n]];return e.eventId&&l.push(["e",e.eventId]),i&&l.push(["a",i]),o!==void 0&&l.push(["k",String(o)]),{kind:9734,created_at:Math.floor(Date.now()/1e3),content:s,tags:l}}function Fo(t){return zo({...t,tags:[...t.tags,["anon"]]},Ho())}async function Ko(t,e,n){let i;try{i=await(e?e.signEvent(t,n):window.nostr?.signEvent(t))}catch{}if(!i)throw new T("notSigned");let{id:o,pubkey:r,created_at:s,kind:a,tags:c,content:l,sig:h}=i,u={id:o,pubkey:r,created_at:s,kind:a,tags:c,content:l,sig:h};if(!(a===t.kind&&l===t.content&&JSON.stringify(c)===JSON.stringify(t.tags))||!ri(u))throw new T("badSignature");if(e&&r!==e.pubkey)throw new T("notSigned");return u}function Go(t,e){if(t.kind!==9735||t.created_at>Date.now()/1e3+la)return;let n=K(t,"bolt11"),i=K(t,"description");if(!n||!i)return;let o=da(i);if(!o)return;let r=li(n),s=K(o,"amount");if(!r||s!==void 0&&Number(s)!==r)return;let a=K(o,"e"),c=K(o,"a"),l=c!==void 0&&(c===e.address||c===e.strictAddress);if(e.type==="profile"&&e.address===void 0&&K(o,"p")===e.pubkey||e.type==="event"&&a===e.eventId||l)return{id:t.id,createdAt:t.created_at,signer:t.pubkey,recipient:K(o,"p"),sender:o.tags.some(u=>u[0]==="anon")?void 0:o.pubkey,comment:o.content.trim(),msats:r,invoice:n.toLowerCase(),zappedEventId:a,zappedAddress:c}}function da(t){let e=t.replace(/[\u0000-\u001f]/g,n=>`\\u${n.charCodeAt(0).toString(16).padStart(4,"0")}`);for(let n of new Set([t,e]))try{let i=JSON.parse(n),o=typeof i=="string"?JSON.parse(i):i;if(o.kind===9734&&ri(o))return o}catch{}}function Yo(t){let e=t.tags.filter(i=>i[0]==="zap"&&/^[0-9a-f]{64}$/.test(i[1]??"")),n=e.some(i=>i[3]);return e.filter(i=>!n||Number(i[3])>0).map(i=>({pubkey:i[1],relay:i[2]||void 0}))}var ha=600,je=class{#e;#i;#t;#n;#r;#o=new Set;#l=new AbortController;#s=Math.floor(Date.now()/1e3);#a=1/0;#d=!1;#c;#u;constructor(e,n,i,o){this.#e=e,this.#i=n.then(r=>this.#t=r),this.#i.catch(()=>{}),this.#n=[{relays:i,hasAnswered:!1,isDone:!1}],this.#r=o}get#f(){return this.#n.flatMap(({relays:e})=>e)}addRelays(e){let n=this.#f,i=e.filter(r=>!n.includes(r));if(i.length===0||this.#l.signal.aborted)return!1;let o={relays:i,hasAnswered:!1,isDone:!1};return this.#n.push(o),this.#d&&this.#t&&this.#p(o,this.#t),this.#c&&this.listen(),!0}async loadMore(){this.#d=!0;let e=await this.#i,n=({until:i=1/0})=>i;for(;;){let i=this.#n.filter(({isDone:l})=>!l);if(i.length===0)return"end";let o=Math.max(...i.map(n));if(o<this.#a)return this.#a=o,"more";let r=i.filter(l=>n(l)===o),s=l=>Promise.all(l.map(h=>h.loading??this.#p(h,e))),a=await s(r),c=r.filter((l,h)=>!a[h]);if(c.length>0&&c.length===r.length){let l=await s(i.filter(p=>!r.includes(p))),h=c.some(({hasAnswered:p})=>p),u=this.#n.some(({hasAnswered:p})=>p);if(!l.some(Boolean)&&(h||!u))return"unreachable"}if(this.#l.signal.aborted)return"end";for(let l of c)l.isDone=!0}}#p(e,n){return e.loading=this.#m(e,n).finally(()=>e.loading=void 0),e.loading}async#m(e,{receiptFilter:n}){let{relays:i,until:o}=e,r=new Map,s=!1;if(!await this.#e.collect(i,{...n,limit:20,until:o},l=>{r.set(l.id,l.created_at),s=this.#h(l)||s},{timeoutMs:8e3,signal:this.#l.signal}))return!1;if(e.hasAnswered=!0,r.size<20)return e.isDone=!0,!0;let c=[...r.values()].sort((l,h)=>h-l)[19];return e.until=s||c!==o?c:c-1,!0}listen({reconnect:e=!1}={}){if(this.#l.signal.aborted)return;if(!this.#t){this.#i.then(()=>this.listen()).catch(()=>{});return}this.#c?.(),e&&!this.#n.some(({loading:i})=>i)&&this.#e.disconnect(this.#f);let n=this.#u?{kinds:[9735],"#p":[this.#u]}:this.#t.receiptFilter;this.#c=this.#e.subscribe(this.#f,{...n,since:this.#s-ha},i=>this.#h(i))}expectFrom(e){e!==this.#u&&(this.#u=e,this.listen())}close(){this.#l.abort(),this.#c?.()}#h(e){if(!this.#t||this.#l.signal.aborted||this.#o.has(e.id))return!1;this.#o.add(e.id);let n=Go(e,this.#t);if(!n)return!0;let i=`${n.signer} ${n.invoice}`;return this.#o.has(i)||this.#r(n),this.#o.add(i),!0}};async function Xo(t,e,n,i){return n.length===0||!await fa(t,e,n,i)?ee:n.some(o=>ee.includes(o))?n:[...n,ee[0]]}function fa(t,e,n,i){let o={kinds:[9735],"#p":[e],limit:1};return new Promise(r=>{let s=n.map(async a=>{await t.collect([a],o,()=>{},{timeoutMs:3e3,signal:i})&&r(!0)});Promise.all(s).then(()=>r(!1))})}var pa=typeof document>"u"?void 0:document.currentScript?.src,hi=0;async function Jo(){try{return await import(ma(ga(pa,"")))}catch(t){throw hi++,t}}var ma=t=>hi?`${t}?${hi}`:t;function ga(t,e){let{origin:n,hostname:i}=new URL(t||"https://cdn.jsdelivr.net"),o=`anyzap@${e}/dist/login.js`;return i.endsWith(".jsdelivr.net")?`${n}/npm/${o}`:i==="unpkg.com"?`${n}/${o}`:new URL("login.js",t).href}var Td=new TextDecoder("utf-8"),ba=new TextEncoder;function Ke(t){try{t.indexOf("://")===-1&&(t="wss://"+t);let e=new URL(t);return e.protocol==="http:"?e.protocol="ws:":e.protocol==="https:"&&(e.protocol="wss:"),e.pathname=e.pathname.replace(/\/+/g,"/"),e.pathname.endsWith("/")&&(e.pathname=e.pathname.slice(0,-1)),(e.port==="80"&&e.protocol==="ws:"||e.port==="443"&&e.protocol==="wss:")&&(e.port=""),e.searchParams.sort(),e.hash="",e.toString()}catch{throw new Error(`Invalid URL: ${t}`)}}function ya(t){if(t.length!==64)return!1;for(let e=0;e<64;e++){let n=t.charCodeAt(e);if(isNaN(n)||n<48||n>102||n>57&&n<97)return!1}return!0}var Fe=Symbol("verified"),wa=t=>t instanceof Object;function xa(t){if(!wa(t)||typeof t.kind!="number"||typeof t.content!="string"||typeof t.created_at!="number"||typeof t.pubkey!="string"||!ya(t.pubkey)||!Array.isArray(t.tags))return!1;for(let e=0;e<t.tags.length;e++){let n=t.tags[e];if(!Array.isArray(n))return!1;for(let i=0;i<n.length;i++)if(typeof n[i]!="string")return!1}return!0}var va=class{generateSecretKey(){return te.utils.randomSecretKey()}getPublicKey(t){return I(te.getPublicKey(t))}finalizeEvent(t,e){let n=t;return n.pubkey=I(te.getPublicKey(e)),n.id=ui(n),n.sig=I(te.sign(_(ui(n)),e)),n[Fe]=!0,n}verifyEvent(t){if(typeof t[Fe]=="boolean")return t[Fe];try{let e=ui(t);if(e!==t.id)return t[Fe]=!1,!1;let n=te.verify(_(t.sig),_(e),_(t.pubkey));return t[Fe]=n,n}catch{return t[Fe]=!1,!1}}};function Ea(t){if(!xa(t))throw new Error("can't serialize event with wrong or missing properties");return JSON.stringify([0,t.pubkey,t.created_at,t.kind,t.tags,t.content])}function ui(t){let e=Re(ba.encode(Ea(t)));return I(e)}var Vt=new va,Ld=Vt.generateSecretKey,Cd=Vt.getPublicKey,Pd=Vt.finalizeEvent,ka=Vt.verifyEvent,Sa=22242;function Aa(t,e){if(t.ids&&t.ids.indexOf(e.id)===-1||t.kinds&&t.kinds.indexOf(e.kind)===-1||t.authors&&t.authors.indexOf(e.pubkey)===-1)return!1;for(let n in t)if(n[0]==="#"){let i=n.slice(1),o=t[`#${i}`];if(o&&!e.tags.find(([r,s])=>r===n.slice(1)&&o.indexOf(s)!==-1))return!1}return!(t.since&&e.created_at<t.since||t.until&&e.created_at>t.until)}function Ta(t,e){for(let n=0;n<t.length;n++)if(Aa(t[n],e))return!0;return!1}function Ra(t,e){let n=e.length+3,i=t.indexOf(`"${e}":`)+n,o=t.slice(i).indexOf('"')+i+1;return t.slice(o,o+64)}function La(t){let e=t.slice(0,22).indexOf('"EVENT"');if(e===-1)return null;let n=t.slice(e+7+1).indexOf('"');if(n===-1)return null;let i=e+7+1+n,o=t.slice(i+1,80).indexOf('"');if(o===-1)return null;let r=i+1+o;return t.slice(i+1,r)}function Ca(t,e){return{kind:Sa,created_at:Math.floor(Date.now()/1e3),tags:[["relay",t],["challenge",e]],content:""}}var fi=class extends Error{constructor(t,e){super(`Tried to send message '${t} on a closed connection to ${e}.`),this.name="SendingOnClosedConnection"}},Qo=class{url;_connected=!1;onclose=null;onnotice=t=>console.debug(`NOTICE from ${this.url}: ${t}`);onauth;baseEoseTimeout=4400;publishTimeout=4400;pingFrequency=29e3;pingTimeout=2e4;resubscribeBackoff=[1e4,1e4,1e4,2e4,2e4,3e4,6e4];openSubs=new Map;enablePing;enableReconnect;idleTimeout=0;idleSince=Date.now();ongoingOperations=0;reconnectTimeoutHandle;pingIntervalHandle;reconnectAttempts=0;skipReconnection=!1;idleTimeoutHandle;connectionPromise;openCountRequests=new Map;openEventPublishes=new Map;ws;challenge;authPromise;serial=0;verifyEvent;_WebSocket;constructor(t,e){this.url=Ke(t),this.verifyEvent=e.verifyEvent,this._WebSocket=e.websocketImplementation||WebSocket,this.enablePing=e.enablePing,this.enableReconnect=e.enableReconnect||!1,e.idleTimeout&&(this.idleTimeout=e.idleTimeout)}static async connect(t,e){let n=new Qo(t,e);return await n.connect(e),n}closeAllSubscriptions(t){for(let[e,n]of this.openSubs)n.close(t);this.openSubs.clear();for(let[e,n]of this.openEventPublishes)n.reject(new Error(t));this.openEventPublishes.clear();for(let[e,n]of this.openCountRequests)n.reject(new Error(t));this.openCountRequests.clear()}get connected(){return this._connected}clearIdleTimeout(){this.idleTimeoutHandle&&(clearTimeout(this.idleTimeoutHandle),this.idleTimeoutHandle=void 0)}scheduleIdleClose(){this.clearIdleTimeout(),this.idleTimeout>0&&(this.idleTimeoutHandle=setTimeout(()=>{this.ongoingOperations===0&&this.idleSince&&this.close()},this.idleTimeout))}async reconnect(){let t=this.resubscribeBackoff[Math.min(this.reconnectAttempts,this.resubscribeBackoff.length-1)];this.reconnectAttempts++,this.reconnectTimeoutHandle=setTimeout(async()=>{try{await this.connect()}catch{}},t)}handleHardClose(t){this.ws&&(this.ws.onopen=null,this.ws.onerror=null,this.ws.onclose=null),this.pingIntervalHandle&&(clearInterval(this.pingIntervalHandle),this.pingIntervalHandle=void 0),this._connected=!1,this.connectionPromise=void 0,this.idleSince=void 0,this.clearIdleTimeout(),this.enableReconnect&&!this.skipReconnection?this.reconnect():(this.onclose?.(),this.closeAllSubscriptions(t))}async connect(t){let e;return this.connectionPromise?this.connectionPromise:(this.challenge=void 0,this.authPromise=void 0,this.skipReconnection=!1,this.connectionPromise=new Promise((n,i)=>{t?.timeout&&(e=setTimeout(()=>{i("connection timed out"),this.connectionPromise=void 0,this.reconnectAttempts===0&&(this.skipReconnection=!0),this.ws?.close?.(),this.handleHardClose("relay connection timed out")},t.timeout)),t?.abort&&(t.abort.onabort=i);try{this.ws=new this._WebSocket(this.url)}catch(o){clearTimeout(e),i(o);return}this.ws.onopen=()=>{this.reconnectTimeoutHandle&&(clearTimeout(this.reconnectTimeoutHandle),this.reconnectTimeoutHandle=void 0),clearTimeout(e),this._connected=!0;let o=this.reconnectAttempts>0;this.reconnectAttempts=0;for(let r of this.openSubs.values()){r.eosed=!1;let s=o?r.lastEmitted:void 0,a;if(s!==void 0){a=r.filters.map(l=>l.since),r.filters=r.filters.map(l=>({...l}));let c=Math.min(Math.floor(Date.now()/1e3),s);for(let l of r.filters)l.since=c}if(r.fire(),a)for(let c=0;c<r.filters.length;c++){let l=a[c];l===void 0?delete r.filters[c].since:r.filters[c].since=l}}this.enablePing&&(this.pingIntervalHandle=setInterval(()=>this.pingpong(),this.pingFrequency)),n()},this.ws.onerror=()=>{clearTimeout(e),i("connection failed"),this.connectionPromise=void 0,this.reconnectAttempts===0&&(this.skipReconnection=!0),this.ws?.close?.(),this.handleHardClose("relay connection failed")},this.ws.onclose=o=>{clearTimeout(e),i(o.message||"websocket closed"),this.handleHardClose("relay connection closed")},this.ws.onmessage=this._onmessage.bind(this)}),this.connectionPromise)}waitForPingPong(){return new Promise(t=>{this.ws.once("pong",()=>t(!0)),this.ws.ping()})}waitForDummyReq(){return new Promise((t,e)=>{if(!this.connectionPromise)return e(new Error(`no connection to ${this.url}, can't ping`));try{let n=this.subscribe([{ids:["aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"],limit:1}],{label:"<forced-ping>",oneose:()=>{t(!0),n.close()},onclose(){t(!0)},eoseTimeout:this.pingTimeout+1e3})}catch(n){e(n)}})}async pingpong(){this.ws?.readyState===1&&(await Promise.any([this.ws&&this.ws.ping&&this.ws.once?this.waitForPingPong():this.waitForDummyReq(),new Promise(e=>setTimeout(()=>e(!1),this.pingTimeout))])||this.ws?.readyState===this._WebSocket.OPEN&&this.ws?.close())}async send(t){if(!this.connectionPromise)throw new fi(t,this.url);this.connectionPromise.then(()=>{this.ws?.send(t)})}async auth(t){let e=this.challenge;if(!e)throw new Error("can't perform auth, no challenge was received");if(this.authPromise)return this.authPromise;let n=new Promise(async(i,o)=>{try{let r=await t(Ca(this.url,e)),s=setTimeout(()=>{let a=this.openEventPublishes.get(r.id);a&&(a.reject(new Error("auth timed out")),this.openEventPublishes.delete(r.id))},this.publishTimeout);this.openEventPublishes.set(r.id,{resolve:i,reject:o,timeout:s});try{await this.send('["AUTH",'+JSON.stringify(r)+"]")}catch(a){throw clearTimeout(s),this.openEventPublishes.delete(r.id),a}}catch(r){o(r)}});return n.catch(()=>{this.authPromise===n&&(this.authPromise=void 0)}),this.authPromise=n,n}async publish(t){this.idleSince=void 0,this.clearIdleTimeout(),this.ongoingOperations++;let e=new Promise((n,i)=>{let o=setTimeout(()=>{let r=this.openEventPublishes.get(t.id);r&&(r.reject(new Error("publish timed out")),this.openEventPublishes.delete(t.id))},this.publishTimeout);this.openEventPublishes.set(t.id,{resolve:n,reject:i,timeout:o})});try{await this.send('["EVENT",'+JSON.stringify(t)+"]")}catch(n){let i=this.openEventPublishes.get(t.id);i&&(i.reject(n),this.openEventPublishes.delete(t.id))}return this.ongoingOperations--,this.ongoingOperations===0&&(this.idleSince=Date.now(),this.scheduleIdleClose()),e}async count(t,e){return(await this.countWithHLL(t,e)).count}async countWithHLL(t,e){this.serial++;let n=e?.id||"count:"+this.serial,i=new Promise((o,r)=>{this.openCountRequests.set(n,{resolve:o,reject:r})});try{await this.send('["COUNT","'+n+'",'+JSON.stringify(t).substring(1))}catch(o){let r=this.openCountRequests.get(n);r&&(r.reject(o),this.openCountRequests.delete(n))}return i}subscribe(t,e){e.label!=="<forced-ping>"&&(this.idleSince=void 0,this.clearIdleTimeout(),this.ongoingOperations++);let n=this.prepareSubscription(t,e);return n.fire(),e.abort&&(e.abort.onabort=()=>n.close(String(e.abort.reason||"<aborted>"))),n}prepareSubscription(t,e){this.serial++;let n=e.id||(e.label?e.label+":":"sub:")+this.serial,i=new Pa(this,n,t,e);return this.openSubs.set(n,i),i}close(){this.skipReconnection=!0,this.reconnectTimeoutHandle&&(clearTimeout(this.reconnectTimeoutHandle),this.reconnectTimeoutHandle=void 0),this.pingIntervalHandle&&(clearInterval(this.pingIntervalHandle),this.pingIntervalHandle=void 0),this.closeAllSubscriptions("relay connection closed by us"),this._connected=!1,this.connectionPromise=void 0,this.idleSince=void 0,this.clearIdleTimeout(),this.onclose?.(),this.ws&&(this.ws.onopen=null,this.ws.onerror=null,this.ws.onclose=null,this.ws.readyState!==this._WebSocket.CLOSING&&this.ws.readyState!==this._WebSocket.CLOSED&&this.ws.close())}_onmessage(t){let e=t.data;if(!e)return;let n=La(e);if(n){let i=this.openSubs.get(n);if(!i)return;let o=Ra(e,"id"),r=i.alreadyHaveEvent?.(o);if(i.receivedEvent?.(this,o),r)return}try{let i=JSON.parse(e);switch(i[0]){case"EVENT":{let o=this.openSubs.get(i[1]),r=i[2];Ta(o.filters,r)&&this.verifyEvent(r,this.url)?((!o.lastEmitted||o.lastEmitted<r.created_at)&&(o.lastEmitted=r.created_at),o.onevent(r)):o.oninvalidevent?.(r);return}case"COUNT":{let o=i[1],r=i[2],s=this.openCountRequests.get(o);s&&(s.resolve(r),this.openCountRequests.delete(o));return}case"EOSE":{let o=this.openSubs.get(i[1]);if(!o)return;o.receivedEose();return}case"OK":{let o=i[1],r=i[2],s=i[3],a=this.openEventPublishes.get(o);a&&(clearTimeout(a.timeout),r?a.resolve(s):a.reject(new Error(s)),this.openEventPublishes.delete(o));return}case"CLOSED":{let o=i[1],r=this.openSubs.get(o);if(!r){let s=this.openCountRequests.get(o);s&&(s.reject(new Error(i[2])),this.openCountRequests.delete(o));return}r.closed=!0,r.close(i[2]);return}case"NOTICE":{this.onnotice(i[1]);return}case"AUTH":{this.challenge=i[1],this.onauth&&this.auth(this.onauth).catch(o=>{o instanceof fi||console.warn("automatic auth failed:",o)});return}default:{this.openSubs.get(i[1])?.oncustom?.(i);return}}}catch(i){try{let[o,r,s]=JSON.parse(e);console.warn(`[nostr] relay ${this.url} error processing message:`,i,s)}catch{console.warn(`[nostr] relay ${this.url} error processing message:`,i)}return}}},Pa=class{relay;id;lastEmitted;closed=!1;eosed=!1;filters;alreadyHaveEvent;receivedEvent;onevent;oninvalidevent;oneose;onclose;oncustom;eoseTimeout;eoseTimeoutHandle;constructor(t,e,n,i){if(n.length===0)throw new Error("subscription can't be created with zero filters");this.relay=t,this.filters=n,this.id=e,this.alreadyHaveEvent=i.alreadyHaveEvent,this.receivedEvent=i.receivedEvent,this.eoseTimeout=i.eoseTimeout||t.baseEoseTimeout,this.oneose=i.oneose,this.onclose=i.onclose,this.oninvalidevent=i.oninvalidevent,this.onevent=i.onevent||(o=>{console.warn(`onevent() callback not defined for subscription '${this.id}' in relay ${this.relay.url}. event received:`,o)})}fire(){this.relay.send('["REQ","'+this.id+'",'+JSON.stringify(this.filters).substring(1)).catch(()=>{clearTimeout(this.eoseTimeoutHandle),this.close("relay connection closed")}),this.eoseTimeoutHandle=setTimeout(this.receivedEose.bind(this),this.eoseTimeout)}receivedEose(){this.eosed||(clearTimeout(this.eoseTimeoutHandle),this.eosed=!0,this.oneose?.())}close(t="closed by caller"){!this.closed&&this.relay.connected&&(this.relay.send('["CLOSE",'+JSON.stringify(this.id)+"]").catch(e=>{e instanceof fi||console.warn("sending CLOSE failed:",e)}),this.closed=!0),this.relay.openSubs.delete(this.id),this.id.startsWith("<forced-ping>")||(this.relay.ongoingOperations--,this.relay.ongoingOperations===0&&(this.relay.idleSince=Date.now(),this.relay.scheduleIdleClose())),this.onclose?.(t)}},ge=256,Na=ge*2,Nd=new TextEncoder;function Ba(t,e){switch(e){case"reactions":return{"#e":[t],kinds:[7]};case"reposts":return{"#e":[t],kinds:[6]};case"quotes":return{"#q":[t],kinds:[1,1111]};case"replies":return{"#e":[t],kinds:[1]};case"comments":return{"#E":[t],kinds:[1111]};case"followers":return{"#p":[t],kinds:[3]}}}function Ma(){return new Uint8Array(ge)}function Ia(t){if(t.length!==Na||!/^[0-9a-f]+$/.test(t))return;let e=new Uint8Array(ge);for(let n=0;n<ge;n++)e[n]=parseInt(t.slice(n*2,n*2+2),16);return e}function _a(t){if(t.length!==ge)throw new Error(`invalid number of registers ${t.length}`);let e="";for(let n=0;n<ge;n++)e+=t[n].toString(16).padStart(2,"0");return e}function Oa(t,e){if(t.length===0&&(t=Ma()),t.length!==ge)throw new Error(`invalid number of registers ${t.length}`);if(e.length!==ge)throw new Error(`invalid number of registers ${e.length}`);for(let n=0;n<ge;n++)e[n]>t[n]&&(t[n]=e[n]);return t}var Ha=class{relays=new Map;seenOn=new Map;trackRelays=!1;verifyEvent;enablePing;enableReconnect;idleTimeout=2e4;automaticallyAuth;onRelayConnectionFailure;onRelayConnectionSuccess;allowConnectingToRelay;maxWaitForConnection;_WebSocket;constructor(t){this.verifyEvent=t.verifyEvent,this._WebSocket=t.websocketImplementation,this.enablePing=t.enablePing,this.enableReconnect=t.enableReconnect||!1,t.idleTimeout&&(this.idleTimeout=t.idleTimeout),this.automaticallyAuth=t.automaticallyAuth,this.onRelayConnectionFailure=t.onRelayConnectionFailure,this.onRelayConnectionSuccess=t.onRelayConnectionSuccess,this.allowConnectingToRelay=t.allowConnectingToRelay,this.maxWaitForConnection=t.maxWaitForConnection||3e3}async ensureRelay(t,e){t=Ke(t);let n=this.relays.get(t);if(n||(n=new Qo(t,{verifyEvent:this.verifyEvent,websocketImplementation:this._WebSocket,enablePing:this.enablePing,enableReconnect:this.enableReconnect,idleTimeout:this.idleTimeout}),n.onclose=()=>{this.relays.delete(t)},this.relays.set(t,n)),this.automaticallyAuth){let i=this.automaticallyAuth(t);i&&(n.onauth=i)}try{await n.connect({timeout:e?.connectionTimeout,abort:e?.abort})}catch(i){throw this.relays.delete(t),i}return n}close(t){t.map(Ke).forEach(e=>{this.relays.get(e)?.close(),this.relays.delete(e)})}subscribe(t,e,n){let i=[],o=[];for(let r=0;r<t.length;r++){let s=Ke(t[r]);i.find(a=>a.url===s)||o.indexOf(s)===-1&&(o.push(s),i.push({url:s,filter:e}))}return this.subscribeMap(i,n)}subscribeMany(t,e,n){return this.subscribe(t,e,n)}subscribeMap(t,e){let n=new Map;for(let f of t){let{url:m,filter:b}=f;n.has(m)||n.set(m,[]),n.get(m).push(b)}let i=Array.from(n.entries()).map(([f,m])=>({url:f,filters:m}));this.trackRelays&&(e.receivedEvent=(f,m)=>{let b=this.seenOn.get(m);b||(b=new Set,this.seenOn.set(m,b)),b.add(f)});let o=new Set,r=[],s=[],a=f=>{s[f]||(s[f]=!0,s.filter(m=>m).length===i.length&&(e.oneose?.(),a=()=>{}))},c=[],l=(f,m,b)=>{c[f]||(a(f),c[f]={url:m,reason:b},c.filter(x=>x).length===i.length&&(e.onclose?.(c),l=()=>{}))},h=f=>e.alreadyHaveEvent?.(f)?!0:o.has(f),u=function(f){o.add(f.id),e.onevent?.call(this,f)},p=Promise.all(i.map(async({url:f,filters:m},b)=>{if(this.allowConnectingToRelay?.(f,["read",m])===!1){l(b,f,"connection skipped by allowConnectingToRelay");return}let x;try{x=await this.ensureRelay(f,{connectionTimeout:this.maxWaitForConnection<(e.maxWait||0)?Math.max(e.maxWait*.8,e.maxWait-1e3):this.maxWaitForConnection,abort:e.abort})}catch(y){this.onRelayConnectionFailure?.(f),l(b,f,y?.message||String(y));return}this.onRelayConnectionSuccess?.(f);let B=x.subscribe(m,{...e,oneose:()=>a(b),onclose:y=>{y.startsWith("auth-required: ")&&e.onauth?x.auth(e.onauth).then(()=>{x.subscribe(m,{...e,oneose:()=>a(b),onclose:O=>{l(b,f,O)},onevent:e.onevent&&u,alreadyHaveEvent:h,eoseTimeout:e.maxWait,abort:e.abort})}).catch(O=>{l(b,f,`auth was required and attempted, but failed with: ${O}`)}):l(b,f,y)},onevent:e.onevent&&u,alreadyHaveEvent:h,eoseTimeout:e.maxWait,abort:e.abort});r.push(B)}));return{async close(f){await p,r.forEach(m=>{m.close(f)})}}}subscribeEose(t,e,n){let i;return i=this.subscribe(t,e,{...n,oneose(){let o="closed automatically on eose";i?i.close(o):n.onclose?.(t.map(r=>({url:r,reason:o})))}}),i}subscribeManyEose(t,e,n){return this.subscribeEose(t,e,n)}async querySync(t,e,n){return new Promise(async i=>{let o=[];this.subscribeEose(t,e,{...n,onevent(r){o.push(r)},onclose(r){i(o)}})})}async get(t,e,n){e.limit=1;let i=await this.querySync(t,e,n);return i.sort((o,r)=>r.created_at-o.created_at),i[0]||null}async countMany(t,e,n,i){let o=Ba(e,n),r=[];for(let l=0;l<t.length;l++){let h=Ke(t[l]);r.indexOf(h)===-1&&r.push(h)}let s=await Promise.all(r.map(async l=>{if(this.allowConnectingToRelay?.(l,["read",[o]])===!1)return null;let h;try{h=await this.ensureRelay(l,{connectionTimeout:this.maxWaitForConnection<(i?.maxWait||0)?Math.max(i.maxWait*.8,i.maxWait-1e3):this.maxWaitForConnection,abort:i?.abort})}catch{return this.onRelayConnectionFailure?.(l),null}return this.onRelayConnectionSuccess?.(l),h.countWithHLL([o],{id:i?.id}).catch(()=>null)})),a=0,c;for(let l of s){if(!l||(l.count>a&&(a=l.count),!l.hll||l.hll.length!==512))continue;let h=Ia(l.hll);h&&(c=Oa(c||new Uint8Array(0),h))}return c?{count:a,hll:_a(c)}:{count:a}}publish(t,e,n){return t.map(Ke).map(async(i,o,r)=>{if(r.indexOf(i)!==o)return Promise.reject("duplicate url");if(this.allowConnectingToRelay?.(i,["write",e])===!1)return Promise.reject("connection skipped by allowConnectingToRelay");let s;try{s=await this.ensureRelay(i,{connectionTimeout:this.maxWaitForConnection<(n?.maxWait||0)?Math.max(n.maxWait*.8,n.maxWait-1e3):this.maxWaitForConnection,abort:n?.abort})}catch(a){return this.onRelayConnectionFailure?.(i),Promise.reject("connection failure: "+String(a))}return s.publish(e).catch(async a=>{if(a instanceof Error&&a.message.startsWith("auth-required: ")&&n?.onauth)return await s.auth(n.onauth),s.publish(e);throw a}).then(a=>{if(this.trackRelays){let c=this.seenOn.get(e.id);c||(c=new Set,this.seenOn.set(e.id,c)),c.add(s)}return a})})}listConnectionStatus(){let t=new Map;return this.relays.forEach((e,n)=>t.set(n,e.connected)),t}destroy(){this.relays.forEach(t=>t.close()),this.relays=new Map}pruneIdleRelays(t=1e4){let e=[];for(let[n,i]of this.relays)i.idleSince&&Date.now()-i.idleSince>=t&&(this.relays.delete(n),e.push(n),i.close());return e}},er;try{er=WebSocket}catch{}var tr=class extends Ha{constructor(t){super({verifyEvent:ka,websocketImplementation:er,maxWaitForConnection:3e3,...t})}};function nr(){let t=new tr;return{collect(e,n,i,{timeoutMs:o,signal:r}){return e.length===0||r?.aborted?Promise.resolve(!1):new Promise(s=>{let a=new Set,c=[],l=0,h=!1,u=!1,p=b=>{if(!u){u=!0,clearTimeout(m),r?.removeEventListener("abort",f);for(let x of c)x.close();s(b)}},f=()=>p(!0),m=setTimeout(()=>p(h),o);r?.addEventListener("abort",f);for(let b of e){let x=!1;l++;let B=t.subscribe([b],n,{maxWait:o,alreadyHaveEvent:y=>a.has(y),onevent:y=>{u||(a.add(y.id),h=!0,i(y))},oneose:()=>queueMicrotask(()=>{h||=!x,--l===0&&p(h)}),onclose:()=>x=!0});c.push(B)}})},subscribe(e,n,i){let o=!1,r=t.subscribe(e,n,{onevent:s=>{o||i(s)}});return()=>{o=!0,r.close()}},disconnect(e){t.close(e)}}}var za=/^(localhost|.*\.(local|localhost|onion)|127\..*|10\..*|192\.168\..*|169\.254\..*|172\.(1[6-9]|2\d|3[01])\..*|\[.*\])$/;function Z(t,{publicOnly:e=!1}={}){let n=new Set;for(let i of t){let o;try{o=new URL(i.trim())}catch{continue}o.protocol!=="wss:"&&(e||o.protocol!=="ws:")||e&&za.test(o.hostname)||(o.hash="",n.add(o.pathname==="/"&&!o.search?o.origin:o.href))}return[...n]}var Ua=50,Za=200,$a=300*1e3,Da=200,qa=5,Va=12,Wa=4;function Pe(t,e){return e?t.created_at!==e.created_at?t.created_at>e.created_at:t.id<e.id:!0}function ja(t){let e={};try{let o=JSON.parse(t.content);o&&typeof o=="object"&&(e=o)}catch{}let n=o=>{let r=e[o];return typeof r=="string"&&r.trim()?r.trim():void 0},i=n("display_name")??n("name");return{name:i&&pt(i.replace(/\s+/g," "),Da),picture:n("picture"),nip05:n("nip05"),lud16:n("lud16"),lud06:n("lud06")}}var Ne=t=>ir(t,"read").slice(0,qa),Ft=t=>ir(t,"write").slice(0,Wa),ir=(t,e)=>Z(t.tags.filter(([n,i,o])=>n==="r"&&i&&o!==e).map(([,n])=>n),{publicOnly:!0});async function or(t,e,n,i){let o;return await t.collect(Z(n),{kinds:[10002],authors:[e]},r=>{Pe(r,o)&&(o=r)},i),o}var Wt=class{#e=new Map;add(e,n){let i=this.#e.get(e)??new Set;return this.#e.set(e,i.add(n)),()=>{i.delete(n),i.size===0&&this.#e.get(e)===i&&this.#e.delete(e)}}call(e,n){for(let i of[...this.#e.get(e)??[]])i(n)}},jt=class{#e;#i=new Map;#t=new Map;#n=new Wt;#r=new Wt;#o=new Map;#l=new Map;#s;constructor(e){this.#e=e}get(e){return this.#i.get(e)?.profile}watch(e,n){let i=this.#n.add(e,n),o=this.get(e);return o&&n(o),i}watchRelayList(e,n){let i=this.#r.add(e,n),o=this.#t.get(e);return o&&n(o),i}load(e,n=[],{force:i=!1}={}){let o=this.#o.get(e);if(o)return o;if(!i&&Date.now()-(this.#l.get(e)??-1/0)<$a)return Promise.resolve();let r=this.#s??=this.#a();r.pubkeys.add(e);for(let a of n)r.relays.add(a);let s=r.settled.finally(()=>{this.#o.delete(e),this.#l.set(e,Date.now())});return this.#o.set(e,s),s}#a(){let e={pubkeys:new Set,relays:new Set,settled:Promise.resolve()};return e.settled=new Promise(n=>setTimeout(n,Ua)).then(()=>(this.#s=void 0,this.#d([...e.pubkeys],Z([...Pt,...e.relays])))),e}async#d(e,n){let i=new Set,o=new Set,r=[],s,a=()=>{s=void 0;let c=new Map;for(let h of e){let u=this.#t.get(h);for(let p of u?Ne(u):[])n.includes(p)||i.has(`${p} ${h}`)||c.set(p,[...c.get(p)??[],h])}let l=[...c].sort((h,u)=>u[1].length-h[1].length);for(let[h,u]of l)if(!(!o.has(h)&&o.size>=Va)){o.add(h);for(let p of u)i.add(`${h} ${p}`);r.push(this.#e.collect([h],{kinds:[0,10002],authors:u},p=>this.#c(p),{timeoutMs:8e3}))}};await this.#e.collect(n,{kinds:[0,10002],authors:e},c=>{this.#c(c),c.kind===10002&&(s??=setTimeout(a,Za))},{timeoutMs:8e3}),clearTimeout(s),a(),await Promise.all(r)}#c(e){if(e.kind===10002){if(!Pe(e,this.#t.get(e.pubkey)))return;this.#t.set(e.pubkey,e),this.#r.call(e.pubkey,e);return}if(e.kind!==0||!Pe(e,this.#i.get(e.pubkey)?.event))return;let n=ja(e);this.#i.set(e.pubkey,{event:e,profile:n}),this.#n.call(e.pubkey,n)}};var pi;function W(){if(!pi){let t=nr();pi={client:t,profiles:new jt(t)}}return pi}var mt="anyzap-login",rr=["nip07","nosskey","nip46"],mi=class{look={language:"en",theme:"light"};#e;#i;#t=()=>{};constructor(){let e=Ka();e&&Mn(this.#o(e.pubkey,e.method))}async open(e){let n=z()!==void 0,i=await this.#n();if(e?.aborted||!n&&z())return;let o=()=>i.close();e?.addEventListener("abort",o),await i.openAccount(),e?.removeEventListener("abort",o)}#n(){let{language:e,theme:n}=this.look;if(this.#e&&this.#i?.language===e&&this.#i.theme===n)return this.#e;let i=this.#r({language:e,theme:n},this.#e);return this.#i={language:e,theme:n},this.#e=i,i.catch(()=>{this.#e===i&&(this.#e=void 0)}),i}async#r({language:e,theme:n},i){let{createKeytten:o}=await Jo(),r=await i?.catch(()=>{});this.#t(),r?.destroy();let s=o({appName:"anyzap",methods:rr,permissions:["sign_event:9734"],storagePrefix:"anyzap:",locale:e,theme:n,colors:{background:"#fff",accent:"#0f0f0f",dark:{background:"#1a1b1e",accent:"#f1f1f2"}},getProfile:async l=>{let{profiles:h}=W();await h.load(l);let{name:u,picture:p}=h.get(l)??{};return{name:u,picture:Ie(p)}}}),{status:a}=await s.restore(),c=a==="failed";return this.#t=s.session.subscribe(({isAuthenticated:l,method:h,pubkey:u})=>{let p=z()!==void 0,f=l&&sr(h)?{pubkey:u,method:h}:void 0;Mn(f&&this.#o(f.pubkey,f.method)),(f||p)&&!c&&Ga(f),c=!1}),s}#o(e,n){return{pubkey:e,waiting:()=>{let{approveInApp:i,approveInNosskey:o}=F(this.look.language);return n==="nip46"?i:n==="nosskey"?o:void 0},signEvent:async(i,o)=>{let r=await this.#n();if(r.session.value.pubkey!==e)throw new Error("no longer logged in");return(await r.core.createAuthService(o).getEventSigner()).signEvent(i)}}}},Fa,Kt=()=>Fa??=new mi,sr=t=>rr.includes(t);function Ka(){try{let{pubkey:t,method:e}=JSON.parse(sessionStorage.getItem(mt)??localStorage.getItem(mt)??"{}");return/^[0-9a-f]{64}$/.test(t)&&sr(e)?{pubkey:t,method:e}:void 0}catch{return}}function Ga(t){let e=JSON.stringify(t??{});try{sessionStorage.setItem(mt,e),t?localStorage.setItem(mt,e):localStorage.removeItem(mt)}catch{}}var gi=39735;function Ge(t,e){let n=t.trim().replace(/^nostr:/i,"");if(/^https?:/i.test(n)){if(!e)throw new T("noRecipient");return ar("page",ec(n),e)}if(/^wss?:/i.test(n)){if(!e)throw new Error("The recipient of a relay has to be looked up first");return ar("relay",yi(n),e)}let i=Rn(n),o={label:ue(n),link:`https://njump.me/${n}`},r=[9735];switch(i.type){case"npub":case"nprofile":{let s=i.type==="npub"?i.data:i.data.pubkey,a=i.type==="npub"?[]:i.data.relays??[],c={...o,type:"profile",pubkey:s,relayHints:a};if(!e||e===s)return{...c,receiptFilter:{kinds:r,"#p":[s]}};let l=`0:${s}:`,h=`${gi}:${e}:${$(s)}`;return{...c,address:l,strictAddress:h,receiptFilter:{kinds:r,"#a":[l,h]}}}case"note":return{...o,type:"event",eventId:i.data,relayHints:[],receiptFilter:{kinds:r,"#e":[i.data]}};case"nevent":{let{id:s,author:a,kind:c,relays:l=[]}=i.data;return{...o,type:"event",eventId:s,pubkey:a,kind:c,relayHints:l,receiptFilter:{kinds:r,"#e":[s]}}}case"naddr":{let{kind:s,pubkey:a,identifier:c,relays:l=[]}=i.data,h=`${s}:${a}:${c}`;return{...o,type:"address",pubkey:a,address:h,kind:s,relayHints:l,receiptFilter:{kinds:r,"#a":[h]}}}default:throw new Error(`Unsupported identifier: ${i.type}`)}}var Ya=t=>t.replace(/^(https|wss):\/\//,"$1//").replaceAll(":","%3A");function ar(t,e,n){let i=`${gi}:${n}:${e}`,o=`${gi}:${n}:${Ya(e)}`;return{...Gt(e),type:t,pubkey:n,address:i,strictAddress:o,url:e,relayHints:[],receiptFilter:{kinds:[9735],"#a":[i,o]}}}var Xa=36,Ja=24,Gt=t=>{let e=t.replace(/^\w+:\/\//,""),[n]=e.split(/[/?#]/,1);return{label:Dt(n,Xa,Ja)+Qa(e.slice(n.length)),link:`https://${e}`}};function Qa(t){try{let e=decodeURI(t);return/[\p{C}\p{Z}]/u.test(e)?t:e}catch{return t}}function he(t){return/^wss?:/i.test(t.trim())?{type:"relay",...Gt(yi(t.trim()))}:Ge(t,"0".repeat(64))}async function Ye(t,e){return e||!/^wss?:/i.test(t.trim())?Ge(t,e):{...Ge(t,await bi(yi(t.trim()))),isContact:!0}}async function bi(t,e=15e3){let n;try{n=await(await fetch(t.replace(/^wss:/,"https:"),{headers:{accept:"application/nostr+json"},signal:AbortSignal.timeout(e),credentials:"omit"})).json()}catch{throw new T("relayUnreachable")}let i=n?.pubkey;if(typeof i!="string"||!/^[0-9a-f]{64}$/i.test(i))throw new T("noRelayContact");return i.toLowerCase()}function ne(t){let e=Ge(t);if(e.type!=="profile"||!e.pubkey)throw new Error("Not an npub");return e.pubkey}function cr(t){let e=t.match(/^39735:[0-9a-f]{64}:((?:https|wss):\/\/.+)$/)?.[1];if(e)try{return Gt(new URL(e).href.replace(/\/$/,""))}catch{return}let n=t.match(/^39735:[0-9a-f]{64}:(https|wss)\/\/(.+)$/);if(n){let[,o,r]=n,s=r.replace(/^\[([0-9a-f.]|%3A)+\]/i,a=>a.replace(/%3A/gi,":")).replace(/^([^/?#@\\]+)%3A(\d+)(?=[/?#\\]|$)/i,"$1:$2");try{let a=new URL(`${o}://${s}`);return a.pathname=a.pathname.replace(/%3A/gi,":"),Gt(a.href.replace(/\/$/,""))}catch{return}}let i=t.match(/^39735:[0-9a-f]{64}:(npub1[02-9ac-hj-np-z]+)$/)?.[1];if(i)try{if(Rn(i).type==="npub")return{label:ue(i),link:`https://njump.me/${i}`}}catch{return}}function yi(t){let e=new URL(t);if(e.protocol!=="wss:"&&e.protocol!=="ws:")throw new Error("Not a relay");return`wss://${e.host}${e.pathname.replace(/\/+/g,"/").replace(/\/$/,"")}`}function ec(t){let e=new URL(t);if(e.protocol!=="https:"&&e.protocol!=="http:")throw new Error("Not a web page");if(/^((m|www|mobile)\.)?(x|twitter)\.com$/.test(e.hostname)){let[,a,c]=e.pathname.match(/^\/([^/]+)\/status\/(\d+)\/?$/)??[];if(a)return`https://x.com/${a.toLowerCase()}/status/${c}`}let n=tc(e);if(n&&/^[\w-]{11}$/.test(n))return`https://www.youtube.com/watch?v=${n}`;let i=e.hostname.replace(/^(?:(?:m|mobile)\.)+/,"")+(e.port&&`:${e.port}`),o=e.pathname.replace(/\/+/g,"/").replace(/\/$/,""),r=new URLSearchParams(e.search);for(let a of[...r.keys()])/^(utm_.*|fbclid|gclid|mc_cid)$/i.test(a)&&r.delete(a);r.sort();let s=r.toString();return`https://${i}${o}${s&&`?${s}`}`}function tc({hostname:t,pathname:e,searchParams:n}){if(t==="youtu.be")return e.split("/")[1];if(/^((www|m)\.)?youtube\.com$/.test(t))return e==="/watch"?n.get("v"):e.startsWith("/shorts/")?e.split("/")[2]:void 0}var ue=t=>t.length>20?`${t.slice(0,12)}...${t.slice(-4)}`:t;var ve=class{target;event;#e;#i;#t;#n;#r;#o;#l;#s;#a;#d;#c=!1;constructor(e){this.#e=e,this.#i=e.client,this.#t=e.listener,this.#n=e.signal,this.#n.addEventListener("abort",()=>this.#r?.()),this.#d=this.#u(e.force)}async settled(){let e=await this.#d;if(!this.#a)throw new T(this.#s?"walletUnreachable":"noAddress");return{target:this.target,pubkey:e,provider:await this.#a}}retry(){return this.#c?(this.#d=this.#u(!0),!0):!this.#l||!this.#s||this.#a?!1:(this.#m(this.#l,this.#o),!0)}#u(e){this.#c=!1;let n=this.#f(e);return n.catch(i=>{this.#c=!0,this.#b(i)}),n}async#f(e){let{profiles:n,pubkey:i,relays:o}=this.#e,r=this.target=await this.#e.target,s=Z(r.relayHints,{publicOnly:!0}).slice(0,3),a=Z([...o,...s]),c=o.length>0?a:Z([...ee,...s]);r.isContact&&!this.#n.aborted&&this.#t.onDoubt?.("contact");let l=this.#h(r,c,a);i&&r.type==="relay"&&this.#t.onDoubt&&this.#p(r.url,i);let h=i;if(!h){let p=await l,f=p?Yo(p):[],[m]=f;m&&f.length===1?(h=m.pubkey,m.relay&&(a=[...a,...Z([m.relay],{publicOnly:!0})])):(h=p?.pubkey??(r.type==="event"?void 0:r.pubkey),f.length>1&&!this.#n.aborted&&this.#t.onSplit?.(f.length))}if(!h)throw new T("noPost");if(this.#n.aborted)return h;this.#t.onPubkey?.(h),this.#r?.();let u=[n.watch(h,p=>{this.#o=h,this.#l=p,this.#t.onProfile?.(p,h),this.#m(p,h)}),n.watchRelayList(h,p=>this.#t.onRelayList?.(p,h))];if(this.#r=()=>u.forEach(p=>p()),await Promise.all([l,n.load(h,a,{force:e})]),!this.#l)throw new T("noProfile");if(!ci(this.#l))throw new T("noAddress");return h}async#p(e,n){let i=await bi(e,5e3).catch(()=>{});this.#n.aborted||this.#t.onDoubt?.(i===n?void 0:i?"otherAdmin":"unknownAdmin")}#m(e,n){let i=ci(e);if(i&&i.url===this.#s&&this.#a||(this.#s=i?.url,this.#a=void 0,this.#t.onProvider(void 0,n),!i))return;let o=qo(i);this.#a=o,o.then(r=>{this.#a===o&&!this.#n.aborted&&this.#t.onProvider(r,n)},r=>{this.#a===o&&(this.#a=void 0,this.#b(r))})}async#h(e,n,i){let{type:o,eventId:r,address:s,kind:a,pubkey:c}=e;if(o!=="event"&&o!=="address")return;let l=r?{ids:[r]}:{kinds:[a],authors:[c],"#d":[s.split(":").slice(2).join(":")]};if(await this.#g(n,l),this.event||!c||this.#e.pubkey||this.#n.aborted)return this.event;let h=await or(this.#i,c,[...Pt,...i],{timeoutMs:3e3,signal:this.#n});return await this.#g(h?Ne(h).filter(u=>!n.includes(u)):[],l),this.event}async#g(e,n){let i=new AbortController,o=()=>i.abort();this.#n.addEventListener("abort",o),await this.#i.collect(e,n,r=>{Pe(r,this.event)&&(this.event=r),n.ids&&o()},{timeoutMs:n.ids?8e3:3e3,signal:i.signal}),this.#n.removeEventListener("abort",o)}#b(e){this.#n.aborted||this.#t.onError?.(e)}};var ic=100,dr=300,Ee=class{#e;#i;#t;#n=new Map;#r=new Map;#o=new Set;constructor(e,n,i){this.#e=e,this.#i=n,this.#t=i}watch(e,n){let i=cr(e);if(i){n({text:i.label,url:i.link});return}let o=this.#r.get(e);if(o){o.push(n);let r=this.#n.get(e);r&&n(hr(r));return}this.#r.set(e,[n]),this.#o.size===0&&setTimeout(()=>this.#l(),ic),this.#o.add(e)}addRelays(e){let n=e.filter(o=>!this.#i.includes(o));if(n.length===0||this.#t.aborted)return;this.#i=[...this.#i,...n];let i=[...this.#r.keys()].filter(o=>!this.#n.has(o)&&!this.#o.has(o));this.#s(i,n)}#l(){let e=[...this.#o];this.#o.clear(),this.#s(e,this.#i)}#s(e,n){let i={timeoutMs:8e3,signal:this.#t},o=e.filter(s=>/^[0-9a-f]{64}$/.test(s));o.length>0&&this.#e.collect(n,{ids:o},s=>this.#a(s.id,s),i);let r=e.map(s=>s.match(/^(\d+):([0-9a-f]{64}):(.*)$/s)).filter(s=>s!==null);if(r.length>0){let s=l=>[...new Set(r.map(h=>h[l]))],a={kinds:s(1).map(Number),authors:s(2),"#d":s(3)},c=l=>this.#a(`${l.kind}:${l.pubkey}:${K(l,"d")??""}`,l);this.#e.collect(n,a,c,i)}}#a(e,n){if(!(this.#t.aborted||!Pe(n,this.#n.get(e)))){this.#n.set(e,n);for(let i of this.#r.get(e)??[])i(hr(n))}}};function ur(t){let[e,n,...i]=t.split(":");try{return`https://njump.me/${n?Cn({kind:Number(e),pubkey:n,identifier:i.join(":")}):Ln({id:t})}`}catch{return}}function hr(t){let{id:e,kind:n,pubkey:i}=t,o=K(t,"d"),s=n>=3e4&&n<4e4&&o!==void 0?Cn({kind:n,pubkey:i,identifier:o}):Ln({id:e,kind:n,author:i});return{text:oc(t),url:`https://njump.me/${s}`}}function oc(t){if(t.kind===40)try{let{name:n}=JSON.parse(t.content);if(typeof n=="string")return pt(n,dr)}catch{}let e=t.kind===1?void 0:K(t,"title")??K(t,"name")??K(t,"alt");return pt(e||t.content,dr)||`kind ${t.kind}`}var Xe=`/*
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
 * The colors by amount, with white or black text on them. All of these are those of nostr-zap-view
 * and must stay as they are.
 */

.zap-amount-100 {
  --top: #1565c0;
  --body: #1e88e5;
  --on-top: #fff;
  --on-body: #fff;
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
  --on-top: #fff;
  --on-body: #fff;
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
`;var fr=`:host {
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
    flex-wrap: wrap;
    align-items: center;
    gap: 8px 11px;
    line-height: 1.3;

    /* A long name is cut. The button for the login goes below instead, where it has no room. */
    & .sender {
      flex-basis: 70px;
    }

    &.is-nobody .sender {
      flex-basis: auto;
    }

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
    max-width: 100%;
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
`;var Yt=`/* The small bolt where no Zap has arrived yet. Its gray stands out from light and from dark. */

.waiting-bolt {
  display: block;
  flex-shrink: 0;

  & .body {
    fill: #7f828a;
    stroke: #7f828a;
    stroke-linejoin: round;
    stroke-width: 11;
  }

  & .face {
    fill: #fff;
    animation: look-around 6s ease-in-out var(--loops, infinite);
  }

  & .eyes {
    transform-origin: 33.5px 32px;
    animation: blink 6s ease-in-out var(--loops, infinite);
  }

  & .mouth {
    fill: none;
    stroke: #fff;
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
`;var cc=.18,lc=.4;function pr(t){if(!t.startsWith("rgb")){let s=d("span",{hidden:!0});s.style.color=`color-mix(in srgb, ${t}, ${t})`,document.documentElement.append(s),t=getComputedStyle(s).color.replace("color(srgb",""),s.remove()}let e=t.startsWith("rgb")?255:1,[n=0,i=0,o=0,r=1]=(t.match(/[\d.]+(?:e-?\d+)?/gi)??[]).map(Number);return{luminance:yn([n,i,o].map(s=>s/e)),alpha:r}}function dc(t){for(let e=t;e;e=e.parentElement){let{backgroundColor:n,backgroundImage:i}=getComputedStyle(e);if(i!=="none")return;let{luminance:o,alpha:r}=pr(n);if(r>.5)return o}}function Je(t){let e=pr(getComputedStyle(t).color).luminance;return e<=cc?"light":e>lc||e>(dc(t)??1)?"dark":"light"}function Xt(t){let e=d("span",{class:"theme-sensor"});return e.setAttribute("aria-hidden","true"),e.addEventListener("transitionend",t),e}var mr="http://www.w3.org/2000/svg";function gt(t,e,n=!1){let i=document.createElementNS(mr,"svg");i.setAttribute("class",`icon ${t}`),i.setAttribute("viewBox","0 0 24 24"),i.setAttribute("aria-hidden","true");let o=document.createElementNS(mr,"path");return o.setAttribute("d",e),o.setAttribute(n?"fill":"stroke","none"),o.setAttribute(n?"stroke":"fill","currentColor"),n&&o.setAttribute("stroke-width","2.4"),i.append(o),i}var ke=()=>gt("bolt","M13.5 1.5 4 13.6h6.2L8.8 22.5 20 9.6h-7z"),gr=()=>gt("cross","m5 5 14 14M19 5 5 19",!0),br=()=>gt("arrow-left","M20 12H5m7-7-7 7 7 7",!0),yr=()=>gt("chevron-down","m5 9 7 7 7-7",!0),wr=()=>gt("arrow-turn","M5 4v11h13m-5-5 5 5-5 5",!0);var Be=(t=>(t[t.Border=-1]="Border",t[t.Data=0]="Data",t[t.Function=1]="Function",t[t.Position=2]="Position",t[t.Timing=3]="Timing",t[t.Alignment=4]="Alignment",t))(Be||{}),hc=[0,1],vr=[1,0],Er=[2,3],kr=[3,2],uc={L:hc,M:vr,Q:Er,H:kr},fc=/^\d*$/,pc=/^[A-Z0-9 $%*+./:-]*$/,wi="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",ki=1,Si=40,xr=3,mc=3,Jt=40,gc=10,Sr=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],Ar=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],xi=class{constructor(e,n,i,o){if(this.version=e,this.ecc=n,e<ki||e>Si)throw new RangeError("Version value out of range");if(o<-1||o>7)throw new RangeError("Mask value out of range");this.size=e*4+17;let r=Array.from({length:this.size}).fill(!1);for(let a=0;a<this.size;a++)this.modules.push(r.slice()),this.types.push(r.map(()=>0));this.drawFunctionPatterns();let s=this.addEccAndInterleave(i);if(this.drawCodewords(s),o===-1){let a=1e9;for(let c=0;c<8;c++){this.applyMask(c),this.drawFormatBits(c);let l=this.getPenaltyScore();l<a&&(o=c,a=l),this.applyMask(c)}}this.mask=o,this.applyMask(o),this.drawFormatBits(o)}size;mask;modules=[];types=[];getModule(e,n){return e>=0&&e<this.size&&n>=0&&n<this.size&&this.modules[n][e]}drawFunctionPatterns(){for(let i=0;i<this.size;i++)this.setFunctionModule(6,i,i%2===0,Be.Timing),this.setFunctionModule(i,6,i%2===0,Be.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),n=e.length;for(let i=0;i<n;i++)for(let o=0;o<n;o++)i===0&&o===0||i===0&&o===n-1||i===n-1&&o===0||this.drawAlignmentPattern(e[i],e[o]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let n=this.ecc[1]<<3|e,i=n;for(let r=0;r<10;r++)i=i<<1^(i>>>9)*1335;let o=(n<<10|i)^21522;for(let r=0;r<=5;r++)this.setFunctionModule(8,r,be(o,r));this.setFunctionModule(8,7,be(o,6)),this.setFunctionModule(8,8,be(o,7)),this.setFunctionModule(7,8,be(o,8));for(let r=9;r<15;r++)this.setFunctionModule(14-r,8,be(o,r));for(let r=0;r<8;r++)this.setFunctionModule(this.size-1-r,8,be(o,r));for(let r=8;r<15;r++)this.setFunctionModule(8,this.size-15+r,be(o,r));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let i=0;i<12;i++)e=e<<1^(e>>>11)*7973;let n=this.version<<12|e;for(let i=0;i<18;i++){let o=be(n,i),r=this.size-11+i%3,s=Math.floor(i/3);this.setFunctionModule(r,s,o),this.setFunctionModule(s,r,o)}}drawFinderPattern(e,n){for(let i=-4;i<=4;i++)for(let o=-4;o<=4;o++){let r=Math.max(Math.abs(o),Math.abs(i)),s=e+o,a=n+i;s>=0&&s<this.size&&a>=0&&a<this.size&&this.setFunctionModule(s,a,r!==2&&r!==4,Be.Position)}}drawAlignmentPattern(e,n){for(let i=-2;i<=2;i++)for(let o=-2;o<=2;o++)this.setFunctionModule(e+o,n+i,Math.max(Math.abs(o),Math.abs(i))!==1,Be.Alignment)}setFunctionModule(e,n,i,o=Be.Function){this.modules[n][e]=i,this.types[n][e]=o}addEccAndInterleave(e){let n=this.version,i=this.ecc;if(e.length!==Qt(n,i))throw new RangeError("Invalid argument");let o=Ar[i[0]][n],r=Sr[i[0]][n],s=Math.floor(vi(n)/8),a=o-s%o,c=Math.floor(s/o),l=[],h=Ac(r);for(let p=0,f=0;p<o;p++){let m=e.slice(f,f+c-r+(p<a?0:1));f+=m.length;let b=Tc(m,h);p<a&&m.push(0),l.push(m.concat(b))}let u=[];for(let p=0;p<l[0].length;p++)l.forEach((f,m)=>{(p!==c-r||m>=a)&&u.push(f[p])});return u}drawCodewords(e){if(e.length!==Math.floor(vi(this.version)/8))throw new RangeError("Invalid argument");let n=0;for(let i=this.size-1;i>=1;i-=2){i===6&&(i=5);for(let o=0;o<this.size;o++)for(let r=0;r<2;r++){let s=i-r,c=(i+1&2)===0?this.size-1-o:o;!this.types[c][s]&&n<e.length*8&&(this.modules[c][s]=be(e[n>>>3],7-(n&7)),n++)}}}applyMask(e){if(e<0||e>7)throw new RangeError("Mask value out of range");for(let n=0;n<this.size;n++)for(let i=0;i<this.size;i++){let o;switch(e){case 0:o=(i+n)%2===0;break;case 1:o=n%2===0;break;case 2:o=i%3===0;break;case 3:o=(i+n)%3===0;break;case 4:o=(Math.floor(i/3)+Math.floor(n/2))%2===0;break;case 5:o=i*n%2+i*n%3===0;break;case 6:o=(i*n%2+i*n%3)%2===0;break;case 7:o=((i+n)%2+i*n%3)%2===0;break;default:throw new Error("Unreachable")}!this.types[n][i]&&o&&(this.modules[n][i]=!this.modules[n][i])}}getPenaltyScore(){let e=0;for(let r=0;r<this.size;r++){let s=!1,a=0,c=[0,0,0,0,0,0,0];for(let l=0;l<this.size;l++)this.modules[r][l]===s?(a++,a===5?e+=xr:a>5&&e++):(this.finderPenaltyAddHistory(a,c),s||(e+=this.finderPenaltyCountPatterns(c)*Jt),s=this.modules[r][l],a=1);e+=this.finderPenaltyTerminateAndCount(s,a,c)*Jt}for(let r=0;r<this.size;r++){let s=!1,a=0,c=[0,0,0,0,0,0,0];for(let l=0;l<this.size;l++)this.modules[l][r]===s?(a++,a===5?e+=xr:a>5&&e++):(this.finderPenaltyAddHistory(a,c),s||(e+=this.finderPenaltyCountPatterns(c)*Jt),s=this.modules[l][r],a=1);e+=this.finderPenaltyTerminateAndCount(s,a,c)*Jt}for(let r=0;r<this.size-1;r++)for(let s=0;s<this.size-1;s++){let a=this.modules[r][s];a===this.modules[r][s+1]&&a===this.modules[r+1][s]&&a===this.modules[r+1][s+1]&&(e+=mc)}let n=0;for(let r of this.modules)n=r.reduce((s,a)=>s+(a?1:0),n);let i=this.size*this.size,o=Math.ceil(Math.abs(n*20-i*10)/i)-1;return e+=o*gc,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,n=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,i=[6];for(let o=this.size-7;i.length<e;o-=n)i.splice(1,0,o);return i}}finderPenaltyCountPatterns(e){let n=e[1],i=n>0&&e[2]===n&&e[3]===n*3&&e[4]===n&&e[5]===n;return(i&&e[0]>=n*4&&e[6]>=n?1:0)+(i&&e[6]>=n*4&&e[0]>=n?1:0)}finderPenaltyTerminateAndCount(e,n,i){return e&&(this.finderPenaltyAddHistory(n,i),n=0),n+=this.size,this.finderPenaltyAddHistory(n,i),this.finderPenaltyCountPatterns(i)}finderPenaltyAddHistory(e,n){n[0]===0&&(e+=this.size),n.pop(),n.unshift(e)}};function ye(t,e,n){if(e<0||e>31||t>>>e)throw new RangeError("Value out of range");for(let i=e-1;i>=0;i--)n.push(t>>>i&1)}function be(t,e){return(t>>>e&1)!==0}var bt=class{constructor(e,n,i){if(this.mode=e,this.numChars=n,this.bitData=i,n<0)throw new RangeError("Invalid argument");this.bitData=i.slice()}getData(){return this.bitData.slice()}},bc=[1,10,12,14],yc=[2,9,11,13],wc=[4,8,16,16];function Tr(t,e){return t[Math.floor((e+7)/17)+1]}function Rr(t){let e=[];for(let n of t)ye(n,8,e);return new bt(wc,t.length,e)}function xc(t){if(!Lr(t))throw new RangeError("String contains non-numeric characters");let e=[];for(let n=0;n<t.length;){let i=Math.min(t.length-n,3);ye(Number.parseInt(t.substring(n,n+i),10),i*3+1,e),n+=i}return new bt(bc,t.length,e)}function vc(t){if(!Cr(t))throw new RangeError("String contains unencodable characters in alphanumeric mode");let e=[],n;for(n=0;n+2<=t.length;n+=2){let i=wi.indexOf(t.charAt(n))*45;i+=wi.indexOf(t.charAt(n+1)),ye(i,11,e)}return n<t.length&&ye(wi.indexOf(t.charAt(n)),6,e),new bt(yc,t.length,e)}function Ec(t){return t===""?[]:Lr(t)?[xc(t)]:Cr(t)?[vc(t)]:[Rr(Sc(t))]}function Lr(t){return fc.test(t)}function Cr(t){return pc.test(t)}function kc(t,e){let n=0;for(let i of t){let o=Tr(i.mode,e);if(i.numChars>=1<<o)return Number.POSITIVE_INFINITY;n+=4+o+i.bitData.length}return n}function Sc(t){t=encodeURI(t);let e=[];for(let n=0;n<t.length;n++)t.charAt(n)!=="%"?e.push(t.charCodeAt(n)):(e.push(Number.parseInt(t.substring(n+1,n+3),16)),n+=2);return e}function vi(t){if(t<ki||t>Si)throw new RangeError("Version number out of range");let e=(16*t+128)*t+64;if(t>=2){let n=Math.floor(t/7)+2;e-=(25*n-10)*n-55,t>=7&&(e-=36)}return e}function Qt(t,e){return Math.floor(vi(t)/8)-Sr[e[0]][t]*Ar[e[0]][t]}function Ac(t){if(t<1||t>255)throw new RangeError("Degree out of range");let e=[];for(let i=0;i<t-1;i++)e.push(0);e.push(1);let n=1;for(let i=0;i<t;i++){for(let o=0;o<e.length;o++)e[o]=Ei(e[o],n),o+1<e.length&&(e[o]^=e[o+1]);n=Ei(n,2)}return e}function Tc(t,e){let n=e.map(i=>0);for(let i of t){let o=i^n.shift();n.push(0),e.forEach((r,s)=>n[s]^=Ei(r,o))}return n}function Ei(t,e){if(t>>>8||e>>>8)throw new RangeError("Byte out of range");let n=0;for(let i=7;i>=0;i--)n=n<<1^(n>>>7)*285,n^=(e>>>i&1)*t;return n}function Rc(t,e,n=1,i=40,o=-1,r=!0){if(!(ki<=n&&n<=i&&i<=Si)||o<-1||o>7)throw new RangeError("Invalid value");let s,a;for(s=n;;s++){let u=Qt(s,e)*8,p=kc(t,s);if(p<=u){a=p;break}if(s>=i)throw new RangeError("Data too long")}for(let u of[vr,Er,kr])r&&a<=Qt(s,u)*8&&(e=u);let c=[];for(let u of t){ye(u.mode[0],4,c),ye(u.numChars,Tr(u.mode,s),c);for(let p of u.getData())c.push(p)}let l=Qt(s,e)*8;ye(0,Math.min(4,l-c.length),c),ye(0,(8-c.length%8)%8,c);for(let u=236;c.length<l;u^=253)ye(u,8,c);let h=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((u,p)=>h[p>>>3]|=u<<7-(p&7)),new xi(s,e,h,o)}function Pr(t,e){let{ecc:n="L",boostEcc:i=!1,minVersion:o=1,maxVersion:r=40,maskPattern:s=-1,border:a=1}=e||{},c=typeof t=="string"?Ec(t):Array.isArray(t)?[Rr(t)]:void 0;if(!c)throw new Error(`uqr only supports encoding string and binary data, but got: ${typeof t}`);let l=Rc(c,uc[n],o,r,s,i),h=Lc({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},a);return e?.invert&&(h.data=h.data.map(u=>u.map(p=>!p))),e?.onEncoded?.(h),h}function Lc(t,e=1){if(!e)return t;let{size:n}=t,i=n+e*2;t.size=i,t.data.forEach(r=>{for(let s=0;s<e;s++)r.unshift(!1),r.push(!1)});for(let r=0;r<e;r++)t.data.unshift(Array.from({length:i},s=>!1)),t.data.push(Array.from({length:i},s=>!1));let o=Be.Border;t.types.forEach(r=>{for(let s=0;s<e;s++)r.unshift(o),r.push(o)});for(let r=0;r<e;r++)t.types.unshift(Array.from({length:i},s=>o)),t.types.push(Array.from({length:i},s=>o));return t}function en(t){let{data:e,size:n}=Pr(t,{border:2}),i=e.flatMap((a,c)=>a.map((l,h)=>l?`M${h} ${c}h1v1h-1z`:"")).join(""),o="http://www.w3.org/2000/svg",r=document.createElementNS(o,"svg");r.setAttribute("viewBox",`0 0 ${n} ${n}`),r.setAttribute("shape-rendering","crispEdges");let s=document.createElementNS(o,"path");return s.setAttribute("d",i),r.append(s),r}var Nr="anyzap.wallet",tn=class{#e=d("span",{class:"number"});#i=d("div",{class:"payee"});#t=d("div",{},this.#i,d("div",{class:"amount"},this.#e,d("small",{}," sats")));#n=d("div",{class:"qr",onclick:()=>this.#h()});#r=d("button",{type:"button",class:"secondary-button",onclick:()=>this.#h()});#o=d("button",{type:"button",class:"zap-button",onclick:()=>this.#g()});#l=d("option",{value:_n});#s=d("select",{name:"wallet"},this.#l);#a=d("a");#d=d("p",{class:"status",role:"status"});#c;#u;#f;#p;element=d("div",{class:"invoice-view"},this.#t,this.#n,this.#d,this.#o,d("div",{class:"pay-row"},this.#s,this.#a),this.#r);constructor(e,n,i){this.#c=e,this.#u=n,this.#f=i,this.#n.setAttribute("aria-hidden","true"),this.#o.textContent=e.browserWallet,this.#a.textContent=e.openWallet,this.#s.append(...On.map(([r,s])=>d("option",{value:s},r))),this.#s.setAttribute("aria-label",e.wallet);let o=Cc(Nr);On.some(([,r])=>r===o)&&(this.#s.value=o),this.#s.addEventListener("change",()=>this.#m()),this.#a.addEventListener("click",()=>Pc(Nr,this.#s.value)),this.#a.addEventListener("pointerenter",()=>this.#m()),this.#a.addEventListener("focus",()=>{this.#m(),this.#a.hidden&&this.#o.focus()})}show(e){this.#p=e;let n=e.msats/1e3;this.#e.textContent=j(n),this.#t.className=["card due",...Ue(n,this.#u)].join(" "),this.#i.textContent=this.#c.payTo(e.payee),this.#n.replaceChildren(en(`lightning:${e.bolt11}`.toUpperCase())),this.#r.textContent=this.#c.copy,this.#d.textContent=this.#c.waiting,this.#m()}clear(){this.#p=void 0}#m(){let e=!!window.webln;this.#o.hidden=!e,this.#l.textContent=e?this.#c.otherWallet:this.#c.defaultWallet,this.#a.hidden=e&&this.#s.value===_n,this.#a.className=e?"secondary-button":"zap-button",this.#a.href=this.#s.value+(this.#p?.bolt11??"")}async#h(){if(this.#p){try{await navigator.clipboard.writeText(this.#p.bolt11),this.#r.textContent=this.#c.copied}catch{this.#r.textContent=this.#c.copyFailed}setTimeout(()=>this.#r.textContent=this.#c.copy,2e3)}}async#g(){let{webln:e}=window,n=this.#p;if(!(!e||!n)){this.#o.disabled=!0,this.#d.textContent=this.#c.waiting;try{if(await e.enable(),n!==this.#p)return;await e.sendPayment(n.bolt11),n===this.#p&&this.#f()}catch{n===this.#p&&(this.#d.textContent=this.#c.browserWalletFailed)}finally{this.#o.disabled=!1}}}};function Cc(t){try{return localStorage.getItem(t)}catch{return null}}function Pc(t,e){try{localStorage.setItem(t,e)}catch{}}var Nc=/^(?:([\w.+-]+)@)?([\w_-]+(\.[\w_-]+)+)$/;var Br;try{Br=fetch}catch{}async function Mr(t){let e=t.match(Nc);if(!e)return null;let[,n="_",i]=e;try{let o=`https://${i}/.well-known/nostr.json?name=${n}`,r=await Br(o,{redirect:"manual"});if(r.status!==200)throw Error("Wrong response code");let s=await r.json(),a=s.names[n];return a?{pubkey:a,relays:s.relays?.[a]}:null}catch{return null}}var yt='data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path fill="%23b9bcc2" d="M0 0h48v48H0z"/><circle cx="24" cy="19" r="8" fill="%23fff"/><path d="M8 48c0-13 8-19 16-19s16 6 16 19z" fill="%23fff"/></svg>%0A';function ie(t){let e=d("img",{class:"avatar",src:yt,alt:"",width:t,height:t,loading:"lazy",referrerPolicy:"no-referrer"});return e.addEventListener("error",()=>{e.src!==yt&&(e.src=yt)}),e}function X(t,e){t.src=Ie(e)??yt}var Qe=class{receipt;element;#e;#i;constructor(e,n){this.receipt=e,this.#e=n;let{sender:i,comment:o,msats:r,createdAt:s}=e,{text:a,language:c}=n,l=ie(44),h=i?Mc(Ir(i),l):l,u=d(i?"a":"span",{class:"sender-name"}),p=d("span",{class:"sender-id"});i?(h.tabIndex=-1,h.setAttribute("aria-hidden","true"),Object.assign(u,{href:Ir(i),target:"_blank",rel:"noopener noreferrer"}),this.#n(i,l,u,p)):u.textContent=a.anonymousSender;let f=new Date(s*1e3),m=d("time",{dateTime:f.toISOString(),title:f.toLocaleString()},Oi(s,c));this.#i=d("span",{class:"unverified",title:a.unverifiedHint,hidden:!0},a.unverified),this.element=d("li",{class:"card"},d("div",{class:"card-top"},d("div",{class:"from"},h,d("div",{class:"sender"},u,d("div",{class:"sender-details"},m,this.#i,p))),d("div",{class:"amount"},d("span",{class:"number"},j(Math.floor(r/1e3))),d("small",{}," sats"))),o?d("p",{class:"comment"},o):void 0,this.#t())}setVerified(e){this.#i.hidden=e!==!1,this.element.className=["card",...e?Ue(this.receipt.msats/1e3,this.#e.amountColors):[],...e===!1?["is-unverified"]:[]].join(" ")}#t(){let{references:e,text:n}=this.#e,i=this.receipt.zappedAddress??this.receipt.zappedEventId;if(!e||!i)return;let o=d("span",{},n.openPost),r=d("a",{class:"reference",target:"_blank",rel:"noopener noreferrer"},wr(),o),s=({text:c,url:l})=>{r.href=l,o.textContent=c},a=ur(i);return a&&(r.href=a),e.watch(i,s),r}#n(e,n,i,o){let{profiles:r,relays:s,signal:a,text:c,checkNames:l}=this.#e;i.classList.add("skeleton"),i.textContent="...";let h=f=>{i.classList.remove("skeleton"),i.textContent=f??c.nameless,i.title=f??"",f||(o.textContent=ue($(e)))},u,p=r.watch(e,f=>{o.textContent="",h(f.name),X(n,f.picture);let{nip05:m}=f;u=m,l&&Ic(m,e).then(b=>{b&&m===u&&(o.textContent=b)})});a.addEventListener("abort",p),r.load(e,s).then(()=>{r.get(e)||h(void 0)})}},Ir=t=>`https://njump.me/${ro({pubkey:t})}`;function Mc(t,e){return d("a",{href:t,target:"_blank",rel:"noopener noreferrer"},e)}async function Ic(t,e){return t&&(await Mr(t).catch(()=>null))?.pubkey===e?t.replace(/^_@/,"@"):void 0}var _c="http://www.w3.org/2000/svg";function et(t,e,...n){let i=document.createElementNS(_c,t);for(let[o,r]of Object.entries(e))i.setAttribute(o,r);return i.append(...n),i}var _r=t=>et("circle",{cx:t,cy:"32",r:"2.5"});function nn(){return et("svg",{class:"waiting-bolt",viewBox:"11 8 45 54","aria-hidden":"true"},et("path",{class:"body",d:"M35 14 17 36h14l-3 20 22-26H35z"}),et("g",{class:"face"},et("g",{class:"eyes"},_r("28"),_r("39")),et("path",{class:"mouth",d:"M31.5 36.5q2 2 4 0"})))}function on({empty:[t,e]}){return[d("div",{},t),d("div",{class:"invitation"},e)]}var rn=class{#e;#i=[];#t=d("li",{class:"list-end"});#n;#r;#o="";#l=!1;#s=!1;element=d("ul",{class:"cards dialog-list",tabIndex:0},this.#t);constructor(e){this.#e=e,this.element.setAttribute("aria-label",e.text.received),this.element.setAttribute("role","list"),this.#n=new IntersectionObserver(n=>{n.some(i=>i.isIntersecting)&&this.#d()},{root:this.element,rootMargin:"400px"}),e.signal.addEventListener("abort",()=>this.#n.disconnect())}start(){this.#d()}resume(){this.#l?this.#s=!0:this.#d()}add(e){let n=new Qe(e,this.#e),i=this.#i.findIndex(({receipt:o})=>o.createdAt<e.createdAt);i===-1&&(i=this.#i.length),this.element.insertBefore(n.element,this.#i[i]?.element??this.#t),this.#i.splice(i,0,n),this.#a(n),this.#t.classList.contains("empty")&&this.#c("nothing")}setPayee(e){this.#r=e,this.#i.forEach(n=>this.#a(n))}#a(e){let n=this.#r;e.setVerified(n===void 0?void 0:n!==null&&qt(e.receipt,n))}highlight(e){let n=this.#i.find(({receipt:{id:i}})=>i===e.id);n&&(n.element.classList.add("just-arrived"),n.element.scrollIntoView({block:"nearest"}))}async#d(){if(this.#l)return;this.#l=!0,this.#s=!1,this.#n.unobserve(this.#t),this.#c("loading");let e=await this.#e.feed.loadMore().catch(n=>(this.#o=me(n,this.#e.text),"failed"));if(this.#l=!1,!this.#e.signal.aborted){if(this.#s)return this.#d();e==="more"?this.#n.observe(this.#t):e==="unreachable"?this.#c("unreachable"):e==="failed"?this.#c("failed"):this.#c(this.#i.length===0?"empty":"nothing")}}#c(e){let{text:n}=this.#e;this.#t.className=`list-end ${e}`,this.#t.hidden=e==="nothing",this.element.classList.toggle("is-empty",e==="empty");let i={loading:[d("div",{class:"loading-spinner",role:"img",label:n.loading})],nothing:[],failed:[d("div",{role:"alert"},this.#o)],empty:[nn(),...on(n)],unreachable:[d("div",{role:"alert"},n.unreachable),d("button",{type:"button",class:"secondary-button",onclick:()=>{this.#d()}},n.retry)]};this.#t.replaceChildren(...i[e])}};var sn=class{#e;#i=d("span",{});input=d("input",{type:"text",name:"amount",inputMode:"numeric",autocomplete:"off",maxLength:14});element;constructor(e,n){this.#e=n;let{input:i}=this;i.setAttribute("aria-label",e),this.#i.setAttribute("aria-hidden","true"),this.element=d("label",{class:"sats"},d("span",{class:"typed"},this.#i,i),d("small",{},"sats")),i.addEventListener("input",o=>{o.isComposing||this.#t(),this.#n(),n()}),i.addEventListener("compositionend",()=>{this.#t(),this.#n(),n()})}get sats(){return Ii(this.input.value)}set sats(e){this.input.value=j(e),this.#n(),this.#e()}#t(){let{input:e}=this,{sats:n}=this;if(Number.isNaN(n))return;let i=(e.value.slice(e.selectionEnd??e.value.length).normalize("NFKC").match(/\d/g)??[]).length,o=j(n);if(o===e.value)return;let r=o.length;for(let s=i;s>0&&r>0;r--)/\d/.test(o[r-1])&&s--;e.value=o,e.setSelectionRange(r,r)}#n(){this.#i.textContent=this.input.value,this.element.classList.toggle("is-long",this.input.value.length>7)}};var Oc=8;function Hc(t){let e=G.findIndex(o=>t<o);if(e===0)return 0;if(e===-1)return G.length-1;let[n,i]=[G[e-1],G[e]];return e-1+Math.log(t/n)/Math.log(i/n)}var zc=t=>t>=1e3?`${t/1e3}k`:String(t),an=class{#e;#i;#t;#n=d("span",{class:"knob"});element;constructor(e,n,i){this.#e=i,this.#i=n,this.#t=G.map(o=>{let r=d("input",{type:"radio",name:"scale",value:String(o),label:`${j(o)} sats`});return r.addEventListener("change",()=>i(o)),r}),this.element=d("fieldset",{class:"scale"},d("legend",{class:"said"},e),...this.#t.map((o,r)=>d("label",{class:`stop ${this.#r(G[r])}`},o,d("span",{},zc(G[r])))),this.#n),this.#o()}show(e){this.#t.forEach((n,i)=>n.checked=G[i]===e),this.#n.hidden=!(e>0),!this.#n.hidden&&(this.#n.className=`knob ${this.#r(e)}`,this.#n.style.setProperty("--at",String(Hc(e))))}#r(e){return this.#i&&dt.find(([n])=>e>=n)?.[1]||""}#o(){let{element:e}=this,n,i=!1;e.addEventListener("pointerdown",o=>{n=o.isPrimary&&o.button===0?o.clientX:void 0,i=!1}),e.addEventListener("pointermove",o=>{if(n===void 0||!o.isPrimary)return;if(o.buttons===0)return void(n=void 0);if(!i&&Math.abs(o.clientX-n)<Oc)return;i=!0,e.setPointerCapture(o.pointerId);let{left:r,width:s}=e.getBoundingClientRect(),a=Math.floor((o.clientX-r)/s*G.length),c=G[Math.min(Math.max(a,0),G.length-1)];this.#t[G.indexOf(c)].checked||this.#e(c)});for(let o of["pointerup","pointercancel"])e.addEventListener(o,()=>{n=void 0,setTimeout(()=>i=!1)});e.addEventListener("click",o=>{i&&o.detail>0&&o.preventDefault()},{capture:!0})}};var Uc=3e4,Ai,cn=class{#e;#i=ie(36);#t=d("b",{class:"sender-name",tabIndex:-1});#n=d("span",{class:"sender-hint"});#r=d("button",{type:"button",class:"show-me",onclick:()=>{this.#h()}});element;#o=!0;#l=!1;#s=!1;#a;#d;#c=!1;#u;#f;constructor(e){this.#e=e,this.element=d("div",{class:"you"},this.#i,d("div",{class:"sender"},this.#t,this.#n),this.#r),e.signal.addEventListener("abort",()=>this.#u?.()),this.#y()}update(e){let n=z()?.pubkey??Ai,i=!!window.nostr?.getPublicKey;e===this.#o&&i===this.#l&&n===this.#d||(this.#o=e,this.#l=i,n!==this.#d&&this.#p(n),this.#y())}showExtension(e){Ai=e,this.update(this.#o)}#p(e){let{profiles:n,relays:i,signal:o}=this.#e;this.#d=e,this.#u?.(),this.#u=void 0,!(!e||o.aborted)&&(this.#c=!0,this.#u=n.watch(e,()=>this.#y()),n.load(e,i).then(()=>{e===this.#d&&(this.#c=!1,this.#y())}))}get#m(){if(!(this.#o&&(this.#l||z())))return this.#d?"change":this.#l?"showName":"logIn"}async#h(){let e=this.#m;if(!(this.#s||!e)){this.#b(!0);try{await(e==="showName"?this.#g():this.#e.logIn()),this.#a=void 0}catch{this.#a=e}this.#b(!1),this.#y()}}async#g(){let e=async()=>{let i=await window.nostr.getPublicKey();if(!/^[0-9a-f]{64}$/.test(i))throw new Error("no public key");if(Ai)return;let o=this.#r.getRootNode().activeElement===this.#r;this.showExtension(i),o&&this.#t.focus()},n=new Promise((i,o)=>setTimeout(o,Uc));await Promise.race([e(),n])}#b(e){this.#s=e,this.#r.setAttribute("aria-disabled",String(e))}#y(){let{text:e,profiles:n}=this.#e,i=this.#o?void 0:this.#d,o=i?n.get(i):void 0,r=i!==void 0&&!o&&this.#c,s=this.#m,a=this.#o?e.anonymousSender:e.you;this.#t.textContent=r?"...":i?o?.name??e.nameless:a,this.#t.title=o?.name??"",this.#t.classList.toggle("skeleton",r),this.#n.textContent=i&&!o?.name?ue($(i)):s==="showName"?e.extensionAccount:e.preview;let c=s==="logIn";this.#n.hidden=c,this.element.classList.toggle("is-nobody",c),this.#r.hidden=!s;let l=s!==void 0&&s===this.#a;this.#r.textContent=s?l?e.retry:e[s]:"",s==="change"&&!l?this.#r.setAttribute("aria-label",e.changeAccount):this.#r.removeAttribute("aria-label"),o?.picture!==this.#f&&(this.#f=o?.picture,X(this.#i,o?.picture))}};var ln=class{#e;#i;#t=ie(40);#n=d("a",{class:"recipient-name skeleton",target:"_blank",rel:"noopener noreferrer"},"...");#r=d("div",{class:"recipient-address"});recipient;#o;#l;#s=d("textarea",{class:"comment",name:"comment",rows:2,maxLength:300});#a;#d;#c=d("input",{type:"checkbox",name:"anonymous"});#u=d("label",{class:"check",hidden:!0},this.#c);#f=d("input",{type:"checkbox",name:"confirm"});#p=d("div",{class:"consent",hidden:!0});#m;#h=d("p",{class:"error",role:"alert"});#g=d("span");#b=d("button",{type:"submit",class:"zap-button wide",disabled:!0},ke(),this.#g);#y=d("p",{hidden:!0});#x=d("p",{role:"status"});#C;#R=!1;#E;#k;#w=!1;#v;#A=!1;#S=!1;element;constructor(e){this.#e=e;let n=this.#i=e.text;this.recipient=d("div",{class:"recipient"},this.#t,d("div",{},d("small",{},n.sendTo),this.#n,this.#r)),this.#l=new sn(n.amount,()=>this.#L()),this.#d=new an(n.pickAmount,e.amountColors,i=>{this.#S=!0,this.#l.sats=i}),this.#s.placeholder=n.comment,this.#s.setAttribute("aria-label",n.comment),this.#o=new cn({...e,logIn:()=>this.#P()}),this.#a=d("div",{class:"card draft"},d("div",{class:"card-top"},this.#o.element,this.#l.element),this.#s),this.#u.append(n.anonymous),this.#c.checked=e.anonymous,this.#c.addEventListener("change",()=>this.#L()),this.#f.addEventListener("change",()=>this.#L()),this.#s.addEventListener("input",()=>this.#I()),this.#m=d("div",{class:"fields"},this.#a,this.#d.element,this.#u,this.#p),this.element=d("form",{class:"send-view",noValidate:!0},e.about,this.#m,this.#h,this.#b,d("div",{class:"fine"},this.#y,this.#x)),this.element.addEventListener("input",()=>this.#S=!0),this.element.addEventListener("submit",i=>{i.preventDefault(),this.#T()}),this.#l.sats=In,this.refresh()}async#T(){if(this.#b.disabled)return;let e=this.#N();e&&(this.#w=!0,this.#h.textContent="",this.#L(),await this.#e.onSubmit(e),this.#w=!1,this.#v=void 0,this.#L(),this.#h.textContent&&this.#b.focus())}async#P(){let e=z()?.pubkey;await this.#e.logIn();let n=z()?.pubkey;n&&n!==e&&!this.#w&&(this.#c.checked=!1),this.refresh(),this.#L()}refresh(){if(this.#w)return;let e=!!(z()??window.nostr);if(e===this.#A){this.#o.update(this.#B);return}this.#A=e,e&&this.#S&&(this.#c.checked=!0),this.#u.hidden=!e,this.#L()}showProgress(e){this.#v=e,this.#L()}showExtension(e){this.#o.showExtension(e)}reset(){this.#l.sats=In,this.#s.value="",this.#s.style.height="",this.#S=!1}setRecipient(e){this.#k=e,this.#n.href=`https://njump.me/${e}`}setProfile(e){this.#n.classList.remove("skeleton"),this.#n.textContent=e.name??this.#i.nameless,this.#n.title=e.name??"",X(this.#t,e.picture)}setProvider(e){this.#E=e,this.#r.textContent=e?.label??"",e&&(this.#h.textContent=""),this.#L()}showSplit(e){this.#y.textContent=this.#i.split(e),this.#y.hidden=!1}awaitCheck(){this.#R=!0,this.#L()}setDoubt(e){let{doubts:n,confirmContact:i}=this.#i;if(this.#R=!1,e!==this.#C&&(this.#f.checked=!1),this.#C=e,this.#p.hidden=!e,e){let o=d("label",{class:"check"},this.#f,i);this.#p.replaceChildren(d("p",{},n[e]),o)}this.#L()}focus(){return window.matchMedia("(hover: hover) and (pointer: fine)").matches?(this.#l.input.select(),this.#l.input.focus(),!0):!1}showError(e){this.#n.classList.remove("skeleton"),this.#n.textContent==="..."&&(this.#n.textContent=this.#k?this.#i.nameless:""),!this.#E&&this.#k&&(this.#r.textContent=ue(this.#k)),this.#h.textContent=e}clearError(){this.#h.textContent=""}#N(){let{sats:e}=this.#l,{minMsats:n,maxMsats:i}=this.#E??{minMsats:1e3,maxMsats:1/0};if(!Number.isInteger(e)||!Number.isSafeInteger(e*1e3)||e<1){this.showError(this.#i.wholeSats);return}if(e*1e3<n||e*1e3>i){let o=j(Math.ceil(n/1e3)),r=j(Math.floor(i/1e3));this.showError(this.#i.range(o,r));return}return{msats:e*1e3,comment:this.#s.value.trim(),anonymous:this.#B}}get#B(){return!this.#A||this.#c.checked}#I(){this.#s.clientWidth!==0&&(this.#s.style.height="auto",this.#s.style.height=`${this.#s.scrollHeight}px`)}#L(){let{sats:e}=this.#l;this.#d.show(e),this.#a.className=["card draft",...Ue(e,this.#e.amountColors)].join(" "),this.#I();let n=!this.#p.hidden&&!this.#f.checked;this.#b.disabled=this.#w||!this.#E||this.#R||n,this.#b.classList.toggle("busy",this.#w),this.#m.inert=this.#w;let{gettingInvoice:i,checkingRecipient:o,zapAmount:r,zap:s,publicNamed:a,publicAnonymous:c}=this.#i;this.#o.update(this.#B);let l=this.#B?c:a;this.#x.textContent!==l&&(this.#x.textContent=l);let h=e>0?r(j(e)):s,u=this.#R&&this.#E!==void 0;this.#g.textContent=this.#w?this.#v??i:u?o:h}};var tt=class{#e=new AbortController;#i=d("div");#t;#n=d("button",{type:"button",class:"back-button"},br());#r=d("button",{type:"button",class:"zap-button wide"},ke());#o=d("h2",{id:"title"});#l=d("p",{class:"notice",role:"status"});#s;#a;#d;#c;#u;#f;#p;#m;#h;#g;#b;#y;#x;#C=0;#R;#E;constructor(e,{place:n=document.body,onReceipt:i}={}){let{client:o,profiles:r}=W(),{signal:s}=this.#e,a=We(e.lang),c=this.#d=F(a),l=e.theme??Je(n),h=Kt();h.look={language:a,theme:l};let u=e.to?ne(e.to):void 0,p=he(e.target),f=Ye(e.target,u),m=Z(e.relays??[]);this.#c=m.length>0?m:ee,this.#u=Promise.resolve(this.#c);let b=e.amountColors??!0;this.#f=new je(o,f,this.#c,y=>{this.#P(y),i?.(y)});let x=p.type==="profile"?new Ee(o,this.#c,s):void 0;this.#m=new rn({feed:this.#f,profiles:r,relays:m,references:x,checkNames:!0,amountColors:b,text:c,language:a,signal:s}),this.#h=new ln({text:c,anonymous:e.anonymous??!1,amountColors:b,profiles:r,relays:m,signal:s,about:this.#k(e.heading,p,u!==void 0),logIn:()=>h.open((this.#E=new AbortController).signal),onSubmit:y=>this.#T(y)}),u&&p.type==="relay"&&this.#h.awaitCheck(),this.#g=new tn(c,b,()=>{this.#v("list"),this.#h.reset(),this.#A(c.sent),this.#N()}),this.#p=new ve({client:o,profiles:r,target:f,pubkey:u,relays:m,force:!0,signal:s,listener:{onPubkey:y=>this.#h.setRecipient($(y)),onProfile:y=>this.#h.setProfile(y),onProvider:(y,O)=>{this.#h.setProvider(y),this.#m.setPayee(y&&{pubkey:O,signer:y.nostrPubkey})},onRelayList:(y,O)=>{if(m.length>0)return;let Te=Ft(y);this.#u=Xo(o,O,Te,s),this.#f.addRelays(Te)&&this.#m.resume(),x?.addRelays(Ne(y))},onSplit:y=>this.#h.showSplit(y),onDoubt:y=>this.#h.setDoubt(y),onError:y=>{this.#h.setProvider(void 0),this.#h.showError(me(y,c)),this.#m.setPayee(null)}}}),this.#s={list:d("div",{class:"view"},this.#m.element,d("div",{class:"footer"},this.#r)),send:d("div",{class:"view"},this.#h.element),invoice:d("div",{class:"view"},this.#g.element)};for(let y of Object.values(this.#s))y.tabIndex=-1;let B=c.titleTo(p.label);this.#a={list:{title:e.heading?.trim()||c.received,below:d("p",{class:"zapped"},Or(p))},send:{title:B,isHidden:!0,below:this.#h.recipient},invoice:{title:c.payment,below:d("p",{class:"zapped"},B)}},this.#t=this.#w(l,a),_e(this.#t,e.color),this.#v(e.view??"list"),this.#y=setInterval(()=>this.#h.refresh(),300),s.addEventListener("abort",ze(()=>this.#h.refresh())),document.body.append(this.#i),this.#t.showModal(),this.#N(),this.#m.start(),this.#f.listen()}close(){this.#t.close()}#k(e,n,i){let o=e?.trim(),r=n.type==="profile"&&!i;if(!(!o&&r))return d("div",{class:"about"},o?d("strong",{},o):void 0,r?void 0:d("p",{class:"zapped"},Or(n,this.#d.titleTo(n.label))))}#w(e,n){let i=d("button",{type:"button",class:"close-button",label:this.#d.close},gr());this.#n.setAttribute("aria-label",this.#d.back),this.#r.append(this.#d.zap);let o=d("dialog",{class:`look dialog ${e}`,lang:n},d("header",{},this.#n,d("div",{class:"heading"},this.#o,...Object.values(this.#a).map(({below:l})=>l)),i),this.#l,...Object.values(this.#s));o.setAttribute("aria-labelledby","title"),this.#i.attachShadow({mode:"open"}).append(d("style",{},Xe+Yt+fr),o);let{signal:r}=this.#e;i.addEventListener("click",()=>this.close()),this.#n.addEventListener("click",()=>{this.#C++,this.#R?.abort(),this.#E?.abort(),this.#v(this.#s.invoice.hidden?"list":"send"),this.#N()}),this.#r.addEventListener("click",()=>{this.#p.retry()&&this.#h.clearError(),this.#v("send"),this.#N()});let s=performance.now(),a=!1;o.addEventListener("pointerdown",l=>{a=l.target===o&&performance.now()-s>500}),o.addEventListener("click",l=>{l.target===o&&a&&this.close()}),o.addEventListener("close",()=>this.#B()),window.addEventListener("popstate",()=>this.close(),{signal:r});let c=0;return document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?c=Date.now():this.#f.listen({reconnect:Date.now()-c>3e3})},{signal:r}),o}#v(e){for(let[o,r]of Object.entries(this.#s))r.hidden=o!==e;for(let[o,{below:r}]of Object.entries(this.#a))r.hidden=o!==e;let{title:n,isHidden:i}=this.#a[e];this.#o.textContent=n,this.#o.className=`dialog-title${i?" said":""}`,this.#t.classList.toggle("is-list",e==="list"),this.#n.hidden=e==="list",e!=="list"&&this.#A(""),e!=="invoice"&&this.#g.clear()}#A(e){this.#l.textContent=e}#S(e){this.#b=e,clearInterval(this.#x),this.#f.expectFrom(e?.recipient),e&&(this.#x=setInterval(()=>this.#f.listen(),1e4))}async#T({msats:e,comment:n,anonymous:i}){let o=++this.#C;this.#E?.abort();let r=z(),s=()=>o!==this.#C||this.#e.signal.aborted;try{let{target:a,pubkey:c,provider:l}=await this.#p.settled(),h=await this.#u;if(s())return;let u=async m=>{let b=jo({target:a,recipient:c,address:m,kind:this.#p.event?.kind??a.kind,msats:e,comment:n,relays:h,lnurl:l.lnurl});if(!i&&z()?.pubkey!==r?.pubkey)throw new T("notSigned");let x;if(i)x=Fo(b);else{this.#h.showProgress(r?.waiting());let{signal:B}=this.#R=new AbortController,y=new Promise(O=>B.addEventListener("abort",()=>O(void 0)));x=await Promise.race([Ko(b,r,B),y]),x&&!r&&this.#h.showExtension(x.pubkey)}if(!(!x||s()))return this.#h.showProgress(void 0),Vo(l,x,e)},p=!!(a.strictAddress&&$o(l)),f;try{f=await u(p?a.strictAddress:a.address)}catch(m){if(m instanceof T&&m.code==="notAZap"&&!p&&a.strictAddress&&!s())f=await u(a.strictAddress),f&&Do(l);else throw m}if(!f||s())return;this.#S({bolt11:f.toLowerCase(),providerKey:l.nostrPubkey,recipient:c}),this.#v("invoice"),this.#g.show({bolt11:f,msats:e,payee:l.label}),this.#N()}catch(a){s()||this.#h.showError(me(a,this.#d))}}#P(e){this.#m.add(e);let n=this.#b;!n||e.invoice!==n.bolt11||e.signer!==n.providerKey||(this.#S(void 0),this.#v("list"),this.#h.reset(),this.#A(this.#d.arrived),this.#m.highlight(e),this.#N())}#N(){!this.#s.send.hidden&&this.#h.focus()||(this.#s.list.hidden?Object.values(this.#s).find(e=>!e.hidden)?.focus():this.#m.element.focus())}#B(){clearInterval(this.#x),clearInterval(this.#y),this.#g.clear(),this.#e.abort(),this.#R?.abort(),this.#E?.abort(),this.#f.close(),this.#i.remove()}};function Or({label:t,link:e},n=t){return d("a",{href:e,target:"_blank",rel:"noopener noreferrer",title:t},n)}var dn=`/* The widget in somebody else's page. It takes that page's font and text color. */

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
`;var nt=class{#e;#i=new Map;#t=d("ul",{class:"cards",hidden:!0});#n=d("div",{class:"waiting"},d("span"),d("span"));#r=d("p",{hidden:!0});#o=d("span");#l=yr();#s=d("button",{type:"button",class:"more",hidden:!0,onclick:()=>this.#p()},this.#o,this.#l);#a;#d=d("p",{class:"said",role:"status"});element;#c=5;#u;#f;constructor(e){this.#e=e;let{text:n}=e.card;this.#t.setAttribute("aria-label",n.received),this.#t.setAttribute("role","list"),this.#a=d("button",{type:"button",class:"more quiet",hidden:!0,onclick:()=>e.onOpen()},n.openUnverified),this.element=d("div",{},this.#t,this.#n,d("div",{class:"list-foot"},this.#r,this.#s,this.#a),this.#d)}get limit(){return this.#c}update(e){this.#u=e;let{text:n}=this.#e.card,{verified:i,hasUnverified:o,state:r,failure:s}=e,a=i.slice(0,this.#c);this.#m(a);let c=r==="unreachable"||r==="failed",l=r==="unreachable"?n.unreachable:r==="failed"?s:"";this.#t.hidden=a.length===0,this.#n.hidden=a.length>0,r==="loading"?(this.#n.className="waiting",this.#n.replaceChildren(d("span"),d("span"))):a.length>0?this.#n.replaceChildren():c||o?(this.#n.className="message",this.#n.replaceChildren(c?l:n.noneVerified)):this.#n.className!=="empty"&&(this.#n.className="empty",this.#n.replaceChildren(nn(),d("div",{},...on(n)))),this.#r.hidden=!c||a.length===0,this.#r.textContent=this.#r.hidden?"":l;let h=r==="loading",u=this.#s.matches(":focus"),p=r==="unreachable";if(h||(this.#s.hidden=!(p||r==="more"||i.length>a.length)),this.#s.setAttribute("aria-disabled",String(h)),this.#o.textContent=h?n.loading:p?n.retry:n.more,this.#l.toggleAttribute("hidden",h||p),this.#a.hidden=!o||!this.#s.hidden&&a.length>0,h||this.#f===void 0)return;let f=this.#t.children[this.#f];this.#f=void 0,this.#d.textContent=n.showing(a.length),u&&this.#s.hidden&&(f?.querySelector("a")??this.#a).focus()}#p(){let e=this.#u;if(!e||e.state==="loading")return;this.#f=this.#t.childElementCount;let{verified:n,state:i}=e;if(i==="unreachable")return this.#e.onMore();this.#c=Math.min(this.#c,n.length)+10,n.length>this.#c||i==="end"?this.update(e):this.#e.onMore()}#m(e){let n=e.map(i=>this.#i.get(i.id)??this.#h(i));for(let[i,{element:o}]of n.entries()){let r=this.#t.children[i];r!==o&&this.#t.insertBefore(o,r??null)}for(;this.#t.childElementCount>n.length;)this.#t.lastElementChild.remove()}#h(e){let n=new Qe(e,this.#e.card);return n.setVerified(!0),this.#i.set(e.id,n),n}};var it=class{limit=10;element;#e;#i=new Map;constructor(e,n){this.#e=e,this.element=d("button",{type:"button",class:"supporters",hidden:!0,onclick:n})}update({verified:e}){this.element.replaceChildren(...e.slice(0,this.limit).map(n=>this.#t(n)),d("span",{class:"said"},this.#e.text.openList)),this.element.hidden=e.length===0}#t({id:e,sender:n,msats:i}){let o=this.#i.get(e);if(o)return o;let{profiles:r,relays:s,amountColors:a,text:c,signal:l}=this.#e,h=ie(24),u=a&&dt.find(([m])=>i/1e3>=m)?.[1],p=d("span",{class:`chip ${u||""}`},h,_i(i),d("span",{class:"said"}," sats")),f=m=>{h.alt=m,p.title=m};if(f(n?c.nameless:c.anonymousSender),n){let m=r.watch(n,b=>{f(b.name??c.nameless),X(h,b.picture)});l.addEventListener("abort",m),r.load(n,s)}return this.#i.set(e,p),p}};function Hr(){customElements.get(le)||customElements.define(le,class extends HTMLElement{static observedAttributes=Hi;#e;#i=!1;connectedCallback(){this.#t()}open(t){return this.#i&&this.#n(),this.#e?.open(t)}disconnectedCallback(){this.#t()}attributeChangedCallback(){this.#t()}#t(){this.#i||(this.#i=!0,queueMicrotask(()=>{this.#i&&this.#n()}))}#n(){if(this.#i=!1,this.#e?.close(),this.#e=void 0,!!this.isConnected)try{let t=this.shadowRoot??this.attachShadow({mode:"open"});this.#e=new Ti(this,t,kt(this))}catch(t){console.error("[anyzap]",t)}}})}var Ti=class{#e;#i;#t;#n;#r=new AbortController;#o;#l;#s;#a;#d;#c=[];#u;#f=()=>{};#p=new Promise(e=>this.#f=e);#m="loading";#h="";#g=!1;#b;#y=!1;constructor(e,n,i){this.#e=e,this.#i=i,this.#t=We(i.lang);let o=this.#n=F(this.#t);this.#s=Z(i.relays??[]),this.#l=this.#s.length>0?this.#s:ee;let r=e.getAttribute("show"),s=r==="row",a=this.#C(s?o.zapShort:o.zap,r==="button"?i.view:"send"),c=()=>{this.open("list")},l=d("div",{lang:this.#t});r==="button"?l.append(a):s?(this.#o=new it(this.#R(),c),l.append(d("div",{class:"row"},this.#o.element,a))):(this.#o=new nt({card:this.#R(),onMore:()=>{this.#v()},onOpen:c}),l.append(d("div",{class:"list-head"},d("strong",{},o.received),a),this.#o.element));let h=()=>l.className=`look ${this.#x}${i.theme?" is-named":""}`;h(),l.append(Xt(h)),_e(l,i.color),n.replaceChildren(d("style",{},Xe+Yt+dn),l),this.#o&&this.#E()}close(){this.#r.abort()}open(e=this.#i.view){return new tt({...this.#i,view:e},{place:this.#e,onReceipt:n=>this.#A(n)})}get#x(){return this.#i.theme??Je(this.#e)}#C(e,n){let i=d("slot"),o=d("span",{},e),r=ke(),s=()=>{let a=this.#e.textContent?.trim();o.hidden=!!a,r.toggleAttribute("hidden",!!a?.includes("\u26A1"))};return i.addEventListener("slotchange",s),s(),d("button",{type:"button",class:"zap-button",onclick:()=>{this.open(n)}},r,o,i)}#R(){let{client:e,profiles:n}=W(),{signal:i}=this.#r;return he(this.#i.target).type==="profile"&&(this.#a=new Ee(e,this.#l,i)),{profiles:n,relays:this.#s,references:this.#a,checkNames:!1,amountColors:this.#i.amountColors??!0,text:this.#n,language:this.#t,signal:i}}#E(){let e=new IntersectionObserver(n=>{n.some(i=>i.isIntersecting)&&(e.disconnect(),this.#k())},{rootMargin:"200px"});e.observe(this.#e),this.#r.signal.addEventListener("abort",()=>e.disconnect())}#k(){let{client:e,profiles:n}=W(),{signal:i}=this.#r,{target:o,to:r}=this.#i,s=r?ne(r):void 0,a=Ye(o,s),c=this.#d=new je(e,a,this.#l,l=>this.#A(l));i.addEventListener("abort",()=>c.close()),new ve({client:e,profiles:n,target:a,pubkey:s,relays:this.#s,force:!1,signal:i,listener:{onProvider:(l,h)=>{l&&this.#w({pubkey:h,signer:l.nostrPubkey})},onRelayList:l=>{this.#s.length>0||(this.#a?.addRelays(Ne(l)),c.addRelays(Ft(l))&&(this.#m==="loading"?this.#y=!0:this.#v()))},onError:()=>this.#w(null)}}),this.#v()}#w(e){this.#u=e,this.#f(),this.#T()}async#v(){let e=this.#d,{signal:n}=this.#r;if(!e)return;this.#m="loading",this.#T();let i="more";for(let o=0;o<3&&this.#S.length<=this.#o.limit;o++){if(this.#y=!1,i=await e.loadMore().catch(r=>(this.#h=me(r,this.#n),"failed")),this.#c.length>0&&await this.#p,n.aborted)return;if(!this.#y&&(i!=="more"||!this.#u))break}this.#m=i==="end"&&this.#y?"more":i,this.#g=!0,this.#T()}#A(e){this.#r.signal.aborted||this.#c.some(({id:n})=>n===e.id)||(this.#c.push(e),this.#c.sort((n,i)=>i.createdAt-n.createdAt),this.#T())}get#S(){let e=this.#u;return e?this.#c.filter(n=>qt(n,e)):[]}#T(){let e=this.#S;if(!this.#g){if(e.length===0||this.#b)return;this.#b=setTimeout(()=>{this.#g=!0,this.#T()},1500),this.#r.signal.addEventListener("abort",()=>clearTimeout(this.#b));return}this.#o?.update({verified:e,hasUnverified:this.#u!==void 0&&e.length<this.#c.length,state:this.#m,failure:this.#h})}};var zr=Symbol.for("anyzap");function Yc(t){let e=t.composedPath().find(n=>n instanceof Element&&zi(n));if(e)try{new tt(kt(e),{place:e.parentElement??document.body}),t.preventDefault()}catch(n){console.error("[anyzap]",n)}}function Xc(){if(typeof document>"u")return;let t=document;t[zr]||(t[zr]=!0,document.addEventListener("click",Yc,{capture:!0}),Hr())}Xc();var Jc={otherLanguage:"English",login:"\u30ED\u30B0\u30A4\u30F3",retryLogin:"\u3082\u3046\u4E00\u5EA6\u8A66\u3059",account:t=>t?`\u30A2\u30AB\u30A6\u30F3\u30C8: ${t}`:"\u30A2\u30AB\u30A6\u30F3\u30C8",headline:[["\u4F55\u306B\u3067\u3082"],["Zap\u3067\u304D\u308B","\u30DC\u30BF\u30F3\u3092\u4F5C\u308B\u3002"]],tagline:"ID\u304BURL\u3092\u5165\u308C\u308B\u3068\u3001\u57CB\u3081\u8FBC\u307F\u30B3\u30FC\u30C9\u3068\u30EA\u30F3\u30AF\u304C\u3067\u304D\u307E\u3059\u3002\u30ED\u30B0\u30A4\u30F3\u4E0D\u8981\u3002",source:"GitHub\u3067\u898B\u308B",readme:"\u8A73\u3057\u3044\u4F7F\u3044\u65B9",what:"\u4F55\u306BZap\u3067\u304D\u308B\u3088\u3046\u306B\u3057\u307E\u3059\u304B\uFF1F",whatHint:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3001\u6295\u7A3F\u3001\u8A18\u4E8B\u3001Web\u30DA\u30FC\u30B8\u3001\u30EA\u30EC\u30FC\u306E\u3069\u308C\u3067\u3082\u3001ID\u304BURL\u3092\u305D\u306E\u307E\u307E\u8CBC\u3063\u3066\u304F\u3060\u3055\u3044\u3002",whatLabel:"\u5BFE\u8C61\u306EID\u304BURL",mine:"\u62E1\u5F35\u6A5F\u80FD\u304B\u3089\u81EA\u5206\u306E\u516C\u958B\u9375\u3092\u5165\u308C\u308B",myAccount:"\u81EA\u5206\u306E\u516C\u958B\u9375\u3092\u5165\u308C\u308B",noKey:"\u62E1\u5F35\u6A5F\u80FD\u304B\u3089\u516C\u958B\u9375\u3092\u8AAD\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002",recognized:{profile:"Nostr\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002",event:"Nostr\u306E\u6295\u7A3F\u3067\u3059\u3002",address:"Nostr\u306E\u8A18\u4E8B\u306A\u3069\u3067\u3059\u3002",page:"Web\u30DA\u30FC\u30B8\u3067\u3059\u3002",relay:"Nostr\u306E\u30EA\u30EC\u30FC\u3067\u3059\u3002"},readAs:{profile:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3068\u3057\u3066\u6271\u3046",event:"\u6295\u7A3F\u3068\u3057\u3066\u6271\u3046",address:"\u8A18\u4E8B\u3068\u3057\u3066\u6271\u3046",page:"Web\u30DA\u30FC\u30B8\u3068\u3057\u3066\u6271\u3046",relay:"\u30EA\u30EC\u30FC\u3068\u3057\u3066\u6271\u3046"},looking:"\u540D\u524D\u3092\u8ABF\u3079\u3066\u3044\u307E\u3059...",nameNotFound:"\u3053\u306E\u540D\u524D\u306ENostr\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002npub\u3092\u8CBC\u3063\u3066\u307F\u3066\u304F\u3060\u3055\u3044\u3002",unknown:"\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002npub\u3001note\u3001nevent\u3001naddr\u3001Web\u30DA\u30FC\u30B8\u3084\u30EA\u30EC\u30FC\u306E\u30A2\u30C9\u30EC\u30B9\u3092\u8CBC\u308C\u307E\u3059\u3002",secret:"\u305D\u308C\u306F\u79D8\u5BC6\u9375\u3067\u3059\u3002\u5165\u529B\u6B04\u304B\u3089\u6D88\u3057\u307E\u3057\u305F\u3002\u3069\u3053\u306B\u3082\u9001\u3063\u3066\u3044\u307E\u305B\u3093\u304C\u3001\u79D8\u5BC6\u9375\u306F\u3069\u306E\u30B5\u30A4\u30C8\u306B\u3082\u8CBC\u3089\u306A\u3044\u3067\u304F\u3060\u3055\u3044\u3002\u4F7F\u3046\u306E\u306Fnpub\u3067\u59CB\u307E\u308B\u516C\u958B\u9375\u3067\u3059\u3002",pageScope:"\u3069\u306E\u30DA\u30FC\u30B8\u3078\u306EZap\u306B\u3057\u307E\u3059\u304B\uFF1F",accountScope:"\u4F55\u3078\u306EZap\u306B\u3057\u307E\u3059\u304B\uFF1F",thisPage:"\u4E0A\u306B\u5165\u308C\u305FURL",thisAccount:"\u4E0A\u306B\u5165\u308C\u305F\u30A2\u30AB\u30A6\u30F3\u30C8",eachPage:"\u30B3\u30FC\u30C9\u3092\u8CBC\u3063\u305F\u305D\u308C\u305E\u308C\u306E\u30DA\u30FC\u30B8\uFF08\u30D6\u30ED\u30B0\u5411\u3051\uFF09",eachPageHint:"\u30D6\u30ED\u30B0\u306E\u30C6\u30F3\u30D7\u30EC\u30FC\u30C8\u306B1\u56DE\u8CBC\u308C\u3070\u3001\u8A18\u4E8B\u3054\u3068\u306B\u96C6\u307E\u308A\u307E\u3059\u3002",who:"\u3060\u308C\u304C\u53D7\u3051\u53D6\u308A\u307E\u3059\u304B\uFF1F",whoStart:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3084\u6295\u7A3F\u3078\u306EZap\u306A\u3089\u3001\u7A7A\u306E\u307E\u307E\u3067\u6301\u3061\u4E3B\u306B\u5C4A\u304D\u307E\u3059\u3002Web\u30DA\u30FC\u30B8\u306E\u5834\u5408\u306F\u5FC5\u305A\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoOwner:"\u7A7A\u306E\u307E\u307E\u306A\u3089\u3001\u5BFE\u8C61\u306E\u6301\u3061\u4E3B\u306B\u5C4A\u304D\u307E\u3059\u3002\u5225\u306E\u4EBA\u304C\u53D7\u3051\u53D6\u308B\u3068\u304D\u3060\u3051\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoNeeded:"\u3053\u306E\u30DA\u30FC\u30B8\u3078\u306EZap\u3092\u53D7\u3051\u53D6\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoRelay:"\u7A7A\u306E\u307E\u307E\u306A\u3089\u3001\u30EA\u30EC\u30FC\u304C\u516C\u958B\u3057\u3066\u3044\u308B\u9023\u7D61\u5148\u304C\u5019\u88DC\u306B\u306A\u308A\u307E\u3059\u3002",relayNobody:"\u30EA\u30EC\u30FC\u304B\u3089\u306F\u7BA1\u7406\u8005\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u5206\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002Zap\u3092\u53D7\u3051\u53D6\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoLabel:"\u53D7\u3051\u53D6\u308B\u4EBA\u306E\u516C\u958B\u9375\uFF08npub\uFF09",needed:"\u5FC5\u9808",optional:"\u4EFB\u610F",notAccount:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002npub\u304B\u3001\u540D\u524D@\u30C9\u30E1\u30A4\u30F3\u306E\u5F62\u3067\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",checking:"Zap\u3092\u53D7\u3051\u53D6\u308C\u308B\u304B\u78BA\u8A8D\u3057\u3066\u3044\u307E\u3059...",ready:"Zap\u3092\u53D7\u3051\u53D6\u308C\u307E\u3059\u3002",notReady:"\u3053\u306E\u307E\u307E\u3067\u306FZap\u3092\u53D7\u3051\u53D6\u308C\u307E\u305B\u3093\u3002",fixAddress:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u306E\u6301\u3061\u4E3B\u304C\u3001\u81EA\u5206\u306ENostr\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u306BZap\u5BFE\u5FDC\u306ELightning\u30A2\u30C9\u30EC\u30B9\u3092\u8A2D\u5B9A\u3059\u308B\u3068\u3001\u53D7\u3051\u53D6\u308C\u308B\u3088\u3046\u306B\u306A\u308A\u307E\u3059\u3002",contact:"\u30EA\u30EC\u30FC\u304C\u9023\u7D61\u5148\u3068\u3057\u3066\u516C\u958B\u3057\u3066\u3044\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002\u53D7\u53D6\u4EBA\u306B\u3057\u306A\u3044\u5834\u5408\u3001\u9001\u308B\u4EBA\u306B\u6BCE\u56DE\u78BA\u8A8D\u3057\u3066\u3082\u3089\u3044\u307E\u3059\u3002",adopt:"\u3053\u306E\u4EBA\u3092\u53D7\u53D6\u4EBA\u306B\u3059\u308B",otherAdmin:"\u30EA\u30EC\u30FC\u304C\u516C\u958B\u3057\u3066\u3044\u308B\u7BA1\u7406\u8005\u3068\u306F\u5225\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002\u9001\u308B\u4EBA\u306B\u306F\u305D\u306E\u3053\u3068\u3092\u4F1D\u3048\u3001\u78BA\u8A8D\u3057\u3066\u3082\u3089\u3044\u307E\u3059\u3002",unknownAdmin:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u30EA\u30EC\u30FC\u306E\u7BA1\u7406\u8005\u304B\u3069\u3046\u304B\u3092\u78BA\u304B\u3081\u3089\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u9001\u308B\u4EBA\u306B\u306F\u305D\u306E\u3053\u3068\u3092\u4F1D\u3048\u3001\u78BA\u8A8D\u3057\u3066\u3082\u3089\u3044\u307E\u3059\u3002",look:"\u3069\u3046\u898B\u305B\u307E\u3059\u304B\uFF1F",shows:{list:"\u7E26\u306E\u4E00\u89A7",row:"1\u884C\u306B\u4E26\u3079\u308B",button:"\u30DC\u30BF\u30F3\u3060\u3051"},showHints:{list:"\u5C4A\u3044\u305FZap\u304C\u3001\u30DA\u30FC\u30B8\u306E\u4E2D\u306B\u7E26\u306B\u4E26\u3073\u307E\u3059\u3002",row:"\u4E26\u3093\u3060Zap\u3092\u62BC\u3059\u3068\u3001\u4E00\u89A7\u304C\u30C0\u30A4\u30A2\u30ED\u30B0\u3067\u958B\u304D\u307E\u3059\u3002",button:"\u62BC\u3059\u3068\u3001\u5C4A\u3044\u305FZap\u306E\u4E00\u89A7\u3068\u9001\u308B\u753B\u9762\u304C\u30C0\u30A4\u30A2\u30ED\u30B0\u3067\u958B\u304D\u307E\u3059\u3002"},label:"\u30DC\u30BF\u30F3\u306E\u6587\u5B57",labelHint:(t,e)=>`${e}\u6587\u5B57\u307E\u3067\u3002\u7A7A\u306E\u307E\u307E\u306A\u3089\u300C${t}\u300D\u306B\u306A\u308A\u307E\u3059\u3002`,color:"\u30DC\u30BF\u30F3\u306E\u8272",colorHint:"\u9078\u3070\u306A\u3051\u308C\u3070\u3001\u8CBC\u3063\u305F\u30DA\u30FC\u30B8\u306B\u5408\u308F\u305B\u3066\u9ED2\u304B\u767D\u306B\u306A\u308A\u307E\u3059\u3002",standard:"\u6A19\u6E96\u306B\u623B\u3059",preview:"\u30D7\u30EC\u30D3\u30E5\u30FC",lightPage:"\u660E\u308B\u3044\u30DA\u30FC\u30B8",darkPage:"\u6697\u3044\u30DA\u30FC\u30B8",sample:"\u898B\u672C\u3067\u3059\u30021\u30682\u304C\u6C7A\u307E\u308B\u3068\u3001\u3053\u3053\u306B\u672C\u7269\u304C\u51FA\u307E\u3059\u3002",resultWaiting:"1\u30682\u304C\u6C7A\u307E\u308B\u3068\u3001\u3053\u3053\u306B\u30B3\u30FC\u30C9\u3068\u30EA\u30F3\u30AF\u304C\u51FA\u307E\u3059\u3002",previewHint:"\u672C\u7269\u306E\u30A6\u30A3\u30B8\u30A7\u30C3\u30C8\u3067\u3059\u3002\u652F\u6255\u3046\u3068\u5B9F\u969B\u306B\u5C4A\u304D\u307E\u3059\u3002",previewScope:"\u30D7\u30EC\u30D3\u30E5\u30FC\u3068\u30EA\u30F3\u30AF\u306F\u30011\u3067\u5165\u308C\u305F\u3082\u306E\u5B9B\u3066\u306EZap\u3092\u8868\u793A\u3057\u307E\u3059\u3002",use:"\u4F7F\u3046",code:"\u30B5\u30A4\u30C8\u306B\u8CBC\u308B",codeHint:"HTML\u3092\u8CBC\u308C\u308B\u5834\u6240\u306B\u3001\u3053\u306E\u307E\u307E1\u56DE\u8CBC\u3063\u3066\u304F\u3060\u3055\u3044\u3002",copy:"\u30B3\u30D4\u30FC",copied:"\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F",copyFailed:"\u30B3\u30D4\u30FC\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F",link:"\u30EA\u30F3\u30AF\u304BQR\u3067\u914D\u308B",linkHint:"\u30B5\u30A4\u30C8\u304C\u306A\u304F\u3066\u3082\u4F7F\u3048\u307E\u3059\u3002\u958B\u3044\u305F\u30DA\u30FC\u30B8\u306E\u30DC\u30BF\u30F3\u304B\u3089\u9001\u308C\u307E\u3059\u3002\u30DC\u30BF\u30F3\u306E\u6587\u5B57\u3068\u8272\u3082\u3001\u3053\u3053\u3067\u9078\u3093\u3060\u3082\u306E\u306B\u306A\u308A\u307E\u3059\u3002",openLink:"\u958B\u304F",saveQr:"QR\u3092\u753B\u50CF\u3067\u4FDD\u5B58",linkLabel:"\u30EA\u30F3\u30AF",by:"\u4F5C\u3063\u305F\u4EBA:",ownZaps:"anyzap\u306B\u5C4A\u3044\u305FZap",ownZapsHint:"\u3053\u306E\u30A6\u30A3\u30B8\u30A7\u30C3\u30C8\u305D\u306E\u3082\u306E\u3078\u306E\u5FDC\u63F4\u3067\u3059\u3002",zapUs:"anyzap\u306BZap\u3092\u9001\u308B",zapFor:"Zap\u306E\u5B9B\u5148",recipient:"\u53D7\u3051\u53D6\u308B\u4EBA",badLink:"\u3053\u306E\u30EA\u30F3\u30AF\u306F\u6B63\u3057\u304F\u306A\u3044\u304B\u3001\u9014\u4E2D\u3067\u5207\u308C\u3066\u3044\u307E\u3059\u3002\u9001\u3063\u3066\u304F\u308C\u305F\u4EBA\u306B\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",makeYours:"\u81EA\u5206\u306E\u30EA\u30F3\u30AF\u3092\u4F5C\u308B"},Qc={otherLanguage:"\u65E5\u672C\u8A9E",login:"Log in",retryLogin:"Try again",account:t=>t?`Account: ${t}`:"Account",headline:[["Make anything"],["zappable."]],tagline:"Enter an ID or URL to get embed code and a link. No login.",source:"View on GitHub",readme:"Documentation",what:"What should people zap?",whatHint:"An account, a post, an article, a web page or a relay. Paste its ID or address as it is.",whatLabel:"ID or address of the target",mine:"Fill in my npub from the extension",myAccount:"Fill in my npub",noKey:"Couldn't read your public key from the extension.",recognized:{profile:"This is a Nostr account.",event:"This is a Nostr post.",address:"This is an article or the like on Nostr.",page:"This is a web page.",relay:"This is a Nostr relay."},readAs:{profile:"Use the account instead",event:"Use the post instead",address:"Use the article instead",page:"Use the web page instead",relay:"Use it as a relay instead"},looking:"Looking up the name...",nameNotFound:"Couldn't find a Nostr account with this name. Try pasting the npub.",unknown:"Couldn't read this. You can paste an npub, note, nevent or naddr, or the address of a web page or relay.",secret:"That is a secret key. It was removed from the field and sent nowhere, but never paste it into any site. What you need is the public key, which starts with npub.",pageScope:"Which page are the Zaps for?",accountScope:"What are the Zaps for?",thisPage:"The address entered above",thisAccount:"The account entered above",eachPage:"Each page that has the code (for blogs)",eachPageHint:"Paste it once into a blog's template, and every article collects its own Zaps.",who:"Who receives the Zaps?",whoStart:"Leave this empty for an account or a post, and its owner receives the Zaps. A web page always needs it.",whoOwner:"Leave this empty, and the owner receives the Zaps. Fill it in only if somebody else should.",whoNeeded:"Enter the account that receives the Zaps for this page.",whoRelay:"If this stays empty, the contact that the relay names is suggested.",relayNobody:"The relay doesn't say who runs it. Enter the account that receives the Zaps.",whoLabel:"Public key of the recipient (npub)",needed:"Required",optional:"Optional",notAccount:"This isn't an account. Enter an npub, or a name like name@domain.",checking:"Checking whether Zaps can be received...",ready:"Ready to receive Zaps.",notReady:"Zaps can't be received yet.",fixAddress:"The owner of this account can change that by adding a Lightning address that supports Zaps to their Nostr profile.",contact:"The relay names this account as its contact. Unless you make it the recipient, everyone who sends a Zap has to confirm it.",adopt:"Make this the recipient",otherAdmin:"This isn't the administrator that the relay names. Everyone who sends a Zap is told so, and has to confirm it.",unknownAdmin:"It couldn't be checked whether this account runs the relay. Everyone who sends a Zap is told so, and has to confirm it.",look:"How should it look?",shows:{list:"A list",row:"One row",button:"Button only"},showHints:{list:"Received Zaps are listed in the page itself.",row:"Pressing the Zaps opens the whole list in a dialog.",button:"Pressing it opens a dialog with the received Zaps and the form to send one."},label:"Text of the button",labelHint:(t,e)=>`Up to ${e} characters. If this stays empty, it says \u201C${t}\u201D.`,color:"Color of the button",colorHint:"Unless you choose one, it is black or white, whichever fits the page.",standard:"Reset",preview:"Preview",lightPage:"Light page",darkPage:"Dark page",sample:"This is an example. The real one appears here after steps 1 and 2.",resultWaiting:"The code and the link appear here after steps 1 and 2.",previewHint:"This is the real widget. A payment really arrives.",previewScope:"The preview and the link show Zaps for what you entered in step 1.",use:"Use it",code:"Put it on a site",codeHint:"Paste this once, anywhere that takes HTML.",copy:"Copy",copied:"Copied!",copyFailed:"Couldn't copy",link:"Share a link or QR code",linkHint:"Works without a site. It opens a page with a button to send a Zap, in the text and color that you chose.",openLink:"Open",saveQr:"Save the QR code",linkLabel:"Link",by:"Created by",ownZaps:"Zaps for anyzap",ownZapsHint:"They support the widget itself.",zapUs:"Zap anyzap",zapFor:"Zap for",recipient:"Who receives it",badLink:"This link isn't valid, or a part of it is missing. Ask whoever sent it to you.",makeYours:"Make your own link"},Se=t=>({en:Qc,ja:Jc})[t];var hn=class{#e=Kt();#i=ie(32);element=d("button",{type:"button",class:"login",onclick:()=>{this.#l()}});#t;#n="";#r=!1;#o;constructor(e){this.#t=e,ze(()=>this.#s()),this.#s()}set language(e){this.#t=e,this.#a()}async#l(){if(this.element.getAttribute("aria-busy")!=="true"){this.element.setAttribute("aria-busy","true"),this.#e.look={language:this.#t,theme:"light"};try{await this.#e.open(),this.#r=!1}catch{this.#r=!0}this.element.removeAttribute("aria-busy"),this.#a()}}#s(){this.#o?.(),this.#o=void 0,this.#n="",X(this.#i,void 0);let e=z()?.pubkey;if(e){let{profiles:n}=W();this.#o=n.watch(e,({name:i,picture:o})=>{this.#n=i??"",X(this.#i,o),this.#a()}),n.load(e)}this.#a()}#a(){let{login:e,account:n,retryLogin:i}=Se(this.#t),o=z()!==void 0;this.element.classList.toggle("has-picture",o),o?this.element.setAttribute("aria-label",n(this.#n)):this.element.removeAttribute("aria-label"),this.element.title=o?n(this.#n):"",this.element.replaceChildren(o?this.#i:this.#r?i:e)}};var el=/(?:npub|nprofile|note|nevent|naddr)1[02-9ac-hj-np-z]{20,}/i,Ur=String.raw`(?:[\p{L}\p{N}-]+\.)+[\p{L}\p{N}-]{2,}(?::\d+)?`,tl=new RegExp(`^${Ur}(?:[/?#]\\S*)?$`,"u"),nl=new RegExp(`^([\\w.+-]+)@(${Ur})$`,"u");function Zr(t){let e=t.trim();if(/(?:nsec|ncryptsec)1/i.test(e))return"secret";let n=/^https?:/i.test(e)?e:tl.test(e)?`https://${e}`:void 0;if(n){let r=un(n);if(!r)return"unknown";let s=e.match(el)?.[0],a=s&&un(s);if(a)return{...a,other:r};let c=new URL(n),l=c.pathname==="/"&&!c.search?un(`wss://${c.host}`):void 0;return{...r,other:l}}let[,i,o]=e.match(nl)??[];return i&&o?{name:i,domain:o}:un(e)??"unknown"}function un(t){try{let{type:e}=he(t);return{id:t.replace(/^nostr:/i,""),type:e}}catch{return}}async function $r(t,e,n){let i=new URL(`https://${e}/.well-known/nostr.json`);i.searchParams.set("name",t.toLowerCase());try{let o=await fetch(i,{signal:n,credentials:"omit"}),{names:r}=await o.json(),s=r?.[t.toLowerCase()]??r?.[t];return typeof s=="string"&&/^[0-9a-f]{64}$/i.test(s)?s.toLowerCase():void 0}catch{return}}var il=300,ol=[0,300,1e3,3e3],wt=class{#e;#i;#t;#n=d("span",{class:"need",hidden:!0});#r=d("span");#o=d("button",{type:"button",class:"link-button",hidden:!0});element;#l;#s;constructor(e){this.#e=e;let{label:n,placeholder:i}=e;this.#i=d("input",{type:"text",placeholder:i,autocomplete:"off",autocapitalize:"off",spellcheck:!1}),this.#t=d("button",{type:"button",hidden:!0,onclick:()=>this.#d()}),this.element=d("div",{class:"field"},d("label",{},d("span",{class:"field-label"},n,this.#n),this.#i),this.#t,d("p",{class:"status",role:"status"},this.#r," ",this.#o)),this.#i.addEventListener("input",()=>{clearTimeout(this.#l),this.#l=setTimeout(()=>this.#u(),il)}),this.#a(),ze(()=>this.#a());for(let o of ol)setTimeout(()=>this.#a(),o)}#a(){let{mine:e,myAccount:n}=this.#e.text,i=z();this.#t.textContent=i?n:e,this.#t.hidden=!i&&!window.nostr?.getPublicKey}setNeed(e){let{needed:n,optional:i}=this.#e.text;this.#n.hidden=e===void 0,this.#n.textContent=e?n:i,this.#n.classList.toggle("is-needed",e===!0),this.#i.setAttribute("aria-required",String(e===!0))}get value(){return this.#i.value}set(e){this.#i.value=e,this.#u()}async#d(){try{this.set($(z()?.pubkey??await window.nostr.getPublicKey()))}catch{this.#c(this.#e.text.noKey,"bad")}}#c(e,n=""){this.#r.textContent=e,this.#r.className=n,this.#o.hidden=!0}#u(){clearTimeout(this.#l),this.#s?.abort();let{text:e,accountsOnly:n,onRead:i}=this.#e;if(!this.#i.value.trim()){this.#c(""),i(void 0);return}let o=Zr(this.#i.value);o==="secret"?(this.#i.value="",this.#c(e.secret,"bad"),i(void 0)):o==="unknown"?(this.#c(n?e.notAccount:e.unknown,"bad"),i(void 0)):"name"in o?this.#f(o.name,o.domain):this.#p(o,o.other)}async#f(e,n){let{text:i,onRead:o}=this.#e,{signal:r}=this.#s=new AbortController;this.#c(i.looking),o(void 0);let s=await $r(e,n,r);r.aborted||(s?this.#p({id:$(s),type:"profile"}):this.#c(i.nameNotFound,"bad"))}#p(e,n){let{text:i,accountsOnly:o,onRead:r}=this.#e;if(o){if(e.type!=="profile"){this.#c(i.notAccount,"bad"),r(void 0);return}this.#c(""),r({...e,id:$(ne(e.id))});return}this.#c(i.recognized[e.type],"good"),n&&(this.#o.textContent=i.readAs[n.type],this.#o.onclick=()=>this.#p(n,e),this.#o.hidden=!1),r(e)}};var ot=class{#e;#i;#t=ie(44);#n=d("a",{class:"person-name",target:"_blank",rel:"noopener noreferrer"});#r=d("div",{class:"person-id"});#o=d("div",{class:"person-id"});#l=d("div",{class:"person",hidden:!0},this.#t,d("div",{},this.#n,this.#o,this.#r));#s=d("p",{class:"status",role:"status"});element=d("div",{},this.#l,this.#s);#a;constructor(e,n){this.#e=e,this.#i=n}say(e){this.#a?.abort(),this.#l.hidden=!0,this.#d("",e)}check(e,n,i,o={}){this.#a?.abort();let r=this.#a=new AbortController,{signal:s}=r,{client:a,profiles:c}=W(),l=n?ne(n):void 0,h,u=(f,m)=>{let b=$(f);this.#n.textContent=m?.name??this.#i.nameless,this.#n.title=m?.name??"",this.#n.href=`https://njump.me/${b}`,this.#r.textContent=ue(b),X(this.#t,m?.picture),this.#l.hidden=!1},p;this.#l.hidden=!0,this.#o.textContent="",this.#d("",this.#e.checking),new ve({client:a,profiles:c,target:Ye(e,l),pubkey:l,relays:i,force:!0,signal:s,listener:{onPubkey:f=>p=f,onProfile:(f,m)=>{u(m,f),h!==m&&(h=m,o.onFound?.(m))},onProvider:f=>{this.#o.textContent=f?.label??"",f?this.#d("good",this.#e.ready):this.#d("",this.#e.checking)},onDoubt:f=>o.onDoubt?.(f),onError:f=>{p&&!h&&u(p);let{notReady:m,fixAddress:b}=this.#e,x=f instanceof T&&["noAddress","zapsUnsupported"].includes(f.code);this.#d("bad",[m,me(f,this.#i),x?b:""].join(" ")),f instanceof T&&["noRelayContact","relayUnreachable"].includes(f.code)&&o.onNobody?.()}}})}#d(e,n){this.#s.className=`status ${e}`,this.#s.textContent=n}};var Dr="http://www.w3.org/2000/svg",rl={ja:[[1e4,"\u3081\u3061\u3083\u304F\u3061\u3083\u52A9\u304B\u308A\u307E\u3057\u305F\uFF01"],[1e3,"\u3044\u3064\u3082\u898B\u3066\u307E\u3059\u3001\u5FDC\u63F4\u3057\u3066\u307E\u3059\uFF01"],[21,"\u30CA\u30A4\u30B9\u26A1"]],en:[[1e4,"This helped so much!"],[1e3,"Love your work, keep it up!"],[21,"Nice \u26A1"]]};function qr(t,e,n,i){let o=F(e),r={profiles:W().profiles,relays:[],checkNames:!1,amountColors:!0,text:o,language:e,signal:new AbortController().signal},s=rl[e].map(([p,f],m)=>({id:String(m),createdAt:Math.floor(Date.now()/1e3)-60*(3+m*50),signer:"",comment:f,msats:p*1e3,invoice:"",recipient:""})),a=t==="row"?o.zapShort:o.zap,c=d("span",{class:"zap-button"},ke(),n||a),l=d("div",{});if(t==="button")l.append(c);else{let p=t==="row"?new it(r,()=>{}):new nt({card:r,onMore(){},onOpen(){}});p.update({verified:s,hasUnverified:!1,state:"end",failure:""});let f=t==="list"?d("div",{class:"list-head"},d("strong",{},o.received),c):void 0;l.append(...f?[f,p.element]:[d("div",{class:"row"},p.element,c)])}let h=d("div",{class:"sample"});h.inert=!0;let u=()=>l.className=`look ${h.isConnected?Je(h):"dark"}`;return u(),requestAnimationFrame(u),l.append(Xt(u)),_e(l,i),h.attachShadow({mode:"open"}).append(d("style",{},Xe+dn),l),h}function Vr(t){let e=document.createElementNS(Dr,"svg");e.setAttribute("viewBox","0 0 72 48"),e.setAttribute("aria-hidden","true");let n={list:[[8,6,56,10,"#d00000"],[8,19,56,10,"#ffb300"],[8,32,56,10,"#1565c0"]],row:[[3,18,16,12,"#d00000"],[22,18,16,12,"#ffb300"],[43,18,26,12,"#0f0f0f"]],button:[[20,17,32,14,"#0f0f0f"]]};for(let[i,o,r,s,a]of n[t]){let c=document.createElementNS(Dr,"rect");for(let[l,h]of Object.entries({x:i,y:o,width:r,height:s,fill:a,rx:2}))c.setAttribute(l,String(h));e.append(c)}return e}var sl=8,fn=30,al="https://cdn.jsdelivr.net/npm/anyzap@1";function xt(t){let{id:e,npub:n,relays:i,color:o,perPage:r,show:s}=t;return{target:r?"page":e,...n&&{to:n},...i.length>0&&{relays:i.join(",")},...s!=="list"&&{show:s},...o&&{color:o}}}function jr(t){return[`<any-zap
${Object.entries(xt(t)).map(([n,i])=>`  ${n}="${Wr(i)}"`).join(`
`)}>${Wr(t.label??"")}</any-zap>`,`<script src="${al}" async><\/script>`].join(`
`)}var Wr=t=>t.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function pn(t){let e=t.replace(/(?![\u200c\u200d\ufe0e\ufe0f])[\p{DI}\p{Cs}]/gu,"").replace(/[\s\p{Cc}]+/gu," ").replace(new RegExp("(\\p{M}{3})\\p{M}+","gu"),"$1").trim().slice(0,fn).replace(new RegExp("\\p{Cs}$","u"),"").trim();return/[\p{L}\p{N}\p{P}\p{S}]/u.test(e)?e:void 0}function Fr(t,{id:e,npub:n,relays:i,color:o,label:r}){let s=new URLSearchParams({target:e});n&&s.set("to",n),i.length>0&&s.set("relays",i.join(",")),o&&s.set("color",o.slice(1)),r&&s.set("label",r);let a=new URL(t);return a.hash=s.toString().replaceAll("%3A",":").replaceAll("%2F","/").replaceAll("%2C",","),a.href}function Kr(t){let e=new URLSearchParams(t.replace(/^#/,"")),n=e.get("target")??"",i=e.get("to")??void 0;try{let{type:r}=he(n);if(i===void 0&&r==="page")return;i!==void 0&&ne(i)}catch{return}let o=e.get("color")??"";return{id:n,npub:i,relays:Z((e.get("relays")??"").split(","),{publicOnly:!0}).slice(0,sl),color:/^[0-9a-f]{6}$/i.test(o)?`#${o}`:void 0,label:pn(e.get("label")??"")}}var Gr="#0f0f0f",Yr=["list","row","button"],cl=300,ll=2e3,Ae=1024,mn=class{#e;#i;#t;#n;#r;#o=d("fieldset",{hidden:!0});#l=d("div",{class:"note",hidden:!0});#s=d("p",{class:"hint"});#a=d("input",{type:"color",value:Gr});#d=d("button",{type:"button",class:"link-button",hidden:!0});#c=d("span",{class:"hint"});#u=d("input",{type:"text",maxLength:fn});#f;#p;#m;#h=d("div",{class:"stage-page"});#g;#b;#y=d("code");#x;#C=d("a",{class:"button",target:"_blank",rel:"noopener"});#R=d("p",{class:"hint",role:"status"});#E=d("div",{class:"qr"});element;#k;#w;#v=!1;#A=!1;#S=!1;#T="list";#P;#N="";#B;constructor(e,n){let i=this.#e=Se(e);this.#i=n,this.#m=e,this.#t=new ot(i,F(e)),this.#x=d("input",{type:"text",readOnly:!0,label:i.linkLabel}),this.#n=new wt({text:i,label:i.whatLabel,placeholder:"npub1... / https://... / wss://...",onRead:o=>{this.#k=o,this.#S=!1,this.#A=!1,this.#Z(),this.#M()}}),this.#r=new wt({text:i,label:i.whoLabel,placeholder:"npub1... / name@domain",accountsOnly:!0,onRead:o=>{this.#w=o?.id,this.#v=!o&&this.#r.value.trim()!=="",this.#M()}}),this.#b=d("p",{class:"hint",hidden:!0},i.previewScope),this.#g=d("p",{class:"hint"}),this.#f=d("p",{class:"hint waiting"},i.resultWaiting),this.#p=this.#U(),this.element=d("div",{class:"setup"},d("div",{class:"steps"},Ri("1",i.what,d("p",{class:"hint"},i.whatHint),this.#n.element,this.#o),Ri("2",i.who,this.#s,this.#r.element,this.#t.element,this.#l),this.#I()),this.#L(),d("div",{class:"results"},d("h2",{class:"said"},i.use),this.#f,this.#p)),this.#M()}restore(e){this.#u.value=e.#u.value,this.#a.value=e.#a.value,this.#P=e.#P,this.#n.set(e.#n.value),this.#r.set(e.#r.value);for(let n of["kind","scope","page"]){let i=r=>[...r.element.querySelectorAll(`input[name="${n}"]`)],o=i(this)[i(e).findIndex(({checked:r})=>r)];o&&(o.checked=!0,o.dispatchEvent(new Event("change")))}e.#t.say("")}#I(){let{look:e,shows:n,label:i,color:o,colorHint:r,standard:s}=this.#e,a=Li("kind",Yr.map(l=>[n[l],l]),"list",l=>{this.#T=l,this.#M()});a.forEach((l,h)=>l.append(Vr(Yr[h]))),this.#u.addEventListener("input",()=>this.#M()),this.#a.addEventListener("input",()=>{this.#P=this.#a.value,this.#M()});let c=()=>{this.#a.value=Gr,this.#P=void 0,this.#M()};return this.#d.textContent=s,this.#d.addEventListener("click",()=>{this.#a.focus(),c()}),Ri("3",e,d("fieldset",{class:"kinds"},d("legend",{class:"said"},e),...a),this.#R,d("label",{class:"field"},d("span",{class:"field-label"},i),this.#u,this.#c),d("div",{class:"field"},d("label",{},d("span",{class:"field-label"},o),this.#a),this.#d,d("p",{class:"hint"},r)))}#L(){let{preview:e,lightPage:n,darkPage:i}=this.#e,o=Li("page",[[n,!1],[i,!0]],!0,r=>{this.#h.classList.toggle("is-light",!r)});return d("div",{class:"stage"},d("div",{class:"stage-inside"},d("div",{class:"stage-head"},d("h2",{},e),d("fieldset",{class:"pages"},d("legend",{class:"said"},e),...o)),this.#h,this.#g,this.#b))}#U(){let e=this.#e;return this.#x.addEventListener("focus",()=>this.#x.select()),this.#C.textContent=e.openLink,d("div",{hidden:!0},d("section",{},d("h3",{},e.code),d("p",{class:"hint"},e.codeHint),d("pre",{tabIndex:0},this.#y),this.#_("main-button",()=>this.#y.textContent??"")),d("section",{},d("h3",{},e.link),d("p",{class:"hint"},e.linkHint),d("div",{class:"field-row"},this.#x,this.#C),this.#_("main-button",()=>this.#x.value),this.#E,d("button",{type:"button",onclick:()=>this.#j()},e.saveQr)))}#_(e,n){let{copy:i,copied:o,copyFailed:r}=this.#e,s=d("button",{type:"button",class:e},i);return s.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(n()),s.textContent=o}catch{s.textContent=r}setTimeout(()=>s.textContent=i,ll)}),s}#Z(){let{pageScope:e,accountScope:n,thisPage:i,thisAccount:o,eachPage:r,eachPageHint:s}=this.#e,a=this.#k?.type;if(this.#o.hidden=a!=="profile"&&a!=="page",this.#o.hidden)return;let c=a==="page",l=[[c?i:o,!1],[r,!0]];this.#o.replaceChildren(d("legend",{},c?e:n),...Li("scope",l,this.#S,h=>{this.#S=h,this.#M()}),d("p",{class:"hint"},s))}get#O(){return!this.#v&&(this.#w!==void 0||!this.#H)}get#H(){return this.#A||this.#k?.type==="page"}get#$(){let e=this.#k;if(!e||!this.#O)return;let n=this.#S&&e.type==="profile"?$(ne(e.id)):void 0;return{id:e.id,npub:this.#w??n,relays:[],color:this.#P,perPage:this.#S,show:this.#T,label:pn(this.#u.value)}}#M(){this.#r.setNeed(this.#k&&this.#H),this.#s.textContent=this.#D(),this.#V();let{zap:e,zapShort:n}=F(this.#m);this.#R.textContent=this.#e.showHints[this.#T],this.#c.textContent=this.#e.labelHint(this.#T==="row"?n:e,fn),this.#d.hidden=this.#P===void 0;let i=this.#$;if(this.#f.hidden=i!==void 0,this.#p.hidden=i===void 0,clearTimeout(this.#B),this.#g.textContent=i?this.#e.previewHint:this.#e.sample,!i){this.#b.hidden=!0,this.#h.replaceChildren(qr(this.#T,this.#m,pn(this.#u.value),this.#P));return}this.#b.hidden=!i.perPage,this.#y.textContent=jr(i);let o=Fr(this.#i,this.#z(i));o!==this.#x.value&&(this.#x.value=o,this.#C.href=o,this.#E.replaceChildren(en(o))),this.#B=setTimeout(()=>this.#q(i),cl)}#D(){let{whoStart:e,whoNeeded:n,whoRelay:i,whoOwner:o,relayNobody:r}=this.#e;if(this.#A)return r;switch(this.#k?.type){case void 0:return e;case"page":return n;case"relay":return i;default:return o}}#z(e){return{...e,npub:this.#w}}#q(e){let n=this.#h.querySelector(le)??document.createElement(le),i={...xt({...this.#z(e),perPage:!1}),lang:this.#m};for(let r of n.getAttributeNames())r in i||n.removeAttribute(r);for(let[r,s]of Object.entries(i))n.getAttribute(r)!==s&&n.setAttribute(r,s);let o=e.label??"";n.textContent!==o&&(n.textContent=o),n.isConnected||this.#h.replaceChildren(n)}#V(){let e=this.#k,n=this.#O?e?.id??this.#w:void 0,i=n?`${n} ${this.#w??""}`:"";if(n||this.#t.say(""),i===this.#N||(this.#N=i,this.#l.hidden=!0,!n))return;let o=!1;this.#t.check(n,this.#w,[],{onDoubt:r=>{o=r==="contact";let{otherAdmin:s,unknownAdmin:a}=this.#e,c=r==="otherAdmin"?s:r==="unknownAdmin"?a:void 0;c&&(this.#l.replaceChildren(d("p",{},c)),this.#l.hidden=!1)},onNobody:()=>{this.#A=!0,this.#M()},onFound:r=>{o&&this.#W($(r))}})}#W(e){let{contact:n,adopt:i}=this.#e,o=()=>this.#r.set(e);this.#l.replaceChildren(d("p",{},n),d("button",{type:"button",onclick:o},i)),this.#l.hidden=!1}#j(){let e=this.#E.querySelector("svg");if(!e)return;let n=new Image;n.onload=()=>{let o=d("canvas",{width:Ae,height:Ae}),r=o.getContext("2d");r.fillStyle="#fff",r.fillRect(0,0,Ae,Ae),r.imageSmoothingEnabled=!1,r.drawImage(n,0,0,Ae,Ae),d("a",{href:o.toDataURL("image/png"),download:"zap-qr.png"}).click()};let i=e.cloneNode(!0);i.setAttribute("width",String(Ae)),i.setAttribute("height",String(Ae)),n.src=`data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(i))}`}};function Ri(t,e,...n){return d("section",{},d("h2",{},d("span",{class:"number"},t),e),...n)}function Li(t,e,n,i){return e.map(([o,r])=>{let s=d("input",{type:"radio",name:t,checked:r===n});return s.addEventListener("change",()=>i(r)),d("label",{class:"choice"},s,d("span",{},o))})}function Xr(t,e,n){let i=Se(t),o=Kr(e),r=d("p",{class:"make-yours"},d("a",{href:n.href},i.makeYours));if(!o)return{element:d("section",{class:"share"},d("p",{role:"alert"},i.badLink),r),close(){}};let{id:s,npub:a,relays:c}=o,l=new AbortController,{type:h,label:u,link:p}=he(s),f=d("a",{class:"share-target",href:p,target:"_blank",rel:"noopener noreferrer"},u);(h==="event"||h==="address")&&dl(o,f,l.signal);let m=new ot(i,F(t)),b=d("p",{class:"note",hidden:!0});m.check(s,a,c,{onDoubt:y=>{y!=="otherAdmin"&&y!=="unknownAdmin"||(b.textContent=F(t).doubts[y],b.hidden=!1)}});let x=document.createElement(le),B=xt({...o,perPage:!1,show:"list"});for(let[y,O]of Object.entries(B))x.setAttribute(y,O);return x.setAttribute("lang",t),x.textContent=o.label??"",{element:d("section",{class:"share"},d("h2",{},i.zapFor),f,d("h2",{},i.recipient),m.element,b,x,r),close(){l.abort()}}}function dl({id:t,relays:e},n,i){let{eventId:o,address:r,relayHints:s}=Ge(t),a=Z(s,{publicOnly:!0}).slice(0,3),c=Z([...e.length>0?e:ee,...a]);new Ee(W().client,c,i).watch(o??r,h=>n.textContent=h.text)}var Pi=document.querySelector("main"),rt=Pi.dataset.page==="share",Ci=new URL(rt?"../":"./",document.location.href.replace(/[?#].*/,"")),Jr="https://github.com/Lokuyow/anyzap",es=We(void 0),Qr=new hn(es),gn,bn;function ts(t){let e=Se(t);document.documentElement.lang=t,Qr.language=t;let n=t==="ja"?"en":"ja",i={target:"_blank",rel:"noopener"};gn?.close(),gn=void 0;let o;if(rt)gn=Xr(t,document.location.hash,Ci),o=gn.element;else{let c=bn;bn=new mn(t,new URL("zap/",Ci)),c&&bn.restore(c),o=bn.element}let r=d("nav",{},d(rt?"h1":"span",{class:"brand"},d("a",{href:Ci.href},"anyzap")),d("div",{class:"bar-end"},d("button",{type:"button",class:"link-button",lang:n,onclick:()=>ts(n)},e.otherLanguage),Qr.element)),s=rt?d("header",{class:"slim"},r):d("header",{},r,d("h1",{},...e.headline.flatMap(hl)),d("p",{},e.tagline));if(Pi.replaceChildren(s,o),rt)return;let a=document.createElement("any-zap");for(let[c,l]of Object.entries(ul))a.setAttribute(c,l);a.setAttribute("lang",t),a.setAttribute("heading",e.ownZaps),a.textContent=e.zapUs,Pi.append(d("div",{class:"own-zaps"},d("section",{},d("h2",{},e.ownZaps),d("p",{class:"hint"},e.ownZapsHint),a)),d("footer",{},d("p",{},d("a",{href:Jr,...i},e.source)," \u30FB ",d("a",{href:`${Jr}#readme`,...i},e.readme)),d("p",{},`${e.by} `,d("a",{href:"https://lokuyow.github.io/",...i},"Lokuyow"))))}function hl(t){return[d("span",{},...t.flatMap((e,n)=>n>0?[d("wbr"),e]:[e]))," "]}var ul={show:"row",target:"https://lokuyow.github.io/anyzap/",to:"npub1a3pvwe2p3v7mnjz6hle63r628wl9w567aw7u23fzqs062v5vqcqqu3sgh3"};ts(es);rt&&window.addEventListener("hashchange",()=>document.location.reload());})();
