/*! anyzap | MIT License | (c) 2024 Lokuyow | https://github.com/Lokuyow/anyzap
Includes parts of nostr-zap (MIT, (c) 2023 Sam Samskies) and nostr-components (MIT, (c) 2025 saiy2k), and the libraries named in THIRD_PARTY_LICENSES.txt */
"use strict";(()=>{function d(t,e={},...n){let r=document.createElement(t),{class:o,label:i,...s}=e;return o&&(r.className=o),i&&r.setAttribute("aria-label",i),Object.assign(r,s),r.append(...n.filter(a=>a!==void 0)),r}var Jo=new Intl.NumberFormat,fe=t=>Jo.format(t),lt=t=>fe(Math.floor(t/1e3)),Qo=[["year",365*24*3600],["month",720*3600],["day",24*3600],["hour",3600],["minute",60]];function Vn(t,e){let n=Math.max(0,Date.now()/1e3-t),[r,o]=Qo.find(([,s])=>n>=s)??["second",1];return new Intl.RelativeTimeFormat(e,{style:"short",numeric:"auto"}).format(r==="second"?0:-Math.floor(n/o),r)}function dt(t){if(t)try{let e=new URL(t);return e.protocol==="https:"||e.protocol==="http:"?e.href:void 0}catch{return}}function ut(t,e){let n=e?.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i)?.[1];if(!n)return;let r=n.length===3?[...n].map(c=>c+c).join(""):n,[o,i,s]=[0,2,4].map(c=>parseInt(r.slice(c,c+2),16)),a=(o*299+i*587+s*114)/1e3<128;t.style.setProperty("--accent",`#${r}`),t.style.setProperty("--on-accent",a?"#fff":"#000")}var ne="any-zap",jn=["target","to","relays","show","view","heading","color","amount-colors","anonymous","lang"];function Fn(t){return t.localName===ne?!1:t.hasAttribute("data-anyzap-target")?!0:t.hasAttribute("data-nzv-id")?!t.hasAttribute("data-zap-view-id"):t.hasAttribute("data-npub")&&!window.nostrZap}function ht(t){let e=t.localName===ne;if(!e&&!t.hasAttribute("data-anyzap-target"))return ei(t);let n=s=>Kn(t,e?s:`data-anyzap-${s}`),r=n("target");if(!r)throw new Error("The element names nothing to zap");let o=n("view"),i=t.getAttribute(e?"anonymous":"data-anyzap-anonymous");return{target:r==="page"?ni():r,to:n("to"),relays:n("relays")?.split(","),heading:n("heading"),view:ti(o)?o:"list",amountColors:n("amount-colors")!=="false",anonymous:i!==null&&i!=="false",lang:n("lang"),color:n("color")}}function ei(t){let e=o=>Kn(t,`data-${o}`),n=e("nzv-id"),r=n??e("naddr")??e("note-id")??e("npub");if(!r)throw new Error("The element names nothing to zap");return{target:r,to:e("npub"),relays:(e("relay-urls")??e("relays"))?.split(","),heading:e("title"),view:n?"list":"send",amountColors:e("zap-color-mode")?.toLowerCase()!=="false",anonymous:e("anon")==="true",color:e("button-color")}}var Kn=(t,e)=>t.getAttribute(e)?.trim()||void 0,ti=t=>t==="list"||t==="send";function ni(){return[document.querySelector('link[rel="canonical"][href]')?.href,document.querySelector('meta[property="og:url"]')?.content].map(dt).find(e=>e!==void 0)??document.location.href}function Wt(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"}function Ce(t,e=""){if(!Number.isSafeInteger(t)||t<0){let n=e&&`"${e}" `;throw new Error(`${n}expected integer >= 0, got ${t}`)}}function H(t,e,n=""){let r=Wt(t),o=t?.length,i=e!==void 0;if(!r||i&&o!==e){let s=n&&`"${n}" `,a=i?` of length ${e}`:"",c=r?`length=${o}`:`type=${typeof t}`;throw new Error(s+"expected Uint8Array"+a+", got "+c)}return t}function Vt(t,e=!0){if(t.destroyed)throw new Error("Hash instance has been destroyed");if(e&&t.finished)throw new Error("Hash#digest() has already been called")}function Gn(t,e){H(t,void 0,"digestInto() output");let n=e.outputLen;if(t.length<n)throw new Error('"digestInto() output" expected to be of length >='+n)}function Fe(...t){for(let e=0;e<t.length;e++)t[e].fill(0)}function ft(t){return new DataView(t.buffer,t.byteOffset,t.byteLength)}function X(t,e){return t<<32-e|t>>>e}var Xn=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",ri=Array.from({length:256},(t,e)=>e.toString(16).padStart(2,"0"));function N(t){if(H(t),Xn)return t.toHex();let e="";for(let n=0;n<t.length;n++)e+=ri[t[n]];return e}var ae={_0:48,_9:57,A:65,F:70,a:97,f:102};function Yn(t){if(t>=ae._0&&t<=ae._9)return t-ae._0;if(t>=ae.A&&t<=ae.F)return t-(ae.A-10);if(t>=ae.a&&t<=ae.f)return t-(ae.a-10)}function M(t){if(typeof t!="string")throw new Error("hex string expected, got "+typeof t);if(Xn)return Uint8Array.fromHex(t);let e=t.length,n=e/2;if(e%2)throw new Error("hex string expected, got unpadded hex of length "+e);let r=new Uint8Array(n);for(let o=0,i=0;o<n;o++,i+=2){let s=Yn(t.charCodeAt(i)),a=Yn(t.charCodeAt(i+1));if(s===void 0||a===void 0){let c=t[i]+t[i+1];throw new Error('hex string expected, got non-hex character "'+c+'" at index '+i)}r[o]=s*16+a}return r}function re(...t){let e=0;for(let r=0;r<t.length;r++){let o=t[r];H(o),e+=o.length}let n=new Uint8Array(e);for(let r=0,o=0;r<t.length;r++){let i=t[r];n.set(i,o),o+=i.length}return n}function Jn(t,e={}){let n=(o,i)=>t(i).update(o).digest(),r=t(void 0);return n.outputLen=r.outputLen,n.blockLen=r.blockLen,n.create=o=>t(o),Object.assign(n,e),Object.freeze(n)}function Ke(t=32){let e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");return e.getRandomValues(new Uint8Array(t))}var Qn=t=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,t])});function rr(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"}function or(t,e){return Array.isArray(e)?e.length===0?!0:t?e.every(n=>typeof n=="string"):e.every(n=>Number.isSafeInteger(n)):!1}function oi(t){if(typeof t!="function")throw new Error("function expected");return!0}function Ge(t,e){if(typeof e!="string")throw new Error(`${t}: string expected`);return!0}function ir(t){if(!Number.isSafeInteger(t))throw new Error(`invalid integer: ${t}`)}function jt(t){if(!Array.isArray(t))throw new Error("array expected")}function sr(t,e){if(!or(!0,e))throw new Error(`${t}: array of strings expected`)}function ar(t,e){if(!or(!1,e))throw new Error(`${t}: array of numbers expected`)}function ii(...t){let e=i=>i,n=(i,s)=>a=>i(s(a)),r=t.map(i=>i.encode).reduceRight(n,e),o=t.map(i=>i.decode).reduce(n,e);return{encode:r,decode:o}}function si(t){let e=typeof t=="string"?t.split(""):t,n=e.length;sr("alphabet",e);let r=new Map(e.map((o,i)=>[o,i]));return{encode:o=>(jt(o),o.map(i=>{if(!Number.isSafeInteger(i)||i<0||i>=n)throw new Error(`alphabet.encode: digit index outside alphabet "${i}". Allowed: ${t}`);return e[i]})),decode:o=>(jt(o),o.map(i=>{Ge("alphabet.decode",i);let s=r.get(i);if(s===void 0)throw new Error(`Unknown letter: "${i}". Allowed: ${t}`);return s}))}}function ai(t=""){return Ge("join",t),{encode:e=>(sr("join.decode",e),e.join(t)),decode:e=>(Ge("join.decode",e),e.split(t))}}var cr=(t,e)=>e===0?t:cr(e,t%e),mt=(t,e)=>t+(e-cr(t,e)),pt=(()=>{let t=[];for(let e=0;e<40;e++)t.push(2**e);return t})();function Ft(t,e,n,r){if(jt(t),e<=0||e>32)throw new Error(`convertRadix2: wrong from=${e}`);if(n<=0||n>32)throw new Error(`convertRadix2: wrong to=${n}`);if(mt(e,n)>32)throw new Error(`convertRadix2: carry overflow from=${e} to=${n} carryBits=${mt(e,n)}`);let o=0,i=0,s=pt[e],a=pt[n]-1,c=[];for(let l of t){if(ir(l),l>=s)throw new Error(`convertRadix2: invalid data word=${l} from=${e}`);if(o=o<<e|l,i+e>32)throw new Error(`convertRadix2: carry overflow pos=${i} from=${e}`);for(i+=e;i>=n;i-=n)c.push((o>>i-n&a)>>>0);let h=pt[i];if(h===void 0)throw new Error("invalid carry");o&=h-1}if(o=o<<n-i&a,!r&&i>=e)throw new Error("Excess padding");if(!r&&o>0)throw new Error(`Non-zero padding: ${o}`);return r&&i>0&&c.push(o>>>0),c}function ci(t,e=!1){if(ir(t),t<=0||t>32)throw new Error("radix2: bits should be in (0..32]");if(mt(8,t)>32||mt(t,8)>32)throw new Error("radix2: carry overflow");return{encode:n=>{if(!rr(n))throw new Error("radix2.encode input should be Uint8Array");return Ft(Array.from(n),8,t,!e)},decode:n=>(ar("radix2.decode",n),Uint8Array.from(Ft(n,t,8,e)))}}function er(t){return oi(t),function(...e){try{return t.apply(null,e)}catch{}}}var Kt=ii(si("qpzry9x8gf2tvdw0s3jn54khce6mua7l"),ai("")),tr=[996825010,642813549,513874426,1027748829,705979059];function Ye(t){let e=t>>25,n=(t&33554431)<<5;for(let r=0;r<tr.length;r++)(e>>r&1)===1&&(n^=tr[r]);return n}function nr(t,e,n=1){let r=t.length,o=1;for(let i=0;i<r;i++){let s=t.charCodeAt(i);if(s<33||s>126)throw new Error(`Invalid prefix (${t})`);o=Ye(o)^s>>5}o=Ye(o);for(let i=0;i<r;i++)o=Ye(o)^t.charCodeAt(i)&31;for(let i of e)o=Ye(o)^i;for(let i=0;i<6;i++)o=Ye(o);return o^=n,Kt.encode(Ft([o%pt[30]],30,5,!1))}function li(t){let e=t==="bech32"?1:734539939,n=ci(5),r=n.decode,o=n.encode,i=er(r);function s(u,f,p=90){Ge("bech32.encode prefix",u),rr(f)&&(f=Array.from(f)),ar("bech32.encode",f);let g=u.length;if(g===0)throw new TypeError(`Invalid prefix length ${g}`);let b=g+7+f.length;if(p!==!1&&b>p)throw new TypeError(`Length ${b} exceeds limit ${p}`);let v=u.toLowerCase(),_=nr(v,f,e);return`${v}1${Kt.encode(f)}${_}`}function a(u,f=90){Ge("bech32.decode input",u);let p=u.length;if(p<8||f!==!1&&p>f)throw new TypeError(`invalid string length: ${p} (${u}). Expected (8..${f})`);let g=u.toLowerCase();if(u!==g&&u!==u.toUpperCase())throw new Error("String must be lowercase or uppercase");let b=g.lastIndexOf("1");if(b===0||b===-1)throw new Error('Letter "1" must be present between prefix and data only');let v=g.slice(0,b),_=g.slice(b+1);if(_.length<6)throw new Error("Data must be at least 6 characters long");let I=Kt.decode(_).slice(0,-6),O=nr(v,I,e);if(!_.endsWith(O))throw new Error(`Invalid checksum in ${u}: expected "${O}"`);return{prefix:v,words:I}}let c=er(a);function l(u){let{prefix:f,words:p}=a(u,!1);return{prefix:f,words:p,bytes:r(p)}}function h(u,f){return s(u,o(f))}return{encode:s,decode:a,encodeFromBytes:h,decodeToBytes:l,decodeUnsafe:c,fromWords:r,fromWordsUnsafe:i,toWords:o}}var oe=li("bech32");var gt=new TextDecoder("utf-8"),bt=new TextEncoder;var lr=5e3;function di(t){let e=new Uint8Array(4);return e[0]=t>>24&255,e[1]=t>>16&255,e[2]=t>>8&255,e[3]=t&255,e}function dr(t){let{prefix:e,words:n}=oe.decode(t,lr),r=new Uint8Array(oe.fromWords(n));switch(e){case"nprofile":{let o=Yt(r);if(!o[0]?.[0])throw new Error("missing TLV 0 for nprofile");if(o[0][0].length!==32)throw new Error("TLV 0 should be 32 bytes");return{type:"nprofile",data:{pubkey:N(o[0][0]),relays:o[1]?o[1].map(i=>gt.decode(i)):[]}}}case"nevent":{let o=Yt(r);if(!o[0]?.[0])throw new Error("missing TLV 0 for nevent");if(o[0][0].length!==32)throw new Error("TLV 0 should be 32 bytes");if(o[2]&&o[2][0].length!==32)throw new Error("TLV 2 should be 32 bytes");if(o[3]&&o[3][0].length!==4)throw new Error("TLV 3 should be 4 bytes");return{type:"nevent",data:{id:N(o[0][0]),relays:o[1]?o[1].map(i=>gt.decode(i)):[],author:o[2]?.[0]?N(o[2][0]):void 0,kind:o[3]?.[0]?parseInt(N(o[3][0]),16):void 0}}}case"naddr":{let o=Yt(r);if(!o[0]?.[0])throw new Error("missing TLV 0 for naddr");if(!o[2]?.[0])throw new Error("missing TLV 2 for naddr");if(o[2][0].length!==32)throw new Error("TLV 2 should be 32 bytes");if(!o[3]?.[0])throw new Error("missing TLV 3 for naddr");if(o[3][0].length!==4)throw new Error("TLV 3 should be 4 bytes");return{type:"naddr",data:{identifier:gt.decode(o[0][0]),pubkey:N(o[2][0]),kind:parseInt(N(o[3][0]),16),relays:o[1]?o[1].map(i=>gt.decode(i)):[]}}}case"nsec":return{type:e,data:r};case"npub":case"note":return{type:e,data:N(r)};default:throw new Error(`unknown prefix ${e}`)}}function Yt(t){let e={},n=t;for(;n.length>0;){if(n.length<2)throw new Error("not enough data to read TLV");let r=n[0],o=n[1],i=n.slice(2,2+o);if(n=n.slice(2+o),i.length<o)throw new Error(`not enough data to read on TLV ${r}`);e[r]=e[r]||[],e[r].push(i)}return e}function W(t){return ui("npub",M(t))}function yt(t,e){let n=oe.toWords(e);return oe.encode(t,n,lr)}function ui(t,e){return yt(t,e)}function ur(t){let e=Gt({0:[M(t.pubkey)],1:(t.relays||[]).map(n=>bt.encode(n))});return yt("nprofile",e)}function hr(t){let e;t.kind!==void 0&&(e=di(t.kind));let n=Gt({0:[M(t.id)],1:(t.relays||[]).map(r=>bt.encode(r)),2:t.author?[M(t.author)]:[],3:e?[new Uint8Array(e)]:[]});return yt("nevent",n)}function fr(t){let e=new ArrayBuffer(4);new DataView(e).setUint32(0,t.kind,!1);let n=Gt({0:[bt.encode(t.identifier)],1:(t.relays||[]).map(r=>bt.encode(r)),2:[M(t.pubkey)],3:[new Uint8Array(e)]});return yt("naddr",n)}function Gt(t){let e=[];return Object.entries(t).reverse().forEach(([n,r])=>{r.forEach(o=>{if(o.length>255)throw new Error(`TLV ${n} value is too long (${o.length} bytes, max 255)`);let i=new Uint8Array(o.length+2);i.set([parseInt(n)],0),i.set([o.length],1),i.set(o,2),e.push(i)})}),re(...e)}var J=["wss://relay.damus.io","wss://nos.lol","wss://relay.ditto.pub"],Be=["wss://purplepag.es","wss://directory.yabu.me","wss://relay.ditto.pub","wss://relay.damus.io"];var Xt=[21,100,500,1e3,5e3,1e4],Xe=[[1e4,"zap-amount-10k"],[5e3,"zap-amount-5k"],[2e3,"zap-amount-2k"],[1e3,"zap-amount-1k"],[500,"zap-amount-500"],[200,"zap-amount-200"],[100,"zap-amount-100"]],pr="lightning:",mr=[["Strike","strike:lightning:"],["Cash App","https://cash.app/launch/lightning/"],["Muun","muun:"],["Blue Wallet","bluewallet:lightning:"],["Wallet of Satoshi","walletofsatoshi:lightning:"],["Zebedee","zebedee:lightning:"],["Zeus LN","zeusln:lightning:"],["Phoenix","phoenix://"],["Breez","breez:"],["Bitcoin Beach","bitcoinbeach://"],["Blixt","blixtwallet:lightning:"],["River","river://"]];function gr(t,e,n){return t&e^~t&n}function br(t,e,n){return t&e^t&n^e&n}var wt=class{blockLen;outputLen;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(e,n,r,o){this.blockLen=e,this.outputLen=n,this.padOffset=r,this.isLE=o,this.buffer=new Uint8Array(e),this.view=ft(this.buffer)}update(e){Vt(this),H(e);let{view:n,buffer:r,blockLen:o}=this,i=e.length;for(let s=0;s<i;){let a=Math.min(o-this.pos,i-s);if(a===o){let c=ft(e);for(;o<=i-s;s+=o)this.process(c,s);continue}r.set(e.subarray(s,s+a),this.pos),this.pos+=a,s+=a,this.pos===o&&(this.process(n,0),this.pos=0)}return this.length+=e.length,this.roundClean(),this}digestInto(e){Vt(this),Gn(e,this),this.finished=!0;let{buffer:n,view:r,blockLen:o,isLE:i}=this,{pos:s}=this;n[s++]=128,Fe(this.buffer.subarray(s)),this.padOffset>o-s&&(this.process(r,0),s=0);for(let u=s;u<o;u++)n[u]=0;r.setBigUint64(o-8,BigInt(this.length*8),i),this.process(r,0);let a=ft(e),c=this.outputLen;if(c%4)throw new Error("_sha2: outputLen must be aligned to 32bit");let l=c/4,h=this.get();if(l>h.length)throw new Error("_sha2: outputLen bigger than state");for(let u=0;u<l;u++)a.setUint32(4*u,h[u],i)}digest(){let{buffer:e,outputLen:n}=this;this.digestInto(e);let r=e.slice(0,n);return this.destroy(),r}_cloneInto(e){e||=new this.constructor,e.set(...this.get());let{blockLen:n,buffer:r,length:o,finished:i,destroyed:s,pos:a}=this;return e.destroyed=s,e.finished=i,e.length=o,e.pos=a,o%n&&e.buffer.set(r),e}clone(){return this._cloneInto()}},ce=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]);var hi=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),pe=new Uint32Array(64),Jt=class extends wt{constructor(e){super(64,e,8,!1)}get(){let{A:e,B:n,C:r,D:o,E:i,F:s,G:a,H:c}=this;return[e,n,r,o,i,s,a,c]}set(e,n,r,o,i,s,a,c){this.A=e|0,this.B=n|0,this.C=r|0,this.D=o|0,this.E=i|0,this.F=s|0,this.G=a|0,this.H=c|0}process(e,n){for(let u=0;u<16;u++,n+=4)pe[u]=e.getUint32(n,!1);for(let u=16;u<64;u++){let f=pe[u-15],p=pe[u-2],g=X(f,7)^X(f,18)^f>>>3,b=X(p,17)^X(p,19)^p>>>10;pe[u]=b+pe[u-7]+g+pe[u-16]|0}let{A:r,B:o,C:i,D:s,E:a,F:c,G:l,H:h}=this;for(let u=0;u<64;u++){let f=X(a,6)^X(a,11)^X(a,25),p=h+f+gr(a,c,l)+hi[u]+pe[u]|0,b=(X(r,2)^X(r,13)^X(r,22))+br(r,o,i)|0;h=l,l=c,c=a,a=s+p|0,s=i,i=o,o=r,r=p+b|0}r=r+this.A|0,o=o+this.B|0,i=i+this.C|0,s=s+this.D|0,a=a+this.E|0,c=c+this.F|0,l=l+this.G|0,h=h+this.H|0,this.set(r,o,i,s,a,c,l,h)}roundClean(){Fe(pe)}destroy(){this.set(0,0,0,0,0,0,0,0),Fe(this.buffer)}},Qt=class extends Jt{A=ce[0]|0;B=ce[1]|0;C=ce[2]|0;D=ce[3]|0;E=ce[4]|0;F=ce[5]|0;G=ce[6]|0;H=ce[7]|0;constructor(){super(32)}};var ve=Jn(()=>new Qt,Qn(1));var tn=BigInt(0),en=BigInt(1);function nn(t,e=""){if(typeof t!="boolean"){let n=e&&`"${e}" `;throw new Error(n+"expected boolean, got type="+typeof t)}return t}function fi(t){if(typeof t=="bigint"){if(!mi(t))throw new Error("positive bigint expected, got "+t)}else Ce(t);return t}function yr(t){if(typeof t!="string")throw new Error("hex string expected, got "+typeof t);return t===""?tn:BigInt("0x"+t)}function Pe(t){return yr(N(t))}function rn(t){return yr(N(pi(H(t)).reverse()))}function xt(t,e){Ce(e),t=fi(t);let n=M(t.toString(16).padStart(e*2,"0"));if(n.length!==e)throw new Error("number too large");return n}function on(t,e){return xt(t,e).reverse()}function pi(t){return Uint8Array.from(t)}function wr(t){return Uint8Array.from(t,(e,n)=>{let r=e.charCodeAt(0);if(e.length!==1||r>127)throw new Error(`string contains non-ASCII character "${t[n]}" with code ${r} at position ${n}`);return r})}var mi=t=>typeof t=="bigint"&&tn<=t;function sn(t){let e;for(e=0;t>tn;t>>=en,e+=1);return e}var vt=t=>(en<<BigInt(t))-en;function Et(t,e={},n={}){if(!t||typeof t!="object")throw new Error("expected valid options object");function r(i,s,a){let c=t[i];if(a&&c===void 0)return;let l=typeof c;if(l!==s||c===null)throw new Error(`param "${i}" is invalid: expected ${s}, got ${l}`)}let o=(i,s)=>Object.entries(i).forEach(([a,c])=>r(a,c,s));o(e,!1),o(n,!0)}function an(t){let e=new WeakMap;return(n,...r)=>{let o=e.get(n);if(o!==void 0)return o;let i=t(n,...r);return e.set(n,i),i}}var D=BigInt(0),Z=BigInt(1),Ee=BigInt(2),Er=BigInt(3),Sr=BigInt(4),Tr=BigInt(5),gi=BigInt(7),kr=BigInt(8),bi=BigInt(9),Rr=BigInt(16);function Q(t,e){let n=t%e;return n>=D?n:e+n}function V(t,e,n){let r=t;for(;e-- >D;)r*=r,r%=n;return r}function xr(t,e){if(t===D)throw new Error("invert: expected non-zero number");if(e<=D)throw new Error("invert: expected positive modulus, got "+e);let n=Q(t,e),r=e,o=D,i=Z,s=Z,a=D;for(;n!==D;){let l=r/n,h=r%n,u=o-s*l,f=i-a*l;r=n,n=h,o=s,i=a,s=u,a=f}if(r!==Z)throw new Error("invert: does not exist");return Q(o,e)}function ln(t,e,n){if(!t.eql(t.sqr(e),n))throw new Error("Cannot find square root")}function Ar(t,e){let n=(t.ORDER+Z)/Sr,r=t.pow(e,n);return ln(t,r,e),r}function yi(t,e){let n=(t.ORDER-Tr)/kr,r=t.mul(e,Ee),o=t.pow(r,n),i=t.mul(e,o),s=t.mul(t.mul(i,Ee),o),a=t.mul(i,t.sub(s,t.ONE));return ln(t,a,e),a}function wi(t){let e=Ne(t),n=Lr(t),r=n(e,e.neg(e.ONE)),o=n(e,r),i=n(e,e.neg(r)),s=(t+gi)/Rr;return(a,c)=>{let l=a.pow(c,s),h=a.mul(l,r),u=a.mul(l,o),f=a.mul(l,i),p=a.eql(a.sqr(h),c),g=a.eql(a.sqr(u),c);l=a.cmov(l,h,p),h=a.cmov(f,u,g);let b=a.eql(a.sqr(h),c),v=a.cmov(l,h,b);return ln(a,v,c),v}}function Lr(t){if(t<Er)throw new Error("sqrt is not defined for small field");let e=t-Z,n=0;for(;e%Ee===D;)e/=Ee,n++;let r=Ee,o=Ne(t);for(;vr(o,r)===1;)if(r++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(n===1)return Ar;let i=o.pow(r,e),s=(e+Z)/Ee;return function(c,l){if(c.is0(l))return l;if(vr(c,l)!==1)throw new Error("Cannot find square root");let h=n,u=c.mul(c.ONE,i),f=c.pow(l,e),p=c.pow(l,s);for(;!c.eql(f,c.ONE);){if(c.is0(f))return c.ZERO;let g=1,b=c.sqr(f);for(;!c.eql(b,c.ONE);)if(g++,b=c.sqr(b),g===h)throw new Error("Cannot find square root");let v=Z<<BigInt(h-g-1),_=c.pow(u,v);h=g,u=c.sqr(_),f=c.mul(f,u),p=c.mul(p,_)}return p}}function xi(t){return t%Sr===Er?Ar:t%kr===Tr?yi:t%Rr===bi?wi(t):Lr(t)}var vi=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function Cr(t){let e={ORDER:"bigint",BYTES:"number",BITS:"number"},n=vi.reduce((r,o)=>(r[o]="function",r),e);return Et(t,n),t}function Ei(t,e,n){if(n<D)throw new Error("invalid exponent, negatives unsupported");if(n===D)return t.ONE;if(n===Z)return e;let r=t.ONE,o=e;for(;n>D;)n&Z&&(r=t.mul(r,o)),o=t.sqr(o),n>>=Z;return r}function dn(t,e,n=!1){let r=new Array(e.length).fill(n?t.ZERO:void 0),o=e.reduce((s,a,c)=>t.is0(a)?s:(r[c]=s,t.mul(s,a)),t.ONE),i=t.inv(o);return e.reduceRight((s,a,c)=>t.is0(a)?s:(r[c]=t.mul(s,r[c]),t.mul(s,a)),i),r}function vr(t,e){let n=(t.ORDER-Z)/Ee,r=t.pow(e,n),o=t.eql(r,t.ONE),i=t.eql(r,t.ZERO),s=t.eql(r,t.neg(t.ONE));if(!o&&!i&&!s)throw new Error("invalid Legendre symbol result");return o?1:i?0:-1}function Si(t,e){e!==void 0&&Ce(e);let n=e!==void 0?e:t.toString(2).length,r=Math.ceil(n/8);return{nBitLength:n,nByteLength:r}}var cn=class{ORDER;BITS;BYTES;isLE;ZERO=D;ONE=Z;_lengths;_sqrt;_mod;constructor(e,n={}){if(e<=D)throw new Error("invalid field: expected ORDER > 0, got "+e);let r;this.isLE=!1,n!=null&&typeof n=="object"&&(typeof n.BITS=="number"&&(r=n.BITS),typeof n.sqrt=="function"&&(this.sqrt=n.sqrt),typeof n.isLE=="boolean"&&(this.isLE=n.isLE),n.allowedLengths&&(this._lengths=n.allowedLengths?.slice()),typeof n.modFromBytes=="boolean"&&(this._mod=n.modFromBytes));let{nBitLength:o,nByteLength:i}=Si(e,r);if(i>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=e,this.BITS=o,this.BYTES=i,this._sqrt=void 0,Object.preventExtensions(this)}create(e){return Q(e,this.ORDER)}isValid(e){if(typeof e!="bigint")throw new Error("invalid field element: expected bigint, got "+typeof e);return D<=e&&e<this.ORDER}is0(e){return e===D}isValidNot0(e){return!this.is0(e)&&this.isValid(e)}isOdd(e){return(e&Z)===Z}neg(e){return Q(-e,this.ORDER)}eql(e,n){return e===n}sqr(e){return Q(e*e,this.ORDER)}add(e,n){return Q(e+n,this.ORDER)}sub(e,n){return Q(e-n,this.ORDER)}mul(e,n){return Q(e*n,this.ORDER)}pow(e,n){return Ei(this,e,n)}div(e,n){return Q(e*xr(n,this.ORDER),this.ORDER)}sqrN(e){return e*e}addN(e,n){return e+n}subN(e,n){return e-n}mulN(e,n){return e*n}inv(e){return xr(e,this.ORDER)}sqrt(e){return this._sqrt||(this._sqrt=xi(this.ORDER)),this._sqrt(this,e)}toBytes(e){return this.isLE?on(e,this.BYTES):xt(e,this.BYTES)}fromBytes(e,n=!1){H(e);let{_lengths:r,BYTES:o,isLE:i,ORDER:s,_mod:a}=this;if(r){if(!r.includes(e.length)||e.length>o)throw new Error("Field.fromBytes: expected "+r+" bytes, got "+e.length);let l=new Uint8Array(o);l.set(e,i?0:l.length-e.length),e=l}if(e.length!==o)throw new Error("Field.fromBytes: expected "+o+" bytes, got "+e.length);let c=i?rn(e):Pe(e);if(a&&(c=Q(c,s)),!n&&!this.isValid(c))throw new Error("invalid field element: outside of range 0..ORDER");return c}invertBatch(e){return dn(this,e)}cmov(e,n,r){return r?n:e}};function Ne(t,e={}){return new cn(t,e)}function Br(t){if(typeof t!="bigint")throw new Error("field order must be bigint");let e=t.toString(2).length;return Math.ceil(e/8)}function Ti(t){let e=Br(t);return e+Math.ceil(e/2)}function Pr(t,e,n=!1){H(t);let r=t.length,o=Br(e),i=Ti(e);if(r<16||r<i||r>1024)throw new Error("expected "+i+"-1024 bytes of input, got "+r);let s=n?rn(t):Pe(t),a=Q(s,e-Z)+Z;return n?on(a,o):xt(a,o)}var Ie=BigInt(0),Se=BigInt(1);function Je(t,e){let n=e.negate();return t?n:e}function pn(t,e){let n=dn(t.Fp,e.map(r=>r.Z));return e.map((r,o)=>t.fromAffine(r.toAffine(n[o])))}function Or(t,e){if(!Number.isSafeInteger(t)||t<=0||t>e)throw new Error("invalid window size, expected [1.."+e+"], got W="+t)}function un(t,e){Or(t,e);let n=Math.ceil(e/t)+1,r=2**(t-1),o=2**t,i=vt(t),s=BigInt(t);return{windows:n,windowSize:r,mask:i,maxNumber:o,shiftBy:s}}function Nr(t,e,n){let{windowSize:r,mask:o,maxNumber:i,shiftBy:s}=n,a=Number(t&o),c=t>>s;a>r&&(a-=i,c+=Se);let l=e*r,h=l+Math.abs(a)-1,u=a===0,f=a<0,p=e%2!==0;return{nextN:c,offset:h,isZero:u,isNeg:f,isNegF:p,offsetF:l}}var hn=new WeakMap,Mr=new WeakMap;function fn(t){return Mr.get(t)||1}function Ir(t){if(t!==Ie)throw new Error("invalid wNAF")}var St=class{BASE;ZERO;Fn;bits;constructor(e,n){this.BASE=e.BASE,this.ZERO=e.ZERO,this.Fn=e.Fn,this.bits=n}_unsafeLadder(e,n,r=this.ZERO){let o=e;for(;n>Ie;)n&Se&&(r=r.add(o)),o=o.double(),n>>=Se;return r}precomputeWindow(e,n){let{windows:r,windowSize:o}=un(n,this.bits),i=[],s=e,a=s;for(let c=0;c<r;c++){a=s,i.push(a);for(let l=1;l<o;l++)a=a.add(s),i.push(a);s=a.double()}return i}wNAF(e,n,r){if(!this.Fn.isValid(r))throw new Error("invalid scalar");let o=this.ZERO,i=this.BASE,s=un(e,this.bits);for(let a=0;a<s.windows;a++){let{nextN:c,offset:l,isZero:h,isNeg:u,isNegF:f,offsetF:p}=Nr(r,a,s);r=c,h?i=i.add(Je(f,n[p])):o=o.add(Je(u,n[l]))}return Ir(r),{p:o,f:i}}wNAFUnsafe(e,n,r,o=this.ZERO){let i=un(e,this.bits);for(let s=0;s<i.windows&&r!==Ie;s++){let{nextN:a,offset:c,isZero:l,isNeg:h}=Nr(r,s,i);if(r=a,!l){let u=n[c];o=o.add(h?u.negate():u)}}return Ir(r),o}getPrecomputes(e,n,r){let o=hn.get(n);return o||(o=this.precomputeWindow(n,e),e!==1&&(typeof r=="function"&&(o=r(o)),hn.set(n,o))),o}cached(e,n,r){let o=fn(e);return this.wNAF(o,this.getPrecomputes(o,e,r),n)}unsafe(e,n,r,o){let i=fn(e);return i===1?this._unsafeLadder(e,n,o):this.wNAFUnsafe(i,this.getPrecomputes(i,e,r),n,o)}createCache(e,n){Or(n,this.bits),Mr.set(e,n),hn.delete(e)}hasCache(e){return fn(e)!==1}};function Hr(t,e,n,r){let o=e,i=t.ZERO,s=t.ZERO;for(;n>Ie||r>Ie;)n&Se&&(i=i.add(o)),r&Se&&(s=s.add(o)),o=o.double(),n>>=Se,r>>=Se;return{p1:i,p2:s}}function _r(t,e,n){if(e){if(e.ORDER!==t)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return Cr(e),e}else return Ne(t,{isLE:n})}function zr(t,e,n={},r){if(r===void 0&&(r=t==="edwards"),!e||typeof e!="object")throw new Error(`expected valid ${t} CURVE object`);for(let c of["p","n","h"]){let l=e[c];if(!(typeof l=="bigint"&&l>Ie))throw new Error(`CURVE.${c} must be positive bigint`)}let o=_r(e.p,n.Fp,r),i=_r(e.n,n.Fn,r),a=["Gx","Gy","a",t==="weierstrass"?"b":"d"];for(let c of a)if(!o.isValid(e[c]))throw new Error(`CURVE.${c} must be valid field element of CURVE.Fp`);return e=Object.freeze(Object.assign({},e)),{CURVE:e,Fp:o,Fn:i}}function mn(t,e){return function(r){let o=t(r);return{secretKey:o,publicKey:e(o)}}}var Ur=(t,e)=>(t+(t>=0?e:-e)/Ri)/e;function ki(t,e,n){let[[r,o],[i,s]]=e,a=Ur(s*t,n),c=Ur(-o*t,n),l=t-a*r-c*i,h=-a*o-c*s,u=l<Qe,f=h<Qe;u&&(l=-l),f&&(h=-h);let p=vt(Math.ceil(sn(n)/2))+kt;if(l<Qe||l>=p||h<Qe||h>=p)throw new Error("splitScalar (endomorphism): failed, k="+t);return{k1neg:u,k1:l,k2neg:f,k2:h}}var Qe=BigInt(0),kt=BigInt(1),Ri=BigInt(2),Tt=BigInt(3),Ai=BigInt(4);function Zr(t,e={}){let n=zr("weierstrass",t,e),{Fp:r,Fn:o}=n,i=n.CURVE,{h:s,n:a}=i;Et(e,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object"});let{endo:c}=e;if(c&&(!r.is0(i.a)||typeof c.beta!="bigint"||!Array.isArray(c.basises)))throw new Error('invalid endo: expected "beta": bigint and "basises": array');let l=Ci(r,o);function h(){if(!r.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function u(A,m,y){let{x,y:E}=m.toAffine(),L=r.toBytes(x);if(nn(y,"isCompressed"),y){h();let k=!r.isOdd(E);return re(Li(k),L)}else return re(Uint8Array.of(4),L,r.toBytes(E))}function f(A){H(A,void 0,"Point");let{publicKey:m,publicKeyUncompressed:y}=l,x=A.length,E=A[0],L=A.subarray(1);if(x===m&&(E===2||E===3)){let k=r.fromBytes(L);if(!r.isValid(k))throw new Error("bad point: is not on curve, wrong x");let S=b(k),w;try{w=r.sqrt(S)}catch(j){let z=j instanceof Error?": "+j.message:"";throw new Error("bad point: is not on curve, sqrt error"+z)}h();let T=r.isOdd(w);return(E&1)===1!==T&&(w=r.neg(w)),{x:k,y:w}}else if(x===y&&E===4){let k=r.BYTES,S=r.fromBytes(L.subarray(0,k)),w=r.fromBytes(L.subarray(k,k*2));if(!v(S,w))throw new Error("bad point: is not on curve");return{x:S,y:w}}else throw new Error(`bad point: got length ${x}, expected compressed=${m} or uncompressed=${y}`)}let p=e.toBytes||u,g=e.fromBytes||f;function b(A){let m=r.sqr(A),y=r.mul(m,A);return r.add(r.add(y,r.mul(A,i.a)),i.b)}function v(A,m){let y=r.sqr(m),x=b(A);return r.eql(y,x)}if(!v(i.Gx,i.Gy))throw new Error("bad curve params: generator point");let _=r.mul(r.pow(i.a,Tt),Ai),I=r.mul(r.sqr(i.b),BigInt(27));if(r.is0(r.add(_,I)))throw new Error("bad curve params: a or b");function O(A,m,y=!1){if(!r.isValid(m)||y&&r.is0(m))throw new Error(`bad point coordinate ${A}`);return m}function ee(A){if(!(A instanceof P))throw new Error("Weierstrass Point expected")}function Ae(A){if(!c||!c.basises)throw new Error("no endo");return ki(A,c.basises,o.ORDER)}let he=an((A,m)=>{let{X:y,Y:x,Z:E}=A;if(r.eql(E,r.ONE))return{x:y,y:x};let L=A.is0();m==null&&(m=L?r.ONE:r.inv(E));let k=r.mul(y,m),S=r.mul(x,m),w=r.mul(E,m);if(L)return{x:r.ZERO,y:r.ZERO};if(!r.eql(w,r.ONE))throw new Error("invZ was invalid");return{x:k,y:S}}),Xo=an(A=>{if(A.is0()){if(e.allowInfinityPoint&&!r.is0(A.Y))return;throw new Error("bad point: ZERO")}let{x:m,y}=A.toAffine();if(!r.isValid(m)||!r.isValid(y))throw new Error("bad point: x or y not field elements");if(!v(m,y))throw new Error("bad point: equation left != right");if(!A.isTorsionFree())throw new Error("bad point: not in prime-order subgroup");return!0});function qn(A,m,y,x,E){return y=new P(r.mul(y.X,A),y.Y,y.Z),m=Je(x,m),y=Je(E,y),m.add(y)}class P{static BASE=new P(i.Gx,i.Gy,r.ONE);static ZERO=new P(r.ZERO,r.ONE,r.ZERO);static Fp=r;static Fn=o;X;Y;Z;constructor(m,y,x){this.X=O("x",m),this.Y=O("y",y,!0),this.Z=O("z",x),Object.freeze(this)}static CURVE(){return i}static fromAffine(m){let{x:y,y:x}=m||{};if(!m||!r.isValid(y)||!r.isValid(x))throw new Error("invalid affine point");if(m instanceof P)throw new Error("projective point not allowed");return r.is0(y)&&r.is0(x)?P.ZERO:new P(y,x,r.ONE)}static fromBytes(m){let y=P.fromAffine(g(H(m,void 0,"point")));return y.assertValidity(),y}static fromHex(m){return P.fromBytes(M(m))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(m=8,y=!0){return je.createCache(this,m),y||this.multiply(Tt),this}assertValidity(){Xo(this)}hasEvenY(){let{y:m}=this.toAffine();if(!r.isOdd)throw new Error("Field doesn't support isOdd");return!r.isOdd(m)}equals(m){ee(m);let{X:y,Y:x,Z:E}=this,{X:L,Y:k,Z:S}=m,w=r.eql(r.mul(y,S),r.mul(L,E)),T=r.eql(r.mul(x,S),r.mul(k,E));return w&&T}negate(){return new P(this.X,r.neg(this.Y),this.Z)}double(){let{a:m,b:y}=i,x=r.mul(y,Tt),{X:E,Y:L,Z:k}=this,S=r.ZERO,w=r.ZERO,T=r.ZERO,R=r.mul(E,E),j=r.mul(L,L),z=r.mul(k,k),C=r.mul(E,L);return C=r.add(C,C),T=r.mul(E,k),T=r.add(T,T),S=r.mul(m,T),w=r.mul(x,z),w=r.add(S,w),S=r.sub(j,w),w=r.add(j,w),w=r.mul(S,w),S=r.mul(C,S),T=r.mul(x,T),z=r.mul(m,z),C=r.sub(R,z),C=r.mul(m,C),C=r.add(C,T),T=r.add(R,R),R=r.add(T,R),R=r.add(R,z),R=r.mul(R,C),w=r.add(w,R),z=r.mul(L,k),z=r.add(z,z),R=r.mul(z,C),S=r.sub(S,R),T=r.mul(z,j),T=r.add(T,T),T=r.add(T,T),new P(S,w,T)}add(m){ee(m);let{X:y,Y:x,Z:E}=this,{X:L,Y:k,Z:S}=m,w=r.ZERO,T=r.ZERO,R=r.ZERO,j=i.a,z=r.mul(i.b,Tt),C=r.mul(y,L),Y=r.mul(x,k),G=r.mul(E,S),Le=r.add(y,x),$=r.add(L,k);Le=r.mul(Le,$),$=r.add(C,Y),Le=r.sub(Le,$),$=r.add(y,E);let te=r.add(L,S);return $=r.mul($,te),te=r.add(C,G),$=r.sub($,te),te=r.add(x,E),w=r.add(k,S),te=r.mul(te,w),w=r.add(Y,G),te=r.sub(te,w),R=r.mul(j,$),w=r.mul(z,G),R=r.add(w,R),w=r.sub(Y,R),R=r.add(Y,R),T=r.mul(w,R),Y=r.add(C,C),Y=r.add(Y,C),G=r.mul(j,G),$=r.mul(z,$),Y=r.add(Y,G),G=r.sub(C,G),G=r.mul(j,G),$=r.add($,G),C=r.mul(Y,$),T=r.add(T,C),C=r.mul(te,$),w=r.mul(Le,w),w=r.sub(w,C),C=r.mul(Le,Y),R=r.mul(te,R),R=r.add(R,C),new P(w,T,R)}subtract(m){return this.add(m.negate())}is0(){return this.equals(P.ZERO)}multiply(m){let{endo:y}=e;if(!o.isValidNot0(m))throw new Error("invalid scalar: out of range");let x,E,L=k=>je.cached(this,k,S=>pn(P,S));if(y){let{k1neg:k,k1:S,k2neg:w,k2:T}=Ae(m),{p:R,f:j}=L(S),{p:z,f:C}=L(T);E=j.add(C),x=qn(y.beta,R,z,k,w)}else{let{p:k,f:S}=L(m);x=k,E=S}return pn(P,[x,E])[0]}multiplyUnsafe(m){let{endo:y}=e,x=this;if(!o.isValid(m))throw new Error("invalid scalar: out of range");if(m===Qe||x.is0())return P.ZERO;if(m===kt)return x;if(je.hasCache(this))return this.multiply(m);if(y){let{k1neg:E,k1:L,k2neg:k,k2:S}=Ae(m),{p1:w,p2:T}=Hr(P,x,L,S);return qn(y.beta,w,T,E,k)}else return je.unsafe(x,m)}toAffine(m){return he(this,m)}isTorsionFree(){let{isTorsionFree:m}=e;return s===kt?!0:m?m(P,this):je.unsafe(this,a).is0()}clearCofactor(){let{clearCofactor:m}=e;return s===kt?this:m?m(P,this):this.multiplyUnsafe(s)}isSmallOrder(){return this.multiplyUnsafe(s).is0()}toBytes(m=!0){return nn(m,"isCompressed"),this.assertValidity(),p(P,this,m)}toHex(m=!0){return N(this.toBytes(m))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}}let Wn=o.BITS,je=new St(P,e.endo?Math.ceil(Wn/2):Wn);return P.BASE.precompute(8),P}function Li(t){return Uint8Array.of(t?2:3)}function Ci(t,e){return{secretKey:e.BYTES,publicKey:1+t.BYTES,publicKeyUncompressed:1+2*t.BYTES,publicKeyHasPrefix:!0,signature:2*e.BYTES}}var Lt={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},Bi={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]},Pi=BigInt(0),gn=BigInt(2);function Ni(t){let e=Lt.p,n=BigInt(3),r=BigInt(6),o=BigInt(11),i=BigInt(22),s=BigInt(23),a=BigInt(44),c=BigInt(88),l=t*t*t%e,h=l*l*t%e,u=V(h,n,e)*h%e,f=V(u,n,e)*h%e,p=V(f,gn,e)*l%e,g=V(p,o,e)*p%e,b=V(g,i,e)*g%e,v=V(b,a,e)*b%e,_=V(v,c,e)*v%e,I=V(_,a,e)*b%e,O=V(I,n,e)*h%e,ee=V(O,s,e)*g%e,Ae=V(ee,r,e)*l%e,he=V(Ae,gn,e);if(!Rt.eql(Rt.sqr(he),t))throw new Error("Cannot find square root");return he}var Rt=Ne(Lt.p,{sqrt:Ni}),_e=Zr(Lt,{Fp:Rt,endo:Bi});var $r={};function At(t,...e){let n=$r[t];if(n===void 0){let r=ve(wr(t));n=re(r,r),$r[t]=n}return ve(re(n,...e))}var yn=t=>t.toBytes(!0).slice(1),wn=t=>t%gn===Pi;function bn(t){let{Fn:e,BASE:n}=_e,r=e.fromBytes(t),o=n.multiply(r);return{scalar:wn(o.y)?r:e.neg(r),bytes:yn(o)}}function qr(t){let e=Rt;if(!e.isValidNot0(t))throw new Error("invalid x: Fail if x \u2265 p");let n=e.create(t*t),r=e.create(n*t+BigInt(7)),o=e.sqrt(r);wn(o)||(o=e.neg(o));let i=_e.fromAffine({x:t,y:o});return i.assertValidity(),i}var et=Pe;function Wr(...t){return _e.Fn.create(et(At("BIP0340/challenge",...t)))}function Dr(t){return bn(t).bytes}function Ii(t,e,n=Ke(32)){let{Fn:r}=_e,o=H(t,void 0,"message"),{bytes:i,scalar:s}=bn(e),a=H(n,32,"auxRand"),c=r.toBytes(s^et(At("BIP0340/aux",a))),l=At("BIP0340/nonce",c,i,o),{bytes:h,scalar:u}=bn(l),f=Wr(h,i,o),p=new Uint8Array(64);if(p.set(h,0),p.set(r.toBytes(r.create(u+f*s)),32),!Vr(p,o,i))throw new Error("sign: Invalid signature produced");return p}function Vr(t,e,n){let{Fp:r,Fn:o,BASE:i}=_e,s=H(t,64,"signature"),a=H(e,void 0,"message"),c=H(n,32,"publicKey");try{let l=qr(et(c)),h=et(s.subarray(0,32));if(!r.isValidNot0(h))return!1;let u=et(s.subarray(32,64));if(!o.isValidNot0(u))return!1;let f=Wr(o.toBytes(h),yn(l),a),p=i.multiplyUnsafe(u).add(l.multiplyUnsafe(o.neg(f))),{x:g,y:b}=p.toAffine();return!(p.is0()||!wn(b)||g!==h)}catch{return!1}}var F=(()=>{let n=(r=Ke(48))=>Pr(r,Lt.n);return{keygen:mn(n,Dr),getPublicKey:Dr,sign:Ii,verify:Vr,Point:_e,utils:{randomSecretKey:n,taggedHash:At,lift_x:qr,pointToBytes:yn},lengths:{secretKey:32,publicKey:32,publicKeyHasPrefix:!1,signature:64,seed:48}}})();var vc=new TextDecoder("utf-8"),_i=new TextEncoder;function Oi(t){if(t.length!==64)return!1;for(let e=0;e<64;e++){let n=t.charCodeAt(e);if(isNaN(n)||n<48||n>102||n>57&&n<97)return!1}return!0}var Oe=Symbol("verified"),Mi=t=>t instanceof Object;function Hi(t){if(!Mi(t)||typeof t.kind!="number"||typeof t.content!="string"||typeof t.created_at!="number"||typeof t.pubkey!="string"||!Oi(t.pubkey)||!Array.isArray(t.tags))return!1;for(let e=0;e<t.tags.length;e++){let n=t.tags[e];if(!Array.isArray(n))return!1;for(let r=0;r<n.length;r++)if(typeof n[r]!="string")return!1}return!0}var zi=class{generateSecretKey(){return F.utils.randomSecretKey()}getPublicKey(t){return N(F.getPublicKey(t))}finalizeEvent(t,e){let n=t;return n.pubkey=N(F.getPublicKey(e)),n.id=xn(n),n.sig=N(F.sign(M(xn(n)),e)),n[Oe]=!0,n}verifyEvent(t){if(typeof t[Oe]=="boolean")return t[Oe];try{let e=xn(t);if(e!==t.id)return t[Oe]=!1,!1;let n=F.verify(M(t.sig),M(e),M(t.pubkey));return t[Oe]=n,n}catch{return t[Oe]=!1,!1}}};function Ui(t){if(!Hi(t))throw new Error("can't serialize event with wrong or missing properties");return JSON.stringify([0,t.pubkey,t.created_at,t.kind,t.tags,t.content])}function xn(t){let e=ve(_i.encode(Ui(t)));return N(e)}var Ct=new zi,jr=Ct.generateSecretKey,Sc=Ct.getPublicKey,Fr=Ct.finalizeEvent,vn=Ct.verifyEvent;var B=class extends Error{code;detail;constructor(e,n){super(n?`${e}: ${n}`:e),this.code=e,this.detail=n}},Zi=/^[0-9a-f]{64}$/i,$i=/^([a-z0-9._+-]+)@([a-z0-9-]+(?:\.[a-z0-9-]+)+(?::\d+)?)$/i,Kr=90,Yr=50,Gr=t=>t.length>Kr?`${t.slice(0,Kr-Yr-1)}\u2026${t.slice(-Yr)}`:t;function Tn(t){let e=t.lud16?.match($i);if(e){let[n,r,o]=e;return{url:`https://${o}/.well-known/lnurlp/${encodeURIComponent(r.toLowerCase())}`,label:Gr(n)}}if(t.lud06)try{let{prefix:n,words:r}=oe.decode(t.lud06.toLowerCase(),2e3),o=new URL(new TextDecoder().decode(oe.fromWords(r)));if(n==="lnurl"&&o.protocol==="https:")return{url:o.href,label:Gr(o.host)}}catch{}}var Di=t=>oe.encode("lnurl",oe.toWords(new TextEncoder().encode(t)),2e3),qi=300*1e3,En=new Map;function Xr(t){let e=En.get(t.url);if(e&&e.expiresAt>Date.now())return e.provider;let n=Wi(t);return En.set(t.url,{provider:n,expiresAt:Date.now()+qi}),n.catch(()=>En.delete(t.url)),n}async function Wi(t){let e=await Qr(t.url),{callback:n,allowsNostr:r,nostrPubkey:o,minSendable:i,maxSendable:s,commentAllowed:a}=e;if(r!==!0||typeof o!="string"||!Zi.test(o))throw new B("zapsUnsupported");if(typeof n!="string"||!Fi(n))throw new B("walletInvalid");return{label:t.label,lnurl:Di(t.url),callback:n,nostrPubkey:o.toLowerCase(),minMsats:Number(i)||1e3,maxMsats:Number(s)||1/0,commentAllowed:Number(a)||0}}async function Jr(t,e,n){let r=new URL(t.callback);r.searchParams.set("amount",String(n)),r.searchParams.set("nostr",JSON.stringify(e)),r.searchParams.set("lnurl",t.lnurl);let o=e.content;o&&o.length<=t.commentAllowed&&r.searchParams.set("comment",o);let{pr:i}=await Qr(r.href);if(typeof i!="string")throw new B("walletInvalid");if(kn(i)!==n)throw new B("wrongAmount");return i}var Vi=21e6*1e8*1e3;function kn(t){let e=ji(t);return e!==void 0&&e<=Vi?e:void 0}function ji(t){let e=t.match(/^lnbc(\d+)([munp]?)1[02-9ac-hj-np-z]+$/i);if(!e)return;let n=BigInt(e[1]);switch(e[2].toLowerCase()){case"m":return Number(n*100000000n);case"u":return Number(n*100000n);case"n":return Number(n*100n);case"p":return n%10n===0n?Number(n/10n):void 0;default:return Number(n*100000000000n)}}function Fi(t){try{return new URL(t).protocol==="https:"}catch{return!1}}async function Qr(t){let e;try{e=await(await fetch(t,{signal:AbortSignal.timeout(15e3),credentials:"omit"})).json()}catch{throw new B("walletUnreachable")}if(!e||typeof e!="object")throw new B("walletInvalid");let n=e;if(n.status==="ERROR")throw new B("walletRefused",typeof n.reason=="string"?n.reason.slice(0,200):void 0);return n}var q=(t,e)=>t.tags.find(n=>n[0]===e)?.[1];var Ki=1440*60,Bt=({signer:t,recipient:e},n)=>t===n.signer&&e===n.pubkey;function eo(t){let{target:e,recipient:n,kind:r,msats:o,comment:i,relays:s,lnurl:a}=t,c=[["relays",...s],["amount",String(o)],["lnurl",a],["p",n]];return e.eventId&&c.push(["e",e.eventId]),e.address&&c.push(["a",e.address]),r!==void 0&&c.push(["k",String(r)]),{kind:9734,created_at:Math.floor(Date.now()/1e3),content:i,tags:c}}function to(t){return Fr({...t,tags:[...t.tags,["anon"]]},jr())}async function no(t){let e;try{e=await window.nostr?.signEvent(t)}catch{}if(!e)throw new B("notSigned");let{id:n,pubkey:r,created_at:o,kind:i,tags:s,content:a,sig:c}=e,l={id:n,pubkey:r,created_at:o,kind:i,tags:s,content:a,sig:c};if(!(i===t.kind&&a===t.content&&JSON.stringify(s)===JSON.stringify(t.tags))||!vn(l))throw new B("badSignature");return l}function ro(t,e){if(t.kind!==9735||t.created_at>Date.now()/1e3+Ki)return;let n=q(t,"bolt11"),r=q(t,"description");if(!n||!r)return;let o=Yi(r);if(!o)return;let i=kn(n),s=q(o,"amount");if(!i||s!==void 0&&Number(s)!==i)return;let a=q(o,"e"),c=q(o,"a");if(e.type==="profile"&&q(o,"p")===e.pubkey||e.type==="event"&&a===e.eventId||e.address!==void 0&&c===e.address)return{id:t.id,createdAt:t.created_at,signer:t.pubkey,recipient:q(o,"p"),sender:o.tags.some(h=>h[0]==="anon")?void 0:o.pubkey,comment:o.content.trim(),msats:i,invoice:n.toLowerCase(),zappedEventId:a,zappedAddress:c}}function Yi(t){let e=t.replace(/[\u0000-\u001f]/g,n=>`\\u${n.charCodeAt(0).toString(16).padStart(4,"0")}`);for(let n of new Set([t,e]))try{let r=JSON.parse(n),o=typeof r=="string"?JSON.parse(r):r;if(o.kind===9734&&vn(o))return o}catch{}}function oo(t){let e=t.tags.filter(r=>r[0]==="zap"&&/^[0-9a-f]{64}$/.test(r[1]??"")),n=e.some(r=>r[3]);return e.filter(r=>!n||Number(r[3])>0).map(r=>({pubkey:r[1],relay:r[2]||void 0}))}var Gi=600,Me=class{#e;#t;#n;#r;#o;#a=new Set;#i=new AbortController;#l=Math.floor(Date.now()/1e3);#s;#c=!1;#d;#h;constructor(e,n,r,o){this.#e=e,this.#t=n.then(i=>this.#n=i),this.#t.catch(()=>{}),this.#r=r,this.#o=o}async loadMore(){let{receiptFilter:e}=await this.#t,n=new Map,r=!1;this.#c=!0;let o=await this.#e.collect(this.#r,{...e,limit:20,until:this.#s},s=>{n.set(s.id,s.created_at),r=this.#u(s)||r},{timeoutMs:8e3,signal:this.#i.signal});if(this.#c=!1,!o)return"unreachable";if(n.size<20)return"end";let i=[...n.values()].sort((s,a)=>a-s)[19];return this.#s=r||i!==this.#s?i:i-1,"more"}listen({reconnect:e=!1}={}){if(this.#i.signal.aborted)return;if(!this.#n){this.#t.then(()=>this.listen()).catch(()=>{});return}this.#d?.(),e&&!this.#c&&this.#e.disconnect(this.#r);let n=this.#h?{kinds:[9735],"#p":[this.#h]}:this.#n.receiptFilter;this.#d=this.#e.subscribe(this.#r,{...n,since:this.#l-Gi},r=>this.#u(r))}expectFrom(e){e!==this.#h&&(this.#h=e,this.listen())}close(){this.#i.abort(),this.#d?.()}#u(e){if(!this.#n||this.#i.signal.aborted||this.#a.has(e.id))return!1;this.#a.add(e.id);let n=ro(e,this.#n);if(!n)return!0;let r=`${n.signer} ${n.invoice}`;return this.#a.has(r)||this.#o(n),this.#a.add(r),!0}};var Uc=new TextDecoder("utf-8"),Xi=new TextEncoder;function ze(t){try{t.indexOf("://")===-1&&(t="wss://"+t);let e=new URL(t);return e.protocol==="http:"?e.protocol="ws:":e.protocol==="https:"&&(e.protocol="wss:"),e.pathname=e.pathname.replace(/\/+/g,"/"),e.pathname.endsWith("/")&&(e.pathname=e.pathname.slice(0,-1)),(e.port==="80"&&e.protocol==="ws:"||e.port==="443"&&e.protocol==="wss:")&&(e.port=""),e.searchParams.sort(),e.hash="",e.toString()}catch{throw new Error(`Invalid URL: ${t}`)}}function Ji(t){if(t.length!==64)return!1;for(let e=0;e<64;e++){let n=t.charCodeAt(e);if(isNaN(n)||n<48||n>102||n>57&&n<97)return!1}return!0}var He=Symbol("verified"),Qi=t=>t instanceof Object;function es(t){if(!Qi(t)||typeof t.kind!="number"||typeof t.content!="string"||typeof t.created_at!="number"||typeof t.pubkey!="string"||!Ji(t.pubkey)||!Array.isArray(t.tags))return!1;for(let e=0;e<t.tags.length;e++){let n=t.tags[e];if(!Array.isArray(n))return!1;for(let r=0;r<n.length;r++)if(typeof n[r]!="string")return!1}return!0}var ts=class{generateSecretKey(){return F.utils.randomSecretKey()}getPublicKey(t){return N(F.getPublicKey(t))}finalizeEvent(t,e){let n=t;return n.pubkey=N(F.getPublicKey(e)),n.id=An(n),n.sig=N(F.sign(M(An(n)),e)),n[He]=!0,n}verifyEvent(t){if(typeof t[He]=="boolean")return t[He];try{let e=An(t);if(e!==t.id)return t[He]=!1,!1;let n=F.verify(M(t.sig),M(e),M(t.pubkey));return t[He]=n,n}catch{return t[He]=!1,!1}}};function ns(t){if(!es(t))throw new Error("can't serialize event with wrong or missing properties");return JSON.stringify([0,t.pubkey,t.created_at,t.kind,t.tags,t.content])}function An(t){let e=ve(Xi.encode(ns(t)));return N(e)}var Pt=new ts,$c=Pt.generateSecretKey,Dc=Pt.getPublicKey,qc=Pt.finalizeEvent,rs=Pt.verifyEvent,os=22242;function is(t,e){if(t.ids&&t.ids.indexOf(e.id)===-1||t.kinds&&t.kinds.indexOf(e.kind)===-1||t.authors&&t.authors.indexOf(e.pubkey)===-1)return!1;for(let n in t)if(n[0]==="#"){let r=n.slice(1),o=t[`#${r}`];if(o&&!e.tags.find(([i,s])=>i===n.slice(1)&&o.indexOf(s)!==-1))return!1}return!(t.since&&e.created_at<t.since||t.until&&e.created_at>t.until)}function ss(t,e){for(let n=0;n<t.length;n++)if(is(t[n],e))return!0;return!1}function as(t,e){let n=e.length+3,r=t.indexOf(`"${e}":`)+n,o=t.slice(r).indexOf('"')+r+1;return t.slice(o,o+64)}function cs(t){let e=t.slice(0,22).indexOf('"EVENT"');if(e===-1)return null;let n=t.slice(e+7+1).indexOf('"');if(n===-1)return null;let r=e+7+1+n,o=t.slice(r+1,80).indexOf('"');if(o===-1)return null;let i=r+1+o;return t.slice(r+1,i)}function ls(t,e){return{kind:os,created_at:Math.floor(Date.now()/1e3),tags:[["relay",t],["challenge",e]],content:""}}var Ln=class extends Error{constructor(t,e){super(`Tried to send message '${t} on a closed connection to ${e}.`),this.name="SendingOnClosedConnection"}},io=class{url;_connected=!1;onclose=null;onnotice=t=>console.debug(`NOTICE from ${this.url}: ${t}`);onauth;baseEoseTimeout=4400;publishTimeout=4400;pingFrequency=29e3;pingTimeout=2e4;resubscribeBackoff=[1e4,1e4,1e4,2e4,2e4,3e4,6e4];openSubs=new Map;enablePing;enableReconnect;idleTimeout=0;idleSince=Date.now();ongoingOperations=0;reconnectTimeoutHandle;pingIntervalHandle;reconnectAttempts=0;skipReconnection=!1;idleTimeoutHandle;connectionPromise;openCountRequests=new Map;openEventPublishes=new Map;ws;challenge;authPromise;serial=0;verifyEvent;_WebSocket;constructor(t,e){this.url=ze(t),this.verifyEvent=e.verifyEvent,this._WebSocket=e.websocketImplementation||WebSocket,this.enablePing=e.enablePing,this.enableReconnect=e.enableReconnect||!1,e.idleTimeout&&(this.idleTimeout=e.idleTimeout)}static async connect(t,e){let n=new io(t,e);return await n.connect(e),n}closeAllSubscriptions(t){for(let[e,n]of this.openSubs)n.close(t);this.openSubs.clear();for(let[e,n]of this.openEventPublishes)n.reject(new Error(t));this.openEventPublishes.clear();for(let[e,n]of this.openCountRequests)n.reject(new Error(t));this.openCountRequests.clear()}get connected(){return this._connected}clearIdleTimeout(){this.idleTimeoutHandle&&(clearTimeout(this.idleTimeoutHandle),this.idleTimeoutHandle=void 0)}scheduleIdleClose(){this.clearIdleTimeout(),this.idleTimeout>0&&(this.idleTimeoutHandle=setTimeout(()=>{this.ongoingOperations===0&&this.idleSince&&this.close()},this.idleTimeout))}async reconnect(){let t=this.resubscribeBackoff[Math.min(this.reconnectAttempts,this.resubscribeBackoff.length-1)];this.reconnectAttempts++,this.reconnectTimeoutHandle=setTimeout(async()=>{try{await this.connect()}catch{}},t)}handleHardClose(t){this.ws&&(this.ws.onopen=null,this.ws.onerror=null,this.ws.onclose=null),this.pingIntervalHandle&&(clearInterval(this.pingIntervalHandle),this.pingIntervalHandle=void 0),this._connected=!1,this.connectionPromise=void 0,this.idleSince=void 0,this.clearIdleTimeout(),this.enableReconnect&&!this.skipReconnection?this.reconnect():(this.onclose?.(),this.closeAllSubscriptions(t))}async connect(t){let e;return this.connectionPromise?this.connectionPromise:(this.challenge=void 0,this.authPromise=void 0,this.skipReconnection=!1,this.connectionPromise=new Promise((n,r)=>{t?.timeout&&(e=setTimeout(()=>{r("connection timed out"),this.connectionPromise=void 0,this.reconnectAttempts===0&&(this.skipReconnection=!0),this.ws?.close?.(),this.handleHardClose("relay connection timed out")},t.timeout)),t?.abort&&(t.abort.onabort=r);try{this.ws=new this._WebSocket(this.url)}catch(o){clearTimeout(e),r(o);return}this.ws.onopen=()=>{this.reconnectTimeoutHandle&&(clearTimeout(this.reconnectTimeoutHandle),this.reconnectTimeoutHandle=void 0),clearTimeout(e),this._connected=!0;let o=this.reconnectAttempts>0;this.reconnectAttempts=0;for(let i of this.openSubs.values()){i.eosed=!1;let s=o?i.lastEmitted:void 0,a;if(s!==void 0){a=i.filters.map(l=>l.since),i.filters=i.filters.map(l=>({...l}));let c=Math.min(Math.floor(Date.now()/1e3),s);for(let l of i.filters)l.since=c}if(i.fire(),a)for(let c=0;c<i.filters.length;c++){let l=a[c];l===void 0?delete i.filters[c].since:i.filters[c].since=l}}this.enablePing&&(this.pingIntervalHandle=setInterval(()=>this.pingpong(),this.pingFrequency)),n()},this.ws.onerror=()=>{clearTimeout(e),r("connection failed"),this.connectionPromise=void 0,this.reconnectAttempts===0&&(this.skipReconnection=!0),this.ws?.close?.(),this.handleHardClose("relay connection failed")},this.ws.onclose=o=>{clearTimeout(e),r(o.message||"websocket closed"),this.handleHardClose("relay connection closed")},this.ws.onmessage=this._onmessage.bind(this)}),this.connectionPromise)}waitForPingPong(){return new Promise(t=>{this.ws.once("pong",()=>t(!0)),this.ws.ping()})}waitForDummyReq(){return new Promise((t,e)=>{if(!this.connectionPromise)return e(new Error(`no connection to ${this.url}, can't ping`));try{let n=this.subscribe([{ids:["aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"],limit:1}],{label:"<forced-ping>",oneose:()=>{t(!0),n.close()},onclose(){t(!0)},eoseTimeout:this.pingTimeout+1e3})}catch(n){e(n)}})}async pingpong(){this.ws?.readyState===1&&(await Promise.any([this.ws&&this.ws.ping&&this.ws.once?this.waitForPingPong():this.waitForDummyReq(),new Promise(e=>setTimeout(()=>e(!1),this.pingTimeout))])||this.ws?.readyState===this._WebSocket.OPEN&&this.ws?.close())}async send(t){if(!this.connectionPromise)throw new Ln(t,this.url);this.connectionPromise.then(()=>{this.ws?.send(t)})}async auth(t){let e=this.challenge;if(!e)throw new Error("can't perform auth, no challenge was received");if(this.authPromise)return this.authPromise;let n=new Promise(async(r,o)=>{try{let i=await t(ls(this.url,e)),s=setTimeout(()=>{let a=this.openEventPublishes.get(i.id);a&&(a.reject(new Error("auth timed out")),this.openEventPublishes.delete(i.id))},this.publishTimeout);this.openEventPublishes.set(i.id,{resolve:r,reject:o,timeout:s});try{await this.send('["AUTH",'+JSON.stringify(i)+"]")}catch(a){throw clearTimeout(s),this.openEventPublishes.delete(i.id),a}}catch(i){o(i)}});return n.catch(()=>{this.authPromise===n&&(this.authPromise=void 0)}),this.authPromise=n,n}async publish(t){this.idleSince=void 0,this.clearIdleTimeout(),this.ongoingOperations++;let e=new Promise((n,r)=>{let o=setTimeout(()=>{let i=this.openEventPublishes.get(t.id);i&&(i.reject(new Error("publish timed out")),this.openEventPublishes.delete(t.id))},this.publishTimeout);this.openEventPublishes.set(t.id,{resolve:n,reject:r,timeout:o})});try{await this.send('["EVENT",'+JSON.stringify(t)+"]")}catch(n){let r=this.openEventPublishes.get(t.id);r&&(r.reject(n),this.openEventPublishes.delete(t.id))}return this.ongoingOperations--,this.ongoingOperations===0&&(this.idleSince=Date.now(),this.scheduleIdleClose()),e}async count(t,e){return(await this.countWithHLL(t,e)).count}async countWithHLL(t,e){this.serial++;let n=e?.id||"count:"+this.serial,r=new Promise((o,i)=>{this.openCountRequests.set(n,{resolve:o,reject:i})});try{await this.send('["COUNT","'+n+'",'+JSON.stringify(t).substring(1))}catch(o){let i=this.openCountRequests.get(n);i&&(i.reject(o),this.openCountRequests.delete(n))}return r}subscribe(t,e){e.label!=="<forced-ping>"&&(this.idleSince=void 0,this.clearIdleTimeout(),this.ongoingOperations++);let n=this.prepareSubscription(t,e);return n.fire(),e.abort&&(e.abort.onabort=()=>n.close(String(e.abort.reason||"<aborted>"))),n}prepareSubscription(t,e){this.serial++;let n=e.id||(e.label?e.label+":":"sub:")+this.serial,r=new ds(this,n,t,e);return this.openSubs.set(n,r),r}close(){this.skipReconnection=!0,this.reconnectTimeoutHandle&&(clearTimeout(this.reconnectTimeoutHandle),this.reconnectTimeoutHandle=void 0),this.pingIntervalHandle&&(clearInterval(this.pingIntervalHandle),this.pingIntervalHandle=void 0),this.closeAllSubscriptions("relay connection closed by us"),this._connected=!1,this.connectionPromise=void 0,this.idleSince=void 0,this.clearIdleTimeout(),this.onclose?.(),this.ws&&(this.ws.onopen=null,this.ws.onerror=null,this.ws.onclose=null,this.ws.readyState!==this._WebSocket.CLOSING&&this.ws.readyState!==this._WebSocket.CLOSED&&this.ws.close())}_onmessage(t){let e=t.data;if(!e)return;let n=cs(e);if(n){let r=this.openSubs.get(n);if(!r)return;let o=as(e,"id"),i=r.alreadyHaveEvent?.(o);if(r.receivedEvent?.(this,o),i)return}try{let r=JSON.parse(e);switch(r[0]){case"EVENT":{let o=this.openSubs.get(r[1]),i=r[2];ss(o.filters,i)&&this.verifyEvent(i,this.url)?((!o.lastEmitted||o.lastEmitted<i.created_at)&&(o.lastEmitted=i.created_at),o.onevent(i)):o.oninvalidevent?.(i);return}case"COUNT":{let o=r[1],i=r[2],s=this.openCountRequests.get(o);s&&(s.resolve(i),this.openCountRequests.delete(o));return}case"EOSE":{let o=this.openSubs.get(r[1]);if(!o)return;o.receivedEose();return}case"OK":{let o=r[1],i=r[2],s=r[3],a=this.openEventPublishes.get(o);a&&(clearTimeout(a.timeout),i?a.resolve(s):a.reject(new Error(s)),this.openEventPublishes.delete(o));return}case"CLOSED":{let o=r[1],i=this.openSubs.get(o);if(!i){let s=this.openCountRequests.get(o);s&&(s.reject(new Error(r[2])),this.openCountRequests.delete(o));return}i.closed=!0,i.close(r[2]);return}case"NOTICE":{this.onnotice(r[1]);return}case"AUTH":{this.challenge=r[1],this.onauth&&this.auth(this.onauth).catch(o=>{o instanceof Ln||console.warn("automatic auth failed:",o)});return}default:{this.openSubs.get(r[1])?.oncustom?.(r);return}}}catch(r){try{let[o,i,s]=JSON.parse(e);console.warn(`[nostr] relay ${this.url} error processing message:`,r,s)}catch{console.warn(`[nostr] relay ${this.url} error processing message:`,r)}return}}},ds=class{relay;id;lastEmitted;closed=!1;eosed=!1;filters;alreadyHaveEvent;receivedEvent;onevent;oninvalidevent;oneose;onclose;oncustom;eoseTimeout;eoseTimeoutHandle;constructor(t,e,n,r){if(n.length===0)throw new Error("subscription can't be created with zero filters");this.relay=t,this.filters=n,this.id=e,this.alreadyHaveEvent=r.alreadyHaveEvent,this.receivedEvent=r.receivedEvent,this.eoseTimeout=r.eoseTimeout||t.baseEoseTimeout,this.oneose=r.oneose,this.onclose=r.onclose,this.oninvalidevent=r.oninvalidevent,this.onevent=r.onevent||(o=>{console.warn(`onevent() callback not defined for subscription '${this.id}' in relay ${this.relay.url}. event received:`,o)})}fire(){this.relay.send('["REQ","'+this.id+'",'+JSON.stringify(this.filters).substring(1)).catch(()=>{clearTimeout(this.eoseTimeoutHandle),this.close("relay connection closed")}),this.eoseTimeoutHandle=setTimeout(this.receivedEose.bind(this),this.eoseTimeout)}receivedEose(){this.eosed||(clearTimeout(this.eoseTimeoutHandle),this.eosed=!0,this.oneose?.())}close(t="closed by caller"){!this.closed&&this.relay.connected&&(this.relay.send('["CLOSE",'+JSON.stringify(this.id)+"]").catch(e=>{e instanceof Ln||console.warn("sending CLOSE failed:",e)}),this.closed=!0),this.relay.openSubs.delete(this.id),this.id.startsWith("<forced-ping>")||(this.relay.ongoingOperations--,this.relay.ongoingOperations===0&&(this.relay.idleSince=Date.now(),this.relay.scheduleIdleClose())),this.onclose?.(t)}},le=256,us=le*2,Wc=new TextEncoder;function hs(t,e){switch(e){case"reactions":return{"#e":[t],kinds:[7]};case"reposts":return{"#e":[t],kinds:[6]};case"quotes":return{"#q":[t],kinds:[1,1111]};case"replies":return{"#e":[t],kinds:[1]};case"comments":return{"#E":[t],kinds:[1111]};case"followers":return{"#p":[t],kinds:[3]}}}function fs(){return new Uint8Array(le)}function ps(t){if(t.length!==us||!/^[0-9a-f]+$/.test(t))return;let e=new Uint8Array(le);for(let n=0;n<le;n++)e[n]=parseInt(t.slice(n*2,n*2+2),16);return e}function ms(t){if(t.length!==le)throw new Error(`invalid number of registers ${t.length}`);let e="";for(let n=0;n<le;n++)e+=t[n].toString(16).padStart(2,"0");return e}function gs(t,e){if(t.length===0&&(t=fs()),t.length!==le)throw new Error(`invalid number of registers ${t.length}`);if(e.length!==le)throw new Error(`invalid number of registers ${e.length}`);for(let n=0;n<le;n++)e[n]>t[n]&&(t[n]=e[n]);return t}var bs=class{relays=new Map;seenOn=new Map;trackRelays=!1;verifyEvent;enablePing;enableReconnect;idleTimeout=2e4;automaticallyAuth;onRelayConnectionFailure;onRelayConnectionSuccess;allowConnectingToRelay;maxWaitForConnection;_WebSocket;constructor(t){this.verifyEvent=t.verifyEvent,this._WebSocket=t.websocketImplementation,this.enablePing=t.enablePing,this.enableReconnect=t.enableReconnect||!1,t.idleTimeout&&(this.idleTimeout=t.idleTimeout),this.automaticallyAuth=t.automaticallyAuth,this.onRelayConnectionFailure=t.onRelayConnectionFailure,this.onRelayConnectionSuccess=t.onRelayConnectionSuccess,this.allowConnectingToRelay=t.allowConnectingToRelay,this.maxWaitForConnection=t.maxWaitForConnection||3e3}async ensureRelay(t,e){t=ze(t);let n=this.relays.get(t);if(n||(n=new io(t,{verifyEvent:this.verifyEvent,websocketImplementation:this._WebSocket,enablePing:this.enablePing,enableReconnect:this.enableReconnect,idleTimeout:this.idleTimeout}),n.onclose=()=>{this.relays.delete(t)},this.relays.set(t,n)),this.automaticallyAuth){let r=this.automaticallyAuth(t);r&&(n.onauth=r)}try{await n.connect({timeout:e?.connectionTimeout,abort:e?.abort})}catch(r){throw this.relays.delete(t),r}return n}close(t){t.map(ze).forEach(e=>{this.relays.get(e)?.close(),this.relays.delete(e)})}subscribe(t,e,n){let r=[],o=[];for(let i=0;i<t.length;i++){let s=ze(t[i]);r.find(a=>a.url===s)||o.indexOf(s)===-1&&(o.push(s),r.push({url:s,filter:e}))}return this.subscribeMap(r,n)}subscribeMany(t,e,n){return this.subscribe(t,e,n)}subscribeMap(t,e){let n=new Map;for(let p of t){let{url:g,filter:b}=p;n.has(g)||n.set(g,[]),n.get(g).push(b)}let r=Array.from(n.entries()).map(([p,g])=>({url:p,filters:g}));this.trackRelays&&(e.receivedEvent=(p,g)=>{let b=this.seenOn.get(g);b||(b=new Set,this.seenOn.set(g,b)),b.add(p)});let o=new Set,i=[],s=[],a=p=>{s[p]||(s[p]=!0,s.filter(g=>g).length===r.length&&(e.oneose?.(),a=()=>{}))},c=[],l=(p,g,b)=>{c[p]||(a(p),c[p]={url:g,reason:b},c.filter(v=>v).length===r.length&&(e.onclose?.(c),l=()=>{}))},h=p=>e.alreadyHaveEvent?.(p)?!0:o.has(p),u=function(p){o.add(p.id),e.onevent?.call(this,p)},f=Promise.all(r.map(async({url:p,filters:g},b)=>{if(this.allowConnectingToRelay?.(p,["read",g])===!1){l(b,p,"connection skipped by allowConnectingToRelay");return}let v;try{v=await this.ensureRelay(p,{connectionTimeout:this.maxWaitForConnection<(e.maxWait||0)?Math.max(e.maxWait*.8,e.maxWait-1e3):this.maxWaitForConnection,abort:e.abort})}catch(I){this.onRelayConnectionFailure?.(p),l(b,p,I?.message||String(I));return}this.onRelayConnectionSuccess?.(p);let _=v.subscribe(g,{...e,oneose:()=>a(b),onclose:I=>{I.startsWith("auth-required: ")&&e.onauth?v.auth(e.onauth).then(()=>{v.subscribe(g,{...e,oneose:()=>a(b),onclose:O=>{l(b,p,O)},onevent:e.onevent&&u,alreadyHaveEvent:h,eoseTimeout:e.maxWait,abort:e.abort})}).catch(O=>{l(b,p,`auth was required and attempted, but failed with: ${O}`)}):l(b,p,I)},onevent:e.onevent&&u,alreadyHaveEvent:h,eoseTimeout:e.maxWait,abort:e.abort});i.push(_)}));return{async close(p){await f,i.forEach(g=>{g.close(p)})}}}subscribeEose(t,e,n){let r;return r=this.subscribe(t,e,{...n,oneose(){let o="closed automatically on eose";r?r.close(o):n.onclose?.(t.map(i=>({url:i,reason:o})))}}),r}subscribeManyEose(t,e,n){return this.subscribeEose(t,e,n)}async querySync(t,e,n){return new Promise(async r=>{let o=[];this.subscribeEose(t,e,{...n,onevent(i){o.push(i)},onclose(i){r(o)}})})}async get(t,e,n){e.limit=1;let r=await this.querySync(t,e,n);return r.sort((o,i)=>i.created_at-o.created_at),r[0]||null}async countMany(t,e,n,r){let o=hs(e,n),i=[];for(let l=0;l<t.length;l++){let h=ze(t[l]);i.indexOf(h)===-1&&i.push(h)}let s=await Promise.all(i.map(async l=>{if(this.allowConnectingToRelay?.(l,["read",[o]])===!1)return null;let h;try{h=await this.ensureRelay(l,{connectionTimeout:this.maxWaitForConnection<(r?.maxWait||0)?Math.max(r.maxWait*.8,r.maxWait-1e3):this.maxWaitForConnection,abort:r?.abort})}catch{return this.onRelayConnectionFailure?.(l),null}return this.onRelayConnectionSuccess?.(l),h.countWithHLL([o],{id:r?.id}).catch(()=>null)})),a=0,c;for(let l of s){if(!l||(l.count>a&&(a=l.count),!l.hll||l.hll.length!==512))continue;let h=ps(l.hll);h&&(c=gs(c||new Uint8Array(0),h))}return c?{count:a,hll:ms(c)}:{count:a}}publish(t,e,n){return t.map(ze).map(async(r,o,i)=>{if(i.indexOf(r)!==o)return Promise.reject("duplicate url");if(this.allowConnectingToRelay?.(r,["write",e])===!1)return Promise.reject("connection skipped by allowConnectingToRelay");let s;try{s=await this.ensureRelay(r,{connectionTimeout:this.maxWaitForConnection<(n?.maxWait||0)?Math.max(n.maxWait*.8,n.maxWait-1e3):this.maxWaitForConnection,abort:n?.abort})}catch(a){return this.onRelayConnectionFailure?.(r),Promise.reject("connection failure: "+String(a))}return s.publish(e).catch(async a=>{if(a instanceof Error&&a.message.startsWith("auth-required: ")&&n?.onauth)return await s.auth(n.onauth),s.publish(e);throw a}).then(a=>{if(this.trackRelays){let c=this.seenOn.get(e.id);c||(c=new Set,this.seenOn.set(e.id,c)),c.add(s)}return a})})}listConnectionStatus(){let t=new Map;return this.relays.forEach((e,n)=>t.set(n,e.connected)),t}destroy(){this.relays.forEach(t=>t.close()),this.relays=new Map}pruneIdleRelays(t=1e4){let e=[];for(let[n,r]of this.relays)r.idleSince&&Date.now()-r.idleSince>=t&&(this.relays.delete(n),e.push(n),r.close());return e}},so;try{so=WebSocket}catch{}var ao=class extends bs{constructor(t){super({verifyEvent:rs,websocketImplementation:so,maxWaitForConnection:3e3,...t})}};function co(){let t=new ao;return{collect(e,n,r,{timeoutMs:o,signal:i}){return e.length===0||i?.aborted?Promise.resolve(!1):new Promise(s=>{let a=new Set,c=[],l=0,h=!1,u=!1,f=b=>{if(!u){u=!0,clearTimeout(g),i?.removeEventListener("abort",p);for(let v of c)v.close();s(b)}},p=()=>f(!0),g=setTimeout(()=>f(h),o);i?.addEventListener("abort",p);for(let b of e){let v=!1;l++;let _=t.subscribe([b],n,{maxWait:o,alreadyHaveEvent:I=>a.has(I),onevent:I=>{u||(a.add(I.id),h=!0,r(I))},oneose:()=>queueMicrotask(()=>{h||=!v,--l===0&&f(h)}),onclose:()=>v=!0});c.push(_)}})},subscribe(e,n,r){let o=!1,i=t.subscribe(e,n,{onevent:s=>{o||r(s)}});return()=>{o=!0,i.close()}},disconnect(e){t.close(e)}}}var ys=/^(localhost|.*\.(local|localhost|onion)|127\..*|10\..*|192\.168\..*|169\.254\..*|172\.(1[6-9]|2\d|3[01])\..*|\[.*\])$/;function U(t,{publicOnly:e=!1}={}){let n=new Set;for(let r of t){let o;try{o=new URL(r.trim())}catch{continue}o.protocol!=="wss:"&&(e||o.protocol!=="ws:")||e&&ys.test(o.hostname)||(o.hash="",n.add(o.pathname==="/"&&!o.search?o.origin:o.href))}return[...n]}var ws={titleTo:t=>`To ${t}`,close:"Close",back:"Back",zap:"Zap",zapAmount:t=>`Zap ${t} sats`,received:"Received Zaps",openList:"Open the list of Zaps",loading:"Loading...",empty:["No Zaps yet!","Send the first Zap!"],unreachable:"Couldn't reach the relays.",retry:"Try again",anonymousSender:"anonymous",nameless:"nameless",unverified:"unverified",unverifiedHint:"This can't be shown to come from the recipient's current wallet. It may be from a wallet they used before, for somebody else, or fake.",openPost:"Open the zapped post",amount:"Amount in sats",comment:"Comment (optional)",anonymous:"Zap anonymously",publicNamed:"Anyone will be able to see your name, the amount and your comment.",publicAnonymous:"Your name won't be shown. Anyone will be able to see the amount and your comment.",noExtension:"No Nostr extension was found, so this Zap will be anonymous.",split:t=>`This post asks to split Zaps between ${t} people. This Zap will go to the author alone.`,contact:"The relay names this account as its contact. That may not be where its operator wants to receive money, so check who it is first.",confirmContact:"Zap this account",gettingInvoice:"Getting an invoice...",wholeSats:"Enter a whole number of sats.",range:(t,e)=>`The recipient's wallet accepts ${t} to ${e} sats.`,payTo:t=>`to ${t}`,waiting:"Waiting for the payment... If you have paid already, you can close this. Don't pay again.",copy:"Copy invoice",copied:"Copied!",copyFailed:"Couldn't copy",browserWallet:"Pay with the browser wallet",browserWalletFailed:"The browser wallet didn't pay. You can pay with the QR code instead.",wallet:"Lightning wallet",defaultWallet:"Default wallet",openWallet:"Open wallet",sent:"Payment sent. Waiting for the Zap to arrive...",arrived:"Your Zap has arrived \u26A1",errors:{noPost:"Couldn't find the post to zap on the relays.",noRecipient:"This page doesn't say who receives its Zaps, so there is nobody to zap.",relayUnreachable:"Couldn't read the relay's information, so there is nobody to zap.",noRelayContact:"The relay doesn't say whose it is, so there is nobody to zap.",noProfile:"Couldn't find the recipient's profile on the relays.",noAddress:"The recipient has no Lightning address, so they can't receive Zaps.",walletUnreachable:"Couldn't reach the recipient's Lightning wallet.",zapsUnsupported:"The recipient's wallet doesn't support Zaps.",walletInvalid:"The recipient's wallet sent an invalid answer.",walletRefused:"The recipient's wallet refused the request.",wrongAmount:"The recipient's wallet sent an invoice for a different amount, so it isn't shown.",notSigned:"The Zap wasn't signed. Try again, or send it anonymously.",badSignature:"The Nostr extension returned an invalid signature."},unknownError:"Something went wrong. Please try again."},xs={titleTo:t=>`${t} \u3078\u306EZap`,close:"\u9589\u3058\u308B",back:"\u623B\u308B",zap:"Zap",zapAmount:t=>`${t} sats\u3092Zap`,received:"\u5C4A\u3044\u305FZap",openList:"Zap\u306E\u4E00\u89A7\u3092\u958B\u304F",loading:"\u8AAD\u307F\u8FBC\u307F\u4E2D...",empty:["\u307E\u3060Zap\u304C\u3042\u308A\u307E\u305B\u3093","\u6700\u521D\u306EZap\u3092\u9001\u308D\u3046\uFF01"],unreachable:"\u30EA\u30EC\u30FC\u306B\u3064\u306A\u304C\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",retry:"\u3082\u3046\u4E00\u5EA6\u8A66\u3059",anonymousSender:"\u533F\u540D",nameless:"\u540D\u524D\u306A\u3057",unverified:"\u672A\u78BA\u8A8D",unverifiedHint:"\u53D7\u53D6\u4EBA\u304C\u4ECA\u4F7F\u3063\u3066\u3044\u308B\u30A6\u30A9\u30EC\u30C3\u30C8\u304B\u3089\u51FA\u305F\u3082\u306E\u3060\u3068\u78BA\u8A8D\u3067\u304D\u307E\u305B\u3093\u3002\u4EE5\u524D\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3084\u5225\u306E\u4EBA\u306B\u5C4A\u3044\u305F\u3082\u306E\u304B\u3001\u507D\u306EZap\u306E\u53EF\u80FD\u6027\u304C\u3042\u308A\u307E\u3059\u3002",openPost:"Zap\u3055\u308C\u305F\u6295\u7A3F\u3092\u958B\u304F",amount:"\u91D1\u984D\uFF08sats\uFF09",comment:"\u30B3\u30E1\u30F3\u30C8\uFF08\u4EFB\u610F\uFF09",anonymous:"\u533F\u540D\u3067Zap\u3059\u308B",publicNamed:"\u3042\u306A\u305F\u306E\u540D\u524D\u3001\u91D1\u984D\u3001\u30B3\u30E1\u30F3\u30C8\u306F\u8AB0\u3067\u3082\u898B\u3089\u308C\u307E\u3059\u3002",publicAnonymous:"\u540D\u524D\u306F\u51FA\u307E\u305B\u3093\u3002\u91D1\u984D\u3068\u30B3\u30E1\u30F3\u30C8\u306F\u8AB0\u3067\u3082\u898B\u3089\u308C\u307E\u3059\u3002",noExtension:"Nostr\u306E\u62E1\u5F35\u6A5F\u80FD\u304C\u898B\u3064\u304B\u3089\u306A\u3044\u305F\u3081\u3001\u533F\u540D\u306EZap\u306B\u306A\u308A\u307E\u3059\u3002",split:t=>`\u3053\u306E\u6295\u7A3F\u306FZap\u3092${t}\u4EBA\u3067\u5206\u3051\u308B\u8A2D\u5B9A\u3067\u3059\u304C\u3001\u3053\u306EZap\u306F\u6295\u7A3F\u8005\u3060\u3051\u306B\u5C4A\u304D\u307E\u3059\u3002`,contact:"\u30EA\u30EC\u30FC\u304C\u9023\u7D61\u5148\u3068\u3057\u3066\u516C\u958B\u3057\u3066\u3044\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002\u904B\u55B6\u8005\u306E\u53D7\u53D6\u53E3\u3068\u306F\u9650\u3089\u306A\u3044\u306E\u3067\u3001\u5148\u306B\u8AB0\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304B\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",confirmContact:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u306B\u9001\u308B",gettingInvoice:"\u30A4\u30F3\u30DC\u30A4\u30B9\u3092\u53D6\u5F97\u4E2D...",wholeSats:"sats\u3092\u6574\u6570\u3067\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",range:(t,e)=>`\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304C\u53D7\u3051\u53D6\u308C\u308B\u306E\u306F${t}\u301C${e} sats\u3067\u3059\u3002`,payTo:t=>`\u5B9B\u5148: ${t}`,waiting:"\u652F\u6255\u3044\u3092\u5F85\u3063\u3066\u3044\u307E\u3059... \u652F\u6255\u3044\u6E08\u307F\u306A\u3089\u9589\u3058\u3066\u304B\u307E\u3044\u307E\u305B\u3093\u3002\u3082\u3046\u4E00\u5EA6\u6255\u3046\u5FC5\u8981\u306F\u3042\u308A\u307E\u305B\u3093\u3002",copy:"\u30A4\u30F3\u30DC\u30A4\u30B9\u3092\u30B3\u30D4\u30FC",copied:"\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F",copyFailed:"\u30B3\u30D4\u30FC\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F",browserWallet:"\u30D6\u30E9\u30A6\u30B6\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3067\u6255\u3046",browserWalletFailed:"\u30D6\u30E9\u30A6\u30B6\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3067\u306F\u652F\u6255\u308F\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002QR\u30B3\u30FC\u30C9\u3067\u3082\u652F\u6255\u3048\u307E\u3059\u3002",wallet:"\u30E9\u30A4\u30C8\u30CB\u30F3\u30B0\u30A6\u30A9\u30EC\u30C3\u30C8",defaultWallet:"\u6A19\u6E96\u306E\u30A6\u30A9\u30EC\u30C3\u30C8",openWallet:"\u30A6\u30A9\u30EC\u30C3\u30C8\u3092\u958B\u304F",sent:"\u652F\u6255\u3044\u307E\u3057\u305F\u3002Zap\u304C\u5C4A\u304F\u306E\u3092\u5F85\u3063\u3066\u3044\u307E\u3059...",arrived:"Zap\u304C\u5C4A\u304D\u307E\u3057\u305F \u26A1",errors:{noPost:"Zap\u3059\u308B\u6295\u7A3F\u304C\u30EA\u30EC\u30FC\u306B\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",noRecipient:"\u3053\u306E\u30DA\u30FC\u30B8\u306B\u306FZap\u306E\u53D7\u53D6\u4EBA\u304C\u8A2D\u5B9A\u3055\u308C\u3066\u3044\u306A\u3044\u305F\u3081\u3001\u9001\u308A\u5148\u304C\u3042\u308A\u307E\u305B\u3093\u3002",relayUnreachable:"\u30EA\u30EC\u30FC\u306E\u60C5\u5831\u3092\u8AAD\u3081\u306A\u3044\u305F\u3081\u3001Zap\u306E\u9001\u308A\u5148\u304C\u5206\u304B\u308A\u307E\u305B\u3093\u3002",noRelayContact:"\u30EA\u30EC\u30FC\u304C\u7BA1\u7406\u8005\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u516C\u958B\u3057\u3066\u3044\u306A\u3044\u305F\u3081\u3001Zap\u306E\u9001\u308A\u5148\u304C\u3042\u308A\u307E\u305B\u3093\u3002",noProfile:"\u53D7\u53D6\u4EBA\u306E\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u304C\u30EA\u30EC\u30FC\u306B\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",noAddress:"\u53D7\u53D6\u4EBA\u304C\u30E9\u30A4\u30C8\u30CB\u30F3\u30B0\u30A2\u30C9\u30EC\u30B9\u3092\u8A2D\u5B9A\u3057\u3066\u3044\u306A\u3044\u305F\u3081\u3001Zap\u3092\u9001\u308C\u307E\u305B\u3093\u3002",walletUnreachable:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306B\u3064\u306A\u304C\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",zapsUnsupported:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306FZap\u306B\u5BFE\u5FDC\u3057\u3066\u3044\u307E\u305B\u3093\u3002",walletInvalid:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304B\u3089\u6B63\u3057\u3044\u5FDC\u7B54\u304C\u3042\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",walletRefused:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306B\u65AD\u3089\u308C\u307E\u3057\u305F\u3002",wrongAmount:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304B\u3089\u9055\u3046\u91D1\u984D\u306E\u30A4\u30F3\u30DC\u30A4\u30B9\u304C\u5C4A\u3044\u305F\u305F\u3081\u3001\u8868\u793A\u3057\u307E\u305B\u3093\u3002",notSigned:"\u7F72\u540D\u3055\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u8A66\u3059\u304B\u3001\u533F\u540D\u3067\u9001\u3063\u3066\u304F\u3060\u3055\u3044\u3002",badSignature:"Nostr\u306E\u62E1\u5F35\u6A5F\u80FD\u304B\u3089\u6B63\u3057\u3044\u7F72\u540D\u304C\u8FD4\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002"},unknownError:"\u3046\u307E\u304F\u3044\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u8A66\u3057\u3066\u304F\u3060\u3055\u3044\u3002"},vs={en:ws,ja:xs};function Ue(t){let e=t?[t]:navigator.languages;for(let n of e){let r=n.toLowerCase().split("-")[0];if(r==="ja"||r==="en")return r}return"en"}var me=t=>vs[t];function tt(t,e){if(t.length<=e)return t;let n=[...t];return n.length>e?`${n.slice(0,e-1).join("")}\u2026`:t}function Te(t,e){if(!(t instanceof B))return e.unknownError;let n=e.errors[t.code];return t.detail?`${n} (${t.detail})`:n}var Es=50,Ss=200,Ts=300*1e3,ks=200,Rs=5,As=12;function ke(t,e){return e?t.created_at!==e.created_at?t.created_at>e.created_at:t.id<e.id:!0}function Ls(t){let e={};try{let o=JSON.parse(t.content);o&&typeof o=="object"&&(e=o)}catch{}let n=o=>{let i=e[o];return typeof i=="string"&&i.trim()?i.trim():void 0},r=n("display_name")??n("name");return{name:r&&tt(r.replace(/\s+/g," "),ks),picture:n("picture"),nip05:n("nip05"),lud16:n("lud16"),lud06:n("lud06")}}var Cn=t=>uo(t,"read").slice(0,Rs),lo=t=>uo(t,"write"),uo=(t,e)=>U(t.tags.filter(([n,r,o])=>n==="r"&&r&&o!==e).map(([,n])=>n),{publicOnly:!0});async function It(t,e,n,r){let o;return await t.collect(U(n),{kinds:[10002],authors:[e]},i=>{ke(i,o)&&(o=i)},r),o}var Nt=class{#e;#t=new Map;#n=new Map;#r=new Map;#o=new Map;#a;constructor(e){this.#e=e}get(e){return this.#t.get(e)?.profile}watch(e,n){let r=this.#n.get(e)??new Set;this.#n.set(e,r.add(n));let o=this.get(e);return o&&n(o),()=>{r.delete(n),r.size===0&&this.#n.get(e)===r&&this.#n.delete(e)}}load(e,n,{force:r=!1}={}){let o=this.#r.get(e);if(o)return o;if(!r&&Date.now()-(this.#o.get(e)??-1/0)<Ts)return Promise.resolve();let i=this.#a??=this.#i();i.pubkeys.add(e);for(let a of n)i.relays.add(a);let s=i.settled.finally(()=>{this.#r.delete(e),this.#o.set(e,Date.now())});return this.#r.set(e,s),s}#i(){let e={pubkeys:new Set,relays:new Set,settled:Promise.resolve()};return e.settled=new Promise(n=>setTimeout(n,Es)).then(()=>(this.#a=void 0,this.#l([...e.pubkeys],U([...Be,...e.relays])))),e}async#l(e,n){let r=new Map,o=new Set,i=new Set,s=[],a,c=()=>{a=void 0;let l=new Map;for(let u of r.values())for(let f of Cn(u))n.includes(f)||o.has(`${f} ${u.pubkey}`)||l.set(f,[...l.get(f)??[],u.pubkey]);let h=[...l].sort((u,f)=>f[1].length-u[1].length);for(let[u,f]of h)if(!(!i.has(u)&&i.size>=As)){i.add(u);for(let p of f)o.add(`${u} ${p}`);s.push(this.#e.collect([u],{kinds:[0],authors:f},p=>this.#s(p),{timeoutMs:8e3}))}};await this.#e.collect(n,{kinds:[0,10002],authors:e},l=>{l.kind===0?this.#s(l):l.kind===10002&&ke(l,r.get(l.pubkey))&&(r.set(l.pubkey,l),a??=setTimeout(c,Ss))},{timeoutMs:8e3}),a!==void 0&&(clearTimeout(a),c()),await Promise.all(s)}#s(e){if(e.kind!==0||!ke(e,this.#t.get(e.pubkey)?.event))return;let n=Ls(e);this.#t.set(e.pubkey,{event:e,profile:n});for(let r of[...this.#n.get(e.pubkey)??[]])r(n)}};var ge=class{target;event;#e;#t;#n;#r;#o;#a;#i;#l;#s;#c;#d=!1;constructor(e){this.#e=e,this.#t=e.client,this.#n=e.listener,this.#r=e.signal,this.#r.addEventListener("abort",()=>this.#o?.()),this.#c=this.#h(e.force)}async settled(){let e=await this.#c;if(!this.#s)throw new B(this.#l?"walletUnreachable":"noAddress");return{target:this.target,pubkey:e,provider:await this.#s}}retry(){return this.#d?(this.#c=this.#h(!0),!0):!this.#i||!this.#l||this.#s?!1:(this.#f(this.#i,this.#a),!0)}#h(e){this.#d=!1;let n=this.#u(e);return n.catch(r=>{this.#d=!0,this.#p(r)}),n}async#u(e){let{profiles:n,pubkey:r,relays:o}=this.#e,i=this.target=await this.#e.target,s=U(i.relayHints,{publicOnly:!0}).slice(0,3),a=U([...o,...s]);i.isContact&&!this.#r.aborted&&this.#n.onContact?.();let c=this.#m(i,a),l=r,h=a;if(!l){let u=await c,f=u?oo(u):[],[p]=f;p&&f.length===1?(l=p.pubkey,p.relay&&(h=[...a,...U([p.relay],{publicOnly:!0})])):(l=u?.pubkey??(i.type==="event"?void 0:i.pubkey),f.length>1&&!this.#r.aborted&&this.#n.onSplit?.(f.length))}if(!l)throw new B("noPost");if(this.#r.aborted)return l;if(this.#o?.(),this.#o=n.watch(l,u=>{this.#a=l,this.#i=u,this.#n.onProfile?.(u,l),this.#f(u,l)}),await Promise.all([c,n.load(l,h,{force:e})]),!this.#i)throw new B("noProfile");if(!Tn(this.#i))throw new B("noAddress");return l}#f(e,n){let r=Tn(e);if(r&&r.url===this.#l&&this.#s||(this.#l=r?.url,this.#s=void 0,this.#n.onProvider(void 0,n),!r))return;let o=Xr(r);this.#s=o,o.then(i=>{this.#s===o&&!this.#r.aborted&&this.#n.onProvider(i,n)},i=>{this.#s===o&&(this.#s=void 0,this.#p(i))})}async#m(e,n){let{type:r,eventId:o,address:i,kind:s,pubkey:a}=e;if(r!=="event"&&r!=="address")return;let c=o?{ids:[o]}:{kinds:[s],authors:[a],"#d":[i.split(":").slice(2).join(":")]};if(await this.#y(n,c),this.event||!a||this.#e.pubkey||this.#r.aborted)return this.event;let l=await It(this.#t,a,[...Be,...n],{timeoutMs:3e3,signal:this.#r});return await this.#y(l?Cn(l).filter(h=>!n.includes(h)):[],c),this.event}async#y(e,n){let r=new AbortController,o=()=>r.abort();this.#r.addEventListener("abort",o),await this.#t.collect(e,n,i=>{ke(i,this.event)&&(this.event=i),n.ids&&o()},{timeoutMs:n.ids?8e3:3e3,signal:r.signal}),this.#r.removeEventListener("abort",o)}#p(e){this.#r.aborted||this.#n.onError?.(e)}};var Cs=39735;function Ze(t,e){let n=t.trim().replace(/^nostr:/i,"");if(/^https?:/i.test(n)){if(!e)throw new B("noRecipient");return fo("page",Ns(n),e)}if(/^wss?:/i.test(n)){if(!e)throw new Error("The recipient of a relay has to be looked up first");return fo("relay",Pn(n),e)}let r=dr(n),o={label:nt(n),link:`https://njump.me/${n}`},i=[9735];switch(r.type){case"npub":case"nprofile":{let s=r.type==="npub"?r.data:r.data.pubkey,a=r.type==="npub"?[]:r.data.relays??[],c={...o,type:"profile",pubkey:s,relayHints:a};if(!e||e===s)return{...c,receiptFilter:{kinds:i,"#p":[s]}};let l=`0:${s}:`;return{...c,address:l,receiptFilter:{kinds:i,"#a":[l]}}}case"note":return{...o,type:"event",eventId:r.data,relayHints:[],receiptFilter:{kinds:i,"#e":[r.data]}};case"nevent":{let{id:s,author:a,kind:c,relays:l=[]}=r.data;return{...o,type:"event",eventId:s,pubkey:a,kind:c,relayHints:l,receiptFilter:{kinds:i,"#e":[s]}}}case"naddr":{let{kind:s,pubkey:a,identifier:c,relays:l=[]}=r.data,h=`${s}:${a}:${c}`;return{...o,type:"address",pubkey:a,address:h,kind:s,relayHints:l,receiptFilter:{kinds:i,"#a":[h]}}}default:throw new Error(`Unsupported identifier: ${r.type}`)}}function fo(t,e,n){let r=`${Cs}:${n}:${e}`;return{...Bn(e),type:t,pubkey:n,address:r,relayHints:[],receiptFilter:{kinds:[9735],"#a":[r]}}}var Bn=t=>{let e=t.replace(/^\w+:\/\//,"");return{label:Bs(e),link:`https://${e}`}};function Bs(t){try{let e=decodeURI(t);return/[\p{C}\p{Z}]/u.test(e)?t:e}catch{return t}}function be(t){return/^wss?:/i.test(t.trim())?{type:"relay",...Bn(Pn(t.trim()))}:Ze(t,"0".repeat(64))}async function $e(t,e){return e||!/^wss?:/i.test(t.trim())?Ze(t,e):{...Ze(t,await Ps(Pn(t.trim()))),isContact:!0}}async function Ps(t){let e;try{e=await(await fetch(t.replace(/^wss:/,"https:"),{headers:{accept:"application/nostr+json"},signal:AbortSignal.timeout(15e3),credentials:"omit"})).json()}catch{throw new B("relayUnreachable")}let n=e?.pubkey;if(typeof n!="string"||!/^[0-9a-f]{64}$/i.test(n))throw new B("noRelayContact");return n.toLowerCase()}function K(t){let e=Ze(t);if(e.type!=="profile"||!e.pubkey)throw new Error("Not an npub");return e.pubkey}function po(t){let e=t.match(/^39735:[0-9a-f]{64}:((?:https|wss):\/\/.+)$/)?.[1];if(e)try{return Bn(new URL(e).href.replace(/\/$/,""))}catch{return}}function Pn(t){let e=new URL(t);if(e.protocol!=="wss:"&&e.protocol!=="ws:")throw new Error("Not a relay");return`wss://${e.host}${e.pathname.replace(/\/+/g,"/").replace(/\/$/,"")}`}function Ns(t){let e=new URL(t);if(e.protocol!=="https:"&&e.protocol!=="http:")throw new Error("Not a web page");if(/^((m|www|mobile)\.)?(x|twitter)\.com$/.test(e.hostname)){let[,a,c]=e.pathname.match(/^\/([^/]+)\/status\/(\d+)\/?$/)??[];if(a)return`https://x.com/${a.toLowerCase()}/status/${c}`}let n=Is(e);if(n&&/^[\w-]{11}$/.test(n))return`https://www.youtube.com/watch?v=${n}`;let r=e.hostname.replace(/^(?:(?:m|mobile)\.)+/,"")+(e.port&&`:${e.port}`),o=e.pathname.replace(/\/+/g,"/").replace(/\/$/,""),i=new URLSearchParams(e.search);for(let a of[...i.keys()])/^(utm_.*|fbclid|gclid|mc_cid)$/i.test(a)&&i.delete(a);i.sort();let s=i.toString();return`https://${r}${o}${s&&`?${s}`}`}function Is({hostname:t,pathname:e,searchParams:n}){if(t==="youtu.be")return e.split("/")[1];if(/^((www|m)\.)?youtube\.com$/.test(t))return e==="/watch"?n.get("v"):e.startsWith("/shorts/")?e.split("/")[2]:void 0}var nt=t=>t.length>20?`${t.slice(0,12)}...${t.slice(-4)}`:t;var _s=100,mo=300,De=class{#e;#t;#n;#r=new Map;#o=new Map;#a=new Set;constructor(e,n,r){this.#e=e,this.#t=n,this.#n=r}watch(e,n){let r=po(e);if(r){n({text:r.label,url:r.link});return}let o=this.#o.get(e);if(o){o.push(n);let i=this.#r.get(e);i&&n(go(i));return}this.#o.set(e,[n]),this.#a.size===0&&setTimeout(()=>this.#i(),_s),this.#a.add(e)}#i(){let e=[...this.#a];this.#a.clear();let n={timeoutMs:8e3,signal:this.#n},r=e.filter(i=>/^[0-9a-f]{64}$/.test(i));r.length>0&&this.#e.collect(this.#t,{ids:r},i=>this.#l(i.id,i),n);let o=e.map(i=>i.match(/^(\d+):([0-9a-f]{64}):(.*)$/s)).filter(i=>i!==null);if(o.length>0){let i=c=>[...new Set(o.map(l=>l[c]))],s={kinds:i(1).map(Number),authors:i(2),"#d":i(3)},a=c=>this.#l(`${c.kind}:${c.pubkey}:${q(c,"d")??""}`,c);this.#e.collect(this.#t,s,a,n)}}#l(e,n){if(!(this.#n.aborted||!ke(n,this.#r.get(e)))){this.#r.set(e,n);for(let r of this.#o.get(e)??[])r(go(n))}}};function go(t){let{id:e,kind:n,pubkey:r}=t,o=q(t,"d"),s=n>=3e4&&n<4e4&&o!==void 0?fr({kind:n,pubkey:r,identifier:o}):hr({id:e,kind:n,author:r});return{text:Os(t),url:`https://njump.me/${s}`}}function Os(t){if(t.kind===40)try{let{name:n}=JSON.parse(t.content);if(typeof n=="string")return tt(n,mo)}catch{}let e=t.kind===1?void 0:q(t,"title")??q(t,"name")??q(t,"alt");return tt(e||t.content,mo)||`kind ${t.kind}`}var Nn;function se(){if(!Nn){let t=co();Nn={client:t,profiles:new Nt(t)}}return Nn}var _t=`/* Colors by amount, for the list and for the supporters on the page */

[class*="zap-amount-"] {
  --on-zap: #fff;
}

.zap-amount-100 {
  --zap: #1565c0;
  --zap-soft: #1a73d0;
}

.zap-amount-200 {
  --zap: #00b8d4;
  --zap-soft: #00e5ff;
}

.zap-amount-500 {
  --zap: #00bfa5;
  --zap-soft: #1de9b6;
}

.zap-amount-1k {
  --zap: #ffb300;
  --zap-soft: #ffca28;
}

.zap-amount-200,
.zap-amount-500,
.zap-amount-1k {
  --on-zap: #000;
}

.zap-amount-2k {
  --zap: #c43e00;
  --zap-soft: #d14900;
}

.zap-amount-5k {
  --zap: #c2185b;
  --zap-soft: #d81b60;
}

.zap-amount-10k {
  --zap: #d00000;
  --zap-soft: #e62117;
}
`;var bo=`:host {
  all: initial;
}

.dialog {
  --accent: #7f00ff;
  --on-accent: #fff;
  --text: #000;
  --text-soft: #555;
  --text-faint: #767676;
  --surface: #edf2f7;
  --line: #ddd;
  --error: #c00;

  box-sizing: border-box;
  width: 360px;
  max-width: calc(100vw - 16px);
  height: 100dvh;
  max-height: min(700px, calc(100dvh - 16px));
  margin: auto;
  padding: 0;
  border: none;
  border-radius: 10px;
  overflow: hidden;
  background: #fff;
  color: var(--text);
  color-scheme: light;
  font: 16px/1.4 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Open Sans",
    "Helvetica Neue", sans-serif;
  text-align: left;

  &[open] {
    display: flex;
    flex-direction: column;
  }

  &::backdrop {
    background: rgb(0 0 0 / 0.3);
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

button,
input,
select {
  font: inherit;
  color: inherit;
}

button {
  border: none;
  background: none;
  cursor: pointer;
}

:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 1px;
}

/* Header */

header {
  position: relative;
  flex-shrink: 0;
  height: 42px;
  padding: 0 46px;
}

.dialog-title {
  margin: 0;
  font-size: 0.9rem;
  font-weight: normal;
  line-height: 42px;
  text-align: center;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  & a {
    color: var(--text-faint);
    text-decoration: none;
  }

  & a:hover {
    text-decoration: underline;
  }

  &.custom-title {
    font-size: 1rem;
    font-weight: 600;

    & a {
      color: var(--text-soft);
    }
  }
}

.close-button,
.back-button {
  position: absolute;
  top: 0;
  width: 42px;
  height: 42px;
  padding: 0;
  border-radius: 50%;
  color: var(--text-soft);

  &:hover {
    background: var(--surface);
  }
}

.close-button {
  right: 0;
}

.back-button {
  left: 0;
}

/* Views */

.view {
  outline: none;
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
}

.footer {
  padding: 8px;
  border-top: 1px solid var(--line);
}

.primary-button,
.secondary-button {
  display: block;
  width: 100%;
  min-height: 44px;
  padding: 10px 12px;
  border-radius: 8px;
  text-align: center;
  text-decoration: none;
}

.primary-button {
  background: var(--accent);
  color: var(--on-accent);
  font-weight: 600;

  &:hover {
    filter: brightness(0.9);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &.busy {
    cursor: progress;
  }
}

.secondary-button {
  background: var(--surface);

  &:hover {
    background: #e2e8f0;
  }
}

.notice {
  margin: 0 8px 8px;
  padding: 8px 12px;
  border-radius: 6px;
  background: #dcfce7;
  color: #14532d;
  font-size: 0.9rem;
  text-align: center;

  &:empty {
    margin: 0;
    padding: 0;
  }
}

/* List */

.dialog-zap-list {
  outline-offset: -2px;
  flex: 1;
  margin: 0;
  padding: 0 6px;
  overflow-y: auto;
  overscroll-behavior: contain;
  list-style: none;
  scrollbar-width: thin;
  scrollbar-color: rgb(0 0 0 / 0.2) transparent;
}

.zap-list-item {
  padding: 4px 0;
  border-top: 1px solid var(--line);

  &.just-arrived {
    animation: just-arrived 2.5s ease-out;
  }
}

@keyframes just-arrived {
  0%,
  40% {
    background: #fef08a;
  }
}

.zap-sender {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 46px;
  padding: 6px;
  border-radius: 6px;

  &.with-comment {
    border-radius: 6px 6px 0 0;
  }
}

.sender-icon {
  position: relative;
  flex-shrink: 0;
  width: 32px;
  height: 32px;

  &.is-new::before {
    content: "";
    position: absolute;
    top: -4px;
    left: -4px;
    z-index: 1;
    width: 8px;
    height: 8px;
    border: 1px solid #fff;
    border-radius: 50%;
    background: #22c55e;
  }
}

.avatar {
  display: block;
  border-radius: 4px;
  object-fit: cover;
}

.sender-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.sender-name,
.sender-id,
.reference-text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sender-name {
  align-self: flex-start;
  max-width: 100%;
  color: #444;
  text-decoration: none;
  font-size: 0.9375rem;
  font-weight: bold;
  line-height: 1.3;

  &.skeleton {
    width: 120px;
    height: 19px;
  }
}

.sender-details {
  display: flex;
  gap: 6px;
  color: var(--text-faint);
  font-size: 0.6875rem;
  white-space: nowrap;
}

.sender-id {
  min-width: 0;

  &:empty {
    display: none;
  }
}

time {
  flex-shrink: 0;
}

.unverified {
  flex-shrink: 0;
  color: #8a4b00;
  cursor: help;
}

.zap-amount {
  flex-shrink: 0;
  font-size: 0.8rem;
  white-space: nowrap;

  .number {
    font-size: 1.4rem;
    font-weight: 500;
  }
}

.zap-details {
  padding: 2px 8px;
  border-radius: 0 0 6px 6px;
  font-size: 0.9375rem;
  /* Holds the longest comment that this form takes. Longer ones from elsewhere scroll. */
  max-height: 340px;
  overflow-y: auto;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.zap-reference {
  display: flex;
  align-items: center;
  padding: 2px 0 2px 12px;
  color: var(--text-faint);
}

.reference-text {
  flex: 1;
  margin: 0 2px;
  font-size: 0.75rem;
}

.reference-link {
  flex-shrink: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 42px;
  height: 24px;
  border-left: 1px solid var(--line);
}

.list-end {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px;
  text-align: center;

  &:only-child {
    min-height: 100%;
  }

  &.empty {
    color: var(--text-faint);
    font-size: 1.5rem;
    font-weight: 700;
  }
}

.loading-spinner {
  width: 24px;
  height: 24px;
  border: 3px solid var(--surface);
  border-top-color: var(--text-faint);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.skeleton {
  border-radius: 2px;
  background: linear-gradient(90deg, #fdfdfd, #d5dbe5, #fdfdfd) 0 0 / 200% 100%;
  color: transparent;
  animation: skeleton 3.5s infinite;
}

@keyframes skeleton {
  from {
    background-position: 200% 0;
  }

  to {
    background-position: -200% 0;
  }
}

/* Colors by amount */

[class*="zap-amount-"] {
  .zap-sender {
    background: var(--zap);
  }

  .zap-details {
    padding: 8px;
    background: var(--zap-soft);
  }

  .zap-sender,
  .zap-details {
    color: var(--on-zap);
  }

  .sender-name {
    color: inherit;
    opacity: 0.9;
  }

  .sender-details {
    color: inherit;
    opacity: 0.85;
  }
}

/* Sending */

.send-view,
.invoice-view {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 8px 16px 16px;
  overflow-y: auto;
  overscroll-behavior: contain;
}

.send-view .primary-button,
.invoice-view .primary-button {
  flex-shrink: 0;
}

.recipient {
  display: flex;
  align-items: center;
  gap: 12px;

  > div {
    flex: 1;
    min-width: 0;
  }
}

.recipient-name {
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  color: inherit;
  font-size: 1.1rem;
  font-weight: 600;
  overflow-wrap: anywhere;

  &.skeleton {
    width: 140px;
  }
}

.recipient-address {
  color: var(--text-soft);
  font-size: 0.8rem;
  overflow-wrap: anywhere;
}

.presets {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.preset {
  min-height: 44px;
  border: 1px solid var(--line);
  border-radius: 8px;

  &:hover {
    background: var(--surface);
  }

  &[aria-pressed="true"] {
    border-color: var(--accent);
    box-shadow: inset 0 0 0 1px var(--accent);
    font-weight: 600;
  }
}

input:not([type="checkbox"]),
select {
  width: 100%;
  min-height: 44px;
  padding: 8px 12px;
  border: 1px solid #949494;
  border-radius: 8px;
  background: #fff;
}

.contact {
  padding: 10px 12px;
  border: 1px solid #d97706;
  border-radius: 8px;
  background: #fffbeb;
  font-size: 0.85rem;
}

.public {
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--surface);
  font-size: 0.85rem;
}

.anonymous {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 36px;
  margin-bottom: -6px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;

  & input {
    width: 18px;
    height: 18px;
    margin: 0;
    accent-color: var(--accent);
  }
}

.note {
  color: var(--text-soft);
  font-size: 0.85rem;
}

.error {
  color: var(--error);
  font-size: 0.9rem;
  overflow-wrap: anywhere;

  &:empty {
    display: none;
  }
}

/* Paying */

.invoice-view {
  text-align: center;
}

.invoice-amount {
  font-size: 1.4rem;
  font-weight: 600;
}

.invoice-amount + .recipient-address {
  margin-top: -12px;
}

.qr {
  flex-shrink: 0;
  align-self: center;
  width: min(260px, 100%);
  cursor: pointer;

  & svg {
    display: block;
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
  }
}
`;var Re=(t=>(t[t.Border=-1]="Border",t[t.Data=0]="Data",t[t.Function=1]="Function",t[t.Position=2]="Position",t[t.Timing=3]="Timing",t[t.Alignment=4]="Alignment",t))(Re||{}),zs=[0,1],wo=[1,0],xo=[2,3],vo=[3,2],Us={L:zs,M:wo,Q:xo,H:vo},Zs=/^\d*$/,$s=/^[A-Z0-9 $%*+./:-]*$/,In="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",Hn=1,zn=40,yo=3,Ds=3,Ot=40,qs=10,Eo=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],So=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],_n=class{constructor(e,n,r,o){if(this.version=e,this.ecc=n,e<Hn||e>zn)throw new RangeError("Version value out of range");if(o<-1||o>7)throw new RangeError("Mask value out of range");this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let a=0;a<this.size;a++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let s=this.addEccAndInterleave(r);if(this.drawCodewords(s),o===-1){let a=1e9;for(let c=0;c<8;c++){this.applyMask(c),this.drawFormatBits(c);let l=this.getPenaltyScore();l<a&&(o=c,a=l),this.applyMask(c)}}this.mask=o,this.applyMask(o),this.drawFormatBits(o)}size;mask;modules=[];types=[];getModule(e,n){return e>=0&&e<this.size&&n>=0&&n<this.size&&this.modules[n][e]}drawFunctionPatterns(){for(let r=0;r<this.size;r++)this.setFunctionModule(6,r,r%2===0,Re.Timing),this.setFunctionModule(r,6,r%2===0,Re.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),n=e.length;for(let r=0;r<n;r++)for(let o=0;o<n;o++)r===0&&o===0||r===0&&o===n-1||r===n-1&&o===0||this.drawAlignmentPattern(e[r],e[o]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let n=this.ecc[1]<<3|e,r=n;for(let i=0;i<10;i++)r=r<<1^(r>>>9)*1335;let o=(n<<10|r)^21522;for(let i=0;i<=5;i++)this.setFunctionModule(8,i,de(o,i));this.setFunctionModule(8,7,de(o,6)),this.setFunctionModule(8,8,de(o,7)),this.setFunctionModule(7,8,de(o,8));for(let i=9;i<15;i++)this.setFunctionModule(14-i,8,de(o,i));for(let i=0;i<8;i++)this.setFunctionModule(this.size-1-i,8,de(o,i));for(let i=8;i<15;i++)this.setFunctionModule(8,this.size-15+i,de(o,i));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let r=0;r<12;r++)e=e<<1^(e>>>11)*7973;let n=this.version<<12|e;for(let r=0;r<18;r++){let o=de(n,r),i=this.size-11+r%3,s=Math.floor(r/3);this.setFunctionModule(i,s,o),this.setFunctionModule(s,i,o)}}drawFinderPattern(e,n){for(let r=-4;r<=4;r++)for(let o=-4;o<=4;o++){let i=Math.max(Math.abs(o),Math.abs(r)),s=e+o,a=n+r;s>=0&&s<this.size&&a>=0&&a<this.size&&this.setFunctionModule(s,a,i!==2&&i!==4,Re.Position)}}drawAlignmentPattern(e,n){for(let r=-2;r<=2;r++)for(let o=-2;o<=2;o++)this.setFunctionModule(e+o,n+r,Math.max(Math.abs(o),Math.abs(r))!==1,Re.Alignment)}setFunctionModule(e,n,r,o=Re.Function){this.modules[n][e]=r,this.types[n][e]=o}addEccAndInterleave(e){let n=this.version,r=this.ecc;if(e.length!==Mt(n,r))throw new RangeError("Invalid argument");let o=So[r[0]][n],i=Eo[r[0]][n],s=Math.floor(On(n)/8),a=o-s%o,c=Math.floor(s/o),l=[],h=Js(i);for(let f=0,p=0;f<o;f++){let g=e.slice(p,p+c-i+(f<a?0:1));p+=g.length;let b=Qs(g,h);f<a&&g.push(0),l.push(g.concat(b))}let u=[];for(let f=0;f<l[0].length;f++)l.forEach((p,g)=>{(f!==c-i||g>=a)&&u.push(p[f])});return u}drawCodewords(e){if(e.length!==Math.floor(On(this.version)/8))throw new RangeError("Invalid argument");let n=0;for(let r=this.size-1;r>=1;r-=2){r===6&&(r=5);for(let o=0;o<this.size;o++)for(let i=0;i<2;i++){let s=r-i,c=(r+1&2)===0?this.size-1-o:o;!this.types[c][s]&&n<e.length*8&&(this.modules[c][s]=de(e[n>>>3],7-(n&7)),n++)}}}applyMask(e){if(e<0||e>7)throw new RangeError("Mask value out of range");for(let n=0;n<this.size;n++)for(let r=0;r<this.size;r++){let o;switch(e){case 0:o=(r+n)%2===0;break;case 1:o=n%2===0;break;case 2:o=r%3===0;break;case 3:o=(r+n)%3===0;break;case 4:o=(Math.floor(r/3)+Math.floor(n/2))%2===0;break;case 5:o=r*n%2+r*n%3===0;break;case 6:o=(r*n%2+r*n%3)%2===0;break;case 7:o=((r+n)%2+r*n%3)%2===0;break;default:throw new Error("Unreachable")}!this.types[n][r]&&o&&(this.modules[n][r]=!this.modules[n][r])}}getPenaltyScore(){let e=0;for(let i=0;i<this.size;i++){let s=!1,a=0,c=[0,0,0,0,0,0,0];for(let l=0;l<this.size;l++)this.modules[i][l]===s?(a++,a===5?e+=yo:a>5&&e++):(this.finderPenaltyAddHistory(a,c),s||(e+=this.finderPenaltyCountPatterns(c)*Ot),s=this.modules[i][l],a=1);e+=this.finderPenaltyTerminateAndCount(s,a,c)*Ot}for(let i=0;i<this.size;i++){let s=!1,a=0,c=[0,0,0,0,0,0,0];for(let l=0;l<this.size;l++)this.modules[l][i]===s?(a++,a===5?e+=yo:a>5&&e++):(this.finderPenaltyAddHistory(a,c),s||(e+=this.finderPenaltyCountPatterns(c)*Ot),s=this.modules[l][i],a=1);e+=this.finderPenaltyTerminateAndCount(s,a,c)*Ot}for(let i=0;i<this.size-1;i++)for(let s=0;s<this.size-1;s++){let a=this.modules[i][s];a===this.modules[i][s+1]&&a===this.modules[i+1][s]&&a===this.modules[i+1][s+1]&&(e+=Ds)}let n=0;for(let i of this.modules)n=i.reduce((s,a)=>s+(a?1:0),n);let r=this.size*this.size,o=Math.ceil(Math.abs(n*20-r*10)/r)-1;return e+=o*qs,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,n=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,r=[6];for(let o=this.size-7;r.length<e;o-=n)r.splice(1,0,o);return r}}finderPenaltyCountPatterns(e){let n=e[1],r=n>0&&e[2]===n&&e[3]===n*3&&e[4]===n&&e[5]===n;return(r&&e[0]>=n*4&&e[6]>=n?1:0)+(r&&e[6]>=n*4&&e[0]>=n?1:0)}finderPenaltyTerminateAndCount(e,n,r){return e&&(this.finderPenaltyAddHistory(n,r),n=0),n+=this.size,this.finderPenaltyAddHistory(n,r),this.finderPenaltyCountPatterns(r)}finderPenaltyAddHistory(e,n){n[0]===0&&(e+=this.size),n.pop(),n.unshift(e)}};function ue(t,e,n){if(e<0||e>31||t>>>e)throw new RangeError("Value out of range");for(let r=e-1;r>=0;r--)n.push(t>>>r&1)}function de(t,e){return(t>>>e&1)!==0}var rt=class{constructor(e,n,r){if(this.mode=e,this.numChars=n,this.bitData=r,n<0)throw new RangeError("Invalid argument");this.bitData=r.slice()}getData(){return this.bitData.slice()}},Ws=[1,10,12,14],Vs=[2,9,11,13],js=[4,8,16,16];function To(t,e){return t[Math.floor((e+7)/17)+1]}function ko(t){let e=[];for(let n of t)ue(n,8,e);return new rt(js,t.length,e)}function Fs(t){if(!Ro(t))throw new RangeError("String contains non-numeric characters");let e=[];for(let n=0;n<t.length;){let r=Math.min(t.length-n,3);ue(Number.parseInt(t.substring(n,n+r),10),r*3+1,e),n+=r}return new rt(Ws,t.length,e)}function Ks(t){if(!Ao(t))throw new RangeError("String contains unencodable characters in alphanumeric mode");let e=[],n;for(n=0;n+2<=t.length;n+=2){let r=In.indexOf(t.charAt(n))*45;r+=In.indexOf(t.charAt(n+1)),ue(r,11,e)}return n<t.length&&ue(In.indexOf(t.charAt(n)),6,e),new rt(Vs,t.length,e)}function Ys(t){return t===""?[]:Ro(t)?[Fs(t)]:Ao(t)?[Ks(t)]:[ko(Xs(t))]}function Ro(t){return Zs.test(t)}function Ao(t){return $s.test(t)}function Gs(t,e){let n=0;for(let r of t){let o=To(r.mode,e);if(r.numChars>=1<<o)return Number.POSITIVE_INFINITY;n+=4+o+r.bitData.length}return n}function Xs(t){t=encodeURI(t);let e=[];for(let n=0;n<t.length;n++)t.charAt(n)!=="%"?e.push(t.charCodeAt(n)):(e.push(Number.parseInt(t.substring(n+1,n+3),16)),n+=2);return e}function On(t){if(t<Hn||t>zn)throw new RangeError("Version number out of range");let e=(16*t+128)*t+64;if(t>=2){let n=Math.floor(t/7)+2;e-=(25*n-10)*n-55,t>=7&&(e-=36)}return e}function Mt(t,e){return Math.floor(On(t)/8)-Eo[e[0]][t]*So[e[0]][t]}function Js(t){if(t<1||t>255)throw new RangeError("Degree out of range");let e=[];for(let r=0;r<t-1;r++)e.push(0);e.push(1);let n=1;for(let r=0;r<t;r++){for(let o=0;o<e.length;o++)e[o]=Mn(e[o],n),o+1<e.length&&(e[o]^=e[o+1]);n=Mn(n,2)}return e}function Qs(t,e){let n=e.map(r=>0);for(let r of t){let o=r^n.shift();n.push(0),e.forEach((i,s)=>n[s]^=Mn(i,o))}return n}function Mn(t,e){if(t>>>8||e>>>8)throw new RangeError("Byte out of range");let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(e>>>r&1)*t;return n}function ea(t,e,n=1,r=40,o=-1,i=!0){if(!(Hn<=n&&n<=r&&r<=zn)||o<-1||o>7)throw new RangeError("Invalid value");let s,a;for(s=n;;s++){let u=Mt(s,e)*8,f=Gs(t,s);if(f<=u){a=f;break}if(s>=r)throw new RangeError("Data too long")}for(let u of[wo,xo,vo])i&&a<=Mt(s,u)*8&&(e=u);let c=[];for(let u of t){ue(u.mode[0],4,c),ue(u.numChars,To(u.mode,s),c);for(let f of u.getData())c.push(f)}let l=Mt(s,e)*8;ue(0,Math.min(4,l-c.length),c),ue(0,(8-c.length%8)%8,c);for(let u=236;c.length<l;u^=253)ue(u,8,c);let h=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((u,f)=>h[f>>>3]|=u<<7-(f&7)),new _n(s,e,h,o)}function Lo(t,e){let{ecc:n="L",boostEcc:r=!1,minVersion:o=1,maxVersion:i=40,maskPattern:s=-1,border:a=1}=e||{},c=typeof t=="string"?Ys(t):Array.isArray(t)?[ko(t)]:void 0;if(!c)throw new Error(`uqr only supports encoding string and binary data, but got: ${typeof t}`);let l=ea(c,Us[n],o,i,s,r),h=ta({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},a);return e?.invert&&(h.data=h.data.map(u=>u.map(f=>!f))),e?.onEncoded?.(h),h}function ta(t,e=1){if(!e)return t;let{size:n}=t,r=n+e*2;t.size=r,t.data.forEach(i=>{for(let s=0;s<e;s++)i.unshift(!1),i.push(!1)});for(let i=0;i<e;i++)t.data.unshift(Array.from({length:r},s=>!1)),t.data.push(Array.from({length:r},s=>!1));let o=Re.Border;t.types.forEach(i=>{for(let s=0;s<e;s++)i.unshift(o),i.push(o)});for(let i=0;i<e;i++)t.types.unshift(Array.from({length:r},s=>o)),t.types.push(Array.from({length:r},s=>o));return t}function Ht(t){let{data:e,size:n}=Lo(t,{border:2}),r=e.flatMap((a,c)=>a.map((l,h)=>l?`M${h} ${c}h1v1h-1z`:"")).join(""),o="http://www.w3.org/2000/svg",i=document.createElementNS(o,"svg");i.setAttribute("viewBox",`0 0 ${n} ${n}`),i.setAttribute("shape-rendering","crispEdges");let s=document.createElementNS(o,"path");return s.setAttribute("d",r),i.append(s),i}var Co="anyzap.wallet",zt=class{#e=d("div",{class:"invoice-amount"});#t=d("div",{class:"recipient-address"});#n=d("div",{class:"qr",onclick:()=>this.#u()});#r=d("button",{type:"button",class:"secondary-button",onclick:()=>this.#u()});#o=d("button",{type:"button",class:"secondary-button",onclick:()=>this.#f()});#a=d("select",{name:"wallet"});#i=d("a",{class:"primary-button"});#l=d("p",{class:"note",role:"status"});#s;#c;#d;element=d("div",{class:"invoice-view"},this.#e,this.#t,this.#n,this.#l,this.#r,this.#o,this.#a,this.#i);constructor(e,n){this.#s=e,this.#c=n,this.#n.setAttribute("aria-hidden","true"),this.#o.textContent=e.browserWallet,this.#i.textContent=e.openWallet;let r=[[e.defaultWallet,pr],...mr];this.#a.append(...r.map(([i,s])=>d("option",{value:s},i))),this.#a.setAttribute("aria-label",e.wallet);let o=na(Co);r.some(([,i])=>i===o)&&(this.#a.value=o),this.#a.addEventListener("change",()=>this.#h()),this.#i.addEventListener("click",()=>ra(Co,this.#a.value))}show(e){this.#d=e,this.#e.textContent=`${lt(e.msats)} sats`,this.#t.textContent=this.#s.payTo(e.payee),this.#n.replaceChildren(Ht(`lightning:${e.bolt11}`.toUpperCase())),this.#r.textContent=this.#s.copy,this.#l.textContent=this.#s.waiting,this.#o.hidden=!window.webln,this.#h(),window.webln&&this.#f()}clear(){this.#d=void 0}#h(){this.#i.href=this.#a.value+(this.#d?.bolt11??""),this.#i.target=this.#a.value.startsWith("https:")?"_blank":"",this.#i.rel="noopener noreferrer"}async#u(){if(this.#d){try{await navigator.clipboard.writeText(this.#d.bolt11),this.#r.textContent=this.#s.copied}catch{this.#r.textContent=this.#s.copyFailed}setTimeout(()=>this.#r.textContent=this.#s.copy,2e3)}}async#f(){let{webln:e}=window,n=this.#d;if(!(!e||!n||this.#o.disabled)){this.#o.disabled=!0;try{if(await e.enable(),n!==this.#d)return;await e.sendPayment(n.bolt11),n===this.#d&&this.#c()}catch{n===this.#d&&(this.#l.textContent=this.#s.browserWalletFailed)}finally{this.#o.disabled=!1}}}};function na(t){try{return localStorage.getItem(t)}catch{return null}}function ra(t,e){try{localStorage.setItem(t,e)}catch{}}var oa=/^(?:([\w.+-]+)@)?([\w_-]+(\.[\w_-]+)+)$/;var Bo;try{Bo=fetch}catch{}async function Po(t){let e=t.match(oa);if(!e)return null;let[,n="_",r]=e;try{let o=`https://${r}/.well-known/nostr.json?name=${n}`,i=await Bo(o,{redirect:"manual"});if(i.status!==200)throw Error("Wrong response code");let s=await i.json(),a=s.names[n];return a?{pubkey:a,relays:s.relays?.[a]}:null}catch{return null}}var No='data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="%23888">%0A    <path d="m560-120-57-57 144-143H200v-480h80v400h367L503-544l56-57 241 241-240 240Z" />%0A</svg>';var Io='data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="%23888">%0A    <path%0A        d="M440-280H280q-83 0-141.5-58.5T80-480q0-83 58.5-141.5T280-680h160v80H280q-50 0-85 35t-35 85q0 50 35 85t85 35h160v80ZM320-440v-80h320v80H320Zm200 160v-80h160q50 0 85-35t35-85q0-50-35-85t-85-35H520v-80h160q83 0 141.5 58.5T880-480q0 83-58.5 141.5T680-280H520Z" />%0A</svg>';var ot='data:image/svg+xml,<svg version="1.1" viewBox="0 0 206.33 206.33" xmlns="http://www.w3.org/2000/svg">%0A   <defs>%0A      <style>%0A         .cls-1 {%0A            fill: none;%0A         }%0A%0A         .cls-2 {%0A            fill: %23fff;%0A         }%0A%0A         .cls-3 {%0A            fill: %23666;%0A         }%0A      </style>%0A   </defs>%0A   <path class="cls-2"%0A      d="m206.33 134.39c0 20.71 0 31.07-3.53 42.22-4.43 12.17-14.02 21.76-26.19 26.19-11.15 3.53-21.5 3.53-42.22 3.53h-62.46c-20.71 0-31.06 0-42.21-3.53-12.17-4.43-21.76-14.02-26.19-26.19-3.53-11.15-3.53-21.5-3.53-42.22v-62.46c0-20.71 0-31.07 3.53-42.22 4.43-12.17 14.02-21.76 26.19-26.19 11.15-3.52 21.5-3.52 42.21-3.52h62.46c20.71 0 31.07 0 42.22 3.52 12.17 4.43 21.76 14.02 26.19 26.19 3.53 11.15 3.53 21.5 3.53 42.22z" />%0A   <path class="cls-3"%0A      d="m185.98 91.1v83.23c0 3.13-2.54 5.67-5.67 5.67h-68.04c-3.13 0-5.67-2.54-5.67-5.67v-15.5c0.31-19 2.32-37.2 6.54-45.48 2.53-4.98 6.7-7.69 11.49-9.14 9.05-2.72 24.93-0.86 31.67-1.18 0 0 20.36 0.81 20.36-10.72 0-9.28-9.1-8.55-9.1-8.55-10.03 0.26-17.67-0.42-22.62-2.37-8.29-3.26-8.57-9.24-8.6-11.24-0.41-23.1-34.47-25.87-64.48-20.14-32.81 6.24 0.36 53.27 0.36 116.05v8.38c-0.06 3.08-2.55 5.57-5.65 5.57h-33.69c-3.13 0-5.67-2.54-5.67-5.67v-143.95c0-3.13 2.54-5.67 5.67-5.67h31.67c3.13 0 5.67 2.54 5.67 5.67 0 4.65 5.23 7.24 9.01 4.53 11.39-8.16 26.01-12.51 42.37-12.51 36.65 0 64.36 21.36 64.36 68.69zm-60.84-16.89c0-6.7-5.43-12.13-12.13-12.13s-12.13 5.43-12.13 12.13 5.43 12.13 12.13 12.13 12.13-5.43 12.13-12.13z" />%0A</svg>';function ye(t){let e=d("img",{class:"avatar",src:ot,alt:"",width:t,height:t,loading:"lazy",referrerPolicy:"no-referrer"});return e.addEventListener("error",()=>{e.src!==ot&&(e.src=ot)}),e}function we(t,e){t.src=dt(e)??ot}var ca=1440*60,Ut=class{#e;#t=[];#n=d("li",{class:"list-end"});#r;#o;#a="";element=d("ul",{class:"dialog-zap-list",tabIndex:0},this.#n);constructor(e){this.#e=e,this.element.setAttribute("aria-label",e.text.received),this.#r=new IntersectionObserver(n=>{n.some(r=>r.isIntersecting)&&this.#l()},{root:this.element,rootMargin:"400px"}),e.signal.addEventListener("abort",()=>this.#r.disconnect())}start(){this.#l()}add(e){let n=this.#c(e),r=this.#t.findIndex(({receipt:o})=>o.createdAt<e.createdAt);r===-1&&(r=this.#t.length),this.element.insertBefore(n.element,this.#t[r]?.element??this.#n),this.#t.splice(r,0,n),this.#i(n),this.#n.classList.contains("empty")&&this.#s("nothing")}setPayee(e){this.#o=e,this.#t.forEach(n=>this.#i(n))}highlight(e){let n=this.#t.find(({receipt:{id:r}})=>r===e.id);n&&(n.element.classList.add("just-arrived"),n.element.scrollIntoView({block:"nearest"}))}#i({receipt:e,element:n,mark:r}){let o=!!(this.#o&&Bt(e,this.#o));r.hidden=o||this.#o===void 0;let i=e.msats/1e3;for(let[s,a]of Xe){let c=o&&this.#e.amountColors&&i>=s;n.classList.toggle(a,c&&!Xe.some(([l])=>l>s&&i>=l))}}async#l(){this.#r.unobserve(this.#n),this.#s("loading");let e=await this.#e.feed.loadMore().catch(n=>(this.#a=Te(n,this.#e.text),"failed"));this.#e.signal.aborted||(e==="more"?this.#r.observe(this.#n):e==="unreachable"?this.#s("unreachable"):e==="failed"?this.#s("failed"):this.#s(this.#t.length===0?"empty":"nothing"))}#s(e){let{text:n}=this.#e;this.#n.className=`list-end ${e}`,this.#n.hidden=e==="nothing";let r={loading:[d("div",{class:"loading-spinner",role:"img",label:n.loading})],nothing:[],failed:[d("div",{role:"alert"},this.#a)],empty:n.empty.map(o=>d("div",{},o)),unreachable:[d("div",{role:"alert"},n.unreachable),d("button",{type:"button",class:"secondary-button",onclick:()=>{this.#l()}},n.retry)]};this.#n.replaceChildren(...r[e])}#c(e){let{sender:n,comment:r,msats:o,createdAt:i}=e,{references:s,text:a,language:c}=this.#e,l=ye(32),h=Date.now()/1e3-i<ca,u=d("div",{class:`sender-icon${h?" is-new":""}`}),f=d(n?"a":"span",{class:"sender-name"}),p=d("span",{class:"sender-id"});if(n){let O=`https://njump.me/${ur({pubkey:n})}`;Object.assign(f,{href:O,target:"_blank",rel:"noopener noreferrer"});let ee=_o(O,l);ee.tabIndex=-1,ee.setAttribute("aria-hidden","true"),u.append(ee),this.#d(n,l,f,p)}else u.append(l),f.textContent=a.anonymousSender;let g=new Date(i*1e3),b=d("time",{dateTime:g.toISOString(),title:g.toLocaleString()},Vn(i,c)),v=d("span",{class:"unverified",title:a.unverifiedHint,hidden:!0},a.unverified),_=d("li",{class:"zap-list-item"},d("div",{class:`zap-sender${r?" with-comment":""}`},u,d("div",{class:"sender-info"},f,d("div",{class:"sender-details"},p,b,v)),d("div",{class:"zap-amount"},d("span",{class:"number"},fe(Math.floor(o/1e3)))," sats")),r?d("div",{class:"zap-details"},r):void 0),I=e.zappedAddress??e.zappedEventId;if(s&&I){let O;s.watch(I,({text:ee,url:Ae})=>{let he=d("div",{class:"zap-reference"},d("img",{src:No,alt:"",width:18,height:18}),d("div",{class:"reference-text"},ee),_o(Ae,d("img",{src:Io,alt:a.openPost,width:20,height:20}),"reference-link"));O?O.replaceWith(he):_.append(he),O=he})}return{receipt:e,element:_,mark:v}}#d(e,n,r,o){let{profiles:i,relays:s,signal:a,text:c}=this.#e,l=nt(W(e));o.textContent=l,r.classList.add("skeleton");let h=p=>{r.classList.remove("skeleton"),r.textContent=p??c.nameless,r.title=p??""},u,f=i.watch(e,p=>{h(p.name),we(n,p.picture);let{nip05:g}=p;g!==u&&(u=g,o.textContent=l,la(g,e).then(b=>{b&&g===u&&(o.textContent=b)}))});a.addEventListener("abort",f),i.load(e,s).then(()=>{i.get(e)||h(void 0)})}};function _o(t,e,n){return d("a",{href:t,target:"_blank",rel:"noopener noreferrer",class:n},e)}async function la(t,e){return t&&(await Po(t).catch(()=>null))?.pubkey===e?t.replace(/^_@/,"@"):void 0}var Zt=class{#e=ye(56);#t=d("a",{class:"recipient-name skeleton",target:"_blank",rel:"noopener noreferrer"},"...");#n=d("div",{class:"recipient-address"});#r=Xt.map(e=>d("button",{type:"button",class:"preset",onclick:()=>this.#v(e)},fe(e)));#o=d("input",{type:"number",name:"amount",min:"1",step:"1",inputMode:"numeric"});#a=d("input",{type:"text",name:"comment",autocomplete:"off",maxLength:300});#i=d("input",{type:"checkbox",name:"anonymous"});#l=d("label",{class:"anonymous"},this.#i);#s=d("p",{role:"status"});#c=d("p",{class:"note",hidden:!0});#d=d("input",{type:"checkbox",name:"confirm"});#h=d("div",{class:"contact",hidden:!0});#u=d("p",{class:"error",role:"alert"});#f=d("button",{type:"submit",class:"primary-button",disabled:!0});#m;#y;#p=!1;#g=!1;#S=!1;element;constructor(e,n,r){this.#m=e;for(let[o,i]of[[this.#o,e.amount],[this.#a,e.comment]])o.placeholder=i,o.setAttribute("aria-label",i);this.#l.append(e.anonymous),this.#i.checked=n,this.#o.addEventListener("input",()=>this.#b()),this.#i.addEventListener("change",()=>this.#b()),this.#d.addEventListener("change",()=>this.#b()),this.element=d("form",{class:"send-view",noValidate:!0},d("div",{class:"recipient"},this.#e,d("div",{},this.#t,this.#n)),this.#h,d("div",{class:"presets"},...this.#r),this.#o,this.#a,d("div",{class:"public"},this.#s,this.#l),this.#c,this.#u,this.#f),this.element.addEventListener("input",()=>this.#S=!0),this.element.addEventListener("submit",o=>{o.preventDefault();let i=this.#w();!i||this.#p||(this.#p=!0,this.#u.textContent="",this.#b(),r(i).finally(()=>{this.#p=!1,this.#b()}))}),this.#l.hidden=!0,this.#b(),this.refresh()}refresh(){let e=!!window.nostr;e===this.#g||this.#p||(this.#g=e,e&&this.#S&&(this.#i.checked=!0),this.#l.hidden=!e,this.#b())}reset(){this.#o.value="",this.#a.value="",this.#S=!1,this.#b()}setProfile(e,n){this.#t.href=`https://njump.me/${n}`,this.#t.classList.remove("skeleton"),this.#t.textContent=e.name??this.#m.nameless,this.#t.title=e.name??"",we(this.#e,e.picture)}setProvider(e){this.#y=e,this.#n.textContent=e?.label??"",e&&(this.#u.textContent=""),this.#b()}showSplit(e){this.#c.textContent=this.#m.split(e),this.#c.hidden=!1}askToConfirm(){let{contact:e,confirmContact:n}=this.#m;this.#h.replaceChildren(d("p",{},e),d("label",{class:"anonymous"},this.#d,n)),this.#h.hidden=!1,this.#b()}focus(){return window.matchMedia("(hover: hover) and (pointer: fine)").matches?(this.#o.focus(),!0):!1}showError(e){this.#t.classList.remove("skeleton"),this.#t.textContent==="..."&&(this.#t.textContent=""),this.#u.textContent=e}clearError(){this.#u.textContent=""}#v(e){this.#S=!0,this.#o.value=String(e),this.#b()}#w(){let e=this.#o.valueAsNumber,{minMsats:n,maxMsats:r}=this.#y??{minMsats:1e3,maxMsats:1/0};if(!Number.isInteger(e)||!Number.isSafeInteger(e*1e3)||e<1){this.showError(this.#m.wholeSats);return}if(e*1e3<n||e*1e3>r){let o=fe(Math.ceil(n/1e3)),i=fe(Math.floor(r/1e3));this.showError(this.#m.range(o,i));return}return{msats:e*1e3,comment:this.#a.value.trim(),anonymous:this.#x}}get#x(){return!this.#g||this.#i.checked}#b(){let e=this.#o.valueAsNumber;this.#r.forEach((h,u)=>{h.setAttribute("aria-pressed",String(Xt[u]===e))});let n=!this.#h.hidden&&!this.#d.checked;this.#f.disabled=this.#p||!this.#y||n,this.#f.classList.toggle("busy",this.#p);let{gettingInvoice:r,zapAmount:o,zap:i,publicNamed:s,publicAnonymous:a,noExtension:c}=this.#m,l=this.#x?a:s;this.#s.textContent=this.#g?l:`${c} ${l}`,this.#f.textContent=this.#p?r:e>0?o(fe(e)):i}};var qe=class{#e=new AbortController;#t=d("div");#n;#r=d("button",{type:"button",class:"back-button"},"\u2190");#o=d("button",{type:"button",class:"primary-button"});#a=d("p",{class:"notice",role:"status"});#i;#l;#s;#c;#d;#h;#u;#f;#m;#y;#p;#g=0;constructor(e,n){let{client:r,profiles:o}=se(),{signal:i}=this.#e,s=Ue(e.lang),a=this.#l=me(s),c=e.to?K(e.to):void 0,l=be(e.target),h=$e(e.target,c),u=U(e.relays??[]);this.#s=u.length>0?u:J,this.#c=new Me(r,h,this.#s,f=>{this.#k(f),n?.(f)}),this.#h=new Ut({feed:this.#c,profiles:o,relays:this.#s,references:l.type==="profile"?new De(r,this.#s,i):void 0,amountColors:e.amountColors??!0,text:a,language:s,signal:i}),this.#u=new Zt(a,e.anonymous??!1,f=>this.#b(f)),this.#f=new zt(a,()=>{this.#v("list"),this.#u.reset(),this.#w(a.sent),this.#E()}),this.#d=new ge({client:r,profiles:o,target:h,pubkey:c,relays:this.#s,force:!0,signal:i,listener:{onProfile:(f,p)=>this.#u.setProfile(f,W(p)),onProvider:(f,p)=>{this.#u.setProvider(f),this.#h.setPayee(f&&{pubkey:p,signer:f.nostrPubkey})},onSplit:f=>this.#u.showSplit(f),onContact:()=>this.#u.askToConfirm(),onError:f=>{this.#u.showError(Te(f,a)),this.#u.setProvider(void 0),this.#h.setPayee(null)}}}),this.#i={list:d("div",{class:"view"},this.#h.element,d("div",{class:"footer"},this.#o)),send:d("div",{class:"view"},this.#u.element),invoice:d("div",{class:"view"},this.#f.element)};for(let f of Object.values(this.#i))f.tabIndex=-1;this.#n=this.#S(e.heading,l,s),ut(this.#n,e.color),this.#v(e.view??"list"),this.#y=setInterval(()=>this.#u.refresh(),300),document.body.append(this.#t),this.#n.showModal(),this.#E(),this.#h.start(),this.#c.listen()}close(){this.#n.close()}#S(e,{label:n,link:r},o){let i=e?.trim(),s=d("h2",{id:"title",class:`dialog-title${i?" custom-title":""}`},d("a",{href:r,target:"_blank",rel:"noopener noreferrer"},i||this.#l.titleTo(n))),a=d("button",{type:"button",class:"close-button"},"\u2715");a.setAttribute("aria-label",this.#l.close),this.#r.setAttribute("aria-label",this.#l.back),this.#o.textContent=`\u26A1 ${this.#l.zap}`;let c=d("dialog",{class:"dialog",lang:o},d("header",{},this.#r,s,a),this.#a,...Object.values(this.#i));c.setAttribute("aria-labelledby","title"),this.#t.attachShadow({mode:"open"}).append(d("style",{},_t+bo),c);let{signal:l}=this.#e;a.addEventListener("click",()=>this.close()),this.#r.addEventListener("click",()=>{this.#g++,this.#v(this.#i.invoice.hidden?"list":"send"),this.#E()}),this.#o.addEventListener("click",()=>{this.#d.retry()&&this.#u.clearError(),this.#v("send"),this.#E()});let h=performance.now(),u=!1;c.addEventListener("pointerdown",p=>{u=p.target===c&&performance.now()-h>500}),c.addEventListener("click",p=>{p.target===c&&u&&this.close()}),c.addEventListener("close",()=>this.#A()),window.addEventListener("popstate",()=>this.close(),{signal:l});let f=0;return document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?f=Date.now():this.#c.listen({reconnect:Date.now()-f>3e3})},{signal:l}),c}#v(e){for(let[n,r]of Object.entries(this.#i))r.hidden=n!==e;this.#r.hidden=e==="list",e!=="list"&&this.#w(""),e!=="invoice"&&this.#f.clear()}#w(e){this.#a.textContent=e}#x(e){this.#m=e,clearInterval(this.#p),this.#c.expectFrom(e?.recipient),e&&(this.#p=setInterval(()=>this.#c.listen(),1e4))}async#b({msats:e,comment:n,anonymous:r}){let o=++this.#g,i=()=>o!==this.#g||this.#e.signal.aborted;try{let{target:s,pubkey:a,provider:c}=await this.#d.settled();if(i())return;let l=eo({target:s,recipient:a,kind:this.#d.event?.kind??s.kind,msats:e,comment:n,relays:this.#s,lnurl:c.lnurl}),h=r?to(l):await no(l);if(i())return;let u=await Jr(c,h,e);if(i())return;this.#x({bolt11:u.toLowerCase(),providerKey:c.nostrPubkey,recipient:a}),this.#v("invoice"),this.#f.show({bolt11:u,msats:e,payee:c.label}),this.#E()}catch(s){i()||this.#u.showError(Te(s,this.#l))}}#k(e){this.#h.add(e);let n=this.#m;!n||e.invoice!==n.bolt11||e.signer!==n.providerKey||(this.#x(void 0),this.#v("list"),this.#u.reset(),this.#w(this.#l.arrived),this.#h.highlight(e),this.#E())}#E(){!this.#i.send.hidden&&this.#u.focus()||(this.#i.list.hidden?Object.values(this.#i).find(e=>!e.hidden)?.focus():this.#h.element.focus())}#A(){clearInterval(this.#p),clearInterval(this.#y),this.#f.clear(),this.#e.abort(),this.#c.close(),this.#t.remove()}};var Oo=`/* Sits in somebody else's page, so it takes that page's font and text color. */

:host {
  display: block;
}

:host([hidden]),
[hidden] {
  display: none !important;
}

.row {
  --accent: #7f00ff;
  --on-accent: #fff;

  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 0.875rem;
  line-height: 1.2;
}

button {
  border: none;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
}

button:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 2px;
}

.supporters {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  padding: 0;
  border-radius: 16px;
  text-align: left;
}

.chip {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 32px;
  padding: 3px 10px 3px 4px;
  border-radius: 16px;
  background: var(--zap, color-mix(in srgb, currentColor 10%, transparent));
  color: var(--on-zap, inherit);
  white-space: nowrap;
}

.avatar {
  border-radius: 50%;
  background: #fff;
  object-fit: cover;
}

/* Said by screen readers after the supporters, and shown to nobody else. */
.hint {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.zap-button {
  box-sizing: border-box;
  min-height: 32px;
  padding: 6px 14px;
  border-radius: 16px;
  background: var(--accent);
  color: var(--on-accent);
  font-weight: 600;

  &:hover {
    filter: brightness(0.9);
  }
}
`;function Ho(){customElements.get(ne)||customElements.define(ne,class extends HTMLElement{static observedAttributes=jn;#e;#t=!1;connectedCallback(){this.#n()}open(t){return this.#t&&this.#r(),this.#e?.open(t)}disconnectedCallback(){this.#n()}attributeChangedCallback(){this.#n()}#n(){this.#t||(this.#t=!0,queueMicrotask(()=>{this.#t&&this.#r()}))}#r(){if(this.#t=!1,this.#e?.close(),this.#e=void 0,!!this.isConnected)try{let t=this.shadowRoot??this.attachShadow({mode:"open"});this.#e=new Un(this,t,ht(this))}catch(t){console.error("[anyzap]",t)}}})}var Un=class{#e;#t;#n=new AbortController;#r;#o=[];#a=new Map;#i;#l;constructor(e,n,r){this.#e=r;let o=Ue(r.lang);this.#t=me(o);let i=U(r.relays??[]);this.#i=i.length>0?i:J,this.#r=d("button",{type:"button",class:"supporters",hidden:!0,onclick:()=>{this.open("list")}});let s=e.getAttribute("show")==="button",a=d("slot"),c=d("button",{type:"button",class:"zap-button",onclick:()=>{this.open(s?r.view:"send")}},a),l=d("span",{},`\u26A1 ${this.#t.zap}`),h=()=>l.hidden=!!e.textContent?.trim();a.addEventListener("slotchange",h),h(),c.append(l);let u=d("div",{class:"row",lang:o},this.#r,c);if(ut(u,r.color),n.replaceChildren(d("style",{},_t+Oo),u),s)return;let f=new IntersectionObserver(p=>{p.some(g=>g.isIntersecting)&&(f.disconnect(),this.#s())},{rootMargin:"200px"});f.observe(e),this.#n.signal.addEventListener("abort",()=>f.disconnect())}close(){this.#n.abort()}open(e=this.#e.view){return new qe({...this.#e,view:e},n=>this.#c(n))}#s(){let{client:e,profiles:n}=se(),{signal:r}=this.#n,{target:o,to:i}=this.#e,s=i?K(i):void 0,a=$e(o,s);new ge({client:e,profiles:n,target:a,pubkey:s,relays:this.#i,force:!1,signal:r,listener:{onProvider:(l,h)=>{l&&(this.#l={pubkey:h,signer:l.nostrPubkey},this.#d())}}});let c=new Me(e,a,this.#i,l=>this.#c(l));r.addEventListener("abort",()=>c.close()),c.loadMore().catch(()=>{})}#c(e){this.#n.signal.aborted||this.#o.some(({id:n})=>n===e.id)||(this.#o.push(e),this.#o.sort((n,r)=>r.createdAt-n.createdAt),this.#d())}#d(){let e=this.#l,n=e?this.#o.filter(r=>Bt(r,e)):[];this.#r.replaceChildren(...n.slice(0,10).map(r=>this.#h(r)),...n.length>10?[d("span",{class:"more"},"\u2026")]:[],d("span",{class:"hint"},this.#t.openList)),this.#r.hidden=n.length===0}#h(e){let n=this.#a.get(e.id);if(n)return n;let{sender:r,msats:o}=e,i=ye(24),s=this.#e.amountColors===!1?void 0:Xe.find(([l])=>o/1e3>=l)?.[1],a=d("span",{class:`chip ${s??""}`},i,`${lt(o)} sats`),c=l=>{i.alt=l,a.title=l};if(c(this.#t.anonymousSender),r){c(this.#t.nameless);let{profiles:l}=se(),h=l.watch(r,u=>{c(u.name??this.#t.nameless),we(i,u.picture)});this.#n.signal.addEventListener("abort",h),l.load(r,this.#i)}return this.#a.set(e.id,a),a}};var zo=Symbol.for("anyzap");function ma(t){return new qe(t)}function ga(t){let e=t.composedPath().find(n=>n instanceof Element&&Fn(n));if(e)try{ma(ht(e)),t.preventDefault()}catch(n){console.error("[anyzap]",n)}}function ba(){if(typeof document>"u")return;let t=document;t[zo]||(t[zo]=!0,document.addEventListener("click",ga,{capture:!0}),Ho())}ba();var ya=/(?:npub|nprofile|note|nevent|naddr)1[02-9ac-hj-np-z]{20,}/i,Uo=String.raw`(?:[\p{L}\p{N}-]+\.)+[\p{L}\p{N}-]{2,}(?::\d+)?`,wa=new RegExp(`^${Uo}(?:[/?#]\\S*)?$`,"u"),xa=new RegExp(`^([\\w.+-]+)@(${Uo})$`,"u");function Zo(t){let e=t.trim();if(/(?:nsec|ncryptsec)1/i.test(e))return"secret";let n=/^https?:/i.test(e)?e:wa.test(e)?`https://${e}`:void 0;if(n){let i=$t(n);if(!i)return"unknown";let s=e.match(ya)?.[0],a=s&&$t(s);if(a)return{...a,other:i};let c=new URL(n),l=c.pathname==="/"&&!c.search?$t(`wss://${c.host}`):void 0;return{...i,other:l}}let[,r,o]=e.match(xa)??[];return r&&o?{name:r,domain:o}:$t(e)??"unknown"}function $t(t){try{let{type:e}=be(t);return{id:t.replace(/^nostr:/i,""),type:e}}catch{return}}async function $o(t,e,n){let r=new URL(`https://${e}/.well-known/nostr.json`);r.searchParams.set("name",t.toLowerCase());try{let o=await fetch(r,{signal:n,credentials:"omit"}),{names:i}=await o.json(),s=i?.[t.toLowerCase()]??i?.[t];return typeof s=="string"&&/^[0-9a-f]{64}$/i.test(s)?s.toLowerCase():void 0}catch{return}}var va=300,Ea=[0,300,1e3,3e3],it=class{#e;#t;#n;#r=d("span",{class:"need",hidden:!0});#o=d("span");#a=d("button",{type:"button",class:"link-button",hidden:!0});element;#i;#l;constructor(e){this.#e=e;let{text:n,label:r,placeholder:o}=e;this.#t=d("input",{type:"text",placeholder:o,autocomplete:"off",autocapitalize:"off",spellcheck:!1}),this.#n=d("button",{type:"button",hidden:!0,onclick:()=>this.#s()},n.mine),this.element=d("div",{class:"field"},d("label",{},d("span",{class:"field-label"},r,this.#r),this.#t),this.#n,d("p",{class:"status",role:"status"},this.#o," ",this.#a)),this.#t.addEventListener("input",()=>{clearTimeout(this.#i),this.#i=setTimeout(()=>this.#d(),va)});for(let i of Ea)setTimeout(()=>this.#n.hidden=!window.nostr?.getPublicKey,i)}setNeed(e){let{needed:n,optional:r}=this.#e.text;this.#r.hidden=e===void 0,this.#r.textContent=e?n:r,this.#r.classList.toggle("is-needed",e===!0),this.#t.setAttribute("aria-required",String(e===!0))}get value(){return this.#t.value}set(e){this.#t.value=e,this.#d()}async#s(){try{this.set(W(await window.nostr.getPublicKey()))}catch{this.#c(this.#e.text.noKey,"bad")}}#c(e,n=""){this.#o.textContent=e,this.#o.className=n,this.#a.hidden=!0}#d(){clearTimeout(this.#i),this.#l?.abort();let{text:e,accountsOnly:n,onRead:r}=this.#e;if(!this.#t.value.trim()){this.#c(""),r(void 0);return}let o=Zo(this.#t.value);o==="secret"?(this.#t.value="",this.#c(e.secret,"bad"),r(void 0)):o==="unknown"?(this.#c(n?e.notAccount:e.unknown,"bad"),r(void 0)):"name"in o?this.#h(o.name,o.domain):this.#u(o,o.other)}async#h(e,n){let{text:r,onRead:o}=this.#e,{signal:i}=this.#l=new AbortController;this.#c(r.looking),o(void 0);let s=await $o(e,n,i);i.aborted||(s?this.#u({id:W(s),type:"profile"}):this.#c(r.nameNotFound,"bad"))}#u(e,n){let{text:r,accountsOnly:o,onRead:i}=this.#e;if(o){if(e.type!=="profile"){this.#c(r.notAccount,"bad"),i(void 0);return}this.#c(""),i({...e,id:W(K(e.id))});return}this.#c(r.recognized[e.type],"good"),n&&(this.#a.textContent=r.readAs[n.type],this.#a.onclick=()=>this.#u(n,e),this.#a.hidden=!1),i(e)}};var Sa=3,We=class{#e;#t;#n=ye(48);#r=d("a",{class:"person-name",target:"_blank",rel:"noopener noreferrer"});#o=d("div",{class:"person-id"});#a=d("div",{class:"person-id"});#i=d("div",{class:"person",hidden:!0},this.#n,d("div",{},this.#r,this.#a,this.#o));#l=d("p",{class:"status",role:"status"});element=d("div",{},this.#i,this.#l);#s;constructor(e,n){this.#e=e,this.#t=n}say(e){this.#s?.abort(),this.#i.hidden=!0,this.#c("",e)}check(e,n,r,o={}){this.#s?.abort();let i=this.#s=new AbortController,{signal:s}=i,{client:a,profiles:c}=se(),l=n?K(n):void 0,h;this.#i.hidden=!0,this.#a.textContent="",this.#c("",this.#e.checking),new ge({client:a,profiles:c,target:$e(e,l),pubkey:l,relays:r.length>0?r:J,force:!0,signal:s,listener:{onProfile:(u,f)=>{let p=W(f);this.#r.textContent=u.name??this.#t.nameless,this.#r.title=u.name??"",this.#r.href=`https://njump.me/${p}`,this.#o.textContent=nt(p),we(this.#n,u.picture),this.#i.hidden=!1,h!==f&&(h=f,o.onFound?.(f))},onProvider:u=>{this.#a.textContent=u?.label??"",u?this.#c("good",this.#e.ready):this.#c("",this.#e.checking)},onContact:()=>o.onContact?.(),onError:u=>{let{notReady:f,fixAddress:p}=this.#e,g=u instanceof B&&["noAddress","zapsUnsupported"].includes(u.code);this.#c("bad",[f,Te(u,this.#t),g?p:""].join(" ")),u instanceof B&&["noRelayContact","relayUnreachable"].includes(u.code)&&o.onNobody?.()}}})}#c(e,n){this.#l.className=`status ${e}`,this.#l.textContent=n}};async function Do(t,e){let n=await It(se().client,t,[...Be,...J],{timeoutMs:8e3,signal:e}),r=(n?lo(n):[]).filter(o=>!J.includes(o));return r.length>0?[...J,...r.slice(0,Sa)]:[]}var Ta=8,ka="https://cdn.jsdelivr.net/npm/anyzap@1";function st(t){let{id:e,npub:n,relays:r,color:o,perPage:i,supporters:s}=t;return{target:i?"page":e,...n&&{to:n},...r.length>0&&{relays:r.join(",")},...!s&&{show:"button"},...o&&{color:o}}}function Wo(t){return[`<any-zap
${Object.entries(st(t)).map(([n,r])=>`  ${n}="${qo(r)}"`).join(`
`)}>${qo(t.label)}</any-zap>`,`<script src="${ka}" async><\/script>`].join(`
`)}var qo=t=>t.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function Vo(t,{id:e,npub:n,relays:r,color:o}){let i=new URLSearchParams({target:e});n&&i.set("to",n),r.length>0&&i.set("relays",r.join(",")),o&&i.set("color",o.slice(1));let s=new URL(t);return s.hash=i.toString().replaceAll("%3A",":").replaceAll("%2F","/").replaceAll("%2C",","),s.href}function jo(t){let e=new URLSearchParams(t.replace(/^#/,"")),n=e.get("target")??"",r=e.get("to")??void 0;try{let{type:i}=be(n);if(r===void 0&&i==="page")return;r!==void 0&&K(r)}catch{return}let o=e.get("color")??"";return{id:n,npub:r,relays:U((e.get("relays")??"").split(","),{publicOnly:!0}).slice(0,Ta),color:/^[0-9a-f]{6}$/i.test(o)?`#${o}`:void 0}}var Ra={otherLanguage:"English",tagline:"Zap\u3092\u53D7\u3051\u53D6\u3063\u3066\u3001\u5FDC\u63F4\u3057\u3066\u304F\u308C\u305F\u4EBA\u3082\u898B\u305B\u3089\u308C\u308B\u30A6\u30A3\u30B8\u30A7\u30C3\u30C8\u3002\u753B\u9762\u3067\u9078\u3076\u3060\u3051\u3067\u3001\u30B5\u30A4\u30C8\u306B\u8CBC\u308B\u30B3\u30FC\u30C9\u304B\u30EA\u30F3\u30AF\u304C\u3067\u304D\u307E\u3059\u3002\u30ED\u30B0\u30A4\u30F3\u3082\u3001Nostr\u3078\u306E\u6295\u7A3F\u3082\u8981\u308A\u307E\u305B\u3093\u3002",source:"GitHub\u3067\u898B\u308B",readme:"\u8A73\u3057\u3044\u4F7F\u3044\u65B9",what:"1. \u4F55\u3078\u306EZap\u3092\u53D7\u3051\u53D6\u308A\u307E\u3059\u304B\uFF1F",whatHint:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3001\u6295\u7A3F\u3001\u8A18\u4E8B\u3001Web\u30DA\u30FC\u30B8\u3001\u30EA\u30EC\u30FC\u306E\u3069\u308C\u3067\u3082\u3001ID\u304BURL\u3092\u305D\u306E\u307E\u307E\u8CBC\u3063\u3066\u304F\u3060\u3055\u3044\u3002",whatLabel:"\u5BFE\u8C61\u306EID\u304BURL",mine:"\u62E1\u5F35\u6A5F\u80FD\u304B\u3089\u81EA\u5206\u306E\u516C\u958B\u9375\u3092\u5165\u308C\u308B",noKey:"\u62E1\u5F35\u6A5F\u80FD\u304B\u3089\u516C\u958B\u9375\u3092\u8AAD\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002",recognized:{profile:"Nostr\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002",event:"Nostr\u306E\u6295\u7A3F\u3067\u3059\u3002",address:"Nostr\u306E\u8A18\u4E8B\u306A\u3069\u3067\u3059\u3002",page:"Web\u30DA\u30FC\u30B8\u3067\u3059\u3002",relay:"Nostr\u306E\u30EA\u30EC\u30FC\u3067\u3059\u3002"},readAs:{profile:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3068\u3057\u3066\u6271\u3046",event:"\u6295\u7A3F\u3068\u3057\u3066\u6271\u3046",address:"\u8A18\u4E8B\u3068\u3057\u3066\u6271\u3046",page:"Web\u30DA\u30FC\u30B8\u3068\u3057\u3066\u6271\u3046",relay:"\u30EA\u30EC\u30FC\u3068\u3057\u3066\u6271\u3046"},looking:"\u540D\u524D\u3092\u8ABF\u3079\u3066\u3044\u307E\u3059...",nameNotFound:"\u3053\u306E\u540D\u524D\u306ENostr\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002npub\u3092\u8CBC\u3063\u3066\u307F\u3066\u304F\u3060\u3055\u3044\u3002",unknown:"\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002npub\u3001note\u3001nevent\u3001naddr\u3001Web\u30DA\u30FC\u30B8\u3084\u30EA\u30EC\u30FC\u306E\u30A2\u30C9\u30EC\u30B9\u3092\u8CBC\u308C\u307E\u3059\u3002",secret:"\u305D\u308C\u306F\u79D8\u5BC6\u9375\u3067\u3059\u3002\u5165\u529B\u6B04\u304B\u3089\u6D88\u3057\u307E\u3057\u305F\u3002\u3069\u3053\u306B\u3082\u9001\u3063\u3066\u3044\u307E\u305B\u3093\u304C\u3001\u79D8\u5BC6\u9375\u306F\u3069\u306E\u30B5\u30A4\u30C8\u306B\u3082\u8CBC\u3089\u306A\u3044\u3067\u304F\u3060\u3055\u3044\u3002\u4F7F\u3046\u306E\u306Fnpub\u3067\u59CB\u307E\u308B\u516C\u958B\u9375\u3067\u3059\u3002",pageScope:"\u3069\u306E\u30DA\u30FC\u30B8\u3078\u306EZap\u306B\u3057\u307E\u3059\u304B\uFF1F",accountScope:"\u4F55\u3078\u306EZap\u306B\u3057\u307E\u3059\u304B\uFF1F",thisPage:"\u4E0A\u306B\u5165\u308C\u305FURL",thisAccount:"\u4E0A\u306B\u5165\u308C\u305F\u30A2\u30AB\u30A6\u30F3\u30C8",eachPage:"\u30B3\u30FC\u30C9\u3092\u8CBC\u3063\u305F\u305D\u308C\u305E\u308C\u306E\u30DA\u30FC\u30B8\uFF08\u30D6\u30ED\u30B0\u5411\u3051\uFF09",eachPageHint:"\u30D6\u30ED\u30B0\u306E\u30C6\u30F3\u30D7\u30EC\u30FC\u30C8\u306B1\u56DE\u8CBC\u308C\u3070\u3001\u8A18\u4E8B\u3054\u3068\u306B\u96C6\u307E\u308A\u307E\u3059\u3002",who:"2. \u3060\u308C\u304C\u53D7\u3051\u53D6\u308A\u307E\u3059\u304B\uFF1F",whoStart:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3084\u6295\u7A3F\u3078\u306EZap\u306A\u3089\u3001\u7A7A\u306E\u307E\u307E\u3067\u6301\u3061\u4E3B\u306B\u5C4A\u304D\u307E\u3059\u3002Web\u30DA\u30FC\u30B8\u306E\u5834\u5408\u306F\u5FC5\u305A\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoOwner:"\u7A7A\u306E\u307E\u307E\u306A\u3089\u3001\u5BFE\u8C61\u306E\u6301\u3061\u4E3B\u306B\u5C4A\u304D\u307E\u3059\u3002\u5225\u306E\u4EBA\u304C\u53D7\u3051\u53D6\u308B\u3068\u304D\u3060\u3051\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoNeeded:"\u3053\u306E\u30DA\u30FC\u30B8\u3078\u306EZap\u3092\u53D7\u3051\u53D6\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoRelay:"\u7A7A\u306E\u307E\u307E\u306A\u3089\u3001\u30EA\u30EC\u30FC\u304C\u516C\u958B\u3057\u3066\u3044\u308B\u9023\u7D61\u5148\u304C\u5019\u88DC\u306B\u306A\u308A\u307E\u3059\u3002",relayNobody:"\u30EA\u30EC\u30FC\u304B\u3089\u306F\u7BA1\u7406\u8005\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u5206\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002Zap\u3092\u53D7\u3051\u53D6\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoLabel:"\u53D7\u3051\u53D6\u308B\u4EBA\u306E\u516C\u958B\u9375\uFF08npub\uFF09",needed:"\u5FC5\u9808",optional:"\u4EFB\u610F",notAccount:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002npub\u304B\u3001\u540D\u524D@\u30C9\u30E1\u30A4\u30F3\u306E\u5F62\u3067\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",checking:"Zap\u3092\u53D7\u3051\u53D6\u308C\u308B\u304B\u78BA\u8A8D\u3057\u3066\u3044\u307E\u3059...",ready:"Zap\u3092\u53D7\u3051\u53D6\u308C\u307E\u3059\u3002",notReady:"\u3053\u306E\u307E\u307E\u3067\u306FZap\u3092\u53D7\u3051\u53D6\u308C\u307E\u305B\u3093\u3002",fixAddress:"Nostr\u306E\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u306B\u3001Zap\u306B\u5BFE\u5FDC\u3057\u305FLightning\u30A2\u30C9\u30EC\u30B9\u3092\u8A2D\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002",contact:"\u30EA\u30EC\u30FC\u304C\u9023\u7D61\u5148\u3068\u3057\u3066\u516C\u958B\u3057\u3066\u3044\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002\u53D7\u53D6\u4EBA\u306B\u3057\u306A\u3044\u5834\u5408\u3001\u9001\u308B\u4EBA\u306B\u6BCE\u56DE\u78BA\u8A8D\u3057\u3066\u3082\u3089\u3044\u307E\u3059\u3002",adopt:"\u3053\u306E\u4EBA\u3092\u53D7\u53D6\u4EBA\u306B\u3059\u308B",look:"3. \u898B\u305F\u76EE",withSupporters:"\u5FDC\u63F4\u3057\u305F\u4EBA\u3068\u30DC\u30BF\u30F3",buttonOnly:"\u30DC\u30BF\u30F3\u3060\u3051",label:"\u30DC\u30BF\u30F3\u306E\u6587\u5B57",color:"\u8272",standard:"\u5143\u306B\u623B\u3059",preview:"\u30D7\u30EC\u30D3\u30E5\u30FC",previewWaiting:"\u4E0A\u306E2\u3064\u304C\u6C7A\u307E\u308B\u3068\u3001\u3053\u3053\u3067\u52D5\u304D\u3092\u8A66\u305B\u307E\u3059\u3002",resultWaiting:"\u5BFE\u8C61\u3068\u53D7\u3051\u53D6\u308B\u4EBA\u304C\u6C7A\u307E\u308B\u3068\u3001\u3053\u3053\u306B\u30B3\u30FC\u30C9\u3068\u30EA\u30F3\u30AF\u304C\u51FA\u307E\u3059\u3002",previewHint:"\u672C\u7269\u306E\u30A6\u30A3\u30B8\u30A7\u30C3\u30C8\u3067\u3059\u3002\u652F\u6255\u3046\u3068\u5B9F\u969B\u306B\u5C4A\u304D\u307E\u3059\u3002",previewScope:"\u30D7\u30EC\u30D3\u30E5\u30FC\u3068\u30EA\u30F3\u30AF\u306F\u3001\u4E0A\u3067\u5165\u308C\u305F\u3082\u306E\u5B9B\u3066\u306EZap\u3092\u8868\u793A\u3057\u307E\u3059\u3002",code:"\u30B5\u30A4\u30C8\u306B\u8CBC\u308B",codeHint:"HTML\u3092\u8CBC\u308C\u308B\u5834\u6240\u306B\u3001\u3053\u306E\u307E\u307E1\u56DE\u8CBC\u3063\u3066\u304F\u3060\u3055\u3044\u3002",copy:"\u30B3\u30D4\u30FC",copied:"\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F",copyFailed:"\u30B3\u30D4\u30FC\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F",link:"\u30EA\u30F3\u30AF\u304BQR\u3067\u914D\u308B",linkHint:"\u30B5\u30A4\u30C8\u304C\u306A\u304F\u3066\u3082\u4F7F\u3048\u307E\u3059\u3002\u958B\u304F\u3068Zap\u3092\u9001\u308C\u307E\u3059\u3002\u30EA\u30F3\u30AF\u3067\u958B\u304F\u753B\u9762\u306B\u30DC\u30BF\u30F3\u306E\u6587\u5B57\u306F\u5165\u308A\u307E\u305B\u3093\u3002",openLink:"\u958B\u304F",saveQr:"QR\u3092\u753B\u50CF\u3067\u4FDD\u5B58",linkLabel:"\u30EA\u30F3\u30AF",based:"\u9001\u308B\u90E8\u5206\u306FSamSamskies\u3055\u3093\u306Enostr-zap\u3092\u3082\u3068\u306B\u3057\u3066\u3044\u307E\u3059\u3002",by:"\u4F5C\u3063\u305F\u4EBA:",sponsor:"\u26A1 \u4F5C\u8005\u3092\u5FDC\u63F4\u3059\u308B",zapFor:"Zap\u306E\u5B9B\u5148",recipient:"\u53D7\u3051\u53D6\u308B\u4EBA",chosen:"\u53D7\u3051\u53D6\u308B\u4EBA\u306F\u3001\u3053\u306E\u30EA\u30F3\u30AF\u3092\u4F5C\u3063\u305F\u4EBA\u304C\u6C7A\u3081\u3066\u3044\u307E\u3059\u3002\u5B9B\u5148\u306E\u6301\u3061\u4E3B\u3068\u306F\u9650\u3089\u306A\u3044\u306E\u3067\u3001\u9001\u308B\u524D\u306B\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",badLink:"\u3053\u306E\u30EA\u30F3\u30AF\u306F\u6B63\u3057\u304F\u306A\u3044\u304B\u3001\u9014\u4E2D\u3067\u5207\u308C\u3066\u3044\u307E\u3059\u3002\u9001\u3063\u3066\u304F\u308C\u305F\u4EBA\u306B\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",makeYours:"\u81EA\u5206\u306E\u30EA\u30F3\u30AF\u3092\u4F5C\u308B"},Aa={otherLanguage:"\u65E5\u672C\u8A9E",tagline:"Receive Zaps, and show who supported you. Choose on this page, and get code for your site or a link to share. There is nothing to sign in to, and nothing to publish on Nostr.",source:"View on GitHub",readme:"Documentation",what:"1. What should people zap?",whatHint:"An account, a post, an article, a web page or a relay. Paste its ID or address as it is.",whatLabel:"ID or address of the target",mine:"Fill in my npub from the extension",noKey:"Couldn't read your public key from the extension.",recognized:{profile:"This is a Nostr account.",event:"This is a Nostr post.",address:"This is an article or the like on Nostr.",page:"This is a web page.",relay:"This is a Nostr relay."},readAs:{profile:"Use the account instead",event:"Use the post instead",address:"Use the article instead",page:"Use the web page instead",relay:"Use it as a relay instead"},looking:"Looking up the name...",nameNotFound:"Couldn't find a Nostr account with this name. Try pasting the npub.",unknown:"Couldn't read this. You can paste an npub, note, nevent or naddr, or the address of a web page or relay.",secret:"That is a secret key. It was removed from the field and sent nowhere, but never paste it into any site. What you need is the public key, which starts with npub.",pageScope:"Which page are the Zaps for?",accountScope:"What are the Zaps for?",thisPage:"The address entered above",thisAccount:"The account entered above",eachPage:"Each page that has the code (for blogs)",eachPageHint:"Paste it once into your blog's template, and every article collects its own Zaps.",who:"2. Who receives the Zaps?",whoStart:"Leave this empty for an account or a post, and its owner receives the Zaps. A web page always needs it.",whoOwner:"Leave this empty, and the owner receives the Zaps. Fill it in only if somebody else should.",whoNeeded:"Enter the account that receives the Zaps for this page.",whoRelay:"If this stays empty, the contact that the relay names is suggested.",relayNobody:"The relay doesn't say who runs it. Enter the account that receives the Zaps.",whoLabel:"Public key of the recipient (npub)",needed:"Required",optional:"Optional",notAccount:"This isn't an account. Enter an npub, or a name like name@domain.",checking:"Checking whether Zaps can be received...",ready:"Ready to receive Zaps.",notReady:"Zaps can't be received yet.",fixAddress:"Add a Lightning address that supports Zaps to the Nostr profile.",contact:"The relay names this account as its contact. Unless you make it the recipient, everyone who sends a Zap has to confirm it.",adopt:"Make this the recipient",look:"3. Appearance",withSupporters:"Supporters and button",buttonOnly:"Button only",label:"Text of the button",color:"Color",standard:"Reset",preview:"Preview",previewWaiting:"You can try it here once the two steps above are done.",resultWaiting:"The code and the link appear here once the target and the recipient are set.",previewHint:"This is the real widget. A payment really arrives.",previewScope:"The preview and the link show Zaps for what you entered above.",code:"Put it on a site",codeHint:"Paste this once, anywhere that takes HTML.",copy:"Copy",copied:"Copied!",copyFailed:"Couldn't copy",link:"Share a link or QR code",linkHint:"Works without a site. It opens a page to send a Zap, without the text of the button.",openLink:"Open",saveQr:"Save the QR code",linkLabel:"Link",based:"The sending part is based on nostr-zap by SamSamskies.",by:"Created by",sponsor:"\u26A1 Support the author",zapFor:"Zap for",recipient:"Who receives it",chosen:"Whoever made this link chose the recipient. That may not be the owner of what you are zapping, so check before you send.",badLink:"This link isn't valid, or a part of it is missing. Ask whoever sent it to you.",makeYours:"Make your own link"},Ve=t=>({en:Aa,ja:Ra})[t];var Fo="#7f00ff",La=300,Ca=2e3,xe=1024,Dt=class{#e;#t;#n;#r;#o;#a=d("fieldset",{hidden:!0});#i=d("div",{class:"note",hidden:!0});#l=d("p",{class:"hint"});#s=d("input",{type:"color",value:Fo});#c=d("input",{type:"text",placeholder:"\u26A1 Zap",maxLength:60});#d;#h;#u;#f=d("div",{class:"stage"});#m;#y;#p=d("code");#g;#S=d("a",{class:"button",target:"_blank",rel:"noopener"});#v=d("div",{class:"qr"});element;#w;#x;#b=!1;#k=!1;#E=!1;#A=!0;#R;#L=[];#B="";#C;#P;constructor(e,n){let r=this.#e=Ve(e);this.#t=n,this.#u=e,this.#n=new We(r,me(e)),this.#g=d("input",{type:"text",readOnly:!0,label:r.linkLabel}),this.#r=new it({text:r,label:r.whatLabel,placeholder:"npub1... / https://... / wss://...",onRead:o=>{this.#w=o,this.#E=!1,this.#k=!1,this.#z(),this.#T()}}),this.#o=new it({text:r,label:r.whoLabel,placeholder:"npub1...",accountsOnly:!0,onRead:o=>{this.#x=o?.id,this.#b=!o&&this.#o.value.trim()!=="",this.#T()}}),this.#y=d("p",{class:"hint",hidden:!0},r.previewScope),this.#m=d("p",{class:"hint"}),this.#d=d("p",{class:"hint"},r.resultWaiting),this.#h=this.#H(),this.element=d("div",{class:"setup"},d("div",{class:"steps"},d("section",{},d("h2",{},r.what),d("p",{class:"hint"},r.whatHint),this.#r.element,this.#a),d("section",{},d("h2",{},r.who),this.#l,this.#o.element,this.#n.element,this.#i),this.#M()),d("div",{class:"results"},this.#d,this.#h)),this.#T()}restore(e){this.#c.value=e.#c.value,this.#s.value=e.#s.value,this.#R=e.#R,this.#r.set(e.#r.value),this.#o.set(e.#o.value);for(let n of["kind","scope"]){let r=i=>[...i.element.querySelectorAll(`input[name="${n}"]`)],o=r(this)[r(e).findIndex(({checked:i})=>i)];o&&(o.checked=!0,o.dispatchEvent(new Event("change")))}e.#C?.abort(),e.#n.say("")}#M(){let{look:e,withSupporters:n,buttonOnly:r,label:o,color:i,standard:s,preview:a}=this.#e,c=Ko("kind",[[n,!0],[r,!1]],!0,h=>{this.#A=h,this.#T()});this.#c.addEventListener("input",()=>this.#T()),this.#s.addEventListener("input",()=>{this.#R=this.#s.value,this.#T()});let l=()=>{this.#s.value=Fo,this.#R=void 0,this.#T()};return d("section",{},d("h2",{},e),...c,d("label",{class:"row"},d("span",{},o),this.#c),d("div",{class:"row"},d("label",{},d("span",{},i),this.#s),d("button",{type:"button",class:"link-button",onclick:l},s)),d("h3",{},a),this.#f,this.#m,this.#y)}#H(){let e=this.#e;return this.#g.addEventListener("focus",()=>this.#g.select()),this.#S.textContent=e.openLink,d("div",{hidden:!0},d("section",{},d("h2",{},e.code),d("p",{class:"hint"},e.codeHint),d("pre",{tabIndex:0},this.#p),this.#N("main-button",()=>this.#p.textContent??"")),d("section",{},d("h2",{},e.link),d("p",{class:"hint"},e.linkHint),d("div",{class:"field-row"},this.#g,this.#S),this.#N("main-button",()=>this.#g.value),this.#v,d("button",{type:"button",onclick:()=>this.#W()},e.saveQr)))}#N(e,n){let{copy:r,copied:o,copyFailed:i}=this.#e,s=d("button",{type:"button",class:e},r);return s.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(n()),s.textContent=o}catch{s.textContent=i}setTimeout(()=>s.textContent=r,Ca)}),s}#z(){let{pageScope:e,accountScope:n,thisPage:r,thisAccount:o,eachPage:i,eachPageHint:s}=this.#e,a=this.#w?.type;if(this.#a.hidden=a!=="profile"&&a!=="page",this.#a.hidden)return;let c=a==="page",l=[[c?r:o,!1],[i,!0]];this.#a.replaceChildren(d("legend",{},c?e:n),...Ko("scope",l,this.#E,h=>{this.#E=h,this.#T()}),d("p",{class:"hint"},s))}get#I(){return!this.#b&&(this.#x!==void 0||!this.#_)}get#_(){return this.#k||this.#w?.type==="page"}get#U(){let e=this.#w;if(!e||!this.#I)return;let n=this.#E&&e.type==="profile"?W(K(e.id)):void 0;return{id:e.id,npub:this.#x??n,relays:this.#L,color:this.#R,perPage:this.#E,supporters:this.#A,label:this.#c.value.trim()}}#T(){this.#o.setNeed(this.#w&&this.#_),this.#l.textContent=this.#Z(),this.#D();let e=this.#U;if(this.#d.hidden=e!==void 0,this.#h.hidden=e===void 0,clearTimeout(this.#P),this.#f.hidden=e===void 0,this.#m.textContent=e?this.#e.previewHint:this.#e.previewWaiting,!e){this.#y.hidden=!0,this.#f.replaceChildren();return}this.#y.hidden=!e.perPage,this.#p.textContent=Wo(e);let n=Vo(this.#t,this.#O(e));n!==this.#g.value&&(this.#g.value=n,this.#S.href=n,this.#v.replaceChildren(Ht(n))),this.#P=setTimeout(()=>this.#$(e),La)}#Z(){let{whoStart:e,whoNeeded:n,whoRelay:r,whoOwner:o,relayNobody:i}=this.#e;if(this.#k)return i;switch(this.#w?.type){case void 0:return e;case"page":return n;case"relay":return r;default:return o}}#O(e){return{...e,npub:this.#x}}#$(e){let n=this.#f.querySelector(ne)??document.createElement(ne),r={...st({...this.#O(e),perPage:!1}),lang:this.#u};for(let o of n.getAttributeNames())o in r||n.removeAttribute(o);for(let[o,i]of Object.entries(r))n.getAttribute(o)!==i&&n.setAttribute(o,i);n.textContent!==e.label&&(n.textContent=e.label),n.isConnected||this.#f.append(n)}#D(){let e=this.#w,n=this.#I?e?.id??this.#x:void 0,r=n?`${n} ${this.#x??""}`:"";if(n||this.#n.say(""),r===this.#B||(this.#B=r,this.#C?.abort(),this.#L=[],this.#i.hidden=!0,!n))return;let o=this.#C=new AbortController,i=!1;this.#n.check(n,this.#x,[],{onContact:()=>i=!0,onNobody:()=>{this.#k=!0,this.#T()},onFound:s=>{i&&this.#q(W(s)),Do(s,o.signal).then(a=>{o.signal.aborted||a.length===0||(this.#L=a,this.#T())})}})}#q(e){let{contact:n,adopt:r}=this.#e,o=()=>this.#o.set(e);this.#i.replaceChildren(d("p",{},n),d("button",{type:"button",onclick:o},r)),this.#i.hidden=!1}#W(){let e=this.#v.querySelector("svg");if(!e)return;let n=new Image;n.onload=()=>{let o=d("canvas",{width:xe,height:xe}),i=o.getContext("2d");i.fillStyle="#fff",i.fillRect(0,0,xe,xe),i.imageSmoothingEnabled=!1,i.drawImage(n,0,0,xe,xe),d("a",{href:o.toDataURL("image/png"),download:"zap-qr.png"}).click()};let r=e.cloneNode(!0);r.setAttribute("width",String(xe)),r.setAttribute("height",String(xe)),n.src=`data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(r))}`}};function Ko(t,e,n,r){return e.map(([o,i])=>{let s=d("input",{type:"radio",name:t,checked:i===n});return s.addEventListener("change",()=>r(i)),d("label",{class:"choice"},s,o)})}function Yo(t,e,n){let r=Ve(t),o=jo(e),i=d("p",{},d("a",{href:n.href},r.makeYours));if(!o)return{element:d("section",{class:"share"},d("p",{role:"alert"},r.badLink),i),start(){},close(){}};let{id:s,npub:a,relays:c}=o,l=new AbortController,{type:h,label:u,link:f}=be(s),p=d("a",{class:"share-target",href:f,target:"_blank",rel:"noopener noreferrer"},u);(h==="event"||h==="address")&&Ba(o,p,l.signal);let g=new We(r,me(t));g.check(s,a,c);let b=document.createElement(ne),v=st({...o,perPage:!1,supporters:!0,label:""});for(let[I,O]of Object.entries(v))b.setAttribute(I,O);b.setAttribute("lang",t);let _;return{element:d("section",{class:"share"},d("h2",{},r.zapFor),p,d("h2",{},r.recipient),g.element,a?d("p",{class:"note"},r.chosen):void 0,b,i),start(){a||(_=b.open("send"))},close(){l.abort(),_?.close()}}}function Ba({id:t,relays:e},n,r){let{eventId:o,address:i,relayHints:s}=Ze(t),a=U(s,{publicOnly:!0}).slice(0,3),c=U([...e.length>0?e:J,...a]);new De(se().client,c,r).watch(o??i,h=>n.textContent=h.text)}var $n=document.querySelector("main"),ct=$n.dataset.page==="share",Zn=new URL(ct?"../":"./",document.location.href.replace(/[?#].*/,"")),Go="https://github.com/Lokuyow/anyzap",at,qt;function Dn(t){let e=Ve(t);document.documentElement.lang=t;let n=t==="ja"?"en":"ja",r={target:"_blank",rel:"noopener"};at?.close(),at=void 0;let o;if(ct)at=Yo(t,document.location.hash,Zn),o=at.element;else{let s=qt;qt=new Dt(t,new URL("zap/",Zn)),s&&qt.restore(s),o=qt.element}if($n.replaceChildren(d("header",{},d("h1",{},d("a",{href:Zn.href},"anyzap")),d("button",{type:"button",class:"link-button",lang:n,onclick:()=>Dn(n)},e.otherLanguage)),...ct?[]:[d("p",{class:"tagline"},e.tagline)],o),at?.start(),ct)return;let i=document.createElement("any-zap");for(let[s,a]of Object.entries(Pa))i.setAttribute(s,a);i.setAttribute("lang",t),i.textContent=e.sponsor,$n.append(d("footer",{},d("p",{},d("a",{href:Go,...r},e.source)," \u30FB ",d("a",{href:`${Go}#readme`,...r},e.readme)),d("p",{},`${e.by} `,d("a",{href:"https://lokuyow.github.io/",...r},"Lokuyow")),d("p",{},d("a",{href:"https://github.com/SamSamskies/nostr-zap",...r},e.based)),i))}var Pa={target:"nevent1qqs87qxnhzxnyh2mhaw5wq3h5dr79xhfnd2xnhataxvjc20rcrjq8cck4glgv",to:"npub1a3pvwe2p3v7mnjz6hle63r628wl9w567aw7u23fzqs062v5vqcqqu3sgh3",heading:"Thanks for the Zaps!",relays:"wss://relay.damus.io,wss://nos.lol,wss://nostr.bitcoiner.social,wss://relay.nostr.wirednet.jp,wss://yabu.me"},Na=Ue(void 0);Dn(Na);ct&&window.addEventListener("hashchange",()=>Dn(document.documentElement.lang));})();
