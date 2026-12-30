/*! anyzap | MIT License | (c) 2024 Lokuyow | https://github.com/Lokuyow/anyzap
Includes parts of nostr-components (MIT, (c) 2025 saiy2k), and the libraries named in THIRD_PARTY_LICENSES.txt */
"use strict";(()=>{function d(t,e={},...n){let i=document.createElement(t),{class:r,label:o,...s}=e;return r&&(i.className=r),o&&i.setAttribute("aria-label",o),Object.assign(i,s),i.append(...n.filter(a=>a!==void 0)),i}var Ji=new Intl.NumberFormat(void 0,{numberingSystem:"latn"}),Rs=Ji.formatToParts(1e6).find(({type:t})=>t==="group")?.value??",",oe=t=>Ji.format(t);function Qi(t){let e=t.normalize("NFKC").replaceAll(Rs,"").replace(/\s/g,"");return/^\d+$/.test(e)?Number(e):NaN}var J=t=>String(t)==="1"?"sat":"sats",bt=t=>oe(Math.floor(t/1e3)),Ls=[["year",365*24*3600],["month",720*3600],["day",24*3600],["hour",3600],["minute",60]];function er(t,e){let n=Math.max(0,Date.now()/1e3-t),[i,r]=Ls.find(([,s])=>n>=s)??["second",1];return new Intl.RelativeTimeFormat(e,{style:"short",numeric:"auto"}).format(i==="second"?0:-Math.floor(n/r),i)}function je(t){if(t)try{let e=new URL(t);return e.protocol==="https:"||e.protocol==="http:"?e.href:void 0}catch{return}}function Bn(t){let[e=0,n=0,i=0]=t.map(r=>r<=.04045?r/12.92:((r+.055)/1.055)**2.4);return .2126*e+.7152*n+.0722*i}var Cs=.179;function Ke(t,e){let n=e?.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i)?.[1];if(!n)return;let i=n.length===3?[...n].map(o=>o+o).join(""):n,r=Bn([0,2,4].map(o=>parseInt(i.slice(o,o+2),16)/255));t.style.setProperty("--button",`#${i}`),t.style.setProperty("--on-button",r>Cs?"#000":"#fff"),t.style.setProperty("--bolt","currentColor")}var pe="any-zap",tr=["target","to","relays","show","view","heading","color","theme","amount-colors","anonymous","lang"];function nr(t){return t.localName!==pe&&t.hasAttribute("data-anyzap-target")}function Ot(t){let e=t.localName===pe,n=a=>ir(t,e?a:`data-anyzap-${a}`),i=n("target");if(!i)throw new Error("The element names nothing to zap");let r=n("view"),o=n("theme"),s=t.getAttribute(e?"anonymous":"data-anyzap-anonymous");return{target:i==="page"?Ns():i,to:n("to"),relays:n("relays")?.split(","),heading:n("heading"),view:Ps(r)?r:"send",amountColors:n("amount-colors")!=="false",anonymous:s!==null&&s!=="false",lang:n("lang"),color:n("color"),theme:o==="light"||o==="dark"?o:void 0,login:On(t)}}var On=t=>ir(t,t.localName===pe?"login":"data-anyzap-login")!=="false",ir=(t,e)=>t.getAttribute(e)?.trim()||void 0,Ps=t=>t==="list"||t==="send";function Ns(){return[document.querySelector('link[rel="canonical"][href]')?.href,document.querySelector('meta[property="og:url"]')?.content].map(je).find(e=>e!==void 0)??document.location.href}function Hn(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"}function Ge(t,e=""){if(!Number.isSafeInteger(t)||t<0){let n=e&&`"${e}" `;throw new Error(`${n}expected integer >= 0, got ${t}`)}}function U(t,e,n=""){let i=Hn(t),r=t?.length,o=e!==void 0;if(!i||o&&r!==e){let s=n&&`"${n}" `,a=o?` of length ${e}`:"",c=i?`length=${r}`:`type=${typeof t}`;throw new Error(s+"expected Uint8Array"+a+", got "+c)}return t}function Zn(t,e=!0){if(t.destroyed)throw new Error("Hash instance has been destroyed");if(e&&t.finished)throw new Error("Hash#digest() has already been called")}function or(t,e){U(t,void 0,"digestInto() output");let n=e.outputLen;if(t.length<n)throw new Error('"digestInto() output" expected to be of length >='+n)}function wt(...t){for(let e=0;e<t.length;e++)t[e].fill(0)}function Ht(t){return new DataView(t.buffer,t.byteOffset,t.byteLength)}function me(t,e){return t<<32-e|t>>>e}var sr=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",Ms=Array.from({length:256},(t,e)=>e.toString(16).padStart(2,"0"));function O(t){if(U(t),sr)return t.toHex();let e="";for(let n=0;n<t.length;n++)e+=Ms[t[n]];return e}var ke={_0:48,_9:57,A:65,F:70,a:97,f:102};function rr(t){if(t>=ke._0&&t<=ke._9)return t-ke._0;if(t>=ke.A&&t<=ke.F)return t-(ke.A-10);if(t>=ke.a&&t<=ke.f)return t-(ke.a-10)}function Z(t){if(typeof t!="string")throw new Error("hex string expected, got "+typeof t);if(sr)return Uint8Array.fromHex(t);let e=t.length,n=e/2;if(e%2)throw new Error("hex string expected, got unpadded hex of length "+e);let i=new Uint8Array(n);for(let r=0,o=0;r<n;r++,o+=2){let s=rr(t.charCodeAt(o)),a=rr(t.charCodeAt(o+1));if(s===void 0||a===void 0){let c=t[o]+t[o+1];throw new Error('hex string expected, got non-hex character "'+c+'" at index '+o)}i[r]=s*16+a}return i}function ve(...t){let e=0;for(let i=0;i<t.length;i++){let r=t[i];U(r),e+=r.length}let n=new Uint8Array(e);for(let i=0,r=0;i<t.length;i++){let o=t[i];n.set(o,r),r+=o.length}return n}function ar(t,e={}){let n=(r,o)=>t(o).update(r).digest(),i=t(void 0);return n.outputLen=i.outputLen,n.blockLen=i.blockLen,n.create=r=>t(r),Object.assign(n,e),Object.freeze(n)}function xt(t=32){let e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");return e.getRandomValues(new Uint8Array(t))}var cr=t=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,t])});function $n(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"}function Is(t){if(!$n(t))throw new Error("Uint8Array expected")}function fr(t,e){return Array.isArray(e)?e.length===0?!0:t?e.every(n=>typeof n=="string"):e.every(n=>Number.isSafeInteger(n)):!1}function ur(t){if(typeof t!="function")throw new Error("function expected");return!0}function Ye(t,e){if(typeof e!="string")throw new Error(`${t}: string expected`);return!0}function pr(t){if(!Number.isSafeInteger(t))throw new Error(`invalid integer: ${t}`)}function Dn(t){if(!Array.isArray(t))throw new Error("array expected")}function mr(t,e){if(!fr(!0,e))throw new Error(`${t}: array of strings expected`)}function gr(t,e){if(!fr(!1,e))throw new Error(`${t}: array of numbers expected`)}function yr(...t){let e=o=>o,n=(o,s)=>a=>o(s(a)),i=t.map(o=>o.encode).reduceRight(n,e),r=t.map(o=>o.decode).reduce(n,e);return{encode:i,decode:r}}function br(t){let e=typeof t=="string"?t.split(""):t,n=e.length;mr("alphabet",e);let i=new Map(e.map((r,o)=>[r,o]));return{encode:r=>(Dn(r),r.map(o=>{if(!Number.isSafeInteger(o)||o<0||o>=n)throw new Error(`alphabet.encode: digit index outside alphabet "${o}". Allowed: ${t}`);return e[o]})),decode:r=>(Dn(r),r.map(o=>{Ye("alphabet.decode",o);let s=i.get(o);if(s===void 0)throw new Error(`Unknown letter: "${o}". Allowed: ${t}`);return s}))}}function wr(t=""){return Ye("join",t),{encode:e=>(mr("join.decode",e),e.join(t)),decode:e=>(Ye("join.decode",e),e.split(t))}}function _s(t){return ur(t),{encode:e=>e,decode:e=>t(e)}}var xr=(t,e)=>e===0?t:xr(e,t%e),Dt=(t,e)=>t+(e-xr(t,e)),Zt=(()=>{let t=[];for(let e=0;e<40;e++)t.push(2**e);return t})();function zn(t,e,n,i){if(Dn(t),e<=0||e>32)throw new Error(`convertRadix2: wrong from=${e}`);if(n<=0||n>32)throw new Error(`convertRadix2: wrong to=${n}`);if(Dt(e,n)>32)throw new Error(`convertRadix2: carry overflow from=${e} to=${n} carryBits=${Dt(e,n)}`);let r=0,o=0,s=Zt[e],a=Zt[n]-1,c=[];for(let l of t){if(pr(l),l>=s)throw new Error(`convertRadix2: invalid data word=${l} from=${e}`);if(r=r<<e|l,o+e>32)throw new Error(`convertRadix2: carry overflow pos=${o} from=${e}`);for(o+=e;o>=n;o-=n)c.push((r>>o-n&a)>>>0);let h=Zt[o];if(h===void 0)throw new Error("invalid carry");r&=h-1}if(r=r<<n-o&a,!i&&o>=e)throw new Error("Excess padding");if(!i&&r>0)throw new Error(`Non-zero padding: ${r}`);return i&&o>0&&c.push(r>>>0),c}function vr(t,e=!1){if(pr(t),t<=0||t>32)throw new Error("radix2: bits should be in (0..32]");if(Dt(8,t)>32||Dt(t,8)>32)throw new Error("radix2: carry overflow");return{encode:n=>{if(!$n(n))throw new Error("radix2.encode input should be Uint8Array");return zn(Array.from(n),8,t,!e)},decode:n=>(gr("radix2.decode",n),Uint8Array.from(zn(n,t,8,e)))}}function lr(t){return ur(t),function(...e){try{return t.apply(null,e)}catch{}}}var Un=yr(br("qpzry9x8gf2tvdw0s3jn54khce6mua7l"),wr("")),dr=[996825010,642813549,513874426,1027748829,705979059];function vt(t){let e=t>>25,n=(t&33554431)<<5;for(let i=0;i<dr.length;i++)(e>>i&1)===1&&(n^=dr[i]);return n}function hr(t,e,n=1){let i=t.length,r=1;for(let o=0;o<i;o++){let s=t.charCodeAt(o);if(s<33||s>126)throw new Error(`Invalid prefix (${t})`);r=vt(r)^s>>5}r=vt(r);for(let o=0;o<i;o++)r=vt(r)^t.charCodeAt(o)&31;for(let o of e)r=vt(r)^o;for(let o=0;o<6;o++)r=vt(r);return r^=n,Un.encode(zn([r%Zt[30]],30,5,!1))}function Bs(t){let e=t==="bech32"?1:734539939,n=vr(5),i=n.decode,r=n.encode,o=lr(i);function s(f,p,u=90){Ye("bech32.encode prefix",f),$n(p)&&(p=Array.from(p)),gr("bech32.encode",p);let m=f.length;if(m===0)throw new TypeError(`Invalid prefix length ${m}`);let g=m+7+p.length;if(u!==!1&&g>u)throw new TypeError(`Length ${g} exceeds limit ${u}`);let b=f.toLowerCase(),x=hr(b,p,e);return`${b}1${Un.encode(p)}${x}`}function a(f,p=90){Ye("bech32.decode input",f);let u=f.length;if(u<8||p!==!1&&u>p)throw new TypeError(`invalid string length: ${u} (${f}). Expected (8..${p})`);let m=f.toLowerCase();if(f!==m&&f!==f.toUpperCase())throw new Error("String must be lowercase or uppercase");let g=m.lastIndexOf("1");if(g===0||g===-1)throw new Error('Letter "1" must be present between prefix and data only');let b=m.slice(0,g),x=m.slice(g+1);if(x.length<6)throw new Error("Data must be at least 6 characters long");let k=Un.decode(x).slice(0,-6),v=hr(b,k,e);if(!x.endsWith(v))throw new Error(`Invalid checksum in ${f}: expected "${v}"`);return{prefix:b,words:k}}let c=lr(a);function l(f){let{prefix:p,words:u}=a(f,!1);return{prefix:p,words:u,bytes:i(u)}}function h(f,p){return s(f,r(p))}return{encode:s,decode:a,encodeFromBytes:h,decodeToBytes:l,decodeUnsafe:c,fromWords:i,fromWordsUnsafe:o,toWords:r}}var se=Bs("bech32");var Os=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",Hs={encode(t){return Is(t),t.toHex()},decode(t){return Ye("hex",t),Uint8Array.fromHex(t)}},Fn=Os?Hs:yr(vr(4),br("0123456789abcdef"),wr(""),_s(t=>{if(typeof t!="string"||t.length%2!==0)throw new TypeError(`hex.decode: expected string, got ${typeof t} with length ${t.length}`);return t.toLowerCase()}));var zt=new TextDecoder("utf-8"),Ut=new TextEncoder;var Er=5e3;function Zs(t){let e=new Uint8Array(4);return e[0]=t>>24&255,e[1]=t>>16&255,e[2]=t>>8&255,e[3]=t&255,e}function Wn(t){let{prefix:e,words:n}=se.decode(t,Er),i=new Uint8Array(se.fromWords(n));switch(e){case"nprofile":{let r=qn(i);if(!r[0]?.[0])throw new Error("missing TLV 0 for nprofile");if(r[0][0].length!==32)throw new Error("TLV 0 should be 32 bytes");return{type:"nprofile",data:{pubkey:O(r[0][0]),relays:r[1]?r[1].map(o=>zt.decode(o)):[]}}}case"nevent":{let r=qn(i);if(!r[0]?.[0])throw new Error("missing TLV 0 for nevent");if(r[0][0].length!==32)throw new Error("TLV 0 should be 32 bytes");if(r[2]&&r[2][0].length!==32)throw new Error("TLV 2 should be 32 bytes");if(r[3]&&r[3][0].length!==4)throw new Error("TLV 3 should be 4 bytes");return{type:"nevent",data:{id:O(r[0][0]),relays:r[1]?r[1].map(o=>zt.decode(o)):[],author:r[2]?.[0]?O(r[2][0]):void 0,kind:r[3]?.[0]?parseInt(O(r[3][0]),16):void 0}}}case"naddr":{let r=qn(i);if(!r[0]?.[0])throw new Error("missing TLV 0 for naddr");if(!r[2]?.[0])throw new Error("missing TLV 2 for naddr");if(r[2][0].length!==32)throw new Error("TLV 2 should be 32 bytes");if(!r[3]?.[0])throw new Error("missing TLV 3 for naddr");if(r[3][0].length!==4)throw new Error("TLV 3 should be 4 bytes");return{type:"naddr",data:{identifier:zt.decode(r[0][0]),pubkey:O(r[2][0]),kind:parseInt(O(r[3][0]),16),relays:r[1]?r[1].map(o=>zt.decode(o)):[]}}}case"nsec":return{type:e,data:i};case"npub":case"note":return{type:e,data:O(i)};default:throw new Error(`unknown prefix ${e}`)}}function qn(t){let e={},n=t;for(;n.length>0;){if(n.length<2)throw new Error("not enough data to read TLV");let i=n[0],r=n[1],o=n.slice(2,2+r);if(n=n.slice(2+r),o.length<r)throw new Error(`not enough data to read on TLV ${i}`);e[i]=e[i]||[],e[i].push(o)}return e}function q(t){return Ds("npub",Z(t))}function $t(t,e){let n=se.toWords(e);return se.encode(t,n,Er)}function Ds(t,e){return $t(t,e)}function Ar(t){let e=Kn({0:[Z(t.pubkey)],1:(t.relays||[]).map(n=>Ut.encode(n))});return $t("nprofile",e)}function Vn(t){let e;t.kind!==void 0&&(e=Zs(t.kind));let n=Kn({0:[Z(t.id)],1:(t.relays||[]).map(i=>Ut.encode(i)),2:t.author?[Z(t.author)]:[],3:e?[new Uint8Array(e)]:[]});return $t("nevent",n)}function jn(t){let e=new ArrayBuffer(4);new DataView(e).setUint32(0,t.kind,!1);let n=Kn({0:[Ut.encode(t.identifier)],1:(t.relays||[]).map(i=>Ut.encode(i)),2:[Z(t.pubkey)],3:[new Uint8Array(e)]});return $t("naddr",n)}function Kn(t){let e=[];return Object.entries(t).reverse().forEach(([n,i])=>{i.forEach(r=>{if(r.length>255)throw new Error(`TLV ${n} value is too long (${r.length} bytes, max 255)`);let o=new Uint8Array(r.length+2);o.set([parseInt(n)],0),o.set([r.length],1),o.set(r,2),e.push(o)})}),ve(...e)}var Gn,Yn=new Set,ae=()=>Gn;function Xn(t){let e=t?.pubkey===Gn?.pubkey;if(Gn=t,!e)for(let n of[...Yn])n()}function Xe(t){return Yn.add(t),()=>{Yn.delete(t)}}var ce=["wss://relay.damus.io","wss://nos.lol","wss://relay.ditto.pub"],Et=["wss://directory.yabu.me","wss://purplepag.es","wss://indexer.coracle.social","wss://user.kindpag.es","wss://profiles.nostr1.com"];var G=[1,21,100,200,500,1e3,2e3,5e3,1e4],Jn=100,At=[[1e4,"zap-amount-10k"],[5e3,"zap-amount-5k"],[2e3,"zap-amount-2k"],[1e3,"zap-amount-1k"],[500,"zap-amount-500"],[200,"zap-amount-200"],[100,"zap-amount-100"]],zs=5e3;function Je(t,e){let n=e?At.find(([i])=>t>=i)?.[1]:void 0;return[...n?[n]:[],...t>=zs?["big"]:[]]}var Qn="lightning:",ei=[["Wallet of Satoshi","walletofsatoshi:lightning:"],["Alby Go","alby:lightning:"],["Blink","blink:"],["Phoenix","phoenix:lightning:"],["ZEUS","zeusln:"],["Muun","muun:"]],Sr="https://lokuyow.github.io/anyzap/";var ti={profiles:"anyzap:v2:profiles",providers:"anyzap:v2:providers",feeds:"anyzap:v2:feeds",refs:"anyzap:v2:refs"},kr={profiles:200,providers:50,feeds:20,refs:100},ii=/^[0-9a-f]{64}$/i;function Us(){try{return typeof localStorage<"u"?localStorage:void 0}catch{return}}var Ft=class{#e;#i;#t;#n;#o;constructor(e=Us()){this.#e=e}getProfile(e){return this.#d().get(e)}setProfile(e,n){let i=this.#d();i.set(e,n),this.#l("profiles",i)}getProvider(e,n){let i=this.#a(),r=i.get(e);if(r){if(Date.now()-r.cachedAt>=n){i.delete(e),this.#l("providers",i);return}return r.provider}}setProvider(e,n){let i=this.#a();i.set(e,{provider:n,cachedAt:Date.now()}),this.#l("providers",i)}getFeed(e,n){let i=this.#r(),r=i.get(e);if(r){if(Date.now()-r.cachedAt>=n){i.delete(e),this.#l("feeds",i);return}return r}}setFeed(e,n,i=Date.now()){let r=[...n.receipts].sort((g,b)=>b.createdAt-g.createdAt),o=r.length>20,s=o?r.slice(0,20):r,a=o?!1:n.isDone,c=n.isDone?-1/0:n.until??1/0,l=o?Math.max(s[19].createdAt,c):n.until,h=l===1/0?void 0:l,f={receipts:s,isDone:a,...h!==void 0?{until:h}:{},relays:[...new Set(n.relays)],...n.isPartial?{isPartial:!0}:{},...n.recipient!==void 0?{recipient:n.recipient}:{},cachedAt:i},p=this.#r(),u=n.payee??p.get(e)?.payee,m=(n.shown??p.get(e)?.shown??[]).filter(g=>!s.some(({id:b})=>b===g.id));u&&(f.payee=u),m.length>0&&(f.shown=m.slice(0,10)),p.set(e,f),this.#l("feeds",p)}addReceipt(e,n){let r=this.#r().get(e);if(!r)return;let o=`${n.signer} ${n.invoice}`;r.receipts.some(s=>s.id===n.id||`${s.signer} ${s.invoice}`===o)||this.setFeed(e,{receipts:[...r.receipts,n],isDone:r.isDone,until:r.until,relays:r.relays,isPartial:r.isPartial,recipient:r.recipient},r.cachedAt)}getReference(e,n){let i=this.#s(),r=i.get(e);if(r){if(Date.now()-r.cachedAt>=n){i.delete(e),this.#l("refs",i);return}return r}}setReference(e,n){let i=this.#s();i.set(e,{...n,cachedAt:Date.now()}),this.#l("refs",i)}#d(){return this.#i??=this.#c("profiles",qs)}#a(){return this.#t??=this.#c("providers",Ws)}#r(){return this.#n??=this.#c("feeds",js)}#s(){return this.#o??=this.#c("refs",Ks)}#c(e,n){let i=new Map;if(!this.#e)return i;try{let r=this.#e.getItem(ti[e]);if(!r)return i;let o=JSON.parse(r);if(!ge(o))return i;for(let[s,a]of Object.entries(o)){let c=n(a);c&&i.set(s,c)}}catch{return new Map}return ni(i,kr[e]),i}#l(e,n){if(ni(n,kr[e]),!this.#e)return;let i=()=>{let r={};for(let[o,s]of n)if(e==="providers"){let a=s;r[o]={...a,provider:{...a.provider,maxMsats:Number.isFinite(a.provider.maxMsats)?a.provider.maxMsats:null}}}else r[o]=s;return JSON.stringify(r)};try{this.#e.setItem(ti[e],i())}catch{ni(n,Math.floor(n.size/2));try{this.#e.setItem(ti[e],i())}catch{}}}};function qt(t,e,n){let i={};for(let o of Object.keys(t).sort()){let s=t[o];s!==void 0&&(i[o]=s)}let r=[...new Set(e)].sort().join(",");return`${JSON.stringify(i)}|${r}|${n??""}`}function ni(t,e){if(t.size<=e)return;let n=[...t.entries()].sort((r,o)=>r[1].cachedAt-o[1].cachedAt),i=n.length-e;for(let r=0;r<i;r++)t.delete(n[r][0])}function ge(t){return!!t&&typeof t=="object"&&!Array.isArray(t)}function Q(t){return typeof t=="number"&&Number.isFinite(t)}function $s(t){if(typeof t!="string")return!1;try{return new URL(t).protocol==="https:"}catch{return!1}}function Fs(t){return typeof t=="string"?t:void 0}function qs(t){if(!ge(t)||!Q(t.cachedAt))return;let e;if(ge(t.profile)){let{id:i,createdAt:r,value:o}=t.profile;if(typeof i=="string"&&Q(r)&&ge(o)){let s={};for(let a of["name","picture","nip05","lud16","lud06"]){let c=Fs(o[a]);c!==void 0&&(s[a]=c)}e={id:i,createdAt:r,value:s}}}let n;if(ge(t.list)){let{id:i,createdAt:r,tags:o}=t.list;if(typeof i=="string"&&Q(r)&&Array.isArray(o)){let s=o.filter(a=>Array.isArray(a)&&a[0]==="r"&&a.every(c=>typeof c=="string"));n={id:i,createdAt:r,tags:s}}}if(!(!e&&!n))return{...e?{profile:e}:{},...n?{list:n}:{},...typeof t.thorough=="boolean"?{thorough:t.thorough}:{},cachedAt:t.cachedAt}}function Ws(t){if(!ge(t)||!Q(t.cachedAt)||!ge(t.provider))return;let{label:e,lnurl:n,callback:i,nostrPubkey:r,minMsats:o,maxMsats:s,commentAllowed:a,metadataHash:c}=t.provider;if(typeof e!="string"||typeof n!="string"||!$s(i)||typeof r!="string"||!ii.test(r)||!Q(o)||!Q(a))return;let l=s===null?1/0:Q(s)?s:void 0;if(!(l===void 0||l<=0))return{provider:{label:e,lnurl:n,callback:i,nostrPubkey:r.toLowerCase(),minMsats:o,maxMsats:l,commentAllowed:a,...typeof c=="string"?{metadataHash:c}:{}},cachedAt:t.cachedAt}}function Tr(t){if(!ge(t))return;let{id:e,createdAt:n,signer:i,recipient:r,sender:o,comment:s,msats:a,invoice:c,zappedEventId:l,zappedAddress:h}=t;if(!(typeof e!="string"||!Q(n)||typeof i!="string"||typeof s!="string"||!Q(a)||a<=0||typeof c!="string")&&!(r!==void 0&&typeof r!="string")&&!(o!==void 0&&typeof o!="string")&&!(l!==void 0&&typeof l!="string")&&!(h!==void 0&&typeof h!="string"))return{id:e,createdAt:n,signer:i,...r!==void 0?{recipient:r}:{},...o!==void 0?{sender:o}:{},comment:s,msats:a,invoice:c,...l!==void 0?{zappedEventId:l}:{},...h!==void 0?{zappedAddress:h}:{}}}function Vs(t){if(!ge(t))return;let{pubkey:e,signer:n}=t;if(!(typeof e!="string"||!ii.test(e))&&!(typeof n!="string"||!ii.test(n)))return{pubkey:e,signer:n}}function js(t){if(!ge(t)||!Q(t.cachedAt)||typeof t.isDone!="boolean"||!Array.isArray(t.receipts)||!Array.isArray(t.relays))return;let e=t.relays.filter(o=>typeof o=="string"),n=t.receipts.map(Tr).filter(o=>o!==void 0);if(n.length!==t.receipts.length||t.until!==void 0&&!Q(t.until)||t.recipient!==void 0&&typeof t.recipient!="string")return;let i=Array.isArray(t.shown)?t.shown.map(Tr).filter(o=>o!==void 0):[],r=Vs(t.payee);return{receipts:n,...r?{payee:r}:{},...i.length>0?{shown:i}:{},isDone:t.isDone,...t.until!==void 0?{until:t.until}:{},relays:e,...t.isPartial===!0?{isPartial:!0}:{},...t.recipient!==void 0?{recipient:t.recipient}:{},cachedAt:t.cachedAt}}function Ks(t){if(!ge(t)||!Q(t.cachedAt))return;let{text:e,url:n,id:i,createdAt:r}=t;if(!(typeof e!="string"||typeof n!="string"||typeof i!="string"||!Q(r)))return{text:e,url:n,id:i,createdAt:r,cachedAt:t.cachedAt}}function Rr(t,e,n){return t&e^~t&n}function Lr(t,e,n){return t&e^t&n^e&n}var Wt=class{blockLen;outputLen;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(e,n,i,r){this.blockLen=e,this.outputLen=n,this.padOffset=i,this.isLE=r,this.buffer=new Uint8Array(e),this.view=Ht(this.buffer)}update(e){Zn(this),U(e);let{view:n,buffer:i,blockLen:r}=this,o=e.length;for(let s=0;s<o;){let a=Math.min(r-this.pos,o-s);if(a===r){let c=Ht(e);for(;r<=o-s;s+=r)this.process(c,s);continue}i.set(e.subarray(s,s+a),this.pos),this.pos+=a,s+=a,this.pos===r&&(this.process(n,0),this.pos=0)}return this.length+=e.length,this.roundClean(),this}digestInto(e){Zn(this),or(e,this),this.finished=!0;let{buffer:n,view:i,blockLen:r,isLE:o}=this,{pos:s}=this;n[s++]=128,wt(this.buffer.subarray(s)),this.padOffset>r-s&&(this.process(i,0),s=0);for(let f=s;f<r;f++)n[f]=0;i.setBigUint64(r-8,BigInt(this.length*8),o),this.process(i,0);let a=Ht(e),c=this.outputLen;if(c%4)throw new Error("_sha2: outputLen must be aligned to 32bit");let l=c/4,h=this.get();if(l>h.length)throw new Error("_sha2: outputLen bigger than state");for(let f=0;f<l;f++)a.setUint32(4*f,h[f],o)}digest(){let{buffer:e,outputLen:n}=this;this.digestInto(e);let i=e.slice(0,n);return this.destroy(),i}_cloneInto(e){e||=new this.constructor,e.set(...this.get());let{blockLen:n,buffer:i,length:r,finished:o,destroyed:s,pos:a}=this;return e.destroyed=s,e.finished=o,e.length=r,e.pos=a,r%n&&e.buffer.set(i),e}clone(){return this._cloneInto()}},Te=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]);var Gs=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),Ie=new Uint32Array(64),oi=class extends Wt{constructor(e){super(64,e,8,!1)}get(){let{A:e,B:n,C:i,D:r,E:o,F:s,G:a,H:c}=this;return[e,n,i,r,o,s,a,c]}set(e,n,i,r,o,s,a,c){this.A=e|0,this.B=n|0,this.C=i|0,this.D=r|0,this.E=o|0,this.F=s|0,this.G=a|0,this.H=c|0}process(e,n){for(let f=0;f<16;f++,n+=4)Ie[f]=e.getUint32(n,!1);for(let f=16;f<64;f++){let p=Ie[f-15],u=Ie[f-2],m=me(p,7)^me(p,18)^p>>>3,g=me(u,17)^me(u,19)^u>>>10;Ie[f]=g+Ie[f-7]+m+Ie[f-16]|0}let{A:i,B:r,C:o,D:s,E:a,F:c,G:l,H:h}=this;for(let f=0;f<64;f++){let p=me(a,6)^me(a,11)^me(a,25),u=h+p+Rr(a,c,l)+Gs[f]+Ie[f]|0,g=(me(i,2)^me(i,13)^me(i,22))+Lr(i,r,o)|0;h=l,l=c,c=a,a=s+u|0,s=o,o=r,r=i,i=u+g|0}i=i+this.A|0,r=r+this.B|0,o=o+this.C|0,s=s+this.D|0,a=a+this.E|0,c=c+this.F|0,l=l+this.G|0,h=h+this.H|0,this.set(i,r,o,s,a,c,l,h)}roundClean(){wt(Ie)}destroy(){this.set(0,0,0,0,0,0,0,0),wt(this.buffer)}},si=class extends oi{A=Te[0]|0;B=Te[1]|0;C=Te[2]|0;D=Te[3]|0;E=Te[4]|0;F=Te[5]|0;G=Te[6]|0;H=Te[7]|0;constructor(){super(32)}};var ze=ar(()=>new si,cr(1));var ci=BigInt(0),ai=BigInt(1);function li(t,e=""){if(typeof t!="boolean"){let n=e&&`"${e}" `;throw new Error(n+"expected boolean, got type="+typeof t)}return t}function Ys(t){if(typeof t=="bigint"){if(!Js(t))throw new Error("positive bigint expected, got "+t)}else Ge(t);return t}function Cr(t){if(typeof t!="string")throw new Error("hex string expected, got "+typeof t);return t===""?ci:BigInt("0x"+t)}function Qe(t){return Cr(O(t))}function di(t){return Cr(O(Xs(U(t)).reverse()))}function Vt(t,e){Ge(e),t=Ys(t);let n=Z(t.toString(16).padStart(e*2,"0"));if(n.length!==e)throw new Error("number too large");return n}function hi(t,e){return Vt(t,e).reverse()}function Xs(t){return Uint8Array.from(t)}function Pr(t){return Uint8Array.from(t,(e,n)=>{let i=e.charCodeAt(0);if(e.length!==1||i>127)throw new Error(`string contains non-ASCII character "${t[n]}" with code ${i} at position ${n}`);return i})}var Js=t=>typeof t=="bigint"&&ci<=t;function fi(t){let e;for(e=0;t>ci;t>>=ai,e+=1);return e}var jt=t=>(ai<<BigInt(t))-ai;function Kt(t,e={},n={}){if(!t||typeof t!="object")throw new Error("expected valid options object");function i(o,s,a){let c=t[o];if(a&&c===void 0)return;let l=typeof c;if(l!==s||c===null)throw new Error(`param "${o}" is invalid: expected ${s}, got ${l}`)}let r=(o,s)=>Object.entries(o).forEach(([a,c])=>i(a,c,s));r(e,!1),r(n,!0)}function ui(t){let e=new WeakMap;return(n,...i)=>{let r=e.get(n);if(r!==void 0)return r;let o=t(n,...i);return e.set(n,o),o}}var K=BigInt(0),W=BigInt(1),Ue=BigInt(2),Ir=BigInt(3),_r=BigInt(4),Br=BigInt(5),Qs=BigInt(7),Or=BigInt(8),ea=BigInt(9),Hr=BigInt(16);function be(t,e){let n=t%e;return n>=K?n:e+n}function ee(t,e,n){let i=t;for(;e-- >K;)i*=i,i%=n;return i}function Nr(t,e){if(t===K)throw new Error("invert: expected non-zero number");if(e<=K)throw new Error("invert: expected positive modulus, got "+e);let n=be(t,e),i=e,r=K,o=W,s=W,a=K;for(;n!==K;){let l=i/n,h=i%n,f=r-s*l,p=o-a*l;i=n,n=h,r=s,o=a,s=f,a=p}if(i!==W)throw new Error("invert: does not exist");return be(r,e)}function mi(t,e,n){if(!t.eql(t.sqr(e),n))throw new Error("Cannot find square root")}function Zr(t,e){let n=(t.ORDER+W)/_r,i=t.pow(e,n);return mi(t,i,e),i}function ta(t,e){let n=(t.ORDER-Br)/Or,i=t.mul(e,Ue),r=t.pow(i,n),o=t.mul(e,r),s=t.mul(t.mul(o,Ue),r),a=t.mul(o,t.sub(s,t.ONE));return mi(t,a,e),a}function na(t){let e=et(t),n=Dr(t),i=n(e,e.neg(e.ONE)),r=n(e,i),o=n(e,e.neg(i)),s=(t+Qs)/Hr;return(a,c)=>{let l=a.pow(c,s),h=a.mul(l,i),f=a.mul(l,r),p=a.mul(l,o),u=a.eql(a.sqr(h),c),m=a.eql(a.sqr(f),c);l=a.cmov(l,h,u),h=a.cmov(p,f,m);let g=a.eql(a.sqr(h),c),b=a.cmov(l,h,g);return mi(a,b,c),b}}function Dr(t){if(t<Ir)throw new Error("sqrt is not defined for small field");let e=t-W,n=0;for(;e%Ue===K;)e/=Ue,n++;let i=Ue,r=et(t);for(;Mr(r,i)===1;)if(i++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(n===1)return Zr;let o=r.pow(i,e),s=(e+W)/Ue;return function(c,l){if(c.is0(l))return l;if(Mr(c,l)!==1)throw new Error("Cannot find square root");let h=n,f=c.mul(c.ONE,o),p=c.pow(l,e),u=c.pow(l,s);for(;!c.eql(p,c.ONE);){if(c.is0(p))return c.ZERO;let m=1,g=c.sqr(p);for(;!c.eql(g,c.ONE);)if(m++,g=c.sqr(g),m===h)throw new Error("Cannot find square root");let b=W<<BigInt(h-m-1),x=c.pow(f,b);h=m,f=c.sqr(x),p=c.mul(p,f),u=c.mul(u,x)}return u}}function ia(t){return t%_r===Ir?Zr:t%Or===Br?ta:t%Hr===ea?na(t):Dr(t)}var ra=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function zr(t){let e={ORDER:"bigint",BYTES:"number",BITS:"number"},n=ra.reduce((i,r)=>(i[r]="function",i),e);return Kt(t,n),t}function oa(t,e,n){if(n<K)throw new Error("invalid exponent, negatives unsupported");if(n===K)return t.ONE;if(n===W)return e;let i=t.ONE,r=e;for(;n>K;)n&W&&(i=t.mul(i,r)),r=t.sqr(r),n>>=W;return i}function gi(t,e,n=!1){let i=new Array(e.length).fill(n?t.ZERO:void 0),r=e.reduce((s,a,c)=>t.is0(a)?s:(i[c]=s,t.mul(s,a)),t.ONE),o=t.inv(r);return e.reduceRight((s,a,c)=>t.is0(a)?s:(i[c]=t.mul(s,i[c]),t.mul(s,a)),o),i}function Mr(t,e){let n=(t.ORDER-W)/Ue,i=t.pow(e,n),r=t.eql(i,t.ONE),o=t.eql(i,t.ZERO),s=t.eql(i,t.neg(t.ONE));if(!r&&!o&&!s)throw new Error("invalid Legendre symbol result");return r?1:o?0:-1}function sa(t,e){e!==void 0&&Ge(e);let n=e!==void 0?e:t.toString(2).length,i=Math.ceil(n/8);return{nBitLength:n,nByteLength:i}}var pi=class{ORDER;BITS;BYTES;isLE;ZERO=K;ONE=W;_lengths;_sqrt;_mod;constructor(e,n={}){if(e<=K)throw new Error("invalid field: expected ORDER > 0, got "+e);let i;this.isLE=!1,n!=null&&typeof n=="object"&&(typeof n.BITS=="number"&&(i=n.BITS),typeof n.sqrt=="function"&&(this.sqrt=n.sqrt),typeof n.isLE=="boolean"&&(this.isLE=n.isLE),n.allowedLengths&&(this._lengths=n.allowedLengths?.slice()),typeof n.modFromBytes=="boolean"&&(this._mod=n.modFromBytes));let{nBitLength:r,nByteLength:o}=sa(e,i);if(o>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=e,this.BITS=r,this.BYTES=o,this._sqrt=void 0,Object.preventExtensions(this)}create(e){return be(e,this.ORDER)}isValid(e){if(typeof e!="bigint")throw new Error("invalid field element: expected bigint, got "+typeof e);return K<=e&&e<this.ORDER}is0(e){return e===K}isValidNot0(e){return!this.is0(e)&&this.isValid(e)}isOdd(e){return(e&W)===W}neg(e){return be(-e,this.ORDER)}eql(e,n){return e===n}sqr(e){return be(e*e,this.ORDER)}add(e,n){return be(e+n,this.ORDER)}sub(e,n){return be(e-n,this.ORDER)}mul(e,n){return be(e*n,this.ORDER)}pow(e,n){return oa(this,e,n)}div(e,n){return be(e*Nr(n,this.ORDER),this.ORDER)}sqrN(e){return e*e}addN(e,n){return e+n}subN(e,n){return e-n}mulN(e,n){return e*n}inv(e){return Nr(e,this.ORDER)}sqrt(e){return this._sqrt||(this._sqrt=ia(this.ORDER)),this._sqrt(this,e)}toBytes(e){return this.isLE?hi(e,this.BYTES):Vt(e,this.BYTES)}fromBytes(e,n=!1){U(e);let{_lengths:i,BYTES:r,isLE:o,ORDER:s,_mod:a}=this;if(i){if(!i.includes(e.length)||e.length>r)throw new Error("Field.fromBytes: expected "+i+" bytes, got "+e.length);let l=new Uint8Array(r);l.set(e,o?0:l.length-e.length),e=l}if(e.length!==r)throw new Error("Field.fromBytes: expected "+r+" bytes, got "+e.length);let c=o?di(e):Qe(e);if(a&&(c=be(c,s)),!n&&!this.isValid(c))throw new Error("invalid field element: outside of range 0..ORDER");return c}invertBatch(e){return gi(this,e)}cmov(e,n,i){return i?n:e}};function et(t,e={}){return new pi(t,e)}function Ur(t){if(typeof t!="bigint")throw new Error("field order must be bigint");let e=t.toString(2).length;return Math.ceil(e/8)}function aa(t){let e=Ur(t);return e+Math.ceil(e/2)}function $r(t,e,n=!1){U(t);let i=t.length,r=Ur(e),o=aa(e);if(i<16||i<o||i>1024)throw new Error("expected "+o+"-1024 bytes of input, got "+i);let s=n?di(t):Qe(t),a=be(s,e-W)+W;return n?hi(a,r):Vt(a,r)}var tt=BigInt(0),$e=BigInt(1);function St(t,e){let n=e.negate();return t?n:e}function xi(t,e){let n=gi(t.Fp,e.map(i=>i.Z));return e.map((i,r)=>t.fromAffine(i.toAffine(n[r])))}function Vr(t,e){if(!Number.isSafeInteger(t)||t<=0||t>e)throw new Error("invalid window size, expected [1.."+e+"], got W="+t)}function yi(t,e){Vr(t,e);let n=Math.ceil(e/t)+1,i=2**(t-1),r=2**t,o=jt(t),s=BigInt(t);return{windows:n,windowSize:i,mask:o,maxNumber:r,shiftBy:s}}function Fr(t,e,n){let{windowSize:i,mask:r,maxNumber:o,shiftBy:s}=n,a=Number(t&r),c=t>>s;a>i&&(a-=o,c+=$e);let l=e*i,h=l+Math.abs(a)-1,f=a===0,p=a<0,u=e%2!==0;return{nextN:c,offset:h,isZero:f,isNeg:p,isNegF:u,offsetF:l}}var bi=new WeakMap,jr=new WeakMap;function wi(t){return jr.get(t)||1}function qr(t){if(t!==tt)throw new Error("invalid wNAF")}var Gt=class{BASE;ZERO;Fn;bits;constructor(e,n){this.BASE=e.BASE,this.ZERO=e.ZERO,this.Fn=e.Fn,this.bits=n}_unsafeLadder(e,n,i=this.ZERO){let r=e;for(;n>tt;)n&$e&&(i=i.add(r)),r=r.double(),n>>=$e;return i}precomputeWindow(e,n){let{windows:i,windowSize:r}=yi(n,this.bits),o=[],s=e,a=s;for(let c=0;c<i;c++){a=s,o.push(a);for(let l=1;l<r;l++)a=a.add(s),o.push(a);s=a.double()}return o}wNAF(e,n,i){if(!this.Fn.isValid(i))throw new Error("invalid scalar");let r=this.ZERO,o=this.BASE,s=yi(e,this.bits);for(let a=0;a<s.windows;a++){let{nextN:c,offset:l,isZero:h,isNeg:f,isNegF:p,offsetF:u}=Fr(i,a,s);i=c,h?o=o.add(St(p,n[u])):r=r.add(St(f,n[l]))}return qr(i),{p:r,f:o}}wNAFUnsafe(e,n,i,r=this.ZERO){let o=yi(e,this.bits);for(let s=0;s<o.windows&&i!==tt;s++){let{nextN:a,offset:c,isZero:l,isNeg:h}=Fr(i,s,o);if(i=a,!l){let f=n[c];r=r.add(h?f.negate():f)}}return qr(i),r}getPrecomputes(e,n,i){let r=bi.get(n);return r||(r=this.precomputeWindow(n,e),e!==1&&(typeof i=="function"&&(r=i(r)),bi.set(n,r))),r}cached(e,n,i){let r=wi(e);return this.wNAF(r,this.getPrecomputes(r,e,i),n)}unsafe(e,n,i,r){let o=wi(e);return o===1?this._unsafeLadder(e,n,r):this.wNAFUnsafe(o,this.getPrecomputes(o,e,i),n,r)}createCache(e,n){Vr(n,this.bits),jr.set(e,n),bi.delete(e)}hasCache(e){return wi(e)!==1}};function Kr(t,e,n,i){let r=e,o=t.ZERO,s=t.ZERO;for(;n>tt||i>tt;)n&$e&&(o=o.add(r)),i&$e&&(s=s.add(r)),r=r.double(),n>>=$e,i>>=$e;return{p1:o,p2:s}}function Wr(t,e,n){if(e){if(e.ORDER!==t)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return zr(e),e}else return et(t,{isLE:n})}function Gr(t,e,n={},i){if(i===void 0&&(i=t==="edwards"),!e||typeof e!="object")throw new Error(`expected valid ${t} CURVE object`);for(let c of["p","n","h"]){let l=e[c];if(!(typeof l=="bigint"&&l>tt))throw new Error(`CURVE.${c} must be positive bigint`)}let r=Wr(e.p,n.Fp,i),o=Wr(e.n,n.Fn,i),a=["Gx","Gy","a",t==="weierstrass"?"b":"d"];for(let c of a)if(!r.isValid(e[c]))throw new Error(`CURVE.${c} must be valid field element of CURVE.Fp`);return e=Object.freeze(Object.assign({},e)),{CURVE:e,Fp:r,Fn:o}}function vi(t,e){return function(i){let r=t(i);return{secretKey:r,publicKey:e(r)}}}var Yr=(t,e)=>(t+(t>=0?e:-e)/la)/e;function ca(t,e,n){let[[i,r],[o,s]]=e,a=Yr(s*t,n),c=Yr(-r*t,n),l=t-a*i-c*o,h=-a*r-c*s,f=l<kt,p=h<kt;f&&(l=-l),p&&(h=-h);let u=jt(Math.ceil(fi(n)/2))+Xt;if(l<kt||l>=u||h<kt||h>=u)throw new Error("splitScalar (endomorphism): failed, k="+t);return{k1neg:f,k1:l,k2neg:p,k2:h}}var kt=BigInt(0),Xt=BigInt(1),la=BigInt(2),Yt=BigInt(3),da=BigInt(4);function Xr(t,e={}){let n=Gr("weierstrass",t,e),{Fp:i,Fn:r}=n,o=n.CURVE,{h:s,n:a}=o;Kt(e,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object"});let{endo:c}=e;if(c&&(!i.is0(o.a)||typeof c.beta!="bigint"||!Array.isArray(c.basises)))throw new Error('invalid endo: expected "beta": bigint and "basises": array');let l=fa(i,r);function h(){if(!i.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function f(I,y,E){let{x:S,y:L}=y.toAffine(),_=i.toBytes(S);if(li(E,"isCompressed"),E){h();let N=!i.isOdd(L);return ve(ha(N),_)}else return ve(Uint8Array.of(4),_,i.toBytes(L))}function p(I){U(I,void 0,"Point");let{publicKey:y,publicKeyUncompressed:E}=l,S=I.length,L=I[0],_=I.subarray(1);if(S===y&&(L===2||L===3)){let N=i.fromBytes(_);if(!i.isValid(N))throw new Error("bad point: is not on curve, wrong x");let C=g(N),A;try{A=i.sqrt(C)}catch(re){let $=re instanceof Error?": "+re.message:"";throw new Error("bad point: is not on curve, sqrt error"+$)}h();let P=i.isOdd(A);return(L&1)===1!==P&&(A=i.neg(A)),{x:N,y:A}}else if(S===E&&L===4){let N=i.BYTES,C=i.fromBytes(_.subarray(0,N)),A=i.fromBytes(_.subarray(N,N*2));if(!b(C,A))throw new Error("bad point: is not on curve");return{x:C,y:A}}else throw new Error(`bad point: got length ${S}, expected compressed=${y} or uncompressed=${E}`)}let u=e.toBytes||f,m=e.fromBytes||p;function g(I){let y=i.sqr(I),E=i.mul(y,I);return i.add(i.add(E,i.mul(I,o.a)),o.b)}function b(I,y){let E=i.sqr(y),S=g(I);return i.eql(E,S)}if(!b(o.Gx,o.Gy))throw new Error("bad curve params: generator point");let x=i.mul(i.pow(o.a,Yt),da),k=i.mul(i.sqr(o.b),BigInt(27));if(i.is0(i.add(x,k)))throw new Error("bad curve params: a or b");function v(I,y,E=!1){if(!i.isValid(y)||E&&i.is0(y))throw new Error(`bad point coordinate ${I}`);return y}function F(I){if(!(I instanceof w))throw new Error("Weierstrass Point expected")}function T(I){if(!c||!c.basises)throw new Error("no endo");return ca(I,c.basises,r.ORDER)}let H=ui((I,y)=>{let{X:E,Y:S,Z:L}=I;if(i.eql(L,i.ONE))return{x:E,y:S};let _=I.is0();y==null&&(y=_?i.ONE:i.inv(L));let N=i.mul(E,y),C=i.mul(S,y),A=i.mul(L,y);if(_)return{x:i.ZERO,y:i.ZERO};if(!i.eql(A,i.ONE))throw new Error("invZ was invalid");return{x:N,y:C}}),ne=ui(I=>{if(I.is0()){if(e.allowInfinityPoint&&!i.is0(I.Y))return;throw new Error("bad point: ZERO")}let{x:y,y:E}=I.toAffine();if(!i.isValid(y)||!i.isValid(E))throw new Error("bad point: x or y not field elements");if(!b(y,E))throw new Error("bad point: equation left != right");if(!I.isTorsionFree())throw new Error("bad point: not in prime-order subgroup");return!0});function we(I,y,E,S,L){return E=new w(i.mul(E.X,I),E.Y,E.Z),y=St(S,y),E=St(L,E),y.add(E)}class w{static BASE=new w(o.Gx,o.Gy,i.ONE);static ZERO=new w(i.ZERO,i.ONE,i.ZERO);static Fp=i;static Fn=r;X;Y;Z;constructor(y,E,S){this.X=v("x",y),this.Y=v("y",E,!0),this.Z=v("z",S),Object.freeze(this)}static CURVE(){return o}static fromAffine(y){let{x:E,y:S}=y||{};if(!y||!i.isValid(E)||!i.isValid(S))throw new Error("invalid affine point");if(y instanceof w)throw new Error("projective point not allowed");return i.is0(E)&&i.is0(S)?w.ZERO:new w(E,S,i.ONE)}static fromBytes(y){let E=w.fromAffine(m(U(y,void 0,"point")));return E.assertValidity(),E}static fromHex(y){return w.fromBytes(Z(y))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(y=8,E=!0){return X.createCache(this,y),E||this.multiply(Yt),this}assertValidity(){ne(this)}hasEvenY(){let{y}=this.toAffine();if(!i.isOdd)throw new Error("Field doesn't support isOdd");return!i.isOdd(y)}equals(y){F(y);let{X:E,Y:S,Z:L}=this,{X:_,Y:N,Z:C}=y,A=i.eql(i.mul(E,C),i.mul(_,L)),P=i.eql(i.mul(S,C),i.mul(N,L));return A&&P}negate(){return new w(this.X,i.neg(this.Y),this.Z)}double(){let{a:y,b:E}=o,S=i.mul(E,Yt),{X:L,Y:_,Z:N}=this,C=i.ZERO,A=i.ZERO,P=i.ZERO,M=i.mul(L,L),re=i.mul(_,_),$=i.mul(N,N),B=i.mul(L,_);return B=i.add(B,B),P=i.mul(L,N),P=i.add(P,P),C=i.mul(y,P),A=i.mul(S,$),A=i.add(C,A),C=i.sub(re,A),A=i.add(re,A),A=i.mul(C,A),C=i.mul(B,C),P=i.mul(S,P),$=i.mul(y,$),B=i.sub(M,$),B=i.mul(y,B),B=i.add(B,P),P=i.add(M,M),M=i.add(P,M),M=i.add(M,$),M=i.mul(M,B),A=i.add(A,M),$=i.mul(_,N),$=i.add($,$),M=i.mul($,B),C=i.sub(C,M),P=i.mul($,re),P=i.add(P,P),P=i.add(P,P),new w(C,A,P)}add(y){F(y);let{X:E,Y:S,Z:L}=this,{X:_,Y:N,Z:C}=y,A=i.ZERO,P=i.ZERO,M=i.ZERO,re=o.a,$=i.mul(o.b,Yt),B=i.mul(E,_),fe=i.mul(S,N),ue=i.mul(L,C),Ve=i.add(E,S),j=i.add(_,N);Ve=i.mul(Ve,j),j=i.add(B,fe),Ve=i.sub(Ve,j),j=i.add(E,L);let xe=i.add(_,C);return j=i.mul(j,xe),xe=i.add(B,ue),j=i.sub(j,xe),xe=i.add(S,L),A=i.add(N,C),xe=i.mul(xe,A),A=i.add(fe,ue),xe=i.sub(xe,A),M=i.mul(re,j),A=i.mul($,ue),M=i.add(A,M),A=i.sub(fe,M),M=i.add(fe,M),P=i.mul(A,M),fe=i.add(B,B),fe=i.add(fe,B),ue=i.mul(re,ue),j=i.mul($,j),fe=i.add(fe,ue),ue=i.sub(B,ue),ue=i.mul(re,ue),j=i.add(j,ue),B=i.mul(fe,j),P=i.add(P,B),B=i.mul(xe,j),A=i.mul(Ve,A),A=i.sub(A,B),B=i.mul(Ve,fe),M=i.mul(xe,M),M=i.add(M,B),new w(A,P,M)}subtract(y){return this.add(y.negate())}is0(){return this.equals(w.ZERO)}multiply(y){let{endo:E}=e;if(!r.isValidNot0(y))throw new Error("invalid scalar: out of range");let S,L,_=N=>X.cached(this,N,C=>xi(w,C));if(E){let{k1neg:N,k1:C,k2neg:A,k2:P}=T(y),{p:M,f:re}=_(C),{p:$,f:B}=_(P);L=re.add(B),S=we(E.beta,M,$,N,A)}else{let{p:N,f:C}=_(y);S=N,L=C}return xi(w,[S,L])[0]}multiplyUnsafe(y){let{endo:E}=e,S=this;if(!r.isValid(y))throw new Error("invalid scalar: out of range");if(y===kt||S.is0())return w.ZERO;if(y===Xt)return S;if(X.hasCache(this))return this.multiply(y);if(E){let{k1neg:L,k1:_,k2neg:N,k2:C}=T(y),{p1:A,p2:P}=Kr(w,S,_,C);return we(E.beta,A,P,L,N)}else return X.unsafe(S,y)}toAffine(y){return H(this,y)}isTorsionFree(){let{isTorsionFree:y}=e;return s===Xt?!0:y?y(w,this):X.unsafe(this,a).is0()}clearCofactor(){let{clearCofactor:y}=e;return s===Xt?this:y?y(w,this):this.multiplyUnsafe(s)}isSmallOrder(){return this.multiplyUnsafe(s).is0()}toBytes(y=!0){return li(y,"isCompressed"),this.assertValidity(),u(w,this,y)}toHex(y=!0){return O(this.toBytes(y))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}}let ie=r.BITS,X=new Gt(w,e.endo?Math.ceil(ie/2):ie);return w.BASE.precompute(8),w}function ha(t){return Uint8Array.of(t?2:3)}function fa(t,e){return{secretKey:e.BYTES,publicKey:1+t.BYTES,publicKeyUncompressed:1+2*t.BYTES,publicKeyHasPrefix:!0,signature:2*e.BYTES}}var en={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},ua={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]},pa=BigInt(0),Ei=BigInt(2);function ma(t){let e=en.p,n=BigInt(3),i=BigInt(6),r=BigInt(11),o=BigInt(22),s=BigInt(23),a=BigInt(44),c=BigInt(88),l=t*t*t%e,h=l*l*t%e,f=ee(h,n,e)*h%e,p=ee(f,n,e)*h%e,u=ee(p,Ei,e)*l%e,m=ee(u,r,e)*u%e,g=ee(m,o,e)*m%e,b=ee(g,a,e)*g%e,x=ee(b,c,e)*b%e,k=ee(x,a,e)*g%e,v=ee(k,n,e)*h%e,F=ee(v,s,e)*m%e,T=ee(F,i,e)*l%e,H=ee(T,Ei,e);if(!Jt.eql(Jt.sqr(H),t))throw new Error("Cannot find square root");return H}var Jt=et(en.p,{sqrt:ma}),nt=Xr(en,{Fp:Jt,endo:ua});var Jr={};function Qt(t,...e){let n=Jr[t];if(n===void 0){let i=ze(Pr(t));n=ve(i,i),Jr[t]=n}return ze(ve(n,...e))}var Si=t=>t.toBytes(!0).slice(1),ki=t=>t%Ei===pa;function Ai(t){let{Fn:e,BASE:n}=nt,i=e.fromBytes(t),r=n.multiply(i);return{scalar:ki(r.y)?i:e.neg(i),bytes:Si(r)}}function eo(t){let e=Jt;if(!e.isValidNot0(t))throw new Error("invalid x: Fail if x \u2265 p");let n=e.create(t*t),i=e.create(n*t+BigInt(7)),r=e.sqrt(i);ki(r)||(r=e.neg(r));let o=nt.fromAffine({x:t,y:r});return o.assertValidity(),o}var Tt=Qe;function to(...t){return nt.Fn.create(Tt(Qt("BIP0340/challenge",...t)))}function Qr(t){return Ai(t).bytes}function ga(t,e,n=xt(32)){let{Fn:i}=nt,r=U(t,void 0,"message"),{bytes:o,scalar:s}=Ai(e),a=U(n,32,"auxRand"),c=i.toBytes(s^Tt(Qt("BIP0340/aux",a))),l=Qt("BIP0340/nonce",c,o,r),{bytes:h,scalar:f}=Ai(l),p=to(h,o,r),u=new Uint8Array(64);if(u.set(h,0),u.set(i.toBytes(i.create(f+p*s)),32),!no(u,r,o))throw new Error("sign: Invalid signature produced");return u}function no(t,e,n){let{Fp:i,Fn:r,BASE:o}=nt,s=U(t,64,"signature"),a=U(e,void 0,"message"),c=U(n,32,"publicKey");try{let l=eo(Tt(c)),h=Tt(s.subarray(0,32));if(!i.isValidNot0(h))return!1;let f=Tt(s.subarray(32,64));if(!r.isValidNot0(f))return!1;let p=to(r.toBytes(h),Si(l),a),u=o.multiplyUnsafe(f).add(l.multiplyUnsafe(r.neg(p))),{x:m,y:g}=u.toAffine();return!(u.is0()||!ki(g)||m!==h)}catch{return!1}}var le=(()=>{let n=(i=xt(48))=>$r(i,en.n);return{keygen:vi(n,Qr),getPublicKey:Qr,sign:ga,verify:no,Point:nt,utils:{randomSecretKey:n,taggedHash:Qt,lift_x:eo,pointToBytes:Si},lengths:{secretKey:32,publicKey:32,publicKeyHasPrefix:!1,signature:64,seed:48}}})();var Ud=new TextDecoder("utf-8"),ya=new TextEncoder;function ba(t){if(t.length!==64)return!1;for(let e=0;e<64;e++){let n=t.charCodeAt(e);if(isNaN(n)||n<48||n>102||n>57&&n<97)return!1}return!0}var it=Symbol("verified"),wa=t=>t instanceof Object;function xa(t){if(!wa(t)||typeof t.kind!="number"||typeof t.content!="string"||typeof t.created_at!="number"||typeof t.pubkey!="string"||!ba(t.pubkey)||!Array.isArray(t.tags))return!1;for(let e=0;e<t.tags.length;e++){let n=t.tags[e];if(!Array.isArray(n))return!1;for(let i=0;i<n.length;i++)if(typeof n[i]!="string")return!1}return!0}var va=class{generateSecretKey(){return le.utils.randomSecretKey()}getPublicKey(t){return O(le.getPublicKey(t))}finalizeEvent(t,e){let n=t;return n.pubkey=O(le.getPublicKey(e)),n.id=Ti(n),n.sig=O(le.sign(Z(Ti(n)),e)),n[it]=!0,n}verifyEvent(t){if(typeof t[it]=="boolean")return t[it];try{let e=Ti(t);if(e!==t.id)return t[it]=!1,!1;let n=le.verify(Z(t.sig),Z(e),Z(t.pubkey));return t[it]=n,n}catch{return t[it]=!1,!1}}};function Ea(t){if(!xa(t))throw new Error("can't serialize event with wrong or missing properties");return JSON.stringify([0,t.pubkey,t.created_at,t.kind,t.tags,t.content])}function Ti(t){let e=ze(ya.encode(Ea(t)));return O(e)}var tn=new va,io=tn.generateSecretKey,Fd=tn.getPublicKey,ro=tn.finalizeEvent,Fe=tn.verifyEvent;var Aa={titleTo:t=>`To ${t}`,close:"Close",back:"Back",zap:"Send a Zap",zapShort:"Zap",zapAmount:t=>`Send ${t} ${J(t)}`,received:"Received Zaps",seeReceived:"See received Zaps",openList:"Open the list of Zaps",loading:"Loading...",empty:["No Zaps yet!","Send the first Zap!"],more:"Show more",showing:t=>`Showing ${t} Zaps`,noneVerified:"No Zaps could be verified yet.",openUnverified:"See the unverified Zaps",unreachable:"Couldn't reach the relays.",retry:"Try again",anonymousSender:"anonymous",nameless:"nameless",unverified:"unverified",unverifiedHint:"This can't be shown to have reached the recipient. It may be for somebody else, from an unfamiliar wallet, or fake.",openPost:"Open the zapped post",sendTo:"To",you:"You",preview:"This is how it will look",extensionAccount:"Extension account",showName:"Show my name",logIn:"Log in to show my name",change:"Change",changeAccount:"Change the account",amount:"Amount in sats",pickAmount:"Pick an amount",comment:"Comment (optional)",anonymous:"Zap anonymously",publicNamed:"Anyone will be able to see your name, the amount and your comment.",publicAnonymous:"Your name won't be shown. Anyone will be able to see the amount and your comment.",approveInApp:"Approve it in your signer app",approveInNosskey:"Approve it in Nosskey",split:t=>`This post asks to split Zaps between ${t} people. This Zap will go to the author alone.`,doubts:{contact:"The relay names this account as its contact. That may not be where its operator wants to receive money, so check who it is first.",otherAdmin:"This Zap goes to somebody other than the administrator that the relay names. Check who it is first.",unknownAdmin:"It couldn't be checked whether this account runs the relay. Check who it is first."},checkingRecipient:"Checking the recipient...",confirmContact:"Zap this account",gettingInvoice:"Getting an invoice...",wholeSats:"Enter a whole number of sats.",range:(t,e)=>`The recipient's wallet accepts ${t} to ${e} sats.`,payment:"Payment",payTo:t=>`to ${t}`,waiting:"Waiting for the payment... If you have paid already, you can close this. Don't pay again.",copy:"Copy invoice",copied:"Copied!",copyFailed:"Couldn't copy",browserWallet:"Pay with the browser wallet",browserWalletFailed:"The browser wallet didn't pay. You can pay with the QR code instead.",wallet:"Lightning wallet",defaultWallet:"Default wallet",otherWallet:"Another wallet",openWallet:"Open wallet",sent:"Payment sent. Waiting for the Zap to arrive...",arrived:"Your Zap has arrived",errors:{noPost:"Couldn't find the post to zap on the relays.",noRecipient:"This page doesn't say who receives its Zaps, so there is nobody to zap.",relayUnreachable:"Couldn't read the relay's information, so there is nobody to zap.",noRelayContact:"The relay doesn't say whose it is, so there is nobody to zap.",noProfile:"Couldn't find the recipient's profile on the relays.",noAddress:"The recipient has no Lightning address, so they can't receive Zaps.",walletUnreachable:"Couldn't reach the recipient's Lightning wallet.",zapsUnsupported:"The recipient's wallet doesn't support Zaps.",walletInvalid:"The recipient's wallet sent an invalid answer.",walletRefused:"The recipient's wallet refused the request.",wrongAmount:"The recipient's wallet sent an invoice for a different amount, so it isn't shown.",notAZap:"The recipient's wallet returned a plain payment invoice instead of a Zap, so it isn't shown.",notSigned:"The Zap wasn't signed. Try again, or send it anonymously.",badSignature:"The signature that came back is invalid."},unknownError:"Something went wrong. Please try again."},Sa={titleTo:t=>`${t} \u3078\u306EZap`,close:"\u9589\u3058\u308B",back:"\u623B\u308B",zap:"Zap\u3092\u9001\u308B",zapShort:"Zap",zapAmount:t=>`${t} ${J(t)}\u3092\u9001\u308B`,received:"\u5C4A\u3044\u305FZap",seeReceived:"\u5C4A\u3044\u305FZap\u3092\u898B\u308B",openList:"Zap\u306E\u4E00\u89A7\u3092\u958B\u304F",loading:"\u8AAD\u307F\u8FBC\u307F\u4E2D...",empty:["\u307E\u3060Zap\u304C\u3042\u308A\u307E\u305B\u3093","\u6700\u521D\u306EZap\u3092\u9001\u308D\u3046\uFF01"],more:"\u3082\u3063\u3068\u898B\u308B",showing:t=>`${t}\u4EF6\u306EZap\u3092\u8868\u793A\u3057\u3066\u3044\u307E\u3059`,noneVerified:"\u78BA\u8A8D\u3067\u304D\u305FZap\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093\u3002",openUnverified:"\u672A\u78BA\u8A8D\u306EZap\u3092\u898B\u308B",unreachable:"\u30EA\u30EC\u30FC\u306B\u3064\u306A\u304C\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",retry:"\u3082\u3046\u4E00\u5EA6\u8A66\u3059",anonymousSender:"\u533F\u540D",nameless:"\u540D\u524D\u306A\u3057",unverified:"\u672A\u78BA\u8A8D",unverifiedHint:"\u53D7\u53D6\u4EBA\u306B\u5C4A\u3044\u305F\u3068\u78BA\u8A8D\u3067\u304D\u307E\u305B\u3093\u3002\u5225\u306E\u4EBA\u306B\u5C4A\u3044\u305F\u3082\u306E\u3084\u3001\u77E5\u3089\u306A\u3044\u30A6\u30A9\u30EC\u30C3\u30C8\u306E\u3082\u306E\u3001\u507D\u306EZap\u306E\u53EF\u80FD\u6027\u304C\u3042\u308A\u307E\u3059\u3002",openPost:"Zap\u3055\u308C\u305F\u6295\u7A3F\u3092\u958B\u304F",sendTo:"\u9001\u308A\u5148",you:"\u3042\u306A\u305F",preview:"\u3053\u3046\u8868\u793A\u3055\u308C\u307E\u3059",extensionAccount:"\u62E1\u5F35\u6A5F\u80FD\u306E\u30A2\u30AB\u30A6\u30F3\u30C8",showName:"\u540D\u524D\u3092\u8868\u793A",logIn:"\u30ED\u30B0\u30A4\u30F3\u3057\u3066\u540D\u524D\u3092\u51FA\u3059",change:"\u5909\u66F4",changeAccount:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u5909\u66F4",amount:"\u91D1\u984D\uFF08sats\uFF09",pickAmount:"\u91D1\u984D\u3092\u9078\u3076",comment:"\u30B3\u30E1\u30F3\u30C8\uFF08\u4EFB\u610F\uFF09",anonymous:"\u533F\u540D\u3067\u9001\u308B",publicNamed:"\u3042\u306A\u305F\u306E\u540D\u524D\u3001\u91D1\u984D\u3001\u30B3\u30E1\u30F3\u30C8\u306F\u8AB0\u3067\u3082\u898B\u3089\u308C\u307E\u3059\u3002",publicAnonymous:"\u540D\u524D\u306F\u51FA\u307E\u305B\u3093\u3002\u91D1\u984D\u3068\u30B3\u30E1\u30F3\u30C8\u306F\u8AB0\u3067\u3082\u898B\u3089\u308C\u307E\u3059\u3002",approveInApp:"\u7F72\u540D\u30A2\u30D7\u30EA\u3067\u8A31\u53EF\u3057\u3066\u304F\u3060\u3055\u3044",approveInNosskey:"Nosskey\u3067\u8A31\u53EF\u3057\u3066\u304F\u3060\u3055\u3044",split:t=>`\u3053\u306E\u6295\u7A3F\u306FZap\u3092${t}\u4EBA\u3067\u5206\u3051\u308B\u8A2D\u5B9A\u3067\u3059\u304C\u3001\u3053\u306EZap\u306F\u6295\u7A3F\u8005\u3060\u3051\u306B\u5C4A\u304D\u307E\u3059\u3002`,doubts:{contact:"\u30EA\u30EC\u30FC\u304C\u9023\u7D61\u5148\u3068\u3057\u3066\u516C\u958B\u3057\u3066\u3044\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002\u904B\u55B6\u8005\u306E\u53D7\u53D6\u53E3\u3068\u306F\u9650\u3089\u306A\u3044\u306E\u3067\u3001\u5148\u306B\u8AB0\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304B\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",otherAdmin:"\u3053\u306EZap\u306F\u3001\u30EA\u30EC\u30FC\u304C\u516C\u958B\u3057\u3066\u3044\u308B\u7BA1\u7406\u8005\u3068\u306F\u5225\u306E\u4EBA\u306B\u5C4A\u304D\u307E\u3059\u3002\u5148\u306B\u8AB0\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304B\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",unknownAdmin:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u30EA\u30EC\u30FC\u306E\u7BA1\u7406\u8005\u304B\u3069\u3046\u304B\u3092\u78BA\u304B\u3081\u3089\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u5148\u306B\u8AB0\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304B\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002"},checkingRecipient:"\u53D7\u53D6\u4EBA\u3092\u78BA\u8A8D\u4E2D...",confirmContact:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u306B\u9001\u308B",gettingInvoice:"\u30A4\u30F3\u30DC\u30A4\u30B9\u3092\u53D6\u5F97\u4E2D...",wholeSats:"sats\u3092\u6574\u6570\u3067\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",range:(t,e)=>`\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304C\u53D7\u3051\u53D6\u308C\u308B\u306E\u306F${t}\u301C${e} sats\u3067\u3059\u3002`,payment:"\u652F\u6255\u3044",payTo:t=>`\u5B9B\u5148: ${t}`,waiting:"\u652F\u6255\u3044\u3092\u5F85\u3063\u3066\u3044\u307E\u3059... \u652F\u6255\u3044\u6E08\u307F\u306A\u3089\u9589\u3058\u3066\u304B\u307E\u3044\u307E\u305B\u3093\u3002\u3082\u3046\u4E00\u5EA6\u6255\u3046\u5FC5\u8981\u306F\u3042\u308A\u307E\u305B\u3093\u3002",copy:"\u30A4\u30F3\u30DC\u30A4\u30B9\u3092\u30B3\u30D4\u30FC",copied:"\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F",copyFailed:"\u30B3\u30D4\u30FC\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F",browserWallet:"\u30D6\u30E9\u30A6\u30B6\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3067\u6255\u3046",browserWalletFailed:"\u30D6\u30E9\u30A6\u30B6\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3067\u306F\u652F\u6255\u308F\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002QR\u30B3\u30FC\u30C9\u3067\u3082\u652F\u6255\u3048\u307E\u3059\u3002",wallet:"\u30E9\u30A4\u30C8\u30CB\u30F3\u30B0\u30A6\u30A9\u30EC\u30C3\u30C8",defaultWallet:"\u6A19\u6E96\u306E\u30A6\u30A9\u30EC\u30C3\u30C8",otherWallet:"\u307B\u304B\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3092\u9078\u3076",openWallet:"\u30A6\u30A9\u30EC\u30C3\u30C8\u3092\u958B\u304F",sent:"\u652F\u6255\u3044\u307E\u3057\u305F\u3002Zap\u304C\u5C4A\u304F\u306E\u3092\u5F85\u3063\u3066\u3044\u307E\u3059...",arrived:"Zap\u304C\u5C4A\u304D\u307E\u3057\u305F",errors:{noPost:"Zap\u3059\u308B\u6295\u7A3F\u304C\u30EA\u30EC\u30FC\u306B\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",noRecipient:"\u3053\u306E\u30DA\u30FC\u30B8\u306B\u306FZap\u306E\u53D7\u53D6\u4EBA\u304C\u8A2D\u5B9A\u3055\u308C\u3066\u3044\u306A\u3044\u305F\u3081\u3001\u9001\u308A\u5148\u304C\u3042\u308A\u307E\u305B\u3093\u3002",relayUnreachable:"\u30EA\u30EC\u30FC\u306E\u60C5\u5831\u3092\u8AAD\u3081\u306A\u3044\u305F\u3081\u3001Zap\u306E\u9001\u308A\u5148\u304C\u5206\u304B\u308A\u307E\u305B\u3093\u3002",noRelayContact:"\u30EA\u30EC\u30FC\u304C\u7BA1\u7406\u8005\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u516C\u958B\u3057\u3066\u3044\u306A\u3044\u305F\u3081\u3001Zap\u306E\u9001\u308A\u5148\u304C\u3042\u308A\u307E\u305B\u3093\u3002",noProfile:"\u53D7\u53D6\u4EBA\u306E\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u304C\u30EA\u30EC\u30FC\u306B\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",noAddress:"\u53D7\u53D6\u4EBA\u304C\u30E9\u30A4\u30C8\u30CB\u30F3\u30B0\u30A2\u30C9\u30EC\u30B9\u3092\u8A2D\u5B9A\u3057\u3066\u3044\u306A\u3044\u305F\u3081\u3001Zap\u3092\u9001\u308C\u307E\u305B\u3093\u3002",walletUnreachable:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306B\u3064\u306A\u304C\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",zapsUnsupported:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306FZap\u306B\u5BFE\u5FDC\u3057\u3066\u3044\u307E\u305B\u3093\u3002",walletInvalid:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304B\u3089\u6B63\u3057\u3044\u5FDC\u7B54\u304C\u3042\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",walletRefused:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306B\u65AD\u3089\u308C\u307E\u3057\u305F\u3002",wrongAmount:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304B\u3089\u9055\u3046\u91D1\u984D\u306E\u30A4\u30F3\u30DC\u30A4\u30B9\u304C\u5C4A\u3044\u305F\u305F\u3081\u3001\u8868\u793A\u3057\u307E\u305B\u3093\u3002",notAZap:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304CZap\u3067\u306F\u306A\u3044\u901A\u5E38\u306E\u30A4\u30F3\u30DC\u30A4\u30B9\u3092\u8FD4\u3057\u305F\u305F\u3081\u3001\u8868\u793A\u3057\u307E\u305B\u3093\u3002",notSigned:"\u7F72\u540D\u3055\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u8A66\u3059\u304B\u3001\u533F\u540D\u3067\u9001\u3063\u3066\u304F\u3060\u3055\u3044\u3002",badSignature:"\u6B63\u3057\u3044\u7F72\u540D\u304C\u8FD4\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002"},unknownError:"\u3046\u307E\u304F\u3044\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u8A66\u3057\u3066\u304F\u3060\u3055\u3044\u3002"},ka={en:Aa,ja:Sa};function rt(t){let e=t?[t]:navigator.languages;for(let n of e){let i=n.toLowerCase().split("-")[0];if(i==="ja"||i==="en")return i}return"en"}var Y=t=>ka[t];function Rt(t,e){if(t.length<=e)return t;let n=[...t];return n.length>e?`${n.slice(0,e-1).join("")}\u2026`:t}var nn=(t,e,n)=>t.length>e?`${t.slice(0,e-n-1)}\u2026${t.slice(-n)}`:t;function Re(t,e){if(!(t instanceof R))return e.unknownError;let n=e.errors[t.code];return t.detail?`${n} (${t.detail})`:n}var Ri="be1d89794bf92de5dd64c1e60f6a2c70c140abac9932418fee30c5c637fe9479",oo=new Set([Ri,"79f00d3f5a19ec806189fcab03c1be4ff81d18ee4f653c88fac41fe03570f432","f81611363554b64306467234d7396ec88455707633f54738f6c4683535098cd3","f819a63879ab06d51eafe069a0417f49ef58b374254011ad7b5cadc1159fa63d","8fe53b37518e3dbe9bab26d912292001d8b882de9456b7b08b615f912dc8bf4a","8b7cd4981e30ed2dd6b5ef1f816763453b282b3e44f41ef2a3da77ff5ef8d141","abd32a8bc530142cc04a23f9c07239dbbc6664f4f7eeceb8092c0e3530f94e9d","beeb48407a6f087ea8f76dc384a5d88c67ced9bd9fb0cdba90930210df3d92e7","00e43ba66facdb5bd6abe821b049af419f7762090a6c575fa3ef3513da5850ee","8576fd19bfe693cba6f0aee33b8427334306846ec61b65e2d617209e1c021046","6538925ebfb661f418d8c7d074bee2e8afd778701dd89070c2da936d571e55c3"]);var R=class extends Error{code;detail;constructor(e,n){super(n?`${e}: ${n}`:e),this.code=e,this.detail=n}},Ta=/^[0-9a-f]{64}$/i,Ra=/^([a-z0-9._+-]+)@([a-z0-9-]+(?:\.[a-z0-9-]+)+(?::\d+)?)$/i,La=/(?:^|\.)(?:wallet|livingroom)ofsatoshi\.com$/i,ao=new Set;function co(t){if(ao.has(t.callback)||t.nostrPubkey.toLowerCase()===Ri)return!0;try{return La.test(new URL(t.callback).hostname)}catch{return!1}}function lo(t){ao.add(t.callback)}var Ca=90,Pa=50,so=t=>nn(t,Ca,Pa);function Ct(t){let e=t.lud16?.match(Ra);if(e){let[n,i,r]=e;return{url:`https://${r}/.well-known/lnurlp/${encodeURIComponent(i.toLowerCase())}`,label:so(n)}}if(t.lud06)try{let{prefix:n,words:i}=se.decode(t.lud06.toLowerCase(),2e3),r=new URL(new TextDecoder().decode(se.fromWords(i)));if(n==="lnurl"&&r.protocol==="https:")return{url:r.href,label:so(r.host)}}catch{}}var Na=t=>se.encode("lnurl",se.toWords(new TextEncoder().encode(t)),2e3),rn=300*1e3,Lt=new Map,on=new Map;function ho(t,e){let n=on.get(t.url);if(n&&n.expiresAt>Date.now())return n.provider;let i=e?.getProvider(t.url,216e5);return i&&on.set(t.url,{provider:i,expiresAt:Date.now()+rn}),i}function fo(t,e={}){let{force:n=!1,cache:i}=e;if(!n){let s=Lt.get(t.url);if(s&&s.expiresAt>Date.now())return s.provider;let a=i?.getProvider(t.url,216e5);if(a){let c=Promise.resolve(a),l=Date.now()+rn;return Lt.set(t.url,{provider:c,expiresAt:l}),on.set(t.url,{provider:a,expiresAt:l}),c}}let r=Ma(t),o=Date.now()+rn;return Lt.set(t.url,{provider:r,expiresAt:o}),r.then(s=>{on.set(t.url,{provider:s,expiresAt:Date.now()+rn}),i?.setProvider(t.url,s)},()=>{Lt.get(t.url)?.provider===r&&Lt.delete(t.url)}),r}async function Ma(t){let e=await po(t.url),{callback:n,allowsNostr:i,nostrPubkey:r,minSendable:o,maxSendable:s,commentAllowed:a,metadata:c}=e;if(i!==!0||typeof r!="string"||!Ta.test(r))throw new R("zapsUnsupported");if(typeof n!="string"||!Ha(n))throw new R("walletInvalid");return{label:t.label,lnurl:Na(t.url),callback:n,nostrPubkey:r.toLowerCase(),minMsats:Number(o)||1e3,maxMsats:Number(s)||1/0,commentAllowed:Number(a)||0,metadataHash:typeof c=="string"?await Ba(c):void 0}}async function uo(t,e,n){let i=new URL(t.callback);i.searchParams.set("amount",String(n)),i.searchParams.set("nostr",JSON.stringify(e)),i.searchParams.set("lnurl",t.lnurl);let r=e.content;r&&r.length<=t.commentAllowed&&i.searchParams.set("comment",r);let{pr:o}=await po(i.href);if(typeof o!="string")throw new R("walletInvalid");if(Ci(o)!==n)throw new R("wrongAmount");if(t.metadataHash&&_a(o)===t.metadataHash)throw new R("notAZap");return o}var Ia=21e6*1e8*1e3;function Ci(t){let e=Oa(t);return e!==void 0&&e<=Ia?e:void 0}function _a(t){let e=t.toLowerCase();if(!e.includes("1"))return;let n=se.decodeUnsafe(e,!1);if(!n||!/^ln(?:bc|tb|bcrt)/.test(n.prefix))return;let{words:i}=n,r=i.length-104;for(let o=7;o+3<=r;){let s=i[o],a=i[o+1]<<5|i[o+2],c=o+3;if(o=c+a,o>r)return;if(s===23&&a===52){let l=se.fromWordsUnsafe(i.slice(c,o));return l?.length===32?Fn.encode(l):void 0}}}async function Ba(t){let e=globalThis.crypto?.subtle;if(e)try{let n=await e.digest("SHA-256",new TextEncoder().encode(t));return Fn.encode(new Uint8Array(n))}catch{return}}function Oa(t){let e=t.match(/^lnbc(\d+)([munp]?)1[02-9ac-hj-np-z]+$/i);if(!e)return;let n=BigInt(e[1]);switch(e[2].toLowerCase()){case"m":return Number(n*100000000n);case"u":return Number(n*100000n);case"n":return Number(n*100n);case"p":return n%10n===0n?Number(n/10n):void 0;default:return Number(n*100000000000n)}}function Ha(t){try{return new URL(t).protocol==="https:"}catch{return!1}}async function po(t){let e;try{e=await(await fetch(t,{signal:AbortSignal.timeout(15e3),credentials:"omit"})).json()}catch{throw new R("walletUnreachable")}if(!e||typeof e!="object")throw new R("walletInvalid");let n=e;if(n.status==="ERROR")throw new R("walletRefused",typeof n.reason=="string"?n.reason.slice(0,200):void 0);return n}var V=(t,e)=>t.tags.find(n=>n[0]===e)?.[1];var Za=1440*60,sn=({signer:t,recipient:e},n)=>e===n.pubkey&&(t===n.signer||oo.has(t));function mo(t){let{target:e,recipient:n,address:i=e.address,kind:r,msats:o,comment:s,relays:a,lnurl:c}=t,l=[["relays",...a],["amount",String(o)],["lnurl",c],["p",n]];return e.eventId&&l.push(["e",e.eventId]),i&&l.push(["a",i]),r!==void 0&&l.push(["k",String(r)]),{kind:9734,created_at:Math.floor(Date.now()/1e3),content:s,tags:l}}function go(t){return ro({...t,tags:[...t.tags,["anon"]]},io())}async function yo(t,e,n){let i;try{i=await(e?e.signEvent(t,n):window.nostr?.signEvent(t))}catch{}if(!i||typeof i!="object")throw new R("notSigned");let{id:r,pubkey:o,created_at:s,kind:a,tags:c,content:l,sig:h}=i,f={id:r,pubkey:o,created_at:s,kind:a,tags:c,content:l,sig:h},p=!1;try{p=a===t.kind&&l===t.content&&JSON.stringify(c)===JSON.stringify(t.tags)&&Fe(f)}catch{}if(!p)throw new R("badSignature");if(e?.pubkey&&o!==e.pubkey)throw new R("notSigned");return f}function bo(t,e){if(t.kind!==9735||t.created_at>Date.now()/1e3+Za)return;let n=V(t,"bolt11"),i=V(t,"description");if(!n||!i)return;let r=Da(i);if(!r)return;let o=Ci(n),s=V(r,"amount");if(!o||s!==void 0&&Number(s)!==o)return;let a=V(r,"e"),c=V(r,"a"),l=c!==void 0&&(c===e.address||c===e.strictAddress);if(e.type==="profile"&&e.address===void 0&&V(r,"p")===e.pubkey||e.type==="event"&&a===e.eventId||l)return{id:t.id,createdAt:t.created_at,signer:t.pubkey,recipient:V(r,"p"),sender:r.tags.some(f=>f[0]==="anon")?void 0:r.pubkey,comment:r.content.trim(),msats:o,invoice:n.toLowerCase(),zappedEventId:a,zappedAddress:c}}function Da(t){let e=t.replace(/[\u0000-\u001f]/g,n=>`\\u${n.charCodeAt(0).toString(16).padStart(4,"0")}`);for(let n of new Set([t,e]))try{let i=JSON.parse(n),r=typeof i=="string"?JSON.parse(i):i;if(r.kind===9734&&Fe(r))return r}catch{}}function wo(t){let e=t.tags.filter(i=>i[0]==="zap"&&/^[0-9a-f]{64}$/.test(i[1]??"")),n=e.some(i=>i[3]);return e.filter(i=>!n||Number(i[3])>0).map(i=>({pubkey:i[1],relay:i[2]||void 0}))}var Pi=600,ot=class{#e;#i;#t;#n;#o;#d;#a=new Set;#r=[];#s=new AbortController;#c=Math.floor(Date.now()/1e3);#l=1/0;#u=!1;#f;#g=!1;#b;constructor(e,n,i,r,o){if(this.#e=e,this.#i=n.then(s=>this.#t=s),this.#i.catch(()=>{}),this.#d=r,o){let s=[...o.receipts].sort((h,f)=>f.createdAt-h.createdAt);for(let h of s){if(this.#a.has(h.id))continue;let f=`${h.signer} ${h.invoice}`;this.#a.add(h.id),this.#a.add(f),this.#r.push(h)}let a=new Set(o.relays);this.#o={relays:a,until:o.until,isDone:o.isDone,readAt:o.cachedAt};let c=i.filter(h=>a.has(h)),l=i.filter(h=>!a.has(h));this.#n=[],c.length>0&&this.#n.push(this.#p(this.#o,c)),l.length>0||this.#n.length===0?this.#n.push({relays:l.length>0?l:i,hasAnswered:!1,isDone:!1}):this.#l=o.isDone?-1/0:o.until??1/0}else this.#n=[{relays:i,hasAnswered:!1,isDone:!1}]}#p({until:e,isDone:n,readAt:i},r){return{relays:r,until:e,isDone:n,readAt:i,complete:r,hasAnswered:!0}}get#w(){return this.#n.flatMap(({relays:e})=>e)}addRelays(e){let n=this.#w,i=e.filter(a=>!n.includes(a));if(i.length===0||this.#s.signal.aborted)return!1;let r=this.#o,o=r?i.filter(a=>r.relays.has(a)):[],s=r?i.filter(a=>!r.relays.has(a)):i;if(o.length>0&&r&&this.#n.push(this.#p(r,o)),s.length>0){let a={relays:s,hasAnswered:!1,isDone:!1};this.#n.push(a),this.#u&&this.#t&&this.#m(a,this.#t)}return this.#f&&this.listen(),s.length>0||o.length>0&&!r.isDone}snapshot(){let e=this.#n.filter(({hasAnswered:a})=>a);if(e.length===0)return;let n=[...this.#r].sort((a,c)=>c.createdAt-a.createdAt),i=[...new Set(e.flatMap(({complete:a=[]})=>a))],r={relays:i,isPartial:this.#w.some(a=>!i.includes(a)),cachedAt:Math.min(...e.map(({readAt:a=0})=>a))};if(n.length>20){let a=n.slice(0,20),c=this.#n.filter(({hasAnswered:h,isDone:f})=>h&&!f),l=Math.max(a[19].createdAt,...c.map(({until:h=1/0})=>h));return{receipts:a,isDone:!1,...Number.isFinite(l)?{until:l}:{},...r}}let o=this.#n.every(a=>a.isDone),s=o||!Number.isFinite(this.#l)?void 0:this.#l;return{receipts:n,isDone:o,...s!==void 0?{until:s}:{},...r}}async loadMore(){this.#u=!0;let e=await this.#i,n=({until:i=1/0})=>i;for(;;){let i=this.#n.filter(({isDone:l})=>!l);if(i.length===0)return"end";let r=Math.max(...i.map(n));if(r<this.#l)return this.#l=r,"more";let o=i.filter(l=>n(l)===r),s=l=>Promise.all(l.map(h=>h.loading??this.#m(h,e))),a=await s(o),c=o.filter((l,h)=>!a[h]);if(c.length>0&&c.length===o.length){let l=await s(i.filter(p=>!o.includes(p))),h=c.some(({hasAnswered:p})=>p),f=this.#n.some(({hasAnswered:p})=>p);if(!l.some(Boolean)&&(h||!f))return"unreachable"}if(this.#s.signal.aborted)return"end";for(let l of c)l.isDone=!0,l.complete=[]}}#m(e,n){return e.loading=this.#h(e,n).finally(()=>e.loading=void 0),e.loading}async#h(e,{receiptFilter:n}){let{relays:i,until:r}=e,o=new Map,s=!1,a=Date.now(),c=[],l=!1,h,f=()=>{},p=new Promise(x=>f=()=>x(!0)),u=()=>{l&&o.size>=20&&f()},m=this.#e.collect(i,{...n,limit:20,until:r},x=>{o.set(x.id,x.created_at),s=this.#v(x)||s,u()},{timeoutMs:8e3,signal:this.#s.signal,onAnswer:x=>{c.push(x),h??=setTimeout(()=>{l=!0,u()},2e3)}}),g=await Promise.race([m,p]);if(clearTimeout(h),!g)return!1;if(e.hasAnswered=!0,e.readAt??=a,e.complete=e.complete?.filter(x=>c.includes(x))??[...c],o.size<20)return e.isDone=!0,!0;let b=[...o.values()].sort((x,k)=>k-x)[19];return e.until=s||b!==r?b:b-1,!0}#y(){return this.#b?{kinds:[9735],"#p":[this.#b]}:this.#t?.receiptFilter}listen({reconnect:e=!1,since:n}={}){if(this.#s.signal.aborted)return;if(this.#g=!0,!this.#t){this.#i.then(()=>{this.#g&&this.listen({reconnect:e,since:n})}).catch(()=>{});return}this.#f?.(),e&&!this.#n.some(({loading:r})=>r)&&this.#e.disconnect(this.#w);let i=this.#y();this.#f=this.#e.subscribe(this.#w,{...i,since:n??this.#c-Pi},r=>this.#v(r))}expectFrom(e,{keepListening:n=!0}={}){let i=this.#y();if(!e&&!n){this.#b=void 0,this.#g=!1,this.#f?.(),this.#f=void 0;return}if(e===this.#b&&this.#g)return;this.#b=e;let r=this.#y();this.#f&&i&&r&&Ua(i,r)||this.listen()}close(){this.#s.abort(),this.#g=!1,this.#f?.(),this.#f=void 0}#v(e){if(!this.#t||this.#s.signal.aborted||this.#a.has(e.id))return!1;this.#a.add(e.id);let n=bo(e,this.#t);if(!n)return!0;let i=`${n.signer} ${n.invoice}`;return this.#a.has(i)||(this.#r.push(n),this.#d(n)),this.#a.add(i),!0}};function Ua(t,e){let n=Object.keys(t).filter(r=>t[r]!==void 0),i=Object.keys(e).filter(r=>e[r]!==void 0);return n.length!==i.length?!1:n.every(r=>{if(!Object.hasOwn(e,r))return!1;let o=t[r],s=e[r];if(o===s)return!0;if(!Array.isArray(o)||!Array.isArray(s)||o.length!==s.length)return!1;let a=[...o].sort(),c=[...s].sort();return a.every((l,h)=>l===c[h])})}async function xo(t,e,n,i){return n.length===0||!await Fa(t,e,n,i)?ce:n.some(r=>ce.includes(r))?n:[...n,ce[0]]}function Fa(t,e,n,i){let r={kinds:[9735],"#p":[e],limit:1};return new Promise(o=>{let s=n.map(async a=>{await t.collect([a],r,()=>{},{timeoutMs:3e3,signal:i})&&o(!0)});Promise.all(s).then(()=>o(!1))})}var qa=typeof document>"u"?void 0:document.currentScript?.src,Ni=0;async function vo(){try{return await import(Wa(Va(qa,"")))}catch(t){throw Ni++,t}}var Wa=t=>Ni?`${t}?${Ni}`:t;function Va(t,e){let{origin:n,hostname:i}=new URL(t||"https://cdn.jsdelivr.net"),r=`anyzap@${e}/dist/login.js`;return i.endsWith(".jsdelivr.net")?`${n}/npm/${r}`:i==="unpkg.com"?`${n}/${r}`:new URL("login.js",t).href}var mh=new TextDecoder("utf-8"),ja=new TextEncoder;function at(t){try{t.indexOf("://")===-1&&(t="wss://"+t);let e=new URL(t);return e.protocol==="http:"?e.protocol="ws:":e.protocol==="https:"&&(e.protocol="wss:"),e.pathname=e.pathname.replace(/\/+/g,"/"),e.pathname.endsWith("/")&&(e.pathname=e.pathname.slice(0,-1)),(e.port==="80"&&e.protocol==="ws:"||e.port==="443"&&e.protocol==="wss:")&&(e.port=""),e.searchParams.sort(),e.hash="",e.toString()}catch{throw new Error(`Invalid URL: ${t}`)}}function Ka(t){if(t.length!==64)return!1;for(let e=0;e<64;e++){let n=t.charCodeAt(e);if(isNaN(n)||n<48||n>102||n>57&&n<97)return!1}return!0}var st=Symbol("verified"),Ga=t=>t instanceof Object;function Ya(t){if(!Ga(t)||typeof t.kind!="number"||typeof t.content!="string"||typeof t.created_at!="number"||typeof t.pubkey!="string"||!Ka(t.pubkey)||!Array.isArray(t.tags))return!1;for(let e=0;e<t.tags.length;e++){let n=t.tags[e];if(!Array.isArray(n))return!1;for(let i=0;i<n.length;i++)if(typeof n[i]!="string")return!1}return!0}var Xa=class{generateSecretKey(){return le.utils.randomSecretKey()}getPublicKey(t){return O(le.getPublicKey(t))}finalizeEvent(t,e){let n=t;return n.pubkey=O(le.getPublicKey(e)),n.id=Mi(n),n.sig=O(le.sign(Z(Mi(n)),e)),n[st]=!0,n}verifyEvent(t){if(typeof t[st]=="boolean")return t[st];try{let e=Mi(t);if(e!==t.id)return t[st]=!1,!1;let n=le.verify(Z(t.sig),Z(e),Z(t.pubkey));return t[st]=n,n}catch{return t[st]=!1,!1}}};function Ja(t){if(!Ya(t))throw new Error("can't serialize event with wrong or missing properties");return JSON.stringify([0,t.pubkey,t.created_at,t.kind,t.tags,t.content])}function Mi(t){let e=ze(ja.encode(Ja(t)));return O(e)}var an=new Xa,yh=an.generateSecretKey,bh=an.getPublicKey,wh=an.finalizeEvent,Qa=an.verifyEvent,ec=22242;function tc(t,e){if(t.ids&&t.ids.indexOf(e.id)===-1||t.kinds&&t.kinds.indexOf(e.kind)===-1||t.authors&&t.authors.indexOf(e.pubkey)===-1)return!1;for(let n in t)if(n[0]==="#"){let i=n.slice(1),r=t[`#${i}`];if(r&&!e.tags.find(([o,s])=>o===n.slice(1)&&r.indexOf(s)!==-1))return!1}return!(t.since&&e.created_at<t.since||t.until&&e.created_at>t.until)}function nc(t,e){for(let n=0;n<t.length;n++)if(tc(t[n],e))return!0;return!1}function ic(t,e){let n=e.length+3,i=t.indexOf(`"${e}":`)+n,r=t.slice(i).indexOf('"')+i+1;return t.slice(r,r+64)}function rc(t){let e=t.slice(0,22).indexOf('"EVENT"');if(e===-1)return null;let n=t.slice(e+7+1).indexOf('"');if(n===-1)return null;let i=e+7+1+n,r=t.slice(i+1,80).indexOf('"');if(r===-1)return null;let o=i+1+r;return t.slice(i+1,o)}function oc(t,e){return{kind:ec,created_at:Math.floor(Date.now()/1e3),tags:[["relay",t],["challenge",e]],content:""}}var Ii=class extends Error{constructor(t,e){super(`Tried to send message '${t} on a closed connection to ${e}.`),this.name="SendingOnClosedConnection"}},Eo=class{url;_connected=!1;onclose=null;onnotice=t=>console.debug(`NOTICE from ${this.url}: ${t}`);onauth;baseEoseTimeout=4400;publishTimeout=4400;pingFrequency=29e3;pingTimeout=2e4;resubscribeBackoff=[1e4,1e4,1e4,2e4,2e4,3e4,6e4];openSubs=new Map;enablePing;enableReconnect;idleTimeout=0;idleSince=Date.now();ongoingOperations=0;reconnectTimeoutHandle;pingIntervalHandle;reconnectAttempts=0;skipReconnection=!1;idleTimeoutHandle;connectionPromise;openCountRequests=new Map;openEventPublishes=new Map;ws;challenge;authPromise;serial=0;verifyEvent;_WebSocket;constructor(t,e){this.url=at(t),this.verifyEvent=e.verifyEvent,this._WebSocket=e.websocketImplementation||WebSocket,this.enablePing=e.enablePing,this.enableReconnect=e.enableReconnect||!1,e.idleTimeout&&(this.idleTimeout=e.idleTimeout)}static async connect(t,e){let n=new Eo(t,e);return await n.connect(e),n}closeAllSubscriptions(t){for(let[e,n]of this.openSubs)n.close(t);this.openSubs.clear();for(let[e,n]of this.openEventPublishes)n.reject(new Error(t));this.openEventPublishes.clear();for(let[e,n]of this.openCountRequests)n.reject(new Error(t));this.openCountRequests.clear()}get connected(){return this._connected}clearIdleTimeout(){this.idleTimeoutHandle&&(clearTimeout(this.idleTimeoutHandle),this.idleTimeoutHandle=void 0)}scheduleIdleClose(){this.clearIdleTimeout(),this.idleTimeout>0&&(this.idleTimeoutHandle=setTimeout(()=>{this.ongoingOperations===0&&this.idleSince&&this.close()},this.idleTimeout))}async reconnect(){let t=this.resubscribeBackoff[Math.min(this.reconnectAttempts,this.resubscribeBackoff.length-1)];this.reconnectAttempts++,this.reconnectTimeoutHandle=setTimeout(async()=>{try{await this.connect()}catch{}},t)}handleHardClose(t){this.ws&&(this.ws.onopen=null,this.ws.onerror=null,this.ws.onclose=null),this.pingIntervalHandle&&(clearInterval(this.pingIntervalHandle),this.pingIntervalHandle=void 0),this._connected=!1,this.connectionPromise=void 0,this.idleSince=void 0,this.clearIdleTimeout(),this.enableReconnect&&!this.skipReconnection?this.reconnect():(this.onclose?.(),this.closeAllSubscriptions(t))}async connect(t){let e;return this.connectionPromise?this.connectionPromise:(this.challenge=void 0,this.authPromise=void 0,this.skipReconnection=!1,this.connectionPromise=new Promise((n,i)=>{t?.timeout&&(e=setTimeout(()=>{i("connection timed out"),this.connectionPromise=void 0,this.reconnectAttempts===0&&(this.skipReconnection=!0),this.ws?.close?.(),this.handleHardClose("relay connection timed out")},t.timeout)),t?.abort&&(t.abort.onabort=i);try{this.ws=new this._WebSocket(this.url)}catch(r){clearTimeout(e),i(r);return}this.ws.onopen=()=>{this.reconnectTimeoutHandle&&(clearTimeout(this.reconnectTimeoutHandle),this.reconnectTimeoutHandle=void 0),clearTimeout(e),this._connected=!0;let r=this.reconnectAttempts>0;this.reconnectAttempts=0;for(let o of this.openSubs.values()){o.eosed=!1;let s=r?o.lastEmitted:void 0,a;if(s!==void 0){a=o.filters.map(l=>l.since),o.filters=o.filters.map(l=>({...l}));let c=Math.min(Math.floor(Date.now()/1e3),s);for(let l of o.filters)l.since=c}if(o.fire(),a)for(let c=0;c<o.filters.length;c++){let l=a[c];l===void 0?delete o.filters[c].since:o.filters[c].since=l}}this.enablePing&&(this.pingIntervalHandle=setInterval(()=>this.pingpong(),this.pingFrequency)),n()},this.ws.onerror=()=>{clearTimeout(e),i("connection failed"),this.connectionPromise=void 0,this.reconnectAttempts===0&&(this.skipReconnection=!0),this.ws?.close?.(),this.handleHardClose("relay connection failed")},this.ws.onclose=r=>{clearTimeout(e),i(r.message||"websocket closed"),this.handleHardClose("relay connection closed")},this.ws.onmessage=this._onmessage.bind(this)}),this.connectionPromise)}waitForPingPong(){return new Promise(t=>{this.ws.once("pong",()=>t(!0)),this.ws.ping()})}waitForDummyReq(){return new Promise((t,e)=>{if(!this.connectionPromise)return e(new Error(`no connection to ${this.url}, can't ping`));try{let n=this.subscribe([{ids:["aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"],limit:1}],{label:"<forced-ping>",oneose:()=>{t(!0),n.close()},onclose(){t(!0)},eoseTimeout:this.pingTimeout+1e3})}catch(n){e(n)}})}async pingpong(){this.ws?.readyState===1&&(await Promise.any([this.ws&&this.ws.ping&&this.ws.once?this.waitForPingPong():this.waitForDummyReq(),new Promise(e=>setTimeout(()=>e(!1),this.pingTimeout))])||this.ws?.readyState===this._WebSocket.OPEN&&this.ws?.close())}async send(t){if(!this.connectionPromise)throw new Ii(t,this.url);this.connectionPromise.then(()=>{this.ws?.send(t)})}async auth(t){let e=this.challenge;if(!e)throw new Error("can't perform auth, no challenge was received");if(this.authPromise)return this.authPromise;let n=new Promise(async(i,r)=>{try{let o=await t(oc(this.url,e)),s=setTimeout(()=>{let a=this.openEventPublishes.get(o.id);a&&(a.reject(new Error("auth timed out")),this.openEventPublishes.delete(o.id))},this.publishTimeout);this.openEventPublishes.set(o.id,{resolve:i,reject:r,timeout:s});try{await this.send('["AUTH",'+JSON.stringify(o)+"]")}catch(a){throw clearTimeout(s),this.openEventPublishes.delete(o.id),a}}catch(o){r(o)}});return n.catch(()=>{this.authPromise===n&&(this.authPromise=void 0)}),this.authPromise=n,n}async publish(t){this.idleSince=void 0,this.clearIdleTimeout(),this.ongoingOperations++;let e=new Promise((n,i)=>{let r=setTimeout(()=>{let o=this.openEventPublishes.get(t.id);o&&(o.reject(new Error("publish timed out")),this.openEventPublishes.delete(t.id))},this.publishTimeout);this.openEventPublishes.set(t.id,{resolve:n,reject:i,timeout:r})});try{await this.send('["EVENT",'+JSON.stringify(t)+"]")}catch(n){let i=this.openEventPublishes.get(t.id);i&&(i.reject(n),this.openEventPublishes.delete(t.id))}return this.ongoingOperations--,this.ongoingOperations===0&&(this.idleSince=Date.now(),this.scheduleIdleClose()),e}async count(t,e){return(await this.countWithHLL(t,e)).count}async countWithHLL(t,e){this.serial++;let n=e?.id||"count:"+this.serial,i=new Promise((r,o)=>{this.openCountRequests.set(n,{resolve:r,reject:o})});try{await this.send('["COUNT","'+n+'",'+JSON.stringify(t).substring(1))}catch(r){let o=this.openCountRequests.get(n);o&&(o.reject(r),this.openCountRequests.delete(n))}return i}subscribe(t,e){e.label!=="<forced-ping>"&&(this.idleSince=void 0,this.clearIdleTimeout(),this.ongoingOperations++);let n=this.prepareSubscription(t,e);return n.fire(),e.abort&&(e.abort.onabort=()=>n.close(String(e.abort.reason||"<aborted>"))),n}prepareSubscription(t,e){this.serial++;let n=e.id||(e.label?e.label+":":"sub:")+this.serial,i=new sc(this,n,t,e);return this.openSubs.set(n,i),i}close(){this.skipReconnection=!0,this.reconnectTimeoutHandle&&(clearTimeout(this.reconnectTimeoutHandle),this.reconnectTimeoutHandle=void 0),this.pingIntervalHandle&&(clearInterval(this.pingIntervalHandle),this.pingIntervalHandle=void 0),this.closeAllSubscriptions("relay connection closed by us"),this._connected=!1,this.connectionPromise=void 0,this.idleSince=void 0,this.clearIdleTimeout(),this.onclose?.(),this.ws&&(this.ws.onopen=null,this.ws.onerror=null,this.ws.onclose=null,this.ws.readyState!==this._WebSocket.CLOSING&&this.ws.readyState!==this._WebSocket.CLOSED&&this.ws.close())}_onmessage(t){let e=t.data;if(!e)return;let n=rc(e);if(n){let i=this.openSubs.get(n);if(!i)return;let r=ic(e,"id"),o=i.alreadyHaveEvent?.(r);if(i.receivedEvent?.(this,r),o)return}try{let i=JSON.parse(e);switch(i[0]){case"EVENT":{let r=this.openSubs.get(i[1]),o=i[2];nc(r.filters,o)&&this.verifyEvent(o,this.url)?((!r.lastEmitted||r.lastEmitted<o.created_at)&&(r.lastEmitted=o.created_at),r.onevent(o)):r.oninvalidevent?.(o);return}case"COUNT":{let r=i[1],o=i[2],s=this.openCountRequests.get(r);s&&(s.resolve(o),this.openCountRequests.delete(r));return}case"EOSE":{let r=this.openSubs.get(i[1]);if(!r)return;r.receivedEose();return}case"OK":{let r=i[1],o=i[2],s=i[3],a=this.openEventPublishes.get(r);a&&(clearTimeout(a.timeout),o?a.resolve(s):a.reject(new Error(s)),this.openEventPublishes.delete(r));return}case"CLOSED":{let r=i[1],o=this.openSubs.get(r);if(!o){let s=this.openCountRequests.get(r);s&&(s.reject(new Error(i[2])),this.openCountRequests.delete(r));return}o.closed=!0,o.close(i[2]);return}case"NOTICE":{this.onnotice(i[1]);return}case"AUTH":{this.challenge=i[1],this.onauth&&this.auth(this.onauth).catch(r=>{r instanceof Ii||console.warn("automatic auth failed:",r)});return}default:{this.openSubs.get(i[1])?.oncustom?.(i);return}}}catch(i){try{let[r,o,s]=JSON.parse(e);console.warn(`[nostr] relay ${this.url} error processing message:`,i,s)}catch{console.warn(`[nostr] relay ${this.url} error processing message:`,i)}return}}},sc=class{relay;id;lastEmitted;closed=!1;eosed=!1;filters;alreadyHaveEvent;receivedEvent;onevent;oninvalidevent;oneose;onclose;oncustom;eoseTimeout;eoseTimeoutHandle;constructor(t,e,n,i){if(n.length===0)throw new Error("subscription can't be created with zero filters");this.relay=t,this.filters=n,this.id=e,this.alreadyHaveEvent=i.alreadyHaveEvent,this.receivedEvent=i.receivedEvent,this.eoseTimeout=i.eoseTimeout||t.baseEoseTimeout,this.oneose=i.oneose,this.onclose=i.onclose,this.oninvalidevent=i.oninvalidevent,this.onevent=i.onevent||(r=>{console.warn(`onevent() callback not defined for subscription '${this.id}' in relay ${this.relay.url}. event received:`,r)})}fire(){this.relay.send('["REQ","'+this.id+'",'+JSON.stringify(this.filters).substring(1)).catch(()=>{clearTimeout(this.eoseTimeoutHandle),this.close("relay connection closed")}),this.eoseTimeoutHandle=setTimeout(this.receivedEose.bind(this),this.eoseTimeout)}receivedEose(){this.eosed||(clearTimeout(this.eoseTimeoutHandle),this.eosed=!0,this.oneose?.())}close(t="closed by caller"){!this.closed&&this.relay.connected&&(this.relay.send('["CLOSE",'+JSON.stringify(this.id)+"]").catch(e=>{e instanceof Ii||console.warn("sending CLOSE failed:",e)}),this.closed=!0),this.relay.openSubs.delete(this.id),this.id.startsWith("<forced-ping>")||(this.relay.ongoingOperations--,this.relay.ongoingOperations===0&&(this.relay.idleSince=Date.now(),this.relay.scheduleIdleClose())),this.onclose?.(t)}},Ce=256,ac=Ce*2,xh=new TextEncoder;function cc(t,e){switch(e){case"reactions":return{"#e":[t],kinds:[7]};case"reposts":return{"#e":[t],kinds:[6]};case"quotes":return{"#q":[t],kinds:[1,1111]};case"replies":return{"#e":[t],kinds:[1]};case"comments":return{"#E":[t],kinds:[1111]};case"followers":return{"#p":[t],kinds:[3]}}}function lc(){return new Uint8Array(Ce)}function dc(t){if(t.length!==ac||!/^[0-9a-f]+$/.test(t))return;let e=new Uint8Array(Ce);for(let n=0;n<Ce;n++)e[n]=parseInt(t.slice(n*2,n*2+2),16);return e}function hc(t){if(t.length!==Ce)throw new Error(`invalid number of registers ${t.length}`);let e="";for(let n=0;n<Ce;n++)e+=t[n].toString(16).padStart(2,"0");return e}function fc(t,e){if(t.length===0&&(t=lc()),t.length!==Ce)throw new Error(`invalid number of registers ${t.length}`);if(e.length!==Ce)throw new Error(`invalid number of registers ${e.length}`);for(let n=0;n<Ce;n++)e[n]>t[n]&&(t[n]=e[n]);return t}var uc=class{relays=new Map;seenOn=new Map;trackRelays=!1;verifyEvent;enablePing;enableReconnect;idleTimeout=2e4;automaticallyAuth;onRelayConnectionFailure;onRelayConnectionSuccess;allowConnectingToRelay;maxWaitForConnection;_WebSocket;constructor(t){this.verifyEvent=t.verifyEvent,this._WebSocket=t.websocketImplementation,this.enablePing=t.enablePing,this.enableReconnect=t.enableReconnect||!1,t.idleTimeout&&(this.idleTimeout=t.idleTimeout),this.automaticallyAuth=t.automaticallyAuth,this.onRelayConnectionFailure=t.onRelayConnectionFailure,this.onRelayConnectionSuccess=t.onRelayConnectionSuccess,this.allowConnectingToRelay=t.allowConnectingToRelay,this.maxWaitForConnection=t.maxWaitForConnection||3e3}async ensureRelay(t,e){t=at(t);let n=this.relays.get(t);if(n||(n=new Eo(t,{verifyEvent:this.verifyEvent,websocketImplementation:this._WebSocket,enablePing:this.enablePing,enableReconnect:this.enableReconnect,idleTimeout:this.idleTimeout}),n.onclose=()=>{this.relays.delete(t)},this.relays.set(t,n)),this.automaticallyAuth){let i=this.automaticallyAuth(t);i&&(n.onauth=i)}try{await n.connect({timeout:e?.connectionTimeout,abort:e?.abort})}catch(i){throw this.relays.delete(t),i}return n}close(t){t.map(at).forEach(e=>{this.relays.get(e)?.close(),this.relays.delete(e)})}subscribe(t,e,n){let i=[],r=[];for(let o=0;o<t.length;o++){let s=at(t[o]);i.find(a=>a.url===s)||r.indexOf(s)===-1&&(r.push(s),i.push({url:s,filter:e}))}return this.subscribeMap(i,n)}subscribeMany(t,e,n){return this.subscribe(t,e,n)}subscribeMap(t,e){let n=new Map;for(let u of t){let{url:m,filter:g}=u;n.has(m)||n.set(m,[]),n.get(m).push(g)}let i=Array.from(n.entries()).map(([u,m])=>({url:u,filters:m}));this.trackRelays&&(e.receivedEvent=(u,m)=>{let g=this.seenOn.get(m);g||(g=new Set,this.seenOn.set(m,g)),g.add(u)});let r=new Set,o=[],s=[],a=u=>{s[u]||(s[u]=!0,s.filter(m=>m).length===i.length&&(e.oneose?.(),a=()=>{}))},c=[],l=(u,m,g)=>{c[u]||(a(u),c[u]={url:m,reason:g},c.filter(b=>b).length===i.length&&(e.onclose?.(c),l=()=>{}))},h=u=>e.alreadyHaveEvent?.(u)?!0:r.has(u),f=function(u){r.add(u.id),e.onevent?.call(this,u)},p=Promise.all(i.map(async({url:u,filters:m},g)=>{if(this.allowConnectingToRelay?.(u,["read",m])===!1){l(g,u,"connection skipped by allowConnectingToRelay");return}let b;try{b=await this.ensureRelay(u,{connectionTimeout:this.maxWaitForConnection<(e.maxWait||0)?Math.max(e.maxWait*.8,e.maxWait-1e3):this.maxWaitForConnection,abort:e.abort})}catch(k){this.onRelayConnectionFailure?.(u),l(g,u,k?.message||String(k));return}this.onRelayConnectionSuccess?.(u);let x=b.subscribe(m,{...e,oneose:()=>a(g),onclose:k=>{k.startsWith("auth-required: ")&&e.onauth?b.auth(e.onauth).then(()=>{b.subscribe(m,{...e,oneose:()=>a(g),onclose:v=>{l(g,u,v)},onevent:e.onevent&&f,alreadyHaveEvent:h,eoseTimeout:e.maxWait,abort:e.abort})}).catch(v=>{l(g,u,`auth was required and attempted, but failed with: ${v}`)}):l(g,u,k)},onevent:e.onevent&&f,alreadyHaveEvent:h,eoseTimeout:e.maxWait,abort:e.abort});o.push(x)}));return{async close(u){await p,o.forEach(m=>{m.close(u)})}}}subscribeEose(t,e,n){let i;return i=this.subscribe(t,e,{...n,oneose(){let r="closed automatically on eose";i?i.close(r):n.onclose?.(t.map(o=>({url:o,reason:r})))}}),i}subscribeManyEose(t,e,n){return this.subscribeEose(t,e,n)}async querySync(t,e,n){return new Promise(async i=>{let r=[];this.subscribeEose(t,e,{...n,onevent(o){r.push(o)},onclose(o){i(r)}})})}async get(t,e,n){e.limit=1;let i=await this.querySync(t,e,n);return i.sort((r,o)=>o.created_at-r.created_at),i[0]||null}async countMany(t,e,n,i){let r=cc(e,n),o=[];for(let l=0;l<t.length;l++){let h=at(t[l]);o.indexOf(h)===-1&&o.push(h)}let s=await Promise.all(o.map(async l=>{if(this.allowConnectingToRelay?.(l,["read",[r]])===!1)return null;let h;try{h=await this.ensureRelay(l,{connectionTimeout:this.maxWaitForConnection<(i?.maxWait||0)?Math.max(i.maxWait*.8,i.maxWait-1e3):this.maxWaitForConnection,abort:i?.abort})}catch{return this.onRelayConnectionFailure?.(l),null}return this.onRelayConnectionSuccess?.(l),h.countWithHLL([r],{id:i?.id}).catch(()=>null)})),a=0,c;for(let l of s){if(!l||(l.count>a&&(a=l.count),!l.hll||l.hll.length!==512))continue;let h=dc(l.hll);h&&(c=fc(c||new Uint8Array(0),h))}return c?{count:a,hll:hc(c)}:{count:a}}publish(t,e,n){return t.map(at).map(async(i,r,o)=>{if(o.indexOf(i)!==r)return Promise.reject("duplicate url");if(this.allowConnectingToRelay?.(i,["write",e])===!1)return Promise.reject("connection skipped by allowConnectingToRelay");let s;try{s=await this.ensureRelay(i,{connectionTimeout:this.maxWaitForConnection<(n?.maxWait||0)?Math.max(n.maxWait*.8,n.maxWait-1e3):this.maxWaitForConnection,abort:n?.abort})}catch(a){return this.onRelayConnectionFailure?.(i),Promise.reject("connection failure: "+String(a))}return s.publish(e).catch(async a=>{if(a instanceof Error&&a.message.startsWith("auth-required: ")&&n?.onauth)return await s.auth(n.onauth),s.publish(e);throw a}).then(a=>{if(this.trackRelays){let c=this.seenOn.get(e.id);c||(c=new Set,this.seenOn.set(e.id,c)),c.add(s)}return a})})}listConnectionStatus(){let t=new Map;return this.relays.forEach((e,n)=>t.set(n,e.connected)),t}destroy(){this.relays.forEach(t=>t.close()),this.relays=new Map}pruneIdleRelays(t=1e4){let e=[];for(let[n,i]of this.relays)i.idleSince&&Date.now()-i.idleSince>=t&&(this.relays.delete(n),e.push(n),i.close());return e}},Ao;try{Ao=WebSocket}catch{}var So=class extends uc{constructor(t){super({verifyEvent:Qa,websocketImplementation:Ao,maxWaitForConnection:3e3,...t})}};function ko(t={}){let e=new So,n=t.idleDisconnectMs??5e3,i=new Map,r=new Map,o=c=>{let l=r.get(c);l!==void 0&&(clearTimeout(l),r.delete(c))},s=c=>{for(let l of new Set(c))o(l),i.set(l,(i.get(l)??0)+1)},a=c=>{for(let l of new Set(c)){let h=(i.get(l)??0)-1;if(h>0){i.set(l,h);continue}i.delete(l),o(l),n<=0?e.close([l]):r.set(l,setTimeout(()=>{r.delete(l),(i.get(l)??0)===0&&e.close([l])},n))}};return{collect(c,l,h,{timeoutMs:f,signal:p,onAnswer:u}){if(c.length===0||p?.aborted)return Promise.resolve(!1);let m=[...new Set(c)];return s(m),new Promise(g=>{let b=new Set,x=[],k=0,v=!1,F=!1,T=we=>{if(!F){F=!0,clearTimeout(ne),p?.removeEventListener("abort",H);for(let w of x)w.close();a(m),g(we)}},H=()=>T(!0),ne=setTimeout(()=>T(v),f);p?.addEventListener("abort",H);for(let we of m){let w=!1;k++;let ie=e.subscribe([we],l,{maxWait:f,alreadyHaveEvent:X=>b.has(X),onevent:X=>{F||(b.add(X.id),v=!0,h(X))},oneose:()=>queueMicrotask(()=>{!w&&!F&&(v=!0,u?.(we)),--k===0&&T(v)}),onclose:()=>w=!0});x.push(ie)}})},subscribe(c,l,h){let f=[...new Set(c)],p=!1;s(f);let u=e.subscribe(f,l,{onevent:m=>{p||h(m)}});return()=>{p||(p=!0,u.close(),a(f))}},disconnect(c){for(let l of c)o(l);e.close(c)}}}var mc=/^(localhost|.*\.(local|localhost|onion)|127\..*|10\..*|192\.168\..*|169\.254\..*|172\.(1[6-9]|2\d|3[01])\..*|\[.*\])$/;function D(t,{publicOnly:e=!1}={}){let n=new Set;for(let i of t){let r;try{r=new URL(i.trim())}catch{continue}r.protocol!=="wss:"&&(e||r.protocol!=="ws:")||e&&mc.test(r.hostname)||(r.hash="",n.add(r.pathname==="/"&&!r.search?r.origin:r.href))}return[...n]}var yc=50,bc=200,wc=100,To=300*1e3,xc=200,vc=5,Ec=12,Ac=4;function Pe(t,e){return e?t.created_at!==e.created_at?t.created_at>e.created_at:t.id<e.id:!0}function Sc(t){let e={};try{let r=JSON.parse(t.content);r&&typeof r=="object"&&(e=r)}catch{}let n=r=>{let o=e[r];return typeof o=="string"&&o.trim()?o.trim():void 0},i=n("display_name")??n("name");return{name:i&&Rt(i.replace(/\s+/g," "),xc),picture:n("picture"),nip05:n("nip05"),lud16:n("lud16"),lud06:n("lud06")}}var qe=t=>Ro(t,"read").slice(0,vc),dn=t=>Ro(t,"write").slice(0,Ac),Ro=(t,e)=>D(t.tags.filter(([n,i,r])=>n==="r"&&i&&r!==e).map(([,n])=>n),{publicOnly:!0});async function Lo(t,e,n,i){let r;return await t.collect(D(n),{kinds:[10002],authors:[e]},o=>{Pe(o,r)&&(r=o)},i),r}var cn=class{#e=new Map;add(e,n){let i=this.#e.get(e)??new Set;return this.#e.set(e,i.add(n)),()=>{i.delete(n),i.size===0&&this.#e.get(e)===i&&this.#e.delete(e)}}call(e,n){for(let i of[...this.#e.get(e)??[]])i(n)}},ln=class{#e;#i;#t=new Map;#n=new Map;#o=new Set;#d=new cn;#a=new cn;#r=new Map;#s=new Map;#c=new Map;#l=new Map;#u=new Map;constructor(e,n){this.#e=e,this.#i=n}get(e){return this.#f(e),this.#t.get(e)?.profile}watch(e,n){let i=this.#d.add(e,n),r=this.get(e);return r&&n(r),i}watchRelayList(e,n){this.#f(e);let i=this.#a.add(e,n),r=this.#n.get(e);return r&&n(r),i}load(e,n=[],i={}){let{force:r=!1,fast:o=!1,preferRelays:s=!1}=i;this.#f(e);let a=this.#r.get(e);if(a){if(!r&&(o||a.thorough))return a.promise;if(!r&&!a.batch.started){a.batch.thorough.add(e),a.thorough=!0;for(let p of n)a.batch.relays.add(p);return a.promise}return a.promise.catch(()=>!1).then(()=>this.load(e,n,i))}if(!r){let p=this.#t.has(e)||this.#n.has(e),u=this.#i&&p?216e5:To,m=o?Math.max(this.#s.get(e)??-1/0,this.#c.get(e)??-1/0):this.#c.get(e)??-1/0;if(Date.now()-m<u)return Promise.resolve(!0);let g=this.#l.get(e);if(g&&(o||g.thorough)&&Date.now()-g.at<To)return Promise.resolve(!1)}let c=s&&n.length>0,l=c?D(n).sort().join(","):"",h=this.#g(l,c);h.pubkeys.add(e),o||h.thorough.add(e);for(let p of n)h.relays.add(p);let f=h.settled.finally(()=>{this.#r.get(e)?.batch===h&&this.#r.delete(e)}).then(p=>{let u=Date.now(),m=h.thorough.has(e);return p.has(e)?(this.#s.set(e,u),m&&this.#c.set(e,u),!0):(this.#l.set(e,{at:u,thorough:m}),!1)});return this.#r.set(e,{promise:f,batch:h,thorough:h.thorough.has(e)}),f}#f(e){if(this.#o.has(e))return;this.#o.add(e);let n=this.#i?.getProfile(e);if(!(!n||Date.now()-n.cachedAt>=216e5)){if(n.profile){let i={id:n.profile.id,pubkey:e,created_at:n.profile.createdAt,kind:0,tags:[],content:"",sig:""};Pe(i,this.#t.get(e)?.event)&&this.#t.set(e,{event:i,profile:n.profile.value})}if(n.list){let i={id:n.list.id,pubkey:e,created_at:n.list.createdAt,kind:10002,tags:n.list.tags,content:"",sig:""};Pe(i,this.#n.get(e))&&this.#n.set(e,i)}this.#s.set(e,n.cachedAt),n.thorough&&this.#c.set(e,n.cachedAt)}}#g(e,n){let i=this.#u.get(e);if(i)return i;let r={key:e,pubkeys:new Set,thorough:new Set,relays:new Set,preferRelays:n,started:!1,settled:Promise.resolve(new Set)};return r.settled=new Promise(o=>setTimeout(o,yc)).then(()=>(r.started=!0,this.#u.get(e)===r&&this.#u.delete(e),this.#b([...r.pubkeys],new Set(r.thorough),[...r.relays],r.preferRelays))),this.#u.set(e,r),r}async#b(e,n,i,r){let o=new Set,s=new Set,a=new Set,c=new Set,l,h=v=>{v.kind===0&&s.add(v.pubkey),v.kind===10002&&a.add(v.pubkey),this.#m(v),s.has(v.pubkey)&&(c.add(v.pubkey),l??=setTimeout(()=>{l=void 0,this.#w([...c],new Set),c.clear()},wc))},f=()=>(clearTimeout(l),this.#w(e.filter(v=>s.has(v)||a.has(v)&&!this.#t.has(v)),n),s),p=new Set,u=[],m=e,g=D([...Et,...i]);if(r&&i.length>0){let v=D(i),F=e.some(T=>n.has(T));await this.#p(v,e,!F,h);for(let T of v)for(let H of e)o.add(`${T} ${H}`);if(m=e.filter(T=>!this.#t.has(T)||n.has(T)),m.length===0)return f();g=D(Et.filter(T=>!v.includes(T)))}let b,x=()=>{b=void 0;let v=new Map;for(let T of m){if(!n.has(T)&&this.#t.has(T))continue;let H=this.#n.get(T);for(let ne of H?qe(H):[])g.includes(ne)||o.has(`${ne} ${T}`)||v.set(ne,[...v.get(ne)??[],T])}let F=[...v].sort((T,H)=>H[1].length-T[1].length);for(let[T,H]of F)if(!(!p.has(T)&&p.size>=Ec)){p.add(T);for(let ne of H)o.add(`${T} ${ne}`);u.push(this.#e.collect([T],{kinds:[0,10002],authors:H},h,{timeoutMs:8e3}))}},k=m.some(v=>n.has(v));return await this.#p(g,m,!k,v=>{h(v),v.kind===10002&&(n.has(v.pubkey)||!this.#t.has(v.pubkey))&&(b??=setTimeout(x,bc))}),clearTimeout(b),x(),await Promise.all(u),f()}async#p(e,n,i,r){if(e.length===0||n.length===0)return;let o=i?new AbortController:void 0,s,a=()=>{!o||s||!n.every(c=>this.#t.has(c))||(s=setTimeout(()=>o.abort(),300))};try{await this.#e.collect(e,{kinds:[0,10002],authors:n},c=>{r(c),a()},{timeoutMs:8e3,signal:o?.signal})}finally{clearTimeout(s)}}#w(e,n){if(!this.#i)return;let i=Date.now();for(let r of e){let o=this.#t.get(r),s=this.#n.get(r);if(!o&&!s)continue;let a=i-(this.#c.get(r)??-1/0)<216e5;this.#i.setProfile(r,{...o?{profile:{id:o.event.id,createdAt:o.event.created_at,value:o.profile}}:{},...s?{list:{id:s.id,createdAt:s.created_at,tags:s.tags.filter(c=>c[0]==="r")}}:{},thorough:n.has(r)||a,cachedAt:i})}}idOf(e){return this.#f(e),this.#t.get(e)?.event.id}offer(e){if(!e||typeof e!="object"||e.kind!==0&&e.kind!==10002)return!1;let{id:n,pubkey:i,created_at:r,kind:o,tags:s,content:a,sig:c}=e,l={id:n,pubkey:i,created_at:r,kind:o,tags:s,content:a,sig:c};try{if(!Fe(l))return!1}catch{return!1}return this.#m(l),!0}#m(e){if(e.kind===10002){if(!Pe(e,this.#n.get(e.pubkey)))return;this.#n.set(e.pubkey,e),this.#a.call(e.pubkey,e);return}if(e.kind!==0||!Pe(e,this.#t.get(e.pubkey)?.event))return;let n=Sc(e);this.#t.set(e.pubkey,{event:e,profile:n}),this.#d.call(e.pubkey,n)}};var _i;function z(){if(!_i){let t=new Ft,e=ko();_i={client:e,profiles:new ln(e,t),cache:t}}return _i}var Pt="anyzap-login",Co=["nip07","nosskey","nip46"],Bi=class{look={language:"en",theme:"light"};#e;#i;#t=()=>{};constructor(){let e=Tc();e&&Xn(this.#d(e.pubkey,e.method))}async open(e){let n=ae()!==void 0,i=await this.#n();if(e?.aborted||!n&&ae())return;let r=()=>i.close();e?.addEventListener("abort",r),await i.openAccount(),e?.removeEventListener("abort",r)}#n(){let{language:e,theme:n}=this.look;if(this.#e&&this.#i?.language===e&&this.#i.theme===n)return this.#e;let i=this.#o({language:e,theme:n},this.#e);return this.#i={language:e,theme:n},this.#e=i,i.catch(()=>{this.#e===i&&(this.#e=void 0)}),i}async#o({language:e,theme:n},i){let{createKeytten:r}=await vo(),o=await i?.catch(()=>{});this.#t(),o?.destroy();let s=r({appName:"anyzap",methods:Co,permissions:["sign_event:9734"],storagePrefix:"anyzap:",locale:e,theme:n,colors:{background:"#fff",accent:"#0f0f0f",dark:{background:"#1a1b1e",accent:"#f1f1f2"}},getProfile:async l=>{let{profiles:h}=z();await h.load(l,[],{fast:!0});let{name:f,picture:p}=h.get(l)??{};return{name:f,picture:je(p)}}}),{status:a}=await s.restore(),c=a==="failed";return this.#t=s.session.subscribe(({isAuthenticated:l,method:h,pubkey:f})=>{let p=ae()!==void 0,u=l&&Po(h)?{pubkey:f,method:h}:void 0;Xn(u&&this.#d(u.pubkey,u.method)),(u||p)&&!c&&Rc(u),c=!1}),s}#d(e,n){return{pubkey:e,waiting:()=>{let{approveInApp:i,approveInNosskey:r}=Y(this.look.language);return n==="nip46"?i:n==="nosskey"?r:void 0},signEvent:async(i,r)=>{let o=await this.#n();if(o.session.value.pubkey!==e)throw new Error("no longer logged in");return(await o.core.createAuthService(r).getEventSigner()).signEvent(i)}}}},kc,hn=()=>kc??=new Bi,Po=t=>Co.includes(t);function Tc(){try{let{pubkey:t,method:e}=JSON.parse(sessionStorage.getItem(Pt)??localStorage.getItem(Pt)??"{}");return/^[0-9a-f]{64}$/.test(t)&&Po(e)?{pubkey:t,method:e}:void 0}catch{return}}function Rc(t){let e=JSON.stringify(t??{});try{sessionStorage.setItem(Pt,e),t?localStorage.setItem(Pt,e):localStorage.removeItem(Pt)}catch{}}var Oi=39735;function Ee(t,e){let n=t.trim().replace(/^nostr:/i,"");if(/^https?:/i.test(n)){if(!e)throw new R("noRecipient");return No("page",Mc(n),e)}if(/^wss?:/i.test(n)){if(!e)throw new Error("The recipient of a relay has to be looked up first");return No("relay",Zi(n),e)}let i=Wn(n),r={label:Se(n),link:`https://njump.me/${n}`},o=[9735];switch(i.type){case"npub":case"nprofile":{let s=i.type==="npub"?i.data:i.data.pubkey,a=i.type==="npub"?[]:i.data.relays??[],c={...r,type:"profile",pubkey:s,relayHints:a};if(!e||e===s)return{...c,receiptFilter:{kinds:o,"#p":[s]}};let l=`0:${s}:`,h=`${Oi}:${e}:${q(s)}`;return{...c,address:l,strictAddress:h,receiptFilter:{kinds:o,"#a":[l,h]}}}case"note":return{...r,type:"event",eventId:i.data,relayHints:[],receiptFilter:{kinds:o,"#e":[i.data]}};case"nevent":{let{id:s,author:a,kind:c,relays:l=[]}=i.data;return{...r,type:"event",eventId:s,pubkey:a,kind:c,relayHints:l,receiptFilter:{kinds:o,"#e":[s]}}}case"naddr":{let{kind:s,pubkey:a,identifier:c,relays:l=[]}=i.data,h=`${s}:${a}:${c}`;return{...r,type:"address",pubkey:a,address:h,kind:s,relayHints:l,receiptFilter:{kinds:o,"#a":[h]}}}default:throw new Error(`Unsupported identifier: ${i.type}`)}}var Lc=t=>t.replace(/^(https|wss):\/\//,"$1//").replaceAll(":","%3A");function No(t,e,n){let i=`${Oi}:${n}:${e}`,r=`${Oi}:${n}:${Lc(e)}`;return{...fn(e),type:t,pubkey:n,address:i,strictAddress:r,url:e,relayHints:[],receiptFilter:{kinds:[9735],"#a":[i,r]}}}var Cc=36,Pc=24,fn=t=>{let e=t.replace(/^\w+:\/\//,""),[n]=e.split(/[/?#]/,1);return{label:nn(n,Cc,Pc)+Nc(e.slice(n.length)),link:`https://${e}`}};function Nc(t){try{let e=decodeURI(t);return/[\p{C}\p{Z}]/u.test(e)?t:e}catch{return t}}function Ae(t){return/^wss?:/i.test(t.trim())?{type:"relay",...fn(Zi(t.trim()))}:Ee(t,"0".repeat(64))}async function ct(t,e){return e||!/^wss?:/i.test(t.trim())?Ee(t,e):{...Ee(t,await Hi(Zi(t.trim()))),isContact:!0}}async function Hi(t,e=15e3){let n;try{n=await(await fetch(t.replace(/^wss:/,"https:"),{headers:{accept:"application/nostr+json"},signal:AbortSignal.timeout(e),credentials:"omit"})).json()}catch{throw new R("relayUnreachable")}let i=n?.pubkey;if(typeof i!="string"||!/^[0-9a-f]{64}$/i.test(i))throw new R("noRelayContact");return i.toLowerCase()}function de(t){let e=Ee(t);if(e.type!=="profile"||!e.pubkey)throw new Error("Not an npub");return e.pubkey}function Mo(t){let e=t.match(/^39735:[0-9a-f]{64}:((?:https|wss):\/\/.+)$/)?.[1];if(e)try{return fn(new URL(e).href.replace(/\/$/,""))}catch{return}let n=t.match(/^39735:[0-9a-f]{64}:(https|wss)\/\/(.+)$/);if(n){let[,r,o]=n,s=o.replace(/^\[([0-9a-f.]|%3A)+\]/i,a=>a.replace(/%3A/gi,":")).replace(/^([^/?#@\\]+)%3A(\d+)(?=[/?#\\]|$)/i,"$1:$2");try{let a=new URL(`${r}://${s}`);return a.pathname=a.pathname.replace(/%3A/gi,":"),fn(a.href.replace(/\/$/,""))}catch{return}}let i=t.match(/^39735:[0-9a-f]{64}:(npub1[02-9ac-hj-np-z]+)$/)?.[1];if(i)try{if(Wn(i).type==="npub")return{label:Se(i),link:`https://njump.me/${i}`}}catch{return}}function Zi(t){let e=new URL(t);if(e.protocol!=="wss:"&&e.protocol!=="ws:")throw new Error("Not a relay");return`wss://${e.host}${e.pathname.replace(/\/+/g,"/").replace(/\/$/,"")}`}function Mc(t){let e=new URL(t);if(e.protocol!=="https:"&&e.protocol!=="http:")throw new Error("Not a web page");if(/^((m|www|mobile)\.)?(x|twitter)\.com$/.test(e.hostname)){let[,a,c]=e.pathname.match(/^\/([^/]+)\/status\/(\d+)\/?$/)??[];if(a)return`https://x.com/${a.toLowerCase()}/status/${c}`}let n=Ic(e);if(n&&/^[\w-]{11}$/.test(n))return`https://www.youtube.com/watch?v=${n}`;let i=e.hostname.replace(/^(?:(?:m|mobile)\.)+/,"")+(e.port&&`:${e.port}`),r=e.pathname.replace(/\/+/g,"/").replace(/\/$/,""),o=new URLSearchParams(e.search);for(let a of[...o.keys()])/^(utm_.*|fbclid|gclid|mc_cid)$/i.test(a)&&o.delete(a);o.sort();let s=o.toString();return`https://${i}${r}${s&&`?${s}`}`}function Ic({hostname:t,pathname:e,searchParams:n}){if(t==="youtu.be")return e.split("/")[1];if(/^((www|m)\.)?youtube\.com$/.test(t))return e==="/watch"?n.get("v"):e.startsWith("/shorts/")?e.split("/")[2]:void 0}var Se=t=>t.length>20?`${t.slice(0,12)}...${t.slice(-4)}`:t;var Be=class{target;event;#e;#i;#t;#n;#o;#d;#a;#r;#s;#c;#l=!1;constructor(e){this.#e=e,this.#i=e.client,this.#t=e.listener,this.#n=e.signal,this.#n.addEventListener("abort",()=>this.#o?.()),this.#c=this.#u(e.force)}async settled(){let e=await this.#c;if(!this.#s)throw new R(this.#r?"walletUnreachable":"noAddress");return{target:this.target,pubkey:e,provider:await this.#s}}retry(){return this.#l?(this.#c=this.#u(!0),!0):!this.#a||!this.#r||this.#s?!1:(this.#b(this.#a,this.#d),!0)}#u(e){this.#l=!1;let n=this.#f(e);return n.catch(i=>{this.#l=!0,this.#m(i)}),n}async#f(e){let{profiles:n,pubkey:i,relays:r}=this.#e,o=this.target=await this.#e.target,s=D(o.relayHints,{publicOnly:!0}).slice(0,3),a=D([...r,...s]),c=r.length>0?a:D([...ce,...s]);o.isContact&&!this.#n.aborted&&this.#t.onDoubt?.("contact");let l=Bc(this.#e.event,o);l&&(this.event=l);let h=l?Promise.resolve(l):this.#p(o,c,a);i&&o.type==="relay"&&this.#t.onDoubt&&this.#g(o.url,i);let f=i;if(!f){let g=await h,b=g?wo(g):[],[x]=b;x&&b.length===1?(f=x.pubkey,x.relay&&(a=[...a,...D([x.relay],{publicOnly:!0})])):(f=g?.pubkey??(o.type==="event"?void 0:o.pubkey),b.length>1&&!this.#n.aborted&&this.#t.onSplit?.(b.length))}if(!f)throw new R("noPost");if(this.#n.aborted)return f;this.#t.onPubkey?.(f),this.#o?.();let p=[n.watch(f,g=>{this.#d=f,this.#a=g,this.#t.onProfile?.(g,f),this.#b(g,f)}),n.watchRelayList(f,g=>this.#t.onRelayList?.(g,f))];this.#o=()=>p.forEach(g=>g());let[,u]=await Promise.all([h,n.load(f,a,{force:e,fast:this.#e.fast,preferRelays:this.#e.preferRelays})]),m=this.#e.profileId!==void 0&&n.idOf(f)===this.#e.profileId;if(e&&!u&&!m)throw this.#r=void 0,this.#s=void 0,new R("noProfile");if(!this.#a)throw new R("noProfile");if(!Ct(this.#a))throw new R("noAddress");return f}async#g(e,n){let i=await Hi(e,5e3).catch(()=>{});this.#n.aborted||this.#t.onDoubt?.(i===n?void 0:i?"otherAdmin":"unknownAdmin")}#b(e,n){let i=Ct(e);if(i&&i.url===this.#r&&this.#s||(this.#r=i?.url,this.#s=void 0,this.#t.onProvider(void 0,n),!i))return;let r=fo(i,{force:this.#e.force,cache:this.#e.cache});this.#s=r,r.then(o=>{this.#s===r&&!this.#n.aborted&&this.#t.onProvider(o,n)},o=>{this.#s===r&&(this.#s=void 0,this.#m(o))})}async#p(e,n,i){let{type:r,eventId:o,address:s,kind:a,pubkey:c}=e;if(r!=="event"&&r!=="address")return;let l=o?{ids:[o]}:{kinds:[a],authors:[c],"#d":[s.split(":").slice(2).join(":")]};if(await this.#w(n,l),this.event||!c||this.#e.pubkey||this.#n.aborted)return this.event;let h=await Lo(this.#i,c,[...Et,...i],{timeoutMs:3e3,signal:this.#n});return await this.#w(h?qe(h).filter(f=>!n.includes(f)):[],l),this.event}async#w(e,n){let i=new AbortController,r=()=>i.abort();this.#n.addEventListener("abort",r),await this.#i.collect(e,n,o=>{Pe(o,this.event)&&(this.event=o),n.ids&&r()},{timeoutMs:n.ids?8e3:3e3,signal:i.signal}),this.#n.removeEventListener("abort",r)}#m(e){this.#n.aborted||this.#t.onError?.(e)}};function Bc(t,e){if(!t||typeof t!="object")return;let{id:n,pubkey:i,created_at:r,kind:o,tags:s,content:a,sig:c}=t,l={id:n,pubkey:i,created_at:r,kind:o,tags:s,content:a,sig:c};try{if(!Fe(l))return}catch{return}if(e.type==="event")return l.id===e.eventId?l:void 0;if(e.type==="address"){let h=e.address.split(":").slice(2).join(":");return l.kind===e.kind&&l.pubkey===e.pubkey&&(V(l,"d")??"")===h?l:void 0}}var Oc=100,_o=300,Oe=class{#e;#i;#t;#n;#o=new Map;#d=new Set;#a=new Map;#r=new Set;constructor(e,n,i,r){this.#e=e,this.#i=r,this.#t=n,this.#n=i}watch(e,n){let i=Mo(e);if(i){n({text:i.label,url:i.link});return}let r=this.#a.get(e);if(r){r.push(n);let s=this.#o.get(e);if(s)n(Bo(s));else if(this.#d.has(e)){let a=this.#i?.getReference(e,216e5);a&&n({text:a.text,url:a.url})}return}this.#a.set(e,[n]);let o=this.#i?.getReference(e,216e5);if(o){this.#d.add(e),n({text:o.text,url:o.url});return}this.#r.size===0&&setTimeout(()=>this.#s(),Oc),this.#r.add(e)}addRelays(e){let n=e.filter(r=>!this.#t.includes(r));if(n.length===0||this.#n.aborted)return;this.#t=[...this.#t,...n];let i=[...this.#a.keys()].filter(r=>!this.#o.has(r)&&!this.#d.has(r)&&!this.#r.has(r));this.#c(i,n)}#s(){let e=[...this.#r];this.#r.clear(),this.#c(e,this.#t)}#c(e,n){let i={timeoutMs:8e3,signal:this.#n},r=e.filter(s=>/^[0-9a-f]{64}$/.test(s));r.length>0&&this.#e.collect(n,{ids:r},s=>this.#l(s.id,s),i);let o=e.map(s=>s.match(/^(\d+):([0-9a-f]{64}):(.*)$/s)).filter(s=>s!==null);if(o.length>0){let s=l=>[...new Set(o.map(h=>h[l]))],a={kinds:s(1).map(Number),authors:s(2),"#d":s(3)},c=l=>this.#l(`${l.kind}:${l.pubkey}:${V(l,"d")??""}`,l);this.#e.collect(n,a,c,i)}}#l(e,n){if(this.#n.aborted||!Pe(n,this.#o.get(e)))return;this.#o.set(e,n);let i=Bo(n);this.#i?.setReference(e,{...i,id:n.id,createdAt:n.created_at});for(let r of this.#a.get(e)??[])r(i)}};function Oo(t){let[e,n,...i]=t.split(":");try{return`https://njump.me/${n?jn({kind:Number(e),pubkey:n,identifier:i.join(":")}):Vn({id:t})}`}catch{return}}function Bo(t){let{id:e,kind:n,pubkey:i}=t,r=V(t,"d"),s=n>=3e4&&n<4e4&&r!==void 0?jn({kind:n,pubkey:i,identifier:r}):Vn({id:e,kind:n,author:i});return{text:Hc(t),url:`https://njump.me/${s}`}}function Hc(t){if(t.kind===40)try{let{name:n}=JSON.parse(t.content);if(typeof n=="string")return Rt(n,_o)}catch{}let e=t.kind===1?void 0:V(t,"title")??V(t,"name")??V(t,"alt");return Rt(e||t.content,_o)||`kind ${t.kind}`}var lt=`/*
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
`;var Ho=`:host {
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

/* Under every view, and out of the way of what it holds */

.site-link {
  flex-shrink: 0;
  /* Into the space that the view above leaves at its end. */
  margin-top: -6px;
  color: var(--soft);
  font-size: 11px;
  line-height: 24px;
  text-align: center;

  & a {
    display: inline-block;
    padding: 0 10px;
    color: inherit;
    text-decoration: none;
  }

  & a:hover {
    text-decoration: underline;
  }

  /* On a short screen, such as a phone on its side, the form and the QR code need the room. */
  @media (max-height: 500px) {
    display: none;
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

.list-button {
  min-height: 46px;
  margin-top: -4px;
  padding: 8px 14px;
  border: 1.5px solid var(--edge);
  font-size: 15px;
  font-weight: 700;

  &:hover {
    background: var(--field);
  }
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
  grid-template-columns: repeat(var(--stops), minmax(0, 1fr));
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
  left: calc((var(--at) + 0.5) * 100% / var(--stops));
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
`;var un=`/* The small bolt where no Zap has arrived yet. Its gray stands out from light and from dark. */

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
`;var Uc=.18,$c=.4;function Zo(t){if(!t.startsWith("rgb")){let s=d("span",{hidden:!0});s.style.color=`color-mix(in srgb, ${t}, ${t})`,document.documentElement.append(s),t=getComputedStyle(s).color.replace("color(srgb",""),s.remove()}let e=t.startsWith("rgb")?255:1,[n=0,i=0,r=0,o=1]=(t.match(/[\d.]+(?:e-?\d+)?/gi)??[]).map(Number);return{luminance:Bn([n,i,r].map(s=>s/e)),alpha:o}}function Fc(t){for(let e=t;e;e=e.parentElement){let{backgroundColor:n,backgroundImage:i}=getComputedStyle(e);if(i!=="none")return;let{luminance:r,alpha:o}=Zo(n);if(o>.5)return r}}function dt(t){let e=Zo(getComputedStyle(t).color).luminance;return e<=Uc?"light":e>$c||e>(Fc(t)??1)?"dark":"light"}function pn(t){let e=d("span",{class:"theme-sensor"});return e.setAttribute("aria-hidden","true"),e.addEventListener("transitionend",t),e}var Do="http://www.w3.org/2000/svg";function Nt(t,e,n=!1){let i=document.createElementNS(Do,"svg");i.setAttribute("class",`icon ${t}`),i.setAttribute("viewBox","0 0 24 24"),i.setAttribute("aria-hidden","true");let r=document.createElementNS(Do,"path");return r.setAttribute("d",e),r.setAttribute(n?"fill":"stroke","none"),r.setAttribute(n?"stroke":"fill","currentColor"),n&&r.setAttribute("stroke-width","2.4"),i.append(r),i}var He=()=>Nt("bolt","M13.5 1.5 4 13.6h6.2L8.8 22.5 20 9.6h-7z"),zo=()=>Nt("cross","m5 5 14 14M19 5 5 19",!0),Uo=()=>Nt("arrow-left","M20 12H5m7-7-7 7 7 7",!0),$o=()=>Nt("chevron-down","m5 9 7 7 7-7",!0),Fo=()=>Nt("arrow-turn","M5 4v11h13m-5-5 5 5-5 5",!0);var We=(t=>(t[t.Border=-1]="Border",t[t.Data=0]="Data",t[t.Function=1]="Function",t[t.Position=2]="Position",t[t.Timing=3]="Timing",t[t.Alignment=4]="Alignment",t))(We||{}),qc=[0,1],Wo=[1,0],Vo=[2,3],jo=[3,2],Wc={L:qc,M:Wo,Q:Vo,H:jo},Vc=/^\d*$/,jc=/^[A-Z0-9 $%*+./:-]*$/,Di="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",Fi=1,qi=40,qo=3,Kc=3,mn=40,Gc=10,Ko=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],Go=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],zi=class{constructor(e,n,i,r){if(this.version=e,this.ecc=n,e<Fi||e>qi)throw new RangeError("Version value out of range");if(r<-1||r>7)throw new RangeError("Mask value out of range");this.size=e*4+17;let o=Array.from({length:this.size}).fill(!1);for(let a=0;a<this.size;a++)this.modules.push(o.slice()),this.types.push(o.map(()=>0));this.drawFunctionPatterns();let s=this.addEccAndInterleave(i);if(this.drawCodewords(s),r===-1){let a=1e9;for(let c=0;c<8;c++){this.applyMask(c),this.drawFormatBits(c);let l=this.getPenaltyScore();l<a&&(r=c,a=l),this.applyMask(c)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,n){return e>=0&&e<this.size&&n>=0&&n<this.size&&this.modules[n][e]}drawFunctionPatterns(){for(let i=0;i<this.size;i++)this.setFunctionModule(6,i,i%2===0,We.Timing),this.setFunctionModule(i,6,i%2===0,We.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),n=e.length;for(let i=0;i<n;i++)for(let r=0;r<n;r++)i===0&&r===0||i===0&&r===n-1||i===n-1&&r===0||this.drawAlignmentPattern(e[i],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let n=this.ecc[1]<<3|e,i=n;for(let o=0;o<10;o++)i=i<<1^(i>>>9)*1335;let r=(n<<10|i)^21522;for(let o=0;o<=5;o++)this.setFunctionModule(8,o,Ne(r,o));this.setFunctionModule(8,7,Ne(r,6)),this.setFunctionModule(8,8,Ne(r,7)),this.setFunctionModule(7,8,Ne(r,8));for(let o=9;o<15;o++)this.setFunctionModule(14-o,8,Ne(r,o));for(let o=0;o<8;o++)this.setFunctionModule(this.size-1-o,8,Ne(r,o));for(let o=8;o<15;o++)this.setFunctionModule(8,this.size-15+o,Ne(r,o));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let i=0;i<12;i++)e=e<<1^(e>>>11)*7973;let n=this.version<<12|e;for(let i=0;i<18;i++){let r=Ne(n,i),o=this.size-11+i%3,s=Math.floor(i/3);this.setFunctionModule(o,s,r),this.setFunctionModule(s,o,r)}}drawFinderPattern(e,n){for(let i=-4;i<=4;i++)for(let r=-4;r<=4;r++){let o=Math.max(Math.abs(r),Math.abs(i)),s=e+r,a=n+i;s>=0&&s<this.size&&a>=0&&a<this.size&&this.setFunctionModule(s,a,o!==2&&o!==4,We.Position)}}drawAlignmentPattern(e,n){for(let i=-2;i<=2;i++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,n+i,Math.max(Math.abs(r),Math.abs(i))!==1,We.Alignment)}setFunctionModule(e,n,i,r=We.Function){this.modules[n][e]=i,this.types[n][e]=r}addEccAndInterleave(e){let n=this.version,i=this.ecc;if(e.length!==gn(n,i))throw new RangeError("Invalid argument");let r=Go[i[0]][n],o=Ko[i[0]][n],s=Math.floor(Ui(n)/8),a=r-s%r,c=Math.floor(s/r),l=[],h=rl(o);for(let p=0,u=0;p<r;p++){let m=e.slice(u,u+c-o+(p<a?0:1));u+=m.length;let g=ol(m,h);p<a&&m.push(0),l.push(m.concat(g))}let f=[];for(let p=0;p<l[0].length;p++)l.forEach((u,m)=>{(p!==c-o||m>=a)&&f.push(u[p])});return f}drawCodewords(e){if(e.length!==Math.floor(Ui(this.version)/8))throw new RangeError("Invalid argument");let n=0;for(let i=this.size-1;i>=1;i-=2){i===6&&(i=5);for(let r=0;r<this.size;r++)for(let o=0;o<2;o++){let s=i-o,c=(i+1&2)===0?this.size-1-r:r;!this.types[c][s]&&n<e.length*8&&(this.modules[c][s]=Ne(e[n>>>3],7-(n&7)),n++)}}}applyMask(e){if(e<0||e>7)throw new RangeError("Mask value out of range");for(let n=0;n<this.size;n++)for(let i=0;i<this.size;i++){let r;switch(e){case 0:r=(i+n)%2===0;break;case 1:r=n%2===0;break;case 2:r=i%3===0;break;case 3:r=(i+n)%3===0;break;case 4:r=(Math.floor(i/3)+Math.floor(n/2))%2===0;break;case 5:r=i*n%2+i*n%3===0;break;case 6:r=(i*n%2+i*n%3)%2===0;break;case 7:r=((i+n)%2+i*n%3)%2===0;break;default:throw new Error("Unreachable")}!this.types[n][i]&&r&&(this.modules[n][i]=!this.modules[n][i])}}getPenaltyScore(){let e=0;for(let o=0;o<this.size;o++){let s=!1,a=0,c=[0,0,0,0,0,0,0];for(let l=0;l<this.size;l++)this.modules[o][l]===s?(a++,a===5?e+=qo:a>5&&e++):(this.finderPenaltyAddHistory(a,c),s||(e+=this.finderPenaltyCountPatterns(c)*mn),s=this.modules[o][l],a=1);e+=this.finderPenaltyTerminateAndCount(s,a,c)*mn}for(let o=0;o<this.size;o++){let s=!1,a=0,c=[0,0,0,0,0,0,0];for(let l=0;l<this.size;l++)this.modules[l][o]===s?(a++,a===5?e+=qo:a>5&&e++):(this.finderPenaltyAddHistory(a,c),s||(e+=this.finderPenaltyCountPatterns(c)*mn),s=this.modules[l][o],a=1);e+=this.finderPenaltyTerminateAndCount(s,a,c)*mn}for(let o=0;o<this.size-1;o++)for(let s=0;s<this.size-1;s++){let a=this.modules[o][s];a===this.modules[o][s+1]&&a===this.modules[o+1][s]&&a===this.modules[o+1][s+1]&&(e+=Kc)}let n=0;for(let o of this.modules)n=o.reduce((s,a)=>s+(a?1:0),n);let i=this.size*this.size,r=Math.ceil(Math.abs(n*20-i*10)/i)-1;return e+=r*Gc,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,n=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,i=[6];for(let r=this.size-7;i.length<e;r-=n)i.splice(1,0,r);return i}}finderPenaltyCountPatterns(e){let n=e[1],i=n>0&&e[2]===n&&e[3]===n*3&&e[4]===n&&e[5]===n;return(i&&e[0]>=n*4&&e[6]>=n?1:0)+(i&&e[6]>=n*4&&e[0]>=n?1:0)}finderPenaltyTerminateAndCount(e,n,i){return e&&(this.finderPenaltyAddHistory(n,i),n=0),n+=this.size,this.finderPenaltyAddHistory(n,i),this.finderPenaltyCountPatterns(i)}finderPenaltyAddHistory(e,n){n[0]===0&&(e+=this.size),n.pop(),n.unshift(e)}};function Me(t,e,n){if(e<0||e>31||t>>>e)throw new RangeError("Value out of range");for(let i=e-1;i>=0;i--)n.push(t>>>i&1)}function Ne(t,e){return(t>>>e&1)!==0}var Mt=class{constructor(e,n,i){if(this.mode=e,this.numChars=n,this.bitData=i,n<0)throw new RangeError("Invalid argument");this.bitData=i.slice()}getData(){return this.bitData.slice()}},Yc=[1,10,12,14],Xc=[2,9,11,13],Jc=[4,8,16,16];function Yo(t,e){return t[Math.floor((e+7)/17)+1]}function Xo(t){let e=[];for(let n of t)Me(n,8,e);return new Mt(Jc,t.length,e)}function Qc(t){if(!Jo(t))throw new RangeError("String contains non-numeric characters");let e=[];for(let n=0;n<t.length;){let i=Math.min(t.length-n,3);Me(Number.parseInt(t.substring(n,n+i),10),i*3+1,e),n+=i}return new Mt(Yc,t.length,e)}function el(t){if(!Qo(t))throw new RangeError("String contains unencodable characters in alphanumeric mode");let e=[],n;for(n=0;n+2<=t.length;n+=2){let i=Di.indexOf(t.charAt(n))*45;i+=Di.indexOf(t.charAt(n+1)),Me(i,11,e)}return n<t.length&&Me(Di.indexOf(t.charAt(n)),6,e),new Mt(Xc,t.length,e)}function tl(t){return t===""?[]:Jo(t)?[Qc(t)]:Qo(t)?[el(t)]:[Xo(il(t))]}function Jo(t){return Vc.test(t)}function Qo(t){return jc.test(t)}function nl(t,e){let n=0;for(let i of t){let r=Yo(i.mode,e);if(i.numChars>=1<<r)return Number.POSITIVE_INFINITY;n+=4+r+i.bitData.length}return n}function il(t){t=encodeURI(t);let e=[];for(let n=0;n<t.length;n++)t.charAt(n)!=="%"?e.push(t.charCodeAt(n)):(e.push(Number.parseInt(t.substring(n+1,n+3),16)),n+=2);return e}function Ui(t){if(t<Fi||t>qi)throw new RangeError("Version number out of range");let e=(16*t+128)*t+64;if(t>=2){let n=Math.floor(t/7)+2;e-=(25*n-10)*n-55,t>=7&&(e-=36)}return e}function gn(t,e){return Math.floor(Ui(t)/8)-Ko[e[0]][t]*Go[e[0]][t]}function rl(t){if(t<1||t>255)throw new RangeError("Degree out of range");let e=[];for(let i=0;i<t-1;i++)e.push(0);e.push(1);let n=1;for(let i=0;i<t;i++){for(let r=0;r<e.length;r++)e[r]=$i(e[r],n),r+1<e.length&&(e[r]^=e[r+1]);n=$i(n,2)}return e}function ol(t,e){let n=e.map(i=>0);for(let i of t){let r=i^n.shift();n.push(0),e.forEach((o,s)=>n[s]^=$i(o,r))}return n}function $i(t,e){if(t>>>8||e>>>8)throw new RangeError("Byte out of range");let n=0;for(let i=7;i>=0;i--)n=n<<1^(n>>>7)*285,n^=(e>>>i&1)*t;return n}function sl(t,e,n=1,i=40,r=-1,o=!0){if(!(Fi<=n&&n<=i&&i<=qi)||r<-1||r>7)throw new RangeError("Invalid value");let s,a;for(s=n;;s++){let f=gn(s,e)*8,p=nl(t,s);if(p<=f){a=p;break}if(s>=i)throw new RangeError("Data too long")}for(let f of[Wo,Vo,jo])o&&a<=gn(s,f)*8&&(e=f);let c=[];for(let f of t){Me(f.mode[0],4,c),Me(f.numChars,Yo(f.mode,s),c);for(let p of f.getData())c.push(p)}let l=gn(s,e)*8;Me(0,Math.min(4,l-c.length),c),Me(0,(8-c.length%8)%8,c);for(let f=236;c.length<l;f^=253)Me(f,8,c);let h=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((f,p)=>h[p>>>3]|=f<<7-(p&7)),new zi(s,e,h,r)}function es(t,e){let{ecc:n="L",boostEcc:i=!1,minVersion:r=1,maxVersion:o=40,maskPattern:s=-1,border:a=1}=e||{},c=typeof t=="string"?tl(t):Array.isArray(t)?[Xo(t)]:void 0;if(!c)throw new Error(`uqr only supports encoding string and binary data, but got: ${typeof t}`);let l=sl(c,Wc[n],r,o,s,i),h=al({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},a);return e?.invert&&(h.data=h.data.map(f=>f.map(p=>!p))),e?.onEncoded?.(h),h}function al(t,e=1){if(!e)return t;let{size:n}=t,i=n+e*2;t.size=i,t.data.forEach(o=>{for(let s=0;s<e;s++)o.unshift(!1),o.push(!1)});for(let o=0;o<e;o++)t.data.unshift(Array.from({length:i},s=>!1)),t.data.push(Array.from({length:i},s=>!1));let r=We.Border;t.types.forEach(o=>{for(let s=0;s<e;s++)o.unshift(r),o.push(r)});for(let o=0;o<e;o++)t.types.unshift(Array.from({length:i},s=>r)),t.types.push(Array.from({length:i},s=>r));return t}function yn(t){let{data:e,size:n}=es(t,{border:2}),i=e.flatMap((a,c)=>a.map((l,h)=>l?`M${h} ${c}h1v1h-1z`:"")).join(""),r="http://www.w3.org/2000/svg",o=document.createElementNS(r,"svg");o.setAttribute("viewBox",`0 0 ${n} ${n}`),o.setAttribute("shape-rendering","crispEdges");let s=document.createElementNS(r,"path");return s.setAttribute("d",i),o.append(s),o}var ts="anyzap.wallet",cl=1e3,bn=class{#e=d("span",{class:"number"});#i=d("small");#t=d("div",{class:"payee"});#n=d("div",{},this.#t,d("div",{class:"amount"},this.#e,this.#i));#o=d("div",{class:"qr",onclick:()=>this.#A()});#d=d("button",{type:"button",class:"secondary-button",onclick:()=>this.#A()});#a=d("button",{type:"button",class:"zap-button",onclick:()=>this.#x()});#r=d("option",{value:Qn});#s=d("select",{name:"wallet"},this.#r);#c=d("a");#l=d("div",{class:"pay-row"},this.#s,this.#c);#u=d("p",{class:"status",role:"status"});#f;#g;#b;#p;#w;#m=0;#h;#y;element=d("div",{class:"invoice-view"},this.#n,this.#o,this.#u,this.#a,this.#l,this.#d);constructor(e,n,i){this.#f=e,this.#g=n,this.#b=i,this.#o.setAttribute("aria-hidden","true"),this.#a.textContent=e.browserWallet,this.#c.textContent=e.openWallet,this.#s.append(...ei.map(([o,s])=>d("option",{value:s},o))),this.#s.setAttribute("aria-label",e.wallet);let r=ll(ts);ei.some(([,o])=>o===r)&&(this.#s.value=r),this.#s.addEventListener("change",()=>this.#E()),this.#c.addEventListener("click",()=>dl(ts,this.#s.value)),this.#c.addEventListener("pointerenter",()=>this.#E()),this.#c.addEventListener("focus",()=>{this.#E(),this.#c.hidden&&this.#a.focus()})}show(e){this.#v(),this.#p=e,this.#k();let n=e.msats/1e3;this.#e.textContent=oe(n),this.#i.textContent=` ${J(n)}`,this.#n.className=["card due",...Je(n,this.#g)].join(" "),this.#t.textContent=this.#f.payTo(e.payee),this.#o.replaceChildren(yn(`lightning:${e.bolt11}`.toUpperCase())),this.#d.textContent=this.#f.copy,this.#u.textContent=this.#f.waiting,this.#E()}refresh(){!this.#p||!this.#l.hidden||!this.#a.hidden||!window.webln||(this.#h=setTimeout(()=>{this.#h=void 0,this.#k()},cl),this.#k(),this.#E())}clear(){this.#v(),this.#p=void 0}#v(){clearTimeout(this.#h),clearTimeout(this.#y),this.#h=void 0,this.#y=void 0}#k(){let e=this.#w!==void 0&&this.#w===this.#p;this.#a.disabled=e||this.#m>0||this.#h!==void 0}#E(){let e=!!window.webln,n=matchMedia("(any-pointer: coarse)").matches;this.#a.hidden=!e,this.#l.hidden=!n,this.#d.className=n||e?"secondary-button":"zap-button",this.#r.textContent=e?this.#f.otherWallet:this.#f.defaultWallet,this.#c.hidden=e&&this.#s.value===Qn,this.#c.className=e?"secondary-button":"zap-button",this.#c.href=this.#s.value+(this.#p?.bolt11??"")}async#A(){let e=this.#p;if(!e)return;let n;try{await navigator.clipboard.writeText(e.bolt11),n=this.#f.copied}catch{n=this.#f.copyFailed}e===this.#p&&(this.#d.textContent=n,clearTimeout(this.#y),this.#y=setTimeout(()=>this.#d.textContent=this.#f.copy,2e3))}async#x(){let{webln:e}=window,n=this.#p;if(!(!e||!n)){this.#w=n,this.#k(),this.#u.textContent=this.#f.waiting;try{if(await e.enable(),n!==this.#p)return;this.#m++;try{await e.sendPayment(n.bolt11)}finally{this.#m--}n===this.#p&&this.#b()}catch{n===this.#p&&(this.#u.textContent=this.#f.browserWalletFailed)}finally{this.#w===n&&(this.#w=void 0),this.#k()}}}};function ll(t){try{return localStorage.getItem(t)}catch{return null}}function dl(t,e){try{localStorage.setItem(t,e)}catch{}}var hl=/^(?:([\w.+-]+)@)?([\w_-]+(\.[\w_-]+)+)$/;var ns;try{ns=fetch}catch{}async function is(t){let e=t.match(hl);if(!e)return null;let[,n="_",i]=e;try{let r=`https://${i}/.well-known/nostr.json?name=${n}`,o=await ns(r,{redirect:"manual"});if(o.status!==200)throw Error("Wrong response code");let s=await o.json(),a=s.names[n];return a?{pubkey:a,relays:s.relays?.[a]}:null}catch{return null}}var It='data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path fill="%23b9bcc2" d="M0 0h48v48H0z"/><circle cx="24" cy="19" r="8" fill="%23fff"/><path d="M8 48c0-13 8-19 16-19s16 6 16 19z" fill="%23fff"/></svg>%0A';function he(t){let e=d("img",{class:"avatar",src:It,alt:"",width:t,height:t,loading:"lazy",referrerPolicy:"no-referrer"});return e.addEventListener("error",()=>{e.src!==It&&(e.src=It)}),e}function te(t,e){t.src=je(e)??It}var ht=class{receipt;element;#e;#i;constructor(e,n){this.receipt=e,this.#e=n;let{sender:i,comment:r,msats:o,createdAt:s}=e,a=bt(o),{text:c,language:l}=n,h=he(44),f=i?ul(rs(i),h):h,p=d(i?"a":"span",{class:"sender-name"}),u=d("span",{class:"sender-id"});i?(f.tabIndex=-1,f.setAttribute("aria-hidden","true"),Object.assign(p,{href:rs(i),target:"_blank",rel:"noopener noreferrer"}),this.#n(i,h,p,u)):p.textContent=c.anonymousSender;let m=new Date(s*1e3),g=d("time",{dateTime:m.toISOString(),title:m.toLocaleString()},er(s,l));this.#i=d("span",{class:"unverified",title:c.unverifiedHint,hidden:!0},c.unverified),this.element=d("li",{class:"card"},d("div",{class:"card-top"},d("div",{class:"from"},f,d("div",{class:"sender"},p,d("div",{class:"sender-details"},g,this.#i,u))),d("div",{class:"amount"},d("span",{class:"number"},a),d("small",{},` ${J(a)}`))),r?d("p",{class:"comment"},r):void 0,this.#t())}setVerified(e){this.#i.hidden=e!==!1,this.element.className=["card",...e?Je(this.receipt.msats/1e3,this.#e.amountColors):[],...e===!1?["is-unverified"]:[]].join(" ")}#t(){let{references:e,text:n}=this.#e,i=this.receipt.zappedAddress??this.receipt.zappedEventId;if(!e||!i)return;let r=d("span",{},n.openPost),o=d("a",{class:"reference",target:"_blank",rel:"noopener noreferrer"},Fo(),r),s=({text:c,url:l})=>{o.href=l,r.textContent=c},a=Oo(i);return a&&(o.href=a),e.watch(i,s),o}#n(e,n,i,r){let{profiles:o,relays:s,signal:a,text:c,checkNames:l}=this.#e;i.classList.add("skeleton"),i.textContent="...";let h=u=>{i.classList.remove("skeleton"),i.textContent=u??c.nameless,i.title=u??"",u||(r.textContent=Se(q(e)))},f,p=o.watch(e,u=>{r.textContent="",h(u.name),te(n,u.picture);let{nip05:m}=u;f=m,l&&pl(m,e).then(g=>{g&&m===f&&(r.textContent=g)})});a.addEventListener("abort",p),o.load(e,s,{fast:!0,preferRelays:s.length>0}).then(()=>{o.get(e)||h(void 0)})}},rs=t=>`https://njump.me/${Ar({pubkey:t})}`;function ul(t,e){return d("a",{href:t,target:"_blank",rel:"noopener noreferrer"},e)}async function pl(t,e){return t&&(await is(t).catch(()=>null))?.pubkey===e?t.replace(/^_@/,"@"):void 0}var ml="http://www.w3.org/2000/svg";function ft(t,e,...n){let i=document.createElementNS(ml,t);for(let[r,o]of Object.entries(e))i.setAttribute(r,o);return i.append(...n),i}var os=t=>ft("circle",{cx:t,cy:"32",r:"2.5"});function wn(){return ft("svg",{class:"waiting-bolt",viewBox:"11 8 45 54","aria-hidden":"true"},ft("path",{class:"body",d:"M35 14 17 36h14l-3 20 22-26H35z"}),ft("g",{class:"face"},ft("g",{class:"eyes"},os("28"),os("39")),ft("path",{class:"mouth",d:"M31.5 36.5q2 2 4 0"})))}function xn({empty:[t,e]}){return[d("div",{},t),d("div",{class:"invitation"},e)]}var vn=class{#e;#i=[];#t=d("li",{class:"list-end"});#n;#o;#d="";#a=!1;#r=!1;element=d("ul",{class:"cards dialog-list",tabIndex:0},this.#t);constructor(e){this.#e=e,this.element.setAttribute("aria-label",e.text.received),this.element.setAttribute("role","list"),this.#n=new IntersectionObserver(n=>{n.some(i=>i.isIntersecting)&&this.#c()},{root:this.element,rootMargin:"400px"}),e.signal.addEventListener("abort",()=>this.#n.disconnect())}start(e){if(!e?.seeded){this.#c();return}e.isDone?this.#l(this.#i.length===0?"empty":"nothing"):this.#n.observe(this.#t)}resume(){this.#a?this.#r=!0:this.#c()}add(e){let n=new ht(e,this.#e),i=this.#i.findIndex(({receipt:r})=>r.createdAt<e.createdAt);i===-1&&(i=this.#i.length),this.element.insertBefore(n.element,this.#i[i]?.element??this.#t),this.#i.splice(i,0,n),this.#s(n),this.#t.classList.contains("empty")&&this.#l("nothing")}setPayee(e){this.#o=e,this.#i.forEach(n=>this.#s(n))}#s(e){let n=this.#o;e.setVerified(n===void 0?void 0:n!==null&&sn(e.receipt,n))}highlight(e){let n=this.#i.find(({receipt:{id:i}})=>i===e.id);n&&(n.element.classList.add("just-arrived"),n.element.scrollIntoView({block:"nearest"}))}async#c(){if(this.#a)return;this.#a=!0,this.#r=!1,this.#n.unobserve(this.#t),this.#l("loading");let e=await this.#e.feed.loadMore().catch(n=>(this.#d=Re(n,this.#e.text),"failed"));if(this.#a=!1,!this.#e.signal.aborted){if(this.#r)return this.#c();(e==="more"||e==="end")&&this.#e.onPageLoaded?.(e),e==="more"?this.#n.observe(this.#t):e==="unreachable"?this.#l("unreachable"):e==="failed"?this.#l("failed"):this.#l(this.#i.length===0?"empty":"nothing")}}#l(e){let{text:n}=this.#e;this.#t.className=`list-end ${e}`,this.#t.hidden=e==="nothing",this.element.classList.toggle("is-empty",e==="empty");let i={loading:[d("div",{class:"loading-spinner",role:"img",label:n.loading})],nothing:[],failed:[d("div",{role:"alert"},this.#d)],empty:[wn(),...xn(n)],unreachable:[d("div",{role:"alert"},n.unreachable),d("button",{type:"button",class:"secondary-button",onclick:()=>{this.#c()}},n.retry)]};this.#t.replaceChildren(...i[e])}};var En=class{#e;#i=d("span",{});#t=d("small",{},"sats");input=d("input",{type:"text",name:"amount",inputMode:"numeric",autocomplete:"off",maxLength:14});element;constructor(e,n){this.#e=n;let{input:i}=this;i.setAttribute("aria-label",e),this.#i.setAttribute("aria-hidden","true"),this.element=d("label",{class:"sats"},d("span",{class:"typed"},this.#i,i),this.#t),i.addEventListener("input",r=>{r.isComposing||this.#n(),this.#o(),n()}),i.addEventListener("compositionend",()=>{this.#n(),this.#o(),n()})}get sats(){return Qi(this.input.value)}set sats(e){this.input.value=oe(e),this.#o(),this.#e()}#n(){let{input:e}=this,{sats:n}=this;if(Number.isNaN(n))return;let i=(e.value.slice(e.selectionEnd??e.value.length).normalize("NFKC").match(/\d/g)??[]).length,r=oe(n);if(r===e.value)return;let o=r.length;for(let s=i;s>0&&o>0;o--)/\d/.test(r[o-1])&&s--;e.value=r,e.setSelectionRange(o,o)}#o(){this.#i.textContent=this.input.value,this.#t.textContent=J(this.sats),this.element.classList.toggle("is-long",this.input.value.length>7)}};var gl=8;function yl(t){let e=G.findIndex(r=>t<r);if(e===0)return 0;if(e===-1)return G.length-1;let[n,i]=[G[e-1],G[e]];return e-1+Math.log(t/n)/Math.log(i/n)}var bl=t=>t>=1e3?`${t/1e3}k`:String(t),An=class{#e;#i;#t;#n=d("span",{class:"knob"});element;constructor(e,n,i){this.#e=i,this.#i=n,this.#t=G.map(r=>{let o=d("input",{type:"radio",name:"scale",value:String(r),label:`${oe(r)} ${J(r)}`});return o.addEventListener("change",()=>i(r)),o}),this.element=d("fieldset",{class:"scale"},d("legend",{class:"said"},e),...this.#t.map((r,o)=>d("label",{class:`stop ${this.#o(G[o])}`},r,d("span",{},bl(G[o])))),this.#n),this.element.style.setProperty("--stops",String(G.length)),this.#d()}show(e){this.#t.forEach((n,i)=>n.checked=G[i]===e),this.#n.hidden=!(e>0),!this.#n.hidden&&(this.#n.className=`knob ${this.#o(e)}`,this.#n.style.setProperty("--at",String(yl(e))))}#o(e){return this.#i&&At.find(([n])=>e>=n)?.[1]||""}#d(){let{element:e}=this,n,i=!1;e.addEventListener("pointerdown",r=>{n=r.isPrimary&&r.button===0?r.clientX:void 0,i=!1}),e.addEventListener("pointermove",r=>{if(n===void 0||!r.isPrimary)return;if(r.buttons===0)return void(n=void 0);if(!i&&Math.abs(r.clientX-n)<gl)return;i=!0,e.setPointerCapture(r.pointerId);let{left:o,width:s}=e.getBoundingClientRect(),a=Math.floor((r.clientX-o)/s*G.length),c=G[Math.min(Math.max(a,0),G.length-1)];this.#t[G.indexOf(c)].checked||this.#e(c)});for(let r of["pointerup","pointercancel"])e.addEventListener(r,()=>{n=void 0,setTimeout(()=>i=!1)});e.addEventListener("click",r=>{i&&r.detail>0&&r.preventDefault()},{capture:!0})}};var wl=3e4,Wi,Sn=class{#e;#i=he(36);#t=d("b",{class:"sender-name",tabIndex:-1});#n=d("span",{class:"sender-hint"});#o=d("button",{type:"button",class:"show-me",onclick:()=>{this.#p()}});element;#d=!0;#a=!1;#r=!1;#s;#c;#l=!1;#u;#f;constructor(e){this.#e=e,this.element=d("div",{class:"you"},this.#i,d("div",{class:"sender"},this.#t,this.#n),this.#o),e.signal.addEventListener("abort",()=>this.#u?.()),this.#h()}update(e){let n=this.#e.account(),i=n?n.pubkey:this.#e.allowExtension?Wi:void 0,r=this.#e.allowExtension&&!!window.nostr?.getPublicKey;e===this.#d&&r===this.#a&&i===this.#c||(this.#d=e,this.#a=r,i!==this.#c&&this.#g(i),this.#h())}showExtension(e){Wi=e,this.update(this.#d)}#g(e){let{profiles:n,relays:i,signal:r}=this.#e;this.#c=e,this.#u?.(),this.#u=void 0,!(!e||r.aborted)&&(this.#l=!0,this.#u=n.watch(e,()=>this.#h()),n.load(e,i,{fast:!0,preferRelays:i.length>0}).then(()=>{e===this.#c&&(this.#l=!1,this.#h())}))}get#b(){let e=this.#a||!!this.#e.account();if(!(this.#d&&e))return this.#c?this.#e.logIn?"change":void 0:this.#a?"showName":this.#e.logIn?"logIn":void 0}async#p(){let e=this.#b;if(!(this.#r||!e)){this.#m(!0);try{await(e==="showName"?this.#w():this.#e.logIn()),this.#s=void 0}catch{this.#s=e}this.#m(!1),this.#h()}}async#w(){let e=async()=>{let i=await window.nostr.getPublicKey();if(!/^[0-9a-f]{64}$/.test(i))throw new Error("no public key");if(Wi)return;let r=this.#o.getRootNode().activeElement===this.#o;this.showExtension(i),r&&this.#t.focus()},n=new Promise((i,r)=>setTimeout(r,wl));await Promise.race([e(),n])}#m(e){this.#r=e,this.#o.setAttribute("aria-disabled",String(e))}#h(){let{text:e,profiles:n}=this.#e,i=this.#d?void 0:this.#c,r=i?n.get(i):void 0,o=i!==void 0&&!r&&this.#l,s=this.#b,a=this.#d?e.anonymousSender:e.you;this.#t.textContent=o?"...":i?r?.name??e.nameless:a,this.#t.title=r?.name??"",this.#t.classList.toggle("skeleton",o),this.#n.textContent=i&&!r?.name?Se(q(i)):s==="showName"?e.extensionAccount:e.preview;let c=s==="logIn";this.#n.hidden=c,this.element.classList.toggle("is-nobody",c),this.#o.hidden=!s;let l=s!==void 0&&s===this.#s;this.#o.textContent=s?l?e.retry:e[s]:"",s==="change"&&!l?this.#o.setAttribute("aria-label",e.changeAccount):this.#o.removeAttribute("aria-label"),r?.picture!==this.#f&&(this.#f=r?.picture,te(this.#i,r?.picture))}};var kn=class{#e;#i;#t=he(40);#n=d("a",{class:"recipient-name skeleton",target:"_blank",rel:"noopener noreferrer"},"...");#o=d("div",{class:"recipient-address"});recipient;#d;#a;#r=d("textarea",{class:"comment",name:"comment",rows:2,maxLength:300});#s;#c;#l=d("input",{type:"checkbox",name:"anonymous"});#u=d("label",{class:"check",hidden:!0},this.#l);#f=d("input",{type:"checkbox",name:"confirm"});#g=d("div",{class:"consent",hidden:!0});#b;#p=d("p",{class:"error",role:"alert"});#w=d("span");#m=d("button",{type:"submit",class:"zap-button wide",disabled:!0},He(),this.#w);#h=d("p",{hidden:!0});#y=d("p",{role:"status"});#v;#k=!1;#E;#A;#x=!1;#P;#T=!1;#R=!1;element;constructor(e){this.#e=e;let n=this.#i=e.text;this.recipient=d("div",{class:"recipient"},this.#t,d("div",{},d("small",{},n.sendTo),this.#n,this.#o)),this.#a=new En(n.amount,()=>this.#L()),this.#c=new An(n.pickAmount,e.amountColors,i=>{this.#R=!0,this.#a.sats=i}),this.#r.placeholder=n.comment,this.#r.setAttribute("aria-label",n.comment),this.#d=new Sn({...e,logIn:e.logIn?()=>this.#N():void 0}),this.#s=d("div",{class:"card draft"},d("div",{class:"card-top"},this.#d.element,this.#a.element),this.#r),this.#u.append(n.anonymous),this.#l.checked=e.anonymous,this.#l.addEventListener("change",()=>this.#L()),this.#f.addEventListener("change",()=>this.#L()),this.#r.addEventListener("input",()=>this.#H()),this.#b=d("div",{class:"fields"},this.#s,this.#c.element,this.#u,this.#g),this.element=d("form",{class:"send-view",noValidate:!0},e.about,this.#b,this.#p,this.#m,d("button",{type:"button",class:"wide list-button",onclick:()=>e.onList()},n.seeReceived),d("div",{class:"fine"},this.#h,this.#y)),this.element.addEventListener("input",()=>this.#R=!0),this.element.addEventListener("submit",i=>{i.preventDefault(),this.#C()}),this.#a.sats=Jn,this.refresh()}async#C(){if(this.#m.disabled)return;let e=this.#_();e&&(this.#x=!0,this.#p.textContent="",this.#L(),await this.#e.onSubmit(e),this.#x=!1,this.#P=void 0,this.#L(),this.#p.textContent&&this.#m.focus())}async#N(){if(!this.#e.logIn)return;let e=this.#e.account()?.pubkey;await this.#e.logIn();let n=this.#e.account()?.pubkey;n&&n!==e&&!this.#x&&(this.#l.checked=!1),this.refresh(),this.#L()}refresh(){if(this.#x)return;let e=!!(this.#e.account()??(this.#e.allowExtension&&window.nostr));if(e===this.#T){this.#d.update(this.#M);return}this.#T=e,e&&this.#R&&(this.#l.checked=!0),this.#u.hidden=!e,this.#L()}showProgress(e){this.#P=e,this.#L()}showExtension(e){this.#d.showExtension(e)}reset(){this.#a.sats=Jn,this.#r.value="",this.#r.style.height="",this.#R=!1}setRecipient(e){this.#A=e,this.#n.href=`https://njump.me/${e}`}setProfile(e){this.#n.classList.remove("skeleton"),this.#n.textContent=e.name??this.#i.nameless,this.#n.title=e.name??"",te(this.#t,e.picture)}setProvider(e){this.#E=e,this.#o.textContent=e?.label??"",e&&(this.#p.textContent=""),this.#L()}showSplit(e){this.#h.textContent=this.#i.split(e),this.#h.hidden=!1}awaitCheck(){this.#k=!0,this.#L()}setDoubt(e){let{doubts:n,confirmContact:i}=this.#i;if(this.#k=!1,e!==this.#v&&(this.#f.checked=!1),this.#v=e,this.#g.hidden=!e,e){let r=d("label",{class:"check"},this.#f,i);this.#g.replaceChildren(d("p",{},n[e]),r)}this.#L()}focus(){return window.matchMedia("(hover: hover) and (pointer: fine)").matches?(this.#a.input.select(),this.#a.input.focus(),!0):!1}showError(e){this.#n.classList.remove("skeleton"),this.#n.textContent==="..."&&(this.#n.textContent=this.#A?this.#i.nameless:""),!this.#E&&this.#A&&(this.#o.textContent=Se(this.#A)),this.#p.textContent=e}clearError(){this.#p.textContent=""}#_(){let{sats:e}=this.#a,{minMsats:n,maxMsats:i}=this.#E??{minMsats:1e3,maxMsats:1/0};if(!Number.isInteger(e)||!Number.isSafeInteger(e*1e3)||e<1){this.showError(this.#i.wholeSats);return}if(e*1e3<n||e*1e3>i){let r=oe(Math.ceil(n/1e3)),o=oe(Math.floor(i/1e3));this.showError(this.#i.range(r,o));return}return{msats:e*1e3,comment:this.#r.value.trim(),anonymous:this.#M}}get#M(){return!this.#T||this.#l.checked}#H(){this.#r.clientWidth!==0&&(this.#r.style.height="auto",this.#r.style.height=`${this.#r.scrollHeight}px`)}#L(){let{sats:e}=this.#a;this.#c.show(e),this.#s.className=["card draft",...Je(e,this.#e.amountColors)].join(" "),this.#H();let n=!this.#g.hidden&&!this.#f.checked;this.#m.disabled=this.#x||!this.#E||this.#k||n,this.#m.classList.toggle("busy",this.#x),this.#b.inert=this.#x;let{gettingInvoice:i,checkingRecipient:r,zapAmount:o,zap:s,publicNamed:a,publicAnonymous:c}=this.#i;this.#d.update(this.#M);let l=this.#M?c:a;this.#y.textContent!==l&&(this.#y.textContent=l);let h=e>0?o(oe(e)):s,f=this.#k&&this.#E!==void 0;this.#w.textContent=this.#x?this.#P??i:f?r:h}};var ss=/^[0-9a-f]{64}$/i,Tn,ut=class{#e=new AbortController;#i=d("div");#t;#n=d("button",{type:"button",class:"back-button"},Uo());#o=d("button",{type:"button",class:"zap-button wide"},He());#d=d("h2",{id:"title"});#a=d("p",{class:"notice",role:"status"});#r;#s;#c;#l;#u;#f;#g;#b;#p;#w;#m;#h;#y;#v;#k;#E;#A;#x;#P=0;#T;#R;#C=!1;#N;#_;#M=!1;constructor(e,{place:n=document.body,onReceipt:i}={}){let r=this.#f=e.to?de(e.to):void 0,o=Ae(e.target);if(e.signer&&typeof e.signer.signEvent!="function")throw new Error("Invalid signer");let s=e.signer?.pubkey;if(s!==void 0&&!ss.test(s))throw new Error("Invalid signer pubkey");let{client:a,profiles:c,cache:l}=z(),{signal:h}=this.#e,f=rt(e.lang),p=this.#c=Y(f),u=e.theme??dt(n);Tn?.close(),this.#v=e.signer?{pubkey:s?.toLowerCase(),signEvent:w=>e.signer.signEvent(w)}:void 0,this.#k=!this.#v&&e.login!==!1;let m=this.#k?hn():void 0;m&&(m.look={language:f,theme:u});let g=kl(e.target,r),b=ct(e.target,r),x=D(e.relays??[]);this.#l=x.length>0?x:ce,this.#u=g?qt(g.receiptFilter,x,r):void 0;let k=this.#u?l.getFeed(this.#u,3e5):void 0;this.#N=k,this.#_=this.#l.some(w=>!k?.relays.includes(w)),this.#b=Promise.resolve(this.#l);let v=e.amountColors??!0;this.#p=new ot(a,b,this.#l,w=>{this.#$(w),i?.(w)},k);let F=o.type==="profile"?new Oe(a,this.#l,h,l):void 0;this.#m=new vn({feed:this.#p,profiles:c,relays:x,references:F,checkNames:!0,amountColors:v,text:p,language:f,signal:h,onPageLoaded:()=>this.#z()}),this.#h=new kn({text:p,anonymous:e.anonymous??!1,amountColors:v,profiles:c,relays:x,signal:h,account:()=>this.#S(),allowExtension:!this.#v,logIn:m?()=>m.open((this.#R=new AbortController).signal):void 0,onSubmit:w=>this.#q(w),onList:()=>this.#Z("list"),about:this.#H(e.heading,o,r!==void 0)});let T=e.signer?.getPublicKey;if(this.#v&&!this.#v.pubkey&&T){let w=this.#v;Promise.resolve().then(()=>T.call(e.signer)).then(ie=>{h.aborted||w.pubkey||typeof ie!="string"||!ss.test(ie)||(w.pubkey=ie.toLowerCase(),this.#h.refresh())},()=>{})}r&&o.type==="relay"&&this.#h.awaitCheck(),this.#y=new bn(p,v,()=>{this.#I("list"),this.#h.reset(),this.#B(p.sent),this.#U()});let{profile:H}=e,ne=H?.kind===0&&c.offer(H);this.#w=new Be({client:a,profiles:c,cache:l,target:b,event:e.event,profileId:ne?H.id:void 0,pubkey:r,relays:x,force:!0,signal:h,listener:{onPubkey:w=>{this.#g=w,this.#h.setRecipient(q(w))},onProfile:w=>this.#h.setProfile(w),onProvider:(w,ie)=>{this.#h.setProvider(w),this.#m.setPayee(w&&{pubkey:ie,signer:w.nostrPubkey}),w&&this.#z()},onRelayList:(w,ie)=>{if(x.length>0)return;let X=dn(w);this.#b=xo(a,ie,X,h),this.#p.addRelays(X)&&(this.#C?this.#m.resume():this.#_=!0),F?.addRelays(qe(w))},onSplit:w=>this.#h.showSplit(w),onDoubt:w=>this.#h.setDoubt(w),onError:w=>{this.#h.setProvider(void 0),this.#h.showError(Re(w,p)),this.#m.setPayee(null)}}}),this.#r={list:d("div",{class:"view"},this.#m.element,d("div",{class:"footer"},this.#o)),send:d("div",{class:"view"},this.#h.element),invoice:d("div",{class:"view"},this.#y.element)};for(let w of Object.values(this.#r))w.tabIndex=-1;let we=p.titleTo(o.label);this.#s={list:{title:e.heading?.trim()||p.received,below:d("p",{class:"zapped"},as(o))},send:{title:we,isHidden:!0,below:this.#h.recipient},invoice:{title:p.payment,below:d("p",{class:"zapped"},we)}},this.#t=this.#L(u,f),Ke(this.#t,e.color),this.#I(e.view??"send"),this.#A=setInterval(()=>{this.#h.refresh(),this.#y.refresh()},300),this.#k&&h.addEventListener("abort",Xe(()=>this.#h.refresh())),Tn=this,document.body.append(this.#i),this.#t.showModal(),this.#U(),this.#r.list.hidden||this.#D()}close(){this.#t.close(),this.#F()}#H(e,n,i){let r=e?.trim(),o=n.type==="profile"&&!i;if(!(!r&&o))return d("div",{class:"about"},r?d("strong",{},r):void 0,o?void 0:d("p",{class:"zapped"},as(n,this.#c.titleTo(n.label))))}#L(e,n){let i=d("button",{type:"button",class:"close-button",label:this.#c.close},zo());this.#n.setAttribute("aria-label",this.#c.back),this.#o.append(this.#c.zap);let r=d("dialog",{class:`look dialog ${e}`,lang:n},d("header",{},this.#n,d("div",{class:"heading"},this.#d,...Object.values(this.#s).map(({below:l})=>l)),i),this.#a,...Object.values(this.#r),Sl());r.setAttribute("aria-labelledby","title"),this.#i.attachShadow({mode:"open"}).append(d("style",{},lt+un+Ho),r);let{signal:o}=this.#e;i.addEventListener("click",()=>this.close()),this.#n.addEventListener("click",()=>this.#Z("send")),this.#o.addEventListener("click",()=>{this.#w.retry()&&this.#h.clearError(),this.#I("send"),this.#U()});let s=performance.now(),a=!1;r.addEventListener("pointerdown",l=>{a=l.target===r&&performance.now()-s>500}),r.addEventListener("click",l=>{l.target===r&&a&&this.close()}),r.addEventListener("close",()=>this.#F()),window.addEventListener("popstate",()=>this.close(),{signal:o});let c=0;return document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?c=Date.now():this.#M&&this.#p.listen({reconnect:Date.now()-c>3e3})},{signal:o}),r}#Z(e){this.#r.invoice.hidden||this.#O(void 0),this.#P++,this.#T?.abort(),this.#R?.abort(),this.#I(e),this.#U()}#I(e){for(let[r,o]of Object.entries(this.#r))o.hidden=r!==e;for(let[r,{below:o}]of Object.entries(this.#s))o.hidden=r!==e;let{title:n,isHidden:i}=this.#s[e];this.#d.textContent=n,this.#d.className=`dialog-title${i?" said":""}`,this.#t.classList.toggle("is-list",e==="list"),this.#n.hidden=e!=="invoice",e!=="list"&&this.#B(""),e!=="invoice"&&this.#y.clear(),e==="list"&&this.#t.open&&this.#D()}#D(){if(this.#C)return;this.#C=!0;let e=this.#N;for(let i of e?.receipts??[])this.#m.add(i);let n=e&&!this.#_&&(e.isDone||e.receipts.length>0);this.#m.start(n?{seeded:!0,isDone:e.isDone}:void 0),this.#M||(this.#M=!0,this.#p.listen(e?{since:Math.floor(e.cachedAt/1e3)-Pi}:void 0))}#B(e){this.#a.textContent=e}#z(){if(!this.#u||!this.#C)return;let e=this.#p.snapshot();if(!e)return;let n=this.#g??this.#f;z().cache.setFeed(this.#u,{...e,recipient:n},e.cachedAt)}#O(e){this.#E=e,clearInterval(this.#x),this.#x=void 0,this.#M=!!e||this.#C,this.#p.expectFrom(e?.recipient,{keepListening:this.#C}),e&&(this.#x=setInterval(()=>this.#p.listen(),1e4))}#S(){return this.#v??(this.#k?ae():void 0)}async#q({msats:e,comment:n,anonymous:i}){let r=++this.#P;this.#R?.abort();let o=this.#S(),s=()=>r!==this.#P||this.#e.signal.aborted;try{let{target:a,pubkey:c,provider:l}=await this.#w.settled(),h=await this.#b;if(s())return;let f=async m=>{let g=mo({target:a,recipient:c,address:m,kind:this.#w.event?.kind??a.kind,msats:e,comment:n,relays:h,lnurl:l.lnurl});if(!i&&!this.#v&&this.#S()?.pubkey!==o?.pubkey)throw new R("notSigned");let b;if(i)b=go(g);else{this.#h.showProgress(o?.waiting?.());let{signal:x}=this.#T=new AbortController,k=new Promise(v=>x.addEventListener("abort",()=>v(void 0)));b=await Promise.race([yo(g,o,x),k]),b&&!o&&this.#h.showExtension(b.pubkey),b&&this.#v&&!this.#v.pubkey&&(this.#v.pubkey=b.pubkey,this.#h.refresh())}if(!(!b||s()))return this.#h.showProgress(void 0),uo(l,b,e)},p=!!(a.strictAddress&&co(l)),u;try{u=await f(p?a.strictAddress:a.address)}catch(m){if(m instanceof R&&m.code==="notAZap"&&!p&&a.strictAddress&&!s())u=await f(a.strictAddress),u&&lo(l);else throw m}if(!u||s())return;this.#O({bolt11:u.toLowerCase(),providerKey:l.nostrPubkey,recipient:c}),this.#I("invoice"),this.#y.show({bolt11:u,msats:e,payee:l.label}),this.#U()}catch(a){s()||this.#h.showError(Re(a,this.#c))}}#$(e){this.#u&&z().cache.addReceipt(this.#u,e),this.#m.add(e);let n=this.#E;if(!(!n||e.invoice!==n.bolt11||e.signer!==n.providerKey)){if(this.#O(void 0),!this.#r.send.hidden){this.#B(this.#c.arrived);return}this.#r.invoice.hidden||(this.#I("list"),this.#h.reset()),this.#B(this.#c.arrived),this.#m.highlight(e),this.#U()}}#U(){!this.#r.send.hidden&&this.#h.focus()||(this.#r.list.hidden?Object.values(this.#r).find(e=>!e.hidden)?.focus():this.#m.element.focus())}#F(){this.#e.signal.aborted||(Tn===this&&(Tn=void 0),clearInterval(this.#x),clearInterval(this.#A),this.#y.clear(),this.#e.abort(),this.#T?.abort(),this.#R?.abort(),this.#p.close(),this.#i.remove())}};function Sl(){return d("p",{class:"site-link"},d("a",{href:Sr,target:"_blank",rel:"noopener noreferrer"},"anyzap"))}function as({label:t,link:e},n=t){return d("a",{href:e,target:"_blank",rel:"noopener noreferrer",title:t},n)}function kl(t,e){if(!(/^wss?:/i.test(t.trim())&&!e))try{return Ee(t,e)}catch{return}}var Rn=`/* The widget in somebody else's page. It takes that page's font and text color. */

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
`;var pt=class{#e;#i=new Map;#t=d("ul",{class:"cards",hidden:!0});#n=d("div",{class:"waiting"},d("span"),d("span"));#o=d("p",{hidden:!0});#d=d("span");#a=$o();#r=d("button",{type:"button",class:"more",hidden:!0,onclick:()=>this.#g()},this.#d,this.#a);#s;#c=d("p",{class:"said",role:"status"});element;#l=5;#u;#f;constructor(e){this.#e=e;let{text:n}=e.card;this.#t.setAttribute("aria-label",n.received),this.#t.setAttribute("role","list"),this.#s=d("button",{type:"button",class:"more quiet",hidden:!0,onclick:()=>e.onOpen()},n.openUnverified),this.element=d("div",{},this.#t,this.#n,d("div",{class:"list-foot"},this.#o,this.#r,this.#s),this.#c)}get limit(){return this.#l}update(e){this.#u=e;let{text:n}=this.#e.card,{verified:i,hasUnverified:r,state:o,failure:s}=e,a=i.slice(0,this.#l);this.#b(a);let c=o==="unreachable"||o==="failed",l=o==="unreachable"?n.unreachable:o==="failed"?s:"";this.#t.hidden=a.length===0,this.#n.hidden=a.length>0,o==="loading"?(this.#n.className="waiting",this.#n.replaceChildren(d("span"),d("span"))):a.length>0?this.#n.replaceChildren():c||r?(this.#n.className="message",this.#n.replaceChildren(c?l:n.noneVerified)):this.#n.className!=="empty"&&(this.#n.className="empty",this.#n.replaceChildren(wn(),d("div",{},...xn(n)))),this.#o.hidden=!c||a.length===0,this.#o.textContent=this.#o.hidden?"":l;let h=o==="loading",f=this.#r.matches(":focus"),p=o==="unreachable";if(h||(this.#r.hidden=!(p||o==="more"||i.length>a.length)),this.#r.setAttribute("aria-disabled",String(h)),this.#d.textContent=h?n.loading:p?n.retry:n.more,this.#a.toggleAttribute("hidden",h||p),this.#s.hidden=!r||!this.#r.hidden&&a.length>0,h||this.#f===void 0)return;let u=this.#t.children[this.#f];this.#f=void 0,this.#c.textContent=n.showing(a.length),f&&this.#r.hidden&&(u?.querySelector("a")??this.#s).focus()}#g(){let e=this.#u;if(!e||e.state==="loading")return;this.#f=this.#t.childElementCount;let{verified:n,state:i}=e;if(i==="unreachable")return this.#e.onMore();this.#l=Math.min(this.#l,n.length)+10,n.length>this.#l||i==="end"?this.update(e):this.#e.onMore()}#b(e){let n=e.map(i=>this.#i.get(i.id)??this.#p(i));for(let[i,{element:r}]of n.entries()){let o=this.#t.children[i];o!==r&&this.#t.insertBefore(r,o??null)}for(;this.#t.childElementCount>n.length;)this.#t.lastElementChild.remove()}#p(e){let n=new ht(e,this.#e.card);return n.setVerified(!0),this.#i.set(e.id,n),n}};var mt=class{limit=10;element;#e;#i=new Map;constructor(e,n){this.#e=e,this.element=d("button",{type:"button",class:"supporters",hidden:!0,onclick:n})}update({verified:e}){this.element.replaceChildren(...e.slice(0,this.limit).map(n=>this.#t(n)),d("span",{class:"said"},this.#e.text.openList)),this.element.hidden=e.length===0}#t({id:e,sender:n,msats:i}){let r=this.#i.get(e);if(r)return r;let{profiles:o,relays:s,amountColors:a,text:c,signal:l}=this.#e,h=he(24),f=a&&At.find(([m])=>i/1e3>=m)?.[1],p=d("span",{class:`chip ${f||""}`},h,bt(i),d("span",{class:"said"},` ${J(bt(i))}`)),u=m=>{h.alt=m,p.title=m};if(u(n?c.nameless:c.anonymousSender),n){let m=o.watch(n,g=>{u(g.name??c.nameless),te(h,g.picture)});l.addEventListener("abort",m),o.load(n,s,{fast:!0,preferRelays:s.length>0})}return this.#i.set(e,p),p}};function cs(){customElements.get(pe)||customElements.define(pe,class extends HTMLElement{static observedAttributes=tr;#e;#i=!1;#t;constructor(){super();let t=this;for(let e of["signer","login"]){if(!Object.hasOwn(this,e))continue;let n=t[e];delete t[e],Object.assign(this,{[e]:n})}}get signer(){return this.#t}set signer(t){this.#t=t}get login(){return On(this)}set login(t){String(t)==="false"?this.setAttribute("login","false"):this.removeAttribute("login")}connectedCallback(){this.#n()}open(t){return this.#i&&this.#o(),this.#e?.open(t)}disconnectedCallback(){this.#n()}attributeChangedCallback(){this.#n()}#n(){this.#i||(this.#i=!0,queueMicrotask(()=>{this.#i&&this.#o()}))}#o(){if(this.#i=!1,this.#e?.close(),this.#e=void 0,!!this.isConnected)try{let t=this.shadowRoot??this.attachShadow({mode:"open"});this.#e=new ji(this,t,Ot(this))}catch(t){console.error("[anyzap]",t)}}})}var ji=class{#e;#i;#t;#n;#o=new AbortController;#d;#a;#r;#s;#c;#l;#u;#f;#g;#b=[];#p=!1;#w=!1;#m;#h=[];#y;#v=()=>{};#k=new Promise(e=>this.#v=e);#E="loading";#A="";#x=!1;#P;#T=!1;constructor(e,n,i){this.#e=e,this.#i=i,this.#t=rt(i.lang);let r=this.#n=Y(this.#t);this.#r=D(i.relays??[]),this.#a=this.#r.length>0?this.#r:ce;let o=e.getAttribute("show"),s=o==="row",a=this.#N(s?r.zapShort:r.zap,o==="button"?i.view:"send"),c=()=>this.#R("list"),l=d("div",{lang:this.#t});o==="button"?l.append(a):s?(this.#d=new mt(this.#_(),c),l.append(d("div",{class:"row"},this.#d.element,a))):(this.#d=new pt({card:this.#_(),onMore:()=>{this.#B()},onOpen:c}),l.append(d("div",{class:"list-head"},d("strong",{},r.received),a),this.#d.element));let h=()=>l.className=`look ${this.#C}${i.theme?" is-named":""}`;h(),l.append(pn(h)),Ke(l,i.color),n.replaceChildren(d("style",{},lt+un+Rn),l),this.#d&&this.#M()}close(){this.#o.abort()}open(e=this.#i.view){let{signer:n,login:i}=this.#e,r={...this.#i,view:e,signer:n??void 0,login:i};return new ut(r,{place:this.#e,onReceipt:o=>this.#z(o)})}#R(e){try{this.open(e)}catch(n){console.error("[anyzap]",n)}}get#C(){return this.#i.theme??dt(this.#e)}#N(e,n){let i=d("slot"),r=d("span",{},e),o=He(),s=()=>{let a=this.#e.textContent?.trim();r.hidden=!!a,o.toggleAttribute("hidden",!!a?.includes("\u26A1"))};return i.addEventListener("slotchange",s),s(),d("button",{type:"button",class:"zap-button",onclick:()=>this.#R(n)},o,r,i)}#_(){let{client:e,profiles:n,cache:i}=z(),{signal:r}=this.#o;return Ae(this.#i.target).type==="profile"&&(this.#s=new Oe(e,this.#a,r,i)),{profiles:n,relays:this.#r,references:this.#s,checkNames:!1,amountColors:this.#i.amountColors??!0,text:this.#n,language:this.#t,signal:r}}#M(){let e=new IntersectionObserver(n=>{n.some(i=>i.isIntersecting)&&(e.disconnect(),this.#H())},{rootMargin:"200px"});e.observe(this.#e),this.#o.signal.addEventListener("abort",()=>e.disconnect())}#H(){let{profiles:e,cache:n}=z(),{target:i,to:r}=this.#i,o=this.#u=r?de(r):void 0,s=Ml(i,o);this.#f=ct(i,o),this.#l=s?qt(s.receiptFilter,this.#r,o):void 0;let a=this.#l?n.getFeed(this.#l,864e5):void 0;if(a){this.#h.push(...a.receipts,...a.shown??[]),this.#h.sort((g,b)=>b.createdAt-g.createdAt);let c=o??a.recipient??(s&&s.type!=="event"?s.pubkey:void 0),l=c?e.get(c):void 0,h=l?Ct(l):void 0,f=h?ho(h,n):void 0,p=a.payee?.pubkey===(o??a.payee?.pubkey)?a.payee:void 0,u=c&&f?{pubkey:c,signer:f.nostrPubkey}:p,m=Date.now()-a.cachedAt<3e5;if(m&&(this.#g=a),m&&!a.isPartial){if(u){this.#y=u,this.#v(),this.#E=a.isDone?"end":"more",this.#x=!0,this.#S();return}this.#m=a.isDone?"end":"more",this.#Z();return}u&&(this.#y=u,this.#v(),this.#x=!0,this.#w=!0,this.#S())}this.#L(this.#g),this.#Z(),this.#B(!0)}#L(e){if(this.#c)return this.#c;let{client:n}=z(),i=this.#c=new ot(n,this.#f,this.#a,r=>this.#z(r),e);return this.#o.signal.addEventListener("abort",()=>i.close()),i.addRelays(this.#b),i}#Z(){if(this.#p)return;this.#p=!0;let{client:e,profiles:n,cache:i}=z(),{signal:r}=this.#o,o=this.#r.length>0;new Be({client:e,profiles:n,cache:i,target:this.#f,pubkey:this.#u,relays:this.#r,force:!1,fast:o,preferRelays:o,signal:r,listener:{onProvider:(s,a)=>{s&&this.#I({pubkey:a,signer:s.nostrPubkey})},onRelayList:s=>{this.#r.length>0||(this.#s?.addRelays(qe(s)),this.#b=dn(s),this.#c?.addRelays(this.#b)&&(this.#E==="loading"?this.#T=!0:this.#B(!0)))},onError:()=>this.#I(null)}})}#I(e){this.#y=e,this.#v(),this.#m!==void 0&&(this.#E=this.#m,this.#m=void 0,this.#x=!0),e&&this.#D(),this.#S()}#D({isReading:e=!1}={}){if(!this.#l||!this.#c||!e&&this.#E!=="more"&&this.#E!=="end")return;let n=this.#c.snapshot();if(!n)return;let i=this.#y?.pubkey??this.#u,r=this.#y??void 0,o=r?this.#O.slice(0,this.#d.limit):void 0;z().cache.setFeed(this.#l,{...n,receipts:this.#h,recipient:i,payee:r,shown:o},n.cachedAt)}async#B(e=!1){let n=this.#c??this.#L(this.#g);this.#g=void 0,this.#m=void 0,this.#Z();let{signal:i}=this.#o;this.#E="loading",this.#S();let r="more";for(let s=0;s<3&&!(!e&&!this.#T&&this.#O.length>this.#d.limit);s++){if(e=this.#T=!1,r=await n.loadMore().catch(a=>(this.#A=Re(a,this.#n),"failed")),this.#h.length>0&&await this.#k,i.aborted)return;if((r==="more"||r==="end")&&this.#D({isReading:!0}),!this.#T&&(r!=="more"||!this.#y))break}let o=r==="end"&&this.#T?"more":r;this.#E=o==="unreachable"&&this.#w&&this.#h.length>0&&this.#y?"more":o,this.#x=!0,this.#D(),this.#S()}#z(e){let n=({id:i,signer:r,invoice:o})=>i===e.id||r===e.signer&&o===e.invoice;this.#o.signal.aborted||this.#h.some(n)||(this.#h.push(e),this.#h.sort((i,r)=>r.createdAt-i.createdAt),this.#l&&z().cache.addReceipt(this.#l,e),this.#S())}get#O(){let e=this.#y;return e?this.#h.filter(n=>sn(n,e)):[]}#S(){let e=this.#O;if(!this.#x){if(e.length===0||this.#P)return;this.#P=setTimeout(()=>{this.#x=!0,this.#S()},1500),this.#o.signal.addEventListener("abort",()=>clearTimeout(this.#P));return}this.#d?.update({verified:e,hasUnverified:this.#y!==void 0&&e.length<this.#h.length,state:this.#E,failure:this.#A})}};function Ml(t,e){if(!(/^wss?:/i.test(t.trim())&&!e))try{return Ee(t,e)}catch{return}}var ls=Symbol.for("anyzap");function Il(t){let e=t.composedPath().find(n=>n instanceof Element&&nr(n));if(e)try{new ut(Ot(e),{place:e.parentElement??document.body}),t.preventDefault()}catch(n){console.error("[anyzap]",n)}}function _l(){if(typeof document>"u")return;let t=document;t[ls]||(t[ls]=!0,document.addEventListener("click",Il,{capture:!0}),cs())}_l();var Bl={otherLanguage:"English",login:"\u30ED\u30B0\u30A4\u30F3",retryLogin:"\u3082\u3046\u4E00\u5EA6\u8A66\u3059",account:t=>t?`\u30A2\u30AB\u30A6\u30F3\u30C8: ${t}`:"\u30A2\u30AB\u30A6\u30F3\u30C8",headline:[["\u4F55\u306B\u3067\u3082"],["Zap\u3067\u304D\u308B","\u30DC\u30BF\u30F3\u3092\u4F5C\u308B\u3002"]],tagline:"ID\u304BURL\u3092\u5165\u308C\u308B\u3068\u3001\u57CB\u3081\u8FBC\u307F\u30B3\u30FC\u30C9\u3068\u30EA\u30F3\u30AF\u304C\u3067\u304D\u307E\u3059\u3002\u30ED\u30B0\u30A4\u30F3\u4E0D\u8981\u3002",source:"GitHub\u3067\u898B\u308B",readme:"\u8A73\u3057\u3044\u4F7F\u3044\u65B9",what:"\u4F55\u306BZap\u3067\u304D\u308B\u3088\u3046\u306B\u3057\u307E\u3059\u304B\uFF1F",whatHint:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3001\u6295\u7A3F\u3001\u8A18\u4E8B\u3001Web\u30DA\u30FC\u30B8\u3001\u30EA\u30EC\u30FC\u306E\u3069\u308C\u3067\u3082\u3001ID\u304BURL\u3092\u305D\u306E\u307E\u307E\u8CBC\u3063\u3066\u304F\u3060\u3055\u3044\u3002",whatLabel:"\u5BFE\u8C61\u306EID\u304BURL",mine:"\u62E1\u5F35\u6A5F\u80FD\u304B\u3089\u81EA\u5206\u306E\u516C\u958B\u9375\u3092\u5165\u308C\u308B",myAccount:"\u81EA\u5206\u306E\u516C\u958B\u9375\u3092\u5165\u308C\u308B",noKey:"\u62E1\u5F35\u6A5F\u80FD\u304B\u3089\u516C\u958B\u9375\u3092\u8AAD\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002",recognized:{profile:"Nostr\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002",event:"Nostr\u306E\u6295\u7A3F\u3067\u3059\u3002",address:"Nostr\u306E\u8A18\u4E8B\u306A\u3069\u3067\u3059\u3002",page:"Web\u30DA\u30FC\u30B8\u3067\u3059\u3002",relay:"Nostr\u306E\u30EA\u30EC\u30FC\u3067\u3059\u3002"},readAs:{profile:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3068\u3057\u3066\u6271\u3046",event:"\u6295\u7A3F\u3068\u3057\u3066\u6271\u3046",address:"\u8A18\u4E8B\u3068\u3057\u3066\u6271\u3046",page:"Web\u30DA\u30FC\u30B8\u3068\u3057\u3066\u6271\u3046",relay:"\u30EA\u30EC\u30FC\u3068\u3057\u3066\u6271\u3046"},looking:"\u540D\u524D\u3092\u8ABF\u3079\u3066\u3044\u307E\u3059...",nameNotFound:"\u3053\u306E\u540D\u524D\u306ENostr\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002npub\u3092\u8CBC\u3063\u3066\u307F\u3066\u304F\u3060\u3055\u3044\u3002",unknown:"\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002npub\u3001note\u3001nevent\u3001naddr\u3001Web\u30DA\u30FC\u30B8\u3084\u30EA\u30EC\u30FC\u306E\u30A2\u30C9\u30EC\u30B9\u3092\u8CBC\u308C\u307E\u3059\u3002",secret:"\u305D\u308C\u306F\u79D8\u5BC6\u9375\u3067\u3059\u3002\u5165\u529B\u6B04\u304B\u3089\u6D88\u3057\u307E\u3057\u305F\u3002\u3069\u3053\u306B\u3082\u9001\u3063\u3066\u3044\u307E\u305B\u3093\u304C\u3001\u79D8\u5BC6\u9375\u306F\u3069\u306E\u30B5\u30A4\u30C8\u306B\u3082\u8CBC\u3089\u306A\u3044\u3067\u304F\u3060\u3055\u3044\u3002\u4F7F\u3046\u306E\u306Fnpub\u3067\u59CB\u307E\u308B\u516C\u958B\u9375\u3067\u3059\u3002",pageScope:"\u3069\u306E\u30DA\u30FC\u30B8\u3078\u306EZap\u306B\u3057\u307E\u3059\u304B\uFF1F",accountScope:"\u4F55\u3078\u306EZap\u306B\u3057\u307E\u3059\u304B\uFF1F",thisPage:"\u4E0A\u306B\u5165\u308C\u305FURL",thisAccount:"\u4E0A\u306B\u5165\u308C\u305F\u30A2\u30AB\u30A6\u30F3\u30C8",eachPage:"\u30B3\u30FC\u30C9\u3092\u8CBC\u3063\u305F\u305D\u308C\u305E\u308C\u306E\u30DA\u30FC\u30B8\uFF08\u30D6\u30ED\u30B0\u5411\u3051\uFF09",eachPageHint:"\u30D6\u30ED\u30B0\u306E\u30C6\u30F3\u30D7\u30EC\u30FC\u30C8\u306B1\u56DE\u8CBC\u308C\u3070\u3001\u8A18\u4E8B\u3054\u3068\u306B\u96C6\u307E\u308A\u307E\u3059\u3002",who:"\u3060\u308C\u304C\u53D7\u3051\u53D6\u308A\u307E\u3059\u304B\uFF1F",whoStart:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3084\u6295\u7A3F\u3078\u306EZap\u306A\u3089\u3001\u7A7A\u306E\u307E\u307E\u3067\u6301\u3061\u4E3B\u306B\u5C4A\u304D\u307E\u3059\u3002Web\u30DA\u30FC\u30B8\u306E\u5834\u5408\u306F\u5FC5\u305A\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoOwner:"\u7A7A\u306E\u307E\u307E\u306A\u3089\u3001\u5BFE\u8C61\u306E\u6301\u3061\u4E3B\u306B\u5C4A\u304D\u307E\u3059\u3002\u5225\u306E\u4EBA\u304C\u53D7\u3051\u53D6\u308B\u3068\u304D\u3060\u3051\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoNeeded:"\u3053\u306E\u30DA\u30FC\u30B8\u3078\u306EZap\u3092\u53D7\u3051\u53D6\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoRelay:"\u7A7A\u306E\u307E\u307E\u306A\u3089\u3001\u30EA\u30EC\u30FC\u304C\u516C\u958B\u3057\u3066\u3044\u308B\u9023\u7D61\u5148\u304C\u5019\u88DC\u306B\u306A\u308A\u307E\u3059\u3002",relayNobody:"\u30EA\u30EC\u30FC\u304B\u3089\u306F\u7BA1\u7406\u8005\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u5206\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002Zap\u3092\u53D7\u3051\u53D6\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoLabel:"\u53D7\u3051\u53D6\u308B\u4EBA\u306E\u516C\u958B\u9375\uFF08npub\uFF09",needed:"\u5FC5\u9808",optional:"\u4EFB\u610F",notAccount:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002npub\u304B\u3001\u540D\u524D@\u30C9\u30E1\u30A4\u30F3\u306E\u5F62\u3067\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",checking:"Zap\u3092\u53D7\u3051\u53D6\u308C\u308B\u304B\u78BA\u8A8D\u3057\u3066\u3044\u307E\u3059...",ready:"Zap\u3092\u53D7\u3051\u53D6\u308C\u307E\u3059\u3002",notReady:"\u3053\u306E\u307E\u307E\u3067\u306FZap\u3092\u53D7\u3051\u53D6\u308C\u307E\u305B\u3093\u3002",fixAddress:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u306E\u6301\u3061\u4E3B\u304C\u3001\u81EA\u5206\u306ENostr\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u306BZap\u5BFE\u5FDC\u306ELightning\u30A2\u30C9\u30EC\u30B9\u3092\u8A2D\u5B9A\u3059\u308B\u3068\u3001\u53D7\u3051\u53D6\u308C\u308B\u3088\u3046\u306B\u306A\u308A\u307E\u3059\u3002",contact:"\u30EA\u30EC\u30FC\u304C\u9023\u7D61\u5148\u3068\u3057\u3066\u516C\u958B\u3057\u3066\u3044\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002\u53D7\u53D6\u4EBA\u306B\u3057\u306A\u3044\u5834\u5408\u3001\u9001\u308B\u4EBA\u306B\u6BCE\u56DE\u78BA\u8A8D\u3057\u3066\u3082\u3089\u3044\u307E\u3059\u3002",adopt:"\u3053\u306E\u4EBA\u3092\u53D7\u53D6\u4EBA\u306B\u3059\u308B",otherAdmin:"\u30EA\u30EC\u30FC\u304C\u516C\u958B\u3057\u3066\u3044\u308B\u7BA1\u7406\u8005\u3068\u306F\u5225\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002\u9001\u308B\u4EBA\u306B\u306F\u305D\u306E\u3053\u3068\u3092\u4F1D\u3048\u3001\u78BA\u8A8D\u3057\u3066\u3082\u3089\u3044\u307E\u3059\u3002",unknownAdmin:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u30EA\u30EC\u30FC\u306E\u7BA1\u7406\u8005\u304B\u3069\u3046\u304B\u3092\u78BA\u304B\u3081\u3089\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u9001\u308B\u4EBA\u306B\u306F\u305D\u306E\u3053\u3068\u3092\u4F1D\u3048\u3001\u78BA\u8A8D\u3057\u3066\u3082\u3089\u3044\u307E\u3059\u3002",look:"\u3069\u3046\u898B\u305B\u307E\u3059\u304B\uFF1F",shows:{list:"\u7E26\u306E\u4E00\u89A7",row:"1\u884C\u306B\u4E26\u3079\u308B",button:"\u30DC\u30BF\u30F3\u3060\u3051"},showHints:{list:"\u5C4A\u3044\u305FZap\u304C\u3001\u30DA\u30FC\u30B8\u306E\u4E2D\u306B\u7E26\u306B\u4E26\u3073\u307E\u3059\u3002",row:"\u4E26\u3093\u3060Zap\u3092\u62BC\u3059\u3068\u3001\u4E00\u89A7\u304C\u30C0\u30A4\u30A2\u30ED\u30B0\u3067\u958B\u304D\u307E\u3059\u3002",button:"\u62BC\u3059\u3068\u3001\u9001\u308B\u753B\u9762\u304C\u30C0\u30A4\u30A2\u30ED\u30B0\u3067\u958B\u304D\u307E\u3059\u3002\u5C4A\u3044\u305FZap\u306E\u4E00\u89A7\u3082\u898B\u3089\u308C\u307E\u3059\u3002"},label:"\u30DC\u30BF\u30F3\u306E\u6587\u5B57",labelHint:(t,e)=>`${e}\u6587\u5B57\u307E\u3067\u3002\u7A7A\u306E\u307E\u307E\u306A\u3089\u300C${t}\u300D\u306B\u306A\u308A\u307E\u3059\u3002`,color:"\u30DC\u30BF\u30F3\u306E\u8272",colorHint:"\u9078\u3070\u306A\u3051\u308C\u3070\u3001\u8CBC\u3063\u305F\u30DA\u30FC\u30B8\u306B\u5408\u308F\u305B\u3066\u9ED2\u304B\u767D\u306B\u306A\u308A\u307E\u3059\u3002",standard:"\u6A19\u6E96\u306B\u623B\u3059",preview:"\u30D7\u30EC\u30D3\u30E5\u30FC",lightPage:"\u660E\u308B\u3044\u30DA\u30FC\u30B8",darkPage:"\u6697\u3044\u30DA\u30FC\u30B8",sample:"\u898B\u672C\u3067\u3059\u30021\u30682\u304C\u6C7A\u307E\u308B\u3068\u3001\u3053\u3053\u306B\u672C\u7269\u304C\u51FA\u307E\u3059\u3002",resultWaiting:"1\u30682\u304C\u6C7A\u307E\u308B\u3068\u3001\u3053\u3053\u306B\u30B3\u30FC\u30C9\u3068\u30EA\u30F3\u30AF\u304C\u51FA\u307E\u3059\u3002",previewHint:"\u672C\u7269\u306E\u30A6\u30A3\u30B8\u30A7\u30C3\u30C8\u3067\u3059\u3002\u652F\u6255\u3046\u3068\u5B9F\u969B\u306B\u5C4A\u304D\u307E\u3059\u3002",previewScope:"\u30D7\u30EC\u30D3\u30E5\u30FC\u3068\u30EA\u30F3\u30AF\u306F\u30011\u3067\u5165\u308C\u305F\u3082\u306E\u5B9B\u3066\u306EZap\u3092\u8868\u793A\u3057\u307E\u3059\u3002",use:"\u4F7F\u3046",code:"\u30B5\u30A4\u30C8\u306B\u8CBC\u308B",codeHint:"HTML\u3092\u8CBC\u308C\u308B\u5834\u6240\u306B\u3001\u3053\u306E\u307E\u307E1\u56DE\u8CBC\u3063\u3066\u304F\u3060\u3055\u3044\u3002",copy:"\u30B3\u30D4\u30FC",copied:"\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F",copyFailed:"\u30B3\u30D4\u30FC\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F",link:"\u30EA\u30F3\u30AF\u304BQR\u3067\u914D\u308B",linkHint:"\u30B5\u30A4\u30C8\u304C\u306A\u304F\u3066\u3082\u4F7F\u3048\u307E\u3059\u3002\u958B\u3044\u305F\u30DA\u30FC\u30B8\u306E\u30DC\u30BF\u30F3\u304B\u3089\u9001\u308C\u307E\u3059\u3002\u30DC\u30BF\u30F3\u306E\u6587\u5B57\u3068\u8272\u3082\u3001\u3053\u3053\u3067\u9078\u3093\u3060\u3082\u306E\u306B\u306A\u308A\u307E\u3059\u3002",openLink:"\u958B\u304F",saveQr:"QR\u3092\u753B\u50CF\u3067\u4FDD\u5B58",linkLabel:"\u30EA\u30F3\u30AF",by:"\u4F5C\u3063\u305F\u4EBA:",ownZaps:"anyzap\u306B\u5C4A\u3044\u305FZap",ownZapsHint:"\u3053\u306E\u30A6\u30A3\u30B8\u30A7\u30C3\u30C8\u305D\u306E\u3082\u306E\u3078\u306E\u5FDC\u63F4\u3067\u3059\u3002",zapUs:"anyzap\u306BZap\u3092\u9001\u308B",zapFor:"Zap\u306E\u5B9B\u5148",recipient:"\u53D7\u3051\u53D6\u308B\u4EBA",badLink:"\u3053\u306E\u30EA\u30F3\u30AF\u306F\u6B63\u3057\u304F\u306A\u3044\u304B\u3001\u9014\u4E2D\u3067\u5207\u308C\u3066\u3044\u307E\u3059\u3002\u9001\u3063\u3066\u304F\u308C\u305F\u4EBA\u306B\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",makeYours:"\u81EA\u5206\u306E\u30EA\u30F3\u30AF\u3092\u4F5C\u308B"},Ol={otherLanguage:"\u65E5\u672C\u8A9E",login:"Log in",retryLogin:"Try again",account:t=>t?`Account: ${t}`:"Account",headline:[["Make anything"],["zappable."]],tagline:"Enter an ID or URL to get embed code and a link. No login.",source:"View on GitHub",readme:"Documentation",what:"What should people zap?",whatHint:"An account, a post, an article, a web page or a relay. Paste its ID or address as it is.",whatLabel:"ID or address of the target",mine:"Fill in my npub from the extension",myAccount:"Fill in my npub",noKey:"Couldn't read your public key from the extension.",recognized:{profile:"This is a Nostr account.",event:"This is a Nostr post.",address:"This is an article or the like on Nostr.",page:"This is a web page.",relay:"This is a Nostr relay."},readAs:{profile:"Use the account instead",event:"Use the post instead",address:"Use the article instead",page:"Use the web page instead",relay:"Use it as a relay instead"},looking:"Looking up the name...",nameNotFound:"Couldn't find a Nostr account with this name. Try pasting the npub.",unknown:"Couldn't read this. You can paste an npub, note, nevent or naddr, or the address of a web page or relay.",secret:"That is a secret key. It was removed from the field and sent nowhere, but never paste it into any site. What you need is the public key, which starts with npub.",pageScope:"Which page are the Zaps for?",accountScope:"What are the Zaps for?",thisPage:"The address entered above",thisAccount:"The account entered above",eachPage:"Each page that has the code (for blogs)",eachPageHint:"Paste it once into a blog's template, and every article collects its own Zaps.",who:"Who receives the Zaps?",whoStart:"Leave this empty for an account or a post, and its owner receives the Zaps. A web page always needs it.",whoOwner:"Leave this empty, and the owner receives the Zaps. Fill it in only if somebody else should.",whoNeeded:"Enter the account that receives the Zaps for this page.",whoRelay:"If this stays empty, the contact that the relay names is suggested.",relayNobody:"The relay doesn't say who runs it. Enter the account that receives the Zaps.",whoLabel:"Public key of the recipient (npub)",needed:"Required",optional:"Optional",notAccount:"This isn't an account. Enter an npub, or a name like name@domain.",checking:"Checking whether Zaps can be received...",ready:"Ready to receive Zaps.",notReady:"Zaps can't be received yet.",fixAddress:"The owner of this account can change that by adding a Lightning address that supports Zaps to their Nostr profile.",contact:"The relay names this account as its contact. Unless you make it the recipient, everyone who sends a Zap has to confirm it.",adopt:"Make this the recipient",otherAdmin:"This isn't the administrator that the relay names. Everyone who sends a Zap is told so, and has to confirm it.",unknownAdmin:"It couldn't be checked whether this account runs the relay. Everyone who sends a Zap is told so, and has to confirm it.",look:"How should it look?",shows:{list:"A list",row:"One row",button:"Button only"},showHints:{list:"Received Zaps are listed in the page itself.",row:"Pressing the Zaps opens the whole list in a dialog.",button:"Pressing it opens the form to send a Zap in a dialog. The received Zaps are in there too."},label:"Text of the button",labelHint:(t,e)=>`Up to ${e} characters. If this stays empty, it says \u201C${t}\u201D.`,color:"Color of the button",colorHint:"Unless you choose one, it is black or white, whichever fits the page.",standard:"Reset",preview:"Preview",lightPage:"Light page",darkPage:"Dark page",sample:"This is an example. The real one appears here after steps 1 and 2.",resultWaiting:"The code and the link appear here after steps 1 and 2.",previewHint:"This is the real widget. A payment really arrives.",previewScope:"The preview and the link show Zaps for what you entered in step 1.",use:"Use it",code:"Put it on a site",codeHint:"Paste this once, anywhere that takes HTML.",copy:"Copy",copied:"Copied!",copyFailed:"Couldn't copy",link:"Share a link or QR code",linkHint:"Works without a site. It opens a page with a button to send a Zap, in the text and color that you chose.",openLink:"Open",saveQr:"Save the QR code",linkLabel:"Link",by:"Created by",ownZaps:"Zaps for anyzap",ownZapsHint:"They support the widget itself.",zapUs:"Zap anyzap",zapFor:"Zap for",recipient:"Who receives it",badLink:"This link isn't valid, or a part of it is missing. Ask whoever sent it to you.",makeYours:"Make your own link"},Ze=t=>({en:Ol,ja:Bl})[t];var Ln=class{#e=hn();#i=he(32);element=d("button",{type:"button",class:"login",onclick:()=>{this.#a()}});#t;#n="";#o=!1;#d;constructor(e){this.#t=e,Xe(()=>this.#r()),this.#r()}set language(e){this.#t=e,this.#s()}async#a(){if(this.element.getAttribute("aria-busy")!=="true"){this.element.setAttribute("aria-busy","true"),this.#e.look={language:this.#t,theme:"light"};try{await this.#e.open(),this.#o=!1}catch{this.#o=!0}this.element.removeAttribute("aria-busy"),this.#s()}}#r(){this.#d?.(),this.#d=void 0,this.#n="",te(this.#i,void 0);let e=ae()?.pubkey;if(e){let{profiles:n}=z();this.#d=n.watch(e,({name:i,picture:r})=>{this.#n=i??"",te(this.#i,r),this.#s()}),n.load(e,[],{fast:!0})}this.#s()}#s(){let{login:e,account:n,retryLogin:i}=Ze(this.#t),r=ae()!==void 0;this.element.classList.toggle("has-picture",r),r?this.element.setAttribute("aria-label",n(this.#n)):this.element.removeAttribute("aria-label"),this.element.title=r?n(this.#n):"",this.element.replaceChildren(r?this.#i:this.#o?i:e)}};var Hl=/(?:npub|nprofile|note|nevent|naddr)1[02-9ac-hj-np-z]{20,}/i,ds=String.raw`(?:[\p{L}\p{N}-]+\.)+[\p{L}\p{N}-]{2,}(?::\d+)?`,Zl=new RegExp(`^${ds}(?:[/?#]\\S*)?$`,"u"),Dl=new RegExp(`^([\\w.+-]+)@(${ds})$`,"u");function hs(t){let e=t.trim();if(/(?:nsec|ncryptsec)1/i.test(e))return"secret";let n=/^https?:/i.test(e)?e:Zl.test(e)?`https://${e}`:void 0;if(n){let o=Cn(n);if(!o)return"unknown";let s=e.match(Hl)?.[0],a=s&&Cn(s);if(a)return{...a,other:o};let c=new URL(n),l=c.pathname==="/"&&!c.search?Cn(`wss://${c.host}`):void 0;return{...o,other:l}}let[,i,r]=e.match(Dl)??[];return i&&r?{name:i,domain:r}:Cn(e)??"unknown"}function Cn(t){try{let{type:e}=Ae(t);return{id:t.replace(/^nostr:/i,""),type:e}}catch{return}}async function fs(t,e,n){let i=new URL(`https://${e}/.well-known/nostr.json`);i.searchParams.set("name",t.toLowerCase());try{let r=await fetch(i,{signal:n,credentials:"omit"}),{names:o}=await r.json(),s=o?.[t.toLowerCase()]??o?.[t];return typeof s=="string"&&/^[0-9a-f]{64}$/i.test(s)?s.toLowerCase():void 0}catch{return}}var zl=300,Ul=[0,300,1e3,3e3],_t=class{#e;#i;#t;#n=d("span",{class:"need",hidden:!0});#o=d("span");#d=d("button",{type:"button",class:"link-button",hidden:!0});element;#a;#r;constructor(e){this.#e=e;let{label:n,placeholder:i}=e;this.#i=d("input",{type:"text",placeholder:i,autocomplete:"off",autocapitalize:"off",spellcheck:!1}),this.#t=d("button",{type:"button",hidden:!0,onclick:()=>this.#c()}),this.element=d("div",{class:"field"},d("label",{},d("span",{class:"field-label"},n,this.#n),this.#i),this.#t,d("p",{class:"status",role:"status"},this.#o," ",this.#d)),this.#i.addEventListener("input",()=>{clearTimeout(this.#a),this.#a=setTimeout(()=>this.#u(),zl)}),this.#s(),Xe(()=>this.#s());for(let r of Ul)setTimeout(()=>this.#s(),r)}#s(){let{mine:e,myAccount:n}=this.#e.text,i=ae();this.#t.textContent=i?n:e,this.#t.hidden=!i&&!window.nostr?.getPublicKey}setNeed(e){let{needed:n,optional:i}=this.#e.text;this.#n.hidden=e===void 0,this.#n.textContent=e?n:i,this.#n.classList.toggle("is-needed",e===!0),this.#i.setAttribute("aria-required",String(e===!0))}get value(){return this.#i.value}set(e){this.#i.value=e,this.#u()}async#c(){try{this.set(q(ae()?.pubkey??await window.nostr.getPublicKey()))}catch{this.#l(this.#e.text.noKey,"bad")}}#l(e,n=""){this.#o.textContent=e,this.#o.className=n,this.#d.hidden=!0}#u(){clearTimeout(this.#a),this.#r?.abort();let{text:e,accountsOnly:n,onRead:i}=this.#e;if(!this.#i.value.trim()){this.#l(""),i(void 0);return}let r=hs(this.#i.value);r==="secret"?(this.#i.value="",this.#l(e.secret,"bad"),i(void 0)):r==="unknown"?(this.#l(n?e.notAccount:e.unknown,"bad"),i(void 0)):"name"in r?this.#f(r.name,r.domain):this.#g(r,r.other)}async#f(e,n){let{text:i,onRead:r}=this.#e,{signal:o}=this.#r=new AbortController;this.#l(i.looking),r(void 0);let s=await fs(e,n,o);o.aborted||(s?this.#g({id:q(s),type:"profile"}):this.#l(i.nameNotFound,"bad"))}#g(e,n){let{text:i,accountsOnly:r,onRead:o}=this.#e;if(r){if(e.type!=="profile"){this.#l(i.notAccount,"bad"),o(void 0);return}this.#l(""),o({...e,id:q(de(e.id))});return}this.#l(i.recognized[e.type],"good"),n&&(this.#d.textContent=i.readAs[n.type],this.#d.onclick=()=>this.#g(n,e),this.#d.hidden=!1),o(e)}};var gt=class{#e;#i;#t=he(44);#n=d("a",{class:"person-name",target:"_blank",rel:"noopener noreferrer"});#o=d("div",{class:"person-id"});#d=d("div",{class:"person-id"});#a=d("div",{class:"person",hidden:!0},this.#t,d("div",{},this.#n,this.#d,this.#o));#r=d("p",{class:"status",role:"status"});element=d("div",{},this.#a,this.#r);#s;constructor(e,n){this.#e=e,this.#i=n}say(e){this.#s?.abort(),this.#a.hidden=!0,this.#c("",e)}check(e,n,i,r={}){this.#s?.abort();let o=this.#s=new AbortController,{signal:s}=o,{client:a,profiles:c,cache:l}=z(),h=n?de(n):void 0,f,p=(m,g)=>{let b=q(m);this.#n.textContent=g?.name??this.#i.nameless,this.#n.title=g?.name??"",this.#n.href=`https://njump.me/${b}`,this.#o.textContent=Se(b),te(this.#t,g?.picture),this.#a.hidden=!1},u;this.#a.hidden=!0,this.#d.textContent="",this.#c("",this.#e.checking),new Be({client:a,profiles:c,cache:l,target:ct(e,h),pubkey:h,relays:i,force:!0,signal:s,listener:{onPubkey:m=>u=m,onProfile:(m,g)=>{p(g,m),f!==g&&(f=g,r.onFound?.(g))},onProvider:m=>{this.#d.textContent=m?.label??"",m?this.#c("good",this.#e.ready):this.#c("",this.#e.checking)},onDoubt:m=>r.onDoubt?.(m),onError:m=>{u&&!f&&p(u);let{notReady:g,fixAddress:b}=this.#e,x=m instanceof R&&["noAddress","zapsUnsupported"].includes(m.code);this.#c("bad",[g,Re(m,this.#i),x?b:""].join(" ")),m instanceof R&&["noRelayContact","relayUnreachable"].includes(m.code)&&r.onNobody?.()}}})}#c(e,n){this.#r.className=`status ${e}`,this.#r.textContent=n}};var us="http://www.w3.org/2000/svg",$l={ja:[[1e4,"\u3081\u3061\u3083\u304F\u3061\u3083\u52A9\u304B\u308A\u307E\u3057\u305F\uFF01"],[1e3,"\u3044\u3064\u3082\u898B\u3066\u307E\u3059\u3001\u5FDC\u63F4\u3057\u3066\u307E\u3059\uFF01"],[21,"\u30CA\u30A4\u30B9\u26A1"]],en:[[1e4,"This helped so much!"],[1e3,"Love your work, keep it up!"],[21,"Nice \u26A1"]]};function ps(t,e,n,i){let r=Y(e),o={profiles:z().profiles,relays:[],checkNames:!1,amountColors:!0,text:r,language:e,signal:new AbortController().signal},s=$l[e].map(([p,u],m)=>({id:String(m),createdAt:Math.floor(Date.now()/1e3)-60*(3+m*50),signer:"",comment:u,msats:p*1e3,invoice:"",recipient:""})),a=t==="row"?r.zapShort:r.zap,c=d("span",{class:"zap-button"},He(),n||a),l=d("div",{});if(t==="button")l.append(c);else{let p=t==="row"?new mt(o,()=>{}):new pt({card:o,onMore(){},onOpen(){}});p.update({verified:s,hasUnverified:!1,state:"end",failure:""});let u=t==="list"?d("div",{class:"list-head"},d("strong",{},r.received),c):void 0;l.append(...u?[u,p.element]:[d("div",{class:"row"},p.element,c)])}let h=d("div",{class:"sample"});h.inert=!0;let f=()=>l.className=`look ${h.isConnected?dt(h):"dark"}`;return f(),requestAnimationFrame(f),l.append(pn(f)),Ke(l,i),h.attachShadow({mode:"open"}).append(d("style",{},lt+Rn),l),h}function ms(t){let e=document.createElementNS(us,"svg");e.setAttribute("viewBox","0 0 72 48"),e.setAttribute("aria-hidden","true");let n={list:[[8,6,56,10,"#d00000"],[8,19,56,10,"#ffb300"],[8,32,56,10,"#1565c0"]],row:[[3,18,16,12,"#d00000"],[22,18,16,12,"#ffb300"],[43,18,26,12,"#0f0f0f"]],button:[[20,17,32,14,"#0f0f0f"]]};for(let[i,r,o,s,a]of n[t]){let c=document.createElementNS(us,"rect");for(let[l,h]of Object.entries({x:i,y:r,width:o,height:s,fill:a,rx:2}))c.setAttribute(l,String(h));e.append(c)}return e}var Fl=8,Pn=30,ql="https://cdn.jsdelivr.net/npm/anyzap@1";function Bt(t){let{id:e,npub:n,relays:i,color:r,perPage:o,show:s}=t;return{target:o?"page":e,...n&&{to:n},...i.length>0&&{relays:i.join(",")},...s!=="list"&&{show:s},...r&&{color:r}}}function ys(t){return[`<any-zap
${Object.entries(Bt(t)).map(([n,i])=>`  ${n}="${gs(i)}"`).join(`
`)}>${gs(t.label??"")}</any-zap>`,`<script src="${ql}" async><\/script>`].join(`
`)}var gs=t=>t.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function Nn(t){let e=t.replace(/(?![\u200c\u200d\ufe0e\ufe0f])[\p{DI}\p{Cs}]/gu,"").replace(/[\s\p{Cc}]+/gu," ").replace(new RegExp("(\\p{M}{3})\\p{M}+","gu"),"$1").trim().slice(0,Pn).replace(new RegExp("\\p{Cs}$","u"),"").trim();return/[\p{L}\p{N}\p{P}\p{S}]/u.test(e)?e:void 0}function bs(t,{id:e,npub:n,relays:i,color:r,label:o}){let s=new URLSearchParams({target:e});n&&s.set("to",n),i.length>0&&s.set("relays",i.join(",")),r&&s.set("color",r.slice(1)),o&&s.set("label",o);let a=new URL(t);return a.hash=s.toString().replaceAll("%3A",":").replaceAll("%2F","/").replaceAll("%2C",","),a.href}function ws(t){let e=new URLSearchParams(t.replace(/^#/,"")),n=e.get("target")??"",i=e.get("to")??void 0;try{let{type:o}=Ae(n);if(i===void 0&&o==="page")return;i!==void 0&&de(i)}catch{return}let r=e.get("color")??"";return{id:n,npub:i,relays:D((e.get("relays")??"").split(","),{publicOnly:!0}).slice(0,Fl),color:/^[0-9a-f]{6}$/i.test(r)?`#${r}`:void 0,label:Nn(e.get("label")??"")}}var xs="#0f0f0f",vs=["list","row","button"],Wl=300,Vl=2e3,De=1024,Mn=class{#e;#i;#t;#n;#o;#d=d("fieldset",{hidden:!0});#a=d("div",{class:"note",hidden:!0});#r=d("p",{class:"hint"});#s=d("input",{type:"color",value:xs});#c=d("button",{type:"button",class:"link-button",hidden:!0});#l=d("span",{class:"hint"});#u=d("input",{type:"text",maxLength:Pn});#f;#g;#b;#p=d("div",{class:"stage-page"});#w;#m;#h=d("code");#y;#v=d("a",{class:"button",target:"_blank",rel:"noopener"});#k=d("p",{class:"hint",role:"status"});#E=d("div",{class:"qr"});element;#A;#x;#P=!1;#T=!1;#R=!1;#C="list";#N;#_="";#M;constructor(e,n){let i=this.#e=Ze(e);this.#i=n,this.#b=e,this.#t=new gt(i,Y(e)),this.#y=d("input",{type:"text",readOnly:!0,label:i.linkLabel}),this.#n=new _t({text:i,label:i.whatLabel,placeholder:"npub1... / https://... / wss://...",onRead:r=>{this.#A=r,this.#R=!1,this.#T=!1,this.#D(),this.#S()}}),this.#o=new _t({text:i,label:i.whoLabel,placeholder:"npub1... / name@domain",accountsOnly:!0,onRead:r=>{this.#x=r?.id,this.#P=!r&&this.#o.value.trim()!=="",this.#S()}}),this.#m=d("p",{class:"hint",hidden:!0},i.previewScope),this.#w=d("p",{class:"hint"}),this.#f=d("p",{class:"hint waiting"},i.resultWaiting),this.#g=this.#Z(),this.element=d("div",{class:"setup"},d("div",{class:"steps"},Ki("1",i.what,d("p",{class:"hint"},i.whatHint),this.#n.element,this.#d),Ki("2",i.who,this.#r,this.#o.element,this.#t.element,this.#a),this.#H()),this.#L(),d("div",{class:"results"},d("h2",{class:"said"},i.use),this.#f,this.#g)),this.#S()}restore(e){this.#u.value=e.#u.value,this.#s.value=e.#s.value,this.#N=e.#N,this.#n.set(e.#n.value),this.#o.set(e.#o.value);for(let n of["kind","scope","page"]){let i=o=>[...o.element.querySelectorAll(`input[name="${n}"]`)],r=i(this)[i(e).findIndex(({checked:o})=>o)];r&&(r.checked=!0,r.dispatchEvent(new Event("change")))}e.#t.say("")}#H(){let{look:e,shows:n,label:i,color:r,colorHint:o,standard:s}=this.#e,a=Gi("kind",vs.map(l=>[n[l],l]),"list",l=>{this.#C=l,this.#S()});a.forEach((l,h)=>l.append(ms(vs[h]))),this.#u.addEventListener("input",()=>this.#S()),this.#s.addEventListener("input",()=>{this.#N=this.#s.value,this.#S()});let c=()=>{this.#s.value=xs,this.#N=void 0,this.#S()};return this.#c.textContent=s,this.#c.addEventListener("click",()=>{this.#s.focus(),c()}),Ki("3",e,d("fieldset",{class:"kinds"},d("legend",{class:"said"},e),...a),this.#k,d("label",{class:"field"},d("span",{class:"field-label"},i),this.#u,this.#l),d("div",{class:"field"},d("label",{},d("span",{class:"field-label"},r),this.#s),this.#c,d("p",{class:"hint"},o)))}#L(){let{preview:e,lightPage:n,darkPage:i}=this.#e,r=Gi("page",[[n,!1],[i,!0]],!0,o=>{this.#p.classList.toggle("is-light",!o)});return d("div",{class:"stage"},d("div",{class:"stage-inside"},d("div",{class:"stage-head"},d("h2",{},e),d("fieldset",{class:"pages"},d("legend",{class:"said"},e),...r)),this.#p,this.#w,this.#m))}#Z(){let e=this.#e;return this.#y.addEventListener("focus",()=>this.#y.select()),this.#v.textContent=e.openLink,d("div",{hidden:!0},d("section",{},d("h3",{},e.code),d("p",{class:"hint"},e.codeHint),d("pre",{tabIndex:0},this.#h),this.#I("main-button",()=>this.#h.textContent??"")),d("section",{},d("h3",{},e.link),d("p",{class:"hint"},e.linkHint),d("div",{class:"field-row"},this.#y,this.#v),this.#I("main-button",()=>this.#y.value),this.#E,d("button",{type:"button",onclick:()=>this.#V()},e.saveQr)))}#I(e,n){let{copy:i,copied:r,copyFailed:o}=this.#e,s=d("button",{type:"button",class:e},i);return s.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(n()),s.textContent=r}catch{s.textContent=o}setTimeout(()=>s.textContent=i,Vl)}),s}#D(){let{pageScope:e,accountScope:n,thisPage:i,thisAccount:r,eachPage:o,eachPageHint:s}=this.#e,a=this.#A?.type;if(this.#d.hidden=a!=="profile"&&a!=="page",this.#d.hidden)return;let c=a==="page",l=[[c?i:r,!1],[o,!0]];this.#d.replaceChildren(d("legend",{},c?e:n),...Gi("scope",l,this.#R,h=>{this.#R=h,this.#S()}),d("p",{class:"hint"},s))}get#B(){return!this.#P&&(this.#x!==void 0||!this.#z)}get#z(){return this.#T||this.#A?.type==="page"}get#O(){let e=this.#A;if(!e||!this.#B)return;let n=this.#R&&e.type==="profile"?q(de(e.id)):void 0;return{id:e.id,npub:this.#x??n,relays:[],color:this.#N,perPage:this.#R,show:this.#C,label:Nn(this.#u.value)}}#S(){this.#o.setNeed(this.#A&&this.#z),this.#r.textContent=this.#q(),this.#F();let{zap:e,zapShort:n}=Y(this.#b);this.#k.textContent=this.#e.showHints[this.#C],this.#l.textContent=this.#e.labelHint(this.#C==="row"?n:e,Pn),this.#c.hidden=this.#N===void 0;let i=this.#O;if(this.#f.hidden=i!==void 0,this.#g.hidden=i===void 0,clearTimeout(this.#M),this.#w.textContent=i?this.#e.previewHint:this.#e.sample,!i){this.#m.hidden=!0,this.#p.replaceChildren(ps(this.#C,this.#b,Nn(this.#u.value),this.#N));return}this.#m.hidden=!i.perPage,this.#h.textContent=ys(i);let r=bs(this.#i,this.#$(i));r!==this.#y.value&&(this.#y.value=r,this.#v.href=r,this.#E.replaceChildren(yn(r))),this.#M=setTimeout(()=>this.#U(i),Wl)}#q(){let{whoStart:e,whoNeeded:n,whoRelay:i,whoOwner:r,relayNobody:o}=this.#e;if(this.#T)return o;switch(this.#A?.type){case void 0:return e;case"page":return n;case"relay":return i;default:return r}}#$(e){return{...e,npub:this.#x}}#U(e){let n=this.#p.querySelector(pe)??document.createElement(pe),i={...Bt({...this.#$(e),perPage:!1}),lang:this.#b};for(let o of n.getAttributeNames())o in i||n.removeAttribute(o);for(let[o,s]of Object.entries(i))n.getAttribute(o)!==s&&n.setAttribute(o,s);let r=e.label??"";n.textContent!==r&&(n.textContent=r),n.isConnected||this.#p.replaceChildren(n)}#F(){let e=this.#A,n=this.#B?e?.id??this.#x:void 0,i=n?`${n} ${this.#x??""}`:"";if(n||this.#t.say(""),i===this.#_||(this.#_=i,this.#a.hidden=!0,!n))return;let r=!1;this.#t.check(n,this.#x,[],{onDoubt:o=>{r=o==="contact";let{otherAdmin:s,unknownAdmin:a}=this.#e,c=o==="otherAdmin"?s:o==="unknownAdmin"?a:void 0;c&&(this.#a.replaceChildren(d("p",{},c)),this.#a.hidden=!1)},onNobody:()=>{this.#T=!0,this.#S()},onFound:o=>{r&&this.#W(q(o))}})}#W(e){let{contact:n,adopt:i}=this.#e,r=()=>this.#o.set(e);this.#a.replaceChildren(d("p",{},n),d("button",{type:"button",onclick:r},i)),this.#a.hidden=!1}#V(){let e=this.#E.querySelector("svg");if(!e)return;let n=new Image;n.onload=()=>{let r=d("canvas",{width:De,height:De}),o=r.getContext("2d");o.fillStyle="#fff",o.fillRect(0,0,De,De),o.imageSmoothingEnabled=!1,o.drawImage(n,0,0,De,De),d("a",{href:r.toDataURL("image/png"),download:"zap-qr.png"}).click()};let i=e.cloneNode(!0);i.setAttribute("width",String(De)),i.setAttribute("height",String(De)),n.src=`data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(i))}`}};function Ki(t,e,...n){return d("section",{},d("h2",{},d("span",{class:"number"},t),e),...n)}function Gi(t,e,n,i){return e.map(([r,o])=>{let s=d("input",{type:"radio",name:t,checked:o===n});return s.addEventListener("change",()=>i(o)),d("label",{class:"choice"},s,d("span",{},r))})}function Es(t,e,n){let i=Ze(t),r=ws(e),o=d("p",{class:"make-yours"},d("a",{href:n.href},i.makeYours));if(!r)return{element:d("section",{class:"share"},d("p",{role:"alert"},i.badLink),o),close(){}};let{id:s,npub:a,relays:c}=r,l=new AbortController,{type:h,label:f,link:p}=Ae(s),u=d("a",{class:"share-target",href:p,target:"_blank",rel:"noopener noreferrer"},f);(h==="event"||h==="address")&&jl(r,u,l.signal);let m=new gt(i,Y(t)),g=d("p",{class:"note",hidden:!0});m.check(s,a,c,{onDoubt:k=>{k!=="otherAdmin"&&k!=="unknownAdmin"||(g.textContent=Y(t).doubts[k],g.hidden=!1)}});let b=document.createElement(pe),x=Bt({...r,perPage:!1,show:"list"});for(let[k,v]of Object.entries(x))b.setAttribute(k,v);return b.setAttribute("lang",t),b.textContent=r.label??"",{element:d("section",{class:"share"},d("h2",{},i.zapFor),u,d("h2",{},i.recipient),m.element,g,b,o),close(){l.abort()}}}function jl({id:t,relays:e},n,i){let{eventId:r,address:o,relayHints:s}=Ee(t),a=D(s,{publicOnly:!0}).slice(0,3),c=D([...e.length>0?e:ce,...a]);new Oe(z().client,c,i).watch(r??o,h=>n.textContent=h.text)}var Xi=document.querySelector("main"),yt=Xi.dataset.page==="share",Yi=new URL(yt?"../":"./",document.location.href.replace(/[?#].*/,"")),As="https://github.com/Lokuyow/anyzap",ks=rt(void 0),Ss=new Ln(ks),In,_n;function Ts(t){let e=Ze(t);document.documentElement.lang=t,Ss.language=t;let n=t==="ja"?"en":"ja",i={target:"_blank",rel:"noopener"};In?.close(),In=void 0;let r;if(yt)In=Es(t,document.location.hash,Yi),r=In.element;else{let c=_n;_n=new Mn(t,new URL("zap/",Yi)),c&&_n.restore(c),r=_n.element}let o=d("nav",{},d(yt?"h1":"span",{class:"brand"},d("a",{href:Yi.href},"anyzap")),d("div",{class:"bar-end"},d("button",{type:"button",class:"link-button",lang:n,onclick:()=>Ts(n)},e.otherLanguage),Ss.element)),s=yt?d("header",{class:"slim"},o):d("header",{},o,d("h1",{},...e.headline.flatMap(Kl)),d("p",{},e.tagline));if(Xi.replaceChildren(s,r),yt)return;let a=document.createElement("any-zap");for(let[c,l]of Object.entries(Gl))a.setAttribute(c,l);a.setAttribute("lang",t),a.setAttribute("heading",e.ownZaps),a.textContent=e.zapUs,Xi.append(d("div",{class:"own-zaps"},d("section",{},d("h2",{},e.ownZaps),d("p",{class:"hint"},e.ownZapsHint),a)),d("footer",{},d("p",{},d("a",{href:As,...i},e.source)," \u30FB ",d("a",{href:`${As}#readme`,...i},e.readme)),d("p",{},`${e.by} `,d("a",{href:"https://lokuyow.github.io/",...i},"Lokuyow"))))}function Kl(t){return[d("span",{},...t.flatMap((e,n)=>n>0?[d("wbr"),e]:[e]))," "]}var Gl={show:"row",target:"https://lokuyow.github.io/anyzap/",to:"npub1a3pvwe2p3v7mnjz6hle63r628wl9w567aw7u23fzqs062v5vqcqqu3sgh3"};Ts(ks);yt&&window.addEventListener("hashchange",()=>document.location.reload());})();
