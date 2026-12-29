/*! anyzap | MIT License | (c) 2024 Lokuyow | https://github.com/Lokuyow/anyzap
Includes parts of nostr-components (MIT, (c) 2025 saiy2k), and the libraries named in THIRD_PARTY_LICENSES.txt */
"use strict";(()=>{function d(t,e={},...n){let i=document.createElement(t),{class:r,label:o,...s}=e;return r&&(i.className=r),o&&i.setAttribute("aria-label",o),Object.assign(i,s),i.append(...n.filter(a=>a!==void 0)),i}var Wi=new Intl.NumberFormat(void 0,{numberingSystem:"latn"}),ys=Wi.formatToParts(1e6).find(({type:t})=>t==="group")?.value??",",K=t=>Wi.format(t);function ji(t){let e=t.normalize("NFKC").replaceAll(ys,"").replace(/\s/g,"");return/^\d+$/.test(e)?Number(e):NaN}var Ki=t=>K(Math.floor(t/1e3)),bs=[["year",365*24*3600],["month",720*3600],["day",24*3600],["hour",3600],["minute",60]];function Gi(t,e){let n=Math.max(0,Date.now()/1e3-t),[i,r]=bs.find(([,s])=>n>=s)??["second",1];return new Intl.RelativeTimeFormat(e,{style:"short",numeric:"auto"}).format(i==="second"?0:-Math.floor(n/r),i)}function Ve(t){if(t)try{let e=new URL(t);return e.protocol==="https:"||e.protocol==="http:"?e.href:void 0}catch{return}}function In(t){let[e=0,n=0,i=0]=t.map(r=>r<=.04045?r/12.92:((r+.055)/1.055)**2.4);return .2126*e+.7152*n+.0722*i}var ws=.179;function We(t,e){let n=e?.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i)?.[1];if(!n)return;let i=n.length===3?[...n].map(o=>o+o).join(""):n,r=In([0,2,4].map(o=>parseInt(i.slice(o,o+2),16)/255));t.style.setProperty("--button",`#${i}`),t.style.setProperty("--on-button",r>ws?"#000":"#fff"),t.style.setProperty("--bolt","currentColor")}var pe="any-zap",Yi=["target","to","relays","show","view","heading","color","theme","amount-colors","anonymous","lang"];function Xi(t){return t.localName!==pe&&t.hasAttribute("data-anyzap-target")}function _t(t){let e=t.localName===pe,n=a=>xs(t,e?a:`data-anyzap-${a}`),i=n("target");if(!i)throw new Error("The element names nothing to zap");let r=n("view"),o=n("theme"),s=t.getAttribute(e?"anonymous":"data-anyzap-anonymous");return{target:i==="page"?Es():i,to:n("to"),relays:n("relays")?.split(","),heading:n("heading"),view:vs(r)?r:"send",amountColors:n("amount-colors")!=="false",anonymous:s!==null&&s!=="false",lang:n("lang"),color:n("color"),theme:o==="light"||o==="dark"?o:void 0}}var xs=(t,e)=>t.getAttribute(e)?.trim()||void 0,vs=t=>t==="list"||t==="send";function Es(){return[document.querySelector('link[rel="canonical"][href]')?.href,document.querySelector('meta[property="og:url"]')?.content].map(Ve).find(e=>e!==void 0)??document.location.href}function _n(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"}function je(t,e=""){if(!Number.isSafeInteger(t)||t<0){let n=e&&`"${e}" `;throw new Error(`${n}expected integer >= 0, got ${t}`)}}function U(t,e,n=""){let i=_n(t),r=t?.length,o=e!==void 0;if(!i||o&&r!==e){let s=n&&`"${n}" `,a=o?` of length ${e}`:"",c=i?`length=${r}`:`type=${typeof t}`;throw new Error(s+"expected Uint8Array"+a+", got "+c)}return t}function Bn(t,e=!0){if(t.destroyed)throw new Error("Hash instance has been destroyed");if(e&&t.finished)throw new Error("Hash#digest() has already been called")}function Qi(t,e){U(t,void 0,"digestInto() output");let n=e.outputLen;if(t.length<n)throw new Error('"digestInto() output" expected to be of length >='+n)}function yt(...t){for(let e=0;e<t.length;e++)t[e].fill(0)}function Bt(t){return new DataView(t.buffer,t.byteOffset,t.byteLength)}function de(t,e){return t<<32-e|t>>>e}var er=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",As=Array.from({length:256},(t,e)=>e.toString(16).padStart(2,"0"));function O(t){if(U(t),er)return t.toHex();let e="";for(let n=0;n<t.length;n++)e+=As[t[n]];return e}var Ee={_0:48,_9:57,A:65,F:70,a:97,f:102};function Ji(t){if(t>=Ee._0&&t<=Ee._9)return t-Ee._0;if(t>=Ee.A&&t<=Ee.F)return t-(Ee.A-10);if(t>=Ee.a&&t<=Ee.f)return t-(Ee.a-10)}function H(t){if(typeof t!="string")throw new Error("hex string expected, got "+typeof t);if(er)return Uint8Array.fromHex(t);let e=t.length,n=e/2;if(e%2)throw new Error("hex string expected, got unpadded hex of length "+e);let i=new Uint8Array(n);for(let r=0,o=0;r<n;r++,o+=2){let s=Ji(t.charCodeAt(o)),a=Ji(t.charCodeAt(o+1));if(s===void 0||a===void 0){let c=t[o]+t[o+1];throw new Error('hex string expected, got non-hex character "'+c+'" at index '+o)}i[r]=s*16+a}return i}function me(...t){let e=0;for(let i=0;i<t.length;i++){let r=t[i];U(r),e+=r.length}let n=new Uint8Array(e);for(let i=0,r=0;i<t.length;i++){let o=t[i];n.set(o,r),r+=o.length}return n}function tr(t,e={}){let n=(r,o)=>t(o).update(r).digest(),i=t(void 0);return n.outputLen=i.outputLen,n.blockLen=i.blockLen,n.create=r=>t(r),Object.assign(n,e),Object.freeze(n)}function bt(t=32){let e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");return e.getRandomValues(new Uint8Array(t))}var nr=t=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,t])});function Zn(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"}function Ss(t){if(!Zn(t))throw new Error("Uint8Array expected")}function sr(t,e){return Array.isArray(e)?e.length===0?!0:t?e.every(n=>typeof n=="string"):e.every(n=>Number.isSafeInteger(n)):!1}function ar(t){if(typeof t!="function")throw new Error("function expected");return!0}function Ke(t,e){if(typeof e!="string")throw new Error(`${t}: string expected`);return!0}function cr(t){if(!Number.isSafeInteger(t))throw new Error(`invalid integer: ${t}`)}function On(t){if(!Array.isArray(t))throw new Error("array expected")}function lr(t,e){if(!sr(!0,e))throw new Error(`${t}: array of strings expected`)}function dr(t,e){if(!sr(!1,e))throw new Error(`${t}: array of numbers expected`)}function hr(...t){let e=o=>o,n=(o,s)=>a=>o(s(a)),i=t.map(o=>o.encode).reduceRight(n,e),r=t.map(o=>o.decode).reduce(n,e);return{encode:i,decode:r}}function ur(t){let e=typeof t=="string"?t.split(""):t,n=e.length;lr("alphabet",e);let i=new Map(e.map((r,o)=>[r,o]));return{encode:r=>(On(r),r.map(o=>{if(!Number.isSafeInteger(o)||o<0||o>=n)throw new Error(`alphabet.encode: digit index outside alphabet "${o}". Allowed: ${t}`);return e[o]})),decode:r=>(On(r),r.map(o=>{Ke("alphabet.decode",o);let s=i.get(o);if(s===void 0)throw new Error(`Unknown letter: "${o}". Allowed: ${t}`);return s}))}}function fr(t=""){return Ke("join",t),{encode:e=>(lr("join.decode",e),e.join(t)),decode:e=>(Ke("join.decode",e),e.split(t))}}function ks(t){return ar(t),{encode:e=>e,decode:e=>t(e)}}var pr=(t,e)=>e===0?t:pr(e,t%e),Ht=(t,e)=>t+(e-pr(t,e)),Ot=(()=>{let t=[];for(let e=0;e<40;e++)t.push(2**e);return t})();function Hn(t,e,n,i){if(On(t),e<=0||e>32)throw new Error(`convertRadix2: wrong from=${e}`);if(n<=0||n>32)throw new Error(`convertRadix2: wrong to=${n}`);if(Ht(e,n)>32)throw new Error(`convertRadix2: carry overflow from=${e} to=${n} carryBits=${Ht(e,n)}`);let r=0,o=0,s=Ot[e],a=Ot[n]-1,c=[];for(let l of t){if(cr(l),l>=s)throw new Error(`convertRadix2: invalid data word=${l} from=${e}`);if(r=r<<e|l,o+e>32)throw new Error(`convertRadix2: carry overflow pos=${o} from=${e}`);for(o+=e;o>=n;o-=n)c.push((r>>o-n&a)>>>0);let h=Ot[o];if(h===void 0)throw new Error("invalid carry");r&=h-1}if(r=r<<n-o&a,!i&&o>=e)throw new Error("Excess padding");if(!i&&r>0)throw new Error(`Non-zero padding: ${r}`);return i&&o>0&&c.push(r>>>0),c}function mr(t,e=!1){if(cr(t),t<=0||t>32)throw new Error("radix2: bits should be in (0..32]");if(Ht(8,t)>32||Ht(t,8)>32)throw new Error("radix2: carry overflow");return{encode:n=>{if(!Zn(n))throw new Error("radix2.encode input should be Uint8Array");return Hn(Array.from(n),8,t,!e)},decode:n=>(dr("radix2.decode",n),Uint8Array.from(Hn(n,t,8,e)))}}function ir(t){return ar(t),function(...e){try{return t.apply(null,e)}catch{}}}var Dn=hr(ur("qpzry9x8gf2tvdw0s3jn54khce6mua7l"),fr("")),rr=[996825010,642813549,513874426,1027748829,705979059];function wt(t){let e=t>>25,n=(t&33554431)<<5;for(let i=0;i<rr.length;i++)(e>>i&1)===1&&(n^=rr[i]);return n}function or(t,e,n=1){let i=t.length,r=1;for(let o=0;o<i;o++){let s=t.charCodeAt(o);if(s<33||s>126)throw new Error(`Invalid prefix (${t})`);r=wt(r)^s>>5}r=wt(r);for(let o=0;o<i;o++)r=wt(r)^t.charCodeAt(o)&31;for(let o of e)r=wt(r)^o;for(let o=0;o<6;o++)r=wt(r);return r^=n,Dn.encode(Hn([r%Ot[30]],30,5,!1))}function Ts(t){let e=t==="bech32"?1:734539939,n=mr(5),i=n.decode,r=n.encode,o=ir(i);function s(u,p,f=90){Ke("bech32.encode prefix",u),Zn(p)&&(p=Array.from(p)),dr("bech32.encode",p);let m=u.length;if(m===0)throw new TypeError(`Invalid prefix length ${m}`);let g=m+7+p.length;if(f!==!1&&g>f)throw new TypeError(`Length ${g} exceeds limit ${f}`);let b=u.toLowerCase(),v=or(b,p,e);return`${b}1${Dn.encode(p)}${v}`}function a(u,p=90){Ke("bech32.decode input",u);let f=u.length;if(f<8||p!==!1&&f>p)throw new TypeError(`invalid string length: ${f} (${u}). Expected (8..${p})`);let m=u.toLowerCase();if(u!==m&&u!==u.toUpperCase())throw new Error("String must be lowercase or uppercase");let g=m.lastIndexOf("1");if(g===0||g===-1)throw new Error('Letter "1" must be present between prefix and data only');let b=m.slice(0,g),v=m.slice(g+1);if(v.length<6)throw new Error("Data must be at least 6 characters long");let S=Dn.decode(v).slice(0,-6),B=or(b,S,e);if(!v.endsWith(B))throw new Error(`Invalid checksum in ${u}: expected "${B}"`);return{prefix:b,words:S}}let c=ir(a);function l(u){let{prefix:p,words:f}=a(u,!1);return{prefix:p,words:f,bytes:i(f)}}function h(u,p){return s(u,r(p))}return{encode:s,decode:a,encodeFromBytes:h,decodeToBytes:l,decodeUnsafe:c,fromWords:i,fromWordsUnsafe:o,toWords:r}}var te=Ts("bech32");var Rs=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",Ls={encode(t){return Ss(t),t.toHex()},decode(t){return Ke("hex",t),Uint8Array.fromHex(t)}},Un=Rs?Ls:hr(mr(4),ur("0123456789abcdef"),fr(""),ks(t=>{if(typeof t!="string"||t.length%2!==0)throw new TypeError(`hex.decode: expected string, got ${typeof t} with length ${t.length}`);return t.toLowerCase()}));var Dt=new TextDecoder("utf-8"),Zt=new TextEncoder;var gr=5e3;function Cs(t){let e=new Uint8Array(4);return e[0]=t>>24&255,e[1]=t>>16&255,e[2]=t>>8&255,e[3]=t&255,e}function $n(t){let{prefix:e,words:n}=te.decode(t,gr),i=new Uint8Array(te.fromWords(n));switch(e){case"nprofile":{let r=zn(i);if(!r[0]?.[0])throw new Error("missing TLV 0 for nprofile");if(r[0][0].length!==32)throw new Error("TLV 0 should be 32 bytes");return{type:"nprofile",data:{pubkey:O(r[0][0]),relays:r[1]?r[1].map(o=>Dt.decode(o)):[]}}}case"nevent":{let r=zn(i);if(!r[0]?.[0])throw new Error("missing TLV 0 for nevent");if(r[0][0].length!==32)throw new Error("TLV 0 should be 32 bytes");if(r[2]&&r[2][0].length!==32)throw new Error("TLV 2 should be 32 bytes");if(r[3]&&r[3][0].length!==4)throw new Error("TLV 3 should be 4 bytes");return{type:"nevent",data:{id:O(r[0][0]),relays:r[1]?r[1].map(o=>Dt.decode(o)):[],author:r[2]?.[0]?O(r[2][0]):void 0,kind:r[3]?.[0]?parseInt(O(r[3][0]),16):void 0}}}case"naddr":{let r=zn(i);if(!r[0]?.[0])throw new Error("missing TLV 0 for naddr");if(!r[2]?.[0])throw new Error("missing TLV 2 for naddr");if(r[2][0].length!==32)throw new Error("TLV 2 should be 32 bytes");if(!r[3]?.[0])throw new Error("missing TLV 3 for naddr");if(r[3][0].length!==4)throw new Error("TLV 3 should be 4 bytes");return{type:"naddr",data:{identifier:Dt.decode(r[0][0]),pubkey:O(r[2][0]),kind:parseInt(O(r[3][0]),16),relays:r[1]?r[1].map(o=>Dt.decode(o)):[]}}}case"nsec":return{type:e,data:i};case"npub":case"note":return{type:e,data:O(i)};default:throw new Error(`unknown prefix ${e}`)}}function zn(t){let e={},n=t;for(;n.length>0;){if(n.length<2)throw new Error("not enough data to read TLV");let i=n[0],r=n[1],o=n.slice(2,2+r);if(n=n.slice(2+r),o.length<r)throw new Error(`not enough data to read on TLV ${i}`);e[i]=e[i]||[],e[i].push(o)}return e}function $(t){return Ps("npub",H(t))}function Ut(t,e){let n=te.toWords(e);return te.encode(t,n,gr)}function Ps(t,e){return Ut(t,e)}function yr(t){let e=Vn({0:[H(t.pubkey)],1:(t.relays||[]).map(n=>Zt.encode(n))});return Ut("nprofile",e)}function qn(t){let e;t.kind!==void 0&&(e=Cs(t.kind));let n=Vn({0:[H(t.id)],1:(t.relays||[]).map(i=>Zt.encode(i)),2:t.author?[H(t.author)]:[],3:e?[new Uint8Array(e)]:[]});return Ut("nevent",n)}function Fn(t){let e=new ArrayBuffer(4);new DataView(e).setUint32(0,t.kind,!1);let n=Vn({0:[Zt.encode(t.identifier)],1:(t.relays||[]).map(i=>Zt.encode(i)),2:[H(t.pubkey)],3:[new Uint8Array(e)]});return Ut("naddr",n)}function Vn(t){let e=[];return Object.entries(t).reverse().forEach(([n,i])=>{i.forEach(r=>{if(r.length>255)throw new Error(`TLV ${n} value is too long (${r.length} bytes, max 255)`);let o=new Uint8Array(r.length+2);o.set([parseInt(n)],0),o.set([r.length],1),o.set(r,2),e.push(o)})}),me(...e)}var Wn,jn=new Set,ne=()=>Wn;function Kn(t){let e=t?.pubkey===Wn?.pubkey;if(Wn=t,!e)for(let n of[...jn])n()}function Ge(t){return jn.add(t),()=>{jn.delete(t)}}var ie=["wss://relay.damus.io","wss://nos.lol","wss://relay.ditto.pub"],xt=["wss://directory.yabu.me","wss://purplepag.es","wss://indexer.coracle.social","wss://user.kindpag.es","wss://profiles.nostr1.com"];var Y=[21,100,200,500,1e3,2e3,5e3,1e4],Gn=100,vt=[[1e4,"zap-amount-10k"],[5e3,"zap-amount-5k"],[2e3,"zap-amount-2k"],[1e3,"zap-amount-1k"],[500,"zap-amount-500"],[200,"zap-amount-200"],[100,"zap-amount-100"]],Ns=5e3;function Ye(t,e){let n=e?vt.find(([i])=>t>=i)?.[1]:void 0;return[...n?[n]:[],...t>=Ns?["big"]:[]]}var Yn="lightning:",Xn=[["Blixt","blixtwallet:lightning:"],["BlueWallet","bluewallet:lightning:"],["Muun","muun:"],["Phoenix","phoenix:lightning:"],["ZEUS","zeusln:"]];var Jn={profiles:"anyzap:v2:profiles",providers:"anyzap:v2:providers",feeds:"anyzap:v2:feeds",refs:"anyzap:v2:refs"},br={profiles:200,providers:50,feeds:20,refs:100},Ms=/^[0-9a-f]{64}$/i;function Is(){try{return typeof localStorage<"u"?localStorage:void 0}catch{return}}var zt=class{#e;#i;#n;#t;#a;constructor(e=Is()){this.#e=e}getProfile(e){return this.#c().get(e)}setProfile(e,n){let i=this.#c();i.set(e,n),this.#o("profiles",i)}getProvider(e,n){let i=this.#l(),r=i.get(e);if(r){if(Date.now()-r.cachedAt>=n){i.delete(e),this.#o("providers",i);return}return r.provider}}setProvider(e,n){let i=this.#l();i.set(e,{provider:n,cachedAt:Date.now()}),this.#o("providers",i)}getFeed(e,n){let i=this.#r(),r=i.get(e);if(r){if(Date.now()-r.cachedAt>=n){i.delete(e),this.#o("feeds",i);return}return r}}setFeed(e,n,i=Date.now()){let r=[...n.receipts].sort((f,m)=>m.createdAt-f.createdAt),o=r.length>20,s=o?r.slice(0,20):r,a=o?!1:n.isDone,c=n.isDone?-1/0:n.until??1/0,l=o?Math.max(s[19].createdAt,c):n.until,h=l===1/0?void 0:l,u={receipts:s,isDone:a,...h!==void 0?{until:h}:{},relays:[...new Set(n.relays)],...n.recipient!==void 0?{recipient:n.recipient}:{},cachedAt:i},p=this.#r();p.set(e,u),this.#o("feeds",p)}addReceipt(e,n){let r=this.#r().get(e);if(!r)return;let o=`${n.signer} ${n.invoice}`;r.receipts.some(s=>s.id===n.id||`${s.signer} ${s.invoice}`===o)||this.setFeed(e,{receipts:[...r.receipts,n],isDone:r.isDone,until:r.until,relays:r.relays,recipient:r.recipient},r.cachedAt)}getReference(e,n){let i=this.#s(),r=i.get(e);if(r){if(Date.now()-r.cachedAt>=n){i.delete(e),this.#o("refs",i);return}return r}}setReference(e,n){let i=this.#s();i.set(e,{...n,cachedAt:Date.now()}),this.#o("refs",i)}#c(){return this.#i??=this.#d("profiles",Os)}#l(){return this.#n??=this.#d("providers",Hs)}#r(){return this.#t??=this.#d("feeds",Zs)}#s(){return this.#a??=this.#d("refs",Us)}#d(e,n){let i=new Map;if(!this.#e)return i;try{let r=this.#e.getItem(Jn[e]);if(!r)return i;let o=JSON.parse(r);if(!ge(o))return i;for(let[s,a]of Object.entries(o)){let c=n(a);c&&i.set(s,c)}}catch{return new Map}return Qn(i,br[e]),i}#o(e,n){if(Qn(n,br[e]),!this.#e)return;let i=()=>{let r={};for(let[o,s]of n)if(e==="providers"){let a=s;r[o]={...a,provider:{...a.provider,maxMsats:Number.isFinite(a.provider.maxMsats)?a.provider.maxMsats:null}}}else r[o]=s;return JSON.stringify(r)};try{this.#e.setItem(Jn[e],i())}catch{Qn(n,Math.floor(n.size/2));try{this.#e.setItem(Jn[e],i())}catch{}}}};function $t(t,e,n){let i={};for(let o of Object.keys(t).sort()){let s=t[o];s!==void 0&&(i[o]=s)}let r=[...new Set(e)].sort().join(",");return`${JSON.stringify(i)}|${r}|${n??""}`}function Qn(t,e){if(t.size<=e)return;let n=[...t.entries()].sort((r,o)=>r[1].cachedAt-o[1].cachedAt),i=n.length-e;for(let r=0;r<i;r++)t.delete(n[r][0])}function ge(t){return!!t&&typeof t=="object"&&!Array.isArray(t)}function X(t){return typeof t=="number"&&Number.isFinite(t)}function _s(t){if(typeof t!="string")return!1;try{return new URL(t).protocol==="https:"}catch{return!1}}function Bs(t){return typeof t=="string"?t:void 0}function Os(t){if(!ge(t)||!X(t.cachedAt))return;let e;if(ge(t.profile)){let{id:i,createdAt:r,value:o}=t.profile;if(typeof i=="string"&&X(r)&&ge(o)){let s={};for(let a of["name","picture","nip05","lud16","lud06"]){let c=Bs(o[a]);c!==void 0&&(s[a]=c)}e={id:i,createdAt:r,value:s}}}let n;if(ge(t.list)){let{id:i,createdAt:r,tags:o}=t.list;if(typeof i=="string"&&X(r)&&Array.isArray(o)){let s=o.filter(a=>Array.isArray(a)&&a[0]==="r"&&a.every(c=>typeof c=="string"));n={id:i,createdAt:r,tags:s}}}if(!(!e&&!n))return{...e?{profile:e}:{},...n?{list:n}:{},...typeof t.thorough=="boolean"?{thorough:t.thorough}:{},cachedAt:t.cachedAt}}function Hs(t){if(!ge(t)||!X(t.cachedAt)||!ge(t.provider))return;let{label:e,lnurl:n,callback:i,nostrPubkey:r,minMsats:o,maxMsats:s,commentAllowed:a,metadataHash:c}=t.provider;if(typeof e!="string"||typeof n!="string"||!_s(i)||typeof r!="string"||!Ms.test(r)||!X(o)||!X(a))return;let l=s===null?1/0:X(s)?s:void 0;if(!(l===void 0||l<=0))return{provider:{label:e,lnurl:n,callback:i,nostrPubkey:r.toLowerCase(),minMsats:o,maxMsats:l,commentAllowed:a,...typeof c=="string"?{metadataHash:c}:{}},cachedAt:t.cachedAt}}function Ds(t){if(!ge(t))return;let{id:e,createdAt:n,signer:i,recipient:r,sender:o,comment:s,msats:a,invoice:c,zappedEventId:l,zappedAddress:h}=t;if(!(typeof e!="string"||!X(n)||typeof i!="string"||typeof s!="string"||!X(a)||a<=0||typeof c!="string")&&!(r!==void 0&&typeof r!="string")&&!(o!==void 0&&typeof o!="string")&&!(l!==void 0&&typeof l!="string")&&!(h!==void 0&&typeof h!="string"))return{id:e,createdAt:n,signer:i,...r!==void 0?{recipient:r}:{},...o!==void 0?{sender:o}:{},comment:s,msats:a,invoice:c,...l!==void 0?{zappedEventId:l}:{},...h!==void 0?{zappedAddress:h}:{}}}function Zs(t){if(!ge(t)||!X(t.cachedAt)||typeof t.isDone!="boolean"||!Array.isArray(t.receipts)||!Array.isArray(t.relays))return;let e=t.relays.filter(i=>typeof i=="string"),n=t.receipts.map(Ds).filter(i=>i!==void 0);if(n.length===t.receipts.length&&!(t.until!==void 0&&!X(t.until))&&!(t.recipient!==void 0&&typeof t.recipient!="string"))return{receipts:n,isDone:t.isDone,...t.until!==void 0?{until:t.until}:{},relays:e,...t.recipient!==void 0?{recipient:t.recipient}:{},cachedAt:t.cachedAt}}function Us(t){if(!ge(t)||!X(t.cachedAt))return;let{text:e,url:n,id:i,createdAt:r}=t;if(!(typeof e!="string"||typeof n!="string"||typeof i!="string"||!X(r)))return{text:e,url:n,id:i,createdAt:r,cachedAt:t.cachedAt}}function wr(t,e,n){return t&e^~t&n}function xr(t,e,n){return t&e^t&n^e&n}var qt=class{blockLen;outputLen;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(e,n,i,r){this.blockLen=e,this.outputLen=n,this.padOffset=i,this.isLE=r,this.buffer=new Uint8Array(e),this.view=Bt(this.buffer)}update(e){Bn(this),U(e);let{view:n,buffer:i,blockLen:r}=this,o=e.length;for(let s=0;s<o;){let a=Math.min(r-this.pos,o-s);if(a===r){let c=Bt(e);for(;r<=o-s;s+=r)this.process(c,s);continue}i.set(e.subarray(s,s+a),this.pos),this.pos+=a,s+=a,this.pos===r&&(this.process(n,0),this.pos=0)}return this.length+=e.length,this.roundClean(),this}digestInto(e){Bn(this),Qi(e,this),this.finished=!0;let{buffer:n,view:i,blockLen:r,isLE:o}=this,{pos:s}=this;n[s++]=128,yt(this.buffer.subarray(s)),this.padOffset>r-s&&(this.process(i,0),s=0);for(let u=s;u<r;u++)n[u]=0;i.setBigUint64(r-8,BigInt(this.length*8),o),this.process(i,0);let a=Bt(e),c=this.outputLen;if(c%4)throw new Error("_sha2: outputLen must be aligned to 32bit");let l=c/4,h=this.get();if(l>h.length)throw new Error("_sha2: outputLen bigger than state");for(let u=0;u<l;u++)a.setUint32(4*u,h[u],o)}digest(){let{buffer:e,outputLen:n}=this;this.digestInto(e);let i=e.slice(0,n);return this.destroy(),i}_cloneInto(e){e||=new this.constructor,e.set(...this.get());let{blockLen:n,buffer:i,length:r,finished:o,destroyed:s,pos:a}=this;return e.destroyed=s,e.finished=o,e.length=r,e.pos=a,r%n&&e.buffer.set(i),e}clone(){return this._cloneInto()}},Ae=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]);var zs=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),Pe=new Uint32Array(64),ei=class extends qt{constructor(e){super(64,e,8,!1)}get(){let{A:e,B:n,C:i,D:r,E:o,F:s,G:a,H:c}=this;return[e,n,i,r,o,s,a,c]}set(e,n,i,r,o,s,a,c){this.A=e|0,this.B=n|0,this.C=i|0,this.D=r|0,this.E=o|0,this.F=s|0,this.G=a|0,this.H=c|0}process(e,n){for(let u=0;u<16;u++,n+=4)Pe[u]=e.getUint32(n,!1);for(let u=16;u<64;u++){let p=Pe[u-15],f=Pe[u-2],m=de(p,7)^de(p,18)^p>>>3,g=de(f,17)^de(f,19)^f>>>10;Pe[u]=g+Pe[u-7]+m+Pe[u-16]|0}let{A:i,B:r,C:o,D:s,E:a,F:c,G:l,H:h}=this;for(let u=0;u<64;u++){let p=de(a,6)^de(a,11)^de(a,25),f=h+p+wr(a,c,l)+zs[u]+Pe[u]|0,g=(de(i,2)^de(i,13)^de(i,22))+xr(i,r,o)|0;h=l,l=c,c=a,a=s+f|0,s=o,o=r,r=i,i=f+g|0}i=i+this.A|0,r=r+this.B|0,o=o+this.C|0,s=s+this.D|0,a=a+this.E|0,c=c+this.F|0,l=l+this.G|0,h=h+this.H|0,this.set(i,r,o,s,a,c,l,h)}roundClean(){yt(Pe)}destroy(){this.set(0,0,0,0,0,0,0,0),yt(this.buffer)}},ti=class extends ei{A=Ae[0]|0;B=Ae[1]|0;C=Ae[2]|0;D=Ae[3]|0;E=Ae[4]|0;F=Ae[5]|0;G=Ae[6]|0;H=Ae[7]|0;constructor(){super(32)}};var De=tr(()=>new ti,nr(1));var ii=BigInt(0),ni=BigInt(1);function ri(t,e=""){if(typeof t!="boolean"){let n=e&&`"${e}" `;throw new Error(n+"expected boolean, got type="+typeof t)}return t}function $s(t){if(typeof t=="bigint"){if(!Fs(t))throw new Error("positive bigint expected, got "+t)}else je(t);return t}function vr(t){if(typeof t!="string")throw new Error("hex string expected, got "+typeof t);return t===""?ii:BigInt("0x"+t)}function Xe(t){return vr(O(t))}function oi(t){return vr(O(qs(U(t)).reverse()))}function Ft(t,e){je(e),t=$s(t);let n=H(t.toString(16).padStart(e*2,"0"));if(n.length!==e)throw new Error("number too large");return n}function si(t,e){return Ft(t,e).reverse()}function qs(t){return Uint8Array.from(t)}function Er(t){return Uint8Array.from(t,(e,n)=>{let i=e.charCodeAt(0);if(e.length!==1||i>127)throw new Error(`string contains non-ASCII character "${t[n]}" with code ${i} at position ${n}`);return i})}var Fs=t=>typeof t=="bigint"&&ii<=t;function ai(t){let e;for(e=0;t>ii;t>>=ni,e+=1);return e}var Vt=t=>(ni<<BigInt(t))-ni;function Wt(t,e={},n={}){if(!t||typeof t!="object")throw new Error("expected valid options object");function i(o,s,a){let c=t[o];if(a&&c===void 0)return;let l=typeof c;if(l!==s||c===null)throw new Error(`param "${o}" is invalid: expected ${s}, got ${l}`)}let r=(o,s)=>Object.entries(o).forEach(([a,c])=>i(a,c,s));r(e,!1),r(n,!0)}function ci(t){let e=new WeakMap;return(n,...i)=>{let r=e.get(n);if(r!==void 0)return r;let o=t(n,...i);return e.set(n,o),o}}var j=BigInt(0),q=BigInt(1),Ze=BigInt(2),kr=BigInt(3),Tr=BigInt(4),Rr=BigInt(5),Vs=BigInt(7),Lr=BigInt(8),Ws=BigInt(9),Cr=BigInt(16);function he(t,e){let n=t%e;return n>=j?n:e+n}function J(t,e,n){let i=t;for(;e-- >j;)i*=i,i%=n;return i}function Ar(t,e){if(t===j)throw new Error("invert: expected non-zero number");if(e<=j)throw new Error("invert: expected positive modulus, got "+e);let n=he(t,e),i=e,r=j,o=q,s=q,a=j;for(;n!==j;){let l=i/n,h=i%n,u=r-s*l,p=o-a*l;i=n,n=h,r=s,o=a,s=u,a=p}if(i!==q)throw new Error("invert: does not exist");return he(r,e)}function di(t,e,n){if(!t.eql(t.sqr(e),n))throw new Error("Cannot find square root")}function Pr(t,e){let n=(t.ORDER+q)/Tr,i=t.pow(e,n);return di(t,i,e),i}function js(t,e){let n=(t.ORDER-Rr)/Lr,i=t.mul(e,Ze),r=t.pow(i,n),o=t.mul(e,r),s=t.mul(t.mul(o,Ze),r),a=t.mul(o,t.sub(s,t.ONE));return di(t,a,e),a}function Ks(t){let e=Je(t),n=Nr(t),i=n(e,e.neg(e.ONE)),r=n(e,i),o=n(e,e.neg(i)),s=(t+Vs)/Cr;return(a,c)=>{let l=a.pow(c,s),h=a.mul(l,i),u=a.mul(l,r),p=a.mul(l,o),f=a.eql(a.sqr(h),c),m=a.eql(a.sqr(u),c);l=a.cmov(l,h,f),h=a.cmov(p,u,m);let g=a.eql(a.sqr(h),c),b=a.cmov(l,h,g);return di(a,b,c),b}}function Nr(t){if(t<kr)throw new Error("sqrt is not defined for small field");let e=t-q,n=0;for(;e%Ze===j;)e/=Ze,n++;let i=Ze,r=Je(t);for(;Sr(r,i)===1;)if(i++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(n===1)return Pr;let o=r.pow(i,e),s=(e+q)/Ze;return function(c,l){if(c.is0(l))return l;if(Sr(c,l)!==1)throw new Error("Cannot find square root");let h=n,u=c.mul(c.ONE,o),p=c.pow(l,e),f=c.pow(l,s);for(;!c.eql(p,c.ONE);){if(c.is0(p))return c.ZERO;let m=1,g=c.sqr(p);for(;!c.eql(g,c.ONE);)if(m++,g=c.sqr(g),m===h)throw new Error("Cannot find square root");let b=q<<BigInt(h-m-1),v=c.pow(u,b);h=m,u=c.sqr(v),p=c.mul(p,u),f=c.mul(f,v)}return f}}function Gs(t){return t%Tr===kr?Pr:t%Lr===Rr?js:t%Cr===Ws?Ks(t):Nr(t)}var Ys=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function Mr(t){let e={ORDER:"bigint",BYTES:"number",BITS:"number"},n=Ys.reduce((i,r)=>(i[r]="function",i),e);return Wt(t,n),t}function Xs(t,e,n){if(n<j)throw new Error("invalid exponent, negatives unsupported");if(n===j)return t.ONE;if(n===q)return e;let i=t.ONE,r=e;for(;n>j;)n&q&&(i=t.mul(i,r)),r=t.sqr(r),n>>=q;return i}function hi(t,e,n=!1){let i=new Array(e.length).fill(n?t.ZERO:void 0),r=e.reduce((s,a,c)=>t.is0(a)?s:(i[c]=s,t.mul(s,a)),t.ONE),o=t.inv(r);return e.reduceRight((s,a,c)=>t.is0(a)?s:(i[c]=t.mul(s,i[c]),t.mul(s,a)),o),i}function Sr(t,e){let n=(t.ORDER-q)/Ze,i=t.pow(e,n),r=t.eql(i,t.ONE),o=t.eql(i,t.ZERO),s=t.eql(i,t.neg(t.ONE));if(!r&&!o&&!s)throw new Error("invalid Legendre symbol result");return r?1:o?0:-1}function Js(t,e){e!==void 0&&je(e);let n=e!==void 0?e:t.toString(2).length,i=Math.ceil(n/8);return{nBitLength:n,nByteLength:i}}var li=class{ORDER;BITS;BYTES;isLE;ZERO=j;ONE=q;_lengths;_sqrt;_mod;constructor(e,n={}){if(e<=j)throw new Error("invalid field: expected ORDER > 0, got "+e);let i;this.isLE=!1,n!=null&&typeof n=="object"&&(typeof n.BITS=="number"&&(i=n.BITS),typeof n.sqrt=="function"&&(this.sqrt=n.sqrt),typeof n.isLE=="boolean"&&(this.isLE=n.isLE),n.allowedLengths&&(this._lengths=n.allowedLengths?.slice()),typeof n.modFromBytes=="boolean"&&(this._mod=n.modFromBytes));let{nBitLength:r,nByteLength:o}=Js(e,i);if(o>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=e,this.BITS=r,this.BYTES=o,this._sqrt=void 0,Object.preventExtensions(this)}create(e){return he(e,this.ORDER)}isValid(e){if(typeof e!="bigint")throw new Error("invalid field element: expected bigint, got "+typeof e);return j<=e&&e<this.ORDER}is0(e){return e===j}isValidNot0(e){return!this.is0(e)&&this.isValid(e)}isOdd(e){return(e&q)===q}neg(e){return he(-e,this.ORDER)}eql(e,n){return e===n}sqr(e){return he(e*e,this.ORDER)}add(e,n){return he(e+n,this.ORDER)}sub(e,n){return he(e-n,this.ORDER)}mul(e,n){return he(e*n,this.ORDER)}pow(e,n){return Xs(this,e,n)}div(e,n){return he(e*Ar(n,this.ORDER),this.ORDER)}sqrN(e){return e*e}addN(e,n){return e+n}subN(e,n){return e-n}mulN(e,n){return e*n}inv(e){return Ar(e,this.ORDER)}sqrt(e){return this._sqrt||(this._sqrt=Gs(this.ORDER)),this._sqrt(this,e)}toBytes(e){return this.isLE?si(e,this.BYTES):Ft(e,this.BYTES)}fromBytes(e,n=!1){U(e);let{_lengths:i,BYTES:r,isLE:o,ORDER:s,_mod:a}=this;if(i){if(!i.includes(e.length)||e.length>r)throw new Error("Field.fromBytes: expected "+i+" bytes, got "+e.length);let l=new Uint8Array(r);l.set(e,o?0:l.length-e.length),e=l}if(e.length!==r)throw new Error("Field.fromBytes: expected "+r+" bytes, got "+e.length);let c=o?oi(e):Xe(e);if(a&&(c=he(c,s)),!n&&!this.isValid(c))throw new Error("invalid field element: outside of range 0..ORDER");return c}invertBatch(e){return hi(this,e)}cmov(e,n,i){return i?n:e}};function Je(t,e={}){return new li(t,e)}function Ir(t){if(typeof t!="bigint")throw new Error("field order must be bigint");let e=t.toString(2).length;return Math.ceil(e/8)}function Qs(t){let e=Ir(t);return e+Math.ceil(e/2)}function _r(t,e,n=!1){U(t);let i=t.length,r=Ir(e),o=Qs(e);if(i<16||i<o||i>1024)throw new Error("expected "+o+"-1024 bytes of input, got "+i);let s=n?oi(t):Xe(t),a=he(s,e-q)+q;return n?si(a,r):Ft(a,r)}var Qe=BigInt(0),Ue=BigInt(1);function Et(t,e){let n=e.negate();return t?n:e}function mi(t,e){let n=hi(t.Fp,e.map(i=>i.Z));return e.map((i,r)=>t.fromAffine(i.toAffine(n[r])))}function Dr(t,e){if(!Number.isSafeInteger(t)||t<=0||t>e)throw new Error("invalid window size, expected [1.."+e+"], got W="+t)}function ui(t,e){Dr(t,e);let n=Math.ceil(e/t)+1,i=2**(t-1),r=2**t,o=Vt(t),s=BigInt(t);return{windows:n,windowSize:i,mask:o,maxNumber:r,shiftBy:s}}function Br(t,e,n){let{windowSize:i,mask:r,maxNumber:o,shiftBy:s}=n,a=Number(t&r),c=t>>s;a>i&&(a-=o,c+=Ue);let l=e*i,h=l+Math.abs(a)-1,u=a===0,p=a<0,f=e%2!==0;return{nextN:c,offset:h,isZero:u,isNeg:p,isNegF:f,offsetF:l}}var fi=new WeakMap,Zr=new WeakMap;function pi(t){return Zr.get(t)||1}function Or(t){if(t!==Qe)throw new Error("invalid wNAF")}var jt=class{BASE;ZERO;Fn;bits;constructor(e,n){this.BASE=e.BASE,this.ZERO=e.ZERO,this.Fn=e.Fn,this.bits=n}_unsafeLadder(e,n,i=this.ZERO){let r=e;for(;n>Qe;)n&Ue&&(i=i.add(r)),r=r.double(),n>>=Ue;return i}precomputeWindow(e,n){let{windows:i,windowSize:r}=ui(n,this.bits),o=[],s=e,a=s;for(let c=0;c<i;c++){a=s,o.push(a);for(let l=1;l<r;l++)a=a.add(s),o.push(a);s=a.double()}return o}wNAF(e,n,i){if(!this.Fn.isValid(i))throw new Error("invalid scalar");let r=this.ZERO,o=this.BASE,s=ui(e,this.bits);for(let a=0;a<s.windows;a++){let{nextN:c,offset:l,isZero:h,isNeg:u,isNegF:p,offsetF:f}=Br(i,a,s);i=c,h?o=o.add(Et(p,n[f])):r=r.add(Et(u,n[l]))}return Or(i),{p:r,f:o}}wNAFUnsafe(e,n,i,r=this.ZERO){let o=ui(e,this.bits);for(let s=0;s<o.windows&&i!==Qe;s++){let{nextN:a,offset:c,isZero:l,isNeg:h}=Br(i,s,o);if(i=a,!l){let u=n[c];r=r.add(h?u.negate():u)}}return Or(i),r}getPrecomputes(e,n,i){let r=fi.get(n);return r||(r=this.precomputeWindow(n,e),e!==1&&(typeof i=="function"&&(r=i(r)),fi.set(n,r))),r}cached(e,n,i){let r=pi(e);return this.wNAF(r,this.getPrecomputes(r,e,i),n)}unsafe(e,n,i,r){let o=pi(e);return o===1?this._unsafeLadder(e,n,r):this.wNAFUnsafe(o,this.getPrecomputes(o,e,i),n,r)}createCache(e,n){Dr(n,this.bits),Zr.set(e,n),fi.delete(e)}hasCache(e){return pi(e)!==1}};function Ur(t,e,n,i){let r=e,o=t.ZERO,s=t.ZERO;for(;n>Qe||i>Qe;)n&Ue&&(o=o.add(r)),i&Ue&&(s=s.add(r)),r=r.double(),n>>=Ue,i>>=Ue;return{p1:o,p2:s}}function Hr(t,e,n){if(e){if(e.ORDER!==t)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return Mr(e),e}else return Je(t,{isLE:n})}function zr(t,e,n={},i){if(i===void 0&&(i=t==="edwards"),!e||typeof e!="object")throw new Error(`expected valid ${t} CURVE object`);for(let c of["p","n","h"]){let l=e[c];if(!(typeof l=="bigint"&&l>Qe))throw new Error(`CURVE.${c} must be positive bigint`)}let r=Hr(e.p,n.Fp,i),o=Hr(e.n,n.Fn,i),a=["Gx","Gy","a",t==="weierstrass"?"b":"d"];for(let c of a)if(!r.isValid(e[c]))throw new Error(`CURVE.${c} must be valid field element of CURVE.Fp`);return e=Object.freeze(Object.assign({},e)),{CURVE:e,Fp:r,Fn:o}}function gi(t,e){return function(i){let r=t(i);return{secretKey:r,publicKey:e(r)}}}var $r=(t,e)=>(t+(t>=0?e:-e)/ta)/e;function ea(t,e,n){let[[i,r],[o,s]]=e,a=$r(s*t,n),c=$r(-r*t,n),l=t-a*i-c*o,h=-a*r-c*s,u=l<At,p=h<At;u&&(l=-l),p&&(h=-h);let f=Vt(Math.ceil(ai(n)/2))+Gt;if(l<At||l>=f||h<At||h>=f)throw new Error("splitScalar (endomorphism): failed, k="+t);return{k1neg:u,k1:l,k2neg:p,k2:h}}var At=BigInt(0),Gt=BigInt(1),ta=BigInt(2),Kt=BigInt(3),na=BigInt(4);function qr(t,e={}){let n=zr("weierstrass",t,e),{Fp:i,Fn:r}=n,o=n.CURVE,{h:s,n:a}=o;Wt(e,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object"});let{endo:c}=e;if(c&&(!i.is0(o.a)||typeof c.beta!="bigint"||!Array.isArray(c.basises)))throw new Error('invalid endo: expected "beta": bigint and "basises": array');let l=ra(i,r);function h(){if(!i.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function u(M,y,w){let{x:A,y:k}=y.toAffine(),I=i.toBytes(A);if(ri(w,"isCompressed"),w){h();let C=!i.isOdd(k);return me(ia(C),I)}else return me(Uint8Array.of(4),I,i.toBytes(k))}function p(M){U(M,void 0,"Point");let{publicKey:y,publicKeyUncompressed:w}=l,A=M.length,k=M[0],I=M.subarray(1);if(A===y&&(k===2||k===3)){let C=i.fromBytes(I);if(!i.isValid(C))throw new Error("bad point: is not on curve, wrong x");let T=g(C),x;try{x=i.sqrt(T)}catch(ee){let z=ee instanceof Error?": "+ee.message:"";throw new Error("bad point: is not on curve, sqrt error"+z)}h();let R=i.isOdd(x);return(k&1)===1!==R&&(x=i.neg(x)),{x:C,y:x}}else if(A===w&&k===4){let C=i.BYTES,T=i.fromBytes(I.subarray(0,C)),x=i.fromBytes(I.subarray(C,C*2));if(!b(T,x))throw new Error("bad point: is not on curve");return{x:T,y:x}}else throw new Error(`bad point: got length ${A}, expected compressed=${y} or uncompressed=${w}`)}let f=e.toBytes||u,m=e.fromBytes||p;function g(M){let y=i.sqr(M),w=i.mul(y,M);return i.add(i.add(w,i.mul(M,o.a)),o.b)}function b(M,y){let w=i.sqr(y),A=g(M);return i.eql(w,A)}if(!b(o.Gx,o.Gy))throw new Error("bad curve params: generator point");let v=i.mul(i.pow(o.a,Kt),na),S=i.mul(i.sqr(o.b),BigInt(27));if(i.is0(i.add(v,S)))throw new Error("bad curve params: a or b");function B(M,y,w=!1){if(!i.isValid(y)||w&&i.is0(y))throw new Error(`bad point coordinate ${M}`);return y}function ae(M){if(!(M instanceof P))throw new Error("Weierstrass Point expected")}function ue(M){if(!c||!c.basises)throw new Error("no endo");return ea(M,c.basises,r.ORDER)}let ve=ci((M,y)=>{let{X:w,Y:A,Z:k}=M;if(i.eql(k,i.ONE))return{x:w,y:A};let I=M.is0();y==null&&(y=I?i.ONE:i.inv(k));let C=i.mul(w,y),T=i.mul(A,y),x=i.mul(k,y);if(I)return{x:i.ZERO,y:i.ZERO};if(!i.eql(x,i.ONE))throw new Error("invZ was invalid");return{x:C,y:T}}),E=ci(M=>{if(M.is0()){if(e.allowInfinityPoint&&!i.is0(M.Y))return;throw new Error("bad point: ZERO")}let{x:y,y:w}=M.toAffine();if(!i.isValid(y)||!i.isValid(w))throw new Error("bad point: x or y not field elements");if(!b(y,w))throw new Error("bad point: equation left != right");if(!M.isTorsionFree())throw new Error("bad point: not in prime-order subgroup");return!0});function V(M,y,w,A,k){return w=new P(i.mul(w.X,M),w.Y,w.Z),y=Et(A,y),w=Et(k,w),y.add(w)}class P{static BASE=new P(o.Gx,o.Gy,i.ONE);static ZERO=new P(i.ZERO,i.ONE,i.ZERO);static Fp=i;static Fn=r;X;Y;Z;constructor(y,w,A){this.X=B("x",y),this.Y=B("y",w,!0),this.Z=B("z",A),Object.freeze(this)}static CURVE(){return o}static fromAffine(y){let{x:w,y:A}=y||{};if(!y||!i.isValid(w)||!i.isValid(A))throw new Error("invalid affine point");if(y instanceof P)throw new Error("projective point not allowed");return i.is0(w)&&i.is0(A)?P.ZERO:new P(w,A,i.ONE)}static fromBytes(y){let w=P.fromAffine(m(U(y,void 0,"point")));return w.assertValidity(),w}static fromHex(y){return P.fromBytes(H(y))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(y=8,w=!0){return gt.createCache(this,y),w||this.multiply(Kt),this}assertValidity(){E(this)}hasEvenY(){let{y}=this.toAffine();if(!i.isOdd)throw new Error("Field doesn't support isOdd");return!i.isOdd(y)}equals(y){ae(y);let{X:w,Y:A,Z:k}=this,{X:I,Y:C,Z:T}=y,x=i.eql(i.mul(w,T),i.mul(I,k)),R=i.eql(i.mul(A,T),i.mul(C,k));return x&&R}negate(){return new P(this.X,i.neg(this.Y),this.Z)}double(){let{a:y,b:w}=o,A=i.mul(w,Kt),{X:k,Y:I,Z:C}=this,T=i.ZERO,x=i.ZERO,R=i.ZERO,N=i.mul(k,k),ee=i.mul(I,I),z=i.mul(C,C),_=i.mul(k,I);return _=i.add(_,_),R=i.mul(k,C),R=i.add(R,R),T=i.mul(y,R),x=i.mul(A,z),x=i.add(T,x),T=i.sub(ee,x),x=i.add(ee,x),x=i.mul(T,x),T=i.mul(_,T),R=i.mul(A,R),z=i.mul(y,z),_=i.sub(N,z),_=i.mul(y,_),_=i.add(_,R),R=i.add(N,N),N=i.add(R,N),N=i.add(N,z),N=i.mul(N,_),x=i.add(x,N),z=i.mul(I,C),z=i.add(z,z),N=i.mul(z,_),T=i.sub(T,N),R=i.mul(z,ee),R=i.add(R,R),R=i.add(R,R),new P(T,x,R)}add(y){ae(y);let{X:w,Y:A,Z:k}=this,{X:I,Y:C,Z:T}=y,x=i.ZERO,R=i.ZERO,N=i.ZERO,ee=o.a,z=i.mul(o.b,Kt),_=i.mul(w,I),ce=i.mul(A,C),le=i.mul(k,T),Fe=i.add(w,A),W=i.add(I,C);Fe=i.mul(Fe,W),W=i.add(_,ce),Fe=i.sub(Fe,W),W=i.add(w,k);let fe=i.add(I,T);return W=i.mul(W,fe),fe=i.add(_,le),W=i.sub(W,fe),fe=i.add(A,k),x=i.add(C,T),fe=i.mul(fe,x),x=i.add(ce,le),fe=i.sub(fe,x),N=i.mul(ee,W),x=i.mul(z,le),N=i.add(x,N),x=i.sub(ce,N),N=i.add(ce,N),R=i.mul(x,N),ce=i.add(_,_),ce=i.add(ce,_),le=i.mul(ee,le),W=i.mul(z,W),ce=i.add(ce,le),le=i.sub(_,le),le=i.mul(ee,le),W=i.add(W,le),_=i.mul(ce,W),R=i.add(R,_),_=i.mul(fe,W),x=i.mul(Fe,x),x=i.sub(x,_),_=i.mul(Fe,ce),N=i.mul(fe,N),N=i.add(N,_),new P(x,R,N)}subtract(y){return this.add(y.negate())}is0(){return this.equals(P.ZERO)}multiply(y){let{endo:w}=e;if(!r.isValidNot0(y))throw new Error("invalid scalar: out of range");let A,k,I=C=>gt.cached(this,C,T=>mi(P,T));if(w){let{k1neg:C,k1:T,k2neg:x,k2:R}=ue(y),{p:N,f:ee}=I(T),{p:z,f:_}=I(R);k=ee.add(_),A=V(w.beta,N,z,C,x)}else{let{p:C,f:T}=I(y);A=C,k=T}return mi(P,[A,k])[0]}multiplyUnsafe(y){let{endo:w}=e,A=this;if(!r.isValid(y))throw new Error("invalid scalar: out of range");if(y===At||A.is0())return P.ZERO;if(y===Gt)return A;if(gt.hasCache(this))return this.multiply(y);if(w){let{k1neg:k,k1:I,k2neg:C,k2:T}=ue(y),{p1:x,p2:R}=Ur(P,A,I,T);return V(w.beta,x,R,k,C)}else return gt.unsafe(A,y)}toAffine(y){return ve(this,y)}isTorsionFree(){let{isTorsionFree:y}=e;return s===Gt?!0:y?y(P,this):gt.unsafe(this,a).is0()}clearCofactor(){let{clearCofactor:y}=e;return s===Gt?this:y?y(P,this):this.multiplyUnsafe(s)}isSmallOrder(){return this.multiplyUnsafe(s).is0()}toBytes(y=!0){return ri(y,"isCompressed"),this.assertValidity(),f(P,this,y)}toHex(y=!0){return O(this.toBytes(y))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}}let He=r.BITS,gt=new jt(P,e.endo?Math.ceil(He/2):He);return P.BASE.precompute(8),P}function ia(t){return Uint8Array.of(t?2:3)}function ra(t,e){return{secretKey:e.BYTES,publicKey:1+t.BYTES,publicKeyUncompressed:1+2*t.BYTES,publicKeyHasPrefix:!0,signature:2*e.BYTES}}var Jt={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},oa={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]},sa=BigInt(0),yi=BigInt(2);function aa(t){let e=Jt.p,n=BigInt(3),i=BigInt(6),r=BigInt(11),o=BigInt(22),s=BigInt(23),a=BigInt(44),c=BigInt(88),l=t*t*t%e,h=l*l*t%e,u=J(h,n,e)*h%e,p=J(u,n,e)*h%e,f=J(p,yi,e)*l%e,m=J(f,r,e)*f%e,g=J(m,o,e)*m%e,b=J(g,a,e)*g%e,v=J(b,c,e)*b%e,S=J(v,a,e)*g%e,B=J(S,n,e)*h%e,ae=J(B,s,e)*m%e,ue=J(ae,i,e)*l%e,ve=J(ue,yi,e);if(!Yt.eql(Yt.sqr(ve),t))throw new Error("Cannot find square root");return ve}var Yt=Je(Jt.p,{sqrt:aa}),et=qr(Jt,{Fp:Yt,endo:oa});var Fr={};function Xt(t,...e){let n=Fr[t];if(n===void 0){let i=De(Er(t));n=me(i,i),Fr[t]=n}return De(me(n,...e))}var wi=t=>t.toBytes(!0).slice(1),xi=t=>t%yi===sa;function bi(t){let{Fn:e,BASE:n}=et,i=e.fromBytes(t),r=n.multiply(i);return{scalar:xi(r.y)?i:e.neg(i),bytes:wi(r)}}function Wr(t){let e=Yt;if(!e.isValidNot0(t))throw new Error("invalid x: Fail if x \u2265 p");let n=e.create(t*t),i=e.create(n*t+BigInt(7)),r=e.sqrt(i);xi(r)||(r=e.neg(r));let o=et.fromAffine({x:t,y:r});return o.assertValidity(),o}var St=Xe;function jr(...t){return et.Fn.create(St(Xt("BIP0340/challenge",...t)))}function Vr(t){return bi(t).bytes}function ca(t,e,n=bt(32)){let{Fn:i}=et,r=U(t,void 0,"message"),{bytes:o,scalar:s}=bi(e),a=U(n,32,"auxRand"),c=i.toBytes(s^St(Xt("BIP0340/aux",a))),l=Xt("BIP0340/nonce",c,o,r),{bytes:h,scalar:u}=bi(l),p=jr(h,o,r),f=new Uint8Array(64);if(f.set(h,0),f.set(i.toBytes(i.create(u+p*s)),32),!Kr(f,r,o))throw new Error("sign: Invalid signature produced");return f}function Kr(t,e,n){let{Fp:i,Fn:r,BASE:o}=et,s=U(t,64,"signature"),a=U(e,void 0,"message"),c=U(n,32,"publicKey");try{let l=Wr(St(c)),h=St(s.subarray(0,32));if(!i.isValidNot0(h))return!1;let u=St(s.subarray(32,64));if(!r.isValidNot0(u))return!1;let p=jr(r.toBytes(h),wi(l),a),f=o.multiplyUnsafe(u).add(l.multiplyUnsafe(r.neg(p))),{x:m,y:g}=f.toAffine();return!(f.is0()||!xi(g)||m!==h)}catch{return!1}}var re=(()=>{let n=(i=bt(48))=>_r(i,Jt.n);return{keygen:gi(n,Vr),getPublicKey:Vr,sign:ca,verify:Kr,Point:et,utils:{randomSecretKey:n,taggedHash:Xt,lift_x:Wr,pointToBytes:wi},lengths:{secretKey:32,publicKey:32,publicKeyHasPrefix:!1,signature:64,seed:48}}})();var Nd=new TextDecoder("utf-8"),la=new TextEncoder;function da(t){if(t.length!==64)return!1;for(let e=0;e<64;e++){let n=t.charCodeAt(e);if(isNaN(n)||n<48||n>102||n>57&&n<97)return!1}return!0}var tt=Symbol("verified"),ha=t=>t instanceof Object;function ua(t){if(!ha(t)||typeof t.kind!="number"||typeof t.content!="string"||typeof t.created_at!="number"||typeof t.pubkey!="string"||!da(t.pubkey)||!Array.isArray(t.tags))return!1;for(let e=0;e<t.tags.length;e++){let n=t.tags[e];if(!Array.isArray(n))return!1;for(let i=0;i<n.length;i++)if(typeof n[i]!="string")return!1}return!0}var fa=class{generateSecretKey(){return re.utils.randomSecretKey()}getPublicKey(t){return O(re.getPublicKey(t))}finalizeEvent(t,e){let n=t;return n.pubkey=O(re.getPublicKey(e)),n.id=vi(n),n.sig=O(re.sign(H(vi(n)),e)),n[tt]=!0,n}verifyEvent(t){if(typeof t[tt]=="boolean")return t[tt];try{let e=vi(t);if(e!==t.id)return t[tt]=!1,!1;let n=re.verify(H(t.sig),H(e),H(t.pubkey));return t[tt]=n,n}catch{return t[tt]=!1,!1}}};function pa(t){if(!ua(t))throw new Error("can't serialize event with wrong or missing properties");return JSON.stringify([0,t.pubkey,t.created_at,t.kind,t.tags,t.content])}function vi(t){let e=De(la.encode(pa(t)));return O(e)}var Qt=new fa,Gr=Qt.generateSecretKey,Id=Qt.getPublicKey,Yr=Qt.finalizeEvent,ze=Qt.verifyEvent;var ma={titleTo:t=>`To ${t}`,close:"Close",back:"Back",zap:"Send a Zap",zapShort:"Zap",zapAmount:t=>`Send ${t} sats`,received:"Received Zaps",openList:"Open the list of Zaps",loading:"Loading...",empty:["No Zaps yet!","Send the first Zap!"],more:"Show more",showing:t=>`Showing ${t} Zaps`,noneVerified:"No Zaps could be verified yet.",openUnverified:"See the unverified Zaps",unreachable:"Couldn't reach the relays.",retry:"Try again",anonymousSender:"anonymous",nameless:"nameless",unverified:"unverified",unverifiedHint:"This can't be shown to come from the recipient's current wallet. It may be from a wallet they used before, for somebody else, or fake.",openPost:"Open the zapped post",sendTo:"To",you:"You",preview:"This is how it will look",extensionAccount:"Extension account",showName:"Show my name",logIn:"Log in to show my name",change:"Change",changeAccount:"Change the account",amount:"Amount in sats",pickAmount:"Pick an amount",comment:"Comment (optional)",anonymous:"Zap anonymously",publicNamed:"Anyone will be able to see your name, the amount and your comment.",publicAnonymous:"Your name won't be shown. Anyone will be able to see the amount and your comment.",approveInApp:"Approve it in your signer app",approveInNosskey:"Approve it in Nosskey",split:t=>`This post asks to split Zaps between ${t} people. This Zap will go to the author alone.`,doubts:{contact:"The relay names this account as its contact. That may not be where its operator wants to receive money, so check who it is first.",otherAdmin:"This Zap goes to somebody other than the administrator that the relay names. Check who it is first.",unknownAdmin:"It couldn't be checked whether this account runs the relay. Check who it is first."},checkingRecipient:"Checking the recipient...",confirmContact:"Zap this account",gettingInvoice:"Getting an invoice...",wholeSats:"Enter a whole number of sats.",range:(t,e)=>`The recipient's wallet accepts ${t} to ${e} sats.`,payment:"Payment",payTo:t=>`to ${t}`,waiting:"Waiting for the payment... If you have paid already, you can close this. Don't pay again.",copy:"Copy invoice",copied:"Copied!",copyFailed:"Couldn't copy",browserWallet:"Pay with the browser wallet",browserWalletFailed:"The browser wallet didn't pay. You can pay with the QR code instead.",wallet:"Lightning wallet",defaultWallet:"Default wallet",otherWallet:"Another wallet",openWallet:"Open wallet",sent:"Payment sent. Waiting for the Zap to arrive...",arrived:"Your Zap has arrived",errors:{noPost:"Couldn't find the post to zap on the relays.",noRecipient:"This page doesn't say who receives its Zaps, so there is nobody to zap.",relayUnreachable:"Couldn't read the relay's information, so there is nobody to zap.",noRelayContact:"The relay doesn't say whose it is, so there is nobody to zap.",noProfile:"Couldn't find the recipient's profile on the relays.",noAddress:"The recipient has no Lightning address, so they can't receive Zaps.",walletUnreachable:"Couldn't reach the recipient's Lightning wallet.",zapsUnsupported:"The recipient's wallet doesn't support Zaps.",walletInvalid:"The recipient's wallet sent an invalid answer.",walletRefused:"The recipient's wallet refused the request.",wrongAmount:"The recipient's wallet sent an invoice for a different amount, so it isn't shown.",notAZap:"The recipient's wallet returned a plain payment invoice instead of a Zap, so it isn't shown.",notSigned:"The Zap wasn't signed. Try again, or send it anonymously.",badSignature:"The signature that came back is invalid."},unknownError:"Something went wrong. Please try again."},ga={titleTo:t=>`${t} \u3078\u306EZap`,close:"\u9589\u3058\u308B",back:"\u623B\u308B",zap:"Zap\u3092\u9001\u308B",zapShort:"Zap",zapAmount:t=>`${t} sats\u3092\u9001\u308B`,received:"\u5C4A\u3044\u305FZap",openList:"Zap\u306E\u4E00\u89A7\u3092\u958B\u304F",loading:"\u8AAD\u307F\u8FBC\u307F\u4E2D...",empty:["\u307E\u3060Zap\u304C\u3042\u308A\u307E\u305B\u3093","\u6700\u521D\u306EZap\u3092\u9001\u308D\u3046\uFF01"],more:"\u3082\u3063\u3068\u898B\u308B",showing:t=>`${t}\u4EF6\u306EZap\u3092\u8868\u793A\u3057\u3066\u3044\u307E\u3059`,noneVerified:"\u78BA\u8A8D\u3067\u304D\u305FZap\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093\u3002",openUnverified:"\u672A\u78BA\u8A8D\u306EZap\u3092\u898B\u308B",unreachable:"\u30EA\u30EC\u30FC\u306B\u3064\u306A\u304C\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",retry:"\u3082\u3046\u4E00\u5EA6\u8A66\u3059",anonymousSender:"\u533F\u540D",nameless:"\u540D\u524D\u306A\u3057",unverified:"\u672A\u78BA\u8A8D",unverifiedHint:"\u53D7\u53D6\u4EBA\u304C\u4ECA\u4F7F\u3063\u3066\u3044\u308B\u30A6\u30A9\u30EC\u30C3\u30C8\u304B\u3089\u51FA\u305F\u3082\u306E\u3060\u3068\u78BA\u8A8D\u3067\u304D\u307E\u305B\u3093\u3002\u4EE5\u524D\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3084\u5225\u306E\u4EBA\u306B\u5C4A\u3044\u305F\u3082\u306E\u304B\u3001\u507D\u306EZap\u306E\u53EF\u80FD\u6027\u304C\u3042\u308A\u307E\u3059\u3002",openPost:"Zap\u3055\u308C\u305F\u6295\u7A3F\u3092\u958B\u304F",sendTo:"\u9001\u308A\u5148",you:"\u3042\u306A\u305F",preview:"\u3053\u3046\u8868\u793A\u3055\u308C\u307E\u3059",extensionAccount:"\u62E1\u5F35\u6A5F\u80FD\u306E\u30A2\u30AB\u30A6\u30F3\u30C8",showName:"\u540D\u524D\u3092\u8868\u793A",logIn:"\u30ED\u30B0\u30A4\u30F3\u3057\u3066\u540D\u524D\u3092\u51FA\u3059",change:"\u5909\u66F4",changeAccount:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u5909\u66F4",amount:"\u91D1\u984D\uFF08sats\uFF09",pickAmount:"\u91D1\u984D\u3092\u9078\u3076",comment:"\u30B3\u30E1\u30F3\u30C8\uFF08\u4EFB\u610F\uFF09",anonymous:"\u533F\u540D\u3067\u9001\u308B",publicNamed:"\u3042\u306A\u305F\u306E\u540D\u524D\u3001\u91D1\u984D\u3001\u30B3\u30E1\u30F3\u30C8\u306F\u8AB0\u3067\u3082\u898B\u3089\u308C\u307E\u3059\u3002",publicAnonymous:"\u540D\u524D\u306F\u51FA\u307E\u305B\u3093\u3002\u91D1\u984D\u3068\u30B3\u30E1\u30F3\u30C8\u306F\u8AB0\u3067\u3082\u898B\u3089\u308C\u307E\u3059\u3002",approveInApp:"\u7F72\u540D\u30A2\u30D7\u30EA\u3067\u8A31\u53EF\u3057\u3066\u304F\u3060\u3055\u3044",approveInNosskey:"Nosskey\u3067\u8A31\u53EF\u3057\u3066\u304F\u3060\u3055\u3044",split:t=>`\u3053\u306E\u6295\u7A3F\u306FZap\u3092${t}\u4EBA\u3067\u5206\u3051\u308B\u8A2D\u5B9A\u3067\u3059\u304C\u3001\u3053\u306EZap\u306F\u6295\u7A3F\u8005\u3060\u3051\u306B\u5C4A\u304D\u307E\u3059\u3002`,doubts:{contact:"\u30EA\u30EC\u30FC\u304C\u9023\u7D61\u5148\u3068\u3057\u3066\u516C\u958B\u3057\u3066\u3044\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002\u904B\u55B6\u8005\u306E\u53D7\u53D6\u53E3\u3068\u306F\u9650\u3089\u306A\u3044\u306E\u3067\u3001\u5148\u306B\u8AB0\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304B\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",otherAdmin:"\u3053\u306EZap\u306F\u3001\u30EA\u30EC\u30FC\u304C\u516C\u958B\u3057\u3066\u3044\u308B\u7BA1\u7406\u8005\u3068\u306F\u5225\u306E\u4EBA\u306B\u5C4A\u304D\u307E\u3059\u3002\u5148\u306B\u8AB0\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304B\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",unknownAdmin:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u30EA\u30EC\u30FC\u306E\u7BA1\u7406\u8005\u304B\u3069\u3046\u304B\u3092\u78BA\u304B\u3081\u3089\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u5148\u306B\u8AB0\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304B\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002"},checkingRecipient:"\u53D7\u53D6\u4EBA\u3092\u78BA\u8A8D\u4E2D...",confirmContact:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u306B\u9001\u308B",gettingInvoice:"\u30A4\u30F3\u30DC\u30A4\u30B9\u3092\u53D6\u5F97\u4E2D...",wholeSats:"sats\u3092\u6574\u6570\u3067\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",range:(t,e)=>`\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304C\u53D7\u3051\u53D6\u308C\u308B\u306E\u306F${t}\u301C${e} sats\u3067\u3059\u3002`,payment:"\u652F\u6255\u3044",payTo:t=>`\u5B9B\u5148: ${t}`,waiting:"\u652F\u6255\u3044\u3092\u5F85\u3063\u3066\u3044\u307E\u3059... \u652F\u6255\u3044\u6E08\u307F\u306A\u3089\u9589\u3058\u3066\u304B\u307E\u3044\u307E\u305B\u3093\u3002\u3082\u3046\u4E00\u5EA6\u6255\u3046\u5FC5\u8981\u306F\u3042\u308A\u307E\u305B\u3093\u3002",copy:"\u30A4\u30F3\u30DC\u30A4\u30B9\u3092\u30B3\u30D4\u30FC",copied:"\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F",copyFailed:"\u30B3\u30D4\u30FC\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F",browserWallet:"\u30D6\u30E9\u30A6\u30B6\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3067\u6255\u3046",browserWalletFailed:"\u30D6\u30E9\u30A6\u30B6\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3067\u306F\u652F\u6255\u308F\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002QR\u30B3\u30FC\u30C9\u3067\u3082\u652F\u6255\u3048\u307E\u3059\u3002",wallet:"\u30E9\u30A4\u30C8\u30CB\u30F3\u30B0\u30A6\u30A9\u30EC\u30C3\u30C8",defaultWallet:"\u6A19\u6E96\u306E\u30A6\u30A9\u30EC\u30C3\u30C8",otherWallet:"\u307B\u304B\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3092\u9078\u3076",openWallet:"\u30A6\u30A9\u30EC\u30C3\u30C8\u3092\u958B\u304F",sent:"\u652F\u6255\u3044\u307E\u3057\u305F\u3002Zap\u304C\u5C4A\u304F\u306E\u3092\u5F85\u3063\u3066\u3044\u307E\u3059...",arrived:"Zap\u304C\u5C4A\u304D\u307E\u3057\u305F",errors:{noPost:"Zap\u3059\u308B\u6295\u7A3F\u304C\u30EA\u30EC\u30FC\u306B\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",noRecipient:"\u3053\u306E\u30DA\u30FC\u30B8\u306B\u306FZap\u306E\u53D7\u53D6\u4EBA\u304C\u8A2D\u5B9A\u3055\u308C\u3066\u3044\u306A\u3044\u305F\u3081\u3001\u9001\u308A\u5148\u304C\u3042\u308A\u307E\u305B\u3093\u3002",relayUnreachable:"\u30EA\u30EC\u30FC\u306E\u60C5\u5831\u3092\u8AAD\u3081\u306A\u3044\u305F\u3081\u3001Zap\u306E\u9001\u308A\u5148\u304C\u5206\u304B\u308A\u307E\u305B\u3093\u3002",noRelayContact:"\u30EA\u30EC\u30FC\u304C\u7BA1\u7406\u8005\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u516C\u958B\u3057\u3066\u3044\u306A\u3044\u305F\u3081\u3001Zap\u306E\u9001\u308A\u5148\u304C\u3042\u308A\u307E\u305B\u3093\u3002",noProfile:"\u53D7\u53D6\u4EBA\u306E\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u304C\u30EA\u30EC\u30FC\u306B\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",noAddress:"\u53D7\u53D6\u4EBA\u304C\u30E9\u30A4\u30C8\u30CB\u30F3\u30B0\u30A2\u30C9\u30EC\u30B9\u3092\u8A2D\u5B9A\u3057\u3066\u3044\u306A\u3044\u305F\u3081\u3001Zap\u3092\u9001\u308C\u307E\u305B\u3093\u3002",walletUnreachable:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306B\u3064\u306A\u304C\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",zapsUnsupported:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306FZap\u306B\u5BFE\u5FDC\u3057\u3066\u3044\u307E\u305B\u3093\u3002",walletInvalid:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304B\u3089\u6B63\u3057\u3044\u5FDC\u7B54\u304C\u3042\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",walletRefused:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306B\u65AD\u3089\u308C\u307E\u3057\u305F\u3002",wrongAmount:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304B\u3089\u9055\u3046\u91D1\u984D\u306E\u30A4\u30F3\u30DC\u30A4\u30B9\u304C\u5C4A\u3044\u305F\u305F\u3081\u3001\u8868\u793A\u3057\u307E\u305B\u3093\u3002",notAZap:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304CZap\u3067\u306F\u306A\u3044\u901A\u5E38\u306E\u30A4\u30F3\u30DC\u30A4\u30B9\u3092\u8FD4\u3057\u305F\u305F\u3081\u3001\u8868\u793A\u3057\u307E\u305B\u3093\u3002",notSigned:"\u7F72\u540D\u3055\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u8A66\u3059\u304B\u3001\u533F\u540D\u3067\u9001\u3063\u3066\u304F\u3060\u3055\u3044\u3002",badSignature:"\u6B63\u3057\u3044\u7F72\u540D\u304C\u8FD4\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002"},unknownError:"\u3046\u307E\u304F\u3044\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u8A66\u3057\u3066\u304F\u3060\u3055\u3044\u3002"},ya={en:ma,ja:ga};function nt(t){let e=t?[t]:navigator.languages;for(let n of e){let i=n.toLowerCase().split("-")[0];if(i==="ja"||i==="en")return i}return"en"}var G=t=>ya[t];function kt(t,e){if(t.length<=e)return t;let n=[...t];return n.length>e?`${n.slice(0,e-1).join("")}\u2026`:t}var en=(t,e,n)=>t.length>e?`${t.slice(0,e-n-1)}\u2026${t.slice(-n)}`:t;function Se(t,e){if(!(t instanceof L))return e.unknownError;let n=e.errors[t.code];return t.detail?`${n} (${t.detail})`:n}var L=class extends Error{code;detail;constructor(e,n){super(n?`${e}: ${n}`:e),this.code=e,this.detail=n}},ba=/^[0-9a-f]{64}$/i,wa=/^([a-z0-9._+-]+)@([a-z0-9-]+(?:\.[a-z0-9-]+)+(?::\d+)?)$/i,xa="be1d89794bf92de5dd64c1e60f6a2c70c140abac9932418fee30c5c637fe9479",va=/(?:^|\.)(?:wallet|livingroom)ofsatoshi\.com$/i,Jr=new Set;function Qr(t){if(Jr.has(t.callback)||t.nostrPubkey.toLowerCase()===xa)return!0;try{return va.test(new URL(t.callback).hostname)}catch{return!1}}function eo(t){Jr.add(t.callback)}var Ea=90,Aa=50,Xr=t=>en(t,Ea,Aa);function Rt(t){let e=t.lud16?.match(wa);if(e){let[n,i,r]=e;return{url:`https://${r}/.well-known/lnurlp/${encodeURIComponent(i.toLowerCase())}`,label:Xr(n)}}if(t.lud06)try{let{prefix:n,words:i}=te.decode(t.lud06.toLowerCase(),2e3),r=new URL(new TextDecoder().decode(te.fromWords(i)));if(n==="lnurl"&&r.protocol==="https:")return{url:r.href,label:Xr(r.host)}}catch{}}var Sa=t=>te.encode("lnurl",te.toWords(new TextEncoder().encode(t)),2e3),tn=300*1e3,Tt=new Map,nn=new Map;function to(t,e){let n=nn.get(t.url);if(n&&n.expiresAt>Date.now())return n.provider;let i=e?.getProvider(t.url,216e5);return i&&nn.set(t.url,{provider:i,expiresAt:Date.now()+tn}),i}function no(t,e={}){let{force:n=!1,cache:i}=e;if(!n){let s=Tt.get(t.url);if(s&&s.expiresAt>Date.now())return s.provider;let a=i?.getProvider(t.url,216e5);if(a){let c=Promise.resolve(a),l=Date.now()+tn;return Tt.set(t.url,{provider:c,expiresAt:l}),nn.set(t.url,{provider:a,expiresAt:l}),c}}let r=ka(t),o=Date.now()+tn;return Tt.set(t.url,{provider:r,expiresAt:o}),r.then(s=>{nn.set(t.url,{provider:s,expiresAt:Date.now()+tn}),i?.setProvider(t.url,s)},()=>{Tt.get(t.url)?.provider===r&&Tt.delete(t.url)}),r}async function ka(t){let e=await ro(t.url),{callback:n,allowsNostr:i,nostrPubkey:r,minSendable:o,maxSendable:s,commentAllowed:a,metadata:c}=e;if(i!==!0||typeof r!="string"||!ba.test(r))throw new L("zapsUnsupported");if(typeof n!="string"||!Pa(n))throw new L("walletInvalid");return{label:t.label,lnurl:Sa(t.url),callback:n,nostrPubkey:r.toLowerCase(),minMsats:Number(o)||1e3,maxMsats:Number(s)||1/0,commentAllowed:Number(a)||0,metadataHash:typeof c=="string"?await La(c):void 0}}async function io(t,e,n){let i=new URL(t.callback);i.searchParams.set("amount",String(n)),i.searchParams.set("nostr",JSON.stringify(e)),i.searchParams.set("lnurl",t.lnurl);let r=e.content;r&&r.length<=t.commentAllowed&&i.searchParams.set("comment",r);let{pr:o}=await ro(i.href);if(typeof o!="string")throw new L("walletInvalid");if(Ai(o)!==n)throw new L("wrongAmount");if(t.metadataHash&&Ra(o)===t.metadataHash)throw new L("notAZap");return o}var Ta=21e6*1e8*1e3;function Ai(t){let e=Ca(t);return e!==void 0&&e<=Ta?e:void 0}function Ra(t){let e=t.toLowerCase();if(!e.includes("1"))return;let n=te.decodeUnsafe(e,!1);if(!n||!/^ln(?:bc|tb|bcrt)/.test(n.prefix))return;let{words:i}=n,r=i.length-104;for(let o=7;o+3<=r;){let s=i[o],a=i[o+1]<<5|i[o+2],c=o+3;if(o=c+a,o>r)return;if(s===23&&a===52){let l=te.fromWordsUnsafe(i.slice(c,o));return l?.length===32?Un.encode(l):void 0}}}async function La(t){let e=globalThis.crypto?.subtle;if(e)try{let n=await e.digest("SHA-256",new TextEncoder().encode(t));return Un.encode(new Uint8Array(n))}catch{return}}function Ca(t){let e=t.match(/^lnbc(\d+)([munp]?)1[02-9ac-hj-np-z]+$/i);if(!e)return;let n=BigInt(e[1]);switch(e[2].toLowerCase()){case"m":return Number(n*100000000n);case"u":return Number(n*100000n);case"n":return Number(n*100n);case"p":return n%10n===0n?Number(n/10n):void 0;default:return Number(n*100000000000n)}}function Pa(t){try{return new URL(t).protocol==="https:"}catch{return!1}}async function ro(t){let e;try{e=await(await fetch(t,{signal:AbortSignal.timeout(15e3),credentials:"omit"})).json()}catch{throw new L("walletUnreachable")}if(!e||typeof e!="object")throw new L("walletInvalid");let n=e;if(n.status==="ERROR")throw new L("walletRefused",typeof n.reason=="string"?n.reason.slice(0,200):void 0);return n}var F=(t,e)=>t.tags.find(n=>n[0]===e)?.[1];var Na=1440*60,rn=({signer:t,recipient:e},n)=>t===n.signer&&e===n.pubkey;function oo(t){let{target:e,recipient:n,address:i=e.address,kind:r,msats:o,comment:s,relays:a,lnurl:c}=t,l=[["relays",...a],["amount",String(o)],["lnurl",c],["p",n]];return e.eventId&&l.push(["e",e.eventId]),i&&l.push(["a",i]),r!==void 0&&l.push(["k",String(r)]),{kind:9734,created_at:Math.floor(Date.now()/1e3),content:s,tags:l}}function so(t){return Yr({...t,tags:[...t.tags,["anon"]]},Gr())}async function ao(t,e,n){let i;try{i=await(e?e.signEvent(t,n):window.nostr?.signEvent(t))}catch{}if(!i||typeof i!="object")throw new L("notSigned");let{id:r,pubkey:o,created_at:s,kind:a,tags:c,content:l,sig:h}=i,u={id:r,pubkey:o,created_at:s,kind:a,tags:c,content:l,sig:h},p=!1;try{p=a===t.kind&&l===t.content&&JSON.stringify(c)===JSON.stringify(t.tags)&&ze(u)}catch{}if(!p)throw new L("badSignature");if(e?.pubkey&&o!==e.pubkey)throw new L("notSigned");return u}function co(t,e){if(t.kind!==9735||t.created_at>Date.now()/1e3+Na)return;let n=F(t,"bolt11"),i=F(t,"description");if(!n||!i)return;let r=Ma(i);if(!r)return;let o=Ai(n),s=F(r,"amount");if(!o||s!==void 0&&Number(s)!==o)return;let a=F(r,"e"),c=F(r,"a"),l=c!==void 0&&(c===e.address||c===e.strictAddress);if(e.type==="profile"&&e.address===void 0&&F(r,"p")===e.pubkey||e.type==="event"&&a===e.eventId||l)return{id:t.id,createdAt:t.created_at,signer:t.pubkey,recipient:F(r,"p"),sender:r.tags.some(u=>u[0]==="anon")?void 0:r.pubkey,comment:r.content.trim(),msats:o,invoice:n.toLowerCase(),zappedEventId:a,zappedAddress:c}}function Ma(t){let e=t.replace(/[\u0000-\u001f]/g,n=>`\\u${n.charCodeAt(0).toString(16).padStart(4,"0")}`);for(let n of new Set([t,e]))try{let i=JSON.parse(n),r=typeof i=="string"?JSON.parse(i):i;if(r.kind===9734&&ze(r))return r}catch{}}function lo(t){let e=t.tags.filter(i=>i[0]==="zap"&&/^[0-9a-f]{64}$/.test(i[1]??"")),n=e.some(i=>i[3]);return e.filter(i=>!n||Number(i[3])>0).map(i=>({pubkey:i[1],relay:i[2]||void 0}))}var Si=600,it=class{#e;#i;#n;#t;#a;#c;#l=new Set;#r=[];#s=new AbortController;#d=Math.floor(Date.now()/1e3);#o=1/0;#u=!1;#m;#f;constructor(e,n,i,r,o){if(this.#e=e,this.#i=n.then(s=>this.#n=s),this.#i.catch(()=>{}),this.#c=r,o){let s=[...o.receipts].sort((h,u)=>u.createdAt-h.createdAt);for(let h of s){if(this.#l.has(h.id))continue;let u=`${h.signer} ${h.invoice}`;this.#l.add(h.id),this.#l.add(u),this.#r.push(h)}let a=new Set(o.relays);this.#a={relays:a,until:o.until,isDone:o.isDone};let c=i.filter(h=>a.has(h)),l=i.filter(h=>!a.has(h));this.#t=[],c.length>0&&this.#t.push({relays:c,until:o.until,hasAnswered:!0,isDone:o.isDone}),l.length>0||this.#t.length===0?this.#t.push({relays:l.length>0?l:i,hasAnswered:!1,isDone:!1}):this.#o=o.isDone?-1/0:o.until??1/0}else this.#t=[{relays:i,hasAnswered:!1,isDone:!1}]}get#g(){return this.#t.flatMap(({relays:e})=>e)}addRelays(e){let n=this.#g,i=e.filter(a=>!n.includes(a));if(i.length===0||this.#s.signal.aborted)return!1;let r=this.#a,o=r?i.filter(a=>r.relays.has(a)):[],s=r?i.filter(a=>!r.relays.has(a)):i;if(o.length>0&&r&&this.#t.push({relays:o,until:r.until,hasAnswered:!0,isDone:r.isDone}),s.length>0){let a={relays:s,hasAnswered:!1,isDone:!1};this.#t.push(a),this.#u&&this.#n&&this.#p(a,this.#n)}return this.#m&&this.listen(),s.length>0||o.length>0&&!r.isDone}snapshot(){if(!this.#t.some(o=>o.hasAnswered))return;let e=[...this.#r].sort((o,s)=>s.createdAt-o.createdAt),n=[...new Set(this.#t.filter(o=>o.hasAnswered||o.isDone).flatMap(o=>o.relays))];if(e.length>20){let o=e.slice(0,20),s=this.#t.filter(({hasAnswered:c,isDone:l})=>c&&!l),a=Math.max(o[19].createdAt,...s.map(({until:c=1/0})=>c));return{receipts:o,isDone:!1,...Number.isFinite(a)?{until:a}:{},relays:n}}let i=this.#t.every(o=>o.isDone),r=i||!Number.isFinite(this.#o)?void 0:this.#o;return{receipts:e,isDone:i,...r!==void 0?{until:r}:{},relays:n}}async loadMore(){this.#u=!0;let e=await this.#i,n=({until:i=1/0})=>i;for(;;){let i=this.#t.filter(({isDone:l})=>!l);if(i.length===0)return"end";let r=Math.max(...i.map(n));if(r<this.#o)return this.#o=r,"more";let o=i.filter(l=>n(l)===r),s=l=>Promise.all(l.map(h=>h.loading??this.#p(h,e))),a=await s(o),c=o.filter((l,h)=>!a[h]);if(c.length>0&&c.length===o.length){let l=await s(i.filter(p=>!o.includes(p))),h=c.some(({hasAnswered:p})=>p),u=this.#t.some(({hasAnswered:p})=>p);if(!l.some(Boolean)&&(h||!u))return"unreachable"}if(this.#s.signal.aborted)return"end";for(let l of c)l.isDone=!0}}#p(e,n){return e.loading=this.#b(e,n).finally(()=>e.loading=void 0),e.loading}async#b(e,{receiptFilter:n}){let{relays:i,until:r}=e,o=new Map,s=!1;if(!await this.#e.collect(i,{...n,limit:20,until:r},l=>{o.set(l.id,l.created_at),s=this.#y(l)||s},{timeoutMs:8e3,signal:this.#s.signal}))return!1;if(e.hasAnswered=!0,o.size<20)return e.isDone=!0,!0;let c=[...o.values()].sort((l,h)=>h-l)[19];return e.until=s||c!==r?c:c-1,!0}listen({reconnect:e=!1,since:n}={}){if(this.#s.signal.aborted)return;if(!this.#n){this.#i.then(()=>this.listen({reconnect:e,since:n})).catch(()=>{});return}this.#m?.(),e&&!this.#t.some(({loading:r})=>r)&&this.#e.disconnect(this.#g);let i=this.#f?{kinds:[9735],"#p":[this.#f]}:this.#n.receiptFilter;this.#m=this.#e.subscribe(this.#g,{...i,since:n??this.#d-Si},r=>this.#y(r))}expectFrom(e){e!==this.#f&&(this.#f=e,this.listen())}close(){this.#s.abort(),this.#m?.()}#y(e){if(!this.#n||this.#s.signal.aborted||this.#l.has(e.id))return!1;this.#l.add(e.id);let n=co(e,this.#n);if(!n)return!0;let i=`${n.signer} ${n.invoice}`;return this.#l.has(i)||(this.#r.push(n),this.#c(n)),this.#l.add(i),!0}};async function ho(t,e,n,i){return n.length===0||!await _a(t,e,n,i)?ie:n.some(r=>ie.includes(r))?n:[...n,ie[0]]}function _a(t,e,n,i){let r={kinds:[9735],"#p":[e],limit:1};return new Promise(o=>{let s=n.map(async a=>{await t.collect([a],r,()=>{},{timeoutMs:3e3,signal:i})&&o(!0)});Promise.all(s).then(()=>o(!1))})}var Ba=typeof document>"u"?void 0:document.currentScript?.src,ki=0;async function uo(){try{return await import(Oa(Ha(Ba,"")))}catch(t){throw ki++,t}}var Oa=t=>ki?`${t}?${ki}`:t;function Ha(t,e){let{origin:n,hostname:i}=new URL(t||"https://cdn.jsdelivr.net"),r=`anyzap@${e}/dist/login.js`;return i.endsWith(".jsdelivr.net")?`${n}/npm/${r}`:i==="unpkg.com"?`${n}/${r}`:new URL("login.js",t).href}var th=new TextDecoder("utf-8"),Da=new TextEncoder;function ot(t){try{t.indexOf("://")===-1&&(t="wss://"+t);let e=new URL(t);return e.protocol==="http:"?e.protocol="ws:":e.protocol==="https:"&&(e.protocol="wss:"),e.pathname=e.pathname.replace(/\/+/g,"/"),e.pathname.endsWith("/")&&(e.pathname=e.pathname.slice(0,-1)),(e.port==="80"&&e.protocol==="ws:"||e.port==="443"&&e.protocol==="wss:")&&(e.port=""),e.searchParams.sort(),e.hash="",e.toString()}catch{throw new Error(`Invalid URL: ${t}`)}}function Za(t){if(t.length!==64)return!1;for(let e=0;e<64;e++){let n=t.charCodeAt(e);if(isNaN(n)||n<48||n>102||n>57&&n<97)return!1}return!0}var rt=Symbol("verified"),Ua=t=>t instanceof Object;function za(t){if(!Ua(t)||typeof t.kind!="number"||typeof t.content!="string"||typeof t.created_at!="number"||typeof t.pubkey!="string"||!Za(t.pubkey)||!Array.isArray(t.tags))return!1;for(let e=0;e<t.tags.length;e++){let n=t.tags[e];if(!Array.isArray(n))return!1;for(let i=0;i<n.length;i++)if(typeof n[i]!="string")return!1}return!0}var $a=class{generateSecretKey(){return re.utils.randomSecretKey()}getPublicKey(t){return O(re.getPublicKey(t))}finalizeEvent(t,e){let n=t;return n.pubkey=O(re.getPublicKey(e)),n.id=Ti(n),n.sig=O(re.sign(H(Ti(n)),e)),n[rt]=!0,n}verifyEvent(t){if(typeof t[rt]=="boolean")return t[rt];try{let e=Ti(t);if(e!==t.id)return t[rt]=!1,!1;let n=re.verify(H(t.sig),H(e),H(t.pubkey));return t[rt]=n,n}catch{return t[rt]=!1,!1}}};function qa(t){if(!za(t))throw new Error("can't serialize event with wrong or missing properties");return JSON.stringify([0,t.pubkey,t.created_at,t.kind,t.tags,t.content])}function Ti(t){let e=De(Da.encode(qa(t)));return O(e)}var on=new $a,ih=on.generateSecretKey,rh=on.getPublicKey,oh=on.finalizeEvent,Fa=on.verifyEvent,Va=22242;function Wa(t,e){if(t.ids&&t.ids.indexOf(e.id)===-1||t.kinds&&t.kinds.indexOf(e.kind)===-1||t.authors&&t.authors.indexOf(e.pubkey)===-1)return!1;for(let n in t)if(n[0]==="#"){let i=n.slice(1),r=t[`#${i}`];if(r&&!e.tags.find(([o,s])=>o===n.slice(1)&&r.indexOf(s)!==-1))return!1}return!(t.since&&e.created_at<t.since||t.until&&e.created_at>t.until)}function ja(t,e){for(let n=0;n<t.length;n++)if(Wa(t[n],e))return!0;return!1}function Ka(t,e){let n=e.length+3,i=t.indexOf(`"${e}":`)+n,r=t.slice(i).indexOf('"')+i+1;return t.slice(r,r+64)}function Ga(t){let e=t.slice(0,22).indexOf('"EVENT"');if(e===-1)return null;let n=t.slice(e+7+1).indexOf('"');if(n===-1)return null;let i=e+7+1+n,r=t.slice(i+1,80).indexOf('"');if(r===-1)return null;let o=i+1+r;return t.slice(i+1,o)}function Ya(t,e){return{kind:Va,created_at:Math.floor(Date.now()/1e3),tags:[["relay",t],["challenge",e]],content:""}}var Ri=class extends Error{constructor(t,e){super(`Tried to send message '${t} on a closed connection to ${e}.`),this.name="SendingOnClosedConnection"}},fo=class{url;_connected=!1;onclose=null;onnotice=t=>console.debug(`NOTICE from ${this.url}: ${t}`);onauth;baseEoseTimeout=4400;publishTimeout=4400;pingFrequency=29e3;pingTimeout=2e4;resubscribeBackoff=[1e4,1e4,1e4,2e4,2e4,3e4,6e4];openSubs=new Map;enablePing;enableReconnect;idleTimeout=0;idleSince=Date.now();ongoingOperations=0;reconnectTimeoutHandle;pingIntervalHandle;reconnectAttempts=0;skipReconnection=!1;idleTimeoutHandle;connectionPromise;openCountRequests=new Map;openEventPublishes=new Map;ws;challenge;authPromise;serial=0;verifyEvent;_WebSocket;constructor(t,e){this.url=ot(t),this.verifyEvent=e.verifyEvent,this._WebSocket=e.websocketImplementation||WebSocket,this.enablePing=e.enablePing,this.enableReconnect=e.enableReconnect||!1,e.idleTimeout&&(this.idleTimeout=e.idleTimeout)}static async connect(t,e){let n=new fo(t,e);return await n.connect(e),n}closeAllSubscriptions(t){for(let[e,n]of this.openSubs)n.close(t);this.openSubs.clear();for(let[e,n]of this.openEventPublishes)n.reject(new Error(t));this.openEventPublishes.clear();for(let[e,n]of this.openCountRequests)n.reject(new Error(t));this.openCountRequests.clear()}get connected(){return this._connected}clearIdleTimeout(){this.idleTimeoutHandle&&(clearTimeout(this.idleTimeoutHandle),this.idleTimeoutHandle=void 0)}scheduleIdleClose(){this.clearIdleTimeout(),this.idleTimeout>0&&(this.idleTimeoutHandle=setTimeout(()=>{this.ongoingOperations===0&&this.idleSince&&this.close()},this.idleTimeout))}async reconnect(){let t=this.resubscribeBackoff[Math.min(this.reconnectAttempts,this.resubscribeBackoff.length-1)];this.reconnectAttempts++,this.reconnectTimeoutHandle=setTimeout(async()=>{try{await this.connect()}catch{}},t)}handleHardClose(t){this.ws&&(this.ws.onopen=null,this.ws.onerror=null,this.ws.onclose=null),this.pingIntervalHandle&&(clearInterval(this.pingIntervalHandle),this.pingIntervalHandle=void 0),this._connected=!1,this.connectionPromise=void 0,this.idleSince=void 0,this.clearIdleTimeout(),this.enableReconnect&&!this.skipReconnection?this.reconnect():(this.onclose?.(),this.closeAllSubscriptions(t))}async connect(t){let e;return this.connectionPromise?this.connectionPromise:(this.challenge=void 0,this.authPromise=void 0,this.skipReconnection=!1,this.connectionPromise=new Promise((n,i)=>{t?.timeout&&(e=setTimeout(()=>{i("connection timed out"),this.connectionPromise=void 0,this.reconnectAttempts===0&&(this.skipReconnection=!0),this.ws?.close?.(),this.handleHardClose("relay connection timed out")},t.timeout)),t?.abort&&(t.abort.onabort=i);try{this.ws=new this._WebSocket(this.url)}catch(r){clearTimeout(e),i(r);return}this.ws.onopen=()=>{this.reconnectTimeoutHandle&&(clearTimeout(this.reconnectTimeoutHandle),this.reconnectTimeoutHandle=void 0),clearTimeout(e),this._connected=!0;let r=this.reconnectAttempts>0;this.reconnectAttempts=0;for(let o of this.openSubs.values()){o.eosed=!1;let s=r?o.lastEmitted:void 0,a;if(s!==void 0){a=o.filters.map(l=>l.since),o.filters=o.filters.map(l=>({...l}));let c=Math.min(Math.floor(Date.now()/1e3),s);for(let l of o.filters)l.since=c}if(o.fire(),a)for(let c=0;c<o.filters.length;c++){let l=a[c];l===void 0?delete o.filters[c].since:o.filters[c].since=l}}this.enablePing&&(this.pingIntervalHandle=setInterval(()=>this.pingpong(),this.pingFrequency)),n()},this.ws.onerror=()=>{clearTimeout(e),i("connection failed"),this.connectionPromise=void 0,this.reconnectAttempts===0&&(this.skipReconnection=!0),this.ws?.close?.(),this.handleHardClose("relay connection failed")},this.ws.onclose=r=>{clearTimeout(e),i(r.message||"websocket closed"),this.handleHardClose("relay connection closed")},this.ws.onmessage=this._onmessage.bind(this)}),this.connectionPromise)}waitForPingPong(){return new Promise(t=>{this.ws.once("pong",()=>t(!0)),this.ws.ping()})}waitForDummyReq(){return new Promise((t,e)=>{if(!this.connectionPromise)return e(new Error(`no connection to ${this.url}, can't ping`));try{let n=this.subscribe([{ids:["aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"],limit:1}],{label:"<forced-ping>",oneose:()=>{t(!0),n.close()},onclose(){t(!0)},eoseTimeout:this.pingTimeout+1e3})}catch(n){e(n)}})}async pingpong(){this.ws?.readyState===1&&(await Promise.any([this.ws&&this.ws.ping&&this.ws.once?this.waitForPingPong():this.waitForDummyReq(),new Promise(e=>setTimeout(()=>e(!1),this.pingTimeout))])||this.ws?.readyState===this._WebSocket.OPEN&&this.ws?.close())}async send(t){if(!this.connectionPromise)throw new Ri(t,this.url);this.connectionPromise.then(()=>{this.ws?.send(t)})}async auth(t){let e=this.challenge;if(!e)throw new Error("can't perform auth, no challenge was received");if(this.authPromise)return this.authPromise;let n=new Promise(async(i,r)=>{try{let o=await t(Ya(this.url,e)),s=setTimeout(()=>{let a=this.openEventPublishes.get(o.id);a&&(a.reject(new Error("auth timed out")),this.openEventPublishes.delete(o.id))},this.publishTimeout);this.openEventPublishes.set(o.id,{resolve:i,reject:r,timeout:s});try{await this.send('["AUTH",'+JSON.stringify(o)+"]")}catch(a){throw clearTimeout(s),this.openEventPublishes.delete(o.id),a}}catch(o){r(o)}});return n.catch(()=>{this.authPromise===n&&(this.authPromise=void 0)}),this.authPromise=n,n}async publish(t){this.idleSince=void 0,this.clearIdleTimeout(),this.ongoingOperations++;let e=new Promise((n,i)=>{let r=setTimeout(()=>{let o=this.openEventPublishes.get(t.id);o&&(o.reject(new Error("publish timed out")),this.openEventPublishes.delete(t.id))},this.publishTimeout);this.openEventPublishes.set(t.id,{resolve:n,reject:i,timeout:r})});try{await this.send('["EVENT",'+JSON.stringify(t)+"]")}catch(n){let i=this.openEventPublishes.get(t.id);i&&(i.reject(n),this.openEventPublishes.delete(t.id))}return this.ongoingOperations--,this.ongoingOperations===0&&(this.idleSince=Date.now(),this.scheduleIdleClose()),e}async count(t,e){return(await this.countWithHLL(t,e)).count}async countWithHLL(t,e){this.serial++;let n=e?.id||"count:"+this.serial,i=new Promise((r,o)=>{this.openCountRequests.set(n,{resolve:r,reject:o})});try{await this.send('["COUNT","'+n+'",'+JSON.stringify(t).substring(1))}catch(r){let o=this.openCountRequests.get(n);o&&(o.reject(r),this.openCountRequests.delete(n))}return i}subscribe(t,e){e.label!=="<forced-ping>"&&(this.idleSince=void 0,this.clearIdleTimeout(),this.ongoingOperations++);let n=this.prepareSubscription(t,e);return n.fire(),e.abort&&(e.abort.onabort=()=>n.close(String(e.abort.reason||"<aborted>"))),n}prepareSubscription(t,e){this.serial++;let n=e.id||(e.label?e.label+":":"sub:")+this.serial,i=new Xa(this,n,t,e);return this.openSubs.set(n,i),i}close(){this.skipReconnection=!0,this.reconnectTimeoutHandle&&(clearTimeout(this.reconnectTimeoutHandle),this.reconnectTimeoutHandle=void 0),this.pingIntervalHandle&&(clearInterval(this.pingIntervalHandle),this.pingIntervalHandle=void 0),this.closeAllSubscriptions("relay connection closed by us"),this._connected=!1,this.connectionPromise=void 0,this.idleSince=void 0,this.clearIdleTimeout(),this.onclose?.(),this.ws&&(this.ws.onopen=null,this.ws.onerror=null,this.ws.onclose=null,this.ws.readyState!==this._WebSocket.CLOSING&&this.ws.readyState!==this._WebSocket.CLOSED&&this.ws.close())}_onmessage(t){let e=t.data;if(!e)return;let n=Ga(e);if(n){let i=this.openSubs.get(n);if(!i)return;let r=Ka(e,"id"),o=i.alreadyHaveEvent?.(r);if(i.receivedEvent?.(this,r),o)return}try{let i=JSON.parse(e);switch(i[0]){case"EVENT":{let r=this.openSubs.get(i[1]),o=i[2];ja(r.filters,o)&&this.verifyEvent(o,this.url)?((!r.lastEmitted||r.lastEmitted<o.created_at)&&(r.lastEmitted=o.created_at),r.onevent(o)):r.oninvalidevent?.(o);return}case"COUNT":{let r=i[1],o=i[2],s=this.openCountRequests.get(r);s&&(s.resolve(o),this.openCountRequests.delete(r));return}case"EOSE":{let r=this.openSubs.get(i[1]);if(!r)return;r.receivedEose();return}case"OK":{let r=i[1],o=i[2],s=i[3],a=this.openEventPublishes.get(r);a&&(clearTimeout(a.timeout),o?a.resolve(s):a.reject(new Error(s)),this.openEventPublishes.delete(r));return}case"CLOSED":{let r=i[1],o=this.openSubs.get(r);if(!o){let s=this.openCountRequests.get(r);s&&(s.reject(new Error(i[2])),this.openCountRequests.delete(r));return}o.closed=!0,o.close(i[2]);return}case"NOTICE":{this.onnotice(i[1]);return}case"AUTH":{this.challenge=i[1],this.onauth&&this.auth(this.onauth).catch(r=>{r instanceof Ri||console.warn("automatic auth failed:",r)});return}default:{this.openSubs.get(i[1])?.oncustom?.(i);return}}}catch(i){try{let[r,o,s]=JSON.parse(e);console.warn(`[nostr] relay ${this.url} error processing message:`,i,s)}catch{console.warn(`[nostr] relay ${this.url} error processing message:`,i)}return}}},Xa=class{relay;id;lastEmitted;closed=!1;eosed=!1;filters;alreadyHaveEvent;receivedEvent;onevent;oninvalidevent;oneose;onclose;oncustom;eoseTimeout;eoseTimeoutHandle;constructor(t,e,n,i){if(n.length===0)throw new Error("subscription can't be created with zero filters");this.relay=t,this.filters=n,this.id=e,this.alreadyHaveEvent=i.alreadyHaveEvent,this.receivedEvent=i.receivedEvent,this.eoseTimeout=i.eoseTimeout||t.baseEoseTimeout,this.oneose=i.oneose,this.onclose=i.onclose,this.oninvalidevent=i.oninvalidevent,this.onevent=i.onevent||(r=>{console.warn(`onevent() callback not defined for subscription '${this.id}' in relay ${this.relay.url}. event received:`,r)})}fire(){this.relay.send('["REQ","'+this.id+'",'+JSON.stringify(this.filters).substring(1)).catch(()=>{clearTimeout(this.eoseTimeoutHandle),this.close("relay connection closed")}),this.eoseTimeoutHandle=setTimeout(this.receivedEose.bind(this),this.eoseTimeout)}receivedEose(){this.eosed||(clearTimeout(this.eoseTimeoutHandle),this.eosed=!0,this.oneose?.())}close(t="closed by caller"){!this.closed&&this.relay.connected&&(this.relay.send('["CLOSE",'+JSON.stringify(this.id)+"]").catch(e=>{e instanceof Ri||console.warn("sending CLOSE failed:",e)}),this.closed=!0),this.relay.openSubs.delete(this.id),this.id.startsWith("<forced-ping>")||(this.relay.ongoingOperations--,this.relay.ongoingOperations===0&&(this.relay.idleSince=Date.now(),this.relay.scheduleIdleClose())),this.onclose?.(t)}},Te=256,Ja=Te*2,sh=new TextEncoder;function Qa(t,e){switch(e){case"reactions":return{"#e":[t],kinds:[7]};case"reposts":return{"#e":[t],kinds:[6]};case"quotes":return{"#q":[t],kinds:[1,1111]};case"replies":return{"#e":[t],kinds:[1]};case"comments":return{"#E":[t],kinds:[1111]};case"followers":return{"#p":[t],kinds:[3]}}}function ec(){return new Uint8Array(Te)}function tc(t){if(t.length!==Ja||!/^[0-9a-f]+$/.test(t))return;let e=new Uint8Array(Te);for(let n=0;n<Te;n++)e[n]=parseInt(t.slice(n*2,n*2+2),16);return e}function nc(t){if(t.length!==Te)throw new Error(`invalid number of registers ${t.length}`);let e="";for(let n=0;n<Te;n++)e+=t[n].toString(16).padStart(2,"0");return e}function ic(t,e){if(t.length===0&&(t=ec()),t.length!==Te)throw new Error(`invalid number of registers ${t.length}`);if(e.length!==Te)throw new Error(`invalid number of registers ${e.length}`);for(let n=0;n<Te;n++)e[n]>t[n]&&(t[n]=e[n]);return t}var rc=class{relays=new Map;seenOn=new Map;trackRelays=!1;verifyEvent;enablePing;enableReconnect;idleTimeout=2e4;automaticallyAuth;onRelayConnectionFailure;onRelayConnectionSuccess;allowConnectingToRelay;maxWaitForConnection;_WebSocket;constructor(t){this.verifyEvent=t.verifyEvent,this._WebSocket=t.websocketImplementation,this.enablePing=t.enablePing,this.enableReconnect=t.enableReconnect||!1,t.idleTimeout&&(this.idleTimeout=t.idleTimeout),this.automaticallyAuth=t.automaticallyAuth,this.onRelayConnectionFailure=t.onRelayConnectionFailure,this.onRelayConnectionSuccess=t.onRelayConnectionSuccess,this.allowConnectingToRelay=t.allowConnectingToRelay,this.maxWaitForConnection=t.maxWaitForConnection||3e3}async ensureRelay(t,e){t=ot(t);let n=this.relays.get(t);if(n||(n=new fo(t,{verifyEvent:this.verifyEvent,websocketImplementation:this._WebSocket,enablePing:this.enablePing,enableReconnect:this.enableReconnect,idleTimeout:this.idleTimeout}),n.onclose=()=>{this.relays.delete(t)},this.relays.set(t,n)),this.automaticallyAuth){let i=this.automaticallyAuth(t);i&&(n.onauth=i)}try{await n.connect({timeout:e?.connectionTimeout,abort:e?.abort})}catch(i){throw this.relays.delete(t),i}return n}close(t){t.map(ot).forEach(e=>{this.relays.get(e)?.close(),this.relays.delete(e)})}subscribe(t,e,n){let i=[],r=[];for(let o=0;o<t.length;o++){let s=ot(t[o]);i.find(a=>a.url===s)||r.indexOf(s)===-1&&(r.push(s),i.push({url:s,filter:e}))}return this.subscribeMap(i,n)}subscribeMany(t,e,n){return this.subscribe(t,e,n)}subscribeMap(t,e){let n=new Map;for(let f of t){let{url:m,filter:g}=f;n.has(m)||n.set(m,[]),n.get(m).push(g)}let i=Array.from(n.entries()).map(([f,m])=>({url:f,filters:m}));this.trackRelays&&(e.receivedEvent=(f,m)=>{let g=this.seenOn.get(m);g||(g=new Set,this.seenOn.set(m,g)),g.add(f)});let r=new Set,o=[],s=[],a=f=>{s[f]||(s[f]=!0,s.filter(m=>m).length===i.length&&(e.oneose?.(),a=()=>{}))},c=[],l=(f,m,g)=>{c[f]||(a(f),c[f]={url:m,reason:g},c.filter(b=>b).length===i.length&&(e.onclose?.(c),l=()=>{}))},h=f=>e.alreadyHaveEvent?.(f)?!0:r.has(f),u=function(f){r.add(f.id),e.onevent?.call(this,f)},p=Promise.all(i.map(async({url:f,filters:m},g)=>{if(this.allowConnectingToRelay?.(f,["read",m])===!1){l(g,f,"connection skipped by allowConnectingToRelay");return}let b;try{b=await this.ensureRelay(f,{connectionTimeout:this.maxWaitForConnection<(e.maxWait||0)?Math.max(e.maxWait*.8,e.maxWait-1e3):this.maxWaitForConnection,abort:e.abort})}catch(S){this.onRelayConnectionFailure?.(f),l(g,f,S?.message||String(S));return}this.onRelayConnectionSuccess?.(f);let v=b.subscribe(m,{...e,oneose:()=>a(g),onclose:S=>{S.startsWith("auth-required: ")&&e.onauth?b.auth(e.onauth).then(()=>{b.subscribe(m,{...e,oneose:()=>a(g),onclose:B=>{l(g,f,B)},onevent:e.onevent&&u,alreadyHaveEvent:h,eoseTimeout:e.maxWait,abort:e.abort})}).catch(B=>{l(g,f,`auth was required and attempted, but failed with: ${B}`)}):l(g,f,S)},onevent:e.onevent&&u,alreadyHaveEvent:h,eoseTimeout:e.maxWait,abort:e.abort});o.push(v)}));return{async close(f){await p,o.forEach(m=>{m.close(f)})}}}subscribeEose(t,e,n){let i;return i=this.subscribe(t,e,{...n,oneose(){let r="closed automatically on eose";i?i.close(r):n.onclose?.(t.map(o=>({url:o,reason:r})))}}),i}subscribeManyEose(t,e,n){return this.subscribeEose(t,e,n)}async querySync(t,e,n){return new Promise(async i=>{let r=[];this.subscribeEose(t,e,{...n,onevent(o){r.push(o)},onclose(o){i(r)}})})}async get(t,e,n){e.limit=1;let i=await this.querySync(t,e,n);return i.sort((r,o)=>o.created_at-r.created_at),i[0]||null}async countMany(t,e,n,i){let r=Qa(e,n),o=[];for(let l=0;l<t.length;l++){let h=ot(t[l]);o.indexOf(h)===-1&&o.push(h)}let s=await Promise.all(o.map(async l=>{if(this.allowConnectingToRelay?.(l,["read",[r]])===!1)return null;let h;try{h=await this.ensureRelay(l,{connectionTimeout:this.maxWaitForConnection<(i?.maxWait||0)?Math.max(i.maxWait*.8,i.maxWait-1e3):this.maxWaitForConnection,abort:i?.abort})}catch{return this.onRelayConnectionFailure?.(l),null}return this.onRelayConnectionSuccess?.(l),h.countWithHLL([r],{id:i?.id}).catch(()=>null)})),a=0,c;for(let l of s){if(!l||(l.count>a&&(a=l.count),!l.hll||l.hll.length!==512))continue;let h=tc(l.hll);h&&(c=ic(c||new Uint8Array(0),h))}return c?{count:a,hll:nc(c)}:{count:a}}publish(t,e,n){return t.map(ot).map(async(i,r,o)=>{if(o.indexOf(i)!==r)return Promise.reject("duplicate url");if(this.allowConnectingToRelay?.(i,["write",e])===!1)return Promise.reject("connection skipped by allowConnectingToRelay");let s;try{s=await this.ensureRelay(i,{connectionTimeout:this.maxWaitForConnection<(n?.maxWait||0)?Math.max(n.maxWait*.8,n.maxWait-1e3):this.maxWaitForConnection,abort:n?.abort})}catch(a){return this.onRelayConnectionFailure?.(i),Promise.reject("connection failure: "+String(a))}return s.publish(e).catch(async a=>{if(a instanceof Error&&a.message.startsWith("auth-required: ")&&n?.onauth)return await s.auth(n.onauth),s.publish(e);throw a}).then(a=>{if(this.trackRelays){let c=this.seenOn.get(e.id);c||(c=new Set,this.seenOn.set(e.id,c)),c.add(s)}return a})})}listConnectionStatus(){let t=new Map;return this.relays.forEach((e,n)=>t.set(n,e.connected)),t}destroy(){this.relays.forEach(t=>t.close()),this.relays=new Map}pruneIdleRelays(t=1e4){let e=[];for(let[n,i]of this.relays)i.idleSince&&Date.now()-i.idleSince>=t&&(this.relays.delete(n),e.push(n),i.close());return e}},po;try{po=WebSocket}catch{}var mo=class extends rc{constructor(t){super({verifyEvent:Fa,websocketImplementation:po,maxWaitForConnection:3e3,...t})}};function go(t={}){let e=new mo,n=t.idleDisconnectMs??5e3,i=new Map,r=new Map,o=c=>{let l=r.get(c);l!==void 0&&(clearTimeout(l),r.delete(c))},s=c=>{for(let l of new Set(c))o(l),i.set(l,(i.get(l)??0)+1)},a=c=>{for(let l of new Set(c)){let h=(i.get(l)??0)-1;if(h>0){i.set(l,h);continue}i.delete(l),o(l),n<=0?e.close([l]):r.set(l,setTimeout(()=>{r.delete(l),(i.get(l)??0)===0&&e.close([l])},n))}};return{collect(c,l,h,{timeoutMs:u,signal:p}){if(c.length===0||p?.aborted)return Promise.resolve(!1);let f=[...new Set(c)];return s(f),new Promise(m=>{let g=new Set,b=[],v=0,S=!1,B=!1,ae=E=>{if(!B){B=!0,clearTimeout(ve),p?.removeEventListener("abort",ue);for(let V of b)V.close();a(f),m(E)}},ue=()=>ae(!0),ve=setTimeout(()=>ae(S),u);p?.addEventListener("abort",ue);for(let E of f){let V=!1;v++;let P=e.subscribe([E],l,{maxWait:u,alreadyHaveEvent:He=>g.has(He),onevent:He=>{B||(g.add(He.id),S=!0,h(He))},oneose:()=>queueMicrotask(()=>{S||=!V,--v===0&&ae(S)}),onclose:()=>V=!0});b.push(P)}})},subscribe(c,l,h){let u=[...new Set(c)],p=!1;s(u);let f=e.subscribe(u,l,{onevent:m=>{p||h(m)}});return()=>{p||(p=!0,f.close(),a(u))}},disconnect(c){for(let l of c)o(l);e.close(c)}}}var sc=/^(localhost|.*\.(local|localhost|onion)|127\..*|10\..*|192\.168\..*|169\.254\..*|172\.(1[6-9]|2\d|3[01])\..*|\[.*\])$/;function D(t,{publicOnly:e=!1}={}){let n=new Set;for(let i of t){let r;try{r=new URL(i.trim())}catch{continue}r.protocol!=="wss:"&&(e||r.protocol!=="ws:")||e&&sc.test(r.hostname)||(r.hash="",n.add(r.pathname==="/"&&!r.search?r.origin:r.href))}return[...n]}var cc=50,lc=200,dc=300*1e3,hc=200,uc=5,fc=12,pc=4;function Re(t,e){return e?t.created_at!==e.created_at?t.created_at>e.created_at:t.id<e.id:!0}function mc(t){let e={};try{let r=JSON.parse(t.content);r&&typeof r=="object"&&(e=r)}catch{}let n=r=>{let o=e[r];return typeof o=="string"&&o.trim()?o.trim():void 0},i=n("display_name")??n("name");return{name:i&&kt(i.replace(/\s+/g," "),hc),picture:n("picture"),nip05:n("nip05"),lud16:n("lud16"),lud06:n("lud06")}}var $e=t=>yo(t,"read").slice(0,uc),cn=t=>yo(t,"write").slice(0,pc),yo=(t,e)=>D(t.tags.filter(([n,i,r])=>n==="r"&&i&&r!==e).map(([,n])=>n),{publicOnly:!0});async function bo(t,e,n,i){let r;return await t.collect(D(n),{kinds:[10002],authors:[e]},o=>{Re(o,r)&&(r=o)},i),r}var sn=class{#e=new Map;add(e,n){let i=this.#e.get(e)??new Set;return this.#e.set(e,i.add(n)),()=>{i.delete(n),i.size===0&&this.#e.get(e)===i&&this.#e.delete(e)}}call(e,n){for(let i of[...this.#e.get(e)??[]])i(n)}},an=class{#e;#i;#n=new Map;#t=new Map;#a=new Set;#c=new sn;#l=new sn;#r=new Map;#s=new Map;#d=new Map;#o=new Map;constructor(e,n){this.#e=e,this.#i=n}get(e){return this.#u(e),this.#n.get(e)?.profile}watch(e,n){let i=this.#c.add(e,n),r=this.get(e);return r&&n(r),i}watchRelayList(e,n){this.#u(e);let i=this.#l.add(e,n),r=this.#t.get(e);return r&&n(r),i}load(e,n=[],i={}){let{force:r=!1,fast:o=!1,preferRelays:s=!1}=i;this.#u(e);let a=this.#r.get(e);if(a){if(!r&&(o||a.thorough))return a.promise;if(!r&&!a.batch.started){a.batch.thorough.add(e),a.thorough=!0;for(let p of n)a.batch.relays.add(p);return a.promise}return a.promise.catch(()=>{}).then(()=>this.load(e,n,i))}if(!r){let p=this.#n.has(e)||this.#t.has(e),f=this.#i&&p?216e5:dc,m=o?Math.max(this.#s.get(e)??-1/0,this.#d.get(e)??-1/0):this.#d.get(e)??-1/0;if(Date.now()-m<f)return Promise.resolve()}let c=s&&n.length>0,l=c?D(n).sort().join(","):"",h=this.#m(l,c);h.pubkeys.add(e),o||h.thorough.add(e);for(let p of n)h.relays.add(p);let u=h.settled.finally(()=>{this.#r.get(e)?.batch===h&&this.#r.delete(e);let p=Date.now();this.#s.set(e,p),h.thorough.has(e)&&this.#d.set(e,p)});return this.#r.set(e,{promise:u,batch:h,thorough:h.thorough.has(e)}),u}#u(e){if(this.#a.has(e))return;this.#a.add(e);let n=this.#i?.getProfile(e);if(!(!n||Date.now()-n.cachedAt>=216e5)){if(n.profile){let i={id:n.profile.id,pubkey:e,created_at:n.profile.createdAt,kind:0,tags:[],content:"",sig:""};Re(i,this.#n.get(e)?.event)&&this.#n.set(e,{event:i,profile:n.profile.value})}if(n.list){let i={id:n.list.id,pubkey:e,created_at:n.list.createdAt,kind:10002,tags:n.list.tags,content:"",sig:""};Re(i,this.#t.get(e))&&this.#t.set(e,i)}this.#s.set(e,n.cachedAt),n.thorough&&this.#d.set(e,n.cachedAt)}}#m(e,n){let i=this.#o.get(e);if(i)return i;let r={key:e,pubkeys:new Set,thorough:new Set,relays:new Set,preferRelays:n,started:!1,settled:Promise.resolve()};return r.settled=new Promise(o=>setTimeout(o,cc)).then(()=>(r.started=!0,this.#o.get(e)===r&&this.#o.delete(e),this.#f([...r.pubkeys],new Set(r.thorough),[...r.relays],r.preferRelays))),this.#o.set(e,r),r}async#f(e,n,i,r){let o=new Set,s=new Set,a=[],c=e,l=D([...xt,...i]);if(r&&i.length>0){let f=D(i),m=e.some(g=>n.has(g));await this.#g(f,e,!m,()=>{});for(let g of f)for(let b of e)o.add(`${g} ${b}`);if(c=e.filter(g=>!this.#n.has(g)||n.has(g)),c.length===0){this.#p(e,n);return}l=D(xt.filter(g=>!f.includes(g)))}let h,u=()=>{h=void 0;let f=new Map;for(let g of c){if(!n.has(g)&&this.#n.has(g))continue;let b=this.#t.get(g);for(let v of b?$e(b):[])l.includes(v)||o.has(`${v} ${g}`)||f.set(v,[...f.get(v)??[],g])}let m=[...f].sort((g,b)=>b[1].length-g[1].length);for(let[g,b]of m)if(!(!s.has(g)&&s.size>=fc)){s.add(g);for(let v of b)o.add(`${g} ${v}`);a.push(this.#e.collect([g],{kinds:[0,10002],authors:b},v=>this.#b(v),{timeoutMs:8e3}))}},p=c.some(f=>n.has(f));await this.#g(l,c,!p,f=>{f.kind===10002&&(n.has(f.pubkey)||!this.#n.has(f.pubkey))&&(h??=setTimeout(u,lc))}),clearTimeout(h),u(),await Promise.all(a),this.#p(e,n)}async#g(e,n,i,r){if(e.length===0||n.length===0)return;let o=i?new AbortController:void 0,s,a=()=>{!o||s||!n.every(c=>this.#n.has(c))||(s=setTimeout(()=>o.abort(),300))};try{await this.#e.collect(e,{kinds:[0,10002],authors:n},c=>{this.#b(c),r(c),a()},{timeoutMs:8e3,signal:o?.signal})}finally{clearTimeout(s)}}#p(e,n){if(!this.#i)return;let i=Date.now();for(let r of e){let o=this.#n.get(r),s=this.#t.get(r);if(!o&&!s)continue;let a=i-(this.#d.get(r)??-1/0)<216e5;this.#i.setProfile(r,{...o?{profile:{id:o.event.id,createdAt:o.event.created_at,value:o.profile}}:{},...s?{list:{id:s.id,createdAt:s.created_at,tags:s.tags.filter(c=>c[0]==="r")}}:{},thorough:n.has(r)||a,cachedAt:i})}}offer(e){if(!e||typeof e!="object"||e.kind!==0&&e.kind!==10002)return!1;let{id:n,pubkey:i,created_at:r,kind:o,tags:s,content:a,sig:c}=e,l={id:n,pubkey:i,created_at:r,kind:o,tags:s,content:a,sig:c};try{if(!ze(l))return!1}catch{return!1}return this.#b(l),!0}#b(e){if(e.kind===10002){if(!Re(e,this.#t.get(e.pubkey)))return;this.#t.set(e.pubkey,e),this.#l.call(e.pubkey,e);return}if(e.kind!==0||!Re(e,this.#n.get(e.pubkey)?.event))return;let n=mc(e);this.#n.set(e.pubkey,{event:e,profile:n}),this.#c.call(e.pubkey,n)}};var Li;function Z(){if(!Li){let t=new zt,e=go();Li={client:e,profiles:new an(e,t),cache:t}}return Li}var Lt="anyzap-login",wo=["nip07","nosskey","nip46"],Ci=class{look={language:"en",theme:"light"};#e;#i;#n=()=>{};constructor(){let e=yc();e&&Kn(this.#c(e.pubkey,e.method))}async open(e){let n=ne()!==void 0,i=await this.#t();if(e?.aborted||!n&&ne())return;let r=()=>i.close();e?.addEventListener("abort",r),await i.openAccount(),e?.removeEventListener("abort",r)}#t(){let{language:e,theme:n}=this.look;if(this.#e&&this.#i?.language===e&&this.#i.theme===n)return this.#e;let i=this.#a({language:e,theme:n},this.#e);return this.#i={language:e,theme:n},this.#e=i,i.catch(()=>{this.#e===i&&(this.#e=void 0)}),i}async#a({language:e,theme:n},i){let{createKeytten:r}=await uo(),o=await i?.catch(()=>{});this.#n(),o?.destroy();let s=r({appName:"anyzap",methods:wo,permissions:["sign_event:9734"],storagePrefix:"anyzap:",locale:e,theme:n,colors:{background:"#fff",accent:"#0f0f0f",dark:{background:"#1a1b1e",accent:"#f1f1f2"}},getProfile:async l=>{let{profiles:h}=Z();await h.load(l,[],{fast:!0});let{name:u,picture:p}=h.get(l)??{};return{name:u,picture:Ve(p)}}}),{status:a}=await s.restore(),c=a==="failed";return this.#n=s.session.subscribe(({isAuthenticated:l,method:h,pubkey:u})=>{let p=ne()!==void 0,f=l&&xo(h)?{pubkey:u,method:h}:void 0;Kn(f&&this.#c(f.pubkey,f.method)),(f||p)&&!c&&bc(f),c=!1}),s}#c(e,n){return{pubkey:e,waiting:()=>{let{approveInApp:i,approveInNosskey:r}=G(this.look.language);return n==="nip46"?i:n==="nosskey"?r:void 0},signEvent:async(i,r)=>{let o=await this.#t();if(o.session.value.pubkey!==e)throw new Error("no longer logged in");return(await o.core.createAuthService(r).getEventSigner()).signEvent(i)}}}},gc,ln=()=>gc??=new Ci,xo=t=>wo.includes(t);function yc(){try{let{pubkey:t,method:e}=JSON.parse(sessionStorage.getItem(Lt)??localStorage.getItem(Lt)??"{}");return/^[0-9a-f]{64}$/.test(t)&&xo(e)?{pubkey:t,method:e}:void 0}catch{return}}function bc(t){let e=JSON.stringify(t??{});try{sessionStorage.setItem(Lt,e),t?localStorage.setItem(Lt,e):localStorage.removeItem(Lt)}catch{}}var Pi=39735;function be(t,e){let n=t.trim().replace(/^nostr:/i,"");if(/^https?:/i.test(n)){if(!e)throw new L("noRecipient");return vo("page",Ac(n),e)}if(/^wss?:/i.test(n)){if(!e)throw new Error("The recipient of a relay has to be looked up first");return vo("relay",Mi(n),e)}let i=$n(n),r={label:xe(n),link:`https://njump.me/${n}`},o=[9735];switch(i.type){case"npub":case"nprofile":{let s=i.type==="npub"?i.data:i.data.pubkey,a=i.type==="npub"?[]:i.data.relays??[],c={...r,type:"profile",pubkey:s,relayHints:a};if(!e||e===s)return{...c,receiptFilter:{kinds:o,"#p":[s]}};let l=`0:${s}:`,h=`${Pi}:${e}:${$(s)}`;return{...c,address:l,strictAddress:h,receiptFilter:{kinds:o,"#a":[l,h]}}}case"note":return{...r,type:"event",eventId:i.data,relayHints:[],receiptFilter:{kinds:o,"#e":[i.data]}};case"nevent":{let{id:s,author:a,kind:c,relays:l=[]}=i.data;return{...r,type:"event",eventId:s,pubkey:a,kind:c,relayHints:l,receiptFilter:{kinds:o,"#e":[s]}}}case"naddr":{let{kind:s,pubkey:a,identifier:c,relays:l=[]}=i.data,h=`${s}:${a}:${c}`;return{...r,type:"address",pubkey:a,address:h,kind:s,relayHints:l,receiptFilter:{kinds:o,"#a":[h]}}}default:throw new Error(`Unsupported identifier: ${i.type}`)}}var wc=t=>t.replace(/^(https|wss):\/\//,"$1//").replaceAll(":","%3A");function vo(t,e,n){let i=`${Pi}:${n}:${e}`,r=`${Pi}:${n}:${wc(e)}`;return{...dn(e),type:t,pubkey:n,address:i,strictAddress:r,url:e,relayHints:[],receiptFilter:{kinds:[9735],"#a":[i,r]}}}var xc=36,vc=24,dn=t=>{let e=t.replace(/^\w+:\/\//,""),[n]=e.split(/[/?#]/,1);return{label:en(n,xc,vc)+Ec(e.slice(n.length)),link:`https://${e}`}};function Ec(t){try{let e=decodeURI(t);return/[\p{C}\p{Z}]/u.test(e)?t:e}catch{return t}}function we(t){return/^wss?:/i.test(t.trim())?{type:"relay",...dn(Mi(t.trim()))}:be(t,"0".repeat(64))}async function st(t,e){return e||!/^wss?:/i.test(t.trim())?be(t,e):{...be(t,await Ni(Mi(t.trim()))),isContact:!0}}async function Ni(t,e=15e3){let n;try{n=await(await fetch(t.replace(/^wss:/,"https:"),{headers:{accept:"application/nostr+json"},signal:AbortSignal.timeout(e),credentials:"omit"})).json()}catch{throw new L("relayUnreachable")}let i=n?.pubkey;if(typeof i!="string"||!/^[0-9a-f]{64}$/i.test(i))throw new L("noRelayContact");return i.toLowerCase()}function oe(t){let e=be(t);if(e.type!=="profile"||!e.pubkey)throw new Error("Not an npub");return e.pubkey}function Eo(t){let e=t.match(/^39735:[0-9a-f]{64}:((?:https|wss):\/\/.+)$/)?.[1];if(e)try{return dn(new URL(e).href.replace(/\/$/,""))}catch{return}let n=t.match(/^39735:[0-9a-f]{64}:(https|wss)\/\/(.+)$/);if(n){let[,r,o]=n,s=o.replace(/^\[([0-9a-f.]|%3A)+\]/i,a=>a.replace(/%3A/gi,":")).replace(/^([^/?#@\\]+)%3A(\d+)(?=[/?#\\]|$)/i,"$1:$2");try{let a=new URL(`${r}://${s}`);return a.pathname=a.pathname.replace(/%3A/gi,":"),dn(a.href.replace(/\/$/,""))}catch{return}}let i=t.match(/^39735:[0-9a-f]{64}:(npub1[02-9ac-hj-np-z]+)$/)?.[1];if(i)try{if($n(i).type==="npub")return{label:xe(i),link:`https://njump.me/${i}`}}catch{return}}function Mi(t){let e=new URL(t);if(e.protocol!=="wss:"&&e.protocol!=="ws:")throw new Error("Not a relay");return`wss://${e.host}${e.pathname.replace(/\/+/g,"/").replace(/\/$/,"")}`}function Ac(t){let e=new URL(t);if(e.protocol!=="https:"&&e.protocol!=="http:")throw new Error("Not a web page");if(/^((m|www|mobile)\.)?(x|twitter)\.com$/.test(e.hostname)){let[,a,c]=e.pathname.match(/^\/([^/]+)\/status\/(\d+)\/?$/)??[];if(a)return`https://x.com/${a.toLowerCase()}/status/${c}`}let n=Sc(e);if(n&&/^[\w-]{11}$/.test(n))return`https://www.youtube.com/watch?v=${n}`;let i=e.hostname.replace(/^(?:(?:m|mobile)\.)+/,"")+(e.port&&`:${e.port}`),r=e.pathname.replace(/\/+/g,"/").replace(/\/$/,""),o=new URLSearchParams(e.search);for(let a of[...o.keys()])/^(utm_.*|fbclid|gclid|mc_cid)$/i.test(a)&&o.delete(a);o.sort();let s=o.toString();return`https://${i}${r}${s&&`?${s}`}`}function Sc({hostname:t,pathname:e,searchParams:n}){if(t==="youtu.be")return e.split("/")[1];if(/^((www|m)\.)?youtube\.com$/.test(t))return e==="/watch"?n.get("v"):e.startsWith("/shorts/")?e.split("/")[2]:void 0}var xe=t=>t.length>20?`${t.slice(0,12)}...${t.slice(-4)}`:t;var Me=class{target;event;#e;#i;#n;#t;#a;#c;#l;#r;#s;#d;#o=!1;constructor(e){this.#e=e,this.#i=e.client,this.#n=e.listener,this.#t=e.signal,this.#t.addEventListener("abort",()=>this.#a?.()),this.#d=this.#u(e.force)}async settled(){let e=await this.#d;if(!this.#s)throw new L(this.#r?"walletUnreachable":"noAddress");return{target:this.target,pubkey:e,provider:await this.#s}}retry(){return this.#o?(this.#d=this.#u(!0),!0):!this.#l||!this.#r||this.#s?!1:(this.#g(this.#l,this.#c),!0)}#u(e){this.#o=!1;let n=this.#m(e);return n.catch(i=>{this.#o=!0,this.#y(i)}),n}async#m(e){let{profiles:n,pubkey:i,relays:r}=this.#e,o=this.target=await this.#e.target,s=D(o.relayHints,{publicOnly:!0}).slice(0,3),a=D([...r,...s]),c=r.length>0?a:D([...ie,...s]);o.isContact&&!this.#t.aborted&&this.#n.onDoubt?.("contact");let l=Tc(this.#e.event,o);l&&(this.event=l);let h=l?Promise.resolve(l):this.#p(o,c,a);i&&o.type==="relay"&&this.#n.onDoubt&&this.#f(o.url,i);let u=i;if(!u){let f=await h,m=f?lo(f):[],[g]=m;g&&m.length===1?(u=g.pubkey,g.relay&&(a=[...a,...D([g.relay],{publicOnly:!0})])):(u=f?.pubkey??(o.type==="event"?void 0:o.pubkey),m.length>1&&!this.#t.aborted&&this.#n.onSplit?.(m.length))}if(!u)throw new L("noPost");if(this.#t.aborted)return u;this.#n.onPubkey?.(u),this.#a?.();let p=[n.watch(u,f=>{this.#c=u,this.#l=f,this.#n.onProfile?.(f,u),this.#g(f,u)}),n.watchRelayList(u,f=>this.#n.onRelayList?.(f,u))];if(this.#a=()=>p.forEach(f=>f()),await Promise.all([h,n.load(u,a,{force:e,fast:this.#e.fast,preferRelays:this.#e.preferRelays})]),!this.#l)throw new L("noProfile");if(!Rt(this.#l))throw new L("noAddress");return u}async#f(e,n){let i=await Ni(e,5e3).catch(()=>{});this.#t.aborted||this.#n.onDoubt?.(i===n?void 0:i?"otherAdmin":"unknownAdmin")}#g(e,n){let i=Rt(e);if(i&&i.url===this.#r&&this.#s||(this.#r=i?.url,this.#s=void 0,this.#n.onProvider(void 0,n),!i))return;let r=no(i,{force:this.#e.force,cache:this.#e.cache});this.#s=r,r.then(o=>{this.#s===r&&!this.#t.aborted&&this.#n.onProvider(o,n)},o=>{this.#s===r&&(this.#s=void 0,this.#y(o))})}async#p(e,n,i){let{type:r,eventId:o,address:s,kind:a,pubkey:c}=e;if(r!=="event"&&r!=="address")return;let l=o?{ids:[o]}:{kinds:[a],authors:[c],"#d":[s.split(":").slice(2).join(":")]};if(await this.#b(n,l),this.event||!c||this.#e.pubkey||this.#t.aborted)return this.event;let h=await bo(this.#i,c,[...xt,...i],{timeoutMs:3e3,signal:this.#t});return await this.#b(h?$e(h).filter(u=>!n.includes(u)):[],l),this.event}async#b(e,n){let i=new AbortController,r=()=>i.abort();this.#t.addEventListener("abort",r),await this.#i.collect(e,n,o=>{Re(o,this.event)&&(this.event=o),n.ids&&r()},{timeoutMs:n.ids?8e3:3e3,signal:i.signal}),this.#t.removeEventListener("abort",r)}#y(e){this.#t.aborted||this.#n.onError?.(e)}};function Tc(t,e){if(!t||typeof t!="object")return;let{id:n,pubkey:i,created_at:r,kind:o,tags:s,content:a,sig:c}=t,l={id:n,pubkey:i,created_at:r,kind:o,tags:s,content:a,sig:c};try{if(!ze(l))return}catch{return}if(e.type==="event")return l.id===e.eventId?l:void 0;if(e.type==="address"){let h=e.address.split(":").slice(2).join(":");return l.kind===e.kind&&l.pubkey===e.pubkey&&(F(l,"d")??"")===h?l:void 0}}var Rc=100,So=300,Ie=class{#e;#i;#n;#t;#a=new Map;#c=new Set;#l=new Map;#r=new Set;constructor(e,n,i,r){this.#e=e,this.#i=r,this.#n=n,this.#t=i}watch(e,n){let i=Eo(e);if(i){n({text:i.label,url:i.link});return}let r=this.#l.get(e);if(r){r.push(n);let s=this.#a.get(e);if(s)n(ko(s));else if(this.#c.has(e)){let a=this.#i?.getReference(e,216e5);a&&n({text:a.text,url:a.url})}return}this.#l.set(e,[n]);let o=this.#i?.getReference(e,216e5);if(o){this.#c.add(e),n({text:o.text,url:o.url});return}this.#r.size===0&&setTimeout(()=>this.#s(),Rc),this.#r.add(e)}addRelays(e){let n=e.filter(r=>!this.#n.includes(r));if(n.length===0||this.#t.aborted)return;this.#n=[...this.#n,...n];let i=[...this.#l.keys()].filter(r=>!this.#a.has(r)&&!this.#c.has(r)&&!this.#r.has(r));this.#d(i,n)}#s(){let e=[...this.#r];this.#r.clear(),this.#d(e,this.#n)}#d(e,n){let i={timeoutMs:8e3,signal:this.#t},r=e.filter(s=>/^[0-9a-f]{64}$/.test(s));r.length>0&&this.#e.collect(n,{ids:r},s=>this.#o(s.id,s),i);let o=e.map(s=>s.match(/^(\d+):([0-9a-f]{64}):(.*)$/s)).filter(s=>s!==null);if(o.length>0){let s=l=>[...new Set(o.map(h=>h[l]))],a={kinds:s(1).map(Number),authors:s(2),"#d":s(3)},c=l=>this.#o(`${l.kind}:${l.pubkey}:${F(l,"d")??""}`,l);this.#e.collect(n,a,c,i)}}#o(e,n){if(this.#t.aborted||!Re(n,this.#a.get(e)))return;this.#a.set(e,n);let i=ko(n);this.#i?.setReference(e,{...i,id:n.id,createdAt:n.created_at});for(let r of this.#l.get(e)??[])r(i)}};function To(t){let[e,n,...i]=t.split(":");try{return`https://njump.me/${n?Fn({kind:Number(e),pubkey:n,identifier:i.join(":")}):qn({id:t})}`}catch{return}}function ko(t){let{id:e,kind:n,pubkey:i}=t,r=F(t,"d"),s=n>=3e4&&n<4e4&&r!==void 0?Fn({kind:n,pubkey:i,identifier:r}):qn({id:e,kind:n,author:i});return{text:Lc(t),url:`https://njump.me/${s}`}}function Lc(t){if(t.kind===40)try{let{name:n}=JSON.parse(t.content);if(typeof n=="string")return kt(n,So)}catch{}let e=t.kind===1?void 0:F(t,"title")??F(t,"name")??F(t,"alt");return kt(e||t.content,So)||`kind ${t.kind}`}var at=`/*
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
`;var Ro=`:host {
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
`;var hn=`/* The small bolt where no Zap has arrived yet. Its gray stands out from light and from dark. */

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
`;var Mc=.18,Ic=.4;function Lo(t){if(!t.startsWith("rgb")){let s=d("span",{hidden:!0});s.style.color=`color-mix(in srgb, ${t}, ${t})`,document.documentElement.append(s),t=getComputedStyle(s).color.replace("color(srgb",""),s.remove()}let e=t.startsWith("rgb")?255:1,[n=0,i=0,r=0,o=1]=(t.match(/[\d.]+(?:e-?\d+)?/gi)??[]).map(Number);return{luminance:In([n,i,r].map(s=>s/e)),alpha:o}}function _c(t){for(let e=t;e;e=e.parentElement){let{backgroundColor:n,backgroundImage:i}=getComputedStyle(e);if(i!=="none")return;let{luminance:r,alpha:o}=Lo(n);if(o>.5)return r}}function ct(t){let e=Lo(getComputedStyle(t).color).luminance;return e<=Mc?"light":e>Ic||e>(_c(t)??1)?"dark":"light"}function un(t){let e=d("span",{class:"theme-sensor"});return e.setAttribute("aria-hidden","true"),e.addEventListener("transitionend",t),e}var Co="http://www.w3.org/2000/svg";function Ct(t,e,n=!1){let i=document.createElementNS(Co,"svg");i.setAttribute("class",`icon ${t}`),i.setAttribute("viewBox","0 0 24 24"),i.setAttribute("aria-hidden","true");let r=document.createElementNS(Co,"path");return r.setAttribute("d",e),r.setAttribute(n?"fill":"stroke","none"),r.setAttribute(n?"stroke":"fill","currentColor"),n&&r.setAttribute("stroke-width","2.4"),i.append(r),i}var _e=()=>Ct("bolt","M13.5 1.5 4 13.6h6.2L8.8 22.5 20 9.6h-7z"),Po=()=>Ct("cross","m5 5 14 14M19 5 5 19",!0),No=()=>Ct("arrow-left","M20 12H5m7-7-7 7 7 7",!0),Mo=()=>Ct("chevron-down","m5 9 7 7 7-7",!0),Io=()=>Ct("arrow-turn","M5 4v11h13m-5-5 5 5-5 5",!0);var qe=(t=>(t[t.Border=-1]="Border",t[t.Data=0]="Data",t[t.Function=1]="Function",t[t.Position=2]="Position",t[t.Timing=3]="Timing",t[t.Alignment=4]="Alignment",t))(qe||{}),Bc=[0,1],Bo=[1,0],Oo=[2,3],Ho=[3,2],Oc={L:Bc,M:Bo,Q:Oo,H:Ho},Hc=/^\d*$/,Dc=/^[A-Z0-9 $%*+./:-]*$/,Ii="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",Hi=1,Di=40,_o=3,Zc=3,fn=40,Uc=10,Do=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],Zo=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],_i=class{constructor(e,n,i,r){if(this.version=e,this.ecc=n,e<Hi||e>Di)throw new RangeError("Version value out of range");if(r<-1||r>7)throw new RangeError("Mask value out of range");this.size=e*4+17;let o=Array.from({length:this.size}).fill(!1);for(let a=0;a<this.size;a++)this.modules.push(o.slice()),this.types.push(o.map(()=>0));this.drawFunctionPatterns();let s=this.addEccAndInterleave(i);if(this.drawCodewords(s),r===-1){let a=1e9;for(let c=0;c<8;c++){this.applyMask(c),this.drawFormatBits(c);let l=this.getPenaltyScore();l<a&&(r=c,a=l),this.applyMask(c)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,n){return e>=0&&e<this.size&&n>=0&&n<this.size&&this.modules[n][e]}drawFunctionPatterns(){for(let i=0;i<this.size;i++)this.setFunctionModule(6,i,i%2===0,qe.Timing),this.setFunctionModule(i,6,i%2===0,qe.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),n=e.length;for(let i=0;i<n;i++)for(let r=0;r<n;r++)i===0&&r===0||i===0&&r===n-1||i===n-1&&r===0||this.drawAlignmentPattern(e[i],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let n=this.ecc[1]<<3|e,i=n;for(let o=0;o<10;o++)i=i<<1^(i>>>9)*1335;let r=(n<<10|i)^21522;for(let o=0;o<=5;o++)this.setFunctionModule(8,o,Le(r,o));this.setFunctionModule(8,7,Le(r,6)),this.setFunctionModule(8,8,Le(r,7)),this.setFunctionModule(7,8,Le(r,8));for(let o=9;o<15;o++)this.setFunctionModule(14-o,8,Le(r,o));for(let o=0;o<8;o++)this.setFunctionModule(this.size-1-o,8,Le(r,o));for(let o=8;o<15;o++)this.setFunctionModule(8,this.size-15+o,Le(r,o));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let i=0;i<12;i++)e=e<<1^(e>>>11)*7973;let n=this.version<<12|e;for(let i=0;i<18;i++){let r=Le(n,i),o=this.size-11+i%3,s=Math.floor(i/3);this.setFunctionModule(o,s,r),this.setFunctionModule(s,o,r)}}drawFinderPattern(e,n){for(let i=-4;i<=4;i++)for(let r=-4;r<=4;r++){let o=Math.max(Math.abs(r),Math.abs(i)),s=e+r,a=n+i;s>=0&&s<this.size&&a>=0&&a<this.size&&this.setFunctionModule(s,a,o!==2&&o!==4,qe.Position)}}drawAlignmentPattern(e,n){for(let i=-2;i<=2;i++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,n+i,Math.max(Math.abs(r),Math.abs(i))!==1,qe.Alignment)}setFunctionModule(e,n,i,r=qe.Function){this.modules[n][e]=i,this.types[n][e]=r}addEccAndInterleave(e){let n=this.version,i=this.ecc;if(e.length!==pn(n,i))throw new RangeError("Invalid argument");let r=Zo[i[0]][n],o=Do[i[0]][n],s=Math.floor(Bi(n)/8),a=r-s%r,c=Math.floor(s/r),l=[],h=Gc(o);for(let p=0,f=0;p<r;p++){let m=e.slice(f,f+c-o+(p<a?0:1));f+=m.length;let g=Yc(m,h);p<a&&m.push(0),l.push(m.concat(g))}let u=[];for(let p=0;p<l[0].length;p++)l.forEach((f,m)=>{(p!==c-o||m>=a)&&u.push(f[p])});return u}drawCodewords(e){if(e.length!==Math.floor(Bi(this.version)/8))throw new RangeError("Invalid argument");let n=0;for(let i=this.size-1;i>=1;i-=2){i===6&&(i=5);for(let r=0;r<this.size;r++)for(let o=0;o<2;o++){let s=i-o,c=(i+1&2)===0?this.size-1-r:r;!this.types[c][s]&&n<e.length*8&&(this.modules[c][s]=Le(e[n>>>3],7-(n&7)),n++)}}}applyMask(e){if(e<0||e>7)throw new RangeError("Mask value out of range");for(let n=0;n<this.size;n++)for(let i=0;i<this.size;i++){let r;switch(e){case 0:r=(i+n)%2===0;break;case 1:r=n%2===0;break;case 2:r=i%3===0;break;case 3:r=(i+n)%3===0;break;case 4:r=(Math.floor(i/3)+Math.floor(n/2))%2===0;break;case 5:r=i*n%2+i*n%3===0;break;case 6:r=(i*n%2+i*n%3)%2===0;break;case 7:r=((i+n)%2+i*n%3)%2===0;break;default:throw new Error("Unreachable")}!this.types[n][i]&&r&&(this.modules[n][i]=!this.modules[n][i])}}getPenaltyScore(){let e=0;for(let o=0;o<this.size;o++){let s=!1,a=0,c=[0,0,0,0,0,0,0];for(let l=0;l<this.size;l++)this.modules[o][l]===s?(a++,a===5?e+=_o:a>5&&e++):(this.finderPenaltyAddHistory(a,c),s||(e+=this.finderPenaltyCountPatterns(c)*fn),s=this.modules[o][l],a=1);e+=this.finderPenaltyTerminateAndCount(s,a,c)*fn}for(let o=0;o<this.size;o++){let s=!1,a=0,c=[0,0,0,0,0,0,0];for(let l=0;l<this.size;l++)this.modules[l][o]===s?(a++,a===5?e+=_o:a>5&&e++):(this.finderPenaltyAddHistory(a,c),s||(e+=this.finderPenaltyCountPatterns(c)*fn),s=this.modules[l][o],a=1);e+=this.finderPenaltyTerminateAndCount(s,a,c)*fn}for(let o=0;o<this.size-1;o++)for(let s=0;s<this.size-1;s++){let a=this.modules[o][s];a===this.modules[o][s+1]&&a===this.modules[o+1][s]&&a===this.modules[o+1][s+1]&&(e+=Zc)}let n=0;for(let o of this.modules)n=o.reduce((s,a)=>s+(a?1:0),n);let i=this.size*this.size,r=Math.ceil(Math.abs(n*20-i*10)/i)-1;return e+=r*Uc,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,n=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,i=[6];for(let r=this.size-7;i.length<e;r-=n)i.splice(1,0,r);return i}}finderPenaltyCountPatterns(e){let n=e[1],i=n>0&&e[2]===n&&e[3]===n*3&&e[4]===n&&e[5]===n;return(i&&e[0]>=n*4&&e[6]>=n?1:0)+(i&&e[6]>=n*4&&e[0]>=n?1:0)}finderPenaltyTerminateAndCount(e,n,i){return e&&(this.finderPenaltyAddHistory(n,i),n=0),n+=this.size,this.finderPenaltyAddHistory(n,i),this.finderPenaltyCountPatterns(i)}finderPenaltyAddHistory(e,n){n[0]===0&&(e+=this.size),n.pop(),n.unshift(e)}};function Ce(t,e,n){if(e<0||e>31||t>>>e)throw new RangeError("Value out of range");for(let i=e-1;i>=0;i--)n.push(t>>>i&1)}function Le(t,e){return(t>>>e&1)!==0}var Pt=class{constructor(e,n,i){if(this.mode=e,this.numChars=n,this.bitData=i,n<0)throw new RangeError("Invalid argument");this.bitData=i.slice()}getData(){return this.bitData.slice()}},zc=[1,10,12,14],$c=[2,9,11,13],qc=[4,8,16,16];function Uo(t,e){return t[Math.floor((e+7)/17)+1]}function zo(t){let e=[];for(let n of t)Ce(n,8,e);return new Pt(qc,t.length,e)}function Fc(t){if(!$o(t))throw new RangeError("String contains non-numeric characters");let e=[];for(let n=0;n<t.length;){let i=Math.min(t.length-n,3);Ce(Number.parseInt(t.substring(n,n+i),10),i*3+1,e),n+=i}return new Pt(zc,t.length,e)}function Vc(t){if(!qo(t))throw new RangeError("String contains unencodable characters in alphanumeric mode");let e=[],n;for(n=0;n+2<=t.length;n+=2){let i=Ii.indexOf(t.charAt(n))*45;i+=Ii.indexOf(t.charAt(n+1)),Ce(i,11,e)}return n<t.length&&Ce(Ii.indexOf(t.charAt(n)),6,e),new Pt($c,t.length,e)}function Wc(t){return t===""?[]:$o(t)?[Fc(t)]:qo(t)?[Vc(t)]:[zo(Kc(t))]}function $o(t){return Hc.test(t)}function qo(t){return Dc.test(t)}function jc(t,e){let n=0;for(let i of t){let r=Uo(i.mode,e);if(i.numChars>=1<<r)return Number.POSITIVE_INFINITY;n+=4+r+i.bitData.length}return n}function Kc(t){t=encodeURI(t);let e=[];for(let n=0;n<t.length;n++)t.charAt(n)!=="%"?e.push(t.charCodeAt(n)):(e.push(Number.parseInt(t.substring(n+1,n+3),16)),n+=2);return e}function Bi(t){if(t<Hi||t>Di)throw new RangeError("Version number out of range");let e=(16*t+128)*t+64;if(t>=2){let n=Math.floor(t/7)+2;e-=(25*n-10)*n-55,t>=7&&(e-=36)}return e}function pn(t,e){return Math.floor(Bi(t)/8)-Do[e[0]][t]*Zo[e[0]][t]}function Gc(t){if(t<1||t>255)throw new RangeError("Degree out of range");let e=[];for(let i=0;i<t-1;i++)e.push(0);e.push(1);let n=1;for(let i=0;i<t;i++){for(let r=0;r<e.length;r++)e[r]=Oi(e[r],n),r+1<e.length&&(e[r]^=e[r+1]);n=Oi(n,2)}return e}function Yc(t,e){let n=e.map(i=>0);for(let i of t){let r=i^n.shift();n.push(0),e.forEach((o,s)=>n[s]^=Oi(o,r))}return n}function Oi(t,e){if(t>>>8||e>>>8)throw new RangeError("Byte out of range");let n=0;for(let i=7;i>=0;i--)n=n<<1^(n>>>7)*285,n^=(e>>>i&1)*t;return n}function Xc(t,e,n=1,i=40,r=-1,o=!0){if(!(Hi<=n&&n<=i&&i<=Di)||r<-1||r>7)throw new RangeError("Invalid value");let s,a;for(s=n;;s++){let u=pn(s,e)*8,p=jc(t,s);if(p<=u){a=p;break}if(s>=i)throw new RangeError("Data too long")}for(let u of[Bo,Oo,Ho])o&&a<=pn(s,u)*8&&(e=u);let c=[];for(let u of t){Ce(u.mode[0],4,c),Ce(u.numChars,Uo(u.mode,s),c);for(let p of u.getData())c.push(p)}let l=pn(s,e)*8;Ce(0,Math.min(4,l-c.length),c),Ce(0,(8-c.length%8)%8,c);for(let u=236;c.length<l;u^=253)Ce(u,8,c);let h=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((u,p)=>h[p>>>3]|=u<<7-(p&7)),new _i(s,e,h,r)}function Fo(t,e){let{ecc:n="L",boostEcc:i=!1,minVersion:r=1,maxVersion:o=40,maskPattern:s=-1,border:a=1}=e||{},c=typeof t=="string"?Wc(t):Array.isArray(t)?[zo(t)]:void 0;if(!c)throw new Error(`uqr only supports encoding string and binary data, but got: ${typeof t}`);let l=Xc(c,Oc[n],r,o,s,i),h=Jc({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},a);return e?.invert&&(h.data=h.data.map(u=>u.map(p=>!p))),e?.onEncoded?.(h),h}function Jc(t,e=1){if(!e)return t;let{size:n}=t,i=n+e*2;t.size=i,t.data.forEach(o=>{for(let s=0;s<e;s++)o.unshift(!1),o.push(!1)});for(let o=0;o<e;o++)t.data.unshift(Array.from({length:i},s=>!1)),t.data.push(Array.from({length:i},s=>!1));let r=qe.Border;t.types.forEach(o=>{for(let s=0;s<e;s++)o.unshift(r),o.push(r)});for(let o=0;o<e;o++)t.types.unshift(Array.from({length:i},s=>r)),t.types.push(Array.from({length:i},s=>r));return t}function mn(t){let{data:e,size:n}=Fo(t,{border:2}),i=e.flatMap((a,c)=>a.map((l,h)=>l?`M${h} ${c}h1v1h-1z`:"")).join(""),r="http://www.w3.org/2000/svg",o=document.createElementNS(r,"svg");o.setAttribute("viewBox",`0 0 ${n} ${n}`),o.setAttribute("shape-rendering","crispEdges");let s=document.createElementNS(r,"path");return s.setAttribute("d",i),o.append(s),o}var Vo="anyzap.wallet",gn=class{#e=d("span",{class:"number"});#i=d("div",{class:"payee"});#n=d("div",{},this.#i,d("div",{class:"amount"},this.#e,d("small",{}," sats")));#t=d("div",{class:"qr",onclick:()=>this.#p()});#a=d("button",{type:"button",class:"secondary-button",onclick:()=>this.#p()});#c=d("button",{type:"button",class:"zap-button",onclick:()=>this.#b()});#l=d("option",{value:Yn});#r=d("select",{name:"wallet"},this.#l);#s=d("a");#d=d("p",{class:"status",role:"status"});#o;#u;#m;#f;element=d("div",{class:"invoice-view"},this.#n,this.#t,this.#d,this.#c,d("div",{class:"pay-row"},this.#r,this.#s),this.#a);constructor(e,n,i){this.#o=e,this.#u=n,this.#m=i,this.#t.setAttribute("aria-hidden","true"),this.#c.textContent=e.browserWallet,this.#s.textContent=e.openWallet,this.#r.append(...Xn.map(([o,s])=>d("option",{value:s},o))),this.#r.setAttribute("aria-label",e.wallet);let r=Qc(Vo);Xn.some(([,o])=>o===r)&&(this.#r.value=r),this.#r.addEventListener("change",()=>this.#g()),this.#s.addEventListener("click",()=>el(Vo,this.#r.value)),this.#s.addEventListener("pointerenter",()=>this.#g()),this.#s.addEventListener("focus",()=>{this.#g(),this.#s.hidden&&this.#c.focus()})}show(e){this.#f=e;let n=e.msats/1e3;this.#e.textContent=K(n),this.#n.className=["card due",...Ye(n,this.#u)].join(" "),this.#i.textContent=this.#o.payTo(e.payee),this.#t.replaceChildren(mn(`lightning:${e.bolt11}`.toUpperCase())),this.#a.textContent=this.#o.copy,this.#d.textContent=this.#o.waiting,this.#g()}clear(){this.#f=void 0}#g(){let e=!!window.webln;this.#c.hidden=!e,this.#l.textContent=e?this.#o.otherWallet:this.#o.defaultWallet,this.#s.hidden=e&&this.#r.value===Yn,this.#s.className=e?"secondary-button":"zap-button",this.#s.href=this.#r.value+(this.#f?.bolt11??"")}async#p(){if(this.#f){try{await navigator.clipboard.writeText(this.#f.bolt11),this.#a.textContent=this.#o.copied}catch{this.#a.textContent=this.#o.copyFailed}setTimeout(()=>this.#a.textContent=this.#o.copy,2e3)}}async#b(){let{webln:e}=window,n=this.#f;if(!(!e||!n)){this.#c.disabled=!0,this.#d.textContent=this.#o.waiting;try{if(await e.enable(),n!==this.#f)return;await e.sendPayment(n.bolt11),n===this.#f&&this.#m()}catch{n===this.#f&&(this.#d.textContent=this.#o.browserWalletFailed)}finally{this.#c.disabled=!1}}}};function Qc(t){try{return localStorage.getItem(t)}catch{return null}}function el(t,e){try{localStorage.setItem(t,e)}catch{}}var tl=/^(?:([\w.+-]+)@)?([\w_-]+(\.[\w_-]+)+)$/;var Wo;try{Wo=fetch}catch{}async function jo(t){let e=t.match(tl);if(!e)return null;let[,n="_",i]=e;try{let r=`https://${i}/.well-known/nostr.json?name=${n}`,o=await Wo(r,{redirect:"manual"});if(o.status!==200)throw Error("Wrong response code");let s=await o.json(),a=s.names[n];return a?{pubkey:a,relays:s.relays?.[a]}:null}catch{return null}}var Nt='data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path fill="%23b9bcc2" d="M0 0h48v48H0z"/><circle cx="24" cy="19" r="8" fill="%23fff"/><path d="M8 48c0-13 8-19 16-19s16 6 16 19z" fill="%23fff"/></svg>%0A';function se(t){let e=d("img",{class:"avatar",src:Nt,alt:"",width:t,height:t,loading:"lazy",referrerPolicy:"no-referrer"});return e.addEventListener("error",()=>{e.src!==Nt&&(e.src=Nt)}),e}function Q(t,e){t.src=Ve(e)??Nt}var lt=class{receipt;element;#e;#i;constructor(e,n){this.receipt=e,this.#e=n;let{sender:i,comment:r,msats:o,createdAt:s}=e,{text:a,language:c}=n,l=se(44),h=i?il(Ko(i),l):l,u=d(i?"a":"span",{class:"sender-name"}),p=d("span",{class:"sender-id"});i?(h.tabIndex=-1,h.setAttribute("aria-hidden","true"),Object.assign(u,{href:Ko(i),target:"_blank",rel:"noopener noreferrer"}),this.#t(i,l,u,p)):u.textContent=a.anonymousSender;let f=new Date(s*1e3),m=d("time",{dateTime:f.toISOString(),title:f.toLocaleString()},Gi(s,c));this.#i=d("span",{class:"unverified",title:a.unverifiedHint,hidden:!0},a.unverified),this.element=d("li",{class:"card"},d("div",{class:"card-top"},d("div",{class:"from"},h,d("div",{class:"sender"},u,d("div",{class:"sender-details"},m,this.#i,p))),d("div",{class:"amount"},d("span",{class:"number"},K(Math.floor(o/1e3))),d("small",{}," sats"))),r?d("p",{class:"comment"},r):void 0,this.#n())}setVerified(e){this.#i.hidden=e!==!1,this.element.className=["card",...e?Ye(this.receipt.msats/1e3,this.#e.amountColors):[],...e===!1?["is-unverified"]:[]].join(" ")}#n(){let{references:e,text:n}=this.#e,i=this.receipt.zappedAddress??this.receipt.zappedEventId;if(!e||!i)return;let r=d("span",{},n.openPost),o=d("a",{class:"reference",target:"_blank",rel:"noopener noreferrer"},Io(),r),s=({text:c,url:l})=>{o.href=l,r.textContent=c},a=To(i);return a&&(o.href=a),e.watch(i,s),o}#t(e,n,i,r){let{profiles:o,relays:s,signal:a,text:c,checkNames:l}=this.#e;i.classList.add("skeleton"),i.textContent="...";let h=f=>{i.classList.remove("skeleton"),i.textContent=f??c.nameless,i.title=f??"",f||(r.textContent=xe($(e)))},u,p=o.watch(e,f=>{r.textContent="",h(f.name),Q(n,f.picture);let{nip05:m}=f;u=m,l&&rl(m,e).then(g=>{g&&m===u&&(r.textContent=g)})});a.addEventListener("abort",p),o.load(e,s,{fast:!0,preferRelays:s.length>0}).then(()=>{o.get(e)||h(void 0)})}},Ko=t=>`https://njump.me/${yr({pubkey:t})}`;function il(t,e){return d("a",{href:t,target:"_blank",rel:"noopener noreferrer"},e)}async function rl(t,e){return t&&(await jo(t).catch(()=>null))?.pubkey===e?t.replace(/^_@/,"@"):void 0}var ol="http://www.w3.org/2000/svg";function dt(t,e,...n){let i=document.createElementNS(ol,t);for(let[r,o]of Object.entries(e))i.setAttribute(r,o);return i.append(...n),i}var Go=t=>dt("circle",{cx:t,cy:"32",r:"2.5"});function yn(){return dt("svg",{class:"waiting-bolt",viewBox:"11 8 45 54","aria-hidden":"true"},dt("path",{class:"body",d:"M35 14 17 36h14l-3 20 22-26H35z"}),dt("g",{class:"face"},dt("g",{class:"eyes"},Go("28"),Go("39")),dt("path",{class:"mouth",d:"M31.5 36.5q2 2 4 0"})))}function bn({empty:[t,e]}){return[d("div",{},t),d("div",{class:"invitation"},e)]}var wn=class{#e;#i=[];#n=d("li",{class:"list-end"});#t;#a;#c="";#l=!1;#r=!1;element=d("ul",{class:"cards dialog-list",tabIndex:0},this.#n);constructor(e){this.#e=e,this.element.setAttribute("aria-label",e.text.received),this.element.setAttribute("role","list"),this.#t=new IntersectionObserver(n=>{n.some(i=>i.isIntersecting)&&this.#d()},{root:this.element,rootMargin:"400px"}),e.signal.addEventListener("abort",()=>this.#t.disconnect())}start(e){if(!e?.seeded){this.#d();return}e.isDone?this.#o(this.#i.length===0?"empty":"nothing"):this.#t.observe(this.#n)}resume(){this.#l?this.#r=!0:this.#d()}add(e){let n=new lt(e,this.#e),i=this.#i.findIndex(({receipt:r})=>r.createdAt<e.createdAt);i===-1&&(i=this.#i.length),this.element.insertBefore(n.element,this.#i[i]?.element??this.#n),this.#i.splice(i,0,n),this.#s(n),this.#n.classList.contains("empty")&&this.#o("nothing")}setPayee(e){this.#a=e,this.#i.forEach(n=>this.#s(n))}#s(e){let n=this.#a;e.setVerified(n===void 0?void 0:n!==null&&rn(e.receipt,n))}highlight(e){let n=this.#i.find(({receipt:{id:i}})=>i===e.id);n&&(n.element.classList.add("just-arrived"),n.element.scrollIntoView({block:"nearest"}))}async#d(){if(this.#l)return;this.#l=!0,this.#r=!1,this.#t.unobserve(this.#n),this.#o("loading");let e=await this.#e.feed.loadMore().catch(n=>(this.#c=Se(n,this.#e.text),"failed"));if(this.#l=!1,!this.#e.signal.aborted){if(this.#r)return this.#d();(e==="more"||e==="end")&&this.#e.onPageLoaded?.(e),e==="more"?this.#t.observe(this.#n):e==="unreachable"?this.#o("unreachable"):e==="failed"?this.#o("failed"):this.#o(this.#i.length===0?"empty":"nothing")}}#o(e){let{text:n}=this.#e;this.#n.className=`list-end ${e}`,this.#n.hidden=e==="nothing",this.element.classList.toggle("is-empty",e==="empty");let i={loading:[d("div",{class:"loading-spinner",role:"img",label:n.loading})],nothing:[],failed:[d("div",{role:"alert"},this.#c)],empty:[yn(),...bn(n)],unreachable:[d("div",{role:"alert"},n.unreachable),d("button",{type:"button",class:"secondary-button",onclick:()=>{this.#d()}},n.retry)]};this.#n.replaceChildren(...i[e])}};var xn=class{#e;#i=d("span",{});input=d("input",{type:"text",name:"amount",inputMode:"numeric",autocomplete:"off",maxLength:14});element;constructor(e,n){this.#e=n;let{input:i}=this;i.setAttribute("aria-label",e),this.#i.setAttribute("aria-hidden","true"),this.element=d("label",{class:"sats"},d("span",{class:"typed"},this.#i,i),d("small",{},"sats")),i.addEventListener("input",r=>{r.isComposing||this.#n(),this.#t(),n()}),i.addEventListener("compositionend",()=>{this.#n(),this.#t(),n()})}get sats(){return ji(this.input.value)}set sats(e){this.input.value=K(e),this.#t(),this.#e()}#n(){let{input:e}=this,{sats:n}=this;if(Number.isNaN(n))return;let i=(e.value.slice(e.selectionEnd??e.value.length).normalize("NFKC").match(/\d/g)??[]).length,r=K(n);if(r===e.value)return;let o=r.length;for(let s=i;s>0&&o>0;o--)/\d/.test(r[o-1])&&s--;e.value=r,e.setSelectionRange(o,o)}#t(){this.#i.textContent=this.input.value,this.element.classList.toggle("is-long",this.input.value.length>7)}};var sl=8;function al(t){let e=Y.findIndex(r=>t<r);if(e===0)return 0;if(e===-1)return Y.length-1;let[n,i]=[Y[e-1],Y[e]];return e-1+Math.log(t/n)/Math.log(i/n)}var cl=t=>t>=1e3?`${t/1e3}k`:String(t),vn=class{#e;#i;#n;#t=d("span",{class:"knob"});element;constructor(e,n,i){this.#e=i,this.#i=n,this.#n=Y.map(r=>{let o=d("input",{type:"radio",name:"scale",value:String(r),label:`${K(r)} sats`});return o.addEventListener("change",()=>i(r)),o}),this.element=d("fieldset",{class:"scale"},d("legend",{class:"said"},e),...this.#n.map((r,o)=>d("label",{class:`stop ${this.#a(Y[o])}`},r,d("span",{},cl(Y[o])))),this.#t),this.#c()}show(e){this.#n.forEach((n,i)=>n.checked=Y[i]===e),this.#t.hidden=!(e>0),!this.#t.hidden&&(this.#t.className=`knob ${this.#a(e)}`,this.#t.style.setProperty("--at",String(al(e))))}#a(e){return this.#i&&vt.find(([n])=>e>=n)?.[1]||""}#c(){let{element:e}=this,n,i=!1;e.addEventListener("pointerdown",r=>{n=r.isPrimary&&r.button===0?r.clientX:void 0,i=!1}),e.addEventListener("pointermove",r=>{if(n===void 0||!r.isPrimary)return;if(r.buttons===0)return void(n=void 0);if(!i&&Math.abs(r.clientX-n)<sl)return;i=!0,e.setPointerCapture(r.pointerId);let{left:o,width:s}=e.getBoundingClientRect(),a=Math.floor((r.clientX-o)/s*Y.length),c=Y[Math.min(Math.max(a,0),Y.length-1)];this.#n[Y.indexOf(c)].checked||this.#e(c)});for(let r of["pointerup","pointercancel"])e.addEventListener(r,()=>{n=void 0,setTimeout(()=>i=!1)});e.addEventListener("click",r=>{i&&r.detail>0&&r.preventDefault()},{capture:!0})}};var ll=3e4,Zi,En=class{#e;#i=se(36);#n=d("b",{class:"sender-name",tabIndex:-1});#t=d("span",{class:"sender-hint"});#a=d("button",{type:"button",class:"show-me",onclick:()=>{this.#p()}});element;#c=!0;#l=!1;#r=!1;#s;#d;#o=!1;#u;#m;constructor(e){this.#e=e,this.element=d("div",{class:"you"},this.#i,d("div",{class:"sender"},this.#n,this.#t),this.#a),e.signal.addEventListener("abort",()=>this.#u?.()),this.#h()}update(e){let n=this.#e.account(),i=n?n.pubkey:this.#e.allowExtension?Zi:void 0,r=this.#e.allowExtension&&!!window.nostr?.getPublicKey;e===this.#c&&r===this.#l&&i===this.#d||(this.#c=e,this.#l=r,i!==this.#d&&this.#f(i),this.#h())}showExtension(e){Zi=e,this.update(this.#c)}#f(e){let{profiles:n,relays:i,signal:r}=this.#e;this.#d=e,this.#u?.(),this.#u=void 0,!(!e||r.aborted)&&(this.#o=!0,this.#u=n.watch(e,()=>this.#h()),n.load(e,i,{fast:!0,preferRelays:i.length>0}).then(()=>{e===this.#d&&(this.#o=!1,this.#h())}))}get#g(){let e=this.#l||!!this.#e.account();if(!(this.#c&&e))return this.#d?this.#e.logIn?"change":void 0:this.#l?"showName":this.#e.logIn?"logIn":void 0}async#p(){let e=this.#g;if(!(this.#r||!e)){this.#y(!0);try{await(e==="showName"?this.#b():this.#e.logIn()),this.#s=void 0}catch{this.#s=e}this.#y(!1),this.#h()}}async#b(){let e=async()=>{let i=await window.nostr.getPublicKey();if(!/^[0-9a-f]{64}$/.test(i))throw new Error("no public key");if(Zi)return;let r=this.#a.getRootNode().activeElement===this.#a;this.showExtension(i),r&&this.#n.focus()},n=new Promise((i,r)=>setTimeout(r,ll));await Promise.race([e(),n])}#y(e){this.#r=e,this.#a.setAttribute("aria-disabled",String(e))}#h(){let{text:e,profiles:n}=this.#e,i=this.#c?void 0:this.#d,r=i?n.get(i):void 0,o=i!==void 0&&!r&&this.#o,s=this.#g,a=this.#c?e.anonymousSender:e.you;this.#n.textContent=o?"...":i?r?.name??e.nameless:a,this.#n.title=r?.name??"",this.#n.classList.toggle("skeleton",o),this.#t.textContent=i&&!r?.name?xe($(i)):s==="showName"?e.extensionAccount:e.preview;let c=s==="logIn";this.#t.hidden=c,this.element.classList.toggle("is-nobody",c),this.#a.hidden=!s;let l=s!==void 0&&s===this.#s;this.#a.textContent=s?l?e.retry:e[s]:"",s==="change"&&!l?this.#a.setAttribute("aria-label",e.changeAccount):this.#a.removeAttribute("aria-label"),r?.picture!==this.#m&&(this.#m=r?.picture,Q(this.#i,r?.picture))}};var An=class{#e;#i;#n=se(40);#t=d("a",{class:"recipient-name skeleton",target:"_blank",rel:"noopener noreferrer"},"...");#a=d("div",{class:"recipient-address"});recipient;#c;#l;#r=d("textarea",{class:"comment",name:"comment",rows:2,maxLength:300});#s;#d;#o=d("input",{type:"checkbox",name:"anonymous"});#u=d("label",{class:"check",hidden:!0},this.#o);#m=d("input",{type:"checkbox",name:"confirm"});#f=d("div",{class:"consent",hidden:!0});#g;#p=d("p",{class:"error",role:"alert"});#b=d("span");#y=d("button",{type:"submit",class:"zap-button wide",disabled:!0},_e(),this.#b);#h=d("p",{hidden:!0});#x=d("p",{role:"status"});#v;#L=!1;#E;#S;#w=!1;#C;#k=!1;#T=!1;element;constructor(e){this.#e=e;let n=this.#i=e.text;this.recipient=d("div",{class:"recipient"},this.#n,d("div",{},d("small",{},n.sendTo),this.#t,this.#a)),this.#l=new xn(n.amount,()=>this.#A()),this.#d=new vn(n.pickAmount,e.amountColors,i=>{this.#T=!0,this.#l.sats=i}),this.#r.placeholder=n.comment,this.#r.setAttribute("aria-label",n.comment),this.#c=new En({...e,logIn:e.logIn?()=>this.#R():void 0}),this.#s=d("div",{class:"card draft"},d("div",{class:"card-top"},this.#c.element,this.#l.element),this.#r),this.#u.append(n.anonymous),this.#o.checked=e.anonymous,this.#o.addEventListener("change",()=>this.#A()),this.#m.addEventListener("change",()=>this.#A()),this.#r.addEventListener("input",()=>this.#O()),this.#g=d("div",{class:"fields"},this.#s,this.#d.element,this.#u,this.#f),this.element=d("form",{class:"send-view",noValidate:!0},e.about,this.#g,this.#p,this.#y,d("div",{class:"fine"},this.#h,this.#x)),this.element.addEventListener("input",()=>this.#T=!0),this.element.addEventListener("submit",i=>{i.preventDefault(),this.#P()}),this.#l.sats=Gn,this.refresh()}async#P(){if(this.#y.disabled)return;let e=this.#B();e&&(this.#w=!0,this.#p.textContent="",this.#A(),await this.#e.onSubmit(e),this.#w=!1,this.#C=void 0,this.#A(),this.#p.textContent&&this.#y.focus())}async#R(){if(!this.#e.logIn)return;let e=this.#e.account()?.pubkey;await this.#e.logIn();let n=this.#e.account()?.pubkey;n&&n!==e&&!this.#w&&(this.#o.checked=!1),this.refresh(),this.#A()}refresh(){if(this.#w)return;let e=!!(this.#e.account()??(this.#e.allowExtension&&window.nostr));if(e===this.#k){this.#c.update(this.#N);return}this.#k=e,e&&this.#T&&(this.#o.checked=!0),this.#u.hidden=!e,this.#A()}showProgress(e){this.#C=e,this.#A()}showExtension(e){this.#c.showExtension(e)}reset(){this.#l.sats=Gn,this.#r.value="",this.#r.style.height="",this.#T=!1}setRecipient(e){this.#S=e,this.#t.href=`https://njump.me/${e}`}setProfile(e){this.#t.classList.remove("skeleton"),this.#t.textContent=e.name??this.#i.nameless,this.#t.title=e.name??"",Q(this.#n,e.picture)}setProvider(e){this.#E=e,this.#a.textContent=e?.label??"",e&&(this.#p.textContent=""),this.#A()}showSplit(e){this.#h.textContent=this.#i.split(e),this.#h.hidden=!1}awaitCheck(){this.#L=!0,this.#A()}setDoubt(e){let{doubts:n,confirmContact:i}=this.#i;if(this.#L=!1,e!==this.#v&&(this.#m.checked=!1),this.#v=e,this.#f.hidden=!e,e){let r=d("label",{class:"check"},this.#m,i);this.#f.replaceChildren(d("p",{},n[e]),r)}this.#A()}focus(){return window.matchMedia("(hover: hover) and (pointer: fine)").matches?(this.#l.input.select(),this.#l.input.focus(),!0):!1}showError(e){this.#t.classList.remove("skeleton"),this.#t.textContent==="..."&&(this.#t.textContent=this.#S?this.#i.nameless:""),!this.#E&&this.#S&&(this.#a.textContent=xe(this.#S)),this.#p.textContent=e}clearError(){this.#p.textContent=""}#B(){let{sats:e}=this.#l,{minMsats:n,maxMsats:i}=this.#E??{minMsats:1e3,maxMsats:1/0};if(!Number.isInteger(e)||!Number.isSafeInteger(e*1e3)||e<1){this.showError(this.#i.wholeSats);return}if(e*1e3<n||e*1e3>i){let r=K(Math.ceil(n/1e3)),o=K(Math.floor(i/1e3));this.showError(this.#i.range(r,o));return}return{msats:e*1e3,comment:this.#r.value.trim(),anonymous:this.#N}}get#N(){return!this.#k||this.#o.checked}#O(){this.#r.clientWidth!==0&&(this.#r.style.height="auto",this.#r.style.height=`${this.#r.scrollHeight}px`)}#A(){let{sats:e}=this.#l;this.#d.show(e),this.#s.className=["card draft",...Ye(e,this.#e.amountColors)].join(" "),this.#O();let n=!this.#f.hidden&&!this.#m.checked;this.#y.disabled=this.#w||!this.#E||this.#L||n,this.#y.classList.toggle("busy",this.#w),this.#g.inert=this.#w;let{gettingInvoice:i,checkingRecipient:r,zapAmount:o,zap:s,publicNamed:a,publicAnonymous:c}=this.#i;this.#c.update(this.#N);let l=this.#N?c:a;this.#x.textContent!==l&&(this.#x.textContent=l);let h=e>0?o(K(e)):s,u=this.#L&&this.#E!==void 0;this.#b.textContent=this.#w?this.#C??i:u?r:h}};var Yo=/^[0-9a-f]{64}$/i,Sn,ht=class{#e=new AbortController;#i=d("div");#n;#t=d("button",{type:"button",class:"back-button"},No());#a=d("button",{type:"button",class:"zap-button wide"},_e());#c=d("h2",{id:"title"});#l=d("p",{class:"notice",role:"status"});#r;#s;#d;#o;#u;#m;#f;#g;#p;#b;#y;#h;#x;#v;#L;#E;#S;#w;#C=0;#k;#T;#P=!1;#R;#B;#N=!1;constructor(e,{place:n=document.body,onReceipt:i}={}){let r=this.#m=e.to?oe(e.to):void 0,o=we(e.target),s=e.signer?.pubkey;if(s!==void 0&&!Yo.test(s))throw new Error("Invalid signer pubkey");let{client:a,profiles:c,cache:l}=Z(),{signal:h}=this.#e,u=nt(e.lang),p=this.#d=G(u),f=e.theme??ct(n);Sn?.close(),this.#v=e.signer?{pubkey:s?.toLowerCase(),signEvent:E=>e.signer.signEvent(E)}:void 0,this.#L=!this.#v&&e.login!==!1;let m=this.#L?ln():void 0;m&&(m.look={language:u,theme:f});let g=pl(e.target,r),b=st(e.target,r),v=D(e.relays??[]);this.#o=v.length>0?v:ie,this.#u=g?$t(g.receiptFilter,v,r):void 0;let S=this.#u?l.getFeed(this.#u,3e5):void 0;this.#R=S,this.#B=this.#o.some(E=>!S?.relays.includes(E)),this.#g=Promise.resolve(this.#o);let B=e.amountColors??!0;this.#p=new it(a,b,this.#o,E=>{this.#q(E),i?.(E)},S);let ae=o.type==="profile"?new Ie(a,this.#o,h,l):void 0;this.#y=new wn({feed:this.#p,profiles:c,relays:v,references:ae,checkNames:!0,amountColors:B,text:p,language:u,signal:h,onPageLoaded:()=>this.#U()}),this.#h=new An({text:p,anonymous:e.anonymous??!1,amountColors:B,profiles:c,relays:v,signal:h,account:()=>this.#M(),allowExtension:!this.#v,logIn:m?()=>m.open((this.#T=new AbortController).signal):void 0,onSubmit:E=>this.#_(E),about:this.#O(e.heading,o,r!==void 0)});let ue=e.signer?.getPublicKey;if(this.#v&&!this.#v.pubkey&&ue){let E=this.#v;Promise.resolve().then(()=>ue.call(e.signer)).then(V=>{h.aborted||E.pubkey||typeof V!="string"||!Yo.test(V)||(E.pubkey=V.toLowerCase(),this.#h.refresh())},()=>{})}r&&o.type==="relay"&&this.#h.awaitCheck(),this.#x=new gn(p,B,()=>{this.#I("list"),this.#h.reset(),this.#H(p.sent),this.#D()}),e.profile&&e.profile.kind===0&&c.offer(e.profile),this.#b=new Me({client:a,profiles:c,cache:l,target:b,event:e.event,pubkey:r,relays:v,force:!0,signal:h,listener:{onPubkey:E=>{this.#f=E,this.#h.setRecipient($(E))},onProfile:E=>this.#h.setProfile(E),onProvider:(E,V)=>{this.#h.setProvider(E),this.#y.setPayee(E&&{pubkey:V,signer:E.nostrPubkey}),E&&this.#U()},onRelayList:(E,V)=>{if(v.length>0)return;let P=cn(E);this.#g=ho(a,V,P,h),this.#p.addRelays(P)&&(this.#P?this.#y.resume():this.#B=!0),ae?.addRelays($e(E))},onSplit:E=>this.#h.showSplit(E),onDoubt:E=>this.#h.setDoubt(E),onError:E=>{this.#h.setProvider(void 0),this.#h.showError(Se(E,p)),this.#y.setPayee(null)}}}),this.#r={list:d("div",{class:"view"},this.#y.element,d("div",{class:"footer"},this.#a)),send:d("div",{class:"view"},this.#h.element),invoice:d("div",{class:"view"},this.#x.element)};for(let E of Object.values(this.#r))E.tabIndex=-1;let ve=p.titleTo(o.label);this.#s={list:{title:e.heading?.trim()||p.received,below:d("p",{class:"zapped"},Xo(o))},send:{title:ve,isHidden:!0,below:this.#h.recipient},invoice:{title:p.payment,below:d("p",{class:"zapped"},ve)}},this.#n=this.#A(f,u),We(this.#n,e.color),this.#I(e.view??"send"),this.#S=setInterval(()=>this.#h.refresh(),300),this.#L&&h.addEventListener("abort",Ge(()=>this.#h.refresh())),Sn=this,document.body.append(this.#i),this.#n.showModal(),this.#D(),this.#r.list.hidden||this.#Z()}close(){this.#n.close(),this.#$()}#O(e,n,i){let r=e?.trim(),o=n.type==="profile"&&!i;if(!(!r&&o))return d("div",{class:"about"},r?d("strong",{},r):void 0,o?void 0:d("p",{class:"zapped"},Xo(n,this.#d.titleTo(n.label))))}#A(e,n){let i=d("button",{type:"button",class:"close-button",label:this.#d.close},Po());this.#t.setAttribute("aria-label",this.#d.back),this.#a.append(this.#d.zap);let r=d("dialog",{class:`look dialog ${e}`,lang:n},d("header",{},this.#t,d("div",{class:"heading"},this.#c,...Object.values(this.#s).map(({below:l})=>l)),i),this.#l,...Object.values(this.#r));r.setAttribute("aria-labelledby","title"),this.#i.attachShadow({mode:"open"}).append(d("style",{},at+hn+Ro),r);let{signal:o}=this.#e;i.addEventListener("click",()=>this.close()),this.#t.addEventListener("click",()=>{this.#C++,this.#k?.abort(),this.#T?.abort(),this.#I(this.#r.invoice.hidden?"list":"send"),this.#D()}),this.#a.addEventListener("click",()=>{this.#b.retry()&&this.#h.clearError(),this.#I("send"),this.#D()});let s=performance.now(),a=!1;r.addEventListener("pointerdown",l=>{a=l.target===r&&performance.now()-s>500}),r.addEventListener("click",l=>{l.target===r&&a&&this.close()}),r.addEventListener("close",()=>this.#$()),window.addEventListener("popstate",()=>this.close(),{signal:o});let c=0;return document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?c=Date.now():this.#N&&this.#p.listen({reconnect:Date.now()-c>3e3})},{signal:o}),r}#I(e){for(let[r,o]of Object.entries(this.#r))o.hidden=r!==e;for(let[r,{below:o}]of Object.entries(this.#s))o.hidden=r!==e;let{title:n,isHidden:i}=this.#s[e];this.#c.textContent=n,this.#c.className=`dialog-title${i?" said":""}`,this.#n.classList.toggle("is-list",e==="list"),this.#t.hidden=e==="list",e!=="list"&&this.#H(""),e!=="invoice"&&this.#x.clear(),e==="list"&&this.#n.open&&this.#Z()}#Z(){if(this.#P)return;this.#P=!0;let e=this.#R;for(let i of e?.receipts??[])this.#y.add(i);let n=e&&!this.#B&&(e.isDone||e.receipts.length>0);this.#y.start(n?{seeded:!0,isDone:e.isDone}:void 0),this.#N||(this.#N=!0,this.#p.listen(e?{since:Math.floor(e.cachedAt/1e3)-Si}:void 0))}#H(e){this.#l.textContent=e}#U(){if(!this.#u||!this.#P)return;let e=this.#p.snapshot();e&&Z().cache.setFeed(this.#u,{...e,recipient:this.#f??this.#m})}#z(e){this.#E=e,clearInterval(this.#w),e&&(this.#N=!0),this.#p.expectFrom(e?.recipient),e&&(this.#w=setInterval(()=>this.#p.listen(),1e4))}#M(){return this.#v??(this.#L?ne():void 0)}async#_({msats:e,comment:n,anonymous:i}){let r=++this.#C;this.#T?.abort();let o=this.#M(),s=()=>r!==this.#C||this.#e.signal.aborted;try{let{target:a,pubkey:c,provider:l}=await this.#b.settled(),h=await this.#g;if(s())return;let u=async m=>{let g=oo({target:a,recipient:c,address:m,kind:this.#b.event?.kind??a.kind,msats:e,comment:n,relays:h,lnurl:l.lnurl});if(!i&&!this.#v&&this.#M()?.pubkey!==o?.pubkey)throw new L("notSigned");let b;if(i)b=so(g);else{this.#h.showProgress(o?.waiting?.());let{signal:v}=this.#k=new AbortController,S=new Promise(B=>v.addEventListener("abort",()=>B(void 0)));b=await Promise.race([ao(g,o,v),S]),b&&!o&&this.#h.showExtension(b.pubkey),b&&this.#v&&!this.#v.pubkey&&(this.#v.pubkey=b.pubkey,this.#h.refresh())}if(!(!b||s()))return this.#h.showProgress(void 0),io(l,b,e)},p=!!(a.strictAddress&&Qr(l)),f;try{f=await u(p?a.strictAddress:a.address)}catch(m){if(m instanceof L&&m.code==="notAZap"&&!p&&a.strictAddress&&!s())f=await u(a.strictAddress),f&&eo(l);else throw m}if(!f||s())return;this.#z({bolt11:f.toLowerCase(),providerKey:l.nostrPubkey,recipient:c}),this.#I("invoice"),this.#x.show({bolt11:f,msats:e,payee:l.label}),this.#D()}catch(a){s()||this.#h.showError(Se(a,this.#d))}}#q(e){this.#u&&Z().cache.addReceipt(this.#u,e),this.#y.add(e);let n=this.#E;!n||e.invoice!==n.bolt11||e.signer!==n.providerKey||(this.#z(void 0),this.#I("list"),this.#h.reset(),this.#H(this.#d.arrived),this.#y.highlight(e),this.#D())}#D(){!this.#r.send.hidden&&this.#h.focus()||(this.#r.list.hidden?Object.values(this.#r).find(e=>!e.hidden)?.focus():this.#y.element.focus())}#$(){this.#e.signal.aborted||(Sn===this&&(Sn=void 0),clearInterval(this.#w),clearInterval(this.#S),this.#x.clear(),this.#e.abort(),this.#k?.abort(),this.#T?.abort(),this.#p.close(),this.#i.remove())}};function Xo({label:t,link:e},n=t){return d("a",{href:e,target:"_blank",rel:"noopener noreferrer",title:t},n)}function pl(t,e){if(!(/^wss?:/i.test(t.trim())&&!e))try{return be(t,e)}catch{return}}var kn=`/* The widget in somebody else's page. It takes that page's font and text color. */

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
`;var ut=class{#e;#i=new Map;#n=d("ul",{class:"cards",hidden:!0});#t=d("div",{class:"waiting"},d("span"),d("span"));#a=d("p",{hidden:!0});#c=d("span");#l=Mo();#r=d("button",{type:"button",class:"more",hidden:!0,onclick:()=>this.#f()},this.#c,this.#l);#s;#d=d("p",{class:"said",role:"status"});element;#o=5;#u;#m;constructor(e){this.#e=e;let{text:n}=e.card;this.#n.setAttribute("aria-label",n.received),this.#n.setAttribute("role","list"),this.#s=d("button",{type:"button",class:"more quiet",hidden:!0,onclick:()=>e.onOpen()},n.openUnverified),this.element=d("div",{},this.#n,this.#t,d("div",{class:"list-foot"},this.#a,this.#r,this.#s),this.#d)}get limit(){return this.#o}update(e){this.#u=e;let{text:n}=this.#e.card,{verified:i,hasUnverified:r,state:o,failure:s}=e,a=i.slice(0,this.#o);this.#g(a);let c=o==="unreachable"||o==="failed",l=o==="unreachable"?n.unreachable:o==="failed"?s:"";this.#n.hidden=a.length===0,this.#t.hidden=a.length>0,o==="loading"?(this.#t.className="waiting",this.#t.replaceChildren(d("span"),d("span"))):a.length>0?this.#t.replaceChildren():c||r?(this.#t.className="message",this.#t.replaceChildren(c?l:n.noneVerified)):this.#t.className!=="empty"&&(this.#t.className="empty",this.#t.replaceChildren(yn(),d("div",{},...bn(n)))),this.#a.hidden=!c||a.length===0,this.#a.textContent=this.#a.hidden?"":l;let h=o==="loading",u=this.#r.matches(":focus"),p=o==="unreachable";if(h||(this.#r.hidden=!(p||o==="more"||i.length>a.length)),this.#r.setAttribute("aria-disabled",String(h)),this.#c.textContent=h?n.loading:p?n.retry:n.more,this.#l.toggleAttribute("hidden",h||p),this.#s.hidden=!r||!this.#r.hidden&&a.length>0,h||this.#m===void 0)return;let f=this.#n.children[this.#m];this.#m=void 0,this.#d.textContent=n.showing(a.length),u&&this.#r.hidden&&(f?.querySelector("a")??this.#s).focus()}#f(){let e=this.#u;if(!e||e.state==="loading")return;this.#m=this.#n.childElementCount;let{verified:n,state:i}=e;if(i==="unreachable")return this.#e.onMore();this.#o=Math.min(this.#o,n.length)+10,n.length>this.#o||i==="end"?this.update(e):this.#e.onMore()}#g(e){let n=e.map(i=>this.#i.get(i.id)??this.#p(i));for(let[i,{element:r}]of n.entries()){let o=this.#n.children[i];o!==r&&this.#n.insertBefore(r,o??null)}for(;this.#n.childElementCount>n.length;)this.#n.lastElementChild.remove()}#p(e){let n=new lt(e,this.#e.card);return n.setVerified(!0),this.#i.set(e.id,n),n}};var ft=class{limit=10;element;#e;#i=new Map;constructor(e,n){this.#e=e,this.element=d("button",{type:"button",class:"supporters",hidden:!0,onclick:n})}update({verified:e}){this.element.replaceChildren(...e.slice(0,this.limit).map(n=>this.#n(n)),d("span",{class:"said"},this.#e.text.openList)),this.element.hidden=e.length===0}#n({id:e,sender:n,msats:i}){let r=this.#i.get(e);if(r)return r;let{profiles:o,relays:s,amountColors:a,text:c,signal:l}=this.#e,h=se(24),u=a&&vt.find(([m])=>i/1e3>=m)?.[1],p=d("span",{class:`chip ${u||""}`},h,Ki(i),d("span",{class:"said"}," sats")),f=m=>{h.alt=m,p.title=m};if(f(n?c.nameless:c.anonymousSender),n){let m=o.watch(n,g=>{f(g.name??c.nameless),Q(h,g.picture)});l.addEventListener("abort",m),o.load(n,s,{fast:!0,preferRelays:s.length>0})}return this.#i.set(e,p),p}};function Jo(){customElements.get(pe)||customElements.define(pe,class extends HTMLElement{static observedAttributes=Yi;#e;#i=!1;connectedCallback(){this.#n()}open(t){return this.#i&&this.#t(),this.#e?.open(t)}disconnectedCallback(){this.#n()}attributeChangedCallback(){this.#n()}#n(){this.#i||(this.#i=!0,queueMicrotask(()=>{this.#i&&this.#t()}))}#t(){if(this.#i=!1,this.#e?.close(),this.#e=void 0,!!this.isConnected)try{let t=this.shadowRoot??this.attachShadow({mode:"open"});this.#e=new zi(this,t,_t(this))}catch(t){console.error("[anyzap]",t)}}})}var zi=class{#e;#i;#n;#t;#a=new AbortController;#c;#l;#r;#s;#d;#o;#u;#m;#f;#g=[];#p=!1;#b=!1;#y;#h=[];#x;#v=()=>{};#L=new Promise(e=>this.#v=e);#E="loading";#S="";#w=!1;#C;#k=!1;constructor(e,n,i){this.#e=e,this.#i=i,this.#n=nt(i.lang);let r=this.#t=G(this.#n);this.#r=D(i.relays??[]),this.#l=this.#r.length>0?this.#r:ie;let o=e.getAttribute("show"),s=o==="row",a=this.#P(s?r.zapShort:r.zap,o==="button"?i.view:"send"),c=()=>{this.open("list")},l=d("div",{lang:this.#n});o==="button"?l.append(a):s?(this.#c=new ft(this.#R(),c),l.append(d("div",{class:"row"},this.#c.element,a))):(this.#c=new ut({card:this.#R(),onMore:()=>{this.#H()},onOpen:c}),l.append(d("div",{class:"list-head"},d("strong",{},r.received),a),this.#c.element));let h=()=>l.className=`look ${this.#T}${i.theme?" is-named":""}`;h(),l.append(un(h)),We(l,i.color),n.replaceChildren(d("style",{},at+hn+kn),l),this.#c&&this.#B()}close(){this.#a.abort()}open(e=this.#i.view){return new ht({...this.#i,view:e},{place:this.#e,onReceipt:n=>this.#U(n)})}get#T(){return this.#i.theme??ct(this.#e)}#P(e,n){let i=d("slot"),r=d("span",{},e),o=_e(),s=()=>{let a=this.#e.textContent?.trim();r.hidden=!!a,o.toggleAttribute("hidden",!!a?.includes("\u26A1"))};return i.addEventListener("slotchange",s),s(),d("button",{type:"button",class:"zap-button",onclick:()=>{this.open(n)}},o,r,i)}#R(){let{client:e,profiles:n,cache:i}=Z(),{signal:r}=this.#a;return we(this.#i.target).type==="profile"&&(this.#s=new Ie(e,this.#l,r,i)),{profiles:n,relays:this.#r,references:this.#s,checkNames:!1,amountColors:this.#i.amountColors??!0,text:this.#t,language:this.#n,signal:r}}#B(){let e=new IntersectionObserver(n=>{n.some(i=>i.isIntersecting)&&(e.disconnect(),this.#N())},{rootMargin:"200px"});e.observe(this.#e),this.#a.signal.addEventListener("abort",()=>e.disconnect())}#N(){let{profiles:e,cache:n}=Z(),{target:i,to:r}=this.#i,o=this.#u=r?oe(r):void 0,s=El(i,o);this.#m=st(i,o),this.#o=s?$t(s.receiptFilter,this.#r,o):void 0;let a=this.#o?n.getFeed(this.#o,864e5):void 0;if(a){this.#h.push(...a.receipts),this.#h.sort((m,g)=>g.createdAt-m.createdAt);let c=o??a.recipient??(s&&s.type!=="event"?s.pubkey:void 0),l=c?e.get(c):void 0,h=l?Rt(l):void 0,u=h?to(h,n):void 0,p=c&&u?{pubkey:c,signer:u.nostrPubkey}:void 0;if(Date.now()-a.cachedAt<3e5){if(this.#f=a,p){this.#x=p,this.#v(),this.#E=a.isDone?"end":"more",this.#w=!0,this.#M();return}this.#y=a.isDone?"end":"more",this.#A();return}p&&(this.#x=p,this.#v(),this.#w=!0,this.#b=!0,this.#M())}this.#O(),this.#A(),this.#H()}#O(e){if(this.#d)return this.#d;let{client:n}=Z(),i=this.#d=new it(n,this.#m,this.#l,r=>this.#U(r),e);return this.#a.signal.addEventListener("abort",()=>i.close()),i.addRelays(this.#g),i}#A(){if(this.#p)return;this.#p=!0;let{client:e,profiles:n,cache:i}=Z(),{signal:r}=this.#a,o=this.#r.length>0;new Me({client:e,profiles:n,cache:i,target:this.#m,pubkey:this.#u,relays:this.#r,force:!1,fast:o,preferRelays:o,signal:r,listener:{onProvider:(s,a)=>{s&&this.#I({pubkey:a,signer:s.nostrPubkey})},onRelayList:s=>{this.#r.length>0||(this.#s?.addRelays($e(s)),this.#g=cn(s),this.#d?.addRelays(this.#g)&&(this.#E==="loading"?this.#k=!0:this.#H()))},onError:()=>this.#I(null)}})}#I(e){this.#x=e,this.#v(),this.#y!==void 0&&(this.#E=this.#y,this.#y=void 0,this.#w=!0),e&&this.#Z(),this.#M()}#Z(){if(!this.#o||!this.#d||this.#E!=="more"&&this.#E!=="end")return;let e=this.#d.snapshot();e&&Z().cache.setFeed(this.#o,{...e,recipient:this.#x?.pubkey??this.#u})}async#H(){let e=this.#d??this.#O(this.#f);this.#f=void 0,this.#y=void 0,this.#A();let{signal:n}=this.#a;this.#E="loading",this.#M();let i="more";for(let o=0;o<3&&this.#z.length<=this.#c.limit;o++){if(this.#k=!1,i=await e.loadMore().catch(s=>(this.#S=Se(s,this.#t),"failed")),this.#h.length>0&&await this.#L,n.aborted)return;if(!this.#k&&(i!=="more"||!this.#x))break}let r=i==="end"&&this.#k?"more":i;this.#E=r==="unreachable"&&this.#b&&this.#h.length>0&&this.#x?"more":r,this.#w=!0,this.#Z(),this.#M()}#U(e){let n=({id:i,signer:r,invoice:o})=>i===e.id||r===e.signer&&o===e.invoice;this.#a.signal.aborted||this.#h.some(n)||(this.#h.push(e),this.#h.sort((i,r)=>r.createdAt-i.createdAt),this.#o&&Z().cache.addReceipt(this.#o,e),this.#M())}get#z(){let e=this.#x;return e?this.#h.filter(n=>rn(n,e)):[]}#M(){let e=this.#z;if(!this.#w){if(e.length===0||this.#C)return;this.#C=setTimeout(()=>{this.#w=!0,this.#M()},1500),this.#a.signal.addEventListener("abort",()=>clearTimeout(this.#C));return}this.#c?.update({verified:e,hasUnverified:this.#x!==void 0&&e.length<this.#h.length,state:this.#E,failure:this.#S})}};function El(t,e){if(!(/^wss?:/i.test(t.trim())&&!e))try{return be(t,e)}catch{return}}var Qo=Symbol.for("anyzap");function Al(t){let e=t.composedPath().find(n=>n instanceof Element&&Xi(n));if(e)try{new ht(_t(e),{place:e.parentElement??document.body}),t.preventDefault()}catch(n){console.error("[anyzap]",n)}}function Sl(){if(typeof document>"u")return;let t=document;t[Qo]||(t[Qo]=!0,document.addEventListener("click",Al,{capture:!0}),Jo())}Sl();var kl={otherLanguage:"English",login:"\u30ED\u30B0\u30A4\u30F3",retryLogin:"\u3082\u3046\u4E00\u5EA6\u8A66\u3059",account:t=>t?`\u30A2\u30AB\u30A6\u30F3\u30C8: ${t}`:"\u30A2\u30AB\u30A6\u30F3\u30C8",headline:[["\u4F55\u306B\u3067\u3082"],["Zap\u3067\u304D\u308B","\u30DC\u30BF\u30F3\u3092\u4F5C\u308B\u3002"]],tagline:"ID\u304BURL\u3092\u5165\u308C\u308B\u3068\u3001\u57CB\u3081\u8FBC\u307F\u30B3\u30FC\u30C9\u3068\u30EA\u30F3\u30AF\u304C\u3067\u304D\u307E\u3059\u3002\u30ED\u30B0\u30A4\u30F3\u4E0D\u8981\u3002",source:"GitHub\u3067\u898B\u308B",readme:"\u8A73\u3057\u3044\u4F7F\u3044\u65B9",what:"\u4F55\u306BZap\u3067\u304D\u308B\u3088\u3046\u306B\u3057\u307E\u3059\u304B\uFF1F",whatHint:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3001\u6295\u7A3F\u3001\u8A18\u4E8B\u3001Web\u30DA\u30FC\u30B8\u3001\u30EA\u30EC\u30FC\u306E\u3069\u308C\u3067\u3082\u3001ID\u304BURL\u3092\u305D\u306E\u307E\u307E\u8CBC\u3063\u3066\u304F\u3060\u3055\u3044\u3002",whatLabel:"\u5BFE\u8C61\u306EID\u304BURL",mine:"\u62E1\u5F35\u6A5F\u80FD\u304B\u3089\u81EA\u5206\u306E\u516C\u958B\u9375\u3092\u5165\u308C\u308B",myAccount:"\u81EA\u5206\u306E\u516C\u958B\u9375\u3092\u5165\u308C\u308B",noKey:"\u62E1\u5F35\u6A5F\u80FD\u304B\u3089\u516C\u958B\u9375\u3092\u8AAD\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002",recognized:{profile:"Nostr\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002",event:"Nostr\u306E\u6295\u7A3F\u3067\u3059\u3002",address:"Nostr\u306E\u8A18\u4E8B\u306A\u3069\u3067\u3059\u3002",page:"Web\u30DA\u30FC\u30B8\u3067\u3059\u3002",relay:"Nostr\u306E\u30EA\u30EC\u30FC\u3067\u3059\u3002"},readAs:{profile:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3068\u3057\u3066\u6271\u3046",event:"\u6295\u7A3F\u3068\u3057\u3066\u6271\u3046",address:"\u8A18\u4E8B\u3068\u3057\u3066\u6271\u3046",page:"Web\u30DA\u30FC\u30B8\u3068\u3057\u3066\u6271\u3046",relay:"\u30EA\u30EC\u30FC\u3068\u3057\u3066\u6271\u3046"},looking:"\u540D\u524D\u3092\u8ABF\u3079\u3066\u3044\u307E\u3059...",nameNotFound:"\u3053\u306E\u540D\u524D\u306ENostr\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002npub\u3092\u8CBC\u3063\u3066\u307F\u3066\u304F\u3060\u3055\u3044\u3002",unknown:"\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002npub\u3001note\u3001nevent\u3001naddr\u3001Web\u30DA\u30FC\u30B8\u3084\u30EA\u30EC\u30FC\u306E\u30A2\u30C9\u30EC\u30B9\u3092\u8CBC\u308C\u307E\u3059\u3002",secret:"\u305D\u308C\u306F\u79D8\u5BC6\u9375\u3067\u3059\u3002\u5165\u529B\u6B04\u304B\u3089\u6D88\u3057\u307E\u3057\u305F\u3002\u3069\u3053\u306B\u3082\u9001\u3063\u3066\u3044\u307E\u305B\u3093\u304C\u3001\u79D8\u5BC6\u9375\u306F\u3069\u306E\u30B5\u30A4\u30C8\u306B\u3082\u8CBC\u3089\u306A\u3044\u3067\u304F\u3060\u3055\u3044\u3002\u4F7F\u3046\u306E\u306Fnpub\u3067\u59CB\u307E\u308B\u516C\u958B\u9375\u3067\u3059\u3002",pageScope:"\u3069\u306E\u30DA\u30FC\u30B8\u3078\u306EZap\u306B\u3057\u307E\u3059\u304B\uFF1F",accountScope:"\u4F55\u3078\u306EZap\u306B\u3057\u307E\u3059\u304B\uFF1F",thisPage:"\u4E0A\u306B\u5165\u308C\u305FURL",thisAccount:"\u4E0A\u306B\u5165\u308C\u305F\u30A2\u30AB\u30A6\u30F3\u30C8",eachPage:"\u30B3\u30FC\u30C9\u3092\u8CBC\u3063\u305F\u305D\u308C\u305E\u308C\u306E\u30DA\u30FC\u30B8\uFF08\u30D6\u30ED\u30B0\u5411\u3051\uFF09",eachPageHint:"\u30D6\u30ED\u30B0\u306E\u30C6\u30F3\u30D7\u30EC\u30FC\u30C8\u306B1\u56DE\u8CBC\u308C\u3070\u3001\u8A18\u4E8B\u3054\u3068\u306B\u96C6\u307E\u308A\u307E\u3059\u3002",who:"\u3060\u308C\u304C\u53D7\u3051\u53D6\u308A\u307E\u3059\u304B\uFF1F",whoStart:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3084\u6295\u7A3F\u3078\u306EZap\u306A\u3089\u3001\u7A7A\u306E\u307E\u307E\u3067\u6301\u3061\u4E3B\u306B\u5C4A\u304D\u307E\u3059\u3002Web\u30DA\u30FC\u30B8\u306E\u5834\u5408\u306F\u5FC5\u305A\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoOwner:"\u7A7A\u306E\u307E\u307E\u306A\u3089\u3001\u5BFE\u8C61\u306E\u6301\u3061\u4E3B\u306B\u5C4A\u304D\u307E\u3059\u3002\u5225\u306E\u4EBA\u304C\u53D7\u3051\u53D6\u308B\u3068\u304D\u3060\u3051\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoNeeded:"\u3053\u306E\u30DA\u30FC\u30B8\u3078\u306EZap\u3092\u53D7\u3051\u53D6\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoRelay:"\u7A7A\u306E\u307E\u307E\u306A\u3089\u3001\u30EA\u30EC\u30FC\u304C\u516C\u958B\u3057\u3066\u3044\u308B\u9023\u7D61\u5148\u304C\u5019\u88DC\u306B\u306A\u308A\u307E\u3059\u3002",relayNobody:"\u30EA\u30EC\u30FC\u304B\u3089\u306F\u7BA1\u7406\u8005\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u5206\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002Zap\u3092\u53D7\u3051\u53D6\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoLabel:"\u53D7\u3051\u53D6\u308B\u4EBA\u306E\u516C\u958B\u9375\uFF08npub\uFF09",needed:"\u5FC5\u9808",optional:"\u4EFB\u610F",notAccount:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002npub\u304B\u3001\u540D\u524D@\u30C9\u30E1\u30A4\u30F3\u306E\u5F62\u3067\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",checking:"Zap\u3092\u53D7\u3051\u53D6\u308C\u308B\u304B\u78BA\u8A8D\u3057\u3066\u3044\u307E\u3059...",ready:"Zap\u3092\u53D7\u3051\u53D6\u308C\u307E\u3059\u3002",notReady:"\u3053\u306E\u307E\u307E\u3067\u306FZap\u3092\u53D7\u3051\u53D6\u308C\u307E\u305B\u3093\u3002",fixAddress:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u306E\u6301\u3061\u4E3B\u304C\u3001\u81EA\u5206\u306ENostr\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u306BZap\u5BFE\u5FDC\u306ELightning\u30A2\u30C9\u30EC\u30B9\u3092\u8A2D\u5B9A\u3059\u308B\u3068\u3001\u53D7\u3051\u53D6\u308C\u308B\u3088\u3046\u306B\u306A\u308A\u307E\u3059\u3002",contact:"\u30EA\u30EC\u30FC\u304C\u9023\u7D61\u5148\u3068\u3057\u3066\u516C\u958B\u3057\u3066\u3044\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002\u53D7\u53D6\u4EBA\u306B\u3057\u306A\u3044\u5834\u5408\u3001\u9001\u308B\u4EBA\u306B\u6BCE\u56DE\u78BA\u8A8D\u3057\u3066\u3082\u3089\u3044\u307E\u3059\u3002",adopt:"\u3053\u306E\u4EBA\u3092\u53D7\u53D6\u4EBA\u306B\u3059\u308B",otherAdmin:"\u30EA\u30EC\u30FC\u304C\u516C\u958B\u3057\u3066\u3044\u308B\u7BA1\u7406\u8005\u3068\u306F\u5225\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002\u9001\u308B\u4EBA\u306B\u306F\u305D\u306E\u3053\u3068\u3092\u4F1D\u3048\u3001\u78BA\u8A8D\u3057\u3066\u3082\u3089\u3044\u307E\u3059\u3002",unknownAdmin:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u30EA\u30EC\u30FC\u306E\u7BA1\u7406\u8005\u304B\u3069\u3046\u304B\u3092\u78BA\u304B\u3081\u3089\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u9001\u308B\u4EBA\u306B\u306F\u305D\u306E\u3053\u3068\u3092\u4F1D\u3048\u3001\u78BA\u8A8D\u3057\u3066\u3082\u3089\u3044\u307E\u3059\u3002",look:"\u3069\u3046\u898B\u305B\u307E\u3059\u304B\uFF1F",shows:{list:"\u7E26\u306E\u4E00\u89A7",row:"1\u884C\u306B\u4E26\u3079\u308B",button:"\u30DC\u30BF\u30F3\u3060\u3051"},showHints:{list:"\u5C4A\u3044\u305FZap\u304C\u3001\u30DA\u30FC\u30B8\u306E\u4E2D\u306B\u7E26\u306B\u4E26\u3073\u307E\u3059\u3002",row:"\u4E26\u3093\u3060Zap\u3092\u62BC\u3059\u3068\u3001\u4E00\u89A7\u304C\u30C0\u30A4\u30A2\u30ED\u30B0\u3067\u958B\u304D\u307E\u3059\u3002",button:"\u62BC\u3059\u3068\u3001\u9001\u308B\u753B\u9762\u304C\u30C0\u30A4\u30A2\u30ED\u30B0\u3067\u958B\u304D\u307E\u3059\u3002\u5C4A\u3044\u305FZap\u306E\u4E00\u89A7\u3082\u898B\u3089\u308C\u307E\u3059\u3002"},label:"\u30DC\u30BF\u30F3\u306E\u6587\u5B57",labelHint:(t,e)=>`${e}\u6587\u5B57\u307E\u3067\u3002\u7A7A\u306E\u307E\u307E\u306A\u3089\u300C${t}\u300D\u306B\u306A\u308A\u307E\u3059\u3002`,color:"\u30DC\u30BF\u30F3\u306E\u8272",colorHint:"\u9078\u3070\u306A\u3051\u308C\u3070\u3001\u8CBC\u3063\u305F\u30DA\u30FC\u30B8\u306B\u5408\u308F\u305B\u3066\u9ED2\u304B\u767D\u306B\u306A\u308A\u307E\u3059\u3002",standard:"\u6A19\u6E96\u306B\u623B\u3059",preview:"\u30D7\u30EC\u30D3\u30E5\u30FC",lightPage:"\u660E\u308B\u3044\u30DA\u30FC\u30B8",darkPage:"\u6697\u3044\u30DA\u30FC\u30B8",sample:"\u898B\u672C\u3067\u3059\u30021\u30682\u304C\u6C7A\u307E\u308B\u3068\u3001\u3053\u3053\u306B\u672C\u7269\u304C\u51FA\u307E\u3059\u3002",resultWaiting:"1\u30682\u304C\u6C7A\u307E\u308B\u3068\u3001\u3053\u3053\u306B\u30B3\u30FC\u30C9\u3068\u30EA\u30F3\u30AF\u304C\u51FA\u307E\u3059\u3002",previewHint:"\u672C\u7269\u306E\u30A6\u30A3\u30B8\u30A7\u30C3\u30C8\u3067\u3059\u3002\u652F\u6255\u3046\u3068\u5B9F\u969B\u306B\u5C4A\u304D\u307E\u3059\u3002",previewScope:"\u30D7\u30EC\u30D3\u30E5\u30FC\u3068\u30EA\u30F3\u30AF\u306F\u30011\u3067\u5165\u308C\u305F\u3082\u306E\u5B9B\u3066\u306EZap\u3092\u8868\u793A\u3057\u307E\u3059\u3002",use:"\u4F7F\u3046",code:"\u30B5\u30A4\u30C8\u306B\u8CBC\u308B",codeHint:"HTML\u3092\u8CBC\u308C\u308B\u5834\u6240\u306B\u3001\u3053\u306E\u307E\u307E1\u56DE\u8CBC\u3063\u3066\u304F\u3060\u3055\u3044\u3002",copy:"\u30B3\u30D4\u30FC",copied:"\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F",copyFailed:"\u30B3\u30D4\u30FC\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F",link:"\u30EA\u30F3\u30AF\u304BQR\u3067\u914D\u308B",linkHint:"\u30B5\u30A4\u30C8\u304C\u306A\u304F\u3066\u3082\u4F7F\u3048\u307E\u3059\u3002\u958B\u3044\u305F\u30DA\u30FC\u30B8\u306E\u30DC\u30BF\u30F3\u304B\u3089\u9001\u308C\u307E\u3059\u3002\u30DC\u30BF\u30F3\u306E\u6587\u5B57\u3068\u8272\u3082\u3001\u3053\u3053\u3067\u9078\u3093\u3060\u3082\u306E\u306B\u306A\u308A\u307E\u3059\u3002",openLink:"\u958B\u304F",saveQr:"QR\u3092\u753B\u50CF\u3067\u4FDD\u5B58",linkLabel:"\u30EA\u30F3\u30AF",by:"\u4F5C\u3063\u305F\u4EBA:",ownZaps:"anyzap\u306B\u5C4A\u3044\u305FZap",ownZapsHint:"\u3053\u306E\u30A6\u30A3\u30B8\u30A7\u30C3\u30C8\u305D\u306E\u3082\u306E\u3078\u306E\u5FDC\u63F4\u3067\u3059\u3002",zapUs:"anyzap\u306BZap\u3092\u9001\u308B",zapFor:"Zap\u306E\u5B9B\u5148",recipient:"\u53D7\u3051\u53D6\u308B\u4EBA",badLink:"\u3053\u306E\u30EA\u30F3\u30AF\u306F\u6B63\u3057\u304F\u306A\u3044\u304B\u3001\u9014\u4E2D\u3067\u5207\u308C\u3066\u3044\u307E\u3059\u3002\u9001\u3063\u3066\u304F\u308C\u305F\u4EBA\u306B\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",makeYours:"\u81EA\u5206\u306E\u30EA\u30F3\u30AF\u3092\u4F5C\u308B"},Tl={otherLanguage:"\u65E5\u672C\u8A9E",login:"Log in",retryLogin:"Try again",account:t=>t?`Account: ${t}`:"Account",headline:[["Make anything"],["zappable."]],tagline:"Enter an ID or URL to get embed code and a link. No login.",source:"View on GitHub",readme:"Documentation",what:"What should people zap?",whatHint:"An account, a post, an article, a web page or a relay. Paste its ID or address as it is.",whatLabel:"ID or address of the target",mine:"Fill in my npub from the extension",myAccount:"Fill in my npub",noKey:"Couldn't read your public key from the extension.",recognized:{profile:"This is a Nostr account.",event:"This is a Nostr post.",address:"This is an article or the like on Nostr.",page:"This is a web page.",relay:"This is a Nostr relay."},readAs:{profile:"Use the account instead",event:"Use the post instead",address:"Use the article instead",page:"Use the web page instead",relay:"Use it as a relay instead"},looking:"Looking up the name...",nameNotFound:"Couldn't find a Nostr account with this name. Try pasting the npub.",unknown:"Couldn't read this. You can paste an npub, note, nevent or naddr, or the address of a web page or relay.",secret:"That is a secret key. It was removed from the field and sent nowhere, but never paste it into any site. What you need is the public key, which starts with npub.",pageScope:"Which page are the Zaps for?",accountScope:"What are the Zaps for?",thisPage:"The address entered above",thisAccount:"The account entered above",eachPage:"Each page that has the code (for blogs)",eachPageHint:"Paste it once into a blog's template, and every article collects its own Zaps.",who:"Who receives the Zaps?",whoStart:"Leave this empty for an account or a post, and its owner receives the Zaps. A web page always needs it.",whoOwner:"Leave this empty, and the owner receives the Zaps. Fill it in only if somebody else should.",whoNeeded:"Enter the account that receives the Zaps for this page.",whoRelay:"If this stays empty, the contact that the relay names is suggested.",relayNobody:"The relay doesn't say who runs it. Enter the account that receives the Zaps.",whoLabel:"Public key of the recipient (npub)",needed:"Required",optional:"Optional",notAccount:"This isn't an account. Enter an npub, or a name like name@domain.",checking:"Checking whether Zaps can be received...",ready:"Ready to receive Zaps.",notReady:"Zaps can't be received yet.",fixAddress:"The owner of this account can change that by adding a Lightning address that supports Zaps to their Nostr profile.",contact:"The relay names this account as its contact. Unless you make it the recipient, everyone who sends a Zap has to confirm it.",adopt:"Make this the recipient",otherAdmin:"This isn't the administrator that the relay names. Everyone who sends a Zap is told so, and has to confirm it.",unknownAdmin:"It couldn't be checked whether this account runs the relay. Everyone who sends a Zap is told so, and has to confirm it.",look:"How should it look?",shows:{list:"A list",row:"One row",button:"Button only"},showHints:{list:"Received Zaps are listed in the page itself.",row:"Pressing the Zaps opens the whole list in a dialog.",button:"Pressing it opens the form to send a Zap in a dialog. The received Zaps are in there too."},label:"Text of the button",labelHint:(t,e)=>`Up to ${e} characters. If this stays empty, it says \u201C${t}\u201D.`,color:"Color of the button",colorHint:"Unless you choose one, it is black or white, whichever fits the page.",standard:"Reset",preview:"Preview",lightPage:"Light page",darkPage:"Dark page",sample:"This is an example. The real one appears here after steps 1 and 2.",resultWaiting:"The code and the link appear here after steps 1 and 2.",previewHint:"This is the real widget. A payment really arrives.",previewScope:"The preview and the link show Zaps for what you entered in step 1.",use:"Use it",code:"Put it on a site",codeHint:"Paste this once, anywhere that takes HTML.",copy:"Copy",copied:"Copied!",copyFailed:"Couldn't copy",link:"Share a link or QR code",linkHint:"Works without a site. It opens a page with a button to send a Zap, in the text and color that you chose.",openLink:"Open",saveQr:"Save the QR code",linkLabel:"Link",by:"Created by",ownZaps:"Zaps for anyzap",ownZapsHint:"They support the widget itself.",zapUs:"Zap anyzap",zapFor:"Zap for",recipient:"Who receives it",badLink:"This link isn't valid, or a part of it is missing. Ask whoever sent it to you.",makeYours:"Make your own link"},Be=t=>({en:Tl,ja:kl})[t];var Tn=class{#e=ln();#i=se(32);element=d("button",{type:"button",class:"login",onclick:()=>{this.#l()}});#n;#t="";#a=!1;#c;constructor(e){this.#n=e,Ge(()=>this.#r()),this.#r()}set language(e){this.#n=e,this.#s()}async#l(){if(this.element.getAttribute("aria-busy")!=="true"){this.element.setAttribute("aria-busy","true"),this.#e.look={language:this.#n,theme:"light"};try{await this.#e.open(),this.#a=!1}catch{this.#a=!0}this.element.removeAttribute("aria-busy"),this.#s()}}#r(){this.#c?.(),this.#c=void 0,this.#t="",Q(this.#i,void 0);let e=ne()?.pubkey;if(e){let{profiles:n}=Z();this.#c=n.watch(e,({name:i,picture:r})=>{this.#t=i??"",Q(this.#i,r),this.#s()}),n.load(e,[],{fast:!0})}this.#s()}#s(){let{login:e,account:n,retryLogin:i}=Be(this.#n),r=ne()!==void 0;this.element.classList.toggle("has-picture",r),r?this.element.setAttribute("aria-label",n(this.#t)):this.element.removeAttribute("aria-label"),this.element.title=r?n(this.#t):"",this.element.replaceChildren(r?this.#i:this.#a?i:e)}};var Rl=/(?:npub|nprofile|note|nevent|naddr)1[02-9ac-hj-np-z]{20,}/i,es=String.raw`(?:[\p{L}\p{N}-]+\.)+[\p{L}\p{N}-]{2,}(?::\d+)?`,Ll=new RegExp(`^${es}(?:[/?#]\\S*)?$`,"u"),Cl=new RegExp(`^([\\w.+-]+)@(${es})$`,"u");function ts(t){let e=t.trim();if(/(?:nsec|ncryptsec)1/i.test(e))return"secret";let n=/^https?:/i.test(e)?e:Ll.test(e)?`https://${e}`:void 0;if(n){let o=Rn(n);if(!o)return"unknown";let s=e.match(Rl)?.[0],a=s&&Rn(s);if(a)return{...a,other:o};let c=new URL(n),l=c.pathname==="/"&&!c.search?Rn(`wss://${c.host}`):void 0;return{...o,other:l}}let[,i,r]=e.match(Cl)??[];return i&&r?{name:i,domain:r}:Rn(e)??"unknown"}function Rn(t){try{let{type:e}=we(t);return{id:t.replace(/^nostr:/i,""),type:e}}catch{return}}async function ns(t,e,n){let i=new URL(`https://${e}/.well-known/nostr.json`);i.searchParams.set("name",t.toLowerCase());try{let r=await fetch(i,{signal:n,credentials:"omit"}),{names:o}=await r.json(),s=o?.[t.toLowerCase()]??o?.[t];return typeof s=="string"&&/^[0-9a-f]{64}$/i.test(s)?s.toLowerCase():void 0}catch{return}}var Pl=300,Nl=[0,300,1e3,3e3],Mt=class{#e;#i;#n;#t=d("span",{class:"need",hidden:!0});#a=d("span");#c=d("button",{type:"button",class:"link-button",hidden:!0});element;#l;#r;constructor(e){this.#e=e;let{label:n,placeholder:i}=e;this.#i=d("input",{type:"text",placeholder:i,autocomplete:"off",autocapitalize:"off",spellcheck:!1}),this.#n=d("button",{type:"button",hidden:!0,onclick:()=>this.#d()}),this.element=d("div",{class:"field"},d("label",{},d("span",{class:"field-label"},n,this.#t),this.#i),this.#n,d("p",{class:"status",role:"status"},this.#a," ",this.#c)),this.#i.addEventListener("input",()=>{clearTimeout(this.#l),this.#l=setTimeout(()=>this.#u(),Pl)}),this.#s(),Ge(()=>this.#s());for(let r of Nl)setTimeout(()=>this.#s(),r)}#s(){let{mine:e,myAccount:n}=this.#e.text,i=ne();this.#n.textContent=i?n:e,this.#n.hidden=!i&&!window.nostr?.getPublicKey}setNeed(e){let{needed:n,optional:i}=this.#e.text;this.#t.hidden=e===void 0,this.#t.textContent=e?n:i,this.#t.classList.toggle("is-needed",e===!0),this.#i.setAttribute("aria-required",String(e===!0))}get value(){return this.#i.value}set(e){this.#i.value=e,this.#u()}async#d(){try{this.set($(ne()?.pubkey??await window.nostr.getPublicKey()))}catch{this.#o(this.#e.text.noKey,"bad")}}#o(e,n=""){this.#a.textContent=e,this.#a.className=n,this.#c.hidden=!0}#u(){clearTimeout(this.#l),this.#r?.abort();let{text:e,accountsOnly:n,onRead:i}=this.#e;if(!this.#i.value.trim()){this.#o(""),i(void 0);return}let r=ts(this.#i.value);r==="secret"?(this.#i.value="",this.#o(e.secret,"bad"),i(void 0)):r==="unknown"?(this.#o(n?e.notAccount:e.unknown,"bad"),i(void 0)):"name"in r?this.#m(r.name,r.domain):this.#f(r,r.other)}async#m(e,n){let{text:i,onRead:r}=this.#e,{signal:o}=this.#r=new AbortController;this.#o(i.looking),r(void 0);let s=await ns(e,n,o);o.aborted||(s?this.#f({id:$(s),type:"profile"}):this.#o(i.nameNotFound,"bad"))}#f(e,n){let{text:i,accountsOnly:r,onRead:o}=this.#e;if(r){if(e.type!=="profile"){this.#o(i.notAccount,"bad"),o(void 0);return}this.#o(""),o({...e,id:$(oe(e.id))});return}this.#o(i.recognized[e.type],"good"),n&&(this.#c.textContent=i.readAs[n.type],this.#c.onclick=()=>this.#f(n,e),this.#c.hidden=!1),o(e)}};var pt=class{#e;#i;#n=se(44);#t=d("a",{class:"person-name",target:"_blank",rel:"noopener noreferrer"});#a=d("div",{class:"person-id"});#c=d("div",{class:"person-id"});#l=d("div",{class:"person",hidden:!0},this.#n,d("div",{},this.#t,this.#c,this.#a));#r=d("p",{class:"status",role:"status"});element=d("div",{},this.#l,this.#r);#s;constructor(e,n){this.#e=e,this.#i=n}say(e){this.#s?.abort(),this.#l.hidden=!0,this.#d("",e)}check(e,n,i,r={}){this.#s?.abort();let o=this.#s=new AbortController,{signal:s}=o,{client:a,profiles:c,cache:l}=Z(),h=n?oe(n):void 0,u,p=(m,g)=>{let b=$(m);this.#t.textContent=g?.name??this.#i.nameless,this.#t.title=g?.name??"",this.#t.href=`https://njump.me/${b}`,this.#a.textContent=xe(b),Q(this.#n,g?.picture),this.#l.hidden=!1},f;this.#l.hidden=!0,this.#c.textContent="",this.#d("",this.#e.checking),new Me({client:a,profiles:c,cache:l,target:st(e,h),pubkey:h,relays:i,force:!0,signal:s,listener:{onPubkey:m=>f=m,onProfile:(m,g)=>{p(g,m),u!==g&&(u=g,r.onFound?.(g))},onProvider:m=>{this.#c.textContent=m?.label??"",m?this.#d("good",this.#e.ready):this.#d("",this.#e.checking)},onDoubt:m=>r.onDoubt?.(m),onError:m=>{f&&!u&&p(f);let{notReady:g,fixAddress:b}=this.#e,v=m instanceof L&&["noAddress","zapsUnsupported"].includes(m.code);this.#d("bad",[g,Se(m,this.#i),v?b:""].join(" ")),m instanceof L&&["noRelayContact","relayUnreachable"].includes(m.code)&&r.onNobody?.()}}})}#d(e,n){this.#r.className=`status ${e}`,this.#r.textContent=n}};var is="http://www.w3.org/2000/svg",Ml={ja:[[1e4,"\u3081\u3061\u3083\u304F\u3061\u3083\u52A9\u304B\u308A\u307E\u3057\u305F\uFF01"],[1e3,"\u3044\u3064\u3082\u898B\u3066\u307E\u3059\u3001\u5FDC\u63F4\u3057\u3066\u307E\u3059\uFF01"],[21,"\u30CA\u30A4\u30B9\u26A1"]],en:[[1e4,"This helped so much!"],[1e3,"Love your work, keep it up!"],[21,"Nice \u26A1"]]};function rs(t,e,n,i){let r=G(e),o={profiles:Z().profiles,relays:[],checkNames:!1,amountColors:!0,text:r,language:e,signal:new AbortController().signal},s=Ml[e].map(([p,f],m)=>({id:String(m),createdAt:Math.floor(Date.now()/1e3)-60*(3+m*50),signer:"",comment:f,msats:p*1e3,invoice:"",recipient:""})),a=t==="row"?r.zapShort:r.zap,c=d("span",{class:"zap-button"},_e(),n||a),l=d("div",{});if(t==="button")l.append(c);else{let p=t==="row"?new ft(o,()=>{}):new ut({card:o,onMore(){},onOpen(){}});p.update({verified:s,hasUnverified:!1,state:"end",failure:""});let f=t==="list"?d("div",{class:"list-head"},d("strong",{},r.received),c):void 0;l.append(...f?[f,p.element]:[d("div",{class:"row"},p.element,c)])}let h=d("div",{class:"sample"});h.inert=!0;let u=()=>l.className=`look ${h.isConnected?ct(h):"dark"}`;return u(),requestAnimationFrame(u),l.append(un(u)),We(l,i),h.attachShadow({mode:"open"}).append(d("style",{},at+kn),l),h}function os(t){let e=document.createElementNS(is,"svg");e.setAttribute("viewBox","0 0 72 48"),e.setAttribute("aria-hidden","true");let n={list:[[8,6,56,10,"#d00000"],[8,19,56,10,"#ffb300"],[8,32,56,10,"#1565c0"]],row:[[3,18,16,12,"#d00000"],[22,18,16,12,"#ffb300"],[43,18,26,12,"#0f0f0f"]],button:[[20,17,32,14,"#0f0f0f"]]};for(let[i,r,o,s,a]of n[t]){let c=document.createElementNS(is,"rect");for(let[l,h]of Object.entries({x:i,y:r,width:o,height:s,fill:a,rx:2}))c.setAttribute(l,String(h));e.append(c)}return e}var Il=8,Ln=30,_l="https://cdn.jsdelivr.net/npm/anyzap@1";function It(t){let{id:e,npub:n,relays:i,color:r,perPage:o,show:s}=t;return{target:o?"page":e,...n&&{to:n},...i.length>0&&{relays:i.join(",")},...s!=="list"&&{show:s},...r&&{color:r}}}function as(t){return[`<any-zap
${Object.entries(It(t)).map(([n,i])=>`  ${n}="${ss(i)}"`).join(`
`)}>${ss(t.label??"")}</any-zap>`,`<script src="${_l}" async><\/script>`].join(`
`)}var ss=t=>t.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function Cn(t){let e=t.replace(/(?![\u200c\u200d\ufe0e\ufe0f])[\p{DI}\p{Cs}]/gu,"").replace(/[\s\p{Cc}]+/gu," ").replace(new RegExp("(\\p{M}{3})\\p{M}+","gu"),"$1").trim().slice(0,Ln).replace(new RegExp("\\p{Cs}$","u"),"").trim();return/[\p{L}\p{N}\p{P}\p{S}]/u.test(e)?e:void 0}function cs(t,{id:e,npub:n,relays:i,color:r,label:o}){let s=new URLSearchParams({target:e});n&&s.set("to",n),i.length>0&&s.set("relays",i.join(",")),r&&s.set("color",r.slice(1)),o&&s.set("label",o);let a=new URL(t);return a.hash=s.toString().replaceAll("%3A",":").replaceAll("%2F","/").replaceAll("%2C",","),a.href}function ls(t){let e=new URLSearchParams(t.replace(/^#/,"")),n=e.get("target")??"",i=e.get("to")??void 0;try{let{type:o}=we(n);if(i===void 0&&o==="page")return;i!==void 0&&oe(i)}catch{return}let r=e.get("color")??"";return{id:n,npub:i,relays:D((e.get("relays")??"").split(","),{publicOnly:!0}).slice(0,Il),color:/^[0-9a-f]{6}$/i.test(r)?`#${r}`:void 0,label:Cn(e.get("label")??"")}}var ds="#0f0f0f",hs=["list","row","button"],Bl=300,Ol=2e3,Oe=1024,Pn=class{#e;#i;#n;#t;#a;#c=d("fieldset",{hidden:!0});#l=d("div",{class:"note",hidden:!0});#r=d("p",{class:"hint"});#s=d("input",{type:"color",value:ds});#d=d("button",{type:"button",class:"link-button",hidden:!0});#o=d("span",{class:"hint"});#u=d("input",{type:"text",maxLength:Ln});#m;#f;#g;#p=d("div",{class:"stage-page"});#b;#y;#h=d("code");#x;#v=d("a",{class:"button",target:"_blank",rel:"noopener"});#L=d("p",{class:"hint",role:"status"});#E=d("div",{class:"qr"});element;#S;#w;#C=!1;#k=!1;#T=!1;#P="list";#R;#B="";#N;constructor(e,n){let i=this.#e=Be(e);this.#i=n,this.#g=e,this.#n=new pt(i,G(e)),this.#x=d("input",{type:"text",readOnly:!0,label:i.linkLabel}),this.#t=new Mt({text:i,label:i.whatLabel,placeholder:"npub1... / https://... / wss://...",onRead:r=>{this.#S=r,this.#T=!1,this.#k=!1,this.#H(),this.#_()}}),this.#a=new Mt({text:i,label:i.whoLabel,placeholder:"npub1... / name@domain",accountsOnly:!0,onRead:r=>{this.#w=r?.id,this.#C=!r&&this.#a.value.trim()!=="",this.#_()}}),this.#y=d("p",{class:"hint",hidden:!0},i.previewScope),this.#b=d("p",{class:"hint"}),this.#m=d("p",{class:"hint waiting"},i.resultWaiting),this.#f=this.#I(),this.element=d("div",{class:"setup"},d("div",{class:"steps"},$i("1",i.what,d("p",{class:"hint"},i.whatHint),this.#t.element,this.#c),$i("2",i.who,this.#r,this.#a.element,this.#n.element,this.#l),this.#O()),this.#A(),d("div",{class:"results"},d("h2",{class:"said"},i.use),this.#m,this.#f)),this.#_()}restore(e){this.#u.value=e.#u.value,this.#s.value=e.#s.value,this.#R=e.#R,this.#t.set(e.#t.value),this.#a.set(e.#a.value);for(let n of["kind","scope","page"]){let i=o=>[...o.element.querySelectorAll(`input[name="${n}"]`)],r=i(this)[i(e).findIndex(({checked:o})=>o)];r&&(r.checked=!0,r.dispatchEvent(new Event("change")))}e.#n.say("")}#O(){let{look:e,shows:n,label:i,color:r,colorHint:o,standard:s}=this.#e,a=qi("kind",hs.map(l=>[n[l],l]),"list",l=>{this.#P=l,this.#_()});a.forEach((l,h)=>l.append(os(hs[h]))),this.#u.addEventListener("input",()=>this.#_()),this.#s.addEventListener("input",()=>{this.#R=this.#s.value,this.#_()});let c=()=>{this.#s.value=ds,this.#R=void 0,this.#_()};return this.#d.textContent=s,this.#d.addEventListener("click",()=>{this.#s.focus(),c()}),$i("3",e,d("fieldset",{class:"kinds"},d("legend",{class:"said"},e),...a),this.#L,d("label",{class:"field"},d("span",{class:"field-label"},i),this.#u,this.#o),d("div",{class:"field"},d("label",{},d("span",{class:"field-label"},r),this.#s),this.#d,d("p",{class:"hint"},o)))}#A(){let{preview:e,lightPage:n,darkPage:i}=this.#e,r=qi("page",[[n,!1],[i,!0]],!0,o=>{this.#p.classList.toggle("is-light",!o)});return d("div",{class:"stage"},d("div",{class:"stage-inside"},d("div",{class:"stage-head"},d("h2",{},e),d("fieldset",{class:"pages"},d("legend",{class:"said"},e),...r)),this.#p,this.#b,this.#y))}#I(){let e=this.#e;return this.#x.addEventListener("focus",()=>this.#x.select()),this.#v.textContent=e.openLink,d("div",{hidden:!0},d("section",{},d("h3",{},e.code),d("p",{class:"hint"},e.codeHint),d("pre",{tabIndex:0},this.#h),this.#Z("main-button",()=>this.#h.textContent??"")),d("section",{},d("h3",{},e.link),d("p",{class:"hint"},e.linkHint),d("div",{class:"field-row"},this.#x,this.#v),this.#Z("main-button",()=>this.#x.value),this.#E,d("button",{type:"button",onclick:()=>this.#W()},e.saveQr)))}#Z(e,n){let{copy:i,copied:r,copyFailed:o}=this.#e,s=d("button",{type:"button",class:e},i);return s.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(n()),s.textContent=r}catch{s.textContent=o}setTimeout(()=>s.textContent=i,Ol)}),s}#H(){let{pageScope:e,accountScope:n,thisPage:i,thisAccount:r,eachPage:o,eachPageHint:s}=this.#e,a=this.#S?.type;if(this.#c.hidden=a!=="profile"&&a!=="page",this.#c.hidden)return;let c=a==="page",l=[[c?i:r,!1],[o,!0]];this.#c.replaceChildren(d("legend",{},c?e:n),...qi("scope",l,this.#T,h=>{this.#T=h,this.#_()}),d("p",{class:"hint"},s))}get#U(){return!this.#C&&(this.#w!==void 0||!this.#z)}get#z(){return this.#k||this.#S?.type==="page"}get#M(){let e=this.#S;if(!e||!this.#U)return;let n=this.#T&&e.type==="profile"?$(oe(e.id)):void 0;return{id:e.id,npub:this.#w??n,relays:[],color:this.#R,perPage:this.#T,show:this.#P,label:Cn(this.#u.value)}}#_(){this.#a.setNeed(this.#S&&this.#z),this.#r.textContent=this.#q(),this.#F();let{zap:e,zapShort:n}=G(this.#g);this.#L.textContent=this.#e.showHints[this.#P],this.#o.textContent=this.#e.labelHint(this.#P==="row"?n:e,Ln),this.#d.hidden=this.#R===void 0;let i=this.#M;if(this.#m.hidden=i!==void 0,this.#f.hidden=i===void 0,clearTimeout(this.#N),this.#b.textContent=i?this.#e.previewHint:this.#e.sample,!i){this.#y.hidden=!0,this.#p.replaceChildren(rs(this.#P,this.#g,Cn(this.#u.value),this.#R));return}this.#y.hidden=!i.perPage,this.#h.textContent=as(i);let r=cs(this.#i,this.#D(i));r!==this.#x.value&&(this.#x.value=r,this.#v.href=r,this.#E.replaceChildren(mn(r))),this.#N=setTimeout(()=>this.#$(i),Bl)}#q(){let{whoStart:e,whoNeeded:n,whoRelay:i,whoOwner:r,relayNobody:o}=this.#e;if(this.#k)return o;switch(this.#S?.type){case void 0:return e;case"page":return n;case"relay":return i;default:return r}}#D(e){return{...e,npub:this.#w}}#$(e){let n=this.#p.querySelector(pe)??document.createElement(pe),i={...It({...this.#D(e),perPage:!1}),lang:this.#g};for(let o of n.getAttributeNames())o in i||n.removeAttribute(o);for(let[o,s]of Object.entries(i))n.getAttribute(o)!==s&&n.setAttribute(o,s);let r=e.label??"";n.textContent!==r&&(n.textContent=r),n.isConnected||this.#p.replaceChildren(n)}#F(){let e=this.#S,n=this.#U?e?.id??this.#w:void 0,i=n?`${n} ${this.#w??""}`:"";if(n||this.#n.say(""),i===this.#B||(this.#B=i,this.#l.hidden=!0,!n))return;let r=!1;this.#n.check(n,this.#w,[],{onDoubt:o=>{r=o==="contact";let{otherAdmin:s,unknownAdmin:a}=this.#e,c=o==="otherAdmin"?s:o==="unknownAdmin"?a:void 0;c&&(this.#l.replaceChildren(d("p",{},c)),this.#l.hidden=!1)},onNobody:()=>{this.#k=!0,this.#_()},onFound:o=>{r&&this.#V($(o))}})}#V(e){let{contact:n,adopt:i}=this.#e,r=()=>this.#a.set(e);this.#l.replaceChildren(d("p",{},n),d("button",{type:"button",onclick:r},i)),this.#l.hidden=!1}#W(){let e=this.#E.querySelector("svg");if(!e)return;let n=new Image;n.onload=()=>{let r=d("canvas",{width:Oe,height:Oe}),o=r.getContext("2d");o.fillStyle="#fff",o.fillRect(0,0,Oe,Oe),o.imageSmoothingEnabled=!1,o.drawImage(n,0,0,Oe,Oe),d("a",{href:r.toDataURL("image/png"),download:"zap-qr.png"}).click()};let i=e.cloneNode(!0);i.setAttribute("width",String(Oe)),i.setAttribute("height",String(Oe)),n.src=`data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(i))}`}};function $i(t,e,...n){return d("section",{},d("h2",{},d("span",{class:"number"},t),e),...n)}function qi(t,e,n,i){return e.map(([r,o])=>{let s=d("input",{type:"radio",name:t,checked:o===n});return s.addEventListener("change",()=>i(o)),d("label",{class:"choice"},s,d("span",{},r))})}function us(t,e,n){let i=Be(t),r=ls(e),o=d("p",{class:"make-yours"},d("a",{href:n.href},i.makeYours));if(!r)return{element:d("section",{class:"share"},d("p",{role:"alert"},i.badLink),o),close(){}};let{id:s,npub:a,relays:c}=r,l=new AbortController,{type:h,label:u,link:p}=we(s),f=d("a",{class:"share-target",href:p,target:"_blank",rel:"noopener noreferrer"},u);(h==="event"||h==="address")&&Hl(r,f,l.signal);let m=new pt(i,G(t)),g=d("p",{class:"note",hidden:!0});m.check(s,a,c,{onDoubt:S=>{S!=="otherAdmin"&&S!=="unknownAdmin"||(g.textContent=G(t).doubts[S],g.hidden=!1)}});let b=document.createElement(pe),v=It({...r,perPage:!1,show:"list"});for(let[S,B]of Object.entries(v))b.setAttribute(S,B);return b.setAttribute("lang",t),b.textContent=r.label??"",{element:d("section",{class:"share"},d("h2",{},i.zapFor),f,d("h2",{},i.recipient),m.element,g,b,o),close(){l.abort()}}}function Hl({id:t,relays:e},n,i){let{eventId:r,address:o,relayHints:s}=be(t),a=D(s,{publicOnly:!0}).slice(0,3),c=D([...e.length>0?e:ie,...a]);new Ie(Z().client,c,i).watch(r??o,h=>n.textContent=h.text)}var Vi=document.querySelector("main"),mt=Vi.dataset.page==="share",Fi=new URL(mt?"../":"./",document.location.href.replace(/[?#].*/,"")),fs="https://github.com/Lokuyow/anyzap",ms=nt(void 0),ps=new Tn(ms),Nn,Mn;function gs(t){let e=Be(t);document.documentElement.lang=t,ps.language=t;let n=t==="ja"?"en":"ja",i={target:"_blank",rel:"noopener"};Nn?.close(),Nn=void 0;let r;if(mt)Nn=us(t,document.location.hash,Fi),r=Nn.element;else{let c=Mn;Mn=new Pn(t,new URL("zap/",Fi)),c&&Mn.restore(c),r=Mn.element}let o=d("nav",{},d(mt?"h1":"span",{class:"brand"},d("a",{href:Fi.href},"anyzap")),d("div",{class:"bar-end"},d("button",{type:"button",class:"link-button",lang:n,onclick:()=>gs(n)},e.otherLanguage),ps.element)),s=mt?d("header",{class:"slim"},o):d("header",{},o,d("h1",{},...e.headline.flatMap(Dl)),d("p",{},e.tagline));if(Vi.replaceChildren(s,r),mt)return;let a=document.createElement("any-zap");for(let[c,l]of Object.entries(Zl))a.setAttribute(c,l);a.setAttribute("lang",t),a.setAttribute("heading",e.ownZaps),a.textContent=e.zapUs,Vi.append(d("div",{class:"own-zaps"},d("section",{},d("h2",{},e.ownZaps),d("p",{class:"hint"},e.ownZapsHint),a)),d("footer",{},d("p",{},d("a",{href:fs,...i},e.source)," \u30FB ",d("a",{href:`${fs}#readme`,...i},e.readme)),d("p",{},`${e.by} `,d("a",{href:"https://lokuyow.github.io/",...i},"Lokuyow"))))}function Dl(t){return[d("span",{},...t.flatMap((e,n)=>n>0?[d("wbr"),e]:[e]))," "]}var Zl={show:"row",target:"https://lokuyow.github.io/anyzap/",to:"npub1a3pvwe2p3v7mnjz6hle63r628wl9w567aw7u23fzqs062v5vqcqqu3sgh3"};gs(ms);mt&&window.addEventListener("hashchange",()=>document.location.reload());})();
