/*! anyzap | MIT License | (c) 2024 Lokuyow | https://github.com/Lokuyow/anyzap
Includes parts of nostr-components (MIT, (c) 2025 saiy2k), and the libraries named in THIRD_PARTY_LICENSES.txt */
"use strict";(()=>{function d(n,e={},...t){let i=document.createElement(n),{class:r,label:s,...o}=e;return r&&(i.className=r),s&&i.setAttribute("aria-label",s),Object.assign(i,o),i.append(...t.filter(a=>a!==void 0)),i}var nr=new Intl.NumberFormat(void 0,{numberingSystem:"latn"}),Po=nr.formatToParts(1e6).find(({type:n})=>n==="group")?.value??",",ae=n=>nr.format(n);function ir(n){let e=n.normalize("NFKC").replaceAll(Po,"").replace(/\s/g,"");return/^\d+$/.test(e)?Number(e):NaN}var te=n=>String(n)==="1"?"sat":"sats",wt=n=>ae(Math.floor(n/1e3)),No=[["year",365*24*3600],["month",720*3600],["day",24*3600],["hour",3600],["minute",60]];function rr(n,e){let t=Math.max(0,Date.now()/1e3-n),[i,r]=No.find(([,o])=>t>=o)??["second",1];return new Intl.RelativeTimeFormat(e,{style:"short",numeric:"auto"}).format(i==="second"?0:-Math.floor(t/r),i)}function je(n){if(n)try{let e=new URL(n);return e.protocol==="https:"||e.protocol==="http:"?e.href:void 0}catch{return}}function Hn(n){let[e=0,t=0,i=0]=n.map(r=>r<=.04045?r/12.92:((r+.055)/1.055)**2.4);return .2126*e+.7152*t+.0722*i}var Mo=.179;function Ke(n,e){let t=e?.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i)?.[1];if(!t)return;let i=t.length===3?[...t].map(s=>s+s).join(""):t,r=Hn([0,2,4].map(s=>parseInt(i.slice(s,s+2),16)/255));n.style.setProperty("--button",`#${i}`),n.style.setProperty("--on-button",r>Mo?"#000":"#fff"),n.style.setProperty("--bolt","currentColor")}var ge="any-zap",sr=["target","to","relays","show","view","heading","color","theme","amount-colors","anonymous","lang"];function or(n){return n.localName!==ge&&n.hasAttribute("data-anyzap-target")}function Bt(n){let e=n.localName===ge,t=a=>ar(n,e?a:`data-anyzap-${a}`),i=t("target");if(!i)throw new Error("The element names nothing to zap");let r=t("view"),s=t("theme"),o=n.getAttribute(e?"anonymous":"data-anyzap-anonymous");return{target:i==="page"?_o():i,to:t("to"),relays:t("relays")?.split(","),heading:t("heading"),view:Io(r)?r:"send",amountColors:t("amount-colors")!=="false",anonymous:o!==null&&o!=="false",lang:t("lang"),color:t("color"),theme:s==="light"||s==="dark"?s:void 0,login:Zn(n)}}var Zn=n=>ar(n,n.localName===ge?"login":"data-anyzap-login")!=="false",ar=(n,e)=>n.getAttribute(e)?.trim()||void 0,Io=n=>n==="list"||n==="send";function _o(){return[document.querySelector('link[rel="canonical"][href]')?.href,document.querySelector('meta[property="og:url"]')?.content].map(je).find(e=>e!==void 0)??document.location.href}function Dn(n){return n instanceof Uint8Array||ArrayBuffer.isView(n)&&n.constructor.name==="Uint8Array"}function Ge(n,e=""){if(!Number.isSafeInteger(n)||n<0){let t=e&&`"${e}" `;throw new Error(`${t}expected integer >= 0, got ${n}`)}}function $(n,e,t=""){let i=Dn(n),r=n?.length,s=e!==void 0;if(!i||s&&r!==e){let o=t&&`"${t}" `,a=s?` of length ${e}`:"",l=i?`length=${r}`:`type=${typeof n}`;throw new Error(o+"expected Uint8Array"+a+", got "+l)}return n}function zn(n,e=!0){if(n.destroyed)throw new Error("Hash instance has been destroyed");if(e&&n.finished)throw new Error("Hash#digest() has already been called")}function lr(n,e){$(n,void 0,"digestInto() output");let t=e.outputLen;if(n.length<t)throw new Error('"digestInto() output" expected to be of length >='+t)}function xt(...n){for(let e=0;e<n.length;e++)n[e].fill(0)}function Ht(n){return new DataView(n.buffer,n.byteOffset,n.byteLength)}function ye(n,e){return n<<32-e|n>>>e}var dr=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",Oo=Array.from({length:256},(n,e)=>e.toString(16).padStart(2,"0"));function H(n){if($(n),dr)return n.toHex();let e="";for(let t=0;t<n.length;t++)e+=Oo[n[t]];return e}var ke={_0:48,_9:57,A:65,F:70,a:97,f:102};function cr(n){if(n>=ke._0&&n<=ke._9)return n-ke._0;if(n>=ke.A&&n<=ke.F)return n-(ke.A-10);if(n>=ke.a&&n<=ke.f)return n-(ke.a-10)}function z(n){if(typeof n!="string")throw new Error("hex string expected, got "+typeof n);if(dr)return Uint8Array.fromHex(n);let e=n.length,t=e/2;if(e%2)throw new Error("hex string expected, got unpadded hex of length "+e);let i=new Uint8Array(t);for(let r=0,s=0;r<t;r++,s+=2){let o=cr(n.charCodeAt(s)),a=cr(n.charCodeAt(s+1));if(o===void 0||a===void 0){let l=n[s]+n[s+1];throw new Error('hex string expected, got non-hex character "'+l+'" at index '+s)}i[r]=o*16+a}return i}function ve(...n){let e=0;for(let i=0;i<n.length;i++){let r=n[i];$(r),e+=r.length}let t=new Uint8Array(e);for(let i=0,r=0;i<n.length;i++){let s=n[i];t.set(s,r),r+=s.length}return t}function hr(n,e={}){let t=(r,s)=>n(s).update(r).digest(),i=n(void 0);return t.outputLen=i.outputLen,t.blockLen=i.blockLen,t.create=r=>n(r),Object.assign(t,e),Object.freeze(t)}function vt(n=32){let e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");return e.getRandomValues(new Uint8Array(n))}var fr=n=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,n])});function Fn(n){return n instanceof Uint8Array||ArrayBuffer.isView(n)&&n.constructor.name==="Uint8Array"}function Bo(n){if(!Fn(n))throw new Error("Uint8Array expected")}function gr(n,e){return Array.isArray(e)?e.length===0?!0:n?e.every(t=>typeof t=="string"):e.every(t=>Number.isSafeInteger(t)):!1}function yr(n){if(typeof n!="function")throw new Error("function expected");return!0}function Ye(n,e){if(typeof e!="string")throw new Error(`${n}: string expected`);return!0}function br(n){if(!Number.isSafeInteger(n))throw new Error(`invalid integer: ${n}`)}function Un(n){if(!Array.isArray(n))throw new Error("array expected")}function wr(n,e){if(!gr(!0,e))throw new Error(`${n}: array of strings expected`)}function xr(n,e){if(!gr(!1,e))throw new Error(`${n}: array of numbers expected`)}function vr(...n){let e=s=>s,t=(s,o)=>a=>s(o(a)),i=n.map(s=>s.encode).reduceRight(t,e),r=n.map(s=>s.decode).reduce(t,e);return{encode:i,decode:r}}function Er(n){let e=typeof n=="string"?n.split(""):n,t=e.length;wr("alphabet",e);let i=new Map(e.map((r,s)=>[r,s]));return{encode:r=>(Un(r),r.map(s=>{if(!Number.isSafeInteger(s)||s<0||s>=t)throw new Error(`alphabet.encode: digit index outside alphabet "${s}". Allowed: ${n}`);return e[s]})),decode:r=>(Un(r),r.map(s=>{Ye("alphabet.decode",s);let o=i.get(s);if(o===void 0)throw new Error(`Unknown letter: "${s}". Allowed: ${n}`);return o}))}}function Ar(n=""){return Ye("join",n),{encode:e=>(wr("join.decode",e),e.join(n)),decode:e=>(Ye("join.decode",e),e.split(n))}}function Ho(n){return yr(n),{encode:e=>e,decode:e=>n(e)}}var Sr=(n,e)=>e===0?n:Sr(e,n%e),Dt=(n,e)=>n+(e-Sr(n,e)),Zt=(()=>{let n=[];for(let e=0;e<40;e++)n.push(2**e);return n})();function $n(n,e,t,i){if(Un(n),e<=0||e>32)throw new Error(`convertRadix2: wrong from=${e}`);if(t<=0||t>32)throw new Error(`convertRadix2: wrong to=${t}`);if(Dt(e,t)>32)throw new Error(`convertRadix2: carry overflow from=${e} to=${t} carryBits=${Dt(e,t)}`);let r=0,s=0,o=Zt[e],a=Zt[t]-1,l=[];for(let c of n){if(br(c),c>=o)throw new Error(`convertRadix2: invalid data word=${c} from=${e}`);if(r=r<<e|c,s+e>32)throw new Error(`convertRadix2: carry overflow pos=${s} from=${e}`);for(s+=e;s>=t;s-=t)l.push((r>>s-t&a)>>>0);let h=Zt[s];if(h===void 0)throw new Error("invalid carry");r&=h-1}if(r=r<<t-s&a,!i&&s>=e)throw new Error("Excess padding");if(!i&&r>0)throw new Error(`Non-zero padding: ${r}`);return i&&s>0&&l.push(r>>>0),l}function kr(n,e=!1){if(br(n),n<=0||n>32)throw new Error("radix2: bits should be in (0..32]");if(Dt(8,n)>32||Dt(n,8)>32)throw new Error("radix2: carry overflow");return{encode:t=>{if(!Fn(t))throw new Error("radix2.encode input should be Uint8Array");return $n(Array.from(t),8,n,!e)},decode:t=>(xr("radix2.decode",t),Uint8Array.from($n(t,n,8,e)))}}function ur(n){return yr(n),function(...e){try{return n.apply(null,e)}catch{}}}var qn=vr(Er("qpzry9x8gf2tvdw0s3jn54khce6mua7l"),Ar("")),pr=[996825010,642813549,513874426,1027748829,705979059];function Et(n){let e=n>>25,t=(n&33554431)<<5;for(let i=0;i<pr.length;i++)(e>>i&1)===1&&(t^=pr[i]);return t}function mr(n,e,t=1){let i=n.length,r=1;for(let s=0;s<i;s++){let o=n.charCodeAt(s);if(o<33||o>126)throw new Error(`Invalid prefix (${n})`);r=Et(r)^o>>5}r=Et(r);for(let s=0;s<i;s++)r=Et(r)^n.charCodeAt(s)&31;for(let s of e)r=Et(r)^s;for(let s=0;s<6;s++)r=Et(r);return r^=t,qn.encode($n([r%Zt[30]],30,5,!1))}function Zo(n){let e=n==="bech32"?1:734539939,t=kr(5),i=t.decode,r=t.encode,s=ur(i);function o(f,u,p=90){Ye("bech32.encode prefix",f),Fn(u)&&(u=Array.from(u)),xr("bech32.encode",u);let m=f.length;if(m===0)throw new TypeError(`Invalid prefix length ${m}`);let g=m+7+u.length;if(p!==!1&&g>p)throw new TypeError(`Length ${g} exceeds limit ${p}`);let b=f.toLowerCase(),x=mr(b,u,e);return`${b}1${qn.encode(u)}${x}`}function a(f,u=90){Ye("bech32.decode input",f);let p=f.length;if(p<8||u!==!1&&p>u)throw new TypeError(`invalid string length: ${p} (${f}). Expected (8..${u})`);let m=f.toLowerCase();if(f!==m&&f!==f.toUpperCase())throw new Error("String must be lowercase or uppercase");let g=m.lastIndexOf("1");if(g===0||g===-1)throw new Error('Letter "1" must be present between prefix and data only');let b=m.slice(0,g),x=m.slice(g+1);if(x.length<6)throw new Error("Data must be at least 6 characters long");let S=qn.decode(x).slice(0,-6),_=mr(b,S,e);if(!x.endsWith(_))throw new Error(`Invalid checksum in ${f}: expected "${_}"`);return{prefix:b,words:S}}let l=ur(a);function c(f){let{prefix:u,words:p}=a(f,!1);return{prefix:u,words:p,bytes:i(p)}}function h(f,u){return o(f,r(u))}return{encode:o,decode:a,encodeFromBytes:h,decodeToBytes:c,decodeUnsafe:l,fromWords:i,fromWordsUnsafe:s,toWords:r}}var ce=Zo("bech32");var Do=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",zo={encode(n){return Bo(n),n.toHex()},decode(n){return Ye("hex",n),Uint8Array.fromHex(n)}},Wn=Do?zo:vr(kr(4),Er("0123456789abcdef"),Ar(""),Ho(n=>{if(typeof n!="string"||n.length%2!==0)throw new TypeError(`hex.decode: expected string, got ${typeof n} with length ${n.length}`);return n.toLowerCase()}));var zt=new TextDecoder("utf-8"),Ut=new TextEncoder;var Tr=5e3;function Uo(n){let e=new Uint8Array(4);return e[0]=n>>24&255,e[1]=n>>16&255,e[2]=n>>8&255,e[3]=n&255,e}function jn(n){let{prefix:e,words:t}=ce.decode(n,Tr),i=new Uint8Array(ce.fromWords(t));switch(e){case"nprofile":{let r=Vn(i);if(!r[0]?.[0])throw new Error("missing TLV 0 for nprofile");if(r[0][0].length!==32)throw new Error("TLV 0 should be 32 bytes");return{type:"nprofile",data:{pubkey:H(r[0][0]),relays:r[1]?r[1].map(s=>zt.decode(s)):[]}}}case"nevent":{let r=Vn(i);if(!r[0]?.[0])throw new Error("missing TLV 0 for nevent");if(r[0][0].length!==32)throw new Error("TLV 0 should be 32 bytes");if(r[2]&&r[2][0].length!==32)throw new Error("TLV 2 should be 32 bytes");if(r[3]&&r[3][0].length!==4)throw new Error("TLV 3 should be 4 bytes");return{type:"nevent",data:{id:H(r[0][0]),relays:r[1]?r[1].map(s=>zt.decode(s)):[],author:r[2]?.[0]?H(r[2][0]):void 0,kind:r[3]?.[0]?parseInt(H(r[3][0]),16):void 0}}}case"naddr":{let r=Vn(i);if(!r[0]?.[0])throw new Error("missing TLV 0 for naddr");if(!r[2]?.[0])throw new Error("missing TLV 2 for naddr");if(r[2][0].length!==32)throw new Error("TLV 2 should be 32 bytes");if(!r[3]?.[0])throw new Error("missing TLV 3 for naddr");if(r[3][0].length!==4)throw new Error("TLV 3 should be 4 bytes");return{type:"naddr",data:{identifier:zt.decode(r[0][0]),pubkey:H(r[2][0]),kind:parseInt(H(r[3][0]),16),relays:r[1]?r[1].map(s=>zt.decode(s)):[]}}}case"nsec":return{type:e,data:i};case"npub":case"note":return{type:e,data:H(i)};default:throw new Error(`unknown prefix ${e}`)}}function Vn(n){let e={},t=n;for(;t.length>0;){if(t.length<2)throw new Error("not enough data to read TLV");let i=t[0],r=t[1],s=t.slice(2,2+r);if(t=t.slice(2+r),s.length<r)throw new Error(`not enough data to read on TLV ${i}`);e[i]=e[i]||[],e[i].push(s)}return e}function W(n){return $o("npub",z(n))}function $t(n,e){let t=ce.toWords(e);return ce.encode(n,t,Tr)}function $o(n,e){return $t(n,e)}function Rr(n){let e=Yn({0:[z(n.pubkey)],1:(n.relays||[]).map(t=>Ut.encode(t))});return $t("nprofile",e)}function Kn(n){let e;n.kind!==void 0&&(e=Uo(n.kind));let t=Yn({0:[z(n.id)],1:(n.relays||[]).map(i=>Ut.encode(i)),2:n.author?[z(n.author)]:[],3:e?[new Uint8Array(e)]:[]});return $t("nevent",t)}function Gn(n){let e=new ArrayBuffer(4);new DataView(e).setUint32(0,n.kind,!1);let t=Yn({0:[Ut.encode(n.identifier)],1:(n.relays||[]).map(i=>Ut.encode(i)),2:[z(n.pubkey)],3:[new Uint8Array(e)]});return $t("naddr",t)}function Yn(n){let e=[];return Object.entries(n).reverse().forEach(([t,i])=>{i.forEach(r=>{if(r.length>255)throw new Error(`TLV ${t} value is too long (${r.length} bytes, max 255)`);let s=new Uint8Array(r.length+2);s.set([parseInt(t)],0),s.set([r.length],1),s.set(r,2),e.push(s)})}),ve(...e)}var Xn,Jn=new Set,le=()=>Xn;function Qn(n){let e=n?.pubkey===Xn?.pubkey;if(Xn=n,!e)for(let t of[...Jn])t()}function Xe(n){return Jn.add(n),()=>{Jn.delete(n)}}var de=["wss://relay.damus.io","wss://nos.lol","wss://relay.ditto.pub"],Je=["wss://directory.yabu.me","wss://purplepag.es","wss://indexer.coracle.social","wss://user.kindpag.es","wss://profiles.nostr1.com"];var Q=[1,21,100,200,500,1e3,2e3,5e3,1e4],ei=100,At=[[1e4,"zap-amount-10k"],[5e3,"zap-amount-5k"],[2e3,"zap-amount-2k"],[1e3,"zap-amount-1k"],[500,"zap-amount-500"],[200,"zap-amount-200"],[100,"zap-amount-100"]],qo=5e3;function Qe(n,e){let t=e?At.find(([i])=>n>=i)?.[1]:void 0;return[...t?[t]:[],...n>=qo?["big"]:[]]}var ti="lightning:",ni=[["Wallet of Satoshi","walletofsatoshi:lightning:"],["Alby Go","alby:lightning:"],["Blink","blink:"],["Phoenix","phoenix:lightning:"],["ZEUS","zeusln:"],["Muun","muun:"]],Lr="https://lokuyow.github.io/anyzap/";var ii={profiles:"anyzap:v2:profiles",providers:"anyzap:v2:providers",feeds:"anyzap:v2:feeds",refs:"anyzap:v2:refs"},Cr={profiles:200,providers:50,feeds:20,refs:100},si=/^[0-9a-f]{64}$/i;function Fo(){try{return typeof localStorage<"u"?localStorage:void 0}catch{return}}var qt=class{#e;#i;#n;#t;#r;constructor(e=Fo()){this.#e=e}getProfile(e){return this.#a().get(e)}setProfile(e,t){this.setProfiles([[e,t]])}setProfiles(e){if(e.length===0)return;let t=this.#a();for(let[i,r]of e)t.set(i,r);this.#d("profiles",t)}getProvider(e,t){let i=this.#o(),r=i.get(e);if(r){if(Date.now()-r.cachedAt>=t){i.delete(e),this.#d("providers",i);return}return r.provider}}setProvider(e,t){let i=this.#o();i.set(e,{provider:t,cachedAt:Date.now()}),this.#d("providers",i)}getFeed(e,t){let i=this.#s(),r=i.get(e);if(!r)return;let s=Date.now()-r.cachedAt;if(s<t)return r;s>=864e5&&(i.delete(e),this.#d("feeds",i))}setFeed(e,t,i=Date.now()){let r=[...t.receipts].sort((g,b)=>b.createdAt-g.createdAt),s=r.length>20,o=s?r.slice(0,20):r,a=s?!1:t.isDone,l=t.isDone?-1/0:t.until??1/0,c=s?Math.max(o[19].createdAt,l):t.until,h=c===1/0?void 0:c,f={receipts:o,isDone:a,...h!==void 0?{until:h}:{},relays:[...new Set(t.relays)],...t.isPartial?{isPartial:!0}:{},...t.recipient!==void 0?{recipient:t.recipient}:{},cachedAt:i},u=this.#s(),p=t.payee??u.get(e)?.payee,m=(t.shown??u.get(e)?.shown??[]).filter(g=>!o.some(({id:b})=>b===g.id));p&&(f.payee=p),m.length>0&&(f.shown=m.slice(0,10)),u.set(e,f),this.#d("feeds",u)}addReceipt(e,t){let r=this.#s().get(e);if(!r)return;let s=`${t.signer} ${t.invoice}`;r.receipts.some(o=>o.id===t.id||`${o.signer} ${o.invoice}`===s)||Wo(r,t)||this.setFeed(e,{receipts:[...r.receipts,t],isDone:r.isDone,until:r.until,relays:r.relays,isPartial:r.isPartial,recipient:r.recipient},r.cachedAt)}getReference(e,t){let i=this.#c(),r=i.get(e);if(r){if(Date.now()-r.cachedAt>=t){i.delete(e),this.#d("refs",i);return}return r}}setReference(e,t){let i=this.#c();i.set(e,{...t,cachedAt:Date.now()}),this.#d("refs",i)}#a(){return this.#i??=this.#l("profiles",Ko)}#o(){return this.#n??=this.#l("providers",Go)}#s(){return this.#t??=this.#l("feeds",Xo)}#c(){return this.#r??=this.#l("refs",Jo)}#l(e,t){let i=new Map;if(!this.#e)return i;try{let r=this.#e.getItem(ii[e]);if(!r)return i;let s=JSON.parse(r);if(!be(s))return i;for(let[o,a]of Object.entries(s)){let l=t(a);l&&i.set(o,l)}}catch{return new Map}return ri(i,Cr[e]),i}#d(e,t){if(ri(t,Cr[e]),!this.#e)return;let i=()=>{let r={};for(let[s,o]of t)if(e==="providers"){let a=o;r[s]={...a,provider:{...a.provider,maxMsats:Number.isFinite(a.provider.maxMsats)?a.provider.maxMsats:null}}}else r[s]=o;return JSON.stringify(r)};try{this.#e.setItem(ii[e],i())}catch{ri(t,Math.floor(t.size/2));try{this.#e.setItem(ii[e],i())}catch{}}}};function Ft(n,e,t){let i={};for(let s of Object.keys(n).sort()){let o=n[s];o!==void 0&&(i[s]=o)}let r=[...new Set(e)].sort().join(",");return`${JSON.stringify(i)}|${r}|${t??""}`}function Wo({receipts:n,isDone:e,until:t},i){if(e||n.length!==20)return!1;let r=n[19].createdAt;return i.createdAt<=r&&(t===void 0||t>=r)}function ri(n,e){if(n.size<=e)return;let t=[...n.entries()].sort((r,s)=>r[1].cachedAt-s[1].cachedAt),i=t.length-e;for(let r=0;r<i;r++)n.delete(t[r][0])}function be(n){return!!n&&typeof n=="object"&&!Array.isArray(n)}function ne(n){return typeof n=="number"&&Number.isFinite(n)}function Vo(n){if(typeof n!="string")return!1;try{return new URL(n).protocol==="https:"}catch{return!1}}function jo(n){return typeof n=="string"?n:void 0}function Ko(n){if(!be(n)||!ne(n.cachedAt))return;let e;if(be(n.profile)){let{id:i,createdAt:r,value:s}=n.profile;if(typeof i=="string"&&ne(r)&&be(s)){let o={};for(let a of["name","picture","nip05","lud16","lud06"]){let l=jo(s[a]);l!==void 0&&(o[a]=l)}e={id:i,createdAt:r,value:o}}}let t;if(be(n.list)){let{id:i,createdAt:r,tags:s}=n.list;if(typeof i=="string"&&ne(r)&&Array.isArray(s)){let o=s.filter(a=>Array.isArray(a)&&a[0]==="r"&&a.every(l=>typeof l=="string"));t={id:i,createdAt:r,tags:o}}}if(!(!e&&!t))return{...e?{profile:e}:{},...t?{list:t}:{},...typeof n.thorough=="boolean"?{thorough:n.thorough}:{},cachedAt:n.cachedAt}}function Go(n){if(!be(n)||!ne(n.cachedAt)||!be(n.provider))return;let{label:e,lnurl:t,callback:i,nostrPubkey:r,minMsats:s,maxMsats:o,commentAllowed:a,metadataHash:l}=n.provider;if(typeof e!="string"||typeof t!="string"||!Vo(i)||typeof r!="string"||!si.test(r)||!ne(s)||!ne(a))return;let c=o===null?1/0:ne(o)?o:void 0;if(!(c===void 0||c<=0))return{provider:{label:e,lnurl:t,callback:i,nostrPubkey:r.toLowerCase(),minMsats:s,maxMsats:c,commentAllowed:a,...typeof l=="string"?{metadataHash:l}:{}},cachedAt:n.cachedAt}}function Pr(n){if(!be(n))return;let{id:e,createdAt:t,signer:i,recipient:r,sender:s,comment:o,msats:a,invoice:l,zappedEventId:c,zappedAddress:h}=n;if(!(typeof e!="string"||!ne(t)||typeof i!="string"||typeof o!="string"||!ne(a)||a<=0||typeof l!="string")&&!(r!==void 0&&typeof r!="string")&&!(s!==void 0&&typeof s!="string")&&!(c!==void 0&&typeof c!="string")&&!(h!==void 0&&typeof h!="string"))return{id:e,createdAt:t,signer:i,...r!==void 0?{recipient:r}:{},...s!==void 0?{sender:s}:{},comment:o,msats:a,invoice:l,...c!==void 0?{zappedEventId:c}:{},...h!==void 0?{zappedAddress:h}:{}}}function Yo(n){if(!be(n))return;let{pubkey:e,signer:t}=n;if(!(typeof e!="string"||!si.test(e))&&!(typeof t!="string"||!si.test(t)))return{pubkey:e,signer:t}}function Xo(n){if(!be(n)||!ne(n.cachedAt)||typeof n.isDone!="boolean"||!Array.isArray(n.receipts)||!Array.isArray(n.relays))return;let e=n.relays.filter(s=>typeof s=="string"),t=n.receipts.map(Pr).filter(s=>s!==void 0);if(t.length!==n.receipts.length||n.until!==void 0&&!ne(n.until)||n.recipient!==void 0&&typeof n.recipient!="string")return;let i=Array.isArray(n.shown)?n.shown.map(Pr).filter(s=>s!==void 0):[],r=Yo(n.payee);return{receipts:t,...r?{payee:r}:{},...i.length>0?{shown:i}:{},isDone:n.isDone,...n.until!==void 0?{until:n.until}:{},relays:e,...n.isPartial===!0?{isPartial:!0}:{},...n.recipient!==void 0?{recipient:n.recipient}:{},cachedAt:n.cachedAt}}function Jo(n){if(!be(n)||!ne(n.cachedAt))return;let{text:e,url:t,id:i,createdAt:r}=n;if(!(typeof e!="string"||typeof t!="string"||typeof i!="string"||!ne(r)))return{text:e,url:t,id:i,createdAt:r,cachedAt:n.cachedAt}}function Nr(n,e,t){return n&e^~n&t}function Mr(n,e,t){return n&e^n&t^e&t}var Wt=class{blockLen;outputLen;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(e,t,i,r){this.blockLen=e,this.outputLen=t,this.padOffset=i,this.isLE=r,this.buffer=new Uint8Array(e),this.view=Ht(this.buffer)}update(e){zn(this),$(e);let{view:t,buffer:i,blockLen:r}=this,s=e.length;for(let o=0;o<s;){let a=Math.min(r-this.pos,s-o);if(a===r){let l=Ht(e);for(;r<=s-o;o+=r)this.process(l,o);continue}i.set(e.subarray(o,o+a),this.pos),this.pos+=a,o+=a,this.pos===r&&(this.process(t,0),this.pos=0)}return this.length+=e.length,this.roundClean(),this}digestInto(e){zn(this),lr(e,this),this.finished=!0;let{buffer:t,view:i,blockLen:r,isLE:s}=this,{pos:o}=this;t[o++]=128,xt(this.buffer.subarray(o)),this.padOffset>r-o&&(this.process(i,0),o=0);for(let f=o;f<r;f++)t[f]=0;i.setBigUint64(r-8,BigInt(this.length*8),s),this.process(i,0);let a=Ht(e),l=this.outputLen;if(l%4)throw new Error("_sha2: outputLen must be aligned to 32bit");let c=l/4,h=this.get();if(c>h.length)throw new Error("_sha2: outputLen bigger than state");for(let f=0;f<c;f++)a.setUint32(4*f,h[f],s)}digest(){let{buffer:e,outputLen:t}=this;this.digestInto(e);let i=e.slice(0,t);return this.destroy(),i}_cloneInto(e){e||=new this.constructor,e.set(...this.get());let{blockLen:t,buffer:i,length:r,finished:s,destroyed:o,pos:a}=this;return e.destroyed=o,e.finished=s,e.length=r,e.pos=a,r%t&&e.buffer.set(i),e}clone(){return this._cloneInto()}},Te=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]);var Qo=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),Ie=new Uint32Array(64),ci=class extends Wt{constructor(e){super(64,e,8,!1)}get(){let{A:e,B:t,C:i,D:r,E:s,F:o,G:a,H:l}=this;return[e,t,i,r,s,o,a,l]}set(e,t,i,r,s,o,a,l){this.A=e|0,this.B=t|0,this.C=i|0,this.D=r|0,this.E=s|0,this.F=o|0,this.G=a|0,this.H=l|0}process(e,t){for(let f=0;f<16;f++,t+=4)Ie[f]=e.getUint32(t,!1);for(let f=16;f<64;f++){let u=Ie[f-15],p=Ie[f-2],m=ye(u,7)^ye(u,18)^u>>>3,g=ye(p,17)^ye(p,19)^p>>>10;Ie[f]=g+Ie[f-7]+m+Ie[f-16]|0}let{A:i,B:r,C:s,D:o,E:a,F:l,G:c,H:h}=this;for(let f=0;f<64;f++){let u=ye(a,6)^ye(a,11)^ye(a,25),p=h+u+Nr(a,l,c)+Qo[f]+Ie[f]|0,g=(ye(i,2)^ye(i,13)^ye(i,22))+Mr(i,r,s)|0;h=c,c=l,l=a,a=o+p|0,o=s,s=r,r=i,i=p+g|0}i=i+this.A|0,r=r+this.B|0,s=s+this.C|0,o=o+this.D|0,a=a+this.E|0,l=l+this.F|0,c=c+this.G|0,h=h+this.H|0,this.set(i,r,s,o,a,l,c,h)}roundClean(){xt(Ie)}destroy(){this.set(0,0,0,0,0,0,0,0),xt(this.buffer)}},li=class extends ci{A=Te[0]|0;B=Te[1]|0;C=Te[2]|0;D=Te[3]|0;E=Te[4]|0;F=Te[5]|0;G=Te[6]|0;H=Te[7]|0;constructor(){super(32)}};var ze=hr(()=>new li,fr(1));var hi=BigInt(0),di=BigInt(1);function fi(n,e=""){if(typeof n!="boolean"){let t=e&&`"${e}" `;throw new Error(t+"expected boolean, got type="+typeof n)}return n}function ea(n){if(typeof n=="bigint"){if(!na(n))throw new Error("positive bigint expected, got "+n)}else Ge(n);return n}function Ir(n){if(typeof n!="string")throw new Error("hex string expected, got "+typeof n);return n===""?hi:BigInt("0x"+n)}function et(n){return Ir(H(n))}function ui(n){return Ir(H(ta($(n)).reverse()))}function Vt(n,e){Ge(e),n=ea(n);let t=z(n.toString(16).padStart(e*2,"0"));if(t.length!==e)throw new Error("number too large");return t}function pi(n,e){return Vt(n,e).reverse()}function ta(n){return Uint8Array.from(n)}function _r(n){return Uint8Array.from(n,(e,t)=>{let i=e.charCodeAt(0);if(e.length!==1||i>127)throw new Error(`string contains non-ASCII character "${n[t]}" with code ${i} at position ${t}`);return i})}var na=n=>typeof n=="bigint"&&hi<=n;function mi(n){let e;for(e=0;n>hi;n>>=di,e+=1);return e}var jt=n=>(di<<BigInt(n))-di;function Kt(n,e={},t={}){if(!n||typeof n!="object")throw new Error("expected valid options object");function i(s,o,a){let l=n[s];if(a&&l===void 0)return;let c=typeof l;if(c!==o||l===null)throw new Error(`param "${s}" is invalid: expected ${o}, got ${c}`)}let r=(s,o)=>Object.entries(s).forEach(([a,l])=>i(a,l,o));r(e,!1),r(t,!0)}function gi(n){let e=new WeakMap;return(t,...i)=>{let r=e.get(t);if(r!==void 0)return r;let s=n(t,...i);return e.set(t,s),s}}var J=BigInt(0),j=BigInt(1),Ue=BigInt(2),Hr=BigInt(3),Zr=BigInt(4),Dr=BigInt(5),ia=BigInt(7),zr=BigInt(8),ra=BigInt(9),Ur=BigInt(16);function we(n,e){let t=n%e;return t>=J?t:e+t}function re(n,e,t){let i=n;for(;e-- >J;)i*=i,i%=t;return i}function Or(n,e){if(n===J)throw new Error("invert: expected non-zero number");if(e<=J)throw new Error("invert: expected positive modulus, got "+e);let t=we(n,e),i=e,r=J,s=j,o=j,a=J;for(;t!==J;){let c=i/t,h=i%t,f=r-o*c,u=s-a*c;i=t,t=h,r=o,s=a,o=f,a=u}if(i!==j)throw new Error("invert: does not exist");return we(r,e)}function bi(n,e,t){if(!n.eql(n.sqr(e),t))throw new Error("Cannot find square root")}function $r(n,e){let t=(n.ORDER+j)/Zr,i=n.pow(e,t);return bi(n,i,e),i}function sa(n,e){let t=(n.ORDER-Dr)/zr,i=n.mul(e,Ue),r=n.pow(i,t),s=n.mul(e,r),o=n.mul(n.mul(s,Ue),r),a=n.mul(s,n.sub(o,n.ONE));return bi(n,a,e),a}function oa(n){let e=tt(n),t=qr(n),i=t(e,e.neg(e.ONE)),r=t(e,i),s=t(e,e.neg(i)),o=(n+ia)/Ur;return(a,l)=>{let c=a.pow(l,o),h=a.mul(c,i),f=a.mul(c,r),u=a.mul(c,s),p=a.eql(a.sqr(h),l),m=a.eql(a.sqr(f),l);c=a.cmov(c,h,p),h=a.cmov(u,f,m);let g=a.eql(a.sqr(h),l),b=a.cmov(c,h,g);return bi(a,b,l),b}}function qr(n){if(n<Hr)throw new Error("sqrt is not defined for small field");let e=n-j,t=0;for(;e%Ue===J;)e/=Ue,t++;let i=Ue,r=tt(n);for(;Br(r,i)===1;)if(i++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(t===1)return $r;let s=r.pow(i,e),o=(e+j)/Ue;return function(l,c){if(l.is0(c))return c;if(Br(l,c)!==1)throw new Error("Cannot find square root");let h=t,f=l.mul(l.ONE,s),u=l.pow(c,e),p=l.pow(c,o);for(;!l.eql(u,l.ONE);){if(l.is0(u))return l.ZERO;let m=1,g=l.sqr(u);for(;!l.eql(g,l.ONE);)if(m++,g=l.sqr(g),m===h)throw new Error("Cannot find square root");let b=j<<BigInt(h-m-1),x=l.pow(f,b);h=m,f=l.sqr(x),u=l.mul(u,f),p=l.mul(p,x)}return p}}function aa(n){return n%Zr===Hr?$r:n%zr===Dr?sa:n%Ur===ra?oa(n):qr(n)}var ca=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function Fr(n){let e={ORDER:"bigint",BYTES:"number",BITS:"number"},t=ca.reduce((i,r)=>(i[r]="function",i),e);return Kt(n,t),n}function la(n,e,t){if(t<J)throw new Error("invalid exponent, negatives unsupported");if(t===J)return n.ONE;if(t===j)return e;let i=n.ONE,r=e;for(;t>J;)t&j&&(i=n.mul(i,r)),r=n.sqr(r),t>>=j;return i}function wi(n,e,t=!1){let i=new Array(e.length).fill(t?n.ZERO:void 0),r=e.reduce((o,a,l)=>n.is0(a)?o:(i[l]=o,n.mul(o,a)),n.ONE),s=n.inv(r);return e.reduceRight((o,a,l)=>n.is0(a)?o:(i[l]=n.mul(o,i[l]),n.mul(o,a)),s),i}function Br(n,e){let t=(n.ORDER-j)/Ue,i=n.pow(e,t),r=n.eql(i,n.ONE),s=n.eql(i,n.ZERO),o=n.eql(i,n.neg(n.ONE));if(!r&&!s&&!o)throw new Error("invalid Legendre symbol result");return r?1:s?0:-1}function da(n,e){e!==void 0&&Ge(e);let t=e!==void 0?e:n.toString(2).length,i=Math.ceil(t/8);return{nBitLength:t,nByteLength:i}}var yi=class{ORDER;BITS;BYTES;isLE;ZERO=J;ONE=j;_lengths;_sqrt;_mod;constructor(e,t={}){if(e<=J)throw new Error("invalid field: expected ORDER > 0, got "+e);let i;this.isLE=!1,t!=null&&typeof t=="object"&&(typeof t.BITS=="number"&&(i=t.BITS),typeof t.sqrt=="function"&&(this.sqrt=t.sqrt),typeof t.isLE=="boolean"&&(this.isLE=t.isLE),t.allowedLengths&&(this._lengths=t.allowedLengths?.slice()),typeof t.modFromBytes=="boolean"&&(this._mod=t.modFromBytes));let{nBitLength:r,nByteLength:s}=da(e,i);if(s>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=e,this.BITS=r,this.BYTES=s,this._sqrt=void 0,Object.preventExtensions(this)}create(e){return we(e,this.ORDER)}isValid(e){if(typeof e!="bigint")throw new Error("invalid field element: expected bigint, got "+typeof e);return J<=e&&e<this.ORDER}is0(e){return e===J}isValidNot0(e){return!this.is0(e)&&this.isValid(e)}isOdd(e){return(e&j)===j}neg(e){return we(-e,this.ORDER)}eql(e,t){return e===t}sqr(e){return we(e*e,this.ORDER)}add(e,t){return we(e+t,this.ORDER)}sub(e,t){return we(e-t,this.ORDER)}mul(e,t){return we(e*t,this.ORDER)}pow(e,t){return la(this,e,t)}div(e,t){return we(e*Or(t,this.ORDER),this.ORDER)}sqrN(e){return e*e}addN(e,t){return e+t}subN(e,t){return e-t}mulN(e,t){return e*t}inv(e){return Or(e,this.ORDER)}sqrt(e){return this._sqrt||(this._sqrt=aa(this.ORDER)),this._sqrt(this,e)}toBytes(e){return this.isLE?pi(e,this.BYTES):Vt(e,this.BYTES)}fromBytes(e,t=!1){$(e);let{_lengths:i,BYTES:r,isLE:s,ORDER:o,_mod:a}=this;if(i){if(!i.includes(e.length)||e.length>r)throw new Error("Field.fromBytes: expected "+i+" bytes, got "+e.length);let c=new Uint8Array(r);c.set(e,s?0:c.length-e.length),e=c}if(e.length!==r)throw new Error("Field.fromBytes: expected "+r+" bytes, got "+e.length);let l=s?ui(e):et(e);if(a&&(l=we(l,o)),!t&&!this.isValid(l))throw new Error("invalid field element: outside of range 0..ORDER");return l}invertBatch(e){return wi(this,e)}cmov(e,t,i){return i?t:e}};function tt(n,e={}){return new yi(n,e)}function Wr(n){if(typeof n!="bigint")throw new Error("field order must be bigint");let e=n.toString(2).length;return Math.ceil(e/8)}function ha(n){let e=Wr(n);return e+Math.ceil(e/2)}function Vr(n,e,t=!1){$(n);let i=n.length,r=Wr(e),s=ha(e);if(i<16||i<s||i>1024)throw new Error("expected "+s+"-1024 bytes of input, got "+i);let o=t?ui(n):et(n),a=we(o,e-j)+j;return t?pi(a,r):Vt(a,r)}var nt=BigInt(0),$e=BigInt(1);function St(n,e){let t=e.negate();return n?t:e}function Ai(n,e){let t=wi(n.Fp,e.map(i=>i.Z));return e.map((i,r)=>n.fromAffine(i.toAffine(t[r])))}function Yr(n,e){if(!Number.isSafeInteger(n)||n<=0||n>e)throw new Error("invalid window size, expected [1.."+e+"], got W="+n)}function xi(n,e){Yr(n,e);let t=Math.ceil(e/n)+1,i=2**(n-1),r=2**n,s=jt(n),o=BigInt(n);return{windows:t,windowSize:i,mask:s,maxNumber:r,shiftBy:o}}function jr(n,e,t){let{windowSize:i,mask:r,maxNumber:s,shiftBy:o}=t,a=Number(n&r),l=n>>o;a>i&&(a-=s,l+=$e);let c=e*i,h=c+Math.abs(a)-1,f=a===0,u=a<0,p=e%2!==0;return{nextN:l,offset:h,isZero:f,isNeg:u,isNegF:p,offsetF:c}}var vi=new WeakMap,Xr=new WeakMap;function Ei(n){return Xr.get(n)||1}function Kr(n){if(n!==nt)throw new Error("invalid wNAF")}var Gt=class{BASE;ZERO;Fn;bits;constructor(e,t){this.BASE=e.BASE,this.ZERO=e.ZERO,this.Fn=e.Fn,this.bits=t}_unsafeLadder(e,t,i=this.ZERO){let r=e;for(;t>nt;)t&$e&&(i=i.add(r)),r=r.double(),t>>=$e;return i}precomputeWindow(e,t){let{windows:i,windowSize:r}=xi(t,this.bits),s=[],o=e,a=o;for(let l=0;l<i;l++){a=o,s.push(a);for(let c=1;c<r;c++)a=a.add(o),s.push(a);o=a.double()}return s}wNAF(e,t,i){if(!this.Fn.isValid(i))throw new Error("invalid scalar");let r=this.ZERO,s=this.BASE,o=xi(e,this.bits);for(let a=0;a<o.windows;a++){let{nextN:l,offset:c,isZero:h,isNeg:f,isNegF:u,offsetF:p}=jr(i,a,o);i=l,h?s=s.add(St(u,t[p])):r=r.add(St(f,t[c]))}return Kr(i),{p:r,f:s}}wNAFUnsafe(e,t,i,r=this.ZERO){let s=xi(e,this.bits);for(let o=0;o<s.windows&&i!==nt;o++){let{nextN:a,offset:l,isZero:c,isNeg:h}=jr(i,o,s);if(i=a,!c){let f=t[l];r=r.add(h?f.negate():f)}}return Kr(i),r}getPrecomputes(e,t,i){let r=vi.get(t);return r||(r=this.precomputeWindow(t,e),e!==1&&(typeof i=="function"&&(r=i(r)),vi.set(t,r))),r}cached(e,t,i){let r=Ei(e);return this.wNAF(r,this.getPrecomputes(r,e,i),t)}unsafe(e,t,i,r){let s=Ei(e);return s===1?this._unsafeLadder(e,t,r):this.wNAFUnsafe(s,this.getPrecomputes(s,e,i),t,r)}createCache(e,t){Yr(t,this.bits),Xr.set(e,t),vi.delete(e)}hasCache(e){return Ei(e)!==1}};function Jr(n,e,t,i){let r=e,s=n.ZERO,o=n.ZERO;for(;t>nt||i>nt;)t&$e&&(s=s.add(r)),i&$e&&(o=o.add(r)),r=r.double(),t>>=$e,i>>=$e;return{p1:s,p2:o}}function Gr(n,e,t){if(e){if(e.ORDER!==n)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return Fr(e),e}else return tt(n,{isLE:t})}function Qr(n,e,t={},i){if(i===void 0&&(i=n==="edwards"),!e||typeof e!="object")throw new Error(`expected valid ${n} CURVE object`);for(let l of["p","n","h"]){let c=e[l];if(!(typeof c=="bigint"&&c>nt))throw new Error(`CURVE.${l} must be positive bigint`)}let r=Gr(e.p,t.Fp,i),s=Gr(e.n,t.Fn,i),a=["Gx","Gy","a",n==="weierstrass"?"b":"d"];for(let l of a)if(!r.isValid(e[l]))throw new Error(`CURVE.${l} must be valid field element of CURVE.Fp`);return e=Object.freeze(Object.assign({},e)),{CURVE:e,Fp:r,Fn:s}}function Si(n,e){return function(i){let r=n(i);return{secretKey:r,publicKey:e(r)}}}var es=(n,e)=>(n+(n>=0?e:-e)/ua)/e;function fa(n,e,t){let[[i,r],[s,o]]=e,a=es(o*n,t),l=es(-r*n,t),c=n-a*i-l*s,h=-a*r-l*o,f=c<kt,u=h<kt;f&&(c=-c),u&&(h=-h);let p=jt(Math.ceil(mi(t)/2))+Xt;if(c<kt||c>=p||h<kt||h>=p)throw new Error("splitScalar (endomorphism): failed, k="+n);return{k1neg:f,k1:c,k2neg:u,k2:h}}var kt=BigInt(0),Xt=BigInt(1),ua=BigInt(2),Yt=BigInt(3),pa=BigInt(4);function ts(n,e={}){let t=Qr("weierstrass",n,e),{Fp:i,Fn:r}=t,s=t.CURVE,{h:o,n:a}=s;Kt(e,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object"});let{endo:l}=e;if(l&&(!i.is0(s.a)||typeof l.beta!="bigint"||!Array.isArray(l.basises)))throw new Error('invalid endo: expected "beta": bigint and "basises": array');let c=ga(i,r);function h(){if(!i.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function f(N,y,v){let{x:k,y:R}=y.toAffine(),O=i.toBytes(k);if(fi(v,"isCompressed"),v){h();let P=!i.isOdd(R);return ve(ma(P),O)}else return ve(Uint8Array.of(4),O,i.toBytes(R))}function u(N){$(N,void 0,"Point");let{publicKey:y,publicKeyUncompressed:v}=c,k=N.length,R=N[0],O=N.subarray(1);if(k===y&&(R===2||R===3)){let P=i.fromBytes(O);if(!i.isValid(P))throw new Error("bad point: is not on curve, wrong x");let L=g(P),A;try{A=i.sqrt(L)}catch(oe){let F=oe instanceof Error?": "+oe.message:"";throw new Error("bad point: is not on curve, sqrt error"+F)}h();let C=i.isOdd(A);return(R&1)===1!==C&&(A=i.neg(A)),{x:P,y:A}}else if(k===v&&R===4){let P=i.BYTES,L=i.fromBytes(O.subarray(0,P)),A=i.fromBytes(O.subarray(P,P*2));if(!b(L,A))throw new Error("bad point: is not on curve");return{x:L,y:A}}else throw new Error(`bad point: got length ${k}, expected compressed=${y} or uncompressed=${v}`)}let p=e.toBytes||f,m=e.fromBytes||u;function g(N){let y=i.sqr(N),v=i.mul(y,N);return i.add(i.add(v,i.mul(N,s.a)),s.b)}function b(N,y){let v=i.sqr(y),k=g(N);return i.eql(v,k)}if(!b(s.Gx,s.Gy))throw new Error("bad curve params: generator point");let x=i.mul(i.pow(s.a,Yt),pa),S=i.mul(i.sqr(s.b),BigInt(27));if(i.is0(i.add(x,S)))throw new Error("bad curve params: a or b");function _(N,y,v=!1){if(!i.isValid(y)||v&&i.is0(y))throw new Error(`bad point coordinate ${N}`);return y}function G(N){if(!(N instanceof w))throw new Error("Weierstrass Point expected")}function E(N){if(!l||!l.basises)throw new Error("no endo");return fa(N,l.basises,r.ORDER)}let Y=gi((N,y)=>{let{X:v,Y:k,Z:R}=N;if(i.eql(R,i.ONE))return{x:v,y:k};let O=N.is0();y==null&&(y=O?i.ONE:i.inv(R));let P=i.mul(v,y),L=i.mul(k,y),A=i.mul(R,y);if(O)return{x:i.ZERO,y:i.ZERO};if(!i.eql(A,i.ONE))throw new Error("invZ was invalid");return{x:P,y:L}}),M=gi(N=>{if(N.is0()){if(e.allowInfinityPoint&&!i.is0(N.Y))return;throw new Error("bad point: ZERO")}let{x:y,y:v}=N.toAffine();if(!i.isValid(y)||!i.isValid(v))throw new Error("bad point: x or y not field elements");if(!b(y,v))throw new Error("bad point: equation left != right");if(!N.isTorsionFree())throw new Error("bad point: not in prime-order subgroup");return!0});function q(N,y,v,k,R){return v=new w(i.mul(v.X,N),v.Y,v.Z),y=St(k,y),v=St(R,v),y.add(v)}class w{static BASE=new w(s.Gx,s.Gy,i.ONE);static ZERO=new w(i.ZERO,i.ONE,i.ZERO);static Fp=i;static Fn=r;X;Y;Z;constructor(y,v,k){this.X=_("x",y),this.Y=_("y",v,!0),this.Z=_("z",k),Object.freeze(this)}static CURVE(){return s}static fromAffine(y){let{x:v,y:k}=y||{};if(!y||!i.isValid(v)||!i.isValid(k))throw new Error("invalid affine point");if(y instanceof w)throw new Error("projective point not allowed");return i.is0(v)&&i.is0(k)?w.ZERO:new w(v,k,i.ONE)}static fromBytes(y){let v=w.fromAffine(m($(y,void 0,"point")));return v.assertValidity(),v}static fromHex(y){return w.fromBytes(z(y))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(y=8,v=!0){return V.createCache(this,y),v||this.multiply(Yt),this}assertValidity(){M(this)}hasEvenY(){let{y}=this.toAffine();if(!i.isOdd)throw new Error("Field doesn't support isOdd");return!i.isOdd(y)}equals(y){G(y);let{X:v,Y:k,Z:R}=this,{X:O,Y:P,Z:L}=y,A=i.eql(i.mul(v,L),i.mul(O,R)),C=i.eql(i.mul(k,L),i.mul(P,R));return A&&C}negate(){return new w(this.X,i.neg(this.Y),this.Z)}double(){let{a:y,b:v}=s,k=i.mul(v,Yt),{X:R,Y:O,Z:P}=this,L=i.ZERO,A=i.ZERO,C=i.ZERO,I=i.mul(R,R),oe=i.mul(O,O),F=i.mul(P,P),B=i.mul(R,O);return B=i.add(B,B),C=i.mul(R,P),C=i.add(C,C),L=i.mul(y,C),A=i.mul(k,F),A=i.add(L,A),L=i.sub(oe,A),A=i.add(oe,A),A=i.mul(L,A),L=i.mul(B,L),C=i.mul(k,C),F=i.mul(y,F),B=i.sub(I,F),B=i.mul(y,B),B=i.add(B,C),C=i.add(I,I),I=i.add(C,I),I=i.add(I,F),I=i.mul(I,B),A=i.add(A,I),F=i.mul(O,P),F=i.add(F,F),I=i.mul(F,B),L=i.sub(L,I),C=i.mul(F,oe),C=i.add(C,C),C=i.add(C,C),new w(L,A,C)}add(y){G(y);let{X:v,Y:k,Z:R}=this,{X:O,Y:P,Z:L}=y,A=i.ZERO,C=i.ZERO,I=i.ZERO,oe=s.a,F=i.mul(s.b,Yt),B=i.mul(v,O),pe=i.mul(k,P),me=i.mul(R,L),Ve=i.add(v,k),X=i.add(O,P);Ve=i.mul(Ve,X),X=i.add(B,pe),Ve=i.sub(Ve,X),X=i.add(v,R);let xe=i.add(O,L);return X=i.mul(X,xe),xe=i.add(B,me),X=i.sub(X,xe),xe=i.add(k,R),A=i.add(P,L),xe=i.mul(xe,A),A=i.add(pe,me),xe=i.sub(xe,A),I=i.mul(oe,X),A=i.mul(F,me),I=i.add(A,I),A=i.sub(pe,I),I=i.add(pe,I),C=i.mul(A,I),pe=i.add(B,B),pe=i.add(pe,B),me=i.mul(oe,me),X=i.mul(F,X),pe=i.add(pe,me),me=i.sub(B,me),me=i.mul(oe,me),X=i.add(X,me),B=i.mul(pe,X),C=i.add(C,B),B=i.mul(xe,X),A=i.mul(Ve,A),A=i.sub(A,B),B=i.mul(Ve,pe),I=i.mul(xe,I),I=i.add(I,B),new w(A,C,I)}subtract(y){return this.add(y.negate())}is0(){return this.equals(w.ZERO)}multiply(y){let{endo:v}=e;if(!r.isValidNot0(y))throw new Error("invalid scalar: out of range");let k,R,O=P=>V.cached(this,P,L=>Ai(w,L));if(v){let{k1neg:P,k1:L,k2neg:A,k2:C}=E(y),{p:I,f:oe}=O(L),{p:F,f:B}=O(C);R=oe.add(B),k=q(v.beta,I,F,P,A)}else{let{p:P,f:L}=O(y);k=P,R=L}return Ai(w,[k,R])[0]}multiplyUnsafe(y){let{endo:v}=e,k=this;if(!r.isValid(y))throw new Error("invalid scalar: out of range");if(y===kt||k.is0())return w.ZERO;if(y===Xt)return k;if(V.hasCache(this))return this.multiply(y);if(v){let{k1neg:R,k1:O,k2neg:P,k2:L}=E(y),{p1:A,p2:C}=Jr(w,k,O,L);return q(v.beta,A,C,R,P)}else return V.unsafe(k,y)}toAffine(y){return Y(this,y)}isTorsionFree(){let{isTorsionFree:y}=e;return o===Xt?!0:y?y(w,this):V.unsafe(this,a).is0()}clearCofactor(){let{clearCofactor:y}=e;return o===Xt?this:y?y(w,this):this.multiplyUnsafe(o)}isSmallOrder(){return this.multiplyUnsafe(o).is0()}toBytes(y=!0){return fi(y,"isCompressed"),this.assertValidity(),p(w,this,y)}toHex(y=!0){return H(this.toBytes(y))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}}let D=r.BITS,V=new Gt(w,e.endo?Math.ceil(D/2):D);return w.BASE.precompute(8),w}function ma(n){return Uint8Array.of(n?2:3)}function ga(n,e){return{secretKey:e.BYTES,publicKey:1+n.BYTES,publicKeyUncompressed:1+2*n.BYTES,publicKeyHasPrefix:!0,signature:2*e.BYTES}}var en={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},ya={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]},ba=BigInt(0),ki=BigInt(2);function wa(n){let e=en.p,t=BigInt(3),i=BigInt(6),r=BigInt(11),s=BigInt(22),o=BigInt(23),a=BigInt(44),l=BigInt(88),c=n*n*n%e,h=c*c*n%e,f=re(h,t,e)*h%e,u=re(f,t,e)*h%e,p=re(u,ki,e)*c%e,m=re(p,r,e)*p%e,g=re(m,s,e)*m%e,b=re(g,a,e)*g%e,x=re(b,l,e)*b%e,S=re(x,a,e)*g%e,_=re(S,t,e)*h%e,G=re(_,o,e)*m%e,E=re(G,i,e)*c%e,Y=re(E,ki,e);if(!Jt.eql(Jt.sqr(Y),n))throw new Error("Cannot find square root");return Y}var Jt=tt(en.p,{sqrt:wa}),it=ts(en,{Fp:Jt,endo:ya});var ns={};function Qt(n,...e){let t=ns[n];if(t===void 0){let i=ze(_r(n));t=ve(i,i),ns[n]=t}return ze(ve(t,...e))}var Ri=n=>n.toBytes(!0).slice(1),Li=n=>n%ki===ba;function Ti(n){let{Fn:e,BASE:t}=it,i=e.fromBytes(n),r=t.multiply(i);return{scalar:Li(r.y)?i:e.neg(i),bytes:Ri(r)}}function rs(n){let e=Jt;if(!e.isValidNot0(n))throw new Error("invalid x: Fail if x \u2265 p");let t=e.create(n*n),i=e.create(t*n+BigInt(7)),r=e.sqrt(i);Li(r)||(r=e.neg(r));let s=it.fromAffine({x:n,y:r});return s.assertValidity(),s}var Tt=et;function ss(...n){return it.Fn.create(Tt(Qt("BIP0340/challenge",...n)))}function is(n){return Ti(n).bytes}function xa(n,e,t=vt(32)){let{Fn:i}=it,r=$(n,void 0,"message"),{bytes:s,scalar:o}=Ti(e),a=$(t,32,"auxRand"),l=i.toBytes(o^Tt(Qt("BIP0340/aux",a))),c=Qt("BIP0340/nonce",l,s,r),{bytes:h,scalar:f}=Ti(c),u=ss(h,s,r),p=new Uint8Array(64);if(p.set(h,0),p.set(i.toBytes(i.create(f+u*o)),32),!os(p,r,s))throw new Error("sign: Invalid signature produced");return p}function os(n,e,t){let{Fp:i,Fn:r,BASE:s}=it,o=$(n,64,"signature"),a=$(e,void 0,"message"),l=$(t,32,"publicKey");try{let c=rs(Tt(l)),h=Tt(o.subarray(0,32));if(!i.isValidNot0(h))return!1;let f=Tt(o.subarray(32,64));if(!r.isValidNot0(f))return!1;let u=ss(r.toBytes(h),Ri(c),a),p=s.multiplyUnsafe(f).add(c.multiplyUnsafe(r.neg(u))),{x:m,y:g}=p.toAffine();return!(p.is0()||!Li(g)||m!==h)}catch{return!1}}var he=(()=>{let t=(i=vt(48))=>Vr(i,en.n);return{keygen:Si(t,is),getPublicKey:is,sign:xa,verify:os,Point:it,utils:{randomSecretKey:t,taggedHash:Qt,lift_x:rs,pointToBytes:Ri},lengths:{secretKey:32,publicKey:32,publicKeyHasPrefix:!1,signature:64,seed:48}}})();var Kd=new TextDecoder("utf-8"),va=new TextEncoder;function Ea(n){if(n.length!==64)return!1;for(let e=0;e<64;e++){let t=n.charCodeAt(e);if(isNaN(t)||t<48||t>102||t>57&&t<97)return!1}return!0}var rt=Symbol("verified"),Aa=n=>n instanceof Object;function Sa(n){if(!Aa(n)||typeof n.kind!="number"||typeof n.content!="string"||typeof n.created_at!="number"||typeof n.pubkey!="string"||!Ea(n.pubkey)||!Array.isArray(n.tags))return!1;for(let e=0;e<n.tags.length;e++){let t=n.tags[e];if(!Array.isArray(t))return!1;for(let i=0;i<t.length;i++)if(typeof t[i]!="string")return!1}return!0}var ka=class{generateSecretKey(){return he.utils.randomSecretKey()}getPublicKey(n){return H(he.getPublicKey(n))}finalizeEvent(n,e){let t=n;return t.pubkey=H(he.getPublicKey(e)),t.id=Ci(t),t.sig=H(he.sign(z(Ci(t)),e)),t[rt]=!0,t}verifyEvent(n){if(typeof n[rt]=="boolean")return n[rt];try{let e=Ci(n);if(e!==n.id)return n[rt]=!1,!1;let t=he.verify(z(n.sig),z(e),z(n.pubkey));return n[rt]=t,t}catch{return n[rt]=!1,!1}}};function Ta(n){if(!Sa(n))throw new Error("can't serialize event with wrong or missing properties");return JSON.stringify([0,n.pubkey,n.created_at,n.kind,n.tags,n.content])}function Ci(n){let e=ze(va.encode(Ta(n)));return H(e)}var tn=new ka,as=tn.generateSecretKey,Yd=tn.getPublicKey,cs=tn.finalizeEvent,qe=tn.verifyEvent;var Ra={titleTo:n=>`To ${n}`,close:"Close",back:"Back",zap:"Send a Zap",zapShort:"Zap",zapAmount:n=>`Send ${n} ${te(n)}`,received:"Received Zaps",seeReceived:"See received Zaps",openList:"Open the list of Zaps",loading:"Loading...",empty:["No Zaps yet!","Send the first Zap!"],more:"Show more",showing:n=>`Showing ${n} Zaps`,noneVerified:"No Zaps could be verified yet.",openUnverified:"See the unverified Zaps",unreachable:"Couldn't reach the relays.",retry:"Try again",anonymousSender:"anonymous",nameless:"nameless",unverified:"unverified",unverifiedHint:"This can't be shown to have reached the recipient. It may be for somebody else, from an unfamiliar wallet, or fake.",openPost:"Open the zapped post",sendTo:"To",you:"You",preview:"This is how it will look",extensionAccount:"Extension account",showName:"Show my name",logIn:"Log in to show my name",change:"Change",changeAccount:"Change the account",amount:"Amount in sats",pickAmount:"Pick an amount",comment:"Comment (optional)",anonymous:"Zap anonymously",publicNamed:"Anyone will be able to see your name, the amount and your comment.",publicAnonymous:"Your name won't be shown. Anyone will be able to see the amount and your comment.",approveInApp:"Approve it in your signer app",approveInNosskey:"Approve it in Nosskey",split:n=>`This post asks to split Zaps between ${n} people. This Zap will go to the author alone.`,doubts:{contact:"The relay names this account as its contact. That may not be where its operator wants to receive money, so check who it is first.",otherAdmin:"This Zap goes to somebody other than the administrator that the relay names. Check who it is first.",unknownAdmin:"It couldn't be checked whether this account runs the relay. Check who it is first."},checkingRecipient:"Checking the recipient...",confirmContact:"Zap this account",gettingInvoice:"Getting an invoice...",wholeSats:"Enter a whole number of sats.",range:(n,e)=>`The recipient's wallet accepts ${n} to ${e} sats.`,payment:"Payment",payTo:n=>`to ${n}`,waiting:"Waiting for the payment... If you have paid already, you can close this. Don't pay again.",copy:"Copy invoice",copied:"Copied!",copyFailed:"Couldn't copy",browserWallet:"Pay with the browser wallet",browserWalletFailed:"The browser wallet didn't pay. You can pay with the QR code instead.",wallet:"Lightning wallet",defaultWallet:"Default wallet",otherWallet:"Another wallet",openWallet:"Open wallet",sent:"Payment sent. Waiting for the Zap to arrive...",arrived:"Your Zap has arrived",errors:{noPost:"Couldn't find the post to zap on the relays.",noRecipient:"This page doesn't say who receives its Zaps, so there is nobody to zap.",relayUnreachable:"Couldn't read the relay's information, so there is nobody to zap.",noRelayContact:"The relay doesn't say whose it is, so there is nobody to zap.",noProfile:"Couldn't find the recipient's profile on the relays.",noAddress:"The recipient has no Lightning address, so they can't receive Zaps.",walletUnreachable:"Couldn't reach the recipient's Lightning wallet.",zapsUnsupported:"The recipient's wallet doesn't support Zaps.",walletInvalid:"The recipient's wallet sent an invalid answer.",walletRefused:"The recipient's wallet refused the request.",wrongAmount:"The recipient's wallet sent an invoice for a different amount, so it isn't shown.",notAZap:"The recipient's wallet returned a plain payment invoice instead of a Zap, so it isn't shown.",notSigned:"The Zap wasn't signed. Try again, or send it anonymously.",badSignature:"The signature that came back is invalid."},unknownError:"Something went wrong. Please try again."},La={titleTo:n=>`${n} \u3078\u306EZap`,close:"\u9589\u3058\u308B",back:"\u623B\u308B",zap:"Zap\u3092\u9001\u308B",zapShort:"Zap",zapAmount:n=>`${n} ${te(n)}\u3092\u9001\u308B`,received:"\u5C4A\u3044\u305FZap",seeReceived:"\u5C4A\u3044\u305FZap\u3092\u898B\u308B",openList:"Zap\u306E\u4E00\u89A7\u3092\u958B\u304F",loading:"\u8AAD\u307F\u8FBC\u307F\u4E2D...",empty:["\u307E\u3060Zap\u304C\u3042\u308A\u307E\u305B\u3093","\u6700\u521D\u306EZap\u3092\u9001\u308D\u3046\uFF01"],more:"\u3082\u3063\u3068\u898B\u308B",showing:n=>`${n}\u4EF6\u306EZap\u3092\u8868\u793A\u3057\u3066\u3044\u307E\u3059`,noneVerified:"\u78BA\u8A8D\u3067\u304D\u305FZap\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093\u3002",openUnverified:"\u672A\u78BA\u8A8D\u306EZap\u3092\u898B\u308B",unreachable:"\u30EA\u30EC\u30FC\u306B\u3064\u306A\u304C\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",retry:"\u3082\u3046\u4E00\u5EA6\u8A66\u3059",anonymousSender:"\u533F\u540D",nameless:"\u540D\u524D\u306A\u3057",unverified:"\u672A\u78BA\u8A8D",unverifiedHint:"\u53D7\u53D6\u4EBA\u306B\u5C4A\u3044\u305F\u3068\u78BA\u8A8D\u3067\u304D\u307E\u305B\u3093\u3002\u5225\u306E\u4EBA\u306B\u5C4A\u3044\u305F\u3082\u306E\u3084\u3001\u77E5\u3089\u306A\u3044\u30A6\u30A9\u30EC\u30C3\u30C8\u306E\u3082\u306E\u3001\u507D\u306EZap\u306E\u53EF\u80FD\u6027\u304C\u3042\u308A\u307E\u3059\u3002",openPost:"Zap\u3055\u308C\u305F\u6295\u7A3F\u3092\u958B\u304F",sendTo:"\u9001\u308A\u5148",you:"\u3042\u306A\u305F",preview:"\u3053\u3046\u8868\u793A\u3055\u308C\u307E\u3059",extensionAccount:"\u62E1\u5F35\u6A5F\u80FD\u306E\u30A2\u30AB\u30A6\u30F3\u30C8",showName:"\u540D\u524D\u3092\u8868\u793A",logIn:"\u30ED\u30B0\u30A4\u30F3\u3057\u3066\u540D\u524D\u3092\u51FA\u3059",change:"\u5909\u66F4",changeAccount:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u5909\u66F4",amount:"\u91D1\u984D\uFF08sats\uFF09",pickAmount:"\u91D1\u984D\u3092\u9078\u3076",comment:"\u30B3\u30E1\u30F3\u30C8\uFF08\u4EFB\u610F\uFF09",anonymous:"\u533F\u540D\u3067\u9001\u308B",publicNamed:"\u3042\u306A\u305F\u306E\u540D\u524D\u3001\u91D1\u984D\u3001\u30B3\u30E1\u30F3\u30C8\u306F\u8AB0\u3067\u3082\u898B\u3089\u308C\u307E\u3059\u3002",publicAnonymous:"\u540D\u524D\u306F\u51FA\u307E\u305B\u3093\u3002\u91D1\u984D\u3068\u30B3\u30E1\u30F3\u30C8\u306F\u8AB0\u3067\u3082\u898B\u3089\u308C\u307E\u3059\u3002",approveInApp:"\u7F72\u540D\u30A2\u30D7\u30EA\u3067\u8A31\u53EF\u3057\u3066\u304F\u3060\u3055\u3044",approveInNosskey:"Nosskey\u3067\u8A31\u53EF\u3057\u3066\u304F\u3060\u3055\u3044",split:n=>`\u3053\u306E\u6295\u7A3F\u306FZap\u3092${n}\u4EBA\u3067\u5206\u3051\u308B\u8A2D\u5B9A\u3067\u3059\u304C\u3001\u3053\u306EZap\u306F\u6295\u7A3F\u8005\u3060\u3051\u306B\u5C4A\u304D\u307E\u3059\u3002`,doubts:{contact:"\u30EA\u30EC\u30FC\u304C\u9023\u7D61\u5148\u3068\u3057\u3066\u516C\u958B\u3057\u3066\u3044\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002\u904B\u55B6\u8005\u306E\u53D7\u53D6\u53E3\u3068\u306F\u9650\u3089\u306A\u3044\u306E\u3067\u3001\u5148\u306B\u8AB0\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304B\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",otherAdmin:"\u3053\u306EZap\u306F\u3001\u30EA\u30EC\u30FC\u304C\u516C\u958B\u3057\u3066\u3044\u308B\u7BA1\u7406\u8005\u3068\u306F\u5225\u306E\u4EBA\u306B\u5C4A\u304D\u307E\u3059\u3002\u5148\u306B\u8AB0\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304B\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",unknownAdmin:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u30EA\u30EC\u30FC\u306E\u7BA1\u7406\u8005\u304B\u3069\u3046\u304B\u3092\u78BA\u304B\u3081\u3089\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u5148\u306B\u8AB0\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304B\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002"},checkingRecipient:"\u53D7\u53D6\u4EBA\u3092\u78BA\u8A8D\u4E2D...",confirmContact:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u306B\u9001\u308B",gettingInvoice:"\u30A4\u30F3\u30DC\u30A4\u30B9\u3092\u53D6\u5F97\u4E2D...",wholeSats:"sats\u3092\u6574\u6570\u3067\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",range:(n,e)=>`\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304C\u53D7\u3051\u53D6\u308C\u308B\u306E\u306F${n}\u301C${e} sats\u3067\u3059\u3002`,payment:"\u652F\u6255\u3044",payTo:n=>`\u5B9B\u5148: ${n}`,waiting:"\u652F\u6255\u3044\u3092\u5F85\u3063\u3066\u3044\u307E\u3059... \u652F\u6255\u3044\u6E08\u307F\u306A\u3089\u9589\u3058\u3066\u304B\u307E\u3044\u307E\u305B\u3093\u3002\u3082\u3046\u4E00\u5EA6\u6255\u3046\u5FC5\u8981\u306F\u3042\u308A\u307E\u305B\u3093\u3002",copy:"\u30A4\u30F3\u30DC\u30A4\u30B9\u3092\u30B3\u30D4\u30FC",copied:"\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F",copyFailed:"\u30B3\u30D4\u30FC\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F",browserWallet:"\u30D6\u30E9\u30A6\u30B6\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3067\u6255\u3046",browserWalletFailed:"\u30D6\u30E9\u30A6\u30B6\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3067\u306F\u652F\u6255\u308F\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002QR\u30B3\u30FC\u30C9\u3067\u3082\u652F\u6255\u3048\u307E\u3059\u3002",wallet:"\u30E9\u30A4\u30C8\u30CB\u30F3\u30B0\u30A6\u30A9\u30EC\u30C3\u30C8",defaultWallet:"\u6A19\u6E96\u306E\u30A6\u30A9\u30EC\u30C3\u30C8",otherWallet:"\u307B\u304B\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3092\u9078\u3076",openWallet:"\u30A6\u30A9\u30EC\u30C3\u30C8\u3092\u958B\u304F",sent:"\u652F\u6255\u3044\u307E\u3057\u305F\u3002Zap\u304C\u5C4A\u304F\u306E\u3092\u5F85\u3063\u3066\u3044\u307E\u3059...",arrived:"Zap\u304C\u5C4A\u304D\u307E\u3057\u305F",errors:{noPost:"Zap\u3059\u308B\u6295\u7A3F\u304C\u30EA\u30EC\u30FC\u306B\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",noRecipient:"\u3053\u306E\u30DA\u30FC\u30B8\u306B\u306FZap\u306E\u53D7\u53D6\u4EBA\u304C\u8A2D\u5B9A\u3055\u308C\u3066\u3044\u306A\u3044\u305F\u3081\u3001\u9001\u308A\u5148\u304C\u3042\u308A\u307E\u305B\u3093\u3002",relayUnreachable:"\u30EA\u30EC\u30FC\u306E\u60C5\u5831\u3092\u8AAD\u3081\u306A\u3044\u305F\u3081\u3001Zap\u306E\u9001\u308A\u5148\u304C\u5206\u304B\u308A\u307E\u305B\u3093\u3002",noRelayContact:"\u30EA\u30EC\u30FC\u304C\u7BA1\u7406\u8005\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u516C\u958B\u3057\u3066\u3044\u306A\u3044\u305F\u3081\u3001Zap\u306E\u9001\u308A\u5148\u304C\u3042\u308A\u307E\u305B\u3093\u3002",noProfile:"\u53D7\u53D6\u4EBA\u306E\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u304C\u30EA\u30EC\u30FC\u306B\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",noAddress:"\u53D7\u53D6\u4EBA\u304C\u30E9\u30A4\u30C8\u30CB\u30F3\u30B0\u30A2\u30C9\u30EC\u30B9\u3092\u8A2D\u5B9A\u3057\u3066\u3044\u306A\u3044\u305F\u3081\u3001Zap\u3092\u9001\u308C\u307E\u305B\u3093\u3002",walletUnreachable:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306B\u3064\u306A\u304C\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",zapsUnsupported:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306FZap\u306B\u5BFE\u5FDC\u3057\u3066\u3044\u307E\u305B\u3093\u3002",walletInvalid:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304B\u3089\u6B63\u3057\u3044\u5FDC\u7B54\u304C\u3042\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",walletRefused:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306B\u65AD\u3089\u308C\u307E\u3057\u305F\u3002",wrongAmount:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304B\u3089\u9055\u3046\u91D1\u984D\u306E\u30A4\u30F3\u30DC\u30A4\u30B9\u304C\u5C4A\u3044\u305F\u305F\u3081\u3001\u8868\u793A\u3057\u307E\u305B\u3093\u3002",notAZap:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304CZap\u3067\u306F\u306A\u3044\u901A\u5E38\u306E\u30A4\u30F3\u30DC\u30A4\u30B9\u3092\u8FD4\u3057\u305F\u305F\u3081\u3001\u8868\u793A\u3057\u307E\u305B\u3093\u3002",notSigned:"\u7F72\u540D\u3055\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u8A66\u3059\u304B\u3001\u533F\u540D\u3067\u9001\u3063\u3066\u304F\u3060\u3055\u3044\u3002",badSignature:"\u6B63\u3057\u3044\u7F72\u540D\u304C\u8FD4\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002"},unknownError:"\u3046\u307E\u304F\u3044\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u8A66\u3057\u3066\u304F\u3060\u3055\u3044\u3002"},Ca={en:Ra,ja:La};function st(n){let e=n?[n]:navigator.languages;for(let t of e){let i=t.toLowerCase().split("-")[0];if(i==="ja"||i==="en")return i}return"en"}var ee=n=>Ca[n];function Rt(n,e){if(n.length<=e)return n;let t=[...n];return t.length>e?`${t.slice(0,e-1).join("")}\u2026`:n}var nn=(n,e,t)=>n.length>e?`${n.slice(0,e-t-1)}\u2026${n.slice(-t)}`:n;function Re(n,e){if(!(n instanceof T))return e.unknownError;let t=e.errors[n.code];return n.detail?`${t} (${n.detail})`:t}var Pi="be1d89794bf92de5dd64c1e60f6a2c70c140abac9932418fee30c5c637fe9479",ls=new Set([Pi,"79f00d3f5a19ec806189fcab03c1be4ff81d18ee4f653c88fac41fe03570f432","f81611363554b64306467234d7396ec88455707633f54738f6c4683535098cd3","f819a63879ab06d51eafe069a0417f49ef58b374254011ad7b5cadc1159fa63d","8fe53b37518e3dbe9bab26d912292001d8b882de9456b7b08b615f912dc8bf4a","8b7cd4981e30ed2dd6b5ef1f816763453b282b3e44f41ef2a3da77ff5ef8d141","abd32a8bc530142cc04a23f9c07239dbbc6664f4f7eeceb8092c0e3530f94e9d","beeb48407a6f087ea8f76dc384a5d88c67ced9bd9fb0cdba90930210df3d92e7","00e43ba66facdb5bd6abe821b049af419f7762090a6c575fa3ef3513da5850ee","8576fd19bfe693cba6f0aee33b8427334306846ec61b65e2d617209e1c021046","6538925ebfb661f418d8c7d074bee2e8afd778701dd89070c2da936d571e55c3"]);var T=class extends Error{code;detail;constructor(e,t){super(t?`${e}: ${t}`:e),this.code=e,this.detail=t}},Pa=/^[0-9a-f]{64}$/i,Na=/^([a-z0-9._+-]+)@([a-z0-9-]+(?:\.[a-z0-9-]+)+(?::\d+)?)$/i,Ma=/(?:^|\.)(?:wallet|livingroom)ofsatoshi\.com$/i,hs=new Set;function fs(n){if(hs.has(n.callback)||n.nostrPubkey.toLowerCase()===Pi)return!0;try{return Ma.test(new URL(n.callback).hostname)}catch{return!1}}function us(n){hs.add(n.callback)}var Ia=90,_a=50,ds=n=>nn(n,Ia,_a);function Ct(n){let e=n.lud16?.match(Na);if(e){let[t,i,r]=e;return{url:`https://${r}/.well-known/lnurlp/${encodeURIComponent(i.toLowerCase())}`,label:ds(t)}}if(n.lud06)try{let{prefix:t,words:i}=ce.decode(n.lud06.toLowerCase(),2e3),r=new URL(new TextDecoder().decode(ce.fromWords(i)));if(t==="lnurl"&&r.protocol==="https:")return{url:r.href,label:ds(r.host)}}catch{}}var Oa=n=>ce.encode("lnurl",ce.toWords(new TextEncoder().encode(n)),2e3),rn=300*1e3,Lt=new Map,sn=new Map;function ps(n,e){let t=sn.get(n.url);if(t&&t.expiresAt>Date.now())return t.provider;let i=e?.getProvider(n.url,216e5);return i&&sn.set(n.url,{provider:i,expiresAt:Date.now()+rn}),i}function ms(n,e={}){let{force:t=!1,cache:i}=e;if(!t){let o=Lt.get(n.url);if(o&&o.expiresAt>Date.now())return o.provider;let a=i?.getProvider(n.url,216e5);if(a){let l=Promise.resolve(a),c=Date.now()+rn;return Lt.set(n.url,{provider:l,expiresAt:c}),sn.set(n.url,{provider:a,expiresAt:c}),l}}let r=Ba(n),s=Date.now()+rn;return Lt.set(n.url,{provider:r,expiresAt:s}),r.then(o=>{sn.set(n.url,{provider:o,expiresAt:Date.now()+rn}),i?.setProvider(n.url,o)},()=>{Lt.get(n.url)?.provider===r&&Lt.delete(n.url)}),r}async function Ba(n){let e=await ys(n.url),{callback:t,allowsNostr:i,nostrPubkey:r,minSendable:s,maxSendable:o,commentAllowed:a,metadata:l}=e;if(i!==!0||typeof r!="string"||!Pa.test(r))throw new T("zapsUnsupported");if(typeof t!="string"||!Ua(t))throw new T("walletInvalid");return{label:n.label,lnurl:Oa(n.url),callback:t,nostrPubkey:r.toLowerCase(),minMsats:Number(s)||1e3,maxMsats:Number(o)||1/0,commentAllowed:Number(a)||0,metadataHash:typeof l=="string"?await Da(l):void 0}}async function gs(n,e,t){let i=new URL(n.callback);i.searchParams.set("amount",String(t)),i.searchParams.set("nostr",JSON.stringify(e)),i.searchParams.set("lnurl",n.lnurl);let r=e.content;r&&r.length<=n.commentAllowed&&i.searchParams.set("comment",r);let{pr:s}=await ys(i.href);if(typeof s!="string")throw new T("walletInvalid");if(Mi(s)!==t)throw new T("wrongAmount");if(n.metadataHash&&Za(s)===n.metadataHash)throw new T("notAZap");return s}var Ha=21e6*1e8*1e3;function Mi(n){let e=za(n);return e!==void 0&&e<=Ha?e:void 0}function Za(n){let e=n.toLowerCase();if(!e.includes("1"))return;let t=ce.decodeUnsafe(e,!1);if(!t||!/^ln(?:bc|tb|bcrt)/.test(t.prefix))return;let{words:i}=t,r=i.length-104;for(let s=7;s+3<=r;){let o=i[s],a=i[s+1]<<5|i[s+2],l=s+3;if(s=l+a,s>r)return;if(o===23&&a===52){let c=ce.fromWordsUnsafe(i.slice(l,s));return c?.length===32?Wn.encode(c):void 0}}}async function Da(n){let e=globalThis.crypto?.subtle;if(e)try{let t=await e.digest("SHA-256",new TextEncoder().encode(n));return Wn.encode(new Uint8Array(t))}catch{return}}function za(n){let e=n.match(/^lnbc(\d+)([munp]?)1[02-9ac-hj-np-z]+$/i);if(!e)return;let t=BigInt(e[1]);switch(e[2].toLowerCase()){case"m":return Number(t*100000000n);case"u":return Number(t*100000n);case"n":return Number(t*100n);case"p":return t%10n===0n?Number(t/10n):void 0;default:return Number(t*100000000000n)}}function Ua(n){try{return new URL(n).protocol==="https:"}catch{return!1}}async function ys(n){let e;try{e=await(await fetch(n,{signal:AbortSignal.timeout(15e3),credentials:"omit"})).json()}catch{throw new T("walletUnreachable")}if(!e||typeof e!="object")throw new T("walletInvalid");let t=e;if(t.status==="ERROR")throw new T("walletRefused",typeof t.reason=="string"?t.reason.slice(0,200):void 0);return t}var K=(n,e)=>n.tags.find(t=>t[0]===e)?.[1];var $a=1440*60,on=({signer:n,recipient:e},t)=>e===t.pubkey&&(n===t.signer||ls.has(n));function bs(n){let{target:e,recipient:t,address:i=e.address,kind:r,msats:s,comment:o,relays:a,lnurl:l}=n,c=[["relays",...a],["amount",String(s)],["lnurl",l],["p",t]];return e.eventId&&c.push(["e",e.eventId]),i&&c.push(["a",i]),r!==void 0&&c.push(["k",String(r)]),{kind:9734,created_at:Math.floor(Date.now()/1e3),content:o,tags:c}}function ws(n){return cs({...n,tags:[...n.tags,["anon"]]},as())}async function xs(n,e,t){let i;try{i=await(e?e.signEvent(n,t):window.nostr?.signEvent(n))}catch{}if(!i||typeof i!="object")throw new T("notSigned");let{id:r,pubkey:s,created_at:o,kind:a,tags:l,content:c,sig:h}=i,f={id:r,pubkey:s,created_at:o,kind:a,tags:l,content:c,sig:h},u=!1;try{u=a===n.kind&&c===n.content&&JSON.stringify(l)===JSON.stringify(n.tags)&&qe(f)}catch{}if(!u)throw new T("badSignature");if(e?.pubkey&&s!==e.pubkey)throw new T("notSigned");return f}function vs(n,e){if(n.kind!==9735||n.created_at>Date.now()/1e3+$a)return;let t=K(n,"bolt11"),i=K(n,"description");if(!t||!i)return;let r=qa(i);if(!r)return;let s=Mi(t),o=K(r,"amount");if(!s||o!==void 0&&Number(o)!==s)return;let a=K(r,"e"),l=K(r,"a"),c=l!==void 0&&(l===e.address||l===e.strictAddress);if(e.type==="profile"&&e.address===void 0&&K(r,"p")===e.pubkey||e.type==="event"&&a===e.eventId||c)return{id:n.id,createdAt:n.created_at,signer:n.pubkey,recipient:K(r,"p"),sender:r.tags.some(f=>f[0]==="anon")?void 0:r.pubkey,comment:r.content.trim(),msats:s,invoice:t.toLowerCase(),zappedEventId:a,zappedAddress:l}}function qa(n){let e=n.replace(/[\u0000-\u001f]/g,t=>`\\u${t.charCodeAt(0).toString(16).padStart(4,"0")}`);for(let t of new Set([n,e]))try{let i=JSON.parse(t),r=typeof i=="string"?JSON.parse(i):i;if(r.kind===9734&&qe(r))return r}catch{}}function Es(n){let e=n.tags.filter(i=>i[0]==="zap"&&/^[0-9a-f]{64}$/.test(i[1]??"")),t=e.some(i=>i[3]);return e.filter(i=>!t||Number(i[3])>0).map(i=>({pubkey:i[1],relay:i[2]||void 0}))}var Ii=600,ot=class{#e;#i;#n;#t;#r;#a;#o=new Set;#s=[];#c=new AbortController;#l=Math.floor(Date.now()/1e3);#d=1/0;#f=!1;#p;#m=!1;#g;constructor(e,t,i,r,s){if(this.#e=e,this.#i=t.then(o=>this.#n=o),this.#i.catch(()=>{}),this.#a=r,s){let o=[...s.receipts].sort((h,f)=>f.createdAt-h.createdAt);for(let h of o){if(this.#o.has(h.id))continue;let f=`${h.signer} ${h.invoice}`;this.#o.add(h.id),this.#o.add(f),this.#s.push(h)}let a=new Set(s.relays);this.#r={relays:a,until:s.until,isDone:s.isDone,readAt:s.cachedAt};let l=i.filter(h=>a.has(h)),c=i.filter(h=>!a.has(h));this.#t=[],l.length>0&&this.#t.push(this.#u(this.#r,l)),c.length>0||this.#t.length===0?this.#t.push({relays:c.length>0?c:i,hasAnswered:!1,isDone:!1}):this.#d=s.isDone?-1/0:s.until??1/0}else this.#t=[{relays:i,hasAnswered:!1,isDone:!1}]}#u({until:e,isDone:t,readAt:i},r){return{relays:r,until:e,isDone:t,readAt:i,complete:r,hasAnswered:!0}}get#w(){return this.#t.flatMap(({relays:e})=>e)}addRelays(e){let t=this.#w,i=e.filter(a=>!t.includes(a));if(i.length===0||this.#c.signal.aborted)return!1;let r=this.#r,s=r?i.filter(a=>r.relays.has(a)):[],o=r?i.filter(a=>!r.relays.has(a)):i;if(s.length>0&&r&&this.#t.push(this.#u(r,s)),o.length>0){let a={relays:o,hasAnswered:!1,isDone:!1};this.#t.push(a),this.#f&&this.#n&&this.#b(a,this.#n)}return this.#p&&this.listen(),o.length>0||s.length>0&&!r.isDone}snapshot(){let e=this.#t.filter(({hasAnswered:a})=>a);if(e.length===0)return;let t=[...this.#s].sort((a,l)=>l.createdAt-a.createdAt),i=[...new Set(e.flatMap(({complete:a=[]})=>a))],r={relays:i,isPartial:this.#w.some(a=>!i.includes(a)),cachedAt:Math.min(...e.map(({readAt:a=0})=>a))};if(t.length>20){let a=t.slice(0,20),l=this.#t.filter(({hasAnswered:h,isDone:f})=>h&&!f),c=Math.max(a[19].createdAt,...l.map(({until:h=1/0})=>h));return{receipts:a,isDone:!1,...Number.isFinite(c)?{until:c}:{},...r}}let s=this.#t.every(a=>a.isDone),o=s||!Number.isFinite(this.#d)?void 0:this.#d;return{receipts:t,isDone:s,...o!==void 0?{until:o}:{},...r}}async loadMore(){this.#f=!0;let e=await this.#i,t=({until:i=1/0})=>i;for(;;){let i=this.#t.filter(({isDone:c})=>!c);if(i.length===0)return"end";let r=Math.max(...i.map(t));if(r<this.#d)return this.#d=r,"more";let s=i.filter(c=>t(c)===r),o=c=>Promise.all(c.map(h=>h.loading??this.#b(h,e))),a=await o(s);if(this.#c.signal.aborted)return"end";let l=s.filter((c,h)=>!a[h]);if(l.length>0&&l.length===s.length){let c=await o(i.filter(u=>!s.includes(u))),h=l.some(({hasAnswered:u})=>u),f=this.#t.some(({hasAnswered:u})=>u);if(this.#c.signal.aborted)return"end";if(!c.some(Boolean)&&(h||!f))return"unreachable"}for(let c of l)c.isDone=!0,c.complete=[]}}#b(e,t){return e.loading=this.#h(e,t).finally(()=>e.loading=void 0),e.loading}async#h(e,{receiptFilter:t}){let{relays:i,until:r}=e,s=new Map,o=!1,a=Date.now(),l=[],c=!1,h,f=()=>{},u=new Promise(x=>f=()=>x(!0)),p=()=>{c&&s.size>=20&&f()},m=this.#e.collect(i,{...t,limit:20,until:r},x=>{s.set(x.id,x.created_at),o=this.#x(x)||o,p()},{timeoutMs:8e3,signal:this.#c.signal,onAnswer:x=>{l.push(x),h??=setTimeout(()=>{c=!0,p()},2e3)}}),g=await Promise.race([m,u]);if(clearTimeout(h),!g)return!1;if(e.hasAnswered=!0,e.readAt??=a,e.complete=e.complete?.filter(x=>l.includes(x))??[...l],s.size<20)return e.isDone=!0,!0;let b=[...s.values()].sort((x,S)=>S-x)[19];return e.until=o||b!==r?b:b-1,!0}#y(e){return this.#g?{kinds:[9735],"#p":[this.#g]}:e.receiptFilter}get isListening(){return this.#m}listen({reconnect:e=!1,since:t}={}){if(this.#c.signal.aborted)return;if(this.#m=!0,!this.#n){this.#i.then(()=>{this.#m&&this.listen({reconnect:e,since:t})}).catch(()=>{});return}this.#p?.(),e&&!this.#t.some(({loading:r})=>r)&&this.#e.disconnect(this.#w);let i=this.#y(this.#n);this.#p=this.#e.subscribe(this.#w,{...i,since:t??this.#l-Ii},r=>this.#x(r))}expectFrom(e){if(e===this.#g)return;let t=this.#n,i=t&&this.#y(t);this.#g=e,!(this.#p&&Wa(i,this.#y(t)))&&this.listen()}stopListening(){this.#g=void 0,this.#m=!1,this.#p?.(),this.#p=void 0}close(){this.#c.abort(),this.stopListening()}#x(e){if(!this.#n||this.#c.signal.aborted||this.#o.has(e.id))return!1;this.#o.add(e.id);let t=vs(e,this.#n);if(!t)return!0;let i=`${t.signer} ${t.invoice}`;return this.#o.has(i)||(this.#s.push(t),this.#a(t)),this.#o.add(i),!0}};function Wa(n,e){let t=i=>JSON.stringify(Object.entries(i).sort().map(([r,s])=>[r,Array.isArray(s)?[...s].sort():s]));return t(n)===t(e)}async function ja(n,e,t,i){return t.length===0||!await Ka(n,e,t,i)?de:t.some(r=>de.includes(r))?t:[...t,de[0]]}function Ka(n,e,t,i){if(i.aborted)return Promise.resolve(!1);let r={kinds:[9735],"#p":[e],limit:1},s=new AbortController,o=()=>s.abort();return i.addEventListener("abort",o),new Promise(a=>{let l=t.map(async c=>{!await n.collect([c],r,()=>{},{timeoutMs:3e3,signal:s.signal})||s.signal.aborted||(a(!0),o())});Promise.all(l).then(()=>{i.removeEventListener("abort",o),a(!1)})})}var an=class{#e;#i;#n;#t;#r;#a=!1;constructor(e,t,i){this.#e=e,this.#i=i,this.#r=Promise.resolve(t),i.addEventListener("abort",()=>this.#t?.abort.abort())}setInbox(e,t){this.#n={recipient:e,relays:t},this.#o()}prepare(){this.#a=!0,this.#o()}reset(){this.#t?.abort.abort(),this.#t=void 0}async relays(){let e,t;do e=this.#r,t=await e;while(e!==this.#r);return t}#o(){if(!this.#a||!this.#n||this.#i.aborted)return;let{recipient:e,relays:t}=this.#n,i=[e,...t].join(" ");if(this.#t?.key===i)return;this.#t?.abort.abort();let r=new AbortController;this.#t={key:i,abort:r},this.#r=ja(this.#e,e,t,r.signal)}};var Ga=typeof document>"u"?void 0:document.currentScript?.src,_i=0;async function As(){try{return await import(Ya(Xa(Ga,"")))}catch(n){throw _i++,n}}var Ya=n=>_i?`${n}?${_i}`:n;function Xa(n,e){let{origin:t,hostname:i}=new URL(n||"https://cdn.jsdelivr.net"),r=`anyzap@${e}/dist/login.js`;return i.endsWith(".jsdelivr.net")?`${t}/npm/${r}`:i==="unpkg.com"?`${t}/${r}`:new URL("login.js",n).href}var Eh=new TextDecoder("utf-8"),Ja=new TextEncoder;function ct(n){try{n.indexOf("://")===-1&&(n="wss://"+n);let e=new URL(n);return e.protocol==="http:"?e.protocol="ws:":e.protocol==="https:"&&(e.protocol="wss:"),e.pathname=e.pathname.replace(/\/+/g,"/"),e.pathname.endsWith("/")&&(e.pathname=e.pathname.slice(0,-1)),(e.port==="80"&&e.protocol==="ws:"||e.port==="443"&&e.protocol==="wss:")&&(e.port=""),e.searchParams.sort(),e.hash="",e.toString()}catch{throw new Error(`Invalid URL: ${n}`)}}function Qa(n){if(n.length!==64)return!1;for(let e=0;e<64;e++){let t=n.charCodeAt(e);if(isNaN(t)||t<48||t>102||t>57&&t<97)return!1}return!0}var at=Symbol("verified"),ec=n=>n instanceof Object;function tc(n){if(!ec(n)||typeof n.kind!="number"||typeof n.content!="string"||typeof n.created_at!="number"||typeof n.pubkey!="string"||!Qa(n.pubkey)||!Array.isArray(n.tags))return!1;for(let e=0;e<n.tags.length;e++){let t=n.tags[e];if(!Array.isArray(t))return!1;for(let i=0;i<t.length;i++)if(typeof t[i]!="string")return!1}return!0}var nc=class{generateSecretKey(){return he.utils.randomSecretKey()}getPublicKey(n){return H(he.getPublicKey(n))}finalizeEvent(n,e){let t=n;return t.pubkey=H(he.getPublicKey(e)),t.id=Oi(t),t.sig=H(he.sign(z(Oi(t)),e)),t[at]=!0,t}verifyEvent(n){if(typeof n[at]=="boolean")return n[at];try{let e=Oi(n);if(e!==n.id)return n[at]=!1,!1;let t=he.verify(z(n.sig),z(e),z(n.pubkey));return n[at]=t,t}catch{return n[at]=!1,!1}}};function ic(n){if(!tc(n))throw new Error("can't serialize event with wrong or missing properties");return JSON.stringify([0,n.pubkey,n.created_at,n.kind,n.tags,n.content])}function Oi(n){let e=ze(Ja.encode(ic(n)));return H(e)}var cn=new nc,Sh=cn.generateSecretKey,kh=cn.getPublicKey,Th=cn.finalizeEvent,rc=cn.verifyEvent,sc=22242;function oc(n,e){if(n.ids&&n.ids.indexOf(e.id)===-1||n.kinds&&n.kinds.indexOf(e.kind)===-1||n.authors&&n.authors.indexOf(e.pubkey)===-1)return!1;for(let t in n)if(t[0]==="#"){let i=t.slice(1),r=n[`#${i}`];if(r&&!e.tags.find(([s,o])=>s===t.slice(1)&&r.indexOf(o)!==-1))return!1}return!(n.since&&e.created_at<n.since||n.until&&e.created_at>n.until)}function ac(n,e){for(let t=0;t<n.length;t++)if(oc(n[t],e))return!0;return!1}function cc(n,e){let t=e.length+3,i=n.indexOf(`"${e}":`)+t,r=n.slice(i).indexOf('"')+i+1;return n.slice(r,r+64)}function lc(n){let e=n.slice(0,22).indexOf('"EVENT"');if(e===-1)return null;let t=n.slice(e+7+1).indexOf('"');if(t===-1)return null;let i=e+7+1+t,r=n.slice(i+1,80).indexOf('"');if(r===-1)return null;let s=i+1+r;return n.slice(i+1,s)}function dc(n,e){return{kind:sc,created_at:Math.floor(Date.now()/1e3),tags:[["relay",n],["challenge",e]],content:""}}var Bi=class extends Error{constructor(n,e){super(`Tried to send message '${n} on a closed connection to ${e}.`),this.name="SendingOnClosedConnection"}},Ss=class{url;_connected=!1;onclose=null;onnotice=n=>console.debug(`NOTICE from ${this.url}: ${n}`);onauth;baseEoseTimeout=4400;publishTimeout=4400;pingFrequency=29e3;pingTimeout=2e4;resubscribeBackoff=[1e4,1e4,1e4,2e4,2e4,3e4,6e4];openSubs=new Map;enablePing;enableReconnect;idleTimeout=0;idleSince=Date.now();ongoingOperations=0;reconnectTimeoutHandle;pingIntervalHandle;reconnectAttempts=0;skipReconnection=!1;idleTimeoutHandle;connectionPromise;openCountRequests=new Map;openEventPublishes=new Map;ws;challenge;authPromise;serial=0;verifyEvent;_WebSocket;constructor(n,e){this.url=ct(n),this.verifyEvent=e.verifyEvent,this._WebSocket=e.websocketImplementation||WebSocket,this.enablePing=e.enablePing,this.enableReconnect=e.enableReconnect||!1,e.idleTimeout&&(this.idleTimeout=e.idleTimeout)}static async connect(n,e){let t=new Ss(n,e);return await t.connect(e),t}closeAllSubscriptions(n){for(let[e,t]of this.openSubs)t.close(n);this.openSubs.clear();for(let[e,t]of this.openEventPublishes)t.reject(new Error(n));this.openEventPublishes.clear();for(let[e,t]of this.openCountRequests)t.reject(new Error(n));this.openCountRequests.clear()}get connected(){return this._connected}clearIdleTimeout(){this.idleTimeoutHandle&&(clearTimeout(this.idleTimeoutHandle),this.idleTimeoutHandle=void 0)}scheduleIdleClose(){this.clearIdleTimeout(),this.idleTimeout>0&&(this.idleTimeoutHandle=setTimeout(()=>{this.ongoingOperations===0&&this.idleSince&&this.close()},this.idleTimeout))}async reconnect(){let n=this.resubscribeBackoff[Math.min(this.reconnectAttempts,this.resubscribeBackoff.length-1)];this.reconnectAttempts++,this.reconnectTimeoutHandle=setTimeout(async()=>{try{await this.connect()}catch{}},n)}handleHardClose(n){this.ws&&(this.ws.onopen=null,this.ws.onerror=null,this.ws.onclose=null),this.pingIntervalHandle&&(clearInterval(this.pingIntervalHandle),this.pingIntervalHandle=void 0),this._connected=!1,this.connectionPromise=void 0,this.idleSince=void 0,this.clearIdleTimeout(),this.enableReconnect&&!this.skipReconnection?this.reconnect():(this.onclose?.(),this.closeAllSubscriptions(n))}async connect(n){let e;return this.connectionPromise?this.connectionPromise:(this.challenge=void 0,this.authPromise=void 0,this.skipReconnection=!1,this.connectionPromise=new Promise((t,i)=>{n?.timeout&&(e=setTimeout(()=>{i("connection timed out"),this.connectionPromise=void 0,this.reconnectAttempts===0&&(this.skipReconnection=!0),this.ws?.close?.(),this.handleHardClose("relay connection timed out")},n.timeout)),n?.abort&&(n.abort.onabort=i);try{this.ws=new this._WebSocket(this.url)}catch(r){clearTimeout(e),i(r);return}this.ws.onopen=()=>{this.reconnectTimeoutHandle&&(clearTimeout(this.reconnectTimeoutHandle),this.reconnectTimeoutHandle=void 0),clearTimeout(e),this._connected=!0;let r=this.reconnectAttempts>0;this.reconnectAttempts=0;for(let s of this.openSubs.values()){s.eosed=!1;let o=r?s.lastEmitted:void 0,a;if(o!==void 0){a=s.filters.map(c=>c.since),s.filters=s.filters.map(c=>({...c}));let l=Math.min(Math.floor(Date.now()/1e3),o);for(let c of s.filters)c.since=l}if(s.fire(),a)for(let l=0;l<s.filters.length;l++){let c=a[l];c===void 0?delete s.filters[l].since:s.filters[l].since=c}}this.enablePing&&(this.pingIntervalHandle=setInterval(()=>this.pingpong(),this.pingFrequency)),t()},this.ws.onerror=()=>{clearTimeout(e),i("connection failed"),this.connectionPromise=void 0,this.reconnectAttempts===0&&(this.skipReconnection=!0),this.ws?.close?.(),this.handleHardClose("relay connection failed")},this.ws.onclose=r=>{clearTimeout(e),i(r.message||"websocket closed"),this.handleHardClose("relay connection closed")},this.ws.onmessage=this._onmessage.bind(this)}),this.connectionPromise)}waitForPingPong(){return new Promise(n=>{this.ws.once("pong",()=>n(!0)),this.ws.ping()})}waitForDummyReq(){return new Promise((n,e)=>{if(!this.connectionPromise)return e(new Error(`no connection to ${this.url}, can't ping`));try{let t=this.subscribe([{ids:["aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"],limit:1}],{label:"<forced-ping>",oneose:()=>{n(!0),t.close()},onclose(){n(!0)},eoseTimeout:this.pingTimeout+1e3})}catch(t){e(t)}})}async pingpong(){this.ws?.readyState===1&&(await Promise.any([this.ws&&this.ws.ping&&this.ws.once?this.waitForPingPong():this.waitForDummyReq(),new Promise(e=>setTimeout(()=>e(!1),this.pingTimeout))])||this.ws?.readyState===this._WebSocket.OPEN&&this.ws?.close())}async send(n){if(!this.connectionPromise)throw new Bi(n,this.url);this.connectionPromise.then(()=>{this.ws?.send(n)})}async auth(n){let e=this.challenge;if(!e)throw new Error("can't perform auth, no challenge was received");if(this.authPromise)return this.authPromise;let t=new Promise(async(i,r)=>{try{let s=await n(dc(this.url,e)),o=setTimeout(()=>{let a=this.openEventPublishes.get(s.id);a&&(a.reject(new Error("auth timed out")),this.openEventPublishes.delete(s.id))},this.publishTimeout);this.openEventPublishes.set(s.id,{resolve:i,reject:r,timeout:o});try{await this.send('["AUTH",'+JSON.stringify(s)+"]")}catch(a){throw clearTimeout(o),this.openEventPublishes.delete(s.id),a}}catch(s){r(s)}});return t.catch(()=>{this.authPromise===t&&(this.authPromise=void 0)}),this.authPromise=t,t}async publish(n){this.idleSince=void 0,this.clearIdleTimeout(),this.ongoingOperations++;let e=new Promise((t,i)=>{let r=setTimeout(()=>{let s=this.openEventPublishes.get(n.id);s&&(s.reject(new Error("publish timed out")),this.openEventPublishes.delete(n.id))},this.publishTimeout);this.openEventPublishes.set(n.id,{resolve:t,reject:i,timeout:r})});try{await this.send('["EVENT",'+JSON.stringify(n)+"]")}catch(t){let i=this.openEventPublishes.get(n.id);i&&(i.reject(t),this.openEventPublishes.delete(n.id))}return this.ongoingOperations--,this.ongoingOperations===0&&(this.idleSince=Date.now(),this.scheduleIdleClose()),e}async count(n,e){return(await this.countWithHLL(n,e)).count}async countWithHLL(n,e){this.serial++;let t=e?.id||"count:"+this.serial,i=new Promise((r,s)=>{this.openCountRequests.set(t,{resolve:r,reject:s})});try{await this.send('["COUNT","'+t+'",'+JSON.stringify(n).substring(1))}catch(r){let s=this.openCountRequests.get(t);s&&(s.reject(r),this.openCountRequests.delete(t))}return i}subscribe(n,e){e.label!=="<forced-ping>"&&(this.idleSince=void 0,this.clearIdleTimeout(),this.ongoingOperations++);let t=this.prepareSubscription(n,e);return t.fire(),e.abort&&(e.abort.onabort=()=>t.close(String(e.abort.reason||"<aborted>"))),t}prepareSubscription(n,e){this.serial++;let t=e.id||(e.label?e.label+":":"sub:")+this.serial,i=new hc(this,t,n,e);return this.openSubs.set(t,i),i}close(){this.skipReconnection=!0,this.reconnectTimeoutHandle&&(clearTimeout(this.reconnectTimeoutHandle),this.reconnectTimeoutHandle=void 0),this.pingIntervalHandle&&(clearInterval(this.pingIntervalHandle),this.pingIntervalHandle=void 0),this.closeAllSubscriptions("relay connection closed by us"),this._connected=!1,this.connectionPromise=void 0,this.idleSince=void 0,this.clearIdleTimeout(),this.onclose?.(),this.ws&&(this.ws.onopen=null,this.ws.onerror=null,this.ws.onclose=null,this.ws.readyState!==this._WebSocket.CLOSING&&this.ws.readyState!==this._WebSocket.CLOSED&&this.ws.close())}_onmessage(n){let e=n.data;if(!e)return;let t=lc(e);if(t){let i=this.openSubs.get(t);if(!i)return;let r=cc(e,"id"),s=i.alreadyHaveEvent?.(r);if(i.receivedEvent?.(this,r),s)return}try{let i=JSON.parse(e);switch(i[0]){case"EVENT":{let r=this.openSubs.get(i[1]),s=i[2];ac(r.filters,s)&&this.verifyEvent(s,this.url)?((!r.lastEmitted||r.lastEmitted<s.created_at)&&(r.lastEmitted=s.created_at),r.onevent(s)):r.oninvalidevent?.(s);return}case"COUNT":{let r=i[1],s=i[2],o=this.openCountRequests.get(r);o&&(o.resolve(s),this.openCountRequests.delete(r));return}case"EOSE":{let r=this.openSubs.get(i[1]);if(!r)return;r.receivedEose();return}case"OK":{let r=i[1],s=i[2],o=i[3],a=this.openEventPublishes.get(r);a&&(clearTimeout(a.timeout),s?a.resolve(o):a.reject(new Error(o)),this.openEventPublishes.delete(r));return}case"CLOSED":{let r=i[1],s=this.openSubs.get(r);if(!s){let o=this.openCountRequests.get(r);o&&(o.reject(new Error(i[2])),this.openCountRequests.delete(r));return}s.closed=!0,s.close(i[2]);return}case"NOTICE":{this.onnotice(i[1]);return}case"AUTH":{this.challenge=i[1],this.onauth&&this.auth(this.onauth).catch(r=>{r instanceof Bi||console.warn("automatic auth failed:",r)});return}default:{this.openSubs.get(i[1])?.oncustom?.(i);return}}}catch(i){try{let[r,s,o]=JSON.parse(e);console.warn(`[nostr] relay ${this.url} error processing message:`,i,o)}catch{console.warn(`[nostr] relay ${this.url} error processing message:`,i)}return}}},hc=class{relay;id;lastEmitted;closed=!1;eosed=!1;filters;alreadyHaveEvent;receivedEvent;onevent;oninvalidevent;oneose;onclose;oncustom;eoseTimeout;eoseTimeoutHandle;constructor(n,e,t,i){if(t.length===0)throw new Error("subscription can't be created with zero filters");this.relay=n,this.filters=t,this.id=e,this.alreadyHaveEvent=i.alreadyHaveEvent,this.receivedEvent=i.receivedEvent,this.eoseTimeout=i.eoseTimeout||n.baseEoseTimeout,this.oneose=i.oneose,this.onclose=i.onclose,this.oninvalidevent=i.oninvalidevent,this.onevent=i.onevent||(r=>{console.warn(`onevent() callback not defined for subscription '${this.id}' in relay ${this.relay.url}. event received:`,r)})}fire(){this.relay.send('["REQ","'+this.id+'",'+JSON.stringify(this.filters).substring(1)).catch(()=>{clearTimeout(this.eoseTimeoutHandle),this.close("relay connection closed")}),this.eoseTimeoutHandle=setTimeout(this.receivedEose.bind(this),this.eoseTimeout)}receivedEose(){this.eosed||(clearTimeout(this.eoseTimeoutHandle),this.eosed=!0,this.oneose?.())}close(n="closed by caller"){!this.closed&&this.relay.connected&&(this.relay.send('["CLOSE",'+JSON.stringify(this.id)+"]").catch(e=>{e instanceof Bi||console.warn("sending CLOSE failed:",e)}),this.closed=!0),this.relay.openSubs.delete(this.id),this.id.startsWith("<forced-ping>")||(this.relay.ongoingOperations--,this.relay.ongoingOperations===0&&(this.relay.idleSince=Date.now(),this.relay.scheduleIdleClose())),this.onclose?.(n)}},Ce=256,fc=Ce*2,Rh=new TextEncoder;function uc(n,e){switch(e){case"reactions":return{"#e":[n],kinds:[7]};case"reposts":return{"#e":[n],kinds:[6]};case"quotes":return{"#q":[n],kinds:[1,1111]};case"replies":return{"#e":[n],kinds:[1]};case"comments":return{"#E":[n],kinds:[1111]};case"followers":return{"#p":[n],kinds:[3]}}}function pc(){return new Uint8Array(Ce)}function mc(n){if(n.length!==fc||!/^[0-9a-f]+$/.test(n))return;let e=new Uint8Array(Ce);for(let t=0;t<Ce;t++)e[t]=parseInt(n.slice(t*2,t*2+2),16);return e}function gc(n){if(n.length!==Ce)throw new Error(`invalid number of registers ${n.length}`);let e="";for(let t=0;t<Ce;t++)e+=n[t].toString(16).padStart(2,"0");return e}function yc(n,e){if(n.length===0&&(n=pc()),n.length!==Ce)throw new Error(`invalid number of registers ${n.length}`);if(e.length!==Ce)throw new Error(`invalid number of registers ${e.length}`);for(let t=0;t<Ce;t++)e[t]>n[t]&&(n[t]=e[t]);return n}var bc=class{relays=new Map;seenOn=new Map;trackRelays=!1;verifyEvent;enablePing;enableReconnect;idleTimeout=2e4;automaticallyAuth;onRelayConnectionFailure;onRelayConnectionSuccess;allowConnectingToRelay;maxWaitForConnection;_WebSocket;constructor(n){this.verifyEvent=n.verifyEvent,this._WebSocket=n.websocketImplementation,this.enablePing=n.enablePing,this.enableReconnect=n.enableReconnect||!1,n.idleTimeout&&(this.idleTimeout=n.idleTimeout),this.automaticallyAuth=n.automaticallyAuth,this.onRelayConnectionFailure=n.onRelayConnectionFailure,this.onRelayConnectionSuccess=n.onRelayConnectionSuccess,this.allowConnectingToRelay=n.allowConnectingToRelay,this.maxWaitForConnection=n.maxWaitForConnection||3e3}async ensureRelay(n,e){n=ct(n);let t=this.relays.get(n);if(t||(t=new Ss(n,{verifyEvent:this.verifyEvent,websocketImplementation:this._WebSocket,enablePing:this.enablePing,enableReconnect:this.enableReconnect,idleTimeout:this.idleTimeout}),t.onclose=()=>{this.relays.delete(n)},this.relays.set(n,t)),this.automaticallyAuth){let i=this.automaticallyAuth(n);i&&(t.onauth=i)}try{await t.connect({timeout:e?.connectionTimeout,abort:e?.abort})}catch(i){throw this.relays.delete(n),i}return t}close(n){n.map(ct).forEach(e=>{this.relays.get(e)?.close(),this.relays.delete(e)})}subscribe(n,e,t){let i=[],r=[];for(let s=0;s<n.length;s++){let o=ct(n[s]);i.find(a=>a.url===o)||r.indexOf(o)===-1&&(r.push(o),i.push({url:o,filter:e}))}return this.subscribeMap(i,t)}subscribeMany(n,e,t){return this.subscribe(n,e,t)}subscribeMap(n,e){let t=new Map;for(let p of n){let{url:m,filter:g}=p;t.has(m)||t.set(m,[]),t.get(m).push(g)}let i=Array.from(t.entries()).map(([p,m])=>({url:p,filters:m}));this.trackRelays&&(e.receivedEvent=(p,m)=>{let g=this.seenOn.get(m);g||(g=new Set,this.seenOn.set(m,g)),g.add(p)});let r=new Set,s=[],o=[],a=p=>{o[p]||(o[p]=!0,o.filter(m=>m).length===i.length&&(e.oneose?.(),a=()=>{}))},l=[],c=(p,m,g)=>{l[p]||(a(p),l[p]={url:m,reason:g},l.filter(b=>b).length===i.length&&(e.onclose?.(l),c=()=>{}))},h=p=>e.alreadyHaveEvent?.(p)?!0:r.has(p),f=function(p){r.add(p.id),e.onevent?.call(this,p)},u=Promise.all(i.map(async({url:p,filters:m},g)=>{if(this.allowConnectingToRelay?.(p,["read",m])===!1){c(g,p,"connection skipped by allowConnectingToRelay");return}let b;try{b=await this.ensureRelay(p,{connectionTimeout:this.maxWaitForConnection<(e.maxWait||0)?Math.max(e.maxWait*.8,e.maxWait-1e3):this.maxWaitForConnection,abort:e.abort})}catch(S){this.onRelayConnectionFailure?.(p),c(g,p,S?.message||String(S));return}this.onRelayConnectionSuccess?.(p);let x=b.subscribe(m,{...e,oneose:()=>a(g),onclose:S=>{S.startsWith("auth-required: ")&&e.onauth?b.auth(e.onauth).then(()=>{b.subscribe(m,{...e,oneose:()=>a(g),onclose:_=>{c(g,p,_)},onevent:e.onevent&&f,alreadyHaveEvent:h,eoseTimeout:e.maxWait,abort:e.abort})}).catch(_=>{c(g,p,`auth was required and attempted, but failed with: ${_}`)}):c(g,p,S)},onevent:e.onevent&&f,alreadyHaveEvent:h,eoseTimeout:e.maxWait,abort:e.abort});s.push(x)}));return{async close(p){await u,s.forEach(m=>{m.close(p)})}}}subscribeEose(n,e,t){let i;return i=this.subscribe(n,e,{...t,oneose(){let r="closed automatically on eose";i?i.close(r):t.onclose?.(n.map(s=>({url:s,reason:r})))}}),i}subscribeManyEose(n,e,t){return this.subscribeEose(n,e,t)}async querySync(n,e,t){return new Promise(async i=>{let r=[];this.subscribeEose(n,e,{...t,onevent(s){r.push(s)},onclose(s){i(r)}})})}async get(n,e,t){e.limit=1;let i=await this.querySync(n,e,t);return i.sort((r,s)=>s.created_at-r.created_at),i[0]||null}async countMany(n,e,t,i){let r=uc(e,t),s=[];for(let c=0;c<n.length;c++){let h=ct(n[c]);s.indexOf(h)===-1&&s.push(h)}let o=await Promise.all(s.map(async c=>{if(this.allowConnectingToRelay?.(c,["read",[r]])===!1)return null;let h;try{h=await this.ensureRelay(c,{connectionTimeout:this.maxWaitForConnection<(i?.maxWait||0)?Math.max(i.maxWait*.8,i.maxWait-1e3):this.maxWaitForConnection,abort:i?.abort})}catch{return this.onRelayConnectionFailure?.(c),null}return this.onRelayConnectionSuccess?.(c),h.countWithHLL([r],{id:i?.id}).catch(()=>null)})),a=0,l;for(let c of o){if(!c||(c.count>a&&(a=c.count),!c.hll||c.hll.length!==512))continue;let h=mc(c.hll);h&&(l=yc(l||new Uint8Array(0),h))}return l?{count:a,hll:gc(l)}:{count:a}}publish(n,e,t){return n.map(ct).map(async(i,r,s)=>{if(s.indexOf(i)!==r)return Promise.reject("duplicate url");if(this.allowConnectingToRelay?.(i,["write",e])===!1)return Promise.reject("connection skipped by allowConnectingToRelay");let o;try{o=await this.ensureRelay(i,{connectionTimeout:this.maxWaitForConnection<(t?.maxWait||0)?Math.max(t.maxWait*.8,t.maxWait-1e3):this.maxWaitForConnection,abort:t?.abort})}catch(a){return this.onRelayConnectionFailure?.(i),Promise.reject("connection failure: "+String(a))}return o.publish(e).catch(async a=>{if(a instanceof Error&&a.message.startsWith("auth-required: ")&&t?.onauth)return await o.auth(t.onauth),o.publish(e);throw a}).then(a=>{if(this.trackRelays){let l=this.seenOn.get(e.id);l||(l=new Set,this.seenOn.set(e.id,l)),l.add(o)}return a})})}listConnectionStatus(){let n=new Map;return this.relays.forEach((e,t)=>n.set(t,e.connected)),n}destroy(){this.relays.forEach(n=>n.close()),this.relays=new Map}pruneIdleRelays(n=1e4){let e=[];for(let[t,i]of this.relays)i.idleSince&&Date.now()-i.idleSince>=n&&(this.relays.delete(t),e.push(t),i.close());return e}},ks;try{ks=WebSocket}catch{}var Ts=class extends bc{constructor(n){super({verifyEvent:rc,websocketImplementation:ks,maxWaitForConnection:3e3,...n})}};function Rs(n={}){let e=new Ts,t=n.idleDisconnectMs??5e3,i=new Map,r=new Map,s=c=>{let h=r.get(c);h!==void 0&&(clearTimeout(h),r.delete(c))},o=c=>{for(let h of new Set(c))s(h),i.set(h,(i.get(h)??0)+1)},a=c=>{let h=(i.get(c)??0)-1;if(h>0){i.set(c,h);return}i.delete(c),s(c),t<=0?e.close([c]):r.set(c,setTimeout(()=>{r.delete(c),(i.get(c)??0)===0&&e.close([c])},t))},l=c=>{for(let h of new Set(c))a(h)};return{collect(c,h,f,{timeoutMs:u,signal:p,onAnswer:m}){if(c.length===0||p?.aborted)return Promise.resolve(!1);let g=[...new Set(c)];return o(g),new Promise(b=>{let x=new Set,S=new Map,_=0,G=!1,E=!1,Y=D=>{let V=S.get(D);V&&(S.delete(D),V.close(),a(D))},M=D=>{if(!E){E=!0,clearTimeout(w),p?.removeEventListener("abort",q);for(let V of[...S.keys()])Y(V);b(D)}},q=()=>M(G),w=setTimeout(()=>M(G),u);p?.addEventListener("abort",q);for(let D of g){let V=!1;_++;let N=e.subscribe([D],h,{maxWait:u,alreadyHaveEvent:y=>x.has(y),onevent:y=>{E||(x.add(y.id),G=!0,f(y))},oneose:()=>queueMicrotask(()=>{if(!E){let y=V;Y(D),y||(G=!0,m?.(D))}--_===0&&M(G)}),onclose:()=>V=!0});S.set(D,N)}})},subscribe(c,h,f){if(c.length===0)return()=>{};let u=[...new Set(c)],p=!1;o(u);let m=e.subscribe(u,h,{onevent:g=>{p||f(g)}});return()=>{p||(p=!0,m.close(),l(u))}},disconnect(c){for(let h of c)s(h);e.close(c)}}}var xc=/^(localhost|.*\.(local|localhost|onion)|127\..*|10\..*|192\.168\..*|169\.254\..*|172\.(1[6-9]|2\d|3[01])\..*|\[.*\])$/;function Z(n,{publicOnly:e=!1}={}){let t=new Set;for(let i of n){let r;try{r=new URL(i.trim())}catch{continue}r.protocol!=="wss:"&&(e||r.protocol!=="ws:")||e&&xc.test(r.hostname)||(r.hash="",t.add(r.pathname==="/"&&!r.search?r.origin:r.href))}return[...t]}var Ec=50,Ac=200,Sc=100,Hi=300*1e3,kc=200,Tc=5,Rc=12,Lc=4;function Pe(n,e){return e?n.created_at!==e.created_at?n.created_at>e.created_at:n.id<e.id:!0}function Cc(n){let e={};try{let r=JSON.parse(n.content);r&&typeof r=="object"&&(e=r)}catch{}let t=r=>{let s=e[r];return typeof s=="string"&&s.trim()?s.trim():void 0},i=t("display_name")??t("name");return{name:i&&Rt(i.replace(/\s+/g," "),kc),picture:t("picture"),nip05:t("nip05"),lud16:t("lud16"),lud06:t("lud06")}}var Fe=n=>Ls(n,"read").slice(0,Tc),hn=n=>Ls(n,"write").slice(0,Lc),Ls=(n,e)=>Z(n.tags.filter(([t,i,r])=>t==="r"&&i&&r!==e).map(([,t])=>t),{publicOnly:!0});async function Cs(n,e,t,i){let r;return await n.collect(Z(t),{kinds:[10002],authors:[e]},s=>{Pe(s,r)&&(r=s)},i),r}var ln=class{#e=new Map;add(e,t){let i=this.#e.get(e)??new Set;return this.#e.set(e,i.add(t)),()=>{i.delete(t),i.size===0&&this.#e.get(e)===i&&this.#e.delete(e)}}call(e,t){for(let i of[...this.#e.get(e)??[]])i(t)}},dn=class{#e;#i;#n=new Map;#t=new Map;#r=new Set;#a=new ln;#o=new ln;#s=new Map;#c=new Map;#l=new Map;#d=new Map;#f=new Map;constructor(e,t){this.#e=e,this.#i=t}get(e){return this.#w(e),this.#n.get(e)?.profile}watch(e,t){let i=this.#a.add(e,t),r=this.get(e);return r&&t(r),i}watchRelayList(e,t){let i=this.#o.add(e,t),r=this.relayList(e);return r&&t(r),i}relayList(e){return this.#w(e),this.#t.get(e)}load(e,t=[],i={}){let{force:r=!1,fast:s=!1,preferRelays:o=!1}=i;this.#w(e);let a=this.#s.get(e);if(a){let l=this.#p(a,e,t,r,s);if(l)return l}else if(!r){let l=this.#m(e,s);if(l!==void 0)return Promise.resolve(l)}return this.#g(e,t,s,o)}#p({promise:e,batch:t},i,r,s,o){if(!t.started){o||t.thorough.add(i);for(let h of r)t.relays.add(h);return e}let a=t.thorough.has(i);if(s||!o&&!a)return;let l=t.preferRelays&&!a?[]:Je,c=new Set(Z([...l,...t.relays]));return Z(r).every(h=>c.has(h))?e:void 0}#m(e,t){let i=this.#n.has(e)||this.#t.has(e),r=this.#i&&i?216e5:Hi,s=t?Math.max(this.#c.get(e)??-1/0,this.#l.get(e)??-1/0):this.#l.get(e)??-1/0;if(Date.now()-s<r)return!0;let o=this.#d.get(e);if(o&&(t||o.thorough)&&Date.now()-o.at<Hi)return!1}#g(e,t,i,r){let s=r&&t.length>0,o=s?Z(t).sort().join(","):"",a=this.#b(o,s);a.pubkeys.add(e),i||a.thorough.add(e);for(let c of t)a.relays.add(c);let l=a.settled.finally(()=>{this.#s.get(e)?.batch===a&&this.#s.delete(e)}).then(c=>{let h=a.thorough.has(e);if(!c.has(e))return this.#u(e,h),!1;let f=Date.now();return this.#c.set(e,f),h&&this.#l.set(e,f),!0});return this.#s.set(e,{promise:l,batch:a}),l}#u(e,t){let i=Date.now(),r=this.#d.get(e);!t&&r?.thorough&&i-r.at<Hi||this.#d.set(e,{at:i,thorough:t})}#w(e){if(this.#r.has(e))return;this.#r.add(e);let t=this.#i?.getProfile(e);if(!(!t||Date.now()-t.cachedAt>=216e5)){if(t.profile){let i={id:t.profile.id,pubkey:e,created_at:t.profile.createdAt,kind:0,tags:[],content:"",sig:""};Pe(i,this.#n.get(e)?.event)&&this.#n.set(e,{event:i,profile:t.profile.value})}if(t.list){let i={id:t.list.id,pubkey:e,created_at:t.list.createdAt,kind:10002,tags:t.list.tags,content:"",sig:""};Pe(i,this.#t.get(e))&&this.#t.set(e,i)}this.#c.set(e,t.cachedAt),t.thorough&&this.#l.set(e,t.cachedAt)}}#b(e,t){let i=this.#f.get(e);if(i)return i;let r={key:e,pubkeys:new Set,thorough:new Set,relays:new Set,preferRelays:t,started:!1,settled:Promise.resolve(new Set)};return r.settled=new Promise(s=>setTimeout(s,Ec)).then(()=>(r.started=!0,this.#f.get(e)===r&&this.#f.delete(e),this.#h([...r.pubkeys],new Set(r.thorough),[...r.relays],r.preferRelays))),this.#f.set(e,r),r}async#h(e,t,i,r){let s=new Set,o=new Set,a=new Set,l=new Set,c,h=E=>{E.kind===0&&o.add(E.pubkey),E.kind===10002&&a.add(E.pubkey),this.#v(E),o.has(E.pubkey)&&(l.add(E.pubkey),c??=setTimeout(()=>{c=void 0,this.#x([...l],new Set),l.clear()},Sc))},f=()=>(clearTimeout(c),this.#x(e.filter(E=>o.has(E)||a.has(E)&&!this.#n.has(E)),t),o),u=new Set,p=[],m=e,g=Z([...Je,...i]);if(r&&i.length>0){let E=Z(i),Y=e.some(M=>t.has(M));await this.#y(E,e,!Y,h);for(let M of E)for(let q of e)s.add(`${M} ${q}`);if(m=e.filter(M=>!this.#n.has(M)||t.has(M)),m.length===0)return f();g=Z(Je.filter(M=>!E.includes(M)))}let b=E=>t.has(E)||!this.#n.has(E),x,S=()=>{x=void 0;let E=new Map;for(let M of m){if(!b(M))continue;let q=this.#t.get(M);for(let w of q?Fe(q):[])g.includes(w)||s.has(`${w} ${M}`)||E.set(w,[...E.get(w)??[],M])}let Y=[...E].sort((M,q)=>q[1].length-M[1].length);for(let[M,q]of Y)if(!(!u.has(M)&&u.size>=Rc)){u.add(M);for(let w of q)s.add(`${M} ${w}`);p.push(this.#e.collect([M],{kinds:[0,10002],authors:q},h,{timeoutMs:8e3}))}},_=()=>x??=setTimeout(S,Ac);m.some(E=>this.#t.has(E)&&b(E))&&_();let G=m.some(E=>t.has(E));return await this.#y(g,m,!G,E=>{h(E),E.kind===10002&&b(E.pubkey)&&_()}),clearTimeout(x),S(),await Promise.all(p),f()}async#y(e,t,i,r){if(e.length===0||t.length===0)return;let s=i?new AbortController:void 0,o,a=()=>{!s||o||!t.every(l=>this.#n.has(l))||(o=setTimeout(()=>s.abort(),300))};try{await this.#e.collect(e,{kinds:[0,10002],authors:t},l=>{r(l),a()},{timeoutMs:8e3,signal:s?.signal})}finally{clearTimeout(o)}}#x(e,t){if(!this.#i)return;let i=Date.now(),r=[];for(let s of e){let o=this.#n.get(s),a=this.#t.get(s);if(!o&&!a)continue;let l=i-(this.#l.get(s)??-1/0)<216e5;r.push([s,{...o?{profile:{id:o.event.id,createdAt:o.event.created_at,value:o.profile}}:{},...a?{list:{id:a.id,createdAt:a.created_at,tags:a.tags.filter(c=>c[0]==="r")}}:{},thorough:t.has(s)||l,cachedAt:i}])}this.#i.setProfiles(r)}idOf(e){return this.#w(e),this.#n.get(e)?.event.id}offer(e){if(!e||typeof e!="object"||e.kind!==0&&e.kind!==10002)return!1;let{id:t,pubkey:i,created_at:r,kind:s,tags:o,content:a,sig:l}=e,c={id:t,pubkey:i,created_at:r,kind:s,tags:o,content:a,sig:l};try{if(!qe(c))return!1}catch{return!1}return this.#v(c),!0}#v(e){if(e.kind===10002){if(!Pe(e,this.#t.get(e.pubkey)))return;this.#t.set(e.pubkey,e),this.#o.call(e.pubkey,e);return}if(e.kind!==0||!Pe(e,this.#n.get(e.pubkey)?.event))return;let t=Cc(e);this.#n.set(e.pubkey,{event:e,profile:t}),this.#a.call(e.pubkey,t)}};var Zi;function U(){if(!Zi){let n=new qt,e=Rs();Zi={client:e,profiles:new dn(e,n),cache:n}}return Zi}var Pt="anyzap-login",Ps=["nip07","nosskey","nip46"],Di=class{look={language:"en",theme:"light"};#e;#i;#n=()=>{};constructor(){let e=Nc();e&&Qn(this.#a(e.pubkey,e.method))}async open(e){let t=le()!==void 0,i=await this.#t();if(e?.aborted||!t&&le())return;let r=()=>i.close();e?.addEventListener("abort",r),await i.openAccount(),e?.removeEventListener("abort",r)}#t(){let{language:e,theme:t}=this.look;if(this.#e&&this.#i?.language===e&&this.#i.theme===t)return this.#e;let i=this.#r({language:e,theme:t},this.#e);return this.#i={language:e,theme:t},this.#e=i,i.catch(()=>{this.#e===i&&(this.#e=void 0)}),i}async#r({language:e,theme:t},i){let{createKeytten:r}=await As(),s=await i?.catch(()=>{});this.#n(),s?.destroy();let o=r({appName:"anyzap",methods:Ps,permissions:["sign_event:9734"],storagePrefix:"anyzap:",locale:e,theme:t,colors:{background:"#fff",accent:"#0f0f0f",dark:{background:"#1a1b1e",accent:"#f1f1f2"}},getProfile:async c=>{let{profiles:h}=U();await h.load(c,[],{fast:!0});let{name:f,picture:u}=h.get(c)??{};return{name:f,picture:je(u)}}}),{status:a}=await o.restore(),l=a==="failed";return this.#n=o.session.subscribe(({isAuthenticated:c,method:h,pubkey:f})=>{let u=le()!==void 0,p=c&&Ns(h)?{pubkey:f,method:h}:void 0;Qn(p&&this.#a(p.pubkey,p.method)),(p||u)&&!l&&Mc(p),l=!1}),o}#a(e,t){return{pubkey:e,waiting:()=>{let{approveInApp:i,approveInNosskey:r}=ee(this.look.language);return t==="nip46"?i:t==="nosskey"?r:void 0},signEvent:async(i,r)=>{let s=await this.#t();if(s.session.value.pubkey!==e)throw new Error("no longer logged in");return(await s.core.createAuthService(r).getEventSigner()).signEvent(i)}}}},Pc,fn=()=>Pc??=new Di,Ns=n=>Ps.includes(n);function Nc(){try{let{pubkey:n,method:e}=JSON.parse(sessionStorage.getItem(Pt)??localStorage.getItem(Pt)??"{}");return/^[0-9a-f]{64}$/.test(n)&&Ns(e)?{pubkey:n,method:e}:void 0}catch{return}}function Mc(n){let e=JSON.stringify(n??{});try{sessionStorage.setItem(Pt,e),n?localStorage.setItem(Pt,e):localStorage.removeItem(Pt)}catch{}}var zi=39735;function Ee(n,e){let t=n.trim().replace(/^nostr:/i,"");if(/^https?:/i.test(t)){if(!e)throw new T("noRecipient");return Ms("page",Hc(t),e)}if(/^wss?:/i.test(t)){if(!e)throw new Error("The recipient of a relay has to be looked up first");return Ms("relay",$i(t),e)}let i=jn(t),r={label:Se(t),link:`https://njump.me/${t}`},s=[9735];switch(i.type){case"npub":case"nprofile":{let o=i.type==="npub"?i.data:i.data.pubkey,a=i.type==="npub"?[]:i.data.relays??[],l={...r,type:"profile",pubkey:o,relayHints:a};if(!e||e===o)return{...l,receiptFilter:{kinds:s,"#p":[o]}};let c=`0:${o}:`,h=`${zi}:${e}:${W(o)}`;return{...l,address:c,strictAddress:h,receiptFilter:{kinds:s,"#a":[c,h]}}}case"note":return{...r,type:"event",eventId:i.data,relayHints:[],receiptFilter:{kinds:s,"#e":[i.data]}};case"nevent":{let{id:o,author:a,kind:l,relays:c=[]}=i.data;return{...r,type:"event",eventId:o,pubkey:a,kind:l,relayHints:c,receiptFilter:{kinds:s,"#e":[o]}}}case"naddr":{let{kind:o,pubkey:a,identifier:l,relays:c=[]}=i.data,h=`${o}:${a}:${l}`;return{...r,type:"address",pubkey:a,address:h,kind:o,relayHints:c,receiptFilter:{kinds:s,"#a":[h]}}}default:throw new Error(`Unsupported identifier: ${i.type}`)}}var Ic=n=>n.replace(/^(https|wss):\/\//,"$1//").replaceAll(":","%3A");function Ms(n,e,t){let i=`${zi}:${t}:${e}`,r=`${zi}:${t}:${Ic(e)}`;return{...un(e),type:n,pubkey:t,address:i,strictAddress:r,url:e,relayHints:[],receiptFilter:{kinds:[9735],"#a":[i,r]}}}var _c=36,Oc=24,un=n=>{let e=n.replace(/^\w+:\/\//,""),[t]=e.split(/[/?#]/,1);return{label:nn(t,_c,Oc)+Bc(e.slice(t.length)),link:`https://${e}`}};function Bc(n){try{let e=decodeURI(n);return/[\p{C}\p{Z}]/u.test(e)?n:e}catch{return n}}function Ae(n){return/^wss?:/i.test(n.trim())?{type:"relay",...un($i(n.trim()))}:Ee(n,"0".repeat(64))}async function lt(n,e){return e||!/^wss?:/i.test(n.trim())?Ee(n,e):{...Ee(n,await Ui($i(n.trim()))),isContact:!0}}async function Ui(n,e=15e3){let t;try{t=await(await fetch(n.replace(/^wss:/,"https:"),{headers:{accept:"application/nostr+json"},signal:AbortSignal.timeout(e),credentials:"omit"})).json()}catch{throw new T("relayUnreachable")}let i=t?.pubkey;if(typeof i!="string"||!/^[0-9a-f]{64}$/i.test(i))throw new T("noRelayContact");return i.toLowerCase()}function fe(n){let e=Ee(n);if(e.type!=="profile"||!e.pubkey)throw new Error("Not an npub");return e.pubkey}function Is(n){let e=n.match(/^39735:[0-9a-f]{64}:((?:https|wss):\/\/.+)$/)?.[1];if(e)try{return un(new URL(e).href.replace(/\/$/,""))}catch{return}let t=n.match(/^39735:[0-9a-f]{64}:(https|wss)\/\/(.+)$/);if(t){let[,r,s]=t,o=s.replace(/^\[([0-9a-f.]|%3A)+\]/i,a=>a.replace(/%3A/gi,":")).replace(/^([^/?#@\\]+)%3A(\d+)(?=[/?#\\]|$)/i,"$1:$2");try{let a=new URL(`${r}://${o}`);return a.pathname=a.pathname.replace(/%3A/gi,":"),un(a.href.replace(/\/$/,""))}catch{return}}let i=n.match(/^39735:[0-9a-f]{64}:(npub1[02-9ac-hj-np-z]+)$/)?.[1];if(i)try{if(jn(i).type==="npub")return{label:Se(i),link:`https://njump.me/${i}`}}catch{return}}function $i(n){let e=new URL(n);if(e.protocol!=="wss:"&&e.protocol!=="ws:")throw new Error("Not a relay");return`wss://${e.host}${e.pathname.replace(/\/+/g,"/").replace(/\/$/,"")}`}function Hc(n){let e=new URL(n);if(e.protocol!=="https:"&&e.protocol!=="http:")throw new Error("Not a web page");if(/^((m|www|mobile)\.)?(x|twitter)\.com$/.test(e.hostname)){let[,a,l]=e.pathname.match(/^\/([^/]+)\/status\/(\d+)\/?$/)??[];if(a)return`https://x.com/${a.toLowerCase()}/status/${l}`}let t=Zc(e);if(t&&/^[\w-]{11}$/.test(t))return`https://www.youtube.com/watch?v=${t}`;let i=e.hostname.replace(/^(?:(?:m|mobile)\.)+/,"")+(e.port&&`:${e.port}`),r=e.pathname.replace(/\/+/g,"/").replace(/\/$/,""),s=new URLSearchParams(e.search);for(let a of[...s.keys()])/^(utm_.*|fbclid|gclid|mc_cid)$/i.test(a)&&s.delete(a);s.sort();let o=s.toString();return`https://${i}${r}${o&&`?${o}`}`}function Zc({hostname:n,pathname:e,searchParams:t}){if(n==="youtu.be")return e.split("/")[1];if(/^((www|m)\.)?youtube\.com$/.test(n))return e==="/watch"?t.get("v"):e.startsWith("/shorts/")?e.split("/")[2]:void 0}var Se=n=>n.length>20?`${n.slice(0,12)}...${n.slice(-4)}`:n;var Oe=class{target;event;#e;#i;#n;#t;#r;#a;#o;#s;#c;#l;#d=!1;constructor(e){this.#e=e,this.#i=e.client,this.#n=e.listener,this.#t=e.signal,this.#t.addEventListener("abort",()=>this.#r?.()),this.#l=this.#f(e.force)}async settled(){let e=await this.#l;if(!this.#c)throw new T(this.#s?"walletUnreachable":"noAddress");return{target:this.target,pubkey:e,provider:await this.#c}}retry(){return this.#d?(this.#l=this.#f(!0),!0):!this.#o||!this.#s||this.#c?!1:(this.#g(this.#o,this.#a),!0)}#f(e){this.#d=!1;let t=this.#p(e);return t.catch(i=>{this.#d=!0,this.#b(i)}),t}async#p(e){let{profiles:t,pubkey:i,relays:r}=this.#e,s=this.target=await this.#e.target,o=Z(s.relayHints,{publicOnly:!0}).slice(0,3),a=Z([...r,...o]),l=r.length>0?a:Z([...de,...o]);s.isContact&&!this.#t.aborted&&this.#n.onDoubt?.("contact");let c=zc(this.#e.event,s);c&&(this.event=c);let h=c?Promise.resolve(c):this.#u(s,l,a);i&&s.type==="relay"&&this.#n.onDoubt&&this.#m(s.url,i);let f=i;if(!f){let g=await h,b=g?Es(g):[],[x]=b;x&&b.length===1?(f=x.pubkey,x.relay&&(a=[...a,...Z([x.relay],{publicOnly:!0})])):(f=g?.pubkey??(s.type==="event"?void 0:s.pubkey),b.length>1&&!this.#t.aborted&&this.#n.onSplit?.(b.length))}if(!f)throw new T("noPost");if(this.#t.aborted)return f;this.#n.onPubkey?.(f),this.#r?.();let u=[t.watch(f,g=>{this.#a=f,this.#o=g,this.#n.onProfile?.(g,f),this.#g(g,f)}),t.watchRelayList(f,g=>this.#n.onRelayList?.(g,f))];this.#r=()=>u.forEach(g=>g());let[,p]=await Promise.all([h,t.load(f,a,{force:e,fast:this.#e.fast,preferRelays:this.#e.preferRelays})]),m=this.#e.profileId!==void 0&&t.idOf(f)===this.#e.profileId;if(e&&!p&&!m)throw this.#s=void 0,this.#c=void 0,new T("noProfile");if(!this.#o)throw new T("noProfile");if(!Ct(this.#o))throw new T("noAddress");return f}async#m(e,t){let i=await Ui(e,5e3).catch(()=>{});this.#t.aborted||this.#n.onDoubt?.(i===t?void 0:i?"otherAdmin":"unknownAdmin")}#g(e,t){let i=Ct(e);if(i&&i.url===this.#s&&this.#c||(this.#s=i?.url,this.#c=void 0,this.#n.onProvider(void 0,t),!i))return;let r=ms(i,{force:this.#e.force,cache:this.#e.cache});this.#c=r,r.then(s=>{this.#c===r&&!this.#t.aborted&&this.#n.onProvider(s,t)},s=>{this.#c===r&&(this.#c=void 0,this.#b(s))})}async#u(e,t,i){let{type:r,eventId:s,address:o,kind:a,pubkey:l}=e;if(r!=="event"&&r!=="address")return;let c=s?{ids:[s]}:{kinds:[a],authors:[l],"#d":[o.split(":").slice(2).join(":")]};if(await this.#w(t,c),this.event||!l||this.#e.pubkey||this.#t.aborted)return this.event;let h=new Set(t),f=async m=>{let g=Fe(m).filter(b=>!h.has(b));for(let b of g)h.add(b);await this.#w(g,c)},u=s?this.#e.profiles.relayList(l):void 0;if(u&&await f(u),this.event||this.#t.aborted)return this.event;let p=await Cs(this.#i,l,[...Je,...i],{timeoutMs:3e3,signal:this.#t});return p&&(this.#e.profiles.offer(p),await f(p)),this.event}async#w(e,t){if(this.#t.aborted)return;let i=new AbortController,r=()=>i.abort();this.#t.addEventListener("abort",r),await this.#i.collect(e,t,s=>{Pe(s,this.event)&&(this.event=s),t.ids&&r()},{timeoutMs:t.ids?8e3:3e3,signal:i.signal}),this.#t.removeEventListener("abort",r)}#b(e){this.#t.aborted||this.#n.onError?.(e)}};function zc(n,e){if(!n||typeof n!="object")return;let{id:t,pubkey:i,created_at:r,kind:s,tags:o,content:a,sig:l}=n,c={id:t,pubkey:i,created_at:r,kind:s,tags:o,content:a,sig:l};try{if(!qe(c))return}catch{return}if(e.type==="event")return c.id===e.eventId?c:void 0;if(e.type==="address"){let h=e.address.split(":").slice(2).join(":");return c.kind===e.kind&&c.pubkey===e.pubkey&&(K(c,"d")??"")===h?c:void 0}}var Uc=100,Os=300,Be=class{#e;#i;#n;#t;#r=new Map;#a=new Map;#o=new Map;#s=new Set;#c=new Map;#l;constructor(e,t,i,r){this.#e=e,this.#i=r,this.#n=t,this.#t=i,i.addEventListener("abort",()=>{clearTimeout(this.#l);for(let s of this.#c.keys())s.abort()},{once:!0})}watch(e,t){let i=Is(e);if(i){t({text:i.label,url:i.link});return}let r=this.#o.get(e);if(r){r.push(t);let o=this.#r.get(e),a=this.#a.get(e);o?t(Bs(o)):a&&t({text:a.text,url:a.url});return}this.#o.set(e,[t]);let s=this.#i?.getReference(e,216e5);if(s){this.#a.set(e,s),t({text:s.text,url:s.url});return}this.#t.aborted||(this.#s.size===0&&(this.#l=setTimeout(()=>this.#d(),Uc)),this.#s.add(e))}addRelays(e){let t=e.filter(r=>!this.#n.includes(r));if(t.length===0||this.#t.aborted)return;this.#n=[...this.#n,...t];let i=[...this.#o.keys()].filter(r=>!this.#r.has(r)&&!this.#a.has(r)&&!this.#s.has(r));this.#f(i,t)}#d(){if(this.#t.aborted)return;let e=[...this.#s];this.#s.clear(),this.#f(e,this.#n)}#f(e,t){let i={timeoutMs:8e3,signal:this.#t},r=e.filter(o=>/^[0-9a-f]{64}$/.test(o));r.length>0&&this.#p(r,t);let s=e.map(o=>o.match(/^(\d+):([0-9a-f]{64}):(.*)$/s)).filter(o=>o!==null);if(s.length>0){let o=c=>[...new Set(s.map(h=>h[c]))],a={kinds:o(1).map(Number),authors:o(2),"#d":o(3)},l=c=>this.#g(`${c.kind}:${c.pubkey}:${K(c,"d")??""}`,c);this.#e.collect(t,a,l,i)}}#p(e,t){let i=new AbortController;this.#c.set(i,e);let r={timeoutMs:8e3,signal:i.signal};this.#e.collect(t,{ids:e},s=>this.#g(s.id,s),r).finally(()=>this.#c.delete(i))}#m(){for(let[e,t]of this.#c)t.every(i=>this.#r.has(i))&&e.abort()}#g(e,t){if(this.#t.aborted||!this.#o.has(e))return;let i=this.#r.get(e),r=this.#a.get(e);if(!i&&r&&(i={...t,id:r.id,created_at:r.createdAt}),!Pe(t,i))return;this.#r.set(e,t),this.#m();let s=Bs(t);this.#i?.setReference(e,{...s,id:t.id,createdAt:t.created_at});for(let o of this.#o.get(e)??[])o(s)}};function Hs(n){let[e,t,...i]=n.split(":");try{return`https://njump.me/${t?Gn({kind:Number(e),pubkey:t,identifier:i.join(":")}):Kn({id:n})}`}catch{return}}function Bs(n){let{id:e,kind:t,pubkey:i}=n,r=K(n,"d"),o=t>=3e4&&t<4e4&&r!==void 0&&new TextEncoder().encode(r).length<=255?Gn({kind:t,pubkey:i,identifier:r}):Kn({id:e,kind:t,author:i});return{text:$c(n),url:`https://njump.me/${o}`}}function $c(n){if(n.kind===40)try{let{name:t}=JSON.parse(n.content);if(typeof t=="string")return Rt(t,Os)}catch{}let e=n.kind===1?void 0:K(n,"title")??K(n,"name")??K(n,"alt");return Rt(e||n.content,Os)||`kind ${n.kind}`}var dt=`/*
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
`;var Zs=`:host {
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
`;var pn=`/* The small bolt where no Zap has arrived yet. Its gray stands out from light and from dark. */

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
`;var Vc=.18,jc=.4;function Ds(n){if(!n.startsWith("rgb")){let o=d("span",{hidden:!0});o.style.color=`color-mix(in srgb, ${n}, ${n})`,document.documentElement.append(o),n=getComputedStyle(o).color.replace("color(srgb",""),o.remove()}let e=n.startsWith("rgb")?255:1,[t=0,i=0,r=0,s=1]=(n.match(/[\d.]+(?:e-?\d+)?/gi)??[]).map(Number);return{luminance:Hn([t,i,r].map(o=>o/e)),alpha:s}}function Kc(n){for(let e=n;e;e=e.parentElement){let{backgroundColor:t,backgroundImage:i}=getComputedStyle(e);if(i!=="none")return;let{luminance:r,alpha:s}=Ds(t);if(s>.5)return r}}function ht(n){let e=Ds(getComputedStyle(n).color).luminance;return e<=Vc?"light":e>jc||e>(Kc(n)??1)?"dark":"light"}function mn(n){let e=d("span",{class:"theme-sensor"});return e.setAttribute("aria-hidden","true"),e.addEventListener("transitionend",n),e}var zs="http://www.w3.org/2000/svg";function Nt(n,e,t=!1){let i=document.createElementNS(zs,"svg");i.setAttribute("class",`icon ${n}`),i.setAttribute("viewBox","0 0 24 24"),i.setAttribute("aria-hidden","true");let r=document.createElementNS(zs,"path");return r.setAttribute("d",e),r.setAttribute(t?"fill":"stroke","none"),r.setAttribute(t?"stroke":"fill","currentColor"),t&&r.setAttribute("stroke-width","2.4"),i.append(r),i}var He=()=>Nt("bolt","M13.5 1.5 4 13.6h6.2L8.8 22.5 20 9.6h-7z"),Us=()=>Nt("cross","m5 5 14 14M19 5 5 19",!0),$s=()=>Nt("arrow-left","M20 12H5m7-7-7 7 7 7",!0),qs=()=>Nt("chevron-down","m5 9 7 7 7-7",!0),Fs=()=>Nt("arrow-turn","M5 4v11h13m-5-5 5 5-5 5",!0);var We=(n=>(n[n.Border=-1]="Border",n[n.Data=0]="Data",n[n.Function=1]="Function",n[n.Position=2]="Position",n[n.Timing=3]="Timing",n[n.Alignment=4]="Alignment",n))(We||{}),Gc=[0,1],Vs=[1,0],js=[2,3],Ks=[3,2],Yc={L:Gc,M:Vs,Q:js,H:Ks},Xc=/^\d*$/,Jc=/^[A-Z0-9 $%*+./:-]*$/,qi="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",ji=1,Ki=40,Ws=3,Qc=3,gn=40,el=10,Gs=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],Ys=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],Fi=class{constructor(e,t,i,r){if(this.version=e,this.ecc=t,e<ji||e>Ki)throw new RangeError("Version value out of range");if(r<-1||r>7)throw new RangeError("Mask value out of range");this.size=e*4+17;let s=Array.from({length:this.size}).fill(!1);for(let a=0;a<this.size;a++)this.modules.push(s.slice()),this.types.push(s.map(()=>0));this.drawFunctionPatterns();let o=this.addEccAndInterleave(i);if(this.drawCodewords(o),r===-1){let a=1e9;for(let l=0;l<8;l++){this.applyMask(l),this.drawFormatBits(l);let c=this.getPenaltyScore();c<a&&(r=l,a=c),this.applyMask(l)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let i=0;i<this.size;i++)this.setFunctionModule(6,i,i%2===0,We.Timing),this.setFunctionModule(i,6,i%2===0,We.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let i=0;i<t;i++)for(let r=0;r<t;r++)i===0&&r===0||i===0&&r===t-1||i===t-1&&r===0||this.drawAlignmentPattern(e[i],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,i=t;for(let s=0;s<10;s++)i=i<<1^(i>>>9)*1335;let r=(t<<10|i)^21522;for(let s=0;s<=5;s++)this.setFunctionModule(8,s,Ne(r,s));this.setFunctionModule(8,7,Ne(r,6)),this.setFunctionModule(8,8,Ne(r,7)),this.setFunctionModule(7,8,Ne(r,8));for(let s=9;s<15;s++)this.setFunctionModule(14-s,8,Ne(r,s));for(let s=0;s<8;s++)this.setFunctionModule(this.size-1-s,8,Ne(r,s));for(let s=8;s<15;s++)this.setFunctionModule(8,this.size-15+s,Ne(r,s));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let i=0;i<12;i++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let i=0;i<18;i++){let r=Ne(t,i),s=this.size-11+i%3,o=Math.floor(i/3);this.setFunctionModule(s,o,r),this.setFunctionModule(o,s,r)}}drawFinderPattern(e,t){for(let i=-4;i<=4;i++)for(let r=-4;r<=4;r++){let s=Math.max(Math.abs(r),Math.abs(i)),o=e+r,a=t+i;o>=0&&o<this.size&&a>=0&&a<this.size&&this.setFunctionModule(o,a,s!==2&&s!==4,We.Position)}}drawAlignmentPattern(e,t){for(let i=-2;i<=2;i++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+i,Math.max(Math.abs(r),Math.abs(i))!==1,We.Alignment)}setFunctionModule(e,t,i,r=We.Function){this.modules[t][e]=i,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,i=this.ecc;if(e.length!==yn(t,i))throw new RangeError("Invalid argument");let r=Ys[i[0]][t],s=Gs[i[0]][t],o=Math.floor(Wi(t)/8),a=r-o%r,l=Math.floor(o/r),c=[],h=ll(s);for(let u=0,p=0;u<r;u++){let m=e.slice(p,p+l-s+(u<a?0:1));p+=m.length;let g=dl(m,h);u<a&&m.push(0),c.push(m.concat(g))}let f=[];for(let u=0;u<c[0].length;u++)c.forEach((p,m)=>{(u!==l-s||m>=a)&&f.push(p[u])});return f}drawCodewords(e){if(e.length!==Math.floor(Wi(this.version)/8))throw new RangeError("Invalid argument");let t=0;for(let i=this.size-1;i>=1;i-=2){i===6&&(i=5);for(let r=0;r<this.size;r++)for(let s=0;s<2;s++){let o=i-s,l=(i+1&2)===0?this.size-1-r:r;!this.types[l][o]&&t<e.length*8&&(this.modules[l][o]=Ne(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw new RangeError("Mask value out of range");for(let t=0;t<this.size;t++)for(let i=0;i<this.size;i++){let r;switch(e){case 0:r=(i+t)%2===0;break;case 1:r=t%2===0;break;case 2:r=i%3===0;break;case 3:r=(i+t)%3===0;break;case 4:r=(Math.floor(i/3)+Math.floor(t/2))%2===0;break;case 5:r=i*t%2+i*t%3===0;break;case 6:r=(i*t%2+i*t%3)%2===0;break;case 7:r=((i+t)%2+i*t%3)%2===0;break;default:throw new Error("Unreachable")}!this.types[t][i]&&r&&(this.modules[t][i]=!this.modules[t][i])}}getPenaltyScore(){let e=0;for(let s=0;s<this.size;s++){let o=!1,a=0,l=[0,0,0,0,0,0,0];for(let c=0;c<this.size;c++)this.modules[s][c]===o?(a++,a===5?e+=Ws:a>5&&e++):(this.finderPenaltyAddHistory(a,l),o||(e+=this.finderPenaltyCountPatterns(l)*gn),o=this.modules[s][c],a=1);e+=this.finderPenaltyTerminateAndCount(o,a,l)*gn}for(let s=0;s<this.size;s++){let o=!1,a=0,l=[0,0,0,0,0,0,0];for(let c=0;c<this.size;c++)this.modules[c][s]===o?(a++,a===5?e+=Ws:a>5&&e++):(this.finderPenaltyAddHistory(a,l),o||(e+=this.finderPenaltyCountPatterns(l)*gn),o=this.modules[c][s],a=1);e+=this.finderPenaltyTerminateAndCount(o,a,l)*gn}for(let s=0;s<this.size-1;s++)for(let o=0;o<this.size-1;o++){let a=this.modules[s][o];a===this.modules[s][o+1]&&a===this.modules[s+1][o]&&a===this.modules[s+1][o+1]&&(e+=Qc)}let t=0;for(let s of this.modules)t=s.reduce((o,a)=>o+(a?1:0),t);let i=this.size*this.size,r=Math.ceil(Math.abs(t*20-i*10)/i)-1;return e+=r*el,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,i=[6];for(let r=this.size-7;i.length<e;r-=t)i.splice(1,0,r);return i}}finderPenaltyCountPatterns(e){let t=e[1],i=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(i&&e[0]>=t*4&&e[6]>=t?1:0)+(i&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,i){return e&&(this.finderPenaltyAddHistory(t,i),t=0),t+=this.size,this.finderPenaltyAddHistory(t,i),this.finderPenaltyCountPatterns(i)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function Me(n,e,t){if(e<0||e>31||n>>>e)throw new RangeError("Value out of range");for(let i=e-1;i>=0;i--)t.push(n>>>i&1)}function Ne(n,e){return(n>>>e&1)!==0}var Mt=class{constructor(e,t,i){if(this.mode=e,this.numChars=t,this.bitData=i,t<0)throw new RangeError("Invalid argument");this.bitData=i.slice()}getData(){return this.bitData.slice()}},tl=[1,10,12,14],nl=[2,9,11,13],il=[4,8,16,16];function Xs(n,e){return n[Math.floor((e+7)/17)+1]}function Js(n){let e=[];for(let t of n)Me(t,8,e);return new Mt(il,n.length,e)}function rl(n){if(!Qs(n))throw new RangeError("String contains non-numeric characters");let e=[];for(let t=0;t<n.length;){let i=Math.min(n.length-t,3);Me(Number.parseInt(n.substring(t,t+i),10),i*3+1,e),t+=i}return new Mt(tl,n.length,e)}function sl(n){if(!eo(n))throw new RangeError("String contains unencodable characters in alphanumeric mode");let e=[],t;for(t=0;t+2<=n.length;t+=2){let i=qi.indexOf(n.charAt(t))*45;i+=qi.indexOf(n.charAt(t+1)),Me(i,11,e)}return t<n.length&&Me(qi.indexOf(n.charAt(t)),6,e),new Mt(nl,n.length,e)}function ol(n){return n===""?[]:Qs(n)?[rl(n)]:eo(n)?[sl(n)]:[Js(cl(n))]}function Qs(n){return Xc.test(n)}function eo(n){return Jc.test(n)}function al(n,e){let t=0;for(let i of n){let r=Xs(i.mode,e);if(i.numChars>=1<<r)return Number.POSITIVE_INFINITY;t+=4+r+i.bitData.length}return t}function cl(n){n=encodeURI(n);let e=[];for(let t=0;t<n.length;t++)n.charAt(t)!=="%"?e.push(n.charCodeAt(t)):(e.push(Number.parseInt(n.substring(t+1,t+3),16)),t+=2);return e}function Wi(n){if(n<ji||n>Ki)throw new RangeError("Version number out of range");let e=(16*n+128)*n+64;if(n>=2){let t=Math.floor(n/7)+2;e-=(25*t-10)*t-55,n>=7&&(e-=36)}return e}function yn(n,e){return Math.floor(Wi(n)/8)-Gs[e[0]][n]*Ys[e[0]][n]}function ll(n){if(n<1||n>255)throw new RangeError("Degree out of range");let e=[];for(let i=0;i<n-1;i++)e.push(0);e.push(1);let t=1;for(let i=0;i<n;i++){for(let r=0;r<e.length;r++)e[r]=Vi(e[r],t),r+1<e.length&&(e[r]^=e[r+1]);t=Vi(t,2)}return e}function dl(n,e){let t=e.map(i=>0);for(let i of n){let r=i^t.shift();t.push(0),e.forEach((s,o)=>t[o]^=Vi(s,r))}return t}function Vi(n,e){if(n>>>8||e>>>8)throw new RangeError("Byte out of range");let t=0;for(let i=7;i>=0;i--)t=t<<1^(t>>>7)*285,t^=(e>>>i&1)*n;return t}function hl(n,e,t=1,i=40,r=-1,s=!0){if(!(ji<=t&&t<=i&&i<=Ki)||r<-1||r>7)throw new RangeError("Invalid value");let o,a;for(o=t;;o++){let f=yn(o,e)*8,u=al(n,o);if(u<=f){a=u;break}if(o>=i)throw new RangeError("Data too long")}for(let f of[Vs,js,Ks])s&&a<=yn(o,f)*8&&(e=f);let l=[];for(let f of n){Me(f.mode[0],4,l),Me(f.numChars,Xs(f.mode,o),l);for(let u of f.getData())l.push(u)}let c=yn(o,e)*8;Me(0,Math.min(4,c-l.length),l),Me(0,(8-l.length%8)%8,l);for(let f=236;l.length<c;f^=253)Me(f,8,l);let h=Array.from({length:Math.ceil(l.length/8)},()=>0);return l.forEach((f,u)=>h[u>>>3]|=f<<7-(u&7)),new Fi(o,e,h,r)}function to(n,e){let{ecc:t="L",boostEcc:i=!1,minVersion:r=1,maxVersion:s=40,maskPattern:o=-1,border:a=1}=e||{},l=typeof n=="string"?ol(n):Array.isArray(n)?[Js(n)]:void 0;if(!l)throw new Error(`uqr only supports encoding string and binary data, but got: ${typeof n}`);let c=hl(l,Yc[t],r,s,o,i),h=fl({version:c.version,maskPattern:c.mask,size:c.size,data:c.modules,types:c.types},a);return e?.invert&&(h.data=h.data.map(f=>f.map(u=>!u))),e?.onEncoded?.(h),h}function fl(n,e=1){if(!e)return n;let{size:t}=n,i=t+e*2;n.size=i,n.data.forEach(s=>{for(let o=0;o<e;o++)s.unshift(!1),s.push(!1)});for(let s=0;s<e;s++)n.data.unshift(Array.from({length:i},o=>!1)),n.data.push(Array.from({length:i},o=>!1));let r=We.Border;n.types.forEach(s=>{for(let o=0;o<e;o++)s.unshift(r),s.push(r)});for(let s=0;s<e;s++)n.types.unshift(Array.from({length:i},o=>r)),n.types.push(Array.from({length:i},o=>r));return n}function bn(n){let{data:e,size:t}=to(n,{border:2}),i=e.flatMap((a,l)=>a.map((c,h)=>c?`M${h} ${l}h1v1h-1z`:"")).join(""),r="http://www.w3.org/2000/svg",s=document.createElementNS(r,"svg");s.setAttribute("viewBox",`0 0 ${t} ${t}`),s.setAttribute("shape-rendering","crispEdges");let o=document.createElementNS(r,"path");return o.setAttribute("d",i),s.append(o),s}var no="anyzap.wallet",ul=1e3,wn=class{#e=d("span",{class:"number"});#i=d("small");#n=d("div",{class:"payee"});#t=d("div",{},this.#n,d("div",{class:"amount"},this.#e,this.#i));#r=d("div",{class:"qr",onclick:()=>this.#S()});#a=d("button",{type:"button",class:"secondary-button",onclick:()=>this.#S()});#o=d("button",{type:"button",class:"zap-button",onclick:()=>this.#E()});#s=d("option",{value:ti});#c=d("select",{name:"wallet"},this.#s);#l=d("a");#d=d("div",{class:"pay-row"},this.#c,this.#l);#f=d("p",{class:"status",role:"status"});#p;#m;#g;#u;#w;#b=0;#h;#y;element=d("div",{class:"invoice-view"},this.#t,this.#r,this.#f,this.#o,this.#d,this.#a);constructor(e,t,i){this.#p=e,this.#m=t,this.#g=i,this.#r.setAttribute("aria-hidden","true"),this.#o.textContent=e.browserWallet,this.#l.textContent=e.openWallet,this.#c.append(...ni.map(([s,o])=>d("option",{value:o},s))),this.#c.setAttribute("aria-label",e.wallet);let r=pl(no);ni.some(([,s])=>s===r)&&(this.#c.value=r),this.#c.addEventListener("change",()=>this.#A()),this.#l.addEventListener("click",()=>ml(no,this.#c.value)),this.#l.addEventListener("pointerenter",()=>this.#A()),this.#l.addEventListener("focus",()=>{this.#A(),this.#l.hidden&&this.#o.focus()})}show(e){this.#x(),this.#u=e,this.#v();let t=e.msats/1e3;this.#e.textContent=ae(t),this.#i.textContent=` ${te(t)}`,this.#t.className=["card due",...Qe(t,this.#m)].join(" "),this.#n.textContent=this.#p.payTo(e.payee),this.#r.replaceChildren(bn(`lightning:${e.bolt11}`.toUpperCase())),this.#a.textContent=this.#p.copy,this.#f.textContent=this.#p.waiting,this.#A()}refresh(){!this.#u||!this.#d.hidden||!this.#o.hidden||!window.webln||(this.#h=setTimeout(()=>{this.#h=void 0,this.#v()},ul),this.#v(),this.#A())}clear(){this.#x(),this.#u=void 0}#x(){clearTimeout(this.#h),clearTimeout(this.#y),this.#h=void 0}#v(){let e=this.#w!==void 0&&this.#w===this.#u;this.#o.disabled=e||this.#b>0||this.#h!==void 0}#A(){let e=!!window.webln,t=matchMedia("(any-pointer: coarse)").matches;this.#o.hidden=!e,this.#d.hidden=!t,this.#a.className=t||e?"secondary-button":"zap-button",this.#s.textContent=e?this.#p.otherWallet:this.#p.defaultWallet,this.#l.hidden=e&&this.#c.value===ti,this.#l.className=e?"secondary-button":"zap-button",this.#l.href=this.#c.value+(this.#u?.bolt11??"")}async#S(){let e=this.#u;if(!e)return;let t;try{await navigator.clipboard.writeText(e.bolt11),t=this.#p.copied}catch{t=this.#p.copyFailed}e===this.#u&&(this.#a.textContent=t,clearTimeout(this.#y),this.#y=setTimeout(()=>this.#a.textContent=this.#p.copy,2e3))}async#E(){let{webln:e}=window,t=this.#u;if(!(!e||!t)){this.#w=t,this.#v(),this.#f.textContent=this.#p.waiting;try{if(await e.enable(),t!==this.#u)return;this.#b++;try{await e.sendPayment(t.bolt11)}finally{this.#b--}t===this.#u&&this.#g()}catch{t===this.#u&&(this.#f.textContent=this.#p.browserWalletFailed)}finally{this.#w===t&&(this.#w=void 0),this.#v()}}}};function pl(n){try{return localStorage.getItem(n)}catch{return null}}function ml(n,e){try{localStorage.setItem(n,e)}catch{}}var io=/^(?:([\w.+-]+)@)?([\w_-]+(\.[\w_-]+)+)$/;var gl;try{gl=fetch}catch{}function wl({ttlMs:n=3e5,timeoutMs:e=5e3}={}){let t=new Map;return async(i,r)=>{let s=i?.match(io);if(!s)return;let[o,a="_",l]=s,c=`https://${l}/.well-known/nostr.json?name=${encodeURIComponent(a)}`,h=t.get(c);if(!h||h.expiresAt<=Date.now()){let f={pubkey:xl(c,a,e),expiresAt:1/0};t.set(c,f),f.pubkey.then(u=>{u===void 0?t.delete(c):f.expiresAt=Date.now()+n}),h=f}return await h.pubkey===r?o.replace(/^_@/,"@"):void 0}}var ro=wl();async function xl(n,e,t){try{let i=await fetch(n,{redirect:"manual",credentials:"omit",signal:AbortSignal.timeout(t)});if(i.status!==200)return;let{names:r}=await i.json(),s=r[e];return typeof s=="string"?s:void 0}catch{return}}var It='data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path fill="%23b9bcc2" d="M0 0h48v48H0z"/><circle cx="24" cy="19" r="8" fill="%23fff"/><path d="M8 48c0-13 8-19 16-19s16 6 16 19z" fill="%23fff"/></svg>%0A';function ue(n){let e=d("img",{class:"avatar",src:It,alt:"",width:n,height:n,loading:"lazy",referrerPolicy:"no-referrer"});return e.addEventListener("error",()=>{e.src!==It&&(e.src=It)}),e}function se(n,e){n.src=je(e)??It}var ft=class{receipt;element;#e;#i;constructor(e,t){this.receipt=e,this.#e=t;let{sender:i,comment:r,msats:s,createdAt:o}=e,a=wt(s),{text:l,language:c}=t,h=ue(44),f=i?El(so(i),h):h,u=d(i?"a":"span",{class:"sender-name"}),p=d("span",{class:"sender-id"});i?(f.tabIndex=-1,f.setAttribute("aria-hidden","true"),Object.assign(u,{href:so(i),target:"_blank",rel:"noopener noreferrer"}),this.#t(i,h,u,p)):u.textContent=l.anonymousSender;let m=new Date(o*1e3),g=d("time",{dateTime:m.toISOString(),title:m.toLocaleString()},rr(o,c));this.#i=d("span",{class:"unverified",title:l.unverifiedHint,hidden:!0},l.unverified),this.element=d("li",{class:"card"},d("div",{class:"card-top"},d("div",{class:"from"},f,d("div",{class:"sender"},u,d("div",{class:"sender-details"},g,this.#i,p))),d("div",{class:"amount"},d("span",{class:"number"},a),d("small",{},` ${te(a)}`))),r?d("p",{class:"comment"},r):void 0,this.#n())}setVerified(e){this.#i.hidden=e!==!1,this.element.className=["card",...e?Qe(this.receipt.msats/1e3,this.#e.amountColors):[],...e===!1?["is-unverified"]:[]].join(" ")}#n(){let{references:e,text:t}=this.#e,i=this.receipt.zappedAddress??this.receipt.zappedEventId;if(!e||!i)return;let r=d("span",{},t.openPost),s=d("a",{class:"reference",target:"_blank",rel:"noopener noreferrer"},Fs(),r),o=({text:l,url:c})=>{s.href=c,r.textContent=l},a=Hs(i);return a&&(s.href=a),e.watch(i,o),s}#t(e,t,i,r){let{profiles:s,relays:o,signal:a,text:l,checkNames:c}=this.#e;i.classList.add("skeleton"),i.textContent="...";let h=m=>{i.classList.remove("skeleton"),i.textContent=m??l.nameless,i.title=m??"",m||(r.textContent=Se(W(e)))},f,u,p=s.watch(e,m=>{let{nip05:g}=m;g!==f&&(u=void 0),r.textContent="",h(m.name),u&&(r.textContent=u),se(t,m.picture),!(!c||g===f)&&(f=g,ro(g,e).then(b=>{a.aborted||g!==f||(b?r.textContent=u=b:f=void 0)}))});a.addEventListener("abort",p),s.load(e,o,{fast:!0,preferRelays:o.length>0}).then(()=>{s.get(e)||h(void 0)})}},so=n=>`https://njump.me/${Rr({pubkey:n})}`;function El(n,e){return d("a",{href:n,target:"_blank",rel:"noopener noreferrer"},e)}var Al="http://www.w3.org/2000/svg";function ut(n,e,...t){let i=document.createElementNS(Al,n);for(let[r,s]of Object.entries(e))i.setAttribute(r,s);return i.append(...t),i}var oo=n=>ut("circle",{cx:n,cy:"32",r:"2.5"});function xn(){return ut("svg",{class:"waiting-bolt",viewBox:"11 8 45 54","aria-hidden":"true"},ut("path",{class:"body",d:"M35 14 17 36h14l-3 20 22-26H35z"}),ut("g",{class:"face"},ut("g",{class:"eyes"},oo("28"),oo("39")),ut("path",{class:"mouth",d:"M31.5 36.5q2 2 4 0"})))}function vn({empty:[n,e]}){return[d("div",{},n),d("div",{class:"invitation"},e)]}var En=class{#e;#i=[];#n=d("li",{class:"list-end"});#t;#r;#a="";#o=!1;#s=!1;element=d("ul",{class:"cards dialog-list",tabIndex:0},this.#n);constructor(e){this.#e=e,this.element.setAttribute("aria-label",e.text.received),this.element.setAttribute("role","list"),this.#t=new IntersectionObserver(t=>{t.some(i=>i.isIntersecting)&&this.#l()},{root:this.element,rootMargin:"400px"}),e.signal.addEventListener("abort",()=>this.#t.disconnect())}start(e){if(!e?.seeded){this.#l();return}e.isDone?this.#d(this.#i.length===0?"empty":"nothing"):this.#t.observe(this.#n)}resume(){this.#o?this.#s=!0:this.#l()}add(e){let t=new ft(e,this.#e),i=this.#i.findIndex(({receipt:r})=>r.createdAt<e.createdAt);i===-1&&(i=this.#i.length),this.element.insertBefore(t.element,this.#i[i]?.element??this.#n),this.#i.splice(i,0,t),this.#c(t),this.#n.classList.contains("empty")&&this.#d("nothing")}setPayee(e){this.#r=e,this.#i.forEach(t=>this.#c(t))}#c(e){let t=this.#r;e.setVerified(t===void 0?void 0:t!==null&&on(e.receipt,t))}highlight(e){let t=this.#i.find(({receipt:{id:i}})=>i===e.id);t&&(t.element.classList.add("just-arrived"),t.element.scrollIntoView({block:"nearest"}))}async#l(){if(this.#o)return;this.#o=!0,this.#s=!1,this.#t.unobserve(this.#n),this.#d("loading");let e=await this.#e.feed.loadMore().catch(t=>(this.#a=Re(t,this.#e.text),"failed"));if(this.#o=!1,!this.#e.signal.aborted){if(this.#s)return this.#l();(e==="more"||e==="end")&&this.#e.onPageLoaded?.(e),e==="more"?this.#t.observe(this.#n):e==="unreachable"?this.#d("unreachable"):e==="failed"?this.#d("failed"):this.#d(this.#i.length===0?"empty":"nothing")}}#d(e){let{text:t}=this.#e;this.#n.className=`list-end ${e}`,this.#n.hidden=e==="nothing",this.element.classList.toggle("is-empty",e==="empty");let i={loading:[d("div",{class:"loading-spinner",role:"img",label:t.loading})],nothing:[],failed:[d("div",{role:"alert"},this.#a)],empty:[xn(),...vn(t)],unreachable:[d("div",{role:"alert"},t.unreachable),d("button",{type:"button",class:"secondary-button",onclick:()=>{this.#l()}},t.retry)]};this.#n.replaceChildren(...i[e])}};var An=class{#e;#i=d("span",{});#n=d("small",{},"sats");input=d("input",{type:"text",name:"amount",inputMode:"numeric",autocomplete:"off",maxLength:14});element;constructor(e,t){this.#e=t;let{input:i}=this;i.setAttribute("aria-label",e),this.#i.setAttribute("aria-hidden","true"),this.element=d("label",{class:"sats"},d("span",{class:"typed"},this.#i,i),this.#n),i.addEventListener("input",r=>{r.isComposing||this.#t(),this.#r(),t()}),i.addEventListener("compositionend",()=>{this.#t(),this.#r(),t()})}get sats(){return ir(this.input.value)}set sats(e){this.input.value=ae(e),this.#r(),this.#e()}#t(){let{input:e}=this,{sats:t}=this;if(Number.isNaN(t))return;let i=(e.value.slice(e.selectionEnd??e.value.length).normalize("NFKC").match(/\d/g)??[]).length,r=ae(t);if(r===e.value)return;let s=r.length;for(let o=i;o>0&&s>0;s--)/\d/.test(r[s-1])&&o--;e.value=r,e.setSelectionRange(s,s)}#r(){this.#i.textContent=this.input.value,this.#n.textContent=te(this.sats),this.element.classList.toggle("is-long",this.input.value.length>7)}};var Sl=8;function kl(n){let e=Q.findIndex(r=>n<r);if(e===0)return 0;if(e===-1)return Q.length-1;let[t,i]=[Q[e-1],Q[e]];return e-1+Math.log(n/t)/Math.log(i/t)}var Tl=n=>n>=1e3?`${n/1e3}k`:String(n),Sn=class{#e;#i;#n;#t=d("span",{class:"knob"});element;constructor(e,t,i){this.#e=i,this.#i=t,this.#n=Q.map(r=>{let s=d("input",{type:"radio",name:"scale",value:String(r),label:`${ae(r)} ${te(r)}`});return s.addEventListener("change",()=>i(r)),s}),this.element=d("fieldset",{class:"scale"},d("legend",{class:"said"},e),...this.#n.map((r,s)=>d("label",{class:`stop ${this.#r(Q[s])}`},r,d("span",{},Tl(Q[s])))),this.#t),this.element.style.setProperty("--stops",String(Q.length)),this.#a()}show(e){this.#n.forEach((t,i)=>t.checked=Q[i]===e),this.#t.hidden=!(e>0),!this.#t.hidden&&(this.#t.className=`knob ${this.#r(e)}`,this.#t.style.setProperty("--at",String(kl(e))))}#r(e){return this.#i&&At.find(([t])=>e>=t)?.[1]||""}#a(){let{element:e}=this,t,i=!1;e.addEventListener("pointerdown",r=>{t=r.isPrimary&&r.button===0?r.clientX:void 0,i=!1}),e.addEventListener("pointermove",r=>{if(t===void 0||!r.isPrimary)return;if(r.buttons===0)return void(t=void 0);if(!i&&Math.abs(r.clientX-t)<Sl)return;i=!0,e.setPointerCapture(r.pointerId);let{left:s,width:o}=e.getBoundingClientRect(),a=Math.floor((r.clientX-s)/o*Q.length),l=Q[Math.min(Math.max(a,0),Q.length-1)];this.#n[Q.indexOf(l)].checked||this.#e(l)});for(let r of["pointerup","pointercancel"])e.addEventListener(r,()=>{t=void 0,setTimeout(()=>i=!1)});e.addEventListener("click",r=>{i&&r.detail>0&&r.preventDefault()},{capture:!0})}};var Rl=3e4,Gi,kn=class{#e;#i=ue(36);#n=d("b",{class:"sender-name",tabIndex:-1});#t=d("span",{class:"sender-hint"});#r=d("button",{type:"button",class:"show-me",onclick:()=>{this.#u()}});element;#a=!0;#o=!1;#s=!1;#c;#l;#d=!1;#f;#p;constructor(e){this.#e=e,this.element=d("div",{class:"you"},this.#i,d("div",{class:"sender"},this.#n,this.#t),this.#r),e.signal.addEventListener("abort",()=>this.#f?.()),this.#h()}update(e){let t=this.#e.account(),i=t?t.pubkey:this.#e.allowExtension?Gi:void 0,r=this.#e.allowExtension&&!!window.nostr?.getPublicKey;e===this.#a&&r===this.#o&&i===this.#l||(this.#a=e,this.#o=r,i!==this.#l&&this.#m(i),this.#h())}showExtension(e){Gi=e,this.update(this.#a)}#m(e){let{profiles:t,relays:i,signal:r}=this.#e;this.#l=e,this.#f?.(),this.#f=void 0,!(!e||r.aborted)&&(this.#d=!0,this.#f=t.watch(e,()=>this.#h()),t.load(e,i,{fast:!0,preferRelays:i.length>0}).then(()=>{e===this.#l&&(this.#d=!1,this.#h())}))}get#g(){let e=this.#o||!!this.#e.account();if(!(this.#a&&e))return this.#l?this.#e.logIn?"change":void 0:this.#o?"showName":this.#e.logIn?"logIn":void 0}async#u(){let e=this.#g;if(!(this.#s||!e)){this.#b(!0);try{await(e==="showName"?this.#w():this.#e.logIn()),this.#c=void 0}catch{this.#c=e}this.#b(!1),this.#h()}}async#w(){let e=async()=>{let i=await window.nostr.getPublicKey();if(!/^[0-9a-f]{64}$/.test(i))throw new Error("no public key");if(Gi)return;let r=this.#r.getRootNode().activeElement===this.#r;this.showExtension(i),r&&this.#n.focus()},t=new Promise((i,r)=>setTimeout(r,Rl));await Promise.race([e(),t])}#b(e){this.#s=e,this.#r.setAttribute("aria-disabled",String(e))}#h(){let{text:e,profiles:t}=this.#e,i=this.#a?void 0:this.#l,r=i?t.get(i):void 0,s=i!==void 0&&!r&&this.#d,o=this.#g,a=this.#a?e.anonymousSender:e.you;this.#n.textContent=s?"...":i?r?.name??e.nameless:a,this.#n.title=r?.name??"",this.#n.classList.toggle("skeleton",s),this.#t.textContent=i&&!r?.name?Se(W(i)):o==="showName"?e.extensionAccount:e.preview;let l=o==="logIn";this.#t.hidden=l,this.element.classList.toggle("is-nobody",l),this.#r.hidden=!o;let c=o!==void 0&&o===this.#c;this.#r.textContent=o?c?e.retry:e[o]:"",o==="change"&&!c?this.#r.setAttribute("aria-label",e.changeAccount):this.#r.removeAttribute("aria-label"),r?.picture!==this.#p&&(this.#p=r?.picture,se(this.#i,r?.picture))}};var Tn=class{#e;#i;#n=ue(40);#t=d("a",{class:"recipient-name skeleton",target:"_blank",rel:"noopener noreferrer"},"...");#r=d("div",{class:"recipient-address"});recipient;#a;#o;#s=d("textarea",{class:"comment",name:"comment",rows:2,maxLength:300});#c;#l;#d=d("input",{type:"checkbox",name:"anonymous"});#f=d("label",{class:"check",hidden:!0},this.#d);#p=d("input",{type:"checkbox",name:"confirm"});#m=d("div",{class:"consent",hidden:!0});#g;#u=d("p",{class:"error",role:"alert"});#w=d("span");#b=d("button",{type:"submit",class:"zap-button wide",disabled:!0},He(),this.#w);#h=d("p",{hidden:!0});#y=d("p",{role:"status"});#x;#v=!1;#A;#S;#E=!1;#N;#k=!1;#T=!1;element;constructor(e){this.#e=e;let t=this.#i=e.text;this.recipient=d("div",{class:"recipient"},this.#n,d("div",{},d("small",{},t.sendTo),this.#t,this.#r)),this.#o=new An(t.amount,()=>this.#L()),this.#l=new Sn(t.pickAmount,e.amountColors,i=>{this.#T=!0,this.#o.sats=i}),this.#s.placeholder=t.comment,this.#s.setAttribute("aria-label",t.comment),this.#a=new kn({...e,logIn:e.logIn?()=>this.#C():void 0}),this.#c=d("div",{class:"card draft"},d("div",{class:"card-top"},this.#a.element,this.#o.element),this.#s),this.#f.append(t.anonymous),this.#d.checked=e.anonymous,this.#d.addEventListener("change",()=>this.#L()),this.#p.addEventListener("change",()=>this.#L()),this.#s.addEventListener("input",()=>this.#D()),this.#g=d("div",{class:"fields"},this.#c,this.#l.element,this.#f,this.#m),this.element=d("form",{class:"send-view",noValidate:!0},e.about,this.#g,this.#u,this.#b,d("button",{type:"button",class:"wide list-button",onclick:()=>e.onList()},t.seeReceived),d("div",{class:"fine"},this.#h,this.#y)),this.element.addEventListener("input",()=>this.#T=!0),this.element.addEventListener("submit",i=>{i.preventDefault(),this.#R()}),this.#o.sats=ei,this.refresh()}async#R(){if(this.#b.disabled)return;let e=this.#O();e&&(this.#E=!0,this.#u.textContent="",this.#L(),await this.#e.onSubmit(e),this.#E=!1,this.#N=void 0,this.#L(),this.#u.textContent&&this.#b.focus())}async#C(){if(!this.#e.logIn)return;let e=this.#e.account()?.pubkey;await this.#e.logIn();let t=this.#e.account()?.pubkey;t&&t!==e&&!this.#E&&(this.#d.checked=!1),this.refresh(),this.#L()}refresh(){if(this.#E)return;let e=!!(this.#e.account()??(this.#e.allowExtension&&window.nostr));if(e===this.#k){this.#a.update(this.#_);return}this.#k=e,e&&this.#T&&(this.#d.checked=!0),this.#f.hidden=!e,this.#L()}showProgress(e){this.#N=e,this.#L()}showExtension(e){this.#a.showExtension(e)}reset(){this.#o.sats=ei,this.#s.value="",this.#s.style.height="",this.#T=!1}setRecipient(e){this.#S=e,this.#t.href=`https://njump.me/${e}`}setProfile(e){this.#t.classList.remove("skeleton"),this.#t.textContent=e.name??this.#i.nameless,this.#t.title=e.name??"",se(this.#n,e.picture)}setProvider(e){this.#A=e,this.#r.textContent=e?.label??"",e&&(this.#u.textContent=""),this.#L()}showSplit(e){this.#h.textContent=this.#i.split(e),this.#h.hidden=!1}awaitCheck(){this.#v=!0,this.#L()}setDoubt(e){let{doubts:t,confirmContact:i}=this.#i;if(this.#v=!1,e!==this.#x&&(this.#p.checked=!1),this.#x=e,this.#m.hidden=!e,e){let r=d("label",{class:"check"},this.#p,i);this.#m.replaceChildren(d("p",{},t[e]),r)}this.#L()}focus(){return window.matchMedia("(hover: hover) and (pointer: fine)").matches?(this.#o.input.select(),this.#o.input.focus(),!0):!1}showError(e){this.#t.classList.remove("skeleton"),this.#t.textContent==="..."&&(this.#t.textContent=this.#S?this.#i.nameless:""),!this.#A&&this.#S&&(this.#r.textContent=Se(this.#S)),this.#u.textContent=e}clearError(){this.#u.textContent=""}#O(){let{sats:e}=this.#o,{minMsats:t,maxMsats:i}=this.#A??{minMsats:1e3,maxMsats:1/0};if(!Number.isInteger(e)||!Number.isSafeInteger(e*1e3)||e<1){this.showError(this.#i.wholeSats);return}if(e*1e3<t||e*1e3>i){let r=ae(Math.ceil(t/1e3)),s=ae(Math.floor(i/1e3));this.showError(this.#i.range(r,s));return}return{msats:e*1e3,comment:this.#s.value.trim(),anonymous:this.#_}}get#_(){return!this.#k||this.#d.checked}#D(){this.#s.clientWidth!==0&&(this.#s.style.height="auto",this.#s.style.height=`${this.#s.scrollHeight}px`)}#L(){let{sats:e}=this.#o;this.#l.show(e),this.#c.className=["card draft",...Qe(e,this.#e.amountColors)].join(" "),this.#D();let t=!this.#m.hidden&&!this.#p.checked;this.#b.disabled=this.#E||!this.#A||this.#v||t,this.#b.classList.toggle("busy",this.#E),this.#g.inert=this.#E;let{gettingInvoice:i,checkingRecipient:r,zapAmount:s,zap:o,publicNamed:a,publicAnonymous:l}=this.#i;this.#a.update(this.#_);let c=this.#_?l:a;this.#y.textContent!==c&&(this.#y.textContent=c);let h=e>0?s(ae(e)):o,f=this.#v&&this.#A!==void 0;this.#w.textContent=this.#E?this.#N??i:f?r:h}};var ao=/^[0-9a-f]{64}$/i,Rn,pt=class{#e=new AbortController;#i=d("div");#n;#t=d("button",{type:"button",class:"back-button"},$s());#r=d("button",{type:"button",class:"zap-button wide"},He());#a=d("h2",{id:"title"});#o=d("p",{class:"notice",role:"status"});#s;#c;#l;#d;#f;#p;#m;#g;#u;#w;#b;#h;#y;#x;#v;#A;#S;#E;#N=0;#k;#T;#R=!1;#C;#O;constructor(e,{place:t=document.body,onReceipt:i}={}){let r=this.#p=e.to?fe(e.to):void 0,s=Ae(e.target);if(e.signer&&typeof e.signer.signEvent!="function")throw new Error("Invalid signer");let o=e.signer?.pubkey;if(o!==void 0&&!ao.test(o))throw new Error("Invalid signer pubkey");let{client:a,profiles:l,cache:c}=U(),{signal:h}=this.#e,f=st(e.lang),u=this.#l=ee(f),p=e.theme??ht(t);Rn?.close(),this.#x=e.signer?{pubkey:o?.toLowerCase(),signEvent:w=>e.signer.signEvent(w)}:void 0,this.#v=!this.#x&&e.login!==!1;let m=this.#v?fn():void 0;m&&(m.look={language:f,theme:p});let g=Il(e.target,r),b=lt(e.target,r),x=Z(e.relays??[]);this.#d=x.length>0?x:de,this.#f=g?Ft(g.receiptFilter,x,r):void 0;let S=this.#f?c.getFeed(this.#f,3e5):void 0;this.#C=S,this.#O=this.#d.some(w=>!S?.relays.includes(w)),this.#g=new an(a,this.#d,h);let _=e.amountColors??!0;this.#u=new ot(a,b,this.#d,w=>{this.#q(w),i?.(w)},S);let G=s.type==="profile"?new Be(a,this.#d,h,c):void 0;this.#b=new En({feed:this.#u,profiles:l,relays:x,references:G,checkNames:!0,amountColors:_,text:u,language:f,signal:h,onPageLoaded:()=>this.#$()}),this.#h=new Tn({text:u,anonymous:e.anonymous??!1,amountColors:_,profiles:l,relays:x,signal:h,account:()=>this.#z(),allowExtension:!this.#x,logIn:m?()=>m.open((this.#T=new AbortController).signal):void 0,onSubmit:w=>this.#P(w),onList:()=>this.#L("list"),about:this.#_(e.heading,s,r!==void 0)});let E=e.signer?.getPublicKey;if(this.#x&&!this.#x.pubkey&&E){let w=this.#x;Promise.resolve().then(()=>E.call(e.signer)).then(D=>{h.aborted||w.pubkey||typeof D!="string"||!ao.test(D)||(w.pubkey=D.toLowerCase(),this.#h.refresh())},()=>{})}r&&s.type==="relay"&&this.#h.awaitCheck(),this.#y=new wn(u,_,()=>{this.#B("list"),this.#h.reset(),this.#H(u.sent),this.#M()});let{profile:Y}=e,M=Y?.kind===0&&l.offer(Y);this.#w=new Oe({client:a,profiles:l,cache:c,target:b,event:e.event,profileId:M?Y.id:void 0,pubkey:r,relays:x,force:!0,signal:h,listener:{onPubkey:w=>{this.#m=w,this.#h.setRecipient(W(w))},onProfile:w=>this.#h.setProfile(w),onProvider:(w,D)=>{this.#h.setProvider(w),this.#b.setPayee(w&&{pubkey:D,signer:w.nostrPubkey}),w&&this.#$()},onRelayList:(w,D)=>{if(x.length>0)return;let V=hn(w);this.#g.setInbox(D,V),this.#u.addRelays(V)&&(this.#R?this.#b.resume():this.#O=!0),G?.addRelays(Fe(w))},onSplit:w=>this.#h.showSplit(w),onDoubt:w=>this.#h.setDoubt(w),onError:w=>{this.#h.setProvider(void 0),this.#h.showError(Re(w,u)),this.#b.setPayee(null)}}}),this.#s={list:d("div",{class:"view"},this.#b.element,d("div",{class:"footer"},this.#r)),send:d("div",{class:"view"},this.#h.element),invoice:d("div",{class:"view"},this.#y.element)};for(let w of Object.values(this.#s))w.tabIndex=-1;let q=u.titleTo(s.label);this.#c={list:{title:e.heading?.trim()||u.received,below:d("p",{class:"zapped"},co(s))},send:{title:q,isHidden:!0,below:this.#h.recipient},invoice:{title:u.payment,below:d("p",{class:"zapped"},q)}},this.#n=this.#D(p,f),Ke(this.#n,e.color),this.#B(e.view??"send"),this.#S=setInterval(()=>{this.#h.refresh(),this.#y.refresh()},300),this.#v&&h.addEventListener("abort",Xe(()=>this.#h.refresh())),Rn=this,document.body.append(this.#i),this.#n.showModal(),this.#M(),this.#s.list.hidden||this.#U()}close(){this.#n.close(),this.#I()}#_(e,t,i){let r=e?.trim(),s=t.type==="profile"&&!i;if(!(!r&&s))return d("div",{class:"about"},r?d("strong",{},r):void 0,s?void 0:d("p",{class:"zapped"},co(t,this.#l.titleTo(t.label))))}#D(e,t){let i=d("button",{type:"button",class:"close-button",label:this.#l.close},Us());this.#t.setAttribute("aria-label",this.#l.back),this.#r.append(this.#l.zap);let r=d("dialog",{class:`look dialog ${e}`,lang:t},d("header",{},this.#t,d("div",{class:"heading"},this.#a,...Object.values(this.#c).map(({below:c})=>c)),i),this.#o,...Object.values(this.#s),Ml());r.setAttribute("aria-labelledby","title"),this.#i.attachShadow({mode:"open"}).append(d("style",{},dt+pn+Zs),r);let{signal:s}=this.#e;i.addEventListener("click",()=>this.close()),this.#t.addEventListener("click",()=>this.#L("send")),this.#r.addEventListener("click",()=>{this.#w.retry()&&(this.#g.reset(),this.#h.clearError()),this.#B("send"),this.#M()});let o=performance.now(),a=!1;r.addEventListener("pointerdown",c=>{a=c.target===r&&performance.now()-o>500}),r.addEventListener("click",c=>{c.target===r&&a&&this.close()}),r.addEventListener("close",()=>this.#I()),window.addEventListener("popstate",()=>this.close(),{signal:s});let l=0;return document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?l=Date.now():this.#u.isListening&&this.#u.listen({reconnect:Date.now()-l>3e3})},{signal:s}),r}#L(e){this.#s.invoice.hidden||this.#Z(void 0),this.#N++,this.#k?.abort(),this.#T?.abort(),this.#B(e),this.#M()}#B(e){for(let[r,s]of Object.entries(this.#s))s.hidden=r!==e;for(let[r,{below:s}]of Object.entries(this.#c))s.hidden=r!==e;let{title:t,isHidden:i}=this.#c[e];this.#a.textContent=t,this.#a.className=`dialog-title${i?" said":""}`,this.#n.classList.toggle("is-list",e==="list"),this.#t.hidden=e!=="invoice",e!=="list"&&this.#H(""),e!=="invoice"&&this.#y.clear(),e==="send"&&this.#g.prepare(),e==="list"&&this.#n.open&&this.#U()}#U(){if(this.#R)return;this.#R=!0;let e=this.#C;for(let i of e?.receipts??[])this.#b.add(i);let t=e&&!this.#O&&(e.isDone||e.receipts.length>0);this.#b.start(t?{seeded:!0,isDone:e.isDone}:void 0),this.#u.isListening||this.#u.listen(e?{since:Math.floor(e.cachedAt/1e3)-Ii}:void 0)}#H(e){this.#o.textContent=e}#$(){if(!this.#f||!this.#R)return;let e=this.#u.snapshot();if(!e)return;let t=this.#m??this.#p;U().cache.setFeed(this.#f,{...e,recipient:t},e.cachedAt)}#Z(e){this.#A=e,clearInterval(this.#E),e||this.#R?this.#u.expectFrom(e?.recipient):this.#u.stopListening(),e&&(this.#E=setInterval(()=>this.#u.listen(),1e4))}#z(){return this.#x??(this.#v?le():void 0)}async#P({msats:e,comment:t,anonymous:i}){let r=++this.#N;this.#T?.abort();let s=this.#z(),o=()=>r!==this.#N||this.#e.signal.aborted;try{let{target:a,pubkey:l,provider:c}=await this.#w.settled(),h=await this.#g.relays();if(o())return;let f=async m=>{let g=bs({target:a,recipient:l,address:m,kind:this.#w.event?.kind??a.kind,msats:e,comment:t,relays:h,lnurl:c.lnurl});if(!i&&!this.#x&&this.#z()?.pubkey!==s?.pubkey)throw new T("notSigned");let b;if(i)b=ws(g);else{this.#h.showProgress(s?.waiting?.());let{signal:x}=this.#k=new AbortController,S=new Promise(_=>x.addEventListener("abort",()=>_(void 0)));b=await Promise.race([xs(g,s,x),S]),b&&!s&&this.#h.showExtension(b.pubkey),b&&this.#x&&!this.#x.pubkey&&(this.#x.pubkey=b.pubkey,this.#h.refresh())}if(!(!b||o()))return this.#h.showProgress(void 0),gs(c,b,e)},u=!!(a.strictAddress&&fs(c)),p;try{p=await f(u?a.strictAddress:a.address)}catch(m){if(m instanceof T&&m.code==="notAZap"&&!u&&a.strictAddress&&!o())p=await f(a.strictAddress),p&&us(c);else throw m}if(!p||o())return;this.#Z({bolt11:p.toLowerCase(),providerKey:c.nostrPubkey,recipient:l}),this.#B("invoice"),this.#y.show({bolt11:p,msats:e,payee:c.label}),this.#M()}catch(a){o()||this.#h.showError(Re(a,this.#l))}}#q(e){this.#f&&U().cache.addReceipt(this.#f,e),this.#b.add(e);let t=this.#A;if(!(!t||e.invoice!==t.bolt11||e.signer!==t.providerKey)){if(this.#Z(void 0),!this.#s.send.hidden){this.#H(this.#l.arrived);return}this.#s.invoice.hidden||(this.#B("list"),this.#h.reset()),this.#H(this.#l.arrived),this.#b.highlight(e),this.#M()}}#M(){!this.#s.send.hidden&&this.#h.focus()||(this.#s.list.hidden?Object.values(this.#s).find(e=>!e.hidden)?.focus():this.#b.element.focus())}#I(){this.#e.signal.aborted||(Rn===this&&(Rn=void 0),clearInterval(this.#E),clearInterval(this.#S),this.#y.clear(),this.#e.abort(),this.#k?.abort(),this.#T?.abort(),this.#u.close(),this.#i.remove())}};function Ml(){return d("p",{class:"site-link"},d("a",{href:Lr,target:"_blank",rel:"noopener noreferrer"},"anyzap"))}function co({label:n,link:e},t=n){return d("a",{href:e,target:"_blank",rel:"noopener noreferrer",title:n},t)}function Il(n,e){if(!(/^wss?:/i.test(n.trim())&&!e))try{return Ee(n,e)}catch{return}}var Ln=`/* The widget in somebody else's page. It takes that page's font and text color. */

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

/*
 * What doesn't fit wraps to a second line, which is cut off. So the row never pushes the page down.
 * Those in the first line then share the room that is left. If all fit, none is left to share.
 * If one more nearly fits, page-row.ts sets --squeeze, up to 1, to move them closer together.
 */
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

.is-measuring .chip {
  flex-grow: 0;
}

.chip {
  display: inline-flex;
  flex-grow: 1;
  align-items: center;
  justify-content: center;
  gap: calc(6px - 3px * var(--squeeze, 0));
  height: 34px;
  padding: 0 calc(9px - 5px * var(--squeeze, 0)) 0 calc(5px - 3px * var(--squeeze, 0));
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
`;var Cn=(n,e)=>n.length===e.length&&n.every(({id:t},i)=>t===e[i]);var mt=class{#e;#i=new Map;#n=d("ul",{class:"cards",hidden:!0});#t=d("div",{class:"waiting"},d("span"),d("span"));#r=d("p",{hidden:!0});#a=d("span");#o=qs();#s=d("button",{type:"button",class:"more",hidden:!0,onclick:()=>this.#g()},this.#a,this.#o);#c;#l=d("p",{class:"said",role:"status"});element;#d=5;#f=[];#p;#m;constructor(e){this.#e=e;let{text:t}=e.card;this.#n.setAttribute("aria-label",t.received),this.#n.setAttribute("role","list"),this.#c=d("button",{type:"button",class:"more quiet",hidden:!0,onclick:()=>e.onOpen()},t.openUnverified),this.element=d("div",{},this.#n,this.#t,d("div",{class:"list-foot"},this.#r,this.#s,this.#c),this.#l)}get limit(){return this.#d}update(e){this.#p=e;let{text:t}=this.#e.card,{verified:i,hasUnverified:r,state:s,failure:o}=e,a=i.slice(0,this.#d);Cn(a,this.#f)||(this.#u(a),this.#f=a.map(({id:m})=>m));let l=s==="unreachable"||s==="failed",c=s==="unreachable"?t.unreachable:s==="failed"?o:"";if(this.#n.hidden=a.length===0,this.#t.hidden=a.length>0,a.length>0)this.#t.className!==""&&(this.#t.className="",this.#t.replaceChildren());else if(s==="loading")this.#t.className!=="waiting"&&(this.#t.className="waiting",this.#t.replaceChildren(d("span"),d("span")));else if(l||r){let m=l?c:t.noneVerified;(this.#t.className!=="message"||this.#t.textContent!==m)&&(this.#t.className="message",this.#t.replaceChildren(m))}else this.#t.className!=="empty"&&(this.#t.className="empty",this.#t.replaceChildren(xn(),d("div",{},...vn(t))));this.#r.hidden=!l||a.length===0,this.#r.textContent=this.#r.hidden?"":c;let h=s==="loading",f=this.#s.matches(":focus"),u=s==="unreachable";if(h||(this.#s.hidden=!(u||s==="more"||i.length>a.length)),this.#s.setAttribute("aria-disabled",String(h)),this.#a.textContent=h?t.loading:u?t.retry:t.more,this.#o.toggleAttribute("hidden",h||u),this.#c.hidden=!r||!this.#s.hidden&&a.length>0,h||this.#m===void 0)return;let p=this.#n.children[this.#m];this.#m=void 0,this.#l.textContent=t.showing(a.length),f&&this.#s.hidden&&(p?.querySelector("a")??this.#c).focus()}#g(){let e=this.#p;if(!e||e.state==="loading")return;this.#m=this.#n.childElementCount;let{verified:t,state:i}=e;if(i==="unreachable")return this.#e.onMore();this.#d=Math.min(this.#d,t.length)+10,t.length>this.#d||i==="end"?this.update(e):this.#e.onMore()}#u(e){let t=e.map(i=>this.#i.get(i.id)??this.#w(i));for(let[i,{element:r}]of t.entries()){let s=this.#n.children[i];s!==r&&this.#n.insertBefore(r,s??null)}for(;this.#n.childElementCount>t.length;)this.#n.lastElementChild.remove()}#w(e){let t=new ft(e,this.#e.card);return t.setVerified(!0),this.#i.set(e.id,t),t}};var lo=11,gt=class{limit=10;element;#e;#i=new Map;#n;#t=[];#r=!1;#a=0;constructor(e,t){this.#e=e,this.#n=d("span",{class:"said"},e.text.openList),this.element=d("button",{type:"button",class:"supporters",hidden:!0,onclick:t});let i=new ResizeObserver(()=>{cancelAnimationFrame(this.#a),this.#a=requestAnimationFrame(()=>this.#o())});i.observe(this.element),e.signal.addEventListener("abort",()=>{i.disconnect(),cancelAnimationFrame(this.#a)})}update({verified:e}){let t=e.slice(0,this.limit);Cn(t,this.#t)||(this.#t=t.map(({id:i})=>i),this.element.replaceChildren(...t.map(i=>this.#s(i)),this.#n)),this.element.hidden=e.length===0,this.#o(),!this.#r&&!this.element.hidden&&(this.#r=!0,document.fonts.ready.then(()=>this.#o()))}#o(){let{element:e}=this;e.style.removeProperty("--squeeze"),e.classList.add("is-measuring");let t=getComputedStyle(e),i=parseFloat(t.width),r=parseFloat(t.columnGap),s=-r,o=0,a=0;for(let l of e.querySelectorAll(".chip")){s+=r+parseFloat(getComputedStyle(l).width),o++;let c=s+.5-i;if(c>.5){c<=o*lo&&(a=c/(o*lo));break}}e.classList.remove("is-measuring"),a&&e.style.setProperty("--squeeze",String(a))}#s({id:e,sender:t,msats:i}){let r=this.#i.get(e);if(r)return r;let{profiles:s,relays:o,amountColors:a,text:l,signal:c}=this.#e,h=ue(24),f=a&&At.find(([m])=>i/1e3>=m)?.[1],u=d("span",{class:`chip ${f||""}`},h,wt(i),d("span",{class:"said"},` ${te(wt(i))}`)),p=m=>{h.alt=m,u.title=m};if(p(t?l.nameless:l.anonymousSender),t){let m=s.watch(t,g=>{p(g.name??l.nameless),se(h,g.picture)});c.addEventListener("abort",m),s.load(t,o,{fast:!0,preferRelays:o.length>0})}return this.#i.set(e,u),u}};function ho(){customElements.get(ge)||customElements.define(ge,class extends HTMLElement{static observedAttributes=sr;#e;#i=!1;#n;constructor(){super();let n=this;for(let e of["signer","login"]){if(!Object.hasOwn(this,e))continue;let t=n[e];delete n[e],Object.assign(this,{[e]:t})}}get signer(){return this.#n}set signer(n){this.#n=n}get login(){return Zn(this)}set login(n){String(n)==="false"?this.setAttribute("login","false"):this.removeAttribute("login")}connectedCallback(){this.#t()}open(n){return this.#i&&this.#r(),this.#e?.open(n)}disconnectedCallback(){this.#t()}attributeChangedCallback(n,e,t){e!==t&&this.#t()}#t(){this.#i||(this.#i=!0,queueMicrotask(()=>{this.#i&&this.#r()}))}#r(){if(this.#i=!1,this.#e?.close(),this.#e=void 0,!!this.isConnected)try{let n=this.shadowRoot??this.attachShadow({mode:"open"});this.#e=new Xi(this,n,Bt(this))}catch(n){console.error("[anyzap]",n)}}})}var Xi=class{#e;#i;#n;#t;#r=new AbortController;#a;#o;#s;#c;#l;#d;#f;#p;#m;#g=[];#u;#w=!1;#b=!1;#h;#y=[];#x=new Set;#v;#A=()=>{};#S=new Promise(e=>this.#A=e);#E="loading";#N="";#k=!1;#T;#R=!1;constructor(e,t,i){this.#e=e,this.#i=i,this.#n=st(i.lang);let r=this.#t=ee(this.#n);this.#s=Z(i.relays??[]),this.#o=this.#s.length>0?this.#s:de;let s=e.getAttribute("show"),o=s==="row",a=this.#_(o?r.zapShort:r.zap,s==="button"?i.view:"send"),l=()=>this.#C("list"),c=d("div",{lang:this.#n});s==="button"?c.append(a):o?(this.#a=new gt(this.#D(),l),c.append(d("div",{class:"row"},this.#a.element,a))):(this.#a=new mt({card:this.#D(),onMore:()=>{this.#z()},onOpen:l}),c.append(d("div",{class:"list-head"},d("strong",{},r.received),a),this.#a.element));let h=()=>c.className=`look ${this.#O}${i.theme?" is-named":""}`;h(),c.append(mn(h)),Ke(c,i.color),t.replaceChildren(d("style",{},dt+pn+Ln),c),this.#a&&this.#L()}close(){this.#r.abort()}open(e=this.#i.view){let{signer:t,login:i}=this.#e,r=this.#u?.target?.type==="event"?this.#u.event:void 0,s={...this.#i,view:e,event:r,signer:t??void 0,login:i};return new pt(s,{place:this.#e,onReceipt:o=>this.#q(o)})}#C(e){try{this.open(e)}catch(t){console.error("[anyzap]",t)}}get#O(){return this.#i.theme??ht(this.#e)}#_(e,t){let i=d("slot"),r=d("span",{},e),s=He(),o=()=>{let a=this.#e.textContent?.trim();r.hidden=!!a,s.toggleAttribute("hidden",!!a?.includes("\u26A1"))};return i.addEventListener("slotchange",o),o(),d("button",{type:"button",class:"zap-button",onclick:()=>this.#C(t)},s,r,i)}#D(){let{client:e,profiles:t,cache:i}=U(),{signal:r}=this.#r;return Ae(this.#i.target).type==="profile"&&(this.#c=new Be(e,this.#o,r,i)),{profiles:t,relays:this.#s,references:this.#c,checkNames:!1,amountColors:this.#i.amountColors??!0,text:this.#t,language:this.#n,signal:r}}#L(){let e=new IntersectionObserver(t=>{t.some(i=>i.isIntersecting)&&(e.disconnect(),this.#B())},{rootMargin:"200px"});e.observe(this.#e),this.#r.signal.addEventListener("abort",()=>e.disconnect())}#B(){let{profiles:e,cache:t}=U(),{target:i,to:r}=this.#i,s=this.#f=r?fe(r):void 0,o=Dl(i,s);this.#p=lt(i,s),this.#d=o?Ft(o.receiptFilter,this.#s,s):void 0;let a=this.#d?t.getFeed(this.#d,864e5):void 0;if(a){for(let g of[...a.receipts,...a.shown??[]])this.#P(g)&&this.#y.push(g);this.#y.sort((g,b)=>b.createdAt-g.createdAt);let l=s??a.recipient??(o&&o.type!=="event"?o.pubkey:void 0),c=l?e.get(l):void 0,h=c?Ct(c):void 0,f=h?ps(h,t):void 0,u=a.payee?.pubkey===(s??a.payee?.pubkey)?a.payee:void 0,p=l&&f?{pubkey:l,signer:f.nostrPubkey}:u,m=Date.now()-a.cachedAt<3e5;if(m&&(this.#m=a),m&&!a.isPartial){if(p){this.#v=p,this.#A(),this.#E=a.isDone?"end":"more",this.#k=!0,this.#I();return}this.#h=a.isDone?"end":"more",this.#H();return}p&&(this.#v=p,this.#A(),this.#k=!0,this.#b=!0,this.#I())}this.#U(this.#m),this.#H(),this.#z(!0)}#U(e){if(this.#l)return this.#l;let{client:t}=U(),i=this.#l=new ot(t,this.#p,this.#o,r=>this.#q(r),e);return this.#r.signal.addEventListener("abort",()=>i.close()),i.addRelays(this.#g),i}#H(){if(this.#w)return;this.#w=!0;let{client:e,profiles:t,cache:i}=U(),{signal:r}=this.#r,s=this.#s.length>0;this.#u=new Oe({client:e,profiles:t,cache:i,target:this.#p,pubkey:this.#f,relays:this.#s,force:!1,fast:s,preferRelays:s,signal:r,listener:{onProvider:(o,a)=>{o&&this.#$({pubkey:a,signer:o.nostrPubkey})},onRelayList:o=>{this.#s.length>0||(this.#c?.addRelays(Fe(o)),this.#g=hn(o),this.#l?.addRelays(this.#g)&&(this.#E==="loading"?this.#R=!0:this.#z(!0)))},onError:()=>this.#$(null)}})}#$(e){this.#v=e,this.#A(),this.#h!==void 0&&(this.#E=this.#h,this.#h=void 0,this.#k=!0),e&&this.#Z(),this.#I()}#Z({isReading:e=!1}={}){if(!this.#d||!this.#l||!e&&this.#E!=="more"&&this.#E!=="end")return;let t=this.#l.snapshot();if(!t)return;let i=this.#v?.pubkey??this.#f,r=this.#v??void 0,s=r?this.#M.slice(0,this.#a.limit):void 0;U().cache.setFeed(this.#d,{...t,receipts:this.#y,recipient:i,payee:r,shown:s},t.cachedAt)}async#z(e=!1){let t=this.#l??this.#U(this.#m);this.#m=void 0,this.#h=void 0,this.#H();let{signal:i}=this.#r;this.#E="loading",this.#I();let r="more";for(let o=0;o<3&&!(!e&&!this.#R&&this.#M.length>this.#a.limit);o++){if(e=this.#R=!1,r=await t.loadMore().catch(a=>(this.#N=Re(a,this.#t),"failed")),this.#y.length>0&&await this.#S,i.aborted)return;if((r==="more"||r==="end")&&this.#Z({isReading:!0}),!this.#R&&(r!=="more"||!this.#v))break}let s=r==="end"&&this.#R?"more":r;this.#E=s==="unreachable"&&this.#b&&this.#y.length>0&&this.#v?"more":s,this.#k=!0,this.#Z(),this.#I()}#P(e){let t=`${e.signer} ${e.invoice}`;return this.#x.has(e.id)||this.#x.has(t)?!1:(this.#x.add(e.id),this.#x.add(t),!0)}#q(e){if(this.#r.signal.aborted||!this.#P(e))return;let t=this.#y.findIndex(({createdAt:i})=>i<e.createdAt);this.#y.splice(t<0?this.#y.length:t,0,e),this.#d&&U().cache.addReceipt(this.#d,e),this.#I()}get#M(){let e=this.#v;return e?this.#y.filter(t=>on(t,e)):[]}#I(){let e=this.#M;if(!this.#k){if(e.length===0||this.#T)return;this.#T=setTimeout(()=>{this.#k=!0,this.#I()},1500),this.#r.signal.addEventListener("abort",()=>clearTimeout(this.#T));return}this.#a?.update({verified:e,hasUnverified:this.#v!==void 0&&e.length<this.#y.length,state:this.#E,failure:this.#N})}};function Dl(n,e){if(!(/^wss?:/i.test(n.trim())&&!e))try{return Ee(n,e)}catch{return}}var fo=Symbol.for("anyzap");function zl(n){let e=n.composedPath().find(t=>t instanceof Element&&or(t));if(e)try{new pt(Bt(e),{place:e.parentElement??document.body}),n.preventDefault()}catch(t){console.error("[anyzap]",t)}}function Ul(){if(typeof document>"u")return;let n=document;n[fo]||(n[fo]=!0,document.addEventListener("click",zl,{capture:!0}),ho())}Ul();var $l={otherLanguage:"English",login:"\u30ED\u30B0\u30A4\u30F3",retryLogin:"\u3082\u3046\u4E00\u5EA6\u8A66\u3059",account:n=>n?`\u30A2\u30AB\u30A6\u30F3\u30C8: ${n}`:"\u30A2\u30AB\u30A6\u30F3\u30C8",headline:[["\u4F55\u306B\u3067\u3082"],["Zap\u3067\u304D\u308B","\u30DC\u30BF\u30F3\u3092\u4F5C\u308B\u3002"]],tagline:"ID\u304BURL\u3092\u5165\u308C\u308B\u3068\u3001\u57CB\u3081\u8FBC\u307F\u30B3\u30FC\u30C9\u3068\u30EA\u30F3\u30AF\u304C\u3067\u304D\u307E\u3059\u3002\u30ED\u30B0\u30A4\u30F3\u4E0D\u8981\u3002",source:"GitHub\u3067\u898B\u308B",readme:"\u8A73\u3057\u3044\u4F7F\u3044\u65B9",what:"\u4F55\u306BZap\u3067\u304D\u308B\u3088\u3046\u306B\u3057\u307E\u3059\u304B\uFF1F",whatHint:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3001\u6295\u7A3F\u3001\u8A18\u4E8B\u3001Web\u30DA\u30FC\u30B8\u3001\u30EA\u30EC\u30FC\u306E\u3069\u308C\u3067\u3082\u3001ID\u304BURL\u3092\u305D\u306E\u307E\u307E\u8CBC\u3063\u3066\u304F\u3060\u3055\u3044\u3002",whatLabel:"\u5BFE\u8C61\u306EID\u304BURL",mine:"\u62E1\u5F35\u6A5F\u80FD\u304B\u3089\u81EA\u5206\u306E\u516C\u958B\u9375\u3092\u5165\u308C\u308B",myAccount:"\u81EA\u5206\u306E\u516C\u958B\u9375\u3092\u5165\u308C\u308B",noKey:"\u62E1\u5F35\u6A5F\u80FD\u304B\u3089\u516C\u958B\u9375\u3092\u8AAD\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002",recognized:{profile:"Nostr\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002",event:"Nostr\u306E\u6295\u7A3F\u3067\u3059\u3002",address:"Nostr\u306E\u8A18\u4E8B\u306A\u3069\u3067\u3059\u3002",page:"Web\u30DA\u30FC\u30B8\u3067\u3059\u3002",relay:"Nostr\u306E\u30EA\u30EC\u30FC\u3067\u3059\u3002"},readAs:{profile:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3068\u3057\u3066\u6271\u3046",event:"\u6295\u7A3F\u3068\u3057\u3066\u6271\u3046",address:"\u8A18\u4E8B\u3068\u3057\u3066\u6271\u3046",page:"Web\u30DA\u30FC\u30B8\u3068\u3057\u3066\u6271\u3046",relay:"\u30EA\u30EC\u30FC\u3068\u3057\u3066\u6271\u3046"},looking:"\u540D\u524D\u3092\u8ABF\u3079\u3066\u3044\u307E\u3059...",nameNotFound:"\u3053\u306E\u540D\u524D\u306ENostr\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002npub\u3092\u8CBC\u3063\u3066\u307F\u3066\u304F\u3060\u3055\u3044\u3002",unknown:"\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002npub\u3001note\u3001nevent\u3001naddr\u3001Web\u30DA\u30FC\u30B8\u3084\u30EA\u30EC\u30FC\u306E\u30A2\u30C9\u30EC\u30B9\u3092\u8CBC\u308C\u307E\u3059\u3002",secret:"\u305D\u308C\u306F\u79D8\u5BC6\u9375\u3067\u3059\u3002\u5165\u529B\u6B04\u304B\u3089\u6D88\u3057\u307E\u3057\u305F\u3002\u3069\u3053\u306B\u3082\u9001\u3063\u3066\u3044\u307E\u305B\u3093\u304C\u3001\u79D8\u5BC6\u9375\u306F\u3069\u306E\u30B5\u30A4\u30C8\u306B\u3082\u8CBC\u3089\u306A\u3044\u3067\u304F\u3060\u3055\u3044\u3002\u4F7F\u3046\u306E\u306Fnpub\u3067\u59CB\u307E\u308B\u516C\u958B\u9375\u3067\u3059\u3002",pageScope:"\u3069\u306E\u30DA\u30FC\u30B8\u3078\u306EZap\u306B\u3057\u307E\u3059\u304B\uFF1F",accountScope:"\u4F55\u3078\u306EZap\u306B\u3057\u307E\u3059\u304B\uFF1F",thisPage:"\u4E0A\u306B\u5165\u308C\u305FURL",thisAccount:"\u4E0A\u306B\u5165\u308C\u305F\u30A2\u30AB\u30A6\u30F3\u30C8",eachPage:"\u30B3\u30FC\u30C9\u3092\u8CBC\u3063\u305F\u305D\u308C\u305E\u308C\u306E\u30DA\u30FC\u30B8\uFF08\u30D6\u30ED\u30B0\u5411\u3051\uFF09",eachPageHint:"\u30D6\u30ED\u30B0\u306E\u30C6\u30F3\u30D7\u30EC\u30FC\u30C8\u306B1\u56DE\u8CBC\u308C\u3070\u3001\u8A18\u4E8B\u3054\u3068\u306B\u96C6\u307E\u308A\u307E\u3059\u3002",who:"\u3060\u308C\u304C\u53D7\u3051\u53D6\u308A\u307E\u3059\u304B\uFF1F",whoStart:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3084\u6295\u7A3F\u3078\u306EZap\u306A\u3089\u3001\u7A7A\u306E\u307E\u307E\u3067\u6301\u3061\u4E3B\u306B\u5C4A\u304D\u307E\u3059\u3002Web\u30DA\u30FC\u30B8\u306E\u5834\u5408\u306F\u5FC5\u305A\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoOwner:"\u7A7A\u306E\u307E\u307E\u306A\u3089\u3001\u5BFE\u8C61\u306E\u6301\u3061\u4E3B\u306B\u5C4A\u304D\u307E\u3059\u3002\u5225\u306E\u4EBA\u304C\u53D7\u3051\u53D6\u308B\u3068\u304D\u3060\u3051\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoNeeded:"\u3053\u306E\u30DA\u30FC\u30B8\u3078\u306EZap\u3092\u53D7\u3051\u53D6\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoRelay:"\u7A7A\u306E\u307E\u307E\u306A\u3089\u3001\u30EA\u30EC\u30FC\u304C\u516C\u958B\u3057\u3066\u3044\u308B\u9023\u7D61\u5148\u304C\u5019\u88DC\u306B\u306A\u308A\u307E\u3059\u3002",relayNobody:"\u30EA\u30EC\u30FC\u304B\u3089\u306F\u7BA1\u7406\u8005\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u5206\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002Zap\u3092\u53D7\u3051\u53D6\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoLabel:"\u53D7\u3051\u53D6\u308B\u4EBA\u306E\u516C\u958B\u9375\uFF08npub\uFF09",needed:"\u5FC5\u9808",optional:"\u4EFB\u610F",notAccount:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002npub\u304B\u3001\u540D\u524D@\u30C9\u30E1\u30A4\u30F3\u306E\u5F62\u3067\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",checking:"Zap\u3092\u53D7\u3051\u53D6\u308C\u308B\u304B\u78BA\u8A8D\u3057\u3066\u3044\u307E\u3059...",ready:"Zap\u3092\u53D7\u3051\u53D6\u308C\u307E\u3059\u3002",notReady:"\u3053\u306E\u307E\u307E\u3067\u306FZap\u3092\u53D7\u3051\u53D6\u308C\u307E\u305B\u3093\u3002",fixAddress:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u306E\u6301\u3061\u4E3B\u304C\u3001\u81EA\u5206\u306ENostr\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u306BZap\u5BFE\u5FDC\u306ELightning\u30A2\u30C9\u30EC\u30B9\u3092\u8A2D\u5B9A\u3059\u308B\u3068\u3001\u53D7\u3051\u53D6\u308C\u308B\u3088\u3046\u306B\u306A\u308A\u307E\u3059\u3002",contact:"\u30EA\u30EC\u30FC\u304C\u9023\u7D61\u5148\u3068\u3057\u3066\u516C\u958B\u3057\u3066\u3044\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002\u53D7\u53D6\u4EBA\u306B\u3057\u306A\u3044\u5834\u5408\u3001\u9001\u308B\u4EBA\u306B\u6BCE\u56DE\u78BA\u8A8D\u3057\u3066\u3082\u3089\u3044\u307E\u3059\u3002",adopt:"\u3053\u306E\u4EBA\u3092\u53D7\u53D6\u4EBA\u306B\u3059\u308B",otherAdmin:"\u30EA\u30EC\u30FC\u304C\u516C\u958B\u3057\u3066\u3044\u308B\u7BA1\u7406\u8005\u3068\u306F\u5225\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002\u9001\u308B\u4EBA\u306B\u306F\u305D\u306E\u3053\u3068\u3092\u4F1D\u3048\u3001\u78BA\u8A8D\u3057\u3066\u3082\u3089\u3044\u307E\u3059\u3002",unknownAdmin:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u30EA\u30EC\u30FC\u306E\u7BA1\u7406\u8005\u304B\u3069\u3046\u304B\u3092\u78BA\u304B\u3081\u3089\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u9001\u308B\u4EBA\u306B\u306F\u305D\u306E\u3053\u3068\u3092\u4F1D\u3048\u3001\u78BA\u8A8D\u3057\u3066\u3082\u3089\u3044\u307E\u3059\u3002",look:"\u3069\u3046\u898B\u305B\u307E\u3059\u304B\uFF1F",shows:{list:"\u7E26\u306E\u4E00\u89A7",row:"1\u884C\u306B\u4E26\u3079\u308B",button:"\u30DC\u30BF\u30F3\u3060\u3051"},showHints:{list:"\u5C4A\u3044\u305FZap\u304C\u3001\u30DA\u30FC\u30B8\u306E\u4E2D\u306B\u7E26\u306B\u4E26\u3073\u307E\u3059\u3002",row:"\u4E26\u3093\u3060Zap\u3092\u62BC\u3059\u3068\u3001\u4E00\u89A7\u304C\u30C0\u30A4\u30A2\u30ED\u30B0\u3067\u958B\u304D\u307E\u3059\u3002",button:"\u62BC\u3059\u3068\u3001\u9001\u308B\u753B\u9762\u304C\u30C0\u30A4\u30A2\u30ED\u30B0\u3067\u958B\u304D\u307E\u3059\u3002\u5C4A\u3044\u305FZap\u306E\u4E00\u89A7\u3082\u898B\u3089\u308C\u307E\u3059\u3002"},label:"\u30DC\u30BF\u30F3\u306E\u6587\u5B57",labelHint:(n,e)=>`${e}\u6587\u5B57\u307E\u3067\u3002\u7A7A\u306E\u307E\u307E\u306A\u3089\u300C${n}\u300D\u306B\u306A\u308A\u307E\u3059\u3002`,color:"\u30DC\u30BF\u30F3\u306E\u8272",colorHint:"\u9078\u3070\u306A\u3051\u308C\u3070\u3001\u8CBC\u3063\u305F\u30DA\u30FC\u30B8\u306B\u5408\u308F\u305B\u3066\u9ED2\u304B\u767D\u306B\u306A\u308A\u307E\u3059\u3002",standard:"\u6A19\u6E96\u306B\u623B\u3059",preview:"\u30D7\u30EC\u30D3\u30E5\u30FC",lightPage:"\u660E\u308B\u3044\u30DA\u30FC\u30B8",darkPage:"\u6697\u3044\u30DA\u30FC\u30B8",sample:"\u898B\u672C\u3067\u3059\u30021\u30682\u304C\u6C7A\u307E\u308B\u3068\u3001\u3053\u3053\u306B\u672C\u7269\u304C\u51FA\u307E\u3059\u3002",resultWaiting:"1\u30682\u304C\u6C7A\u307E\u308B\u3068\u3001\u3053\u3053\u306B\u30B3\u30FC\u30C9\u3068\u30EA\u30F3\u30AF\u304C\u51FA\u307E\u3059\u3002",previewHint:"\u672C\u7269\u306E\u30A6\u30A3\u30B8\u30A7\u30C3\u30C8\u3067\u3059\u3002\u652F\u6255\u3046\u3068\u5B9F\u969B\u306B\u5C4A\u304D\u307E\u3059\u3002",previewScope:"\u30D7\u30EC\u30D3\u30E5\u30FC\u3068\u30EA\u30F3\u30AF\u306F\u30011\u3067\u5165\u308C\u305F\u3082\u306E\u5B9B\u3066\u306EZap\u3092\u8868\u793A\u3057\u307E\u3059\u3002",use:"\u4F7F\u3046",code:"\u30B5\u30A4\u30C8\u306B\u8CBC\u308B",codeHint:"HTML\u3092\u8CBC\u308C\u308B\u5834\u6240\u306B\u3001\u3053\u306E\u307E\u307E1\u56DE\u8CBC\u3063\u3066\u304F\u3060\u3055\u3044\u3002",copy:"\u30B3\u30D4\u30FC",copied:"\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F",copyFailed:"\u30B3\u30D4\u30FC\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F",link:"\u30EA\u30F3\u30AF\u304BQR\u3067\u914D\u308B",linkHint:"\u30B5\u30A4\u30C8\u304C\u306A\u304F\u3066\u3082\u4F7F\u3048\u307E\u3059\u3002\u958B\u3044\u305F\u30DA\u30FC\u30B8\u306E\u30DC\u30BF\u30F3\u304B\u3089\u9001\u308C\u307E\u3059\u3002\u30DC\u30BF\u30F3\u306E\u6587\u5B57\u3068\u8272\u3082\u3001\u3053\u3053\u3067\u9078\u3093\u3060\u3082\u306E\u306B\u306A\u308A\u307E\u3059\u3002",openLink:"\u958B\u304F",saveQr:"QR\u3092\u753B\u50CF\u3067\u4FDD\u5B58",linkLabel:"\u30EA\u30F3\u30AF",by:"\u4F5C\u3063\u305F\u4EBA:",ownZaps:"anyzap\u306B\u5C4A\u3044\u305FZap",ownZapsHint:"\u3053\u306E\u30A6\u30A3\u30B8\u30A7\u30C3\u30C8\u305D\u306E\u3082\u306E\u3078\u306E\u5FDC\u63F4\u3067\u3059\u3002",zapUs:"anyzap\u306BZap\u3092\u9001\u308B",zapFor:"Zap\u306E\u5B9B\u5148",recipient:"\u53D7\u3051\u53D6\u308B\u4EBA",badLink:"\u3053\u306E\u30EA\u30F3\u30AF\u306F\u6B63\u3057\u304F\u306A\u3044\u304B\u3001\u9014\u4E2D\u3067\u5207\u308C\u3066\u3044\u307E\u3059\u3002\u9001\u3063\u3066\u304F\u308C\u305F\u4EBA\u306B\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",makeYours:"\u81EA\u5206\u306E\u30EA\u30F3\u30AF\u3092\u4F5C\u308B"},ql={otherLanguage:"\u65E5\u672C\u8A9E",login:"Log in",retryLogin:"Try again",account:n=>n?`Account: ${n}`:"Account",headline:[["Make anything"],["zappable."]],tagline:"Enter an ID or URL to get embed code and a link. No login.",source:"View on GitHub",readme:"Documentation",what:"What should people zap?",whatHint:"An account, a post, an article, a web page or a relay. Paste its ID or address as it is.",whatLabel:"ID or address of the target",mine:"Fill in my npub from the extension",myAccount:"Fill in my npub",noKey:"Couldn't read your public key from the extension.",recognized:{profile:"This is a Nostr account.",event:"This is a Nostr post.",address:"This is an article or the like on Nostr.",page:"This is a web page.",relay:"This is a Nostr relay."},readAs:{profile:"Use the account instead",event:"Use the post instead",address:"Use the article instead",page:"Use the web page instead",relay:"Use it as a relay instead"},looking:"Looking up the name...",nameNotFound:"Couldn't find a Nostr account with this name. Try pasting the npub.",unknown:"Couldn't read this. You can paste an npub, note, nevent or naddr, or the address of a web page or relay.",secret:"That is a secret key. It was removed from the field and sent nowhere, but never paste it into any site. What you need is the public key, which starts with npub.",pageScope:"Which page are the Zaps for?",accountScope:"What are the Zaps for?",thisPage:"The address entered above",thisAccount:"The account entered above",eachPage:"Each page that has the code (for blogs)",eachPageHint:"Paste it once into a blog's template, and every article collects its own Zaps.",who:"Who receives the Zaps?",whoStart:"Leave this empty for an account or a post, and its owner receives the Zaps. A web page always needs it.",whoOwner:"Leave this empty, and the owner receives the Zaps. Fill it in only if somebody else should.",whoNeeded:"Enter the account that receives the Zaps for this page.",whoRelay:"If this stays empty, the contact that the relay names is suggested.",relayNobody:"The relay doesn't say who runs it. Enter the account that receives the Zaps.",whoLabel:"Public key of the recipient (npub)",needed:"Required",optional:"Optional",notAccount:"This isn't an account. Enter an npub, or a name like name@domain.",checking:"Checking whether Zaps can be received...",ready:"Ready to receive Zaps.",notReady:"Zaps can't be received yet.",fixAddress:"The owner of this account can change that by adding a Lightning address that supports Zaps to their Nostr profile.",contact:"The relay names this account as its contact. Unless you make it the recipient, everyone who sends a Zap has to confirm it.",adopt:"Make this the recipient",otherAdmin:"This isn't the administrator that the relay names. Everyone who sends a Zap is told so, and has to confirm it.",unknownAdmin:"It couldn't be checked whether this account runs the relay. Everyone who sends a Zap is told so, and has to confirm it.",look:"How should it look?",shows:{list:"A list",row:"One row",button:"Button only"},showHints:{list:"Received Zaps are listed in the page itself.",row:"Pressing the Zaps opens the whole list in a dialog.",button:"Pressing it opens the form to send a Zap in a dialog. The received Zaps are in there too."},label:"Text of the button",labelHint:(n,e)=>`Up to ${e} characters. If this stays empty, it says \u201C${n}\u201D.`,color:"Color of the button",colorHint:"Unless you choose one, it is black or white, whichever fits the page.",standard:"Reset",preview:"Preview",lightPage:"Light page",darkPage:"Dark page",sample:"This is an example. The real one appears here after steps 1 and 2.",resultWaiting:"The code and the link appear here after steps 1 and 2.",previewHint:"This is the real widget. A payment really arrives.",previewScope:"The preview and the link show Zaps for what you entered in step 1.",use:"Use it",code:"Put it on a site",codeHint:"Paste this once, anywhere that takes HTML.",copy:"Copy",copied:"Copied!",copyFailed:"Couldn't copy",link:"Share a link or QR code",linkHint:"Works without a site. It opens a page with a button to send a Zap, in the text and color that you chose.",openLink:"Open",saveQr:"Save the QR code",linkLabel:"Link",by:"Created by",ownZaps:"Zaps for anyzap",ownZapsHint:"They support the widget itself.",zapUs:"Zap anyzap",zapFor:"Zap for",recipient:"Who receives it",badLink:"This link isn't valid, or a part of it is missing. Ask whoever sent it to you.",makeYours:"Make your own link"},Ze=n=>({en:ql,ja:$l})[n];var Pn=class{#e=fn();#i=ue(32);element=d("button",{type:"button",class:"login",onclick:()=>{this.#o()}});#n;#t="";#r=!1;#a;constructor(e){this.#n=e,Xe(()=>this.#s()),this.#s()}set language(e){this.#n=e,this.#c()}async#o(){if(this.element.getAttribute("aria-busy")!=="true"){this.element.setAttribute("aria-busy","true"),this.#e.look={language:this.#n,theme:"light"};try{await this.#e.open(),this.#r=!1}catch{this.#r=!0}this.element.removeAttribute("aria-busy"),this.#c()}}#s(){this.#a?.(),this.#a=void 0,this.#t="",se(this.#i,void 0);let e=le()?.pubkey;if(e){let{profiles:t}=U();this.#a=t.watch(e,({name:i,picture:r})=>{this.#t=i??"",se(this.#i,r),this.#c()}),t.load(e,[],{fast:!0})}this.#c()}#c(){let{login:e,account:t,retryLogin:i}=Ze(this.#n),r=le()!==void 0;this.element.classList.toggle("has-picture",r),r?this.element.setAttribute("aria-label",t(this.#t)):this.element.removeAttribute("aria-label"),this.element.title=r?t(this.#t):"",this.element.replaceChildren(r?this.#i:this.#r?i:e)}};var Fl=/(?:npub|nprofile|note|nevent|naddr)1[02-9ac-hj-np-z]{20,}/i,uo=String.raw`(?:[\p{L}\p{N}-]+\.)+[\p{L}\p{N}-]{2,}(?::\d+)?`,Wl=new RegExp(`^${uo}(?:[/?#]\\S*)?$`,"u"),Vl=new RegExp(`^([\\w.+-]+)@(${uo})$`,"u");function po(n){let e=n.trim();if(/(?:nsec|ncryptsec)1/i.test(e))return"secret";let t=/^https?:/i.test(e)?e:Wl.test(e)?`https://${e}`:void 0;if(t){let s=Nn(t);if(!s)return"unknown";let o=e.match(Fl)?.[0],a=o&&Nn(o);if(a)return{...a,other:s};let l=new URL(t),c=l.pathname==="/"&&!l.search?Nn(`wss://${l.host}`):void 0;return{...s,other:c}}let[,i,r]=e.match(Vl)??[];return i&&r?{name:i,domain:r}:Nn(e)??"unknown"}function Nn(n){try{let{type:e}=Ae(n);return{id:n.replace(/^nostr:/i,""),type:e}}catch{return}}async function mo(n,e,t){let i=new URL(`https://${e}/.well-known/nostr.json`);i.searchParams.set("name",n.toLowerCase());try{let r=await fetch(i,{signal:t,credentials:"omit"}),{names:s}=await r.json(),o=s?.[n.toLowerCase()]??s?.[n];return typeof o=="string"&&/^[0-9a-f]{64}$/i.test(o)?o.toLowerCase():void 0}catch{return}}var jl=300,Kl=[0,300,1e3,3e3],_t=class{#e;#i;#n;#t=d("span",{class:"need",hidden:!0});#r=d("span");#a=d("button",{type:"button",class:"link-button",hidden:!0});element;#o;#s;constructor(e){this.#e=e;let{label:t,placeholder:i}=e;this.#i=d("input",{type:"text",placeholder:i,autocomplete:"off",autocapitalize:"off",spellcheck:!1}),this.#n=d("button",{type:"button",hidden:!0,onclick:()=>this.#l()}),this.element=d("div",{class:"field"},d("label",{},d("span",{class:"field-label"},t,this.#t),this.#i),this.#n,d("p",{class:"status",role:"status"},this.#r," ",this.#a)),this.#i.addEventListener("input",()=>{clearTimeout(this.#o),this.#o=setTimeout(()=>this.#f(),jl)}),this.#c(),Xe(()=>this.#c());for(let r of Kl)setTimeout(()=>this.#c(),r)}#c(){let{mine:e,myAccount:t}=this.#e.text,i=le();this.#n.textContent=i?t:e,this.#n.hidden=!i&&!window.nostr?.getPublicKey}setNeed(e){let{needed:t,optional:i}=this.#e.text;this.#t.hidden=e===void 0,this.#t.textContent=e?t:i,this.#t.classList.toggle("is-needed",e===!0),this.#i.setAttribute("aria-required",String(e===!0))}get value(){return this.#i.value}set(e){this.#i.value=e,this.#f()}async#l(){try{this.set(W(le()?.pubkey??await window.nostr.getPublicKey()))}catch{this.#d(this.#e.text.noKey,"bad")}}#d(e,t=""){this.#r.textContent=e,this.#r.className=t,this.#a.hidden=!0}#f(){clearTimeout(this.#o),this.#s?.abort();let{text:e,accountsOnly:t,onRead:i}=this.#e;if(!this.#i.value.trim()){this.#d(""),i(void 0);return}let r=po(this.#i.value);r==="secret"?(this.#i.value="",this.#d(e.secret,"bad"),i(void 0)):r==="unknown"?(this.#d(t?e.notAccount:e.unknown,"bad"),i(void 0)):"name"in r?this.#p(r.name,r.domain):this.#m(r,r.other)}async#p(e,t){let{text:i,onRead:r}=this.#e,{signal:s}=this.#s=new AbortController;this.#d(i.looking),r(void 0);let o=await mo(e,t,s);s.aborted||(o?this.#m({id:W(o),type:"profile"}):this.#d(i.nameNotFound,"bad"))}#m(e,t){let{text:i,accountsOnly:r,onRead:s}=this.#e;if(r){if(e.type!=="profile"){this.#d(i.notAccount,"bad"),s(void 0);return}this.#d(""),s({...e,id:W(fe(e.id))});return}this.#d(i.recognized[e.type],"good"),t&&(this.#a.textContent=i.readAs[t.type],this.#a.onclick=()=>this.#m(t,e),this.#a.hidden=!1),s(e)}};var yt=class{#e;#i;#n=ue(44);#t=d("a",{class:"person-name",target:"_blank",rel:"noopener noreferrer"});#r=d("div",{class:"person-id"});#a=d("div",{class:"person-id"});#o=d("div",{class:"person",hidden:!0},this.#n,d("div",{},this.#t,this.#a,this.#r));#s=d("p",{class:"status",role:"status"});element=d("div",{},this.#o,this.#s);#c;constructor(e,t){this.#e=e,this.#i=t}say(e){this.#c?.abort(),this.#o.hidden=!0,this.#l("",e)}check(e,t,i,r={}){this.#c?.abort();let s=this.#c=new AbortController,{signal:o}=s,{client:a,profiles:l,cache:c}=U(),h=t?fe(t):void 0,f,u=(m,g)=>{let b=W(m);this.#t.textContent=g?.name??this.#i.nameless,this.#t.title=g?.name??"",this.#t.href=`https://njump.me/${b}`,this.#r.textContent=Se(b),se(this.#n,g?.picture),this.#o.hidden=!1},p;this.#o.hidden=!0,this.#a.textContent="",this.#l("",this.#e.checking),new Oe({client:a,profiles:l,cache:c,target:lt(e,h),pubkey:h,relays:i,force:!0,signal:o,listener:{onPubkey:m=>p=m,onProfile:(m,g)=>{u(g,m),f!==g&&(f=g,r.onFound?.(g))},onProvider:m=>{this.#a.textContent=m?.label??"",m?this.#l("good",this.#e.ready):this.#l("",this.#e.checking)},onDoubt:m=>r.onDoubt?.(m),onError:m=>{p&&!f&&u(p);let{notReady:g,fixAddress:b}=this.#e,x=m instanceof T&&["noAddress","zapsUnsupported"].includes(m.code);this.#l("bad",[g,Re(m,this.#i),x?b:""].join(" ")),m instanceof T&&["noRelayContact","relayUnreachable"].includes(m.code)&&r.onNobody?.()}}})}#l(e,t){this.#s.className=`status ${e}`,this.#s.textContent=t}};var go="http://www.w3.org/2000/svg",Gl={ja:[[1e4,"\u3081\u3061\u3083\u304F\u3061\u3083\u52A9\u304B\u308A\u307E\u3057\u305F\uFF01"],[1e3,"\u3044\u3064\u3082\u898B\u3066\u307E\u3059\u3001\u5FDC\u63F4\u3057\u3066\u307E\u3059\uFF01"],[21,"\u30CA\u30A4\u30B9\u26A1"]],en:[[1e4,"This helped so much!"],[1e3,"Love your work, keep it up!"],[21,"Nice \u26A1"]]};function yo(n,e,t,i){let r=ee(e),s={profiles:U().profiles,relays:[],checkNames:!1,amountColors:!0,text:r,language:e,signal:new AbortController().signal},o=Gl[e].map(([u,p],m)=>({id:String(m),createdAt:Math.floor(Date.now()/1e3)-60*(3+m*50),signer:"",comment:p,msats:u*1e3,invoice:"",recipient:""})),a=n==="row"?r.zapShort:r.zap,l=d("span",{class:"zap-button"},He(),t||a),c=d("div",{});if(n==="button")c.append(l);else{let u=n==="row"?new gt(s,()=>{}):new mt({card:s,onMore(){},onOpen(){}});u.update({verified:o,hasUnverified:!1,state:"end",failure:""});let p=n==="list"?d("div",{class:"list-head"},d("strong",{},r.received),l):void 0;c.append(...p?[p,u.element]:[d("div",{class:"row"},u.element,l)])}let h=d("div",{class:"sample"});h.inert=!0;let f=()=>c.className=`look ${h.isConnected?ht(h):"dark"}`;return f(),requestAnimationFrame(f),c.append(mn(f)),Ke(c,i),h.attachShadow({mode:"open"}).append(d("style",{},dt+Ln),c),h}function bo(n){let e=document.createElementNS(go,"svg");e.setAttribute("viewBox","0 0 72 48"),e.setAttribute("aria-hidden","true");let t={list:[[8,6,56,10,"#d00000"],[8,19,56,10,"#ffb300"],[8,32,56,10,"#1565c0"]],row:[[3,18,16,12,"#d00000"],[22,18,16,12,"#ffb300"],[43,18,26,12,"#0f0f0f"]],button:[[20,17,32,14,"#0f0f0f"]]};for(let[i,r,s,o,a]of t[n]){let l=document.createElementNS(go,"rect");for(let[c,h]of Object.entries({x:i,y:r,width:s,height:o,fill:a,rx:2}))l.setAttribute(c,String(h));e.append(l)}return e}var Yl=8,Mn=30,Xl="https://cdn.jsdelivr.net/npm/anyzap@1";function Ot(n){let{id:e,npub:t,relays:i,color:r,perPage:s,show:o}=n;return{target:s?"page":e,...t&&{to:t},...i.length>0&&{relays:i.join(",")},...o!=="list"&&{show:o},...r&&{color:r}}}function xo(n){return[`<any-zap
${Object.entries(Ot(n)).map(([t,i])=>`  ${t}="${wo(i)}"`).join(`
`)}>${wo(n.label??"")}</any-zap>`,`<script src="${Xl}" async><\/script>`].join(`
`)}var wo=n=>n.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function In(n){let e=n.replace(/(?![\u200c\u200d\ufe0e\ufe0f])[\p{DI}\p{Cs}]/gu,"").replace(/[\s\p{Cc}]+/gu," ").replace(new RegExp("(\\p{M}{3})\\p{M}+","gu"),"$1").trim().slice(0,Mn).replace(new RegExp("\\p{Cs}$","u"),"").trim();return/[\p{L}\p{N}\p{P}\p{S}]/u.test(e)?e:void 0}function vo(n,{id:e,npub:t,relays:i,color:r,label:s}){let o=new URLSearchParams({target:e});t&&o.set("to",t),i.length>0&&o.set("relays",i.join(",")),r&&o.set("color",r.slice(1)),s&&o.set("label",s);let a=new URL(n);return a.hash=o.toString().replaceAll("%3A",":").replaceAll("%2F","/").replaceAll("%2C",","),a.href}function Eo(n){let e=new URLSearchParams(n.replace(/^#/,"")),t=e.get("target")??"",i=e.get("to")??void 0;try{let{type:s}=Ae(t);if(i===void 0&&s==="page")return;i!==void 0&&fe(i)}catch{return}let r=e.get("color")??"";return{id:t,npub:i,relays:Z((e.get("relays")??"").split(","),{publicOnly:!0}).slice(0,Yl),color:/^[0-9a-f]{6}$/i.test(r)?`#${r}`:void 0,label:In(e.get("label")??"")}}var Ao="#0f0f0f",So=["list","row","button"],Jl=300,Ql=2e3,De=1024,_n=class{#e;#i;#n;#t;#r;#a=d("fieldset",{hidden:!0});#o=d("div",{class:"note",hidden:!0});#s=d("p",{class:"hint"});#c=d("input",{type:"color",value:Ao});#l=d("button",{type:"button",class:"link-button",hidden:!0});#d=d("span",{class:"hint"});#f=d("input",{type:"text",maxLength:Mn});#p;#m;#g;#u=d("div",{class:"stage-page"});#w;#b;#h=d("code");#y;#x=d("a",{class:"button",target:"_blank",rel:"noopener"});#v=d("p",{class:"hint",role:"status"});#A=d("div",{class:"qr"});element;#S;#E;#N=!1;#k=!1;#T=!1;#R="list";#C;#O="";#_;constructor(e,t){let i=this.#e=Ze(e);this.#i=t,this.#g=e,this.#n=new yt(i,ee(e)),this.#y=d("input",{type:"text",readOnly:!0,label:i.linkLabel}),this.#t=new _t({text:i,label:i.whatLabel,placeholder:"npub1... / https://... / wss://...",onRead:r=>{this.#S=r,this.#T=!1,this.#k=!1,this.#H(),this.#P()}}),this.#r=new _t({text:i,label:i.whoLabel,placeholder:"npub1... / name@domain",accountsOnly:!0,onRead:r=>{this.#E=r?.id,this.#N=!r&&this.#r.value.trim()!=="",this.#P()}}),this.#b=d("p",{class:"hint",hidden:!0},i.previewScope),this.#w=d("p",{class:"hint"}),this.#p=d("p",{class:"hint waiting"},i.resultWaiting),this.#m=this.#B(),this.element=d("div",{class:"setup"},d("div",{class:"steps"},Ji("1",i.what,d("p",{class:"hint"},i.whatHint),this.#t.element,this.#a),Ji("2",i.who,this.#s,this.#r.element,this.#n.element,this.#o),this.#D()),this.#L(),d("div",{class:"results"},d("h2",{class:"said"},i.use),this.#p,this.#m)),this.#P()}restore(e){this.#f.value=e.#f.value,this.#c.value=e.#c.value,this.#C=e.#C,this.#t.set(e.#t.value),this.#r.set(e.#r.value);for(let t of["kind","scope","page"]){let i=s=>[...s.element.querySelectorAll(`input[name="${t}"]`)],r=i(this)[i(e).findIndex(({checked:s})=>s)];r&&(r.checked=!0,r.dispatchEvent(new Event("change")))}e.#n.say("")}#D(){let{look:e,shows:t,label:i,color:r,colorHint:s,standard:o}=this.#e,a=Qi("kind",So.map(c=>[t[c],c]),"list",c=>{this.#R=c,this.#P()});a.forEach((c,h)=>c.append(bo(So[h]))),this.#f.addEventListener("input",()=>this.#P()),this.#c.addEventListener("input",()=>{this.#C=this.#c.value,this.#P()});let l=()=>{this.#c.value=Ao,this.#C=void 0,this.#P()};return this.#l.textContent=o,this.#l.addEventListener("click",()=>{this.#c.focus(),l()}),Ji("3",e,d("fieldset",{class:"kinds"},d("legend",{class:"said"},e),...a),this.#v,d("label",{class:"field"},d("span",{class:"field-label"},i),this.#f,this.#d),d("div",{class:"field"},d("label",{},d("span",{class:"field-label"},r),this.#c),this.#l,d("p",{class:"hint"},s)))}#L(){let{preview:e,lightPage:t,darkPage:i}=this.#e,r=Qi("page",[[t,!1],[i,!0]],!0,s=>{this.#u.classList.toggle("is-light",!s)});return d("div",{class:"stage"},d("div",{class:"stage-inside"},d("div",{class:"stage-head"},d("h2",{},e),d("fieldset",{class:"pages"},d("legend",{class:"said"},e),...r)),this.#u,this.#w,this.#b))}#B(){let e=this.#e;return this.#y.addEventListener("focus",()=>this.#y.select()),this.#x.textContent=e.openLink,d("div",{hidden:!0},d("section",{},d("h3",{},e.code),d("p",{class:"hint"},e.codeHint),d("pre",{tabIndex:0},this.#h),this.#U("main-button",()=>this.#h.textContent??"")),d("section",{},d("h3",{},e.link),d("p",{class:"hint"},e.linkHint),d("div",{class:"field-row"},this.#y,this.#x),this.#U("main-button",()=>this.#y.value),this.#A,d("button",{type:"button",onclick:()=>this.#V()},e.saveQr)))}#U(e,t){let{copy:i,copied:r,copyFailed:s}=this.#e,o=d("button",{type:"button",class:e},i);return o.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(t()),o.textContent=r}catch{o.textContent=s}setTimeout(()=>o.textContent=i,Ql)}),o}#H(){let{pageScope:e,accountScope:t,thisPage:i,thisAccount:r,eachPage:s,eachPageHint:o}=this.#e,a=this.#S?.type;if(this.#a.hidden=a!=="profile"&&a!=="page",this.#a.hidden)return;let l=a==="page",c=[[l?i:r,!1],[s,!0]];this.#a.replaceChildren(d("legend",{},l?e:t),...Qi("scope",c,this.#T,h=>{this.#T=h,this.#P()}),d("p",{class:"hint"},o))}get#$(){return!this.#N&&(this.#E!==void 0||!this.#Z)}get#Z(){return this.#k||this.#S?.type==="page"}get#z(){let e=this.#S;if(!e||!this.#$)return;let t=this.#T&&e.type==="profile"?W(fe(e.id)):void 0;return{id:e.id,npub:this.#E??t,relays:[],color:this.#C,perPage:this.#T,show:this.#R,label:In(this.#f.value)}}#P(){this.#r.setNeed(this.#S&&this.#Z),this.#s.textContent=this.#q(),this.#F();let{zap:e,zapShort:t}=ee(this.#g);this.#v.textContent=this.#e.showHints[this.#R],this.#d.textContent=this.#e.labelHint(this.#R==="row"?t:e,Mn),this.#l.hidden=this.#C===void 0;let i=this.#z;if(this.#p.hidden=i!==void 0,this.#m.hidden=i===void 0,clearTimeout(this.#_),this.#w.textContent=i?this.#e.previewHint:this.#e.sample,!i){this.#b.hidden=!0,this.#u.replaceChildren(yo(this.#R,this.#g,In(this.#f.value),this.#C));return}this.#b.hidden=!i.perPage,this.#h.textContent=xo(i);let r=vo(this.#i,this.#M(i));r!==this.#y.value&&(this.#y.value=r,this.#x.href=r,this.#A.replaceChildren(bn(r))),this.#_=setTimeout(()=>this.#I(i),Jl)}#q(){let{whoStart:e,whoNeeded:t,whoRelay:i,whoOwner:r,relayNobody:s}=this.#e;if(this.#k)return s;switch(this.#S?.type){case void 0:return e;case"page":return t;case"relay":return i;default:return r}}#M(e){return{...e,npub:this.#E}}#I(e){let t=this.#u.querySelector(ge)??document.createElement(ge),i={...Ot({...this.#M(e),perPage:!1}),lang:this.#g};for(let s of t.getAttributeNames())s in i||t.removeAttribute(s);for(let[s,o]of Object.entries(i))t.getAttribute(s)!==o&&t.setAttribute(s,o);let r=e.label??"";t.textContent!==r&&(t.textContent=r),t.isConnected||this.#u.replaceChildren(t)}#F(){let e=this.#S,t=this.#$?e?.id??this.#E:void 0,i=t?`${t} ${this.#E??""}`:"";if(t||this.#n.say(""),i===this.#O||(this.#O=i,this.#o.hidden=!0,!t))return;let r=!1;this.#n.check(t,this.#E,[],{onDoubt:s=>{r=s==="contact";let{otherAdmin:o,unknownAdmin:a}=this.#e,l=s==="otherAdmin"?o:s==="unknownAdmin"?a:void 0;l&&(this.#o.replaceChildren(d("p",{},l)),this.#o.hidden=!1)},onNobody:()=>{this.#k=!0,this.#P()},onFound:s=>{r&&this.#W(W(s))}})}#W(e){let{contact:t,adopt:i}=this.#e,r=()=>this.#r.set(e);this.#o.replaceChildren(d("p",{},t),d("button",{type:"button",onclick:r},i)),this.#o.hidden=!1}#V(){let e=this.#A.querySelector("svg");if(!e)return;let t=new Image;t.onload=()=>{let r=d("canvas",{width:De,height:De}),s=r.getContext("2d");s.fillStyle="#fff",s.fillRect(0,0,De,De),s.imageSmoothingEnabled=!1,s.drawImage(t,0,0,De,De),d("a",{href:r.toDataURL("image/png"),download:"zap-qr.png"}).click()};let i=e.cloneNode(!0);i.setAttribute("width",String(De)),i.setAttribute("height",String(De)),t.src=`data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(i))}`}};function Ji(n,e,...t){return d("section",{},d("h2",{},d("span",{class:"number"},n),e),...t)}function Qi(n,e,t,i){return e.map(([r,s])=>{let o=d("input",{type:"radio",name:n,checked:s===t});return o.addEventListener("change",()=>i(s)),d("label",{class:"choice"},o,d("span",{},r))})}function ko(n,e,t){let i=Ze(n),r=Eo(e),s=d("p",{class:"make-yours"},d("a",{href:t.href},i.makeYours));if(!r)return{element:d("section",{class:"share"},d("p",{role:"alert"},i.badLink),s),close(){}};let{id:o,npub:a,relays:l}=r,c=new AbortController,{type:h,label:f,link:u}=Ae(o),p=d("a",{class:"share-target",href:u,target:"_blank",rel:"noopener noreferrer"},f);(h==="event"||h==="address")&&ed(r,p,c.signal);let m=new yt(i,ee(n)),g=d("p",{class:"note",hidden:!0});m.check(o,a,l,{onDoubt:S=>{S!=="otherAdmin"&&S!=="unknownAdmin"||(g.textContent=ee(n).doubts[S],g.hidden=!1)}});let b=document.createElement(ge),x=Ot({...r,perPage:!1,show:"list"});for(let[S,_]of Object.entries(x))b.setAttribute(S,_);return b.setAttribute("lang",n),b.textContent=r.label??"",{element:d("section",{class:"share"},d("h2",{},i.zapFor),p,d("h2",{},i.recipient),m.element,g,b,s),close(){c.abort()}}}function ed({id:n,relays:e},t,i){let{eventId:r,address:s,relayHints:o}=Ee(n),a=Z(o,{publicOnly:!0}).slice(0,3),l=Z([...e.length>0?e:de,...a]);new Be(U().client,l,i).watch(r??s,h=>t.textContent=h.text)}var tr=document.querySelector("main"),bt=tr.dataset.page==="share",er=new URL(bt?"../":"./",document.location.href.replace(/[?#].*/,"")),To="https://github.com/Lokuyow/anyzap",Lo=st(void 0),Ro=new Pn(Lo),On,Bn;function Co(n){let e=Ze(n);document.documentElement.lang=n,Ro.language=n;let t=n==="ja"?"en":"ja",i={target:"_blank",rel:"noopener"};On?.close(),On=void 0;let r;if(bt)On=ko(n,document.location.hash,er),r=On.element;else{let l=Bn;Bn=new _n(n,new URL("zap/",er)),l&&Bn.restore(l),r=Bn.element}let s=d("nav",{},d(bt?"h1":"span",{class:"brand"},d("a",{href:er.href},"anyzap")),d("div",{class:"bar-end"},d("button",{type:"button",class:"link-button",lang:t,onclick:()=>Co(t)},e.otherLanguage),Ro.element)),o=bt?d("header",{class:"slim"},s):d("header",{},s,d("h1",{},...e.headline.flatMap(td)),d("p",{},e.tagline));if(tr.replaceChildren(o,r),bt)return;let a=document.createElement("any-zap");for(let[l,c]of Object.entries(nd))a.setAttribute(l,c);a.setAttribute("lang",n),a.setAttribute("heading",e.ownZaps),a.textContent=e.zapUs,tr.append(d("div",{class:"own-zaps"},d("section",{},d("h2",{},e.ownZaps),d("p",{class:"hint"},e.ownZapsHint),a)),d("footer",{},d("p",{},d("a",{href:To,...i},e.source)," \u30FB ",d("a",{href:`${To}#readme`,...i},e.readme)),d("p",{},`${e.by} `,d("a",{href:"https://lokuyow.github.io/",...i},"Lokuyow"))))}function td(n){return[d("span",{},...n.flatMap((e,t)=>t>0?[d("wbr"),e]:[e]))," "]}var nd={show:"row",target:"https://lokuyow.github.io/anyzap/",to:"npub1a3pvwe2p3v7mnjz6hle63r628wl9w567aw7u23fzqs062v5vqcqqu3sgh3"};Co(Lo);bt&&window.addEventListener("hashchange",()=>document.location.reload());})();
