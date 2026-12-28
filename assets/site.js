/*! anyzap | MIT License | (c) 2024 Lokuyow | https://github.com/Lokuyow/anyzap
Includes parts of nostr-components (MIT, (c) 2025 saiy2k), and the libraries named in THIRD_PARTY_LICENSES.txt */
"use strict";(()=>{function d(t,e={},...n){let i=document.createElement(t),{class:o,label:r,...s}=e;return o&&(i.className=o),r&&i.setAttribute("aria-label",r),Object.assign(i,s),i.append(...n.filter(a=>a!==void 0)),i}var Ai=new Intl.NumberFormat(void 0,{numberingSystem:"latn"}),qr=Ai.formatToParts(1e6).find(({type:t})=>t==="group")?.value??",",V=t=>Ai.format(t);function Ti(t){let e=t.normalize("NFKC").replaceAll(qr,"").replace(/\s/g,"");return/^\d+$/.test(e)?Number(e):NaN}var Ri=t=>V(Math.floor(t/1e3)),Vr=[["year",365*24*3600],["month",720*3600],["day",24*3600],["hour",3600],["minute",60]];function Li(t,e){let n=Math.max(0,Date.now()/1e3-t),[i,o]=Vr.find(([,s])=>n>=s)??["second",1];return new Intl.RelativeTimeFormat(e,{style:"short",numeric:"auto"}).format(i==="second"?0:-Math.floor(n/o),i)}function Me(t){if(t)try{let e=new URL(t);return e.protocol==="https:"||e.protocol==="http:"?e.href:void 0}catch{return}}function gn(t){let[e=0,n=0,i=0]=t.map(o=>o<=.04045?o/12.92:((o+.055)/1.055)**2.4);return .2126*e+.7152*n+.0722*i}var Wr=.179;function Ie(t,e){let n=e?.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i)?.[1];if(!n)return;let i=n.length===3?[...n].map(r=>r+r).join(""):n,o=gn([0,2,4].map(r=>parseInt(i.slice(r,r+2),16)/255));t.style.setProperty("--button",`#${i}`),t.style.setProperty("--on-button",o>Wr?"#000":"#fff"),t.style.setProperty("--bolt","currentColor")}var ce="any-zap",Ci=["target","to","relays","show","view","heading","color","theme","amount-colors","anonymous","lang"];function Pi(t){return t.localName===ce?!1:t.hasAttribute("data-anyzap-target")?!0:t.hasAttribute("data-nzv-id")?!t.hasAttribute("data-zap-view-id"):t.hasAttribute("data-npub")&&!window.nostrZap}function Et(t){let e=t.localName===ce;if(!e&&!t.hasAttribute("data-anyzap-target"))return jr(t);let n=a=>Ni(t,e?a:`data-anyzap-${a}`),i=n("target");if(!i)throw new Error("The element names nothing to zap");let o=n("view"),r=n("theme"),s=t.getAttribute(e?"anonymous":"data-anyzap-anonymous");return{target:i==="page"?Kr():i,to:n("to"),relays:n("relays")?.split(","),heading:n("heading"),view:Fr(o)?o:"list",amountColors:n("amount-colors")!=="false",anonymous:s!==null&&s!=="false",lang:n("lang"),color:n("color"),theme:r==="light"||r==="dark"?r:void 0}}function jr(t){let e=o=>Ni(t,`data-${o}`),n=e("nzv-id"),i=n??e("naddr")??e("note-id")??e("npub");if(!i)throw new Error("The element names nothing to zap");return{target:i,to:e("npub"),relays:(e("relay-urls")??e("relays"))?.split(","),heading:e("title"),view:n?"list":"send",amountColors:e("zap-color-mode")?.toLowerCase()!=="false",anonymous:e("anon")==="true",color:e("button-color")}}var Ni=(t,e)=>t.getAttribute(e)?.trim()||void 0,Fr=t=>t==="list"||t==="send";function Kr(){return[document.querySelector('link[rel="canonical"][href]')?.href,document.querySelector('meta[property="og:url"]')?.content].map(Me).find(e=>e!==void 0)??document.location.href}function bn(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"}function _e(t,e=""){if(!Number.isSafeInteger(t)||t<0){let n=e&&`"${e}" `;throw new Error(`${n}expected integer >= 0, got ${t}`)}}function O(t,e,n=""){let i=bn(t),o=t?.length,r=e!==void 0;if(!i||r&&o!==e){let s=n&&`"${n}" `,a=r?` of length ${e}`:"",c=i?`length=${o}`:`type=${typeof t}`;throw new Error(s+"expected Uint8Array"+a+", got "+c)}return t}function yn(t,e=!0){if(t.destroyed)throw new Error("Hash instance has been destroyed");if(e&&t.finished)throw new Error("Hash#digest() has already been called")}function Mi(t,e){O(t,void 0,"digestInto() output");let n=e.outputLen;if(t.length<n)throw new Error('"digestInto() output" expected to be of length >='+n)}function ot(...t){for(let e=0;e<t.length;e++)t[e].fill(0)}function kt(t){return new DataView(t.buffer,t.byteOffset,t.byteLength)}function re(t,e){return t<<32-e|t>>>e}var Ii=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",Gr=Array.from({length:256},(t,e)=>e.toString(16).padStart(2,"0"));function M(t){if(O(t),Ii)return t.toHex();let e="";for(let n=0;n<t.length;n++)e+=Gr[t[n]];return e}var ue={_0:48,_9:57,A:65,F:70,a:97,f:102};function Bi(t){if(t>=ue._0&&t<=ue._9)return t-ue._0;if(t>=ue.A&&t<=ue.F)return t-(ue.A-10);if(t>=ue.a&&t<=ue.f)return t-(ue.a-10)}function _(t){if(typeof t!="string")throw new Error("hex string expected, got "+typeof t);if(Ii)return Uint8Array.fromHex(t);let e=t.length,n=e/2;if(e%2)throw new Error("hex string expected, got unpadded hex of length "+e);let i=new Uint8Array(n);for(let o=0,r=0;o<n;o++,r+=2){let s=Bi(t.charCodeAt(r)),a=Bi(t.charCodeAt(r+1));if(s===void 0||a===void 0){let c=t[r]+t[r+1];throw new Error('hex string expected, got non-hex character "'+c+'" at index '+r)}i[o]=s*16+a}return i}function le(...t){let e=0;for(let i=0;i<t.length;i++){let o=t[i];O(o),e+=o.length}let n=new Uint8Array(e);for(let i=0,o=0;i<t.length;i++){let r=t[i];n.set(r,o),o+=r.length}return n}function _i(t,e={}){let n=(o,r)=>t(r).update(o).digest(),i=t(void 0);return n.outputLen=i.outputLen,n.blockLen=i.blockLen,n.create=o=>t(o),Object.assign(n,e),Object.freeze(n)}function rt(t=32){let e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");return e.getRandomValues(new Uint8Array(t))}var Oi=t=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,t])});function Zi(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"}function $i(t,e){return Array.isArray(e)?e.length===0?!0:t?e.every(n=>typeof n=="string"):e.every(n=>Number.isSafeInteger(n)):!1}function Yr(t){if(typeof t!="function")throw new Error("function expected");return!0}function at(t,e){if(typeof e!="string")throw new Error(`${t}: string expected`);return!0}function Di(t){if(!Number.isSafeInteger(t))throw new Error(`invalid integer: ${t}`)}function wn(t){if(!Array.isArray(t))throw new Error("array expected")}function qi(t,e){if(!$i(!0,e))throw new Error(`${t}: array of strings expected`)}function Vi(t,e){if(!$i(!1,e))throw new Error(`${t}: array of numbers expected`)}function Xr(...t){let e=r=>r,n=(r,s)=>a=>r(s(a)),i=t.map(r=>r.encode).reduceRight(n,e),o=t.map(r=>r.decode).reduce(n,e);return{encode:i,decode:o}}function Jr(t){let e=typeof t=="string"?t.split(""):t,n=e.length;qi("alphabet",e);let i=new Map(e.map((o,r)=>[o,r]));return{encode:o=>(wn(o),o.map(r=>{if(!Number.isSafeInteger(r)||r<0||r>=n)throw new Error(`alphabet.encode: digit index outside alphabet "${r}". Allowed: ${t}`);return e[r]})),decode:o=>(wn(o),o.map(r=>{at("alphabet.decode",r);let s=i.get(r);if(s===void 0)throw new Error(`Unknown letter: "${r}". Allowed: ${t}`);return s}))}}function Qr(t=""){return at("join",t),{encode:e=>(qi("join.decode",e),e.join(t)),decode:e=>(at("join.decode",e),e.split(t))}}var Wi=(t,e)=>e===0?t:Wi(e,t%e),At=(t,e)=>t+(e-Wi(t,e)),St=(()=>{let t=[];for(let e=0;e<40;e++)t.push(2**e);return t})();function xn(t,e,n,i){if(wn(t),e<=0||e>32)throw new Error(`convertRadix2: wrong from=${e}`);if(n<=0||n>32)throw new Error(`convertRadix2: wrong to=${n}`);if(At(e,n)>32)throw new Error(`convertRadix2: carry overflow from=${e} to=${n} carryBits=${At(e,n)}`);let o=0,r=0,s=St[e],a=St[n]-1,c=[];for(let l of t){if(Di(l),l>=s)throw new Error(`convertRadix2: invalid data word=${l} from=${e}`);if(o=o<<e|l,r+e>32)throw new Error(`convertRadix2: carry overflow pos=${r} from=${e}`);for(r+=e;r>=n;r-=n)c.push((o>>r-n&a)>>>0);let h=St[r];if(h===void 0)throw new Error("invalid carry");o&=h-1}if(o=o<<n-r&a,!i&&r>=e)throw new Error("Excess padding");if(!i&&o>0)throw new Error(`Non-zero padding: ${o}`);return i&&r>0&&c.push(o>>>0),c}function es(t,e=!1){if(Di(t),t<=0||t>32)throw new Error("radix2: bits should be in (0..32]");if(At(8,t)>32||At(t,8)>32)throw new Error("radix2: carry overflow");return{encode:n=>{if(!Zi(n))throw new Error("radix2.encode input should be Uint8Array");return xn(Array.from(n),8,t,!e)},decode:n=>(Vi("radix2.decode",n),Uint8Array.from(xn(n,t,8,e)))}}function Hi(t){return Yr(t),function(...e){try{return t.apply(null,e)}catch{}}}var vn=Xr(Jr("qpzry9x8gf2tvdw0s3jn54khce6mua7l"),Qr("")),zi=[996825010,642813549,513874426,1027748829,705979059];function st(t){let e=t>>25,n=(t&33554431)<<5;for(let i=0;i<zi.length;i++)(e>>i&1)===1&&(n^=zi[i]);return n}function Ui(t,e,n=1){let i=t.length,o=1;for(let r=0;r<i;r++){let s=t.charCodeAt(r);if(s<33||s>126)throw new Error(`Invalid prefix (${t})`);o=st(o)^s>>5}o=st(o);for(let r=0;r<i;r++)o=st(o)^t.charCodeAt(r)&31;for(let r of e)o=st(o)^r;for(let r=0;r<6;r++)o=st(o);return o^=n,vn.encode(xn([o%St[30]],30,5,!1))}function ts(t){let e=t==="bech32"?1:734539939,n=es(5),i=n.decode,o=n.encode,r=Hi(i);function s(u,f,p=90){at("bech32.encode prefix",u),Zi(f)&&(f=Array.from(f)),Vi("bech32.encode",f);let m=u.length;if(m===0)throw new TypeError(`Invalid prefix length ${m}`);let b=m+7+f.length;if(p!==!1&&b>p)throw new TypeError(`Length ${b} exceeds limit ${p}`);let y=u.toLowerCase(),I=Ui(y,f,e);return`${y}1${vn.encode(f)}${I}`}function a(u,f=90){at("bech32.decode input",u);let p=u.length;if(p<8||f!==!1&&p>f)throw new TypeError(`invalid string length: ${p} (${u}). Expected (8..${f})`);let m=u.toLowerCase();if(u!==m&&u!==u.toUpperCase())throw new Error("String must be lowercase or uppercase");let b=m.lastIndexOf("1");if(b===0||b===-1)throw new Error('Letter "1" must be present between prefix and data only');let y=m.slice(0,b),I=m.slice(b+1);if(I.length<6)throw new Error("Data must be at least 6 characters long");let L=vn.decode(I).slice(0,-6),q=Ui(y,L,e);if(!I.endsWith(q))throw new Error(`Invalid checksum in ${u}: expected "${q}"`);return{prefix:y,words:L}}let c=Hi(a);function l(u){let{prefix:f,words:p}=a(u,!1);return{prefix:f,words:p,bytes:i(p)}}function h(u,f){return s(u,o(f))}return{encode:s,decode:a,encodeFromBytes:h,decodeToBytes:l,decodeUnsafe:c,fromWords:i,fromWordsUnsafe:r,toWords:o}}var de=ts("bech32");var Tt=new TextDecoder("utf-8"),Rt=new TextEncoder;var ji=5e3;function ns(t){let e=new Uint8Array(4);return e[0]=t>>24&255,e[1]=t>>16&255,e[2]=t>>8&255,e[3]=t&255,e}function Fi(t){let{prefix:e,words:n}=de.decode(t,ji),i=new Uint8Array(de.fromWords(n));switch(e){case"nprofile":{let o=En(i);if(!o[0]?.[0])throw new Error("missing TLV 0 for nprofile");if(o[0][0].length!==32)throw new Error("TLV 0 should be 32 bytes");return{type:"nprofile",data:{pubkey:M(o[0][0]),relays:o[1]?o[1].map(r=>Tt.decode(r)):[]}}}case"nevent":{let o=En(i);if(!o[0]?.[0])throw new Error("missing TLV 0 for nevent");if(o[0][0].length!==32)throw new Error("TLV 0 should be 32 bytes");if(o[2]&&o[2][0].length!==32)throw new Error("TLV 2 should be 32 bytes");if(o[3]&&o[3][0].length!==4)throw new Error("TLV 3 should be 4 bytes");return{type:"nevent",data:{id:M(o[0][0]),relays:o[1]?o[1].map(r=>Tt.decode(r)):[],author:o[2]?.[0]?M(o[2][0]):void 0,kind:o[3]?.[0]?parseInt(M(o[3][0]),16):void 0}}}case"naddr":{let o=En(i);if(!o[0]?.[0])throw new Error("missing TLV 0 for naddr");if(!o[2]?.[0])throw new Error("missing TLV 2 for naddr");if(o[2][0].length!==32)throw new Error("TLV 2 should be 32 bytes");if(!o[3]?.[0])throw new Error("missing TLV 3 for naddr");if(o[3][0].length!==4)throw new Error("TLV 3 should be 4 bytes");return{type:"naddr",data:{identifier:Tt.decode(o[0][0]),pubkey:M(o[2][0]),kind:parseInt(M(o[3][0]),16),relays:o[1]?o[1].map(r=>Tt.decode(r)):[]}}}case"nsec":return{type:e,data:i};case"npub":case"note":return{type:e,data:M(i)};default:throw new Error(`unknown prefix ${e}`)}}function En(t){let e={},n=t;for(;n.length>0;){if(n.length<2)throw new Error("not enough data to read TLV");let i=n[0],o=n[1],r=n.slice(2,2+o);if(n=n.slice(2+o),r.length<o)throw new Error(`not enough data to read on TLV ${i}`);e[i]=e[i]||[],e[i].push(r)}return e}function $(t){return is("npub",_(t))}function Lt(t,e){let n=de.toWords(e);return de.encode(t,n,ji)}function is(t,e){return Lt(t,e)}function Ki(t){let e=An({0:[_(t.pubkey)],1:(t.relays||[]).map(n=>Rt.encode(n))});return Lt("nprofile",e)}function kn(t){let e;t.kind!==void 0&&(e=ns(t.kind));let n=An({0:[_(t.id)],1:(t.relays||[]).map(i=>Rt.encode(i)),2:t.author?[_(t.author)]:[],3:e?[new Uint8Array(e)]:[]});return Lt("nevent",n)}function Sn(t){let e=new ArrayBuffer(4);new DataView(e).setUint32(0,t.kind,!1);let n=An({0:[Rt.encode(t.identifier)],1:(t.relays||[]).map(i=>Rt.encode(i)),2:[_(t.pubkey)],3:[new Uint8Array(e)]});return Lt("naddr",n)}function An(t){let e=[];return Object.entries(t).reverse().forEach(([n,i])=>{i.forEach(o=>{if(o.length>255)throw new Error(`TLV ${n} value is too long (${o.length} bytes, max 255)`);let r=new Uint8Array(o.length+2);r.set([parseInt(n)],0),r.set([o.length],1),r.set(o,2),e.push(r)})}),le(...e)}var Tn,Rn=new Set,F=()=>Tn;function Gi(t){let e=t?.pubkey===Tn?.pubkey;if(Tn=t,!e)for(let n of[...Rn])n()}function Ct(t){return Rn.add(t),()=>{Rn.delete(t)}}var J=["wss://relay.damus.io","wss://nos.lol","wss://relay.ditto.pub"],Pt=["wss://directory.yabu.me","wss://purplepag.es","wss://indexer.coracle.social","wss://user.kindpag.es","wss://profiles.nostr1.com"];var K=[21,100,200,500,1e3,2e3,5e3,1e4],Ln=100,ct=[[1e4,"zap-amount-10k"],[5e3,"zap-amount-5k"],[2e3,"zap-amount-2k"],[1e3,"zap-amount-1k"],[500,"zap-amount-500"],[200,"zap-amount-200"],[100,"zap-amount-100"]],os=5e3;function Oe(t,e){let n=e?ct.find(([i])=>t>=i)?.[1]:void 0;return[...n?[n]:[],...t>=os?["big"]:[]]}var Cn="lightning:",Pn=[["Blixt","blixtwallet:lightning:"],["BlueWallet","bluewallet:lightning:"],["Muun","muun:"],["Phoenix","phoenix:lightning:"],["ZEUS","zeusln:"]];function Yi(t,e,n){return t&e^~t&n}function Xi(t,e,n){return t&e^t&n^e&n}var Nt=class{blockLen;outputLen;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(e,n,i,o){this.blockLen=e,this.outputLen=n,this.padOffset=i,this.isLE=o,this.buffer=new Uint8Array(e),this.view=kt(this.buffer)}update(e){yn(this),O(e);let{view:n,buffer:i,blockLen:o}=this,r=e.length;for(let s=0;s<r;){let a=Math.min(o-this.pos,r-s);if(a===o){let c=kt(e);for(;o<=r-s;s+=o)this.process(c,s);continue}i.set(e.subarray(s,s+a),this.pos),this.pos+=a,s+=a,this.pos===o&&(this.process(n,0),this.pos=0)}return this.length+=e.length,this.roundClean(),this}digestInto(e){yn(this),Mi(e,this),this.finished=!0;let{buffer:n,view:i,blockLen:o,isLE:r}=this,{pos:s}=this;n[s++]=128,ot(this.buffer.subarray(s)),this.padOffset>o-s&&(this.process(i,0),s=0);for(let u=s;u<o;u++)n[u]=0;i.setBigUint64(o-8,BigInt(this.length*8),r),this.process(i,0);let a=kt(e),c=this.outputLen;if(c%4)throw new Error("_sha2: outputLen must be aligned to 32bit");let l=c/4,h=this.get();if(l>h.length)throw new Error("_sha2: outputLen bigger than state");for(let u=0;u<l;u++)a.setUint32(4*u,h[u],r)}digest(){let{buffer:e,outputLen:n}=this;this.digestInto(e);let i=e.slice(0,n);return this.destroy(),i}_cloneInto(e){e||=new this.constructor,e.set(...this.get());let{blockLen:n,buffer:i,length:o,finished:r,destroyed:s,pos:a}=this;return e.destroyed=s,e.finished=r,e.length=o,e.pos=a,o%n&&e.buffer.set(i),e}clone(){return this._cloneInto()}},fe=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]);var rs=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),xe=new Uint32Array(64),Nn=class extends Nt{constructor(e){super(64,e,8,!1)}get(){let{A:e,B:n,C:i,D:o,E:r,F:s,G:a,H:c}=this;return[e,n,i,o,r,s,a,c]}set(e,n,i,o,r,s,a,c){this.A=e|0,this.B=n|0,this.C=i|0,this.D=o|0,this.E=r|0,this.F=s|0,this.G=a|0,this.H=c|0}process(e,n){for(let u=0;u<16;u++,n+=4)xe[u]=e.getUint32(n,!1);for(let u=16;u<64;u++){let f=xe[u-15],p=xe[u-2],m=re(f,7)^re(f,18)^f>>>3,b=re(p,17)^re(p,19)^p>>>10;xe[u]=b+xe[u-7]+m+xe[u-16]|0}let{A:i,B:o,C:r,D:s,E:a,F:c,G:l,H:h}=this;for(let u=0;u<64;u++){let f=re(a,6)^re(a,11)^re(a,25),p=h+f+Yi(a,c,l)+rs[u]+xe[u]|0,b=(re(i,2)^re(i,13)^re(i,22))+Xi(i,o,r)|0;h=l,l=c,c=a,a=s+p|0,s=r,r=o,o=i,i=p+b|0}i=i+this.A|0,o=o+this.B|0,r=r+this.C|0,s=s+this.D|0,a=a+this.E|0,c=c+this.F|0,l=l+this.G|0,h=h+this.H|0,this.set(i,o,r,s,a,c,l,h)}roundClean(){ot(xe)}destroy(){this.set(0,0,0,0,0,0,0,0),ot(this.buffer)}},Bn=class extends Nn{A=fe[0]|0;B=fe[1]|0;C=fe[2]|0;D=fe[3]|0;E=fe[4]|0;F=fe[5]|0;G=fe[6]|0;H=fe[7]|0;constructor(){super(32)}};var Te=_i(()=>new Bn,Oi(1));var In=BigInt(0),Mn=BigInt(1);function _n(t,e=""){if(typeof t!="boolean"){let n=e&&`"${e}" `;throw new Error(n+"expected boolean, got type="+typeof t)}return t}function ss(t){if(typeof t=="bigint"){if(!cs(t))throw new Error("positive bigint expected, got "+t)}else _e(t);return t}function Ji(t){if(typeof t!="string")throw new Error("hex string expected, got "+typeof t);return t===""?In:BigInt("0x"+t)}function He(t){return Ji(M(t))}function On(t){return Ji(M(as(O(t)).reverse()))}function Bt(t,e){_e(e),t=ss(t);let n=_(t.toString(16).padStart(e*2,"0"));if(n.length!==e)throw new Error("number too large");return n}function Hn(t,e){return Bt(t,e).reverse()}function as(t){return Uint8Array.from(t)}function Qi(t){return Uint8Array.from(t,(e,n)=>{let i=e.charCodeAt(0);if(e.length!==1||i>127)throw new Error(`string contains non-ASCII character "${t[n]}" with code ${i} at position ${n}`);return i})}var cs=t=>typeof t=="bigint"&&In<=t;function zn(t){let e;for(e=0;t>In;t>>=Mn,e+=1);return e}var Mt=t=>(Mn<<BigInt(t))-Mn;function It(t,e={},n={}){if(!t||typeof t!="object")throw new Error("expected valid options object");function i(r,s,a){let c=t[r];if(a&&c===void 0)return;let l=typeof c;if(l!==s||c===null)throw new Error(`param "${r}" is invalid: expected ${s}, got ${l}`)}let o=(r,s)=>Object.entries(r).forEach(([a,c])=>i(a,c,s));o(e,!1),o(n,!0)}function Un(t){let e=new WeakMap;return(n,...i)=>{let o=e.get(n);if(o!==void 0)return o;let r=t(n,...i);return e.set(n,r),r}}var D=BigInt(0),U=BigInt(1),Re=BigInt(2),no=BigInt(3),io=BigInt(4),oo=BigInt(5),ls=BigInt(7),ro=BigInt(8),ds=BigInt(9),so=BigInt(16);function se(t,e){let n=t%e;return n>=D?n:e+n}function G(t,e,n){let i=t;for(;e-- >D;)i*=i,i%=n;return i}function eo(t,e){if(t===D)throw new Error("invert: expected non-zero number");if(e<=D)throw new Error("invert: expected positive modulus, got "+e);let n=se(t,e),i=e,o=D,r=U,s=U,a=D;for(;n!==D;){let l=i/n,h=i%n,u=o-s*l,f=r-a*l;i=n,n=h,o=s,r=a,s=u,a=f}if(i!==U)throw new Error("invert: does not exist");return se(o,e)}function $n(t,e,n){if(!t.eql(t.sqr(e),n))throw new Error("Cannot find square root")}function ao(t,e){let n=(t.ORDER+U)/io,i=t.pow(e,n);return $n(t,i,e),i}function hs(t,e){let n=(t.ORDER-oo)/ro,i=t.mul(e,Re),o=t.pow(i,n),r=t.mul(e,o),s=t.mul(t.mul(r,Re),o),a=t.mul(r,t.sub(s,t.ONE));return $n(t,a,e),a}function us(t){let e=ze(t),n=co(t),i=n(e,e.neg(e.ONE)),o=n(e,i),r=n(e,e.neg(i)),s=(t+ls)/so;return(a,c)=>{let l=a.pow(c,s),h=a.mul(l,i),u=a.mul(l,o),f=a.mul(l,r),p=a.eql(a.sqr(h),c),m=a.eql(a.sqr(u),c);l=a.cmov(l,h,p),h=a.cmov(f,u,m);let b=a.eql(a.sqr(h),c),y=a.cmov(l,h,b);return $n(a,y,c),y}}function co(t){if(t<no)throw new Error("sqrt is not defined for small field");let e=t-U,n=0;for(;e%Re===D;)e/=Re,n++;let i=Re,o=ze(t);for(;to(o,i)===1;)if(i++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(n===1)return ao;let r=o.pow(i,e),s=(e+U)/Re;return function(c,l){if(c.is0(l))return l;if(to(c,l)!==1)throw new Error("Cannot find square root");let h=n,u=c.mul(c.ONE,r),f=c.pow(l,e),p=c.pow(l,s);for(;!c.eql(f,c.ONE);){if(c.is0(f))return c.ZERO;let m=1,b=c.sqr(f);for(;!c.eql(b,c.ONE);)if(m++,b=c.sqr(b),m===h)throw new Error("Cannot find square root");let y=U<<BigInt(h-m-1),I=c.pow(u,y);h=m,u=c.sqr(I),f=c.mul(f,u),p=c.mul(p,I)}return p}}function fs(t){return t%io===no?ao:t%ro===oo?hs:t%so===ds?us(t):co(t)}var ps=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function lo(t){let e={ORDER:"bigint",BYTES:"number",BITS:"number"},n=ps.reduce((i,o)=>(i[o]="function",i),e);return It(t,n),t}function ms(t,e,n){if(n<D)throw new Error("invalid exponent, negatives unsupported");if(n===D)return t.ONE;if(n===U)return e;let i=t.ONE,o=e;for(;n>D;)n&U&&(i=t.mul(i,o)),o=t.sqr(o),n>>=U;return i}function Dn(t,e,n=!1){let i=new Array(e.length).fill(n?t.ZERO:void 0),o=e.reduce((s,a,c)=>t.is0(a)?s:(i[c]=s,t.mul(s,a)),t.ONE),r=t.inv(o);return e.reduceRight((s,a,c)=>t.is0(a)?s:(i[c]=t.mul(s,i[c]),t.mul(s,a)),r),i}function to(t,e){let n=(t.ORDER-U)/Re,i=t.pow(e,n),o=t.eql(i,t.ONE),r=t.eql(i,t.ZERO),s=t.eql(i,t.neg(t.ONE));if(!o&&!r&&!s)throw new Error("invalid Legendre symbol result");return o?1:r?0:-1}function gs(t,e){e!==void 0&&_e(e);let n=e!==void 0?e:t.toString(2).length,i=Math.ceil(n/8);return{nBitLength:n,nByteLength:i}}var Zn=class{ORDER;BITS;BYTES;isLE;ZERO=D;ONE=U;_lengths;_sqrt;_mod;constructor(e,n={}){if(e<=D)throw new Error("invalid field: expected ORDER > 0, got "+e);let i;this.isLE=!1,n!=null&&typeof n=="object"&&(typeof n.BITS=="number"&&(i=n.BITS),typeof n.sqrt=="function"&&(this.sqrt=n.sqrt),typeof n.isLE=="boolean"&&(this.isLE=n.isLE),n.allowedLengths&&(this._lengths=n.allowedLengths?.slice()),typeof n.modFromBytes=="boolean"&&(this._mod=n.modFromBytes));let{nBitLength:o,nByteLength:r}=gs(e,i);if(r>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=e,this.BITS=o,this.BYTES=r,this._sqrt=void 0,Object.preventExtensions(this)}create(e){return se(e,this.ORDER)}isValid(e){if(typeof e!="bigint")throw new Error("invalid field element: expected bigint, got "+typeof e);return D<=e&&e<this.ORDER}is0(e){return e===D}isValidNot0(e){return!this.is0(e)&&this.isValid(e)}isOdd(e){return(e&U)===U}neg(e){return se(-e,this.ORDER)}eql(e,n){return e===n}sqr(e){return se(e*e,this.ORDER)}add(e,n){return se(e+n,this.ORDER)}sub(e,n){return se(e-n,this.ORDER)}mul(e,n){return se(e*n,this.ORDER)}pow(e,n){return ms(this,e,n)}div(e,n){return se(e*eo(n,this.ORDER),this.ORDER)}sqrN(e){return e*e}addN(e,n){return e+n}subN(e,n){return e-n}mulN(e,n){return e*n}inv(e){return eo(e,this.ORDER)}sqrt(e){return this._sqrt||(this._sqrt=fs(this.ORDER)),this._sqrt(this,e)}toBytes(e){return this.isLE?Hn(e,this.BYTES):Bt(e,this.BYTES)}fromBytes(e,n=!1){O(e);let{_lengths:i,BYTES:o,isLE:r,ORDER:s,_mod:a}=this;if(i){if(!i.includes(e.length)||e.length>o)throw new Error("Field.fromBytes: expected "+i+" bytes, got "+e.length);let l=new Uint8Array(o);l.set(e,r?0:l.length-e.length),e=l}if(e.length!==o)throw new Error("Field.fromBytes: expected "+o+" bytes, got "+e.length);let c=r?On(e):He(e);if(a&&(c=se(c,s)),!n&&!this.isValid(c))throw new Error("invalid field element: outside of range 0..ORDER");return c}invertBatch(e){return Dn(this,e)}cmov(e,n,i){return i?n:e}};function ze(t,e={}){return new Zn(t,e)}function ho(t){if(typeof t!="bigint")throw new Error("field order must be bigint");let e=t.toString(2).length;return Math.ceil(e/8)}function bs(t){let e=ho(t);return e+Math.ceil(e/2)}function uo(t,e,n=!1){O(t);let i=t.length,o=ho(e),r=bs(e);if(i<16||i<r||i>1024)throw new Error("expected "+r+"-1024 bytes of input, got "+i);let s=n?On(t):He(t),a=se(s,e-U)+U;return n?Hn(a,o):Bt(a,o)}var Ue=BigInt(0),Le=BigInt(1);function lt(t,e){let n=e.negate();return t?n:e}function jn(t,e){let n=Dn(t.Fp,e.map(i=>i.Z));return e.map((i,o)=>t.fromAffine(i.toAffine(n[o])))}function go(t,e){if(!Number.isSafeInteger(t)||t<=0||t>e)throw new Error("invalid window size, expected [1.."+e+"], got W="+t)}function qn(t,e){go(t,e);let n=Math.ceil(e/t)+1,i=2**(t-1),o=2**t,r=Mt(t),s=BigInt(t);return{windows:n,windowSize:i,mask:r,maxNumber:o,shiftBy:s}}function fo(t,e,n){let{windowSize:i,mask:o,maxNumber:r,shiftBy:s}=n,a=Number(t&o),c=t>>s;a>i&&(a-=r,c+=Le);let l=e*i,h=l+Math.abs(a)-1,u=a===0,f=a<0,p=e%2!==0;return{nextN:c,offset:h,isZero:u,isNeg:f,isNegF:p,offsetF:l}}var Vn=new WeakMap,bo=new WeakMap;function Wn(t){return bo.get(t)||1}function po(t){if(t!==Ue)throw new Error("invalid wNAF")}var _t=class{BASE;ZERO;Fn;bits;constructor(e,n){this.BASE=e.BASE,this.ZERO=e.ZERO,this.Fn=e.Fn,this.bits=n}_unsafeLadder(e,n,i=this.ZERO){let o=e;for(;n>Ue;)n&Le&&(i=i.add(o)),o=o.double(),n>>=Le;return i}precomputeWindow(e,n){let{windows:i,windowSize:o}=qn(n,this.bits),r=[],s=e,a=s;for(let c=0;c<i;c++){a=s,r.push(a);for(let l=1;l<o;l++)a=a.add(s),r.push(a);s=a.double()}return r}wNAF(e,n,i){if(!this.Fn.isValid(i))throw new Error("invalid scalar");let o=this.ZERO,r=this.BASE,s=qn(e,this.bits);for(let a=0;a<s.windows;a++){let{nextN:c,offset:l,isZero:h,isNeg:u,isNegF:f,offsetF:p}=fo(i,a,s);i=c,h?r=r.add(lt(f,n[p])):o=o.add(lt(u,n[l]))}return po(i),{p:o,f:r}}wNAFUnsafe(e,n,i,o=this.ZERO){let r=qn(e,this.bits);for(let s=0;s<r.windows&&i!==Ue;s++){let{nextN:a,offset:c,isZero:l,isNeg:h}=fo(i,s,r);if(i=a,!l){let u=n[c];o=o.add(h?u.negate():u)}}return po(i),o}getPrecomputes(e,n,i){let o=Vn.get(n);return o||(o=this.precomputeWindow(n,e),e!==1&&(typeof i=="function"&&(o=i(o)),Vn.set(n,o))),o}cached(e,n,i){let o=Wn(e);return this.wNAF(o,this.getPrecomputes(o,e,i),n)}unsafe(e,n,i,o){let r=Wn(e);return r===1?this._unsafeLadder(e,n,o):this.wNAFUnsafe(r,this.getPrecomputes(r,e,i),n,o)}createCache(e,n){go(n,this.bits),bo.set(e,n),Vn.delete(e)}hasCache(e){return Wn(e)!==1}};function yo(t,e,n,i){let o=e,r=t.ZERO,s=t.ZERO;for(;n>Ue||i>Ue;)n&Le&&(r=r.add(o)),i&Le&&(s=s.add(o)),o=o.double(),n>>=Le,i>>=Le;return{p1:r,p2:s}}function mo(t,e,n){if(e){if(e.ORDER!==t)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return lo(e),e}else return ze(t,{isLE:n})}function wo(t,e,n={},i){if(i===void 0&&(i=t==="edwards"),!e||typeof e!="object")throw new Error(`expected valid ${t} CURVE object`);for(let c of["p","n","h"]){let l=e[c];if(!(typeof l=="bigint"&&l>Ue))throw new Error(`CURVE.${c} must be positive bigint`)}let o=mo(e.p,n.Fp,i),r=mo(e.n,n.Fn,i),a=["Gx","Gy","a",t==="weierstrass"?"b":"d"];for(let c of a)if(!o.isValid(e[c]))throw new Error(`CURVE.${c} must be valid field element of CURVE.Fp`);return e=Object.freeze(Object.assign({},e)),{CURVE:e,Fp:o,Fn:r}}function Fn(t,e){return function(i){let o=t(i);return{secretKey:o,publicKey:e(o)}}}var xo=(t,e)=>(t+(t>=0?e:-e)/ws)/e;function ys(t,e,n){let[[i,o],[r,s]]=e,a=xo(s*t,n),c=xo(-o*t,n),l=t-a*i-c*r,h=-a*o-c*s,u=l<dt,f=h<dt;u&&(l=-l),f&&(h=-h);let p=Mt(Math.ceil(zn(n)/2))+Ht;if(l<dt||l>=p||h<dt||h>=p)throw new Error("splitScalar (endomorphism): failed, k="+t);return{k1neg:u,k1:l,k2neg:f,k2:h}}var dt=BigInt(0),Ht=BigInt(1),ws=BigInt(2),Ot=BigInt(3),xs=BigInt(4);function vo(t,e={}){let n=wo("weierstrass",t,e),{Fp:i,Fn:o}=n,r=n.CURVE,{h:s,n:a}=r;It(e,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object"});let{endo:c}=e;if(c&&(!i.is0(r.a)||typeof c.beta!="bigint"||!Array.isArray(c.basises)))throw new Error('invalid endo: expected "beta": bigint and "basises": array');let l=Es(i,o);function h(){if(!i.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function u(C,g,w){let{x:v,y:E}=g.toAffine(),P=i.toBytes(v);if(_n(w,"isCompressed"),w){h();let A=!i.isOdd(E);return le(vs(A),P)}else return le(Uint8Array.of(4),P,i.toBytes(E))}function f(C){O(C,void 0,"Point");let{publicKey:g,publicKeyUncompressed:w}=l,v=C.length,E=C[0],P=C.subarray(1);if(v===g&&(E===2||E===3)){let A=i.fromBytes(P);if(!i.isValid(A))throw new Error("bad point: is not on curve, wrong x");let k=b(A),x;try{x=i.sqrt(k)}catch(X){let H=X instanceof Error?": "+X.message:"";throw new Error("bad point: is not on curve, sqrt error"+H)}h();let S=i.isOdd(x);return(E&1)===1!==S&&(x=i.neg(x)),{x:A,y:x}}else if(v===w&&E===4){let A=i.BYTES,k=i.fromBytes(P.subarray(0,A)),x=i.fromBytes(P.subarray(A,A*2));if(!y(k,x))throw new Error("bad point: is not on curve");return{x:k,y:x}}else throw new Error(`bad point: got length ${v}, expected compressed=${g} or uncompressed=${w}`)}let p=e.toBytes||u,m=e.fromBytes||f;function b(C){let g=i.sqr(C),w=i.mul(g,C);return i.add(i.add(w,i.mul(C,r.a)),r.b)}function y(C,g){let w=i.sqr(g),v=b(C);return i.eql(w,v)}if(!y(r.Gx,r.Gy))throw new Error("bad curve params: generator point");let I=i.mul(i.pow(r.a,Ot),xs),L=i.mul(i.sqr(r.b),BigInt(27));if(i.is0(i.add(I,L)))throw new Error("bad curve params: a or b");function q(C,g,w=!1){if(!i.isValid(g)||w&&i.is0(g))throw new Error(`bad point coordinate ${C}`);return g}function wt(C){if(!(C instanceof B))throw new Error("Weierstrass Point expected")}function xt(C){if(!c||!c.basises)throw new Error("no endo");return ys(C,c.basises,o.ORDER)}let vt=Un((C,g)=>{let{X:w,Y:v,Z:E}=C;if(i.eql(E,i.ONE))return{x:w,y:v};let P=C.is0();g==null&&(g=P?i.ONE:i.inv(E));let A=i.mul(w,g),k=i.mul(v,g),x=i.mul(E,g);if(P)return{x:i.ZERO,y:i.ZERO};if(!i.eql(x,i.ONE))throw new Error("invZ was invalid");return{x:A,y:k}}),Dr=Un(C=>{if(C.is0()){if(e.allowInfinityPoint&&!i.is0(C.Y))return;throw new Error("bad point: ZERO")}let{x:g,y:w}=C.toAffine();if(!i.isValid(g)||!i.isValid(w))throw new Error("bad point: x or y not field elements");if(!y(g,w))throw new Error("bad point: equation left != right");if(!C.isTorsionFree())throw new Error("bad point: not in prime-order subgroup");return!0});function ki(C,g,w,v,E){return w=new B(i.mul(w.X,C),w.Y,w.Z),g=lt(v,g),w=lt(E,w),g.add(w)}class B{static BASE=new B(r.Gx,r.Gy,i.ONE);static ZERO=new B(i.ZERO,i.ONE,i.ZERO);static Fp=i;static Fn=o;X;Y;Z;constructor(g,w,v){this.X=q("x",g),this.Y=q("y",w,!0),this.Z=q("z",v),Object.freeze(this)}static CURVE(){return r}static fromAffine(g){let{x:w,y:v}=g||{};if(!g||!i.isValid(w)||!i.isValid(v))throw new Error("invalid affine point");if(g instanceof B)throw new Error("projective point not allowed");return i.is0(w)&&i.is0(v)?B.ZERO:new B(w,v,i.ONE)}static fromBytes(g){let w=B.fromAffine(m(O(g,void 0,"point")));return w.assertValidity(),w}static fromHex(g){return B.fromBytes(_(g))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(g=8,w=!0){return it.createCache(this,g),w||this.multiply(Ot),this}assertValidity(){Dr(this)}hasEvenY(){let{y:g}=this.toAffine();if(!i.isOdd)throw new Error("Field doesn't support isOdd");return!i.isOdd(g)}equals(g){wt(g);let{X:w,Y:v,Z:E}=this,{X:P,Y:A,Z:k}=g,x=i.eql(i.mul(w,k),i.mul(P,E)),S=i.eql(i.mul(v,k),i.mul(A,E));return x&&S}negate(){return new B(this.X,i.neg(this.Y),this.Z)}double(){let{a:g,b:w}=r,v=i.mul(w,Ot),{X:E,Y:P,Z:A}=this,k=i.ZERO,x=i.ZERO,S=i.ZERO,R=i.mul(E,E),X=i.mul(P,P),H=i.mul(A,A),N=i.mul(E,P);return N=i.add(N,N),S=i.mul(E,A),S=i.add(S,S),k=i.mul(g,S),x=i.mul(v,H),x=i.add(k,x),k=i.sub(X,x),x=i.add(X,x),x=i.mul(k,x),k=i.mul(N,k),S=i.mul(v,S),H=i.mul(g,H),N=i.sub(R,H),N=i.mul(g,N),N=i.add(N,S),S=i.add(R,R),R=i.add(S,R),R=i.add(R,H),R=i.mul(R,N),x=i.add(x,R),H=i.mul(P,A),H=i.add(H,H),R=i.mul(H,N),k=i.sub(k,R),S=i.mul(H,X),S=i.add(S,S),S=i.add(S,S),new B(k,x,S)}add(g){wt(g);let{X:w,Y:v,Z:E}=this,{X:P,Y:A,Z:k}=g,x=i.ZERO,S=i.ZERO,R=i.ZERO,X=r.a,H=i.mul(r.b,Ot),N=i.mul(w,P),ie=i.mul(v,A),oe=i.mul(E,k),Be=i.add(w,v),Z=i.add(P,A);Be=i.mul(Be,Z),Z=i.add(N,ie),Be=i.sub(Be,Z),Z=i.add(w,E);let ae=i.add(P,k);return Z=i.mul(Z,ae),ae=i.add(N,oe),Z=i.sub(Z,ae),ae=i.add(v,E),x=i.add(A,k),ae=i.mul(ae,x),x=i.add(ie,oe),ae=i.sub(ae,x),R=i.mul(X,Z),x=i.mul(H,oe),R=i.add(x,R),x=i.sub(ie,R),R=i.add(ie,R),S=i.mul(x,R),ie=i.add(N,N),ie=i.add(ie,N),oe=i.mul(X,oe),Z=i.mul(H,Z),ie=i.add(ie,oe),oe=i.sub(N,oe),oe=i.mul(X,oe),Z=i.add(Z,oe),N=i.mul(ie,Z),S=i.add(S,N),N=i.mul(ae,Z),x=i.mul(Be,x),x=i.sub(x,N),N=i.mul(Be,ie),R=i.mul(ae,R),R=i.add(R,N),new B(x,S,R)}subtract(g){return this.add(g.negate())}is0(){return this.equals(B.ZERO)}multiply(g){let{endo:w}=e;if(!o.isValidNot0(g))throw new Error("invalid scalar: out of range");let v,E,P=A=>it.cached(this,A,k=>jn(B,k));if(w){let{k1neg:A,k1:k,k2neg:x,k2:S}=xt(g),{p:R,f:X}=P(k),{p:H,f:N}=P(S);E=X.add(N),v=ki(w.beta,R,H,A,x)}else{let{p:A,f:k}=P(g);v=A,E=k}return jn(B,[v,E])[0]}multiplyUnsafe(g){let{endo:w}=e,v=this;if(!o.isValid(g))throw new Error("invalid scalar: out of range");if(g===dt||v.is0())return B.ZERO;if(g===Ht)return v;if(it.hasCache(this))return this.multiply(g);if(w){let{k1neg:E,k1:P,k2neg:A,k2:k}=xt(g),{p1:x,p2:S}=yo(B,v,P,k);return ki(w.beta,x,S,E,A)}else return it.unsafe(v,g)}toAffine(g){return vt(this,g)}isTorsionFree(){let{isTorsionFree:g}=e;return s===Ht?!0:g?g(B,this):it.unsafe(this,a).is0()}clearCofactor(){let{clearCofactor:g}=e;return s===Ht?this:g?g(B,this):this.multiplyUnsafe(s)}isSmallOrder(){return this.multiplyUnsafe(s).is0()}toBytes(g=!0){return _n(g,"isCompressed"),this.assertValidity(),p(B,this,g)}toHex(g=!0){return M(this.toBytes(g))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}}let Si=o.BITS,it=new _t(B,e.endo?Math.ceil(Si/2):Si);return B.BASE.precompute(8),B}function vs(t){return Uint8Array.of(t?2:3)}function Es(t,e){return{secretKey:e.BYTES,publicKey:1+t.BYTES,publicKeyUncompressed:1+2*t.BYTES,publicKeyHasPrefix:!0,signature:2*e.BYTES}}var Zt={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},ks={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]},Ss=BigInt(0),Kn=BigInt(2);function As(t){let e=Zt.p,n=BigInt(3),i=BigInt(6),o=BigInt(11),r=BigInt(22),s=BigInt(23),a=BigInt(44),c=BigInt(88),l=t*t*t%e,h=l*l*t%e,u=G(h,n,e)*h%e,f=G(u,n,e)*h%e,p=G(f,Kn,e)*l%e,m=G(p,o,e)*p%e,b=G(m,r,e)*m%e,y=G(b,a,e)*b%e,I=G(y,c,e)*y%e,L=G(I,a,e)*b%e,q=G(L,n,e)*h%e,wt=G(q,s,e)*m%e,xt=G(wt,i,e)*l%e,vt=G(xt,Kn,e);if(!zt.eql(zt.sqr(vt),t))throw new Error("Cannot find square root");return vt}var zt=ze(Zt.p,{sqrt:As}),Ze=vo(Zt,{Fp:zt,endo:ks});var Eo={};function Ut(t,...e){let n=Eo[t];if(n===void 0){let i=Te(Qi(t));n=le(i,i),Eo[t]=n}return Te(le(n,...e))}var Yn=t=>t.toBytes(!0).slice(1),Xn=t=>t%Kn===Ss;function Gn(t){let{Fn:e,BASE:n}=Ze,i=e.fromBytes(t),o=n.multiply(i);return{scalar:Xn(o.y)?i:e.neg(i),bytes:Yn(o)}}function So(t){let e=zt;if(!e.isValidNot0(t))throw new Error("invalid x: Fail if x \u2265 p");let n=e.create(t*t),i=e.create(n*t+BigInt(7)),o=e.sqrt(i);Xn(o)||(o=e.neg(o));let r=Ze.fromAffine({x:t,y:o});return r.assertValidity(),r}var ht=He;function Ao(...t){return Ze.Fn.create(ht(Ut("BIP0340/challenge",...t)))}function ko(t){return Gn(t).bytes}function Ts(t,e,n=rt(32)){let{Fn:i}=Ze,o=O(t,void 0,"message"),{bytes:r,scalar:s}=Gn(e),a=O(n,32,"auxRand"),c=i.toBytes(s^ht(Ut("BIP0340/aux",a))),l=Ut("BIP0340/nonce",c,r,o),{bytes:h,scalar:u}=Gn(l),f=Ao(h,r,o),p=new Uint8Array(64);if(p.set(h,0),p.set(i.toBytes(i.create(u+f*s)),32),!To(p,o,r))throw new Error("sign: Invalid signature produced");return p}function To(t,e,n){let{Fp:i,Fn:o,BASE:r}=Ze,s=O(t,64,"signature"),a=O(e,void 0,"message"),c=O(n,32,"publicKey");try{let l=So(ht(c)),h=ht(s.subarray(0,32));if(!i.isValidNot0(h))return!1;let u=ht(s.subarray(32,64));if(!o.isValidNot0(u))return!1;let f=Ao(o.toBytes(h),Yn(l),a),p=r.multiplyUnsafe(u).add(l.multiplyUnsafe(o.neg(f))),{x:m,y:b}=p.toAffine();return!(p.is0()||!Xn(b)||m!==h)}catch{return!1}}var Q=(()=>{let n=(i=rt(48))=>uo(i,Zt.n);return{keygen:Fn(n,ko),getPublicKey:ko,sign:Ts,verify:To,Point:Ze,utils:{randomSecretKey:n,taggedHash:Ut,lift_x:So,pointToBytes:Yn},lengths:{secretKey:32,publicKey:32,publicKeyHasPrefix:!1,signature:64,seed:48}}})();var Il=new TextDecoder("utf-8"),Rs=new TextEncoder;function Ls(t){if(t.length!==64)return!1;for(let e=0;e<64;e++){let n=t.charCodeAt(e);if(isNaN(n)||n<48||n>102||n>57&&n<97)return!1}return!0}var $e=Symbol("verified"),Cs=t=>t instanceof Object;function Ps(t){if(!Cs(t)||typeof t.kind!="number"||typeof t.content!="string"||typeof t.created_at!="number"||typeof t.pubkey!="string"||!Ls(t.pubkey)||!Array.isArray(t.tags))return!1;for(let e=0;e<t.tags.length;e++){let n=t.tags[e];if(!Array.isArray(n))return!1;for(let i=0;i<n.length;i++)if(typeof n[i]!="string")return!1}return!0}var Ns=class{generateSecretKey(){return Q.utils.randomSecretKey()}getPublicKey(t){return M(Q.getPublicKey(t))}finalizeEvent(t,e){let n=t;return n.pubkey=M(Q.getPublicKey(e)),n.id=Jn(n),n.sig=M(Q.sign(_(Jn(n)),e)),n[$e]=!0,n}verifyEvent(t){if(typeof t[$e]=="boolean")return t[$e];try{let e=Jn(t);if(e!==t.id)return t[$e]=!1,!1;let n=Q.verify(_(t.sig),_(e),_(t.pubkey));return t[$e]=n,n}catch{return t[$e]=!1,!1}}};function Bs(t){if(!Ps(t))throw new Error("can't serialize event with wrong or missing properties");return JSON.stringify([0,t.pubkey,t.created_at,t.kind,t.tags,t.content])}function Jn(t){let e=Te(Rs.encode(Bs(t)));return M(e)}var $t=new Ns,Ro=$t.generateSecretKey,Ol=$t.getPublicKey,Lo=$t.finalizeEvent,Qn=$t.verifyEvent;var Ms={titleTo:t=>`To ${t}`,close:"Close",back:"Back",zap:"Send a Zap",zapShort:"Zap",zapAmount:t=>`Send ${t} sats`,received:"Received Zaps",openList:"Open the list of Zaps",loading:"Loading...",empty:["No Zaps yet!","Send the first Zap!"],more:"Show more",showing:t=>`Showing ${t} Zaps`,noneVerified:"No Zaps could be verified yet.",openUnverified:"See the unverified Zaps",unreachable:"Couldn't reach the relays.",retry:"Try again",anonymousSender:"anonymous",nameless:"nameless",unverified:"unverified",unverifiedHint:"This can't be shown to come from the recipient's current wallet. It may be from a wallet they used before, for somebody else, or fake.",openPost:"Open the zapped post",sendTo:"To",you:"You",preview:"This is how it will look",extensionAccount:"Extension account",showName:"Show my name",amount:"Amount in sats",pickAmount:"Pick an amount",comment:"Comment (optional)",anonymous:"Zap anonymously",publicNamed:"Anyone will be able to see your name, the amount and your comment.",publicAnonymous:"Your name won't be shown. Anyone will be able to see the amount and your comment.",noExtension:"No Nostr extension was found, so this Zap will be anonymous.",split:t=>`This post asks to split Zaps between ${t} people. This Zap will go to the author alone.`,doubts:{contact:"The relay names this account as its contact. That may not be where its operator wants to receive money, so check who it is first.",otherAdmin:"This Zap goes to somebody other than the administrator that the relay names. Check who it is first.",unknownAdmin:"It couldn't be checked whether this account runs the relay. Check who it is first."},checkingRecipient:"Checking the recipient...",confirmContact:"Zap this account",gettingInvoice:"Getting an invoice...",wholeSats:"Enter a whole number of sats.",range:(t,e)=>`The recipient's wallet accepts ${t} to ${e} sats.`,payment:"Payment",payTo:t=>`to ${t}`,waiting:"Waiting for the payment... If you have paid already, you can close this. Don't pay again.",copy:"Copy invoice",copied:"Copied!",copyFailed:"Couldn't copy",browserWallet:"Pay with the browser wallet",browserWalletFailed:"The browser wallet didn't pay. You can pay with the QR code instead.",wallet:"Lightning wallet",defaultWallet:"Default wallet",otherWallet:"Another wallet",openWallet:"Open wallet",sent:"Payment sent. Waiting for the Zap to arrive...",arrived:"Your Zap has arrived",errors:{noPost:"Couldn't find the post to zap on the relays.",noRecipient:"This page doesn't say who receives its Zaps, so there is nobody to zap.",relayUnreachable:"Couldn't read the relay's information, so there is nobody to zap.",noRelayContact:"The relay doesn't say whose it is, so there is nobody to zap.",noProfile:"Couldn't find the recipient's profile on the relays.",noAddress:"The recipient has no Lightning address, so they can't receive Zaps.",walletUnreachable:"Couldn't reach the recipient's Lightning wallet.",zapsUnsupported:"The recipient's wallet doesn't support Zaps.",walletInvalid:"The recipient's wallet sent an invalid answer.",walletRefused:"The recipient's wallet refused the request.",wrongAmount:"The recipient's wallet sent an invoice for a different amount, so it isn't shown.",notSigned:"The Zap wasn't signed. Try again, or send it anonymously.",badSignature:"The Nostr extension returned an invalid signature."},unknownError:"Something went wrong. Please try again."},Is={titleTo:t=>`${t} \u3078\u306EZap`,close:"\u9589\u3058\u308B",back:"\u623B\u308B",zap:"Zap\u3092\u9001\u308B",zapShort:"Zap",zapAmount:t=>`${t} sats\u3092\u9001\u308B`,received:"\u5C4A\u3044\u305FZap",openList:"Zap\u306E\u4E00\u89A7\u3092\u958B\u304F",loading:"\u8AAD\u307F\u8FBC\u307F\u4E2D...",empty:["\u307E\u3060Zap\u304C\u3042\u308A\u307E\u305B\u3093","\u6700\u521D\u306EZap\u3092\u9001\u308D\u3046\uFF01"],more:"\u3082\u3063\u3068\u898B\u308B",showing:t=>`${t}\u4EF6\u306EZap\u3092\u8868\u793A\u3057\u3066\u3044\u307E\u3059`,noneVerified:"\u78BA\u8A8D\u3067\u304D\u305FZap\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093\u3002",openUnverified:"\u672A\u78BA\u8A8D\u306EZap\u3092\u898B\u308B",unreachable:"\u30EA\u30EC\u30FC\u306B\u3064\u306A\u304C\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",retry:"\u3082\u3046\u4E00\u5EA6\u8A66\u3059",anonymousSender:"\u533F\u540D",nameless:"\u540D\u524D\u306A\u3057",unverified:"\u672A\u78BA\u8A8D",unverifiedHint:"\u53D7\u53D6\u4EBA\u304C\u4ECA\u4F7F\u3063\u3066\u3044\u308B\u30A6\u30A9\u30EC\u30C3\u30C8\u304B\u3089\u51FA\u305F\u3082\u306E\u3060\u3068\u78BA\u8A8D\u3067\u304D\u307E\u305B\u3093\u3002\u4EE5\u524D\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3084\u5225\u306E\u4EBA\u306B\u5C4A\u3044\u305F\u3082\u306E\u304B\u3001\u507D\u306EZap\u306E\u53EF\u80FD\u6027\u304C\u3042\u308A\u307E\u3059\u3002",openPost:"Zap\u3055\u308C\u305F\u6295\u7A3F\u3092\u958B\u304F",sendTo:"\u9001\u308A\u5148",you:"\u3042\u306A\u305F",preview:"\u3053\u3046\u8868\u793A\u3055\u308C\u307E\u3059",extensionAccount:"\u62E1\u5F35\u6A5F\u80FD\u306E\u30A2\u30AB\u30A6\u30F3\u30C8",showName:"\u540D\u524D\u3092\u8868\u793A",amount:"\u91D1\u984D\uFF08sats\uFF09",pickAmount:"\u91D1\u984D\u3092\u9078\u3076",comment:"\u30B3\u30E1\u30F3\u30C8\uFF08\u4EFB\u610F\uFF09",anonymous:"\u533F\u540D\u3067\u9001\u308B",publicNamed:"\u3042\u306A\u305F\u306E\u540D\u524D\u3001\u91D1\u984D\u3001\u30B3\u30E1\u30F3\u30C8\u306F\u8AB0\u3067\u3082\u898B\u3089\u308C\u307E\u3059\u3002",publicAnonymous:"\u540D\u524D\u306F\u51FA\u307E\u305B\u3093\u3002\u91D1\u984D\u3068\u30B3\u30E1\u30F3\u30C8\u306F\u8AB0\u3067\u3082\u898B\u3089\u308C\u307E\u3059\u3002",noExtension:"Nostr\u306E\u62E1\u5F35\u6A5F\u80FD\u304C\u898B\u3064\u304B\u3089\u306A\u3044\u305F\u3081\u3001\u533F\u540D\u306EZap\u306B\u306A\u308A\u307E\u3059\u3002",split:t=>`\u3053\u306E\u6295\u7A3F\u306FZap\u3092${t}\u4EBA\u3067\u5206\u3051\u308B\u8A2D\u5B9A\u3067\u3059\u304C\u3001\u3053\u306EZap\u306F\u6295\u7A3F\u8005\u3060\u3051\u306B\u5C4A\u304D\u307E\u3059\u3002`,doubts:{contact:"\u30EA\u30EC\u30FC\u304C\u9023\u7D61\u5148\u3068\u3057\u3066\u516C\u958B\u3057\u3066\u3044\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002\u904B\u55B6\u8005\u306E\u53D7\u53D6\u53E3\u3068\u306F\u9650\u3089\u306A\u3044\u306E\u3067\u3001\u5148\u306B\u8AB0\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304B\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",otherAdmin:"\u3053\u306EZap\u306F\u3001\u30EA\u30EC\u30FC\u304C\u516C\u958B\u3057\u3066\u3044\u308B\u7BA1\u7406\u8005\u3068\u306F\u5225\u306E\u4EBA\u306B\u5C4A\u304D\u307E\u3059\u3002\u5148\u306B\u8AB0\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304B\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",unknownAdmin:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u30EA\u30EC\u30FC\u306E\u7BA1\u7406\u8005\u304B\u3069\u3046\u304B\u3092\u78BA\u304B\u3081\u3089\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u5148\u306B\u8AB0\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304B\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002"},checkingRecipient:"\u53D7\u53D6\u4EBA\u3092\u78BA\u8A8D\u4E2D...",confirmContact:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u306B\u9001\u308B",gettingInvoice:"\u30A4\u30F3\u30DC\u30A4\u30B9\u3092\u53D6\u5F97\u4E2D...",wholeSats:"sats\u3092\u6574\u6570\u3067\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",range:(t,e)=>`\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304C\u53D7\u3051\u53D6\u308C\u308B\u306E\u306F${t}\u301C${e} sats\u3067\u3059\u3002`,payment:"\u652F\u6255\u3044",payTo:t=>`\u5B9B\u5148: ${t}`,waiting:"\u652F\u6255\u3044\u3092\u5F85\u3063\u3066\u3044\u307E\u3059... \u652F\u6255\u3044\u6E08\u307F\u306A\u3089\u9589\u3058\u3066\u304B\u307E\u3044\u307E\u305B\u3093\u3002\u3082\u3046\u4E00\u5EA6\u6255\u3046\u5FC5\u8981\u306F\u3042\u308A\u307E\u305B\u3093\u3002",copy:"\u30A4\u30F3\u30DC\u30A4\u30B9\u3092\u30B3\u30D4\u30FC",copied:"\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F",copyFailed:"\u30B3\u30D4\u30FC\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F",browserWallet:"\u30D6\u30E9\u30A6\u30B6\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3067\u6255\u3046",browserWalletFailed:"\u30D6\u30E9\u30A6\u30B6\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3067\u306F\u652F\u6255\u308F\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002QR\u30B3\u30FC\u30C9\u3067\u3082\u652F\u6255\u3048\u307E\u3059\u3002",wallet:"\u30E9\u30A4\u30C8\u30CB\u30F3\u30B0\u30A6\u30A9\u30EC\u30C3\u30C8",defaultWallet:"\u6A19\u6E96\u306E\u30A6\u30A9\u30EC\u30C3\u30C8",otherWallet:"\u307B\u304B\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3092\u9078\u3076",openWallet:"\u30A6\u30A9\u30EC\u30C3\u30C8\u3092\u958B\u304F",sent:"\u652F\u6255\u3044\u307E\u3057\u305F\u3002Zap\u304C\u5C4A\u304F\u306E\u3092\u5F85\u3063\u3066\u3044\u307E\u3059...",arrived:"Zap\u304C\u5C4A\u304D\u307E\u3057\u305F",errors:{noPost:"Zap\u3059\u308B\u6295\u7A3F\u304C\u30EA\u30EC\u30FC\u306B\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",noRecipient:"\u3053\u306E\u30DA\u30FC\u30B8\u306B\u306FZap\u306E\u53D7\u53D6\u4EBA\u304C\u8A2D\u5B9A\u3055\u308C\u3066\u3044\u306A\u3044\u305F\u3081\u3001\u9001\u308A\u5148\u304C\u3042\u308A\u307E\u305B\u3093\u3002",relayUnreachable:"\u30EA\u30EC\u30FC\u306E\u60C5\u5831\u3092\u8AAD\u3081\u306A\u3044\u305F\u3081\u3001Zap\u306E\u9001\u308A\u5148\u304C\u5206\u304B\u308A\u307E\u305B\u3093\u3002",noRelayContact:"\u30EA\u30EC\u30FC\u304C\u7BA1\u7406\u8005\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u516C\u958B\u3057\u3066\u3044\u306A\u3044\u305F\u3081\u3001Zap\u306E\u9001\u308A\u5148\u304C\u3042\u308A\u307E\u305B\u3093\u3002",noProfile:"\u53D7\u53D6\u4EBA\u306E\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u304C\u30EA\u30EC\u30FC\u306B\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",noAddress:"\u53D7\u53D6\u4EBA\u304C\u30E9\u30A4\u30C8\u30CB\u30F3\u30B0\u30A2\u30C9\u30EC\u30B9\u3092\u8A2D\u5B9A\u3057\u3066\u3044\u306A\u3044\u305F\u3081\u3001Zap\u3092\u9001\u308C\u307E\u305B\u3093\u3002",walletUnreachable:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306B\u3064\u306A\u304C\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",zapsUnsupported:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306FZap\u306B\u5BFE\u5FDC\u3057\u3066\u3044\u307E\u305B\u3093\u3002",walletInvalid:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304B\u3089\u6B63\u3057\u3044\u5FDC\u7B54\u304C\u3042\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",walletRefused:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306B\u65AD\u3089\u308C\u307E\u3057\u305F\u3002",wrongAmount:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304B\u3089\u9055\u3046\u91D1\u984D\u306E\u30A4\u30F3\u30DC\u30A4\u30B9\u304C\u5C4A\u3044\u305F\u305F\u3081\u3001\u8868\u793A\u3057\u307E\u305B\u3093\u3002",notSigned:"\u7F72\u540D\u3055\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u8A66\u3059\u304B\u3001\u533F\u540D\u3067\u9001\u3063\u3066\u304F\u3060\u3055\u3044\u3002",badSignature:"Nostr\u306E\u62E1\u5F35\u6A5F\u80FD\u304B\u3089\u6B63\u3057\u3044\u7F72\u540D\u304C\u8FD4\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002"},unknownError:"\u3046\u307E\u304F\u3044\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u8A66\u3057\u3066\u304F\u3060\u3055\u3044\u3002"},_s={en:Ms,ja:Is};function De(t){let e=t?[t]:navigator.languages;for(let n of e){let i=n.toLowerCase().split("-")[0];if(i==="ja"||i==="en")return i}return"en"}var ee=t=>_s[t];function ut(t,e){if(t.length<=e)return t;let n=[...t];return n.length>e?`${n.slice(0,e-1).join("")}\u2026`:t}var Dt=(t,e,n)=>t.length>e?`${t.slice(0,e-n-1)}\u2026${t.slice(-n)}`:t;function pe(t,e){if(!(t instanceof T))return e.unknownError;let n=e.errors[t.code];return t.detail?`${n} (${t.detail})`:n}var T=class extends Error{code;detail;constructor(e,n){super(n?`${e}: ${n}`:e),this.code=e,this.detail=n}},Os=/^[0-9a-f]{64}$/i,Hs=/^([a-z0-9._+-]+)@([a-z0-9-]+(?:\.[a-z0-9-]+)+(?::\d+)?)$/i,zs=90,Us=50,Co=t=>Dt(t,zs,Us);function ni(t){let e=t.lud16?.match(Hs);if(e){let[n,i,o]=e;return{url:`https://${o}/.well-known/lnurlp/${encodeURIComponent(i.toLowerCase())}`,label:Co(n)}}if(t.lud06)try{let{prefix:n,words:i}=de.decode(t.lud06.toLowerCase(),2e3),o=new URL(new TextDecoder().decode(de.fromWords(i)));if(n==="lnurl"&&o.protocol==="https:")return{url:o.href,label:Co(o.host)}}catch{}}var Zs=t=>de.encode("lnurl",de.toWords(new TextEncoder().encode(t)),2e3),$s=300*1e3,ei=new Map;function Po(t){let e=ei.get(t.url);if(e&&e.expiresAt>Date.now())return e.provider;let n=Ds(t);return ei.set(t.url,{provider:n,expiresAt:Date.now()+$s}),n.catch(()=>ei.delete(t.url)),n}async function Ds(t){let e=await Bo(t.url),{callback:n,allowsNostr:i,nostrPubkey:o,minSendable:r,maxSendable:s,commentAllowed:a}=e;if(i!==!0||typeof o!="string"||!Os.test(o))throw new T("zapsUnsupported");if(typeof n!="string"||!Ws(n))throw new T("walletInvalid");return{label:t.label,lnurl:Zs(t.url),callback:n,nostrPubkey:o.toLowerCase(),minMsats:Number(r)||1e3,maxMsats:Number(s)||1/0,commentAllowed:Number(a)||0}}async function No(t,e,n){let i=new URL(t.callback);i.searchParams.set("amount",String(n)),i.searchParams.set("nostr",JSON.stringify(e)),i.searchParams.set("lnurl",t.lnurl);let o=e.content;o&&o.length<=t.commentAllowed&&i.searchParams.set("comment",o);let{pr:r}=await Bo(i.href);if(typeof r!="string")throw new T("walletInvalid");if(ii(r)!==n)throw new T("wrongAmount");return r}var qs=21e6*1e8*1e3;function ii(t){let e=Vs(t);return e!==void 0&&e<=qs?e:void 0}function Vs(t){let e=t.match(/^lnbc(\d+)([munp]?)1[02-9ac-hj-np-z]+$/i);if(!e)return;let n=BigInt(e[1]);switch(e[2].toLowerCase()){case"m":return Number(n*100000000n);case"u":return Number(n*100000n);case"n":return Number(n*100n);case"p":return n%10n===0n?Number(n/10n):void 0;default:return Number(n*100000000000n)}}function Ws(t){try{return new URL(t).protocol==="https:"}catch{return!1}}async function Bo(t){let e;try{e=await(await fetch(t,{signal:AbortSignal.timeout(15e3),credentials:"omit"})).json()}catch{throw new T("walletUnreachable")}if(!e||typeof e!="object")throw new T("walletInvalid");let n=e;if(n.status==="ERROR")throw new T("walletRefused",typeof n.reason=="string"?n.reason.slice(0,200):void 0);return n}var W=(t,e)=>t.tags.find(n=>n[0]===e)?.[1];var js=1440*60,qt=({signer:t,recipient:e},n)=>t===n.signer&&e===n.pubkey;function Mo(t){let{target:e,recipient:n,kind:i,msats:o,comment:r,relays:s,lnurl:a}=t,c=[["relays",...s],["amount",String(o)],["lnurl",a],["p",n]];return e.eventId&&c.push(["e",e.eventId]),e.address&&c.push(["a",e.address]),i!==void 0&&c.push(["k",String(i)]),{kind:9734,created_at:Math.floor(Date.now()/1e3),content:r,tags:c}}function Io(t){return Lo({...t,tags:[...t.tags,["anon"]]},Ro())}async function _o(t,e,n){let i;try{i=await(e?e.signEvent(t,n):window.nostr?.signEvent(t))}catch{}if(!i)throw new T("notSigned");let{id:o,pubkey:r,created_at:s,kind:a,tags:c,content:l,sig:h}=i,u={id:o,pubkey:r,created_at:s,kind:a,tags:c,content:l,sig:h};if(!(a===t.kind&&l===t.content&&JSON.stringify(c)===JSON.stringify(t.tags))||!Qn(u))throw new T("badSignature");if(e&&r!==e.pubkey)throw new T("notSigned");return u}function Oo(t,e){if(t.kind!==9735||t.created_at>Date.now()/1e3+js)return;let n=W(t,"bolt11"),i=W(t,"description");if(!n||!i)return;let o=Fs(i);if(!o)return;let r=ii(n),s=W(o,"amount");if(!r||s!==void 0&&Number(s)!==r)return;let a=W(o,"e"),c=W(o,"a");if(e.type==="profile"&&W(o,"p")===e.pubkey||e.type==="event"&&a===e.eventId||e.address!==void 0&&c===e.address)return{id:t.id,createdAt:t.created_at,signer:t.pubkey,recipient:W(o,"p"),sender:o.tags.some(h=>h[0]==="anon")?void 0:o.pubkey,comment:o.content.trim(),msats:r,invoice:n.toLowerCase(),zappedEventId:a,zappedAddress:c}}function Fs(t){let e=t.replace(/[\u0000-\u001f]/g,n=>`\\u${n.charCodeAt(0).toString(16).padStart(4,"0")}`);for(let n of new Set([t,e]))try{let i=JSON.parse(n),o=typeof i=="string"?JSON.parse(i):i;if(o.kind===9734&&Qn(o))return o}catch{}}function Ho(t){let e=t.tags.filter(i=>i[0]==="zap"&&/^[0-9a-f]{64}$/.test(i[1]??"")),n=e.some(i=>i[3]);return e.filter(i=>!n||Number(i[3])>0).map(i=>({pubkey:i[1],relay:i[2]||void 0}))}var Ks=600,qe=class{#e;#n;#t;#i;#a;#o=new Set;#l=new AbortController;#r=Math.floor(Date.now()/1e3);#s=1/0;#h=!1;#c;#f;constructor(e,n,i,o){this.#e=e,this.#n=n.then(r=>this.#t=r),this.#n.catch(()=>{}),this.#i=[{relays:i,hasAnswered:!1,isDone:!1}],this.#a=o}get#u(){return this.#i.flatMap(({relays:e})=>e)}addRelays(e){let n=this.#u,i=e.filter(r=>!n.includes(r));if(i.length===0||this.#l.signal.aborted)return!1;let o={relays:i,hasAnswered:!1,isDone:!1};return this.#i.push(o),this.#h&&this.#t&&this.#p(o,this.#t),this.#c&&this.listen(),!0}async loadMore(){this.#h=!0;let e=await this.#n,n=({until:i=1/0})=>i;for(;;){let i=this.#i.filter(({isDone:l})=>!l);if(i.length===0)return"end";let o=Math.max(...i.map(n));if(o<this.#s)return this.#s=o,"more";let r=i.filter(l=>n(l)===o),s=l=>Promise.all(l.map(h=>h.loading??this.#p(h,e))),a=await s(r),c=r.filter((l,h)=>!a[h]);if(c.length>0&&c.length===r.length){let l=await s(i.filter(f=>!r.includes(f))),h=c.some(({hasAnswered:f})=>f),u=this.#i.some(({hasAnswered:f})=>f);if(!l.some(Boolean)&&(h||!u))return"unreachable"}if(this.#l.signal.aborted)return"end";for(let l of c)l.isDone=!0}}#p(e,n){return e.loading=this.#m(e,n).finally(()=>e.loading=void 0),e.loading}async#m(e,{receiptFilter:n}){let{relays:i,until:o}=e,r=new Map,s=!1;if(!await this.#e.collect(i,{...n,limit:20,until:o},l=>{r.set(l.id,l.created_at),s=this.#d(l)||s},{timeoutMs:8e3,signal:this.#l.signal}))return!1;if(e.hasAnswered=!0,r.size<20)return e.isDone=!0,!0;let c=[...r.values()].sort((l,h)=>h-l)[19];return e.until=s||c!==o?c:c-1,!0}listen({reconnect:e=!1}={}){if(this.#l.signal.aborted)return;if(!this.#t){this.#n.then(()=>this.listen()).catch(()=>{});return}this.#c?.(),e&&!this.#i.some(({loading:i})=>i)&&this.#e.disconnect(this.#u);let n=this.#f?{kinds:[9735],"#p":[this.#f]}:this.#t.receiptFilter;this.#c=this.#e.subscribe(this.#u,{...n,since:this.#r-Ks},i=>this.#d(i))}expectFrom(e){e!==this.#f&&(this.#f=e,this.listen())}close(){this.#l.abort(),this.#c?.()}#d(e){if(!this.#t||this.#l.signal.aborted||this.#o.has(e.id))return!1;this.#o.add(e.id);let n=Oo(e,this.#t);if(!n)return!0;let i=`${n.signer} ${n.invoice}`;return this.#o.has(i)||this.#a(n),this.#o.add(i),!0}};async function zo(t,e,n,i){return n.length===0||!await Ys(t,e,n,i)?J:n.some(o=>J.includes(o))?n:[...n,J[0]]}function Ys(t,e,n,i){let o={kinds:[9735],"#p":[e],limit:1};return new Promise(r=>{let s=n.map(async a=>{await t.collect([a],o,()=>{},{timeoutMs:3e3,signal:i})&&r(!0)});Promise.all(s).then(()=>r(!1))})}var id=new TextDecoder("utf-8"),Xs=new TextEncoder;function We(t){try{t.indexOf("://")===-1&&(t="wss://"+t);let e=new URL(t);return e.protocol==="http:"?e.protocol="ws:":e.protocol==="https:"&&(e.protocol="wss:"),e.pathname=e.pathname.replace(/\/+/g,"/"),e.pathname.endsWith("/")&&(e.pathname=e.pathname.slice(0,-1)),(e.port==="80"&&e.protocol==="ws:"||e.port==="443"&&e.protocol==="wss:")&&(e.port=""),e.searchParams.sort(),e.hash="",e.toString()}catch{throw new Error(`Invalid URL: ${t}`)}}function Js(t){if(t.length!==64)return!1;for(let e=0;e<64;e++){let n=t.charCodeAt(e);if(isNaN(n)||n<48||n>102||n>57&&n<97)return!1}return!0}var Ve=Symbol("verified"),Qs=t=>t instanceof Object;function ea(t){if(!Qs(t)||typeof t.kind!="number"||typeof t.content!="string"||typeof t.created_at!="number"||typeof t.pubkey!="string"||!Js(t.pubkey)||!Array.isArray(t.tags))return!1;for(let e=0;e<t.tags.length;e++){let n=t.tags[e];if(!Array.isArray(n))return!1;for(let i=0;i<n.length;i++)if(typeof n[i]!="string")return!1}return!0}var ta=class{generateSecretKey(){return Q.utils.randomSecretKey()}getPublicKey(t){return M(Q.getPublicKey(t))}finalizeEvent(t,e){let n=t;return n.pubkey=M(Q.getPublicKey(e)),n.id=ri(n),n.sig=M(Q.sign(_(ri(n)),e)),n[Ve]=!0,n}verifyEvent(t){if(typeof t[Ve]=="boolean")return t[Ve];try{let e=ri(t);if(e!==t.id)return t[Ve]=!1,!1;let n=Q.verify(_(t.sig),_(e),_(t.pubkey));return t[Ve]=n,n}catch{return t[Ve]=!1,!1}}};function na(t){if(!ea(t))throw new Error("can't serialize event with wrong or missing properties");return JSON.stringify([0,t.pubkey,t.created_at,t.kind,t.tags,t.content])}function ri(t){let e=Te(Xs.encode(na(t)));return M(e)}var Vt=new ta,rd=Vt.generateSecretKey,sd=Vt.getPublicKey,ad=Vt.finalizeEvent,ia=Vt.verifyEvent,oa=22242;function ra(t,e){if(t.ids&&t.ids.indexOf(e.id)===-1||t.kinds&&t.kinds.indexOf(e.kind)===-1||t.authors&&t.authors.indexOf(e.pubkey)===-1)return!1;for(let n in t)if(n[0]==="#"){let i=n.slice(1),o=t[`#${i}`];if(o&&!e.tags.find(([r,s])=>r===n.slice(1)&&o.indexOf(s)!==-1))return!1}return!(t.since&&e.created_at<t.since||t.until&&e.created_at>t.until)}function sa(t,e){for(let n=0;n<t.length;n++)if(ra(t[n],e))return!0;return!1}function aa(t,e){let n=e.length+3,i=t.indexOf(`"${e}":`)+n,o=t.slice(i).indexOf('"')+i+1;return t.slice(o,o+64)}function ca(t){let e=t.slice(0,22).indexOf('"EVENT"');if(e===-1)return null;let n=t.slice(e+7+1).indexOf('"');if(n===-1)return null;let i=e+7+1+n,o=t.slice(i+1,80).indexOf('"');if(o===-1)return null;let r=i+1+o;return t.slice(i+1,r)}function la(t,e){return{kind:oa,created_at:Math.floor(Date.now()/1e3),tags:[["relay",t],["challenge",e]],content:""}}var si=class extends Error{constructor(t,e){super(`Tried to send message '${t} on a closed connection to ${e}.`),this.name="SendingOnClosedConnection"}},Uo=class{url;_connected=!1;onclose=null;onnotice=t=>console.debug(`NOTICE from ${this.url}: ${t}`);onauth;baseEoseTimeout=4400;publishTimeout=4400;pingFrequency=29e3;pingTimeout=2e4;resubscribeBackoff=[1e4,1e4,1e4,2e4,2e4,3e4,6e4];openSubs=new Map;enablePing;enableReconnect;idleTimeout=0;idleSince=Date.now();ongoingOperations=0;reconnectTimeoutHandle;pingIntervalHandle;reconnectAttempts=0;skipReconnection=!1;idleTimeoutHandle;connectionPromise;openCountRequests=new Map;openEventPublishes=new Map;ws;challenge;authPromise;serial=0;verifyEvent;_WebSocket;constructor(t,e){this.url=We(t),this.verifyEvent=e.verifyEvent,this._WebSocket=e.websocketImplementation||WebSocket,this.enablePing=e.enablePing,this.enableReconnect=e.enableReconnect||!1,e.idleTimeout&&(this.idleTimeout=e.idleTimeout)}static async connect(t,e){let n=new Uo(t,e);return await n.connect(e),n}closeAllSubscriptions(t){for(let[e,n]of this.openSubs)n.close(t);this.openSubs.clear();for(let[e,n]of this.openEventPublishes)n.reject(new Error(t));this.openEventPublishes.clear();for(let[e,n]of this.openCountRequests)n.reject(new Error(t));this.openCountRequests.clear()}get connected(){return this._connected}clearIdleTimeout(){this.idleTimeoutHandle&&(clearTimeout(this.idleTimeoutHandle),this.idleTimeoutHandle=void 0)}scheduleIdleClose(){this.clearIdleTimeout(),this.idleTimeout>0&&(this.idleTimeoutHandle=setTimeout(()=>{this.ongoingOperations===0&&this.idleSince&&this.close()},this.idleTimeout))}async reconnect(){let t=this.resubscribeBackoff[Math.min(this.reconnectAttempts,this.resubscribeBackoff.length-1)];this.reconnectAttempts++,this.reconnectTimeoutHandle=setTimeout(async()=>{try{await this.connect()}catch{}},t)}handleHardClose(t){this.ws&&(this.ws.onopen=null,this.ws.onerror=null,this.ws.onclose=null),this.pingIntervalHandle&&(clearInterval(this.pingIntervalHandle),this.pingIntervalHandle=void 0),this._connected=!1,this.connectionPromise=void 0,this.idleSince=void 0,this.clearIdleTimeout(),this.enableReconnect&&!this.skipReconnection?this.reconnect():(this.onclose?.(),this.closeAllSubscriptions(t))}async connect(t){let e;return this.connectionPromise?this.connectionPromise:(this.challenge=void 0,this.authPromise=void 0,this.skipReconnection=!1,this.connectionPromise=new Promise((n,i)=>{t?.timeout&&(e=setTimeout(()=>{i("connection timed out"),this.connectionPromise=void 0,this.reconnectAttempts===0&&(this.skipReconnection=!0),this.ws?.close?.(),this.handleHardClose("relay connection timed out")},t.timeout)),t?.abort&&(t.abort.onabort=i);try{this.ws=new this._WebSocket(this.url)}catch(o){clearTimeout(e),i(o);return}this.ws.onopen=()=>{this.reconnectTimeoutHandle&&(clearTimeout(this.reconnectTimeoutHandle),this.reconnectTimeoutHandle=void 0),clearTimeout(e),this._connected=!0;let o=this.reconnectAttempts>0;this.reconnectAttempts=0;for(let r of this.openSubs.values()){r.eosed=!1;let s=o?r.lastEmitted:void 0,a;if(s!==void 0){a=r.filters.map(l=>l.since),r.filters=r.filters.map(l=>({...l}));let c=Math.min(Math.floor(Date.now()/1e3),s);for(let l of r.filters)l.since=c}if(r.fire(),a)for(let c=0;c<r.filters.length;c++){let l=a[c];l===void 0?delete r.filters[c].since:r.filters[c].since=l}}this.enablePing&&(this.pingIntervalHandle=setInterval(()=>this.pingpong(),this.pingFrequency)),n()},this.ws.onerror=()=>{clearTimeout(e),i("connection failed"),this.connectionPromise=void 0,this.reconnectAttempts===0&&(this.skipReconnection=!0),this.ws?.close?.(),this.handleHardClose("relay connection failed")},this.ws.onclose=o=>{clearTimeout(e),i(o.message||"websocket closed"),this.handleHardClose("relay connection closed")},this.ws.onmessage=this._onmessage.bind(this)}),this.connectionPromise)}waitForPingPong(){return new Promise(t=>{this.ws.once("pong",()=>t(!0)),this.ws.ping()})}waitForDummyReq(){return new Promise((t,e)=>{if(!this.connectionPromise)return e(new Error(`no connection to ${this.url}, can't ping`));try{let n=this.subscribe([{ids:["aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"],limit:1}],{label:"<forced-ping>",oneose:()=>{t(!0),n.close()},onclose(){t(!0)},eoseTimeout:this.pingTimeout+1e3})}catch(n){e(n)}})}async pingpong(){this.ws?.readyState===1&&(await Promise.any([this.ws&&this.ws.ping&&this.ws.once?this.waitForPingPong():this.waitForDummyReq(),new Promise(e=>setTimeout(()=>e(!1),this.pingTimeout))])||this.ws?.readyState===this._WebSocket.OPEN&&this.ws?.close())}async send(t){if(!this.connectionPromise)throw new si(t,this.url);this.connectionPromise.then(()=>{this.ws?.send(t)})}async auth(t){let e=this.challenge;if(!e)throw new Error("can't perform auth, no challenge was received");if(this.authPromise)return this.authPromise;let n=new Promise(async(i,o)=>{try{let r=await t(la(this.url,e)),s=setTimeout(()=>{let a=this.openEventPublishes.get(r.id);a&&(a.reject(new Error("auth timed out")),this.openEventPublishes.delete(r.id))},this.publishTimeout);this.openEventPublishes.set(r.id,{resolve:i,reject:o,timeout:s});try{await this.send('["AUTH",'+JSON.stringify(r)+"]")}catch(a){throw clearTimeout(s),this.openEventPublishes.delete(r.id),a}}catch(r){o(r)}});return n.catch(()=>{this.authPromise===n&&(this.authPromise=void 0)}),this.authPromise=n,n}async publish(t){this.idleSince=void 0,this.clearIdleTimeout(),this.ongoingOperations++;let e=new Promise((n,i)=>{let o=setTimeout(()=>{let r=this.openEventPublishes.get(t.id);r&&(r.reject(new Error("publish timed out")),this.openEventPublishes.delete(t.id))},this.publishTimeout);this.openEventPublishes.set(t.id,{resolve:n,reject:i,timeout:o})});try{await this.send('["EVENT",'+JSON.stringify(t)+"]")}catch(n){let i=this.openEventPublishes.get(t.id);i&&(i.reject(n),this.openEventPublishes.delete(t.id))}return this.ongoingOperations--,this.ongoingOperations===0&&(this.idleSince=Date.now(),this.scheduleIdleClose()),e}async count(t,e){return(await this.countWithHLL(t,e)).count}async countWithHLL(t,e){this.serial++;let n=e?.id||"count:"+this.serial,i=new Promise((o,r)=>{this.openCountRequests.set(n,{resolve:o,reject:r})});try{await this.send('["COUNT","'+n+'",'+JSON.stringify(t).substring(1))}catch(o){let r=this.openCountRequests.get(n);r&&(r.reject(o),this.openCountRequests.delete(n))}return i}subscribe(t,e){e.label!=="<forced-ping>"&&(this.idleSince=void 0,this.clearIdleTimeout(),this.ongoingOperations++);let n=this.prepareSubscription(t,e);return n.fire(),e.abort&&(e.abort.onabort=()=>n.close(String(e.abort.reason||"<aborted>"))),n}prepareSubscription(t,e){this.serial++;let n=e.id||(e.label?e.label+":":"sub:")+this.serial,i=new da(this,n,t,e);return this.openSubs.set(n,i),i}close(){this.skipReconnection=!0,this.reconnectTimeoutHandle&&(clearTimeout(this.reconnectTimeoutHandle),this.reconnectTimeoutHandle=void 0),this.pingIntervalHandle&&(clearInterval(this.pingIntervalHandle),this.pingIntervalHandle=void 0),this.closeAllSubscriptions("relay connection closed by us"),this._connected=!1,this.connectionPromise=void 0,this.idleSince=void 0,this.clearIdleTimeout(),this.onclose?.(),this.ws&&(this.ws.onopen=null,this.ws.onerror=null,this.ws.onclose=null,this.ws.readyState!==this._WebSocket.CLOSING&&this.ws.readyState!==this._WebSocket.CLOSED&&this.ws.close())}_onmessage(t){let e=t.data;if(!e)return;let n=ca(e);if(n){let i=this.openSubs.get(n);if(!i)return;let o=aa(e,"id"),r=i.alreadyHaveEvent?.(o);if(i.receivedEvent?.(this,o),r)return}try{let i=JSON.parse(e);switch(i[0]){case"EVENT":{let o=this.openSubs.get(i[1]),r=i[2];sa(o.filters,r)&&this.verifyEvent(r,this.url)?((!o.lastEmitted||o.lastEmitted<r.created_at)&&(o.lastEmitted=r.created_at),o.onevent(r)):o.oninvalidevent?.(r);return}case"COUNT":{let o=i[1],r=i[2],s=this.openCountRequests.get(o);s&&(s.resolve(r),this.openCountRequests.delete(o));return}case"EOSE":{let o=this.openSubs.get(i[1]);if(!o)return;o.receivedEose();return}case"OK":{let o=i[1],r=i[2],s=i[3],a=this.openEventPublishes.get(o);a&&(clearTimeout(a.timeout),r?a.resolve(s):a.reject(new Error(s)),this.openEventPublishes.delete(o));return}case"CLOSED":{let o=i[1],r=this.openSubs.get(o);if(!r){let s=this.openCountRequests.get(o);s&&(s.reject(new Error(i[2])),this.openCountRequests.delete(o));return}r.closed=!0,r.close(i[2]);return}case"NOTICE":{this.onnotice(i[1]);return}case"AUTH":{this.challenge=i[1],this.onauth&&this.auth(this.onauth).catch(o=>{o instanceof si||console.warn("automatic auth failed:",o)});return}default:{this.openSubs.get(i[1])?.oncustom?.(i);return}}}catch(i){try{let[o,r,s]=JSON.parse(e);console.warn(`[nostr] relay ${this.url} error processing message:`,i,s)}catch{console.warn(`[nostr] relay ${this.url} error processing message:`,i)}return}}},da=class{relay;id;lastEmitted;closed=!1;eosed=!1;filters;alreadyHaveEvent;receivedEvent;onevent;oninvalidevent;oneose;onclose;oncustom;eoseTimeout;eoseTimeoutHandle;constructor(t,e,n,i){if(n.length===0)throw new Error("subscription can't be created with zero filters");this.relay=t,this.filters=n,this.id=e,this.alreadyHaveEvent=i.alreadyHaveEvent,this.receivedEvent=i.receivedEvent,this.eoseTimeout=i.eoseTimeout||t.baseEoseTimeout,this.oneose=i.oneose,this.onclose=i.onclose,this.oninvalidevent=i.oninvalidevent,this.onevent=i.onevent||(o=>{console.warn(`onevent() callback not defined for subscription '${this.id}' in relay ${this.relay.url}. event received:`,o)})}fire(){this.relay.send('["REQ","'+this.id+'",'+JSON.stringify(this.filters).substring(1)).catch(()=>{clearTimeout(this.eoseTimeoutHandle),this.close("relay connection closed")}),this.eoseTimeoutHandle=setTimeout(this.receivedEose.bind(this),this.eoseTimeout)}receivedEose(){this.eosed||(clearTimeout(this.eoseTimeoutHandle),this.eosed=!0,this.oneose?.())}close(t="closed by caller"){!this.closed&&this.relay.connected&&(this.relay.send('["CLOSE",'+JSON.stringify(this.id)+"]").catch(e=>{e instanceof si||console.warn("sending CLOSE failed:",e)}),this.closed=!0),this.relay.openSubs.delete(this.id),this.id.startsWith("<forced-ping>")||(this.relay.ongoingOperations--,this.relay.ongoingOperations===0&&(this.relay.idleSince=Date.now(),this.relay.scheduleIdleClose())),this.onclose?.(t)}},me=256,ha=me*2,cd=new TextEncoder;function ua(t,e){switch(e){case"reactions":return{"#e":[t],kinds:[7]};case"reposts":return{"#e":[t],kinds:[6]};case"quotes":return{"#q":[t],kinds:[1,1111]};case"replies":return{"#e":[t],kinds:[1]};case"comments":return{"#E":[t],kinds:[1111]};case"followers":return{"#p":[t],kinds:[3]}}}function fa(){return new Uint8Array(me)}function pa(t){if(t.length!==ha||!/^[0-9a-f]+$/.test(t))return;let e=new Uint8Array(me);for(let n=0;n<me;n++)e[n]=parseInt(t.slice(n*2,n*2+2),16);return e}function ma(t){if(t.length!==me)throw new Error(`invalid number of registers ${t.length}`);let e="";for(let n=0;n<me;n++)e+=t[n].toString(16).padStart(2,"0");return e}function ga(t,e){if(t.length===0&&(t=fa()),t.length!==me)throw new Error(`invalid number of registers ${t.length}`);if(e.length!==me)throw new Error(`invalid number of registers ${e.length}`);for(let n=0;n<me;n++)e[n]>t[n]&&(t[n]=e[n]);return t}var ba=class{relays=new Map;seenOn=new Map;trackRelays=!1;verifyEvent;enablePing;enableReconnect;idleTimeout=2e4;automaticallyAuth;onRelayConnectionFailure;onRelayConnectionSuccess;allowConnectingToRelay;maxWaitForConnection;_WebSocket;constructor(t){this.verifyEvent=t.verifyEvent,this._WebSocket=t.websocketImplementation,this.enablePing=t.enablePing,this.enableReconnect=t.enableReconnect||!1,t.idleTimeout&&(this.idleTimeout=t.idleTimeout),this.automaticallyAuth=t.automaticallyAuth,this.onRelayConnectionFailure=t.onRelayConnectionFailure,this.onRelayConnectionSuccess=t.onRelayConnectionSuccess,this.allowConnectingToRelay=t.allowConnectingToRelay,this.maxWaitForConnection=t.maxWaitForConnection||3e3}async ensureRelay(t,e){t=We(t);let n=this.relays.get(t);if(n||(n=new Uo(t,{verifyEvent:this.verifyEvent,websocketImplementation:this._WebSocket,enablePing:this.enablePing,enableReconnect:this.enableReconnect,idleTimeout:this.idleTimeout}),n.onclose=()=>{this.relays.delete(t)},this.relays.set(t,n)),this.automaticallyAuth){let i=this.automaticallyAuth(t);i&&(n.onauth=i)}try{await n.connect({timeout:e?.connectionTimeout,abort:e?.abort})}catch(i){throw this.relays.delete(t),i}return n}close(t){t.map(We).forEach(e=>{this.relays.get(e)?.close(),this.relays.delete(e)})}subscribe(t,e,n){let i=[],o=[];for(let r=0;r<t.length;r++){let s=We(t[r]);i.find(a=>a.url===s)||o.indexOf(s)===-1&&(o.push(s),i.push({url:s,filter:e}))}return this.subscribeMap(i,n)}subscribeMany(t,e,n){return this.subscribe(t,e,n)}subscribeMap(t,e){let n=new Map;for(let p of t){let{url:m,filter:b}=p;n.has(m)||n.set(m,[]),n.get(m).push(b)}let i=Array.from(n.entries()).map(([p,m])=>({url:p,filters:m}));this.trackRelays&&(e.receivedEvent=(p,m)=>{let b=this.seenOn.get(m);b||(b=new Set,this.seenOn.set(m,b)),b.add(p)});let o=new Set,r=[],s=[],a=p=>{s[p]||(s[p]=!0,s.filter(m=>m).length===i.length&&(e.oneose?.(),a=()=>{}))},c=[],l=(p,m,b)=>{c[p]||(a(p),c[p]={url:m,reason:b},c.filter(y=>y).length===i.length&&(e.onclose?.(c),l=()=>{}))},h=p=>e.alreadyHaveEvent?.(p)?!0:o.has(p),u=function(p){o.add(p.id),e.onevent?.call(this,p)},f=Promise.all(i.map(async({url:p,filters:m},b)=>{if(this.allowConnectingToRelay?.(p,["read",m])===!1){l(b,p,"connection skipped by allowConnectingToRelay");return}let y;try{y=await this.ensureRelay(p,{connectionTimeout:this.maxWaitForConnection<(e.maxWait||0)?Math.max(e.maxWait*.8,e.maxWait-1e3):this.maxWaitForConnection,abort:e.abort})}catch(L){this.onRelayConnectionFailure?.(p),l(b,p,L?.message||String(L));return}this.onRelayConnectionSuccess?.(p);let I=y.subscribe(m,{...e,oneose:()=>a(b),onclose:L=>{L.startsWith("auth-required: ")&&e.onauth?y.auth(e.onauth).then(()=>{y.subscribe(m,{...e,oneose:()=>a(b),onclose:q=>{l(b,p,q)},onevent:e.onevent&&u,alreadyHaveEvent:h,eoseTimeout:e.maxWait,abort:e.abort})}).catch(q=>{l(b,p,`auth was required and attempted, but failed with: ${q}`)}):l(b,p,L)},onevent:e.onevent&&u,alreadyHaveEvent:h,eoseTimeout:e.maxWait,abort:e.abort});r.push(I)}));return{async close(p){await f,r.forEach(m=>{m.close(p)})}}}subscribeEose(t,e,n){let i;return i=this.subscribe(t,e,{...n,oneose(){let o="closed automatically on eose";i?i.close(o):n.onclose?.(t.map(r=>({url:r,reason:o})))}}),i}subscribeManyEose(t,e,n){return this.subscribeEose(t,e,n)}async querySync(t,e,n){return new Promise(async i=>{let o=[];this.subscribeEose(t,e,{...n,onevent(r){o.push(r)},onclose(r){i(o)}})})}async get(t,e,n){e.limit=1;let i=await this.querySync(t,e,n);return i.sort((o,r)=>r.created_at-o.created_at),i[0]||null}async countMany(t,e,n,i){let o=ua(e,n),r=[];for(let l=0;l<t.length;l++){let h=We(t[l]);r.indexOf(h)===-1&&r.push(h)}let s=await Promise.all(r.map(async l=>{if(this.allowConnectingToRelay?.(l,["read",[o]])===!1)return null;let h;try{h=await this.ensureRelay(l,{connectionTimeout:this.maxWaitForConnection<(i?.maxWait||0)?Math.max(i.maxWait*.8,i.maxWait-1e3):this.maxWaitForConnection,abort:i?.abort})}catch{return this.onRelayConnectionFailure?.(l),null}return this.onRelayConnectionSuccess?.(l),h.countWithHLL([o],{id:i?.id}).catch(()=>null)})),a=0,c;for(let l of s){if(!l||(l.count>a&&(a=l.count),!l.hll||l.hll.length!==512))continue;let h=pa(l.hll);h&&(c=ga(c||new Uint8Array(0),h))}return c?{count:a,hll:ma(c)}:{count:a}}publish(t,e,n){return t.map(We).map(async(i,o,r)=>{if(r.indexOf(i)!==o)return Promise.reject("duplicate url");if(this.allowConnectingToRelay?.(i,["write",e])===!1)return Promise.reject("connection skipped by allowConnectingToRelay");let s;try{s=await this.ensureRelay(i,{connectionTimeout:this.maxWaitForConnection<(n?.maxWait||0)?Math.max(n.maxWait*.8,n.maxWait-1e3):this.maxWaitForConnection,abort:n?.abort})}catch(a){return this.onRelayConnectionFailure?.(i),Promise.reject("connection failure: "+String(a))}return s.publish(e).catch(async a=>{if(a instanceof Error&&a.message.startsWith("auth-required: ")&&n?.onauth)return await s.auth(n.onauth),s.publish(e);throw a}).then(a=>{if(this.trackRelays){let c=this.seenOn.get(e.id);c||(c=new Set,this.seenOn.set(e.id,c)),c.add(s)}return a})})}listConnectionStatus(){let t=new Map;return this.relays.forEach((e,n)=>t.set(n,e.connected)),t}destroy(){this.relays.forEach(t=>t.close()),this.relays=new Map}pruneIdleRelays(t=1e4){let e=[];for(let[n,i]of this.relays)i.idleSince&&Date.now()-i.idleSince>=t&&(this.relays.delete(n),e.push(n),i.close());return e}},Zo;try{Zo=WebSocket}catch{}var $o=class extends ba{constructor(t){super({verifyEvent:ia,websocketImplementation:Zo,maxWaitForConnection:3e3,...t})}};function Do(){let t=new $o;return{collect(e,n,i,{timeoutMs:o,signal:r}){return e.length===0||r?.aborted?Promise.resolve(!1):new Promise(s=>{let a=new Set,c=[],l=0,h=!1,u=!1,f=b=>{if(!u){u=!0,clearTimeout(m),r?.removeEventListener("abort",p);for(let y of c)y.close();s(b)}},p=()=>f(!0),m=setTimeout(()=>f(h),o);r?.addEventListener("abort",p);for(let b of e){let y=!1;l++;let I=t.subscribe([b],n,{maxWait:o,alreadyHaveEvent:L=>a.has(L),onevent:L=>{u||(a.add(L.id),h=!0,i(L))},oneose:()=>queueMicrotask(()=>{h||=!y,--l===0&&f(h)}),onclose:()=>y=!0});c.push(I)}})},subscribe(e,n,i){let o=!1,r=t.subscribe(e,n,{onevent:s=>{o||i(s)}});return()=>{o=!0,r.close()}},disconnect(e){t.close(e)}}}var ya=/^(localhost|.*\.(local|localhost|onion)|127\..*|10\..*|192\.168\..*|169\.254\..*|172\.(1[6-9]|2\d|3[01])\..*|\[.*\])$/;function z(t,{publicOnly:e=!1}={}){let n=new Set;for(let i of t){let o;try{o=new URL(i.trim())}catch{continue}o.protocol!=="wss:"&&(e||o.protocol!=="ws:")||e&&ya.test(o.hostname)||(o.hash="",n.add(o.pathname==="/"&&!o.search?o.origin:o.href))}return[...n]}var wa=50,xa=200,va=300*1e3,Ea=200,ka=5,Sa=12,Aa=4;function Ce(t,e){return e?t.created_at!==e.created_at?t.created_at>e.created_at:t.id<e.id:!0}function Ta(t){let e={};try{let o=JSON.parse(t.content);o&&typeof o=="object"&&(e=o)}catch{}let n=o=>{let r=e[o];return typeof r=="string"&&r.trim()?r.trim():void 0},i=n("display_name")??n("name");return{name:i&&ut(i.replace(/\s+/g," "),Ea),picture:n("picture"),nip05:n("nip05"),lud16:n("lud16"),lud06:n("lud06")}}var Pe=t=>qo(t,"read").slice(0,ka),Ft=t=>qo(t,"write").slice(0,Aa),qo=(t,e)=>z(t.tags.filter(([n,i,o])=>n==="r"&&i&&o!==e).map(([,n])=>n),{publicOnly:!0});async function Vo(t,e,n,i){let o;return await t.collect(z(n),{kinds:[10002],authors:[e]},r=>{Ce(r,o)&&(o=r)},i),o}var Wt=class{#e=new Map;add(e,n){let i=this.#e.get(e)??new Set;return this.#e.set(e,i.add(n)),()=>{i.delete(n),i.size===0&&this.#e.get(e)===i&&this.#e.delete(e)}}call(e,n){for(let i of[...this.#e.get(e)??[]])i(n)}},jt=class{#e;#n=new Map;#t=new Map;#i=new Wt;#a=new Wt;#o=new Map;#l=new Map;#r;constructor(e){this.#e=e}get(e){return this.#n.get(e)?.profile}watch(e,n){let i=this.#i.add(e,n),o=this.get(e);return o&&n(o),i}watchRelayList(e,n){let i=this.#a.add(e,n),o=this.#t.get(e);return o&&n(o),i}load(e,n=[],{force:i=!1}={}){let o=this.#o.get(e);if(o)return o;if(!i&&Date.now()-(this.#l.get(e)??-1/0)<va)return Promise.resolve();let r=this.#r??=this.#s();r.pubkeys.add(e);for(let a of n)r.relays.add(a);let s=r.settled.finally(()=>{this.#o.delete(e),this.#l.set(e,Date.now())});return this.#o.set(e,s),s}#s(){let e={pubkeys:new Set,relays:new Set,settled:Promise.resolve()};return e.settled=new Promise(n=>setTimeout(n,wa)).then(()=>(this.#r=void 0,this.#h([...e.pubkeys],z([...Pt,...e.relays])))),e}async#h(e,n){let i=new Set,o=new Set,r=[],s,a=()=>{s=void 0;let c=new Map;for(let h of e){let u=this.#t.get(h);for(let f of u?Pe(u):[])n.includes(f)||i.has(`${f} ${h}`)||c.set(f,[...c.get(f)??[],h])}let l=[...c].sort((h,u)=>u[1].length-h[1].length);for(let[h,u]of l)if(!(!o.has(h)&&o.size>=Sa)){o.add(h);for(let f of u)i.add(`${h} ${f}`);r.push(this.#e.collect([h],{kinds:[0,10002],authors:u},f=>this.#c(f),{timeoutMs:8e3}))}};await this.#e.collect(n,{kinds:[0,10002],authors:e},c=>{this.#c(c),c.kind===10002&&(s??=setTimeout(a,xa))},{timeoutMs:8e3}),clearTimeout(s),a(),await Promise.all(r)}#c(e){if(e.kind===10002){if(!Ce(e,this.#t.get(e.pubkey)))return;this.#t.set(e.pubkey,e),this.#a.call(e.pubkey,e);return}if(e.kind!==0||!Ce(e,this.#n.get(e.pubkey)?.event))return;let n=Ta(e);this.#n.set(e.pubkey,{event:e,profile:n}),this.#i.call(e.pubkey,n)}};var Ra=39735;function je(t,e){let n=t.trim().replace(/^nostr:/i,"");if(/^https?:/i.test(n)){if(!e)throw new T("noRecipient");return Wo("page",Na(n),e)}if(/^wss?:/i.test(n)){if(!e)throw new Error("The recipient of a relay has to be looked up first");return Wo("relay",li(n),e)}let i=Fi(n),o={label:ge(n),link:`https://njump.me/${n}`},r=[9735];switch(i.type){case"npub":case"nprofile":{let s=i.type==="npub"?i.data:i.data.pubkey,a=i.type==="npub"?[]:i.data.relays??[],c={...o,type:"profile",pubkey:s,relayHints:a};if(!e||e===s)return{...c,receiptFilter:{kinds:r,"#p":[s]}};let l=`0:${s}:`;return{...c,address:l,receiptFilter:{kinds:r,"#a":[l]}}}case"note":return{...o,type:"event",eventId:i.data,relayHints:[],receiptFilter:{kinds:r,"#e":[i.data]}};case"nevent":{let{id:s,author:a,kind:c,relays:l=[]}=i.data;return{...o,type:"event",eventId:s,pubkey:a,kind:c,relayHints:l,receiptFilter:{kinds:r,"#e":[s]}}}case"naddr":{let{kind:s,pubkey:a,identifier:c,relays:l=[]}=i.data,h=`${s}:${a}:${c}`;return{...o,type:"address",pubkey:a,address:h,kind:s,relayHints:l,receiptFilter:{kinds:r,"#a":[h]}}}default:throw new Error(`Unsupported identifier: ${i.type}`)}}function Wo(t,e,n){let i=`${Ra}:${n}:${e}`;return{...ai(e),type:t,pubkey:n,address:i,url:e,relayHints:[],receiptFilter:{kinds:[9735],"#a":[i]}}}var La=36,Ca=24,ai=t=>{let e=t.replace(/^\w+:\/\//,""),[n]=e.split(/[/?#]/,1);return{label:Dt(n,La,Ca)+Pa(e.slice(n.length)),link:`https://${e}`}};function Pa(t){try{let e=decodeURI(t);return/[\p{C}\p{Z}]/u.test(e)?t:e}catch{return t}}function he(t){return/^wss?:/i.test(t.trim())?{type:"relay",...ai(li(t.trim()))}:je(t,"0".repeat(64))}async function Fe(t,e){return e||!/^wss?:/i.test(t.trim())?je(t,e):{...je(t,await ci(li(t.trim()))),isContact:!0}}async function ci(t,e=15e3){let n;try{n=await(await fetch(t.replace(/^wss:/,"https:"),{headers:{accept:"application/nostr+json"},signal:AbortSignal.timeout(e),credentials:"omit"})).json()}catch{throw new T("relayUnreachable")}let i=n?.pubkey;if(typeof i!="string"||!/^[0-9a-f]{64}$/i.test(i))throw new T("noRelayContact");return i.toLowerCase()}function te(t){let e=je(t);if(e.type!=="profile"||!e.pubkey)throw new Error("Not an npub");return e.pubkey}function jo(t){let e=t.match(/^39735:[0-9a-f]{64}:((?:https|wss):\/\/.+)$/)?.[1];if(e)try{return ai(new URL(e).href.replace(/\/$/,""))}catch{return}}function li(t){let e=new URL(t);if(e.protocol!=="wss:"&&e.protocol!=="ws:")throw new Error("Not a relay");return`wss://${e.host}${e.pathname.replace(/\/+/g,"/").replace(/\/$/,"")}`}function Na(t){let e=new URL(t);if(e.protocol!=="https:"&&e.protocol!=="http:")throw new Error("Not a web page");if(/^((m|www|mobile)\.)?(x|twitter)\.com$/.test(e.hostname)){let[,a,c]=e.pathname.match(/^\/([^/]+)\/status\/(\d+)\/?$/)??[];if(a)return`https://x.com/${a.toLowerCase()}/status/${c}`}let n=Ba(e);if(n&&/^[\w-]{11}$/.test(n))return`https://www.youtube.com/watch?v=${n}`;let i=e.hostname.replace(/^(?:(?:m|mobile)\.)+/,"")+(e.port&&`:${e.port}`),o=e.pathname.replace(/\/+/g,"/").replace(/\/$/,""),r=new URLSearchParams(e.search);for(let a of[...r.keys()])/^(utm_.*|fbclid|gclid|mc_cid)$/i.test(a)&&r.delete(a);r.sort();let s=r.toString();return`https://${i}${o}${s&&`?${s}`}`}function Ba({hostname:t,pathname:e,searchParams:n}){if(t==="youtu.be")return e.split("/")[1];if(/^((www|m)\.)?youtube\.com$/.test(t))return e==="/watch"?n.get("v"):e.startsWith("/shorts/")?e.split("/")[2]:void 0}var ge=t=>t.length>20?`${t.slice(0,12)}...${t.slice(-4)}`:t;var Ee=class{target;event;#e;#n;#t;#i;#a;#o;#l;#r;#s;#h;#c=!1;constructor(e){this.#e=e,this.#n=e.client,this.#t=e.listener,this.#i=e.signal,this.#i.addEventListener("abort",()=>this.#a?.()),this.#h=this.#f(e.force)}async settled(){let e=await this.#h;if(!this.#s)throw new T(this.#r?"walletUnreachable":"noAddress");return{target:this.target,pubkey:e,provider:await this.#s}}retry(){return this.#c?(this.#h=this.#f(!0),!0):!this.#l||!this.#r||this.#s?!1:(this.#m(this.#l,this.#o),!0)}#f(e){this.#c=!1;let n=this.#u(e);return n.catch(i=>{this.#c=!0,this.#y(i)}),n}async#u(e){let{profiles:n,pubkey:i,relays:o}=this.#e,r=this.target=await this.#e.target,s=z(r.relayHints,{publicOnly:!0}).slice(0,3),a=z([...o,...s]),c=o.length>0?a:z([...J,...s]);r.isContact&&!this.#i.aborted&&this.#t.onDoubt?.("contact");let l=this.#d(r,c,a);i&&r.type==="relay"&&this.#t.onDoubt&&this.#p(r.url,i);let h=i;if(!h){let f=await l,p=f?Ho(f):[],[m]=p;m&&p.length===1?(h=m.pubkey,m.relay&&(a=[...a,...z([m.relay],{publicOnly:!0})])):(h=f?.pubkey??(r.type==="event"?void 0:r.pubkey),p.length>1&&!this.#i.aborted&&this.#t.onSplit?.(p.length))}if(!h)throw new T("noPost");if(this.#i.aborted)return h;this.#t.onPubkey?.(h),this.#a?.();let u=[n.watch(h,f=>{this.#o=h,this.#l=f,this.#t.onProfile?.(f,h),this.#m(f,h)}),n.watchRelayList(h,f=>this.#t.onRelayList?.(f,h))];if(this.#a=()=>u.forEach(f=>f()),await Promise.all([l,n.load(h,a,{force:e})]),!this.#l)throw new T("noProfile");if(!ni(this.#l))throw new T("noAddress");return h}async#p(e,n){let i=await ci(e,5e3).catch(()=>{});this.#i.aborted||this.#t.onDoubt?.(i===n?void 0:i?"otherAdmin":"unknownAdmin")}#m(e,n){let i=ni(e);if(i&&i.url===this.#r&&this.#s||(this.#r=i?.url,this.#s=void 0,this.#t.onProvider(void 0,n),!i))return;let o=Po(i);this.#s=o,o.then(r=>{this.#s===o&&!this.#i.aborted&&this.#t.onProvider(r,n)},r=>{this.#s===o&&(this.#s=void 0,this.#y(r))})}async#d(e,n,i){let{type:o,eventId:r,address:s,kind:a,pubkey:c}=e;if(o!=="event"&&o!=="address")return;let l=r?{ids:[r]}:{kinds:[a],authors:[c],"#d":[s.split(":").slice(2).join(":")]};if(await this.#b(n,l),this.event||!c||this.#e.pubkey||this.#i.aborted)return this.event;let h=await Vo(this.#n,c,[...Pt,...i],{timeoutMs:3e3,signal:this.#i});return await this.#b(h?Pe(h).filter(u=>!n.includes(u)):[],l),this.event}async#b(e,n){let i=new AbortController,o=()=>i.abort();this.#i.addEventListener("abort",o),await this.#n.collect(e,n,r=>{Ce(r,this.event)&&(this.event=r),n.ids&&o()},{timeoutMs:n.ids?8e3:3e3,signal:i.signal}),this.#i.removeEventListener("abort",o)}#y(e){this.#i.aborted||this.#t.onError?.(e)}};var Ia=100,Ko=300,ke=class{#e;#n;#t;#i=new Map;#a=new Map;#o=new Set;constructor(e,n,i){this.#e=e,this.#n=n,this.#t=i}watch(e,n){let i=jo(e);if(i){n({text:i.label,url:i.link});return}let o=this.#a.get(e);if(o){o.push(n);let r=this.#i.get(e);r&&n(Go(r));return}this.#a.set(e,[n]),this.#o.size===0&&setTimeout(()=>this.#l(),Ia),this.#o.add(e)}addRelays(e){let n=e.filter(o=>!this.#n.includes(o));if(n.length===0||this.#t.aborted)return;this.#n=[...this.#n,...n];let i=[...this.#a.keys()].filter(o=>!this.#i.has(o)&&!this.#o.has(o));this.#r(i,n)}#l(){let e=[...this.#o];this.#o.clear(),this.#r(e,this.#n)}#r(e,n){let i={timeoutMs:8e3,signal:this.#t},o=e.filter(s=>/^[0-9a-f]{64}$/.test(s));o.length>0&&this.#e.collect(n,{ids:o},s=>this.#s(s.id,s),i);let r=e.map(s=>s.match(/^(\d+):([0-9a-f]{64}):(.*)$/s)).filter(s=>s!==null);if(r.length>0){let s=l=>[...new Set(r.map(h=>h[l]))],a={kinds:s(1).map(Number),authors:s(2),"#d":s(3)},c=l=>this.#s(`${l.kind}:${l.pubkey}:${W(l,"d")??""}`,l);this.#e.collect(n,a,c,i)}}#s(e,n){if(!(this.#t.aborted||!Ce(n,this.#i.get(e)))){this.#i.set(e,n);for(let i of this.#a.get(e)??[])i(Go(n))}}};function Yo(t){let[e,n,...i]=t.split(":");try{return`https://njump.me/${n?Sn({kind:Number(e),pubkey:n,identifier:i.join(":")}):kn({id:t})}`}catch{return}}function Go(t){let{id:e,kind:n,pubkey:i}=t,o=W(t,"d"),s=n>=3e4&&n<4e4&&o!==void 0?Sn({kind:n,pubkey:i,identifier:o}):kn({id:e,kind:n,author:i});return{text:_a(t),url:`https://njump.me/${s}`}}function _a(t){if(t.kind===40)try{let{name:n}=JSON.parse(t.content);if(typeof n=="string")return ut(n,Ko)}catch{}let e=t.kind===1?void 0:W(t,"title")??W(t,"name")??W(t,"alt");return ut(e||t.content,Ko)||`kind ${t.kind}`}var di;function j(){if(!di){let t=Do();di={client:t,profiles:new jt(t)}}return di}var Ke=`/*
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
`;var Xo=`:host {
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
`;var Kt=`/* The small bolt where no Zap has arrived yet. Its gray stands out from light and from dark. */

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
`;var Ua=.18,Za=.4;function Jo(t){if(!t.startsWith("rgb")){let s=d("span",{hidden:!0});s.style.color=`color-mix(in srgb, ${t}, ${t})`,document.documentElement.append(s),t=getComputedStyle(s).color.replace("color(srgb",""),s.remove()}let e=t.startsWith("rgb")?255:1,[n=0,i=0,o=0,r=1]=(t.match(/[\d.]+(?:e-?\d+)?/gi)??[]).map(Number);return{luminance:gn([n,i,o].map(s=>s/e)),alpha:r}}function $a(t){for(let e=t;e;e=e.parentElement){let{backgroundColor:n,backgroundImage:i}=getComputedStyle(e);if(i!=="none")return;let{luminance:o,alpha:r}=Jo(n);if(r>.5)return o}}function Ge(t){let e=Jo(getComputedStyle(t).color).luminance;return e<=Ua?"light":e>Za||e>($a(t)??1)?"dark":"light"}function Gt(t){let e=d("span",{class:"theme-sensor"});return e.setAttribute("aria-hidden","true"),e.addEventListener("transitionend",t),e}var Qo="http://www.w3.org/2000/svg";function ft(t,e,n=!1){let i=document.createElementNS(Qo,"svg");i.setAttribute("class",`icon ${t}`),i.setAttribute("viewBox","0 0 24 24"),i.setAttribute("aria-hidden","true");let o=document.createElementNS(Qo,"path");return o.setAttribute("d",e),o.setAttribute(n?"fill":"stroke","none"),o.setAttribute(n?"stroke":"fill","currentColor"),n&&o.setAttribute("stroke-width","2.4"),i.append(o),i}var Se=()=>ft("bolt","M13.5 1.5 4 13.6h6.2L8.8 22.5 20 9.6h-7z"),er=()=>ft("cross","m5 5 14 14M19 5 5 19",!0),tr=()=>ft("arrow-left","M20 12H5m7-7-7 7 7 7",!0),nr=()=>ft("chevron-down","m5 9 7 7 7-7",!0),ir=()=>ft("arrow-turn","M5 4v11h13m-5-5 5 5-5 5",!0);var Ne=(t=>(t[t.Border=-1]="Border",t[t.Data=0]="Data",t[t.Function=1]="Function",t[t.Position=2]="Position",t[t.Timing=3]="Timing",t[t.Alignment=4]="Alignment",t))(Ne||{}),Da=[0,1],rr=[1,0],sr=[2,3],ar=[3,2],qa={L:Da,M:rr,Q:sr,H:ar},Va=/^\d*$/,Wa=/^[A-Z0-9 $%*+./:-]*$/,hi="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",mi=1,gi=40,or=3,ja=3,Yt=40,Fa=10,cr=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],lr=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],ui=class{constructor(e,n,i,o){if(this.version=e,this.ecc=n,e<mi||e>gi)throw new RangeError("Version value out of range");if(o<-1||o>7)throw new RangeError("Mask value out of range");this.size=e*4+17;let r=Array.from({length:this.size}).fill(!1);for(let a=0;a<this.size;a++)this.modules.push(r.slice()),this.types.push(r.map(()=>0));this.drawFunctionPatterns();let s=this.addEccAndInterleave(i);if(this.drawCodewords(s),o===-1){let a=1e9;for(let c=0;c<8;c++){this.applyMask(c),this.drawFormatBits(c);let l=this.getPenaltyScore();l<a&&(o=c,a=l),this.applyMask(c)}}this.mask=o,this.applyMask(o),this.drawFormatBits(o)}size;mask;modules=[];types=[];getModule(e,n){return e>=0&&e<this.size&&n>=0&&n<this.size&&this.modules[n][e]}drawFunctionPatterns(){for(let i=0;i<this.size;i++)this.setFunctionModule(6,i,i%2===0,Ne.Timing),this.setFunctionModule(i,6,i%2===0,Ne.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),n=e.length;for(let i=0;i<n;i++)for(let o=0;o<n;o++)i===0&&o===0||i===0&&o===n-1||i===n-1&&o===0||this.drawAlignmentPattern(e[i],e[o]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let n=this.ecc[1]<<3|e,i=n;for(let r=0;r<10;r++)i=i<<1^(i>>>9)*1335;let o=(n<<10|i)^21522;for(let r=0;r<=5;r++)this.setFunctionModule(8,r,be(o,r));this.setFunctionModule(8,7,be(o,6)),this.setFunctionModule(8,8,be(o,7)),this.setFunctionModule(7,8,be(o,8));for(let r=9;r<15;r++)this.setFunctionModule(14-r,8,be(o,r));for(let r=0;r<8;r++)this.setFunctionModule(this.size-1-r,8,be(o,r));for(let r=8;r<15;r++)this.setFunctionModule(8,this.size-15+r,be(o,r));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let i=0;i<12;i++)e=e<<1^(e>>>11)*7973;let n=this.version<<12|e;for(let i=0;i<18;i++){let o=be(n,i),r=this.size-11+i%3,s=Math.floor(i/3);this.setFunctionModule(r,s,o),this.setFunctionModule(s,r,o)}}drawFinderPattern(e,n){for(let i=-4;i<=4;i++)for(let o=-4;o<=4;o++){let r=Math.max(Math.abs(o),Math.abs(i)),s=e+o,a=n+i;s>=0&&s<this.size&&a>=0&&a<this.size&&this.setFunctionModule(s,a,r!==2&&r!==4,Ne.Position)}}drawAlignmentPattern(e,n){for(let i=-2;i<=2;i++)for(let o=-2;o<=2;o++)this.setFunctionModule(e+o,n+i,Math.max(Math.abs(o),Math.abs(i))!==1,Ne.Alignment)}setFunctionModule(e,n,i,o=Ne.Function){this.modules[n][e]=i,this.types[n][e]=o}addEccAndInterleave(e){let n=this.version,i=this.ecc;if(e.length!==Xt(n,i))throw new RangeError("Invalid argument");let o=lr[i[0]][n],r=cr[i[0]][n],s=Math.floor(fi(n)/8),a=o-s%o,c=Math.floor(s/o),l=[],h=nc(r);for(let f=0,p=0;f<o;f++){let m=e.slice(p,p+c-r+(f<a?0:1));p+=m.length;let b=ic(m,h);f<a&&m.push(0),l.push(m.concat(b))}let u=[];for(let f=0;f<l[0].length;f++)l.forEach((p,m)=>{(f!==c-r||m>=a)&&u.push(p[f])});return u}drawCodewords(e){if(e.length!==Math.floor(fi(this.version)/8))throw new RangeError("Invalid argument");let n=0;for(let i=this.size-1;i>=1;i-=2){i===6&&(i=5);for(let o=0;o<this.size;o++)for(let r=0;r<2;r++){let s=i-r,c=(i+1&2)===0?this.size-1-o:o;!this.types[c][s]&&n<e.length*8&&(this.modules[c][s]=be(e[n>>>3],7-(n&7)),n++)}}}applyMask(e){if(e<0||e>7)throw new RangeError("Mask value out of range");for(let n=0;n<this.size;n++)for(let i=0;i<this.size;i++){let o;switch(e){case 0:o=(i+n)%2===0;break;case 1:o=n%2===0;break;case 2:o=i%3===0;break;case 3:o=(i+n)%3===0;break;case 4:o=(Math.floor(i/3)+Math.floor(n/2))%2===0;break;case 5:o=i*n%2+i*n%3===0;break;case 6:o=(i*n%2+i*n%3)%2===0;break;case 7:o=((i+n)%2+i*n%3)%2===0;break;default:throw new Error("Unreachable")}!this.types[n][i]&&o&&(this.modules[n][i]=!this.modules[n][i])}}getPenaltyScore(){let e=0;for(let r=0;r<this.size;r++){let s=!1,a=0,c=[0,0,0,0,0,0,0];for(let l=0;l<this.size;l++)this.modules[r][l]===s?(a++,a===5?e+=or:a>5&&e++):(this.finderPenaltyAddHistory(a,c),s||(e+=this.finderPenaltyCountPatterns(c)*Yt),s=this.modules[r][l],a=1);e+=this.finderPenaltyTerminateAndCount(s,a,c)*Yt}for(let r=0;r<this.size;r++){let s=!1,a=0,c=[0,0,0,0,0,0,0];for(let l=0;l<this.size;l++)this.modules[l][r]===s?(a++,a===5?e+=or:a>5&&e++):(this.finderPenaltyAddHistory(a,c),s||(e+=this.finderPenaltyCountPatterns(c)*Yt),s=this.modules[l][r],a=1);e+=this.finderPenaltyTerminateAndCount(s,a,c)*Yt}for(let r=0;r<this.size-1;r++)for(let s=0;s<this.size-1;s++){let a=this.modules[r][s];a===this.modules[r][s+1]&&a===this.modules[r+1][s]&&a===this.modules[r+1][s+1]&&(e+=ja)}let n=0;for(let r of this.modules)n=r.reduce((s,a)=>s+(a?1:0),n);let i=this.size*this.size,o=Math.ceil(Math.abs(n*20-i*10)/i)-1;return e+=o*Fa,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,n=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,i=[6];for(let o=this.size-7;i.length<e;o-=n)i.splice(1,0,o);return i}}finderPenaltyCountPatterns(e){let n=e[1],i=n>0&&e[2]===n&&e[3]===n*3&&e[4]===n&&e[5]===n;return(i&&e[0]>=n*4&&e[6]>=n?1:0)+(i&&e[6]>=n*4&&e[0]>=n?1:0)}finderPenaltyTerminateAndCount(e,n,i){return e&&(this.finderPenaltyAddHistory(n,i),n=0),n+=this.size,this.finderPenaltyAddHistory(n,i),this.finderPenaltyCountPatterns(i)}finderPenaltyAddHistory(e,n){n[0]===0&&(e+=this.size),n.pop(),n.unshift(e)}};function ye(t,e,n){if(e<0||e>31||t>>>e)throw new RangeError("Value out of range");for(let i=e-1;i>=0;i--)n.push(t>>>i&1)}function be(t,e){return(t>>>e&1)!==0}var pt=class{constructor(e,n,i){if(this.mode=e,this.numChars=n,this.bitData=i,n<0)throw new RangeError("Invalid argument");this.bitData=i.slice()}getData(){return this.bitData.slice()}},Ka=[1,10,12,14],Ga=[2,9,11,13],Ya=[4,8,16,16];function dr(t,e){return t[Math.floor((e+7)/17)+1]}function hr(t){let e=[];for(let n of t)ye(n,8,e);return new pt(Ya,t.length,e)}function Xa(t){if(!ur(t))throw new RangeError("String contains non-numeric characters");let e=[];for(let n=0;n<t.length;){let i=Math.min(t.length-n,3);ye(Number.parseInt(t.substring(n,n+i),10),i*3+1,e),n+=i}return new pt(Ka,t.length,e)}function Ja(t){if(!fr(t))throw new RangeError("String contains unencodable characters in alphanumeric mode");let e=[],n;for(n=0;n+2<=t.length;n+=2){let i=hi.indexOf(t.charAt(n))*45;i+=hi.indexOf(t.charAt(n+1)),ye(i,11,e)}return n<t.length&&ye(hi.indexOf(t.charAt(n)),6,e),new pt(Ga,t.length,e)}function Qa(t){return t===""?[]:ur(t)?[Xa(t)]:fr(t)?[Ja(t)]:[hr(tc(t))]}function ur(t){return Va.test(t)}function fr(t){return Wa.test(t)}function ec(t,e){let n=0;for(let i of t){let o=dr(i.mode,e);if(i.numChars>=1<<o)return Number.POSITIVE_INFINITY;n+=4+o+i.bitData.length}return n}function tc(t){t=encodeURI(t);let e=[];for(let n=0;n<t.length;n++)t.charAt(n)!=="%"?e.push(t.charCodeAt(n)):(e.push(Number.parseInt(t.substring(n+1,n+3),16)),n+=2);return e}function fi(t){if(t<mi||t>gi)throw new RangeError("Version number out of range");let e=(16*t+128)*t+64;if(t>=2){let n=Math.floor(t/7)+2;e-=(25*n-10)*n-55,t>=7&&(e-=36)}return e}function Xt(t,e){return Math.floor(fi(t)/8)-cr[e[0]][t]*lr[e[0]][t]}function nc(t){if(t<1||t>255)throw new RangeError("Degree out of range");let e=[];for(let i=0;i<t-1;i++)e.push(0);e.push(1);let n=1;for(let i=0;i<t;i++){for(let o=0;o<e.length;o++)e[o]=pi(e[o],n),o+1<e.length&&(e[o]^=e[o+1]);n=pi(n,2)}return e}function ic(t,e){let n=e.map(i=>0);for(let i of t){let o=i^n.shift();n.push(0),e.forEach((r,s)=>n[s]^=pi(r,o))}return n}function pi(t,e){if(t>>>8||e>>>8)throw new RangeError("Byte out of range");let n=0;for(let i=7;i>=0;i--)n=n<<1^(n>>>7)*285,n^=(e>>>i&1)*t;return n}function oc(t,e,n=1,i=40,o=-1,r=!0){if(!(mi<=n&&n<=i&&i<=gi)||o<-1||o>7)throw new RangeError("Invalid value");let s,a;for(s=n;;s++){let u=Xt(s,e)*8,f=ec(t,s);if(f<=u){a=f;break}if(s>=i)throw new RangeError("Data too long")}for(let u of[rr,sr,ar])r&&a<=Xt(s,u)*8&&(e=u);let c=[];for(let u of t){ye(u.mode[0],4,c),ye(u.numChars,dr(u.mode,s),c);for(let f of u.getData())c.push(f)}let l=Xt(s,e)*8;ye(0,Math.min(4,l-c.length),c),ye(0,(8-c.length%8)%8,c);for(let u=236;c.length<l;u^=253)ye(u,8,c);let h=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((u,f)=>h[f>>>3]|=u<<7-(f&7)),new ui(s,e,h,o)}function pr(t,e){let{ecc:n="L",boostEcc:i=!1,minVersion:o=1,maxVersion:r=40,maskPattern:s=-1,border:a=1}=e||{},c=typeof t=="string"?Qa(t):Array.isArray(t)?[hr(t)]:void 0;if(!c)throw new Error(`uqr only supports encoding string and binary data, but got: ${typeof t}`);let l=oc(c,qa[n],o,r,s,i),h=rc({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},a);return e?.invert&&(h.data=h.data.map(u=>u.map(f=>!f))),e?.onEncoded?.(h),h}function rc(t,e=1){if(!e)return t;let{size:n}=t,i=n+e*2;t.size=i,t.data.forEach(r=>{for(let s=0;s<e;s++)r.unshift(!1),r.push(!1)});for(let r=0;r<e;r++)t.data.unshift(Array.from({length:i},s=>!1)),t.data.push(Array.from({length:i},s=>!1));let o=Ne.Border;t.types.forEach(r=>{for(let s=0;s<e;s++)r.unshift(o),r.push(o)});for(let r=0;r<e;r++)t.types.unshift(Array.from({length:i},s=>o)),t.types.push(Array.from({length:i},s=>o));return t}function Jt(t){let{data:e,size:n}=pr(t,{border:2}),i=e.flatMap((a,c)=>a.map((l,h)=>l?`M${h} ${c}h1v1h-1z`:"")).join(""),o="http://www.w3.org/2000/svg",r=document.createElementNS(o,"svg");r.setAttribute("viewBox",`0 0 ${n} ${n}`),r.setAttribute("shape-rendering","crispEdges");let s=document.createElementNS(o,"path");return s.setAttribute("d",i),r.append(s),r}var mr="anyzap.wallet",Qt=class{#e=d("span",{class:"number"});#n=d("div",{class:"payee"});#t=d("div",{},this.#n,d("div",{class:"amount"},this.#e,d("small",{}," sats")));#i=d("div",{class:"qr",onclick:()=>this.#d()});#a=d("button",{type:"button",class:"secondary-button",onclick:()=>this.#d()});#o=d("button",{type:"button",class:"zap-button",onclick:()=>this.#b()});#l=d("option",{value:Cn});#r=d("select",{name:"wallet"},this.#l);#s=d("a");#h=d("p",{class:"status",role:"status"});#c;#f;#u;#p;element=d("div",{class:"invoice-view"},this.#t,this.#i,this.#h,this.#o,d("div",{class:"pay-row"},this.#r,this.#s),this.#a);constructor(e,n,i){this.#c=e,this.#f=n,this.#u=i,this.#i.setAttribute("aria-hidden","true"),this.#o.textContent=e.browserWallet,this.#s.textContent=e.openWallet,this.#r.append(...Pn.map(([r,s])=>d("option",{value:s},r))),this.#r.setAttribute("aria-label",e.wallet);let o=sc(mr);Pn.some(([,r])=>r===o)&&(this.#r.value=o),this.#r.addEventListener("change",()=>this.#m()),this.#s.addEventListener("click",()=>ac(mr,this.#r.value)),this.#s.addEventListener("pointerenter",()=>this.#m()),this.#s.addEventListener("focus",()=>{this.#m(),this.#s.hidden&&this.#o.focus()})}show(e){this.#p=e;let n=e.msats/1e3;this.#e.textContent=V(n),this.#t.className=["card due",...Oe(n,this.#f)].join(" "),this.#n.textContent=this.#c.payTo(e.payee),this.#i.replaceChildren(Jt(`lightning:${e.bolt11}`.toUpperCase())),this.#a.textContent=this.#c.copy,this.#h.textContent=this.#c.waiting,this.#m()}clear(){this.#p=void 0}#m(){let e=!!window.webln;this.#o.hidden=!e,this.#l.textContent=e?this.#c.otherWallet:this.#c.defaultWallet,this.#s.hidden=e&&this.#r.value===Cn,this.#s.className=e?"secondary-button":"zap-button",this.#s.href=this.#r.value+(this.#p?.bolt11??"")}async#d(){if(this.#p){try{await navigator.clipboard.writeText(this.#p.bolt11),this.#a.textContent=this.#c.copied}catch{this.#a.textContent=this.#c.copyFailed}setTimeout(()=>this.#a.textContent=this.#c.copy,2e3)}}async#b(){let{webln:e}=window,n=this.#p;if(!(!e||!n)){this.#o.disabled=!0,this.#h.textContent=this.#c.waiting;try{if(await e.enable(),n!==this.#p)return;await e.sendPayment(n.bolt11),n===this.#p&&this.#u()}catch{n===this.#p&&(this.#h.textContent=this.#c.browserWalletFailed)}finally{this.#o.disabled=!1}}}};function sc(t){try{return localStorage.getItem(t)}catch{return null}}function ac(t,e){try{localStorage.setItem(t,e)}catch{}}var cc=/^(?:([\w.+-]+)@)?([\w_-]+(\.[\w_-]+)+)$/;var gr;try{gr=fetch}catch{}async function br(t){let e=t.match(cc);if(!e)return null;let[,n="_",i]=e;try{let o=`https://${i}/.well-known/nostr.json?name=${n}`,r=await gr(o,{redirect:"manual"});if(r.status!==200)throw Error("Wrong response code");let s=await r.json(),a=s.names[n];return a?{pubkey:a,relays:s.relays?.[a]}:null}catch{return null}}var mt='data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path fill="%23b9bcc2" d="M0 0h48v48H0z"/><circle cx="24" cy="19" r="8" fill="%23fff"/><path d="M8 48c0-13 8-19 16-19s16 6 16 19z" fill="%23fff"/></svg>%0A';function ne(t){let e=d("img",{class:"avatar",src:mt,alt:"",width:t,height:t,loading:"lazy",referrerPolicy:"no-referrer"});return e.addEventListener("error",()=>{e.src!==mt&&(e.src=mt)}),e}function Y(t,e){t.src=Me(e)??mt}var Ye=class{receipt;element;#e;#n;constructor(e,n){this.receipt=e,this.#e=n;let{sender:i,comment:o,msats:r,createdAt:s}=e,{text:a,language:c}=n,l=ne(44),h=i?dc(yr(i),l):l,u=d(i?"a":"span",{class:"sender-name"}),f=d("span",{class:"sender-id"});i?(h.tabIndex=-1,h.setAttribute("aria-hidden","true"),Object.assign(u,{href:yr(i),target:"_blank",rel:"noopener noreferrer"}),this.#i(i,l,u,f)):u.textContent=a.anonymousSender;let p=new Date(s*1e3),m=d("time",{dateTime:p.toISOString(),title:p.toLocaleString()},Li(s,c));this.#n=d("span",{class:"unverified",title:a.unverifiedHint,hidden:!0},a.unverified),this.element=d("li",{class:"card"},d("div",{class:"card-top"},d("div",{class:"from"},h,d("div",{class:"sender"},u,d("div",{class:"sender-details"},m,this.#n,f))),d("div",{class:"amount"},d("span",{class:"number"},V(Math.floor(r/1e3))),d("small",{}," sats"))),o?d("p",{class:"comment"},o):void 0,this.#t())}setVerified(e){this.#n.hidden=e!==!1,this.element.className=["card",...e?Oe(this.receipt.msats/1e3,this.#e.amountColors):[],...e===!1?["is-unverified"]:[]].join(" ")}#t(){let{references:e,text:n}=this.#e,i=this.receipt.zappedAddress??this.receipt.zappedEventId;if(!e||!i)return;let o=d("span",{},n.openPost),r=d("a",{class:"reference",target:"_blank",rel:"noopener noreferrer"},ir(),o),s=({text:c,url:l})=>{r.href=l,o.textContent=c},a=Yo(i);return a&&(r.href=a),e.watch(i,s),r}#i(e,n,i,o){let{profiles:r,relays:s,signal:a,text:c,checkNames:l}=this.#e;i.classList.add("skeleton"),i.textContent="...";let h=p=>{i.classList.remove("skeleton"),i.textContent=p??c.nameless,i.title=p??"",p||(o.textContent=ge($(e)))},u,f=r.watch(e,p=>{o.textContent="",h(p.name),Y(n,p.picture);let{nip05:m}=p;u=m,l&&hc(m,e).then(b=>{b&&m===u&&(o.textContent=b)})});a.addEventListener("abort",f),r.load(e,s).then(()=>{r.get(e)||h(void 0)})}},yr=t=>`https://njump.me/${Ki({pubkey:t})}`;function dc(t,e){return d("a",{href:t,target:"_blank",rel:"noopener noreferrer"},e)}async function hc(t,e){return t&&(await br(t).catch(()=>null))?.pubkey===e?t.replace(/^_@/,"@"):void 0}var uc="http://www.w3.org/2000/svg";function Xe(t,e,...n){let i=document.createElementNS(uc,t);for(let[o,r]of Object.entries(e))i.setAttribute(o,r);return i.append(...n),i}var wr=t=>Xe("circle",{cx:t,cy:"32",r:"2.5"});function en(){return Xe("svg",{class:"waiting-bolt",viewBox:"11 8 45 54","aria-hidden":"true"},Xe("path",{class:"body",d:"M35 14 17 36h14l-3 20 22-26H35z"}),Xe("g",{class:"face"},Xe("g",{class:"eyes"},wr("28"),wr("39")),Xe("path",{class:"mouth",d:"M31.5 36.5q2 2 4 0"})))}function tn({empty:[t,e]}){return[d("div",{},t),d("div",{class:"invitation"},e)]}var nn=class{#e;#n=[];#t=d("li",{class:"list-end"});#i;#a;#o="";#l=!1;#r=!1;element=d("ul",{class:"cards dialog-list",tabIndex:0},this.#t);constructor(e){this.#e=e,this.element.setAttribute("aria-label",e.text.received),this.element.setAttribute("role","list"),this.#i=new IntersectionObserver(n=>{n.some(i=>i.isIntersecting)&&this.#h()},{root:this.element,rootMargin:"400px"}),e.signal.addEventListener("abort",()=>this.#i.disconnect())}start(){this.#h()}resume(){this.#l?this.#r=!0:this.#h()}add(e){let n=new Ye(e,this.#e),i=this.#n.findIndex(({receipt:o})=>o.createdAt<e.createdAt);i===-1&&(i=this.#n.length),this.element.insertBefore(n.element,this.#n[i]?.element??this.#t),this.#n.splice(i,0,n),this.#s(n),this.#t.classList.contains("empty")&&this.#c("nothing")}setPayee(e){this.#a=e,this.#n.forEach(n=>this.#s(n))}#s(e){let n=this.#a;e.setVerified(n===void 0?void 0:n!==null&&qt(e.receipt,n))}highlight(e){let n=this.#n.find(({receipt:{id:i}})=>i===e.id);n&&(n.element.classList.add("just-arrived"),n.element.scrollIntoView({block:"nearest"}))}async#h(){if(this.#l)return;this.#l=!0,this.#r=!1,this.#i.unobserve(this.#t),this.#c("loading");let e=await this.#e.feed.loadMore().catch(n=>(this.#o=pe(n,this.#e.text),"failed"));if(this.#l=!1,!this.#e.signal.aborted){if(this.#r)return this.#h();e==="more"?this.#i.observe(this.#t):e==="unreachable"?this.#c("unreachable"):e==="failed"?this.#c("failed"):this.#c(this.#n.length===0?"empty":"nothing")}}#c(e){let{text:n}=this.#e;this.#t.className=`list-end ${e}`,this.#t.hidden=e==="nothing",this.element.classList.toggle("is-empty",e==="empty");let i={loading:[d("div",{class:"loading-spinner",role:"img",label:n.loading})],nothing:[],failed:[d("div",{role:"alert"},this.#o)],empty:[en(),...tn(n)],unreachable:[d("div",{role:"alert"},n.unreachable),d("button",{type:"button",class:"secondary-button",onclick:()=>{this.#h()}},n.retry)]};this.#t.replaceChildren(...i[e])}};var on=class{#e;#n=d("span",{});input=d("input",{type:"text",name:"amount",inputMode:"numeric",autocomplete:"off",maxLength:14});element;constructor(e,n){this.#e=n;let{input:i}=this;i.setAttribute("aria-label",e),this.#n.setAttribute("aria-hidden","true"),this.element=d("label",{class:"sats"},d("span",{class:"typed"},this.#n,i),d("small",{},"sats")),i.addEventListener("input",o=>{o.isComposing||this.#t(),this.#i(),n()}),i.addEventListener("compositionend",()=>{this.#t(),this.#i(),n()})}get sats(){return Ti(this.input.value)}set sats(e){this.input.value=V(e),this.#i(),this.#e()}#t(){let{input:e}=this,{sats:n}=this;if(Number.isNaN(n))return;let i=(e.value.slice(e.selectionEnd??e.value.length).normalize("NFKC").match(/\d/g)??[]).length,o=V(n);if(o===e.value)return;let r=o.length;for(let s=i;s>0&&r>0;r--)/\d/.test(o[r-1])&&s--;e.value=o,e.setSelectionRange(r,r)}#i(){this.#n.textContent=this.input.value,this.element.classList.toggle("is-long",this.input.value.length>7)}};var fc=8;function pc(t){let e=K.findIndex(o=>t<o);if(e===0)return 0;if(e===-1)return K.length-1;let[n,i]=[K[e-1],K[e]];return e-1+Math.log(t/n)/Math.log(i/n)}var mc=t=>t>=1e3?`${t/1e3}k`:String(t),rn=class{#e;#n;#t;#i=d("span",{class:"knob"});element;constructor(e,n,i){this.#e=i,this.#n=n,this.#t=K.map(o=>{let r=d("input",{type:"radio",name:"scale",value:String(o),label:`${V(o)} sats`});return r.addEventListener("change",()=>i(o)),r}),this.element=d("fieldset",{class:"scale"},d("legend",{class:"said"},e),...this.#t.map((o,r)=>d("label",{class:`stop ${this.#a(K[r])}`},o,d("span",{},mc(K[r])))),this.#i),this.#o()}show(e){this.#t.forEach((n,i)=>n.checked=K[i]===e),this.#i.hidden=!(e>0),!this.#i.hidden&&(this.#i.className=`knob ${this.#a(e)}`,this.#i.style.setProperty("--at",String(pc(e))))}#a(e){return this.#n&&ct.find(([n])=>e>=n)?.[1]||""}#o(){let{element:e}=this,n,i=!1;e.addEventListener("pointerdown",o=>{n=o.isPrimary&&o.button===0?o.clientX:void 0,i=!1}),e.addEventListener("pointermove",o=>{if(n===void 0||!o.isPrimary)return;if(o.buttons===0)return void(n=void 0);if(!i&&Math.abs(o.clientX-n)<fc)return;i=!0,e.setPointerCapture(o.pointerId);let{left:r,width:s}=e.getBoundingClientRect(),a=Math.floor((o.clientX-r)/s*K.length),c=K[Math.min(Math.max(a,0),K.length-1)];this.#t[K.indexOf(c)].checked||this.#e(c)});for(let o of["pointerup","pointercancel"])e.addEventListener(o,()=>{n=void 0,setTimeout(()=>i=!1)});e.addEventListener("click",o=>{i&&o.detail>0&&o.preventDefault()},{capture:!0})}};var gc=3e4,bi,sn=class{#e;#n=ne(36);#t=d("b",{class:"sender-name",tabIndex:-1});#i=d("span",{class:"sender-hint"});#a=d("button",{type:"button",class:"show-me",onclick:()=>{this.#p()}});element;#o=!0;#l=!1;#r=!1;#s;#h=!1;#c;#f;constructor(e){this.#e=e,this.#a.textContent=e.text.showName,this.element=d("div",{class:"you"},this.#n,d("div",{class:"sender"},this.#t,this.#i),this.#a),e.signal.addEventListener("abort",()=>this.#c?.()),this.#d()}update(e){let n=F()?.pubkey??bi,i=!!window.nostr?.getPublicKey;e===this.#o&&i===this.#l&&n===this.#s||(this.#o=e,this.#l=i,n!==this.#s&&this.#u(n),this.#d())}showExtension(e){bi=e,this.update(this.#o)}#u(e){let{profiles:n,relays:i,signal:o}=this.#e;this.#s=e,this.#c?.(),this.#c=void 0,!(!e||o.aborted)&&(this.#h=!0,this.#c=n.watch(e,()=>this.#d()),n.load(e,i).then(()=>{e===this.#s&&(this.#h=!1,this.#d())}))}async#p(){if(this.#r)return;this.#m(!0);let e=async()=>{let i=await window.nostr.getPublicKey();if(!/^[0-9a-f]{64}$/.test(i))throw new Error("no public key");if(bi)return;let o=this.#a.getRootNode().activeElement===this.#a;this.showExtension(i),o&&this.#t.focus()},n=new Promise((i,o)=>setTimeout(o,gc));try{await Promise.race([e(),n])}catch{this.#a.textContent=this.#e.text.retry}this.#m(!1)}#m(e){this.#r=e,this.#a.setAttribute("aria-disabled",String(e))}#d(){let{text:e,profiles:n}=this.#e,i=this.#o?void 0:this.#s,o=i?n.get(i):void 0,r=i!==void 0&&!o&&this.#h,s=!this.#o&&!i&&this.#l,a=this.#o?e.anonymousSender:e.you;this.#t.textContent=r?"...":i?o?.name??e.nameless:a,this.#t.title=o?.name??"",this.#t.classList.toggle("skeleton",r),this.#i.textContent=i&&!o?.name?ge($(i)):s?e.extensionAccount:e.preview,this.#a.hidden=!s,o?.picture!==this.#f&&(this.#f=o?.picture,Y(this.#n,o?.picture))}};var an=class{#e;#n;#t=ne(40);#i=d("a",{class:"recipient-name skeleton",target:"_blank",rel:"noopener noreferrer"},"...");#a=d("div",{class:"recipient-address"});recipient;#o;#l;#r=d("textarea",{class:"comment",name:"comment",rows:2,maxLength:300});#s;#h;#c=d("input",{type:"checkbox",name:"anonymous"});#f=d("label",{class:"check",hidden:!0},this.#c);#u=d("input",{type:"checkbox",name:"confirm"});#p=d("div",{class:"consent",hidden:!0});#m;#d=d("p",{class:"error",role:"alert"});#b=d("span");#y=d("button",{type:"submit",class:"zap-button wide",disabled:!0},Se(),this.#b);#E=d("p",{hidden:!0});#w=d("p",{role:"status"});#C;#T=!1;#L;#x;#g=!1;#R;#k=!1;#S=!1;element;constructor(e){this.#e=e;let n=this.#n=e.text;this.recipient=d("div",{class:"recipient"},this.#t,d("div",{},d("small",{},n.sendTo),this.#i,this.#a)),this.#l=new on(n.amount,()=>this.#P()),this.#h=new rn(n.pickAmount,e.amountColors,i=>{this.#S=!0,this.#l.sats=i}),this.#r.placeholder=n.comment,this.#r.setAttribute("aria-label",n.comment),this.#o=new sn(e),this.#s=d("div",{class:"card draft"},d("div",{class:"card-top"},this.#o.element,this.#l.element),this.#r),this.#f.append(n.anonymous),this.#c.checked=e.anonymous,this.#c.addEventListener("change",()=>this.#P()),this.#u.addEventListener("change",()=>this.#P()),this.#r.addEventListener("input",()=>this.#M()),this.#m=d("div",{class:"fields"},this.#s,this.#h.element,this.#f,this.#p),this.element=d("form",{class:"send-view",noValidate:!0},e.about,this.#m,this.#d,this.#y,d("div",{class:"fine"},this.#E,this.#w)),this.element.addEventListener("input",()=>this.#S=!0),this.element.addEventListener("submit",i=>{i.preventDefault(),this.#A()}),this.#l.sats=Ln,this.refresh()}async#A(){if(this.#y.disabled)return;let e=this.#v();e&&(this.#g=!0,this.#d.textContent="",this.#P(),await this.#e.onSubmit(e),this.#g=!1,this.#R=void 0,this.#P(),this.#d.textContent&&this.#y.focus())}refresh(){if(this.#g)return;let e=!!(F()??window.nostr);if(e===this.#k){this.#o.update(this.#N);return}this.#k=e,e&&this.#S&&(this.#c.checked=!0),this.#f.hidden=!e,this.#P()}showProgress(e){this.#R=e,this.#P()}showExtension(e){this.#o.showExtension(e)}reset(){this.#l.sats=Ln,this.#r.value="",this.#r.style.height="",this.#S=!1}setRecipient(e){this.#x=e,this.#i.href=`https://njump.me/${e}`}setProfile(e){this.#i.classList.remove("skeleton"),this.#i.textContent=e.name??this.#n.nameless,this.#i.title=e.name??"",Y(this.#t,e.picture)}setProvider(e){this.#L=e,this.#a.textContent=e?.label??"",e&&(this.#d.textContent=""),this.#P()}showSplit(e){this.#E.textContent=this.#n.split(e),this.#E.hidden=!1}awaitCheck(){this.#T=!0,this.#P()}setDoubt(e){let{doubts:n,confirmContact:i}=this.#n;if(this.#T=!1,e!==this.#C&&(this.#u.checked=!1),this.#C=e,this.#p.hidden=!e,e){let o=d("label",{class:"check"},this.#u,i);this.#p.replaceChildren(d("p",{},n[e]),o)}this.#P()}focus(){return window.matchMedia("(hover: hover) and (pointer: fine)").matches?(this.#l.input.select(),this.#l.input.focus(),!0):!1}showError(e){this.#i.classList.remove("skeleton"),this.#i.textContent==="..."&&(this.#i.textContent=this.#x?this.#n.nameless:""),!this.#L&&this.#x&&(this.#a.textContent=ge(this.#x)),this.#d.textContent=e}clearError(){this.#d.textContent=""}#v(){let{sats:e}=this.#l,{minMsats:n,maxMsats:i}=this.#L??{minMsats:1e3,maxMsats:1/0};if(!Number.isInteger(e)||!Number.isSafeInteger(e*1e3)||e<1){this.showError(this.#n.wholeSats);return}if(e*1e3<n||e*1e3>i){let o=V(Math.ceil(n/1e3)),r=V(Math.floor(i/1e3));this.showError(this.#n.range(o,r));return}return{msats:e*1e3,comment:this.#r.value.trim(),anonymous:this.#N}}get#N(){return!this.#k||this.#c.checked}#M(){this.#r.clientWidth!==0&&(this.#r.style.height="auto",this.#r.style.height=`${this.#r.scrollHeight}px`)}#P(){let{sats:e}=this.#l;this.#h.show(e),this.#s.className=["card draft",...Oe(e,this.#e.amountColors)].join(" "),this.#M();let n=!this.#p.hidden&&!this.#u.checked;this.#y.disabled=this.#g||!this.#L||this.#T||n,this.#y.classList.toggle("busy",this.#g),this.#m.inert=this.#g;let{gettingInvoice:i,checkingRecipient:o,zapAmount:r,zap:s,publicNamed:a,publicAnonymous:c,noExtension:l}=this.#n;this.#o.update(this.#N);let h=this.#N?c:a,u=this.#k?h:`${l} ${h}`;this.#w.textContent!==u&&(this.#w.textContent=u);let f=e>0?r(V(e)):s,p=this.#T&&this.#L!==void 0;this.#b.textContent=this.#g?this.#R??i:p?o:f}};var Je=class{#e=new AbortController;#n=d("div");#t;#i=d("button",{type:"button",class:"back-button"},tr());#a=d("button",{type:"button",class:"zap-button wide"},Se());#o=d("h2",{id:"title"});#l=d("p",{class:"notice",role:"status"});#r;#s;#h;#c;#f;#u;#p;#m;#d;#b;#y;#E;#w;#C=0;#T;constructor(e,{place:n=document.body,onReceipt:i}={}){let{client:o,profiles:r}=j(),{signal:s}=this.#e,a=De(e.lang),c=this.#h=ee(a),l=e.to?te(e.to):void 0,h=he(e.target),u=Fe(e.target,l),f=z(e.relays??[]);this.#c=f.length>0?f:J,this.#f=Promise.resolve(this.#c);let p=e.amountColors??!0;this.#u=new qe(o,u,this.#c,y=>{this.#A(y),i?.(y)});let m=h.type==="profile"?new ke(o,this.#c,s):void 0;this.#m=new nn({feed:this.#u,profiles:r,relays:f,references:m,checkNames:!0,amountColors:p,text:c,language:a,signal:s}),this.#d=new an({text:c,anonymous:e.anonymous??!1,amountColors:p,profiles:r,relays:f,signal:s,about:this.#L(e.heading,h,l!==void 0),onSubmit:y=>this.#S(y)}),l&&h.type==="relay"&&this.#d.awaitCheck(),this.#b=new Qt(c,p,()=>{this.#g("list"),this.#d.reset(),this.#R(c.sent),this.#v()}),this.#p=new Ee({client:o,profiles:r,target:u,pubkey:l,relays:f,force:!0,signal:s,listener:{onPubkey:y=>this.#d.setRecipient($(y)),onProfile:y=>this.#d.setProfile(y),onProvider:(y,I)=>{this.#d.setProvider(y),this.#m.setPayee(y&&{pubkey:I,signer:y.nostrPubkey})},onRelayList:(y,I)=>{if(f.length>0)return;let L=Ft(y);this.#f=zo(o,I,L,s),this.#u.addRelays(L)&&this.#m.resume(),m?.addRelays(Pe(y))},onSplit:y=>this.#d.showSplit(y),onDoubt:y=>this.#d.setDoubt(y),onError:y=>{this.#d.setProvider(void 0),this.#d.showError(pe(y,c)),this.#m.setPayee(null)}}}),this.#r={list:d("div",{class:"view"},this.#m.element,d("div",{class:"footer"},this.#a)),send:d("div",{class:"view"},this.#d.element),invoice:d("div",{class:"view"},this.#b.element)};for(let y of Object.values(this.#r))y.tabIndex=-1;let b=c.titleTo(h.label);this.#s={list:{title:e.heading?.trim()||c.received,below:d("p",{class:"zapped"},xr(h))},send:{title:b,isHidden:!0,below:this.#d.recipient},invoice:{title:c.payment,below:d("p",{class:"zapped"},b)}},this.#t=this.#x(e.theme??Ge(n),a),Ie(this.#t,e.color),this.#g(e.view??"list"),this.#E=setInterval(()=>this.#d.refresh(),300),s.addEventListener("abort",Ct(()=>this.#d.refresh())),document.body.append(this.#n),this.#t.showModal(),this.#v(),this.#m.start(),this.#u.listen()}close(){this.#t.close()}#L(e,n,i){let o=e?.trim(),r=n.type==="profile"&&!i;if(!(!o&&r))return d("div",{class:"about"},o?d("strong",{},o):void 0,r?void 0:d("p",{class:"zapped"},xr(n,this.#h.titleTo(n.label))))}#x(e,n){let i=d("button",{type:"button",class:"close-button",label:this.#h.close},er());this.#i.setAttribute("aria-label",this.#h.back),this.#a.append(this.#h.zap);let o=d("dialog",{class:`look dialog ${e}`,lang:n},d("header",{},this.#i,d("div",{class:"heading"},this.#o,...Object.values(this.#s).map(({below:l})=>l)),i),this.#l,...Object.values(this.#r));o.setAttribute("aria-labelledby","title"),this.#n.attachShadow({mode:"open"}).append(d("style",{},Ke+Kt+Xo),o);let{signal:r}=this.#e;i.addEventListener("click",()=>this.close()),this.#i.addEventListener("click",()=>{this.#C++,this.#T?.abort(),this.#g(this.#r.invoice.hidden?"list":"send"),this.#v()}),this.#a.addEventListener("click",()=>{this.#p.retry()&&this.#d.clearError(),this.#g("send"),this.#v()});let s=performance.now(),a=!1;o.addEventListener("pointerdown",l=>{a=l.target===o&&performance.now()-s>500}),o.addEventListener("click",l=>{l.target===o&&a&&this.close()}),o.addEventListener("close",()=>this.#N()),window.addEventListener("popstate",()=>this.close(),{signal:r});let c=0;return document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?c=Date.now():this.#u.listen({reconnect:Date.now()-c>3e3})},{signal:r}),o}#g(e){for(let[o,r]of Object.entries(this.#r))r.hidden=o!==e;for(let[o,{below:r}]of Object.entries(this.#s))r.hidden=o!==e;let{title:n,isHidden:i}=this.#s[e];this.#o.textContent=n,this.#o.className=`dialog-title${i?" said":""}`,this.#t.classList.toggle("is-list",e==="list"),this.#i.hidden=e==="list",e!=="list"&&this.#R(""),e!=="invoice"&&this.#b.clear()}#R(e){this.#l.textContent=e}#k(e){this.#y=e,clearInterval(this.#w),this.#u.expectFrom(e?.recipient),e&&(this.#w=setInterval(()=>this.#u.listen(),1e4))}async#S({msats:e,comment:n,anonymous:i}){let o=++this.#C,r=F(),s=()=>o!==this.#C||this.#e.signal.aborted;try{let{target:a,pubkey:c,provider:l}=await this.#p.settled(),h=await this.#f;if(s())return;let u=Mo({target:a,recipient:c,kind:this.#p.event?.kind??a.kind,msats:e,comment:n,relays:h,lnurl:l.lnurl});if(!i&&F()?.pubkey!==r?.pubkey)throw new T("notSigned");let f;if(i)f=Io(u);else{this.#d.showProgress(r?.waiting());let{signal:m}=this.#T=new AbortController,b=new Promise(y=>m.addEventListener("abort",()=>y(void 0)));f=await Promise.race([_o(u,r,m),b]),f&&!r&&this.#d.showExtension(f.pubkey)}if(!f||s())return;this.#d.showProgress(void 0);let p=await No(l,f,e);if(s())return;this.#k({bolt11:p.toLowerCase(),providerKey:l.nostrPubkey,recipient:c}),this.#g("invoice"),this.#b.show({bolt11:p,msats:e,payee:l.label}),this.#v()}catch(a){s()||this.#d.showError(pe(a,this.#h))}}#A(e){this.#m.add(e);let n=this.#y;!n||e.invoice!==n.bolt11||e.signer!==n.providerKey||(this.#k(void 0),this.#g("list"),this.#d.reset(),this.#R(this.#h.arrived),this.#m.highlight(e),this.#v())}#v(){!this.#r.send.hidden&&this.#d.focus()||(this.#r.list.hidden?Object.values(this.#r).find(e=>!e.hidden)?.focus():this.#m.element.focus())}#N(){clearInterval(this.#w),clearInterval(this.#E),this.#b.clear(),this.#e.abort(),this.#T?.abort(),this.#u.close(),this.#n.remove()}};function xr({label:t,link:e},n=t){return d("a",{href:e,target:"_blank",rel:"noopener noreferrer",title:t},n)}var cn=`/* The widget in somebody else's page. It takes that page's font and text color. */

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
`;var Qe=class{#e;#n=new Map;#t=d("ul",{class:"cards",hidden:!0});#i=d("div",{class:"waiting"},d("span"),d("span"));#a=d("p",{hidden:!0});#o=d("span");#l=nr();#r=d("button",{type:"button",class:"more",hidden:!0,onclick:()=>this.#p()},this.#o,this.#l);#s;#h=d("p",{class:"said",role:"status"});element;#c=5;#f;#u;constructor(e){this.#e=e;let{text:n}=e.card;this.#t.setAttribute("aria-label",n.received),this.#t.setAttribute("role","list"),this.#s=d("button",{type:"button",class:"more quiet",hidden:!0,onclick:()=>e.onOpen()},n.openUnverified),this.element=d("div",{},this.#t,this.#i,d("div",{class:"list-foot"},this.#a,this.#r,this.#s),this.#h)}get limit(){return this.#c}update(e){this.#f=e;let{text:n}=this.#e.card,{verified:i,hasUnverified:o,state:r,failure:s}=e,a=i.slice(0,this.#c);this.#m(a);let c=r==="unreachable"||r==="failed",l=r==="unreachable"?n.unreachable:r==="failed"?s:"";this.#t.hidden=a.length===0,this.#i.hidden=a.length>0,r==="loading"?(this.#i.className="waiting",this.#i.replaceChildren(d("span"),d("span"))):a.length>0?this.#i.replaceChildren():c||o?(this.#i.className="message",this.#i.replaceChildren(c?l:n.noneVerified)):this.#i.className!=="empty"&&(this.#i.className="empty",this.#i.replaceChildren(en(),d("div",{},...tn(n)))),this.#a.hidden=!c||a.length===0,this.#a.textContent=this.#a.hidden?"":l;let h=r==="loading",u=this.#r.matches(":focus"),f=r==="unreachable";if(h||(this.#r.hidden=!(f||r==="more"||i.length>a.length)),this.#r.setAttribute("aria-disabled",String(h)),this.#o.textContent=h?n.loading:f?n.retry:n.more,this.#l.toggleAttribute("hidden",h||f),this.#s.hidden=!o||!this.#r.hidden&&a.length>0,h||this.#u===void 0)return;let p=this.#t.children[this.#u];this.#u=void 0,this.#h.textContent=n.showing(a.length),u&&this.#r.hidden&&(p?.querySelector("a")??this.#s).focus()}#p(){let e=this.#f;if(!e||e.state==="loading")return;this.#u=this.#t.childElementCount;let{verified:n,state:i}=e;if(i==="unreachable")return this.#e.onMore();this.#c=Math.min(this.#c,n.length)+10,n.length>this.#c||i==="end"?this.update(e):this.#e.onMore()}#m(e){let n=e.map(i=>this.#n.get(i.id)??this.#d(i));for(let[i,{element:o}]of n.entries()){let r=this.#t.children[i];r!==o&&this.#t.insertBefore(o,r??null)}for(;this.#t.childElementCount>n.length;)this.#t.lastElementChild.remove()}#d(e){let n=new Ye(e,this.#e.card);return n.setVerified(!0),this.#n.set(e.id,n),n}};var et=class{limit=10;element;#e;#n=new Map;constructor(e,n){this.#e=e,this.element=d("button",{type:"button",class:"supporters",hidden:!0,onclick:n})}update({verified:e}){this.element.replaceChildren(...e.slice(0,this.limit).map(n=>this.#t(n)),d("span",{class:"said"},this.#e.text.openList)),this.element.hidden=e.length===0}#t({id:e,sender:n,msats:i}){let o=this.#n.get(e);if(o)return o;let{profiles:r,relays:s,amountColors:a,text:c,signal:l}=this.#e,h=ne(24),u=a&&ct.find(([m])=>i/1e3>=m)?.[1],f=d("span",{class:`chip ${u||""}`},h,Ri(i),d("span",{class:"said"}," sats")),p=m=>{h.alt=m,f.title=m};if(p(n?c.nameless:c.anonymousSender),n){let m=r.watch(n,b=>{p(b.name??c.nameless),Y(h,b.picture)});l.addEventListener("abort",m),r.load(n,s)}return this.#n.set(e,f),f}};function vr(){customElements.get(ce)||customElements.define(ce,class extends HTMLElement{static observedAttributes=Ci;#e;#n=!1;connectedCallback(){this.#t()}open(t){return this.#n&&this.#i(),this.#e?.open(t)}disconnectedCallback(){this.#t()}attributeChangedCallback(){this.#t()}#t(){this.#n||(this.#n=!0,queueMicrotask(()=>{this.#n&&this.#i()}))}#i(){if(this.#n=!1,this.#e?.close(),this.#e=void 0,!!this.isConnected)try{let t=this.shadowRoot??this.attachShadow({mode:"open"});this.#e=new yi(this,t,Et(this))}catch(t){console.error("[anyzap]",t)}}})}var yi=class{#e;#n;#t;#i;#a=new AbortController;#o;#l;#r;#s;#h;#c=[];#f;#u=()=>{};#p=new Promise(e=>this.#u=e);#m="loading";#d="";#b=!1;#y;#E=!1;constructor(e,n,i){this.#e=e,this.#n=i,this.#t=De(i.lang);let o=this.#i=ee(this.#t);this.#r=z(i.relays??[]),this.#l=this.#r.length>0?this.#r:J;let r=e.getAttribute("show"),s=r==="row",a=this.#C(s?o.zapShort:o.zap,r==="button"?i.view:"send"),c=()=>{this.open("list")},l=d("div",{lang:this.#t});r==="button"?l.append(a):s?(this.#o=new et(this.#T(),c),l.append(d("div",{class:"row"},this.#o.element,a))):(this.#o=new Qe({card:this.#T(),onMore:()=>{this.#R()},onOpen:c}),l.append(d("div",{class:"list-head"},d("strong",{},o.received),a),this.#o.element));let h=()=>l.className=`look ${this.#w}${i.theme?" is-named":""}`;h(),l.append(Gt(h)),Ie(l,i.color),n.replaceChildren(d("style",{},Ke+Kt+cn),l),this.#o&&this.#L()}close(){this.#a.abort()}open(e=this.#n.view){return new Je({...this.#n,view:e},{place:this.#e,onReceipt:n=>this.#k(n)})}get#w(){return this.#n.theme??Ge(this.#e)}#C(e,n){let i=d("slot"),o=d("span",{},e),r=Se(),s=()=>{let a=this.#e.textContent?.trim();o.hidden=!!a,r.toggleAttribute("hidden",!!a?.includes("\u26A1"))};return i.addEventListener("slotchange",s),s(),d("button",{type:"button",class:"zap-button",onclick:()=>{this.open(n)}},r,o,i)}#T(){let{client:e,profiles:n}=j(),{signal:i}=this.#a;return he(this.#n.target).type==="profile"&&(this.#s=new ke(e,this.#l,i)),{profiles:n,relays:this.#r,references:this.#s,checkNames:!1,amountColors:this.#n.amountColors??!0,text:this.#i,language:this.#t,signal:i}}#L(){let e=new IntersectionObserver(n=>{n.some(i=>i.isIntersecting)&&(e.disconnect(),this.#x())},{rootMargin:"200px"});e.observe(this.#e),this.#a.signal.addEventListener("abort",()=>e.disconnect())}#x(){let{client:e,profiles:n}=j(),{signal:i}=this.#a,{target:o,to:r}=this.#n,s=r?te(r):void 0,a=Fe(o,s),c=this.#h=new qe(e,a,this.#l,l=>this.#k(l));i.addEventListener("abort",()=>c.close()),new Ee({client:e,profiles:n,target:a,pubkey:s,relays:this.#r,force:!1,signal:i,listener:{onProvider:(l,h)=>{l&&this.#g({pubkey:h,signer:l.nostrPubkey})},onRelayList:l=>{this.#r.length>0||(this.#s?.addRelays(Pe(l)),c.addRelays(Ft(l))&&(this.#m==="loading"?this.#E=!0:this.#R()))},onError:()=>this.#g(null)}}),this.#R()}#g(e){this.#f=e,this.#u(),this.#A()}async#R(){let e=this.#h,{signal:n}=this.#a;if(!e)return;this.#m="loading",this.#A();let i="more";for(let o=0;o<3&&this.#S.length<=this.#o.limit;o++){if(this.#E=!1,i=await e.loadMore().catch(r=>(this.#d=pe(r,this.#i),"failed")),this.#c.length>0&&await this.#p,n.aborted)return;if(!this.#E&&(i!=="more"||!this.#f))break}this.#m=i==="end"&&this.#E?"more":i,this.#b=!0,this.#A()}#k(e){this.#a.signal.aborted||this.#c.some(({id:n})=>n===e.id)||(this.#c.push(e),this.#c.sort((n,i)=>i.createdAt-n.createdAt),this.#A())}get#S(){let e=this.#f;return e?this.#c.filter(n=>qt(n,e)):[]}#A(){let e=this.#S;if(!this.#b){if(e.length===0||this.#y)return;this.#y=setTimeout(()=>{this.#b=!0,this.#A()},1500),this.#a.signal.addEventListener("abort",()=>clearTimeout(this.#y));return}this.#o?.update({verified:e,hasUnverified:this.#f!==void 0&&e.length<this.#c.length,state:this.#m,failure:this.#d})}};var Er=Symbol.for("anyzap");function Rc(t){let e=t.composedPath().find(n=>n instanceof Element&&Pi(n));if(e)try{new Je(Et(e),{place:e.parentElement??document.body}),t.preventDefault()}catch(n){console.error("[anyzap]",n)}}function Lc(){if(typeof document>"u")return;let t=document;t[Er]||(t[Er]=!0,document.addEventListener("click",Rc,{capture:!0}),vr())}Lc();var Cc={otherLanguage:"English",login:"\u30ED\u30B0\u30A4\u30F3",retryLogin:"\u3082\u3046\u4E00\u5EA6\u8A66\u3059",approveInApp:"\u7F72\u540D\u30A2\u30D7\u30EA\u3067\u8A31\u53EF\u3057\u3066\u304F\u3060\u3055\u3044",approveInNosskey:"Nosskey\u3067\u8A31\u53EF\u3057\u3066\u304F\u3060\u3055\u3044",account:t=>t?`\u30A2\u30AB\u30A6\u30F3\u30C8: ${t}`:"\u30A2\u30AB\u30A6\u30F3\u30C8",headline:[["\u4F55\u306B\u3067\u3082"],["Zap\u3067\u304D\u308B","\u30DC\u30BF\u30F3\u3092\u4F5C\u308B\u3002"]],tagline:"ID\u304BURL\u3092\u5165\u308C\u308B\u3068\u3001\u57CB\u3081\u8FBC\u307F\u30B3\u30FC\u30C9\u3068\u30EA\u30F3\u30AF\u304C\u3067\u304D\u307E\u3059\u3002\u30ED\u30B0\u30A4\u30F3\u4E0D\u8981\u3002",source:"GitHub\u3067\u898B\u308B",readme:"\u8A73\u3057\u3044\u4F7F\u3044\u65B9",what:"\u4F55\u306BZap\u3067\u304D\u308B\u3088\u3046\u306B\u3057\u307E\u3059\u304B\uFF1F",whatHint:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3001\u6295\u7A3F\u3001\u8A18\u4E8B\u3001Web\u30DA\u30FC\u30B8\u3001\u30EA\u30EC\u30FC\u306E\u3069\u308C\u3067\u3082\u3001ID\u304BURL\u3092\u305D\u306E\u307E\u307E\u8CBC\u3063\u3066\u304F\u3060\u3055\u3044\u3002",whatLabel:"\u5BFE\u8C61\u306EID\u304BURL",mine:"\u62E1\u5F35\u6A5F\u80FD\u304B\u3089\u81EA\u5206\u306E\u516C\u958B\u9375\u3092\u5165\u308C\u308B",myAccount:"\u81EA\u5206\u306E\u516C\u958B\u9375\u3092\u5165\u308C\u308B",noKey:"\u62E1\u5F35\u6A5F\u80FD\u304B\u3089\u516C\u958B\u9375\u3092\u8AAD\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002",recognized:{profile:"Nostr\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002",event:"Nostr\u306E\u6295\u7A3F\u3067\u3059\u3002",address:"Nostr\u306E\u8A18\u4E8B\u306A\u3069\u3067\u3059\u3002",page:"Web\u30DA\u30FC\u30B8\u3067\u3059\u3002",relay:"Nostr\u306E\u30EA\u30EC\u30FC\u3067\u3059\u3002"},readAs:{profile:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3068\u3057\u3066\u6271\u3046",event:"\u6295\u7A3F\u3068\u3057\u3066\u6271\u3046",address:"\u8A18\u4E8B\u3068\u3057\u3066\u6271\u3046",page:"Web\u30DA\u30FC\u30B8\u3068\u3057\u3066\u6271\u3046",relay:"\u30EA\u30EC\u30FC\u3068\u3057\u3066\u6271\u3046"},looking:"\u540D\u524D\u3092\u8ABF\u3079\u3066\u3044\u307E\u3059...",nameNotFound:"\u3053\u306E\u540D\u524D\u306ENostr\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002npub\u3092\u8CBC\u3063\u3066\u307F\u3066\u304F\u3060\u3055\u3044\u3002",unknown:"\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002npub\u3001note\u3001nevent\u3001naddr\u3001Web\u30DA\u30FC\u30B8\u3084\u30EA\u30EC\u30FC\u306E\u30A2\u30C9\u30EC\u30B9\u3092\u8CBC\u308C\u307E\u3059\u3002",secret:"\u305D\u308C\u306F\u79D8\u5BC6\u9375\u3067\u3059\u3002\u5165\u529B\u6B04\u304B\u3089\u6D88\u3057\u307E\u3057\u305F\u3002\u3069\u3053\u306B\u3082\u9001\u3063\u3066\u3044\u307E\u305B\u3093\u304C\u3001\u79D8\u5BC6\u9375\u306F\u3069\u306E\u30B5\u30A4\u30C8\u306B\u3082\u8CBC\u3089\u306A\u3044\u3067\u304F\u3060\u3055\u3044\u3002\u4F7F\u3046\u306E\u306Fnpub\u3067\u59CB\u307E\u308B\u516C\u958B\u9375\u3067\u3059\u3002",pageScope:"\u3069\u306E\u30DA\u30FC\u30B8\u3078\u306EZap\u306B\u3057\u307E\u3059\u304B\uFF1F",accountScope:"\u4F55\u3078\u306EZap\u306B\u3057\u307E\u3059\u304B\uFF1F",thisPage:"\u4E0A\u306B\u5165\u308C\u305FURL",thisAccount:"\u4E0A\u306B\u5165\u308C\u305F\u30A2\u30AB\u30A6\u30F3\u30C8",eachPage:"\u30B3\u30FC\u30C9\u3092\u8CBC\u3063\u305F\u305D\u308C\u305E\u308C\u306E\u30DA\u30FC\u30B8\uFF08\u30D6\u30ED\u30B0\u5411\u3051\uFF09",eachPageHint:"\u30D6\u30ED\u30B0\u306E\u30C6\u30F3\u30D7\u30EC\u30FC\u30C8\u306B1\u56DE\u8CBC\u308C\u3070\u3001\u8A18\u4E8B\u3054\u3068\u306B\u96C6\u307E\u308A\u307E\u3059\u3002",who:"\u3060\u308C\u304C\u53D7\u3051\u53D6\u308A\u307E\u3059\u304B\uFF1F",whoStart:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3084\u6295\u7A3F\u3078\u306EZap\u306A\u3089\u3001\u7A7A\u306E\u307E\u307E\u3067\u6301\u3061\u4E3B\u306B\u5C4A\u304D\u307E\u3059\u3002Web\u30DA\u30FC\u30B8\u306E\u5834\u5408\u306F\u5FC5\u305A\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoOwner:"\u7A7A\u306E\u307E\u307E\u306A\u3089\u3001\u5BFE\u8C61\u306E\u6301\u3061\u4E3B\u306B\u5C4A\u304D\u307E\u3059\u3002\u5225\u306E\u4EBA\u304C\u53D7\u3051\u53D6\u308B\u3068\u304D\u3060\u3051\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoNeeded:"\u3053\u306E\u30DA\u30FC\u30B8\u3078\u306EZap\u3092\u53D7\u3051\u53D6\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoRelay:"\u7A7A\u306E\u307E\u307E\u306A\u3089\u3001\u30EA\u30EC\u30FC\u304C\u516C\u958B\u3057\u3066\u3044\u308B\u9023\u7D61\u5148\u304C\u5019\u88DC\u306B\u306A\u308A\u307E\u3059\u3002",relayNobody:"\u30EA\u30EC\u30FC\u304B\u3089\u306F\u7BA1\u7406\u8005\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u5206\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002Zap\u3092\u53D7\u3051\u53D6\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoLabel:"\u53D7\u3051\u53D6\u308B\u4EBA\u306E\u516C\u958B\u9375\uFF08npub\uFF09",needed:"\u5FC5\u9808",optional:"\u4EFB\u610F",notAccount:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002npub\u304B\u3001\u540D\u524D@\u30C9\u30E1\u30A4\u30F3\u306E\u5F62\u3067\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",checking:"Zap\u3092\u53D7\u3051\u53D6\u308C\u308B\u304B\u78BA\u8A8D\u3057\u3066\u3044\u307E\u3059...",ready:"Zap\u3092\u53D7\u3051\u53D6\u308C\u307E\u3059\u3002",notReady:"\u3053\u306E\u307E\u307E\u3067\u306FZap\u3092\u53D7\u3051\u53D6\u308C\u307E\u305B\u3093\u3002",fixAddress:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u306E\u6301\u3061\u4E3B\u304C\u3001\u81EA\u5206\u306ENostr\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u306BZap\u5BFE\u5FDC\u306ELightning\u30A2\u30C9\u30EC\u30B9\u3092\u8A2D\u5B9A\u3059\u308B\u3068\u3001\u53D7\u3051\u53D6\u308C\u308B\u3088\u3046\u306B\u306A\u308A\u307E\u3059\u3002",contact:"\u30EA\u30EC\u30FC\u304C\u9023\u7D61\u5148\u3068\u3057\u3066\u516C\u958B\u3057\u3066\u3044\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002\u53D7\u53D6\u4EBA\u306B\u3057\u306A\u3044\u5834\u5408\u3001\u9001\u308B\u4EBA\u306B\u6BCE\u56DE\u78BA\u8A8D\u3057\u3066\u3082\u3089\u3044\u307E\u3059\u3002",adopt:"\u3053\u306E\u4EBA\u3092\u53D7\u53D6\u4EBA\u306B\u3059\u308B",otherAdmin:"\u30EA\u30EC\u30FC\u304C\u516C\u958B\u3057\u3066\u3044\u308B\u7BA1\u7406\u8005\u3068\u306F\u5225\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002\u9001\u308B\u4EBA\u306B\u306F\u305D\u306E\u3053\u3068\u3092\u4F1D\u3048\u3001\u78BA\u8A8D\u3057\u3066\u3082\u3089\u3044\u307E\u3059\u3002",unknownAdmin:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u30EA\u30EC\u30FC\u306E\u7BA1\u7406\u8005\u304B\u3069\u3046\u304B\u3092\u78BA\u304B\u3081\u3089\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u9001\u308B\u4EBA\u306B\u306F\u305D\u306E\u3053\u3068\u3092\u4F1D\u3048\u3001\u78BA\u8A8D\u3057\u3066\u3082\u3089\u3044\u307E\u3059\u3002",look:"\u3069\u3046\u898B\u305B\u307E\u3059\u304B\uFF1F",shows:{list:"\u7E26\u306E\u4E00\u89A7",row:"1\u884C\u306B\u4E26\u3079\u308B",button:"\u30DC\u30BF\u30F3\u3060\u3051"},showHints:{list:"\u5C4A\u3044\u305FZap\u304C\u3001\u30DA\u30FC\u30B8\u306E\u4E2D\u306B\u7E26\u306B\u4E26\u3073\u307E\u3059\u3002",row:"\u4E26\u3093\u3060Zap\u3092\u62BC\u3059\u3068\u3001\u4E00\u89A7\u304C\u30C0\u30A4\u30A2\u30ED\u30B0\u3067\u958B\u304D\u307E\u3059\u3002",button:"\u62BC\u3059\u3068\u3001\u5C4A\u3044\u305FZap\u306E\u4E00\u89A7\u3068\u9001\u308B\u753B\u9762\u304C\u30C0\u30A4\u30A2\u30ED\u30B0\u3067\u958B\u304D\u307E\u3059\u3002"},label:"\u30DC\u30BF\u30F3\u306E\u6587\u5B57",labelHint:(t,e)=>`${e}\u6587\u5B57\u307E\u3067\u3002\u7A7A\u306E\u307E\u307E\u306A\u3089\u300C${t}\u300D\u306B\u306A\u308A\u307E\u3059\u3002`,color:"\u30DC\u30BF\u30F3\u306E\u8272",colorHint:"\u9078\u3070\u306A\u3051\u308C\u3070\u3001\u8CBC\u3063\u305F\u30DA\u30FC\u30B8\u306B\u5408\u308F\u305B\u3066\u9ED2\u304B\u767D\u306B\u306A\u308A\u307E\u3059\u3002",standard:"\u6A19\u6E96\u306B\u623B\u3059",preview:"\u30D7\u30EC\u30D3\u30E5\u30FC",lightPage:"\u660E\u308B\u3044\u30DA\u30FC\u30B8",darkPage:"\u6697\u3044\u30DA\u30FC\u30B8",sample:"\u898B\u672C\u3067\u3059\u30021\u30682\u304C\u6C7A\u307E\u308B\u3068\u3001\u3053\u3053\u306B\u672C\u7269\u304C\u51FA\u307E\u3059\u3002",resultWaiting:"1\u30682\u304C\u6C7A\u307E\u308B\u3068\u3001\u3053\u3053\u306B\u30B3\u30FC\u30C9\u3068\u30EA\u30F3\u30AF\u304C\u51FA\u307E\u3059\u3002",previewHint:"\u672C\u7269\u306E\u30A6\u30A3\u30B8\u30A7\u30C3\u30C8\u3067\u3059\u3002\u652F\u6255\u3046\u3068\u5B9F\u969B\u306B\u5C4A\u304D\u307E\u3059\u3002",previewScope:"\u30D7\u30EC\u30D3\u30E5\u30FC\u3068\u30EA\u30F3\u30AF\u306F\u30011\u3067\u5165\u308C\u305F\u3082\u306E\u5B9B\u3066\u306EZap\u3092\u8868\u793A\u3057\u307E\u3059\u3002",use:"\u4F7F\u3046",code:"\u30B5\u30A4\u30C8\u306B\u8CBC\u308B",codeHint:"HTML\u3092\u8CBC\u308C\u308B\u5834\u6240\u306B\u3001\u3053\u306E\u307E\u307E1\u56DE\u8CBC\u3063\u3066\u304F\u3060\u3055\u3044\u3002",copy:"\u30B3\u30D4\u30FC",copied:"\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F",copyFailed:"\u30B3\u30D4\u30FC\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F",link:"\u30EA\u30F3\u30AF\u304BQR\u3067\u914D\u308B",linkHint:"\u30B5\u30A4\u30C8\u304C\u306A\u304F\u3066\u3082\u4F7F\u3048\u307E\u3059\u3002\u958B\u3044\u305F\u30DA\u30FC\u30B8\u306E\u30DC\u30BF\u30F3\u304B\u3089\u9001\u308C\u307E\u3059\u3002\u30DC\u30BF\u30F3\u306E\u6587\u5B57\u3068\u8272\u3082\u3001\u3053\u3053\u3067\u9078\u3093\u3060\u3082\u306E\u306B\u306A\u308A\u307E\u3059\u3002",openLink:"\u958B\u304F",saveQr:"QR\u3092\u753B\u50CF\u3067\u4FDD\u5B58",linkLabel:"\u30EA\u30F3\u30AF",by:"\u4F5C\u3063\u305F\u4EBA:",ownZaps:"anyzap\u306B\u5C4A\u3044\u305FZap",ownZapsHint:"\u3053\u306E\u30A6\u30A3\u30B8\u30A7\u30C3\u30C8\u305D\u306E\u3082\u306E\u3078\u306E\u5FDC\u63F4\u3067\u3059\u3002",zapUs:"anyzap\u306BZap\u3092\u9001\u308B",zapFor:"Zap\u306E\u5B9B\u5148",recipient:"\u53D7\u3051\u53D6\u308B\u4EBA",badLink:"\u3053\u306E\u30EA\u30F3\u30AF\u306F\u6B63\u3057\u304F\u306A\u3044\u304B\u3001\u9014\u4E2D\u3067\u5207\u308C\u3066\u3044\u307E\u3059\u3002\u9001\u3063\u3066\u304F\u308C\u305F\u4EBA\u306B\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",makeYours:"\u81EA\u5206\u306E\u30EA\u30F3\u30AF\u3092\u4F5C\u308B"},Pc={otherLanguage:"\u65E5\u672C\u8A9E",login:"Log in",retryLogin:"Try again",approveInApp:"Approve it in your signer app",approveInNosskey:"Approve it in Nosskey",account:t=>t?`Account: ${t}`:"Account",headline:[["Make anything"],["zappable."]],tagline:"Enter an ID or URL to get embed code and a link. No login.",source:"View on GitHub",readme:"Documentation",what:"What should people zap?",whatHint:"An account, a post, an article, a web page or a relay. Paste its ID or address as it is.",whatLabel:"ID or address of the target",mine:"Fill in my npub from the extension",myAccount:"Fill in my npub",noKey:"Couldn't read your public key from the extension.",recognized:{profile:"This is a Nostr account.",event:"This is a Nostr post.",address:"This is an article or the like on Nostr.",page:"This is a web page.",relay:"This is a Nostr relay."},readAs:{profile:"Use the account instead",event:"Use the post instead",address:"Use the article instead",page:"Use the web page instead",relay:"Use it as a relay instead"},looking:"Looking up the name...",nameNotFound:"Couldn't find a Nostr account with this name. Try pasting the npub.",unknown:"Couldn't read this. You can paste an npub, note, nevent or naddr, or the address of a web page or relay.",secret:"That is a secret key. It was removed from the field and sent nowhere, but never paste it into any site. What you need is the public key, which starts with npub.",pageScope:"Which page are the Zaps for?",accountScope:"What are the Zaps for?",thisPage:"The address entered above",thisAccount:"The account entered above",eachPage:"Each page that has the code (for blogs)",eachPageHint:"Paste it once into a blog's template, and every article collects its own Zaps.",who:"Who receives the Zaps?",whoStart:"Leave this empty for an account or a post, and its owner receives the Zaps. A web page always needs it.",whoOwner:"Leave this empty, and the owner receives the Zaps. Fill it in only if somebody else should.",whoNeeded:"Enter the account that receives the Zaps for this page.",whoRelay:"If this stays empty, the contact that the relay names is suggested.",relayNobody:"The relay doesn't say who runs it. Enter the account that receives the Zaps.",whoLabel:"Public key of the recipient (npub)",needed:"Required",optional:"Optional",notAccount:"This isn't an account. Enter an npub, or a name like name@domain.",checking:"Checking whether Zaps can be received...",ready:"Ready to receive Zaps.",notReady:"Zaps can't be received yet.",fixAddress:"The owner of this account can change that by adding a Lightning address that supports Zaps to their Nostr profile.",contact:"The relay names this account as its contact. Unless you make it the recipient, everyone who sends a Zap has to confirm it.",adopt:"Make this the recipient",otherAdmin:"This isn't the administrator that the relay names. Everyone who sends a Zap is told so, and has to confirm it.",unknownAdmin:"It couldn't be checked whether this account runs the relay. Everyone who sends a Zap is told so, and has to confirm it.",look:"How should it look?",shows:{list:"A list",row:"One row",button:"Button only"},showHints:{list:"Received Zaps are listed in the page itself.",row:"Pressing the Zaps opens the whole list in a dialog.",button:"Pressing it opens a dialog with the received Zaps and the form to send one."},label:"Text of the button",labelHint:(t,e)=>`Up to ${e} characters. If this stays empty, it says \u201C${t}\u201D.`,color:"Color of the button",colorHint:"Unless you choose one, it is black or white, whichever fits the page.",standard:"Reset",preview:"Preview",lightPage:"Light page",darkPage:"Dark page",sample:"This is an example. The real one appears here after steps 1 and 2.",resultWaiting:"The code and the link appear here after steps 1 and 2.",previewHint:"This is the real widget. A payment really arrives.",previewScope:"The preview and the link show Zaps for what you entered in step 1.",use:"Use it",code:"Put it on a site",codeHint:"Paste this once, anywhere that takes HTML.",copy:"Copy",copied:"Copied!",copyFailed:"Couldn't copy",link:"Share a link or QR code",linkHint:"Works without a site. It opens a page with a button to send a Zap, in the text and color that you chose.",openLink:"Open",saveQr:"Save the QR code",linkLabel:"Link",by:"Created by",ownZaps:"Zaps for anyzap",ownZapsHint:"They support the widget itself.",zapUs:"Zap anyzap",zapFor:"Zap for",recipient:"Who receives it",badLink:"This link isn't valid, or a part of it is missing. Ask whoever sent it to you.",makeYours:"Make your own link"},we=t=>({en:Pc,ja:Cc})[t];var kr=new URL("login.js",document.currentScript.src).href,gt="anyzap-login",ln=class{#e=ne(32);element=d("button",{type:"button",class:"login",onclick:()=>{this.#f()}});#n;#t;#i;#a=()=>{};#o="";#l=0;#r=!1;#s=!1;#h;constructor(e){this.#n=e,Nc()&&this.#c(),this.#d()}set language(e){this.#n=e,this.#t&&this.#u().catch(()=>{}),this.#d()}async#c(){this.#s=!0;try{let{status:e}=await(await this.#u()).restore();e==="signed-out"&&Sr(!1)}catch{}this.#s=!1,this.#d()}async#f(){if(this.element.getAttribute("aria-busy")!=="true"){this.element.setAttribute("aria-busy","true");try{let e=await this.#u();this.#r=!1,this.element.removeAttribute("aria-busy"),this.#d(),await e.openAccount()}catch{this.#r=!0}this.element.removeAttribute("aria-busy"),this.#d()}}#u(){if(this.#t&&this.#i===this.#n)return this.#t;let e=this.#t;this.#i=this.#n;let n=this.#p(this.#n,e);return this.#t=n,n.catch(()=>{this.#t===n&&(this.#t=void 0)}),n}async#p(e,n){let i=this.#l?`${kr}?${this.#l}`:kr,{createKeytten:o}=await import(i).catch(c=>{throw this.#l++,c}),r=await n?.catch(()=>{});this.#a(),r?.destroy();let s=o({appName:"anyzap",methods:["nip07","nosskey","nip46"],permissions:["sign_event:9734"],storagePrefix:"anyzap:",locale:e,theme:"light",getProfile:async c=>{let{profiles:l}=j();await l.load(c);let{name:h,picture:u}=l.get(c)??{};return{name:h,picture:Me(u)}}});r&&await s.restore();let a=async(c,l)=>{let h=await this.#u();return await h.restore(),(await h.core.createAuthService(l).getEventSigner()).signEvent(c)};return this.#a=s.session.subscribe(({isAuthenticated:c,method:l,pubkey:h})=>{let u=F()!==void 0;Gi(c?{pubkey:h,waiting:()=>{let{approveInApp:p,approveInNosskey:m}=we(this.#n);return l==="nip46"?p:l==="nosskey"?m:void 0},signEvent:a}:void 0),(c||u)&&Sr(c),this.#m(c?h:void 0)}),s}#m(e){if(this.#h?.(),this.#h=void 0,this.#o="",Y(this.#e,void 0),e){let{profiles:n}=j();this.#h=n.watch(e,({name:i,picture:o})=>{this.#o=i??"",Y(this.#e,o),this.#d()}),n.load(e)}this.#d()}#d(){let{login:e,account:n,retryLogin:i}=we(this.#n),o=F()!==void 0||this.#s;this.element.classList.toggle("has-picture",o),o?this.element.setAttribute("aria-label",n(this.#o)):this.element.removeAttribute("aria-label"),this.element.title=o?n(this.#o):"",this.element.replaceChildren(o?this.#e:this.#r?i:e)}};function Nc(){try{return(sessionStorage.getItem(gt)??localStorage.getItem(gt))==="1"}catch{return!1}}function Sr(t){try{sessionStorage.setItem(gt,t?"1":"0"),t?localStorage.setItem(gt,"1"):localStorage.removeItem(gt)}catch{}}var Bc=/(?:npub|nprofile|note|nevent|naddr)1[02-9ac-hj-np-z]{20,}/i,Ar=String.raw`(?:[\p{L}\p{N}-]+\.)+[\p{L}\p{N}-]{2,}(?::\d+)?`,Mc=new RegExp(`^${Ar}(?:[/?#]\\S*)?$`,"u"),Ic=new RegExp(`^([\\w.+-]+)@(${Ar})$`,"u");function Tr(t){let e=t.trim();if(/(?:nsec|ncryptsec)1/i.test(e))return"secret";let n=/^https?:/i.test(e)?e:Mc.test(e)?`https://${e}`:void 0;if(n){let r=dn(n);if(!r)return"unknown";let s=e.match(Bc)?.[0],a=s&&dn(s);if(a)return{...a,other:r};let c=new URL(n),l=c.pathname==="/"&&!c.search?dn(`wss://${c.host}`):void 0;return{...r,other:l}}let[,i,o]=e.match(Ic)??[];return i&&o?{name:i,domain:o}:dn(e)??"unknown"}function dn(t){try{let{type:e}=he(t);return{id:t.replace(/^nostr:/i,""),type:e}}catch{return}}async function Rr(t,e,n){let i=new URL(`https://${e}/.well-known/nostr.json`);i.searchParams.set("name",t.toLowerCase());try{let o=await fetch(i,{signal:n,credentials:"omit"}),{names:r}=await o.json(),s=r?.[t.toLowerCase()]??r?.[t];return typeof s=="string"&&/^[0-9a-f]{64}$/i.test(s)?s.toLowerCase():void 0}catch{return}}var _c=300,Oc=[0,300,1e3,3e3],bt=class{#e;#n;#t;#i=d("span",{class:"need",hidden:!0});#a=d("span");#o=d("button",{type:"button",class:"link-button",hidden:!0});element;#l;#r;constructor(e){this.#e=e;let{label:n,placeholder:i}=e;this.#n=d("input",{type:"text",placeholder:i,autocomplete:"off",autocapitalize:"off",spellcheck:!1}),this.#t=d("button",{type:"button",hidden:!0,onclick:()=>this.#h()}),this.element=d("div",{class:"field"},d("label",{},d("span",{class:"field-label"},n,this.#i),this.#n),this.#t,d("p",{class:"status",role:"status"},this.#a," ",this.#o)),this.#n.addEventListener("input",()=>{clearTimeout(this.#l),this.#l=setTimeout(()=>this.#f(),_c)}),this.#s(),Ct(()=>this.#s());for(let o of Oc)setTimeout(()=>this.#s(),o)}#s(){let{mine:e,myAccount:n}=this.#e.text,i=F();this.#t.textContent=i?n:e,this.#t.hidden=!i&&!window.nostr?.getPublicKey}setNeed(e){let{needed:n,optional:i}=this.#e.text;this.#i.hidden=e===void 0,this.#i.textContent=e?n:i,this.#i.classList.toggle("is-needed",e===!0),this.#n.setAttribute("aria-required",String(e===!0))}get value(){return this.#n.value}set(e){this.#n.value=e,this.#f()}async#h(){try{this.set($(F()?.pubkey??await window.nostr.getPublicKey()))}catch{this.#c(this.#e.text.noKey,"bad")}}#c(e,n=""){this.#a.textContent=e,this.#a.className=n,this.#o.hidden=!0}#f(){clearTimeout(this.#l),this.#r?.abort();let{text:e,accountsOnly:n,onRead:i}=this.#e;if(!this.#n.value.trim()){this.#c(""),i(void 0);return}let o=Tr(this.#n.value);o==="secret"?(this.#n.value="",this.#c(e.secret,"bad"),i(void 0)):o==="unknown"?(this.#c(n?e.notAccount:e.unknown,"bad"),i(void 0)):"name"in o?this.#u(o.name,o.domain):this.#p(o,o.other)}async#u(e,n){let{text:i,onRead:o}=this.#e,{signal:r}=this.#r=new AbortController;this.#c(i.looking),o(void 0);let s=await Rr(e,n,r);r.aborted||(s?this.#p({id:$(s),type:"profile"}):this.#c(i.nameNotFound,"bad"))}#p(e,n){let{text:i,accountsOnly:o,onRead:r}=this.#e;if(o){if(e.type!=="profile"){this.#c(i.notAccount,"bad"),r(void 0);return}this.#c(""),r({...e,id:$(te(e.id))});return}this.#c(i.recognized[e.type],"good"),n&&(this.#o.textContent=i.readAs[n.type],this.#o.onclick=()=>this.#p(n,e),this.#o.hidden=!1),r(e)}};var tt=class{#e;#n;#t=ne(44);#i=d("a",{class:"person-name",target:"_blank",rel:"noopener noreferrer"});#a=d("div",{class:"person-id"});#o=d("div",{class:"person-id"});#l=d("div",{class:"person",hidden:!0},this.#t,d("div",{},this.#i,this.#o,this.#a));#r=d("p",{class:"status",role:"status"});element=d("div",{},this.#l,this.#r);#s;constructor(e,n){this.#e=e,this.#n=n}say(e){this.#s?.abort(),this.#l.hidden=!0,this.#h("",e)}check(e,n,i,o={}){this.#s?.abort();let r=this.#s=new AbortController,{signal:s}=r,{client:a,profiles:c}=j(),l=n?te(n):void 0,h,u=(p,m)=>{let b=$(p);this.#i.textContent=m?.name??this.#n.nameless,this.#i.title=m?.name??"",this.#i.href=`https://njump.me/${b}`,this.#a.textContent=ge(b),Y(this.#t,m?.picture),this.#l.hidden=!1},f;this.#l.hidden=!0,this.#o.textContent="",this.#h("",this.#e.checking),new Ee({client:a,profiles:c,target:Fe(e,l),pubkey:l,relays:i,force:!0,signal:s,listener:{onPubkey:p=>f=p,onProfile:(p,m)=>{u(m,p),h!==m&&(h=m,o.onFound?.(m))},onProvider:p=>{this.#o.textContent=p?.label??"",p?this.#h("good",this.#e.ready):this.#h("",this.#e.checking)},onDoubt:p=>o.onDoubt?.(p),onError:p=>{f&&!h&&u(f);let{notReady:m,fixAddress:b}=this.#e,y=p instanceof T&&["noAddress","zapsUnsupported"].includes(p.code);this.#h("bad",[m,pe(p,this.#n),y?b:""].join(" ")),p instanceof T&&["noRelayContact","relayUnreachable"].includes(p.code)&&o.onNobody?.()}}})}#h(e,n){this.#r.className=`status ${e}`,this.#r.textContent=n}};var Lr="http://www.w3.org/2000/svg",Hc={ja:[[1e4,"\u3081\u3061\u3083\u304F\u3061\u3083\u52A9\u304B\u308A\u307E\u3057\u305F\uFF01"],[1e3,"\u3044\u3064\u3082\u898B\u3066\u307E\u3059\u3001\u5FDC\u63F4\u3057\u3066\u307E\u3059\uFF01"],[21,"\u30CA\u30A4\u30B9\u26A1"]],en:[[1e4,"This helped so much!"],[1e3,"Love your work, keep it up!"],[21,"Nice \u26A1"]]};function Cr(t,e,n,i){let o=ee(e),r={profiles:j().profiles,relays:[],checkNames:!1,amountColors:!0,text:o,language:e,signal:new AbortController().signal},s=Hc[e].map(([f,p],m)=>({id:String(m),createdAt:Math.floor(Date.now()/1e3)-60*(3+m*50),signer:"",comment:p,msats:f*1e3,invoice:"",recipient:""})),a=t==="row"?o.zapShort:o.zap,c=d("span",{class:"zap-button"},Se(),n||a),l=d("div",{});if(t==="button")l.append(c);else{let f=t==="row"?new et(r,()=>{}):new Qe({card:r,onMore(){},onOpen(){}});f.update({verified:s,hasUnverified:!1,state:"end",failure:""});let p=t==="list"?d("div",{class:"list-head"},d("strong",{},o.received),c):void 0;l.append(...p?[p,f.element]:[d("div",{class:"row"},f.element,c)])}let h=d("div",{class:"sample"});h.inert=!0;let u=()=>l.className=`look ${h.isConnected?Ge(h):"dark"}`;return u(),requestAnimationFrame(u),l.append(Gt(u)),Ie(l,i),h.attachShadow({mode:"open"}).append(d("style",{},Ke+cn),l),h}function Pr(t){let e=document.createElementNS(Lr,"svg");e.setAttribute("viewBox","0 0 72 48"),e.setAttribute("aria-hidden","true");let n={list:[[8,6,56,10,"#d00000"],[8,19,56,10,"#ffb300"],[8,32,56,10,"#1565c0"]],row:[[3,18,16,12,"#d00000"],[22,18,16,12,"#ffb300"],[43,18,26,12,"#0f0f0f"]],button:[[20,17,32,14,"#0f0f0f"]]};for(let[i,o,r,s,a]of n[t]){let c=document.createElementNS(Lr,"rect");for(let[l,h]of Object.entries({x:i,y:o,width:r,height:s,fill:a,rx:2}))c.setAttribute(l,String(h));e.append(c)}return e}var zc=8,hn=30,Uc="https://cdn.jsdelivr.net/npm/anyzap@1";function yt(t){let{id:e,npub:n,relays:i,color:o,perPage:r,show:s}=t;return{target:r?"page":e,...n&&{to:n},...i.length>0&&{relays:i.join(",")},...s!=="list"&&{show:s},...o&&{color:o}}}function Br(t){return[`<any-zap
${Object.entries(yt(t)).map(([n,i])=>`  ${n}="${Nr(i)}"`).join(`
`)}>${Nr(t.label??"")}</any-zap>`,`<script src="${Uc}" async><\/script>`].join(`
`)}var Nr=t=>t.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function un(t){let e=t.replace(/(?![\u200c\u200d\ufe0e\ufe0f])[\p{DI}\p{Cs}]/gu,"").replace(/[\s\p{Cc}]+/gu," ").replace(new RegExp("(\\p{M}{3})\\p{M}+","gu"),"$1").trim().slice(0,hn).replace(new RegExp("\\p{Cs}$","u"),"").trim();return/[\p{L}\p{N}\p{P}\p{S}]/u.test(e)?e:void 0}function Mr(t,{id:e,npub:n,relays:i,color:o,label:r}){let s=new URLSearchParams({target:e});n&&s.set("to",n),i.length>0&&s.set("relays",i.join(",")),o&&s.set("color",o.slice(1)),r&&s.set("label",r);let a=new URL(t);return a.hash=s.toString().replaceAll("%3A",":").replaceAll("%2F","/").replaceAll("%2C",","),a.href}function Ir(t){let e=new URLSearchParams(t.replace(/^#/,"")),n=e.get("target")??"",i=e.get("to")??void 0;try{let{type:r}=he(n);if(i===void 0&&r==="page")return;i!==void 0&&te(i)}catch{return}let o=e.get("color")??"";return{id:n,npub:i,relays:z((e.get("relays")??"").split(","),{publicOnly:!0}).slice(0,zc),color:/^[0-9a-f]{6}$/i.test(o)?`#${o}`:void 0,label:un(e.get("label")??"")}}var _r="#0f0f0f",Or=["list","row","button"],Zc=300,$c=2e3,Ae=1024,fn=class{#e;#n;#t;#i;#a;#o=d("fieldset",{hidden:!0});#l=d("div",{class:"note",hidden:!0});#r=d("p",{class:"hint"});#s=d("input",{type:"color",value:_r});#h=d("button",{type:"button",class:"link-button",hidden:!0});#c=d("span",{class:"hint"});#f=d("input",{type:"text",maxLength:hn});#u;#p;#m;#d=d("div",{class:"stage-page"});#b;#y;#E=d("code");#w;#C=d("a",{class:"button",target:"_blank",rel:"noopener"});#T=d("p",{class:"hint",role:"status"});#L=d("div",{class:"qr"});element;#x;#g;#R=!1;#k=!1;#S=!1;#A="list";#v;#N="";#M;constructor(e,n){let i=this.#e=we(e);this.#n=n,this.#m=e,this.#t=new tt(i,ee(e)),this.#w=d("input",{type:"text",readOnly:!0,label:i.linkLabel}),this.#i=new bt({text:i,label:i.whatLabel,placeholder:"npub1... / https://... / wss://...",onRead:o=>{this.#x=o,this.#S=!1,this.#k=!1,this.#Z(),this.#B()}}),this.#a=new bt({text:i,label:i.whoLabel,placeholder:"npub1... / name@domain",accountsOnly:!0,onRead:o=>{this.#g=o?.id,this.#R=!o&&this.#a.value.trim()!=="",this.#B()}}),this.#y=d("p",{class:"hint",hidden:!0},i.previewScope),this.#b=d("p",{class:"hint"}),this.#u=d("p",{class:"hint waiting"},i.resultWaiting),this.#p=this.#U(),this.element=d("div",{class:"setup"},d("div",{class:"steps"},wi("1",i.what,d("p",{class:"hint"},i.whatHint),this.#i.element,this.#o),wi("2",i.who,this.#r,this.#a.element,this.#t.element,this.#l),this.#P()),this.#z(),d("div",{class:"results"},d("h2",{class:"said"},i.use),this.#u,this.#p)),this.#B()}restore(e){this.#f.value=e.#f.value,this.#s.value=e.#s.value,this.#v=e.#v,this.#i.set(e.#i.value),this.#a.set(e.#a.value);for(let n of["kind","scope","page"]){let i=r=>[...r.element.querySelectorAll(`input[name="${n}"]`)],o=i(this)[i(e).findIndex(({checked:r})=>r)];o&&(o.checked=!0,o.dispatchEvent(new Event("change")))}e.#t.say("")}#P(){let{look:e,shows:n,label:i,color:o,colorHint:r,standard:s}=this.#e,a=xi("kind",Or.map(l=>[n[l],l]),"list",l=>{this.#A=l,this.#B()});a.forEach((l,h)=>l.append(Pr(Or[h]))),this.#f.addEventListener("input",()=>this.#B()),this.#s.addEventListener("input",()=>{this.#v=this.#s.value,this.#B()});let c=()=>{this.#s.value=_r,this.#v=void 0,this.#B()};return this.#h.textContent=s,this.#h.addEventListener("click",()=>{this.#s.focus(),c()}),wi("3",e,d("fieldset",{class:"kinds"},d("legend",{class:"said"},e),...a),this.#T,d("label",{class:"field"},d("span",{class:"field-label"},i),this.#f,this.#c),d("div",{class:"field"},d("label",{},d("span",{class:"field-label"},o),this.#s),this.#h,d("p",{class:"hint"},r)))}#z(){let{preview:e,lightPage:n,darkPage:i}=this.#e,o=xi("page",[[n,!1],[i,!0]],!0,r=>{this.#d.classList.toggle("is-light",!r)});return d("div",{class:"stage"},d("div",{class:"stage-inside"},d("div",{class:"stage-head"},d("h2",{},e),d("fieldset",{class:"pages"},d("legend",{class:"said"},e),...o)),this.#d,this.#b,this.#y))}#U(){let e=this.#e;return this.#w.addEventListener("focus",()=>this.#w.select()),this.#C.textContent=e.openLink,d("div",{hidden:!0},d("section",{},d("h3",{},e.code),d("p",{class:"hint"},e.codeHint),d("pre",{tabIndex:0},this.#E),this.#I("main-button",()=>this.#E.textContent??"")),d("section",{},d("h3",{},e.link),d("p",{class:"hint"},e.linkHint),d("div",{class:"field-row"},this.#w,this.#C),this.#I("main-button",()=>this.#w.value),this.#L,d("button",{type:"button",onclick:()=>this.#j()},e.saveQr)))}#I(e,n){let{copy:i,copied:o,copyFailed:r}=this.#e,s=d("button",{type:"button",class:e},i);return s.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(n()),s.textContent=o}catch{s.textContent=r}setTimeout(()=>s.textContent=i,$c)}),s}#Z(){let{pageScope:e,accountScope:n,thisPage:i,thisAccount:o,eachPage:r,eachPageHint:s}=this.#e,a=this.#x?.type;if(this.#o.hidden=a!=="profile"&&a!=="page",this.#o.hidden)return;let c=a==="page",l=[[c?i:o,!1],[r,!0]];this.#o.replaceChildren(d("legend",{},c?e:n),...xi("scope",l,this.#S,h=>{this.#S=h,this.#B()}),d("p",{class:"hint"},s))}get#_(){return!this.#R&&(this.#g!==void 0||!this.#O)}get#O(){return this.#k||this.#x?.type==="page"}get#$(){let e=this.#x;if(!e||!this.#_)return;let n=this.#S&&e.type==="profile"?$(te(e.id)):void 0;return{id:e.id,npub:this.#g??n,relays:[],color:this.#v,perPage:this.#S,show:this.#A,label:un(this.#f.value)}}#B(){this.#a.setNeed(this.#x&&this.#O),this.#r.textContent=this.#D(),this.#V();let{zap:e,zapShort:n}=ee(this.#m);this.#T.textContent=this.#e.showHints[this.#A],this.#c.textContent=this.#e.labelHint(this.#A==="row"?n:e,hn),this.#h.hidden=this.#v===void 0;let i=this.#$;if(this.#u.hidden=i!==void 0,this.#p.hidden=i===void 0,clearTimeout(this.#M),this.#b.textContent=i?this.#e.previewHint:this.#e.sample,!i){this.#y.hidden=!0,this.#d.replaceChildren(Cr(this.#A,this.#m,un(this.#f.value),this.#v));return}this.#y.hidden=!i.perPage,this.#E.textContent=Br(i);let o=Mr(this.#n,this.#H(i));o!==this.#w.value&&(this.#w.value=o,this.#C.href=o,this.#L.replaceChildren(Jt(o))),this.#M=setTimeout(()=>this.#q(i),Zc)}#D(){let{whoStart:e,whoNeeded:n,whoRelay:i,whoOwner:o,relayNobody:r}=this.#e;if(this.#k)return r;switch(this.#x?.type){case void 0:return e;case"page":return n;case"relay":return i;default:return o}}#H(e){return{...e,npub:this.#g}}#q(e){let n=this.#d.querySelector(ce)??document.createElement(ce),i={...yt({...this.#H(e),perPage:!1}),lang:this.#m};for(let r of n.getAttributeNames())r in i||n.removeAttribute(r);for(let[r,s]of Object.entries(i))n.getAttribute(r)!==s&&n.setAttribute(r,s);let o=e.label??"";n.textContent!==o&&(n.textContent=o),n.isConnected||this.#d.replaceChildren(n)}#V(){let e=this.#x,n=this.#_?e?.id??this.#g:void 0,i=n?`${n} ${this.#g??""}`:"";if(n||this.#t.say(""),i===this.#N||(this.#N=i,this.#l.hidden=!0,!n))return;let o=!1;this.#t.check(n,this.#g,[],{onDoubt:r=>{o=r==="contact";let{otherAdmin:s,unknownAdmin:a}=this.#e,c=r==="otherAdmin"?s:r==="unknownAdmin"?a:void 0;c&&(this.#l.replaceChildren(d("p",{},c)),this.#l.hidden=!1)},onNobody:()=>{this.#k=!0,this.#B()},onFound:r=>{o&&this.#W($(r))}})}#W(e){let{contact:n,adopt:i}=this.#e,o=()=>this.#a.set(e);this.#l.replaceChildren(d("p",{},n),d("button",{type:"button",onclick:o},i)),this.#l.hidden=!1}#j(){let e=this.#L.querySelector("svg");if(!e)return;let n=new Image;n.onload=()=>{let o=d("canvas",{width:Ae,height:Ae}),r=o.getContext("2d");r.fillStyle="#fff",r.fillRect(0,0,Ae,Ae),r.imageSmoothingEnabled=!1,r.drawImage(n,0,0,Ae,Ae),d("a",{href:o.toDataURL("image/png"),download:"zap-qr.png"}).click()};let i=e.cloneNode(!0);i.setAttribute("width",String(Ae)),i.setAttribute("height",String(Ae)),n.src=`data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(i))}`}};function wi(t,e,...n){return d("section",{},d("h2",{},d("span",{class:"number"},t),e),...n)}function xi(t,e,n,i){return e.map(([o,r])=>{let s=d("input",{type:"radio",name:t,checked:r===n});return s.addEventListener("change",()=>i(r)),d("label",{class:"choice"},s,d("span",{},o))})}function Hr(t,e,n){let i=we(t),o=Ir(e),r=d("p",{class:"make-yours"},d("a",{href:n.href},i.makeYours));if(!o)return{element:d("section",{class:"share"},d("p",{role:"alert"},i.badLink),r),close(){}};let{id:s,npub:a,relays:c}=o,l=new AbortController,{type:h,label:u,link:f}=he(s),p=d("a",{class:"share-target",href:f,target:"_blank",rel:"noopener noreferrer"},u);(h==="event"||h==="address")&&Dc(o,p,l.signal);let m=new tt(i,ee(t)),b=d("p",{class:"note",hidden:!0});m.check(s,a,c,{onDoubt:L=>{L!=="otherAdmin"&&L!=="unknownAdmin"||(b.textContent=ee(t).doubts[L],b.hidden=!1)}});let y=document.createElement(ce),I=yt({...o,perPage:!1,show:"list"});for(let[L,q]of Object.entries(I))y.setAttribute(L,q);return y.setAttribute("lang",t),y.textContent=o.label??"",{element:d("section",{class:"share"},d("h2",{},i.zapFor),p,d("h2",{},i.recipient),m.element,b,y,r),close(){l.abort()}}}function Dc({id:t,relays:e},n,i){let{eventId:o,address:r,relayHints:s}=je(t),a=z(s,{publicOnly:!0}).slice(0,3),c=z([...e.length>0?e:J,...a]);new ke(j().client,c,i).watch(o??r,h=>n.textContent=h.text)}var Ei=document.querySelector("main"),nt=Ei.dataset.page==="share",vi=new URL(nt?"../":"./",document.location.href.replace(/[?#].*/,"")),zr="https://github.com/Lokuyow/anyzap",Zr=De(void 0),Ur=new ln(Zr),pn,mn;function $r(t){let e=we(t);document.documentElement.lang=t,Ur.language=t;let n=t==="ja"?"en":"ja",i={target:"_blank",rel:"noopener"};pn?.close(),pn=void 0;let o;if(nt)pn=Hr(t,document.location.hash,vi),o=pn.element;else{let c=mn;mn=new fn(t,new URL("zap/",vi)),c&&mn.restore(c),o=mn.element}let r=d("nav",{},d(nt?"h1":"span",{class:"brand"},d("a",{href:vi.href},"anyzap")),d("div",{class:"bar-end"},d("button",{type:"button",class:"link-button",lang:n,onclick:()=>$r(n)},e.otherLanguage),Ur.element)),s=nt?d("header",{class:"slim"},r):d("header",{},r,d("h1",{},...e.headline.flatMap(qc)),d("p",{},e.tagline));if(Ei.replaceChildren(s,o),nt)return;let a=document.createElement("any-zap");for(let[c,l]of Object.entries(Vc))a.setAttribute(c,l);a.setAttribute("lang",t),a.setAttribute("heading",e.ownZaps),a.textContent=e.zapUs,Ei.append(d("div",{class:"own-zaps"},d("section",{},d("h2",{},e.ownZaps),d("p",{class:"hint"},e.ownZapsHint),a)),d("footer",{},d("p",{},d("a",{href:zr,...i},e.source)," \u30FB ",d("a",{href:`${zr}#readme`,...i},e.readme)),d("p",{},`${e.by} `,d("a",{href:"https://lokuyow.github.io/",...i},"Lokuyow"))))}function qc(t){return[d("span",{},...t.flatMap((e,n)=>n>0?[d("wbr"),e]:[e]))," "]}var Vc={show:"row",target:"https://lokuyow.github.io/anyzap/",to:"npub1a3pvwe2p3v7mnjz6hle63r628wl9w567aw7u23fzqs062v5vqcqqu3sgh3"};$r(Zr);nt&&window.addEventListener("hashchange",()=>document.location.reload());})();
