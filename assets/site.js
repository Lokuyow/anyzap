/*! anyzap | MIT License | (c) 2024 Lokuyow | https://github.com/Lokuyow/anyzap
Includes parts of nostr-components (MIT, (c) 2025 saiy2k), and the libraries named in THIRD_PARTY_LICENSES.txt */
"use strict";(()=>{function d(t,e={},...n){let i=document.createElement(t),{class:r,label:o,...s}=e;return r&&(i.className=r),o&&i.setAttribute("aria-label",o),Object.assign(i,s),i.append(...n.filter(a=>a!==void 0)),i}var Gi=new Intl.NumberFormat(void 0,{numberingSystem:"latn"}),Es=Gi.formatToParts(1e6).find(({type:t})=>t==="group")?.value??",",ie=t=>Gi.format(t);function Yi(t){let e=t.normalize("NFKC").replaceAll(Es,"").replace(/\s/g,"");return/^\d+$/.test(e)?Number(e):NaN}var X=t=>String(t)==="1"?"sat":"sats",bt=t=>ie(Math.floor(t/1e3)),As=[["year",365*24*3600],["month",720*3600],["day",24*3600],["hour",3600],["minute",60]];function Xi(t,e){let n=Math.max(0,Date.now()/1e3-t),[i,r]=As.find(([,s])=>n>=s)??["second",1];return new Intl.RelativeTimeFormat(e,{style:"short",numeric:"auto"}).format(i==="second"?0:-Math.floor(n/r),i)}function We(t){if(t)try{let e=new URL(t);return e.protocol==="https:"||e.protocol==="http:"?e.href:void 0}catch{return}}function Bn(t){let[e=0,n=0,i=0]=t.map(r=>r<=.04045?r/12.92:((r+.055)/1.055)**2.4);return .2126*e+.7152*n+.0722*i}var Ss=.179;function je(t,e){let n=e?.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i)?.[1];if(!n)return;let i=n.length===3?[...n].map(o=>o+o).join(""):n,r=Bn([0,2,4].map(o=>parseInt(i.slice(o,o+2),16)/255));t.style.setProperty("--button",`#${i}`),t.style.setProperty("--on-button",r>Ss?"#000":"#fff"),t.style.setProperty("--bolt","currentColor")}var fe="any-zap",Ji=["target","to","relays","show","view","heading","color","theme","amount-colors","anonymous","lang"];function Qi(t){return t.localName!==fe&&t.hasAttribute("data-anyzap-target")}function Ot(t){let e=t.localName===fe,n=a=>er(t,e?a:`data-anyzap-${a}`),i=n("target");if(!i)throw new Error("The element names nothing to zap");let r=n("view"),o=n("theme"),s=t.getAttribute(e?"anonymous":"data-anyzap-anonymous");return{target:i==="page"?Ts():i,to:n("to"),relays:n("relays")?.split(","),heading:n("heading"),view:ks(r)?r:"send",amountColors:n("amount-colors")!=="false",anonymous:s!==null&&s!=="false",lang:n("lang"),color:n("color"),theme:o==="light"||o==="dark"?o:void 0,login:On(t)}}var On=t=>er(t,t.localName===fe?"login":"data-anyzap-login")!=="false",er=(t,e)=>t.getAttribute(e)?.trim()||void 0,ks=t=>t==="list"||t==="send";function Ts(){return[document.querySelector('link[rel="canonical"][href]')?.href,document.querySelector('meta[property="og:url"]')?.content].map(We).find(e=>e!==void 0)??document.location.href}function Hn(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"}function Ke(t,e=""){if(!Number.isSafeInteger(t)||t<0){let n=e&&`"${e}" `;throw new Error(`${n}expected integer >= 0, got ${t}`)}}function z(t,e,n=""){let i=Hn(t),r=t?.length,o=e!==void 0;if(!i||o&&r!==e){let s=n&&`"${n}" `,a=o?` of length ${e}`:"",c=i?`length=${r}`:`type=${typeof t}`;throw new Error(s+"expected Uint8Array"+a+", got "+c)}return t}function Dn(t,e=!0){if(t.destroyed)throw new Error("Hash instance has been destroyed");if(e&&t.finished)throw new Error("Hash#digest() has already been called")}function nr(t,e){z(t,void 0,"digestInto() output");let n=e.outputLen;if(t.length<n)throw new Error('"digestInto() output" expected to be of length >='+n)}function wt(...t){for(let e=0;e<t.length;e++)t[e].fill(0)}function Ht(t){return new DataView(t.buffer,t.byteOffset,t.byteLength)}function pe(t,e){return t<<32-e|t>>>e}var ir=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",Rs=Array.from({length:256},(t,e)=>e.toString(16).padStart(2,"0"));function B(t){if(z(t),ir)return t.toHex();let e="";for(let n=0;n<t.length;n++)e+=Rs[t[n]];return e}var Se={_0:48,_9:57,A:65,F:70,a:97,f:102};function tr(t){if(t>=Se._0&&t<=Se._9)return t-Se._0;if(t>=Se.A&&t<=Se.F)return t-(Se.A-10);if(t>=Se.a&&t<=Se.f)return t-(Se.a-10)}function H(t){if(typeof t!="string")throw new Error("hex string expected, got "+typeof t);if(ir)return Uint8Array.fromHex(t);let e=t.length,n=e/2;if(e%2)throw new Error("hex string expected, got unpadded hex of length "+e);let i=new Uint8Array(n);for(let r=0,o=0;r<n;r++,o+=2){let s=tr(t.charCodeAt(o)),a=tr(t.charCodeAt(o+1));if(s===void 0||a===void 0){let c=t[o]+t[o+1];throw new Error('hex string expected, got non-hex character "'+c+'" at index '+o)}i[r]=s*16+a}return i}function be(...t){let e=0;for(let i=0;i<t.length;i++){let r=t[i];z(r),e+=r.length}let n=new Uint8Array(e);for(let i=0,r=0;i<t.length;i++){let o=t[i];n.set(o,r),r+=o.length}return n}function rr(t,e={}){let n=(r,o)=>t(o).update(r).digest(),i=t(void 0);return n.outputLen=i.outputLen,n.blockLen=i.blockLen,n.create=r=>t(r),Object.assign(n,e),Object.freeze(n)}function xt(t=32){let e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");return e.getRandomValues(new Uint8Array(t))}var or=t=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,t])});function $n(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"}function Ls(t){if(!$n(t))throw new Error("Uint8Array expected")}function lr(t,e){return Array.isArray(e)?e.length===0?!0:t?e.every(n=>typeof n=="string"):e.every(n=>Number.isSafeInteger(n)):!1}function dr(t){if(typeof t!="function")throw new Error("function expected");return!0}function Ge(t,e){if(typeof e!="string")throw new Error(`${t}: string expected`);return!0}function hr(t){if(!Number.isSafeInteger(t))throw new Error(`invalid integer: ${t}`)}function Zn(t){if(!Array.isArray(t))throw new Error("array expected")}function ur(t,e){if(!lr(!0,e))throw new Error(`${t}: array of strings expected`)}function fr(t,e){if(!lr(!1,e))throw new Error(`${t}: array of numbers expected`)}function pr(...t){let e=o=>o,n=(o,s)=>a=>o(s(a)),i=t.map(o=>o.encode).reduceRight(n,e),r=t.map(o=>o.decode).reduce(n,e);return{encode:i,decode:r}}function mr(t){let e=typeof t=="string"?t.split(""):t,n=e.length;ur("alphabet",e);let i=new Map(e.map((r,o)=>[r,o]));return{encode:r=>(Zn(r),r.map(o=>{if(!Number.isSafeInteger(o)||o<0||o>=n)throw new Error(`alphabet.encode: digit index outside alphabet "${o}". Allowed: ${t}`);return e[o]})),decode:r=>(Zn(r),r.map(o=>{Ge("alphabet.decode",o);let s=i.get(o);if(s===void 0)throw new Error(`Unknown letter: "${o}". Allowed: ${t}`);return s}))}}function gr(t=""){return Ge("join",t),{encode:e=>(ur("join.decode",e),e.join(t)),decode:e=>(Ge("join.decode",e),e.split(t))}}function Cs(t){return dr(t),{encode:e=>e,decode:e=>t(e)}}var yr=(t,e)=>e===0?t:yr(e,t%e),Zt=(t,e)=>t+(e-yr(t,e)),Dt=(()=>{let t=[];for(let e=0;e<40;e++)t.push(2**e);return t})();function zn(t,e,n,i){if(Zn(t),e<=0||e>32)throw new Error(`convertRadix2: wrong from=${e}`);if(n<=0||n>32)throw new Error(`convertRadix2: wrong to=${n}`);if(Zt(e,n)>32)throw new Error(`convertRadix2: carry overflow from=${e} to=${n} carryBits=${Zt(e,n)}`);let r=0,o=0,s=Dt[e],a=Dt[n]-1,c=[];for(let l of t){if(hr(l),l>=s)throw new Error(`convertRadix2: invalid data word=${l} from=${e}`);if(r=r<<e|l,o+e>32)throw new Error(`convertRadix2: carry overflow pos=${o} from=${e}`);for(o+=e;o>=n;o-=n)c.push((r>>o-n&a)>>>0);let h=Dt[o];if(h===void 0)throw new Error("invalid carry");r&=h-1}if(r=r<<n-o&a,!i&&o>=e)throw new Error("Excess padding");if(!i&&r>0)throw new Error(`Non-zero padding: ${r}`);return i&&o>0&&c.push(r>>>0),c}function br(t,e=!1){if(hr(t),t<=0||t>32)throw new Error("radix2: bits should be in (0..32]");if(Zt(8,t)>32||Zt(t,8)>32)throw new Error("radix2: carry overflow");return{encode:n=>{if(!$n(n))throw new Error("radix2.encode input should be Uint8Array");return zn(Array.from(n),8,t,!e)},decode:n=>(fr("radix2.decode",n),Uint8Array.from(zn(n,t,8,e)))}}function sr(t){return dr(t),function(...e){try{return t.apply(null,e)}catch{}}}var Un=pr(mr("qpzry9x8gf2tvdw0s3jn54khce6mua7l"),gr("")),ar=[996825010,642813549,513874426,1027748829,705979059];function vt(t){let e=t>>25,n=(t&33554431)<<5;for(let i=0;i<ar.length;i++)(e>>i&1)===1&&(n^=ar[i]);return n}function cr(t,e,n=1){let i=t.length,r=1;for(let o=0;o<i;o++){let s=t.charCodeAt(o);if(s<33||s>126)throw new Error(`Invalid prefix (${t})`);r=vt(r)^s>>5}r=vt(r);for(let o=0;o<i;o++)r=vt(r)^t.charCodeAt(o)&31;for(let o of e)r=vt(r)^o;for(let o=0;o<6;o++)r=vt(r);return r^=n,Un.encode(zn([r%Dt[30]],30,5,!1))}function Ps(t){let e=t==="bech32"?1:734539939,n=br(5),i=n.decode,r=n.encode,o=sr(i);function s(u,f,p=90){Ge("bech32.encode prefix",u),$n(f)&&(f=Array.from(f)),fr("bech32.encode",f);let m=u.length;if(m===0)throw new TypeError(`Invalid prefix length ${m}`);let g=m+7+f.length;if(p!==!1&&g>p)throw new TypeError(`Length ${g} exceeds limit ${p}`);let x=u.toLowerCase(),b=cr(x,f,e);return`${x}1${Un.encode(f)}${b}`}function a(u,f=90){Ge("bech32.decode input",u);let p=u.length;if(p<8||f!==!1&&p>f)throw new TypeError(`invalid string length: ${p} (${u}). Expected (8..${f})`);let m=u.toLowerCase();if(u!==m&&u!==u.toUpperCase())throw new Error("String must be lowercase or uppercase");let g=m.lastIndexOf("1");if(g===0||g===-1)throw new Error('Letter "1" must be present between prefix and data only');let x=m.slice(0,g),b=m.slice(g+1);if(b.length<6)throw new Error("Data must be at least 6 characters long");let k=Un.decode(b).slice(0,-6),E=cr(x,k,e);if(!b.endsWith(E))throw new Error(`Invalid checksum in ${u}: expected "${E}"`);return{prefix:x,words:k}}let c=sr(a);function l(u){let{prefix:f,words:p}=a(u,!1);return{prefix:f,words:p,bytes:i(p)}}function h(u,f){return s(u,r(f))}return{encode:s,decode:a,encodeFromBytes:h,decodeToBytes:l,decodeUnsafe:c,fromWords:i,fromWordsUnsafe:o,toWords:r}}var re=Ps("bech32");var Ns=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",Ms={encode(t){return Ls(t),t.toHex()},decode(t){return Ge("hex",t),Uint8Array.fromHex(t)}},qn=Ns?Ms:pr(br(4),mr("0123456789abcdef"),gr(""),Cs(t=>{if(typeof t!="string"||t.length%2!==0)throw new TypeError(`hex.decode: expected string, got ${typeof t} with length ${t.length}`);return t.toLowerCase()}));var zt=new TextDecoder("utf-8"),Ut=new TextEncoder;var wr=5e3;function Is(t){let e=new Uint8Array(4);return e[0]=t>>24&255,e[1]=t>>16&255,e[2]=t>>8&255,e[3]=t&255,e}function Vn(t){let{prefix:e,words:n}=re.decode(t,wr),i=new Uint8Array(re.fromWords(n));switch(e){case"nprofile":{let r=Fn(i);if(!r[0]?.[0])throw new Error("missing TLV 0 for nprofile");if(r[0][0].length!==32)throw new Error("TLV 0 should be 32 bytes");return{type:"nprofile",data:{pubkey:B(r[0][0]),relays:r[1]?r[1].map(o=>zt.decode(o)):[]}}}case"nevent":{let r=Fn(i);if(!r[0]?.[0])throw new Error("missing TLV 0 for nevent");if(r[0][0].length!==32)throw new Error("TLV 0 should be 32 bytes");if(r[2]&&r[2][0].length!==32)throw new Error("TLV 2 should be 32 bytes");if(r[3]&&r[3][0].length!==4)throw new Error("TLV 3 should be 4 bytes");return{type:"nevent",data:{id:B(r[0][0]),relays:r[1]?r[1].map(o=>zt.decode(o)):[],author:r[2]?.[0]?B(r[2][0]):void 0,kind:r[3]?.[0]?parseInt(B(r[3][0]),16):void 0}}}case"naddr":{let r=Fn(i);if(!r[0]?.[0])throw new Error("missing TLV 0 for naddr");if(!r[2]?.[0])throw new Error("missing TLV 2 for naddr");if(r[2][0].length!==32)throw new Error("TLV 2 should be 32 bytes");if(!r[3]?.[0])throw new Error("missing TLV 3 for naddr");if(r[3][0].length!==4)throw new Error("TLV 3 should be 4 bytes");return{type:"naddr",data:{identifier:zt.decode(r[0][0]),pubkey:B(r[2][0]),kind:parseInt(B(r[3][0]),16),relays:r[1]?r[1].map(o=>zt.decode(o)):[]}}}case"nsec":return{type:e,data:i};case"npub":case"note":return{type:e,data:B(i)};default:throw new Error(`unknown prefix ${e}`)}}function Fn(t){let e={},n=t;for(;n.length>0;){if(n.length<2)throw new Error("not enough data to read TLV");let i=n[0],r=n[1],o=n.slice(2,2+r);if(n=n.slice(2+r),o.length<r)throw new Error(`not enough data to read on TLV ${i}`);e[i]=e[i]||[],e[i].push(o)}return e}function q(t){return _s("npub",H(t))}function $t(t,e){let n=re.toWords(e);return re.encode(t,n,wr)}function _s(t,e){return $t(t,e)}function xr(t){let e=Kn({0:[H(t.pubkey)],1:(t.relays||[]).map(n=>Ut.encode(n))});return $t("nprofile",e)}function Wn(t){let e;t.kind!==void 0&&(e=Is(t.kind));let n=Kn({0:[H(t.id)],1:(t.relays||[]).map(i=>Ut.encode(i)),2:t.author?[H(t.author)]:[],3:e?[new Uint8Array(e)]:[]});return $t("nevent",n)}function jn(t){let e=new ArrayBuffer(4);new DataView(e).setUint32(0,t.kind,!1);let n=Kn({0:[Ut.encode(t.identifier)],1:(t.relays||[]).map(i=>Ut.encode(i)),2:[H(t.pubkey)],3:[new Uint8Array(e)]});return $t("naddr",n)}function Kn(t){let e=[];return Object.entries(t).reverse().forEach(([n,i])=>{i.forEach(r=>{if(r.length>255)throw new Error(`TLV ${n} value is too long (${r.length} bytes, max 255)`);let o=new Uint8Array(r.length+2);o.set([parseInt(n)],0),o.set([r.length],1),o.set(r,2),e.push(o)})}),be(...e)}var Gn,Yn=new Set,oe=()=>Gn;function Xn(t){let e=t?.pubkey===Gn?.pubkey;if(Gn=t,!e)for(let n of[...Yn])n()}function Ye(t){return Yn.add(t),()=>{Yn.delete(t)}}var se=["wss://relay.damus.io","wss://nos.lol","wss://relay.ditto.pub"],Et=["wss://directory.yabu.me","wss://purplepag.es","wss://indexer.coracle.social","wss://user.kindpag.es","wss://profiles.nostr1.com"];var K=[1,21,100,200,500,1e3,2e3,5e3,1e4],Jn=100,At=[[1e4,"zap-amount-10k"],[5e3,"zap-amount-5k"],[2e3,"zap-amount-2k"],[1e3,"zap-amount-1k"],[500,"zap-amount-500"],[200,"zap-amount-200"],[100,"zap-amount-100"]],Bs=5e3;function Xe(t,e){let n=e?At.find(([i])=>t>=i)?.[1]:void 0;return[...n?[n]:[],...t>=Bs?["big"]:[]]}var Qn="lightning:",ei=[["Wallet of Satoshi","walletofsatoshi:lightning:"],["Alby Go","alby:lightning:"],["Blink","blink:"],["Phoenix","phoenix:lightning:"],["ZEUS","zeusln:"],["Muun","muun:"]],vr="https://lokuyow.github.io/anyzap/";var ti={profiles:"anyzap:v2:profiles",providers:"anyzap:v2:providers",feeds:"anyzap:v2:feeds",refs:"anyzap:v2:refs"},Er={profiles:200,providers:50,feeds:20,refs:100},Os=/^[0-9a-f]{64}$/i;function Hs(){try{return typeof localStorage<"u"?localStorage:void 0}catch{return}}var qt=class{#e;#i;#t;#n;#r;constructor(e=Hs()){this.#e=e}getProfile(e){return this.#d().get(e)}setProfile(e,n){let i=this.#d();i.set(e,n),this.#l("profiles",i)}getProvider(e,n){let i=this.#s(),r=i.get(e);if(r){if(Date.now()-r.cachedAt>=n){i.delete(e),this.#l("providers",i);return}return r.provider}}setProvider(e,n){let i=this.#s();i.set(e,{provider:n,cachedAt:Date.now()}),this.#l("providers",i)}getFeed(e,n){let i=this.#o(),r=i.get(e);if(r){if(Date.now()-r.cachedAt>=n){i.delete(e),this.#l("feeds",i);return}return r}}setFeed(e,n,i=Date.now()){let r=[...n.receipts].sort((p,m)=>m.createdAt-p.createdAt),o=r.length>20,s=o?r.slice(0,20):r,a=o?!1:n.isDone,c=n.isDone?-1/0:n.until??1/0,l=o?Math.max(s[19].createdAt,c):n.until,h=l===1/0?void 0:l,u={receipts:s,isDone:a,...h!==void 0?{until:h}:{},relays:[...new Set(n.relays)],...n.isPartial?{isPartial:!0}:{},...n.recipient!==void 0?{recipient:n.recipient}:{},cachedAt:i},f=this.#o();f.set(e,u),this.#l("feeds",f)}addReceipt(e,n){let r=this.#o().get(e);if(!r)return;let o=`${n.signer} ${n.invoice}`;r.receipts.some(s=>s.id===n.id||`${s.signer} ${s.invoice}`===o)||this.setFeed(e,{receipts:[...r.receipts,n],isDone:r.isDone,until:r.until,relays:r.relays,isPartial:r.isPartial,recipient:r.recipient},r.cachedAt)}getReference(e,n){let i=this.#a(),r=i.get(e);if(r){if(Date.now()-r.cachedAt>=n){i.delete(e),this.#l("refs",i);return}return r}}setReference(e,n){let i=this.#a();i.set(e,{...n,cachedAt:Date.now()}),this.#l("refs",i)}#d(){return this.#i??=this.#c("profiles",zs)}#s(){return this.#t??=this.#c("providers",Us)}#o(){return this.#n??=this.#c("feeds",qs)}#a(){return this.#r??=this.#c("refs",Fs)}#c(e,n){let i=new Map;if(!this.#e)return i;try{let r=this.#e.getItem(ti[e]);if(!r)return i;let o=JSON.parse(r);if(!we(o))return i;for(let[s,a]of Object.entries(o)){let c=n(a);c&&i.set(s,c)}}catch{return new Map}return ni(i,Er[e]),i}#l(e,n){if(ni(n,Er[e]),!this.#e)return;let i=()=>{let r={};for(let[o,s]of n)if(e==="providers"){let a=s;r[o]={...a,provider:{...a.provider,maxMsats:Number.isFinite(a.provider.maxMsats)?a.provider.maxMsats:null}}}else r[o]=s;return JSON.stringify(r)};try{this.#e.setItem(ti[e],i())}catch{ni(n,Math.floor(n.size/2));try{this.#e.setItem(ti[e],i())}catch{}}}};function Ft(t,e,n){let i={};for(let o of Object.keys(t).sort()){let s=t[o];s!==void 0&&(i[o]=s)}let r=[...new Set(e)].sort().join(",");return`${JSON.stringify(i)}|${r}|${n??""}`}function ni(t,e){if(t.size<=e)return;let n=[...t.entries()].sort((r,o)=>r[1].cachedAt-o[1].cachedAt),i=n.length-e;for(let r=0;r<i;r++)t.delete(n[r][0])}function we(t){return!!t&&typeof t=="object"&&!Array.isArray(t)}function J(t){return typeof t=="number"&&Number.isFinite(t)}function Ds(t){if(typeof t!="string")return!1;try{return new URL(t).protocol==="https:"}catch{return!1}}function Zs(t){return typeof t=="string"?t:void 0}function zs(t){if(!we(t)||!J(t.cachedAt))return;let e;if(we(t.profile)){let{id:i,createdAt:r,value:o}=t.profile;if(typeof i=="string"&&J(r)&&we(o)){let s={};for(let a of["name","picture","nip05","lud16","lud06"]){let c=Zs(o[a]);c!==void 0&&(s[a]=c)}e={id:i,createdAt:r,value:s}}}let n;if(we(t.list)){let{id:i,createdAt:r,tags:o}=t.list;if(typeof i=="string"&&J(r)&&Array.isArray(o)){let s=o.filter(a=>Array.isArray(a)&&a[0]==="r"&&a.every(c=>typeof c=="string"));n={id:i,createdAt:r,tags:s}}}if(!(!e&&!n))return{...e?{profile:e}:{},...n?{list:n}:{},...typeof t.thorough=="boolean"?{thorough:t.thorough}:{},cachedAt:t.cachedAt}}function Us(t){if(!we(t)||!J(t.cachedAt)||!we(t.provider))return;let{label:e,lnurl:n,callback:i,nostrPubkey:r,minMsats:o,maxMsats:s,commentAllowed:a,metadataHash:c}=t.provider;if(typeof e!="string"||typeof n!="string"||!Ds(i)||typeof r!="string"||!Os.test(r)||!J(o)||!J(a))return;let l=s===null?1/0:J(s)?s:void 0;if(!(l===void 0||l<=0))return{provider:{label:e,lnurl:n,callback:i,nostrPubkey:r.toLowerCase(),minMsats:o,maxMsats:l,commentAllowed:a,...typeof c=="string"?{metadataHash:c}:{}},cachedAt:t.cachedAt}}function $s(t){if(!we(t))return;let{id:e,createdAt:n,signer:i,recipient:r,sender:o,comment:s,msats:a,invoice:c,zappedEventId:l,zappedAddress:h}=t;if(!(typeof e!="string"||!J(n)||typeof i!="string"||typeof s!="string"||!J(a)||a<=0||typeof c!="string")&&!(r!==void 0&&typeof r!="string")&&!(o!==void 0&&typeof o!="string")&&!(l!==void 0&&typeof l!="string")&&!(h!==void 0&&typeof h!="string"))return{id:e,createdAt:n,signer:i,...r!==void 0?{recipient:r}:{},...o!==void 0?{sender:o}:{},comment:s,msats:a,invoice:c,...l!==void 0?{zappedEventId:l}:{},...h!==void 0?{zappedAddress:h}:{}}}function qs(t){if(!we(t)||!J(t.cachedAt)||typeof t.isDone!="boolean"||!Array.isArray(t.receipts)||!Array.isArray(t.relays))return;let e=t.relays.filter(i=>typeof i=="string"),n=t.receipts.map($s).filter(i=>i!==void 0);if(n.length===t.receipts.length&&!(t.until!==void 0&&!J(t.until))&&!(t.recipient!==void 0&&typeof t.recipient!="string"))return{receipts:n,isDone:t.isDone,...t.until!==void 0?{until:t.until}:{},relays:e,...t.isPartial===!0?{isPartial:!0}:{},...t.recipient!==void 0?{recipient:t.recipient}:{},cachedAt:t.cachedAt}}function Fs(t){if(!we(t)||!J(t.cachedAt))return;let{text:e,url:n,id:i,createdAt:r}=t;if(!(typeof e!="string"||typeof n!="string"||typeof i!="string"||!J(r)))return{text:e,url:n,id:i,createdAt:r,cachedAt:t.cachedAt}}function Ar(t,e,n){return t&e^~t&n}function Sr(t,e,n){return t&e^t&n^e&n}var Vt=class{blockLen;outputLen;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(e,n,i,r){this.blockLen=e,this.outputLen=n,this.padOffset=i,this.isLE=r,this.buffer=new Uint8Array(e),this.view=Ht(this.buffer)}update(e){Dn(this),z(e);let{view:n,buffer:i,blockLen:r}=this,o=e.length;for(let s=0;s<o;){let a=Math.min(r-this.pos,o-s);if(a===r){let c=Ht(e);for(;r<=o-s;s+=r)this.process(c,s);continue}i.set(e.subarray(s,s+a),this.pos),this.pos+=a,s+=a,this.pos===r&&(this.process(n,0),this.pos=0)}return this.length+=e.length,this.roundClean(),this}digestInto(e){Dn(this),nr(e,this),this.finished=!0;let{buffer:n,view:i,blockLen:r,isLE:o}=this,{pos:s}=this;n[s++]=128,wt(this.buffer.subarray(s)),this.padOffset>r-s&&(this.process(i,0),s=0);for(let u=s;u<r;u++)n[u]=0;i.setBigUint64(r-8,BigInt(this.length*8),o),this.process(i,0);let a=Ht(e),c=this.outputLen;if(c%4)throw new Error("_sha2: outputLen must be aligned to 32bit");let l=c/4,h=this.get();if(l>h.length)throw new Error("_sha2: outputLen bigger than state");for(let u=0;u<l;u++)a.setUint32(4*u,h[u],o)}digest(){let{buffer:e,outputLen:n}=this;this.digestInto(e);let i=e.slice(0,n);return this.destroy(),i}_cloneInto(e){e||=new this.constructor,e.set(...this.get());let{blockLen:n,buffer:i,length:r,finished:o,destroyed:s,pos:a}=this;return e.destroyed=s,e.finished=o,e.length=r,e.pos=a,r%n&&e.buffer.set(i),e}clone(){return this._cloneInto()}},ke=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]);var Vs=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),Me=new Uint32Array(64),ii=class extends Vt{constructor(e){super(64,e,8,!1)}get(){let{A:e,B:n,C:i,D:r,E:o,F:s,G:a,H:c}=this;return[e,n,i,r,o,s,a,c]}set(e,n,i,r,o,s,a,c){this.A=e|0,this.B=n|0,this.C=i|0,this.D=r|0,this.E=o|0,this.F=s|0,this.G=a|0,this.H=c|0}process(e,n){for(let u=0;u<16;u++,n+=4)Me[u]=e.getUint32(n,!1);for(let u=16;u<64;u++){let f=Me[u-15],p=Me[u-2],m=pe(f,7)^pe(f,18)^f>>>3,g=pe(p,17)^pe(p,19)^p>>>10;Me[u]=g+Me[u-7]+m+Me[u-16]|0}let{A:i,B:r,C:o,D:s,E:a,F:c,G:l,H:h}=this;for(let u=0;u<64;u++){let f=pe(a,6)^pe(a,11)^pe(a,25),p=h+f+Ar(a,c,l)+Vs[u]+Me[u]|0,g=(pe(i,2)^pe(i,13)^pe(i,22))+Sr(i,r,o)|0;h=l,l=c,c=a,a=s+p|0,s=o,o=r,r=i,i=p+g|0}i=i+this.A|0,r=r+this.B|0,o=o+this.C|0,s=s+this.D|0,a=a+this.E|0,c=c+this.F|0,l=l+this.G|0,h=h+this.H|0,this.set(i,r,o,s,a,c,l,h)}roundClean(){wt(Me)}destroy(){this.set(0,0,0,0,0,0,0,0),wt(this.buffer)}},ri=class extends ii{A=ke[0]|0;B=ke[1]|0;C=ke[2]|0;D=ke[3]|0;E=ke[4]|0;F=ke[5]|0;G=ke[6]|0;H=ke[7]|0;constructor(){super(32)}};var Ze=rr(()=>new ri,or(1));var si=BigInt(0),oi=BigInt(1);function ai(t,e=""){if(typeof t!="boolean"){let n=e&&`"${e}" `;throw new Error(n+"expected boolean, got type="+typeof t)}return t}function Ws(t){if(typeof t=="bigint"){if(!Ks(t))throw new Error("positive bigint expected, got "+t)}else Ke(t);return t}function kr(t){if(typeof t!="string")throw new Error("hex string expected, got "+typeof t);return t===""?si:BigInt("0x"+t)}function Je(t){return kr(B(t))}function ci(t){return kr(B(js(z(t)).reverse()))}function Wt(t,e){Ke(e),t=Ws(t);let n=H(t.toString(16).padStart(e*2,"0"));if(n.length!==e)throw new Error("number too large");return n}function li(t,e){return Wt(t,e).reverse()}function js(t){return Uint8Array.from(t)}function Tr(t){return Uint8Array.from(t,(e,n)=>{let i=e.charCodeAt(0);if(e.length!==1||i>127)throw new Error(`string contains non-ASCII character "${t[n]}" with code ${i} at position ${n}`);return i})}var Ks=t=>typeof t=="bigint"&&si<=t;function di(t){let e;for(e=0;t>si;t>>=oi,e+=1);return e}var jt=t=>(oi<<BigInt(t))-oi;function Kt(t,e={},n={}){if(!t||typeof t!="object")throw new Error("expected valid options object");function i(o,s,a){let c=t[o];if(a&&c===void 0)return;let l=typeof c;if(l!==s||c===null)throw new Error(`param "${o}" is invalid: expected ${s}, got ${l}`)}let r=(o,s)=>Object.entries(o).forEach(([a,c])=>i(a,c,s));r(e,!1),r(n,!0)}function hi(t){let e=new WeakMap;return(n,...i)=>{let r=e.get(n);if(r!==void 0)return r;let o=t(n,...i);return e.set(n,o),o}}var j=BigInt(0),F=BigInt(1),ze=BigInt(2),Cr=BigInt(3),Pr=BigInt(4),Nr=BigInt(5),Gs=BigInt(7),Mr=BigInt(8),Ys=BigInt(9),Ir=BigInt(16);function me(t,e){let n=t%e;return n>=j?n:e+n}function Q(t,e,n){let i=t;for(;e-- >j;)i*=i,i%=n;return i}function Rr(t,e){if(t===j)throw new Error("invert: expected non-zero number");if(e<=j)throw new Error("invert: expected positive modulus, got "+e);let n=me(t,e),i=e,r=j,o=F,s=F,a=j;for(;n!==j;){let l=i/n,h=i%n,u=r-s*l,f=o-a*l;i=n,n=h,r=s,o=a,s=u,a=f}if(i!==F)throw new Error("invert: does not exist");return me(r,e)}function fi(t,e,n){if(!t.eql(t.sqr(e),n))throw new Error("Cannot find square root")}function _r(t,e){let n=(t.ORDER+F)/Pr,i=t.pow(e,n);return fi(t,i,e),i}function Xs(t,e){let n=(t.ORDER-Nr)/Mr,i=t.mul(e,ze),r=t.pow(i,n),o=t.mul(e,r),s=t.mul(t.mul(o,ze),r),a=t.mul(o,t.sub(s,t.ONE));return fi(t,a,e),a}function Js(t){let e=Qe(t),n=Br(t),i=n(e,e.neg(e.ONE)),r=n(e,i),o=n(e,e.neg(i)),s=(t+Gs)/Ir;return(a,c)=>{let l=a.pow(c,s),h=a.mul(l,i),u=a.mul(l,r),f=a.mul(l,o),p=a.eql(a.sqr(h),c),m=a.eql(a.sqr(u),c);l=a.cmov(l,h,p),h=a.cmov(f,u,m);let g=a.eql(a.sqr(h),c),x=a.cmov(l,h,g);return fi(a,x,c),x}}function Br(t){if(t<Cr)throw new Error("sqrt is not defined for small field");let e=t-F,n=0;for(;e%ze===j;)e/=ze,n++;let i=ze,r=Qe(t);for(;Lr(r,i)===1;)if(i++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(n===1)return _r;let o=r.pow(i,e),s=(e+F)/ze;return function(c,l){if(c.is0(l))return l;if(Lr(c,l)!==1)throw new Error("Cannot find square root");let h=n,u=c.mul(c.ONE,o),f=c.pow(l,e),p=c.pow(l,s);for(;!c.eql(f,c.ONE);){if(c.is0(f))return c.ZERO;let m=1,g=c.sqr(f);for(;!c.eql(g,c.ONE);)if(m++,g=c.sqr(g),m===h)throw new Error("Cannot find square root");let x=F<<BigInt(h-m-1),b=c.pow(u,x);h=m,u=c.sqr(b),f=c.mul(f,u),p=c.mul(p,b)}return p}}function Qs(t){return t%Pr===Cr?_r:t%Mr===Nr?Xs:t%Ir===Ys?Js(t):Br(t)}var ea=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function Or(t){let e={ORDER:"bigint",BYTES:"number",BITS:"number"},n=ea.reduce((i,r)=>(i[r]="function",i),e);return Kt(t,n),t}function ta(t,e,n){if(n<j)throw new Error("invalid exponent, negatives unsupported");if(n===j)return t.ONE;if(n===F)return e;let i=t.ONE,r=e;for(;n>j;)n&F&&(i=t.mul(i,r)),r=t.sqr(r),n>>=F;return i}function pi(t,e,n=!1){let i=new Array(e.length).fill(n?t.ZERO:void 0),r=e.reduce((s,a,c)=>t.is0(a)?s:(i[c]=s,t.mul(s,a)),t.ONE),o=t.inv(r);return e.reduceRight((s,a,c)=>t.is0(a)?s:(i[c]=t.mul(s,i[c]),t.mul(s,a)),o),i}function Lr(t,e){let n=(t.ORDER-F)/ze,i=t.pow(e,n),r=t.eql(i,t.ONE),o=t.eql(i,t.ZERO),s=t.eql(i,t.neg(t.ONE));if(!r&&!o&&!s)throw new Error("invalid Legendre symbol result");return r?1:o?0:-1}function na(t,e){e!==void 0&&Ke(e);let n=e!==void 0?e:t.toString(2).length,i=Math.ceil(n/8);return{nBitLength:n,nByteLength:i}}var ui=class{ORDER;BITS;BYTES;isLE;ZERO=j;ONE=F;_lengths;_sqrt;_mod;constructor(e,n={}){if(e<=j)throw new Error("invalid field: expected ORDER > 0, got "+e);let i;this.isLE=!1,n!=null&&typeof n=="object"&&(typeof n.BITS=="number"&&(i=n.BITS),typeof n.sqrt=="function"&&(this.sqrt=n.sqrt),typeof n.isLE=="boolean"&&(this.isLE=n.isLE),n.allowedLengths&&(this._lengths=n.allowedLengths?.slice()),typeof n.modFromBytes=="boolean"&&(this._mod=n.modFromBytes));let{nBitLength:r,nByteLength:o}=na(e,i);if(o>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=e,this.BITS=r,this.BYTES=o,this._sqrt=void 0,Object.preventExtensions(this)}create(e){return me(e,this.ORDER)}isValid(e){if(typeof e!="bigint")throw new Error("invalid field element: expected bigint, got "+typeof e);return j<=e&&e<this.ORDER}is0(e){return e===j}isValidNot0(e){return!this.is0(e)&&this.isValid(e)}isOdd(e){return(e&F)===F}neg(e){return me(-e,this.ORDER)}eql(e,n){return e===n}sqr(e){return me(e*e,this.ORDER)}add(e,n){return me(e+n,this.ORDER)}sub(e,n){return me(e-n,this.ORDER)}mul(e,n){return me(e*n,this.ORDER)}pow(e,n){return ta(this,e,n)}div(e,n){return me(e*Rr(n,this.ORDER),this.ORDER)}sqrN(e){return e*e}addN(e,n){return e+n}subN(e,n){return e-n}mulN(e,n){return e*n}inv(e){return Rr(e,this.ORDER)}sqrt(e){return this._sqrt||(this._sqrt=Qs(this.ORDER)),this._sqrt(this,e)}toBytes(e){return this.isLE?li(e,this.BYTES):Wt(e,this.BYTES)}fromBytes(e,n=!1){z(e);let{_lengths:i,BYTES:r,isLE:o,ORDER:s,_mod:a}=this;if(i){if(!i.includes(e.length)||e.length>r)throw new Error("Field.fromBytes: expected "+i+" bytes, got "+e.length);let l=new Uint8Array(r);l.set(e,o?0:l.length-e.length),e=l}if(e.length!==r)throw new Error("Field.fromBytes: expected "+r+" bytes, got "+e.length);let c=o?ci(e):Je(e);if(a&&(c=me(c,s)),!n&&!this.isValid(c))throw new Error("invalid field element: outside of range 0..ORDER");return c}invertBatch(e){return pi(this,e)}cmov(e,n,i){return i?n:e}};function Qe(t,e={}){return new ui(t,e)}function Hr(t){if(typeof t!="bigint")throw new Error("field order must be bigint");let e=t.toString(2).length;return Math.ceil(e/8)}function ia(t){let e=Hr(t);return e+Math.ceil(e/2)}function Dr(t,e,n=!1){z(t);let i=t.length,r=Hr(e),o=ia(e);if(i<16||i<o||i>1024)throw new Error("expected "+o+"-1024 bytes of input, got "+i);let s=n?ci(t):Je(t),a=me(s,e-F)+F;return n?li(a,r):Wt(a,r)}var et=BigInt(0),Ue=BigInt(1);function St(t,e){let n=e.negate();return t?n:e}function bi(t,e){let n=pi(t.Fp,e.map(i=>i.Z));return e.map((i,r)=>t.fromAffine(i.toAffine(n[r])))}function $r(t,e){if(!Number.isSafeInteger(t)||t<=0||t>e)throw new Error("invalid window size, expected [1.."+e+"], got W="+t)}function mi(t,e){$r(t,e);let n=Math.ceil(e/t)+1,i=2**(t-1),r=2**t,o=jt(t),s=BigInt(t);return{windows:n,windowSize:i,mask:o,maxNumber:r,shiftBy:s}}function Zr(t,e,n){let{windowSize:i,mask:r,maxNumber:o,shiftBy:s}=n,a=Number(t&r),c=t>>s;a>i&&(a-=o,c+=Ue);let l=e*i,h=l+Math.abs(a)-1,u=a===0,f=a<0,p=e%2!==0;return{nextN:c,offset:h,isZero:u,isNeg:f,isNegF:p,offsetF:l}}var gi=new WeakMap,qr=new WeakMap;function yi(t){return qr.get(t)||1}function zr(t){if(t!==et)throw new Error("invalid wNAF")}var Gt=class{BASE;ZERO;Fn;bits;constructor(e,n){this.BASE=e.BASE,this.ZERO=e.ZERO,this.Fn=e.Fn,this.bits=n}_unsafeLadder(e,n,i=this.ZERO){let r=e;for(;n>et;)n&Ue&&(i=i.add(r)),r=r.double(),n>>=Ue;return i}precomputeWindow(e,n){let{windows:i,windowSize:r}=mi(n,this.bits),o=[],s=e,a=s;for(let c=0;c<i;c++){a=s,o.push(a);for(let l=1;l<r;l++)a=a.add(s),o.push(a);s=a.double()}return o}wNAF(e,n,i){if(!this.Fn.isValid(i))throw new Error("invalid scalar");let r=this.ZERO,o=this.BASE,s=mi(e,this.bits);for(let a=0;a<s.windows;a++){let{nextN:c,offset:l,isZero:h,isNeg:u,isNegF:f,offsetF:p}=Zr(i,a,s);i=c,h?o=o.add(St(f,n[p])):r=r.add(St(u,n[l]))}return zr(i),{p:r,f:o}}wNAFUnsafe(e,n,i,r=this.ZERO){let o=mi(e,this.bits);for(let s=0;s<o.windows&&i!==et;s++){let{nextN:a,offset:c,isZero:l,isNeg:h}=Zr(i,s,o);if(i=a,!l){let u=n[c];r=r.add(h?u.negate():u)}}return zr(i),r}getPrecomputes(e,n,i){let r=gi.get(n);return r||(r=this.precomputeWindow(n,e),e!==1&&(typeof i=="function"&&(r=i(r)),gi.set(n,r))),r}cached(e,n,i){let r=yi(e);return this.wNAF(r,this.getPrecomputes(r,e,i),n)}unsafe(e,n,i,r){let o=yi(e);return o===1?this._unsafeLadder(e,n,r):this.wNAFUnsafe(o,this.getPrecomputes(o,e,i),n,r)}createCache(e,n){$r(n,this.bits),qr.set(e,n),gi.delete(e)}hasCache(e){return yi(e)!==1}};function Fr(t,e,n,i){let r=e,o=t.ZERO,s=t.ZERO;for(;n>et||i>et;)n&Ue&&(o=o.add(r)),i&Ue&&(s=s.add(r)),r=r.double(),n>>=Ue,i>>=Ue;return{p1:o,p2:s}}function Ur(t,e,n){if(e){if(e.ORDER!==t)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return Or(e),e}else return Qe(t,{isLE:n})}function Vr(t,e,n={},i){if(i===void 0&&(i=t==="edwards"),!e||typeof e!="object")throw new Error(`expected valid ${t} CURVE object`);for(let c of["p","n","h"]){let l=e[c];if(!(typeof l=="bigint"&&l>et))throw new Error(`CURVE.${c} must be positive bigint`)}let r=Ur(e.p,n.Fp,i),o=Ur(e.n,n.Fn,i),a=["Gx","Gy","a",t==="weierstrass"?"b":"d"];for(let c of a)if(!r.isValid(e[c]))throw new Error(`CURVE.${c} must be valid field element of CURVE.Fp`);return e=Object.freeze(Object.assign({},e)),{CURVE:e,Fp:r,Fn:o}}function wi(t,e){return function(i){let r=t(i);return{secretKey:r,publicKey:e(r)}}}var Wr=(t,e)=>(t+(t>=0?e:-e)/oa)/e;function ra(t,e,n){let[[i,r],[o,s]]=e,a=Wr(s*t,n),c=Wr(-r*t,n),l=t-a*i-c*o,h=-a*r-c*s,u=l<kt,f=h<kt;u&&(l=-l),f&&(h=-h);let p=jt(Math.ceil(di(n)/2))+Xt;if(l<kt||l>=p||h<kt||h>=p)throw new Error("splitScalar (endomorphism): failed, k="+t);return{k1neg:u,k1:l,k2neg:f,k2:h}}var kt=BigInt(0),Xt=BigInt(1),oa=BigInt(2),Yt=BigInt(3),sa=BigInt(4);function jr(t,e={}){let n=Vr("weierstrass",t,e),{Fp:i,Fn:r}=n,o=n.CURVE,{h:s,n:a}=o;Kt(e,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object"});let{endo:c}=e;if(c&&(!i.is0(o.a)||typeof c.beta!="bigint"||!Array.isArray(c.basises)))throw new Error('invalid endo: expected "beta": bigint and "basises": array');let l=ca(i,r);function h(){if(!i.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function u(M,y,v){let{x:S,y:R}=y.toAffine(),I=i.toBytes(S);if(ai(v,"isCompressed"),v){h();let P=!i.isOdd(R);return be(aa(P),I)}else return be(Uint8Array.of(4),I,i.toBytes(R))}function f(M){z(M,void 0,"Point");let{publicKey:y,publicKeyUncompressed:v}=l,S=M.length,R=M[0],I=M.subarray(1);if(S===y&&(R===2||R===3)){let P=i.fromBytes(I);if(!i.isValid(P))throw new Error("bad point: is not on curve, wrong x");let L=g(P),A;try{A=i.sqrt(L)}catch(ne){let $=ne instanceof Error?": "+ne.message:"";throw new Error("bad point: is not on curve, sqrt error"+$)}h();let C=i.isOdd(A);return(R&1)===1!==C&&(A=i.neg(A)),{x:P,y:A}}else if(S===v&&R===4){let P=i.BYTES,L=i.fromBytes(I.subarray(0,P)),A=i.fromBytes(I.subarray(P,P*2));if(!x(L,A))throw new Error("bad point: is not on curve");return{x:L,y:A}}else throw new Error(`bad point: got length ${S}, expected compressed=${y} or uncompressed=${v}`)}let p=e.toBytes||u,m=e.fromBytes||f;function g(M){let y=i.sqr(M),v=i.mul(y,M);return i.add(i.add(v,i.mul(M,o.a)),o.b)}function x(M,y){let v=i.sqr(y),S=g(M);return i.eql(v,S)}if(!x(o.Gx,o.Gy))throw new Error("bad curve params: generator point");let b=i.mul(i.pow(o.a,Yt),sa),k=i.mul(i.sqr(o.b),BigInt(27));if(i.is0(i.add(b,k)))throw new Error("bad curve params: a or b");function E(M,y,v=!1){if(!i.isValid(y)||v&&i.is0(y))throw new Error(`bad point coordinate ${M}`);return y}function O(M){if(!(M instanceof w))throw new Error("Weierstrass Point expected")}function U(M){if(!c||!c.basises)throw new Error("no endo");return ra(M,c.basises,r.ORDER)}let de=hi((M,y)=>{let{X:v,Y:S,Z:R}=M;if(i.eql(R,i.ONE))return{x:v,y:S};let I=M.is0();y==null&&(y=I?i.ONE:i.inv(R));let P=i.mul(v,y),L=i.mul(S,y),A=i.mul(R,y);if(I)return{x:i.ZERO,y:i.ZERO};if(!i.eql(A,i.ONE))throw new Error("invZ was invalid");return{x:P,y:L}}),yt=hi(M=>{if(M.is0()){if(e.allowInfinityPoint&&!i.is0(M.Y))return;throw new Error("bad point: ZERO")}let{x:y,y:v}=M.toAffine();if(!i.isValid(y)||!i.isValid(v))throw new Error("bad point: x or y not field elements");if(!x(y,v))throw new Error("bad point: equation left != right");if(!M.isTorsionFree())throw new Error("bad point: not in prime-order subgroup");return!0});function ge(M,y,v,S,R){return v=new w(i.mul(v.X,M),v.Y,v.Z),y=St(S,y),v=St(R,v),y.add(v)}class w{static BASE=new w(o.Gx,o.Gy,i.ONE);static ZERO=new w(i.ZERO,i.ONE,i.ZERO);static Fp=i;static Fn=r;X;Y;Z;constructor(y,v,S){this.X=E("x",y),this.Y=E("y",v,!0),this.Z=E("z",S),Object.freeze(this)}static CURVE(){return o}static fromAffine(y){let{x:v,y:S}=y||{};if(!y||!i.isValid(v)||!i.isValid(S))throw new Error("invalid affine point");if(y instanceof w)throw new Error("projective point not allowed");return i.is0(v)&&i.is0(S)?w.ZERO:new w(v,S,i.ONE)}static fromBytes(y){let v=w.fromAffine(m(z(y,void 0,"point")));return v.assertValidity(),v}static fromHex(y){return w.fromBytes(H(y))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(y=8,v=!0){return Y.createCache(this,y),v||this.multiply(Yt),this}assertValidity(){yt(this)}hasEvenY(){let{y}=this.toAffine();if(!i.isOdd)throw new Error("Field doesn't support isOdd");return!i.isOdd(y)}equals(y){O(y);let{X:v,Y:S,Z:R}=this,{X:I,Y:P,Z:L}=y,A=i.eql(i.mul(v,L),i.mul(I,R)),C=i.eql(i.mul(S,L),i.mul(P,R));return A&&C}negate(){return new w(this.X,i.neg(this.Y),this.Z)}double(){let{a:y,b:v}=o,S=i.mul(v,Yt),{X:R,Y:I,Z:P}=this,L=i.ZERO,A=i.ZERO,C=i.ZERO,N=i.mul(R,R),ne=i.mul(I,I),$=i.mul(P,P),_=i.mul(R,I);return _=i.add(_,_),C=i.mul(R,P),C=i.add(C,C),L=i.mul(y,C),A=i.mul(S,$),A=i.add(L,A),L=i.sub(ne,A),A=i.add(ne,A),A=i.mul(L,A),L=i.mul(_,L),C=i.mul(S,C),$=i.mul(y,$),_=i.sub(N,$),_=i.mul(y,_),_=i.add(_,C),C=i.add(N,N),N=i.add(C,N),N=i.add(N,$),N=i.mul(N,_),A=i.add(A,N),$=i.mul(I,P),$=i.add($,$),N=i.mul($,_),L=i.sub(L,N),C=i.mul($,ne),C=i.add(C,C),C=i.add(C,C),new w(L,A,C)}add(y){O(y);let{X:v,Y:S,Z:R}=this,{X:I,Y:P,Z:L}=y,A=i.ZERO,C=i.ZERO,N=i.ZERO,ne=o.a,$=i.mul(o.b,Yt),_=i.mul(v,I),he=i.mul(S,P),ue=i.mul(R,L),Ve=i.add(v,S),W=i.add(I,P);Ve=i.mul(Ve,W),W=i.add(_,he),Ve=i.sub(Ve,W),W=i.add(v,R);let ye=i.add(I,L);return W=i.mul(W,ye),ye=i.add(_,ue),W=i.sub(W,ye),ye=i.add(S,R),A=i.add(P,L),ye=i.mul(ye,A),A=i.add(he,ue),ye=i.sub(ye,A),N=i.mul(ne,W),A=i.mul($,ue),N=i.add(A,N),A=i.sub(he,N),N=i.add(he,N),C=i.mul(A,N),he=i.add(_,_),he=i.add(he,_),ue=i.mul(ne,ue),W=i.mul($,W),he=i.add(he,ue),ue=i.sub(_,ue),ue=i.mul(ne,ue),W=i.add(W,ue),_=i.mul(he,W),C=i.add(C,_),_=i.mul(ye,W),A=i.mul(Ve,A),A=i.sub(A,_),_=i.mul(Ve,he),N=i.mul(ye,N),N=i.add(N,_),new w(A,C,N)}subtract(y){return this.add(y.negate())}is0(){return this.equals(w.ZERO)}multiply(y){let{endo:v}=e;if(!r.isValidNot0(y))throw new Error("invalid scalar: out of range");let S,R,I=P=>Y.cached(this,P,L=>bi(w,L));if(v){let{k1neg:P,k1:L,k2neg:A,k2:C}=U(y),{p:N,f:ne}=I(L),{p:$,f:_}=I(C);R=ne.add(_),S=ge(v.beta,N,$,P,A)}else{let{p:P,f:L}=I(y);S=P,R=L}return bi(w,[S,R])[0]}multiplyUnsafe(y){let{endo:v}=e,S=this;if(!r.isValid(y))throw new Error("invalid scalar: out of range");if(y===kt||S.is0())return w.ZERO;if(y===Xt)return S;if(Y.hasCache(this))return this.multiply(y);if(v){let{k1neg:R,k1:I,k2neg:P,k2:L}=U(y),{p1:A,p2:C}=Fr(w,S,I,L);return ge(v.beta,A,C,R,P)}else return Y.unsafe(S,y)}toAffine(y){return de(this,y)}isTorsionFree(){let{isTorsionFree:y}=e;return s===Xt?!0:y?y(w,this):Y.unsafe(this,a).is0()}clearCofactor(){let{clearCofactor:y}=e;return s===Xt?this:y?y(w,this):this.multiplyUnsafe(s)}isSmallOrder(){return this.multiplyUnsafe(s).is0()}toBytes(y=!0){return ai(y,"isCompressed"),this.assertValidity(),p(w,this,y)}toHex(y=!0){return B(this.toBytes(y))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}}let te=r.BITS,Y=new Gt(w,e.endo?Math.ceil(te/2):te);return w.BASE.precompute(8),w}function aa(t){return Uint8Array.of(t?2:3)}function ca(t,e){return{secretKey:e.BYTES,publicKey:1+t.BYTES,publicKeyUncompressed:1+2*t.BYTES,publicKeyHasPrefix:!0,signature:2*e.BYTES}}var en={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},la={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]},da=BigInt(0),xi=BigInt(2);function ha(t){let e=en.p,n=BigInt(3),i=BigInt(6),r=BigInt(11),o=BigInt(22),s=BigInt(23),a=BigInt(44),c=BigInt(88),l=t*t*t%e,h=l*l*t%e,u=Q(h,n,e)*h%e,f=Q(u,n,e)*h%e,p=Q(f,xi,e)*l%e,m=Q(p,r,e)*p%e,g=Q(m,o,e)*m%e,x=Q(g,a,e)*g%e,b=Q(x,c,e)*x%e,k=Q(b,a,e)*g%e,E=Q(k,n,e)*h%e,O=Q(E,s,e)*m%e,U=Q(O,i,e)*l%e,de=Q(U,xi,e);if(!Jt.eql(Jt.sqr(de),t))throw new Error("Cannot find square root");return de}var Jt=Qe(en.p,{sqrt:ha}),tt=jr(en,{Fp:Jt,endo:la});var Kr={};function Qt(t,...e){let n=Kr[t];if(n===void 0){let i=Ze(Tr(t));n=be(i,i),Kr[t]=n}return Ze(be(n,...e))}var Ei=t=>t.toBytes(!0).slice(1),Ai=t=>t%xi===da;function vi(t){let{Fn:e,BASE:n}=tt,i=e.fromBytes(t),r=n.multiply(i);return{scalar:Ai(r.y)?i:e.neg(i),bytes:Ei(r)}}function Yr(t){let e=Jt;if(!e.isValidNot0(t))throw new Error("invalid x: Fail if x \u2265 p");let n=e.create(t*t),i=e.create(n*t+BigInt(7)),r=e.sqrt(i);Ai(r)||(r=e.neg(r));let o=tt.fromAffine({x:t,y:r});return o.assertValidity(),o}var Tt=Je;function Xr(...t){return tt.Fn.create(Tt(Qt("BIP0340/challenge",...t)))}function Gr(t){return vi(t).bytes}function ua(t,e,n=xt(32)){let{Fn:i}=tt,r=z(t,void 0,"message"),{bytes:o,scalar:s}=vi(e),a=z(n,32,"auxRand"),c=i.toBytes(s^Tt(Qt("BIP0340/aux",a))),l=Qt("BIP0340/nonce",c,o,r),{bytes:h,scalar:u}=vi(l),f=Xr(h,o,r),p=new Uint8Array(64);if(p.set(h,0),p.set(i.toBytes(i.create(u+f*s)),32),!Jr(p,r,o))throw new Error("sign: Invalid signature produced");return p}function Jr(t,e,n){let{Fp:i,Fn:r,BASE:o}=tt,s=z(t,64,"signature"),a=z(e,void 0,"message"),c=z(n,32,"publicKey");try{let l=Yr(Tt(c)),h=Tt(s.subarray(0,32));if(!i.isValidNot0(h))return!1;let u=Tt(s.subarray(32,64));if(!r.isValidNot0(u))return!1;let f=Xr(r.toBytes(h),Ei(l),a),p=o.multiplyUnsafe(u).add(l.multiplyUnsafe(r.neg(f))),{x:m,y:g}=p.toAffine();return!(p.is0()||!Ai(g)||m!==h)}catch{return!1}}var ae=(()=>{let n=(i=xt(48))=>Dr(i,en.n);return{keygen:wi(n,Gr),getPublicKey:Gr,sign:ua,verify:Jr,Point:tt,utils:{randomSecretKey:n,taggedHash:Qt,lift_x:Yr,pointToBytes:Ei},lengths:{secretKey:32,publicKey:32,publicKeyHasPrefix:!1,signature:64,seed:48}}})();var Od=new TextDecoder("utf-8"),fa=new TextEncoder;function pa(t){if(t.length!==64)return!1;for(let e=0;e<64;e++){let n=t.charCodeAt(e);if(isNaN(n)||n<48||n>102||n>57&&n<97)return!1}return!0}var nt=Symbol("verified"),ma=t=>t instanceof Object;function ga(t){if(!ma(t)||typeof t.kind!="number"||typeof t.content!="string"||typeof t.created_at!="number"||typeof t.pubkey!="string"||!pa(t.pubkey)||!Array.isArray(t.tags))return!1;for(let e=0;e<t.tags.length;e++){let n=t.tags[e];if(!Array.isArray(n))return!1;for(let i=0;i<n.length;i++)if(typeof n[i]!="string")return!1}return!0}var ya=class{generateSecretKey(){return ae.utils.randomSecretKey()}getPublicKey(t){return B(ae.getPublicKey(t))}finalizeEvent(t,e){let n=t;return n.pubkey=B(ae.getPublicKey(e)),n.id=Si(n),n.sig=B(ae.sign(H(Si(n)),e)),n[nt]=!0,n}verifyEvent(t){if(typeof t[nt]=="boolean")return t[nt];try{let e=Si(t);if(e!==t.id)return t[nt]=!1,!1;let n=ae.verify(H(t.sig),H(e),H(t.pubkey));return t[nt]=n,n}catch{return t[nt]=!1,!1}}};function ba(t){if(!ga(t))throw new Error("can't serialize event with wrong or missing properties");return JSON.stringify([0,t.pubkey,t.created_at,t.kind,t.tags,t.content])}function Si(t){let e=Ze(fa.encode(ba(t)));return B(e)}var tn=new ya,Qr=tn.generateSecretKey,Dd=tn.getPublicKey,eo=tn.finalizeEvent,$e=tn.verifyEvent;var wa={titleTo:t=>`To ${t}`,close:"Close",back:"Back",zap:"Send a Zap",zapShort:"Zap",zapAmount:t=>`Send ${t} ${X(t)}`,received:"Received Zaps",seeReceived:"See received Zaps",openList:"Open the list of Zaps",loading:"Loading...",empty:["No Zaps yet!","Send the first Zap!"],more:"Show more",showing:t=>`Showing ${t} Zaps`,noneVerified:"No Zaps could be verified yet.",openUnverified:"See the unverified Zaps",unreachable:"Couldn't reach the relays.",retry:"Try again",anonymousSender:"anonymous",nameless:"nameless",unverified:"unverified",unverifiedHint:"This can't be shown to come from the recipient's current wallet. It may be from a wallet they used before, for somebody else, or fake.",openPost:"Open the zapped post",sendTo:"To",you:"You",preview:"This is how it will look",extensionAccount:"Extension account",showName:"Show my name",logIn:"Log in to show my name",change:"Change",changeAccount:"Change the account",amount:"Amount in sats",pickAmount:"Pick an amount",comment:"Comment (optional)",anonymous:"Zap anonymously",publicNamed:"Anyone will be able to see your name, the amount and your comment.",publicAnonymous:"Your name won't be shown. Anyone will be able to see the amount and your comment.",approveInApp:"Approve it in your signer app",approveInNosskey:"Approve it in Nosskey",split:t=>`This post asks to split Zaps between ${t} people. This Zap will go to the author alone.`,doubts:{contact:"The relay names this account as its contact. That may not be where its operator wants to receive money, so check who it is first.",otherAdmin:"This Zap goes to somebody other than the administrator that the relay names. Check who it is first.",unknownAdmin:"It couldn't be checked whether this account runs the relay. Check who it is first."},checkingRecipient:"Checking the recipient...",confirmContact:"Zap this account",gettingInvoice:"Getting an invoice...",wholeSats:"Enter a whole number of sats.",range:(t,e)=>`The recipient's wallet accepts ${t} to ${e} sats.`,payment:"Payment",payTo:t=>`to ${t}`,waiting:"Waiting for the payment... If you have paid already, you can close this. Don't pay again.",copy:"Copy invoice",copied:"Copied!",copyFailed:"Couldn't copy",browserWallet:"Pay with the browser wallet",browserWalletFailed:"The browser wallet didn't pay. You can pay with the QR code instead.",wallet:"Lightning wallet",defaultWallet:"Default wallet",otherWallet:"Another wallet",openWallet:"Open wallet",sent:"Payment sent. Waiting for the Zap to arrive...",arrived:"Your Zap has arrived",errors:{noPost:"Couldn't find the post to zap on the relays.",noRecipient:"This page doesn't say who receives its Zaps, so there is nobody to zap.",relayUnreachable:"Couldn't read the relay's information, so there is nobody to zap.",noRelayContact:"The relay doesn't say whose it is, so there is nobody to zap.",noProfile:"Couldn't find the recipient's profile on the relays.",noAddress:"The recipient has no Lightning address, so they can't receive Zaps.",walletUnreachable:"Couldn't reach the recipient's Lightning wallet.",zapsUnsupported:"The recipient's wallet doesn't support Zaps.",walletInvalid:"The recipient's wallet sent an invalid answer.",walletRefused:"The recipient's wallet refused the request.",wrongAmount:"The recipient's wallet sent an invoice for a different amount, so it isn't shown.",notAZap:"The recipient's wallet returned a plain payment invoice instead of a Zap, so it isn't shown.",notSigned:"The Zap wasn't signed. Try again, or send it anonymously.",badSignature:"The signature that came back is invalid."},unknownError:"Something went wrong. Please try again."},xa={titleTo:t=>`${t} \u3078\u306EZap`,close:"\u9589\u3058\u308B",back:"\u623B\u308B",zap:"Zap\u3092\u9001\u308B",zapShort:"Zap",zapAmount:t=>`${t} ${X(t)}\u3092\u9001\u308B`,received:"\u5C4A\u3044\u305FZap",seeReceived:"\u5C4A\u3044\u305FZap\u3092\u898B\u308B",openList:"Zap\u306E\u4E00\u89A7\u3092\u958B\u304F",loading:"\u8AAD\u307F\u8FBC\u307F\u4E2D...",empty:["\u307E\u3060Zap\u304C\u3042\u308A\u307E\u305B\u3093","\u6700\u521D\u306EZap\u3092\u9001\u308D\u3046\uFF01"],more:"\u3082\u3063\u3068\u898B\u308B",showing:t=>`${t}\u4EF6\u306EZap\u3092\u8868\u793A\u3057\u3066\u3044\u307E\u3059`,noneVerified:"\u78BA\u8A8D\u3067\u304D\u305FZap\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093\u3002",openUnverified:"\u672A\u78BA\u8A8D\u306EZap\u3092\u898B\u308B",unreachable:"\u30EA\u30EC\u30FC\u306B\u3064\u306A\u304C\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",retry:"\u3082\u3046\u4E00\u5EA6\u8A66\u3059",anonymousSender:"\u533F\u540D",nameless:"\u540D\u524D\u306A\u3057",unverified:"\u672A\u78BA\u8A8D",unverifiedHint:"\u53D7\u53D6\u4EBA\u304C\u4ECA\u4F7F\u3063\u3066\u3044\u308B\u30A6\u30A9\u30EC\u30C3\u30C8\u304B\u3089\u51FA\u305F\u3082\u306E\u3060\u3068\u78BA\u8A8D\u3067\u304D\u307E\u305B\u3093\u3002\u4EE5\u524D\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3084\u5225\u306E\u4EBA\u306B\u5C4A\u3044\u305F\u3082\u306E\u304B\u3001\u507D\u306EZap\u306E\u53EF\u80FD\u6027\u304C\u3042\u308A\u307E\u3059\u3002",openPost:"Zap\u3055\u308C\u305F\u6295\u7A3F\u3092\u958B\u304F",sendTo:"\u9001\u308A\u5148",you:"\u3042\u306A\u305F",preview:"\u3053\u3046\u8868\u793A\u3055\u308C\u307E\u3059",extensionAccount:"\u62E1\u5F35\u6A5F\u80FD\u306E\u30A2\u30AB\u30A6\u30F3\u30C8",showName:"\u540D\u524D\u3092\u8868\u793A",logIn:"\u30ED\u30B0\u30A4\u30F3\u3057\u3066\u540D\u524D\u3092\u51FA\u3059",change:"\u5909\u66F4",changeAccount:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u5909\u66F4",amount:"\u91D1\u984D\uFF08sats\uFF09",pickAmount:"\u91D1\u984D\u3092\u9078\u3076",comment:"\u30B3\u30E1\u30F3\u30C8\uFF08\u4EFB\u610F\uFF09",anonymous:"\u533F\u540D\u3067\u9001\u308B",publicNamed:"\u3042\u306A\u305F\u306E\u540D\u524D\u3001\u91D1\u984D\u3001\u30B3\u30E1\u30F3\u30C8\u306F\u8AB0\u3067\u3082\u898B\u3089\u308C\u307E\u3059\u3002",publicAnonymous:"\u540D\u524D\u306F\u51FA\u307E\u305B\u3093\u3002\u91D1\u984D\u3068\u30B3\u30E1\u30F3\u30C8\u306F\u8AB0\u3067\u3082\u898B\u3089\u308C\u307E\u3059\u3002",approveInApp:"\u7F72\u540D\u30A2\u30D7\u30EA\u3067\u8A31\u53EF\u3057\u3066\u304F\u3060\u3055\u3044",approveInNosskey:"Nosskey\u3067\u8A31\u53EF\u3057\u3066\u304F\u3060\u3055\u3044",split:t=>`\u3053\u306E\u6295\u7A3F\u306FZap\u3092${t}\u4EBA\u3067\u5206\u3051\u308B\u8A2D\u5B9A\u3067\u3059\u304C\u3001\u3053\u306EZap\u306F\u6295\u7A3F\u8005\u3060\u3051\u306B\u5C4A\u304D\u307E\u3059\u3002`,doubts:{contact:"\u30EA\u30EC\u30FC\u304C\u9023\u7D61\u5148\u3068\u3057\u3066\u516C\u958B\u3057\u3066\u3044\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002\u904B\u55B6\u8005\u306E\u53D7\u53D6\u53E3\u3068\u306F\u9650\u3089\u306A\u3044\u306E\u3067\u3001\u5148\u306B\u8AB0\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304B\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",otherAdmin:"\u3053\u306EZap\u306F\u3001\u30EA\u30EC\u30FC\u304C\u516C\u958B\u3057\u3066\u3044\u308B\u7BA1\u7406\u8005\u3068\u306F\u5225\u306E\u4EBA\u306B\u5C4A\u304D\u307E\u3059\u3002\u5148\u306B\u8AB0\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304B\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",unknownAdmin:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u30EA\u30EC\u30FC\u306E\u7BA1\u7406\u8005\u304B\u3069\u3046\u304B\u3092\u78BA\u304B\u3081\u3089\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u5148\u306B\u8AB0\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304B\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002"},checkingRecipient:"\u53D7\u53D6\u4EBA\u3092\u78BA\u8A8D\u4E2D...",confirmContact:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u306B\u9001\u308B",gettingInvoice:"\u30A4\u30F3\u30DC\u30A4\u30B9\u3092\u53D6\u5F97\u4E2D...",wholeSats:"sats\u3092\u6574\u6570\u3067\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",range:(t,e)=>`\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304C\u53D7\u3051\u53D6\u308C\u308B\u306E\u306F${t}\u301C${e} sats\u3067\u3059\u3002`,payment:"\u652F\u6255\u3044",payTo:t=>`\u5B9B\u5148: ${t}`,waiting:"\u652F\u6255\u3044\u3092\u5F85\u3063\u3066\u3044\u307E\u3059... \u652F\u6255\u3044\u6E08\u307F\u306A\u3089\u9589\u3058\u3066\u304B\u307E\u3044\u307E\u305B\u3093\u3002\u3082\u3046\u4E00\u5EA6\u6255\u3046\u5FC5\u8981\u306F\u3042\u308A\u307E\u305B\u3093\u3002",copy:"\u30A4\u30F3\u30DC\u30A4\u30B9\u3092\u30B3\u30D4\u30FC",copied:"\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F",copyFailed:"\u30B3\u30D4\u30FC\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F",browserWallet:"\u30D6\u30E9\u30A6\u30B6\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3067\u6255\u3046",browserWalletFailed:"\u30D6\u30E9\u30A6\u30B6\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3067\u306F\u652F\u6255\u308F\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002QR\u30B3\u30FC\u30C9\u3067\u3082\u652F\u6255\u3048\u307E\u3059\u3002",wallet:"\u30E9\u30A4\u30C8\u30CB\u30F3\u30B0\u30A6\u30A9\u30EC\u30C3\u30C8",defaultWallet:"\u6A19\u6E96\u306E\u30A6\u30A9\u30EC\u30C3\u30C8",otherWallet:"\u307B\u304B\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3092\u9078\u3076",openWallet:"\u30A6\u30A9\u30EC\u30C3\u30C8\u3092\u958B\u304F",sent:"\u652F\u6255\u3044\u307E\u3057\u305F\u3002Zap\u304C\u5C4A\u304F\u306E\u3092\u5F85\u3063\u3066\u3044\u307E\u3059...",arrived:"Zap\u304C\u5C4A\u304D\u307E\u3057\u305F",errors:{noPost:"Zap\u3059\u308B\u6295\u7A3F\u304C\u30EA\u30EC\u30FC\u306B\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",noRecipient:"\u3053\u306E\u30DA\u30FC\u30B8\u306B\u306FZap\u306E\u53D7\u53D6\u4EBA\u304C\u8A2D\u5B9A\u3055\u308C\u3066\u3044\u306A\u3044\u305F\u3081\u3001\u9001\u308A\u5148\u304C\u3042\u308A\u307E\u305B\u3093\u3002",relayUnreachable:"\u30EA\u30EC\u30FC\u306E\u60C5\u5831\u3092\u8AAD\u3081\u306A\u3044\u305F\u3081\u3001Zap\u306E\u9001\u308A\u5148\u304C\u5206\u304B\u308A\u307E\u305B\u3093\u3002",noRelayContact:"\u30EA\u30EC\u30FC\u304C\u7BA1\u7406\u8005\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u516C\u958B\u3057\u3066\u3044\u306A\u3044\u305F\u3081\u3001Zap\u306E\u9001\u308A\u5148\u304C\u3042\u308A\u307E\u305B\u3093\u3002",noProfile:"\u53D7\u53D6\u4EBA\u306E\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u304C\u30EA\u30EC\u30FC\u306B\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",noAddress:"\u53D7\u53D6\u4EBA\u304C\u30E9\u30A4\u30C8\u30CB\u30F3\u30B0\u30A2\u30C9\u30EC\u30B9\u3092\u8A2D\u5B9A\u3057\u3066\u3044\u306A\u3044\u305F\u3081\u3001Zap\u3092\u9001\u308C\u307E\u305B\u3093\u3002",walletUnreachable:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306B\u3064\u306A\u304C\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",zapsUnsupported:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306FZap\u306B\u5BFE\u5FDC\u3057\u3066\u3044\u307E\u305B\u3093\u3002",walletInvalid:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304B\u3089\u6B63\u3057\u3044\u5FDC\u7B54\u304C\u3042\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",walletRefused:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306B\u65AD\u3089\u308C\u307E\u3057\u305F\u3002",wrongAmount:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304B\u3089\u9055\u3046\u91D1\u984D\u306E\u30A4\u30F3\u30DC\u30A4\u30B9\u304C\u5C4A\u3044\u305F\u305F\u3081\u3001\u8868\u793A\u3057\u307E\u305B\u3093\u3002",notAZap:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304CZap\u3067\u306F\u306A\u3044\u901A\u5E38\u306E\u30A4\u30F3\u30DC\u30A4\u30B9\u3092\u8FD4\u3057\u305F\u305F\u3081\u3001\u8868\u793A\u3057\u307E\u305B\u3093\u3002",notSigned:"\u7F72\u540D\u3055\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u8A66\u3059\u304B\u3001\u533F\u540D\u3067\u9001\u3063\u3066\u304F\u3060\u3055\u3044\u3002",badSignature:"\u6B63\u3057\u3044\u7F72\u540D\u304C\u8FD4\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002"},unknownError:"\u3046\u307E\u304F\u3044\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u8A66\u3057\u3066\u304F\u3060\u3055\u3044\u3002"},va={en:wa,ja:xa};function it(t){let e=t?[t]:navigator.languages;for(let n of e){let i=n.toLowerCase().split("-")[0];if(i==="ja"||i==="en")return i}return"en"}var G=t=>va[t];function Rt(t,e){if(t.length<=e)return t;let n=[...t];return n.length>e?`${n.slice(0,e-1).join("")}\u2026`:t}var nn=(t,e,n)=>t.length>e?`${t.slice(0,e-n-1)}\u2026${t.slice(-n)}`:t;function Te(t,e){if(!(t instanceof T))return e.unknownError;let n=e.errors[t.code];return t.detail?`${n} (${t.detail})`:n}var T=class extends Error{code;detail;constructor(e,n){super(n?`${e}: ${n}`:e),this.code=e,this.detail=n}},Ea=/^[0-9a-f]{64}$/i,Aa=/^([a-z0-9._+-]+)@([a-z0-9-]+(?:\.[a-z0-9-]+)+(?::\d+)?)$/i,Sa="be1d89794bf92de5dd64c1e60f6a2c70c140abac9932418fee30c5c637fe9479",ka=/(?:^|\.)(?:wallet|livingroom)ofsatoshi\.com$/i,no=new Set;function io(t){if(no.has(t.callback)||t.nostrPubkey.toLowerCase()===Sa)return!0;try{return ka.test(new URL(t.callback).hostname)}catch{return!1}}function ro(t){no.add(t.callback)}var Ta=90,Ra=50,to=t=>nn(t,Ta,Ra);function Ct(t){let e=t.lud16?.match(Aa);if(e){let[n,i,r]=e;return{url:`https://${r}/.well-known/lnurlp/${encodeURIComponent(i.toLowerCase())}`,label:to(n)}}if(t.lud06)try{let{prefix:n,words:i}=re.decode(t.lud06.toLowerCase(),2e3),r=new URL(new TextDecoder().decode(re.fromWords(i)));if(n==="lnurl"&&r.protocol==="https:")return{url:r.href,label:to(r.host)}}catch{}}var La=t=>re.encode("lnurl",re.toWords(new TextEncoder().encode(t)),2e3),rn=300*1e3,Lt=new Map,on=new Map;function oo(t,e){let n=on.get(t.url);if(n&&n.expiresAt>Date.now())return n.provider;let i=e?.getProvider(t.url,216e5);return i&&on.set(t.url,{provider:i,expiresAt:Date.now()+rn}),i}function so(t,e={}){let{force:n=!1,cache:i}=e;if(!n){let s=Lt.get(t.url);if(s&&s.expiresAt>Date.now())return s.provider;let a=i?.getProvider(t.url,216e5);if(a){let c=Promise.resolve(a),l=Date.now()+rn;return Lt.set(t.url,{provider:c,expiresAt:l}),on.set(t.url,{provider:a,expiresAt:l}),c}}let r=Ca(t),o=Date.now()+rn;return Lt.set(t.url,{provider:r,expiresAt:o}),r.then(s=>{on.set(t.url,{provider:s,expiresAt:Date.now()+rn}),i?.setProvider(t.url,s)},()=>{Lt.get(t.url)?.provider===r&&Lt.delete(t.url)}),r}async function Ca(t){let e=await co(t.url),{callback:n,allowsNostr:i,nostrPubkey:r,minSendable:o,maxSendable:s,commentAllowed:a,metadata:c}=e;if(i!==!0||typeof r!="string"||!Ea.test(r))throw new T("zapsUnsupported");if(typeof n!="string"||!_a(n))throw new T("walletInvalid");return{label:t.label,lnurl:La(t.url),callback:n,nostrPubkey:r.toLowerCase(),minMsats:Number(o)||1e3,maxMsats:Number(s)||1/0,commentAllowed:Number(a)||0,metadataHash:typeof c=="string"?await Ma(c):void 0}}async function ao(t,e,n){let i=new URL(t.callback);i.searchParams.set("amount",String(n)),i.searchParams.set("nostr",JSON.stringify(e)),i.searchParams.set("lnurl",t.lnurl);let r=e.content;r&&r.length<=t.commentAllowed&&i.searchParams.set("comment",r);let{pr:o}=await co(i.href);if(typeof o!="string")throw new T("walletInvalid");if(Ti(o)!==n)throw new T("wrongAmount");if(t.metadataHash&&Na(o)===t.metadataHash)throw new T("notAZap");return o}var Pa=21e6*1e8*1e3;function Ti(t){let e=Ia(t);return e!==void 0&&e<=Pa?e:void 0}function Na(t){let e=t.toLowerCase();if(!e.includes("1"))return;let n=re.decodeUnsafe(e,!1);if(!n||!/^ln(?:bc|tb|bcrt)/.test(n.prefix))return;let{words:i}=n,r=i.length-104;for(let o=7;o+3<=r;){let s=i[o],a=i[o+1]<<5|i[o+2],c=o+3;if(o=c+a,o>r)return;if(s===23&&a===52){let l=re.fromWordsUnsafe(i.slice(c,o));return l?.length===32?qn.encode(l):void 0}}}async function Ma(t){let e=globalThis.crypto?.subtle;if(e)try{let n=await e.digest("SHA-256",new TextEncoder().encode(t));return qn.encode(new Uint8Array(n))}catch{return}}function Ia(t){let e=t.match(/^lnbc(\d+)([munp]?)1[02-9ac-hj-np-z]+$/i);if(!e)return;let n=BigInt(e[1]);switch(e[2].toLowerCase()){case"m":return Number(n*100000000n);case"u":return Number(n*100000n);case"n":return Number(n*100n);case"p":return n%10n===0n?Number(n/10n):void 0;default:return Number(n*100000000000n)}}function _a(t){try{return new URL(t).protocol==="https:"}catch{return!1}}async function co(t){let e;try{e=await(await fetch(t,{signal:AbortSignal.timeout(15e3),credentials:"omit"})).json()}catch{throw new T("walletUnreachable")}if(!e||typeof e!="object")throw new T("walletInvalid");let n=e;if(n.status==="ERROR")throw new T("walletRefused",typeof n.reason=="string"?n.reason.slice(0,200):void 0);return n}var V=(t,e)=>t.tags.find(n=>n[0]===e)?.[1];var Ba=1440*60,sn=({signer:t,recipient:e},n)=>t===n.signer&&e===n.pubkey;function lo(t){let{target:e,recipient:n,address:i=e.address,kind:r,msats:o,comment:s,relays:a,lnurl:c}=t,l=[["relays",...a],["amount",String(o)],["lnurl",c],["p",n]];return e.eventId&&l.push(["e",e.eventId]),i&&l.push(["a",i]),r!==void 0&&l.push(["k",String(r)]),{kind:9734,created_at:Math.floor(Date.now()/1e3),content:s,tags:l}}function ho(t){return eo({...t,tags:[...t.tags,["anon"]]},Qr())}async function uo(t,e,n){let i;try{i=await(e?e.signEvent(t,n):window.nostr?.signEvent(t))}catch{}if(!i||typeof i!="object")throw new T("notSigned");let{id:r,pubkey:o,created_at:s,kind:a,tags:c,content:l,sig:h}=i,u={id:r,pubkey:o,created_at:s,kind:a,tags:c,content:l,sig:h},f=!1;try{f=a===t.kind&&l===t.content&&JSON.stringify(c)===JSON.stringify(t.tags)&&$e(u)}catch{}if(!f)throw new T("badSignature");if(e?.pubkey&&o!==e.pubkey)throw new T("notSigned");return u}function fo(t,e){if(t.kind!==9735||t.created_at>Date.now()/1e3+Ba)return;let n=V(t,"bolt11"),i=V(t,"description");if(!n||!i)return;let r=Oa(i);if(!r)return;let o=Ti(n),s=V(r,"amount");if(!o||s!==void 0&&Number(s)!==o)return;let a=V(r,"e"),c=V(r,"a"),l=c!==void 0&&(c===e.address||c===e.strictAddress);if(e.type==="profile"&&e.address===void 0&&V(r,"p")===e.pubkey||e.type==="event"&&a===e.eventId||l)return{id:t.id,createdAt:t.created_at,signer:t.pubkey,recipient:V(r,"p"),sender:r.tags.some(u=>u[0]==="anon")?void 0:r.pubkey,comment:r.content.trim(),msats:o,invoice:n.toLowerCase(),zappedEventId:a,zappedAddress:c}}function Oa(t){let e=t.replace(/[\u0000-\u001f]/g,n=>`\\u${n.charCodeAt(0).toString(16).padStart(4,"0")}`);for(let n of new Set([t,e]))try{let i=JSON.parse(n),r=typeof i=="string"?JSON.parse(i):i;if(r.kind===9734&&$e(r))return r}catch{}}function po(t){let e=t.tags.filter(i=>i[0]==="zap"&&/^[0-9a-f]{64}$/.test(i[1]??"")),n=e.some(i=>i[3]);return e.filter(i=>!n||Number(i[3])>0).map(i=>({pubkey:i[1],relay:i[2]||void 0}))}var Ri=600,rt=class{#e;#i;#t;#n;#r;#d;#s=new Set;#o=[];#a=new AbortController;#c=Math.floor(Date.now()/1e3);#l=1/0;#f=!1;#p;#g;constructor(e,n,i,r,o){if(this.#e=e,this.#i=n.then(s=>this.#t=s),this.#i.catch(()=>{}),this.#d=r,o){let s=[...o.receipts].sort((h,u)=>u.createdAt-h.createdAt);for(let h of s){if(this.#s.has(h.id))continue;let u=`${h.signer} ${h.invoice}`;this.#s.add(h.id),this.#s.add(u),this.#o.push(h)}let a=new Set(o.relays);this.#r={relays:a,until:o.until,isDone:o.isDone,readAt:o.cachedAt};let c=i.filter(h=>a.has(h)),l=i.filter(h=>!a.has(h));this.#n=[],c.length>0&&this.#n.push(this.#y(this.#r,c)),l.length>0||this.#n.length===0?this.#n.push({relays:l.length>0?l:i,hasAnswered:!1,isDone:!1}):this.#l=o.isDone?-1/0:o.until??1/0}else this.#n=[{relays:i,hasAnswered:!1,isDone:!1}]}#y({until:e,isDone:n,readAt:i},r){return{relays:r,until:e,isDone:n,readAt:i,complete:r,hasAnswered:!0}}get#u(){return this.#n.flatMap(({relays:e})=>e)}addRelays(e){let n=this.#u,i=e.filter(a=>!n.includes(a));if(i.length===0||this.#a.signal.aborted)return!1;let r=this.#r,o=r?i.filter(a=>r.relays.has(a)):[],s=r?i.filter(a=>!r.relays.has(a)):i;if(o.length>0&&r&&this.#n.push(this.#y(r,o)),s.length>0){let a={relays:s,hasAnswered:!1,isDone:!1};this.#n.push(a),this.#f&&this.#t&&this.#b(a,this.#t)}return this.#p&&this.listen(),s.length>0||o.length>0&&!r.isDone}snapshot(){let e=this.#n.filter(({hasAnswered:a})=>a);if(e.length===0)return;let n=[...this.#o].sort((a,c)=>c.createdAt-a.createdAt),i=[...new Set(e.flatMap(({complete:a=[]})=>a))],r={relays:i,isPartial:this.#u.some(a=>!i.includes(a)),cachedAt:Math.min(...e.map(({readAt:a=0})=>a))};if(n.length>20){let a=n.slice(0,20),c=this.#n.filter(({hasAnswered:h,isDone:u})=>h&&!u),l=Math.max(a[19].createdAt,...c.map(({until:h=1/0})=>h));return{receipts:a,isDone:!1,...Number.isFinite(l)?{until:l}:{},...r}}let o=this.#n.every(a=>a.isDone),s=o||!Number.isFinite(this.#l)?void 0:this.#l;return{receipts:n,isDone:o,...s!==void 0?{until:s}:{},...r}}async loadMore(){this.#f=!0;let e=await this.#i,n=({until:i=1/0})=>i;for(;;){let i=this.#n.filter(({isDone:l})=>!l);if(i.length===0)return"end";let r=Math.max(...i.map(n));if(r<this.#l)return this.#l=r,"more";let o=i.filter(l=>n(l)===r),s=l=>Promise.all(l.map(h=>h.loading??this.#b(h,e))),a=await s(o),c=o.filter((l,h)=>!a[h]);if(c.length>0&&c.length===o.length){let l=await s(i.filter(f=>!o.includes(f))),h=c.some(({hasAnswered:f})=>f),u=this.#n.some(({hasAnswered:f})=>f);if(!l.some(Boolean)&&(h||!u))return"unreachable"}if(this.#a.signal.aborted)return"end";for(let l of c)l.isDone=!0,l.complete=[]}}#b(e,n){return e.loading=this.#m(e,n).finally(()=>e.loading=void 0),e.loading}async#m(e,{receiptFilter:n}){let{relays:i,until:r}=e,o=new Map,s=!1,a=Date.now(),c=[];if(!await this.#e.collect(i,{...n,limit:20,until:r},u=>{o.set(u.id,u.created_at),s=this.#h(u)||s},{timeoutMs:8e3,signal:this.#a.signal,onAnswer:u=>c.push(u)}))return!1;if(e.hasAnswered=!0,e.readAt??=a,e.complete=e.complete?.filter(u=>c.includes(u))??c,o.size<20)return e.isDone=!0,!0;let h=[...o.values()].sort((u,f)=>f-u)[19];return e.until=s||h!==r?h:h-1,!0}listen({reconnect:e=!1,since:n}={}){if(this.#a.signal.aborted)return;if(!this.#t){this.#i.then(()=>this.listen({reconnect:e,since:n})).catch(()=>{});return}this.#p?.(),e&&!this.#n.some(({loading:r})=>r)&&this.#e.disconnect(this.#u);let i=this.#g?{kinds:[9735],"#p":[this.#g]}:this.#t.receiptFilter;this.#p=this.#e.subscribe(this.#u,{...i,since:n??this.#c-Ri},r=>this.#h(r))}expectFrom(e){e!==this.#g&&(this.#g=e,this.listen())}close(){this.#a.abort(),this.#p?.()}#h(e){if(!this.#t||this.#a.signal.aborted||this.#s.has(e.id))return!1;this.#s.add(e.id);let n=fo(e,this.#t);if(!n)return!0;let i=`${n.signer} ${n.invoice}`;return this.#s.has(i)||(this.#o.push(n),this.#d(n)),this.#s.add(i),!0}};async function mo(t,e,n,i){return n.length===0||!await Da(t,e,n,i)?se:n.some(r=>se.includes(r))?n:[...n,se[0]]}function Da(t,e,n,i){let r={kinds:[9735],"#p":[e],limit:1};return new Promise(o=>{let s=n.map(async a=>{await t.collect([a],r,()=>{},{timeoutMs:3e3,signal:i})&&o(!0)});Promise.all(s).then(()=>o(!1))})}var Za=typeof document>"u"?void 0:document.currentScript?.src,Li=0;async function go(){try{return await import(za(Ua(Za,"")))}catch(t){throw Li++,t}}var za=t=>Li?`${t}?${Li}`:t;function Ua(t,e){let{origin:n,hostname:i}=new URL(t||"https://cdn.jsdelivr.net"),r=`anyzap@${e}/dist/login.js`;return i.endsWith(".jsdelivr.net")?`${n}/npm/${r}`:i==="unpkg.com"?`${n}/${r}`:new URL("login.js",t).href}var ah=new TextDecoder("utf-8"),$a=new TextEncoder;function st(t){try{t.indexOf("://")===-1&&(t="wss://"+t);let e=new URL(t);return e.protocol==="http:"?e.protocol="ws:":e.protocol==="https:"&&(e.protocol="wss:"),e.pathname=e.pathname.replace(/\/+/g,"/"),e.pathname.endsWith("/")&&(e.pathname=e.pathname.slice(0,-1)),(e.port==="80"&&e.protocol==="ws:"||e.port==="443"&&e.protocol==="wss:")&&(e.port=""),e.searchParams.sort(),e.hash="",e.toString()}catch{throw new Error(`Invalid URL: ${t}`)}}function qa(t){if(t.length!==64)return!1;for(let e=0;e<64;e++){let n=t.charCodeAt(e);if(isNaN(n)||n<48||n>102||n>57&&n<97)return!1}return!0}var ot=Symbol("verified"),Fa=t=>t instanceof Object;function Va(t){if(!Fa(t)||typeof t.kind!="number"||typeof t.content!="string"||typeof t.created_at!="number"||typeof t.pubkey!="string"||!qa(t.pubkey)||!Array.isArray(t.tags))return!1;for(let e=0;e<t.tags.length;e++){let n=t.tags[e];if(!Array.isArray(n))return!1;for(let i=0;i<n.length;i++)if(typeof n[i]!="string")return!1}return!0}var Wa=class{generateSecretKey(){return ae.utils.randomSecretKey()}getPublicKey(t){return B(ae.getPublicKey(t))}finalizeEvent(t,e){let n=t;return n.pubkey=B(ae.getPublicKey(e)),n.id=Ci(n),n.sig=B(ae.sign(H(Ci(n)),e)),n[ot]=!0,n}verifyEvent(t){if(typeof t[ot]=="boolean")return t[ot];try{let e=Ci(t);if(e!==t.id)return t[ot]=!1,!1;let n=ae.verify(H(t.sig),H(e),H(t.pubkey));return t[ot]=n,n}catch{return t[ot]=!1,!1}}};function ja(t){if(!Va(t))throw new Error("can't serialize event with wrong or missing properties");return JSON.stringify([0,t.pubkey,t.created_at,t.kind,t.tags,t.content])}function Ci(t){let e=Ze($a.encode(ja(t)));return B(e)}var an=new Wa,lh=an.generateSecretKey,dh=an.getPublicKey,hh=an.finalizeEvent,Ka=an.verifyEvent,Ga=22242;function Ya(t,e){if(t.ids&&t.ids.indexOf(e.id)===-1||t.kinds&&t.kinds.indexOf(e.kind)===-1||t.authors&&t.authors.indexOf(e.pubkey)===-1)return!1;for(let n in t)if(n[0]==="#"){let i=n.slice(1),r=t[`#${i}`];if(r&&!e.tags.find(([o,s])=>o===n.slice(1)&&r.indexOf(s)!==-1))return!1}return!(t.since&&e.created_at<t.since||t.until&&e.created_at>t.until)}function Xa(t,e){for(let n=0;n<t.length;n++)if(Ya(t[n],e))return!0;return!1}function Ja(t,e){let n=e.length+3,i=t.indexOf(`"${e}":`)+n,r=t.slice(i).indexOf('"')+i+1;return t.slice(r,r+64)}function Qa(t){let e=t.slice(0,22).indexOf('"EVENT"');if(e===-1)return null;let n=t.slice(e+7+1).indexOf('"');if(n===-1)return null;let i=e+7+1+n,r=t.slice(i+1,80).indexOf('"');if(r===-1)return null;let o=i+1+r;return t.slice(i+1,o)}function ec(t,e){return{kind:Ga,created_at:Math.floor(Date.now()/1e3),tags:[["relay",t],["challenge",e]],content:""}}var Pi=class extends Error{constructor(t,e){super(`Tried to send message '${t} on a closed connection to ${e}.`),this.name="SendingOnClosedConnection"}},yo=class{url;_connected=!1;onclose=null;onnotice=t=>console.debug(`NOTICE from ${this.url}: ${t}`);onauth;baseEoseTimeout=4400;publishTimeout=4400;pingFrequency=29e3;pingTimeout=2e4;resubscribeBackoff=[1e4,1e4,1e4,2e4,2e4,3e4,6e4];openSubs=new Map;enablePing;enableReconnect;idleTimeout=0;idleSince=Date.now();ongoingOperations=0;reconnectTimeoutHandle;pingIntervalHandle;reconnectAttempts=0;skipReconnection=!1;idleTimeoutHandle;connectionPromise;openCountRequests=new Map;openEventPublishes=new Map;ws;challenge;authPromise;serial=0;verifyEvent;_WebSocket;constructor(t,e){this.url=st(t),this.verifyEvent=e.verifyEvent,this._WebSocket=e.websocketImplementation||WebSocket,this.enablePing=e.enablePing,this.enableReconnect=e.enableReconnect||!1,e.idleTimeout&&(this.idleTimeout=e.idleTimeout)}static async connect(t,e){let n=new yo(t,e);return await n.connect(e),n}closeAllSubscriptions(t){for(let[e,n]of this.openSubs)n.close(t);this.openSubs.clear();for(let[e,n]of this.openEventPublishes)n.reject(new Error(t));this.openEventPublishes.clear();for(let[e,n]of this.openCountRequests)n.reject(new Error(t));this.openCountRequests.clear()}get connected(){return this._connected}clearIdleTimeout(){this.idleTimeoutHandle&&(clearTimeout(this.idleTimeoutHandle),this.idleTimeoutHandle=void 0)}scheduleIdleClose(){this.clearIdleTimeout(),this.idleTimeout>0&&(this.idleTimeoutHandle=setTimeout(()=>{this.ongoingOperations===0&&this.idleSince&&this.close()},this.idleTimeout))}async reconnect(){let t=this.resubscribeBackoff[Math.min(this.reconnectAttempts,this.resubscribeBackoff.length-1)];this.reconnectAttempts++,this.reconnectTimeoutHandle=setTimeout(async()=>{try{await this.connect()}catch{}},t)}handleHardClose(t){this.ws&&(this.ws.onopen=null,this.ws.onerror=null,this.ws.onclose=null),this.pingIntervalHandle&&(clearInterval(this.pingIntervalHandle),this.pingIntervalHandle=void 0),this._connected=!1,this.connectionPromise=void 0,this.idleSince=void 0,this.clearIdleTimeout(),this.enableReconnect&&!this.skipReconnection?this.reconnect():(this.onclose?.(),this.closeAllSubscriptions(t))}async connect(t){let e;return this.connectionPromise?this.connectionPromise:(this.challenge=void 0,this.authPromise=void 0,this.skipReconnection=!1,this.connectionPromise=new Promise((n,i)=>{t?.timeout&&(e=setTimeout(()=>{i("connection timed out"),this.connectionPromise=void 0,this.reconnectAttempts===0&&(this.skipReconnection=!0),this.ws?.close?.(),this.handleHardClose("relay connection timed out")},t.timeout)),t?.abort&&(t.abort.onabort=i);try{this.ws=new this._WebSocket(this.url)}catch(r){clearTimeout(e),i(r);return}this.ws.onopen=()=>{this.reconnectTimeoutHandle&&(clearTimeout(this.reconnectTimeoutHandle),this.reconnectTimeoutHandle=void 0),clearTimeout(e),this._connected=!0;let r=this.reconnectAttempts>0;this.reconnectAttempts=0;for(let o of this.openSubs.values()){o.eosed=!1;let s=r?o.lastEmitted:void 0,a;if(s!==void 0){a=o.filters.map(l=>l.since),o.filters=o.filters.map(l=>({...l}));let c=Math.min(Math.floor(Date.now()/1e3),s);for(let l of o.filters)l.since=c}if(o.fire(),a)for(let c=0;c<o.filters.length;c++){let l=a[c];l===void 0?delete o.filters[c].since:o.filters[c].since=l}}this.enablePing&&(this.pingIntervalHandle=setInterval(()=>this.pingpong(),this.pingFrequency)),n()},this.ws.onerror=()=>{clearTimeout(e),i("connection failed"),this.connectionPromise=void 0,this.reconnectAttempts===0&&(this.skipReconnection=!0),this.ws?.close?.(),this.handleHardClose("relay connection failed")},this.ws.onclose=r=>{clearTimeout(e),i(r.message||"websocket closed"),this.handleHardClose("relay connection closed")},this.ws.onmessage=this._onmessage.bind(this)}),this.connectionPromise)}waitForPingPong(){return new Promise(t=>{this.ws.once("pong",()=>t(!0)),this.ws.ping()})}waitForDummyReq(){return new Promise((t,e)=>{if(!this.connectionPromise)return e(new Error(`no connection to ${this.url}, can't ping`));try{let n=this.subscribe([{ids:["aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"],limit:1}],{label:"<forced-ping>",oneose:()=>{t(!0),n.close()},onclose(){t(!0)},eoseTimeout:this.pingTimeout+1e3})}catch(n){e(n)}})}async pingpong(){this.ws?.readyState===1&&(await Promise.any([this.ws&&this.ws.ping&&this.ws.once?this.waitForPingPong():this.waitForDummyReq(),new Promise(e=>setTimeout(()=>e(!1),this.pingTimeout))])||this.ws?.readyState===this._WebSocket.OPEN&&this.ws?.close())}async send(t){if(!this.connectionPromise)throw new Pi(t,this.url);this.connectionPromise.then(()=>{this.ws?.send(t)})}async auth(t){let e=this.challenge;if(!e)throw new Error("can't perform auth, no challenge was received");if(this.authPromise)return this.authPromise;let n=new Promise(async(i,r)=>{try{let o=await t(ec(this.url,e)),s=setTimeout(()=>{let a=this.openEventPublishes.get(o.id);a&&(a.reject(new Error("auth timed out")),this.openEventPublishes.delete(o.id))},this.publishTimeout);this.openEventPublishes.set(o.id,{resolve:i,reject:r,timeout:s});try{await this.send('["AUTH",'+JSON.stringify(o)+"]")}catch(a){throw clearTimeout(s),this.openEventPublishes.delete(o.id),a}}catch(o){r(o)}});return n.catch(()=>{this.authPromise===n&&(this.authPromise=void 0)}),this.authPromise=n,n}async publish(t){this.idleSince=void 0,this.clearIdleTimeout(),this.ongoingOperations++;let e=new Promise((n,i)=>{let r=setTimeout(()=>{let o=this.openEventPublishes.get(t.id);o&&(o.reject(new Error("publish timed out")),this.openEventPublishes.delete(t.id))},this.publishTimeout);this.openEventPublishes.set(t.id,{resolve:n,reject:i,timeout:r})});try{await this.send('["EVENT",'+JSON.stringify(t)+"]")}catch(n){let i=this.openEventPublishes.get(t.id);i&&(i.reject(n),this.openEventPublishes.delete(t.id))}return this.ongoingOperations--,this.ongoingOperations===0&&(this.idleSince=Date.now(),this.scheduleIdleClose()),e}async count(t,e){return(await this.countWithHLL(t,e)).count}async countWithHLL(t,e){this.serial++;let n=e?.id||"count:"+this.serial,i=new Promise((r,o)=>{this.openCountRequests.set(n,{resolve:r,reject:o})});try{await this.send('["COUNT","'+n+'",'+JSON.stringify(t).substring(1))}catch(r){let o=this.openCountRequests.get(n);o&&(o.reject(r),this.openCountRequests.delete(n))}return i}subscribe(t,e){e.label!=="<forced-ping>"&&(this.idleSince=void 0,this.clearIdleTimeout(),this.ongoingOperations++);let n=this.prepareSubscription(t,e);return n.fire(),e.abort&&(e.abort.onabort=()=>n.close(String(e.abort.reason||"<aborted>"))),n}prepareSubscription(t,e){this.serial++;let n=e.id||(e.label?e.label+":":"sub:")+this.serial,i=new tc(this,n,t,e);return this.openSubs.set(n,i),i}close(){this.skipReconnection=!0,this.reconnectTimeoutHandle&&(clearTimeout(this.reconnectTimeoutHandle),this.reconnectTimeoutHandle=void 0),this.pingIntervalHandle&&(clearInterval(this.pingIntervalHandle),this.pingIntervalHandle=void 0),this.closeAllSubscriptions("relay connection closed by us"),this._connected=!1,this.connectionPromise=void 0,this.idleSince=void 0,this.clearIdleTimeout(),this.onclose?.(),this.ws&&(this.ws.onopen=null,this.ws.onerror=null,this.ws.onclose=null,this.ws.readyState!==this._WebSocket.CLOSING&&this.ws.readyState!==this._WebSocket.CLOSED&&this.ws.close())}_onmessage(t){let e=t.data;if(!e)return;let n=Qa(e);if(n){let i=this.openSubs.get(n);if(!i)return;let r=Ja(e,"id"),o=i.alreadyHaveEvent?.(r);if(i.receivedEvent?.(this,r),o)return}try{let i=JSON.parse(e);switch(i[0]){case"EVENT":{let r=this.openSubs.get(i[1]),o=i[2];Xa(r.filters,o)&&this.verifyEvent(o,this.url)?((!r.lastEmitted||r.lastEmitted<o.created_at)&&(r.lastEmitted=o.created_at),r.onevent(o)):r.oninvalidevent?.(o);return}case"COUNT":{let r=i[1],o=i[2],s=this.openCountRequests.get(r);s&&(s.resolve(o),this.openCountRequests.delete(r));return}case"EOSE":{let r=this.openSubs.get(i[1]);if(!r)return;r.receivedEose();return}case"OK":{let r=i[1],o=i[2],s=i[3],a=this.openEventPublishes.get(r);a&&(clearTimeout(a.timeout),o?a.resolve(s):a.reject(new Error(s)),this.openEventPublishes.delete(r));return}case"CLOSED":{let r=i[1],o=this.openSubs.get(r);if(!o){let s=this.openCountRequests.get(r);s&&(s.reject(new Error(i[2])),this.openCountRequests.delete(r));return}o.closed=!0,o.close(i[2]);return}case"NOTICE":{this.onnotice(i[1]);return}case"AUTH":{this.challenge=i[1],this.onauth&&this.auth(this.onauth).catch(r=>{r instanceof Pi||console.warn("automatic auth failed:",r)});return}default:{this.openSubs.get(i[1])?.oncustom?.(i);return}}}catch(i){try{let[r,o,s]=JSON.parse(e);console.warn(`[nostr] relay ${this.url} error processing message:`,i,s)}catch{console.warn(`[nostr] relay ${this.url} error processing message:`,i)}return}}},tc=class{relay;id;lastEmitted;closed=!1;eosed=!1;filters;alreadyHaveEvent;receivedEvent;onevent;oninvalidevent;oneose;onclose;oncustom;eoseTimeout;eoseTimeoutHandle;constructor(t,e,n,i){if(n.length===0)throw new Error("subscription can't be created with zero filters");this.relay=t,this.filters=n,this.id=e,this.alreadyHaveEvent=i.alreadyHaveEvent,this.receivedEvent=i.receivedEvent,this.eoseTimeout=i.eoseTimeout||t.baseEoseTimeout,this.oneose=i.oneose,this.onclose=i.onclose,this.oninvalidevent=i.oninvalidevent,this.onevent=i.onevent||(r=>{console.warn(`onevent() callback not defined for subscription '${this.id}' in relay ${this.relay.url}. event received:`,r)})}fire(){this.relay.send('["REQ","'+this.id+'",'+JSON.stringify(this.filters).substring(1)).catch(()=>{clearTimeout(this.eoseTimeoutHandle),this.close("relay connection closed")}),this.eoseTimeoutHandle=setTimeout(this.receivedEose.bind(this),this.eoseTimeout)}receivedEose(){this.eosed||(clearTimeout(this.eoseTimeoutHandle),this.eosed=!0,this.oneose?.())}close(t="closed by caller"){!this.closed&&this.relay.connected&&(this.relay.send('["CLOSE",'+JSON.stringify(this.id)+"]").catch(e=>{e instanceof Pi||console.warn("sending CLOSE failed:",e)}),this.closed=!0),this.relay.openSubs.delete(this.id),this.id.startsWith("<forced-ping>")||(this.relay.ongoingOperations--,this.relay.ongoingOperations===0&&(this.relay.idleSince=Date.now(),this.relay.scheduleIdleClose())),this.onclose?.(t)}},Le=256,nc=Le*2,uh=new TextEncoder;function ic(t,e){switch(e){case"reactions":return{"#e":[t],kinds:[7]};case"reposts":return{"#e":[t],kinds:[6]};case"quotes":return{"#q":[t],kinds:[1,1111]};case"replies":return{"#e":[t],kinds:[1]};case"comments":return{"#E":[t],kinds:[1111]};case"followers":return{"#p":[t],kinds:[3]}}}function rc(){return new Uint8Array(Le)}function oc(t){if(t.length!==nc||!/^[0-9a-f]+$/.test(t))return;let e=new Uint8Array(Le);for(let n=0;n<Le;n++)e[n]=parseInt(t.slice(n*2,n*2+2),16);return e}function sc(t){if(t.length!==Le)throw new Error(`invalid number of registers ${t.length}`);let e="";for(let n=0;n<Le;n++)e+=t[n].toString(16).padStart(2,"0");return e}function ac(t,e){if(t.length===0&&(t=rc()),t.length!==Le)throw new Error(`invalid number of registers ${t.length}`);if(e.length!==Le)throw new Error(`invalid number of registers ${e.length}`);for(let n=0;n<Le;n++)e[n]>t[n]&&(t[n]=e[n]);return t}var cc=class{relays=new Map;seenOn=new Map;trackRelays=!1;verifyEvent;enablePing;enableReconnect;idleTimeout=2e4;automaticallyAuth;onRelayConnectionFailure;onRelayConnectionSuccess;allowConnectingToRelay;maxWaitForConnection;_WebSocket;constructor(t){this.verifyEvent=t.verifyEvent,this._WebSocket=t.websocketImplementation,this.enablePing=t.enablePing,this.enableReconnect=t.enableReconnect||!1,t.idleTimeout&&(this.idleTimeout=t.idleTimeout),this.automaticallyAuth=t.automaticallyAuth,this.onRelayConnectionFailure=t.onRelayConnectionFailure,this.onRelayConnectionSuccess=t.onRelayConnectionSuccess,this.allowConnectingToRelay=t.allowConnectingToRelay,this.maxWaitForConnection=t.maxWaitForConnection||3e3}async ensureRelay(t,e){t=st(t);let n=this.relays.get(t);if(n||(n=new yo(t,{verifyEvent:this.verifyEvent,websocketImplementation:this._WebSocket,enablePing:this.enablePing,enableReconnect:this.enableReconnect,idleTimeout:this.idleTimeout}),n.onclose=()=>{this.relays.delete(t)},this.relays.set(t,n)),this.automaticallyAuth){let i=this.automaticallyAuth(t);i&&(n.onauth=i)}try{await n.connect({timeout:e?.connectionTimeout,abort:e?.abort})}catch(i){throw this.relays.delete(t),i}return n}close(t){t.map(st).forEach(e=>{this.relays.get(e)?.close(),this.relays.delete(e)})}subscribe(t,e,n){let i=[],r=[];for(let o=0;o<t.length;o++){let s=st(t[o]);i.find(a=>a.url===s)||r.indexOf(s)===-1&&(r.push(s),i.push({url:s,filter:e}))}return this.subscribeMap(i,n)}subscribeMany(t,e,n){return this.subscribe(t,e,n)}subscribeMap(t,e){let n=new Map;for(let p of t){let{url:m,filter:g}=p;n.has(m)||n.set(m,[]),n.get(m).push(g)}let i=Array.from(n.entries()).map(([p,m])=>({url:p,filters:m}));this.trackRelays&&(e.receivedEvent=(p,m)=>{let g=this.seenOn.get(m);g||(g=new Set,this.seenOn.set(m,g)),g.add(p)});let r=new Set,o=[],s=[],a=p=>{s[p]||(s[p]=!0,s.filter(m=>m).length===i.length&&(e.oneose?.(),a=()=>{}))},c=[],l=(p,m,g)=>{c[p]||(a(p),c[p]={url:m,reason:g},c.filter(x=>x).length===i.length&&(e.onclose?.(c),l=()=>{}))},h=p=>e.alreadyHaveEvent?.(p)?!0:r.has(p),u=function(p){r.add(p.id),e.onevent?.call(this,p)},f=Promise.all(i.map(async({url:p,filters:m},g)=>{if(this.allowConnectingToRelay?.(p,["read",m])===!1){l(g,p,"connection skipped by allowConnectingToRelay");return}let x;try{x=await this.ensureRelay(p,{connectionTimeout:this.maxWaitForConnection<(e.maxWait||0)?Math.max(e.maxWait*.8,e.maxWait-1e3):this.maxWaitForConnection,abort:e.abort})}catch(k){this.onRelayConnectionFailure?.(p),l(g,p,k?.message||String(k));return}this.onRelayConnectionSuccess?.(p);let b=x.subscribe(m,{...e,oneose:()=>a(g),onclose:k=>{k.startsWith("auth-required: ")&&e.onauth?x.auth(e.onauth).then(()=>{x.subscribe(m,{...e,oneose:()=>a(g),onclose:E=>{l(g,p,E)},onevent:e.onevent&&u,alreadyHaveEvent:h,eoseTimeout:e.maxWait,abort:e.abort})}).catch(E=>{l(g,p,`auth was required and attempted, but failed with: ${E}`)}):l(g,p,k)},onevent:e.onevent&&u,alreadyHaveEvent:h,eoseTimeout:e.maxWait,abort:e.abort});o.push(b)}));return{async close(p){await f,o.forEach(m=>{m.close(p)})}}}subscribeEose(t,e,n){let i;return i=this.subscribe(t,e,{...n,oneose(){let r="closed automatically on eose";i?i.close(r):n.onclose?.(t.map(o=>({url:o,reason:r})))}}),i}subscribeManyEose(t,e,n){return this.subscribeEose(t,e,n)}async querySync(t,e,n){return new Promise(async i=>{let r=[];this.subscribeEose(t,e,{...n,onevent(o){r.push(o)},onclose(o){i(r)}})})}async get(t,e,n){e.limit=1;let i=await this.querySync(t,e,n);return i.sort((r,o)=>o.created_at-r.created_at),i[0]||null}async countMany(t,e,n,i){let r=ic(e,n),o=[];for(let l=0;l<t.length;l++){let h=st(t[l]);o.indexOf(h)===-1&&o.push(h)}let s=await Promise.all(o.map(async l=>{if(this.allowConnectingToRelay?.(l,["read",[r]])===!1)return null;let h;try{h=await this.ensureRelay(l,{connectionTimeout:this.maxWaitForConnection<(i?.maxWait||0)?Math.max(i.maxWait*.8,i.maxWait-1e3):this.maxWaitForConnection,abort:i?.abort})}catch{return this.onRelayConnectionFailure?.(l),null}return this.onRelayConnectionSuccess?.(l),h.countWithHLL([r],{id:i?.id}).catch(()=>null)})),a=0,c;for(let l of s){if(!l||(l.count>a&&(a=l.count),!l.hll||l.hll.length!==512))continue;let h=oc(l.hll);h&&(c=ac(c||new Uint8Array(0),h))}return c?{count:a,hll:sc(c)}:{count:a}}publish(t,e,n){return t.map(st).map(async(i,r,o)=>{if(o.indexOf(i)!==r)return Promise.reject("duplicate url");if(this.allowConnectingToRelay?.(i,["write",e])===!1)return Promise.reject("connection skipped by allowConnectingToRelay");let s;try{s=await this.ensureRelay(i,{connectionTimeout:this.maxWaitForConnection<(n?.maxWait||0)?Math.max(n.maxWait*.8,n.maxWait-1e3):this.maxWaitForConnection,abort:n?.abort})}catch(a){return this.onRelayConnectionFailure?.(i),Promise.reject("connection failure: "+String(a))}return s.publish(e).catch(async a=>{if(a instanceof Error&&a.message.startsWith("auth-required: ")&&n?.onauth)return await s.auth(n.onauth),s.publish(e);throw a}).then(a=>{if(this.trackRelays){let c=this.seenOn.get(e.id);c||(c=new Set,this.seenOn.set(e.id,c)),c.add(s)}return a})})}listConnectionStatus(){let t=new Map;return this.relays.forEach((e,n)=>t.set(n,e.connected)),t}destroy(){this.relays.forEach(t=>t.close()),this.relays=new Map}pruneIdleRelays(t=1e4){let e=[];for(let[n,i]of this.relays)i.idleSince&&Date.now()-i.idleSince>=t&&(this.relays.delete(n),e.push(n),i.close());return e}},bo;try{bo=WebSocket}catch{}var wo=class extends cc{constructor(t){super({verifyEvent:Ka,websocketImplementation:bo,maxWaitForConnection:3e3,...t})}};function xo(t={}){let e=new wo,n=t.idleDisconnectMs??5e3,i=new Map,r=new Map,o=c=>{let l=r.get(c);l!==void 0&&(clearTimeout(l),r.delete(c))},s=c=>{for(let l of new Set(c))o(l),i.set(l,(i.get(l)??0)+1)},a=c=>{for(let l of new Set(c)){let h=(i.get(l)??0)-1;if(h>0){i.set(l,h);continue}i.delete(l),o(l),n<=0?e.close([l]):r.set(l,setTimeout(()=>{r.delete(l),(i.get(l)??0)===0&&e.close([l])},n))}};return{collect(c,l,h,{timeoutMs:u,signal:f,onAnswer:p}){if(c.length===0||f?.aborted)return Promise.resolve(!1);let m=[...new Set(c)];return s(m),new Promise(g=>{let x=new Set,b=[],k=0,E=!1,O=!1,U=ge=>{if(!O){O=!0,clearTimeout(yt),f?.removeEventListener("abort",de);for(let w of b)w.close();a(m),g(ge)}},de=()=>U(!0),yt=setTimeout(()=>U(E),u);f?.addEventListener("abort",de);for(let ge of m){let w=!1;k++;let te=e.subscribe([ge],l,{maxWait:u,alreadyHaveEvent:Y=>x.has(Y),onevent:Y=>{O||(x.add(Y.id),E=!0,h(Y))},oneose:()=>queueMicrotask(()=>{!w&&!O&&(E=!0,p?.(ge)),--k===0&&U(E)}),onclose:()=>w=!0});b.push(te)}})},subscribe(c,l,h){let u=[...new Set(c)],f=!1;s(u);let p=e.subscribe(u,l,{onevent:m=>{f||h(m)}});return()=>{f||(f=!0,p.close(),a(u))}},disconnect(c){for(let l of c)o(l);e.close(c)}}}var dc=/^(localhost|.*\.(local|localhost|onion)|127\..*|10\..*|192\.168\..*|169\.254\..*|172\.(1[6-9]|2\d|3[01])\..*|\[.*\])$/;function D(t,{publicOnly:e=!1}={}){let n=new Set;for(let i of t){let r;try{r=new URL(i.trim())}catch{continue}r.protocol!=="wss:"&&(e||r.protocol!=="ws:")||e&&dc.test(r.hostname)||(r.hash="",n.add(r.pathname==="/"&&!r.search?r.origin:r.href))}return[...n]}var uc=50,fc=200,vo=300*1e3,pc=200,mc=5,gc=12,yc=4;function Ce(t,e){return e?t.created_at!==e.created_at?t.created_at>e.created_at:t.id<e.id:!0}function bc(t){let e={};try{let r=JSON.parse(t.content);r&&typeof r=="object"&&(e=r)}catch{}let n=r=>{let o=e[r];return typeof o=="string"&&o.trim()?o.trim():void 0},i=n("display_name")??n("name");return{name:i&&Rt(i.replace(/\s+/g," "),pc),picture:n("picture"),nip05:n("nip05"),lud16:n("lud16"),lud06:n("lud06")}}var qe=t=>Eo(t,"read").slice(0,mc),dn=t=>Eo(t,"write").slice(0,yc),Eo=(t,e)=>D(t.tags.filter(([n,i,r])=>n==="r"&&i&&r!==e).map(([,n])=>n),{publicOnly:!0});async function Ao(t,e,n,i){let r;return await t.collect(D(n),{kinds:[10002],authors:[e]},o=>{Ce(o,r)&&(r=o)},i),r}var cn=class{#e=new Map;add(e,n){let i=this.#e.get(e)??new Set;return this.#e.set(e,i.add(n)),()=>{i.delete(n),i.size===0&&this.#e.get(e)===i&&this.#e.delete(e)}}call(e,n){for(let i of[...this.#e.get(e)??[]])i(n)}},ln=class{#e;#i;#t=new Map;#n=new Map;#r=new Set;#d=new cn;#s=new cn;#o=new Map;#a=new Map;#c=new Map;#l=new Map;#f=new Map;constructor(e,n){this.#e=e,this.#i=n}get(e){return this.#p(e),this.#t.get(e)?.profile}watch(e,n){let i=this.#d.add(e,n),r=this.get(e);return r&&n(r),i}watchRelayList(e,n){this.#p(e);let i=this.#s.add(e,n),r=this.#n.get(e);return r&&n(r),i}load(e,n=[],i={}){let{force:r=!1,fast:o=!1,preferRelays:s=!1}=i;this.#p(e);let a=this.#o.get(e);if(a){if(!r&&(o||a.thorough))return a.promise;if(!r&&!a.batch.started){a.batch.thorough.add(e),a.thorough=!0;for(let f of n)a.batch.relays.add(f);return a.promise}return a.promise.catch(()=>!1).then(()=>this.load(e,n,i))}if(!r){let f=this.#t.has(e)||this.#n.has(e),p=this.#i&&f?216e5:vo,m=o?Math.max(this.#a.get(e)??-1/0,this.#c.get(e)??-1/0):this.#c.get(e)??-1/0;if(Date.now()-m<p)return Promise.resolve(!0);let g=this.#l.get(e);if(g&&(o||g.thorough)&&Date.now()-g.at<vo)return Promise.resolve(!1)}let c=s&&n.length>0,l=c?D(n).sort().join(","):"",h=this.#g(l,c);h.pubkeys.add(e),o||h.thorough.add(e);for(let f of n)h.relays.add(f);let u=h.settled.finally(()=>{this.#o.get(e)?.batch===h&&this.#o.delete(e)}).then(f=>{let p=Date.now(),m=h.thorough.has(e);return f.has(e)?(this.#a.set(e,p),m&&this.#c.set(e,p),!0):(this.#l.set(e,{at:p,thorough:m}),!1)});return this.#o.set(e,{promise:u,batch:h,thorough:h.thorough.has(e)}),u}#p(e){if(this.#r.has(e))return;this.#r.add(e);let n=this.#i?.getProfile(e);if(!(!n||Date.now()-n.cachedAt>=216e5)){if(n.profile){let i={id:n.profile.id,pubkey:e,created_at:n.profile.createdAt,kind:0,tags:[],content:"",sig:""};Ce(i,this.#t.get(e)?.event)&&this.#t.set(e,{event:i,profile:n.profile.value})}if(n.list){let i={id:n.list.id,pubkey:e,created_at:n.list.createdAt,kind:10002,tags:n.list.tags,content:"",sig:""};Ce(i,this.#n.get(e))&&this.#n.set(e,i)}this.#a.set(e,n.cachedAt),n.thorough&&this.#c.set(e,n.cachedAt)}}#g(e,n){let i=this.#f.get(e);if(i)return i;let r={key:e,pubkeys:new Set,thorough:new Set,relays:new Set,preferRelays:n,started:!1,settled:Promise.resolve(new Set)};return r.settled=new Promise(o=>setTimeout(o,uc)).then(()=>(r.started=!0,this.#f.get(e)===r&&this.#f.delete(e),this.#y([...r.pubkeys],new Set(r.thorough),[...r.relays],r.preferRelays))),this.#f.set(e,r),r}async#y(e,n,i,r){let o=new Set,s=new Set,a=new Set,c=b=>{b.kind===0&&s.add(b.pubkey),b.kind===10002&&a.add(b.pubkey),this.#m(b)},l=()=>(this.#b(e.filter(b=>s.has(b)||a.has(b)&&!this.#t.has(b)),n),s),h=new Set,u=[],f=e,p=D([...Et,...i]);if(r&&i.length>0){let b=D(i),k=e.some(E=>n.has(E));await this.#u(b,e,!k,c);for(let E of b)for(let O of e)o.add(`${E} ${O}`);if(f=e.filter(E=>!this.#t.has(E)||n.has(E)),f.length===0)return l();p=D(Et.filter(E=>!b.includes(E)))}let m,g=()=>{m=void 0;let b=new Map;for(let E of f){if(!n.has(E)&&this.#t.has(E))continue;let O=this.#n.get(E);for(let U of O?qe(O):[])p.includes(U)||o.has(`${U} ${E}`)||b.set(U,[...b.get(U)??[],E])}let k=[...b].sort((E,O)=>O[1].length-E[1].length);for(let[E,O]of k)if(!(!h.has(E)&&h.size>=gc)){h.add(E);for(let U of O)o.add(`${E} ${U}`);u.push(this.#e.collect([E],{kinds:[0,10002],authors:O},c,{timeoutMs:8e3}))}},x=f.some(b=>n.has(b));return await this.#u(p,f,!x,b=>{c(b),b.kind===10002&&(n.has(b.pubkey)||!this.#t.has(b.pubkey))&&(m??=setTimeout(g,fc))}),clearTimeout(m),g(),await Promise.all(u),l()}async#u(e,n,i,r){if(e.length===0||n.length===0)return;let o=i?new AbortController:void 0,s,a=()=>{!o||s||!n.every(c=>this.#t.has(c))||(s=setTimeout(()=>o.abort(),300))};try{await this.#e.collect(e,{kinds:[0,10002],authors:n},c=>{r(c),a()},{timeoutMs:8e3,signal:o?.signal})}finally{clearTimeout(s)}}#b(e,n){if(!this.#i)return;let i=Date.now();for(let r of e){let o=this.#t.get(r),s=this.#n.get(r);if(!o&&!s)continue;let a=i-(this.#c.get(r)??-1/0)<216e5;this.#i.setProfile(r,{...o?{profile:{id:o.event.id,createdAt:o.event.created_at,value:o.profile}}:{},...s?{list:{id:s.id,createdAt:s.created_at,tags:s.tags.filter(c=>c[0]==="r")}}:{},thorough:n.has(r)||a,cachedAt:i})}}idOf(e){return this.#p(e),this.#t.get(e)?.event.id}offer(e){if(!e||typeof e!="object"||e.kind!==0&&e.kind!==10002)return!1;let{id:n,pubkey:i,created_at:r,kind:o,tags:s,content:a,sig:c}=e,l={id:n,pubkey:i,created_at:r,kind:o,tags:s,content:a,sig:c};try{if(!$e(l))return!1}catch{return!1}return this.#m(l),!0}#m(e){if(e.kind===10002){if(!Ce(e,this.#n.get(e.pubkey)))return;this.#n.set(e.pubkey,e),this.#s.call(e.pubkey,e);return}if(e.kind!==0||!Ce(e,this.#t.get(e.pubkey)?.event))return;let n=bc(e);this.#t.set(e.pubkey,{event:e,profile:n}),this.#d.call(e.pubkey,n)}};var Ni;function Z(){if(!Ni){let t=new qt,e=xo();Ni={client:e,profiles:new ln(e,t),cache:t}}return Ni}var Pt="anyzap-login",So=["nip07","nosskey","nip46"],Mi=class{look={language:"en",theme:"light"};#e;#i;#t=()=>{};constructor(){let e=xc();e&&Xn(this.#d(e.pubkey,e.method))}async open(e){let n=oe()!==void 0,i=await this.#n();if(e?.aborted||!n&&oe())return;let r=()=>i.close();e?.addEventListener("abort",r),await i.openAccount(),e?.removeEventListener("abort",r)}#n(){let{language:e,theme:n}=this.look;if(this.#e&&this.#i?.language===e&&this.#i.theme===n)return this.#e;let i=this.#r({language:e,theme:n},this.#e);return this.#i={language:e,theme:n},this.#e=i,i.catch(()=>{this.#e===i&&(this.#e=void 0)}),i}async#r({language:e,theme:n},i){let{createKeytten:r}=await go(),o=await i?.catch(()=>{});this.#t(),o?.destroy();let s=r({appName:"anyzap",methods:So,permissions:["sign_event:9734"],storagePrefix:"anyzap:",locale:e,theme:n,colors:{background:"#fff",accent:"#0f0f0f",dark:{background:"#1a1b1e",accent:"#f1f1f2"}},getProfile:async l=>{let{profiles:h}=Z();await h.load(l,[],{fast:!0});let{name:u,picture:f}=h.get(l)??{};return{name:u,picture:We(f)}}}),{status:a}=await s.restore(),c=a==="failed";return this.#t=s.session.subscribe(({isAuthenticated:l,method:h,pubkey:u})=>{let f=oe()!==void 0,p=l&&ko(h)?{pubkey:u,method:h}:void 0;Xn(p&&this.#d(p.pubkey,p.method)),(p||f)&&!c&&vc(p),c=!1}),s}#d(e,n){return{pubkey:e,waiting:()=>{let{approveInApp:i,approveInNosskey:r}=G(this.look.language);return n==="nip46"?i:n==="nosskey"?r:void 0},signEvent:async(i,r)=>{let o=await this.#n();if(o.session.value.pubkey!==e)throw new Error("no longer logged in");return(await o.core.createAuthService(r).getEventSigner()).signEvent(i)}}}},wc,hn=()=>wc??=new Mi,ko=t=>So.includes(t);function xc(){try{let{pubkey:t,method:e}=JSON.parse(sessionStorage.getItem(Pt)??localStorage.getItem(Pt)??"{}");return/^[0-9a-f]{64}$/.test(t)&&ko(e)?{pubkey:t,method:e}:void 0}catch{return}}function vc(t){let e=JSON.stringify(t??{});try{sessionStorage.setItem(Pt,e),t?localStorage.setItem(Pt,e):localStorage.removeItem(Pt)}catch{}}var Ii=39735;function ve(t,e){let n=t.trim().replace(/^nostr:/i,"");if(/^https?:/i.test(n)){if(!e)throw new T("noRecipient");return To("page",Tc(n),e)}if(/^wss?:/i.test(n)){if(!e)throw new Error("The recipient of a relay has to be looked up first");return To("relay",Bi(n),e)}let i=Vn(n),r={label:Ae(n),link:`https://njump.me/${n}`},o=[9735];switch(i.type){case"npub":case"nprofile":{let s=i.type==="npub"?i.data:i.data.pubkey,a=i.type==="npub"?[]:i.data.relays??[],c={...r,type:"profile",pubkey:s,relayHints:a};if(!e||e===s)return{...c,receiptFilter:{kinds:o,"#p":[s]}};let l=`0:${s}:`,h=`${Ii}:${e}:${q(s)}`;return{...c,address:l,strictAddress:h,receiptFilter:{kinds:o,"#a":[l,h]}}}case"note":return{...r,type:"event",eventId:i.data,relayHints:[],receiptFilter:{kinds:o,"#e":[i.data]}};case"nevent":{let{id:s,author:a,kind:c,relays:l=[]}=i.data;return{...r,type:"event",eventId:s,pubkey:a,kind:c,relayHints:l,receiptFilter:{kinds:o,"#e":[s]}}}case"naddr":{let{kind:s,pubkey:a,identifier:c,relays:l=[]}=i.data,h=`${s}:${a}:${c}`;return{...r,type:"address",pubkey:a,address:h,kind:s,relayHints:l,receiptFilter:{kinds:o,"#a":[h]}}}default:throw new Error(`Unsupported identifier: ${i.type}`)}}var Ec=t=>t.replace(/^(https|wss):\/\//,"$1//").replaceAll(":","%3A");function To(t,e,n){let i=`${Ii}:${n}:${e}`,r=`${Ii}:${n}:${Ec(e)}`;return{...un(e),type:t,pubkey:n,address:i,strictAddress:r,url:e,relayHints:[],receiptFilter:{kinds:[9735],"#a":[i,r]}}}var Ac=36,Sc=24,un=t=>{let e=t.replace(/^\w+:\/\//,""),[n]=e.split(/[/?#]/,1);return{label:nn(n,Ac,Sc)+kc(e.slice(n.length)),link:`https://${e}`}};function kc(t){try{let e=decodeURI(t);return/[\p{C}\p{Z}]/u.test(e)?t:e}catch{return t}}function Ee(t){return/^wss?:/i.test(t.trim())?{type:"relay",...un(Bi(t.trim()))}:ve(t,"0".repeat(64))}async function at(t,e){return e||!/^wss?:/i.test(t.trim())?ve(t,e):{...ve(t,await _i(Bi(t.trim()))),isContact:!0}}async function _i(t,e=15e3){let n;try{n=await(await fetch(t.replace(/^wss:/,"https:"),{headers:{accept:"application/nostr+json"},signal:AbortSignal.timeout(e),credentials:"omit"})).json()}catch{throw new T("relayUnreachable")}let i=n?.pubkey;if(typeof i!="string"||!/^[0-9a-f]{64}$/i.test(i))throw new T("noRelayContact");return i.toLowerCase()}function ce(t){let e=ve(t);if(e.type!=="profile"||!e.pubkey)throw new Error("Not an npub");return e.pubkey}function Ro(t){let e=t.match(/^39735:[0-9a-f]{64}:((?:https|wss):\/\/.+)$/)?.[1];if(e)try{return un(new URL(e).href.replace(/\/$/,""))}catch{return}let n=t.match(/^39735:[0-9a-f]{64}:(https|wss)\/\/(.+)$/);if(n){let[,r,o]=n,s=o.replace(/^\[([0-9a-f.]|%3A)+\]/i,a=>a.replace(/%3A/gi,":")).replace(/^([^/?#@\\]+)%3A(\d+)(?=[/?#\\]|$)/i,"$1:$2");try{let a=new URL(`${r}://${s}`);return a.pathname=a.pathname.replace(/%3A/gi,":"),un(a.href.replace(/\/$/,""))}catch{return}}let i=t.match(/^39735:[0-9a-f]{64}:(npub1[02-9ac-hj-np-z]+)$/)?.[1];if(i)try{if(Vn(i).type==="npub")return{label:Ae(i),link:`https://njump.me/${i}`}}catch{return}}function Bi(t){let e=new URL(t);if(e.protocol!=="wss:"&&e.protocol!=="ws:")throw new Error("Not a relay");return`wss://${e.host}${e.pathname.replace(/\/+/g,"/").replace(/\/$/,"")}`}function Tc(t){let e=new URL(t);if(e.protocol!=="https:"&&e.protocol!=="http:")throw new Error("Not a web page");if(/^((m|www|mobile)\.)?(x|twitter)\.com$/.test(e.hostname)){let[,a,c]=e.pathname.match(/^\/([^/]+)\/status\/(\d+)\/?$/)??[];if(a)return`https://x.com/${a.toLowerCase()}/status/${c}`}let n=Rc(e);if(n&&/^[\w-]{11}$/.test(n))return`https://www.youtube.com/watch?v=${n}`;let i=e.hostname.replace(/^(?:(?:m|mobile)\.)+/,"")+(e.port&&`:${e.port}`),r=e.pathname.replace(/\/+/g,"/").replace(/\/$/,""),o=new URLSearchParams(e.search);for(let a of[...o.keys()])/^(utm_.*|fbclid|gclid|mc_cid)$/i.test(a)&&o.delete(a);o.sort();let s=o.toString();return`https://${i}${r}${s&&`?${s}`}`}function Rc({hostname:t,pathname:e,searchParams:n}){if(t==="youtu.be")return e.split("/")[1];if(/^((www|m)\.)?youtube\.com$/.test(t))return e==="/watch"?n.get("v"):e.startsWith("/shorts/")?e.split("/")[2]:void 0}var Ae=t=>t.length>20?`${t.slice(0,12)}...${t.slice(-4)}`:t;var _e=class{target;event;#e;#i;#t;#n;#r;#d;#s;#o;#a;#c;#l=!1;constructor(e){this.#e=e,this.#i=e.client,this.#t=e.listener,this.#n=e.signal,this.#n.addEventListener("abort",()=>this.#r?.()),this.#c=this.#f(e.force)}async settled(){let e=await this.#c;if(!this.#a)throw new T(this.#o?"walletUnreachable":"noAddress");return{target:this.target,pubkey:e,provider:await this.#a}}retry(){return this.#l?(this.#c=this.#f(!0),!0):!this.#s||!this.#o||this.#a?!1:(this.#y(this.#s,this.#d),!0)}#f(e){this.#l=!1;let n=this.#p(e);return n.catch(i=>{this.#l=!0,this.#m(i)}),n}async#p(e){let{profiles:n,pubkey:i,relays:r}=this.#e,o=this.target=await this.#e.target,s=D(o.relayHints,{publicOnly:!0}).slice(0,3),a=D([...r,...s]),c=r.length>0?a:D([...se,...s]);o.isContact&&!this.#n.aborted&&this.#t.onDoubt?.("contact");let l=Cc(this.#e.event,o);l&&(this.event=l);let h=l?Promise.resolve(l):this.#u(o,c,a);i&&o.type==="relay"&&this.#t.onDoubt&&this.#g(o.url,i);let u=i;if(!u){let g=await h,x=g?po(g):[],[b]=x;b&&x.length===1?(u=b.pubkey,b.relay&&(a=[...a,...D([b.relay],{publicOnly:!0})])):(u=g?.pubkey??(o.type==="event"?void 0:o.pubkey),x.length>1&&!this.#n.aborted&&this.#t.onSplit?.(x.length))}if(!u)throw new T("noPost");if(this.#n.aborted)return u;this.#t.onPubkey?.(u),this.#r?.();let f=[n.watch(u,g=>{this.#d=u,this.#s=g,this.#t.onProfile?.(g,u),this.#y(g,u)}),n.watchRelayList(u,g=>this.#t.onRelayList?.(g,u))];this.#r=()=>f.forEach(g=>g());let[,p]=await Promise.all([h,n.load(u,a,{force:e,fast:this.#e.fast,preferRelays:this.#e.preferRelays})]),m=this.#e.profileId!==void 0&&n.idOf(u)===this.#e.profileId;if(e&&!p&&!m)throw this.#o=void 0,this.#a=void 0,new T("noProfile");if(!this.#s)throw new T("noProfile");if(!Ct(this.#s))throw new T("noAddress");return u}async#g(e,n){let i=await _i(e,5e3).catch(()=>{});this.#n.aborted||this.#t.onDoubt?.(i===n?void 0:i?"otherAdmin":"unknownAdmin")}#y(e,n){let i=Ct(e);if(i&&i.url===this.#o&&this.#a||(this.#o=i?.url,this.#a=void 0,this.#t.onProvider(void 0,n),!i))return;let r=so(i,{force:this.#e.force,cache:this.#e.cache});this.#a=r,r.then(o=>{this.#a===r&&!this.#n.aborted&&this.#t.onProvider(o,n)},o=>{this.#a===r&&(this.#a=void 0,this.#m(o))})}async#u(e,n,i){let{type:r,eventId:o,address:s,kind:a,pubkey:c}=e;if(r!=="event"&&r!=="address")return;let l=o?{ids:[o]}:{kinds:[a],authors:[c],"#d":[s.split(":").slice(2).join(":")]};if(await this.#b(n,l),this.event||!c||this.#e.pubkey||this.#n.aborted)return this.event;let h=await Ao(this.#i,c,[...Et,...i],{timeoutMs:3e3,signal:this.#n});return await this.#b(h?qe(h).filter(u=>!n.includes(u)):[],l),this.event}async#b(e,n){let i=new AbortController,r=()=>i.abort();this.#n.addEventListener("abort",r),await this.#i.collect(e,n,o=>{Ce(o,this.event)&&(this.event=o),n.ids&&r()},{timeoutMs:n.ids?8e3:3e3,signal:i.signal}),this.#n.removeEventListener("abort",r)}#m(e){this.#n.aborted||this.#t.onError?.(e)}};function Cc(t,e){if(!t||typeof t!="object")return;let{id:n,pubkey:i,created_at:r,kind:o,tags:s,content:a,sig:c}=t,l={id:n,pubkey:i,created_at:r,kind:o,tags:s,content:a,sig:c};try{if(!$e(l))return}catch{return}if(e.type==="event")return l.id===e.eventId?l:void 0;if(e.type==="address"){let h=e.address.split(":").slice(2).join(":");return l.kind===e.kind&&l.pubkey===e.pubkey&&(V(l,"d")??"")===h?l:void 0}}var Pc=100,Co=300,Be=class{#e;#i;#t;#n;#r=new Map;#d=new Set;#s=new Map;#o=new Set;constructor(e,n,i,r){this.#e=e,this.#i=r,this.#t=n,this.#n=i}watch(e,n){let i=Ro(e);if(i){n({text:i.label,url:i.link});return}let r=this.#s.get(e);if(r){r.push(n);let s=this.#r.get(e);if(s)n(Po(s));else if(this.#d.has(e)){let a=this.#i?.getReference(e,216e5);a&&n({text:a.text,url:a.url})}return}this.#s.set(e,[n]);let o=this.#i?.getReference(e,216e5);if(o){this.#d.add(e),n({text:o.text,url:o.url});return}this.#o.size===0&&setTimeout(()=>this.#a(),Pc),this.#o.add(e)}addRelays(e){let n=e.filter(r=>!this.#t.includes(r));if(n.length===0||this.#n.aborted)return;this.#t=[...this.#t,...n];let i=[...this.#s.keys()].filter(r=>!this.#r.has(r)&&!this.#d.has(r)&&!this.#o.has(r));this.#c(i,n)}#a(){let e=[...this.#o];this.#o.clear(),this.#c(e,this.#t)}#c(e,n){let i={timeoutMs:8e3,signal:this.#n},r=e.filter(s=>/^[0-9a-f]{64}$/.test(s));r.length>0&&this.#e.collect(n,{ids:r},s=>this.#l(s.id,s),i);let o=e.map(s=>s.match(/^(\d+):([0-9a-f]{64}):(.*)$/s)).filter(s=>s!==null);if(o.length>0){let s=l=>[...new Set(o.map(h=>h[l]))],a={kinds:s(1).map(Number),authors:s(2),"#d":s(3)},c=l=>this.#l(`${l.kind}:${l.pubkey}:${V(l,"d")??""}`,l);this.#e.collect(n,a,c,i)}}#l(e,n){if(this.#n.aborted||!Ce(n,this.#r.get(e)))return;this.#r.set(e,n);let i=Po(n);this.#i?.setReference(e,{...i,id:n.id,createdAt:n.created_at});for(let r of this.#s.get(e)??[])r(i)}};function No(t){let[e,n,...i]=t.split(":");try{return`https://njump.me/${n?jn({kind:Number(e),pubkey:n,identifier:i.join(":")}):Wn({id:t})}`}catch{return}}function Po(t){let{id:e,kind:n,pubkey:i}=t,r=V(t,"d"),s=n>=3e4&&n<4e4&&r!==void 0?jn({kind:n,pubkey:i,identifier:r}):Wn({id:e,kind:n,author:i});return{text:Nc(t),url:`https://njump.me/${s}`}}function Nc(t){if(t.kind===40)try{let{name:n}=JSON.parse(t.content);if(typeof n=="string")return Rt(n,Co)}catch{}let e=t.kind===1?void 0:V(t,"title")??V(t,"name")??V(t,"alt");return Rt(e||t.content,Co)||`kind ${t.kind}`}var ct=`/*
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
`;var Mo=`:host {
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
`;var fn=`/* The small bolt where no Zap has arrived yet. Its gray stands out from light and from dark. */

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
`;var Bc=.18,Oc=.4;function Io(t){if(!t.startsWith("rgb")){let s=d("span",{hidden:!0});s.style.color=`color-mix(in srgb, ${t}, ${t})`,document.documentElement.append(s),t=getComputedStyle(s).color.replace("color(srgb",""),s.remove()}let e=t.startsWith("rgb")?255:1,[n=0,i=0,r=0,o=1]=(t.match(/[\d.]+(?:e-?\d+)?/gi)??[]).map(Number);return{luminance:Bn([n,i,r].map(s=>s/e)),alpha:o}}function Hc(t){for(let e=t;e;e=e.parentElement){let{backgroundColor:n,backgroundImage:i}=getComputedStyle(e);if(i!=="none")return;let{luminance:r,alpha:o}=Io(n);if(o>.5)return r}}function lt(t){let e=Io(getComputedStyle(t).color).luminance;return e<=Bc?"light":e>Oc||e>(Hc(t)??1)?"dark":"light"}function pn(t){let e=d("span",{class:"theme-sensor"});return e.setAttribute("aria-hidden","true"),e.addEventListener("transitionend",t),e}var _o="http://www.w3.org/2000/svg";function Nt(t,e,n=!1){let i=document.createElementNS(_o,"svg");i.setAttribute("class",`icon ${t}`),i.setAttribute("viewBox","0 0 24 24"),i.setAttribute("aria-hidden","true");let r=document.createElementNS(_o,"path");return r.setAttribute("d",e),r.setAttribute(n?"fill":"stroke","none"),r.setAttribute(n?"stroke":"fill","currentColor"),n&&r.setAttribute("stroke-width","2.4"),i.append(r),i}var Oe=()=>Nt("bolt","M13.5 1.5 4 13.6h6.2L8.8 22.5 20 9.6h-7z"),Bo=()=>Nt("cross","m5 5 14 14M19 5 5 19",!0),Oo=()=>Nt("arrow-left","M20 12H5m7-7-7 7 7 7",!0),Ho=()=>Nt("chevron-down","m5 9 7 7 7-7",!0),Do=()=>Nt("arrow-turn","M5 4v11h13m-5-5 5 5-5 5",!0);var Fe=(t=>(t[t.Border=-1]="Border",t[t.Data=0]="Data",t[t.Function=1]="Function",t[t.Position=2]="Position",t[t.Timing=3]="Timing",t[t.Alignment=4]="Alignment",t))(Fe||{}),Dc=[0,1],zo=[1,0],Uo=[2,3],$o=[3,2],Zc={L:Dc,M:zo,Q:Uo,H:$o},zc=/^\d*$/,Uc=/^[A-Z0-9 $%*+./:-]*$/,Oi="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",zi=1,Ui=40,Zo=3,$c=3,mn=40,qc=10,qo=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],Fo=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],Hi=class{constructor(e,n,i,r){if(this.version=e,this.ecc=n,e<zi||e>Ui)throw new RangeError("Version value out of range");if(r<-1||r>7)throw new RangeError("Mask value out of range");this.size=e*4+17;let o=Array.from({length:this.size}).fill(!1);for(let a=0;a<this.size;a++)this.modules.push(o.slice()),this.types.push(o.map(()=>0));this.drawFunctionPatterns();let s=this.addEccAndInterleave(i);if(this.drawCodewords(s),r===-1){let a=1e9;for(let c=0;c<8;c++){this.applyMask(c),this.drawFormatBits(c);let l=this.getPenaltyScore();l<a&&(r=c,a=l),this.applyMask(c)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,n){return e>=0&&e<this.size&&n>=0&&n<this.size&&this.modules[n][e]}drawFunctionPatterns(){for(let i=0;i<this.size;i++)this.setFunctionModule(6,i,i%2===0,Fe.Timing),this.setFunctionModule(i,6,i%2===0,Fe.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),n=e.length;for(let i=0;i<n;i++)for(let r=0;r<n;r++)i===0&&r===0||i===0&&r===n-1||i===n-1&&r===0||this.drawAlignmentPattern(e[i],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let n=this.ecc[1]<<3|e,i=n;for(let o=0;o<10;o++)i=i<<1^(i>>>9)*1335;let r=(n<<10|i)^21522;for(let o=0;o<=5;o++)this.setFunctionModule(8,o,Pe(r,o));this.setFunctionModule(8,7,Pe(r,6)),this.setFunctionModule(8,8,Pe(r,7)),this.setFunctionModule(7,8,Pe(r,8));for(let o=9;o<15;o++)this.setFunctionModule(14-o,8,Pe(r,o));for(let o=0;o<8;o++)this.setFunctionModule(this.size-1-o,8,Pe(r,o));for(let o=8;o<15;o++)this.setFunctionModule(8,this.size-15+o,Pe(r,o));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let i=0;i<12;i++)e=e<<1^(e>>>11)*7973;let n=this.version<<12|e;for(let i=0;i<18;i++){let r=Pe(n,i),o=this.size-11+i%3,s=Math.floor(i/3);this.setFunctionModule(o,s,r),this.setFunctionModule(s,o,r)}}drawFinderPattern(e,n){for(let i=-4;i<=4;i++)for(let r=-4;r<=4;r++){let o=Math.max(Math.abs(r),Math.abs(i)),s=e+r,a=n+i;s>=0&&s<this.size&&a>=0&&a<this.size&&this.setFunctionModule(s,a,o!==2&&o!==4,Fe.Position)}}drawAlignmentPattern(e,n){for(let i=-2;i<=2;i++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,n+i,Math.max(Math.abs(r),Math.abs(i))!==1,Fe.Alignment)}setFunctionModule(e,n,i,r=Fe.Function){this.modules[n][e]=i,this.types[n][e]=r}addEccAndInterleave(e){let n=this.version,i=this.ecc;if(e.length!==gn(n,i))throw new RangeError("Invalid argument");let r=Fo[i[0]][n],o=qo[i[0]][n],s=Math.floor(Di(n)/8),a=r-s%r,c=Math.floor(s/r),l=[],h=Jc(o);for(let f=0,p=0;f<r;f++){let m=e.slice(p,p+c-o+(f<a?0:1));p+=m.length;let g=Qc(m,h);f<a&&m.push(0),l.push(m.concat(g))}let u=[];for(let f=0;f<l[0].length;f++)l.forEach((p,m)=>{(f!==c-o||m>=a)&&u.push(p[f])});return u}drawCodewords(e){if(e.length!==Math.floor(Di(this.version)/8))throw new RangeError("Invalid argument");let n=0;for(let i=this.size-1;i>=1;i-=2){i===6&&(i=5);for(let r=0;r<this.size;r++)for(let o=0;o<2;o++){let s=i-o,c=(i+1&2)===0?this.size-1-r:r;!this.types[c][s]&&n<e.length*8&&(this.modules[c][s]=Pe(e[n>>>3],7-(n&7)),n++)}}}applyMask(e){if(e<0||e>7)throw new RangeError("Mask value out of range");for(let n=0;n<this.size;n++)for(let i=0;i<this.size;i++){let r;switch(e){case 0:r=(i+n)%2===0;break;case 1:r=n%2===0;break;case 2:r=i%3===0;break;case 3:r=(i+n)%3===0;break;case 4:r=(Math.floor(i/3)+Math.floor(n/2))%2===0;break;case 5:r=i*n%2+i*n%3===0;break;case 6:r=(i*n%2+i*n%3)%2===0;break;case 7:r=((i+n)%2+i*n%3)%2===0;break;default:throw new Error("Unreachable")}!this.types[n][i]&&r&&(this.modules[n][i]=!this.modules[n][i])}}getPenaltyScore(){let e=0;for(let o=0;o<this.size;o++){let s=!1,a=0,c=[0,0,0,0,0,0,0];for(let l=0;l<this.size;l++)this.modules[o][l]===s?(a++,a===5?e+=Zo:a>5&&e++):(this.finderPenaltyAddHistory(a,c),s||(e+=this.finderPenaltyCountPatterns(c)*mn),s=this.modules[o][l],a=1);e+=this.finderPenaltyTerminateAndCount(s,a,c)*mn}for(let o=0;o<this.size;o++){let s=!1,a=0,c=[0,0,0,0,0,0,0];for(let l=0;l<this.size;l++)this.modules[l][o]===s?(a++,a===5?e+=Zo:a>5&&e++):(this.finderPenaltyAddHistory(a,c),s||(e+=this.finderPenaltyCountPatterns(c)*mn),s=this.modules[l][o],a=1);e+=this.finderPenaltyTerminateAndCount(s,a,c)*mn}for(let o=0;o<this.size-1;o++)for(let s=0;s<this.size-1;s++){let a=this.modules[o][s];a===this.modules[o][s+1]&&a===this.modules[o+1][s]&&a===this.modules[o+1][s+1]&&(e+=$c)}let n=0;for(let o of this.modules)n=o.reduce((s,a)=>s+(a?1:0),n);let i=this.size*this.size,r=Math.ceil(Math.abs(n*20-i*10)/i)-1;return e+=r*qc,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,n=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,i=[6];for(let r=this.size-7;i.length<e;r-=n)i.splice(1,0,r);return i}}finderPenaltyCountPatterns(e){let n=e[1],i=n>0&&e[2]===n&&e[3]===n*3&&e[4]===n&&e[5]===n;return(i&&e[0]>=n*4&&e[6]>=n?1:0)+(i&&e[6]>=n*4&&e[0]>=n?1:0)}finderPenaltyTerminateAndCount(e,n,i){return e&&(this.finderPenaltyAddHistory(n,i),n=0),n+=this.size,this.finderPenaltyAddHistory(n,i),this.finderPenaltyCountPatterns(i)}finderPenaltyAddHistory(e,n){n[0]===0&&(e+=this.size),n.pop(),n.unshift(e)}};function Ne(t,e,n){if(e<0||e>31||t>>>e)throw new RangeError("Value out of range");for(let i=e-1;i>=0;i--)n.push(t>>>i&1)}function Pe(t,e){return(t>>>e&1)!==0}var Mt=class{constructor(e,n,i){if(this.mode=e,this.numChars=n,this.bitData=i,n<0)throw new RangeError("Invalid argument");this.bitData=i.slice()}getData(){return this.bitData.slice()}},Fc=[1,10,12,14],Vc=[2,9,11,13],Wc=[4,8,16,16];function Vo(t,e){return t[Math.floor((e+7)/17)+1]}function Wo(t){let e=[];for(let n of t)Ne(n,8,e);return new Mt(Wc,t.length,e)}function jc(t){if(!jo(t))throw new RangeError("String contains non-numeric characters");let e=[];for(let n=0;n<t.length;){let i=Math.min(t.length-n,3);Ne(Number.parseInt(t.substring(n,n+i),10),i*3+1,e),n+=i}return new Mt(Fc,t.length,e)}function Kc(t){if(!Ko(t))throw new RangeError("String contains unencodable characters in alphanumeric mode");let e=[],n;for(n=0;n+2<=t.length;n+=2){let i=Oi.indexOf(t.charAt(n))*45;i+=Oi.indexOf(t.charAt(n+1)),Ne(i,11,e)}return n<t.length&&Ne(Oi.indexOf(t.charAt(n)),6,e),new Mt(Vc,t.length,e)}function Gc(t){return t===""?[]:jo(t)?[jc(t)]:Ko(t)?[Kc(t)]:[Wo(Xc(t))]}function jo(t){return zc.test(t)}function Ko(t){return Uc.test(t)}function Yc(t,e){let n=0;for(let i of t){let r=Vo(i.mode,e);if(i.numChars>=1<<r)return Number.POSITIVE_INFINITY;n+=4+r+i.bitData.length}return n}function Xc(t){t=encodeURI(t);let e=[];for(let n=0;n<t.length;n++)t.charAt(n)!=="%"?e.push(t.charCodeAt(n)):(e.push(Number.parseInt(t.substring(n+1,n+3),16)),n+=2);return e}function Di(t){if(t<zi||t>Ui)throw new RangeError("Version number out of range");let e=(16*t+128)*t+64;if(t>=2){let n=Math.floor(t/7)+2;e-=(25*n-10)*n-55,t>=7&&(e-=36)}return e}function gn(t,e){return Math.floor(Di(t)/8)-qo[e[0]][t]*Fo[e[0]][t]}function Jc(t){if(t<1||t>255)throw new RangeError("Degree out of range");let e=[];for(let i=0;i<t-1;i++)e.push(0);e.push(1);let n=1;for(let i=0;i<t;i++){for(let r=0;r<e.length;r++)e[r]=Zi(e[r],n),r+1<e.length&&(e[r]^=e[r+1]);n=Zi(n,2)}return e}function Qc(t,e){let n=e.map(i=>0);for(let i of t){let r=i^n.shift();n.push(0),e.forEach((o,s)=>n[s]^=Zi(o,r))}return n}function Zi(t,e){if(t>>>8||e>>>8)throw new RangeError("Byte out of range");let n=0;for(let i=7;i>=0;i--)n=n<<1^(n>>>7)*285,n^=(e>>>i&1)*t;return n}function el(t,e,n=1,i=40,r=-1,o=!0){if(!(zi<=n&&n<=i&&i<=Ui)||r<-1||r>7)throw new RangeError("Invalid value");let s,a;for(s=n;;s++){let u=gn(s,e)*8,f=Yc(t,s);if(f<=u){a=f;break}if(s>=i)throw new RangeError("Data too long")}for(let u of[zo,Uo,$o])o&&a<=gn(s,u)*8&&(e=u);let c=[];for(let u of t){Ne(u.mode[0],4,c),Ne(u.numChars,Vo(u.mode,s),c);for(let f of u.getData())c.push(f)}let l=gn(s,e)*8;Ne(0,Math.min(4,l-c.length),c),Ne(0,(8-c.length%8)%8,c);for(let u=236;c.length<l;u^=253)Ne(u,8,c);let h=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((u,f)=>h[f>>>3]|=u<<7-(f&7)),new Hi(s,e,h,r)}function Go(t,e){let{ecc:n="L",boostEcc:i=!1,minVersion:r=1,maxVersion:o=40,maskPattern:s=-1,border:a=1}=e||{},c=typeof t=="string"?Gc(t):Array.isArray(t)?[Wo(t)]:void 0;if(!c)throw new Error(`uqr only supports encoding string and binary data, but got: ${typeof t}`);let l=el(c,Zc[n],r,o,s,i),h=tl({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},a);return e?.invert&&(h.data=h.data.map(u=>u.map(f=>!f))),e?.onEncoded?.(h),h}function tl(t,e=1){if(!e)return t;let{size:n}=t,i=n+e*2;t.size=i,t.data.forEach(o=>{for(let s=0;s<e;s++)o.unshift(!1),o.push(!1)});for(let o=0;o<e;o++)t.data.unshift(Array.from({length:i},s=>!1)),t.data.push(Array.from({length:i},s=>!1));let r=Fe.Border;t.types.forEach(o=>{for(let s=0;s<e;s++)o.unshift(r),o.push(r)});for(let o=0;o<e;o++)t.types.unshift(Array.from({length:i},s=>r)),t.types.push(Array.from({length:i},s=>r));return t}function yn(t){let{data:e,size:n}=Go(t,{border:2}),i=e.flatMap((a,c)=>a.map((l,h)=>l?`M${h} ${c}h1v1h-1z`:"")).join(""),r="http://www.w3.org/2000/svg",o=document.createElementNS(r,"svg");o.setAttribute("viewBox",`0 0 ${n} ${n}`),o.setAttribute("shape-rendering","crispEdges");let s=document.createElementNS(r,"path");return s.setAttribute("d",i),o.append(s),o}var Yo="anyzap.wallet",nl=1e3,bn=class{#e=d("span",{class:"number"});#i=d("small");#t=d("div",{class:"payee"});#n=d("div",{},this.#t,d("div",{class:"amount"},this.#e,this.#i));#r=d("div",{class:"qr",onclick:()=>this.#m()});#d=d("button",{type:"button",class:"secondary-button",onclick:()=>this.#m()});#s=d("button",{type:"button",class:"zap-button",onclick:()=>this.#h()});#o=d("option",{value:Qn});#a=d("select",{name:"wallet"},this.#o);#c=d("a");#l=d("div",{class:"pay-row"},this.#a,this.#c);#f=d("p",{class:"status",role:"status"});#p;#g;#y;#u;element=d("div",{class:"invoice-view"},this.#n,this.#r,this.#f,this.#s,this.#l,this.#d);constructor(e,n,i){this.#p=e,this.#g=n,this.#y=i,this.#r.setAttribute("aria-hidden","true"),this.#s.textContent=e.browserWallet,this.#c.textContent=e.openWallet,this.#a.append(...ei.map(([o,s])=>d("option",{value:s},o))),this.#a.setAttribute("aria-label",e.wallet);let r=il(Yo);ei.some(([,o])=>o===r)&&(this.#a.value=r),this.#a.addEventListener("change",()=>this.#b()),this.#c.addEventListener("click",()=>rl(Yo,this.#a.value)),this.#c.addEventListener("pointerenter",()=>this.#b()),this.#c.addEventListener("focus",()=>{this.#b(),this.#c.hidden&&this.#s.focus()})}show(e){this.#u=e;let n=e.msats/1e3;this.#e.textContent=ie(n),this.#i.textContent=` ${X(n)}`,this.#n.className=["card due",...Xe(n,this.#g)].join(" "),this.#t.textContent=this.#p.payTo(e.payee),this.#r.replaceChildren(yn(`lightning:${e.bolt11}`.toUpperCase())),this.#d.textContent=this.#p.copy,this.#f.textContent=this.#p.waiting,this.#b()}refresh(){!this.#u||!this.#l.hidden||!this.#s.hidden||!window.webln||(this.#s.disabled=!0,setTimeout(()=>this.#s.disabled=!1,nl),this.#b())}clear(){this.#u=void 0}#b(){let e=!!window.webln,n=matchMedia("(any-pointer: coarse)").matches;this.#s.hidden=!e,this.#l.hidden=!n,this.#d.className=n||e?"secondary-button":"zap-button",this.#o.textContent=e?this.#p.otherWallet:this.#p.defaultWallet,this.#c.hidden=e&&this.#a.value===Qn,this.#c.className=e?"secondary-button":"zap-button",this.#c.href=this.#a.value+(this.#u?.bolt11??"")}async#m(){if(this.#u){try{await navigator.clipboard.writeText(this.#u.bolt11),this.#d.textContent=this.#p.copied}catch{this.#d.textContent=this.#p.copyFailed}setTimeout(()=>this.#d.textContent=this.#p.copy,2e3)}}async#h(){let{webln:e}=window,n=this.#u;if(!(!e||!n)){this.#s.disabled=!0,this.#f.textContent=this.#p.waiting;try{if(await e.enable(),n!==this.#u)return;await e.sendPayment(n.bolt11),n===this.#u&&this.#y()}catch{n===this.#u&&(this.#f.textContent=this.#p.browserWalletFailed)}finally{this.#s.disabled=!1}}}};function il(t){try{return localStorage.getItem(t)}catch{return null}}function rl(t,e){try{localStorage.setItem(t,e)}catch{}}var ol=/^(?:([\w.+-]+)@)?([\w_-]+(\.[\w_-]+)+)$/;var Xo;try{Xo=fetch}catch{}async function Jo(t){let e=t.match(ol);if(!e)return null;let[,n="_",i]=e;try{let r=`https://${i}/.well-known/nostr.json?name=${n}`,o=await Xo(r,{redirect:"manual"});if(o.status!==200)throw Error("Wrong response code");let s=await o.json(),a=s.names[n];return a?{pubkey:a,relays:s.relays?.[a]}:null}catch{return null}}var It='data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path fill="%23b9bcc2" d="M0 0h48v48H0z"/><circle cx="24" cy="19" r="8" fill="%23fff"/><path d="M8 48c0-13 8-19 16-19s16 6 16 19z" fill="%23fff"/></svg>%0A';function le(t){let e=d("img",{class:"avatar",src:It,alt:"",width:t,height:t,loading:"lazy",referrerPolicy:"no-referrer"});return e.addEventListener("error",()=>{e.src!==It&&(e.src=It)}),e}function ee(t,e){t.src=We(e)??It}var dt=class{receipt;element;#e;#i;constructor(e,n){this.receipt=e,this.#e=n;let{sender:i,comment:r,msats:o,createdAt:s}=e,a=bt(o),{text:c,language:l}=n,h=le(44),u=i?al(Qo(i),h):h,f=d(i?"a":"span",{class:"sender-name"}),p=d("span",{class:"sender-id"});i?(u.tabIndex=-1,u.setAttribute("aria-hidden","true"),Object.assign(f,{href:Qo(i),target:"_blank",rel:"noopener noreferrer"}),this.#n(i,h,f,p)):f.textContent=c.anonymousSender;let m=new Date(s*1e3),g=d("time",{dateTime:m.toISOString(),title:m.toLocaleString()},Xi(s,l));this.#i=d("span",{class:"unverified",title:c.unverifiedHint,hidden:!0},c.unverified),this.element=d("li",{class:"card"},d("div",{class:"card-top"},d("div",{class:"from"},u,d("div",{class:"sender"},f,d("div",{class:"sender-details"},g,this.#i,p))),d("div",{class:"amount"},d("span",{class:"number"},a),d("small",{},` ${X(a)}`))),r?d("p",{class:"comment"},r):void 0,this.#t())}setVerified(e){this.#i.hidden=e!==!1,this.element.className=["card",...e?Xe(this.receipt.msats/1e3,this.#e.amountColors):[],...e===!1?["is-unverified"]:[]].join(" ")}#t(){let{references:e,text:n}=this.#e,i=this.receipt.zappedAddress??this.receipt.zappedEventId;if(!e||!i)return;let r=d("span",{},n.openPost),o=d("a",{class:"reference",target:"_blank",rel:"noopener noreferrer"},Do(),r),s=({text:c,url:l})=>{o.href=l,r.textContent=c},a=No(i);return a&&(o.href=a),e.watch(i,s),o}#n(e,n,i,r){let{profiles:o,relays:s,signal:a,text:c,checkNames:l}=this.#e;i.classList.add("skeleton"),i.textContent="...";let h=p=>{i.classList.remove("skeleton"),i.textContent=p??c.nameless,i.title=p??"",p||(r.textContent=Ae(q(e)))},u,f=o.watch(e,p=>{r.textContent="",h(p.name),ee(n,p.picture);let{nip05:m}=p;u=m,l&&cl(m,e).then(g=>{g&&m===u&&(r.textContent=g)})});a.addEventListener("abort",f),o.load(e,s,{fast:!0,preferRelays:s.length>0}).then(()=>{o.get(e)||h(void 0)})}},Qo=t=>`https://njump.me/${xr({pubkey:t})}`;function al(t,e){return d("a",{href:t,target:"_blank",rel:"noopener noreferrer"},e)}async function cl(t,e){return t&&(await Jo(t).catch(()=>null))?.pubkey===e?t.replace(/^_@/,"@"):void 0}var ll="http://www.w3.org/2000/svg";function ht(t,e,...n){let i=document.createElementNS(ll,t);for(let[r,o]of Object.entries(e))i.setAttribute(r,o);return i.append(...n),i}var es=t=>ht("circle",{cx:t,cy:"32",r:"2.5"});function wn(){return ht("svg",{class:"waiting-bolt",viewBox:"11 8 45 54","aria-hidden":"true"},ht("path",{class:"body",d:"M35 14 17 36h14l-3 20 22-26H35z"}),ht("g",{class:"face"},ht("g",{class:"eyes"},es("28"),es("39")),ht("path",{class:"mouth",d:"M31.5 36.5q2 2 4 0"})))}function xn({empty:[t,e]}){return[d("div",{},t),d("div",{class:"invitation"},e)]}var vn=class{#e;#i=[];#t=d("li",{class:"list-end"});#n;#r;#d="";#s=!1;#o=!1;element=d("ul",{class:"cards dialog-list",tabIndex:0},this.#t);constructor(e){this.#e=e,this.element.setAttribute("aria-label",e.text.received),this.element.setAttribute("role","list"),this.#n=new IntersectionObserver(n=>{n.some(i=>i.isIntersecting)&&this.#c()},{root:this.element,rootMargin:"400px"}),e.signal.addEventListener("abort",()=>this.#n.disconnect())}start(e){if(!e?.seeded){this.#c();return}e.isDone?this.#l(this.#i.length===0?"empty":"nothing"):this.#n.observe(this.#t)}resume(){this.#s?this.#o=!0:this.#c()}add(e){let n=new dt(e,this.#e),i=this.#i.findIndex(({receipt:r})=>r.createdAt<e.createdAt);i===-1&&(i=this.#i.length),this.element.insertBefore(n.element,this.#i[i]?.element??this.#t),this.#i.splice(i,0,n),this.#a(n),this.#t.classList.contains("empty")&&this.#l("nothing")}setPayee(e){this.#r=e,this.#i.forEach(n=>this.#a(n))}#a(e){let n=this.#r;e.setVerified(n===void 0?void 0:n!==null&&sn(e.receipt,n))}highlight(e){let n=this.#i.find(({receipt:{id:i}})=>i===e.id);n&&(n.element.classList.add("just-arrived"),n.element.scrollIntoView({block:"nearest"}))}async#c(){if(this.#s)return;this.#s=!0,this.#o=!1,this.#n.unobserve(this.#t),this.#l("loading");let e=await this.#e.feed.loadMore().catch(n=>(this.#d=Te(n,this.#e.text),"failed"));if(this.#s=!1,!this.#e.signal.aborted){if(this.#o)return this.#c();(e==="more"||e==="end")&&this.#e.onPageLoaded?.(e),e==="more"?this.#n.observe(this.#t):e==="unreachable"?this.#l("unreachable"):e==="failed"?this.#l("failed"):this.#l(this.#i.length===0?"empty":"nothing")}}#l(e){let{text:n}=this.#e;this.#t.className=`list-end ${e}`,this.#t.hidden=e==="nothing",this.element.classList.toggle("is-empty",e==="empty");let i={loading:[d("div",{class:"loading-spinner",role:"img",label:n.loading})],nothing:[],failed:[d("div",{role:"alert"},this.#d)],empty:[wn(),...xn(n)],unreachable:[d("div",{role:"alert"},n.unreachable),d("button",{type:"button",class:"secondary-button",onclick:()=>{this.#c()}},n.retry)]};this.#t.replaceChildren(...i[e])}};var En=class{#e;#i=d("span",{});#t=d("small",{},"sats");input=d("input",{type:"text",name:"amount",inputMode:"numeric",autocomplete:"off",maxLength:14});element;constructor(e,n){this.#e=n;let{input:i}=this;i.setAttribute("aria-label",e),this.#i.setAttribute("aria-hidden","true"),this.element=d("label",{class:"sats"},d("span",{class:"typed"},this.#i,i),this.#t),i.addEventListener("input",r=>{r.isComposing||this.#n(),this.#r(),n()}),i.addEventListener("compositionend",()=>{this.#n(),this.#r(),n()})}get sats(){return Yi(this.input.value)}set sats(e){this.input.value=ie(e),this.#r(),this.#e()}#n(){let{input:e}=this,{sats:n}=this;if(Number.isNaN(n))return;let i=(e.value.slice(e.selectionEnd??e.value.length).normalize("NFKC").match(/\d/g)??[]).length,r=ie(n);if(r===e.value)return;let o=r.length;for(let s=i;s>0&&o>0;o--)/\d/.test(r[o-1])&&s--;e.value=r,e.setSelectionRange(o,o)}#r(){this.#i.textContent=this.input.value,this.#t.textContent=X(this.sats),this.element.classList.toggle("is-long",this.input.value.length>7)}};var dl=8;function hl(t){let e=K.findIndex(r=>t<r);if(e===0)return 0;if(e===-1)return K.length-1;let[n,i]=[K[e-1],K[e]];return e-1+Math.log(t/n)/Math.log(i/n)}var ul=t=>t>=1e3?`${t/1e3}k`:String(t),An=class{#e;#i;#t;#n=d("span",{class:"knob"});element;constructor(e,n,i){this.#e=i,this.#i=n,this.#t=K.map(r=>{let o=d("input",{type:"radio",name:"scale",value:String(r),label:`${ie(r)} ${X(r)}`});return o.addEventListener("change",()=>i(r)),o}),this.element=d("fieldset",{class:"scale"},d("legend",{class:"said"},e),...this.#t.map((r,o)=>d("label",{class:`stop ${this.#r(K[o])}`},r,d("span",{},ul(K[o])))),this.#n),this.element.style.setProperty("--stops",String(K.length)),this.#d()}show(e){this.#t.forEach((n,i)=>n.checked=K[i]===e),this.#n.hidden=!(e>0),!this.#n.hidden&&(this.#n.className=`knob ${this.#r(e)}`,this.#n.style.setProperty("--at",String(hl(e))))}#r(e){return this.#i&&At.find(([n])=>e>=n)?.[1]||""}#d(){let{element:e}=this,n,i=!1;e.addEventListener("pointerdown",r=>{n=r.isPrimary&&r.button===0?r.clientX:void 0,i=!1}),e.addEventListener("pointermove",r=>{if(n===void 0||!r.isPrimary)return;if(r.buttons===0)return void(n=void 0);if(!i&&Math.abs(r.clientX-n)<dl)return;i=!0,e.setPointerCapture(r.pointerId);let{left:o,width:s}=e.getBoundingClientRect(),a=Math.floor((r.clientX-o)/s*K.length),c=K[Math.min(Math.max(a,0),K.length-1)];this.#t[K.indexOf(c)].checked||this.#e(c)});for(let r of["pointerup","pointercancel"])e.addEventListener(r,()=>{n=void 0,setTimeout(()=>i=!1)});e.addEventListener("click",r=>{i&&r.detail>0&&r.preventDefault()},{capture:!0})}};var fl=3e4,$i,Sn=class{#e;#i=le(36);#t=d("b",{class:"sender-name",tabIndex:-1});#n=d("span",{class:"sender-hint"});#r=d("button",{type:"button",class:"show-me",onclick:()=>{this.#u()}});element;#d=!0;#s=!1;#o=!1;#a;#c;#l=!1;#f;#p;constructor(e){this.#e=e,this.element=d("div",{class:"you"},this.#i,d("div",{class:"sender"},this.#t,this.#n),this.#r),e.signal.addEventListener("abort",()=>this.#f?.()),this.#h()}update(e){let n=this.#e.account(),i=n?n.pubkey:this.#e.allowExtension?$i:void 0,r=this.#e.allowExtension&&!!window.nostr?.getPublicKey;e===this.#d&&r===this.#s&&i===this.#c||(this.#d=e,this.#s=r,i!==this.#c&&this.#g(i),this.#h())}showExtension(e){$i=e,this.update(this.#d)}#g(e){let{profiles:n,relays:i,signal:r}=this.#e;this.#c=e,this.#f?.(),this.#f=void 0,!(!e||r.aborted)&&(this.#l=!0,this.#f=n.watch(e,()=>this.#h()),n.load(e,i,{fast:!0,preferRelays:i.length>0}).then(()=>{e===this.#c&&(this.#l=!1,this.#h())}))}get#y(){let e=this.#s||!!this.#e.account();if(!(this.#d&&e))return this.#c?this.#e.logIn?"change":void 0:this.#s?"showName":this.#e.logIn?"logIn":void 0}async#u(){let e=this.#y;if(!(this.#o||!e)){this.#m(!0);try{await(e==="showName"?this.#b():this.#e.logIn()),this.#a=void 0}catch{this.#a=e}this.#m(!1),this.#h()}}async#b(){let e=async()=>{let i=await window.nostr.getPublicKey();if(!/^[0-9a-f]{64}$/.test(i))throw new Error("no public key");if($i)return;let r=this.#r.getRootNode().activeElement===this.#r;this.showExtension(i),r&&this.#t.focus()},n=new Promise((i,r)=>setTimeout(r,fl));await Promise.race([e(),n])}#m(e){this.#o=e,this.#r.setAttribute("aria-disabled",String(e))}#h(){let{text:e,profiles:n}=this.#e,i=this.#d?void 0:this.#c,r=i?n.get(i):void 0,o=i!==void 0&&!r&&this.#l,s=this.#y,a=this.#d?e.anonymousSender:e.you;this.#t.textContent=o?"...":i?r?.name??e.nameless:a,this.#t.title=r?.name??"",this.#t.classList.toggle("skeleton",o),this.#n.textContent=i&&!r?.name?Ae(q(i)):s==="showName"?e.extensionAccount:e.preview;let c=s==="logIn";this.#n.hidden=c,this.element.classList.toggle("is-nobody",c),this.#r.hidden=!s;let l=s!==void 0&&s===this.#a;this.#r.textContent=s?l?e.retry:e[s]:"",s==="change"&&!l?this.#r.setAttribute("aria-label",e.changeAccount):this.#r.removeAttribute("aria-label"),r?.picture!==this.#p&&(this.#p=r?.picture,ee(this.#i,r?.picture))}};var kn=class{#e;#i;#t=le(40);#n=d("a",{class:"recipient-name skeleton",target:"_blank",rel:"noopener noreferrer"},"...");#r=d("div",{class:"recipient-address"});recipient;#d;#s;#o=d("textarea",{class:"comment",name:"comment",rows:2,maxLength:300});#a;#c;#l=d("input",{type:"checkbox",name:"anonymous"});#f=d("label",{class:"check",hidden:!0},this.#l);#p=d("input",{type:"checkbox",name:"confirm"});#g=d("div",{class:"consent",hidden:!0});#y;#u=d("p",{class:"error",role:"alert"});#b=d("span");#m=d("button",{type:"submit",class:"zap-button wide",disabled:!0},Oe(),this.#b);#h=d("p",{hidden:!0});#w=d("p",{role:"status"});#v;#L=!1;#E;#S;#x=!1;#C;#k=!1;#T=!1;element;constructor(e){this.#e=e;let n=this.#i=e.text;this.recipient=d("div",{class:"recipient"},this.#t,d("div",{},d("small",{},n.sendTo),this.#n,this.#r)),this.#s=new En(n.amount,()=>this.#R()),this.#c=new An(n.pickAmount,e.amountColors,i=>{this.#T=!0,this.#s.sats=i}),this.#o.placeholder=n.comment,this.#o.setAttribute("aria-label",n.comment),this.#d=new Sn({...e,logIn:e.logIn?()=>this.#N():void 0}),this.#a=d("div",{class:"card draft"},d("div",{class:"card-top"},this.#d.element,this.#s.element),this.#o),this.#f.append(n.anonymous),this.#l.checked=e.anonymous,this.#l.addEventListener("change",()=>this.#R()),this.#p.addEventListener("change",()=>this.#R()),this.#o.addEventListener("input",()=>this.#O()),this.#y=d("div",{class:"fields"},this.#a,this.#c.element,this.#f,this.#g),this.element=d("form",{class:"send-view",noValidate:!0},e.about,this.#y,this.#u,this.#m,d("button",{type:"button",class:"wide list-button",onclick:()=>e.onList()},n.seeReceived),d("div",{class:"fine"},this.#h,this.#w)),this.element.addEventListener("input",()=>this.#T=!0),this.element.addEventListener("submit",i=>{i.preventDefault(),this.#P()}),this.#s.sats=Jn,this.refresh()}async#P(){if(this.#m.disabled)return;let e=this.#_();e&&(this.#x=!0,this.#u.textContent="",this.#R(),await this.#e.onSubmit(e),this.#x=!1,this.#C=void 0,this.#R(),this.#u.textContent&&this.#m.focus())}async#N(){if(!this.#e.logIn)return;let e=this.#e.account()?.pubkey;await this.#e.logIn();let n=this.#e.account()?.pubkey;n&&n!==e&&!this.#x&&(this.#l.checked=!1),this.refresh(),this.#R()}refresh(){if(this.#x)return;let e=!!(this.#e.account()??(this.#e.allowExtension&&window.nostr));if(e===this.#k){this.#d.update(this.#M);return}this.#k=e,e&&this.#T&&(this.#l.checked=!0),this.#f.hidden=!e,this.#R()}showProgress(e){this.#C=e,this.#R()}showExtension(e){this.#d.showExtension(e)}reset(){this.#s.sats=Jn,this.#o.value="",this.#o.style.height="",this.#T=!1}setRecipient(e){this.#S=e,this.#n.href=`https://njump.me/${e}`}setProfile(e){this.#n.classList.remove("skeleton"),this.#n.textContent=e.name??this.#i.nameless,this.#n.title=e.name??"",ee(this.#t,e.picture)}setProvider(e){this.#E=e,this.#r.textContent=e?.label??"",e&&(this.#u.textContent=""),this.#R()}showSplit(e){this.#h.textContent=this.#i.split(e),this.#h.hidden=!1}awaitCheck(){this.#L=!0,this.#R()}setDoubt(e){let{doubts:n,confirmContact:i}=this.#i;if(this.#L=!1,e!==this.#v&&(this.#p.checked=!1),this.#v=e,this.#g.hidden=!e,e){let r=d("label",{class:"check"},this.#p,i);this.#g.replaceChildren(d("p",{},n[e]),r)}this.#R()}focus(){return window.matchMedia("(hover: hover) and (pointer: fine)").matches?(this.#s.input.select(),this.#s.input.focus(),!0):!1}showError(e){this.#n.classList.remove("skeleton"),this.#n.textContent==="..."&&(this.#n.textContent=this.#S?this.#i.nameless:""),!this.#E&&this.#S&&(this.#r.textContent=Ae(this.#S)),this.#u.textContent=e}clearError(){this.#u.textContent=""}#_(){let{sats:e}=this.#s,{minMsats:n,maxMsats:i}=this.#E??{minMsats:1e3,maxMsats:1/0};if(!Number.isInteger(e)||!Number.isSafeInteger(e*1e3)||e<1){this.showError(this.#i.wholeSats);return}if(e*1e3<n||e*1e3>i){let r=ie(Math.ceil(n/1e3)),o=ie(Math.floor(i/1e3));this.showError(this.#i.range(r,o));return}return{msats:e*1e3,comment:this.#o.value.trim(),anonymous:this.#M}}get#M(){return!this.#k||this.#l.checked}#O(){this.#o.clientWidth!==0&&(this.#o.style.height="auto",this.#o.style.height=`${this.#o.scrollHeight}px`)}#R(){let{sats:e}=this.#s;this.#c.show(e),this.#a.className=["card draft",...Xe(e,this.#e.amountColors)].join(" "),this.#O();let n=!this.#g.hidden&&!this.#p.checked;this.#m.disabled=this.#x||!this.#E||this.#L||n,this.#m.classList.toggle("busy",this.#x),this.#y.inert=this.#x;let{gettingInvoice:i,checkingRecipient:r,zapAmount:o,zap:s,publicNamed:a,publicAnonymous:c}=this.#i;this.#d.update(this.#M);let l=this.#M?c:a;this.#w.textContent!==l&&(this.#w.textContent=l);let h=e>0?o(ie(e)):s,u=this.#L&&this.#E!==void 0;this.#b.textContent=this.#x?this.#C??i:u?r:h}};var ts=/^[0-9a-f]{64}$/i,Tn,ut=class{#e=new AbortController;#i=d("div");#t;#n=d("button",{type:"button",class:"back-button"},Oo());#r=d("button",{type:"button",class:"zap-button wide"},Oe());#d=d("h2",{id:"title"});#s=d("p",{class:"notice",role:"status"});#o;#a;#c;#l;#f;#p;#g;#y;#u;#b;#m;#h;#w;#v;#L;#E;#S;#x;#C=0;#k;#T;#P=!1;#N;#_;#M=!1;constructor(e,{place:n=document.body,onReceipt:i}={}){let r=this.#p=e.to?ce(e.to):void 0,o=Ee(e.target);if(e.signer&&typeof e.signer.signEvent!="function")throw new Error("Invalid signer");let s=e.signer?.pubkey;if(s!==void 0&&!ts.test(s))throw new Error("Invalid signer pubkey");let{client:a,profiles:c,cache:l}=Z(),{signal:h}=this.#e,u=it(e.lang),f=this.#c=G(u),p=e.theme??lt(n);Tn?.close(),this.#v=e.signer?{pubkey:s?.toLowerCase(),signEvent:w=>e.signer.signEvent(w)}:void 0,this.#L=!this.#v&&e.login!==!1;let m=this.#L?hn():void 0;m&&(m.look={language:u,theme:p});let g=wl(e.target,r),x=at(e.target,r),b=D(e.relays??[]);this.#l=b.length>0?b:se,this.#f=g?Ft(g.receiptFilter,b,r):void 0;let k=this.#f?l.getFeed(this.#f,3e5):void 0;this.#N=k,this.#_=this.#l.some(w=>!k?.relays.includes(w)),this.#y=Promise.resolve(this.#l);let E=e.amountColors??!0;this.#u=new rt(a,x,this.#l,w=>{this.#$(w),i?.(w)},k);let O=o.type==="profile"?new Be(a,this.#l,h,l):void 0;this.#m=new vn({feed:this.#u,profiles:c,relays:b,references:O,checkNames:!0,amountColors:E,text:f,language:u,signal:h,onPageLoaded:()=>this.#D()}),this.#h=new kn({text:f,anonymous:e.anonymous??!1,amountColors:E,profiles:c,relays:b,signal:h,account:()=>this.#A(),allowExtension:!this.#v,logIn:m?()=>m.open((this.#T=new AbortController).signal):void 0,onSubmit:w=>this.#F(w),onList:()=>this.#H("list"),about:this.#O(e.heading,o,r!==void 0)});let U=e.signer?.getPublicKey;if(this.#v&&!this.#v.pubkey&&U){let w=this.#v;Promise.resolve().then(()=>U.call(e.signer)).then(te=>{h.aborted||w.pubkey||typeof te!="string"||!ts.test(te)||(w.pubkey=te.toLowerCase(),this.#h.refresh())},()=>{})}r&&o.type==="relay"&&this.#h.awaitCheck(),this.#w=new bn(f,E,()=>{this.#I("list"),this.#h.reset(),this.#B(f.sent),this.#Z()});let{profile:de}=e,yt=de?.kind===0&&c.offer(de);this.#b=new _e({client:a,profiles:c,cache:l,target:x,event:e.event,profileId:yt?de.id:void 0,pubkey:r,relays:b,force:!0,signal:h,listener:{onPubkey:w=>{this.#g=w,this.#h.setRecipient(q(w))},onProfile:w=>this.#h.setProfile(w),onProvider:(w,te)=>{this.#h.setProvider(w),this.#m.setPayee(w&&{pubkey:te,signer:w.nostrPubkey}),w&&this.#D()},onRelayList:(w,te)=>{if(b.length>0)return;let Y=dn(w);this.#y=mo(a,te,Y,h),this.#u.addRelays(Y)&&(this.#P?this.#m.resume():this.#_=!0),O?.addRelays(qe(w))},onSplit:w=>this.#h.showSplit(w),onDoubt:w=>this.#h.setDoubt(w),onError:w=>{this.#h.setProvider(void 0),this.#h.showError(Te(w,f)),this.#m.setPayee(null)}}}),this.#o={list:d("div",{class:"view"},this.#m.element,d("div",{class:"footer"},this.#r)),send:d("div",{class:"view"},this.#h.element),invoice:d("div",{class:"view"},this.#w.element)};for(let w of Object.values(this.#o))w.tabIndex=-1;let ge=f.titleTo(o.label);this.#a={list:{title:e.heading?.trim()||f.received,below:d("p",{class:"zapped"},ns(o))},send:{title:ge,isHidden:!0,below:this.#h.recipient},invoice:{title:f.payment,below:d("p",{class:"zapped"},ge)}},this.#t=this.#R(p,u),je(this.#t,e.color),this.#I(e.view??"send"),this.#S=setInterval(()=>{this.#h.refresh(),this.#w.refresh()},300),this.#L&&h.addEventListener("abort",Ye(()=>this.#h.refresh())),Tn=this,document.body.append(this.#i),this.#t.showModal(),this.#Z(),this.#o.list.hidden||this.#z()}close(){this.#t.close(),this.#q()}#O(e,n,i){let r=e?.trim(),o=n.type==="profile"&&!i;if(!(!r&&o))return d("div",{class:"about"},r?d("strong",{},r):void 0,o?void 0:d("p",{class:"zapped"},ns(n,this.#c.titleTo(n.label))))}#R(e,n){let i=d("button",{type:"button",class:"close-button",label:this.#c.close},Bo());this.#n.setAttribute("aria-label",this.#c.back),this.#r.append(this.#c.zap);let r=d("dialog",{class:`look dialog ${e}`,lang:n},d("header",{},this.#n,d("div",{class:"heading"},this.#d,...Object.values(this.#a).map(({below:l})=>l)),i),this.#s,...Object.values(this.#o),bl());r.setAttribute("aria-labelledby","title"),this.#i.attachShadow({mode:"open"}).append(d("style",{},ct+fn+Mo),r);let{signal:o}=this.#e;i.addEventListener("click",()=>this.close()),this.#n.addEventListener("click",()=>this.#H("send")),this.#r.addEventListener("click",()=>{this.#b.retry()&&this.#h.clearError(),this.#I("send"),this.#Z()});let s=performance.now(),a=!1;r.addEventListener("pointerdown",l=>{a=l.target===r&&performance.now()-s>500}),r.addEventListener("click",l=>{l.target===r&&a&&this.close()}),r.addEventListener("close",()=>this.#q()),window.addEventListener("popstate",()=>this.close(),{signal:o});let c=0;return document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?c=Date.now():this.#M&&this.#u.listen({reconnect:Date.now()-c>3e3})},{signal:o}),r}#H(e){this.#C++,this.#k?.abort(),this.#T?.abort(),this.#I(e),this.#Z()}#I(e){for(let[r,o]of Object.entries(this.#o))o.hidden=r!==e;for(let[r,{below:o}]of Object.entries(this.#a))o.hidden=r!==e;let{title:n,isHidden:i}=this.#a[e];this.#d.textContent=n,this.#d.className=`dialog-title${i?" said":""}`,this.#t.classList.toggle("is-list",e==="list"),this.#n.hidden=e!=="invoice",e!=="list"&&this.#B(""),e!=="invoice"&&this.#w.clear(),e==="list"&&this.#t.open&&this.#z()}#z(){if(this.#P)return;this.#P=!0;let e=this.#N;for(let i of e?.receipts??[])this.#m.add(i);let n=e&&!this.#_&&(e.isDone||e.receipts.length>0);this.#m.start(n?{seeded:!0,isDone:e.isDone}:void 0),this.#M||(this.#M=!0,this.#u.listen(e?{since:Math.floor(e.cachedAt/1e3)-Ri}:void 0))}#B(e){this.#s.textContent=e}#D(){if(!this.#f||!this.#P)return;let e=this.#u.snapshot();if(!e)return;let n=this.#g??this.#p;Z().cache.setFeed(this.#f,{...e,recipient:n},e.cachedAt)}#U(e){this.#E=e,clearInterval(this.#x),e&&(this.#M=!0),this.#u.expectFrom(e?.recipient),e&&(this.#x=setInterval(()=>this.#u.listen(),1e4))}#A(){return this.#v??(this.#L?oe():void 0)}async#F({msats:e,comment:n,anonymous:i}){let r=++this.#C;this.#T?.abort();let o=this.#A(),s=()=>r!==this.#C||this.#e.signal.aborted;try{let{target:a,pubkey:c,provider:l}=await this.#b.settled(),h=await this.#y;if(s())return;let u=async m=>{let g=lo({target:a,recipient:c,address:m,kind:this.#b.event?.kind??a.kind,msats:e,comment:n,relays:h,lnurl:l.lnurl});if(!i&&!this.#v&&this.#A()?.pubkey!==o?.pubkey)throw new T("notSigned");let x;if(i)x=ho(g);else{this.#h.showProgress(o?.waiting?.());let{signal:b}=this.#k=new AbortController,k=new Promise(E=>b.addEventListener("abort",()=>E(void 0)));x=await Promise.race([uo(g,o,b),k]),x&&!o&&this.#h.showExtension(x.pubkey),x&&this.#v&&!this.#v.pubkey&&(this.#v.pubkey=x.pubkey,this.#h.refresh())}if(!(!x||s()))return this.#h.showProgress(void 0),ao(l,x,e)},f=!!(a.strictAddress&&io(l)),p;try{p=await u(f?a.strictAddress:a.address)}catch(m){if(m instanceof T&&m.code==="notAZap"&&!f&&a.strictAddress&&!s())p=await u(a.strictAddress),p&&ro(l);else throw m}if(!p||s())return;this.#U({bolt11:p.toLowerCase(),providerKey:l.nostrPubkey,recipient:c}),this.#I("invoice"),this.#w.show({bolt11:p,msats:e,payee:l.label}),this.#Z()}catch(a){s()||this.#h.showError(Te(a,this.#c))}}#$(e){this.#f&&Z().cache.addReceipt(this.#f,e),this.#m.add(e);let n=this.#E;!n||e.invoice!==n.bolt11||e.signer!==n.providerKey||(this.#U(void 0),this.#I("list"),this.#h.reset(),this.#B(this.#c.arrived),this.#m.highlight(e),this.#Z())}#Z(){!this.#o.send.hidden&&this.#h.focus()||(this.#o.list.hidden?Object.values(this.#o).find(e=>!e.hidden)?.focus():this.#m.element.focus())}#q(){this.#e.signal.aborted||(Tn===this&&(Tn=void 0),clearInterval(this.#x),clearInterval(this.#S),this.#w.clear(),this.#e.abort(),this.#k?.abort(),this.#T?.abort(),this.#u.close(),this.#i.remove())}};function bl(){return d("p",{class:"site-link"},d("a",{href:vr,target:"_blank",rel:"noopener noreferrer"},"anyzap"))}function ns({label:t,link:e},n=t){return d("a",{href:e,target:"_blank",rel:"noopener noreferrer",title:t},n)}function wl(t,e){if(!(/^wss?:/i.test(t.trim())&&!e))try{return ve(t,e)}catch{return}}var Rn=`/* The widget in somebody else's page. It takes that page's font and text color. */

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
`;var ft=class{#e;#i=new Map;#t=d("ul",{class:"cards",hidden:!0});#n=d("div",{class:"waiting"},d("span"),d("span"));#r=d("p",{hidden:!0});#d=d("span");#s=Ho();#o=d("button",{type:"button",class:"more",hidden:!0,onclick:()=>this.#g()},this.#d,this.#s);#a;#c=d("p",{class:"said",role:"status"});element;#l=5;#f;#p;constructor(e){this.#e=e;let{text:n}=e.card;this.#t.setAttribute("aria-label",n.received),this.#t.setAttribute("role","list"),this.#a=d("button",{type:"button",class:"more quiet",hidden:!0,onclick:()=>e.onOpen()},n.openUnverified),this.element=d("div",{},this.#t,this.#n,d("div",{class:"list-foot"},this.#r,this.#o,this.#a),this.#c)}get limit(){return this.#l}update(e){this.#f=e;let{text:n}=this.#e.card,{verified:i,hasUnverified:r,state:o,failure:s}=e,a=i.slice(0,this.#l);this.#y(a);let c=o==="unreachable"||o==="failed",l=o==="unreachable"?n.unreachable:o==="failed"?s:"";this.#t.hidden=a.length===0,this.#n.hidden=a.length>0,o==="loading"?(this.#n.className="waiting",this.#n.replaceChildren(d("span"),d("span"))):a.length>0?this.#n.replaceChildren():c||r?(this.#n.className="message",this.#n.replaceChildren(c?l:n.noneVerified)):this.#n.className!=="empty"&&(this.#n.className="empty",this.#n.replaceChildren(wn(),d("div",{},...xn(n)))),this.#r.hidden=!c||a.length===0,this.#r.textContent=this.#r.hidden?"":l;let h=o==="loading",u=this.#o.matches(":focus"),f=o==="unreachable";if(h||(this.#o.hidden=!(f||o==="more"||i.length>a.length)),this.#o.setAttribute("aria-disabled",String(h)),this.#d.textContent=h?n.loading:f?n.retry:n.more,this.#s.toggleAttribute("hidden",h||f),this.#a.hidden=!r||!this.#o.hidden&&a.length>0,h||this.#p===void 0)return;let p=this.#t.children[this.#p];this.#p=void 0,this.#c.textContent=n.showing(a.length),u&&this.#o.hidden&&(p?.querySelector("a")??this.#a).focus()}#g(){let e=this.#f;if(!e||e.state==="loading")return;this.#p=this.#t.childElementCount;let{verified:n,state:i}=e;if(i==="unreachable")return this.#e.onMore();this.#l=Math.min(this.#l,n.length)+10,n.length>this.#l||i==="end"?this.update(e):this.#e.onMore()}#y(e){let n=e.map(i=>this.#i.get(i.id)??this.#u(i));for(let[i,{element:r}]of n.entries()){let o=this.#t.children[i];o!==r&&this.#t.insertBefore(r,o??null)}for(;this.#t.childElementCount>n.length;)this.#t.lastElementChild.remove()}#u(e){let n=new dt(e,this.#e.card);return n.setVerified(!0),this.#i.set(e.id,n),n}};var pt=class{limit=10;element;#e;#i=new Map;constructor(e,n){this.#e=e,this.element=d("button",{type:"button",class:"supporters",hidden:!0,onclick:n})}update({verified:e}){this.element.replaceChildren(...e.slice(0,this.limit).map(n=>this.#t(n)),d("span",{class:"said"},this.#e.text.openList)),this.element.hidden=e.length===0}#t({id:e,sender:n,msats:i}){let r=this.#i.get(e);if(r)return r;let{profiles:o,relays:s,amountColors:a,text:c,signal:l}=this.#e,h=le(24),u=a&&At.find(([m])=>i/1e3>=m)?.[1],f=d("span",{class:`chip ${u||""}`},h,bt(i),d("span",{class:"said"},` ${X(bt(i))}`)),p=m=>{h.alt=m,f.title=m};if(p(n?c.nameless:c.anonymousSender),n){let m=o.watch(n,g=>{p(g.name??c.nameless),ee(h,g.picture)});l.addEventListener("abort",m),o.load(n,s,{fast:!0,preferRelays:s.length>0})}return this.#i.set(e,f),f}};function is(){customElements.get(fe)||customElements.define(fe,class extends HTMLElement{static observedAttributes=Ji;#e;#i=!1;#t;constructor(){super();let t=this;for(let e of["signer","login"]){if(!Object.hasOwn(this,e))continue;let n=t[e];delete t[e],Object.assign(this,{[e]:n})}}get signer(){return this.#t}set signer(t){this.#t=t}get login(){return On(this)}set login(t){String(t)==="false"?this.setAttribute("login","false"):this.removeAttribute("login")}connectedCallback(){this.#n()}open(t){return this.#i&&this.#r(),this.#e?.open(t)}disconnectedCallback(){this.#n()}attributeChangedCallback(){this.#n()}#n(){this.#i||(this.#i=!0,queueMicrotask(()=>{this.#i&&this.#r()}))}#r(){if(this.#i=!1,this.#e?.close(),this.#e=void 0,!!this.isConnected)try{let t=this.shadowRoot??this.attachShadow({mode:"open"});this.#e=new Fi(this,t,Ot(this))}catch(t){console.error("[anyzap]",t)}}})}var Fi=class{#e;#i;#t;#n;#r=new AbortController;#d;#s;#o;#a;#c;#l;#f;#p;#g;#y=[];#u=!1;#b=!1;#m;#h=[];#w;#v=()=>{};#L=new Promise(e=>this.#v=e);#E="loading";#S="";#x=!1;#C;#k=!1;constructor(e,n,i){this.#e=e,this.#i=i,this.#t=it(i.lang);let r=this.#n=G(this.#t);this.#o=D(i.relays??[]),this.#s=this.#o.length>0?this.#o:se;let o=e.getAttribute("show"),s=o==="row",a=this.#N(s?r.zapShort:r.zap,o==="button"?i.view:"send"),c=()=>this.#T("list"),l=d("div",{lang:this.#t});o==="button"?l.append(a):s?(this.#d=new pt(this.#_(),c),l.append(d("div",{class:"row"},this.#d.element,a))):(this.#d=new ft({card:this.#_(),onMore:()=>{this.#B()},onOpen:c}),l.append(d("div",{class:"list-head"},d("strong",{},r.received),a),this.#d.element));let h=()=>l.className=`look ${this.#P}${i.theme?" is-named":""}`;h(),l.append(pn(h)),je(l,i.color),n.replaceChildren(d("style",{},ct+fn+Rn),l),this.#d&&this.#M()}close(){this.#r.abort()}open(e=this.#i.view){let{signer:n,login:i}=this.#e,r={...this.#i,view:e,signer:n??void 0,login:i};return new ut(r,{place:this.#e,onReceipt:o=>this.#D(o)})}#T(e){try{this.open(e)}catch(n){console.error("[anyzap]",n)}}get#P(){return this.#i.theme??lt(this.#e)}#N(e,n){let i=d("slot"),r=d("span",{},e),o=Oe(),s=()=>{let a=this.#e.textContent?.trim();r.hidden=!!a,o.toggleAttribute("hidden",!!a?.includes("\u26A1"))};return i.addEventListener("slotchange",s),s(),d("button",{type:"button",class:"zap-button",onclick:()=>this.#T(n)},o,r,i)}#_(){let{client:e,profiles:n,cache:i}=Z(),{signal:r}=this.#r;return Ee(this.#i.target).type==="profile"&&(this.#a=new Be(e,this.#s,r,i)),{profiles:n,relays:this.#o,references:this.#a,checkNames:!1,amountColors:this.#i.amountColors??!0,text:this.#n,language:this.#t,signal:r}}#M(){let e=new IntersectionObserver(n=>{n.some(i=>i.isIntersecting)&&(e.disconnect(),this.#O())},{rootMargin:"200px"});e.observe(this.#e),this.#r.signal.addEventListener("abort",()=>e.disconnect())}#O(){let{profiles:e,cache:n}=Z(),{target:i,to:r}=this.#i,o=this.#f=r?ce(r):void 0,s=Rl(i,o);this.#p=at(i,o),this.#l=s?Ft(s.receiptFilter,this.#o,o):void 0;let a=this.#l?n.getFeed(this.#l,864e5):void 0;if(a){this.#h.push(...a.receipts),this.#h.sort((m,g)=>g.createdAt-m.createdAt);let c=o??a.recipient??(s&&s.type!=="event"?s.pubkey:void 0),l=c?e.get(c):void 0,h=l?Ct(l):void 0,u=h?oo(h,n):void 0,f=c&&u?{pubkey:c,signer:u.nostrPubkey}:void 0,p=Date.now()-a.cachedAt<3e5;if(p&&(this.#g=a),p&&!a.isPartial){if(f){this.#w=f,this.#v(),this.#E=a.isDone?"end":"more",this.#x=!0,this.#A();return}this.#m=a.isDone?"end":"more",this.#H();return}f&&(this.#w=f,this.#v(),this.#x=!0,this.#b=!0,this.#A())}this.#R(this.#g),this.#H(),this.#B(!0)}#R(e){if(this.#c)return this.#c;let{client:n}=Z(),i=this.#c=new rt(n,this.#p,this.#s,r=>this.#D(r),e);return this.#r.signal.addEventListener("abort",()=>i.close()),i.addRelays(this.#y),i}#H(){if(this.#u)return;this.#u=!0;let{client:e,profiles:n,cache:i}=Z(),{signal:r}=this.#r,o=this.#o.length>0;new _e({client:e,profiles:n,cache:i,target:this.#p,pubkey:this.#f,relays:this.#o,force:!1,fast:o,preferRelays:o,signal:r,listener:{onProvider:(s,a)=>{s&&this.#I({pubkey:a,signer:s.nostrPubkey})},onRelayList:s=>{this.#o.length>0||(this.#a?.addRelays(qe(s)),this.#y=dn(s),this.#c?.addRelays(this.#y)&&(this.#E==="loading"?this.#k=!0:this.#B(!0)))},onError:()=>this.#I(null)}})}#I(e){this.#w=e,this.#v(),this.#m!==void 0&&(this.#E=this.#m,this.#m=void 0,this.#x=!0),e&&this.#z(),this.#A()}#z(){if(!this.#l||!this.#c||this.#E!=="more"&&this.#E!=="end")return;let e=this.#c.snapshot();if(!e)return;let n=this.#w?.pubkey??this.#f;Z().cache.setFeed(this.#l,{...e,receipts:this.#h,recipient:n},e.cachedAt)}async#B(e=!1){let n=this.#c??this.#R(this.#g);this.#g=void 0,this.#m=void 0,this.#H();let{signal:i}=this.#r;this.#E="loading",this.#A();let r="more";for(let s=0;s<3&&!(!e&&!this.#k&&this.#U.length>this.#d.limit);s++){if(e=this.#k=!1,r=await n.loadMore().catch(a=>(this.#S=Te(a,this.#n),"failed")),this.#h.length>0&&await this.#L,i.aborted)return;if(!this.#k&&(r!=="more"||!this.#w))break}let o=r==="end"&&this.#k?"more":r;this.#E=o==="unreachable"&&this.#b&&this.#h.length>0&&this.#w?"more":o,this.#x=!0,this.#z(),this.#A()}#D(e){let n=({id:i,signer:r,invoice:o})=>i===e.id||r===e.signer&&o===e.invoice;this.#r.signal.aborted||this.#h.some(n)||(this.#h.push(e),this.#h.sort((i,r)=>r.createdAt-i.createdAt),this.#l&&Z().cache.addReceipt(this.#l,e),this.#A())}get#U(){let e=this.#w;return e?this.#h.filter(n=>sn(n,e)):[]}#A(){let e=this.#U;if(!this.#x){if(e.length===0||this.#C)return;this.#C=setTimeout(()=>{this.#x=!0,this.#A()},1500),this.#r.signal.addEventListener("abort",()=>clearTimeout(this.#C));return}this.#d?.update({verified:e,hasUnverified:this.#w!==void 0&&e.length<this.#h.length,state:this.#E,failure:this.#S})}};function Rl(t,e){if(!(/^wss?:/i.test(t.trim())&&!e))try{return ve(t,e)}catch{return}}var rs=Symbol.for("anyzap");function Ll(t){let e=t.composedPath().find(n=>n instanceof Element&&Qi(n));if(e)try{new ut(Ot(e),{place:e.parentElement??document.body}),t.preventDefault()}catch(n){console.error("[anyzap]",n)}}function Cl(){if(typeof document>"u")return;let t=document;t[rs]||(t[rs]=!0,document.addEventListener("click",Ll,{capture:!0}),is())}Cl();var Pl={otherLanguage:"English",login:"\u30ED\u30B0\u30A4\u30F3",retryLogin:"\u3082\u3046\u4E00\u5EA6\u8A66\u3059",account:t=>t?`\u30A2\u30AB\u30A6\u30F3\u30C8: ${t}`:"\u30A2\u30AB\u30A6\u30F3\u30C8",headline:[["\u4F55\u306B\u3067\u3082"],["Zap\u3067\u304D\u308B","\u30DC\u30BF\u30F3\u3092\u4F5C\u308B\u3002"]],tagline:"ID\u304BURL\u3092\u5165\u308C\u308B\u3068\u3001\u57CB\u3081\u8FBC\u307F\u30B3\u30FC\u30C9\u3068\u30EA\u30F3\u30AF\u304C\u3067\u304D\u307E\u3059\u3002\u30ED\u30B0\u30A4\u30F3\u4E0D\u8981\u3002",source:"GitHub\u3067\u898B\u308B",readme:"\u8A73\u3057\u3044\u4F7F\u3044\u65B9",what:"\u4F55\u306BZap\u3067\u304D\u308B\u3088\u3046\u306B\u3057\u307E\u3059\u304B\uFF1F",whatHint:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3001\u6295\u7A3F\u3001\u8A18\u4E8B\u3001Web\u30DA\u30FC\u30B8\u3001\u30EA\u30EC\u30FC\u306E\u3069\u308C\u3067\u3082\u3001ID\u304BURL\u3092\u305D\u306E\u307E\u307E\u8CBC\u3063\u3066\u304F\u3060\u3055\u3044\u3002",whatLabel:"\u5BFE\u8C61\u306EID\u304BURL",mine:"\u62E1\u5F35\u6A5F\u80FD\u304B\u3089\u81EA\u5206\u306E\u516C\u958B\u9375\u3092\u5165\u308C\u308B",myAccount:"\u81EA\u5206\u306E\u516C\u958B\u9375\u3092\u5165\u308C\u308B",noKey:"\u62E1\u5F35\u6A5F\u80FD\u304B\u3089\u516C\u958B\u9375\u3092\u8AAD\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002",recognized:{profile:"Nostr\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002",event:"Nostr\u306E\u6295\u7A3F\u3067\u3059\u3002",address:"Nostr\u306E\u8A18\u4E8B\u306A\u3069\u3067\u3059\u3002",page:"Web\u30DA\u30FC\u30B8\u3067\u3059\u3002",relay:"Nostr\u306E\u30EA\u30EC\u30FC\u3067\u3059\u3002"},readAs:{profile:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3068\u3057\u3066\u6271\u3046",event:"\u6295\u7A3F\u3068\u3057\u3066\u6271\u3046",address:"\u8A18\u4E8B\u3068\u3057\u3066\u6271\u3046",page:"Web\u30DA\u30FC\u30B8\u3068\u3057\u3066\u6271\u3046",relay:"\u30EA\u30EC\u30FC\u3068\u3057\u3066\u6271\u3046"},looking:"\u540D\u524D\u3092\u8ABF\u3079\u3066\u3044\u307E\u3059...",nameNotFound:"\u3053\u306E\u540D\u524D\u306ENostr\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002npub\u3092\u8CBC\u3063\u3066\u307F\u3066\u304F\u3060\u3055\u3044\u3002",unknown:"\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002npub\u3001note\u3001nevent\u3001naddr\u3001Web\u30DA\u30FC\u30B8\u3084\u30EA\u30EC\u30FC\u306E\u30A2\u30C9\u30EC\u30B9\u3092\u8CBC\u308C\u307E\u3059\u3002",secret:"\u305D\u308C\u306F\u79D8\u5BC6\u9375\u3067\u3059\u3002\u5165\u529B\u6B04\u304B\u3089\u6D88\u3057\u307E\u3057\u305F\u3002\u3069\u3053\u306B\u3082\u9001\u3063\u3066\u3044\u307E\u305B\u3093\u304C\u3001\u79D8\u5BC6\u9375\u306F\u3069\u306E\u30B5\u30A4\u30C8\u306B\u3082\u8CBC\u3089\u306A\u3044\u3067\u304F\u3060\u3055\u3044\u3002\u4F7F\u3046\u306E\u306Fnpub\u3067\u59CB\u307E\u308B\u516C\u958B\u9375\u3067\u3059\u3002",pageScope:"\u3069\u306E\u30DA\u30FC\u30B8\u3078\u306EZap\u306B\u3057\u307E\u3059\u304B\uFF1F",accountScope:"\u4F55\u3078\u306EZap\u306B\u3057\u307E\u3059\u304B\uFF1F",thisPage:"\u4E0A\u306B\u5165\u308C\u305FURL",thisAccount:"\u4E0A\u306B\u5165\u308C\u305F\u30A2\u30AB\u30A6\u30F3\u30C8",eachPage:"\u30B3\u30FC\u30C9\u3092\u8CBC\u3063\u305F\u305D\u308C\u305E\u308C\u306E\u30DA\u30FC\u30B8\uFF08\u30D6\u30ED\u30B0\u5411\u3051\uFF09",eachPageHint:"\u30D6\u30ED\u30B0\u306E\u30C6\u30F3\u30D7\u30EC\u30FC\u30C8\u306B1\u56DE\u8CBC\u308C\u3070\u3001\u8A18\u4E8B\u3054\u3068\u306B\u96C6\u307E\u308A\u307E\u3059\u3002",who:"\u3060\u308C\u304C\u53D7\u3051\u53D6\u308A\u307E\u3059\u304B\uFF1F",whoStart:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3084\u6295\u7A3F\u3078\u306EZap\u306A\u3089\u3001\u7A7A\u306E\u307E\u307E\u3067\u6301\u3061\u4E3B\u306B\u5C4A\u304D\u307E\u3059\u3002Web\u30DA\u30FC\u30B8\u306E\u5834\u5408\u306F\u5FC5\u305A\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoOwner:"\u7A7A\u306E\u307E\u307E\u306A\u3089\u3001\u5BFE\u8C61\u306E\u6301\u3061\u4E3B\u306B\u5C4A\u304D\u307E\u3059\u3002\u5225\u306E\u4EBA\u304C\u53D7\u3051\u53D6\u308B\u3068\u304D\u3060\u3051\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoNeeded:"\u3053\u306E\u30DA\u30FC\u30B8\u3078\u306EZap\u3092\u53D7\u3051\u53D6\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoRelay:"\u7A7A\u306E\u307E\u307E\u306A\u3089\u3001\u30EA\u30EC\u30FC\u304C\u516C\u958B\u3057\u3066\u3044\u308B\u9023\u7D61\u5148\u304C\u5019\u88DC\u306B\u306A\u308A\u307E\u3059\u3002",relayNobody:"\u30EA\u30EC\u30FC\u304B\u3089\u306F\u7BA1\u7406\u8005\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u5206\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002Zap\u3092\u53D7\u3051\u53D6\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoLabel:"\u53D7\u3051\u53D6\u308B\u4EBA\u306E\u516C\u958B\u9375\uFF08npub\uFF09",needed:"\u5FC5\u9808",optional:"\u4EFB\u610F",notAccount:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002npub\u304B\u3001\u540D\u524D@\u30C9\u30E1\u30A4\u30F3\u306E\u5F62\u3067\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",checking:"Zap\u3092\u53D7\u3051\u53D6\u308C\u308B\u304B\u78BA\u8A8D\u3057\u3066\u3044\u307E\u3059...",ready:"Zap\u3092\u53D7\u3051\u53D6\u308C\u307E\u3059\u3002",notReady:"\u3053\u306E\u307E\u307E\u3067\u306FZap\u3092\u53D7\u3051\u53D6\u308C\u307E\u305B\u3093\u3002",fixAddress:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u306E\u6301\u3061\u4E3B\u304C\u3001\u81EA\u5206\u306ENostr\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u306BZap\u5BFE\u5FDC\u306ELightning\u30A2\u30C9\u30EC\u30B9\u3092\u8A2D\u5B9A\u3059\u308B\u3068\u3001\u53D7\u3051\u53D6\u308C\u308B\u3088\u3046\u306B\u306A\u308A\u307E\u3059\u3002",contact:"\u30EA\u30EC\u30FC\u304C\u9023\u7D61\u5148\u3068\u3057\u3066\u516C\u958B\u3057\u3066\u3044\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002\u53D7\u53D6\u4EBA\u306B\u3057\u306A\u3044\u5834\u5408\u3001\u9001\u308B\u4EBA\u306B\u6BCE\u56DE\u78BA\u8A8D\u3057\u3066\u3082\u3089\u3044\u307E\u3059\u3002",adopt:"\u3053\u306E\u4EBA\u3092\u53D7\u53D6\u4EBA\u306B\u3059\u308B",otherAdmin:"\u30EA\u30EC\u30FC\u304C\u516C\u958B\u3057\u3066\u3044\u308B\u7BA1\u7406\u8005\u3068\u306F\u5225\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002\u9001\u308B\u4EBA\u306B\u306F\u305D\u306E\u3053\u3068\u3092\u4F1D\u3048\u3001\u78BA\u8A8D\u3057\u3066\u3082\u3089\u3044\u307E\u3059\u3002",unknownAdmin:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u30EA\u30EC\u30FC\u306E\u7BA1\u7406\u8005\u304B\u3069\u3046\u304B\u3092\u78BA\u304B\u3081\u3089\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u9001\u308B\u4EBA\u306B\u306F\u305D\u306E\u3053\u3068\u3092\u4F1D\u3048\u3001\u78BA\u8A8D\u3057\u3066\u3082\u3089\u3044\u307E\u3059\u3002",look:"\u3069\u3046\u898B\u305B\u307E\u3059\u304B\uFF1F",shows:{list:"\u7E26\u306E\u4E00\u89A7",row:"1\u884C\u306B\u4E26\u3079\u308B",button:"\u30DC\u30BF\u30F3\u3060\u3051"},showHints:{list:"\u5C4A\u3044\u305FZap\u304C\u3001\u30DA\u30FC\u30B8\u306E\u4E2D\u306B\u7E26\u306B\u4E26\u3073\u307E\u3059\u3002",row:"\u4E26\u3093\u3060Zap\u3092\u62BC\u3059\u3068\u3001\u4E00\u89A7\u304C\u30C0\u30A4\u30A2\u30ED\u30B0\u3067\u958B\u304D\u307E\u3059\u3002",button:"\u62BC\u3059\u3068\u3001\u9001\u308B\u753B\u9762\u304C\u30C0\u30A4\u30A2\u30ED\u30B0\u3067\u958B\u304D\u307E\u3059\u3002\u5C4A\u3044\u305FZap\u306E\u4E00\u89A7\u3082\u898B\u3089\u308C\u307E\u3059\u3002"},label:"\u30DC\u30BF\u30F3\u306E\u6587\u5B57",labelHint:(t,e)=>`${e}\u6587\u5B57\u307E\u3067\u3002\u7A7A\u306E\u307E\u307E\u306A\u3089\u300C${t}\u300D\u306B\u306A\u308A\u307E\u3059\u3002`,color:"\u30DC\u30BF\u30F3\u306E\u8272",colorHint:"\u9078\u3070\u306A\u3051\u308C\u3070\u3001\u8CBC\u3063\u305F\u30DA\u30FC\u30B8\u306B\u5408\u308F\u305B\u3066\u9ED2\u304B\u767D\u306B\u306A\u308A\u307E\u3059\u3002",standard:"\u6A19\u6E96\u306B\u623B\u3059",preview:"\u30D7\u30EC\u30D3\u30E5\u30FC",lightPage:"\u660E\u308B\u3044\u30DA\u30FC\u30B8",darkPage:"\u6697\u3044\u30DA\u30FC\u30B8",sample:"\u898B\u672C\u3067\u3059\u30021\u30682\u304C\u6C7A\u307E\u308B\u3068\u3001\u3053\u3053\u306B\u672C\u7269\u304C\u51FA\u307E\u3059\u3002",resultWaiting:"1\u30682\u304C\u6C7A\u307E\u308B\u3068\u3001\u3053\u3053\u306B\u30B3\u30FC\u30C9\u3068\u30EA\u30F3\u30AF\u304C\u51FA\u307E\u3059\u3002",previewHint:"\u672C\u7269\u306E\u30A6\u30A3\u30B8\u30A7\u30C3\u30C8\u3067\u3059\u3002\u652F\u6255\u3046\u3068\u5B9F\u969B\u306B\u5C4A\u304D\u307E\u3059\u3002",previewScope:"\u30D7\u30EC\u30D3\u30E5\u30FC\u3068\u30EA\u30F3\u30AF\u306F\u30011\u3067\u5165\u308C\u305F\u3082\u306E\u5B9B\u3066\u306EZap\u3092\u8868\u793A\u3057\u307E\u3059\u3002",use:"\u4F7F\u3046",code:"\u30B5\u30A4\u30C8\u306B\u8CBC\u308B",codeHint:"HTML\u3092\u8CBC\u308C\u308B\u5834\u6240\u306B\u3001\u3053\u306E\u307E\u307E1\u56DE\u8CBC\u3063\u3066\u304F\u3060\u3055\u3044\u3002",copy:"\u30B3\u30D4\u30FC",copied:"\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F",copyFailed:"\u30B3\u30D4\u30FC\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F",link:"\u30EA\u30F3\u30AF\u304BQR\u3067\u914D\u308B",linkHint:"\u30B5\u30A4\u30C8\u304C\u306A\u304F\u3066\u3082\u4F7F\u3048\u307E\u3059\u3002\u958B\u3044\u305F\u30DA\u30FC\u30B8\u306E\u30DC\u30BF\u30F3\u304B\u3089\u9001\u308C\u307E\u3059\u3002\u30DC\u30BF\u30F3\u306E\u6587\u5B57\u3068\u8272\u3082\u3001\u3053\u3053\u3067\u9078\u3093\u3060\u3082\u306E\u306B\u306A\u308A\u307E\u3059\u3002",openLink:"\u958B\u304F",saveQr:"QR\u3092\u753B\u50CF\u3067\u4FDD\u5B58",linkLabel:"\u30EA\u30F3\u30AF",by:"\u4F5C\u3063\u305F\u4EBA:",ownZaps:"anyzap\u306B\u5C4A\u3044\u305FZap",ownZapsHint:"\u3053\u306E\u30A6\u30A3\u30B8\u30A7\u30C3\u30C8\u305D\u306E\u3082\u306E\u3078\u306E\u5FDC\u63F4\u3067\u3059\u3002",zapUs:"anyzap\u306BZap\u3092\u9001\u308B",zapFor:"Zap\u306E\u5B9B\u5148",recipient:"\u53D7\u3051\u53D6\u308B\u4EBA",badLink:"\u3053\u306E\u30EA\u30F3\u30AF\u306F\u6B63\u3057\u304F\u306A\u3044\u304B\u3001\u9014\u4E2D\u3067\u5207\u308C\u3066\u3044\u307E\u3059\u3002\u9001\u3063\u3066\u304F\u308C\u305F\u4EBA\u306B\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",makeYours:"\u81EA\u5206\u306E\u30EA\u30F3\u30AF\u3092\u4F5C\u308B"},Nl={otherLanguage:"\u65E5\u672C\u8A9E",login:"Log in",retryLogin:"Try again",account:t=>t?`Account: ${t}`:"Account",headline:[["Make anything"],["zappable."]],tagline:"Enter an ID or URL to get embed code and a link. No login.",source:"View on GitHub",readme:"Documentation",what:"What should people zap?",whatHint:"An account, a post, an article, a web page or a relay. Paste its ID or address as it is.",whatLabel:"ID or address of the target",mine:"Fill in my npub from the extension",myAccount:"Fill in my npub",noKey:"Couldn't read your public key from the extension.",recognized:{profile:"This is a Nostr account.",event:"This is a Nostr post.",address:"This is an article or the like on Nostr.",page:"This is a web page.",relay:"This is a Nostr relay."},readAs:{profile:"Use the account instead",event:"Use the post instead",address:"Use the article instead",page:"Use the web page instead",relay:"Use it as a relay instead"},looking:"Looking up the name...",nameNotFound:"Couldn't find a Nostr account with this name. Try pasting the npub.",unknown:"Couldn't read this. You can paste an npub, note, nevent or naddr, or the address of a web page or relay.",secret:"That is a secret key. It was removed from the field and sent nowhere, but never paste it into any site. What you need is the public key, which starts with npub.",pageScope:"Which page are the Zaps for?",accountScope:"What are the Zaps for?",thisPage:"The address entered above",thisAccount:"The account entered above",eachPage:"Each page that has the code (for blogs)",eachPageHint:"Paste it once into a blog's template, and every article collects its own Zaps.",who:"Who receives the Zaps?",whoStart:"Leave this empty for an account or a post, and its owner receives the Zaps. A web page always needs it.",whoOwner:"Leave this empty, and the owner receives the Zaps. Fill it in only if somebody else should.",whoNeeded:"Enter the account that receives the Zaps for this page.",whoRelay:"If this stays empty, the contact that the relay names is suggested.",relayNobody:"The relay doesn't say who runs it. Enter the account that receives the Zaps.",whoLabel:"Public key of the recipient (npub)",needed:"Required",optional:"Optional",notAccount:"This isn't an account. Enter an npub, or a name like name@domain.",checking:"Checking whether Zaps can be received...",ready:"Ready to receive Zaps.",notReady:"Zaps can't be received yet.",fixAddress:"The owner of this account can change that by adding a Lightning address that supports Zaps to their Nostr profile.",contact:"The relay names this account as its contact. Unless you make it the recipient, everyone who sends a Zap has to confirm it.",adopt:"Make this the recipient",otherAdmin:"This isn't the administrator that the relay names. Everyone who sends a Zap is told so, and has to confirm it.",unknownAdmin:"It couldn't be checked whether this account runs the relay. Everyone who sends a Zap is told so, and has to confirm it.",look:"How should it look?",shows:{list:"A list",row:"One row",button:"Button only"},showHints:{list:"Received Zaps are listed in the page itself.",row:"Pressing the Zaps opens the whole list in a dialog.",button:"Pressing it opens the form to send a Zap in a dialog. The received Zaps are in there too."},label:"Text of the button",labelHint:(t,e)=>`Up to ${e} characters. If this stays empty, it says \u201C${t}\u201D.`,color:"Color of the button",colorHint:"Unless you choose one, it is black or white, whichever fits the page.",standard:"Reset",preview:"Preview",lightPage:"Light page",darkPage:"Dark page",sample:"This is an example. The real one appears here after steps 1 and 2.",resultWaiting:"The code and the link appear here after steps 1 and 2.",previewHint:"This is the real widget. A payment really arrives.",previewScope:"The preview and the link show Zaps for what you entered in step 1.",use:"Use it",code:"Put it on a site",codeHint:"Paste this once, anywhere that takes HTML.",copy:"Copy",copied:"Copied!",copyFailed:"Couldn't copy",link:"Share a link or QR code",linkHint:"Works without a site. It opens a page with a button to send a Zap, in the text and color that you chose.",openLink:"Open",saveQr:"Save the QR code",linkLabel:"Link",by:"Created by",ownZaps:"Zaps for anyzap",ownZapsHint:"They support the widget itself.",zapUs:"Zap anyzap",zapFor:"Zap for",recipient:"Who receives it",badLink:"This link isn't valid, or a part of it is missing. Ask whoever sent it to you.",makeYours:"Make your own link"},He=t=>({en:Nl,ja:Pl})[t];var Ln=class{#e=hn();#i=le(32);element=d("button",{type:"button",class:"login",onclick:()=>{this.#s()}});#t;#n="";#r=!1;#d;constructor(e){this.#t=e,Ye(()=>this.#o()),this.#o()}set language(e){this.#t=e,this.#a()}async#s(){if(this.element.getAttribute("aria-busy")!=="true"){this.element.setAttribute("aria-busy","true"),this.#e.look={language:this.#t,theme:"light"};try{await this.#e.open(),this.#r=!1}catch{this.#r=!0}this.element.removeAttribute("aria-busy"),this.#a()}}#o(){this.#d?.(),this.#d=void 0,this.#n="",ee(this.#i,void 0);let e=oe()?.pubkey;if(e){let{profiles:n}=Z();this.#d=n.watch(e,({name:i,picture:r})=>{this.#n=i??"",ee(this.#i,r),this.#a()}),n.load(e,[],{fast:!0})}this.#a()}#a(){let{login:e,account:n,retryLogin:i}=He(this.#t),r=oe()!==void 0;this.element.classList.toggle("has-picture",r),r?this.element.setAttribute("aria-label",n(this.#n)):this.element.removeAttribute("aria-label"),this.element.title=r?n(this.#n):"",this.element.replaceChildren(r?this.#i:this.#r?i:e)}};var Ml=/(?:npub|nprofile|note|nevent|naddr)1[02-9ac-hj-np-z]{20,}/i,os=String.raw`(?:[\p{L}\p{N}-]+\.)+[\p{L}\p{N}-]{2,}(?::\d+)?`,Il=new RegExp(`^${os}(?:[/?#]\\S*)?$`,"u"),_l=new RegExp(`^([\\w.+-]+)@(${os})$`,"u");function ss(t){let e=t.trim();if(/(?:nsec|ncryptsec)1/i.test(e))return"secret";let n=/^https?:/i.test(e)?e:Il.test(e)?`https://${e}`:void 0;if(n){let o=Cn(n);if(!o)return"unknown";let s=e.match(Ml)?.[0],a=s&&Cn(s);if(a)return{...a,other:o};let c=new URL(n),l=c.pathname==="/"&&!c.search?Cn(`wss://${c.host}`):void 0;return{...o,other:l}}let[,i,r]=e.match(_l)??[];return i&&r?{name:i,domain:r}:Cn(e)??"unknown"}function Cn(t){try{let{type:e}=Ee(t);return{id:t.replace(/^nostr:/i,""),type:e}}catch{return}}async function as(t,e,n){let i=new URL(`https://${e}/.well-known/nostr.json`);i.searchParams.set("name",t.toLowerCase());try{let r=await fetch(i,{signal:n,credentials:"omit"}),{names:o}=await r.json(),s=o?.[t.toLowerCase()]??o?.[t];return typeof s=="string"&&/^[0-9a-f]{64}$/i.test(s)?s.toLowerCase():void 0}catch{return}}var Bl=300,Ol=[0,300,1e3,3e3],_t=class{#e;#i;#t;#n=d("span",{class:"need",hidden:!0});#r=d("span");#d=d("button",{type:"button",class:"link-button",hidden:!0});element;#s;#o;constructor(e){this.#e=e;let{label:n,placeholder:i}=e;this.#i=d("input",{type:"text",placeholder:i,autocomplete:"off",autocapitalize:"off",spellcheck:!1}),this.#t=d("button",{type:"button",hidden:!0,onclick:()=>this.#c()}),this.element=d("div",{class:"field"},d("label",{},d("span",{class:"field-label"},n,this.#n),this.#i),this.#t,d("p",{class:"status",role:"status"},this.#r," ",this.#d)),this.#i.addEventListener("input",()=>{clearTimeout(this.#s),this.#s=setTimeout(()=>this.#f(),Bl)}),this.#a(),Ye(()=>this.#a());for(let r of Ol)setTimeout(()=>this.#a(),r)}#a(){let{mine:e,myAccount:n}=this.#e.text,i=oe();this.#t.textContent=i?n:e,this.#t.hidden=!i&&!window.nostr?.getPublicKey}setNeed(e){let{needed:n,optional:i}=this.#e.text;this.#n.hidden=e===void 0,this.#n.textContent=e?n:i,this.#n.classList.toggle("is-needed",e===!0),this.#i.setAttribute("aria-required",String(e===!0))}get value(){return this.#i.value}set(e){this.#i.value=e,this.#f()}async#c(){try{this.set(q(oe()?.pubkey??await window.nostr.getPublicKey()))}catch{this.#l(this.#e.text.noKey,"bad")}}#l(e,n=""){this.#r.textContent=e,this.#r.className=n,this.#d.hidden=!0}#f(){clearTimeout(this.#s),this.#o?.abort();let{text:e,accountsOnly:n,onRead:i}=this.#e;if(!this.#i.value.trim()){this.#l(""),i(void 0);return}let r=ss(this.#i.value);r==="secret"?(this.#i.value="",this.#l(e.secret,"bad"),i(void 0)):r==="unknown"?(this.#l(n?e.notAccount:e.unknown,"bad"),i(void 0)):"name"in r?this.#p(r.name,r.domain):this.#g(r,r.other)}async#p(e,n){let{text:i,onRead:r}=this.#e,{signal:o}=this.#o=new AbortController;this.#l(i.looking),r(void 0);let s=await as(e,n,o);o.aborted||(s?this.#g({id:q(s),type:"profile"}):this.#l(i.nameNotFound,"bad"))}#g(e,n){let{text:i,accountsOnly:r,onRead:o}=this.#e;if(r){if(e.type!=="profile"){this.#l(i.notAccount,"bad"),o(void 0);return}this.#l(""),o({...e,id:q(ce(e.id))});return}this.#l(i.recognized[e.type],"good"),n&&(this.#d.textContent=i.readAs[n.type],this.#d.onclick=()=>this.#g(n,e),this.#d.hidden=!1),o(e)}};var mt=class{#e;#i;#t=le(44);#n=d("a",{class:"person-name",target:"_blank",rel:"noopener noreferrer"});#r=d("div",{class:"person-id"});#d=d("div",{class:"person-id"});#s=d("div",{class:"person",hidden:!0},this.#t,d("div",{},this.#n,this.#d,this.#r));#o=d("p",{class:"status",role:"status"});element=d("div",{},this.#s,this.#o);#a;constructor(e,n){this.#e=e,this.#i=n}say(e){this.#a?.abort(),this.#s.hidden=!0,this.#c("",e)}check(e,n,i,r={}){this.#a?.abort();let o=this.#a=new AbortController,{signal:s}=o,{client:a,profiles:c,cache:l}=Z(),h=n?ce(n):void 0,u,f=(m,g)=>{let x=q(m);this.#n.textContent=g?.name??this.#i.nameless,this.#n.title=g?.name??"",this.#n.href=`https://njump.me/${x}`,this.#r.textContent=Ae(x),ee(this.#t,g?.picture),this.#s.hidden=!1},p;this.#s.hidden=!0,this.#d.textContent="",this.#c("",this.#e.checking),new _e({client:a,profiles:c,cache:l,target:at(e,h),pubkey:h,relays:i,force:!0,signal:s,listener:{onPubkey:m=>p=m,onProfile:(m,g)=>{f(g,m),u!==g&&(u=g,r.onFound?.(g))},onProvider:m=>{this.#d.textContent=m?.label??"",m?this.#c("good",this.#e.ready):this.#c("",this.#e.checking)},onDoubt:m=>r.onDoubt?.(m),onError:m=>{p&&!u&&f(p);let{notReady:g,fixAddress:x}=this.#e,b=m instanceof T&&["noAddress","zapsUnsupported"].includes(m.code);this.#c("bad",[g,Te(m,this.#i),b?x:""].join(" ")),m instanceof T&&["noRelayContact","relayUnreachable"].includes(m.code)&&r.onNobody?.()}}})}#c(e,n){this.#o.className=`status ${e}`,this.#o.textContent=n}};var cs="http://www.w3.org/2000/svg",Hl={ja:[[1e4,"\u3081\u3061\u3083\u304F\u3061\u3083\u52A9\u304B\u308A\u307E\u3057\u305F\uFF01"],[1e3,"\u3044\u3064\u3082\u898B\u3066\u307E\u3059\u3001\u5FDC\u63F4\u3057\u3066\u307E\u3059\uFF01"],[21,"\u30CA\u30A4\u30B9\u26A1"]],en:[[1e4,"This helped so much!"],[1e3,"Love your work, keep it up!"],[21,"Nice \u26A1"]]};function ls(t,e,n,i){let r=G(e),o={profiles:Z().profiles,relays:[],checkNames:!1,amountColors:!0,text:r,language:e,signal:new AbortController().signal},s=Hl[e].map(([f,p],m)=>({id:String(m),createdAt:Math.floor(Date.now()/1e3)-60*(3+m*50),signer:"",comment:p,msats:f*1e3,invoice:"",recipient:""})),a=t==="row"?r.zapShort:r.zap,c=d("span",{class:"zap-button"},Oe(),n||a),l=d("div",{});if(t==="button")l.append(c);else{let f=t==="row"?new pt(o,()=>{}):new ft({card:o,onMore(){},onOpen(){}});f.update({verified:s,hasUnverified:!1,state:"end",failure:""});let p=t==="list"?d("div",{class:"list-head"},d("strong",{},r.received),c):void 0;l.append(...p?[p,f.element]:[d("div",{class:"row"},f.element,c)])}let h=d("div",{class:"sample"});h.inert=!0;let u=()=>l.className=`look ${h.isConnected?lt(h):"dark"}`;return u(),requestAnimationFrame(u),l.append(pn(u)),je(l,i),h.attachShadow({mode:"open"}).append(d("style",{},ct+Rn),l),h}function ds(t){let e=document.createElementNS(cs,"svg");e.setAttribute("viewBox","0 0 72 48"),e.setAttribute("aria-hidden","true");let n={list:[[8,6,56,10,"#d00000"],[8,19,56,10,"#ffb300"],[8,32,56,10,"#1565c0"]],row:[[3,18,16,12,"#d00000"],[22,18,16,12,"#ffb300"],[43,18,26,12,"#0f0f0f"]],button:[[20,17,32,14,"#0f0f0f"]]};for(let[i,r,o,s,a]of n[t]){let c=document.createElementNS(cs,"rect");for(let[l,h]of Object.entries({x:i,y:r,width:o,height:s,fill:a,rx:2}))c.setAttribute(l,String(h));e.append(c)}return e}var Dl=8,Pn=30,Zl="https://cdn.jsdelivr.net/npm/anyzap@1";function Bt(t){let{id:e,npub:n,relays:i,color:r,perPage:o,show:s}=t;return{target:o?"page":e,...n&&{to:n},...i.length>0&&{relays:i.join(",")},...s!=="list"&&{show:s},...r&&{color:r}}}function us(t){return[`<any-zap
${Object.entries(Bt(t)).map(([n,i])=>`  ${n}="${hs(i)}"`).join(`
`)}>${hs(t.label??"")}</any-zap>`,`<script src="${Zl}" async><\/script>`].join(`
`)}var hs=t=>t.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function Nn(t){let e=t.replace(/(?![\u200c\u200d\ufe0e\ufe0f])[\p{DI}\p{Cs}]/gu,"").replace(/[\s\p{Cc}]+/gu," ").replace(new RegExp("(\\p{M}{3})\\p{M}+","gu"),"$1").trim().slice(0,Pn).replace(new RegExp("\\p{Cs}$","u"),"").trim();return/[\p{L}\p{N}\p{P}\p{S}]/u.test(e)?e:void 0}function fs(t,{id:e,npub:n,relays:i,color:r,label:o}){let s=new URLSearchParams({target:e});n&&s.set("to",n),i.length>0&&s.set("relays",i.join(",")),r&&s.set("color",r.slice(1)),o&&s.set("label",o);let a=new URL(t);return a.hash=s.toString().replaceAll("%3A",":").replaceAll("%2F","/").replaceAll("%2C",","),a.href}function ps(t){let e=new URLSearchParams(t.replace(/^#/,"")),n=e.get("target")??"",i=e.get("to")??void 0;try{let{type:o}=Ee(n);if(i===void 0&&o==="page")return;i!==void 0&&ce(i)}catch{return}let r=e.get("color")??"";return{id:n,npub:i,relays:D((e.get("relays")??"").split(","),{publicOnly:!0}).slice(0,Dl),color:/^[0-9a-f]{6}$/i.test(r)?`#${r}`:void 0,label:Nn(e.get("label")??"")}}var ms="#0f0f0f",gs=["list","row","button"],zl=300,Ul=2e3,De=1024,Mn=class{#e;#i;#t;#n;#r;#d=d("fieldset",{hidden:!0});#s=d("div",{class:"note",hidden:!0});#o=d("p",{class:"hint"});#a=d("input",{type:"color",value:ms});#c=d("button",{type:"button",class:"link-button",hidden:!0});#l=d("span",{class:"hint"});#f=d("input",{type:"text",maxLength:Pn});#p;#g;#y;#u=d("div",{class:"stage-page"});#b;#m;#h=d("code");#w;#v=d("a",{class:"button",target:"_blank",rel:"noopener"});#L=d("p",{class:"hint",role:"status"});#E=d("div",{class:"qr"});element;#S;#x;#C=!1;#k=!1;#T=!1;#P="list";#N;#_="";#M;constructor(e,n){let i=this.#e=He(e);this.#i=n,this.#y=e,this.#t=new mt(i,G(e)),this.#w=d("input",{type:"text",readOnly:!0,label:i.linkLabel}),this.#n=new _t({text:i,label:i.whatLabel,placeholder:"npub1... / https://... / wss://...",onRead:r=>{this.#S=r,this.#T=!1,this.#k=!1,this.#z(),this.#A()}}),this.#r=new _t({text:i,label:i.whoLabel,placeholder:"npub1... / name@domain",accountsOnly:!0,onRead:r=>{this.#x=r?.id,this.#C=!r&&this.#r.value.trim()!=="",this.#A()}}),this.#m=d("p",{class:"hint",hidden:!0},i.previewScope),this.#b=d("p",{class:"hint"}),this.#p=d("p",{class:"hint waiting"},i.resultWaiting),this.#g=this.#H(),this.element=d("div",{class:"setup"},d("div",{class:"steps"},Vi("1",i.what,d("p",{class:"hint"},i.whatHint),this.#n.element,this.#d),Vi("2",i.who,this.#o,this.#r.element,this.#t.element,this.#s),this.#O()),this.#R(),d("div",{class:"results"},d("h2",{class:"said"},i.use),this.#p,this.#g)),this.#A()}restore(e){this.#f.value=e.#f.value,this.#a.value=e.#a.value,this.#N=e.#N,this.#n.set(e.#n.value),this.#r.set(e.#r.value);for(let n of["kind","scope","page"]){let i=o=>[...o.element.querySelectorAll(`input[name="${n}"]`)],r=i(this)[i(e).findIndex(({checked:o})=>o)];r&&(r.checked=!0,r.dispatchEvent(new Event("change")))}e.#t.say("")}#O(){let{look:e,shows:n,label:i,color:r,colorHint:o,standard:s}=this.#e,a=Wi("kind",gs.map(l=>[n[l],l]),"list",l=>{this.#P=l,this.#A()});a.forEach((l,h)=>l.append(ds(gs[h]))),this.#f.addEventListener("input",()=>this.#A()),this.#a.addEventListener("input",()=>{this.#N=this.#a.value,this.#A()});let c=()=>{this.#a.value=ms,this.#N=void 0,this.#A()};return this.#c.textContent=s,this.#c.addEventListener("click",()=>{this.#a.focus(),c()}),Vi("3",e,d("fieldset",{class:"kinds"},d("legend",{class:"said"},e),...a),this.#L,d("label",{class:"field"},d("span",{class:"field-label"},i),this.#f,this.#l),d("div",{class:"field"},d("label",{},d("span",{class:"field-label"},r),this.#a),this.#c,d("p",{class:"hint"},o)))}#R(){let{preview:e,lightPage:n,darkPage:i}=this.#e,r=Wi("page",[[n,!1],[i,!0]],!0,o=>{this.#u.classList.toggle("is-light",!o)});return d("div",{class:"stage"},d("div",{class:"stage-inside"},d("div",{class:"stage-head"},d("h2",{},e),d("fieldset",{class:"pages"},d("legend",{class:"said"},e),...r)),this.#u,this.#b,this.#m))}#H(){let e=this.#e;return this.#w.addEventListener("focus",()=>this.#w.select()),this.#v.textContent=e.openLink,d("div",{hidden:!0},d("section",{},d("h3",{},e.code),d("p",{class:"hint"},e.codeHint),d("pre",{tabIndex:0},this.#h),this.#I("main-button",()=>this.#h.textContent??"")),d("section",{},d("h3",{},e.link),d("p",{class:"hint"},e.linkHint),d("div",{class:"field-row"},this.#w,this.#v),this.#I("main-button",()=>this.#w.value),this.#E,d("button",{type:"button",onclick:()=>this.#W()},e.saveQr)))}#I(e,n){let{copy:i,copied:r,copyFailed:o}=this.#e,s=d("button",{type:"button",class:e},i);return s.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(n()),s.textContent=r}catch{s.textContent=o}setTimeout(()=>s.textContent=i,Ul)}),s}#z(){let{pageScope:e,accountScope:n,thisPage:i,thisAccount:r,eachPage:o,eachPageHint:s}=this.#e,a=this.#S?.type;if(this.#d.hidden=a!=="profile"&&a!=="page",this.#d.hidden)return;let c=a==="page",l=[[c?i:r,!1],[o,!0]];this.#d.replaceChildren(d("legend",{},c?e:n),...Wi("scope",l,this.#T,h=>{this.#T=h,this.#A()}),d("p",{class:"hint"},s))}get#B(){return!this.#C&&(this.#x!==void 0||!this.#D)}get#D(){return this.#k||this.#S?.type==="page"}get#U(){let e=this.#S;if(!e||!this.#B)return;let n=this.#T&&e.type==="profile"?q(ce(e.id)):void 0;return{id:e.id,npub:this.#x??n,relays:[],color:this.#N,perPage:this.#T,show:this.#P,label:Nn(this.#f.value)}}#A(){this.#r.setNeed(this.#S&&this.#D),this.#o.textContent=this.#F(),this.#q();let{zap:e,zapShort:n}=G(this.#y);this.#L.textContent=this.#e.showHints[this.#P],this.#l.textContent=this.#e.labelHint(this.#P==="row"?n:e,Pn),this.#c.hidden=this.#N===void 0;let i=this.#U;if(this.#p.hidden=i!==void 0,this.#g.hidden=i===void 0,clearTimeout(this.#M),this.#b.textContent=i?this.#e.previewHint:this.#e.sample,!i){this.#m.hidden=!0,this.#u.replaceChildren(ls(this.#P,this.#y,Nn(this.#f.value),this.#N));return}this.#m.hidden=!i.perPage,this.#h.textContent=us(i);let r=fs(this.#i,this.#$(i));r!==this.#w.value&&(this.#w.value=r,this.#v.href=r,this.#E.replaceChildren(yn(r))),this.#M=setTimeout(()=>this.#Z(i),zl)}#F(){let{whoStart:e,whoNeeded:n,whoRelay:i,whoOwner:r,relayNobody:o}=this.#e;if(this.#k)return o;switch(this.#S?.type){case void 0:return e;case"page":return n;case"relay":return i;default:return r}}#$(e){return{...e,npub:this.#x}}#Z(e){let n=this.#u.querySelector(fe)??document.createElement(fe),i={...Bt({...this.#$(e),perPage:!1}),lang:this.#y};for(let o of n.getAttributeNames())o in i||n.removeAttribute(o);for(let[o,s]of Object.entries(i))n.getAttribute(o)!==s&&n.setAttribute(o,s);let r=e.label??"";n.textContent!==r&&(n.textContent=r),n.isConnected||this.#u.replaceChildren(n)}#q(){let e=this.#S,n=this.#B?e?.id??this.#x:void 0,i=n?`${n} ${this.#x??""}`:"";if(n||this.#t.say(""),i===this.#_||(this.#_=i,this.#s.hidden=!0,!n))return;let r=!1;this.#t.check(n,this.#x,[],{onDoubt:o=>{r=o==="contact";let{otherAdmin:s,unknownAdmin:a}=this.#e,c=o==="otherAdmin"?s:o==="unknownAdmin"?a:void 0;c&&(this.#s.replaceChildren(d("p",{},c)),this.#s.hidden=!1)},onNobody:()=>{this.#k=!0,this.#A()},onFound:o=>{r&&this.#V(q(o))}})}#V(e){let{contact:n,adopt:i}=this.#e,r=()=>this.#r.set(e);this.#s.replaceChildren(d("p",{},n),d("button",{type:"button",onclick:r},i)),this.#s.hidden=!1}#W(){let e=this.#E.querySelector("svg");if(!e)return;let n=new Image;n.onload=()=>{let r=d("canvas",{width:De,height:De}),o=r.getContext("2d");o.fillStyle="#fff",o.fillRect(0,0,De,De),o.imageSmoothingEnabled=!1,o.drawImage(n,0,0,De,De),d("a",{href:r.toDataURL("image/png"),download:"zap-qr.png"}).click()};let i=e.cloneNode(!0);i.setAttribute("width",String(De)),i.setAttribute("height",String(De)),n.src=`data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(i))}`}};function Vi(t,e,...n){return d("section",{},d("h2",{},d("span",{class:"number"},t),e),...n)}function Wi(t,e,n,i){return e.map(([r,o])=>{let s=d("input",{type:"radio",name:t,checked:o===n});return s.addEventListener("change",()=>i(o)),d("label",{class:"choice"},s,d("span",{},r))})}function ys(t,e,n){let i=He(t),r=ps(e),o=d("p",{class:"make-yours"},d("a",{href:n.href},i.makeYours));if(!r)return{element:d("section",{class:"share"},d("p",{role:"alert"},i.badLink),o),close(){}};let{id:s,npub:a,relays:c}=r,l=new AbortController,{type:h,label:u,link:f}=Ee(s),p=d("a",{class:"share-target",href:f,target:"_blank",rel:"noopener noreferrer"},u);(h==="event"||h==="address")&&$l(r,p,l.signal);let m=new mt(i,G(t)),g=d("p",{class:"note",hidden:!0});m.check(s,a,c,{onDoubt:k=>{k!=="otherAdmin"&&k!=="unknownAdmin"||(g.textContent=G(t).doubts[k],g.hidden=!1)}});let x=document.createElement(fe),b=Bt({...r,perPage:!1,show:"list"});for(let[k,E]of Object.entries(b))x.setAttribute(k,E);return x.setAttribute("lang",t),x.textContent=r.label??"",{element:d("section",{class:"share"},d("h2",{},i.zapFor),p,d("h2",{},i.recipient),m.element,g,x,o),close(){l.abort()}}}function $l({id:t,relays:e},n,i){let{eventId:r,address:o,relayHints:s}=ve(t),a=D(s,{publicOnly:!0}).slice(0,3),c=D([...e.length>0?e:se,...a]);new Be(Z().client,c,i).watch(r??o,h=>n.textContent=h.text)}var Ki=document.querySelector("main"),gt=Ki.dataset.page==="share",ji=new URL(gt?"../":"./",document.location.href.replace(/[?#].*/,"")),bs="https://github.com/Lokuyow/anyzap",xs=it(void 0),ws=new Ln(xs),In,_n;function vs(t){let e=He(t);document.documentElement.lang=t,ws.language=t;let n=t==="ja"?"en":"ja",i={target:"_blank",rel:"noopener"};In?.close(),In=void 0;let r;if(gt)In=ys(t,document.location.hash,ji),r=In.element;else{let c=_n;_n=new Mn(t,new URL("zap/",ji)),c&&_n.restore(c),r=_n.element}let o=d("nav",{},d(gt?"h1":"span",{class:"brand"},d("a",{href:ji.href},"anyzap")),d("div",{class:"bar-end"},d("button",{type:"button",class:"link-button",lang:n,onclick:()=>vs(n)},e.otherLanguage),ws.element)),s=gt?d("header",{class:"slim"},o):d("header",{},o,d("h1",{},...e.headline.flatMap(ql)),d("p",{},e.tagline));if(Ki.replaceChildren(s,r),gt)return;let a=document.createElement("any-zap");for(let[c,l]of Object.entries(Fl))a.setAttribute(c,l);a.setAttribute("lang",t),a.setAttribute("heading",e.ownZaps),a.textContent=e.zapUs,Ki.append(d("div",{class:"own-zaps"},d("section",{},d("h2",{},e.ownZaps),d("p",{class:"hint"},e.ownZapsHint),a)),d("footer",{},d("p",{},d("a",{href:bs,...i},e.source)," \u30FB ",d("a",{href:`${bs}#readme`,...i},e.readme)),d("p",{},`${e.by} `,d("a",{href:"https://lokuyow.github.io/",...i},"Lokuyow"))))}function ql(t){return[d("span",{},...t.flatMap((e,n)=>n>0?[d("wbr"),e]:[e]))," "]}var Fl={show:"row",target:"https://lokuyow.github.io/anyzap/",to:"npub1a3pvwe2p3v7mnjz6hle63r628wl9w567aw7u23fzqs062v5vqcqqu3sgh3"};vs(xs);gt&&window.addEventListener("hashchange",()=>document.location.reload());})();
