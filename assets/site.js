/*! anyzap | MIT License | (c) 2024 Lokuyow | https://github.com/Lokuyow/anyzap
Includes parts of nostr-components (MIT, (c) 2025 saiy2k), and the libraries named in THIRD_PARTY_LICENSES.txt */
"use strict";(()=>{function d(t,e={},...n){let i=document.createElement(t),{class:o,label:r,...s}=e;return o&&(i.className=o),r&&i.setAttribute("aria-label",r),Object.assign(i,s),i.append(...n.filter(a=>a!==void 0)),i}var Ci=new Intl.NumberFormat(void 0,{numberingSystem:"latn"}),Kr=Ci.formatToParts(1e6).find(({type:t})=>t==="group")?.value??",",F=t=>Ci.format(t);function Pi(t){let e=t.normalize("NFKC").replaceAll(Kr,"").replace(/\s/g,"");return/^\d+$/.test(e)?Number(e):NaN}var Ni=t=>F(Math.floor(t/1e3)),Gr=[["year",365*24*3600],["month",720*3600],["day",24*3600],["hour",3600],["minute",60]];function Bi(t,e){let n=Math.max(0,Date.now()/1e3-t),[i,o]=Gr.find(([,s])=>n>=s)??["second",1];return new Intl.RelativeTimeFormat(e,{style:"short",numeric:"auto"}).format(i==="second"?0:-Math.floor(n/o),i)}function He(t){if(t)try{let e=new URL(t);return e.protocol==="https:"||e.protocol==="http:"?e.href:void 0}catch{return}}function yn(t){let[e=0,n=0,i=0]=t.map(o=>o<=.04045?o/12.92:((o+.055)/1.055)**2.4);return .2126*e+.7152*n+.0722*i}var Yr=.179;function ze(t,e){let n=e?.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i)?.[1];if(!n)return;let i=n.length===3?[...n].map(r=>r+r).join(""):n,o=yn([0,2,4].map(r=>parseInt(i.slice(r,r+2),16)/255));t.style.setProperty("--button",`#${i}`),t.style.setProperty("--on-button",o>Yr?"#000":"#fff"),t.style.setProperty("--bolt","currentColor")}var de="any-zap",Mi=["target","to","relays","show","view","heading","color","theme","amount-colors","anonymous","lang"];function Ii(t){return t.localName===de?!1:t.hasAttribute("data-anyzap-target")?!0:t.hasAttribute("data-nzv-id")?!t.hasAttribute("data-zap-view-id"):t.hasAttribute("data-npub")&&!window.nostrZap}function St(t){let e=t.localName===de;if(!e&&!t.hasAttribute("data-anyzap-target"))return Xr(t);let n=a=>_i(t,e?a:`data-anyzap-${a}`),i=n("target");if(!i)throw new Error("The element names nothing to zap");let o=n("view"),r=n("theme"),s=t.getAttribute(e?"anonymous":"data-anyzap-anonymous");return{target:i==="page"?Qr():i,to:n("to"),relays:n("relays")?.split(","),heading:n("heading"),view:Jr(o)?o:"list",amountColors:n("amount-colors")!=="false",anonymous:s!==null&&s!=="false",lang:n("lang"),color:n("color"),theme:r==="light"||r==="dark"?r:void 0}}function Xr(t){let e=o=>_i(t,`data-${o}`),n=e("nzv-id"),i=n??e("naddr")??e("note-id")??e("npub");if(!i)throw new Error("The element names nothing to zap");return{target:i,to:e("npub"),relays:(e("relay-urls")??e("relays"))?.split(","),heading:e("title"),view:n?"list":"send",amountColors:e("zap-color-mode")?.toLowerCase()!=="false",anonymous:e("anon")==="true",color:e("button-color")}}var _i=(t,e)=>t.getAttribute(e)?.trim()||void 0,Jr=t=>t==="list"||t==="send";function Qr(){return[document.querySelector('link[rel="canonical"][href]')?.href,document.querySelector('meta[property="og:url"]')?.content].map(He).find(e=>e!==void 0)??document.location.href}function wn(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"}function Ue(t,e=""){if(!Number.isSafeInteger(t)||t<0){let n=e&&`"${e}" `;throw new Error(`${n}expected integer >= 0, got ${t}`)}}function H(t,e,n=""){let i=wn(t),o=t?.length,r=e!==void 0;if(!i||r&&o!==e){let s=n&&`"${n}" `,a=r?` of length ${e}`:"",c=i?`length=${o}`:`type=${typeof t}`;throw new Error(s+"expected Uint8Array"+a+", got "+c)}return t}function xn(t,e=!0){if(t.destroyed)throw new Error("Hash instance has been destroyed");if(e&&t.finished)throw new Error("Hash#digest() has already been called")}function Hi(t,e){H(t,void 0,"digestInto() output");let n=e.outputLen;if(t.length<n)throw new Error('"digestInto() output" expected to be of length >='+n)}function lt(...t){for(let e=0;e<t.length;e++)t[e].fill(0)}function At(t){return new DataView(t.buffer,t.byteOffset,t.byteLength)}function ae(t,e){return t<<32-e|t>>>e}var zi=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",es=Array.from({length:256},(t,e)=>e.toString(16).padStart(2,"0"));function I(t){if(H(t),zi)return t.toHex();let e="";for(let n=0;n<t.length;n++)e+=es[t[n]];return e}var pe={_0:48,_9:57,A:65,F:70,a:97,f:102};function Oi(t){if(t>=pe._0&&t<=pe._9)return t-pe._0;if(t>=pe.A&&t<=pe.F)return t-(pe.A-10);if(t>=pe.a&&t<=pe.f)return t-(pe.a-10)}function O(t){if(typeof t!="string")throw new Error("hex string expected, got "+typeof t);if(zi)return Uint8Array.fromHex(t);let e=t.length,n=e/2;if(e%2)throw new Error("hex string expected, got unpadded hex of length "+e);let i=new Uint8Array(n);for(let o=0,r=0;o<n;o++,r+=2){let s=Oi(t.charCodeAt(r)),a=Oi(t.charCodeAt(r+1));if(s===void 0||a===void 0){let c=t[r]+t[r+1];throw new Error('hex string expected, got non-hex character "'+c+'" at index '+r)}i[o]=s*16+a}return i}function he(...t){let e=0;for(let i=0;i<t.length;i++){let o=t[i];H(o),e+=o.length}let n=new Uint8Array(e);for(let i=0,o=0;i<t.length;i++){let r=t[i];n.set(r,o),o+=r.length}return n}function Ui(t,e={}){let n=(o,r)=>t(r).update(o).digest(),i=t(void 0);return n.outputLen=i.outputLen,n.blockLen=i.blockLen,n.create=o=>t(o),Object.assign(n,e),Object.freeze(n)}function dt(t=32){let e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");return e.getRandomValues(new Uint8Array(t))}var Zi=t=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,t])});function Vi(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"}function Wi(t,e){return Array.isArray(e)?e.length===0?!0:t?e.every(n=>typeof n=="string"):e.every(n=>Number.isSafeInteger(n)):!1}function ts(t){if(typeof t!="function")throw new Error("function expected");return!0}function ut(t,e){if(typeof e!="string")throw new Error(`${t}: string expected`);return!0}function ji(t){if(!Number.isSafeInteger(t))throw new Error(`invalid integer: ${t}`)}function vn(t){if(!Array.isArray(t))throw new Error("array expected")}function Fi(t,e){if(!Wi(!0,e))throw new Error(`${t}: array of strings expected`)}function Ki(t,e){if(!Wi(!1,e))throw new Error(`${t}: array of numbers expected`)}function ns(...t){let e=r=>r,n=(r,s)=>a=>r(s(a)),i=t.map(r=>r.encode).reduceRight(n,e),o=t.map(r=>r.decode).reduce(n,e);return{encode:i,decode:o}}function is(t){let e=typeof t=="string"?t.split(""):t,n=e.length;Fi("alphabet",e);let i=new Map(e.map((o,r)=>[o,r]));return{encode:o=>(vn(o),o.map(r=>{if(!Number.isSafeInteger(r)||r<0||r>=n)throw new Error(`alphabet.encode: digit index outside alphabet "${r}". Allowed: ${t}`);return e[r]})),decode:o=>(vn(o),o.map(r=>{ut("alphabet.decode",r);let s=i.get(r);if(s===void 0)throw new Error(`Unknown letter: "${r}". Allowed: ${t}`);return s}))}}function os(t=""){return ut("join",t),{encode:e=>(Fi("join.decode",e),e.join(t)),decode:e=>(ut("join.decode",e),e.split(t))}}var Gi=(t,e)=>e===0?t:Gi(e,t%e),Rt=(t,e)=>t+(e-Gi(t,e)),Tt=(()=>{let t=[];for(let e=0;e<40;e++)t.push(2**e);return t})();function En(t,e,n,i){if(vn(t),e<=0||e>32)throw new Error(`convertRadix2: wrong from=${e}`);if(n<=0||n>32)throw new Error(`convertRadix2: wrong to=${n}`);if(Rt(e,n)>32)throw new Error(`convertRadix2: carry overflow from=${e} to=${n} carryBits=${Rt(e,n)}`);let o=0,r=0,s=Tt[e],a=Tt[n]-1,c=[];for(let l of t){if(ji(l),l>=s)throw new Error(`convertRadix2: invalid data word=${l} from=${e}`);if(o=o<<e|l,r+e>32)throw new Error(`convertRadix2: carry overflow pos=${r} from=${e}`);for(r+=e;r>=n;r-=n)c.push((o>>r-n&a)>>>0);let h=Tt[r];if(h===void 0)throw new Error("invalid carry");o&=h-1}if(o=o<<n-r&a,!i&&r>=e)throw new Error("Excess padding");if(!i&&o>0)throw new Error(`Non-zero padding: ${o}`);return i&&r>0&&c.push(o>>>0),c}function rs(t,e=!1){if(ji(t),t<=0||t>32)throw new Error("radix2: bits should be in (0..32]");if(Rt(8,t)>32||Rt(t,8)>32)throw new Error("radix2: carry overflow");return{encode:n=>{if(!Vi(n))throw new Error("radix2.encode input should be Uint8Array");return En(Array.from(n),8,t,!e)},decode:n=>(Ki("radix2.decode",n),Uint8Array.from(En(n,t,8,e)))}}function $i(t){return ts(t),function(...e){try{return t.apply(null,e)}catch{}}}var kn=ns(is("qpzry9x8gf2tvdw0s3jn54khce6mua7l"),os("")),Di=[996825010,642813549,513874426,1027748829,705979059];function ht(t){let e=t>>25,n=(t&33554431)<<5;for(let i=0;i<Di.length;i++)(e>>i&1)===1&&(n^=Di[i]);return n}function qi(t,e,n=1){let i=t.length,o=1;for(let r=0;r<i;r++){let s=t.charCodeAt(r);if(s<33||s>126)throw new Error(`Invalid prefix (${t})`);o=ht(o)^s>>5}o=ht(o);for(let r=0;r<i;r++)o=ht(o)^t.charCodeAt(r)&31;for(let r of e)o=ht(o)^r;for(let r=0;r<6;r++)o=ht(o);return o^=n,kn.encode(En([o%Tt[30]],30,5,!1))}function ss(t){let e=t==="bech32"?1:734539939,n=rs(5),i=n.decode,o=n.encode,r=$i(i);function s(u,p,f=90){ut("bech32.encode prefix",u),Vi(p)&&(p=Array.from(p)),Ki("bech32.encode",p);let m=u.length;if(m===0)throw new TypeError(`Invalid prefix length ${m}`);let g=m+7+p.length;if(f!==!1&&g>f)throw new TypeError(`Length ${g} exceeds limit ${f}`);let w=u.toLowerCase(),_=qi(w,p,e);return`${w}1${kn.encode(p)}${_}`}function a(u,p=90){ut("bech32.decode input",u);let f=u.length;if(f<8||p!==!1&&f>p)throw new TypeError(`invalid string length: ${f} (${u}). Expected (8..${p})`);let m=u.toLowerCase();if(u!==m&&u!==u.toUpperCase())throw new Error("String must be lowercase or uppercase");let g=m.lastIndexOf("1");if(g===0||g===-1)throw new Error('Letter "1" must be present between prefix and data only');let w=m.slice(0,g),_=m.slice(g+1);if(_.length<6)throw new Error("Data must be at least 6 characters long");let C=kn.decode(_).slice(0,-6),Z=qi(w,C,e);if(!_.endsWith(Z))throw new Error(`Invalid checksum in ${u}: expected "${Z}"`);return{prefix:w,words:C}}let c=$i(a);function l(u){let{prefix:p,words:f}=a(u,!1);return{prefix:p,words:f,bytes:i(f)}}function h(u,p){return s(u,o(p))}return{encode:s,decode:a,encodeFromBytes:h,decodeToBytes:l,decodeUnsafe:c,fromWords:i,fromWordsUnsafe:r,toWords:o}}var ue=ss("bech32");var Lt=new TextDecoder("utf-8"),Ct=new TextEncoder;var Yi=5e3;function as(t){let e=new Uint8Array(4);return e[0]=t>>24&255,e[1]=t>>16&255,e[2]=t>>8&255,e[3]=t&255,e}function Xi(t){let{prefix:e,words:n}=ue.decode(t,Yi),i=new Uint8Array(ue.fromWords(n));switch(e){case"nprofile":{let o=Sn(i);if(!o[0]?.[0])throw new Error("missing TLV 0 for nprofile");if(o[0][0].length!==32)throw new Error("TLV 0 should be 32 bytes");return{type:"nprofile",data:{pubkey:I(o[0][0]),relays:o[1]?o[1].map(r=>Lt.decode(r)):[]}}}case"nevent":{let o=Sn(i);if(!o[0]?.[0])throw new Error("missing TLV 0 for nevent");if(o[0][0].length!==32)throw new Error("TLV 0 should be 32 bytes");if(o[2]&&o[2][0].length!==32)throw new Error("TLV 2 should be 32 bytes");if(o[3]&&o[3][0].length!==4)throw new Error("TLV 3 should be 4 bytes");return{type:"nevent",data:{id:I(o[0][0]),relays:o[1]?o[1].map(r=>Lt.decode(r)):[],author:o[2]?.[0]?I(o[2][0]):void 0,kind:o[3]?.[0]?parseInt(I(o[3][0]),16):void 0}}}case"naddr":{let o=Sn(i);if(!o[0]?.[0])throw new Error("missing TLV 0 for naddr");if(!o[2]?.[0])throw new Error("missing TLV 2 for naddr");if(o[2][0].length!==32)throw new Error("TLV 2 should be 32 bytes");if(!o[3]?.[0])throw new Error("missing TLV 3 for naddr");if(o[3][0].length!==4)throw new Error("TLV 3 should be 4 bytes");return{type:"naddr",data:{identifier:Lt.decode(o[0][0]),pubkey:I(o[2][0]),kind:parseInt(I(o[3][0]),16),relays:o[1]?o[1].map(r=>Lt.decode(r)):[]}}}case"nsec":return{type:e,data:i};case"npub":case"note":return{type:e,data:I(i)};default:throw new Error(`unknown prefix ${e}`)}}function Sn(t){let e={},n=t;for(;n.length>0;){if(n.length<2)throw new Error("not enough data to read TLV");let i=n[0],o=n[1],r=n.slice(2,2+o);if(n=n.slice(2+o),r.length<o)throw new Error(`not enough data to read on TLV ${i}`);e[i]=e[i]||[],e[i].push(r)}return e}function V(t){return cs("npub",O(t))}function Pt(t,e){let n=ue.toWords(e);return ue.encode(t,n,Yi)}function cs(t,e){return Pt(t,e)}function Ji(t){let e=Rn({0:[O(t.pubkey)],1:(t.relays||[]).map(n=>Ct.encode(n))});return Pt("nprofile",e)}function An(t){let e;t.kind!==void 0&&(e=as(t.kind));let n=Rn({0:[O(t.id)],1:(t.relays||[]).map(i=>Ct.encode(i)),2:t.author?[O(t.author)]:[],3:e?[new Uint8Array(e)]:[]});return Pt("nevent",n)}function Tn(t){let e=new ArrayBuffer(4);new DataView(e).setUint32(0,t.kind,!1);let n=Rn({0:[Ct.encode(t.identifier)],1:(t.relays||[]).map(i=>Ct.encode(i)),2:[O(t.pubkey)],3:[new Uint8Array(e)]});return Pt("naddr",n)}function Rn(t){let e=[];return Object.entries(t).reverse().forEach(([n,i])=>{i.forEach(o=>{if(o.length>255)throw new Error(`TLV ${n} value is too long (${o.length} bytes, max 255)`);let r=new Uint8Array(o.length+2);r.set([parseInt(n)],0),r.set([o.length],1),r.set(o,2),e.push(r)})}),he(...e)}var Ln,Cn=new Set,ee=()=>Ln;function Pn(t){let e=t?.pubkey===Ln?.pubkey;if(Ln=t,!e)for(let n of[...Cn])n()}function Ze(t){return Cn.add(t),()=>{Cn.delete(t)}}var te=["wss://relay.damus.io","wss://nos.lol","wss://relay.ditto.pub"],Nt=["wss://directory.yabu.me","wss://purplepag.es","wss://indexer.coracle.social","wss://user.kindpag.es","wss://profiles.nostr1.com"];var G=[21,100,200,500,1e3,2e3,5e3,1e4],Nn=100,ft=[[1e4,"zap-amount-10k"],[5e3,"zap-amount-5k"],[2e3,"zap-amount-2k"],[1e3,"zap-amount-1k"],[500,"zap-amount-500"],[200,"zap-amount-200"],[100,"zap-amount-100"]],ls=5e3;function $e(t,e){let n=e?ft.find(([i])=>t>=i)?.[1]:void 0;return[...n?[n]:[],...t>=ls?["big"]:[]]}var Bn="lightning:",Mn=[["Blixt","blixtwallet:lightning:"],["BlueWallet","bluewallet:lightning:"],["Muun","muun:"],["Phoenix","phoenix:lightning:"],["ZEUS","zeusln:"]];function Qi(t,e,n){return t&e^~t&n}function eo(t,e,n){return t&e^t&n^e&n}var Bt=class{blockLen;outputLen;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(e,n,i,o){this.blockLen=e,this.outputLen=n,this.padOffset=i,this.isLE=o,this.buffer=new Uint8Array(e),this.view=At(this.buffer)}update(e){xn(this),H(e);let{view:n,buffer:i,blockLen:o}=this,r=e.length;for(let s=0;s<r;){let a=Math.min(o-this.pos,r-s);if(a===o){let c=At(e);for(;o<=r-s;s+=o)this.process(c,s);continue}i.set(e.subarray(s,s+a),this.pos),this.pos+=a,s+=a,this.pos===o&&(this.process(n,0),this.pos=0)}return this.length+=e.length,this.roundClean(),this}digestInto(e){xn(this),Hi(e,this),this.finished=!0;let{buffer:n,view:i,blockLen:o,isLE:r}=this,{pos:s}=this;n[s++]=128,lt(this.buffer.subarray(s)),this.padOffset>o-s&&(this.process(i,0),s=0);for(let u=s;u<o;u++)n[u]=0;i.setBigUint64(o-8,BigInt(this.length*8),r),this.process(i,0);let a=At(e),c=this.outputLen;if(c%4)throw new Error("_sha2: outputLen must be aligned to 32bit");let l=c/4,h=this.get();if(l>h.length)throw new Error("_sha2: outputLen bigger than state");for(let u=0;u<l;u++)a.setUint32(4*u,h[u],r)}digest(){let{buffer:e,outputLen:n}=this;this.digestInto(e);let i=e.slice(0,n);return this.destroy(),i}_cloneInto(e){e||=new this.constructor,e.set(...this.get());let{blockLen:n,buffer:i,length:o,finished:r,destroyed:s,pos:a}=this;return e.destroyed=s,e.finished=r,e.length=o,e.pos=a,o%n&&e.buffer.set(i),e}clone(){return this._cloneInto()}},me=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]);var ds=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),ve=new Uint32Array(64),In=class extends Bt{constructor(e){super(64,e,8,!1)}get(){let{A:e,B:n,C:i,D:o,E:r,F:s,G:a,H:c}=this;return[e,n,i,o,r,s,a,c]}set(e,n,i,o,r,s,a,c){this.A=e|0,this.B=n|0,this.C=i|0,this.D=o|0,this.E=r|0,this.F=s|0,this.G=a|0,this.H=c|0}process(e,n){for(let u=0;u<16;u++,n+=4)ve[u]=e.getUint32(n,!1);for(let u=16;u<64;u++){let p=ve[u-15],f=ve[u-2],m=ae(p,7)^ae(p,18)^p>>>3,g=ae(f,17)^ae(f,19)^f>>>10;ve[u]=g+ve[u-7]+m+ve[u-16]|0}let{A:i,B:o,C:r,D:s,E:a,F:c,G:l,H:h}=this;for(let u=0;u<64;u++){let p=ae(a,6)^ae(a,11)^ae(a,25),f=h+p+Qi(a,c,l)+ds[u]+ve[u]|0,g=(ae(i,2)^ae(i,13)^ae(i,22))+eo(i,o,r)|0;h=l,l=c,c=a,a=s+f|0,s=r,r=o,o=i,i=f+g|0}i=i+this.A|0,o=o+this.B|0,r=r+this.C|0,s=s+this.D|0,a=a+this.E|0,c=c+this.F|0,l=l+this.G|0,h=h+this.H|0,this.set(i,o,r,s,a,c,l,h)}roundClean(){lt(ve)}destroy(){this.set(0,0,0,0,0,0,0,0),lt(this.buffer)}},_n=class extends In{A=me[0]|0;B=me[1]|0;C=me[2]|0;D=me[3]|0;E=me[4]|0;F=me[5]|0;G=me[6]|0;H=me[7]|0;constructor(){super(32)}};var Ce=Ui(()=>new _n,Zi(1));var Hn=BigInt(0),On=BigInt(1);function zn(t,e=""){if(typeof t!="boolean"){let n=e&&`"${e}" `;throw new Error(n+"expected boolean, got type="+typeof t)}return t}function hs(t){if(typeof t=="bigint"){if(!fs(t))throw new Error("positive bigint expected, got "+t)}else Ue(t);return t}function to(t){if(typeof t!="string")throw new Error("hex string expected, got "+typeof t);return t===""?Hn:BigInt("0x"+t)}function De(t){return to(I(t))}function Un(t){return to(I(us(H(t)).reverse()))}function Mt(t,e){Ue(e),t=hs(t);let n=O(t.toString(16).padStart(e*2,"0"));if(n.length!==e)throw new Error("number too large");return n}function Zn(t,e){return Mt(t,e).reverse()}function us(t){return Uint8Array.from(t)}function no(t){return Uint8Array.from(t,(e,n)=>{let i=e.charCodeAt(0);if(e.length!==1||i>127)throw new Error(`string contains non-ASCII character "${t[n]}" with code ${i} at position ${n}`);return i})}var fs=t=>typeof t=="bigint"&&Hn<=t;function $n(t){let e;for(e=0;t>Hn;t>>=On,e+=1);return e}var It=t=>(On<<BigInt(t))-On;function _t(t,e={},n={}){if(!t||typeof t!="object")throw new Error("expected valid options object");function i(r,s,a){let c=t[r];if(a&&c===void 0)return;let l=typeof c;if(l!==s||c===null)throw new Error(`param "${r}" is invalid: expected ${s}, got ${l}`)}let o=(r,s)=>Object.entries(r).forEach(([a,c])=>i(a,c,s));o(e,!1),o(n,!0)}function Dn(t){let e=new WeakMap;return(n,...i)=>{let o=e.get(n);if(o!==void 0)return o;let r=t(n,...i);return e.set(n,r),r}}var W=BigInt(0),$=BigInt(1),Pe=BigInt(2),ro=BigInt(3),so=BigInt(4),ao=BigInt(5),ps=BigInt(7),co=BigInt(8),ms=BigInt(9),lo=BigInt(16);function ce(t,e){let n=t%e;return n>=W?n:e+n}function Y(t,e,n){let i=t;for(;e-- >W;)i*=i,i%=n;return i}function io(t,e){if(t===W)throw new Error("invert: expected non-zero number");if(e<=W)throw new Error("invert: expected positive modulus, got "+e);let n=ce(t,e),i=e,o=W,r=$,s=$,a=W;for(;n!==W;){let l=i/n,h=i%n,u=o-s*l,p=r-a*l;i=n,n=h,o=s,r=a,s=u,a=p}if(i!==$)throw new Error("invert: does not exist");return ce(o,e)}function Vn(t,e,n){if(!t.eql(t.sqr(e),n))throw new Error("Cannot find square root")}function ho(t,e){let n=(t.ORDER+$)/so,i=t.pow(e,n);return Vn(t,i,e),i}function gs(t,e){let n=(t.ORDER-ao)/co,i=t.mul(e,Pe),o=t.pow(i,n),r=t.mul(e,o),s=t.mul(t.mul(r,Pe),o),a=t.mul(r,t.sub(s,t.ONE));return Vn(t,a,e),a}function bs(t){let e=qe(t),n=uo(t),i=n(e,e.neg(e.ONE)),o=n(e,i),r=n(e,e.neg(i)),s=(t+ps)/lo;return(a,c)=>{let l=a.pow(c,s),h=a.mul(l,i),u=a.mul(l,o),p=a.mul(l,r),f=a.eql(a.sqr(h),c),m=a.eql(a.sqr(u),c);l=a.cmov(l,h,f),h=a.cmov(p,u,m);let g=a.eql(a.sqr(h),c),w=a.cmov(l,h,g);return Vn(a,w,c),w}}function uo(t){if(t<ro)throw new Error("sqrt is not defined for small field");let e=t-$,n=0;for(;e%Pe===W;)e/=Pe,n++;let i=Pe,o=qe(t);for(;oo(o,i)===1;)if(i++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(n===1)return ho;let r=o.pow(i,e),s=(e+$)/Pe;return function(c,l){if(c.is0(l))return l;if(oo(c,l)!==1)throw new Error("Cannot find square root");let h=n,u=c.mul(c.ONE,r),p=c.pow(l,e),f=c.pow(l,s);for(;!c.eql(p,c.ONE);){if(c.is0(p))return c.ZERO;let m=1,g=c.sqr(p);for(;!c.eql(g,c.ONE);)if(m++,g=c.sqr(g),m===h)throw new Error("Cannot find square root");let w=$<<BigInt(h-m-1),_=c.pow(u,w);h=m,u=c.sqr(_),p=c.mul(p,u),f=c.mul(f,_)}return f}}function ys(t){return t%so===ro?ho:t%co===ao?gs:t%lo===ms?bs(t):uo(t)}var ws=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function fo(t){let e={ORDER:"bigint",BYTES:"number",BITS:"number"},n=ws.reduce((i,o)=>(i[o]="function",i),e);return _t(t,n),t}function xs(t,e,n){if(n<W)throw new Error("invalid exponent, negatives unsupported");if(n===W)return t.ONE;if(n===$)return e;let i=t.ONE,o=e;for(;n>W;)n&$&&(i=t.mul(i,o)),o=t.sqr(o),n>>=$;return i}function Wn(t,e,n=!1){let i=new Array(e.length).fill(n?t.ZERO:void 0),o=e.reduce((s,a,c)=>t.is0(a)?s:(i[c]=s,t.mul(s,a)),t.ONE),r=t.inv(o);return e.reduceRight((s,a,c)=>t.is0(a)?s:(i[c]=t.mul(s,i[c]),t.mul(s,a)),r),i}function oo(t,e){let n=(t.ORDER-$)/Pe,i=t.pow(e,n),o=t.eql(i,t.ONE),r=t.eql(i,t.ZERO),s=t.eql(i,t.neg(t.ONE));if(!o&&!r&&!s)throw new Error("invalid Legendre symbol result");return o?1:r?0:-1}function vs(t,e){e!==void 0&&Ue(e);let n=e!==void 0?e:t.toString(2).length,i=Math.ceil(n/8);return{nBitLength:n,nByteLength:i}}var qn=class{ORDER;BITS;BYTES;isLE;ZERO=W;ONE=$;_lengths;_sqrt;_mod;constructor(e,n={}){if(e<=W)throw new Error("invalid field: expected ORDER > 0, got "+e);let i;this.isLE=!1,n!=null&&typeof n=="object"&&(typeof n.BITS=="number"&&(i=n.BITS),typeof n.sqrt=="function"&&(this.sqrt=n.sqrt),typeof n.isLE=="boolean"&&(this.isLE=n.isLE),n.allowedLengths&&(this._lengths=n.allowedLengths?.slice()),typeof n.modFromBytes=="boolean"&&(this._mod=n.modFromBytes));let{nBitLength:o,nByteLength:r}=vs(e,i);if(r>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=e,this.BITS=o,this.BYTES=r,this._sqrt=void 0,Object.preventExtensions(this)}create(e){return ce(e,this.ORDER)}isValid(e){if(typeof e!="bigint")throw new Error("invalid field element: expected bigint, got "+typeof e);return W<=e&&e<this.ORDER}is0(e){return e===W}isValidNot0(e){return!this.is0(e)&&this.isValid(e)}isOdd(e){return(e&$)===$}neg(e){return ce(-e,this.ORDER)}eql(e,n){return e===n}sqr(e){return ce(e*e,this.ORDER)}add(e,n){return ce(e+n,this.ORDER)}sub(e,n){return ce(e-n,this.ORDER)}mul(e,n){return ce(e*n,this.ORDER)}pow(e,n){return xs(this,e,n)}div(e,n){return ce(e*io(n,this.ORDER),this.ORDER)}sqrN(e){return e*e}addN(e,n){return e+n}subN(e,n){return e-n}mulN(e,n){return e*n}inv(e){return io(e,this.ORDER)}sqrt(e){return this._sqrt||(this._sqrt=ys(this.ORDER)),this._sqrt(this,e)}toBytes(e){return this.isLE?Zn(e,this.BYTES):Mt(e,this.BYTES)}fromBytes(e,n=!1){H(e);let{_lengths:i,BYTES:o,isLE:r,ORDER:s,_mod:a}=this;if(i){if(!i.includes(e.length)||e.length>o)throw new Error("Field.fromBytes: expected "+i+" bytes, got "+e.length);let l=new Uint8Array(o);l.set(e,r?0:l.length-e.length),e=l}if(e.length!==o)throw new Error("Field.fromBytes: expected "+o+" bytes, got "+e.length);let c=r?Un(e):De(e);if(a&&(c=ce(c,s)),!n&&!this.isValid(c))throw new Error("invalid field element: outside of range 0..ORDER");return c}invertBatch(e){return Wn(this,e)}cmov(e,n,i){return i?n:e}};function qe(t,e={}){return new qn(t,e)}function po(t){if(typeof t!="bigint")throw new Error("field order must be bigint");let e=t.toString(2).length;return Math.ceil(e/8)}function Es(t){let e=po(t);return e+Math.ceil(e/2)}function mo(t,e,n=!1){H(t);let i=t.length,o=po(e),r=Es(e);if(i<16||i<r||i>1024)throw new Error("expected "+r+"-1024 bytes of input, got "+i);let s=n?Un(t):De(t),a=ce(s,e-$)+$;return n?Zn(a,o):Mt(a,o)}var Ve=BigInt(0),Ne=BigInt(1);function pt(t,e){let n=e.negate();return t?n:e}function Gn(t,e){let n=Wn(t.Fp,e.map(i=>i.Z));return e.map((i,o)=>t.fromAffine(i.toAffine(n[o])))}function wo(t,e){if(!Number.isSafeInteger(t)||t<=0||t>e)throw new Error("invalid window size, expected [1.."+e+"], got W="+t)}function jn(t,e){wo(t,e);let n=Math.ceil(e/t)+1,i=2**(t-1),o=2**t,r=It(t),s=BigInt(t);return{windows:n,windowSize:i,mask:r,maxNumber:o,shiftBy:s}}function go(t,e,n){let{windowSize:i,mask:o,maxNumber:r,shiftBy:s}=n,a=Number(t&o),c=t>>s;a>i&&(a-=r,c+=Ne);let l=e*i,h=l+Math.abs(a)-1,u=a===0,p=a<0,f=e%2!==0;return{nextN:c,offset:h,isZero:u,isNeg:p,isNegF:f,offsetF:l}}var Fn=new WeakMap,xo=new WeakMap;function Kn(t){return xo.get(t)||1}function bo(t){if(t!==Ve)throw new Error("invalid wNAF")}var Ot=class{BASE;ZERO;Fn;bits;constructor(e,n){this.BASE=e.BASE,this.ZERO=e.ZERO,this.Fn=e.Fn,this.bits=n}_unsafeLadder(e,n,i=this.ZERO){let o=e;for(;n>Ve;)n&Ne&&(i=i.add(o)),o=o.double(),n>>=Ne;return i}precomputeWindow(e,n){let{windows:i,windowSize:o}=jn(n,this.bits),r=[],s=e,a=s;for(let c=0;c<i;c++){a=s,r.push(a);for(let l=1;l<o;l++)a=a.add(s),r.push(a);s=a.double()}return r}wNAF(e,n,i){if(!this.Fn.isValid(i))throw new Error("invalid scalar");let o=this.ZERO,r=this.BASE,s=jn(e,this.bits);for(let a=0;a<s.windows;a++){let{nextN:c,offset:l,isZero:h,isNeg:u,isNegF:p,offsetF:f}=go(i,a,s);i=c,h?r=r.add(pt(p,n[f])):o=o.add(pt(u,n[l]))}return bo(i),{p:o,f:r}}wNAFUnsafe(e,n,i,o=this.ZERO){let r=jn(e,this.bits);for(let s=0;s<r.windows&&i!==Ve;s++){let{nextN:a,offset:c,isZero:l,isNeg:h}=go(i,s,r);if(i=a,!l){let u=n[c];o=o.add(h?u.negate():u)}}return bo(i),o}getPrecomputes(e,n,i){let o=Fn.get(n);return o||(o=this.precomputeWindow(n,e),e!==1&&(typeof i=="function"&&(o=i(o)),Fn.set(n,o))),o}cached(e,n,i){let o=Kn(e);return this.wNAF(o,this.getPrecomputes(o,e,i),n)}unsafe(e,n,i,o){let r=Kn(e);return r===1?this._unsafeLadder(e,n,o):this.wNAFUnsafe(r,this.getPrecomputes(r,e,i),n,o)}createCache(e,n){wo(n,this.bits),xo.set(e,n),Fn.delete(e)}hasCache(e){return Kn(e)!==1}};function vo(t,e,n,i){let o=e,r=t.ZERO,s=t.ZERO;for(;n>Ve||i>Ve;)n&Ne&&(r=r.add(o)),i&Ne&&(s=s.add(o)),o=o.double(),n>>=Ne,i>>=Ne;return{p1:r,p2:s}}function yo(t,e,n){if(e){if(e.ORDER!==t)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return fo(e),e}else return qe(t,{isLE:n})}function Eo(t,e,n={},i){if(i===void 0&&(i=t==="edwards"),!e||typeof e!="object")throw new Error(`expected valid ${t} CURVE object`);for(let c of["p","n","h"]){let l=e[c];if(!(typeof l=="bigint"&&l>Ve))throw new Error(`CURVE.${c} must be positive bigint`)}let o=yo(e.p,n.Fp,i),r=yo(e.n,n.Fn,i),a=["Gx","Gy","a",t==="weierstrass"?"b":"d"];for(let c of a)if(!o.isValid(e[c]))throw new Error(`CURVE.${c} must be valid field element of CURVE.Fp`);return e=Object.freeze(Object.assign({},e)),{CURVE:e,Fp:o,Fn:r}}function Yn(t,e){return function(i){let o=t(i);return{secretKey:o,publicKey:e(o)}}}var ko=(t,e)=>(t+(t>=0?e:-e)/Ss)/e;function ks(t,e,n){let[[i,o],[r,s]]=e,a=ko(s*t,n),c=ko(-o*t,n),l=t-a*i-c*r,h=-a*o-c*s,u=l<mt,p=h<mt;u&&(l=-l),p&&(h=-h);let f=It(Math.ceil($n(n)/2))+zt;if(l<mt||l>=f||h<mt||h>=f)throw new Error("splitScalar (endomorphism): failed, k="+t);return{k1neg:u,k1:l,k2neg:p,k2:h}}var mt=BigInt(0),zt=BigInt(1),Ss=BigInt(2),Ht=BigInt(3),As=BigInt(4);function So(t,e={}){let n=Eo("weierstrass",t,e),{Fp:i,Fn:o}=n,r=n.CURVE,{h:s,n:a}=r;_t(e,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object"});let{endo:c}=e;if(c&&(!i.is0(r.a)||typeof c.beta!="bigint"||!Array.isArray(c.basises)))throw new Error('invalid endo: expected "beta": bigint and "basises": array');let l=Rs(i,o);function h(){if(!i.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function u(P,b,y){let{x:v,y:k}=b.toAffine(),N=i.toBytes(v);if(zn(y,"isCompressed"),y){h();let T=!i.isOdd(k);return he(Ts(T),N)}else return he(Uint8Array.of(4),N,i.toBytes(k))}function p(P){H(P,void 0,"Point");let{publicKey:b,publicKeyUncompressed:y}=l,v=P.length,k=P[0],N=P.subarray(1);if(v===b&&(k===2||k===3)){let T=i.fromBytes(N);if(!i.isValid(T))throw new Error("bad point: is not on curve, wrong x");let S=g(T),x;try{x=i.sqrt(S)}catch(Q){let z=Q instanceof Error?": "+Q.message:"";throw new Error("bad point: is not on curve, sqrt error"+z)}h();let A=i.isOdd(x);return(k&1)===1!==A&&(x=i.neg(x)),{x:T,y:x}}else if(v===y&&k===4){let T=i.BYTES,S=i.fromBytes(N.subarray(0,T)),x=i.fromBytes(N.subarray(T,T*2));if(!w(S,x))throw new Error("bad point: is not on curve");return{x:S,y:x}}else throw new Error(`bad point: got length ${v}, expected compressed=${b} or uncompressed=${y}`)}let f=e.toBytes||u,m=e.fromBytes||p;function g(P){let b=i.sqr(P),y=i.mul(b,P);return i.add(i.add(y,i.mul(P,r.a)),r.b)}function w(P,b){let y=i.sqr(b),v=g(P);return i.eql(y,v)}if(!w(r.Gx,r.Gy))throw new Error("bad curve params: generator point");let _=i.mul(i.pow(r.a,Ht),As),C=i.mul(i.sqr(r.b),BigInt(27));if(i.is0(i.add(_,C)))throw new Error("bad curve params: a or b");function Z(P,b,y=!1){if(!i.isValid(b)||y&&i.is0(b))throw new Error(`bad point coordinate ${P}`);return b}function E(P){if(!(P instanceof M))throw new Error("Weierstrass Point expected")}function J(P){if(!c||!c.basises)throw new Error("no endo");return ks(P,c.basises,o.ORDER)}let Le=Dn((P,b)=>{let{X:y,Y:v,Z:k}=P;if(i.eql(k,i.ONE))return{x:y,y:v};let N=P.is0();b==null&&(b=N?i.ONE:i.inv(k));let T=i.mul(y,b),S=i.mul(v,b),x=i.mul(k,b);if(N)return{x:i.ZERO,y:i.ZERO};if(!i.eql(x,i.ONE))throw new Error("invZ was invalid");return{x:T,y:S}}),Fr=Dn(P=>{if(P.is0()){if(e.allowInfinityPoint&&!i.is0(P.Y))return;throw new Error("bad point: ZERO")}let{x:b,y}=P.toAffine();if(!i.isValid(b)||!i.isValid(y))throw new Error("bad point: x or y not field elements");if(!w(b,y))throw new Error("bad point: equation left != right");if(!P.isTorsionFree())throw new Error("bad point: not in prime-order subgroup");return!0});function Ri(P,b,y,v,k){return y=new M(i.mul(y.X,P),y.Y,y.Z),b=pt(v,b),y=pt(k,y),b.add(y)}class M{static BASE=new M(r.Gx,r.Gy,i.ONE);static ZERO=new M(i.ZERO,i.ONE,i.ZERO);static Fp=i;static Fn=o;X;Y;Z;constructor(b,y,v){this.X=Z("x",b),this.Y=Z("y",y,!0),this.Z=Z("z",v),Object.freeze(this)}static CURVE(){return r}static fromAffine(b){let{x:y,y:v}=b||{};if(!b||!i.isValid(y)||!i.isValid(v))throw new Error("invalid affine point");if(b instanceof M)throw new Error("projective point not allowed");return i.is0(y)&&i.is0(v)?M.ZERO:new M(y,v,i.ONE)}static fromBytes(b){let y=M.fromAffine(m(H(b,void 0,"point")));return y.assertValidity(),y}static fromHex(b){return M.fromBytes(O(b))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(b=8,y=!0){return ct.createCache(this,b),y||this.multiply(Ht),this}assertValidity(){Fr(this)}hasEvenY(){let{y:b}=this.toAffine();if(!i.isOdd)throw new Error("Field doesn't support isOdd");return!i.isOdd(b)}equals(b){E(b);let{X:y,Y:v,Z:k}=this,{X:N,Y:T,Z:S}=b,x=i.eql(i.mul(y,S),i.mul(N,k)),A=i.eql(i.mul(v,S),i.mul(T,k));return x&&A}negate(){return new M(this.X,i.neg(this.Y),this.Z)}double(){let{a:b,b:y}=r,v=i.mul(y,Ht),{X:k,Y:N,Z:T}=this,S=i.ZERO,x=i.ZERO,A=i.ZERO,L=i.mul(k,k),Q=i.mul(N,N),z=i.mul(T,T),B=i.mul(k,N);return B=i.add(B,B),A=i.mul(k,T),A=i.add(A,A),S=i.mul(b,A),x=i.mul(v,z),x=i.add(S,x),S=i.sub(Q,x),x=i.add(Q,x),x=i.mul(S,x),S=i.mul(B,S),A=i.mul(v,A),z=i.mul(b,z),B=i.sub(L,z),B=i.mul(b,B),B=i.add(B,A),A=i.add(L,L),L=i.add(A,L),L=i.add(L,z),L=i.mul(L,B),x=i.add(x,L),z=i.mul(N,T),z=i.add(z,z),L=i.mul(z,B),S=i.sub(S,L),A=i.mul(z,Q),A=i.add(A,A),A=i.add(A,A),new M(S,x,A)}add(b){E(b);let{X:y,Y:v,Z:k}=this,{X:N,Y:T,Z:S}=b,x=i.ZERO,A=i.ZERO,L=i.ZERO,Q=r.a,z=i.mul(r.b,Ht),B=i.mul(y,N),re=i.mul(v,T),se=i.mul(k,S),Oe=i.add(y,v),q=i.add(N,T);Oe=i.mul(Oe,q),q=i.add(B,re),Oe=i.sub(Oe,q),q=i.add(y,k);let le=i.add(N,S);return q=i.mul(q,le),le=i.add(B,se),q=i.sub(q,le),le=i.add(v,k),x=i.add(T,S),le=i.mul(le,x),x=i.add(re,se),le=i.sub(le,x),L=i.mul(Q,q),x=i.mul(z,se),L=i.add(x,L),x=i.sub(re,L),L=i.add(re,L),A=i.mul(x,L),re=i.add(B,B),re=i.add(re,B),se=i.mul(Q,se),q=i.mul(z,q),re=i.add(re,se),se=i.sub(B,se),se=i.mul(Q,se),q=i.add(q,se),B=i.mul(re,q),A=i.add(A,B),B=i.mul(le,q),x=i.mul(Oe,x),x=i.sub(x,B),B=i.mul(Oe,re),L=i.mul(le,L),L=i.add(L,B),new M(x,A,L)}subtract(b){return this.add(b.negate())}is0(){return this.equals(M.ZERO)}multiply(b){let{endo:y}=e;if(!o.isValidNot0(b))throw new Error("invalid scalar: out of range");let v,k,N=T=>ct.cached(this,T,S=>Gn(M,S));if(y){let{k1neg:T,k1:S,k2neg:x,k2:A}=J(b),{p:L,f:Q}=N(S),{p:z,f:B}=N(A);k=Q.add(B),v=Ri(y.beta,L,z,T,x)}else{let{p:T,f:S}=N(b);v=T,k=S}return Gn(M,[v,k])[0]}multiplyUnsafe(b){let{endo:y}=e,v=this;if(!o.isValid(b))throw new Error("invalid scalar: out of range");if(b===mt||v.is0())return M.ZERO;if(b===zt)return v;if(ct.hasCache(this))return this.multiply(b);if(y){let{k1neg:k,k1:N,k2neg:T,k2:S}=J(b),{p1:x,p2:A}=vo(M,v,N,S);return Ri(y.beta,x,A,k,T)}else return ct.unsafe(v,b)}toAffine(b){return Le(this,b)}isTorsionFree(){let{isTorsionFree:b}=e;return s===zt?!0:b?b(M,this):ct.unsafe(this,a).is0()}clearCofactor(){let{clearCofactor:b}=e;return s===zt?this:b?b(M,this):this.multiplyUnsafe(s)}isSmallOrder(){return this.multiplyUnsafe(s).is0()}toBytes(b=!0){return zn(b,"isCompressed"),this.assertValidity(),f(M,this,b)}toHex(b=!0){return I(this.toBytes(b))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}}let Li=o.BITS,ct=new Ot(M,e.endo?Math.ceil(Li/2):Li);return M.BASE.precompute(8),M}function Ts(t){return Uint8Array.of(t?2:3)}function Rs(t,e){return{secretKey:e.BYTES,publicKey:1+t.BYTES,publicKeyUncompressed:1+2*t.BYTES,publicKeyHasPrefix:!0,signature:2*e.BYTES}}var $t={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},Ls={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]},Cs=BigInt(0),Xn=BigInt(2);function Ps(t){let e=$t.p,n=BigInt(3),i=BigInt(6),o=BigInt(11),r=BigInt(22),s=BigInt(23),a=BigInt(44),c=BigInt(88),l=t*t*t%e,h=l*l*t%e,u=Y(h,n,e)*h%e,p=Y(u,n,e)*h%e,f=Y(p,Xn,e)*l%e,m=Y(f,o,e)*f%e,g=Y(m,r,e)*m%e,w=Y(g,a,e)*g%e,_=Y(w,c,e)*w%e,C=Y(_,a,e)*g%e,Z=Y(C,n,e)*h%e,E=Y(Z,s,e)*m%e,J=Y(E,i,e)*l%e,Le=Y(J,Xn,e);if(!Ut.eql(Ut.sqr(Le),t))throw new Error("Cannot find square root");return Le}var Ut=qe($t.p,{sqrt:Ps}),We=So($t,{Fp:Ut,endo:Ls});var Ao={};function Zt(t,...e){let n=Ao[t];if(n===void 0){let i=Ce(no(t));n=he(i,i),Ao[t]=n}return Ce(he(n,...e))}var Qn=t=>t.toBytes(!0).slice(1),ei=t=>t%Xn===Cs;function Jn(t){let{Fn:e,BASE:n}=We,i=e.fromBytes(t),o=n.multiply(i);return{scalar:ei(o.y)?i:e.neg(i),bytes:Qn(o)}}function Ro(t){let e=Ut;if(!e.isValidNot0(t))throw new Error("invalid x: Fail if x \u2265 p");let n=e.create(t*t),i=e.create(n*t+BigInt(7)),o=e.sqrt(i);ei(o)||(o=e.neg(o));let r=We.fromAffine({x:t,y:o});return r.assertValidity(),r}var gt=De;function Lo(...t){return We.Fn.create(gt(Zt("BIP0340/challenge",...t)))}function To(t){return Jn(t).bytes}function Ns(t,e,n=dt(32)){let{Fn:i}=We,o=H(t,void 0,"message"),{bytes:r,scalar:s}=Jn(e),a=H(n,32,"auxRand"),c=i.toBytes(s^gt(Zt("BIP0340/aux",a))),l=Zt("BIP0340/nonce",c,r,o),{bytes:h,scalar:u}=Jn(l),p=Lo(h,r,o),f=new Uint8Array(64);if(f.set(h,0),f.set(i.toBytes(i.create(u+p*s)),32),!Co(f,o,r))throw new Error("sign: Invalid signature produced");return f}function Co(t,e,n){let{Fp:i,Fn:o,BASE:r}=We,s=H(t,64,"signature"),a=H(e,void 0,"message"),c=H(n,32,"publicKey");try{let l=Ro(gt(c)),h=gt(s.subarray(0,32));if(!i.isValidNot0(h))return!1;let u=gt(s.subarray(32,64));if(!o.isValidNot0(u))return!1;let p=Lo(o.toBytes(h),Qn(l),a),f=r.multiplyUnsafe(u).add(l.multiplyUnsafe(o.neg(p))),{x:m,y:g}=f.toAffine();return!(f.is0()||!ei(g)||m!==h)}catch{return!1}}var ne=(()=>{let n=(i=dt(48))=>mo(i,$t.n);return{keygen:Yn(n,To),getPublicKey:To,sign:Ns,verify:Co,Point:We,utils:{randomSecretKey:n,taggedHash:Zt,lift_x:Ro,pointToBytes:Qn},lengths:{secretKey:32,publicKey:32,publicKeyHasPrefix:!1,signature:64,seed:48}}})();var Wl=new TextDecoder("utf-8"),Bs=new TextEncoder;function Ms(t){if(t.length!==64)return!1;for(let e=0;e<64;e++){let n=t.charCodeAt(e);if(isNaN(n)||n<48||n>102||n>57&&n<97)return!1}return!0}var je=Symbol("verified"),Is=t=>t instanceof Object;function _s(t){if(!Is(t)||typeof t.kind!="number"||typeof t.content!="string"||typeof t.created_at!="number"||typeof t.pubkey!="string"||!Ms(t.pubkey)||!Array.isArray(t.tags))return!1;for(let e=0;e<t.tags.length;e++){let n=t.tags[e];if(!Array.isArray(n))return!1;for(let i=0;i<n.length;i++)if(typeof n[i]!="string")return!1}return!0}var Os=class{generateSecretKey(){return ne.utils.randomSecretKey()}getPublicKey(t){return I(ne.getPublicKey(t))}finalizeEvent(t,e){let n=t;return n.pubkey=I(ne.getPublicKey(e)),n.id=ti(n),n.sig=I(ne.sign(O(ti(n)),e)),n[je]=!0,n}verifyEvent(t){if(typeof t[je]=="boolean")return t[je];try{let e=ti(t);if(e!==t.id)return t[je]=!1,!1;let n=ne.verify(O(t.sig),O(e),O(t.pubkey));return t[je]=n,n}catch{return t[je]=!1,!1}}};function Hs(t){if(!_s(t))throw new Error("can't serialize event with wrong or missing properties");return JSON.stringify([0,t.pubkey,t.created_at,t.kind,t.tags,t.content])}function ti(t){let e=Ce(Bs.encode(Hs(t)));return I(e)}var Dt=new Os,Po=Dt.generateSecretKey,Fl=Dt.getPublicKey,No=Dt.finalizeEvent,Be=Dt.verifyEvent;var zs={titleTo:t=>`To ${t}`,close:"Close",back:"Back",zap:"Send a Zap",zapShort:"Zap",zapAmount:t=>`Send ${t} sats`,received:"Received Zaps",openList:"Open the list of Zaps",loading:"Loading...",empty:["No Zaps yet!","Send the first Zap!"],more:"Show more",showing:t=>`Showing ${t} Zaps`,noneVerified:"No Zaps could be verified yet.",openUnverified:"See the unverified Zaps",unreachable:"Couldn't reach the relays.",retry:"Try again",anonymousSender:"anonymous",nameless:"nameless",unverified:"unverified",unverifiedHint:"This can't be shown to come from the recipient's current wallet. It may be from a wallet they used before, for somebody else, or fake.",openPost:"Open the zapped post",sendTo:"To",you:"You",preview:"This is how it will look",extensionAccount:"Extension account",showName:"Show my name",logIn:"Log in to show my name",change:"Change",changeAccount:"Change the account",amount:"Amount in sats",pickAmount:"Pick an amount",comment:"Comment (optional)",anonymous:"Zap anonymously",publicNamed:"Anyone will be able to see your name, the amount and your comment.",publicAnonymous:"Your name won't be shown. Anyone will be able to see the amount and your comment.",approveInApp:"Approve it in your signer app",approveInNosskey:"Approve it in Nosskey",split:t=>`This post asks to split Zaps between ${t} people. This Zap will go to the author alone.`,doubts:{contact:"The relay names this account as its contact. That may not be where its operator wants to receive money, so check who it is first.",otherAdmin:"This Zap goes to somebody other than the administrator that the relay names. Check who it is first.",unknownAdmin:"It couldn't be checked whether this account runs the relay. Check who it is first."},checkingRecipient:"Checking the recipient...",confirmContact:"Zap this account",gettingInvoice:"Getting an invoice...",wholeSats:"Enter a whole number of sats.",range:(t,e)=>`The recipient's wallet accepts ${t} to ${e} sats.`,payment:"Payment",payTo:t=>`to ${t}`,waiting:"Waiting for the payment... If you have paid already, you can close this. Don't pay again.",copy:"Copy invoice",copied:"Copied!",copyFailed:"Couldn't copy",browserWallet:"Pay with the browser wallet",browserWalletFailed:"The browser wallet didn't pay. You can pay with the QR code instead.",wallet:"Lightning wallet",defaultWallet:"Default wallet",otherWallet:"Another wallet",openWallet:"Open wallet",sent:"Payment sent. Waiting for the Zap to arrive...",arrived:"Your Zap has arrived",errors:{noPost:"Couldn't find the post to zap on the relays.",noRecipient:"This page doesn't say who receives its Zaps, so there is nobody to zap.",relayUnreachable:"Couldn't read the relay's information, so there is nobody to zap.",noRelayContact:"The relay doesn't say whose it is, so there is nobody to zap.",noProfile:"Couldn't find the recipient's profile on the relays.",noAddress:"The recipient has no Lightning address, so they can't receive Zaps.",walletUnreachable:"Couldn't reach the recipient's Lightning wallet.",zapsUnsupported:"The recipient's wallet doesn't support Zaps.",walletInvalid:"The recipient's wallet sent an invalid answer.",walletRefused:"The recipient's wallet refused the request.",wrongAmount:"The recipient's wallet sent an invoice for a different amount, so it isn't shown.",notSigned:"The Zap wasn't signed. Try again, or send it anonymously.",badSignature:"The signature that came back is invalid."},unknownError:"Something went wrong. Please try again."},Us={titleTo:t=>`${t} \u3078\u306EZap`,close:"\u9589\u3058\u308B",back:"\u623B\u308B",zap:"Zap\u3092\u9001\u308B",zapShort:"Zap",zapAmount:t=>`${t} sats\u3092\u9001\u308B`,received:"\u5C4A\u3044\u305FZap",openList:"Zap\u306E\u4E00\u89A7\u3092\u958B\u304F",loading:"\u8AAD\u307F\u8FBC\u307F\u4E2D...",empty:["\u307E\u3060Zap\u304C\u3042\u308A\u307E\u305B\u3093","\u6700\u521D\u306EZap\u3092\u9001\u308D\u3046\uFF01"],more:"\u3082\u3063\u3068\u898B\u308B",showing:t=>`${t}\u4EF6\u306EZap\u3092\u8868\u793A\u3057\u3066\u3044\u307E\u3059`,noneVerified:"\u78BA\u8A8D\u3067\u304D\u305FZap\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093\u3002",openUnverified:"\u672A\u78BA\u8A8D\u306EZap\u3092\u898B\u308B",unreachable:"\u30EA\u30EC\u30FC\u306B\u3064\u306A\u304C\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",retry:"\u3082\u3046\u4E00\u5EA6\u8A66\u3059",anonymousSender:"\u533F\u540D",nameless:"\u540D\u524D\u306A\u3057",unverified:"\u672A\u78BA\u8A8D",unverifiedHint:"\u53D7\u53D6\u4EBA\u304C\u4ECA\u4F7F\u3063\u3066\u3044\u308B\u30A6\u30A9\u30EC\u30C3\u30C8\u304B\u3089\u51FA\u305F\u3082\u306E\u3060\u3068\u78BA\u8A8D\u3067\u304D\u307E\u305B\u3093\u3002\u4EE5\u524D\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3084\u5225\u306E\u4EBA\u306B\u5C4A\u3044\u305F\u3082\u306E\u304B\u3001\u507D\u306EZap\u306E\u53EF\u80FD\u6027\u304C\u3042\u308A\u307E\u3059\u3002",openPost:"Zap\u3055\u308C\u305F\u6295\u7A3F\u3092\u958B\u304F",sendTo:"\u9001\u308A\u5148",you:"\u3042\u306A\u305F",preview:"\u3053\u3046\u8868\u793A\u3055\u308C\u307E\u3059",extensionAccount:"\u62E1\u5F35\u6A5F\u80FD\u306E\u30A2\u30AB\u30A6\u30F3\u30C8",showName:"\u540D\u524D\u3092\u8868\u793A",logIn:"\u30ED\u30B0\u30A4\u30F3\u3057\u3066\u540D\u524D\u3092\u51FA\u3059",change:"\u5909\u66F4",changeAccount:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u5909\u66F4",amount:"\u91D1\u984D\uFF08sats\uFF09",pickAmount:"\u91D1\u984D\u3092\u9078\u3076",comment:"\u30B3\u30E1\u30F3\u30C8\uFF08\u4EFB\u610F\uFF09",anonymous:"\u533F\u540D\u3067\u9001\u308B",publicNamed:"\u3042\u306A\u305F\u306E\u540D\u524D\u3001\u91D1\u984D\u3001\u30B3\u30E1\u30F3\u30C8\u306F\u8AB0\u3067\u3082\u898B\u3089\u308C\u307E\u3059\u3002",publicAnonymous:"\u540D\u524D\u306F\u51FA\u307E\u305B\u3093\u3002\u91D1\u984D\u3068\u30B3\u30E1\u30F3\u30C8\u306F\u8AB0\u3067\u3082\u898B\u3089\u308C\u307E\u3059\u3002",approveInApp:"\u7F72\u540D\u30A2\u30D7\u30EA\u3067\u8A31\u53EF\u3057\u3066\u304F\u3060\u3055\u3044",approveInNosskey:"Nosskey\u3067\u8A31\u53EF\u3057\u3066\u304F\u3060\u3055\u3044",split:t=>`\u3053\u306E\u6295\u7A3F\u306FZap\u3092${t}\u4EBA\u3067\u5206\u3051\u308B\u8A2D\u5B9A\u3067\u3059\u304C\u3001\u3053\u306EZap\u306F\u6295\u7A3F\u8005\u3060\u3051\u306B\u5C4A\u304D\u307E\u3059\u3002`,doubts:{contact:"\u30EA\u30EC\u30FC\u304C\u9023\u7D61\u5148\u3068\u3057\u3066\u516C\u958B\u3057\u3066\u3044\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002\u904B\u55B6\u8005\u306E\u53D7\u53D6\u53E3\u3068\u306F\u9650\u3089\u306A\u3044\u306E\u3067\u3001\u5148\u306B\u8AB0\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304B\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",otherAdmin:"\u3053\u306EZap\u306F\u3001\u30EA\u30EC\u30FC\u304C\u516C\u958B\u3057\u3066\u3044\u308B\u7BA1\u7406\u8005\u3068\u306F\u5225\u306E\u4EBA\u306B\u5C4A\u304D\u307E\u3059\u3002\u5148\u306B\u8AB0\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304B\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",unknownAdmin:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u30EA\u30EC\u30FC\u306E\u7BA1\u7406\u8005\u304B\u3069\u3046\u304B\u3092\u78BA\u304B\u3081\u3089\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u5148\u306B\u8AB0\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304B\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002"},checkingRecipient:"\u53D7\u53D6\u4EBA\u3092\u78BA\u8A8D\u4E2D...",confirmContact:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u306B\u9001\u308B",gettingInvoice:"\u30A4\u30F3\u30DC\u30A4\u30B9\u3092\u53D6\u5F97\u4E2D...",wholeSats:"sats\u3092\u6574\u6570\u3067\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",range:(t,e)=>`\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304C\u53D7\u3051\u53D6\u308C\u308B\u306E\u306F${t}\u301C${e} sats\u3067\u3059\u3002`,payment:"\u652F\u6255\u3044",payTo:t=>`\u5B9B\u5148: ${t}`,waiting:"\u652F\u6255\u3044\u3092\u5F85\u3063\u3066\u3044\u307E\u3059... \u652F\u6255\u3044\u6E08\u307F\u306A\u3089\u9589\u3058\u3066\u304B\u307E\u3044\u307E\u305B\u3093\u3002\u3082\u3046\u4E00\u5EA6\u6255\u3046\u5FC5\u8981\u306F\u3042\u308A\u307E\u305B\u3093\u3002",copy:"\u30A4\u30F3\u30DC\u30A4\u30B9\u3092\u30B3\u30D4\u30FC",copied:"\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F",copyFailed:"\u30B3\u30D4\u30FC\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F",browserWallet:"\u30D6\u30E9\u30A6\u30B6\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3067\u6255\u3046",browserWalletFailed:"\u30D6\u30E9\u30A6\u30B6\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3067\u306F\u652F\u6255\u308F\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002QR\u30B3\u30FC\u30C9\u3067\u3082\u652F\u6255\u3048\u307E\u3059\u3002",wallet:"\u30E9\u30A4\u30C8\u30CB\u30F3\u30B0\u30A6\u30A9\u30EC\u30C3\u30C8",defaultWallet:"\u6A19\u6E96\u306E\u30A6\u30A9\u30EC\u30C3\u30C8",otherWallet:"\u307B\u304B\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3092\u9078\u3076",openWallet:"\u30A6\u30A9\u30EC\u30C3\u30C8\u3092\u958B\u304F",sent:"\u652F\u6255\u3044\u307E\u3057\u305F\u3002Zap\u304C\u5C4A\u304F\u306E\u3092\u5F85\u3063\u3066\u3044\u307E\u3059...",arrived:"Zap\u304C\u5C4A\u304D\u307E\u3057\u305F",errors:{noPost:"Zap\u3059\u308B\u6295\u7A3F\u304C\u30EA\u30EC\u30FC\u306B\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",noRecipient:"\u3053\u306E\u30DA\u30FC\u30B8\u306B\u306FZap\u306E\u53D7\u53D6\u4EBA\u304C\u8A2D\u5B9A\u3055\u308C\u3066\u3044\u306A\u3044\u305F\u3081\u3001\u9001\u308A\u5148\u304C\u3042\u308A\u307E\u305B\u3093\u3002",relayUnreachable:"\u30EA\u30EC\u30FC\u306E\u60C5\u5831\u3092\u8AAD\u3081\u306A\u3044\u305F\u3081\u3001Zap\u306E\u9001\u308A\u5148\u304C\u5206\u304B\u308A\u307E\u305B\u3093\u3002",noRelayContact:"\u30EA\u30EC\u30FC\u304C\u7BA1\u7406\u8005\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u516C\u958B\u3057\u3066\u3044\u306A\u3044\u305F\u3081\u3001Zap\u306E\u9001\u308A\u5148\u304C\u3042\u308A\u307E\u305B\u3093\u3002",noProfile:"\u53D7\u53D6\u4EBA\u306E\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u304C\u30EA\u30EC\u30FC\u306B\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",noAddress:"\u53D7\u53D6\u4EBA\u304C\u30E9\u30A4\u30C8\u30CB\u30F3\u30B0\u30A2\u30C9\u30EC\u30B9\u3092\u8A2D\u5B9A\u3057\u3066\u3044\u306A\u3044\u305F\u3081\u3001Zap\u3092\u9001\u308C\u307E\u305B\u3093\u3002",walletUnreachable:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306B\u3064\u306A\u304C\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",zapsUnsupported:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306FZap\u306B\u5BFE\u5FDC\u3057\u3066\u3044\u307E\u305B\u3093\u3002",walletInvalid:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304B\u3089\u6B63\u3057\u3044\u5FDC\u7B54\u304C\u3042\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",walletRefused:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306B\u65AD\u3089\u308C\u307E\u3057\u305F\u3002",wrongAmount:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304B\u3089\u9055\u3046\u91D1\u984D\u306E\u30A4\u30F3\u30DC\u30A4\u30B9\u304C\u5C4A\u3044\u305F\u305F\u3081\u3001\u8868\u793A\u3057\u307E\u305B\u3093\u3002",notSigned:"\u7F72\u540D\u3055\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u8A66\u3059\u304B\u3001\u533F\u540D\u3067\u9001\u3063\u3066\u304F\u3060\u3055\u3044\u3002",badSignature:"\u6B63\u3057\u3044\u7F72\u540D\u304C\u8FD4\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002"},unknownError:"\u3046\u307E\u304F\u3044\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u8A66\u3057\u3066\u304F\u3060\u3055\u3044\u3002"},Zs={en:zs,ja:Us};function Fe(t){let e=t?[t]:navigator.languages;for(let n of e){let i=n.toLowerCase().split("-")[0];if(i==="ja"||i==="en")return i}return"en"}var K=t=>Zs[t];function bt(t,e){if(t.length<=e)return t;let n=[...t];return n.length>e?`${n.slice(0,e-1).join("")}\u2026`:t}var qt=(t,e,n)=>t.length>e?`${t.slice(0,e-n-1)}\u2026${t.slice(-n)}`:t;function ge(t,e){if(!(t instanceof R))return e.unknownError;let n=e.errors[t.code];return t.detail?`${n} (${t.detail})`:n}var R=class extends Error{code;detail;constructor(e,n){super(n?`${e}: ${n}`:e),this.code=e,this.detail=n}},$s=/^[0-9a-f]{64}$/i,Ds=/^([a-z0-9._+-]+)@([a-z0-9-]+(?:\.[a-z0-9-]+)+(?::\d+)?)$/i,qs=90,Vs=50,Bo=t=>qt(t,qs,Vs);function oi(t){let e=t.lud16?.match(Ds);if(e){let[n,i,o]=e;return{url:`https://${o}/.well-known/lnurlp/${encodeURIComponent(i.toLowerCase())}`,label:Bo(n)}}if(t.lud06)try{let{prefix:n,words:i}=ue.decode(t.lud06.toLowerCase(),2e3),o=new URL(new TextDecoder().decode(ue.fromWords(i)));if(n==="lnurl"&&o.protocol==="https:")return{url:o.href,label:Bo(o.host)}}catch{}}var Ws=t=>ue.encode("lnurl",ue.toWords(new TextEncoder().encode(t)),2e3),js=300*1e3,ni=new Map;function Mo(t){let e=ni.get(t.url);if(e&&e.expiresAt>Date.now())return e.provider;let n=Fs(t);return ni.set(t.url,{provider:n,expiresAt:Date.now()+js}),n.catch(()=>ni.delete(t.url)),n}async function Fs(t){let e=await _o(t.url),{callback:n,allowsNostr:i,nostrPubkey:o,minSendable:r,maxSendable:s,commentAllowed:a}=e;if(i!==!0||typeof o!="string"||!$s.test(o))throw new R("zapsUnsupported");if(typeof n!="string"||!Ys(n))throw new R("walletInvalid");return{label:t.label,lnurl:Ws(t.url),callback:n,nostrPubkey:o.toLowerCase(),minMsats:Number(r)||1e3,maxMsats:Number(s)||1/0,commentAllowed:Number(a)||0}}async function Io(t,e,n){let i=new URL(t.callback);i.searchParams.set("amount",String(n)),i.searchParams.set("nostr",JSON.stringify(e)),i.searchParams.set("lnurl",t.lnurl);let o=e.content;o&&o.length<=t.commentAllowed&&i.searchParams.set("comment",o);let{pr:r}=await _o(i.href);if(typeof r!="string")throw new R("walletInvalid");if(ri(r)!==n)throw new R("wrongAmount");return r}var Ks=21e6*1e8*1e3;function ri(t){let e=Gs(t);return e!==void 0&&e<=Ks?e:void 0}function Gs(t){let e=t.match(/^lnbc(\d+)([munp]?)1[02-9ac-hj-np-z]+$/i);if(!e)return;let n=BigInt(e[1]);switch(e[2].toLowerCase()){case"m":return Number(n*100000000n);case"u":return Number(n*100000n);case"n":return Number(n*100n);case"p":return n%10n===0n?Number(n/10n):void 0;default:return Number(n*100000000000n)}}function Ys(t){try{return new URL(t).protocol==="https:"}catch{return!1}}async function _o(t){let e;try{e=await(await fetch(t,{signal:AbortSignal.timeout(15e3),credentials:"omit"})).json()}catch{throw new R("walletUnreachable")}if(!e||typeof e!="object")throw new R("walletInvalid");let n=e;if(n.status==="ERROR")throw new R("walletRefused",typeof n.reason=="string"?n.reason.slice(0,200):void 0);return n}var D=(t,e)=>t.tags.find(n=>n[0]===e)?.[1];var Xs=1440*60,Vt=({signer:t,recipient:e},n)=>t===n.signer&&e===n.pubkey;function Oo(t){let{target:e,recipient:n,kind:i,msats:o,comment:r,relays:s,lnurl:a}=t,c=[["relays",...s],["amount",String(o)],["lnurl",a],["p",n]];return e.eventId&&c.push(["e",e.eventId]),e.address&&c.push(["a",e.address]),i!==void 0&&c.push(["k",String(i)]),{kind:9734,created_at:Math.floor(Date.now()/1e3),content:r,tags:c}}function Ho(t){return No({...t,tags:[...t.tags,["anon"]]},Po())}async function zo(t,e,n){let i;try{i=await(e?e.signEvent(t,n):window.nostr?.signEvent(t))}catch{}if(!i||typeof i!="object")throw new R("notSigned");let{id:o,pubkey:r,created_at:s,kind:a,tags:c,content:l,sig:h}=i,u={id:o,pubkey:r,created_at:s,kind:a,tags:c,content:l,sig:h},p=!1;try{p=a===t.kind&&l===t.content&&JSON.stringify(c)===JSON.stringify(t.tags)&&Be(u)}catch{}if(!p)throw new R("badSignature");if(e?.pubkey&&r!==e.pubkey)throw new R("notSigned");return u}function Uo(t,e){if(t.kind!==9735||t.created_at>Date.now()/1e3+Xs)return;let n=D(t,"bolt11"),i=D(t,"description");if(!n||!i)return;let o=Js(i);if(!o)return;let r=ri(n),s=D(o,"amount");if(!r||s!==void 0&&Number(s)!==r)return;let a=D(o,"e"),c=D(o,"a");if(e.type==="profile"&&D(o,"p")===e.pubkey||e.type==="event"&&a===e.eventId||e.address!==void 0&&c===e.address)return{id:t.id,createdAt:t.created_at,signer:t.pubkey,recipient:D(o,"p"),sender:o.tags.some(h=>h[0]==="anon")?void 0:o.pubkey,comment:o.content.trim(),msats:r,invoice:n.toLowerCase(),zappedEventId:a,zappedAddress:c}}function Js(t){let e=t.replace(/[\u0000-\u001f]/g,n=>`\\u${n.charCodeAt(0).toString(16).padStart(4,"0")}`);for(let n of new Set([t,e]))try{let i=JSON.parse(n),o=typeof i=="string"?JSON.parse(i):i;if(o.kind===9734&&Be(o))return o}catch{}}function Zo(t){let e=t.tags.filter(i=>i[0]==="zap"&&/^[0-9a-f]{64}$/.test(i[1]??"")),n=e.some(i=>i[3]);return e.filter(i=>!n||Number(i[3])>0).map(i=>({pubkey:i[1],relay:i[2]||void 0}))}var Qs=600,Ke=class{#e;#i;#t;#n;#r;#o=new Set;#l=new AbortController;#s=Math.floor(Date.now()/1e3);#a=1/0;#d=!1;#c;#u;constructor(e,n,i,o){this.#e=e,this.#i=n.then(r=>this.#t=r),this.#i.catch(()=>{}),this.#n=[{relays:i,hasAnswered:!1,isDone:!1}],this.#r=o}get#f(){return this.#n.flatMap(({relays:e})=>e)}addRelays(e){let n=this.#f,i=e.filter(r=>!n.includes(r));if(i.length===0||this.#l.signal.aborted)return!1;let o={relays:i,hasAnswered:!1,isDone:!1};return this.#n.push(o),this.#d&&this.#t&&this.#p(o,this.#t),this.#c&&this.listen(),!0}async loadMore(){this.#d=!0;let e=await this.#i,n=({until:i=1/0})=>i;for(;;){let i=this.#n.filter(({isDone:l})=>!l);if(i.length===0)return"end";let o=Math.max(...i.map(n));if(o<this.#a)return this.#a=o,"more";let r=i.filter(l=>n(l)===o),s=l=>Promise.all(l.map(h=>h.loading??this.#p(h,e))),a=await s(r),c=r.filter((l,h)=>!a[h]);if(c.length>0&&c.length===r.length){let l=await s(i.filter(p=>!r.includes(p))),h=c.some(({hasAnswered:p})=>p),u=this.#n.some(({hasAnswered:p})=>p);if(!l.some(Boolean)&&(h||!u))return"unreachable"}if(this.#l.signal.aborted)return"end";for(let l of c)l.isDone=!0}}#p(e,n){return e.loading=this.#m(e,n).finally(()=>e.loading=void 0),e.loading}async#m(e,{receiptFilter:n}){let{relays:i,until:o}=e,r=new Map,s=!1;if(!await this.#e.collect(i,{...n,limit:20,until:o},l=>{r.set(l.id,l.created_at),s=this.#h(l)||s},{timeoutMs:8e3,signal:this.#l.signal}))return!1;if(e.hasAnswered=!0,r.size<20)return e.isDone=!0,!0;let c=[...r.values()].sort((l,h)=>h-l)[19];return e.until=s||c!==o?c:c-1,!0}listen({reconnect:e=!1}={}){if(this.#l.signal.aborted)return;if(!this.#t){this.#i.then(()=>this.listen()).catch(()=>{});return}this.#c?.(),e&&!this.#n.some(({loading:i})=>i)&&this.#e.disconnect(this.#f);let n=this.#u?{kinds:[9735],"#p":[this.#u]}:this.#t.receiptFilter;this.#c=this.#e.subscribe(this.#f,{...n,since:this.#s-Qs},i=>this.#h(i))}expectFrom(e){e!==this.#u&&(this.#u=e,this.listen())}close(){this.#l.abort(),this.#c?.()}#h(e){if(!this.#t||this.#l.signal.aborted||this.#o.has(e.id))return!1;this.#o.add(e.id);let n=Uo(e,this.#t);if(!n)return!0;let i=`${n.signer} ${n.invoice}`;return this.#o.has(i)||this.#r(n),this.#o.add(i),!0}};async function $o(t,e,n,i){return n.length===0||!await ta(t,e,n,i)?te:n.some(o=>te.includes(o))?n:[...n,te[0]]}function ta(t,e,n,i){let o={kinds:[9735],"#p":[e],limit:1};return new Promise(r=>{let s=n.map(async a=>{await t.collect([a],o,()=>{},{timeoutMs:3e3,signal:i})&&r(!0)});Promise.all(s).then(()=>r(!1))})}var na=typeof document>"u"?void 0:document.currentScript?.src,ai=0;async function Do(){try{return await import(ia(oa(na,"")))}catch(t){throw ai++,t}}var ia=t=>ai?`${t}?${ai}`:t;function oa(t,e){let{origin:n,hostname:i}=new URL(t||"https://cdn.jsdelivr.net"),o=`anyzap@${e}/dist/login.js`;return i.endsWith(".jsdelivr.net")?`${n}/npm/${o}`:i==="unpkg.com"?`${n}/${o}`:new URL("login.js",t).href}var md=new TextDecoder("utf-8"),ra=new TextEncoder;function Ye(t){try{t.indexOf("://")===-1&&(t="wss://"+t);let e=new URL(t);return e.protocol==="http:"?e.protocol="ws:":e.protocol==="https:"&&(e.protocol="wss:"),e.pathname=e.pathname.replace(/\/+/g,"/"),e.pathname.endsWith("/")&&(e.pathname=e.pathname.slice(0,-1)),(e.port==="80"&&e.protocol==="ws:"||e.port==="443"&&e.protocol==="wss:")&&(e.port=""),e.searchParams.sort(),e.hash="",e.toString()}catch{throw new Error(`Invalid URL: ${t}`)}}function sa(t){if(t.length!==64)return!1;for(let e=0;e<64;e++){let n=t.charCodeAt(e);if(isNaN(n)||n<48||n>102||n>57&&n<97)return!1}return!0}var Ge=Symbol("verified"),aa=t=>t instanceof Object;function ca(t){if(!aa(t)||typeof t.kind!="number"||typeof t.content!="string"||typeof t.created_at!="number"||typeof t.pubkey!="string"||!sa(t.pubkey)||!Array.isArray(t.tags))return!1;for(let e=0;e<t.tags.length;e++){let n=t.tags[e];if(!Array.isArray(n))return!1;for(let i=0;i<n.length;i++)if(typeof n[i]!="string")return!1}return!0}var la=class{generateSecretKey(){return ne.utils.randomSecretKey()}getPublicKey(t){return I(ne.getPublicKey(t))}finalizeEvent(t,e){let n=t;return n.pubkey=I(ne.getPublicKey(e)),n.id=ci(n),n.sig=I(ne.sign(O(ci(n)),e)),n[Ge]=!0,n}verifyEvent(t){if(typeof t[Ge]=="boolean")return t[Ge];try{let e=ci(t);if(e!==t.id)return t[Ge]=!1,!1;let n=ne.verify(O(t.sig),O(e),O(t.pubkey));return t[Ge]=n,n}catch{return t[Ge]=!1,!1}}};function da(t){if(!ca(t))throw new Error("can't serialize event with wrong or missing properties");return JSON.stringify([0,t.pubkey,t.created_at,t.kind,t.tags,t.content])}function ci(t){let e=Ce(ra.encode(da(t)));return I(e)}var Wt=new la,bd=Wt.generateSecretKey,yd=Wt.getPublicKey,wd=Wt.finalizeEvent,ha=Wt.verifyEvent,ua=22242;function fa(t,e){if(t.ids&&t.ids.indexOf(e.id)===-1||t.kinds&&t.kinds.indexOf(e.kind)===-1||t.authors&&t.authors.indexOf(e.pubkey)===-1)return!1;for(let n in t)if(n[0]==="#"){let i=n.slice(1),o=t[`#${i}`];if(o&&!e.tags.find(([r,s])=>r===n.slice(1)&&o.indexOf(s)!==-1))return!1}return!(t.since&&e.created_at<t.since||t.until&&e.created_at>t.until)}function pa(t,e){for(let n=0;n<t.length;n++)if(fa(t[n],e))return!0;return!1}function ma(t,e){let n=e.length+3,i=t.indexOf(`"${e}":`)+n,o=t.slice(i).indexOf('"')+i+1;return t.slice(o,o+64)}function ga(t){let e=t.slice(0,22).indexOf('"EVENT"');if(e===-1)return null;let n=t.slice(e+7+1).indexOf('"');if(n===-1)return null;let i=e+7+1+n,o=t.slice(i+1,80).indexOf('"');if(o===-1)return null;let r=i+1+o;return t.slice(i+1,r)}function ba(t,e){return{kind:ua,created_at:Math.floor(Date.now()/1e3),tags:[["relay",t],["challenge",e]],content:""}}var li=class extends Error{constructor(t,e){super(`Tried to send message '${t} on a closed connection to ${e}.`),this.name="SendingOnClosedConnection"}},qo=class{url;_connected=!1;onclose=null;onnotice=t=>console.debug(`NOTICE from ${this.url}: ${t}`);onauth;baseEoseTimeout=4400;publishTimeout=4400;pingFrequency=29e3;pingTimeout=2e4;resubscribeBackoff=[1e4,1e4,1e4,2e4,2e4,3e4,6e4];openSubs=new Map;enablePing;enableReconnect;idleTimeout=0;idleSince=Date.now();ongoingOperations=0;reconnectTimeoutHandle;pingIntervalHandle;reconnectAttempts=0;skipReconnection=!1;idleTimeoutHandle;connectionPromise;openCountRequests=new Map;openEventPublishes=new Map;ws;challenge;authPromise;serial=0;verifyEvent;_WebSocket;constructor(t,e){this.url=Ye(t),this.verifyEvent=e.verifyEvent,this._WebSocket=e.websocketImplementation||WebSocket,this.enablePing=e.enablePing,this.enableReconnect=e.enableReconnect||!1,e.idleTimeout&&(this.idleTimeout=e.idleTimeout)}static async connect(t,e){let n=new qo(t,e);return await n.connect(e),n}closeAllSubscriptions(t){for(let[e,n]of this.openSubs)n.close(t);this.openSubs.clear();for(let[e,n]of this.openEventPublishes)n.reject(new Error(t));this.openEventPublishes.clear();for(let[e,n]of this.openCountRequests)n.reject(new Error(t));this.openCountRequests.clear()}get connected(){return this._connected}clearIdleTimeout(){this.idleTimeoutHandle&&(clearTimeout(this.idleTimeoutHandle),this.idleTimeoutHandle=void 0)}scheduleIdleClose(){this.clearIdleTimeout(),this.idleTimeout>0&&(this.idleTimeoutHandle=setTimeout(()=>{this.ongoingOperations===0&&this.idleSince&&this.close()},this.idleTimeout))}async reconnect(){let t=this.resubscribeBackoff[Math.min(this.reconnectAttempts,this.resubscribeBackoff.length-1)];this.reconnectAttempts++,this.reconnectTimeoutHandle=setTimeout(async()=>{try{await this.connect()}catch{}},t)}handleHardClose(t){this.ws&&(this.ws.onopen=null,this.ws.onerror=null,this.ws.onclose=null),this.pingIntervalHandle&&(clearInterval(this.pingIntervalHandle),this.pingIntervalHandle=void 0),this._connected=!1,this.connectionPromise=void 0,this.idleSince=void 0,this.clearIdleTimeout(),this.enableReconnect&&!this.skipReconnection?this.reconnect():(this.onclose?.(),this.closeAllSubscriptions(t))}async connect(t){let e;return this.connectionPromise?this.connectionPromise:(this.challenge=void 0,this.authPromise=void 0,this.skipReconnection=!1,this.connectionPromise=new Promise((n,i)=>{t?.timeout&&(e=setTimeout(()=>{i("connection timed out"),this.connectionPromise=void 0,this.reconnectAttempts===0&&(this.skipReconnection=!0),this.ws?.close?.(),this.handleHardClose("relay connection timed out")},t.timeout)),t?.abort&&(t.abort.onabort=i);try{this.ws=new this._WebSocket(this.url)}catch(o){clearTimeout(e),i(o);return}this.ws.onopen=()=>{this.reconnectTimeoutHandle&&(clearTimeout(this.reconnectTimeoutHandle),this.reconnectTimeoutHandle=void 0),clearTimeout(e),this._connected=!0;let o=this.reconnectAttempts>0;this.reconnectAttempts=0;for(let r of this.openSubs.values()){r.eosed=!1;let s=o?r.lastEmitted:void 0,a;if(s!==void 0){a=r.filters.map(l=>l.since),r.filters=r.filters.map(l=>({...l}));let c=Math.min(Math.floor(Date.now()/1e3),s);for(let l of r.filters)l.since=c}if(r.fire(),a)for(let c=0;c<r.filters.length;c++){let l=a[c];l===void 0?delete r.filters[c].since:r.filters[c].since=l}}this.enablePing&&(this.pingIntervalHandle=setInterval(()=>this.pingpong(),this.pingFrequency)),n()},this.ws.onerror=()=>{clearTimeout(e),i("connection failed"),this.connectionPromise=void 0,this.reconnectAttempts===0&&(this.skipReconnection=!0),this.ws?.close?.(),this.handleHardClose("relay connection failed")},this.ws.onclose=o=>{clearTimeout(e),i(o.message||"websocket closed"),this.handleHardClose("relay connection closed")},this.ws.onmessage=this._onmessage.bind(this)}),this.connectionPromise)}waitForPingPong(){return new Promise(t=>{this.ws.once("pong",()=>t(!0)),this.ws.ping()})}waitForDummyReq(){return new Promise((t,e)=>{if(!this.connectionPromise)return e(new Error(`no connection to ${this.url}, can't ping`));try{let n=this.subscribe([{ids:["aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"],limit:1}],{label:"<forced-ping>",oneose:()=>{t(!0),n.close()},onclose(){t(!0)},eoseTimeout:this.pingTimeout+1e3})}catch(n){e(n)}})}async pingpong(){this.ws?.readyState===1&&(await Promise.any([this.ws&&this.ws.ping&&this.ws.once?this.waitForPingPong():this.waitForDummyReq(),new Promise(e=>setTimeout(()=>e(!1),this.pingTimeout))])||this.ws?.readyState===this._WebSocket.OPEN&&this.ws?.close())}async send(t){if(!this.connectionPromise)throw new li(t,this.url);this.connectionPromise.then(()=>{this.ws?.send(t)})}async auth(t){let e=this.challenge;if(!e)throw new Error("can't perform auth, no challenge was received");if(this.authPromise)return this.authPromise;let n=new Promise(async(i,o)=>{try{let r=await t(ba(this.url,e)),s=setTimeout(()=>{let a=this.openEventPublishes.get(r.id);a&&(a.reject(new Error("auth timed out")),this.openEventPublishes.delete(r.id))},this.publishTimeout);this.openEventPublishes.set(r.id,{resolve:i,reject:o,timeout:s});try{await this.send('["AUTH",'+JSON.stringify(r)+"]")}catch(a){throw clearTimeout(s),this.openEventPublishes.delete(r.id),a}}catch(r){o(r)}});return n.catch(()=>{this.authPromise===n&&(this.authPromise=void 0)}),this.authPromise=n,n}async publish(t){this.idleSince=void 0,this.clearIdleTimeout(),this.ongoingOperations++;let e=new Promise((n,i)=>{let o=setTimeout(()=>{let r=this.openEventPublishes.get(t.id);r&&(r.reject(new Error("publish timed out")),this.openEventPublishes.delete(t.id))},this.publishTimeout);this.openEventPublishes.set(t.id,{resolve:n,reject:i,timeout:o})});try{await this.send('["EVENT",'+JSON.stringify(t)+"]")}catch(n){let i=this.openEventPublishes.get(t.id);i&&(i.reject(n),this.openEventPublishes.delete(t.id))}return this.ongoingOperations--,this.ongoingOperations===0&&(this.idleSince=Date.now(),this.scheduleIdleClose()),e}async count(t,e){return(await this.countWithHLL(t,e)).count}async countWithHLL(t,e){this.serial++;let n=e?.id||"count:"+this.serial,i=new Promise((o,r)=>{this.openCountRequests.set(n,{resolve:o,reject:r})});try{await this.send('["COUNT","'+n+'",'+JSON.stringify(t).substring(1))}catch(o){let r=this.openCountRequests.get(n);r&&(r.reject(o),this.openCountRequests.delete(n))}return i}subscribe(t,e){e.label!=="<forced-ping>"&&(this.idleSince=void 0,this.clearIdleTimeout(),this.ongoingOperations++);let n=this.prepareSubscription(t,e);return n.fire(),e.abort&&(e.abort.onabort=()=>n.close(String(e.abort.reason||"<aborted>"))),n}prepareSubscription(t,e){this.serial++;let n=e.id||(e.label?e.label+":":"sub:")+this.serial,i=new ya(this,n,t,e);return this.openSubs.set(n,i),i}close(){this.skipReconnection=!0,this.reconnectTimeoutHandle&&(clearTimeout(this.reconnectTimeoutHandle),this.reconnectTimeoutHandle=void 0),this.pingIntervalHandle&&(clearInterval(this.pingIntervalHandle),this.pingIntervalHandle=void 0),this.closeAllSubscriptions("relay connection closed by us"),this._connected=!1,this.connectionPromise=void 0,this.idleSince=void 0,this.clearIdleTimeout(),this.onclose?.(),this.ws&&(this.ws.onopen=null,this.ws.onerror=null,this.ws.onclose=null,this.ws.readyState!==this._WebSocket.CLOSING&&this.ws.readyState!==this._WebSocket.CLOSED&&this.ws.close())}_onmessage(t){let e=t.data;if(!e)return;let n=ga(e);if(n){let i=this.openSubs.get(n);if(!i)return;let o=ma(e,"id"),r=i.alreadyHaveEvent?.(o);if(i.receivedEvent?.(this,o),r)return}try{let i=JSON.parse(e);switch(i[0]){case"EVENT":{let o=this.openSubs.get(i[1]),r=i[2];pa(o.filters,r)&&this.verifyEvent(r,this.url)?((!o.lastEmitted||o.lastEmitted<r.created_at)&&(o.lastEmitted=r.created_at),o.onevent(r)):o.oninvalidevent?.(r);return}case"COUNT":{let o=i[1],r=i[2],s=this.openCountRequests.get(o);s&&(s.resolve(r),this.openCountRequests.delete(o));return}case"EOSE":{let o=this.openSubs.get(i[1]);if(!o)return;o.receivedEose();return}case"OK":{let o=i[1],r=i[2],s=i[3],a=this.openEventPublishes.get(o);a&&(clearTimeout(a.timeout),r?a.resolve(s):a.reject(new Error(s)),this.openEventPublishes.delete(o));return}case"CLOSED":{let o=i[1],r=this.openSubs.get(o);if(!r){let s=this.openCountRequests.get(o);s&&(s.reject(new Error(i[2])),this.openCountRequests.delete(o));return}r.closed=!0,r.close(i[2]);return}case"NOTICE":{this.onnotice(i[1]);return}case"AUTH":{this.challenge=i[1],this.onauth&&this.auth(this.onauth).catch(o=>{o instanceof li||console.warn("automatic auth failed:",o)});return}default:{this.openSubs.get(i[1])?.oncustom?.(i);return}}}catch(i){try{let[o,r,s]=JSON.parse(e);console.warn(`[nostr] relay ${this.url} error processing message:`,i,s)}catch{console.warn(`[nostr] relay ${this.url} error processing message:`,i)}return}}},ya=class{relay;id;lastEmitted;closed=!1;eosed=!1;filters;alreadyHaveEvent;receivedEvent;onevent;oninvalidevent;oneose;onclose;oncustom;eoseTimeout;eoseTimeoutHandle;constructor(t,e,n,i){if(n.length===0)throw new Error("subscription can't be created with zero filters");this.relay=t,this.filters=n,this.id=e,this.alreadyHaveEvent=i.alreadyHaveEvent,this.receivedEvent=i.receivedEvent,this.eoseTimeout=i.eoseTimeout||t.baseEoseTimeout,this.oneose=i.oneose,this.onclose=i.onclose,this.oninvalidevent=i.oninvalidevent,this.onevent=i.onevent||(o=>{console.warn(`onevent() callback not defined for subscription '${this.id}' in relay ${this.relay.url}. event received:`,o)})}fire(){this.relay.send('["REQ","'+this.id+'",'+JSON.stringify(this.filters).substring(1)).catch(()=>{clearTimeout(this.eoseTimeoutHandle),this.close("relay connection closed")}),this.eoseTimeoutHandle=setTimeout(this.receivedEose.bind(this),this.eoseTimeout)}receivedEose(){this.eosed||(clearTimeout(this.eoseTimeoutHandle),this.eosed=!0,this.oneose?.())}close(t="closed by caller"){!this.closed&&this.relay.connected&&(this.relay.send('["CLOSE",'+JSON.stringify(this.id)+"]").catch(e=>{e instanceof li||console.warn("sending CLOSE failed:",e)}),this.closed=!0),this.relay.openSubs.delete(this.id),this.id.startsWith("<forced-ping>")||(this.relay.ongoingOperations--,this.relay.ongoingOperations===0&&(this.relay.idleSince=Date.now(),this.relay.scheduleIdleClose())),this.onclose?.(t)}},be=256,wa=be*2,xd=new TextEncoder;function xa(t,e){switch(e){case"reactions":return{"#e":[t],kinds:[7]};case"reposts":return{"#e":[t],kinds:[6]};case"quotes":return{"#q":[t],kinds:[1,1111]};case"replies":return{"#e":[t],kinds:[1]};case"comments":return{"#E":[t],kinds:[1111]};case"followers":return{"#p":[t],kinds:[3]}}}function va(){return new Uint8Array(be)}function Ea(t){if(t.length!==wa||!/^[0-9a-f]+$/.test(t))return;let e=new Uint8Array(be);for(let n=0;n<be;n++)e[n]=parseInt(t.slice(n*2,n*2+2),16);return e}function ka(t){if(t.length!==be)throw new Error(`invalid number of registers ${t.length}`);let e="";for(let n=0;n<be;n++)e+=t[n].toString(16).padStart(2,"0");return e}function Sa(t,e){if(t.length===0&&(t=va()),t.length!==be)throw new Error(`invalid number of registers ${t.length}`);if(e.length!==be)throw new Error(`invalid number of registers ${e.length}`);for(let n=0;n<be;n++)e[n]>t[n]&&(t[n]=e[n]);return t}var Aa=class{relays=new Map;seenOn=new Map;trackRelays=!1;verifyEvent;enablePing;enableReconnect;idleTimeout=2e4;automaticallyAuth;onRelayConnectionFailure;onRelayConnectionSuccess;allowConnectingToRelay;maxWaitForConnection;_WebSocket;constructor(t){this.verifyEvent=t.verifyEvent,this._WebSocket=t.websocketImplementation,this.enablePing=t.enablePing,this.enableReconnect=t.enableReconnect||!1,t.idleTimeout&&(this.idleTimeout=t.idleTimeout),this.automaticallyAuth=t.automaticallyAuth,this.onRelayConnectionFailure=t.onRelayConnectionFailure,this.onRelayConnectionSuccess=t.onRelayConnectionSuccess,this.allowConnectingToRelay=t.allowConnectingToRelay,this.maxWaitForConnection=t.maxWaitForConnection||3e3}async ensureRelay(t,e){t=Ye(t);let n=this.relays.get(t);if(n||(n=new qo(t,{verifyEvent:this.verifyEvent,websocketImplementation:this._WebSocket,enablePing:this.enablePing,enableReconnect:this.enableReconnect,idleTimeout:this.idleTimeout}),n.onclose=()=>{this.relays.delete(t)},this.relays.set(t,n)),this.automaticallyAuth){let i=this.automaticallyAuth(t);i&&(n.onauth=i)}try{await n.connect({timeout:e?.connectionTimeout,abort:e?.abort})}catch(i){throw this.relays.delete(t),i}return n}close(t){t.map(Ye).forEach(e=>{this.relays.get(e)?.close(),this.relays.delete(e)})}subscribe(t,e,n){let i=[],o=[];for(let r=0;r<t.length;r++){let s=Ye(t[r]);i.find(a=>a.url===s)||o.indexOf(s)===-1&&(o.push(s),i.push({url:s,filter:e}))}return this.subscribeMap(i,n)}subscribeMany(t,e,n){return this.subscribe(t,e,n)}subscribeMap(t,e){let n=new Map;for(let f of t){let{url:m,filter:g}=f;n.has(m)||n.set(m,[]),n.get(m).push(g)}let i=Array.from(n.entries()).map(([f,m])=>({url:f,filters:m}));this.trackRelays&&(e.receivedEvent=(f,m)=>{let g=this.seenOn.get(m);g||(g=new Set,this.seenOn.set(m,g)),g.add(f)});let o=new Set,r=[],s=[],a=f=>{s[f]||(s[f]=!0,s.filter(m=>m).length===i.length&&(e.oneose?.(),a=()=>{}))},c=[],l=(f,m,g)=>{c[f]||(a(f),c[f]={url:m,reason:g},c.filter(w=>w).length===i.length&&(e.onclose?.(c),l=()=>{}))},h=f=>e.alreadyHaveEvent?.(f)?!0:o.has(f),u=function(f){o.add(f.id),e.onevent?.call(this,f)},p=Promise.all(i.map(async({url:f,filters:m},g)=>{if(this.allowConnectingToRelay?.(f,["read",m])===!1){l(g,f,"connection skipped by allowConnectingToRelay");return}let w;try{w=await this.ensureRelay(f,{connectionTimeout:this.maxWaitForConnection<(e.maxWait||0)?Math.max(e.maxWait*.8,e.maxWait-1e3):this.maxWaitForConnection,abort:e.abort})}catch(C){this.onRelayConnectionFailure?.(f),l(g,f,C?.message||String(C));return}this.onRelayConnectionSuccess?.(f);let _=w.subscribe(m,{...e,oneose:()=>a(g),onclose:C=>{C.startsWith("auth-required: ")&&e.onauth?w.auth(e.onauth).then(()=>{w.subscribe(m,{...e,oneose:()=>a(g),onclose:Z=>{l(g,f,Z)},onevent:e.onevent&&u,alreadyHaveEvent:h,eoseTimeout:e.maxWait,abort:e.abort})}).catch(Z=>{l(g,f,`auth was required and attempted, but failed with: ${Z}`)}):l(g,f,C)},onevent:e.onevent&&u,alreadyHaveEvent:h,eoseTimeout:e.maxWait,abort:e.abort});r.push(_)}));return{async close(f){await p,r.forEach(m=>{m.close(f)})}}}subscribeEose(t,e,n){let i;return i=this.subscribe(t,e,{...n,oneose(){let o="closed automatically on eose";i?i.close(o):n.onclose?.(t.map(r=>({url:r,reason:o})))}}),i}subscribeManyEose(t,e,n){return this.subscribeEose(t,e,n)}async querySync(t,e,n){return new Promise(async i=>{let o=[];this.subscribeEose(t,e,{...n,onevent(r){o.push(r)},onclose(r){i(o)}})})}async get(t,e,n){e.limit=1;let i=await this.querySync(t,e,n);return i.sort((o,r)=>r.created_at-o.created_at),i[0]||null}async countMany(t,e,n,i){let o=xa(e,n),r=[];for(let l=0;l<t.length;l++){let h=Ye(t[l]);r.indexOf(h)===-1&&r.push(h)}let s=await Promise.all(r.map(async l=>{if(this.allowConnectingToRelay?.(l,["read",[o]])===!1)return null;let h;try{h=await this.ensureRelay(l,{connectionTimeout:this.maxWaitForConnection<(i?.maxWait||0)?Math.max(i.maxWait*.8,i.maxWait-1e3):this.maxWaitForConnection,abort:i?.abort})}catch{return this.onRelayConnectionFailure?.(l),null}return this.onRelayConnectionSuccess?.(l),h.countWithHLL([o],{id:i?.id}).catch(()=>null)})),a=0,c;for(let l of s){if(!l||(l.count>a&&(a=l.count),!l.hll||l.hll.length!==512))continue;let h=Ea(l.hll);h&&(c=Sa(c||new Uint8Array(0),h))}return c?{count:a,hll:ka(c)}:{count:a}}publish(t,e,n){return t.map(Ye).map(async(i,o,r)=>{if(r.indexOf(i)!==o)return Promise.reject("duplicate url");if(this.allowConnectingToRelay?.(i,["write",e])===!1)return Promise.reject("connection skipped by allowConnectingToRelay");let s;try{s=await this.ensureRelay(i,{connectionTimeout:this.maxWaitForConnection<(n?.maxWait||0)?Math.max(n.maxWait*.8,n.maxWait-1e3):this.maxWaitForConnection,abort:n?.abort})}catch(a){return this.onRelayConnectionFailure?.(i),Promise.reject("connection failure: "+String(a))}return s.publish(e).catch(async a=>{if(a instanceof Error&&a.message.startsWith("auth-required: ")&&n?.onauth)return await s.auth(n.onauth),s.publish(e);throw a}).then(a=>{if(this.trackRelays){let c=this.seenOn.get(e.id);c||(c=new Set,this.seenOn.set(e.id,c)),c.add(s)}return a})})}listConnectionStatus(){let t=new Map;return this.relays.forEach((e,n)=>t.set(n,e.connected)),t}destroy(){this.relays.forEach(t=>t.close()),this.relays=new Map}pruneIdleRelays(t=1e4){let e=[];for(let[n,i]of this.relays)i.idleSince&&Date.now()-i.idleSince>=t&&(this.relays.delete(n),e.push(n),i.close());return e}},Vo;try{Vo=WebSocket}catch{}var Wo=class extends Aa{constructor(t){super({verifyEvent:ha,websocketImplementation:Vo,maxWaitForConnection:3e3,...t})}};function jo(){let t=new Wo;return{collect(e,n,i,{timeoutMs:o,signal:r}){return e.length===0||r?.aborted?Promise.resolve(!1):new Promise(s=>{let a=new Set,c=[],l=0,h=!1,u=!1,p=g=>{if(!u){u=!0,clearTimeout(m),r?.removeEventListener("abort",f);for(let w of c)w.close();s(g)}},f=()=>p(!0),m=setTimeout(()=>p(h),o);r?.addEventListener("abort",f);for(let g of e){let w=!1;l++;let _=t.subscribe([g],n,{maxWait:o,alreadyHaveEvent:C=>a.has(C),onevent:C=>{u||(a.add(C.id),h=!0,i(C))},oneose:()=>queueMicrotask(()=>{h||=!w,--l===0&&p(h)}),onclose:()=>w=!0});c.push(_)}})},subscribe(e,n,i){let o=!1,r=t.subscribe(e,n,{onevent:s=>{o||i(s)}});return()=>{o=!0,r.close()}},disconnect(e){t.close(e)}}}var Ta=/^(localhost|.*\.(local|localhost|onion)|127\..*|10\..*|192\.168\..*|169\.254\..*|172\.(1[6-9]|2\d|3[01])\..*|\[.*\])$/;function U(t,{publicOnly:e=!1}={}){let n=new Set;for(let i of t){let o;try{o=new URL(i.trim())}catch{continue}o.protocol!=="wss:"&&(e||o.protocol!=="ws:")||e&&Ta.test(o.hostname)||(o.hash="",n.add(o.pathname==="/"&&!o.search?o.origin:o.href))}return[...n]}var Ra=50,La=200,Ca=300*1e3,Pa=200,Na=5,Ba=12,Ma=4;function Me(t,e){return e?t.created_at!==e.created_at?t.created_at>e.created_at:t.id<e.id:!0}function Ia(t){let e={};try{let o=JSON.parse(t.content);o&&typeof o=="object"&&(e=o)}catch{}let n=o=>{let r=e[o];return typeof r=="string"&&r.trim()?r.trim():void 0},i=n("display_name")??n("name");return{name:i&&bt(i.replace(/\s+/g," "),Pa),picture:n("picture"),nip05:n("nip05"),lud16:n("lud16"),lud06:n("lud06")}}var Ie=t=>Fo(t,"read").slice(0,Na),Kt=t=>Fo(t,"write").slice(0,Ma),Fo=(t,e)=>U(t.tags.filter(([n,i,o])=>n==="r"&&i&&o!==e).map(([,n])=>n),{publicOnly:!0});async function Ko(t,e,n,i){let o;return await t.collect(U(n),{kinds:[10002],authors:[e]},r=>{Me(r,o)&&(o=r)},i),o}var jt=class{#e=new Map;add(e,n){let i=this.#e.get(e)??new Set;return this.#e.set(e,i.add(n)),()=>{i.delete(n),i.size===0&&this.#e.get(e)===i&&this.#e.delete(e)}}call(e,n){for(let i of[...this.#e.get(e)??[]])i(n)}},Ft=class{#e;#i=new Map;#t=new Map;#n=new jt;#r=new jt;#o=new Map;#l=new Map;#s;constructor(e){this.#e=e}get(e){return this.#i.get(e)?.profile}watch(e,n){let i=this.#n.add(e,n),o=this.get(e);return o&&n(o),i}watchRelayList(e,n){let i=this.#r.add(e,n),o=this.#t.get(e);return o&&n(o),i}load(e,n=[],{force:i=!1}={}){let o=this.#o.get(e);if(o)return o;if(!i&&Date.now()-(this.#l.get(e)??-1/0)<Ca)return Promise.resolve();let r=this.#s??=this.#a();r.pubkeys.add(e);for(let a of n)r.relays.add(a);let s=r.settled.finally(()=>{this.#o.delete(e),this.#l.set(e,Date.now())});return this.#o.set(e,s),s}#a(){let e={pubkeys:new Set,relays:new Set,settled:Promise.resolve()};return e.settled=new Promise(n=>setTimeout(n,Ra)).then(()=>(this.#s=void 0,this.#d([...e.pubkeys],U([...Nt,...e.relays])))),e}async#d(e,n){let i=new Set,o=new Set,r=[],s,a=()=>{s=void 0;let c=new Map;for(let h of e){let u=this.#t.get(h);for(let p of u?Ie(u):[])n.includes(p)||i.has(`${p} ${h}`)||c.set(p,[...c.get(p)??[],h])}let l=[...c].sort((h,u)=>u[1].length-h[1].length);for(let[h,u]of l)if(!(!o.has(h)&&o.size>=Ba)){o.add(h);for(let p of u)i.add(`${h} ${p}`);r.push(this.#e.collect([h],{kinds:[0,10002],authors:u},p=>this.#c(p),{timeoutMs:8e3}))}};await this.#e.collect(n,{kinds:[0,10002],authors:e},c=>{this.#c(c),c.kind===10002&&(s??=setTimeout(a,La))},{timeoutMs:8e3}),clearTimeout(s),a(),await Promise.all(r)}offer(e){if(!e||typeof e!="object"||e.kind!==0&&e.kind!==10002)return!1;let{id:n,pubkey:i,created_at:o,kind:r,tags:s,content:a,sig:c}=e,l={id:n,pubkey:i,created_at:o,kind:r,tags:s,content:a,sig:c};try{if(!Be(l))return!1}catch{return!1}return this.#c(l),!0}#c(e){if(e.kind===10002){if(!Me(e,this.#t.get(e.pubkey)))return;this.#t.set(e.pubkey,e),this.#r.call(e.pubkey,e);return}if(e.kind!==0||!Me(e,this.#i.get(e.pubkey)?.event))return;let n=Ia(e);this.#i.set(e.pubkey,{event:e,profile:n}),this.#n.call(e.pubkey,n)}};var di;function j(){if(!di){let t=jo();di={client:t,profiles:new Ft(t)}}return di}var yt="anyzap-login",Go=["nip07","nosskey","nip46"],hi=class{look={language:"en",theme:"light"};#e;#i;#t=()=>{};constructor(){let e=Oa();e&&Pn(this.#o(e.pubkey,e.method))}async open(e){let n=ee()!==void 0,i=await this.#n();if(e?.aborted||!n&&ee())return;let o=()=>i.close();e?.addEventListener("abort",o),await i.openAccount(),e?.removeEventListener("abort",o)}#n(){let{language:e,theme:n}=this.look;if(this.#e&&this.#i?.language===e&&this.#i.theme===n)return this.#e;let i=this.#r({language:e,theme:n},this.#e);return this.#i={language:e,theme:n},this.#e=i,i.catch(()=>{this.#e===i&&(this.#e=void 0)}),i}async#r({language:e,theme:n},i){let{createKeytten:o}=await Do(),r=await i?.catch(()=>{});this.#t(),r?.destroy();let s=o({appName:"anyzap",methods:Go,permissions:["sign_event:9734"],storagePrefix:"anyzap:",locale:e,theme:n,colors:{background:"#fff",accent:"#0f0f0f",dark:{background:"#1a1b1e",accent:"#f1f1f2"}},getProfile:async l=>{let{profiles:h}=j();await h.load(l);let{name:u,picture:p}=h.get(l)??{};return{name:u,picture:He(p)}}}),{status:a}=await s.restore(),c=a==="failed";return this.#t=s.session.subscribe(({isAuthenticated:l,method:h,pubkey:u})=>{let p=ee()!==void 0,f=l&&Yo(h)?{pubkey:u,method:h}:void 0;Pn(f&&this.#o(f.pubkey,f.method)),(f||p)&&!c&&Ha(f),c=!1}),s}#o(e,n){return{pubkey:e,waiting:()=>{let{approveInApp:i,approveInNosskey:o}=K(this.look.language);return n==="nip46"?i:n==="nosskey"?o:void 0},signEvent:async(i,o)=>{let r=await this.#n();if(r.session.value.pubkey!==e)throw new Error("no longer logged in");return(await r.core.createAuthService(o).getEventSigner()).signEvent(i)}}}},_a,Gt=()=>_a??=new hi,Yo=t=>Go.includes(t);function Oa(){try{let{pubkey:t,method:e}=JSON.parse(sessionStorage.getItem(yt)??localStorage.getItem(yt)??"{}");return/^[0-9a-f]{64}$/.test(t)&&Yo(e)?{pubkey:t,method:e}:void 0}catch{return}}function Ha(t){let e=JSON.stringify(t??{});try{sessionStorage.setItem(yt,e),t?localStorage.setItem(yt,e):localStorage.removeItem(yt)}catch{}}var za=39735;function Xe(t,e){let n=t.trim().replace(/^nostr:/i,"");if(/^https?:/i.test(n)){if(!e)throw new R("noRecipient");return Xo("page",Da(n),e)}if(/^wss?:/i.test(n)){if(!e)throw new Error("The recipient of a relay has to be looked up first");return Xo("relay",pi(n),e)}let i=Xi(n),o={label:ye(n),link:`https://njump.me/${n}`},r=[9735];switch(i.type){case"npub":case"nprofile":{let s=i.type==="npub"?i.data:i.data.pubkey,a=i.type==="npub"?[]:i.data.relays??[],c={...o,type:"profile",pubkey:s,relayHints:a};if(!e||e===s)return{...c,receiptFilter:{kinds:r,"#p":[s]}};let l=`0:${s}:`;return{...c,address:l,receiptFilter:{kinds:r,"#a":[l]}}}case"note":return{...o,type:"event",eventId:i.data,relayHints:[],receiptFilter:{kinds:r,"#e":[i.data]}};case"nevent":{let{id:s,author:a,kind:c,relays:l=[]}=i.data;return{...o,type:"event",eventId:s,pubkey:a,kind:c,relayHints:l,receiptFilter:{kinds:r,"#e":[s]}}}case"naddr":{let{kind:s,pubkey:a,identifier:c,relays:l=[]}=i.data,h=`${s}:${a}:${c}`;return{...o,type:"address",pubkey:a,address:h,kind:s,relayHints:l,receiptFilter:{kinds:r,"#a":[h]}}}default:throw new Error(`Unsupported identifier: ${i.type}`)}}function Xo(t,e,n){let i=`${za}:${n}:${e}`;return{...ui(e),type:t,pubkey:n,address:i,url:e,relayHints:[],receiptFilter:{kinds:[9735],"#a":[i]}}}var Ua=36,Za=24,ui=t=>{let e=t.replace(/^\w+:\/\//,""),[n]=e.split(/[/?#]/,1);return{label:qt(n,Ua,Za)+$a(e.slice(n.length)),link:`https://${e}`}};function $a(t){try{let e=decodeURI(t);return/[\p{C}\p{Z}]/u.test(e)?t:e}catch{return t}}function fe(t){return/^wss?:/i.test(t.trim())?{type:"relay",...ui(pi(t.trim()))}:Xe(t,"0".repeat(64))}async function Je(t,e){return e||!/^wss?:/i.test(t.trim())?Xe(t,e):{...Xe(t,await fi(pi(t.trim()))),isContact:!0}}async function fi(t,e=15e3){let n;try{n=await(await fetch(t.replace(/^wss:/,"https:"),{headers:{accept:"application/nostr+json"},signal:AbortSignal.timeout(e),credentials:"omit"})).json()}catch{throw new R("relayUnreachable")}let i=n?.pubkey;if(typeof i!="string"||!/^[0-9a-f]{64}$/i.test(i))throw new R("noRelayContact");return i.toLowerCase()}function ie(t){let e=Xe(t);if(e.type!=="profile"||!e.pubkey)throw new Error("Not an npub");return e.pubkey}function Jo(t){let e=t.match(/^39735:[0-9a-f]{64}:((?:https|wss):\/\/.+)$/)?.[1];if(e)try{return ui(new URL(e).href.replace(/\/$/,""))}catch{return}}function pi(t){let e=new URL(t);if(e.protocol!=="wss:"&&e.protocol!=="ws:")throw new Error("Not a relay");return`wss://${e.host}${e.pathname.replace(/\/+/g,"/").replace(/\/$/,"")}`}function Da(t){let e=new URL(t);if(e.protocol!=="https:"&&e.protocol!=="http:")throw new Error("Not a web page");if(/^((m|www|mobile)\.)?(x|twitter)\.com$/.test(e.hostname)){let[,a,c]=e.pathname.match(/^\/([^/]+)\/status\/(\d+)\/?$/)??[];if(a)return`https://x.com/${a.toLowerCase()}/status/${c}`}let n=qa(e);if(n&&/^[\w-]{11}$/.test(n))return`https://www.youtube.com/watch?v=${n}`;let i=e.hostname.replace(/^(?:(?:m|mobile)\.)+/,"")+(e.port&&`:${e.port}`),o=e.pathname.replace(/\/+/g,"/").replace(/\/$/,""),r=new URLSearchParams(e.search);for(let a of[...r.keys()])/^(utm_.*|fbclid|gclid|mc_cid)$/i.test(a)&&r.delete(a);r.sort();let s=r.toString();return`https://${i}${o}${s&&`?${s}`}`}function qa({hostname:t,pathname:e,searchParams:n}){if(t==="youtu.be")return e.split("/")[1];if(/^((www|m)\.)?youtube\.com$/.test(t))return e==="/watch"?n.get("v"):e.startsWith("/shorts/")?e.split("/")[2]:void 0}var ye=t=>t.length>20?`${t.slice(0,12)}...${t.slice(-4)}`:t;var ke=class{target;event;#e;#i;#t;#n;#r;#o;#l;#s;#a;#d;#c=!1;constructor(e){this.#e=e,this.#i=e.client,this.#t=e.listener,this.#n=e.signal,this.#n.addEventListener("abort",()=>this.#r?.()),this.#d=this.#u(e.force)}async settled(){let e=await this.#d;if(!this.#a)throw new R(this.#s?"walletUnreachable":"noAddress");return{target:this.target,pubkey:e,provider:await this.#a}}retry(){return this.#c?(this.#d=this.#u(!0),!0):!this.#l||!this.#s||this.#a?!1:(this.#m(this.#l,this.#o),!0)}#u(e){this.#c=!1;let n=this.#f(e);return n.catch(i=>{this.#c=!0,this.#g(i)}),n}async#f(e){let{profiles:n,pubkey:i,relays:o}=this.#e,r=this.target=await this.#e.target,s=U(r.relayHints,{publicOnly:!0}).slice(0,3),a=U([...o,...s]),c=o.length>0?a:U([...te,...s]);r.isContact&&!this.#n.aborted&&this.#t.onDoubt?.("contact");let l=Wa(this.#e.event,r);l&&(this.event=l);let h=l?Promise.resolve(l):this.#h(r,c,a);i&&r.type==="relay"&&this.#t.onDoubt&&this.#p(r.url,i);let u=i;if(!u){let f=await h,m=f?Zo(f):[],[g]=m;g&&m.length===1?(u=g.pubkey,g.relay&&(a=[...a,...U([g.relay],{publicOnly:!0})])):(u=f?.pubkey??(r.type==="event"?void 0:r.pubkey),m.length>1&&!this.#n.aborted&&this.#t.onSplit?.(m.length))}if(!u)throw new R("noPost");if(this.#n.aborted)return u;this.#t.onPubkey?.(u),this.#r?.();let p=[n.watch(u,f=>{this.#o=u,this.#l=f,this.#t.onProfile?.(f,u),this.#m(f,u)}),n.watchRelayList(u,f=>this.#t.onRelayList?.(f,u))];if(this.#r=()=>p.forEach(f=>f()),await Promise.all([h,n.load(u,a,{force:e})]),!this.#l)throw new R("noProfile");if(!oi(this.#l))throw new R("noAddress");return u}async#p(e,n){let i=await fi(e,5e3).catch(()=>{});this.#n.aborted||this.#t.onDoubt?.(i===n?void 0:i?"otherAdmin":"unknownAdmin")}#m(e,n){let i=oi(e);if(i&&i.url===this.#s&&this.#a||(this.#s=i?.url,this.#a=void 0,this.#t.onProvider(void 0,n),!i))return;let o=Mo(i);this.#a=o,o.then(r=>{this.#a===o&&!this.#n.aborted&&this.#t.onProvider(r,n)},r=>{this.#a===o&&(this.#a=void 0,this.#g(r))})}async#h(e,n,i){let{type:o,eventId:r,address:s,kind:a,pubkey:c}=e;if(o!=="event"&&o!=="address")return;let l=r?{ids:[r]}:{kinds:[a],authors:[c],"#d":[s.split(":").slice(2).join(":")]};if(await this.#y(n,l),this.event||!c||this.#e.pubkey||this.#n.aborted)return this.event;let h=await Ko(this.#i,c,[...Nt,...i],{timeoutMs:3e3,signal:this.#n});return await this.#y(h?Ie(h).filter(u=>!n.includes(u)):[],l),this.event}async#y(e,n){let i=new AbortController,o=()=>i.abort();this.#n.addEventListener("abort",o),await this.#i.collect(e,n,r=>{Me(r,this.event)&&(this.event=r),n.ids&&o()},{timeoutMs:n.ids?8e3:3e3,signal:i.signal}),this.#n.removeEventListener("abort",o)}#g(e){this.#n.aborted||this.#t.onError?.(e)}};function Wa(t,e){if(!t||typeof t!="object")return;let{id:n,pubkey:i,created_at:o,kind:r,tags:s,content:a,sig:c}=t,l={id:n,pubkey:i,created_at:o,kind:r,tags:s,content:a,sig:c};try{if(!Be(l))return}catch{return}if(e.type==="event")return l.id===e.eventId?l:void 0;if(e.type==="address"){let h=e.address.split(":").slice(2).join(":");return l.kind===e.kind&&l.pubkey===e.pubkey&&(D(l,"d")??"")===h?l:void 0}}var ja=100,er=300,Se=class{#e;#i;#t;#n=new Map;#r=new Map;#o=new Set;constructor(e,n,i){this.#e=e,this.#i=n,this.#t=i}watch(e,n){let i=Jo(e);if(i){n({text:i.label,url:i.link});return}let o=this.#r.get(e);if(o){o.push(n);let r=this.#n.get(e);r&&n(tr(r));return}this.#r.set(e,[n]),this.#o.size===0&&setTimeout(()=>this.#l(),ja),this.#o.add(e)}addRelays(e){let n=e.filter(o=>!this.#i.includes(o));if(n.length===0||this.#t.aborted)return;this.#i=[...this.#i,...n];let i=[...this.#r.keys()].filter(o=>!this.#n.has(o)&&!this.#o.has(o));this.#s(i,n)}#l(){let e=[...this.#o];this.#o.clear(),this.#s(e,this.#i)}#s(e,n){let i={timeoutMs:8e3,signal:this.#t},o=e.filter(s=>/^[0-9a-f]{64}$/.test(s));o.length>0&&this.#e.collect(n,{ids:o},s=>this.#a(s.id,s),i);let r=e.map(s=>s.match(/^(\d+):([0-9a-f]{64}):(.*)$/s)).filter(s=>s!==null);if(r.length>0){let s=l=>[...new Set(r.map(h=>h[l]))],a={kinds:s(1).map(Number),authors:s(2),"#d":s(3)},c=l=>this.#a(`${l.kind}:${l.pubkey}:${D(l,"d")??""}`,l);this.#e.collect(n,a,c,i)}}#a(e,n){if(!(this.#t.aborted||!Me(n,this.#n.get(e)))){this.#n.set(e,n);for(let i of this.#r.get(e)??[])i(tr(n))}}};function nr(t){let[e,n,...i]=t.split(":");try{return`https://njump.me/${n?Tn({kind:Number(e),pubkey:n,identifier:i.join(":")}):An({id:t})}`}catch{return}}function tr(t){let{id:e,kind:n,pubkey:i}=t,o=D(t,"d"),s=n>=3e4&&n<4e4&&o!==void 0?Tn({kind:n,pubkey:i,identifier:o}):An({id:e,kind:n,author:i});return{text:Fa(t),url:`https://njump.me/${s}`}}function Fa(t){if(t.kind===40)try{let{name:n}=JSON.parse(t.content);if(typeof n=="string")return bt(n,er)}catch{}let e=t.kind===1?void 0:D(t,"title")??D(t,"name")??D(t,"alt");return bt(e||t.content,er)||`kind ${t.kind}`}var Qe=`/*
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
`;var ir=`:host {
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
`;var Xa=.18,Ja=.4;function or(t){if(!t.startsWith("rgb")){let s=d("span",{hidden:!0});s.style.color=`color-mix(in srgb, ${t}, ${t})`,document.documentElement.append(s),t=getComputedStyle(s).color.replace("color(srgb",""),s.remove()}let e=t.startsWith("rgb")?255:1,[n=0,i=0,o=0,r=1]=(t.match(/[\d.]+(?:e-?\d+)?/gi)??[]).map(Number);return{luminance:yn([n,i,o].map(s=>s/e)),alpha:r}}function Qa(t){for(let e=t;e;e=e.parentElement){let{backgroundColor:n,backgroundImage:i}=getComputedStyle(e);if(i!=="none")return;let{luminance:o,alpha:r}=or(n);if(r>.5)return o}}function et(t){let e=or(getComputedStyle(t).color).luminance;return e<=Xa?"light":e>Ja||e>(Qa(t)??1)?"dark":"light"}function Xt(t){let e=d("span",{class:"theme-sensor"});return e.setAttribute("aria-hidden","true"),e.addEventListener("transitionend",t),e}var rr="http://www.w3.org/2000/svg";function wt(t,e,n=!1){let i=document.createElementNS(rr,"svg");i.setAttribute("class",`icon ${t}`),i.setAttribute("viewBox","0 0 24 24"),i.setAttribute("aria-hidden","true");let o=document.createElementNS(rr,"path");return o.setAttribute("d",e),o.setAttribute(n?"fill":"stroke","none"),o.setAttribute(n?"stroke":"fill","currentColor"),n&&o.setAttribute("stroke-width","2.4"),i.append(o),i}var Ae=()=>wt("bolt","M13.5 1.5 4 13.6h6.2L8.8 22.5 20 9.6h-7z"),sr=()=>wt("cross","m5 5 14 14M19 5 5 19",!0),ar=()=>wt("arrow-left","M20 12H5m7-7-7 7 7 7",!0),cr=()=>wt("chevron-down","m5 9 7 7 7-7",!0),lr=()=>wt("arrow-turn","M5 4v11h13m-5-5 5 5-5 5",!0);var _e=(t=>(t[t.Border=-1]="Border",t[t.Data=0]="Data",t[t.Function=1]="Function",t[t.Position=2]="Position",t[t.Timing=3]="Timing",t[t.Alignment=4]="Alignment",t))(_e||{}),ec=[0,1],hr=[1,0],ur=[2,3],fr=[3,2],tc={L:ec,M:hr,Q:ur,H:fr},nc=/^\d*$/,ic=/^[A-Z0-9 $%*+./:-]*$/,mi="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",wi=1,xi=40,dr=3,oc=3,Jt=40,rc=10,pr=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],mr=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],gi=class{constructor(e,n,i,o){if(this.version=e,this.ecc=n,e<wi||e>xi)throw new RangeError("Version value out of range");if(o<-1||o>7)throw new RangeError("Mask value out of range");this.size=e*4+17;let r=Array.from({length:this.size}).fill(!1);for(let a=0;a<this.size;a++)this.modules.push(r.slice()),this.types.push(r.map(()=>0));this.drawFunctionPatterns();let s=this.addEccAndInterleave(i);if(this.drawCodewords(s),o===-1){let a=1e9;for(let c=0;c<8;c++){this.applyMask(c),this.drawFormatBits(c);let l=this.getPenaltyScore();l<a&&(o=c,a=l),this.applyMask(c)}}this.mask=o,this.applyMask(o),this.drawFormatBits(o)}size;mask;modules=[];types=[];getModule(e,n){return e>=0&&e<this.size&&n>=0&&n<this.size&&this.modules[n][e]}drawFunctionPatterns(){for(let i=0;i<this.size;i++)this.setFunctionModule(6,i,i%2===0,_e.Timing),this.setFunctionModule(i,6,i%2===0,_e.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),n=e.length;for(let i=0;i<n;i++)for(let o=0;o<n;o++)i===0&&o===0||i===0&&o===n-1||i===n-1&&o===0||this.drawAlignmentPattern(e[i],e[o]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let n=this.ecc[1]<<3|e,i=n;for(let r=0;r<10;r++)i=i<<1^(i>>>9)*1335;let o=(n<<10|i)^21522;for(let r=0;r<=5;r++)this.setFunctionModule(8,r,we(o,r));this.setFunctionModule(8,7,we(o,6)),this.setFunctionModule(8,8,we(o,7)),this.setFunctionModule(7,8,we(o,8));for(let r=9;r<15;r++)this.setFunctionModule(14-r,8,we(o,r));for(let r=0;r<8;r++)this.setFunctionModule(this.size-1-r,8,we(o,r));for(let r=8;r<15;r++)this.setFunctionModule(8,this.size-15+r,we(o,r));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let i=0;i<12;i++)e=e<<1^(e>>>11)*7973;let n=this.version<<12|e;for(let i=0;i<18;i++){let o=we(n,i),r=this.size-11+i%3,s=Math.floor(i/3);this.setFunctionModule(r,s,o),this.setFunctionModule(s,r,o)}}drawFinderPattern(e,n){for(let i=-4;i<=4;i++)for(let o=-4;o<=4;o++){let r=Math.max(Math.abs(o),Math.abs(i)),s=e+o,a=n+i;s>=0&&s<this.size&&a>=0&&a<this.size&&this.setFunctionModule(s,a,r!==2&&r!==4,_e.Position)}}drawAlignmentPattern(e,n){for(let i=-2;i<=2;i++)for(let o=-2;o<=2;o++)this.setFunctionModule(e+o,n+i,Math.max(Math.abs(o),Math.abs(i))!==1,_e.Alignment)}setFunctionModule(e,n,i,o=_e.Function){this.modules[n][e]=i,this.types[n][e]=o}addEccAndInterleave(e){let n=this.version,i=this.ecc;if(e.length!==Qt(n,i))throw new RangeError("Invalid argument");let o=mr[i[0]][n],r=pr[i[0]][n],s=Math.floor(bi(n)/8),a=o-s%o,c=Math.floor(s/o),l=[],h=pc(r);for(let p=0,f=0;p<o;p++){let m=e.slice(f,f+c-r+(p<a?0:1));f+=m.length;let g=mc(m,h);p<a&&m.push(0),l.push(m.concat(g))}let u=[];for(let p=0;p<l[0].length;p++)l.forEach((f,m)=>{(p!==c-r||m>=a)&&u.push(f[p])});return u}drawCodewords(e){if(e.length!==Math.floor(bi(this.version)/8))throw new RangeError("Invalid argument");let n=0;for(let i=this.size-1;i>=1;i-=2){i===6&&(i=5);for(let o=0;o<this.size;o++)for(let r=0;r<2;r++){let s=i-r,c=(i+1&2)===0?this.size-1-o:o;!this.types[c][s]&&n<e.length*8&&(this.modules[c][s]=we(e[n>>>3],7-(n&7)),n++)}}}applyMask(e){if(e<0||e>7)throw new RangeError("Mask value out of range");for(let n=0;n<this.size;n++)for(let i=0;i<this.size;i++){let o;switch(e){case 0:o=(i+n)%2===0;break;case 1:o=n%2===0;break;case 2:o=i%3===0;break;case 3:o=(i+n)%3===0;break;case 4:o=(Math.floor(i/3)+Math.floor(n/2))%2===0;break;case 5:o=i*n%2+i*n%3===0;break;case 6:o=(i*n%2+i*n%3)%2===0;break;case 7:o=((i+n)%2+i*n%3)%2===0;break;default:throw new Error("Unreachable")}!this.types[n][i]&&o&&(this.modules[n][i]=!this.modules[n][i])}}getPenaltyScore(){let e=0;for(let r=0;r<this.size;r++){let s=!1,a=0,c=[0,0,0,0,0,0,0];for(let l=0;l<this.size;l++)this.modules[r][l]===s?(a++,a===5?e+=dr:a>5&&e++):(this.finderPenaltyAddHistory(a,c),s||(e+=this.finderPenaltyCountPatterns(c)*Jt),s=this.modules[r][l],a=1);e+=this.finderPenaltyTerminateAndCount(s,a,c)*Jt}for(let r=0;r<this.size;r++){let s=!1,a=0,c=[0,0,0,0,0,0,0];for(let l=0;l<this.size;l++)this.modules[l][r]===s?(a++,a===5?e+=dr:a>5&&e++):(this.finderPenaltyAddHistory(a,c),s||(e+=this.finderPenaltyCountPatterns(c)*Jt),s=this.modules[l][r],a=1);e+=this.finderPenaltyTerminateAndCount(s,a,c)*Jt}for(let r=0;r<this.size-1;r++)for(let s=0;s<this.size-1;s++){let a=this.modules[r][s];a===this.modules[r][s+1]&&a===this.modules[r+1][s]&&a===this.modules[r+1][s+1]&&(e+=oc)}let n=0;for(let r of this.modules)n=r.reduce((s,a)=>s+(a?1:0),n);let i=this.size*this.size,o=Math.ceil(Math.abs(n*20-i*10)/i)-1;return e+=o*rc,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,n=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,i=[6];for(let o=this.size-7;i.length<e;o-=n)i.splice(1,0,o);return i}}finderPenaltyCountPatterns(e){let n=e[1],i=n>0&&e[2]===n&&e[3]===n*3&&e[4]===n&&e[5]===n;return(i&&e[0]>=n*4&&e[6]>=n?1:0)+(i&&e[6]>=n*4&&e[0]>=n?1:0)}finderPenaltyTerminateAndCount(e,n,i){return e&&(this.finderPenaltyAddHistory(n,i),n=0),n+=this.size,this.finderPenaltyAddHistory(n,i),this.finderPenaltyCountPatterns(i)}finderPenaltyAddHistory(e,n){n[0]===0&&(e+=this.size),n.pop(),n.unshift(e)}};function xe(t,e,n){if(e<0||e>31||t>>>e)throw new RangeError("Value out of range");for(let i=e-1;i>=0;i--)n.push(t>>>i&1)}function we(t,e){return(t>>>e&1)!==0}var xt=class{constructor(e,n,i){if(this.mode=e,this.numChars=n,this.bitData=i,n<0)throw new RangeError("Invalid argument");this.bitData=i.slice()}getData(){return this.bitData.slice()}},sc=[1,10,12,14],ac=[2,9,11,13],cc=[4,8,16,16];function gr(t,e){return t[Math.floor((e+7)/17)+1]}function br(t){let e=[];for(let n of t)xe(n,8,e);return new xt(cc,t.length,e)}function lc(t){if(!yr(t))throw new RangeError("String contains non-numeric characters");let e=[];for(let n=0;n<t.length;){let i=Math.min(t.length-n,3);xe(Number.parseInt(t.substring(n,n+i),10),i*3+1,e),n+=i}return new xt(sc,t.length,e)}function dc(t){if(!wr(t))throw new RangeError("String contains unencodable characters in alphanumeric mode");let e=[],n;for(n=0;n+2<=t.length;n+=2){let i=mi.indexOf(t.charAt(n))*45;i+=mi.indexOf(t.charAt(n+1)),xe(i,11,e)}return n<t.length&&xe(mi.indexOf(t.charAt(n)),6,e),new xt(ac,t.length,e)}function hc(t){return t===""?[]:yr(t)?[lc(t)]:wr(t)?[dc(t)]:[br(fc(t))]}function yr(t){return nc.test(t)}function wr(t){return ic.test(t)}function uc(t,e){let n=0;for(let i of t){let o=gr(i.mode,e);if(i.numChars>=1<<o)return Number.POSITIVE_INFINITY;n+=4+o+i.bitData.length}return n}function fc(t){t=encodeURI(t);let e=[];for(let n=0;n<t.length;n++)t.charAt(n)!=="%"?e.push(t.charCodeAt(n)):(e.push(Number.parseInt(t.substring(n+1,n+3),16)),n+=2);return e}function bi(t){if(t<wi||t>xi)throw new RangeError("Version number out of range");let e=(16*t+128)*t+64;if(t>=2){let n=Math.floor(t/7)+2;e-=(25*n-10)*n-55,t>=7&&(e-=36)}return e}function Qt(t,e){return Math.floor(bi(t)/8)-pr[e[0]][t]*mr[e[0]][t]}function pc(t){if(t<1||t>255)throw new RangeError("Degree out of range");let e=[];for(let i=0;i<t-1;i++)e.push(0);e.push(1);let n=1;for(let i=0;i<t;i++){for(let o=0;o<e.length;o++)e[o]=yi(e[o],n),o+1<e.length&&(e[o]^=e[o+1]);n=yi(n,2)}return e}function mc(t,e){let n=e.map(i=>0);for(let i of t){let o=i^n.shift();n.push(0),e.forEach((r,s)=>n[s]^=yi(r,o))}return n}function yi(t,e){if(t>>>8||e>>>8)throw new RangeError("Byte out of range");let n=0;for(let i=7;i>=0;i--)n=n<<1^(n>>>7)*285,n^=(e>>>i&1)*t;return n}function gc(t,e,n=1,i=40,o=-1,r=!0){if(!(wi<=n&&n<=i&&i<=xi)||o<-1||o>7)throw new RangeError("Invalid value");let s,a;for(s=n;;s++){let u=Qt(s,e)*8,p=uc(t,s);if(p<=u){a=p;break}if(s>=i)throw new RangeError("Data too long")}for(let u of[hr,ur,fr])r&&a<=Qt(s,u)*8&&(e=u);let c=[];for(let u of t){xe(u.mode[0],4,c),xe(u.numChars,gr(u.mode,s),c);for(let p of u.getData())c.push(p)}let l=Qt(s,e)*8;xe(0,Math.min(4,l-c.length),c),xe(0,(8-c.length%8)%8,c);for(let u=236;c.length<l;u^=253)xe(u,8,c);let h=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((u,p)=>h[p>>>3]|=u<<7-(p&7)),new gi(s,e,h,o)}function xr(t,e){let{ecc:n="L",boostEcc:i=!1,minVersion:o=1,maxVersion:r=40,maskPattern:s=-1,border:a=1}=e||{},c=typeof t=="string"?hc(t):Array.isArray(t)?[br(t)]:void 0;if(!c)throw new Error(`uqr only supports encoding string and binary data, but got: ${typeof t}`);let l=gc(c,tc[n],o,r,s,i),h=bc({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},a);return e?.invert&&(h.data=h.data.map(u=>u.map(p=>!p))),e?.onEncoded?.(h),h}function bc(t,e=1){if(!e)return t;let{size:n}=t,i=n+e*2;t.size=i,t.data.forEach(r=>{for(let s=0;s<e;s++)r.unshift(!1),r.push(!1)});for(let r=0;r<e;r++)t.data.unshift(Array.from({length:i},s=>!1)),t.data.push(Array.from({length:i},s=>!1));let o=_e.Border;t.types.forEach(r=>{for(let s=0;s<e;s++)r.unshift(o),r.push(o)});for(let r=0;r<e;r++)t.types.unshift(Array.from({length:i},s=>o)),t.types.push(Array.from({length:i},s=>o));return t}function en(t){let{data:e,size:n}=xr(t,{border:2}),i=e.flatMap((a,c)=>a.map((l,h)=>l?`M${h} ${c}h1v1h-1z`:"")).join(""),o="http://www.w3.org/2000/svg",r=document.createElementNS(o,"svg");r.setAttribute("viewBox",`0 0 ${n} ${n}`),r.setAttribute("shape-rendering","crispEdges");let s=document.createElementNS(o,"path");return s.setAttribute("d",i),r.append(s),r}var vr="anyzap.wallet",tn=class{#e=d("span",{class:"number"});#i=d("div",{class:"payee"});#t=d("div",{},this.#i,d("div",{class:"amount"},this.#e,d("small",{}," sats")));#n=d("div",{class:"qr",onclick:()=>this.#h()});#r=d("button",{type:"button",class:"secondary-button",onclick:()=>this.#h()});#o=d("button",{type:"button",class:"zap-button",onclick:()=>this.#y()});#l=d("option",{value:Bn});#s=d("select",{name:"wallet"},this.#l);#a=d("a");#d=d("p",{class:"status",role:"status"});#c;#u;#f;#p;element=d("div",{class:"invoice-view"},this.#t,this.#n,this.#d,this.#o,d("div",{class:"pay-row"},this.#s,this.#a),this.#r);constructor(e,n,i){this.#c=e,this.#u=n,this.#f=i,this.#n.setAttribute("aria-hidden","true"),this.#o.textContent=e.browserWallet,this.#a.textContent=e.openWallet,this.#s.append(...Mn.map(([r,s])=>d("option",{value:s},r))),this.#s.setAttribute("aria-label",e.wallet);let o=yc(vr);Mn.some(([,r])=>r===o)&&(this.#s.value=o),this.#s.addEventListener("change",()=>this.#m()),this.#a.addEventListener("click",()=>wc(vr,this.#s.value)),this.#a.addEventListener("pointerenter",()=>this.#m()),this.#a.addEventListener("focus",()=>{this.#m(),this.#a.hidden&&this.#o.focus()})}show(e){this.#p=e;let n=e.msats/1e3;this.#e.textContent=F(n),this.#t.className=["card due",...$e(n,this.#u)].join(" "),this.#i.textContent=this.#c.payTo(e.payee),this.#n.replaceChildren(en(`lightning:${e.bolt11}`.toUpperCase())),this.#r.textContent=this.#c.copy,this.#d.textContent=this.#c.waiting,this.#m()}clear(){this.#p=void 0}#m(){let e=!!window.webln;this.#o.hidden=!e,this.#l.textContent=e?this.#c.otherWallet:this.#c.defaultWallet,this.#a.hidden=e&&this.#s.value===Bn,this.#a.className=e?"secondary-button":"zap-button",this.#a.href=this.#s.value+(this.#p?.bolt11??"")}async#h(){if(this.#p){try{await navigator.clipboard.writeText(this.#p.bolt11),this.#r.textContent=this.#c.copied}catch{this.#r.textContent=this.#c.copyFailed}setTimeout(()=>this.#r.textContent=this.#c.copy,2e3)}}async#y(){let{webln:e}=window,n=this.#p;if(!(!e||!n)){this.#o.disabled=!0,this.#d.textContent=this.#c.waiting;try{if(await e.enable(),n!==this.#p)return;await e.sendPayment(n.bolt11),n===this.#p&&this.#f()}catch{n===this.#p&&(this.#d.textContent=this.#c.browserWalletFailed)}finally{this.#o.disabled=!1}}}};function yc(t){try{return localStorage.getItem(t)}catch{return null}}function wc(t,e){try{localStorage.setItem(t,e)}catch{}}var xc=/^(?:([\w.+-]+)@)?([\w_-]+(\.[\w_-]+)+)$/;var Er;try{Er=fetch}catch{}async function kr(t){let e=t.match(xc);if(!e)return null;let[,n="_",i]=e;try{let o=`https://${i}/.well-known/nostr.json?name=${n}`,r=await Er(o,{redirect:"manual"});if(r.status!==200)throw Error("Wrong response code");let s=await r.json(),a=s.names[n];return a?{pubkey:a,relays:s.relays?.[a]}:null}catch{return null}}var vt='data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path fill="%23b9bcc2" d="M0 0h48v48H0z"/><circle cx="24" cy="19" r="8" fill="%23fff"/><path d="M8 48c0-13 8-19 16-19s16 6 16 19z" fill="%23fff"/></svg>%0A';function oe(t){let e=d("img",{class:"avatar",src:vt,alt:"",width:t,height:t,loading:"lazy",referrerPolicy:"no-referrer"});return e.addEventListener("error",()=>{e.src!==vt&&(e.src=vt)}),e}function X(t,e){t.src=He(e)??vt}var tt=class{receipt;element;#e;#i;constructor(e,n){this.receipt=e,this.#e=n;let{sender:i,comment:o,msats:r,createdAt:s}=e,{text:a,language:c}=n,l=oe(44),h=i?Ec(Sr(i),l):l,u=d(i?"a":"span",{class:"sender-name"}),p=d("span",{class:"sender-id"});i?(h.tabIndex=-1,h.setAttribute("aria-hidden","true"),Object.assign(u,{href:Sr(i),target:"_blank",rel:"noopener noreferrer"}),this.#n(i,l,u,p)):u.textContent=a.anonymousSender;let f=new Date(s*1e3),m=d("time",{dateTime:f.toISOString(),title:f.toLocaleString()},Bi(s,c));this.#i=d("span",{class:"unverified",title:a.unverifiedHint,hidden:!0},a.unverified),this.element=d("li",{class:"card"},d("div",{class:"card-top"},d("div",{class:"from"},h,d("div",{class:"sender"},u,d("div",{class:"sender-details"},m,this.#i,p))),d("div",{class:"amount"},d("span",{class:"number"},F(Math.floor(r/1e3))),d("small",{}," sats"))),o?d("p",{class:"comment"},o):void 0,this.#t())}setVerified(e){this.#i.hidden=e!==!1,this.element.className=["card",...e?$e(this.receipt.msats/1e3,this.#e.amountColors):[],...e===!1?["is-unverified"]:[]].join(" ")}#t(){let{references:e,text:n}=this.#e,i=this.receipt.zappedAddress??this.receipt.zappedEventId;if(!e||!i)return;let o=d("span",{},n.openPost),r=d("a",{class:"reference",target:"_blank",rel:"noopener noreferrer"},lr(),o),s=({text:c,url:l})=>{r.href=l,o.textContent=c},a=nr(i);return a&&(r.href=a),e.watch(i,s),r}#n(e,n,i,o){let{profiles:r,relays:s,signal:a,text:c,checkNames:l}=this.#e;i.classList.add("skeleton"),i.textContent="...";let h=f=>{i.classList.remove("skeleton"),i.textContent=f??c.nameless,i.title=f??"",f||(o.textContent=ye(V(e)))},u,p=r.watch(e,f=>{o.textContent="",h(f.name),X(n,f.picture);let{nip05:m}=f;u=m,l&&kc(m,e).then(g=>{g&&m===u&&(o.textContent=g)})});a.addEventListener("abort",p),r.load(e,s).then(()=>{r.get(e)||h(void 0)})}},Sr=t=>`https://njump.me/${Ji({pubkey:t})}`;function Ec(t,e){return d("a",{href:t,target:"_blank",rel:"noopener noreferrer"},e)}async function kc(t,e){return t&&(await kr(t).catch(()=>null))?.pubkey===e?t.replace(/^_@/,"@"):void 0}var Sc="http://www.w3.org/2000/svg";function nt(t,e,...n){let i=document.createElementNS(Sc,t);for(let[o,r]of Object.entries(e))i.setAttribute(o,r);return i.append(...n),i}var Ar=t=>nt("circle",{cx:t,cy:"32",r:"2.5"});function nn(){return nt("svg",{class:"waiting-bolt",viewBox:"11 8 45 54","aria-hidden":"true"},nt("path",{class:"body",d:"M35 14 17 36h14l-3 20 22-26H35z"}),nt("g",{class:"face"},nt("g",{class:"eyes"},Ar("28"),Ar("39")),nt("path",{class:"mouth",d:"M31.5 36.5q2 2 4 0"})))}function on({empty:[t,e]}){return[d("div",{},t),d("div",{class:"invitation"},e)]}var rn=class{#e;#i=[];#t=d("li",{class:"list-end"});#n;#r;#o="";#l=!1;#s=!1;element=d("ul",{class:"cards dialog-list",tabIndex:0},this.#t);constructor(e){this.#e=e,this.element.setAttribute("aria-label",e.text.received),this.element.setAttribute("role","list"),this.#n=new IntersectionObserver(n=>{n.some(i=>i.isIntersecting)&&this.#d()},{root:this.element,rootMargin:"400px"}),e.signal.addEventListener("abort",()=>this.#n.disconnect())}start(){this.#d()}resume(){this.#l?this.#s=!0:this.#d()}add(e){let n=new tt(e,this.#e),i=this.#i.findIndex(({receipt:o})=>o.createdAt<e.createdAt);i===-1&&(i=this.#i.length),this.element.insertBefore(n.element,this.#i[i]?.element??this.#t),this.#i.splice(i,0,n),this.#a(n),this.#t.classList.contains("empty")&&this.#c("nothing")}setPayee(e){this.#r=e,this.#i.forEach(n=>this.#a(n))}#a(e){let n=this.#r;e.setVerified(n===void 0?void 0:n!==null&&Vt(e.receipt,n))}highlight(e){let n=this.#i.find(({receipt:{id:i}})=>i===e.id);n&&(n.element.classList.add("just-arrived"),n.element.scrollIntoView({block:"nearest"}))}async#d(){if(this.#l)return;this.#l=!0,this.#s=!1,this.#n.unobserve(this.#t),this.#c("loading");let e=await this.#e.feed.loadMore().catch(n=>(this.#o=ge(n,this.#e.text),"failed"));if(this.#l=!1,!this.#e.signal.aborted){if(this.#s)return this.#d();e==="more"?this.#n.observe(this.#t):e==="unreachable"?this.#c("unreachable"):e==="failed"?this.#c("failed"):this.#c(this.#i.length===0?"empty":"nothing")}}#c(e){let{text:n}=this.#e;this.#t.className=`list-end ${e}`,this.#t.hidden=e==="nothing",this.element.classList.toggle("is-empty",e==="empty");let i={loading:[d("div",{class:"loading-spinner",role:"img",label:n.loading})],nothing:[],failed:[d("div",{role:"alert"},this.#o)],empty:[nn(),...on(n)],unreachable:[d("div",{role:"alert"},n.unreachable),d("button",{type:"button",class:"secondary-button",onclick:()=>{this.#d()}},n.retry)]};this.#t.replaceChildren(...i[e])}};var sn=class{#e;#i=d("span",{});input=d("input",{type:"text",name:"amount",inputMode:"numeric",autocomplete:"off",maxLength:14});element;constructor(e,n){this.#e=n;let{input:i}=this;i.setAttribute("aria-label",e),this.#i.setAttribute("aria-hidden","true"),this.element=d("label",{class:"sats"},d("span",{class:"typed"},this.#i,i),d("small",{},"sats")),i.addEventListener("input",o=>{o.isComposing||this.#t(),this.#n(),n()}),i.addEventListener("compositionend",()=>{this.#t(),this.#n(),n()})}get sats(){return Pi(this.input.value)}set sats(e){this.input.value=F(e),this.#n(),this.#e()}#t(){let{input:e}=this,{sats:n}=this;if(Number.isNaN(n))return;let i=(e.value.slice(e.selectionEnd??e.value.length).normalize("NFKC").match(/\d/g)??[]).length,o=F(n);if(o===e.value)return;let r=o.length;for(let s=i;s>0&&r>0;r--)/\d/.test(o[r-1])&&s--;e.value=o,e.setSelectionRange(r,r)}#n(){this.#i.textContent=this.input.value,this.element.classList.toggle("is-long",this.input.value.length>7)}};var Ac=8;function Tc(t){let e=G.findIndex(o=>t<o);if(e===0)return 0;if(e===-1)return G.length-1;let[n,i]=[G[e-1],G[e]];return e-1+Math.log(t/n)/Math.log(i/n)}var Rc=t=>t>=1e3?`${t/1e3}k`:String(t),an=class{#e;#i;#t;#n=d("span",{class:"knob"});element;constructor(e,n,i){this.#e=i,this.#i=n,this.#t=G.map(o=>{let r=d("input",{type:"radio",name:"scale",value:String(o),label:`${F(o)} sats`});return r.addEventListener("change",()=>i(o)),r}),this.element=d("fieldset",{class:"scale"},d("legend",{class:"said"},e),...this.#t.map((o,r)=>d("label",{class:`stop ${this.#r(G[r])}`},o,d("span",{},Rc(G[r])))),this.#n),this.#o()}show(e){this.#t.forEach((n,i)=>n.checked=G[i]===e),this.#n.hidden=!(e>0),!this.#n.hidden&&(this.#n.className=`knob ${this.#r(e)}`,this.#n.style.setProperty("--at",String(Tc(e))))}#r(e){return this.#i&&ft.find(([n])=>e>=n)?.[1]||""}#o(){let{element:e}=this,n,i=!1;e.addEventListener("pointerdown",o=>{n=o.isPrimary&&o.button===0?o.clientX:void 0,i=!1}),e.addEventListener("pointermove",o=>{if(n===void 0||!o.isPrimary)return;if(o.buttons===0)return void(n=void 0);if(!i&&Math.abs(o.clientX-n)<Ac)return;i=!0,e.setPointerCapture(o.pointerId);let{left:r,width:s}=e.getBoundingClientRect(),a=Math.floor((o.clientX-r)/s*G.length),c=G[Math.min(Math.max(a,0),G.length-1)];this.#t[G.indexOf(c)].checked||this.#e(c)});for(let o of["pointerup","pointercancel"])e.addEventListener(o,()=>{n=void 0,setTimeout(()=>i=!1)});e.addEventListener("click",o=>{i&&o.detail>0&&o.preventDefault()},{capture:!0})}};var Lc=3e4,vi,cn=class{#e;#i=oe(36);#t=d("b",{class:"sender-name",tabIndex:-1});#n=d("span",{class:"sender-hint"});#r=d("button",{type:"button",class:"show-me",onclick:()=>{this.#h()}});element;#o=!0;#l=!1;#s=!1;#a;#d;#c=!1;#u;#f;constructor(e){this.#e=e,this.element=d("div",{class:"you"},this.#i,d("div",{class:"sender"},this.#t,this.#n),this.#r),e.signal.addEventListener("abort",()=>this.#u?.()),this.#w()}update(e){let n=this.#e.account(),i=n?n.pubkey:this.#e.allowExtension?vi:void 0,o=this.#e.allowExtension&&!!window.nostr?.getPublicKey;e===this.#o&&o===this.#l&&i===this.#d||(this.#o=e,this.#l=o,i!==this.#d&&this.#p(i),this.#w())}showExtension(e){vi=e,this.update(this.#o)}#p(e){let{profiles:n,relays:i,signal:o}=this.#e;this.#d=e,this.#u?.(),this.#u=void 0,!(!e||o.aborted)&&(this.#c=!0,this.#u=n.watch(e,()=>this.#w()),n.load(e,i).then(()=>{e===this.#d&&(this.#c=!1,this.#w())}))}get#m(){let e=this.#l||!!this.#e.account();if(!(this.#o&&e))return this.#d?this.#e.logIn?"change":void 0:this.#l?"showName":this.#e.logIn?"logIn":void 0}async#h(){let e=this.#m;if(!(this.#s||!e)){this.#g(!0);try{await(e==="showName"?this.#y():this.#e.logIn()),this.#a=void 0}catch{this.#a=e}this.#g(!1),this.#w()}}async#y(){let e=async()=>{let i=await window.nostr.getPublicKey();if(!/^[0-9a-f]{64}$/.test(i))throw new Error("no public key");if(vi)return;let o=this.#r.getRootNode().activeElement===this.#r;this.showExtension(i),o&&this.#t.focus()},n=new Promise((i,o)=>setTimeout(o,Lc));await Promise.race([e(),n])}#g(e){this.#s=e,this.#r.setAttribute("aria-disabled",String(e))}#w(){let{text:e,profiles:n}=this.#e,i=this.#o?void 0:this.#d,o=i?n.get(i):void 0,r=i!==void 0&&!o&&this.#c,s=this.#m,a=this.#o?e.anonymousSender:e.you;this.#t.textContent=r?"...":i?o?.name??e.nameless:a,this.#t.title=o?.name??"",this.#t.classList.toggle("skeleton",r),this.#n.textContent=i&&!o?.name?ye(V(i)):s==="showName"?e.extensionAccount:e.preview;let c=s==="logIn";this.#n.hidden=c,this.element.classList.toggle("is-nobody",c),this.#r.hidden=!s;let l=s!==void 0&&s===this.#a;this.#r.textContent=s?l?e.retry:e[s]:"",s==="change"&&!l?this.#r.setAttribute("aria-label",e.changeAccount):this.#r.removeAttribute("aria-label"),o?.picture!==this.#f&&(this.#f=o?.picture,X(this.#i,o?.picture))}};var ln=class{#e;#i;#t=oe(40);#n=d("a",{class:"recipient-name skeleton",target:"_blank",rel:"noopener noreferrer"},"...");#r=d("div",{class:"recipient-address"});recipient;#o;#l;#s=d("textarea",{class:"comment",name:"comment",rows:2,maxLength:300});#a;#d;#c=d("input",{type:"checkbox",name:"anonymous"});#u=d("label",{class:"check",hidden:!0},this.#c);#f=d("input",{type:"checkbox",name:"confirm"});#p=d("div",{class:"consent",hidden:!0});#m;#h=d("p",{class:"error",role:"alert"});#y=d("span");#g=d("button",{type:"submit",class:"zap-button wide",disabled:!0},Ae(),this.#y);#w=d("p",{hidden:!0});#S=d("p",{role:"status"});#P;#T=!1;#A;#E;#b=!1;#L;#R=!1;#x=!1;element;constructor(e){this.#e=e;let n=this.#i=e.text;this.recipient=d("div",{class:"recipient"},this.#t,d("div",{},d("small",{},n.sendTo),this.#n,this.#r)),this.#l=new sn(n.amount,()=>this.#v()),this.#d=new an(n.pickAmount,e.amountColors,i=>{this.#x=!0,this.#l.sats=i}),this.#s.placeholder=n.comment,this.#s.setAttribute("aria-label",n.comment),this.#o=new cn({...e,logIn:e.logIn?()=>this.#C():void 0}),this.#a=d("div",{class:"card draft"},d("div",{class:"card-top"},this.#o.element,this.#l.element),this.#s),this.#u.append(n.anonymous),this.#c.checked=e.anonymous,this.#c.addEventListener("change",()=>this.#v()),this.#f.addEventListener("change",()=>this.#v()),this.#s.addEventListener("input",()=>this.#I()),this.#m=d("div",{class:"fields"},this.#a,this.#d.element,this.#u,this.#p),this.element=d("form",{class:"send-view",noValidate:!0},e.about,this.#m,this.#h,this.#g,d("div",{class:"fine"},this.#w,this.#S)),this.element.addEventListener("input",()=>this.#x=!0),this.element.addEventListener("submit",i=>{i.preventDefault(),this.#k()}),this.#l.sats=Nn,this.refresh()}async#k(){if(this.#g.disabled)return;let e=this.#M();e&&(this.#b=!0,this.#h.textContent="",this.#v(),await this.#e.onSubmit(e),this.#b=!1,this.#L=void 0,this.#v(),this.#h.textContent&&this.#g.focus())}async#C(){if(!this.#e.logIn)return;let e=this.#e.account()?.pubkey;await this.#e.logIn();let n=this.#e.account()?.pubkey;n&&n!==e&&!this.#b&&(this.#c.checked=!1),this.refresh(),this.#v()}refresh(){if(this.#b)return;let e=!!(this.#e.account()??(this.#e.allowExtension&&window.nostr));if(e===this.#R){this.#o.update(this.#N);return}this.#R=e,e&&this.#x&&(this.#c.checked=!0),this.#u.hidden=!e,this.#v()}showProgress(e){this.#L=e,this.#v()}showExtension(e){this.#o.showExtension(e)}reset(){this.#l.sats=Nn,this.#s.value="",this.#s.style.height="",this.#x=!1}setRecipient(e){this.#E=e,this.#n.href=`https://njump.me/${e}`}setProfile(e){this.#n.classList.remove("skeleton"),this.#n.textContent=e.name??this.#i.nameless,this.#n.title=e.name??"",X(this.#t,e.picture)}setProvider(e){this.#A=e,this.#r.textContent=e?.label??"",e&&(this.#h.textContent=""),this.#v()}showSplit(e){this.#w.textContent=this.#i.split(e),this.#w.hidden=!1}awaitCheck(){this.#T=!0,this.#v()}setDoubt(e){let{doubts:n,confirmContact:i}=this.#i;if(this.#T=!1,e!==this.#P&&(this.#f.checked=!1),this.#P=e,this.#p.hidden=!e,e){let o=d("label",{class:"check"},this.#f,i);this.#p.replaceChildren(d("p",{},n[e]),o)}this.#v()}focus(){return window.matchMedia("(hover: hover) and (pointer: fine)").matches?(this.#l.input.select(),this.#l.input.focus(),!0):!1}showError(e){this.#n.classList.remove("skeleton"),this.#n.textContent==="..."&&(this.#n.textContent=this.#E?this.#i.nameless:""),!this.#A&&this.#E&&(this.#r.textContent=ye(this.#E)),this.#h.textContent=e}clearError(){this.#h.textContent=""}#M(){let{sats:e}=this.#l,{minMsats:n,maxMsats:i}=this.#A??{minMsats:1e3,maxMsats:1/0};if(!Number.isInteger(e)||!Number.isSafeInteger(e*1e3)||e<1){this.showError(this.#i.wholeSats);return}if(e*1e3<n||e*1e3>i){let o=F(Math.ceil(n/1e3)),r=F(Math.floor(i/1e3));this.showError(this.#i.range(o,r));return}return{msats:e*1e3,comment:this.#s.value.trim(),anonymous:this.#N}}get#N(){return!this.#R||this.#c.checked}#I(){this.#s.clientWidth!==0&&(this.#s.style.height="auto",this.#s.style.height=`${this.#s.scrollHeight}px`)}#v(){let{sats:e}=this.#l;this.#d.show(e),this.#a.className=["card draft",...$e(e,this.#e.amountColors)].join(" "),this.#I();let n=!this.#p.hidden&&!this.#f.checked;this.#g.disabled=this.#b||!this.#A||this.#T||n,this.#g.classList.toggle("busy",this.#b),this.#m.inert=this.#b;let{gettingInvoice:i,checkingRecipient:o,zapAmount:r,zap:s,publicNamed:a,publicAnonymous:c}=this.#i;this.#o.update(this.#N);let l=this.#N?c:a;this.#S.textContent!==l&&(this.#S.textContent=l);let h=e>0?r(F(e)):s,u=this.#T&&this.#A!==void 0;this.#y.textContent=this.#b?this.#L??i:u?o:h}};var Tr=/^[0-9a-f]{64}$/i,it=class{#e=new AbortController;#i=d("div");#t;#n=d("button",{type:"button",class:"back-button"},ar());#r=d("button",{type:"button",class:"zap-button wide"},Ae());#o=d("h2",{id:"title"});#l=d("p",{class:"notice",role:"status"});#s;#a;#d;#c;#u;#f;#p;#m;#h;#y;#g;#w;#S;#P;#T;#A=0;#E;#b;constructor(e,{place:n=document.body,onReceipt:i}={}){let o=e.to?ie(e.to):void 0,r=fe(e.target),s=e.signer?.pubkey;if(s!==void 0&&!Tr.test(s))throw new Error("Invalid signer pubkey");let{client:a,profiles:c}=j(),{signal:l}=this.#e,h=Fe(e.lang),u=this.#d=K(h),p=e.theme??et(n);this.#g=e.signer?{pubkey:s?.toLowerCase(),signEvent:E=>e.signer.signEvent(E)}:void 0,this.#w=!this.#g&&e.login!==!1;let f=this.#w?Gt():void 0;f&&(f.look={language:h,theme:p});let m=Je(e.target,o),g=U(e.relays??[]);this.#c=g.length>0?g:te,this.#u=Promise.resolve(this.#c);let w=e.amountColors??!0;this.#f=new Ke(a,m,this.#c,E=>{this.#I(E),i?.(E)});let _=r.type==="profile"?new Se(a,this.#c,l):void 0;this.#m=new rn({feed:this.#f,profiles:c,relays:g,references:_,checkNames:!0,amountColors:w,text:u,language:h,signal:l}),this.#h=new ln({text:u,anonymous:e.anonymous??!1,amountColors:w,profiles:c,relays:g,signal:l,account:()=>this.#M(),allowExtension:!this.#g,logIn:f?()=>f.open((this.#b=new AbortController).signal):void 0,onSubmit:E=>this.#N(E),about:this.#L(e.heading,r,o!==void 0)});let C=e.signer?.getPublicKey;if(this.#g&&!this.#g.pubkey&&C){let E=this.#g;Promise.resolve().then(()=>C.call(e.signer)).then(J=>{l.aborted||E.pubkey||typeof J!="string"||!Tr.test(J)||(E.pubkey=J.toLowerCase(),this.#h.refresh())},()=>{})}o&&r.type==="relay"&&this.#h.awaitCheck(),this.#y=new tn(u,w,()=>{this.#x("list"),this.#h.reset(),this.#k(u.sent),this.#v()}),e.profile&&e.profile.kind===0&&c.offer(e.profile),this.#p=new ke({client:a,profiles:c,target:m,event:e.event,pubkey:o,relays:g,force:!0,signal:l,listener:{onPubkey:E=>this.#h.setRecipient(V(E)),onProfile:E=>this.#h.setProfile(E),onProvider:(E,J)=>{this.#h.setProvider(E),this.#m.setPayee(E&&{pubkey:J,signer:E.nostrPubkey})},onRelayList:(E,J)=>{if(g.length>0)return;let Le=Kt(E);this.#u=$o(a,J,Le,l),this.#f.addRelays(Le)&&this.#m.resume(),_?.addRelays(Ie(E))},onSplit:E=>this.#h.showSplit(E),onDoubt:E=>this.#h.setDoubt(E),onError:E=>{this.#h.setProvider(void 0),this.#h.showError(ge(E,u)),this.#m.setPayee(null)}}}),this.#s={list:d("div",{class:"view"},this.#m.element,d("div",{class:"footer"},this.#r)),send:d("div",{class:"view"},this.#h.element),invoice:d("div",{class:"view"},this.#y.element)};for(let E of Object.values(this.#s))E.tabIndex=-1;let Z=u.titleTo(r.label);this.#a={list:{title:e.heading?.trim()||u.received,below:d("p",{class:"zapped"},Rr(r))},send:{title:Z,isHidden:!0,below:this.#h.recipient},invoice:{title:u.payment,below:d("p",{class:"zapped"},Z)}},this.#t=this.#R(p,h),ze(this.#t,e.color),this.#x(e.view??"list"),this.#P=setInterval(()=>this.#h.refresh(),300),this.#w&&l.addEventListener("abort",Ze(()=>this.#h.refresh())),document.body.append(this.#i),this.#t.showModal(),this.#v(),this.#m.start(),this.#f.listen()}close(){this.#t.close()}#L(e,n,i){let o=e?.trim(),r=n.type==="profile"&&!i;if(!(!o&&r))return d("div",{class:"about"},o?d("strong",{},o):void 0,r?void 0:d("p",{class:"zapped"},Rr(n,this.#d.titleTo(n.label))))}#R(e,n){let i=d("button",{type:"button",class:"close-button",label:this.#d.close},sr());this.#n.setAttribute("aria-label",this.#d.back),this.#r.append(this.#d.zap);let o=d("dialog",{class:`look dialog ${e}`,lang:n},d("header",{},this.#n,d("div",{class:"heading"},this.#o,...Object.values(this.#a).map(({below:l})=>l)),i),this.#l,...Object.values(this.#s));o.setAttribute("aria-labelledby","title"),this.#i.attachShadow({mode:"open"}).append(d("style",{},Qe+Yt+ir),o);let{signal:r}=this.#e;i.addEventListener("click",()=>this.close()),this.#n.addEventListener("click",()=>{this.#A++,this.#E?.abort(),this.#b?.abort(),this.#x(this.#s.invoice.hidden?"list":"send"),this.#v()}),this.#r.addEventListener("click",()=>{this.#p.retry()&&this.#h.clearError(),this.#x("send"),this.#v()});let s=performance.now(),a=!1;o.addEventListener("pointerdown",l=>{a=l.target===o&&performance.now()-s>500}),o.addEventListener("click",l=>{l.target===o&&a&&this.close()}),o.addEventListener("close",()=>this.#_()),window.addEventListener("popstate",()=>this.close(),{signal:r});let c=0;return document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?c=Date.now():this.#f.listen({reconnect:Date.now()-c>3e3})},{signal:r}),o}#x(e){for(let[o,r]of Object.entries(this.#s))r.hidden=o!==e;for(let[o,{below:r}]of Object.entries(this.#a))r.hidden=o!==e;let{title:n,isHidden:i}=this.#a[e];this.#o.textContent=n,this.#o.className=`dialog-title${i?" said":""}`,this.#t.classList.toggle("is-list",e==="list"),this.#n.hidden=e==="list",e!=="list"&&this.#k(""),e!=="invoice"&&this.#y.clear()}#k(e){this.#l.textContent=e}#C(e){this.#S=e,clearInterval(this.#T),this.#f.expectFrom(e?.recipient),e&&(this.#T=setInterval(()=>this.#f.listen(),1e4))}#M(){return this.#g??(this.#w?ee():void 0)}async#N({msats:e,comment:n,anonymous:i}){let o=++this.#A;this.#b?.abort();let r=this.#M(),s=()=>o!==this.#A||this.#e.signal.aborted;try{let{target:a,pubkey:c,provider:l}=await this.#p.settled(),h=await this.#u;if(s())return;let u=Oo({target:a,recipient:c,kind:this.#p.event?.kind??a.kind,msats:e,comment:n,relays:h,lnurl:l.lnurl});if(!i&&!this.#g&&this.#M()?.pubkey!==r?.pubkey)throw new R("notSigned");let p;if(i)p=Ho(u);else{this.#h.showProgress(r?.waiting?.());let{signal:m}=this.#E=new AbortController,g=new Promise(w=>m.addEventListener("abort",()=>w(void 0)));p=await Promise.race([zo(u,r,m),g]),p&&!r&&this.#h.showExtension(p.pubkey),p&&this.#g&&!this.#g.pubkey&&(this.#g.pubkey=p.pubkey,this.#h.refresh())}if(!p||s())return;this.#h.showProgress(void 0);let f=await Io(l,p,e);if(s())return;this.#C({bolt11:f.toLowerCase(),providerKey:l.nostrPubkey,recipient:c}),this.#x("invoice"),this.#y.show({bolt11:f,msats:e,payee:l.label}),this.#v()}catch(a){s()||this.#h.showError(ge(a,this.#d))}}#I(e){this.#m.add(e);let n=this.#S;!n||e.invoice!==n.bolt11||e.signer!==n.providerKey||(this.#C(void 0),this.#x("list"),this.#h.reset(),this.#k(this.#d.arrived),this.#m.highlight(e),this.#v())}#v(){!this.#s.send.hidden&&this.#h.focus()||(this.#s.list.hidden?Object.values(this.#s).find(e=>!e.hidden)?.focus():this.#m.element.focus())}#_(){clearInterval(this.#T),clearInterval(this.#P),this.#y.clear(),this.#e.abort(),this.#E?.abort(),this.#b?.abort(),this.#f.close(),this.#i.remove()}};function Rr({label:t,link:e},n=t){return d("a",{href:e,target:"_blank",rel:"noopener noreferrer",title:t},n)}var dn=`/* The widget in somebody else's page. It takes that page's font and text color. */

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
`;var ot=class{#e;#i=new Map;#t=d("ul",{class:"cards",hidden:!0});#n=d("div",{class:"waiting"},d("span"),d("span"));#r=d("p",{hidden:!0});#o=d("span");#l=cr();#s=d("button",{type:"button",class:"more",hidden:!0,onclick:()=>this.#p()},this.#o,this.#l);#a;#d=d("p",{class:"said",role:"status"});element;#c=5;#u;#f;constructor(e){this.#e=e;let{text:n}=e.card;this.#t.setAttribute("aria-label",n.received),this.#t.setAttribute("role","list"),this.#a=d("button",{type:"button",class:"more quiet",hidden:!0,onclick:()=>e.onOpen()},n.openUnverified),this.element=d("div",{},this.#t,this.#n,d("div",{class:"list-foot"},this.#r,this.#s,this.#a),this.#d)}get limit(){return this.#c}update(e){this.#u=e;let{text:n}=this.#e.card,{verified:i,hasUnverified:o,state:r,failure:s}=e,a=i.slice(0,this.#c);this.#m(a);let c=r==="unreachable"||r==="failed",l=r==="unreachable"?n.unreachable:r==="failed"?s:"";this.#t.hidden=a.length===0,this.#n.hidden=a.length>0,r==="loading"?(this.#n.className="waiting",this.#n.replaceChildren(d("span"),d("span"))):a.length>0?this.#n.replaceChildren():c||o?(this.#n.className="message",this.#n.replaceChildren(c?l:n.noneVerified)):this.#n.className!=="empty"&&(this.#n.className="empty",this.#n.replaceChildren(nn(),d("div",{},...on(n)))),this.#r.hidden=!c||a.length===0,this.#r.textContent=this.#r.hidden?"":l;let h=r==="loading",u=this.#s.matches(":focus"),p=r==="unreachable";if(h||(this.#s.hidden=!(p||r==="more"||i.length>a.length)),this.#s.setAttribute("aria-disabled",String(h)),this.#o.textContent=h?n.loading:p?n.retry:n.more,this.#l.toggleAttribute("hidden",h||p),this.#a.hidden=!o||!this.#s.hidden&&a.length>0,h||this.#f===void 0)return;let f=this.#t.children[this.#f];this.#f=void 0,this.#d.textContent=n.showing(a.length),u&&this.#s.hidden&&(f?.querySelector("a")??this.#a).focus()}#p(){let e=this.#u;if(!e||e.state==="loading")return;this.#f=this.#t.childElementCount;let{verified:n,state:i}=e;if(i==="unreachable")return this.#e.onMore();this.#c=Math.min(this.#c,n.length)+10,n.length>this.#c||i==="end"?this.update(e):this.#e.onMore()}#m(e){let n=e.map(i=>this.#i.get(i.id)??this.#h(i));for(let[i,{element:o}]of n.entries()){let r=this.#t.children[i];r!==o&&this.#t.insertBefore(o,r??null)}for(;this.#t.childElementCount>n.length;)this.#t.lastElementChild.remove()}#h(e){let n=new tt(e,this.#e.card);return n.setVerified(!0),this.#i.set(e.id,n),n}};var rt=class{limit=10;element;#e;#i=new Map;constructor(e,n){this.#e=e,this.element=d("button",{type:"button",class:"supporters",hidden:!0,onclick:n})}update({verified:e}){this.element.replaceChildren(...e.slice(0,this.limit).map(n=>this.#t(n)),d("span",{class:"said"},this.#e.text.openList)),this.element.hidden=e.length===0}#t({id:e,sender:n,msats:i}){let o=this.#i.get(e);if(o)return o;let{profiles:r,relays:s,amountColors:a,text:c,signal:l}=this.#e,h=oe(24),u=a&&ft.find(([m])=>i/1e3>=m)?.[1],p=d("span",{class:`chip ${u||""}`},h,Ni(i),d("span",{class:"said"}," sats")),f=m=>{h.alt=m,p.title=m};if(f(n?c.nameless:c.anonymousSender),n){let m=r.watch(n,g=>{f(g.name??c.nameless),X(h,g.picture)});l.addEventListener("abort",m),r.load(n,s)}return this.#i.set(e,p),p}};function Lr(){customElements.get(de)||customElements.define(de,class extends HTMLElement{static observedAttributes=Mi;#e;#i=!1;connectedCallback(){this.#t()}open(t){return this.#i&&this.#n(),this.#e?.open(t)}disconnectedCallback(){this.#t()}attributeChangedCallback(){this.#t()}#t(){this.#i||(this.#i=!0,queueMicrotask(()=>{this.#i&&this.#n()}))}#n(){if(this.#i=!1,this.#e?.close(),this.#e=void 0,!!this.isConnected)try{let t=this.shadowRoot??this.attachShadow({mode:"open"});this.#e=new Ei(this,t,St(this))}catch(t){console.error("[anyzap]",t)}}})}var Ei=class{#e;#i;#t;#n;#r=new AbortController;#o;#l;#s;#a;#d;#c=[];#u;#f=()=>{};#p=new Promise(e=>this.#f=e);#m="loading";#h="";#y=!1;#g;#w=!1;constructor(e,n,i){this.#e=e,this.#i=i,this.#t=Fe(i.lang);let o=this.#n=K(this.#t);this.#s=U(i.relays??[]),this.#l=this.#s.length>0?this.#s:te;let r=e.getAttribute("show"),s=r==="row",a=this.#P(s?o.zapShort:o.zap,r==="button"?i.view:"send"),c=()=>{this.open("list")},l=d("div",{lang:this.#t});r==="button"?l.append(a):s?(this.#o=new rt(this.#T(),c),l.append(d("div",{class:"row"},this.#o.element,a))):(this.#o=new ot({card:this.#T(),onMore:()=>{this.#L()},onOpen:c}),l.append(d("div",{class:"list-head"},d("strong",{},o.received),a),this.#o.element));let h=()=>l.className=`look ${this.#S}${i.theme?" is-named":""}`;h(),l.append(Xt(h)),ze(l,i.color),n.replaceChildren(d("style",{},Qe+Yt+dn),l),this.#o&&this.#A()}close(){this.#r.abort()}open(e=this.#i.view){return new it({...this.#i,view:e},{place:this.#e,onReceipt:n=>this.#R(n)})}get#S(){return this.#i.theme??et(this.#e)}#P(e,n){let i=d("slot"),o=d("span",{},e),r=Ae(),s=()=>{let a=this.#e.textContent?.trim();o.hidden=!!a,r.toggleAttribute("hidden",!!a?.includes("\u26A1"))};return i.addEventListener("slotchange",s),s(),d("button",{type:"button",class:"zap-button",onclick:()=>{this.open(n)}},r,o,i)}#T(){let{client:e,profiles:n}=j(),{signal:i}=this.#r;return fe(this.#i.target).type==="profile"&&(this.#a=new Se(e,this.#l,i)),{profiles:n,relays:this.#s,references:this.#a,checkNames:!1,amountColors:this.#i.amountColors??!0,text:this.#n,language:this.#t,signal:i}}#A(){let e=new IntersectionObserver(n=>{n.some(i=>i.isIntersecting)&&(e.disconnect(),this.#E())},{rootMargin:"200px"});e.observe(this.#e),this.#r.signal.addEventListener("abort",()=>e.disconnect())}#E(){let{client:e,profiles:n}=j(),{signal:i}=this.#r,{target:o,to:r}=this.#i,s=r?ie(r):void 0,a=Je(o,s),c=this.#d=new Ke(e,a,this.#l,l=>this.#R(l));i.addEventListener("abort",()=>c.close()),new ke({client:e,profiles:n,target:a,pubkey:s,relays:this.#s,force:!1,signal:i,listener:{onProvider:(l,h)=>{l&&this.#b({pubkey:h,signer:l.nostrPubkey})},onRelayList:l=>{this.#s.length>0||(this.#a?.addRelays(Ie(l)),c.addRelays(Kt(l))&&(this.#m==="loading"?this.#w=!0:this.#L()))},onError:()=>this.#b(null)}}),this.#L()}#b(e){this.#u=e,this.#f(),this.#k()}async#L(){let e=this.#d,{signal:n}=this.#r;if(!e)return;this.#m="loading",this.#k();let i="more";for(let o=0;o<3&&this.#x.length<=this.#o.limit;o++){if(this.#w=!1,i=await e.loadMore().catch(r=>(this.#h=ge(r,this.#n),"failed")),this.#c.length>0&&await this.#p,n.aborted)return;if(!this.#w&&(i!=="more"||!this.#u))break}this.#m=i==="end"&&this.#w?"more":i,this.#y=!0,this.#k()}#R(e){this.#r.signal.aborted||this.#c.some(({id:n})=>n===e.id)||(this.#c.push(e),this.#c.sort((n,i)=>i.createdAt-n.createdAt),this.#k())}get#x(){let e=this.#u;return e?this.#c.filter(n=>Vt(n,e)):[]}#k(){let e=this.#x;if(!this.#y){if(e.length===0||this.#g)return;this.#g=setTimeout(()=>{this.#y=!0,this.#k()},1500),this.#r.signal.addEventListener("abort",()=>clearTimeout(this.#g));return}this.#o?.update({verified:e,hasUnverified:this.#u!==void 0&&e.length<this.#c.length,state:this.#m,failure:this.#h})}};var Cr=Symbol.for("anyzap");function Uc(t){let e=t.composedPath().find(n=>n instanceof Element&&Ii(n));if(e)try{new it(St(e),{place:e.parentElement??document.body}),t.preventDefault()}catch(n){console.error("[anyzap]",n)}}function Zc(){if(typeof document>"u")return;let t=document;t[Cr]||(t[Cr]=!0,document.addEventListener("click",Uc,{capture:!0}),Lr())}Zc();var $c={otherLanguage:"English",login:"\u30ED\u30B0\u30A4\u30F3",retryLogin:"\u3082\u3046\u4E00\u5EA6\u8A66\u3059",account:t=>t?`\u30A2\u30AB\u30A6\u30F3\u30C8: ${t}`:"\u30A2\u30AB\u30A6\u30F3\u30C8",headline:[["\u4F55\u306B\u3067\u3082"],["Zap\u3067\u304D\u308B","\u30DC\u30BF\u30F3\u3092\u4F5C\u308B\u3002"]],tagline:"ID\u304BURL\u3092\u5165\u308C\u308B\u3068\u3001\u57CB\u3081\u8FBC\u307F\u30B3\u30FC\u30C9\u3068\u30EA\u30F3\u30AF\u304C\u3067\u304D\u307E\u3059\u3002\u30ED\u30B0\u30A4\u30F3\u4E0D\u8981\u3002",source:"GitHub\u3067\u898B\u308B",readme:"\u8A73\u3057\u3044\u4F7F\u3044\u65B9",what:"\u4F55\u306BZap\u3067\u304D\u308B\u3088\u3046\u306B\u3057\u307E\u3059\u304B\uFF1F",whatHint:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3001\u6295\u7A3F\u3001\u8A18\u4E8B\u3001Web\u30DA\u30FC\u30B8\u3001\u30EA\u30EC\u30FC\u306E\u3069\u308C\u3067\u3082\u3001ID\u304BURL\u3092\u305D\u306E\u307E\u307E\u8CBC\u3063\u3066\u304F\u3060\u3055\u3044\u3002",whatLabel:"\u5BFE\u8C61\u306EID\u304BURL",mine:"\u62E1\u5F35\u6A5F\u80FD\u304B\u3089\u81EA\u5206\u306E\u516C\u958B\u9375\u3092\u5165\u308C\u308B",myAccount:"\u81EA\u5206\u306E\u516C\u958B\u9375\u3092\u5165\u308C\u308B",noKey:"\u62E1\u5F35\u6A5F\u80FD\u304B\u3089\u516C\u958B\u9375\u3092\u8AAD\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002",recognized:{profile:"Nostr\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002",event:"Nostr\u306E\u6295\u7A3F\u3067\u3059\u3002",address:"Nostr\u306E\u8A18\u4E8B\u306A\u3069\u3067\u3059\u3002",page:"Web\u30DA\u30FC\u30B8\u3067\u3059\u3002",relay:"Nostr\u306E\u30EA\u30EC\u30FC\u3067\u3059\u3002"},readAs:{profile:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3068\u3057\u3066\u6271\u3046",event:"\u6295\u7A3F\u3068\u3057\u3066\u6271\u3046",address:"\u8A18\u4E8B\u3068\u3057\u3066\u6271\u3046",page:"Web\u30DA\u30FC\u30B8\u3068\u3057\u3066\u6271\u3046",relay:"\u30EA\u30EC\u30FC\u3068\u3057\u3066\u6271\u3046"},looking:"\u540D\u524D\u3092\u8ABF\u3079\u3066\u3044\u307E\u3059...",nameNotFound:"\u3053\u306E\u540D\u524D\u306ENostr\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002npub\u3092\u8CBC\u3063\u3066\u307F\u3066\u304F\u3060\u3055\u3044\u3002",unknown:"\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002npub\u3001note\u3001nevent\u3001naddr\u3001Web\u30DA\u30FC\u30B8\u3084\u30EA\u30EC\u30FC\u306E\u30A2\u30C9\u30EC\u30B9\u3092\u8CBC\u308C\u307E\u3059\u3002",secret:"\u305D\u308C\u306F\u79D8\u5BC6\u9375\u3067\u3059\u3002\u5165\u529B\u6B04\u304B\u3089\u6D88\u3057\u307E\u3057\u305F\u3002\u3069\u3053\u306B\u3082\u9001\u3063\u3066\u3044\u307E\u305B\u3093\u304C\u3001\u79D8\u5BC6\u9375\u306F\u3069\u306E\u30B5\u30A4\u30C8\u306B\u3082\u8CBC\u3089\u306A\u3044\u3067\u304F\u3060\u3055\u3044\u3002\u4F7F\u3046\u306E\u306Fnpub\u3067\u59CB\u307E\u308B\u516C\u958B\u9375\u3067\u3059\u3002",pageScope:"\u3069\u306E\u30DA\u30FC\u30B8\u3078\u306EZap\u306B\u3057\u307E\u3059\u304B\uFF1F",accountScope:"\u4F55\u3078\u306EZap\u306B\u3057\u307E\u3059\u304B\uFF1F",thisPage:"\u4E0A\u306B\u5165\u308C\u305FURL",thisAccount:"\u4E0A\u306B\u5165\u308C\u305F\u30A2\u30AB\u30A6\u30F3\u30C8",eachPage:"\u30B3\u30FC\u30C9\u3092\u8CBC\u3063\u305F\u305D\u308C\u305E\u308C\u306E\u30DA\u30FC\u30B8\uFF08\u30D6\u30ED\u30B0\u5411\u3051\uFF09",eachPageHint:"\u30D6\u30ED\u30B0\u306E\u30C6\u30F3\u30D7\u30EC\u30FC\u30C8\u306B1\u56DE\u8CBC\u308C\u3070\u3001\u8A18\u4E8B\u3054\u3068\u306B\u96C6\u307E\u308A\u307E\u3059\u3002",who:"\u3060\u308C\u304C\u53D7\u3051\u53D6\u308A\u307E\u3059\u304B\uFF1F",whoStart:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3084\u6295\u7A3F\u3078\u306EZap\u306A\u3089\u3001\u7A7A\u306E\u307E\u307E\u3067\u6301\u3061\u4E3B\u306B\u5C4A\u304D\u307E\u3059\u3002Web\u30DA\u30FC\u30B8\u306E\u5834\u5408\u306F\u5FC5\u305A\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoOwner:"\u7A7A\u306E\u307E\u307E\u306A\u3089\u3001\u5BFE\u8C61\u306E\u6301\u3061\u4E3B\u306B\u5C4A\u304D\u307E\u3059\u3002\u5225\u306E\u4EBA\u304C\u53D7\u3051\u53D6\u308B\u3068\u304D\u3060\u3051\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoNeeded:"\u3053\u306E\u30DA\u30FC\u30B8\u3078\u306EZap\u3092\u53D7\u3051\u53D6\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoRelay:"\u7A7A\u306E\u307E\u307E\u306A\u3089\u3001\u30EA\u30EC\u30FC\u304C\u516C\u958B\u3057\u3066\u3044\u308B\u9023\u7D61\u5148\u304C\u5019\u88DC\u306B\u306A\u308A\u307E\u3059\u3002",relayNobody:"\u30EA\u30EC\u30FC\u304B\u3089\u306F\u7BA1\u7406\u8005\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u5206\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002Zap\u3092\u53D7\u3051\u53D6\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoLabel:"\u53D7\u3051\u53D6\u308B\u4EBA\u306E\u516C\u958B\u9375\uFF08npub\uFF09",needed:"\u5FC5\u9808",optional:"\u4EFB\u610F",notAccount:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002npub\u304B\u3001\u540D\u524D@\u30C9\u30E1\u30A4\u30F3\u306E\u5F62\u3067\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",checking:"Zap\u3092\u53D7\u3051\u53D6\u308C\u308B\u304B\u78BA\u8A8D\u3057\u3066\u3044\u307E\u3059...",ready:"Zap\u3092\u53D7\u3051\u53D6\u308C\u307E\u3059\u3002",notReady:"\u3053\u306E\u307E\u307E\u3067\u306FZap\u3092\u53D7\u3051\u53D6\u308C\u307E\u305B\u3093\u3002",fixAddress:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u306E\u6301\u3061\u4E3B\u304C\u3001\u81EA\u5206\u306ENostr\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u306BZap\u5BFE\u5FDC\u306ELightning\u30A2\u30C9\u30EC\u30B9\u3092\u8A2D\u5B9A\u3059\u308B\u3068\u3001\u53D7\u3051\u53D6\u308C\u308B\u3088\u3046\u306B\u306A\u308A\u307E\u3059\u3002",contact:"\u30EA\u30EC\u30FC\u304C\u9023\u7D61\u5148\u3068\u3057\u3066\u516C\u958B\u3057\u3066\u3044\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002\u53D7\u53D6\u4EBA\u306B\u3057\u306A\u3044\u5834\u5408\u3001\u9001\u308B\u4EBA\u306B\u6BCE\u56DE\u78BA\u8A8D\u3057\u3066\u3082\u3089\u3044\u307E\u3059\u3002",adopt:"\u3053\u306E\u4EBA\u3092\u53D7\u53D6\u4EBA\u306B\u3059\u308B",otherAdmin:"\u30EA\u30EC\u30FC\u304C\u516C\u958B\u3057\u3066\u3044\u308B\u7BA1\u7406\u8005\u3068\u306F\u5225\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002\u9001\u308B\u4EBA\u306B\u306F\u305D\u306E\u3053\u3068\u3092\u4F1D\u3048\u3001\u78BA\u8A8D\u3057\u3066\u3082\u3089\u3044\u307E\u3059\u3002",unknownAdmin:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u30EA\u30EC\u30FC\u306E\u7BA1\u7406\u8005\u304B\u3069\u3046\u304B\u3092\u78BA\u304B\u3081\u3089\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u9001\u308B\u4EBA\u306B\u306F\u305D\u306E\u3053\u3068\u3092\u4F1D\u3048\u3001\u78BA\u8A8D\u3057\u3066\u3082\u3089\u3044\u307E\u3059\u3002",look:"\u3069\u3046\u898B\u305B\u307E\u3059\u304B\uFF1F",shows:{list:"\u7E26\u306E\u4E00\u89A7",row:"1\u884C\u306B\u4E26\u3079\u308B",button:"\u30DC\u30BF\u30F3\u3060\u3051"},showHints:{list:"\u5C4A\u3044\u305FZap\u304C\u3001\u30DA\u30FC\u30B8\u306E\u4E2D\u306B\u7E26\u306B\u4E26\u3073\u307E\u3059\u3002",row:"\u4E26\u3093\u3060Zap\u3092\u62BC\u3059\u3068\u3001\u4E00\u89A7\u304C\u30C0\u30A4\u30A2\u30ED\u30B0\u3067\u958B\u304D\u307E\u3059\u3002",button:"\u62BC\u3059\u3068\u3001\u5C4A\u3044\u305FZap\u306E\u4E00\u89A7\u3068\u9001\u308B\u753B\u9762\u304C\u30C0\u30A4\u30A2\u30ED\u30B0\u3067\u958B\u304D\u307E\u3059\u3002"},label:"\u30DC\u30BF\u30F3\u306E\u6587\u5B57",labelHint:(t,e)=>`${e}\u6587\u5B57\u307E\u3067\u3002\u7A7A\u306E\u307E\u307E\u306A\u3089\u300C${t}\u300D\u306B\u306A\u308A\u307E\u3059\u3002`,color:"\u30DC\u30BF\u30F3\u306E\u8272",colorHint:"\u9078\u3070\u306A\u3051\u308C\u3070\u3001\u8CBC\u3063\u305F\u30DA\u30FC\u30B8\u306B\u5408\u308F\u305B\u3066\u9ED2\u304B\u767D\u306B\u306A\u308A\u307E\u3059\u3002",standard:"\u6A19\u6E96\u306B\u623B\u3059",preview:"\u30D7\u30EC\u30D3\u30E5\u30FC",lightPage:"\u660E\u308B\u3044\u30DA\u30FC\u30B8",darkPage:"\u6697\u3044\u30DA\u30FC\u30B8",sample:"\u898B\u672C\u3067\u3059\u30021\u30682\u304C\u6C7A\u307E\u308B\u3068\u3001\u3053\u3053\u306B\u672C\u7269\u304C\u51FA\u307E\u3059\u3002",resultWaiting:"1\u30682\u304C\u6C7A\u307E\u308B\u3068\u3001\u3053\u3053\u306B\u30B3\u30FC\u30C9\u3068\u30EA\u30F3\u30AF\u304C\u51FA\u307E\u3059\u3002",previewHint:"\u672C\u7269\u306E\u30A6\u30A3\u30B8\u30A7\u30C3\u30C8\u3067\u3059\u3002\u652F\u6255\u3046\u3068\u5B9F\u969B\u306B\u5C4A\u304D\u307E\u3059\u3002",previewScope:"\u30D7\u30EC\u30D3\u30E5\u30FC\u3068\u30EA\u30F3\u30AF\u306F\u30011\u3067\u5165\u308C\u305F\u3082\u306E\u5B9B\u3066\u306EZap\u3092\u8868\u793A\u3057\u307E\u3059\u3002",use:"\u4F7F\u3046",code:"\u30B5\u30A4\u30C8\u306B\u8CBC\u308B",codeHint:"HTML\u3092\u8CBC\u308C\u308B\u5834\u6240\u306B\u3001\u3053\u306E\u307E\u307E1\u56DE\u8CBC\u3063\u3066\u304F\u3060\u3055\u3044\u3002",copy:"\u30B3\u30D4\u30FC",copied:"\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F",copyFailed:"\u30B3\u30D4\u30FC\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F",link:"\u30EA\u30F3\u30AF\u304BQR\u3067\u914D\u308B",linkHint:"\u30B5\u30A4\u30C8\u304C\u306A\u304F\u3066\u3082\u4F7F\u3048\u307E\u3059\u3002\u958B\u3044\u305F\u30DA\u30FC\u30B8\u306E\u30DC\u30BF\u30F3\u304B\u3089\u9001\u308C\u307E\u3059\u3002\u30DC\u30BF\u30F3\u306E\u6587\u5B57\u3068\u8272\u3082\u3001\u3053\u3053\u3067\u9078\u3093\u3060\u3082\u306E\u306B\u306A\u308A\u307E\u3059\u3002",openLink:"\u958B\u304F",saveQr:"QR\u3092\u753B\u50CF\u3067\u4FDD\u5B58",linkLabel:"\u30EA\u30F3\u30AF",by:"\u4F5C\u3063\u305F\u4EBA:",ownZaps:"anyzap\u306B\u5C4A\u3044\u305FZap",ownZapsHint:"\u3053\u306E\u30A6\u30A3\u30B8\u30A7\u30C3\u30C8\u305D\u306E\u3082\u306E\u3078\u306E\u5FDC\u63F4\u3067\u3059\u3002",zapUs:"anyzap\u306BZap\u3092\u9001\u308B",zapFor:"Zap\u306E\u5B9B\u5148",recipient:"\u53D7\u3051\u53D6\u308B\u4EBA",badLink:"\u3053\u306E\u30EA\u30F3\u30AF\u306F\u6B63\u3057\u304F\u306A\u3044\u304B\u3001\u9014\u4E2D\u3067\u5207\u308C\u3066\u3044\u307E\u3059\u3002\u9001\u3063\u3066\u304F\u308C\u305F\u4EBA\u306B\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",makeYours:"\u81EA\u5206\u306E\u30EA\u30F3\u30AF\u3092\u4F5C\u308B"},Dc={otherLanguage:"\u65E5\u672C\u8A9E",login:"Log in",retryLogin:"Try again",account:t=>t?`Account: ${t}`:"Account",headline:[["Make anything"],["zappable."]],tagline:"Enter an ID or URL to get embed code and a link. No login.",source:"View on GitHub",readme:"Documentation",what:"What should people zap?",whatHint:"An account, a post, an article, a web page or a relay. Paste its ID or address as it is.",whatLabel:"ID or address of the target",mine:"Fill in my npub from the extension",myAccount:"Fill in my npub",noKey:"Couldn't read your public key from the extension.",recognized:{profile:"This is a Nostr account.",event:"This is a Nostr post.",address:"This is an article or the like on Nostr.",page:"This is a web page.",relay:"This is a Nostr relay."},readAs:{profile:"Use the account instead",event:"Use the post instead",address:"Use the article instead",page:"Use the web page instead",relay:"Use it as a relay instead"},looking:"Looking up the name...",nameNotFound:"Couldn't find a Nostr account with this name. Try pasting the npub.",unknown:"Couldn't read this. You can paste an npub, note, nevent or naddr, or the address of a web page or relay.",secret:"That is a secret key. It was removed from the field and sent nowhere, but never paste it into any site. What you need is the public key, which starts with npub.",pageScope:"Which page are the Zaps for?",accountScope:"What are the Zaps for?",thisPage:"The address entered above",thisAccount:"The account entered above",eachPage:"Each page that has the code (for blogs)",eachPageHint:"Paste it once into a blog's template, and every article collects its own Zaps.",who:"Who receives the Zaps?",whoStart:"Leave this empty for an account or a post, and its owner receives the Zaps. A web page always needs it.",whoOwner:"Leave this empty, and the owner receives the Zaps. Fill it in only if somebody else should.",whoNeeded:"Enter the account that receives the Zaps for this page.",whoRelay:"If this stays empty, the contact that the relay names is suggested.",relayNobody:"The relay doesn't say who runs it. Enter the account that receives the Zaps.",whoLabel:"Public key of the recipient (npub)",needed:"Required",optional:"Optional",notAccount:"This isn't an account. Enter an npub, or a name like name@domain.",checking:"Checking whether Zaps can be received...",ready:"Ready to receive Zaps.",notReady:"Zaps can't be received yet.",fixAddress:"The owner of this account can change that by adding a Lightning address that supports Zaps to their Nostr profile.",contact:"The relay names this account as its contact. Unless you make it the recipient, everyone who sends a Zap has to confirm it.",adopt:"Make this the recipient",otherAdmin:"This isn't the administrator that the relay names. Everyone who sends a Zap is told so, and has to confirm it.",unknownAdmin:"It couldn't be checked whether this account runs the relay. Everyone who sends a Zap is told so, and has to confirm it.",look:"How should it look?",shows:{list:"A list",row:"One row",button:"Button only"},showHints:{list:"Received Zaps are listed in the page itself.",row:"Pressing the Zaps opens the whole list in a dialog.",button:"Pressing it opens a dialog with the received Zaps and the form to send one."},label:"Text of the button",labelHint:(t,e)=>`Up to ${e} characters. If this stays empty, it says \u201C${t}\u201D.`,color:"Color of the button",colorHint:"Unless you choose one, it is black or white, whichever fits the page.",standard:"Reset",preview:"Preview",lightPage:"Light page",darkPage:"Dark page",sample:"This is an example. The real one appears here after steps 1 and 2.",resultWaiting:"The code and the link appear here after steps 1 and 2.",previewHint:"This is the real widget. A payment really arrives.",previewScope:"The preview and the link show Zaps for what you entered in step 1.",use:"Use it",code:"Put it on a site",codeHint:"Paste this once, anywhere that takes HTML.",copy:"Copy",copied:"Copied!",copyFailed:"Couldn't copy",link:"Share a link or QR code",linkHint:"Works without a site. It opens a page with a button to send a Zap, in the text and color that you chose.",openLink:"Open",saveQr:"Save the QR code",linkLabel:"Link",by:"Created by",ownZaps:"Zaps for anyzap",ownZapsHint:"They support the widget itself.",zapUs:"Zap anyzap",zapFor:"Zap for",recipient:"Who receives it",badLink:"This link isn't valid, or a part of it is missing. Ask whoever sent it to you.",makeYours:"Make your own link"},Te=t=>({en:Dc,ja:$c})[t];var hn=class{#e=Gt();#i=oe(32);element=d("button",{type:"button",class:"login",onclick:()=>{this.#l()}});#t;#n="";#r=!1;#o;constructor(e){this.#t=e,Ze(()=>this.#s()),this.#s()}set language(e){this.#t=e,this.#a()}async#l(){if(this.element.getAttribute("aria-busy")!=="true"){this.element.setAttribute("aria-busy","true"),this.#e.look={language:this.#t,theme:"light"};try{await this.#e.open(),this.#r=!1}catch{this.#r=!0}this.element.removeAttribute("aria-busy"),this.#a()}}#s(){this.#o?.(),this.#o=void 0,this.#n="",X(this.#i,void 0);let e=ee()?.pubkey;if(e){let{profiles:n}=j();this.#o=n.watch(e,({name:i,picture:o})=>{this.#n=i??"",X(this.#i,o),this.#a()}),n.load(e)}this.#a()}#a(){let{login:e,account:n,retryLogin:i}=Te(this.#t),o=ee()!==void 0;this.element.classList.toggle("has-picture",o),o?this.element.setAttribute("aria-label",n(this.#n)):this.element.removeAttribute("aria-label"),this.element.title=o?n(this.#n):"",this.element.replaceChildren(o?this.#i:this.#r?i:e)}};var qc=/(?:npub|nprofile|note|nevent|naddr)1[02-9ac-hj-np-z]{20,}/i,Pr=String.raw`(?:[\p{L}\p{N}-]+\.)+[\p{L}\p{N}-]{2,}(?::\d+)?`,Vc=new RegExp(`^${Pr}(?:[/?#]\\S*)?$`,"u"),Wc=new RegExp(`^([\\w.+-]+)@(${Pr})$`,"u");function Nr(t){let e=t.trim();if(/(?:nsec|ncryptsec)1/i.test(e))return"secret";let n=/^https?:/i.test(e)?e:Vc.test(e)?`https://${e}`:void 0;if(n){let r=un(n);if(!r)return"unknown";let s=e.match(qc)?.[0],a=s&&un(s);if(a)return{...a,other:r};let c=new URL(n),l=c.pathname==="/"&&!c.search?un(`wss://${c.host}`):void 0;return{...r,other:l}}let[,i,o]=e.match(Wc)??[];return i&&o?{name:i,domain:o}:un(e)??"unknown"}function un(t){try{let{type:e}=fe(t);return{id:t.replace(/^nostr:/i,""),type:e}}catch{return}}async function Br(t,e,n){let i=new URL(`https://${e}/.well-known/nostr.json`);i.searchParams.set("name",t.toLowerCase());try{let o=await fetch(i,{signal:n,credentials:"omit"}),{names:r}=await o.json(),s=r?.[t.toLowerCase()]??r?.[t];return typeof s=="string"&&/^[0-9a-f]{64}$/i.test(s)?s.toLowerCase():void 0}catch{return}}var jc=300,Fc=[0,300,1e3,3e3],Et=class{#e;#i;#t;#n=d("span",{class:"need",hidden:!0});#r=d("span");#o=d("button",{type:"button",class:"link-button",hidden:!0});element;#l;#s;constructor(e){this.#e=e;let{label:n,placeholder:i}=e;this.#i=d("input",{type:"text",placeholder:i,autocomplete:"off",autocapitalize:"off",spellcheck:!1}),this.#t=d("button",{type:"button",hidden:!0,onclick:()=>this.#d()}),this.element=d("div",{class:"field"},d("label",{},d("span",{class:"field-label"},n,this.#n),this.#i),this.#t,d("p",{class:"status",role:"status"},this.#r," ",this.#o)),this.#i.addEventListener("input",()=>{clearTimeout(this.#l),this.#l=setTimeout(()=>this.#u(),jc)}),this.#a(),Ze(()=>this.#a());for(let o of Fc)setTimeout(()=>this.#a(),o)}#a(){let{mine:e,myAccount:n}=this.#e.text,i=ee();this.#t.textContent=i?n:e,this.#t.hidden=!i&&!window.nostr?.getPublicKey}setNeed(e){let{needed:n,optional:i}=this.#e.text;this.#n.hidden=e===void 0,this.#n.textContent=e?n:i,this.#n.classList.toggle("is-needed",e===!0),this.#i.setAttribute("aria-required",String(e===!0))}get value(){return this.#i.value}set(e){this.#i.value=e,this.#u()}async#d(){try{this.set(V(ee()?.pubkey??await window.nostr.getPublicKey()))}catch{this.#c(this.#e.text.noKey,"bad")}}#c(e,n=""){this.#r.textContent=e,this.#r.className=n,this.#o.hidden=!0}#u(){clearTimeout(this.#l),this.#s?.abort();let{text:e,accountsOnly:n,onRead:i}=this.#e;if(!this.#i.value.trim()){this.#c(""),i(void 0);return}let o=Nr(this.#i.value);o==="secret"?(this.#i.value="",this.#c(e.secret,"bad"),i(void 0)):o==="unknown"?(this.#c(n?e.notAccount:e.unknown,"bad"),i(void 0)):"name"in o?this.#f(o.name,o.domain):this.#p(o,o.other)}async#f(e,n){let{text:i,onRead:o}=this.#e,{signal:r}=this.#s=new AbortController;this.#c(i.looking),o(void 0);let s=await Br(e,n,r);r.aborted||(s?this.#p({id:V(s),type:"profile"}):this.#c(i.nameNotFound,"bad"))}#p(e,n){let{text:i,accountsOnly:o,onRead:r}=this.#e;if(o){if(e.type!=="profile"){this.#c(i.notAccount,"bad"),r(void 0);return}this.#c(""),r({...e,id:V(ie(e.id))});return}this.#c(i.recognized[e.type],"good"),n&&(this.#o.textContent=i.readAs[n.type],this.#o.onclick=()=>this.#p(n,e),this.#o.hidden=!1),r(e)}};var st=class{#e;#i;#t=oe(44);#n=d("a",{class:"person-name",target:"_blank",rel:"noopener noreferrer"});#r=d("div",{class:"person-id"});#o=d("div",{class:"person-id"});#l=d("div",{class:"person",hidden:!0},this.#t,d("div",{},this.#n,this.#o,this.#r));#s=d("p",{class:"status",role:"status"});element=d("div",{},this.#l,this.#s);#a;constructor(e,n){this.#e=e,this.#i=n}say(e){this.#a?.abort(),this.#l.hidden=!0,this.#d("",e)}check(e,n,i,o={}){this.#a?.abort();let r=this.#a=new AbortController,{signal:s}=r,{client:a,profiles:c}=j(),l=n?ie(n):void 0,h,u=(f,m)=>{let g=V(f);this.#n.textContent=m?.name??this.#i.nameless,this.#n.title=m?.name??"",this.#n.href=`https://njump.me/${g}`,this.#r.textContent=ye(g),X(this.#t,m?.picture),this.#l.hidden=!1},p;this.#l.hidden=!0,this.#o.textContent="",this.#d("",this.#e.checking),new ke({client:a,profiles:c,target:Je(e,l),pubkey:l,relays:i,force:!0,signal:s,listener:{onPubkey:f=>p=f,onProfile:(f,m)=>{u(m,f),h!==m&&(h=m,o.onFound?.(m))},onProvider:f=>{this.#o.textContent=f?.label??"",f?this.#d("good",this.#e.ready):this.#d("",this.#e.checking)},onDoubt:f=>o.onDoubt?.(f),onError:f=>{p&&!h&&u(p);let{notReady:m,fixAddress:g}=this.#e,w=f instanceof R&&["noAddress","zapsUnsupported"].includes(f.code);this.#d("bad",[m,ge(f,this.#i),w?g:""].join(" ")),f instanceof R&&["noRelayContact","relayUnreachable"].includes(f.code)&&o.onNobody?.()}}})}#d(e,n){this.#s.className=`status ${e}`,this.#s.textContent=n}};var Mr="http://www.w3.org/2000/svg",Kc={ja:[[1e4,"\u3081\u3061\u3083\u304F\u3061\u3083\u52A9\u304B\u308A\u307E\u3057\u305F\uFF01"],[1e3,"\u3044\u3064\u3082\u898B\u3066\u307E\u3059\u3001\u5FDC\u63F4\u3057\u3066\u307E\u3059\uFF01"],[21,"\u30CA\u30A4\u30B9\u26A1"]],en:[[1e4,"This helped so much!"],[1e3,"Love your work, keep it up!"],[21,"Nice \u26A1"]]};function Ir(t,e,n,i){let o=K(e),r={profiles:j().profiles,relays:[],checkNames:!1,amountColors:!0,text:o,language:e,signal:new AbortController().signal},s=Kc[e].map(([p,f],m)=>({id:String(m),createdAt:Math.floor(Date.now()/1e3)-60*(3+m*50),signer:"",comment:f,msats:p*1e3,invoice:"",recipient:""})),a=t==="row"?o.zapShort:o.zap,c=d("span",{class:"zap-button"},Ae(),n||a),l=d("div",{});if(t==="button")l.append(c);else{let p=t==="row"?new rt(r,()=>{}):new ot({card:r,onMore(){},onOpen(){}});p.update({verified:s,hasUnverified:!1,state:"end",failure:""});let f=t==="list"?d("div",{class:"list-head"},d("strong",{},o.received),c):void 0;l.append(...f?[f,p.element]:[d("div",{class:"row"},p.element,c)])}let h=d("div",{class:"sample"});h.inert=!0;let u=()=>l.className=`look ${h.isConnected?et(h):"dark"}`;return u(),requestAnimationFrame(u),l.append(Xt(u)),ze(l,i),h.attachShadow({mode:"open"}).append(d("style",{},Qe+dn),l),h}function _r(t){let e=document.createElementNS(Mr,"svg");e.setAttribute("viewBox","0 0 72 48"),e.setAttribute("aria-hidden","true");let n={list:[[8,6,56,10,"#d00000"],[8,19,56,10,"#ffb300"],[8,32,56,10,"#1565c0"]],row:[[3,18,16,12,"#d00000"],[22,18,16,12,"#ffb300"],[43,18,26,12,"#0f0f0f"]],button:[[20,17,32,14,"#0f0f0f"]]};for(let[i,o,r,s,a]of n[t]){let c=document.createElementNS(Mr,"rect");for(let[l,h]of Object.entries({x:i,y:o,width:r,height:s,fill:a,rx:2}))c.setAttribute(l,String(h));e.append(c)}return e}var Gc=8,fn=30,Yc="https://cdn.jsdelivr.net/npm/anyzap@1";function kt(t){let{id:e,npub:n,relays:i,color:o,perPage:r,show:s}=t;return{target:r?"page":e,...n&&{to:n},...i.length>0&&{relays:i.join(",")},...s!=="list"&&{show:s},...o&&{color:o}}}function Hr(t){return[`<any-zap
${Object.entries(kt(t)).map(([n,i])=>`  ${n}="${Or(i)}"`).join(`
`)}>${Or(t.label??"")}</any-zap>`,`<script src="${Yc}" async><\/script>`].join(`
`)}var Or=t=>t.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function pn(t){let e=t.replace(/(?![\u200c\u200d\ufe0e\ufe0f])[\p{DI}\p{Cs}]/gu,"").replace(/[\s\p{Cc}]+/gu," ").replace(new RegExp("(\\p{M}{3})\\p{M}+","gu"),"$1").trim().slice(0,fn).replace(new RegExp("\\p{Cs}$","u"),"").trim();return/[\p{L}\p{N}\p{P}\p{S}]/u.test(e)?e:void 0}function zr(t,{id:e,npub:n,relays:i,color:o,label:r}){let s=new URLSearchParams({target:e});n&&s.set("to",n),i.length>0&&s.set("relays",i.join(",")),o&&s.set("color",o.slice(1)),r&&s.set("label",r);let a=new URL(t);return a.hash=s.toString().replaceAll("%3A",":").replaceAll("%2F","/").replaceAll("%2C",","),a.href}function Ur(t){let e=new URLSearchParams(t.replace(/^#/,"")),n=e.get("target")??"",i=e.get("to")??void 0;try{let{type:r}=fe(n);if(i===void 0&&r==="page")return;i!==void 0&&ie(i)}catch{return}let o=e.get("color")??"";return{id:n,npub:i,relays:U((e.get("relays")??"").split(","),{publicOnly:!0}).slice(0,Gc),color:/^[0-9a-f]{6}$/i.test(o)?`#${o}`:void 0,label:pn(e.get("label")??"")}}var Zr="#0f0f0f",$r=["list","row","button"],Xc=300,Jc=2e3,Re=1024,mn=class{#e;#i;#t;#n;#r;#o=d("fieldset",{hidden:!0});#l=d("div",{class:"note",hidden:!0});#s=d("p",{class:"hint"});#a=d("input",{type:"color",value:Zr});#d=d("button",{type:"button",class:"link-button",hidden:!0});#c=d("span",{class:"hint"});#u=d("input",{type:"text",maxLength:fn});#f;#p;#m;#h=d("div",{class:"stage-page"});#y;#g;#w=d("code");#S;#P=d("a",{class:"button",target:"_blank",rel:"noopener"});#T=d("p",{class:"hint",role:"status"});#A=d("div",{class:"qr"});element;#E;#b;#L=!1;#R=!1;#x=!1;#k="list";#C;#M="";#N;constructor(e,n){let i=this.#e=Te(e);this.#i=n,this.#m=e,this.#t=new st(i,K(e)),this.#S=d("input",{type:"text",readOnly:!0,label:i.linkLabel}),this.#n=new Et({text:i,label:i.whatLabel,placeholder:"npub1... / https://... / wss://...",onRead:o=>{this.#E=o,this.#x=!1,this.#R=!1,this.#Z(),this.#B()}}),this.#r=new Et({text:i,label:i.whoLabel,placeholder:"npub1... / name@domain",accountsOnly:!0,onRead:o=>{this.#b=o?.id,this.#L=!o&&this.#r.value.trim()!=="",this.#B()}}),this.#g=d("p",{class:"hint",hidden:!0},i.previewScope),this.#y=d("p",{class:"hint"}),this.#f=d("p",{class:"hint waiting"},i.resultWaiting),this.#p=this.#_(),this.element=d("div",{class:"setup"},d("div",{class:"steps"},ki("1",i.what,d("p",{class:"hint"},i.whatHint),this.#n.element,this.#o),ki("2",i.who,this.#s,this.#r.element,this.#t.element,this.#l),this.#I()),this.#v(),d("div",{class:"results"},d("h2",{class:"said"},i.use),this.#f,this.#p)),this.#B()}restore(e){this.#u.value=e.#u.value,this.#a.value=e.#a.value,this.#C=e.#C,this.#n.set(e.#n.value),this.#r.set(e.#r.value);for(let n of["kind","scope","page"]){let i=r=>[...r.element.querySelectorAll(`input[name="${n}"]`)],o=i(this)[i(e).findIndex(({checked:r})=>r)];o&&(o.checked=!0,o.dispatchEvent(new Event("change")))}e.#t.say("")}#I(){let{look:e,shows:n,label:i,color:o,colorHint:r,standard:s}=this.#e,a=Si("kind",$r.map(l=>[n[l],l]),"list",l=>{this.#k=l,this.#B()});a.forEach((l,h)=>l.append(_r($r[h]))),this.#u.addEventListener("input",()=>this.#B()),this.#a.addEventListener("input",()=>{this.#C=this.#a.value,this.#B()});let c=()=>{this.#a.value=Zr,this.#C=void 0,this.#B()};return this.#d.textContent=s,this.#d.addEventListener("click",()=>{this.#a.focus(),c()}),ki("3",e,d("fieldset",{class:"kinds"},d("legend",{class:"said"},e),...a),this.#T,d("label",{class:"field"},d("span",{class:"field-label"},i),this.#u,this.#c),d("div",{class:"field"},d("label",{},d("span",{class:"field-label"},o),this.#a),this.#d,d("p",{class:"hint"},r)))}#v(){let{preview:e,lightPage:n,darkPage:i}=this.#e,o=Si("page",[[n,!1],[i,!0]],!0,r=>{this.#h.classList.toggle("is-light",!r)});return d("div",{class:"stage"},d("div",{class:"stage-inside"},d("div",{class:"stage-head"},d("h2",{},e),d("fieldset",{class:"pages"},d("legend",{class:"said"},e),...o)),this.#h,this.#y,this.#g))}#_(){let e=this.#e;return this.#S.addEventListener("focus",()=>this.#S.select()),this.#P.textContent=e.openLink,d("div",{hidden:!0},d("section",{},d("h3",{},e.code),d("p",{class:"hint"},e.codeHint),d("pre",{tabIndex:0},this.#w),this.#O("main-button",()=>this.#w.textContent??"")),d("section",{},d("h3",{},e.link),d("p",{class:"hint"},e.linkHint),d("div",{class:"field-row"},this.#S,this.#P),this.#O("main-button",()=>this.#S.value),this.#A,d("button",{type:"button",onclick:()=>this.#j()},e.saveQr)))}#O(e,n){let{copy:i,copied:o,copyFailed:r}=this.#e,s=d("button",{type:"button",class:e},i);return s.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(n()),s.textContent=o}catch{s.textContent=r}setTimeout(()=>s.textContent=i,Jc)}),s}#Z(){let{pageScope:e,accountScope:n,thisPage:i,thisAccount:o,eachPage:r,eachPageHint:s}=this.#e,a=this.#E?.type;if(this.#o.hidden=a!=="profile"&&a!=="page",this.#o.hidden)return;let c=a==="page",l=[[c?i:o,!1],[r,!0]];this.#o.replaceChildren(d("legend",{},c?e:n),...Si("scope",l,this.#x,h=>{this.#x=h,this.#B()}),d("p",{class:"hint"},s))}get#H(){return!this.#L&&(this.#b!==void 0||!this.#z)}get#z(){return this.#R||this.#E?.type==="page"}get#$(){let e=this.#E;if(!e||!this.#H)return;let n=this.#x&&e.type==="profile"?V(ie(e.id)):void 0;return{id:e.id,npub:this.#b??n,relays:[],color:this.#C,perPage:this.#x,show:this.#k,label:pn(this.#u.value)}}#B(){this.#r.setNeed(this.#E&&this.#z),this.#s.textContent=this.#D(),this.#V();let{zap:e,zapShort:n}=K(this.#m);this.#T.textContent=this.#e.showHints[this.#k],this.#c.textContent=this.#e.labelHint(this.#k==="row"?n:e,fn),this.#d.hidden=this.#C===void 0;let i=this.#$;if(this.#f.hidden=i!==void 0,this.#p.hidden=i===void 0,clearTimeout(this.#N),this.#y.textContent=i?this.#e.previewHint:this.#e.sample,!i){this.#g.hidden=!0,this.#h.replaceChildren(Ir(this.#k,this.#m,pn(this.#u.value),this.#C));return}this.#g.hidden=!i.perPage,this.#w.textContent=Hr(i);let o=zr(this.#i,this.#U(i));o!==this.#S.value&&(this.#S.value=o,this.#P.href=o,this.#A.replaceChildren(en(o))),this.#N=setTimeout(()=>this.#q(i),Xc)}#D(){let{whoStart:e,whoNeeded:n,whoRelay:i,whoOwner:o,relayNobody:r}=this.#e;if(this.#R)return r;switch(this.#E?.type){case void 0:return e;case"page":return n;case"relay":return i;default:return o}}#U(e){return{...e,npub:this.#b}}#q(e){let n=this.#h.querySelector(de)??document.createElement(de),i={...kt({...this.#U(e),perPage:!1}),lang:this.#m};for(let r of n.getAttributeNames())r in i||n.removeAttribute(r);for(let[r,s]of Object.entries(i))n.getAttribute(r)!==s&&n.setAttribute(r,s);let o=e.label??"";n.textContent!==o&&(n.textContent=o),n.isConnected||this.#h.replaceChildren(n)}#V(){let e=this.#E,n=this.#H?e?.id??this.#b:void 0,i=n?`${n} ${this.#b??""}`:"";if(n||this.#t.say(""),i===this.#M||(this.#M=i,this.#l.hidden=!0,!n))return;let o=!1;this.#t.check(n,this.#b,[],{onDoubt:r=>{o=r==="contact";let{otherAdmin:s,unknownAdmin:a}=this.#e,c=r==="otherAdmin"?s:r==="unknownAdmin"?a:void 0;c&&(this.#l.replaceChildren(d("p",{},c)),this.#l.hidden=!1)},onNobody:()=>{this.#R=!0,this.#B()},onFound:r=>{o&&this.#W(V(r))}})}#W(e){let{contact:n,adopt:i}=this.#e,o=()=>this.#r.set(e);this.#l.replaceChildren(d("p",{},n),d("button",{type:"button",onclick:o},i)),this.#l.hidden=!1}#j(){let e=this.#A.querySelector("svg");if(!e)return;let n=new Image;n.onload=()=>{let o=d("canvas",{width:Re,height:Re}),r=o.getContext("2d");r.fillStyle="#fff",r.fillRect(0,0,Re,Re),r.imageSmoothingEnabled=!1,r.drawImage(n,0,0,Re,Re),d("a",{href:o.toDataURL("image/png"),download:"zap-qr.png"}).click()};let i=e.cloneNode(!0);i.setAttribute("width",String(Re)),i.setAttribute("height",String(Re)),n.src=`data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(i))}`}};function ki(t,e,...n){return d("section",{},d("h2",{},d("span",{class:"number"},t),e),...n)}function Si(t,e,n,i){return e.map(([o,r])=>{let s=d("input",{type:"radio",name:t,checked:r===n});return s.addEventListener("change",()=>i(r)),d("label",{class:"choice"},s,d("span",{},o))})}function Dr(t,e,n){let i=Te(t),o=Ur(e),r=d("p",{class:"make-yours"},d("a",{href:n.href},i.makeYours));if(!o)return{element:d("section",{class:"share"},d("p",{role:"alert"},i.badLink),r),close(){}};let{id:s,npub:a,relays:c}=o,l=new AbortController,{type:h,label:u,link:p}=fe(s),f=d("a",{class:"share-target",href:p,target:"_blank",rel:"noopener noreferrer"},u);(h==="event"||h==="address")&&Qc(o,f,l.signal);let m=new st(i,K(t)),g=d("p",{class:"note",hidden:!0});m.check(s,a,c,{onDoubt:C=>{C!=="otherAdmin"&&C!=="unknownAdmin"||(g.textContent=K(t).doubts[C],g.hidden=!1)}});let w=document.createElement(de),_=kt({...o,perPage:!1,show:"list"});for(let[C,Z]of Object.entries(_))w.setAttribute(C,Z);return w.setAttribute("lang",t),w.textContent=o.label??"",{element:d("section",{class:"share"},d("h2",{},i.zapFor),f,d("h2",{},i.recipient),m.element,g,w,r),close(){l.abort()}}}function Qc({id:t,relays:e},n,i){let{eventId:o,address:r,relayHints:s}=Xe(t),a=U(s,{publicOnly:!0}).slice(0,3),c=U([...e.length>0?e:te,...a]);new Se(j().client,c,i).watch(o??r,h=>n.textContent=h.text)}var Ti=document.querySelector("main"),at=Ti.dataset.page==="share",Ai=new URL(at?"../":"./",document.location.href.replace(/[?#].*/,"")),qr="https://github.com/Lokuyow/anyzap",Wr=Fe(void 0),Vr=new hn(Wr),gn,bn;function jr(t){let e=Te(t);document.documentElement.lang=t,Vr.language=t;let n=t==="ja"?"en":"ja",i={target:"_blank",rel:"noopener"};gn?.close(),gn=void 0;let o;if(at)gn=Dr(t,document.location.hash,Ai),o=gn.element;else{let c=bn;bn=new mn(t,new URL("zap/",Ai)),c&&bn.restore(c),o=bn.element}let r=d("nav",{},d(at?"h1":"span",{class:"brand"},d("a",{href:Ai.href},"anyzap")),d("div",{class:"bar-end"},d("button",{type:"button",class:"link-button",lang:n,onclick:()=>jr(n)},e.otherLanguage),Vr.element)),s=at?d("header",{class:"slim"},r):d("header",{},r,d("h1",{},...e.headline.flatMap(el)),d("p",{},e.tagline));if(Ti.replaceChildren(s,o),at)return;let a=document.createElement("any-zap");for(let[c,l]of Object.entries(tl))a.setAttribute(c,l);a.setAttribute("lang",t),a.setAttribute("heading",e.ownZaps),a.textContent=e.zapUs,Ti.append(d("div",{class:"own-zaps"},d("section",{},d("h2",{},e.ownZaps),d("p",{class:"hint"},e.ownZapsHint),a)),d("footer",{},d("p",{},d("a",{href:qr,...i},e.source)," \u30FB ",d("a",{href:`${qr}#readme`,...i},e.readme)),d("p",{},`${e.by} `,d("a",{href:"https://lokuyow.github.io/",...i},"Lokuyow"))))}function el(t){return[d("span",{},...t.flatMap((e,n)=>n>0?[d("wbr"),e]:[e]))," "]}var tl={show:"row",target:"https://lokuyow.github.io/anyzap/",to:"npub1a3pvwe2p3v7mnjz6hle63r628wl9w567aw7u23fzqs062v5vqcqqu3sgh3"};jr(Wr);at&&window.addEventListener("hashchange",()=>document.location.reload());})();
