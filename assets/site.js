/*! anyzap | MIT License | (c) 2024 Lokuyow | https://github.com/Lokuyow/anyzap
Includes parts of nostr-components (MIT, (c) 2025 saiy2k), and the libraries named in THIRD_PARTY_LICENSES.txt */
"use strict";(()=>{function d(t,e={},...n){let i=document.createElement(t),{class:o,label:r,...s}=e;return o&&(i.className=o),r&&i.setAttribute("aria-label",r),Object.assign(i,s),i.append(...n.filter(a=>a!==void 0)),i}var wi=new Intl.NumberFormat(void 0,{numberingSystem:"latn"}),Br=wi.formatToParts(1e6).find(({type:t})=>t==="group")?.value??",",V=t=>wi.format(t);function xi(t){let e=t.normalize("NFKC").replaceAll(Br,"").replace(/\s/g,"");return/^\d+$/.test(e)?Number(e):NaN}var vi=t=>V(Math.floor(t/1e3)),Mr=[["year",365*24*3600],["month",720*3600],["day",24*3600],["hour",3600],["minute",60]];function Ei(t,e){let n=Math.max(0,Date.now()/1e3-t),[i,o]=Mr.find(([,s])=>n>=s)??["second",1];return new Intl.RelativeTimeFormat(e,{style:"short",numeric:"auto"}).format(i==="second"?0:-Math.floor(n/o),i)}function wt(t){if(t)try{let e=new URL(t);return e.protocol==="https:"||e.protocol==="http:"?e.href:void 0}catch{return}}function fn(t){let[e=0,n=0,i=0]=t.map(o=>o<=.04045?o/12.92:((o+.055)/1.055)**2.4);return .2126*e+.7152*n+.0722*i}var _r=.179;function Ne(t,e){let n=e?.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i)?.[1];if(!n)return;let i=n.length===3?[...n].map(r=>r+r).join(""):n,o=fn([0,2,4].map(r=>parseInt(i.slice(r,r+2),16)/255));t.style.setProperty("--button",`#${i}`),t.style.setProperty("--on-button",o>_r?"#000":"#fff"),t.style.setProperty("--bolt","currentColor")}var re="any-zap",Si=["target","to","relays","show","view","heading","color","theme","amount-colors","anonymous","lang"];function ki(t){return t.localName===re?!1:t.hasAttribute("data-anyzap-target")?!0:t.hasAttribute("data-nzv-id")?!t.hasAttribute("data-zap-view-id"):t.hasAttribute("data-npub")&&!window.nostrZap}function xt(t){let e=t.localName===re;if(!e&&!t.hasAttribute("data-anyzap-target"))return Ir(t);let n=a=>Ti(t,e?a:`data-anyzap-${a}`),i=n("target");if(!i)throw new Error("The element names nothing to zap");let o=n("view"),r=n("theme"),s=t.getAttribute(e?"anonymous":"data-anyzap-anonymous");return{target:i==="page"?Hr():i,to:n("to"),relays:n("relays")?.split(","),heading:n("heading"),view:Or(o)?o:"list",amountColors:n("amount-colors")!=="false",anonymous:s!==null&&s!=="false",lang:n("lang"),color:n("color"),theme:r==="light"||r==="dark"?r:void 0}}function Ir(t){let e=o=>Ti(t,`data-${o}`),n=e("nzv-id"),i=n??e("naddr")??e("note-id")??e("npub");if(!i)throw new Error("The element names nothing to zap");return{target:i,to:e("npub"),relays:(e("relay-urls")??e("relays"))?.split(","),heading:e("title"),view:n?"list":"send",amountColors:e("zap-color-mode")?.toLowerCase()!=="false",anonymous:e("anon")==="true",color:e("button-color")}}var Ti=(t,e)=>t.getAttribute(e)?.trim()||void 0,Or=t=>t==="list"||t==="send";function Hr(){return[document.querySelector('link[rel="canonical"][href]')?.href,document.querySelector('meta[property="og:url"]')?.content].map(wt).find(e=>e!==void 0)??document.location.href}function pn(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"}function Be(t,e=""){if(!Number.isSafeInteger(t)||t<0){let n=e&&`"${e}" `;throw new Error(`${n}expected integer >= 0, got ${t}`)}}function O(t,e,n=""){let i=pn(t),o=t?.length,r=e!==void 0;if(!i||r&&o!==e){let s=n&&`"${n}" `,a=r?` of length ${e}`:"",c=i?`length=${o}`:`type=${typeof t}`;throw new Error(s+"expected Uint8Array"+a+", got "+c)}return t}function mn(t,e=!0){if(t.destroyed)throw new Error("Hash instance has been destroyed");if(e&&t.finished)throw new Error("Hash#digest() has already been called")}function Ri(t,e){O(t,void 0,"digestInto() output");let n=e.outputLen;if(t.length<n)throw new Error('"digestInto() output" expected to be of length >='+n)}function nt(...t){for(let e=0;e<t.length;e++)t[e].fill(0)}function vt(t){return new DataView(t.buffer,t.byteOffset,t.byteLength)}function te(t,e){return t<<32-e|t>>>e}var Li=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",zr=Array.from({length:256},(t,e)=>e.toString(16).padStart(2,"0"));function M(t){if(O(t),Li)return t.toHex();let e="";for(let n=0;n<t.length;n++)e+=zr[t[n]];return e}var he={_0:48,_9:57,A:65,F:70,a:97,f:102};function Ai(t){if(t>=he._0&&t<=he._9)return t-he._0;if(t>=he.A&&t<=he.F)return t-(he.A-10);if(t>=he.a&&t<=he.f)return t-(he.a-10)}function I(t){if(typeof t!="string")throw new Error("hex string expected, got "+typeof t);if(Li)return Uint8Array.fromHex(t);let e=t.length,n=e/2;if(e%2)throw new Error("hex string expected, got unpadded hex of length "+e);let i=new Uint8Array(n);for(let o=0,r=0;o<n;o++,r+=2){let s=Ai(t.charCodeAt(r)),a=Ai(t.charCodeAt(r+1));if(s===void 0||a===void 0){let c=t[r]+t[r+1];throw new Error('hex string expected, got non-hex character "'+c+'" at index '+r)}i[o]=s*16+a}return i}function se(...t){let e=0;for(let i=0;i<t.length;i++){let o=t[i];O(o),e+=o.length}let n=new Uint8Array(e);for(let i=0,o=0;i<t.length;i++){let r=t[i];n.set(r,o),o+=r.length}return n}function Ci(t,e={}){let n=(o,r)=>t(r).update(o).digest(),i=t(void 0);return n.outputLen=i.outputLen,n.blockLen=i.blockLen,n.create=o=>t(o),Object.assign(n,e),Object.freeze(n)}function it(t=32){let e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");return e.getRandomValues(new Uint8Array(t))}var Pi=t=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,t])});function _i(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"}function Ii(t,e){return Array.isArray(e)?e.length===0?!0:t?e.every(n=>typeof n=="string"):e.every(n=>Number.isSafeInteger(n)):!1}function Ur(t){if(typeof t!="function")throw new Error("function expected");return!0}function rt(t,e){if(typeof e!="string")throw new Error(`${t}: string expected`);return!0}function Oi(t){if(!Number.isSafeInteger(t))throw new Error(`invalid integer: ${t}`)}function gn(t){if(!Array.isArray(t))throw new Error("array expected")}function Hi(t,e){if(!Ii(!0,e))throw new Error(`${t}: array of strings expected`)}function zi(t,e){if(!Ii(!1,e))throw new Error(`${t}: array of numbers expected`)}function Zr(...t){let e=r=>r,n=(r,s)=>a=>r(s(a)),i=t.map(r=>r.encode).reduceRight(n,e),o=t.map(r=>r.decode).reduce(n,e);return{encode:i,decode:o}}function $r(t){let e=typeof t=="string"?t.split(""):t,n=e.length;Hi("alphabet",e);let i=new Map(e.map((o,r)=>[o,r]));return{encode:o=>(gn(o),o.map(r=>{if(!Number.isSafeInteger(r)||r<0||r>=n)throw new Error(`alphabet.encode: digit index outside alphabet "${r}". Allowed: ${t}`);return e[r]})),decode:o=>(gn(o),o.map(r=>{rt("alphabet.decode",r);let s=i.get(r);if(s===void 0)throw new Error(`Unknown letter: "${r}". Allowed: ${t}`);return s}))}}function Dr(t=""){return rt("join",t),{encode:e=>(Hi("join.decode",e),e.join(t)),decode:e=>(rt("join.decode",e),e.split(t))}}var Ui=(t,e)=>e===0?t:Ui(e,t%e),St=(t,e)=>t+(e-Ui(t,e)),Et=(()=>{let t=[];for(let e=0;e<40;e++)t.push(2**e);return t})();function bn(t,e,n,i){if(gn(t),e<=0||e>32)throw new Error(`convertRadix2: wrong from=${e}`);if(n<=0||n>32)throw new Error(`convertRadix2: wrong to=${n}`);if(St(e,n)>32)throw new Error(`convertRadix2: carry overflow from=${e} to=${n} carryBits=${St(e,n)}`);let o=0,r=0,s=Et[e],a=Et[n]-1,c=[];for(let l of t){if(Oi(l),l>=s)throw new Error(`convertRadix2: invalid data word=${l} from=${e}`);if(o=o<<e|l,r+e>32)throw new Error(`convertRadix2: carry overflow pos=${r} from=${e}`);for(r+=e;r>=n;r-=n)c.push((o>>r-n&a)>>>0);let h=Et[r];if(h===void 0)throw new Error("invalid carry");o&=h-1}if(o=o<<n-r&a,!i&&r>=e)throw new Error("Excess padding");if(!i&&o>0)throw new Error(`Non-zero padding: ${o}`);return i&&r>0&&c.push(o>>>0),c}function qr(t,e=!1){if(Oi(t),t<=0||t>32)throw new Error("radix2: bits should be in (0..32]");if(St(8,t)>32||St(t,8)>32)throw new Error("radix2: carry overflow");return{encode:n=>{if(!_i(n))throw new Error("radix2.encode input should be Uint8Array");return bn(Array.from(n),8,t,!e)},decode:n=>(zi("radix2.decode",n),Uint8Array.from(bn(n,t,8,e)))}}function Ni(t){return Ur(t),function(...e){try{return t.apply(null,e)}catch{}}}var yn=Zr($r("qpzry9x8gf2tvdw0s3jn54khce6mua7l"),Dr("")),Bi=[996825010,642813549,513874426,1027748829,705979059];function ot(t){let e=t>>25,n=(t&33554431)<<5;for(let i=0;i<Bi.length;i++)(e>>i&1)===1&&(n^=Bi[i]);return n}function Mi(t,e,n=1){let i=t.length,o=1;for(let r=0;r<i;r++){let s=t.charCodeAt(r);if(s<33||s>126)throw new Error(`Invalid prefix (${t})`);o=ot(o)^s>>5}o=ot(o);for(let r=0;r<i;r++)o=ot(o)^t.charCodeAt(r)&31;for(let r of e)o=ot(o)^r;for(let r=0;r<6;r++)o=ot(o);return o^=n,yn.encode(bn([o%Et[30]],30,5,!1))}function Vr(t){let e=t==="bech32"?1:734539939,n=qr(5),i=n.decode,o=n.encode,r=Ni(i);function s(u,p,f=90){rt("bech32.encode prefix",u),_i(p)&&(p=Array.from(p)),zi("bech32.encode",p);let m=u.length;if(m===0)throw new TypeError(`Invalid prefix length ${m}`);let b=m+7+p.length;if(f!==!1&&b>f)throw new TypeError(`Length ${b} exceeds limit ${f}`);let y=u.toLowerCase(),_=Mi(y,p,e);return`${y}1${yn.encode(p)}${_}`}function a(u,p=90){rt("bech32.decode input",u);let f=u.length;if(f<8||p!==!1&&f>p)throw new TypeError(`invalid string length: ${f} (${u}). Expected (8..${p})`);let m=u.toLowerCase();if(u!==m&&u!==u.toUpperCase())throw new Error("String must be lowercase or uppercase");let b=m.lastIndexOf("1");if(b===0||b===-1)throw new Error('Letter "1" must be present between prefix and data only');let y=m.slice(0,b),_=m.slice(b+1);if(_.length<6)throw new Error("Data must be at least 6 characters long");let R=yn.decode(_).slice(0,-6),q=Mi(y,R,e);if(!_.endsWith(q))throw new Error(`Invalid checksum in ${u}: expected "${q}"`);return{prefix:y,words:R}}let c=Ni(a);function l(u){let{prefix:p,words:f}=a(u,!1);return{prefix:p,words:f,bytes:i(f)}}function h(u,p){return s(u,o(p))}return{encode:s,decode:a,encodeFromBytes:h,decodeToBytes:l,decodeUnsafe:c,fromWords:i,fromWordsUnsafe:r,toWords:o}}var ae=Vr("bech32");var kt=new TextDecoder("utf-8"),Tt=new TextEncoder;var Zi=5e3;function Wr(t){let e=new Uint8Array(4);return e[0]=t>>24&255,e[1]=t>>16&255,e[2]=t>>8&255,e[3]=t&255,e}function $i(t){let{prefix:e,words:n}=ae.decode(t,Zi),i=new Uint8Array(ae.fromWords(n));switch(e){case"nprofile":{let o=wn(i);if(!o[0]?.[0])throw new Error("missing TLV 0 for nprofile");if(o[0][0].length!==32)throw new Error("TLV 0 should be 32 bytes");return{type:"nprofile",data:{pubkey:M(o[0][0]),relays:o[1]?o[1].map(r=>kt.decode(r)):[]}}}case"nevent":{let o=wn(i);if(!o[0]?.[0])throw new Error("missing TLV 0 for nevent");if(o[0][0].length!==32)throw new Error("TLV 0 should be 32 bytes");if(o[2]&&o[2][0].length!==32)throw new Error("TLV 2 should be 32 bytes");if(o[3]&&o[3][0].length!==4)throw new Error("TLV 3 should be 4 bytes");return{type:"nevent",data:{id:M(o[0][0]),relays:o[1]?o[1].map(r=>kt.decode(r)):[],author:o[2]?.[0]?M(o[2][0]):void 0,kind:o[3]?.[0]?parseInt(M(o[3][0]),16):void 0}}}case"naddr":{let o=wn(i);if(!o[0]?.[0])throw new Error("missing TLV 0 for naddr");if(!o[2]?.[0])throw new Error("missing TLV 2 for naddr");if(o[2][0].length!==32)throw new Error("TLV 2 should be 32 bytes");if(!o[3]?.[0])throw new Error("missing TLV 3 for naddr");if(o[3][0].length!==4)throw new Error("TLV 3 should be 4 bytes");return{type:"naddr",data:{identifier:kt.decode(o[0][0]),pubkey:M(o[2][0]),kind:parseInt(M(o[3][0]),16),relays:o[1]?o[1].map(r=>kt.decode(r)):[]}}}case"nsec":return{type:e,data:i};case"npub":case"note":return{type:e,data:M(i)};default:throw new Error(`unknown prefix ${e}`)}}function wn(t){let e={},n=t;for(;n.length>0;){if(n.length<2)throw new Error("not enough data to read TLV");let i=n[0],o=n[1],r=n.slice(2,2+o);if(n=n.slice(2+o),r.length<o)throw new Error(`not enough data to read on TLV ${i}`);e[i]=e[i]||[],e[i].push(r)}return e}function $(t){return jr("npub",I(t))}function At(t,e){let n=ae.toWords(e);return ae.encode(t,n,Zi)}function jr(t,e){return At(t,e)}function Di(t){let e=En({0:[I(t.pubkey)],1:(t.relays||[]).map(n=>Tt.encode(n))});return At("nprofile",e)}function xn(t){let e;t.kind!==void 0&&(e=Wr(t.kind));let n=En({0:[I(t.id)],1:(t.relays||[]).map(i=>Tt.encode(i)),2:t.author?[I(t.author)]:[],3:e?[new Uint8Array(e)]:[]});return At("nevent",n)}function vn(t){let e=new ArrayBuffer(4);new DataView(e).setUint32(0,t.kind,!1);let n=En({0:[Tt.encode(t.identifier)],1:(t.relays||[]).map(i=>Tt.encode(i)),2:[I(t.pubkey)],3:[new Uint8Array(e)]});return At("naddr",n)}function En(t){let e=[];return Object.entries(t).reverse().forEach(([n,i])=>{i.forEach(o=>{if(o.length>255)throw new Error(`TLV ${n} value is too long (${o.length} bytes, max 255)`);let r=new Uint8Array(o.length+2);r.set([parseInt(n)],0),r.set([o.length],1),r.set(o,2),e.push(r)})}),se(...e)}var G=["wss://relay.damus.io","wss://nos.lol","wss://relay.ditto.pub"],Rt=["wss://purplepag.es","wss://directory.yabu.me","wss://relay.ditto.pub","wss://relay.damus.io"];var j=[21,100,200,500,1e3,2e3,5e3,1e4],Sn=100,st=[[1e4,"zap-amount-10k"],[5e3,"zap-amount-5k"],[2e3,"zap-amount-2k"],[1e3,"zap-amount-1k"],[500,"zap-amount-500"],[200,"zap-amount-200"],[100,"zap-amount-100"]],Fr=5e3;function Me(t,e){let n=e?st.find(([i])=>t>=i)?.[1]:void 0;return[...n?[n]:[],...t>=Fr?["big"]:[]]}var kn="lightning:",Tn=[["Blixt","blixtwallet:lightning:"],["BlueWallet","bluewallet:lightning:"],["Muun","muun:"],["Phoenix","phoenix:lightning:"],["ZEUS","zeusln:"]];function qi(t,e,n){return t&e^~t&n}function Vi(t,e,n){return t&e^t&n^e&n}var Lt=class{blockLen;outputLen;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(e,n,i,o){this.blockLen=e,this.outputLen=n,this.padOffset=i,this.isLE=o,this.buffer=new Uint8Array(e),this.view=vt(this.buffer)}update(e){mn(this),O(e);let{view:n,buffer:i,blockLen:o}=this,r=e.length;for(let s=0;s<r;){let a=Math.min(o-this.pos,r-s);if(a===o){let c=vt(e);for(;o<=r-s;s+=o)this.process(c,s);continue}i.set(e.subarray(s,s+a),this.pos),this.pos+=a,s+=a,this.pos===o&&(this.process(n,0),this.pos=0)}return this.length+=e.length,this.roundClean(),this}digestInto(e){mn(this),Ri(e,this),this.finished=!0;let{buffer:n,view:i,blockLen:o,isLE:r}=this,{pos:s}=this;n[s++]=128,nt(this.buffer.subarray(s)),this.padOffset>o-s&&(this.process(i,0),s=0);for(let u=s;u<o;u++)n[u]=0;i.setBigUint64(o-8,BigInt(this.length*8),r),this.process(i,0);let a=vt(e),c=this.outputLen;if(c%4)throw new Error("_sha2: outputLen must be aligned to 32bit");let l=c/4,h=this.get();if(l>h.length)throw new Error("_sha2: outputLen bigger than state");for(let u=0;u<l;u++)a.setUint32(4*u,h[u],r)}digest(){let{buffer:e,outputLen:n}=this;this.digestInto(e);let i=e.slice(0,n);return this.destroy(),i}_cloneInto(e){e||=new this.constructor,e.set(...this.get());let{blockLen:n,buffer:i,length:o,finished:r,destroyed:s,pos:a}=this;return e.destroyed=s,e.finished=r,e.length=o,e.pos=a,o%n&&e.buffer.set(i),e}clone(){return this._cloneInto()}},ue=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]);var Kr=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),ye=new Uint32Array(64),An=class extends Lt{constructor(e){super(64,e,8,!1)}get(){let{A:e,B:n,C:i,D:o,E:r,F:s,G:a,H:c}=this;return[e,n,i,o,r,s,a,c]}set(e,n,i,o,r,s,a,c){this.A=e|0,this.B=n|0,this.C=i|0,this.D=o|0,this.E=r|0,this.F=s|0,this.G=a|0,this.H=c|0}process(e,n){for(let u=0;u<16;u++,n+=4)ye[u]=e.getUint32(n,!1);for(let u=16;u<64;u++){let p=ye[u-15],f=ye[u-2],m=te(p,7)^te(p,18)^p>>>3,b=te(f,17)^te(f,19)^f>>>10;ye[u]=b+ye[u-7]+m+ye[u-16]|0}let{A:i,B:o,C:r,D:s,E:a,F:c,G:l,H:h}=this;for(let u=0;u<64;u++){let p=te(a,6)^te(a,11)^te(a,25),f=h+p+qi(a,c,l)+Kr[u]+ye[u]|0,b=(te(i,2)^te(i,13)^te(i,22))+Vi(i,o,r)|0;h=l,l=c,c=a,a=s+f|0,s=r,r=o,o=i,i=f+b|0}i=i+this.A|0,o=o+this.B|0,r=r+this.C|0,s=s+this.D|0,a=a+this.E|0,c=c+this.F|0,l=l+this.G|0,h=h+this.H|0,this.set(i,o,r,s,a,c,l,h)}roundClean(){nt(ye)}destroy(){this.set(0,0,0,0,0,0,0,0),nt(this.buffer)}},Rn=class extends An{A=ue[0]|0;B=ue[1]|0;C=ue[2]|0;D=ue[3]|0;E=ue[4]|0;F=ue[5]|0;G=ue[6]|0;H=ue[7]|0;constructor(){super(32)}};var ke=Ci(()=>new Rn,Pi(1));var Cn=BigInt(0),Ln=BigInt(1);function Pn(t,e=""){if(typeof t!="boolean"){let n=e&&`"${e}" `;throw new Error(n+"expected boolean, got type="+typeof t)}return t}function Gr(t){if(typeof t=="bigint"){if(!Xr(t))throw new Error("positive bigint expected, got "+t)}else Be(t);return t}function Wi(t){if(typeof t!="string")throw new Error("hex string expected, got "+typeof t);return t===""?Cn:BigInt("0x"+t)}function _e(t){return Wi(M(t))}function Nn(t){return Wi(M(Yr(O(t)).reverse()))}function Ct(t,e){Be(e),t=Gr(t);let n=I(t.toString(16).padStart(e*2,"0"));if(n.length!==e)throw new Error("number too large");return n}function Bn(t,e){return Ct(t,e).reverse()}function Yr(t){return Uint8Array.from(t)}function ji(t){return Uint8Array.from(t,(e,n)=>{let i=e.charCodeAt(0);if(e.length!==1||i>127)throw new Error(`string contains non-ASCII character "${t[n]}" with code ${i} at position ${n}`);return i})}var Xr=t=>typeof t=="bigint"&&Cn<=t;function Mn(t){let e;for(e=0;t>Cn;t>>=Ln,e+=1);return e}var Pt=t=>(Ln<<BigInt(t))-Ln;function Nt(t,e={},n={}){if(!t||typeof t!="object")throw new Error("expected valid options object");function i(r,s,a){let c=t[r];if(a&&c===void 0)return;let l=typeof c;if(l!==s||c===null)throw new Error(`param "${r}" is invalid: expected ${s}, got ${l}`)}let o=(r,s)=>Object.entries(r).forEach(([a,c])=>i(a,c,s));o(e,!1),o(n,!0)}function _n(t){let e=new WeakMap;return(n,...i)=>{let o=e.get(n);if(o!==void 0)return o;let r=t(n,...i);return e.set(n,r),r}}var D=BigInt(0),U=BigInt(1),Te=BigInt(2),Gi=BigInt(3),Yi=BigInt(4),Xi=BigInt(5),Jr=BigInt(7),Ji=BigInt(8),Qr=BigInt(9),Qi=BigInt(16);function ne(t,e){let n=t%e;return n>=D?n:e+n}function F(t,e,n){let i=t;for(;e-- >D;)i*=i,i%=n;return i}function Fi(t,e){if(t===D)throw new Error("invert: expected non-zero number");if(e<=D)throw new Error("invert: expected positive modulus, got "+e);let n=ne(t,e),i=e,o=D,r=U,s=U,a=D;for(;n!==D;){let l=i/n,h=i%n,u=o-s*l,p=r-a*l;i=n,n=h,o=s,r=a,s=u,a=p}if(i!==U)throw new Error("invert: does not exist");return ne(o,e)}function On(t,e,n){if(!t.eql(t.sqr(e),n))throw new Error("Cannot find square root")}function eo(t,e){let n=(t.ORDER+U)/Yi,i=t.pow(e,n);return On(t,i,e),i}function es(t,e){let n=(t.ORDER-Xi)/Ji,i=t.mul(e,Te),o=t.pow(i,n),r=t.mul(e,o),s=t.mul(t.mul(r,Te),o),a=t.mul(r,t.sub(s,t.ONE));return On(t,a,e),a}function ts(t){let e=Ie(t),n=to(t),i=n(e,e.neg(e.ONE)),o=n(e,i),r=n(e,e.neg(i)),s=(t+Jr)/Qi;return(a,c)=>{let l=a.pow(c,s),h=a.mul(l,i),u=a.mul(l,o),p=a.mul(l,r),f=a.eql(a.sqr(h),c),m=a.eql(a.sqr(u),c);l=a.cmov(l,h,f),h=a.cmov(p,u,m);let b=a.eql(a.sqr(h),c),y=a.cmov(l,h,b);return On(a,y,c),y}}function to(t){if(t<Gi)throw new Error("sqrt is not defined for small field");let e=t-U,n=0;for(;e%Te===D;)e/=Te,n++;let i=Te,o=Ie(t);for(;Ki(o,i)===1;)if(i++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(n===1)return eo;let r=o.pow(i,e),s=(e+U)/Te;return function(c,l){if(c.is0(l))return l;if(Ki(c,l)!==1)throw new Error("Cannot find square root");let h=n,u=c.mul(c.ONE,r),p=c.pow(l,e),f=c.pow(l,s);for(;!c.eql(p,c.ONE);){if(c.is0(p))return c.ZERO;let m=1,b=c.sqr(p);for(;!c.eql(b,c.ONE);)if(m++,b=c.sqr(b),m===h)throw new Error("Cannot find square root");let y=U<<BigInt(h-m-1),_=c.pow(u,y);h=m,u=c.sqr(_),p=c.mul(p,u),f=c.mul(f,_)}return f}}function ns(t){return t%Yi===Gi?eo:t%Ji===Xi?es:t%Qi===Qr?ts(t):to(t)}var is=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function no(t){let e={ORDER:"bigint",BYTES:"number",BITS:"number"},n=is.reduce((i,o)=>(i[o]="function",i),e);return Nt(t,n),t}function os(t,e,n){if(n<D)throw new Error("invalid exponent, negatives unsupported");if(n===D)return t.ONE;if(n===U)return e;let i=t.ONE,o=e;for(;n>D;)n&U&&(i=t.mul(i,o)),o=t.sqr(o),n>>=U;return i}function Hn(t,e,n=!1){let i=new Array(e.length).fill(n?t.ZERO:void 0),o=e.reduce((s,a,c)=>t.is0(a)?s:(i[c]=s,t.mul(s,a)),t.ONE),r=t.inv(o);return e.reduceRight((s,a,c)=>t.is0(a)?s:(i[c]=t.mul(s,i[c]),t.mul(s,a)),r),i}function Ki(t,e){let n=(t.ORDER-U)/Te,i=t.pow(e,n),o=t.eql(i,t.ONE),r=t.eql(i,t.ZERO),s=t.eql(i,t.neg(t.ONE));if(!o&&!r&&!s)throw new Error("invalid Legendre symbol result");return o?1:r?0:-1}function rs(t,e){e!==void 0&&Be(e);let n=e!==void 0?e:t.toString(2).length,i=Math.ceil(n/8);return{nBitLength:n,nByteLength:i}}var In=class{ORDER;BITS;BYTES;isLE;ZERO=D;ONE=U;_lengths;_sqrt;_mod;constructor(e,n={}){if(e<=D)throw new Error("invalid field: expected ORDER > 0, got "+e);let i;this.isLE=!1,n!=null&&typeof n=="object"&&(typeof n.BITS=="number"&&(i=n.BITS),typeof n.sqrt=="function"&&(this.sqrt=n.sqrt),typeof n.isLE=="boolean"&&(this.isLE=n.isLE),n.allowedLengths&&(this._lengths=n.allowedLengths?.slice()),typeof n.modFromBytes=="boolean"&&(this._mod=n.modFromBytes));let{nBitLength:o,nByteLength:r}=rs(e,i);if(r>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=e,this.BITS=o,this.BYTES=r,this._sqrt=void 0,Object.preventExtensions(this)}create(e){return ne(e,this.ORDER)}isValid(e){if(typeof e!="bigint")throw new Error("invalid field element: expected bigint, got "+typeof e);return D<=e&&e<this.ORDER}is0(e){return e===D}isValidNot0(e){return!this.is0(e)&&this.isValid(e)}isOdd(e){return(e&U)===U}neg(e){return ne(-e,this.ORDER)}eql(e,n){return e===n}sqr(e){return ne(e*e,this.ORDER)}add(e,n){return ne(e+n,this.ORDER)}sub(e,n){return ne(e-n,this.ORDER)}mul(e,n){return ne(e*n,this.ORDER)}pow(e,n){return os(this,e,n)}div(e,n){return ne(e*Fi(n,this.ORDER),this.ORDER)}sqrN(e){return e*e}addN(e,n){return e+n}subN(e,n){return e-n}mulN(e,n){return e*n}inv(e){return Fi(e,this.ORDER)}sqrt(e){return this._sqrt||(this._sqrt=ns(this.ORDER)),this._sqrt(this,e)}toBytes(e){return this.isLE?Bn(e,this.BYTES):Ct(e,this.BYTES)}fromBytes(e,n=!1){O(e);let{_lengths:i,BYTES:o,isLE:r,ORDER:s,_mod:a}=this;if(i){if(!i.includes(e.length)||e.length>o)throw new Error("Field.fromBytes: expected "+i+" bytes, got "+e.length);let l=new Uint8Array(o);l.set(e,r?0:l.length-e.length),e=l}if(e.length!==o)throw new Error("Field.fromBytes: expected "+o+" bytes, got "+e.length);let c=r?Nn(e):_e(e);if(a&&(c=ne(c,s)),!n&&!this.isValid(c))throw new Error("invalid field element: outside of range 0..ORDER");return c}invertBatch(e){return Hn(this,e)}cmov(e,n,i){return i?n:e}};function Ie(t,e={}){return new In(t,e)}function io(t){if(typeof t!="bigint")throw new Error("field order must be bigint");let e=t.toString(2).length;return Math.ceil(e/8)}function ss(t){let e=io(t);return e+Math.ceil(e/2)}function oo(t,e,n=!1){O(t);let i=t.length,o=io(e),r=ss(e);if(i<16||i<r||i>1024)throw new Error("expected "+r+"-1024 bytes of input, got "+i);let s=n?Nn(t):_e(t),a=ne(s,e-U)+U;return n?Bn(a,o):Ct(a,o)}var Oe=BigInt(0),Ae=BigInt(1);function at(t,e){let n=e.negate();return t?n:e}function $n(t,e){let n=Hn(t.Fp,e.map(i=>i.Z));return e.map((i,o)=>t.fromAffine(i.toAffine(n[o])))}function co(t,e){if(!Number.isSafeInteger(t)||t<=0||t>e)throw new Error("invalid window size, expected [1.."+e+"], got W="+t)}function zn(t,e){co(t,e);let n=Math.ceil(e/t)+1,i=2**(t-1),o=2**t,r=Pt(t),s=BigInt(t);return{windows:n,windowSize:i,mask:r,maxNumber:o,shiftBy:s}}function ro(t,e,n){let{windowSize:i,mask:o,maxNumber:r,shiftBy:s}=n,a=Number(t&o),c=t>>s;a>i&&(a-=r,c+=Ae);let l=e*i,h=l+Math.abs(a)-1,u=a===0,p=a<0,f=e%2!==0;return{nextN:c,offset:h,isZero:u,isNeg:p,isNegF:f,offsetF:l}}var Un=new WeakMap,lo=new WeakMap;function Zn(t){return lo.get(t)||1}function so(t){if(t!==Oe)throw new Error("invalid wNAF")}var Bt=class{BASE;ZERO;Fn;bits;constructor(e,n){this.BASE=e.BASE,this.ZERO=e.ZERO,this.Fn=e.Fn,this.bits=n}_unsafeLadder(e,n,i=this.ZERO){let o=e;for(;n>Oe;)n&Ae&&(i=i.add(o)),o=o.double(),n>>=Ae;return i}precomputeWindow(e,n){let{windows:i,windowSize:o}=zn(n,this.bits),r=[],s=e,a=s;for(let c=0;c<i;c++){a=s,r.push(a);for(let l=1;l<o;l++)a=a.add(s),r.push(a);s=a.double()}return r}wNAF(e,n,i){if(!this.Fn.isValid(i))throw new Error("invalid scalar");let o=this.ZERO,r=this.BASE,s=zn(e,this.bits);for(let a=0;a<s.windows;a++){let{nextN:c,offset:l,isZero:h,isNeg:u,isNegF:p,offsetF:f}=ro(i,a,s);i=c,h?r=r.add(at(p,n[f])):o=o.add(at(u,n[l]))}return so(i),{p:o,f:r}}wNAFUnsafe(e,n,i,o=this.ZERO){let r=zn(e,this.bits);for(let s=0;s<r.windows&&i!==Oe;s++){let{nextN:a,offset:c,isZero:l,isNeg:h}=ro(i,s,r);if(i=a,!l){let u=n[c];o=o.add(h?u.negate():u)}}return so(i),o}getPrecomputes(e,n,i){let o=Un.get(n);return o||(o=this.precomputeWindow(n,e),e!==1&&(typeof i=="function"&&(o=i(o)),Un.set(n,o))),o}cached(e,n,i){let o=Zn(e);return this.wNAF(o,this.getPrecomputes(o,e,i),n)}unsafe(e,n,i,o){let r=Zn(e);return r===1?this._unsafeLadder(e,n,o):this.wNAFUnsafe(r,this.getPrecomputes(r,e,i),n,o)}createCache(e,n){co(n,this.bits),lo.set(e,n),Un.delete(e)}hasCache(e){return Zn(e)!==1}};function ho(t,e,n,i){let o=e,r=t.ZERO,s=t.ZERO;for(;n>Oe||i>Oe;)n&Ae&&(r=r.add(o)),i&Ae&&(s=s.add(o)),o=o.double(),n>>=Ae,i>>=Ae;return{p1:r,p2:s}}function ao(t,e,n){if(e){if(e.ORDER!==t)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return no(e),e}else return Ie(t,{isLE:n})}function uo(t,e,n={},i){if(i===void 0&&(i=t==="edwards"),!e||typeof e!="object")throw new Error(`expected valid ${t} CURVE object`);for(let c of["p","n","h"]){let l=e[c];if(!(typeof l=="bigint"&&l>Oe))throw new Error(`CURVE.${c} must be positive bigint`)}let o=ao(e.p,n.Fp,i),r=ao(e.n,n.Fn,i),a=["Gx","Gy","a",t==="weierstrass"?"b":"d"];for(let c of a)if(!o.isValid(e[c]))throw new Error(`CURVE.${c} must be valid field element of CURVE.Fp`);return e=Object.freeze(Object.assign({},e)),{CURVE:e,Fp:o,Fn:r}}function Dn(t,e){return function(i){let o=t(i);return{secretKey:o,publicKey:e(o)}}}var fo=(t,e)=>(t+(t>=0?e:-e)/cs)/e;function as(t,e,n){let[[i,o],[r,s]]=e,a=fo(s*t,n),c=fo(-o*t,n),l=t-a*i-c*r,h=-a*o-c*s,u=l<ct,p=h<ct;u&&(l=-l),p&&(h=-h);let f=Pt(Math.ceil(Mn(n)/2))+_t;if(l<ct||l>=f||h<ct||h>=f)throw new Error("splitScalar (endomorphism): failed, k="+t);return{k1neg:u,k1:l,k2neg:p,k2:h}}var ct=BigInt(0),_t=BigInt(1),cs=BigInt(2),Mt=BigInt(3),ls=BigInt(4);function po(t,e={}){let n=uo("weierstrass",t,e),{Fp:i,Fn:o}=n,r=n.CURVE,{h:s,n:a}=r;Nt(e,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object"});let{endo:c}=e;if(c&&(!i.is0(r.a)||typeof c.beta!="bigint"||!Array.isArray(c.basises)))throw new Error('invalid endo: expected "beta": bigint and "basises": array');let l=hs(i,o);function h(){if(!i.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function u(L,g,w){let{x:v,y:E}=g.toAffine(),C=i.toBytes(v);if(Pn(w,"isCompressed"),w){h();let T=!i.isOdd(E);return se(ds(T),C)}else return se(Uint8Array.of(4),C,i.toBytes(E))}function p(L){O(L,void 0,"Point");let{publicKey:g,publicKeyUncompressed:w}=l,v=L.length,E=L[0],C=L.subarray(1);if(v===g&&(E===2||E===3)){let T=i.fromBytes(C);if(!i.isValid(T))throw new Error("bad point: is not on curve, wrong x");let S=b(T),x;try{x=i.sqrt(S)}catch(K){let H=K instanceof Error?": "+K.message:"";throw new Error("bad point: is not on curve, sqrt error"+H)}h();let k=i.isOdd(x);return(E&1)===1!==k&&(x=i.neg(x)),{x:T,y:x}}else if(v===w&&E===4){let T=i.BYTES,S=i.fromBytes(C.subarray(0,T)),x=i.fromBytes(C.subarray(T,T*2));if(!y(S,x))throw new Error("bad point: is not on curve");return{x:S,y:x}}else throw new Error(`bad point: got length ${v}, expected compressed=${g} or uncompressed=${w}`)}let f=e.toBytes||u,m=e.fromBytes||p;function b(L){let g=i.sqr(L),w=i.mul(g,L);return i.add(i.add(w,i.mul(L,r.a)),r.b)}function y(L,g){let w=i.sqr(g),v=b(L);return i.eql(w,v)}if(!y(r.Gx,r.Gy))throw new Error("bad curve params: generator point");let _=i.mul(i.pow(r.a,Mt),ls),R=i.mul(i.sqr(r.b),BigInt(27));if(i.is0(i.add(_,R)))throw new Error("bad curve params: a or b");function q(L,g,w=!1){if(!i.isValid(g)||w&&i.is0(g))throw new Error(`bad point coordinate ${L}`);return g}function gt(L){if(!(L instanceof B))throw new Error("Weierstrass Point expected")}function bt(L){if(!c||!c.basises)throw new Error("no endo");return as(L,c.basises,o.ORDER)}let yt=_n((L,g)=>{let{X:w,Y:v,Z:E}=L;if(i.eql(E,i.ONE))return{x:w,y:v};let C=L.is0();g==null&&(g=C?i.ONE:i.inv(E));let T=i.mul(w,g),S=i.mul(v,g),x=i.mul(E,g);if(C)return{x:i.ZERO,y:i.ZERO};if(!i.eql(x,i.ONE))throw new Error("invZ was invalid");return{x:T,y:S}}),Nr=_n(L=>{if(L.is0()){if(e.allowInfinityPoint&&!i.is0(L.Y))return;throw new Error("bad point: ZERO")}let{x:g,y:w}=L.toAffine();if(!i.isValid(g)||!i.isValid(w))throw new Error("bad point: x or y not field elements");if(!y(g,w))throw new Error("bad point: equation left != right");if(!L.isTorsionFree())throw new Error("bad point: not in prime-order subgroup");return!0});function bi(L,g,w,v,E){return w=new B(i.mul(w.X,L),w.Y,w.Z),g=at(v,g),w=at(E,w),g.add(w)}class B{static BASE=new B(r.Gx,r.Gy,i.ONE);static ZERO=new B(i.ZERO,i.ONE,i.ZERO);static Fp=i;static Fn=o;X;Y;Z;constructor(g,w,v){this.X=q("x",g),this.Y=q("y",w,!0),this.Z=q("z",v),Object.freeze(this)}static CURVE(){return r}static fromAffine(g){let{x:w,y:v}=g||{};if(!g||!i.isValid(w)||!i.isValid(v))throw new Error("invalid affine point");if(g instanceof B)throw new Error("projective point not allowed");return i.is0(w)&&i.is0(v)?B.ZERO:new B(w,v,i.ONE)}static fromBytes(g){let w=B.fromAffine(m(O(g,void 0,"point")));return w.assertValidity(),w}static fromHex(g){return B.fromBytes(I(g))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(g=8,w=!0){return tt.createCache(this,g),w||this.multiply(Mt),this}assertValidity(){Nr(this)}hasEvenY(){let{y:g}=this.toAffine();if(!i.isOdd)throw new Error("Field doesn't support isOdd");return!i.isOdd(g)}equals(g){gt(g);let{X:w,Y:v,Z:E}=this,{X:C,Y:T,Z:S}=g,x=i.eql(i.mul(w,S),i.mul(C,E)),k=i.eql(i.mul(v,S),i.mul(T,E));return x&&k}negate(){return new B(this.X,i.neg(this.Y),this.Z)}double(){let{a:g,b:w}=r,v=i.mul(w,Mt),{X:E,Y:C,Z:T}=this,S=i.ZERO,x=i.ZERO,k=i.ZERO,A=i.mul(E,E),K=i.mul(C,C),H=i.mul(T,T),P=i.mul(E,C);return P=i.add(P,P),k=i.mul(E,T),k=i.add(k,k),S=i.mul(g,k),x=i.mul(v,H),x=i.add(S,x),S=i.sub(K,x),x=i.add(K,x),x=i.mul(S,x),S=i.mul(P,S),k=i.mul(v,k),H=i.mul(g,H),P=i.sub(A,H),P=i.mul(g,P),P=i.add(P,k),k=i.add(A,A),A=i.add(k,A),A=i.add(A,H),A=i.mul(A,P),x=i.add(x,A),H=i.mul(C,T),H=i.add(H,H),A=i.mul(H,P),S=i.sub(S,A),k=i.mul(H,K),k=i.add(k,k),k=i.add(k,k),new B(S,x,k)}add(g){gt(g);let{X:w,Y:v,Z:E}=this,{X:C,Y:T,Z:S}=g,x=i.ZERO,k=i.ZERO,A=i.ZERO,K=r.a,H=i.mul(r.b,Mt),P=i.mul(w,C),Q=i.mul(v,T),ee=i.mul(E,S),Pe=i.add(w,v),Z=i.add(C,T);Pe=i.mul(Pe,Z),Z=i.add(P,Q),Pe=i.sub(Pe,Z),Z=i.add(w,E);let oe=i.add(C,S);return Z=i.mul(Z,oe),oe=i.add(P,ee),Z=i.sub(Z,oe),oe=i.add(v,E),x=i.add(T,S),oe=i.mul(oe,x),x=i.add(Q,ee),oe=i.sub(oe,x),A=i.mul(K,Z),x=i.mul(H,ee),A=i.add(x,A),x=i.sub(Q,A),A=i.add(Q,A),k=i.mul(x,A),Q=i.add(P,P),Q=i.add(Q,P),ee=i.mul(K,ee),Z=i.mul(H,Z),Q=i.add(Q,ee),ee=i.sub(P,ee),ee=i.mul(K,ee),Z=i.add(Z,ee),P=i.mul(Q,Z),k=i.add(k,P),P=i.mul(oe,Z),x=i.mul(Pe,x),x=i.sub(x,P),P=i.mul(Pe,Q),A=i.mul(oe,A),A=i.add(A,P),new B(x,k,A)}subtract(g){return this.add(g.negate())}is0(){return this.equals(B.ZERO)}multiply(g){let{endo:w}=e;if(!o.isValidNot0(g))throw new Error("invalid scalar: out of range");let v,E,C=T=>tt.cached(this,T,S=>$n(B,S));if(w){let{k1neg:T,k1:S,k2neg:x,k2:k}=bt(g),{p:A,f:K}=C(S),{p:H,f:P}=C(k);E=K.add(P),v=bi(w.beta,A,H,T,x)}else{let{p:T,f:S}=C(g);v=T,E=S}return $n(B,[v,E])[0]}multiplyUnsafe(g){let{endo:w}=e,v=this;if(!o.isValid(g))throw new Error("invalid scalar: out of range");if(g===ct||v.is0())return B.ZERO;if(g===_t)return v;if(tt.hasCache(this))return this.multiply(g);if(w){let{k1neg:E,k1:C,k2neg:T,k2:S}=bt(g),{p1:x,p2:k}=ho(B,v,C,S);return bi(w.beta,x,k,E,T)}else return tt.unsafe(v,g)}toAffine(g){return yt(this,g)}isTorsionFree(){let{isTorsionFree:g}=e;return s===_t?!0:g?g(B,this):tt.unsafe(this,a).is0()}clearCofactor(){let{clearCofactor:g}=e;return s===_t?this:g?g(B,this):this.multiplyUnsafe(s)}isSmallOrder(){return this.multiplyUnsafe(s).is0()}toBytes(g=!0){return Pn(g,"isCompressed"),this.assertValidity(),f(B,this,g)}toHex(g=!0){return M(this.toBytes(g))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}}let yi=o.BITS,tt=new Bt(B,e.endo?Math.ceil(yi/2):yi);return B.BASE.precompute(8),B}function ds(t){return Uint8Array.of(t?2:3)}function hs(t,e){return{secretKey:e.BYTES,publicKey:1+t.BYTES,publicKeyUncompressed:1+2*t.BYTES,publicKeyHasPrefix:!0,signature:2*e.BYTES}}var Ht={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},us={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]},fs=BigInt(0),qn=BigInt(2);function ps(t){let e=Ht.p,n=BigInt(3),i=BigInt(6),o=BigInt(11),r=BigInt(22),s=BigInt(23),a=BigInt(44),c=BigInt(88),l=t*t*t%e,h=l*l*t%e,u=F(h,n,e)*h%e,p=F(u,n,e)*h%e,f=F(p,qn,e)*l%e,m=F(f,o,e)*f%e,b=F(m,r,e)*m%e,y=F(b,a,e)*b%e,_=F(y,c,e)*y%e,R=F(_,a,e)*b%e,q=F(R,n,e)*h%e,gt=F(q,s,e)*m%e,bt=F(gt,i,e)*l%e,yt=F(bt,qn,e);if(!It.eql(It.sqr(yt),t))throw new Error("Cannot find square root");return yt}var It=Ie(Ht.p,{sqrt:ps}),He=po(Ht,{Fp:It,endo:us});var mo={};function Ot(t,...e){let n=mo[t];if(n===void 0){let i=ke(ji(t));n=se(i,i),mo[t]=n}return ke(se(n,...e))}var Wn=t=>t.toBytes(!0).slice(1),jn=t=>t%qn===fs;function Vn(t){let{Fn:e,BASE:n}=He,i=e.fromBytes(t),o=n.multiply(i);return{scalar:jn(o.y)?i:e.neg(i),bytes:Wn(o)}}function bo(t){let e=It;if(!e.isValidNot0(t))throw new Error("invalid x: Fail if x \u2265 p");let n=e.create(t*t),i=e.create(n*t+BigInt(7)),o=e.sqrt(i);jn(o)||(o=e.neg(o));let r=He.fromAffine({x:t,y:o});return r.assertValidity(),r}var lt=_e;function yo(...t){return He.Fn.create(lt(Ot("BIP0340/challenge",...t)))}function go(t){return Vn(t).bytes}function ms(t,e,n=it(32)){let{Fn:i}=He,o=O(t,void 0,"message"),{bytes:r,scalar:s}=Vn(e),a=O(n,32,"auxRand"),c=i.toBytes(s^lt(Ot("BIP0340/aux",a))),l=Ot("BIP0340/nonce",c,r,o),{bytes:h,scalar:u}=Vn(l),p=yo(h,r,o),f=new Uint8Array(64);if(f.set(h,0),f.set(i.toBytes(i.create(u+p*s)),32),!wo(f,o,r))throw new Error("sign: Invalid signature produced");return f}function wo(t,e,n){let{Fp:i,Fn:o,BASE:r}=He,s=O(t,64,"signature"),a=O(e,void 0,"message"),c=O(n,32,"publicKey");try{let l=bo(lt(c)),h=lt(s.subarray(0,32));if(!i.isValidNot0(h))return!1;let u=lt(s.subarray(32,64));if(!o.isValidNot0(u))return!1;let p=yo(o.toBytes(h),Wn(l),a),f=r.multiplyUnsafe(u).add(l.multiplyUnsafe(o.neg(p))),{x:m,y:b}=f.toAffine();return!(f.is0()||!jn(b)||m!==h)}catch{return!1}}var Y=(()=>{let n=(i=it(48))=>oo(i,Ht.n);return{keygen:Dn(n,go),getPublicKey:go,sign:ms,verify:wo,Point:He,utils:{randomSecretKey:n,taggedHash:Ot,lift_x:bo,pointToBytes:Wn},lengths:{secretKey:32,publicKey:32,publicKeyHasPrefix:!1,signature:64,seed:48}}})();var El=new TextDecoder("utf-8"),gs=new TextEncoder;function bs(t){if(t.length!==64)return!1;for(let e=0;e<64;e++){let n=t.charCodeAt(e);if(isNaN(n)||n<48||n>102||n>57&&n<97)return!1}return!0}var ze=Symbol("verified"),ys=t=>t instanceof Object;function ws(t){if(!ys(t)||typeof t.kind!="number"||typeof t.content!="string"||typeof t.created_at!="number"||typeof t.pubkey!="string"||!bs(t.pubkey)||!Array.isArray(t.tags))return!1;for(let e=0;e<t.tags.length;e++){let n=t.tags[e];if(!Array.isArray(n))return!1;for(let i=0;i<n.length;i++)if(typeof n[i]!="string")return!1}return!0}var xs=class{generateSecretKey(){return Y.utils.randomSecretKey()}getPublicKey(t){return M(Y.getPublicKey(t))}finalizeEvent(t,e){let n=t;return n.pubkey=M(Y.getPublicKey(e)),n.id=Fn(n),n.sig=M(Y.sign(I(Fn(n)),e)),n[ze]=!0,n}verifyEvent(t){if(typeof t[ze]=="boolean")return t[ze];try{let e=Fn(t);if(e!==t.id)return t[ze]=!1,!1;let n=Y.verify(I(t.sig),I(e),I(t.pubkey));return t[ze]=n,n}catch{return t[ze]=!1,!1}}};function vs(t){if(!ws(t))throw new Error("can't serialize event with wrong or missing properties");return JSON.stringify([0,t.pubkey,t.created_at,t.kind,t.tags,t.content])}function Fn(t){let e=ke(gs.encode(vs(t)));return M(e)}var zt=new xs,xo=zt.generateSecretKey,kl=zt.getPublicKey,vo=zt.finalizeEvent,Kn=zt.verifyEvent;var Es={titleTo:t=>`To ${t}`,close:"Close",back:"Back",zap:"Send a Zap",zapShort:"Zap",zapAmount:t=>`Send ${t} sats`,received:"Received Zaps",openList:"Open the list of Zaps",loading:"Loading...",empty:["No Zaps yet!","Send the first Zap!"],more:"Show more",showing:t=>`Showing ${t} Zaps`,noneVerified:"No Zaps could be verified yet.",openUnverified:"See the unverified Zaps",unreachable:"Couldn't reach the relays.",retry:"Try again",anonymousSender:"anonymous",nameless:"nameless",unverified:"unverified",unverifiedHint:"This can't be shown to come from the recipient's current wallet. It may be from a wallet they used before, for somebody else, or fake.",openPost:"Open the zapped post",sendTo:"To",you:"You",preview:"This is how it will look",extensionAccount:"Extension account",showName:"Show my name",amount:"Amount in sats",pickAmount:"Pick an amount",comment:"Comment (optional)",anonymous:"Zap anonymously",publicNamed:"Anyone will be able to see your name, the amount and your comment.",publicAnonymous:"Your name won't be shown. Anyone will be able to see the amount and your comment.",noExtension:"No Nostr extension was found, so this Zap will be anonymous.",split:t=>`This post asks to split Zaps between ${t} people. This Zap will go to the author alone.`,doubts:{contact:"The relay names this account as its contact. That may not be where its operator wants to receive money, so check who it is first.",otherAdmin:"This Zap goes to somebody other than the administrator that the relay names. Check who it is first.",unknownAdmin:"It couldn't be checked whether this account runs the relay. Check who it is first."},checkingRecipient:"Checking the recipient...",confirmContact:"Zap this account",gettingInvoice:"Getting an invoice...",wholeSats:"Enter a whole number of sats.",range:(t,e)=>`The recipient's wallet accepts ${t} to ${e} sats.`,payment:"Payment",payTo:t=>`to ${t}`,waiting:"Waiting for the payment... If you have paid already, you can close this. Don't pay again.",copy:"Copy invoice",copied:"Copied!",copyFailed:"Couldn't copy",browserWallet:"Pay with the browser wallet",browserWalletFailed:"The browser wallet didn't pay. You can pay with the QR code instead.",wallet:"Lightning wallet",defaultWallet:"Default wallet",otherWallet:"Another wallet",openWallet:"Open wallet",sent:"Payment sent. Waiting for the Zap to arrive...",arrived:"Your Zap has arrived",errors:{noPost:"Couldn't find the post to zap on the relays.",noRecipient:"This page doesn't say who receives its Zaps, so there is nobody to zap.",relayUnreachable:"Couldn't read the relay's information, so there is nobody to zap.",noRelayContact:"The relay doesn't say whose it is, so there is nobody to zap.",noProfile:"Couldn't find the recipient's profile on the relays.",noAddress:"The recipient has no Lightning address, so they can't receive Zaps.",walletUnreachable:"Couldn't reach the recipient's Lightning wallet.",zapsUnsupported:"The recipient's wallet doesn't support Zaps.",walletInvalid:"The recipient's wallet sent an invalid answer.",walletRefused:"The recipient's wallet refused the request.",wrongAmount:"The recipient's wallet sent an invoice for a different amount, so it isn't shown.",notSigned:"The Zap wasn't signed. Try again, or send it anonymously.",badSignature:"The Nostr extension returned an invalid signature."},unknownError:"Something went wrong. Please try again."},Ss={titleTo:t=>`${t} \u3078\u306EZap`,close:"\u9589\u3058\u308B",back:"\u623B\u308B",zap:"Zap\u3092\u9001\u308B",zapShort:"Zap",zapAmount:t=>`${t} sats\u3092\u9001\u308B`,received:"\u5C4A\u3044\u305FZap",openList:"Zap\u306E\u4E00\u89A7\u3092\u958B\u304F",loading:"\u8AAD\u307F\u8FBC\u307F\u4E2D...",empty:["\u307E\u3060Zap\u304C\u3042\u308A\u307E\u305B\u3093","\u6700\u521D\u306EZap\u3092\u9001\u308D\u3046\uFF01"],more:"\u3082\u3063\u3068\u898B\u308B",showing:t=>`${t}\u4EF6\u306EZap\u3092\u8868\u793A\u3057\u3066\u3044\u307E\u3059`,noneVerified:"\u78BA\u8A8D\u3067\u304D\u305FZap\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093\u3002",openUnverified:"\u672A\u78BA\u8A8D\u306EZap\u3092\u898B\u308B",unreachable:"\u30EA\u30EC\u30FC\u306B\u3064\u306A\u304C\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",retry:"\u3082\u3046\u4E00\u5EA6\u8A66\u3059",anonymousSender:"\u533F\u540D",nameless:"\u540D\u524D\u306A\u3057",unverified:"\u672A\u78BA\u8A8D",unverifiedHint:"\u53D7\u53D6\u4EBA\u304C\u4ECA\u4F7F\u3063\u3066\u3044\u308B\u30A6\u30A9\u30EC\u30C3\u30C8\u304B\u3089\u51FA\u305F\u3082\u306E\u3060\u3068\u78BA\u8A8D\u3067\u304D\u307E\u305B\u3093\u3002\u4EE5\u524D\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3084\u5225\u306E\u4EBA\u306B\u5C4A\u3044\u305F\u3082\u306E\u304B\u3001\u507D\u306EZap\u306E\u53EF\u80FD\u6027\u304C\u3042\u308A\u307E\u3059\u3002",openPost:"Zap\u3055\u308C\u305F\u6295\u7A3F\u3092\u958B\u304F",sendTo:"\u9001\u308A\u5148",you:"\u3042\u306A\u305F",preview:"\u3053\u3046\u8868\u793A\u3055\u308C\u307E\u3059",extensionAccount:"\u62E1\u5F35\u6A5F\u80FD\u306E\u30A2\u30AB\u30A6\u30F3\u30C8",showName:"\u540D\u524D\u3092\u8868\u793A",amount:"\u91D1\u984D\uFF08sats\uFF09",pickAmount:"\u91D1\u984D\u3092\u9078\u3076",comment:"\u30B3\u30E1\u30F3\u30C8\uFF08\u4EFB\u610F\uFF09",anonymous:"\u533F\u540D\u3067\u9001\u308B",publicNamed:"\u3042\u306A\u305F\u306E\u540D\u524D\u3001\u91D1\u984D\u3001\u30B3\u30E1\u30F3\u30C8\u306F\u8AB0\u3067\u3082\u898B\u3089\u308C\u307E\u3059\u3002",publicAnonymous:"\u540D\u524D\u306F\u51FA\u307E\u305B\u3093\u3002\u91D1\u984D\u3068\u30B3\u30E1\u30F3\u30C8\u306F\u8AB0\u3067\u3082\u898B\u3089\u308C\u307E\u3059\u3002",noExtension:"Nostr\u306E\u62E1\u5F35\u6A5F\u80FD\u304C\u898B\u3064\u304B\u3089\u306A\u3044\u305F\u3081\u3001\u533F\u540D\u306EZap\u306B\u306A\u308A\u307E\u3059\u3002",split:t=>`\u3053\u306E\u6295\u7A3F\u306FZap\u3092${t}\u4EBA\u3067\u5206\u3051\u308B\u8A2D\u5B9A\u3067\u3059\u304C\u3001\u3053\u306EZap\u306F\u6295\u7A3F\u8005\u3060\u3051\u306B\u5C4A\u304D\u307E\u3059\u3002`,doubts:{contact:"\u30EA\u30EC\u30FC\u304C\u9023\u7D61\u5148\u3068\u3057\u3066\u516C\u958B\u3057\u3066\u3044\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002\u904B\u55B6\u8005\u306E\u53D7\u53D6\u53E3\u3068\u306F\u9650\u3089\u306A\u3044\u306E\u3067\u3001\u5148\u306B\u8AB0\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304B\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",otherAdmin:"\u3053\u306EZap\u306F\u3001\u30EA\u30EC\u30FC\u304C\u516C\u958B\u3057\u3066\u3044\u308B\u7BA1\u7406\u8005\u3068\u306F\u5225\u306E\u4EBA\u306B\u5C4A\u304D\u307E\u3059\u3002\u5148\u306B\u8AB0\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304B\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",unknownAdmin:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u30EA\u30EC\u30FC\u306E\u7BA1\u7406\u8005\u304B\u3069\u3046\u304B\u3092\u78BA\u304B\u3081\u3089\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u5148\u306B\u8AB0\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304B\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002"},checkingRecipient:"\u53D7\u53D6\u4EBA\u3092\u78BA\u8A8D\u4E2D...",confirmContact:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u306B\u9001\u308B",gettingInvoice:"\u30A4\u30F3\u30DC\u30A4\u30B9\u3092\u53D6\u5F97\u4E2D...",wholeSats:"sats\u3092\u6574\u6570\u3067\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",range:(t,e)=>`\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304C\u53D7\u3051\u53D6\u308C\u308B\u306E\u306F${t}\u301C${e} sats\u3067\u3059\u3002`,payment:"\u652F\u6255\u3044",payTo:t=>`\u5B9B\u5148: ${t}`,waiting:"\u652F\u6255\u3044\u3092\u5F85\u3063\u3066\u3044\u307E\u3059... \u652F\u6255\u3044\u6E08\u307F\u306A\u3089\u9589\u3058\u3066\u304B\u307E\u3044\u307E\u305B\u3093\u3002\u3082\u3046\u4E00\u5EA6\u6255\u3046\u5FC5\u8981\u306F\u3042\u308A\u307E\u305B\u3093\u3002",copy:"\u30A4\u30F3\u30DC\u30A4\u30B9\u3092\u30B3\u30D4\u30FC",copied:"\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F",copyFailed:"\u30B3\u30D4\u30FC\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F",browserWallet:"\u30D6\u30E9\u30A6\u30B6\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3067\u6255\u3046",browserWalletFailed:"\u30D6\u30E9\u30A6\u30B6\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3067\u306F\u652F\u6255\u308F\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002QR\u30B3\u30FC\u30C9\u3067\u3082\u652F\u6255\u3048\u307E\u3059\u3002",wallet:"\u30E9\u30A4\u30C8\u30CB\u30F3\u30B0\u30A6\u30A9\u30EC\u30C3\u30C8",defaultWallet:"\u6A19\u6E96\u306E\u30A6\u30A9\u30EC\u30C3\u30C8",otherWallet:"\u307B\u304B\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3092\u9078\u3076",openWallet:"\u30A6\u30A9\u30EC\u30C3\u30C8\u3092\u958B\u304F",sent:"\u652F\u6255\u3044\u307E\u3057\u305F\u3002Zap\u304C\u5C4A\u304F\u306E\u3092\u5F85\u3063\u3066\u3044\u307E\u3059...",arrived:"Zap\u304C\u5C4A\u304D\u307E\u3057\u305F",errors:{noPost:"Zap\u3059\u308B\u6295\u7A3F\u304C\u30EA\u30EC\u30FC\u306B\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",noRecipient:"\u3053\u306E\u30DA\u30FC\u30B8\u306B\u306FZap\u306E\u53D7\u53D6\u4EBA\u304C\u8A2D\u5B9A\u3055\u308C\u3066\u3044\u306A\u3044\u305F\u3081\u3001\u9001\u308A\u5148\u304C\u3042\u308A\u307E\u305B\u3093\u3002",relayUnreachable:"\u30EA\u30EC\u30FC\u306E\u60C5\u5831\u3092\u8AAD\u3081\u306A\u3044\u305F\u3081\u3001Zap\u306E\u9001\u308A\u5148\u304C\u5206\u304B\u308A\u307E\u305B\u3093\u3002",noRelayContact:"\u30EA\u30EC\u30FC\u304C\u7BA1\u7406\u8005\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u516C\u958B\u3057\u3066\u3044\u306A\u3044\u305F\u3081\u3001Zap\u306E\u9001\u308A\u5148\u304C\u3042\u308A\u307E\u305B\u3093\u3002",noProfile:"\u53D7\u53D6\u4EBA\u306E\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u304C\u30EA\u30EC\u30FC\u306B\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",noAddress:"\u53D7\u53D6\u4EBA\u304C\u30E9\u30A4\u30C8\u30CB\u30F3\u30B0\u30A2\u30C9\u30EC\u30B9\u3092\u8A2D\u5B9A\u3057\u3066\u3044\u306A\u3044\u305F\u3081\u3001Zap\u3092\u9001\u308C\u307E\u305B\u3093\u3002",walletUnreachable:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306B\u3064\u306A\u304C\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",zapsUnsupported:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306FZap\u306B\u5BFE\u5FDC\u3057\u3066\u3044\u307E\u305B\u3093\u3002",walletInvalid:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304B\u3089\u6B63\u3057\u3044\u5FDC\u7B54\u304C\u3042\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",walletRefused:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306B\u65AD\u3089\u308C\u307E\u3057\u305F\u3002",wrongAmount:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304B\u3089\u9055\u3046\u91D1\u984D\u306E\u30A4\u30F3\u30DC\u30A4\u30B9\u304C\u5C4A\u3044\u305F\u305F\u3081\u3001\u8868\u793A\u3057\u307E\u305B\u3093\u3002",notSigned:"\u7F72\u540D\u3055\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u8A66\u3059\u304B\u3001\u533F\u540D\u3067\u9001\u3063\u3066\u304F\u3060\u3055\u3044\u3002",badSignature:"Nostr\u306E\u62E1\u5F35\u6A5F\u80FD\u304B\u3089\u6B63\u3057\u3044\u7F72\u540D\u304C\u8FD4\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002"},unknownError:"\u3046\u307E\u304F\u3044\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u8A66\u3057\u3066\u304F\u3060\u3055\u3044\u3002"},ks={en:Es,ja:Ss};function Ue(t){let e=t?[t]:navigator.languages;for(let n of e){let i=n.toLowerCase().split("-")[0];if(i==="ja"||i==="en")return i}return"en"}var X=t=>ks[t];function dt(t,e){if(t.length<=e)return t;let n=[...t];return n.length>e?`${n.slice(0,e-1).join("")}\u2026`:t}var Ut=(t,e,n)=>t.length>e?`${t.slice(0,e-n-1)}\u2026${t.slice(-n)}`:t;function fe(t,e){if(!(t instanceof N))return e.unknownError;let n=e.errors[t.code];return t.detail?`${n} (${t.detail})`:n}var N=class extends Error{code;detail;constructor(e,n){super(n?`${e}: ${n}`:e),this.code=e,this.detail=n}},Ts=/^[0-9a-f]{64}$/i,As=/^([a-z0-9._+-]+)@([a-z0-9-]+(?:\.[a-z0-9-]+)+(?::\d+)?)$/i,Rs=90,Ls=50,Eo=t=>Ut(t,Rs,Ls);function Xn(t){let e=t.lud16?.match(As);if(e){let[n,i,o]=e;return{url:`https://${o}/.well-known/lnurlp/${encodeURIComponent(i.toLowerCase())}`,label:Eo(n)}}if(t.lud06)try{let{prefix:n,words:i}=ae.decode(t.lud06.toLowerCase(),2e3),o=new URL(new TextDecoder().decode(ae.fromWords(i)));if(n==="lnurl"&&o.protocol==="https:")return{url:o.href,label:Eo(o.host)}}catch{}}var Cs=t=>ae.encode("lnurl",ae.toWords(new TextEncoder().encode(t)),2e3),Ps=300*1e3,Gn=new Map;function So(t){let e=Gn.get(t.url);if(e&&e.expiresAt>Date.now())return e.provider;let n=Ns(t);return Gn.set(t.url,{provider:n,expiresAt:Date.now()+Ps}),n.catch(()=>Gn.delete(t.url)),n}async function Ns(t){let e=await To(t.url),{callback:n,allowsNostr:i,nostrPubkey:o,minSendable:r,maxSendable:s,commentAllowed:a}=e;if(i!==!0||typeof o!="string"||!Ts.test(o))throw new N("zapsUnsupported");if(typeof n!="string"||!_s(n))throw new N("walletInvalid");return{label:t.label,lnurl:Cs(t.url),callback:n,nostrPubkey:o.toLowerCase(),minMsats:Number(r)||1e3,maxMsats:Number(s)||1/0,commentAllowed:Number(a)||0}}async function ko(t,e,n){let i=new URL(t.callback);i.searchParams.set("amount",String(n)),i.searchParams.set("nostr",JSON.stringify(e)),i.searchParams.set("lnurl",t.lnurl);let o=e.content;o&&o.length<=t.commentAllowed&&i.searchParams.set("comment",o);let{pr:r}=await To(i.href);if(typeof r!="string")throw new N("walletInvalid");if(Jn(r)!==n)throw new N("wrongAmount");return r}var Bs=21e6*1e8*1e3;function Jn(t){let e=Ms(t);return e!==void 0&&e<=Bs?e:void 0}function Ms(t){let e=t.match(/^lnbc(\d+)([munp]?)1[02-9ac-hj-np-z]+$/i);if(!e)return;let n=BigInt(e[1]);switch(e[2].toLowerCase()){case"m":return Number(n*100000000n);case"u":return Number(n*100000n);case"n":return Number(n*100n);case"p":return n%10n===0n?Number(n/10n):void 0;default:return Number(n*100000000000n)}}function _s(t){try{return new URL(t).protocol==="https:"}catch{return!1}}async function To(t){let e;try{e=await(await fetch(t,{signal:AbortSignal.timeout(15e3),credentials:"omit"})).json()}catch{throw new N("walletUnreachable")}if(!e||typeof e!="object")throw new N("walletInvalid");let n=e;if(n.status==="ERROR")throw new N("walletRefused",typeof n.reason=="string"?n.reason.slice(0,200):void 0);return n}var W=(t,e)=>t.tags.find(n=>n[0]===e)?.[1];var Is=1440*60,Zt=({signer:t,recipient:e},n)=>t===n.signer&&e===n.pubkey;function Ao(t){let{target:e,recipient:n,kind:i,msats:o,comment:r,relays:s,lnurl:a}=t,c=[["relays",...s],["amount",String(o)],["lnurl",a],["p",n]];return e.eventId&&c.push(["e",e.eventId]),e.address&&c.push(["a",e.address]),i!==void 0&&c.push(["k",String(i)]),{kind:9734,created_at:Math.floor(Date.now()/1e3),content:r,tags:c}}function Ro(t){return vo({...t,tags:[...t.tags,["anon"]]},xo())}async function Lo(t){let e;try{e=await window.nostr?.signEvent(t)}catch{}if(!e)throw new N("notSigned");let{id:n,pubkey:i,created_at:o,kind:r,tags:s,content:a,sig:c}=e,l={id:n,pubkey:i,created_at:o,kind:r,tags:s,content:a,sig:c};if(!(r===t.kind&&a===t.content&&JSON.stringify(s)===JSON.stringify(t.tags))||!Kn(l))throw new N("badSignature");return l}function Co(t,e){if(t.kind!==9735||t.created_at>Date.now()/1e3+Is)return;let n=W(t,"bolt11"),i=W(t,"description");if(!n||!i)return;let o=Os(i);if(!o)return;let r=Jn(n),s=W(o,"amount");if(!r||s!==void 0&&Number(s)!==r)return;let a=W(o,"e"),c=W(o,"a");if(e.type==="profile"&&W(o,"p")===e.pubkey||e.type==="event"&&a===e.eventId||e.address!==void 0&&c===e.address)return{id:t.id,createdAt:t.created_at,signer:t.pubkey,recipient:W(o,"p"),sender:o.tags.some(h=>h[0]==="anon")?void 0:o.pubkey,comment:o.content.trim(),msats:r,invoice:n.toLowerCase(),zappedEventId:a,zappedAddress:c}}function Os(t){let e=t.replace(/[\u0000-\u001f]/g,n=>`\\u${n.charCodeAt(0).toString(16).padStart(4,"0")}`);for(let n of new Set([t,e]))try{let i=JSON.parse(n),o=typeof i=="string"?JSON.parse(i):i;if(o.kind===9734&&Kn(o))return o}catch{}}function Po(t){let e=t.tags.filter(i=>i[0]==="zap"&&/^[0-9a-f]{64}$/.test(i[1]??"")),n=e.some(i=>i[3]);return e.filter(i=>!n||Number(i[3])>0).map(i=>({pubkey:i[1],relay:i[2]||void 0}))}var Hs=600,Ze=class{#e;#i;#t;#n;#o;#r=new Set;#c=new AbortController;#s=Math.floor(Date.now()/1e3);#a=1/0;#d=!1;#l;#p;constructor(e,n,i,o){this.#e=e,this.#i=n.then(r=>this.#t=r),this.#i.catch(()=>{}),this.#n=[{relays:i,hasAnswered:!1,isDone:!1}],this.#o=o}get#f(){return this.#n.flatMap(({relays:e})=>e)}addRelays(e){let n=this.#f,i=e.filter(r=>!n.includes(r));if(i.length===0||this.#c.signal.aborted)return!1;let o={relays:i,hasAnswered:!1,isDone:!1};return this.#n.push(o),this.#d&&this.#t&&this.#m(o,this.#t),this.#l&&this.listen(),!0}async loadMore(){this.#d=!0;let e=await this.#i,n=({until:i=1/0})=>i;for(;;){let i=this.#n.filter(({isDone:l})=>!l);if(i.length===0)return"end";let o=Math.max(...i.map(n));if(o<this.#a)return this.#a=o,"more";let r=i.filter(l=>n(l)===o),s=l=>Promise.all(l.map(h=>h.loading??this.#m(h,e))),a=await s(r),c=r.filter((l,h)=>!a[h]);if(c.length>0&&c.length===r.length){let l=await s(i.filter(p=>!r.includes(p))),h=c.some(({hasAnswered:p})=>p),u=this.#n.some(({hasAnswered:p})=>p);if(!l.some(Boolean)&&(h||!u))return"unreachable"}if(this.#c.signal.aborted)return"end";for(let l of c)l.isDone=!0}}#m(e,n){return e.loading=this.#u(e,n).finally(()=>e.loading=void 0),e.loading}async#u(e,{receiptFilter:n}){let{relays:i,until:o}=e,r=new Map,s=!1;if(!await this.#e.collect(i,{...n,limit:20,until:o},l=>{r.set(l.id,l.created_at),s=this.#h(l)||s},{timeoutMs:8e3,signal:this.#c.signal}))return!1;if(e.hasAnswered=!0,r.size<20)return e.isDone=!0,!0;let c=[...r.values()].sort((l,h)=>h-l)[19];return e.until=s||c!==o?c:c-1,!0}listen({reconnect:e=!1}={}){if(this.#c.signal.aborted)return;if(!this.#t){this.#i.then(()=>this.listen()).catch(()=>{});return}this.#l?.(),e&&!this.#n.some(({loading:i})=>i)&&this.#e.disconnect(this.#f);let n=this.#p?{kinds:[9735],"#p":[this.#p]}:this.#t.receiptFilter;this.#l=this.#e.subscribe(this.#f,{...n,since:this.#s-Hs},i=>this.#h(i))}expectFrom(e){e!==this.#p&&(this.#p=e,this.listen())}close(){this.#c.abort(),this.#l?.()}#h(e){if(!this.#t||this.#c.signal.aborted||this.#r.has(e.id))return!1;this.#r.add(e.id);let n=Co(e,this.#t);if(!n)return!0;let i=`${n.signer} ${n.invoice}`;return this.#r.has(i)||this.#o(n),this.#r.add(i),!0}};async function No(t,e,n,i){return n.length===0||!await Us(t,e,n,i)?G:n.some(o=>G.includes(o))?n:[...n,G[0]]}function Us(t,e,n,i){let o={kinds:[9735],"#p":[e],limit:1};return new Promise(r=>{let s=n.map(async a=>{await t.collect([a],o,()=>{},{timeoutMs:3e3,signal:i})&&r(!0)});Promise.all(s).then(()=>r(!1))})}var Wl=new TextDecoder("utf-8"),Zs=new TextEncoder;function De(t){try{t.indexOf("://")===-1&&(t="wss://"+t);let e=new URL(t);return e.protocol==="http:"?e.protocol="ws:":e.protocol==="https:"&&(e.protocol="wss:"),e.pathname=e.pathname.replace(/\/+/g,"/"),e.pathname.endsWith("/")&&(e.pathname=e.pathname.slice(0,-1)),(e.port==="80"&&e.protocol==="ws:"||e.port==="443"&&e.protocol==="wss:")&&(e.port=""),e.searchParams.sort(),e.hash="",e.toString()}catch{throw new Error(`Invalid URL: ${t}`)}}function $s(t){if(t.length!==64)return!1;for(let e=0;e<64;e++){let n=t.charCodeAt(e);if(isNaN(n)||n<48||n>102||n>57&&n<97)return!1}return!0}var $e=Symbol("verified"),Ds=t=>t instanceof Object;function qs(t){if(!Ds(t)||typeof t.kind!="number"||typeof t.content!="string"||typeof t.created_at!="number"||typeof t.pubkey!="string"||!$s(t.pubkey)||!Array.isArray(t.tags))return!1;for(let e=0;e<t.tags.length;e++){let n=t.tags[e];if(!Array.isArray(n))return!1;for(let i=0;i<n.length;i++)if(typeof n[i]!="string")return!1}return!0}var Vs=class{generateSecretKey(){return Y.utils.randomSecretKey()}getPublicKey(t){return M(Y.getPublicKey(t))}finalizeEvent(t,e){let n=t;return n.pubkey=M(Y.getPublicKey(e)),n.id=ei(n),n.sig=M(Y.sign(I(ei(n)),e)),n[$e]=!0,n}verifyEvent(t){if(typeof t[$e]=="boolean")return t[$e];try{let e=ei(t);if(e!==t.id)return t[$e]=!1,!1;let n=Y.verify(I(t.sig),I(e),I(t.pubkey));return t[$e]=n,n}catch{return t[$e]=!1,!1}}};function Ws(t){if(!qs(t))throw new Error("can't serialize event with wrong or missing properties");return JSON.stringify([0,t.pubkey,t.created_at,t.kind,t.tags,t.content])}function ei(t){let e=ke(Zs.encode(Ws(t)));return M(e)}var $t=new Vs,Fl=$t.generateSecretKey,Kl=$t.getPublicKey,Gl=$t.finalizeEvent,js=$t.verifyEvent,Fs=22242;function Ks(t,e){if(t.ids&&t.ids.indexOf(e.id)===-1||t.kinds&&t.kinds.indexOf(e.kind)===-1||t.authors&&t.authors.indexOf(e.pubkey)===-1)return!1;for(let n in t)if(n[0]==="#"){let i=n.slice(1),o=t[`#${i}`];if(o&&!e.tags.find(([r,s])=>r===n.slice(1)&&o.indexOf(s)!==-1))return!1}return!(t.since&&e.created_at<t.since||t.until&&e.created_at>t.until)}function Gs(t,e){for(let n=0;n<t.length;n++)if(Ks(t[n],e))return!0;return!1}function Ys(t,e){let n=e.length+3,i=t.indexOf(`"${e}":`)+n,o=t.slice(i).indexOf('"')+i+1;return t.slice(o,o+64)}function Xs(t){let e=t.slice(0,22).indexOf('"EVENT"');if(e===-1)return null;let n=t.slice(e+7+1).indexOf('"');if(n===-1)return null;let i=e+7+1+n,o=t.slice(i+1,80).indexOf('"');if(o===-1)return null;let r=i+1+o;return t.slice(i+1,r)}function Js(t,e){return{kind:Fs,created_at:Math.floor(Date.now()/1e3),tags:[["relay",t],["challenge",e]],content:""}}var ti=class extends Error{constructor(t,e){super(`Tried to send message '${t} on a closed connection to ${e}.`),this.name="SendingOnClosedConnection"}},Bo=class{url;_connected=!1;onclose=null;onnotice=t=>console.debug(`NOTICE from ${this.url}: ${t}`);onauth;baseEoseTimeout=4400;publishTimeout=4400;pingFrequency=29e3;pingTimeout=2e4;resubscribeBackoff=[1e4,1e4,1e4,2e4,2e4,3e4,6e4];openSubs=new Map;enablePing;enableReconnect;idleTimeout=0;idleSince=Date.now();ongoingOperations=0;reconnectTimeoutHandle;pingIntervalHandle;reconnectAttempts=0;skipReconnection=!1;idleTimeoutHandle;connectionPromise;openCountRequests=new Map;openEventPublishes=new Map;ws;challenge;authPromise;serial=0;verifyEvent;_WebSocket;constructor(t,e){this.url=De(t),this.verifyEvent=e.verifyEvent,this._WebSocket=e.websocketImplementation||WebSocket,this.enablePing=e.enablePing,this.enableReconnect=e.enableReconnect||!1,e.idleTimeout&&(this.idleTimeout=e.idleTimeout)}static async connect(t,e){let n=new Bo(t,e);return await n.connect(e),n}closeAllSubscriptions(t){for(let[e,n]of this.openSubs)n.close(t);this.openSubs.clear();for(let[e,n]of this.openEventPublishes)n.reject(new Error(t));this.openEventPublishes.clear();for(let[e,n]of this.openCountRequests)n.reject(new Error(t));this.openCountRequests.clear()}get connected(){return this._connected}clearIdleTimeout(){this.idleTimeoutHandle&&(clearTimeout(this.idleTimeoutHandle),this.idleTimeoutHandle=void 0)}scheduleIdleClose(){this.clearIdleTimeout(),this.idleTimeout>0&&(this.idleTimeoutHandle=setTimeout(()=>{this.ongoingOperations===0&&this.idleSince&&this.close()},this.idleTimeout))}async reconnect(){let t=this.resubscribeBackoff[Math.min(this.reconnectAttempts,this.resubscribeBackoff.length-1)];this.reconnectAttempts++,this.reconnectTimeoutHandle=setTimeout(async()=>{try{await this.connect()}catch{}},t)}handleHardClose(t){this.ws&&(this.ws.onopen=null,this.ws.onerror=null,this.ws.onclose=null),this.pingIntervalHandle&&(clearInterval(this.pingIntervalHandle),this.pingIntervalHandle=void 0),this._connected=!1,this.connectionPromise=void 0,this.idleSince=void 0,this.clearIdleTimeout(),this.enableReconnect&&!this.skipReconnection?this.reconnect():(this.onclose?.(),this.closeAllSubscriptions(t))}async connect(t){let e;return this.connectionPromise?this.connectionPromise:(this.challenge=void 0,this.authPromise=void 0,this.skipReconnection=!1,this.connectionPromise=new Promise((n,i)=>{t?.timeout&&(e=setTimeout(()=>{i("connection timed out"),this.connectionPromise=void 0,this.reconnectAttempts===0&&(this.skipReconnection=!0),this.ws?.close?.(),this.handleHardClose("relay connection timed out")},t.timeout)),t?.abort&&(t.abort.onabort=i);try{this.ws=new this._WebSocket(this.url)}catch(o){clearTimeout(e),i(o);return}this.ws.onopen=()=>{this.reconnectTimeoutHandle&&(clearTimeout(this.reconnectTimeoutHandle),this.reconnectTimeoutHandle=void 0),clearTimeout(e),this._connected=!0;let o=this.reconnectAttempts>0;this.reconnectAttempts=0;for(let r of this.openSubs.values()){r.eosed=!1;let s=o?r.lastEmitted:void 0,a;if(s!==void 0){a=r.filters.map(l=>l.since),r.filters=r.filters.map(l=>({...l}));let c=Math.min(Math.floor(Date.now()/1e3),s);for(let l of r.filters)l.since=c}if(r.fire(),a)for(let c=0;c<r.filters.length;c++){let l=a[c];l===void 0?delete r.filters[c].since:r.filters[c].since=l}}this.enablePing&&(this.pingIntervalHandle=setInterval(()=>this.pingpong(),this.pingFrequency)),n()},this.ws.onerror=()=>{clearTimeout(e),i("connection failed"),this.connectionPromise=void 0,this.reconnectAttempts===0&&(this.skipReconnection=!0),this.ws?.close?.(),this.handleHardClose("relay connection failed")},this.ws.onclose=o=>{clearTimeout(e),i(o.message||"websocket closed"),this.handleHardClose("relay connection closed")},this.ws.onmessage=this._onmessage.bind(this)}),this.connectionPromise)}waitForPingPong(){return new Promise(t=>{this.ws.once("pong",()=>t(!0)),this.ws.ping()})}waitForDummyReq(){return new Promise((t,e)=>{if(!this.connectionPromise)return e(new Error(`no connection to ${this.url}, can't ping`));try{let n=this.subscribe([{ids:["aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"],limit:1}],{label:"<forced-ping>",oneose:()=>{t(!0),n.close()},onclose(){t(!0)},eoseTimeout:this.pingTimeout+1e3})}catch(n){e(n)}})}async pingpong(){this.ws?.readyState===1&&(await Promise.any([this.ws&&this.ws.ping&&this.ws.once?this.waitForPingPong():this.waitForDummyReq(),new Promise(e=>setTimeout(()=>e(!1),this.pingTimeout))])||this.ws?.readyState===this._WebSocket.OPEN&&this.ws?.close())}async send(t){if(!this.connectionPromise)throw new ti(t,this.url);this.connectionPromise.then(()=>{this.ws?.send(t)})}async auth(t){let e=this.challenge;if(!e)throw new Error("can't perform auth, no challenge was received");if(this.authPromise)return this.authPromise;let n=new Promise(async(i,o)=>{try{let r=await t(Js(this.url,e)),s=setTimeout(()=>{let a=this.openEventPublishes.get(r.id);a&&(a.reject(new Error("auth timed out")),this.openEventPublishes.delete(r.id))},this.publishTimeout);this.openEventPublishes.set(r.id,{resolve:i,reject:o,timeout:s});try{await this.send('["AUTH",'+JSON.stringify(r)+"]")}catch(a){throw clearTimeout(s),this.openEventPublishes.delete(r.id),a}}catch(r){o(r)}});return n.catch(()=>{this.authPromise===n&&(this.authPromise=void 0)}),this.authPromise=n,n}async publish(t){this.idleSince=void 0,this.clearIdleTimeout(),this.ongoingOperations++;let e=new Promise((n,i)=>{let o=setTimeout(()=>{let r=this.openEventPublishes.get(t.id);r&&(r.reject(new Error("publish timed out")),this.openEventPublishes.delete(t.id))},this.publishTimeout);this.openEventPublishes.set(t.id,{resolve:n,reject:i,timeout:o})});try{await this.send('["EVENT",'+JSON.stringify(t)+"]")}catch(n){let i=this.openEventPublishes.get(t.id);i&&(i.reject(n),this.openEventPublishes.delete(t.id))}return this.ongoingOperations--,this.ongoingOperations===0&&(this.idleSince=Date.now(),this.scheduleIdleClose()),e}async count(t,e){return(await this.countWithHLL(t,e)).count}async countWithHLL(t,e){this.serial++;let n=e?.id||"count:"+this.serial,i=new Promise((o,r)=>{this.openCountRequests.set(n,{resolve:o,reject:r})});try{await this.send('["COUNT","'+n+'",'+JSON.stringify(t).substring(1))}catch(o){let r=this.openCountRequests.get(n);r&&(r.reject(o),this.openCountRequests.delete(n))}return i}subscribe(t,e){e.label!=="<forced-ping>"&&(this.idleSince=void 0,this.clearIdleTimeout(),this.ongoingOperations++);let n=this.prepareSubscription(t,e);return n.fire(),e.abort&&(e.abort.onabort=()=>n.close(String(e.abort.reason||"<aborted>"))),n}prepareSubscription(t,e){this.serial++;let n=e.id||(e.label?e.label+":":"sub:")+this.serial,i=new Qs(this,n,t,e);return this.openSubs.set(n,i),i}close(){this.skipReconnection=!0,this.reconnectTimeoutHandle&&(clearTimeout(this.reconnectTimeoutHandle),this.reconnectTimeoutHandle=void 0),this.pingIntervalHandle&&(clearInterval(this.pingIntervalHandle),this.pingIntervalHandle=void 0),this.closeAllSubscriptions("relay connection closed by us"),this._connected=!1,this.connectionPromise=void 0,this.idleSince=void 0,this.clearIdleTimeout(),this.onclose?.(),this.ws&&(this.ws.onopen=null,this.ws.onerror=null,this.ws.onclose=null,this.ws.readyState!==this._WebSocket.CLOSING&&this.ws.readyState!==this._WebSocket.CLOSED&&this.ws.close())}_onmessage(t){let e=t.data;if(!e)return;let n=Xs(e);if(n){let i=this.openSubs.get(n);if(!i)return;let o=Ys(e,"id"),r=i.alreadyHaveEvent?.(o);if(i.receivedEvent?.(this,o),r)return}try{let i=JSON.parse(e);switch(i[0]){case"EVENT":{let o=this.openSubs.get(i[1]),r=i[2];Gs(o.filters,r)&&this.verifyEvent(r,this.url)?((!o.lastEmitted||o.lastEmitted<r.created_at)&&(o.lastEmitted=r.created_at),o.onevent(r)):o.oninvalidevent?.(r);return}case"COUNT":{let o=i[1],r=i[2],s=this.openCountRequests.get(o);s&&(s.resolve(r),this.openCountRequests.delete(o));return}case"EOSE":{let o=this.openSubs.get(i[1]);if(!o)return;o.receivedEose();return}case"OK":{let o=i[1],r=i[2],s=i[3],a=this.openEventPublishes.get(o);a&&(clearTimeout(a.timeout),r?a.resolve(s):a.reject(new Error(s)),this.openEventPublishes.delete(o));return}case"CLOSED":{let o=i[1],r=this.openSubs.get(o);if(!r){let s=this.openCountRequests.get(o);s&&(s.reject(new Error(i[2])),this.openCountRequests.delete(o));return}r.closed=!0,r.close(i[2]);return}case"NOTICE":{this.onnotice(i[1]);return}case"AUTH":{this.challenge=i[1],this.onauth&&this.auth(this.onauth).catch(o=>{o instanceof ti||console.warn("automatic auth failed:",o)});return}default:{this.openSubs.get(i[1])?.oncustom?.(i);return}}}catch(i){try{let[o,r,s]=JSON.parse(e);console.warn(`[nostr] relay ${this.url} error processing message:`,i,s)}catch{console.warn(`[nostr] relay ${this.url} error processing message:`,i)}return}}},Qs=class{relay;id;lastEmitted;closed=!1;eosed=!1;filters;alreadyHaveEvent;receivedEvent;onevent;oninvalidevent;oneose;onclose;oncustom;eoseTimeout;eoseTimeoutHandle;constructor(t,e,n,i){if(n.length===0)throw new Error("subscription can't be created with zero filters");this.relay=t,this.filters=n,this.id=e,this.alreadyHaveEvent=i.alreadyHaveEvent,this.receivedEvent=i.receivedEvent,this.eoseTimeout=i.eoseTimeout||t.baseEoseTimeout,this.oneose=i.oneose,this.onclose=i.onclose,this.oninvalidevent=i.oninvalidevent,this.onevent=i.onevent||(o=>{console.warn(`onevent() callback not defined for subscription '${this.id}' in relay ${this.relay.url}. event received:`,o)})}fire(){this.relay.send('["REQ","'+this.id+'",'+JSON.stringify(this.filters).substring(1)).catch(()=>{clearTimeout(this.eoseTimeoutHandle),this.close("relay connection closed")}),this.eoseTimeoutHandle=setTimeout(this.receivedEose.bind(this),this.eoseTimeout)}receivedEose(){this.eosed||(clearTimeout(this.eoseTimeoutHandle),this.eosed=!0,this.oneose?.())}close(t="closed by caller"){!this.closed&&this.relay.connected&&(this.relay.send('["CLOSE",'+JSON.stringify(this.id)+"]").catch(e=>{e instanceof ti||console.warn("sending CLOSE failed:",e)}),this.closed=!0),this.relay.openSubs.delete(this.id),this.id.startsWith("<forced-ping>")||(this.relay.ongoingOperations--,this.relay.ongoingOperations===0&&(this.relay.idleSince=Date.now(),this.relay.scheduleIdleClose())),this.onclose?.(t)}},pe=256,ea=pe*2,Yl=new TextEncoder;function ta(t,e){switch(e){case"reactions":return{"#e":[t],kinds:[7]};case"reposts":return{"#e":[t],kinds:[6]};case"quotes":return{"#q":[t],kinds:[1,1111]};case"replies":return{"#e":[t],kinds:[1]};case"comments":return{"#E":[t],kinds:[1111]};case"followers":return{"#p":[t],kinds:[3]}}}function na(){return new Uint8Array(pe)}function ia(t){if(t.length!==ea||!/^[0-9a-f]+$/.test(t))return;let e=new Uint8Array(pe);for(let n=0;n<pe;n++)e[n]=parseInt(t.slice(n*2,n*2+2),16);return e}function oa(t){if(t.length!==pe)throw new Error(`invalid number of registers ${t.length}`);let e="";for(let n=0;n<pe;n++)e+=t[n].toString(16).padStart(2,"0");return e}function ra(t,e){if(t.length===0&&(t=na()),t.length!==pe)throw new Error(`invalid number of registers ${t.length}`);if(e.length!==pe)throw new Error(`invalid number of registers ${e.length}`);for(let n=0;n<pe;n++)e[n]>t[n]&&(t[n]=e[n]);return t}var sa=class{relays=new Map;seenOn=new Map;trackRelays=!1;verifyEvent;enablePing;enableReconnect;idleTimeout=2e4;automaticallyAuth;onRelayConnectionFailure;onRelayConnectionSuccess;allowConnectingToRelay;maxWaitForConnection;_WebSocket;constructor(t){this.verifyEvent=t.verifyEvent,this._WebSocket=t.websocketImplementation,this.enablePing=t.enablePing,this.enableReconnect=t.enableReconnect||!1,t.idleTimeout&&(this.idleTimeout=t.idleTimeout),this.automaticallyAuth=t.automaticallyAuth,this.onRelayConnectionFailure=t.onRelayConnectionFailure,this.onRelayConnectionSuccess=t.onRelayConnectionSuccess,this.allowConnectingToRelay=t.allowConnectingToRelay,this.maxWaitForConnection=t.maxWaitForConnection||3e3}async ensureRelay(t,e){t=De(t);let n=this.relays.get(t);if(n||(n=new Bo(t,{verifyEvent:this.verifyEvent,websocketImplementation:this._WebSocket,enablePing:this.enablePing,enableReconnect:this.enableReconnect,idleTimeout:this.idleTimeout}),n.onclose=()=>{this.relays.delete(t)},this.relays.set(t,n)),this.automaticallyAuth){let i=this.automaticallyAuth(t);i&&(n.onauth=i)}try{await n.connect({timeout:e?.connectionTimeout,abort:e?.abort})}catch(i){throw this.relays.delete(t),i}return n}close(t){t.map(De).forEach(e=>{this.relays.get(e)?.close(),this.relays.delete(e)})}subscribe(t,e,n){let i=[],o=[];for(let r=0;r<t.length;r++){let s=De(t[r]);i.find(a=>a.url===s)||o.indexOf(s)===-1&&(o.push(s),i.push({url:s,filter:e}))}return this.subscribeMap(i,n)}subscribeMany(t,e,n){return this.subscribe(t,e,n)}subscribeMap(t,e){let n=new Map;for(let f of t){let{url:m,filter:b}=f;n.has(m)||n.set(m,[]),n.get(m).push(b)}let i=Array.from(n.entries()).map(([f,m])=>({url:f,filters:m}));this.trackRelays&&(e.receivedEvent=(f,m)=>{let b=this.seenOn.get(m);b||(b=new Set,this.seenOn.set(m,b)),b.add(f)});let o=new Set,r=[],s=[],a=f=>{s[f]||(s[f]=!0,s.filter(m=>m).length===i.length&&(e.oneose?.(),a=()=>{}))},c=[],l=(f,m,b)=>{c[f]||(a(f),c[f]={url:m,reason:b},c.filter(y=>y).length===i.length&&(e.onclose?.(c),l=()=>{}))},h=f=>e.alreadyHaveEvent?.(f)?!0:o.has(f),u=function(f){o.add(f.id),e.onevent?.call(this,f)},p=Promise.all(i.map(async({url:f,filters:m},b)=>{if(this.allowConnectingToRelay?.(f,["read",m])===!1){l(b,f,"connection skipped by allowConnectingToRelay");return}let y;try{y=await this.ensureRelay(f,{connectionTimeout:this.maxWaitForConnection<(e.maxWait||0)?Math.max(e.maxWait*.8,e.maxWait-1e3):this.maxWaitForConnection,abort:e.abort})}catch(R){this.onRelayConnectionFailure?.(f),l(b,f,R?.message||String(R));return}this.onRelayConnectionSuccess?.(f);let _=y.subscribe(m,{...e,oneose:()=>a(b),onclose:R=>{R.startsWith("auth-required: ")&&e.onauth?y.auth(e.onauth).then(()=>{y.subscribe(m,{...e,oneose:()=>a(b),onclose:q=>{l(b,f,q)},onevent:e.onevent&&u,alreadyHaveEvent:h,eoseTimeout:e.maxWait,abort:e.abort})}).catch(q=>{l(b,f,`auth was required and attempted, but failed with: ${q}`)}):l(b,f,R)},onevent:e.onevent&&u,alreadyHaveEvent:h,eoseTimeout:e.maxWait,abort:e.abort});r.push(_)}));return{async close(f){await p,r.forEach(m=>{m.close(f)})}}}subscribeEose(t,e,n){let i;return i=this.subscribe(t,e,{...n,oneose(){let o="closed automatically on eose";i?i.close(o):n.onclose?.(t.map(r=>({url:r,reason:o})))}}),i}subscribeManyEose(t,e,n){return this.subscribeEose(t,e,n)}async querySync(t,e,n){return new Promise(async i=>{let o=[];this.subscribeEose(t,e,{...n,onevent(r){o.push(r)},onclose(r){i(o)}})})}async get(t,e,n){e.limit=1;let i=await this.querySync(t,e,n);return i.sort((o,r)=>r.created_at-o.created_at),i[0]||null}async countMany(t,e,n,i){let o=ta(e,n),r=[];for(let l=0;l<t.length;l++){let h=De(t[l]);r.indexOf(h)===-1&&r.push(h)}let s=await Promise.all(r.map(async l=>{if(this.allowConnectingToRelay?.(l,["read",[o]])===!1)return null;let h;try{h=await this.ensureRelay(l,{connectionTimeout:this.maxWaitForConnection<(i?.maxWait||0)?Math.max(i.maxWait*.8,i.maxWait-1e3):this.maxWaitForConnection,abort:i?.abort})}catch{return this.onRelayConnectionFailure?.(l),null}return this.onRelayConnectionSuccess?.(l),h.countWithHLL([o],{id:i?.id}).catch(()=>null)})),a=0,c;for(let l of s){if(!l||(l.count>a&&(a=l.count),!l.hll||l.hll.length!==512))continue;let h=ia(l.hll);h&&(c=ra(c||new Uint8Array(0),h))}return c?{count:a,hll:oa(c)}:{count:a}}publish(t,e,n){return t.map(De).map(async(i,o,r)=>{if(r.indexOf(i)!==o)return Promise.reject("duplicate url");if(this.allowConnectingToRelay?.(i,["write",e])===!1)return Promise.reject("connection skipped by allowConnectingToRelay");let s;try{s=await this.ensureRelay(i,{connectionTimeout:this.maxWaitForConnection<(n?.maxWait||0)?Math.max(n.maxWait*.8,n.maxWait-1e3):this.maxWaitForConnection,abort:n?.abort})}catch(a){return this.onRelayConnectionFailure?.(i),Promise.reject("connection failure: "+String(a))}return s.publish(e).catch(async a=>{if(a instanceof Error&&a.message.startsWith("auth-required: ")&&n?.onauth)return await s.auth(n.onauth),s.publish(e);throw a}).then(a=>{if(this.trackRelays){let c=this.seenOn.get(e.id);c||(c=new Set,this.seenOn.set(e.id,c)),c.add(s)}return a})})}listConnectionStatus(){let t=new Map;return this.relays.forEach((e,n)=>t.set(n,e.connected)),t}destroy(){this.relays.forEach(t=>t.close()),this.relays=new Map}pruneIdleRelays(t=1e4){let e=[];for(let[n,i]of this.relays)i.idleSince&&Date.now()-i.idleSince>=t&&(this.relays.delete(n),e.push(n),i.close());return e}},Mo;try{Mo=WebSocket}catch{}var _o=class extends sa{constructor(t){super({verifyEvent:js,websocketImplementation:Mo,maxWaitForConnection:3e3,...t})}};function Io(){let t=new _o;return{collect(e,n,i,{timeoutMs:o,signal:r}){return e.length===0||r?.aborted?Promise.resolve(!1):new Promise(s=>{let a=new Set,c=[],l=0,h=!1,u=!1,p=b=>{if(!u){u=!0,clearTimeout(m),r?.removeEventListener("abort",f);for(let y of c)y.close();s(b)}},f=()=>p(!0),m=setTimeout(()=>p(h),o);r?.addEventListener("abort",f);for(let b of e){let y=!1;l++;let _=t.subscribe([b],n,{maxWait:o,alreadyHaveEvent:R=>a.has(R),onevent:R=>{u||(a.add(R.id),h=!0,i(R))},oneose:()=>queueMicrotask(()=>{h||=!y,--l===0&&p(h)}),onclose:()=>y=!0});c.push(_)}})},subscribe(e,n,i){let o=!1,r=t.subscribe(e,n,{onevent:s=>{o||i(s)}});return()=>{o=!0,r.close()}},disconnect(e){t.close(e)}}}var aa=/^(localhost|.*\.(local|localhost|onion)|127\..*|10\..*|192\.168\..*|169\.254\..*|172\.(1[6-9]|2\d|3[01])\..*|\[.*\])$/;function z(t,{publicOnly:e=!1}={}){let n=new Set;for(let i of t){let o;try{o=new URL(i.trim())}catch{continue}o.protocol!=="wss:"&&(e||o.protocol!=="ws:")||e&&aa.test(o.hostname)||(o.hash="",n.add(o.pathname==="/"&&!o.search?o.origin:o.href))}return[...n]}var ca=50,la=200,da=300*1e3,ha=200,ua=5,fa=12,pa=4;function Re(t,e){return e?t.created_at!==e.created_at?t.created_at>e.created_at:t.id<e.id:!0}function ma(t){let e={};try{let o=JSON.parse(t.content);o&&typeof o=="object"&&(e=o)}catch{}let n=o=>{let r=e[o];return typeof r=="string"&&r.trim()?r.trim():void 0},i=n("display_name")??n("name");return{name:i&&dt(i.replace(/\s+/g," "),ha),picture:n("picture"),nip05:n("nip05"),lud16:n("lud16"),lud06:n("lud06")}}var Le=t=>Oo(t,"read").slice(0,ua),Vt=t=>Oo(t,"write").slice(0,pa),Oo=(t,e)=>z(t.tags.filter(([n,i,o])=>n==="r"&&i&&o!==e).map(([,n])=>n),{publicOnly:!0});async function Ho(t,e,n,i){let o;return await t.collect(z(n),{kinds:[10002],authors:[e]},r=>{Re(r,o)&&(o=r)},i),o}var Dt=class{#e=new Map;add(e,n){let i=this.#e.get(e)??new Set;return this.#e.set(e,i.add(n)),()=>{i.delete(n),i.size===0&&this.#e.get(e)===i&&this.#e.delete(e)}}call(e,n){for(let i of[...this.#e.get(e)??[]])i(n)}},qt=class{#e;#i=new Map;#t=new Map;#n=new Dt;#o=new Dt;#r=new Map;#c=new Map;#s;constructor(e){this.#e=e}get(e){return this.#i.get(e)?.profile}watch(e,n){let i=this.#n.add(e,n),o=this.get(e);return o&&n(o),i}watchRelayList(e,n){let i=this.#o.add(e,n),o=this.#t.get(e);return o&&n(o),i}load(e,n,{force:i=!1}={}){let o=this.#r.get(e);if(o)return o;if(!i&&Date.now()-(this.#c.get(e)??-1/0)<da)return Promise.resolve();let r=this.#s??=this.#a();r.pubkeys.add(e);for(let a of n)r.relays.add(a);let s=r.settled.finally(()=>{this.#r.delete(e),this.#c.set(e,Date.now())});return this.#r.set(e,s),s}#a(){let e={pubkeys:new Set,relays:new Set,settled:Promise.resolve()};return e.settled=new Promise(n=>setTimeout(n,ca)).then(()=>(this.#s=void 0,this.#d([...e.pubkeys],z([...Rt,...e.relays])))),e}async#d(e,n){let i=new Set,o=new Set,r=[],s,a=()=>{s=void 0;let c=new Map;for(let h of e){let u=this.#t.get(h);for(let p of u?Le(u):[])n.includes(p)||i.has(`${p} ${h}`)||c.set(p,[...c.get(p)??[],h])}let l=[...c].sort((h,u)=>u[1].length-h[1].length);for(let[h,u]of l)if(!(!o.has(h)&&o.size>=fa)){o.add(h);for(let p of u)i.add(`${h} ${p}`);r.push(this.#e.collect([h],{kinds:[0,10002],authors:u},p=>this.#l(p),{timeoutMs:8e3}))}};await this.#e.collect(n,{kinds:[0,10002],authors:e},c=>{this.#l(c),c.kind===10002&&(s??=setTimeout(a,la))},{timeoutMs:8e3}),clearTimeout(s),a(),await Promise.all(r)}#l(e){if(e.kind===10002){if(!Re(e,this.#t.get(e.pubkey)))return;this.#t.set(e.pubkey,e),this.#o.call(e.pubkey,e);return}if(e.kind!==0||!Re(e,this.#i.get(e.pubkey)?.event))return;let n=ma(e);this.#i.set(e.pubkey,{event:e,profile:n}),this.#n.call(e.pubkey,n)}};var ga=39735;function qe(t,e){let n=t.trim().replace(/^nostr:/i,"");if(/^https?:/i.test(n)){if(!e)throw new N("noRecipient");return zo("page",xa(n),e)}if(/^wss?:/i.test(n)){if(!e)throw new Error("The recipient of a relay has to be looked up first");return zo("relay",oi(n),e)}let i=$i(n),o={label:me(n),link:`https://njump.me/${n}`},r=[9735];switch(i.type){case"npub":case"nprofile":{let s=i.type==="npub"?i.data:i.data.pubkey,a=i.type==="npub"?[]:i.data.relays??[],c={...o,type:"profile",pubkey:s,relayHints:a};if(!e||e===s)return{...c,receiptFilter:{kinds:r,"#p":[s]}};let l=`0:${s}:`;return{...c,address:l,receiptFilter:{kinds:r,"#a":[l]}}}case"note":return{...o,type:"event",eventId:i.data,relayHints:[],receiptFilter:{kinds:r,"#e":[i.data]}};case"nevent":{let{id:s,author:a,kind:c,relays:l=[]}=i.data;return{...o,type:"event",eventId:s,pubkey:a,kind:c,relayHints:l,receiptFilter:{kinds:r,"#e":[s]}}}case"naddr":{let{kind:s,pubkey:a,identifier:c,relays:l=[]}=i.data,h=`${s}:${a}:${c}`;return{...o,type:"address",pubkey:a,address:h,kind:s,relayHints:l,receiptFilter:{kinds:r,"#a":[h]}}}default:throw new Error(`Unsupported identifier: ${i.type}`)}}function zo(t,e,n){let i=`${ga}:${n}:${e}`;return{...ni(e),type:t,pubkey:n,address:i,url:e,relayHints:[],receiptFilter:{kinds:[9735],"#a":[i]}}}var ba=36,ya=24,ni=t=>{let e=t.replace(/^\w+:\/\//,""),[n]=e.split(/[/?#]/,1);return{label:Ut(n,ba,ya)+wa(e.slice(n.length)),link:`https://${e}`}};function wa(t){try{let e=decodeURI(t);return/[\p{C}\p{Z}]/u.test(e)?t:e}catch{return t}}function ce(t){return/^wss?:/i.test(t.trim())?{type:"relay",...ni(oi(t.trim()))}:qe(t,"0".repeat(64))}async function Ve(t,e){return e||!/^wss?:/i.test(t.trim())?qe(t,e):{...qe(t,await ii(oi(t.trim()))),isContact:!0}}async function ii(t,e=15e3){let n;try{n=await(await fetch(t.replace(/^wss:/,"https:"),{headers:{accept:"application/nostr+json"},signal:AbortSignal.timeout(e),credentials:"omit"})).json()}catch{throw new N("relayUnreachable")}let i=n?.pubkey;if(typeof i!="string"||!/^[0-9a-f]{64}$/i.test(i))throw new N("noRelayContact");return i.toLowerCase()}function J(t){let e=qe(t);if(e.type!=="profile"||!e.pubkey)throw new Error("Not an npub");return e.pubkey}function Uo(t){let e=t.match(/^39735:[0-9a-f]{64}:((?:https|wss):\/\/.+)$/)?.[1];if(e)try{return ni(new URL(e).href.replace(/\/$/,""))}catch{return}}function oi(t){let e=new URL(t);if(e.protocol!=="wss:"&&e.protocol!=="ws:")throw new Error("Not a relay");return`wss://${e.host}${e.pathname.replace(/\/+/g,"/").replace(/\/$/,"")}`}function xa(t){let e=new URL(t);if(e.protocol!=="https:"&&e.protocol!=="http:")throw new Error("Not a web page");if(/^((m|www|mobile)\.)?(x|twitter)\.com$/.test(e.hostname)){let[,a,c]=e.pathname.match(/^\/([^/]+)\/status\/(\d+)\/?$/)??[];if(a)return`https://x.com/${a.toLowerCase()}/status/${c}`}let n=va(e);if(n&&/^[\w-]{11}$/.test(n))return`https://www.youtube.com/watch?v=${n}`;let i=e.hostname.replace(/^(?:(?:m|mobile)\.)+/,"")+(e.port&&`:${e.port}`),o=e.pathname.replace(/\/+/g,"/").replace(/\/$/,""),r=new URLSearchParams(e.search);for(let a of[...r.keys()])/^(utm_.*|fbclid|gclid|mc_cid)$/i.test(a)&&r.delete(a);r.sort();let s=r.toString();return`https://${i}${o}${s&&`?${s}`}`}function va({hostname:t,pathname:e,searchParams:n}){if(t==="youtu.be")return e.split("/")[1];if(/^((www|m)\.)?youtube\.com$/.test(t))return e==="/watch"?n.get("v"):e.startsWith("/shorts/")?e.split("/")[2]:void 0}var me=t=>t.length>20?`${t.slice(0,12)}...${t.slice(-4)}`:t;var xe=class{target;event;#e;#i;#t;#n;#o;#r;#c;#s;#a;#d;#l=!1;constructor(e){this.#e=e,this.#i=e.client,this.#t=e.listener,this.#n=e.signal,this.#n.addEventListener("abort",()=>this.#o?.()),this.#d=this.#p(e.force)}async settled(){let e=await this.#d;if(!this.#a)throw new N(this.#s?"walletUnreachable":"noAddress");return{target:this.target,pubkey:e,provider:await this.#a}}retry(){return this.#l?(this.#d=this.#p(!0),!0):!this.#c||!this.#s||this.#a?!1:(this.#u(this.#c,this.#r),!0)}#p(e){this.#l=!1;let n=this.#f(e);return n.catch(i=>{this.#l=!0,this.#w(i)}),n}async#f(e){let{profiles:n,pubkey:i,relays:o}=this.#e,r=this.target=await this.#e.target,s=z(r.relayHints,{publicOnly:!0}).slice(0,3),a=z([...o,...s]);r.isContact&&!this.#n.aborted&&this.#t.onDoubt?.("contact");let c=this.#h(r,a);i&&r.type==="relay"&&this.#t.onDoubt&&this.#m(r.url,i);let l=i,h=a;if(!l){let p=await c,f=p?Po(p):[],[m]=f;m&&f.length===1?(l=m.pubkey,m.relay&&(h=[...a,...z([m.relay],{publicOnly:!0})])):(l=p?.pubkey??(r.type==="event"?void 0:r.pubkey),f.length>1&&!this.#n.aborted&&this.#t.onSplit?.(f.length))}if(!l)throw new N("noPost");if(this.#n.aborted)return l;this.#t.onPubkey?.(l),this.#o?.();let u=[n.watch(l,p=>{this.#r=l,this.#c=p,this.#t.onProfile?.(p,l),this.#u(p,l)}),n.watchRelayList(l,p=>this.#t.onRelayList?.(p,l))];if(this.#o=()=>u.forEach(p=>p()),await Promise.all([c,n.load(l,h,{force:e})]),!this.#c)throw new N("noProfile");if(!Xn(this.#c))throw new N("noAddress");return l}async#m(e,n){let i=await ii(e,5e3).catch(()=>{});this.#n.aborted||this.#t.onDoubt?.(i===n?void 0:i?"otherAdmin":"unknownAdmin")}#u(e,n){let i=Xn(e);if(i&&i.url===this.#s&&this.#a||(this.#s=i?.url,this.#a=void 0,this.#t.onProvider(void 0,n),!i))return;let o=So(i);this.#a=o,o.then(r=>{this.#a===o&&!this.#n.aborted&&this.#t.onProvider(r,n)},r=>{this.#a===o&&(this.#a=void 0,this.#w(r))})}async#h(e,n){let{type:i,eventId:o,address:r,kind:s,pubkey:a}=e;if(i!=="event"&&i!=="address")return;let c=o?{ids:[o]}:{kinds:[s],authors:[a],"#d":[r.split(":").slice(2).join(":")]};if(await this.#b(n,c),this.event||!a||this.#e.pubkey||this.#n.aborted)return this.event;let l=await Ho(this.#i,a,[...Rt,...n],{timeoutMs:3e3,signal:this.#n});return await this.#b(l?Le(l).filter(h=>!n.includes(h)):[],c),this.event}async#b(e,n){let i=new AbortController,o=()=>i.abort();this.#n.addEventListener("abort",o),await this.#i.collect(e,n,r=>{Re(r,this.event)&&(this.event=r),n.ids&&o()},{timeoutMs:n.ids?8e3:3e3,signal:i.signal}),this.#n.removeEventListener("abort",o)}#w(e){this.#n.aborted||this.#t.onError?.(e)}};var Sa=100,$o=300,ve=class{#e;#i;#t;#n=new Map;#o=new Map;#r=new Set;constructor(e,n,i){this.#e=e,this.#i=n,this.#t=i}watch(e,n){let i=Uo(e);if(i){n({text:i.label,url:i.link});return}let o=this.#o.get(e);if(o){o.push(n);let r=this.#n.get(e);r&&n(Do(r));return}this.#o.set(e,[n]),this.#r.size===0&&setTimeout(()=>this.#c(),Sa),this.#r.add(e)}addRelays(e){let n=e.filter(o=>!this.#i.includes(o));if(n.length===0||this.#t.aborted)return;this.#i=[...this.#i,...n];let i=[...this.#o.keys()].filter(o=>!this.#n.has(o)&&!this.#r.has(o));this.#s(i,n)}#c(){let e=[...this.#r];this.#r.clear(),this.#s(e,this.#i)}#s(e,n){let i={timeoutMs:8e3,signal:this.#t},o=e.filter(s=>/^[0-9a-f]{64}$/.test(s));o.length>0&&this.#e.collect(n,{ids:o},s=>this.#a(s.id,s),i);let r=e.map(s=>s.match(/^(\d+):([0-9a-f]{64}):(.*)$/s)).filter(s=>s!==null);if(r.length>0){let s=l=>[...new Set(r.map(h=>h[l]))],a={kinds:s(1).map(Number),authors:s(2),"#d":s(3)},c=l=>this.#a(`${l.kind}:${l.pubkey}:${W(l,"d")??""}`,l);this.#e.collect(n,a,c,i)}}#a(e,n){if(!(this.#t.aborted||!Re(n,this.#n.get(e)))){this.#n.set(e,n);for(let i of this.#o.get(e)??[])i(Do(n))}}};function qo(t){let[e,n,...i]=t.split(":");try{return`https://njump.me/${n?vn({kind:Number(e),pubkey:n,identifier:i.join(":")}):xn({id:t})}`}catch{return}}function Do(t){let{id:e,kind:n,pubkey:i}=t,o=W(t,"d"),s=n>=3e4&&n<4e4&&o!==void 0?vn({kind:n,pubkey:i,identifier:o}):xn({id:e,kind:n,author:i});return{text:ka(t),url:`https://njump.me/${s}`}}function ka(t){if(t.kind===40)try{let{name:n}=JSON.parse(t.content);if(typeof n=="string")return dt(n,$o)}catch{}let e=t.kind===1?void 0:W(t,"title")??W(t,"name")??W(t,"alt");return dt(e||t.content,$o)||`kind ${t.kind}`}var ri;function ie(){if(!ri){let t=Io();ri={client:t,profiles:new qt(t)}}return ri}var We=`/*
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
`;var Vo=`:host {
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
`;var Wt=`/* The small bolt where no Zap has arrived yet. It has the red and the white of the icon,
 * which go with light and with dark. */

.waiting-bolt {
  display: block;
  flex-shrink: 0;

  & .body {
    fill: #e62117;
    stroke: #e62117;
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
`;var La=.18,Ca=.4;function Wo(t){if(!t.startsWith("rgb")){let s=d("span",{hidden:!0});s.style.color=`color-mix(in srgb, ${t}, ${t})`,document.documentElement.append(s),t=getComputedStyle(s).color.replace("color(srgb",""),s.remove()}let e=t.startsWith("rgb")?255:1,[n=0,i=0,o=0,r=1]=(t.match(/[\d.]+(?:e-?\d+)?/gi)??[]).map(Number);return{luminance:fn([n,i,o].map(s=>s/e)),alpha:r}}function Pa(t){for(let e=t;e;e=e.parentElement){let{backgroundColor:n,backgroundImage:i}=getComputedStyle(e);if(i!=="none")return;let{luminance:o,alpha:r}=Wo(n);if(r>.5)return o}}function je(t){let e=Wo(getComputedStyle(t).color).luminance;return e<=La?"light":e>Ca||e>(Pa(t)??1)?"dark":"light"}function jt(t){let e=d("span",{class:"theme-sensor"});return e.setAttribute("aria-hidden","true"),e.addEventListener("transitionend",t),e}var jo="http://www.w3.org/2000/svg";function ht(t,e,n=!1){let i=document.createElementNS(jo,"svg");i.setAttribute("class",`icon ${t}`),i.setAttribute("viewBox","0 0 24 24"),i.setAttribute("aria-hidden","true");let o=document.createElementNS(jo,"path");return o.setAttribute("d",e),o.setAttribute(n?"fill":"stroke","none"),o.setAttribute(n?"stroke":"fill","currentColor"),n&&o.setAttribute("stroke-width","2.4"),i.append(o),i}var Ee=()=>ht("bolt","M13.5 1.5 4 13.6h6.2L8.8 22.5 20 9.6h-7z"),Fo=()=>ht("cross","m5 5 14 14M19 5 5 19",!0),Ko=()=>ht("arrow-left","M20 12H5m7-7-7 7 7 7",!0),Go=()=>ht("chevron-down","m5 9 7 7 7-7",!0),Yo=()=>ht("arrow-turn","M5 4v11h13m-5-5 5 5-5 5",!0);var Ce=(t=>(t[t.Border=-1]="Border",t[t.Data=0]="Data",t[t.Function=1]="Function",t[t.Position=2]="Position",t[t.Timing=3]="Timing",t[t.Alignment=4]="Alignment",t))(Ce||{}),Na=[0,1],Jo=[1,0],Qo=[2,3],er=[3,2],Ba={L:Na,M:Jo,Q:Qo,H:er},Ma=/^\d*$/,_a=/^[A-Z0-9 $%*+./:-]*$/,si="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",di=1,hi=40,Xo=3,Ia=3,Ft=40,Oa=10,tr=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],nr=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],ai=class{constructor(e,n,i,o){if(this.version=e,this.ecc=n,e<di||e>hi)throw new RangeError("Version value out of range");if(o<-1||o>7)throw new RangeError("Mask value out of range");this.size=e*4+17;let r=Array.from({length:this.size}).fill(!1);for(let a=0;a<this.size;a++)this.modules.push(r.slice()),this.types.push(r.map(()=>0));this.drawFunctionPatterns();let s=this.addEccAndInterleave(i);if(this.drawCodewords(s),o===-1){let a=1e9;for(let c=0;c<8;c++){this.applyMask(c),this.drawFormatBits(c);let l=this.getPenaltyScore();l<a&&(o=c,a=l),this.applyMask(c)}}this.mask=o,this.applyMask(o),this.drawFormatBits(o)}size;mask;modules=[];types=[];getModule(e,n){return e>=0&&e<this.size&&n>=0&&n<this.size&&this.modules[n][e]}drawFunctionPatterns(){for(let i=0;i<this.size;i++)this.setFunctionModule(6,i,i%2===0,Ce.Timing),this.setFunctionModule(i,6,i%2===0,Ce.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),n=e.length;for(let i=0;i<n;i++)for(let o=0;o<n;o++)i===0&&o===0||i===0&&o===n-1||i===n-1&&o===0||this.drawAlignmentPattern(e[i],e[o]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let n=this.ecc[1]<<3|e,i=n;for(let r=0;r<10;r++)i=i<<1^(i>>>9)*1335;let o=(n<<10|i)^21522;for(let r=0;r<=5;r++)this.setFunctionModule(8,r,ge(o,r));this.setFunctionModule(8,7,ge(o,6)),this.setFunctionModule(8,8,ge(o,7)),this.setFunctionModule(7,8,ge(o,8));for(let r=9;r<15;r++)this.setFunctionModule(14-r,8,ge(o,r));for(let r=0;r<8;r++)this.setFunctionModule(this.size-1-r,8,ge(o,r));for(let r=8;r<15;r++)this.setFunctionModule(8,this.size-15+r,ge(o,r));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let i=0;i<12;i++)e=e<<1^(e>>>11)*7973;let n=this.version<<12|e;for(let i=0;i<18;i++){let o=ge(n,i),r=this.size-11+i%3,s=Math.floor(i/3);this.setFunctionModule(r,s,o),this.setFunctionModule(s,r,o)}}drawFinderPattern(e,n){for(let i=-4;i<=4;i++)for(let o=-4;o<=4;o++){let r=Math.max(Math.abs(o),Math.abs(i)),s=e+o,a=n+i;s>=0&&s<this.size&&a>=0&&a<this.size&&this.setFunctionModule(s,a,r!==2&&r!==4,Ce.Position)}}drawAlignmentPattern(e,n){for(let i=-2;i<=2;i++)for(let o=-2;o<=2;o++)this.setFunctionModule(e+o,n+i,Math.max(Math.abs(o),Math.abs(i))!==1,Ce.Alignment)}setFunctionModule(e,n,i,o=Ce.Function){this.modules[n][e]=i,this.types[n][e]=o}addEccAndInterleave(e){let n=this.version,i=this.ecc;if(e.length!==Kt(n,i))throw new RangeError("Invalid argument");let o=nr[i[0]][n],r=tr[i[0]][n],s=Math.floor(ci(n)/8),a=o-s%o,c=Math.floor(s/o),l=[],h=Wa(r);for(let p=0,f=0;p<o;p++){let m=e.slice(f,f+c-r+(p<a?0:1));f+=m.length;let b=ja(m,h);p<a&&m.push(0),l.push(m.concat(b))}let u=[];for(let p=0;p<l[0].length;p++)l.forEach((f,m)=>{(p!==c-r||m>=a)&&u.push(f[p])});return u}drawCodewords(e){if(e.length!==Math.floor(ci(this.version)/8))throw new RangeError("Invalid argument");let n=0;for(let i=this.size-1;i>=1;i-=2){i===6&&(i=5);for(let o=0;o<this.size;o++)for(let r=0;r<2;r++){let s=i-r,c=(i+1&2)===0?this.size-1-o:o;!this.types[c][s]&&n<e.length*8&&(this.modules[c][s]=ge(e[n>>>3],7-(n&7)),n++)}}}applyMask(e){if(e<0||e>7)throw new RangeError("Mask value out of range");for(let n=0;n<this.size;n++)for(let i=0;i<this.size;i++){let o;switch(e){case 0:o=(i+n)%2===0;break;case 1:o=n%2===0;break;case 2:o=i%3===0;break;case 3:o=(i+n)%3===0;break;case 4:o=(Math.floor(i/3)+Math.floor(n/2))%2===0;break;case 5:o=i*n%2+i*n%3===0;break;case 6:o=(i*n%2+i*n%3)%2===0;break;case 7:o=((i+n)%2+i*n%3)%2===0;break;default:throw new Error("Unreachable")}!this.types[n][i]&&o&&(this.modules[n][i]=!this.modules[n][i])}}getPenaltyScore(){let e=0;for(let r=0;r<this.size;r++){let s=!1,a=0,c=[0,0,0,0,0,0,0];for(let l=0;l<this.size;l++)this.modules[r][l]===s?(a++,a===5?e+=Xo:a>5&&e++):(this.finderPenaltyAddHistory(a,c),s||(e+=this.finderPenaltyCountPatterns(c)*Ft),s=this.modules[r][l],a=1);e+=this.finderPenaltyTerminateAndCount(s,a,c)*Ft}for(let r=0;r<this.size;r++){let s=!1,a=0,c=[0,0,0,0,0,0,0];for(let l=0;l<this.size;l++)this.modules[l][r]===s?(a++,a===5?e+=Xo:a>5&&e++):(this.finderPenaltyAddHistory(a,c),s||(e+=this.finderPenaltyCountPatterns(c)*Ft),s=this.modules[l][r],a=1);e+=this.finderPenaltyTerminateAndCount(s,a,c)*Ft}for(let r=0;r<this.size-1;r++)for(let s=0;s<this.size-1;s++){let a=this.modules[r][s];a===this.modules[r][s+1]&&a===this.modules[r+1][s]&&a===this.modules[r+1][s+1]&&(e+=Ia)}let n=0;for(let r of this.modules)n=r.reduce((s,a)=>s+(a?1:0),n);let i=this.size*this.size,o=Math.ceil(Math.abs(n*20-i*10)/i)-1;return e+=o*Oa,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,n=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,i=[6];for(let o=this.size-7;i.length<e;o-=n)i.splice(1,0,o);return i}}finderPenaltyCountPatterns(e){let n=e[1],i=n>0&&e[2]===n&&e[3]===n*3&&e[4]===n&&e[5]===n;return(i&&e[0]>=n*4&&e[6]>=n?1:0)+(i&&e[6]>=n*4&&e[0]>=n?1:0)}finderPenaltyTerminateAndCount(e,n,i){return e&&(this.finderPenaltyAddHistory(n,i),n=0),n+=this.size,this.finderPenaltyAddHistory(n,i),this.finderPenaltyCountPatterns(i)}finderPenaltyAddHistory(e,n){n[0]===0&&(e+=this.size),n.pop(),n.unshift(e)}};function be(t,e,n){if(e<0||e>31||t>>>e)throw new RangeError("Value out of range");for(let i=e-1;i>=0;i--)n.push(t>>>i&1)}function ge(t,e){return(t>>>e&1)!==0}var ut=class{constructor(e,n,i){if(this.mode=e,this.numChars=n,this.bitData=i,n<0)throw new RangeError("Invalid argument");this.bitData=i.slice()}getData(){return this.bitData.slice()}},Ha=[1,10,12,14],za=[2,9,11,13],Ua=[4,8,16,16];function ir(t,e){return t[Math.floor((e+7)/17)+1]}function or(t){let e=[];for(let n of t)be(n,8,e);return new ut(Ua,t.length,e)}function Za(t){if(!rr(t))throw new RangeError("String contains non-numeric characters");let e=[];for(let n=0;n<t.length;){let i=Math.min(t.length-n,3);be(Number.parseInt(t.substring(n,n+i),10),i*3+1,e),n+=i}return new ut(Ha,t.length,e)}function $a(t){if(!sr(t))throw new RangeError("String contains unencodable characters in alphanumeric mode");let e=[],n;for(n=0;n+2<=t.length;n+=2){let i=si.indexOf(t.charAt(n))*45;i+=si.indexOf(t.charAt(n+1)),be(i,11,e)}return n<t.length&&be(si.indexOf(t.charAt(n)),6,e),new ut(za,t.length,e)}function Da(t){return t===""?[]:rr(t)?[Za(t)]:sr(t)?[$a(t)]:[or(Va(t))]}function rr(t){return Ma.test(t)}function sr(t){return _a.test(t)}function qa(t,e){let n=0;for(let i of t){let o=ir(i.mode,e);if(i.numChars>=1<<o)return Number.POSITIVE_INFINITY;n+=4+o+i.bitData.length}return n}function Va(t){t=encodeURI(t);let e=[];for(let n=0;n<t.length;n++)t.charAt(n)!=="%"?e.push(t.charCodeAt(n)):(e.push(Number.parseInt(t.substring(n+1,n+3),16)),n+=2);return e}function ci(t){if(t<di||t>hi)throw new RangeError("Version number out of range");let e=(16*t+128)*t+64;if(t>=2){let n=Math.floor(t/7)+2;e-=(25*n-10)*n-55,t>=7&&(e-=36)}return e}function Kt(t,e){return Math.floor(ci(t)/8)-tr[e[0]][t]*nr[e[0]][t]}function Wa(t){if(t<1||t>255)throw new RangeError("Degree out of range");let e=[];for(let i=0;i<t-1;i++)e.push(0);e.push(1);let n=1;for(let i=0;i<t;i++){for(let o=0;o<e.length;o++)e[o]=li(e[o],n),o+1<e.length&&(e[o]^=e[o+1]);n=li(n,2)}return e}function ja(t,e){let n=e.map(i=>0);for(let i of t){let o=i^n.shift();n.push(0),e.forEach((r,s)=>n[s]^=li(r,o))}return n}function li(t,e){if(t>>>8||e>>>8)throw new RangeError("Byte out of range");let n=0;for(let i=7;i>=0;i--)n=n<<1^(n>>>7)*285,n^=(e>>>i&1)*t;return n}function Fa(t,e,n=1,i=40,o=-1,r=!0){if(!(di<=n&&n<=i&&i<=hi)||o<-1||o>7)throw new RangeError("Invalid value");let s,a;for(s=n;;s++){let u=Kt(s,e)*8,p=qa(t,s);if(p<=u){a=p;break}if(s>=i)throw new RangeError("Data too long")}for(let u of[Jo,Qo,er])r&&a<=Kt(s,u)*8&&(e=u);let c=[];for(let u of t){be(u.mode[0],4,c),be(u.numChars,ir(u.mode,s),c);for(let p of u.getData())c.push(p)}let l=Kt(s,e)*8;be(0,Math.min(4,l-c.length),c),be(0,(8-c.length%8)%8,c);for(let u=236;c.length<l;u^=253)be(u,8,c);let h=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((u,p)=>h[p>>>3]|=u<<7-(p&7)),new ai(s,e,h,o)}function ar(t,e){let{ecc:n="L",boostEcc:i=!1,minVersion:o=1,maxVersion:r=40,maskPattern:s=-1,border:a=1}=e||{},c=typeof t=="string"?Da(t):Array.isArray(t)?[or(t)]:void 0;if(!c)throw new Error(`uqr only supports encoding string and binary data, but got: ${typeof t}`);let l=Fa(c,Ba[n],o,r,s,i),h=Ka({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},a);return e?.invert&&(h.data=h.data.map(u=>u.map(p=>!p))),e?.onEncoded?.(h),h}function Ka(t,e=1){if(!e)return t;let{size:n}=t,i=n+e*2;t.size=i,t.data.forEach(r=>{for(let s=0;s<e;s++)r.unshift(!1),r.push(!1)});for(let r=0;r<e;r++)t.data.unshift(Array.from({length:i},s=>!1)),t.data.push(Array.from({length:i},s=>!1));let o=Ce.Border;t.types.forEach(r=>{for(let s=0;s<e;s++)r.unshift(o),r.push(o)});for(let r=0;r<e;r++)t.types.unshift(Array.from({length:i},s=>o)),t.types.push(Array.from({length:i},s=>o));return t}function Gt(t){let{data:e,size:n}=ar(t,{border:2}),i=e.flatMap((a,c)=>a.map((l,h)=>l?`M${h} ${c}h1v1h-1z`:"")).join(""),o="http://www.w3.org/2000/svg",r=document.createElementNS(o,"svg");r.setAttribute("viewBox",`0 0 ${n} ${n}`),r.setAttribute("shape-rendering","crispEdges");let s=document.createElementNS(o,"path");return s.setAttribute("d",i),r.append(s),r}var cr="anyzap.wallet",Yt=class{#e=d("span",{class:"number"});#i=d("div",{class:"payee"});#t=d("div",{},this.#i,d("div",{class:"amount"},this.#e,d("small",{}," sats")));#n=d("div",{class:"qr",onclick:()=>this.#h()});#o=d("button",{type:"button",class:"secondary-button",onclick:()=>this.#h()});#r=d("button",{type:"button",class:"zap-button",onclick:()=>this.#b()});#c=d("option",{value:kn});#s=d("select",{name:"wallet"},this.#c);#a=d("a");#d=d("p",{class:"status",role:"status"});#l;#p;#f;#m;element=d("div",{class:"invoice-view"},this.#t,this.#n,this.#d,this.#r,d("div",{class:"pay-row"},this.#s,this.#a),this.#o);constructor(e,n,i){this.#l=e,this.#p=n,this.#f=i,this.#n.setAttribute("aria-hidden","true"),this.#r.textContent=e.browserWallet,this.#a.textContent=e.openWallet,this.#s.append(...Tn.map(([r,s])=>d("option",{value:s},r))),this.#s.setAttribute("aria-label",e.wallet);let o=Ga(cr);Tn.some(([,r])=>r===o)&&(this.#s.value=o),this.#s.addEventListener("change",()=>this.#u()),this.#a.addEventListener("click",()=>Ya(cr,this.#s.value)),this.#a.addEventListener("pointerenter",()=>this.#u()),this.#a.addEventListener("focus",()=>{this.#u(),this.#a.hidden&&this.#r.focus()})}show(e){this.#m=e;let n=e.msats/1e3;this.#e.textContent=V(n),this.#t.className=["card due",...Me(n,this.#p)].join(" "),this.#i.textContent=this.#l.payTo(e.payee),this.#n.replaceChildren(Gt(`lightning:${e.bolt11}`.toUpperCase())),this.#o.textContent=this.#l.copy,this.#d.textContent=this.#l.waiting,this.#u()}clear(){this.#m=void 0}#u(){let e=!!window.webln;this.#r.hidden=!e,this.#c.textContent=e?this.#l.otherWallet:this.#l.defaultWallet,this.#a.hidden=e&&this.#s.value===kn,this.#a.className=e?"secondary-button":"zap-button",this.#a.href=this.#s.value+(this.#m?.bolt11??"")}async#h(){if(this.#m){try{await navigator.clipboard.writeText(this.#m.bolt11),this.#o.textContent=this.#l.copied}catch{this.#o.textContent=this.#l.copyFailed}setTimeout(()=>this.#o.textContent=this.#l.copy,2e3)}}async#b(){let{webln:e}=window,n=this.#m;if(!(!e||!n)){this.#r.disabled=!0,this.#d.textContent=this.#l.waiting;try{if(await e.enable(),n!==this.#m)return;await e.sendPayment(n.bolt11),n===this.#m&&this.#f()}catch{n===this.#m&&(this.#d.textContent=this.#l.browserWalletFailed)}finally{this.#r.disabled=!1}}}};function Ga(t){try{return localStorage.getItem(t)}catch{return null}}function Ya(t,e){try{localStorage.setItem(t,e)}catch{}}var Xa=/^(?:([\w.+-]+)@)?([\w_-]+(\.[\w_-]+)+)$/;var lr;try{lr=fetch}catch{}async function dr(t){let e=t.match(Xa);if(!e)return null;let[,n="_",i]=e;try{let o=`https://${i}/.well-known/nostr.json?name=${n}`,r=await lr(o,{redirect:"manual"});if(r.status!==200)throw Error("Wrong response code");let s=await r.json(),a=s.names[n];return a?{pubkey:a,relays:s.relays?.[a]}:null}catch{return null}}var ft='data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path fill="%23b9bcc2" d="M0 0h48v48H0z"/><circle cx="24" cy="19" r="8" fill="%23fff"/><path d="M8 48c0-13 8-19 16-19s16 6 16 19z" fill="%23fff"/></svg>%0A';function le(t){let e=d("img",{class:"avatar",src:ft,alt:"",width:t,height:t,loading:"lazy",referrerPolicy:"no-referrer"});return e.addEventListener("error",()=>{e.src!==ft&&(e.src=ft)}),e}function de(t,e){t.src=wt(e)??ft}var Fe=class{receipt;element;#e;#i;constructor(e,n){this.receipt=e,this.#e=n;let{sender:i,comment:o,msats:r,createdAt:s}=e,{text:a,language:c}=n,l=le(44),h=i?Qa(hr(i),l):l,u=d(i?"a":"span",{class:"sender-name"}),p=d("span",{class:"sender-id"});i?(h.tabIndex=-1,h.setAttribute("aria-hidden","true"),Object.assign(u,{href:hr(i),target:"_blank",rel:"noopener noreferrer"}),this.#n(i,l,u,p)):u.textContent=a.anonymousSender;let f=new Date(s*1e3),m=d("time",{dateTime:f.toISOString(),title:f.toLocaleString()},Ei(s,c));this.#i=d("span",{class:"unverified",title:a.unverifiedHint,hidden:!0},a.unverified),this.element=d("li",{class:"card"},d("div",{class:"card-top"},d("div",{class:"from"},h,d("div",{class:"sender"},u,d("div",{class:"sender-details"},m,this.#i,p))),d("div",{class:"amount"},d("span",{class:"number"},V(Math.floor(r/1e3))),d("small",{}," sats"))),o?d("p",{class:"comment"},o):void 0,this.#t())}setVerified(e){this.#i.hidden=e!==!1,this.element.className=["card",...e?Me(this.receipt.msats/1e3,this.#e.amountColors):[],...e===!1?["is-unverified"]:[]].join(" ")}#t(){let{references:e,text:n}=this.#e,i=this.receipt.zappedAddress??this.receipt.zappedEventId;if(!e||!i)return;let o=d("span",{},n.openPost),r=d("a",{class:"reference",target:"_blank",rel:"noopener noreferrer"},Yo(),o),s=({text:c,url:l})=>{r.href=l,o.textContent=c},a=qo(i);return a&&(r.href=a),e.watch(i,s),r}#n(e,n,i,o){let{profiles:r,relays:s,signal:a,text:c,checkNames:l}=this.#e;i.classList.add("skeleton"),i.textContent="...";let h=f=>{i.classList.remove("skeleton"),i.textContent=f??c.nameless,i.title=f??"",f||(o.textContent=me($(e)))},u,p=r.watch(e,f=>{o.textContent="",h(f.name),de(n,f.picture);let{nip05:m}=f;u=m,l&&ec(m,e).then(b=>{b&&m===u&&(o.textContent=b)})});a.addEventListener("abort",p),r.load(e,s).then(()=>{r.get(e)||h(void 0)})}},hr=t=>`https://njump.me/${Di({pubkey:t})}`;function Qa(t,e){return d("a",{href:t,target:"_blank",rel:"noopener noreferrer"},e)}async function ec(t,e){return t&&(await dr(t).catch(()=>null))?.pubkey===e?t.replace(/^_@/,"@"):void 0}var tc="http://www.w3.org/2000/svg";function Ke(t,e,...n){let i=document.createElementNS(tc,t);for(let[o,r]of Object.entries(e))i.setAttribute(o,r);return i.append(...n),i}var ur=t=>Ke("circle",{cx:t,cy:"32",r:"2.5"});function Xt(){return Ke("svg",{class:"waiting-bolt",viewBox:"11 8 45 54","aria-hidden":"true"},Ke("path",{class:"body",d:"M35 14 17 36h14l-3 20 22-26H35z"}),Ke("g",{class:"face"},Ke("g",{class:"eyes"},ur("28"),ur("39")),Ke("path",{class:"mouth",d:"M31.5 36.5q2 2 4 0"})))}function Jt({empty:[t,e]}){return[d("div",{},t),d("div",{class:"invitation"},e)]}var Qt=class{#e;#i=[];#t=d("li",{class:"list-end"});#n;#o;#r="";#c=!1;#s=!1;element=d("ul",{class:"cards dialog-list",tabIndex:0},this.#t);constructor(e){this.#e=e,this.element.setAttribute("aria-label",e.text.received),this.element.setAttribute("role","list"),this.#n=new IntersectionObserver(n=>{n.some(i=>i.isIntersecting)&&this.#d()},{root:this.element,rootMargin:"400px"}),e.signal.addEventListener("abort",()=>this.#n.disconnect())}start(){this.#d()}resume(){this.#c?this.#s=!0:this.#d()}add(e){let n=new Fe(e,this.#e),i=this.#i.findIndex(({receipt:o})=>o.createdAt<e.createdAt);i===-1&&(i=this.#i.length),this.element.insertBefore(n.element,this.#i[i]?.element??this.#t),this.#i.splice(i,0,n),this.#a(n),this.#t.classList.contains("empty")&&this.#l("nothing")}setPayee(e){this.#o=e,this.#i.forEach(n=>this.#a(n))}#a(e){let n=this.#o;e.setVerified(n===void 0?void 0:n!==null&&Zt(e.receipt,n))}highlight(e){let n=this.#i.find(({receipt:{id:i}})=>i===e.id);n&&(n.element.classList.add("just-arrived"),n.element.scrollIntoView({block:"nearest"}))}async#d(){if(this.#c)return;this.#c=!0,this.#s=!1,this.#n.unobserve(this.#t),this.#l("loading");let e=await this.#e.feed.loadMore().catch(n=>(this.#r=fe(n,this.#e.text),"failed"));if(this.#c=!1,!this.#e.signal.aborted){if(this.#s)return this.#d();e==="more"?this.#n.observe(this.#t):e==="unreachable"?this.#l("unreachable"):e==="failed"?this.#l("failed"):this.#l(this.#i.length===0?"empty":"nothing")}}#l(e){let{text:n}=this.#e;this.#t.className=`list-end ${e}`,this.#t.hidden=e==="nothing",this.element.classList.toggle("is-empty",e==="empty");let i={loading:[d("div",{class:"loading-spinner",role:"img",label:n.loading})],nothing:[],failed:[d("div",{role:"alert"},this.#r)],empty:[Xt(),...Jt(n)],unreachable:[d("div",{role:"alert"},n.unreachable),d("button",{type:"button",class:"secondary-button",onclick:()=>{this.#d()}},n.retry)]};this.#t.replaceChildren(...i[e])}};var en=class{#e;#i=d("span",{});input=d("input",{type:"text",name:"amount",inputMode:"numeric",autocomplete:"off",maxLength:14});element;constructor(e,n){this.#e=n;let{input:i}=this;i.setAttribute("aria-label",e),this.#i.setAttribute("aria-hidden","true"),this.element=d("label",{class:"sats"},d("span",{class:"typed"},this.#i,i),d("small",{},"sats")),i.addEventListener("input",o=>{o.isComposing||this.#t(),this.#n(),n()}),i.addEventListener("compositionend",()=>{this.#t(),this.#n(),n()})}get sats(){return xi(this.input.value)}set sats(e){this.input.value=V(e),this.#n(),this.#e()}#t(){let{input:e}=this,{sats:n}=this;if(Number.isNaN(n))return;let i=(e.value.slice(e.selectionEnd??e.value.length).normalize("NFKC").match(/\d/g)??[]).length,o=V(n);if(o===e.value)return;let r=o.length;for(let s=i;s>0&&r>0;r--)/\d/.test(o[r-1])&&s--;e.value=o,e.setSelectionRange(r,r)}#n(){this.#i.textContent=this.input.value,this.element.classList.toggle("is-long",this.input.value.length>7)}};var nc=8;function ic(t){let e=j.findIndex(o=>t<o);if(e===0)return 0;if(e===-1)return j.length-1;let[n,i]=[j[e-1],j[e]];return e-1+Math.log(t/n)/Math.log(i/n)}var oc=t=>t>=1e3?`${t/1e3}k`:String(t),tn=class{#e;#i;#t;#n=d("span",{class:"knob"});element;constructor(e,n,i){this.#e=i,this.#i=n,this.#t=j.map(o=>{let r=d("input",{type:"radio",name:"scale",value:String(o),label:`${V(o)} sats`});return r.addEventListener("change",()=>i(o)),r}),this.element=d("fieldset",{class:"scale"},d("legend",{class:"said"},e),...this.#t.map((o,r)=>d("label",{class:`stop ${this.#o(j[r])}`},o,d("span",{},oc(j[r])))),this.#n),this.#r()}show(e){this.#t.forEach((n,i)=>n.checked=j[i]===e),this.#n.hidden=!(e>0),!this.#n.hidden&&(this.#n.className=`knob ${this.#o(e)}`,this.#n.style.setProperty("--at",String(ic(e))))}#o(e){return this.#i&&st.find(([n])=>e>=n)?.[1]||""}#r(){let{element:e}=this,n,i=!1;e.addEventListener("pointerdown",o=>{n=o.isPrimary&&o.button===0?o.clientX:void 0,i=!1}),e.addEventListener("pointermove",o=>{if(n===void 0||!o.isPrimary)return;if(o.buttons===0)return void(n=void 0);if(!i&&Math.abs(o.clientX-n)<nc)return;i=!0,e.setPointerCapture(o.pointerId);let{left:r,width:s}=e.getBoundingClientRect(),a=Math.floor((o.clientX-r)/s*j.length),c=j[Math.min(Math.max(a,0),j.length-1)];this.#t[j.indexOf(c)].checked||this.#e(c)});for(let o of["pointerup","pointercancel"])e.addEventListener(o,()=>{n=void 0,setTimeout(()=>i=!1)});e.addEventListener("click",o=>{i&&o.detail>0&&o.preventDefault()},{capture:!0})}};var rc=3e4,ui,nn=class{#e;#i=le(36);#t=d("b",{class:"sender-name",tabIndex:-1});#n=d("span",{class:"sender-hint"});#o=d("button",{type:"button",class:"show-me",onclick:()=>{this.#f()}});element;#r=!0;#c=!1;#s=!1;#a;#d=!1;#l;#p;constructor(e){this.#e=e,this.#o.textContent=e.text.showName,this.element=d("div",{class:"you"},this.#i,d("div",{class:"sender"},this.#t,this.#n),this.#o),e.signal.addEventListener("abort",()=>this.#l?.()),ui&&this.show(ui),this.#u()}update(e){let n=!!window.nostr?.getPublicKey;e===this.#r&&n===this.#c||(this.#r=e,this.#c=n,this.#u())}show(e){ui=e;let{profiles:n,relays:i,signal:o}=this.#e;e===this.#a||o.aborted||(this.#a=e,this.#d=!0,this.#l?.(),this.#l=n.watch(e,()=>this.#u()),n.load(e,i).then(()=>{e===this.#a&&(this.#d=!1,this.#u())}),this.#u())}async#f(){if(this.#s)return;this.#m(!0);let e=async()=>{let i=await window.nostr.getPublicKey();if(!/^[0-9a-f]{64}$/.test(i))throw new Error("no public key");if(this.#a)return;let o=this.#o.getRootNode().activeElement===this.#o;this.show(i),o&&this.#t.focus()},n=new Promise((i,o)=>setTimeout(o,rc));try{await Promise.race([e(),n])}catch{this.#o.textContent=this.#e.text.retry}this.#m(!1)}#m(e){this.#s=e,this.#o.setAttribute("aria-disabled",String(e))}#u(){let{text:e,profiles:n}=this.#e,i=this.#r?void 0:this.#a,o=i?n.get(i):void 0,r=i!==void 0&&!o&&this.#d,s=!this.#r&&!i&&this.#c,a=this.#r?e.anonymousSender:e.you;this.#t.textContent=r?"...":i?o?.name??e.nameless:a,this.#t.title=o?.name??"",this.#t.classList.toggle("skeleton",r),this.#n.textContent=i&&!o?.name?me($(i)):s?e.extensionAccount:e.preview,this.#o.hidden=!s,o?.picture!==this.#p&&(this.#p=o?.picture,de(this.#i,o?.picture))}};var on=class{#e;#i;#t=le(40);#n=d("a",{class:"recipient-name skeleton",target:"_blank",rel:"noopener noreferrer"},"...");#o=d("div",{class:"recipient-address"});recipient;#r;#c;#s=d("textarea",{class:"comment",name:"comment",rows:2,maxLength:300});#a;#d;#l=d("input",{type:"checkbox",name:"anonymous"});#p=d("label",{class:"check",hidden:!0},this.#l);#f=d("input",{type:"checkbox",name:"confirm"});#m=d("div",{class:"consent",hidden:!0});#u;#h=d("p",{class:"error",role:"alert"});#b=d("span");#w=d("button",{type:"submit",class:"zap-button wide",disabled:!0},Ee(),this.#b);#E=d("p",{hidden:!0});#v=d("p",{role:"status"});#R;#L=!1;#T;#y;#g=!1;#S=!1;#k=!1;element;constructor(e){this.#e=e;let n=this.#i=e.text;this.recipient=d("div",{class:"recipient"},this.#t,d("div",{},d("small",{},n.sendTo),this.#n,this.#o)),this.#c=new en(n.amount,()=>this.#P()),this.#d=new tn(n.pickAmount,e.amountColors,i=>{this.#k=!0,this.#c.sats=i}),this.#s.placeholder=n.comment,this.#s.setAttribute("aria-label",n.comment),this.#r=new nn(e),this.#a=d("div",{class:"card draft"},d("div",{class:"card-top"},this.#r.element,this.#c.element),this.#s),this.#p.append(n.anonymous),this.#l.checked=e.anonymous,this.#l.addEventListener("change",()=>this.#P()),this.#f.addEventListener("change",()=>this.#P()),this.#s.addEventListener("input",()=>this.#B()),this.#u=d("div",{class:"fields"},this.#a,this.#d.element,this.#p,this.#m),this.element=d("form",{class:"send-view",noValidate:!0},e.about,this.#u,this.#h,this.#w,d("div",{class:"fine"},this.#E,this.#v)),this.element.addEventListener("input",()=>this.#k=!0),this.element.addEventListener("submit",i=>{i.preventDefault(),this.#C()}),this.#c.sats=Sn,this.refresh()}async#C(){if(this.#w.disabled)return;let e=this.#x();e&&(this.#g=!0,this.#h.textContent="",this.#P(),await this.#e.onSubmit(e),this.#g=!1,this.#P(),this.#h.textContent&&this.#w.focus())}refresh(){let e=!!window.nostr;e===this.#S||this.#g||(this.#S=e,e&&this.#k&&(this.#l.checked=!0),this.#p.hidden=!e,this.#P())}showSender(e){this.#r.show(e)}reset(){this.#c.sats=Sn,this.#s.value="",this.#s.style.height="",this.#k=!1}setRecipient(e){this.#y=e,this.#n.href=`https://njump.me/${e}`}setProfile(e){this.#n.classList.remove("skeleton"),this.#n.textContent=e.name??this.#i.nameless,this.#n.title=e.name??"",de(this.#t,e.picture)}setProvider(e){this.#T=e,this.#o.textContent=e?.label??"",e&&(this.#h.textContent=""),this.#P()}showSplit(e){this.#E.textContent=this.#i.split(e),this.#E.hidden=!1}awaitCheck(){this.#L=!0,this.#P()}setDoubt(e){let{doubts:n,confirmContact:i}=this.#i;if(this.#L=!1,e!==this.#R&&(this.#f.checked=!1),this.#R=e,this.#m.hidden=!e,e){let o=d("label",{class:"check"},this.#f,i);this.#m.replaceChildren(d("p",{},n[e]),o)}this.#P()}focus(){return window.matchMedia("(hover: hover) and (pointer: fine)").matches?(this.#c.input.select(),this.#c.input.focus(),!0):!1}showError(e){this.#n.classList.remove("skeleton"),this.#n.textContent==="..."&&(this.#n.textContent=this.#y?this.#i.nameless:""),!this.#T&&this.#y&&(this.#o.textContent=me(this.#y)),this.#h.textContent=e}clearError(){this.#h.textContent=""}#x(){let{sats:e}=this.#c,{minMsats:n,maxMsats:i}=this.#T??{minMsats:1e3,maxMsats:1/0};if(!Number.isInteger(e)||!Number.isSafeInteger(e*1e3)||e<1){this.showError(this.#i.wholeSats);return}if(e*1e3<n||e*1e3>i){let o=V(Math.ceil(n/1e3)),r=V(Math.floor(i/1e3));this.showError(this.#i.range(o,r));return}return{msats:e*1e3,comment:this.#s.value.trim(),anonymous:this.#A}}get#A(){return!this.#S||this.#l.checked}#B(){this.#s.clientWidth!==0&&(this.#s.style.height="auto",this.#s.style.height=`${this.#s.scrollHeight}px`)}#P(){let{sats:e}=this.#c;this.#d.show(e),this.#a.className=["card draft",...Me(e,this.#e.amountColors)].join(" "),this.#B();let n=!this.#m.hidden&&!this.#f.checked;this.#w.disabled=this.#g||!this.#T||this.#L||n,this.#w.classList.toggle("busy",this.#g),this.#u.inert=this.#g;let{gettingInvoice:i,checkingRecipient:o,zapAmount:r,zap:s,publicNamed:a,publicAnonymous:c,noExtension:l}=this.#i;this.#r.update(this.#A);let h=this.#A?c:a,u=this.#S?h:`${l} ${h}`;this.#v.textContent!==u&&(this.#v.textContent=u);let p=e>0?r(V(e)):s,f=this.#L&&this.#T!==void 0;this.#b.textContent=this.#g?i:f?o:p}};var Ge=class{#e=new AbortController;#i=d("div");#t;#n=d("button",{type:"button",class:"back-button"},Ko());#o=d("button",{type:"button",class:"zap-button wide"},Ee());#r=d("h2",{id:"title"});#c=d("p",{class:"notice",role:"status"});#s;#a;#d;#l;#p;#f;#m;#u;#h;#b;#w;#E;#v;#R=0;constructor(e,{place:n=document.body,onReceipt:i}={}){let{client:o,profiles:r}=ie(),{signal:s}=this.#e,a=Ue(e.lang),c=this.#d=X(a),l=e.to?J(e.to):void 0,h=ce(e.target),u=Ve(e.target,l),p=z(e.relays??[]);this.#l=p.length>0?p:G,this.#p=Promise.resolve(this.#l);let f=e.amountColors??!0;this.#f=new Ze(o,u,this.#l,y=>{this.#C(y),i?.(y)});let m=h.type==="profile"?new ve(o,this.#l,s):void 0;this.#u=new Qt({feed:this.#f,profiles:r,relays:this.#l,references:m,checkNames:!0,amountColors:f,text:c,language:a,signal:s}),this.#h=new on({text:c,anonymous:e.anonymous??!1,amountColors:f,profiles:r,relays:this.#l,signal:s,about:this.#L(e.heading,h,l!==void 0),onSubmit:y=>this.#k(y)}),l&&h.type==="relay"&&this.#h.awaitCheck(),this.#b=new Yt(c,f,()=>{this.#y("list"),this.#h.reset(),this.#g(c.sent),this.#x()}),this.#m=new xe({client:o,profiles:r,target:u,pubkey:l,relays:this.#l,force:!0,signal:s,listener:{onPubkey:y=>this.#h.setRecipient($(y)),onProfile:y=>this.#h.setProfile(y),onProvider:(y,_)=>{this.#h.setProvider(y),this.#u.setPayee(y&&{pubkey:_,signer:y.nostrPubkey})},onRelayList:(y,_)=>{if(p.length>0)return;let R=Vt(y);this.#p=No(o,_,R,s),this.#f.addRelays(R)&&this.#u.resume(),m?.addRelays(Le(y))},onSplit:y=>this.#h.showSplit(y),onDoubt:y=>this.#h.setDoubt(y),onError:y=>{this.#h.setProvider(void 0),this.#h.showError(fe(y,c)),this.#u.setPayee(null)}}}),this.#s={list:d("div",{class:"view"},this.#u.element,d("div",{class:"footer"},this.#o)),send:d("div",{class:"view"},this.#h.element),invoice:d("div",{class:"view"},this.#b.element)};for(let y of Object.values(this.#s))y.tabIndex=-1;let b=c.titleTo(h.label);this.#a={list:{title:e.heading?.trim()||c.received,below:d("p",{class:"zapped"},fr(h))},send:{title:b,isHidden:!0,below:this.#h.recipient},invoice:{title:c.payment,below:d("p",{class:"zapped"},b)}},this.#t=this.#T(e.theme??je(n),a),Ne(this.#t,e.color),this.#y(e.view??"list"),this.#E=setInterval(()=>this.#h.refresh(),300),document.body.append(this.#i),this.#t.showModal(),this.#x(),this.#u.start(),this.#f.listen()}close(){this.#t.close()}#L(e,n,i){let o=e?.trim(),r=n.type==="profile"&&!i;if(!(!o&&r))return d("div",{class:"about"},o?d("strong",{},o):void 0,r?void 0:d("p",{class:"zapped"},fr(n,this.#d.titleTo(n.label))))}#T(e,n){let i=d("button",{type:"button",class:"close-button",label:this.#d.close},Fo());this.#n.setAttribute("aria-label",this.#d.back),this.#o.append(this.#d.zap);let o=d("dialog",{class:`look dialog ${e}`,lang:n},d("header",{},this.#n,d("div",{class:"heading"},this.#r,...Object.values(this.#a).map(({below:l})=>l)),i),this.#c,...Object.values(this.#s));o.setAttribute("aria-labelledby","title"),this.#i.attachShadow({mode:"open"}).append(d("style",{},We+Wt+Vo),o);let{signal:r}=this.#e;i.addEventListener("click",()=>this.close()),this.#n.addEventListener("click",()=>{this.#R++,this.#y(this.#s.invoice.hidden?"list":"send"),this.#x()}),this.#o.addEventListener("click",()=>{this.#m.retry()&&this.#h.clearError(),this.#y("send"),this.#x()});let s=performance.now(),a=!1;o.addEventListener("pointerdown",l=>{a=l.target===o&&performance.now()-s>500}),o.addEventListener("click",l=>{l.target===o&&a&&this.close()}),o.addEventListener("close",()=>this.#A()),window.addEventListener("popstate",()=>this.close(),{signal:r});let c=0;return document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?c=Date.now():this.#f.listen({reconnect:Date.now()-c>3e3})},{signal:r}),o}#y(e){for(let[o,r]of Object.entries(this.#s))r.hidden=o!==e;for(let[o,{below:r}]of Object.entries(this.#a))r.hidden=o!==e;let{title:n,isHidden:i}=this.#a[e];this.#r.textContent=n,this.#r.className=`dialog-title${i?" said":""}`,this.#t.classList.toggle("is-list",e==="list"),this.#n.hidden=e==="list",e!=="list"&&this.#g(""),e!=="invoice"&&this.#b.clear()}#g(e){this.#c.textContent=e}#S(e){this.#w=e,clearInterval(this.#v),this.#f.expectFrom(e?.recipient),e&&(this.#v=setInterval(()=>this.#f.listen(),1e4))}async#k({msats:e,comment:n,anonymous:i}){let o=++this.#R,r=()=>o!==this.#R||this.#e.signal.aborted;try{let{target:s,pubkey:a,provider:c}=await this.#m.settled(),l=await this.#p;if(r())return;let h=Ao({target:s,recipient:a,kind:this.#m.event?.kind??s.kind,msats:e,comment:n,relays:l,lnurl:c.lnurl}),u=i?Ro(h):await Lo(h);if(i||this.#h.showSender(u.pubkey),r())return;let p=await ko(c,u,e);if(r())return;this.#S({bolt11:p.toLowerCase(),providerKey:c.nostrPubkey,recipient:a}),this.#y("invoice"),this.#b.show({bolt11:p,msats:e,payee:c.label}),this.#x()}catch(s){r()||this.#h.showError(fe(s,this.#d))}}#C(e){this.#u.add(e);let n=this.#w;!n||e.invoice!==n.bolt11||e.signer!==n.providerKey||(this.#S(void 0),this.#y("list"),this.#h.reset(),this.#g(this.#d.arrived),this.#u.highlight(e),this.#x())}#x(){!this.#s.send.hidden&&this.#h.focus()||(this.#s.list.hidden?Object.values(this.#s).find(e=>!e.hidden)?.focus():this.#u.element.focus())}#A(){clearInterval(this.#v),clearInterval(this.#E),this.#b.clear(),this.#e.abort(),this.#f.close(),this.#i.remove()}};function fr({label:t,link:e},n=t){return d("a",{href:e,target:"_blank",rel:"noopener noreferrer",title:t},n)}var rn=`/* The widget in somebody else's page. It takes that page's font and text color. */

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
`;var Ye=class{#e;#i=new Map;#t=d("ul",{class:"cards",hidden:!0});#n=d("div",{class:"waiting"},d("span"),d("span"));#o=d("p",{hidden:!0});#r=d("span");#c=Go();#s=d("button",{type:"button",class:"more",hidden:!0,onclick:()=>this.#m()},this.#r,this.#c);#a;#d=d("p",{class:"said",role:"status"});element;#l=5;#p;#f;constructor(e){this.#e=e;let{text:n}=e.card;this.#t.setAttribute("aria-label",n.received),this.#t.setAttribute("role","list"),this.#a=d("button",{type:"button",class:"more quiet",hidden:!0,onclick:()=>e.onOpen()},n.openUnverified),this.element=d("div",{},this.#t,this.#n,d("div",{class:"list-foot"},this.#o,this.#s,this.#a),this.#d)}get limit(){return this.#l}update(e){this.#p=e;let{text:n}=this.#e.card,{verified:i,hasUnverified:o,state:r,failure:s}=e,a=i.slice(0,this.#l);this.#u(a);let c=r==="unreachable"||r==="failed",l=r==="unreachable"?n.unreachable:r==="failed"?s:"";this.#t.hidden=a.length===0,this.#n.hidden=a.length>0,r==="loading"?(this.#n.className="waiting",this.#n.replaceChildren(d("span"),d("span"))):a.length>0?this.#n.replaceChildren():c||o?(this.#n.className="message",this.#n.replaceChildren(c?l:n.noneVerified)):this.#n.className!=="empty"&&(this.#n.className="empty",this.#n.replaceChildren(Xt(),d("div",{},...Jt(n)))),this.#o.hidden=!c||a.length===0,this.#o.textContent=this.#o.hidden?"":l;let h=r==="loading",u=this.#s.matches(":focus"),p=r==="unreachable";if(h||(this.#s.hidden=!(p||r==="more"||i.length>a.length)),this.#s.setAttribute("aria-disabled",String(h)),this.#r.textContent=h?n.loading:p?n.retry:n.more,this.#c.toggleAttribute("hidden",h||p),this.#a.hidden=!o||!this.#s.hidden&&a.length>0,h||this.#f===void 0)return;let f=this.#t.children[this.#f];this.#f=void 0,this.#d.textContent=n.showing(a.length),u&&this.#s.hidden&&(f?.querySelector("a")??this.#a).focus()}#m(){let e=this.#p;if(!e||e.state==="loading")return;this.#f=this.#t.childElementCount;let{verified:n,state:i}=e;if(i==="unreachable")return this.#e.onMore();this.#l=Math.min(this.#l,n.length)+10,n.length>this.#l||i==="end"?this.update(e):this.#e.onMore()}#u(e){let n=e.map(i=>this.#i.get(i.id)??this.#h(i));for(let[i,{element:o}]of n.entries()){let r=this.#t.children[i];r!==o&&this.#t.insertBefore(o,r??null)}for(;this.#t.childElementCount>n.length;)this.#t.lastElementChild.remove()}#h(e){let n=new Fe(e,this.#e.card);return n.setVerified(!0),this.#i.set(e.id,n),n}};var Xe=class{limit=10;element;#e;#i=new Map;constructor(e,n){this.#e=e,this.element=d("button",{type:"button",class:"supporters",hidden:!0,onclick:n})}update({verified:e}){this.element.replaceChildren(...e.slice(0,this.limit).map(n=>this.#t(n)),d("span",{class:"said"},this.#e.text.openList)),this.element.hidden=e.length===0}#t({id:e,sender:n,msats:i}){let o=this.#i.get(e);if(o)return o;let{profiles:r,relays:s,amountColors:a,text:c,signal:l}=this.#e,h=le(24),u=a&&st.find(([m])=>i/1e3>=m)?.[1],p=d("span",{class:`chip ${u||""}`},h,vi(i),d("span",{class:"said"}," sats")),f=m=>{h.alt=m,p.title=m};if(f(n?c.nameless:c.anonymousSender),n){let m=r.watch(n,b=>{f(b.name??c.nameless),de(h,b.picture)});l.addEventListener("abort",m),r.load(n,s)}return this.#i.set(e,p),p}};function pr(){customElements.get(re)||customElements.define(re,class extends HTMLElement{static observedAttributes=Si;#e;#i=!1;connectedCallback(){this.#t()}open(t){return this.#i&&this.#n(),this.#e?.open(t)}disconnectedCallback(){this.#t()}attributeChangedCallback(){this.#t()}#t(){this.#i||(this.#i=!0,queueMicrotask(()=>{this.#i&&this.#n()}))}#n(){if(this.#i=!1,this.#e?.close(),this.#e=void 0,!!this.isConnected)try{let t=this.shadowRoot??this.attachShadow({mode:"open"});this.#e=new fi(this,t,xt(this))}catch(t){console.error("[anyzap]",t)}}})}var fi=class{#e;#i;#t;#n;#o=new AbortController;#r;#c;#s;#a;#d;#l=[];#p;#f=()=>{};#m=new Promise(e=>this.#f=e);#u="loading";#h="";#b=!1;#w;#E=!1;constructor(e,n,i){this.#e=e,this.#i=i,this.#t=Ue(i.lang);let o=this.#n=X(this.#t),r=z(i.relays??[]);this.#s=r.length>0,this.#c=this.#s?r:G;let s=e.getAttribute("show"),a=s==="row",c=this.#R(a?o.zapShort:o.zap,s==="button"?i.view:"send"),l=()=>{this.open("list")},h=d("div",{lang:this.#t});s==="button"?h.append(c):a?(this.#r=new Xe(this.#L(),l),h.append(d("div",{class:"row"},this.#r.element,c))):(this.#r=new Ye({card:this.#L(),onMore:()=>{this.#S()},onOpen:l}),h.append(d("div",{class:"list-head"},d("strong",{},o.received),c),this.#r.element));let u=()=>h.className=`look ${this.#v}${i.theme?" is-named":""}`;u(),h.append(jt(u)),Ne(h,i.color),n.replaceChildren(d("style",{},We+Wt+rn),h),this.#r&&this.#T()}close(){this.#o.abort()}open(e=this.#i.view){return new Ge({...this.#i,view:e},{place:this.#e,onReceipt:n=>this.#k(n)})}get#v(){return this.#i.theme??je(this.#e)}#R(e,n){let i=d("slot"),o=d("span",{},e),r=Ee(),s=()=>{let a=this.#e.textContent?.trim();o.hidden=!!a,r.toggleAttribute("hidden",!!a?.includes("\u26A1"))};return i.addEventListener("slotchange",s),s(),d("button",{type:"button",class:"zap-button",onclick:()=>{this.open(n)}},r,o,i)}#L(){let{client:e,profiles:n}=ie(),{signal:i}=this.#o;return ce(this.#i.target).type==="profile"&&(this.#a=new ve(e,this.#c,i)),{profiles:n,relays:this.#c,references:this.#a,checkNames:!1,amountColors:this.#i.amountColors??!0,text:this.#n,language:this.#t,signal:i}}#T(){let e=new IntersectionObserver(n=>{n.some(i=>i.isIntersecting)&&(e.disconnect(),this.#y())},{rootMargin:"200px"});e.observe(this.#e),this.#o.signal.addEventListener("abort",()=>e.disconnect())}#y(){let{client:e,profiles:n}=ie(),{signal:i}=this.#o,{target:o,to:r}=this.#i,s=r?J(r):void 0,a=Ve(o,s),c=this.#d=new Ze(e,a,this.#c,l=>this.#k(l));i.addEventListener("abort",()=>c.close()),new xe({client:e,profiles:n,target:a,pubkey:s,relays:this.#c,force:!1,signal:i,listener:{onProvider:(l,h)=>{l&&this.#g({pubkey:h,signer:l.nostrPubkey})},onRelayList:l=>{this.#s||(this.#a?.addRelays(Le(l)),c.addRelays(Vt(l))&&(this.#u==="loading"?this.#E=!0:this.#S()))},onError:()=>this.#g(null)}}),this.#S()}#g(e){this.#p=e,this.#f(),this.#x()}async#S(){let e=this.#d,{signal:n}=this.#o;if(!e)return;this.#u="loading",this.#x();let i="more";for(let o=0;o<3&&this.#C.length<=this.#r.limit;o++){if(this.#E=!1,i=await e.loadMore().catch(r=>(this.#h=fe(r,this.#n),"failed")),this.#l.length>0&&await this.#m,n.aborted)return;if(!this.#E&&(i!=="more"||!this.#p))break}this.#u=i==="end"&&this.#E?"more":i,this.#b=!0,this.#x()}#k(e){this.#o.signal.aborted||this.#l.some(({id:n})=>n===e.id)||(this.#l.push(e),this.#l.sort((n,i)=>i.createdAt-n.createdAt),this.#x())}get#C(){let e=this.#p;return e?this.#l.filter(n=>Zt(n,e)):[]}#x(){let e=this.#C;if(!this.#b){if(e.length===0||this.#w)return;this.#w=setTimeout(()=>{this.#b=!0,this.#x()},1500),this.#o.signal.addEventListener("abort",()=>clearTimeout(this.#w));return}this.#r?.update({verified:e,hasUnverified:this.#p!==void 0&&e.length<this.#l.length,state:this.#u,failure:this.#h})}};var mr=Symbol.for("anyzap");function gc(t){let e=t.composedPath().find(n=>n instanceof Element&&ki(n));if(e)try{new Ge(xt(e),{place:e.parentElement??document.body}),t.preventDefault()}catch(n){console.error("[anyzap]",n)}}function bc(){if(typeof document>"u")return;let t=document;t[mr]||(t[mr]=!0,document.addEventListener("click",gc,{capture:!0}),pr())}bc();var yc=/(?:npub|nprofile|note|nevent|naddr)1[02-9ac-hj-np-z]{20,}/i,gr=String.raw`(?:[\p{L}\p{N}-]+\.)+[\p{L}\p{N}-]{2,}(?::\d+)?`,wc=new RegExp(`^${gr}(?:[/?#]\\S*)?$`,"u"),xc=new RegExp(`^([\\w.+-]+)@(${gr})$`,"u");function br(t){let e=t.trim();if(/(?:nsec|ncryptsec)1/i.test(e))return"secret";let n=/^https?:/i.test(e)?e:wc.test(e)?`https://${e}`:void 0;if(n){let r=sn(n);if(!r)return"unknown";let s=e.match(yc)?.[0],a=s&&sn(s);if(a)return{...a,other:r};let c=new URL(n),l=c.pathname==="/"&&!c.search?sn(`wss://${c.host}`):void 0;return{...r,other:l}}let[,i,o]=e.match(xc)??[];return i&&o?{name:i,domain:o}:sn(e)??"unknown"}function sn(t){try{let{type:e}=ce(t);return{id:t.replace(/^nostr:/i,""),type:e}}catch{return}}async function yr(t,e,n){let i=new URL(`https://${e}/.well-known/nostr.json`);i.searchParams.set("name",t.toLowerCase());try{let o=await fetch(i,{signal:n,credentials:"omit"}),{names:r}=await o.json(),s=r?.[t.toLowerCase()]??r?.[t];return typeof s=="string"&&/^[0-9a-f]{64}$/i.test(s)?s.toLowerCase():void 0}catch{return}}var vc=300,Ec=[0,300,1e3,3e3],pt=class{#e;#i;#t;#n=d("span",{class:"need",hidden:!0});#o=d("span");#r=d("button",{type:"button",class:"link-button",hidden:!0});element;#c;#s;constructor(e){this.#e=e;let{text:n,label:i,placeholder:o}=e;this.#i=d("input",{type:"text",placeholder:o,autocomplete:"off",autocapitalize:"off",spellcheck:!1}),this.#t=d("button",{type:"button",hidden:!0,onclick:()=>this.#a()},n.mine),this.element=d("div",{class:"field"},d("label",{},d("span",{class:"field-label"},i,this.#n),this.#i),this.#t,d("p",{class:"status",role:"status"},this.#o," ",this.#r)),this.#i.addEventListener("input",()=>{clearTimeout(this.#c),this.#c=setTimeout(()=>this.#l(),vc)});for(let r of Ec)setTimeout(()=>this.#t.hidden=!window.nostr?.getPublicKey,r)}setNeed(e){let{needed:n,optional:i}=this.#e.text;this.#n.hidden=e===void 0,this.#n.textContent=e?n:i,this.#n.classList.toggle("is-needed",e===!0),this.#i.setAttribute("aria-required",String(e===!0))}get value(){return this.#i.value}set(e){this.#i.value=e,this.#l()}async#a(){try{this.set($(await window.nostr.getPublicKey()))}catch{this.#d(this.#e.text.noKey,"bad")}}#d(e,n=""){this.#o.textContent=e,this.#o.className=n,this.#r.hidden=!0}#l(){clearTimeout(this.#c),this.#s?.abort();let{text:e,accountsOnly:n,onRead:i}=this.#e;if(!this.#i.value.trim()){this.#d(""),i(void 0);return}let o=br(this.#i.value);o==="secret"?(this.#i.value="",this.#d(e.secret,"bad"),i(void 0)):o==="unknown"?(this.#d(n?e.notAccount:e.unknown,"bad"),i(void 0)):"name"in o?this.#p(o.name,o.domain):this.#f(o,o.other)}async#p(e,n){let{text:i,onRead:o}=this.#e,{signal:r}=this.#s=new AbortController;this.#d(i.looking),o(void 0);let s=await yr(e,n,r);r.aborted||(s?this.#f({id:$(s),type:"profile"}):this.#d(i.nameNotFound,"bad"))}#f(e,n){let{text:i,accountsOnly:o,onRead:r}=this.#e;if(o){if(e.type!=="profile"){this.#d(i.notAccount,"bad"),r(void 0);return}this.#d(""),r({...e,id:$(J(e.id))});return}this.#d(i.recognized[e.type],"good"),n&&(this.#r.textContent=i.readAs[n.type],this.#r.onclick=()=>this.#f(n,e),this.#r.hidden=!1),r(e)}};var Je=class{#e;#i;#t=le(44);#n=d("a",{class:"person-name",target:"_blank",rel:"noopener noreferrer"});#o=d("div",{class:"person-id"});#r=d("div",{class:"person-id"});#c=d("div",{class:"person",hidden:!0},this.#t,d("div",{},this.#n,this.#r,this.#o));#s=d("p",{class:"status",role:"status"});element=d("div",{},this.#c,this.#s);#a;constructor(e,n){this.#e=e,this.#i=n}say(e){this.#a?.abort(),this.#c.hidden=!0,this.#d("",e)}check(e,n,i,o={}){this.#a?.abort();let r=this.#a=new AbortController,{signal:s}=r,{client:a,profiles:c}=ie(),l=n?J(n):void 0,h,u=(f,m)=>{let b=$(f);this.#n.textContent=m?.name??this.#i.nameless,this.#n.title=m?.name??"",this.#n.href=`https://njump.me/${b}`,this.#o.textContent=me(b),de(this.#t,m?.picture),this.#c.hidden=!1},p;this.#c.hidden=!0,this.#r.textContent="",this.#d("",this.#e.checking),new xe({client:a,profiles:c,target:Ve(e,l),pubkey:l,relays:i.length>0?i:G,force:!0,signal:s,listener:{onPubkey:f=>p=f,onProfile:(f,m)=>{u(m,f),h!==m&&(h=m,o.onFound?.(m))},onProvider:f=>{this.#r.textContent=f?.label??"",f?this.#d("good",this.#e.ready):this.#d("",this.#e.checking)},onDoubt:f=>o.onDoubt?.(f),onError:f=>{p&&!h&&u(p);let{notReady:m,fixAddress:b}=this.#e,y=f instanceof N&&["noAddress","zapsUnsupported"].includes(f.code);this.#d("bad",[m,fe(f,this.#i),y?b:""].join(" ")),f instanceof N&&["noRelayContact","relayUnreachable"].includes(f.code)&&o.onNobody?.()}}})}#d(e,n){this.#s.className=`status ${e}`,this.#s.textContent=n}};var wr="http://www.w3.org/2000/svg",Sc={ja:[[1e4,"\u3081\u3061\u3083\u304F\u3061\u3083\u52A9\u304B\u308A\u307E\u3057\u305F\uFF01"],[1e3,"\u3044\u3064\u3082\u898B\u3066\u307E\u3059\u3001\u5FDC\u63F4\u3057\u3066\u307E\u3059\uFF01"],[21,"\u30CA\u30A4\u30B9\u26A1"]],en:[[1e4,"This helped so much!"],[1e3,"Love your work, keep it up!"],[21,"Nice \u26A1"]]};function xr(t,e,n,i){let o=X(e),r={profiles:ie().profiles,relays:[],checkNames:!1,amountColors:!0,text:o,language:e,signal:new AbortController().signal},s=Sc[e].map(([p,f],m)=>({id:String(m),createdAt:Math.floor(Date.now()/1e3)-60*(3+m*50),signer:"",comment:f,msats:p*1e3,invoice:"",recipient:""})),a=t==="row"?o.zapShort:o.zap,c=d("span",{class:"zap-button"},Ee(),n||a),l=d("div",{});if(t==="button")l.append(c);else{let p=t==="row"?new Xe(r,()=>{}):new Ye({card:r,onMore(){},onOpen(){}});p.update({verified:s,hasUnverified:!1,state:"end",failure:""});let f=t==="list"?d("div",{class:"list-head"},d("strong",{},o.received),c):void 0;l.append(...f?[f,p.element]:[d("div",{class:"row"},p.element,c)])}let h=d("div",{class:"sample"});h.inert=!0;let u=()=>l.className=`look ${h.isConnected?je(h):"dark"}`;return u(),requestAnimationFrame(u),l.append(jt(u)),Ne(l,i),h.attachShadow({mode:"open"}).append(d("style",{},We+rn),l),h}function vr(t){let e=document.createElementNS(wr,"svg");e.setAttribute("viewBox","0 0 72 48"),e.setAttribute("aria-hidden","true");let n={list:[[8,6,56,10,"#d00000"],[8,19,56,10,"#ffb300"],[8,32,56,10,"#1565c0"]],row:[[3,18,16,12,"#d00000"],[22,18,16,12,"#ffb300"],[43,18,26,12,"#0f0f0f"]],button:[[20,17,32,14,"#0f0f0f"]]};for(let[i,o,r,s,a]of n[t]){let c=document.createElementNS(wr,"rect");for(let[l,h]of Object.entries({x:i,y:o,width:r,height:s,fill:a,rx:2}))c.setAttribute(l,String(h));e.append(c)}return e}var kc=8,an=30,Tc="https://cdn.jsdelivr.net/npm/anyzap@1";function mt(t){let{id:e,npub:n,relays:i,color:o,perPage:r,show:s}=t;return{target:r?"page":e,...n&&{to:n},...i.length>0&&{relays:i.join(",")},...s!=="list"&&{show:s},...o&&{color:o}}}function Sr(t){return[`<any-zap
${Object.entries(mt(t)).map(([n,i])=>`  ${n}="${Er(i)}"`).join(`
`)}>${Er(t.label??"")}</any-zap>`,`<script src="${Tc}" async><\/script>`].join(`
`)}var Er=t=>t.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function cn(t){let e=t.replace(/(?![\u200c\u200d\ufe0e\ufe0f])[\p{DI}\p{Cs}]/gu,"").replace(/[\s\p{Cc}]+/gu," ").replace(new RegExp("(\\p{M}{3})\\p{M}+","gu"),"$1").trim().slice(0,an).replace(new RegExp("\\p{Cs}$","u"),"").trim();return/[\p{L}\p{N}\p{P}\p{S}]/u.test(e)?e:void 0}function kr(t,{id:e,npub:n,relays:i,color:o,label:r}){let s=new URLSearchParams({target:e});n&&s.set("to",n),i.length>0&&s.set("relays",i.join(",")),o&&s.set("color",o.slice(1)),r&&s.set("label",r);let a=new URL(t);return a.hash=s.toString().replaceAll("%3A",":").replaceAll("%2F","/").replaceAll("%2C",","),a.href}function Tr(t){let e=new URLSearchParams(t.replace(/^#/,"")),n=e.get("target")??"",i=e.get("to")??void 0;try{let{type:r}=ce(n);if(i===void 0&&r==="page")return;i!==void 0&&J(i)}catch{return}let o=e.get("color")??"";return{id:n,npub:i,relays:z((e.get("relays")??"").split(","),{publicOnly:!0}).slice(0,kc),color:/^[0-9a-f]{6}$/i.test(o)?`#${o}`:void 0,label:cn(e.get("label")??"")}}var Ac={otherLanguage:"English",headline:[["\u4F55\u306B\u3067\u3082"],["Zap\u3067\u304D\u308B","\u30DC\u30BF\u30F3\u3092\u4F5C\u308B\u3002"]],tagline:"ID\u304BURL\u3092\u5165\u308C\u308B\u3068\u3001\u57CB\u3081\u8FBC\u307F\u30B3\u30FC\u30C9\u3068\u30EA\u30F3\u30AF\u304C\u3067\u304D\u307E\u3059\u3002\u30ED\u30B0\u30A4\u30F3\u4E0D\u8981\u3002",source:"GitHub\u3067\u898B\u308B",readme:"\u8A73\u3057\u3044\u4F7F\u3044\u65B9",what:"\u4F55\u306BZap\u3067\u304D\u308B\u3088\u3046\u306B\u3057\u307E\u3059\u304B\uFF1F",whatHint:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3001\u6295\u7A3F\u3001\u8A18\u4E8B\u3001Web\u30DA\u30FC\u30B8\u3001\u30EA\u30EC\u30FC\u306E\u3069\u308C\u3067\u3082\u3001ID\u304BURL\u3092\u305D\u306E\u307E\u307E\u8CBC\u3063\u3066\u304F\u3060\u3055\u3044\u3002",whatLabel:"\u5BFE\u8C61\u306EID\u304BURL",mine:"\u62E1\u5F35\u6A5F\u80FD\u304B\u3089\u81EA\u5206\u306E\u516C\u958B\u9375\u3092\u5165\u308C\u308B",noKey:"\u62E1\u5F35\u6A5F\u80FD\u304B\u3089\u516C\u958B\u9375\u3092\u8AAD\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002",recognized:{profile:"Nostr\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002",event:"Nostr\u306E\u6295\u7A3F\u3067\u3059\u3002",address:"Nostr\u306E\u8A18\u4E8B\u306A\u3069\u3067\u3059\u3002",page:"Web\u30DA\u30FC\u30B8\u3067\u3059\u3002",relay:"Nostr\u306E\u30EA\u30EC\u30FC\u3067\u3059\u3002"},readAs:{profile:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3068\u3057\u3066\u6271\u3046",event:"\u6295\u7A3F\u3068\u3057\u3066\u6271\u3046",address:"\u8A18\u4E8B\u3068\u3057\u3066\u6271\u3046",page:"Web\u30DA\u30FC\u30B8\u3068\u3057\u3066\u6271\u3046",relay:"\u30EA\u30EC\u30FC\u3068\u3057\u3066\u6271\u3046"},looking:"\u540D\u524D\u3092\u8ABF\u3079\u3066\u3044\u307E\u3059...",nameNotFound:"\u3053\u306E\u540D\u524D\u306ENostr\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002npub\u3092\u8CBC\u3063\u3066\u307F\u3066\u304F\u3060\u3055\u3044\u3002",unknown:"\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002npub\u3001note\u3001nevent\u3001naddr\u3001Web\u30DA\u30FC\u30B8\u3084\u30EA\u30EC\u30FC\u306E\u30A2\u30C9\u30EC\u30B9\u3092\u8CBC\u308C\u307E\u3059\u3002",secret:"\u305D\u308C\u306F\u79D8\u5BC6\u9375\u3067\u3059\u3002\u5165\u529B\u6B04\u304B\u3089\u6D88\u3057\u307E\u3057\u305F\u3002\u3069\u3053\u306B\u3082\u9001\u3063\u3066\u3044\u307E\u305B\u3093\u304C\u3001\u79D8\u5BC6\u9375\u306F\u3069\u306E\u30B5\u30A4\u30C8\u306B\u3082\u8CBC\u3089\u306A\u3044\u3067\u304F\u3060\u3055\u3044\u3002\u4F7F\u3046\u306E\u306Fnpub\u3067\u59CB\u307E\u308B\u516C\u958B\u9375\u3067\u3059\u3002",pageScope:"\u3069\u306E\u30DA\u30FC\u30B8\u3078\u306EZap\u306B\u3057\u307E\u3059\u304B\uFF1F",accountScope:"\u4F55\u3078\u306EZap\u306B\u3057\u307E\u3059\u304B\uFF1F",thisPage:"\u4E0A\u306B\u5165\u308C\u305FURL",thisAccount:"\u4E0A\u306B\u5165\u308C\u305F\u30A2\u30AB\u30A6\u30F3\u30C8",eachPage:"\u30B3\u30FC\u30C9\u3092\u8CBC\u3063\u305F\u305D\u308C\u305E\u308C\u306E\u30DA\u30FC\u30B8\uFF08\u30D6\u30ED\u30B0\u5411\u3051\uFF09",eachPageHint:"\u30D6\u30ED\u30B0\u306E\u30C6\u30F3\u30D7\u30EC\u30FC\u30C8\u306B1\u56DE\u8CBC\u308C\u3070\u3001\u8A18\u4E8B\u3054\u3068\u306B\u96C6\u307E\u308A\u307E\u3059\u3002",who:"\u3060\u308C\u304C\u53D7\u3051\u53D6\u308A\u307E\u3059\u304B\uFF1F",whoStart:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3084\u6295\u7A3F\u3078\u306EZap\u306A\u3089\u3001\u7A7A\u306E\u307E\u307E\u3067\u6301\u3061\u4E3B\u306B\u5C4A\u304D\u307E\u3059\u3002Web\u30DA\u30FC\u30B8\u306E\u5834\u5408\u306F\u5FC5\u305A\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoOwner:"\u7A7A\u306E\u307E\u307E\u306A\u3089\u3001\u5BFE\u8C61\u306E\u6301\u3061\u4E3B\u306B\u5C4A\u304D\u307E\u3059\u3002\u5225\u306E\u4EBA\u304C\u53D7\u3051\u53D6\u308B\u3068\u304D\u3060\u3051\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoNeeded:"\u3053\u306E\u30DA\u30FC\u30B8\u3078\u306EZap\u3092\u53D7\u3051\u53D6\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoRelay:"\u7A7A\u306E\u307E\u307E\u306A\u3089\u3001\u30EA\u30EC\u30FC\u304C\u516C\u958B\u3057\u3066\u3044\u308B\u9023\u7D61\u5148\u304C\u5019\u88DC\u306B\u306A\u308A\u307E\u3059\u3002",relayNobody:"\u30EA\u30EC\u30FC\u304B\u3089\u306F\u7BA1\u7406\u8005\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u5206\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002Zap\u3092\u53D7\u3051\u53D6\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoLabel:"\u53D7\u3051\u53D6\u308B\u4EBA\u306E\u516C\u958B\u9375\uFF08npub\uFF09",needed:"\u5FC5\u9808",optional:"\u4EFB\u610F",notAccount:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002npub\u304B\u3001\u540D\u524D@\u30C9\u30E1\u30A4\u30F3\u306E\u5F62\u3067\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",checking:"Zap\u3092\u53D7\u3051\u53D6\u308C\u308B\u304B\u78BA\u8A8D\u3057\u3066\u3044\u307E\u3059...",ready:"Zap\u3092\u53D7\u3051\u53D6\u308C\u307E\u3059\u3002",notReady:"\u3053\u306E\u307E\u307E\u3067\u306FZap\u3092\u53D7\u3051\u53D6\u308C\u307E\u305B\u3093\u3002",fixAddress:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u306E\u6301\u3061\u4E3B\u304C\u3001\u81EA\u5206\u306ENostr\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u306BZap\u5BFE\u5FDC\u306ELightning\u30A2\u30C9\u30EC\u30B9\u3092\u8A2D\u5B9A\u3059\u308B\u3068\u3001\u53D7\u3051\u53D6\u308C\u308B\u3088\u3046\u306B\u306A\u308A\u307E\u3059\u3002",contact:"\u30EA\u30EC\u30FC\u304C\u9023\u7D61\u5148\u3068\u3057\u3066\u516C\u958B\u3057\u3066\u3044\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002\u53D7\u53D6\u4EBA\u306B\u3057\u306A\u3044\u5834\u5408\u3001\u9001\u308B\u4EBA\u306B\u6BCE\u56DE\u78BA\u8A8D\u3057\u3066\u3082\u3089\u3044\u307E\u3059\u3002",adopt:"\u3053\u306E\u4EBA\u3092\u53D7\u53D6\u4EBA\u306B\u3059\u308B",otherAdmin:"\u30EA\u30EC\u30FC\u304C\u516C\u958B\u3057\u3066\u3044\u308B\u7BA1\u7406\u8005\u3068\u306F\u5225\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002\u9001\u308B\u4EBA\u306B\u306F\u305D\u306E\u3053\u3068\u3092\u4F1D\u3048\u3001\u78BA\u8A8D\u3057\u3066\u3082\u3089\u3044\u307E\u3059\u3002",unknownAdmin:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u30EA\u30EC\u30FC\u306E\u7BA1\u7406\u8005\u304B\u3069\u3046\u304B\u3092\u78BA\u304B\u3081\u3089\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u9001\u308B\u4EBA\u306B\u306F\u305D\u306E\u3053\u3068\u3092\u4F1D\u3048\u3001\u78BA\u8A8D\u3057\u3066\u3082\u3089\u3044\u307E\u3059\u3002",look:"\u3069\u3046\u898B\u305B\u307E\u3059\u304B\uFF1F",shows:{list:"\u7E26\u306E\u4E00\u89A7",row:"1\u884C\u306B\u4E26\u3079\u308B",button:"\u30DC\u30BF\u30F3\u3060\u3051"},showHints:{list:"\u5C4A\u3044\u305FZap\u304C\u3001\u30DA\u30FC\u30B8\u306E\u4E2D\u306B\u7E26\u306B\u4E26\u3073\u307E\u3059\u3002",row:"\u4E26\u3093\u3060Zap\u3092\u62BC\u3059\u3068\u3001\u4E00\u89A7\u304C\u30C0\u30A4\u30A2\u30ED\u30B0\u3067\u958B\u304D\u307E\u3059\u3002",button:"\u62BC\u3059\u3068\u3001\u5C4A\u3044\u305FZap\u306E\u4E00\u89A7\u3068\u9001\u308B\u753B\u9762\u304C\u30C0\u30A4\u30A2\u30ED\u30B0\u3067\u958B\u304D\u307E\u3059\u3002"},label:"\u30DC\u30BF\u30F3\u306E\u6587\u5B57",labelHint:(t,e)=>`${e}\u6587\u5B57\u307E\u3067\u3002\u7A7A\u306E\u307E\u307E\u306A\u3089\u300C${t}\u300D\u306B\u306A\u308A\u307E\u3059\u3002`,color:"\u30DC\u30BF\u30F3\u306E\u8272",colorHint:"\u9078\u3070\u306A\u3051\u308C\u3070\u3001\u8CBC\u3063\u305F\u30DA\u30FC\u30B8\u306B\u5408\u308F\u305B\u3066\u9ED2\u304B\u767D\u306B\u306A\u308A\u307E\u3059\u3002",standard:"\u6A19\u6E96\u306B\u623B\u3059",preview:"\u30D7\u30EC\u30D3\u30E5\u30FC",lightPage:"\u660E\u308B\u3044\u30DA\u30FC\u30B8",darkPage:"\u6697\u3044\u30DA\u30FC\u30B8",sample:"\u898B\u672C\u3067\u3059\u30021\u30682\u304C\u6C7A\u307E\u308B\u3068\u3001\u3053\u3053\u306B\u672C\u7269\u304C\u51FA\u307E\u3059\u3002",resultWaiting:"1\u30682\u304C\u6C7A\u307E\u308B\u3068\u3001\u3053\u3053\u306B\u30B3\u30FC\u30C9\u3068\u30EA\u30F3\u30AF\u304C\u51FA\u307E\u3059\u3002",previewHint:"\u672C\u7269\u306E\u30A6\u30A3\u30B8\u30A7\u30C3\u30C8\u3067\u3059\u3002\u652F\u6255\u3046\u3068\u5B9F\u969B\u306B\u5C4A\u304D\u307E\u3059\u3002",previewScope:"\u30D7\u30EC\u30D3\u30E5\u30FC\u3068\u30EA\u30F3\u30AF\u306F\u30011\u3067\u5165\u308C\u305F\u3082\u306E\u5B9B\u3066\u306EZap\u3092\u8868\u793A\u3057\u307E\u3059\u3002",use:"\u4F7F\u3046",code:"\u30B5\u30A4\u30C8\u306B\u8CBC\u308B",codeHint:"HTML\u3092\u8CBC\u308C\u308B\u5834\u6240\u306B\u3001\u3053\u306E\u307E\u307E1\u56DE\u8CBC\u3063\u3066\u304F\u3060\u3055\u3044\u3002",copy:"\u30B3\u30D4\u30FC",copied:"\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F",copyFailed:"\u30B3\u30D4\u30FC\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F",link:"\u30EA\u30F3\u30AF\u304BQR\u3067\u914D\u308B",linkHint:"\u30B5\u30A4\u30C8\u304C\u306A\u304F\u3066\u3082\u4F7F\u3048\u307E\u3059\u3002\u958B\u3044\u305F\u30DA\u30FC\u30B8\u306E\u30DC\u30BF\u30F3\u304B\u3089\u9001\u308C\u307E\u3059\u3002\u30DC\u30BF\u30F3\u306E\u6587\u5B57\u3068\u8272\u3082\u3001\u3053\u3053\u3067\u9078\u3093\u3060\u3082\u306E\u306B\u306A\u308A\u307E\u3059\u3002",openLink:"\u958B\u304F",saveQr:"QR\u3092\u753B\u50CF\u3067\u4FDD\u5B58",linkLabel:"\u30EA\u30F3\u30AF",by:"\u4F5C\u3063\u305F\u4EBA:",ownZaps:"anyzap\u306B\u5C4A\u3044\u305FZap",ownZapsHint:"\u3053\u306E\u30A6\u30A3\u30B8\u30A7\u30C3\u30C8\u305D\u306E\u3082\u306E\u3078\u306E\u5FDC\u63F4\u3067\u3059\u3002",zapUs:"anyzap\u306BZap\u3092\u9001\u308B",zapFor:"Zap\u306E\u5B9B\u5148",recipient:"\u53D7\u3051\u53D6\u308B\u4EBA",badLink:"\u3053\u306E\u30EA\u30F3\u30AF\u306F\u6B63\u3057\u304F\u306A\u3044\u304B\u3001\u9014\u4E2D\u3067\u5207\u308C\u3066\u3044\u307E\u3059\u3002\u9001\u3063\u3066\u304F\u308C\u305F\u4EBA\u306B\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",makeYours:"\u81EA\u5206\u306E\u30EA\u30F3\u30AF\u3092\u4F5C\u308B"},Rc={otherLanguage:"\u65E5\u672C\u8A9E",headline:[["Make anything"],["zappable."]],tagline:"Enter an ID or URL to get embed code and a link. No login.",source:"View on GitHub",readme:"Documentation",what:"What should people zap?",whatHint:"An account, a post, an article, a web page or a relay. Paste its ID or address as it is.",whatLabel:"ID or address of the target",mine:"Fill in my npub from the extension",noKey:"Couldn't read your public key from the extension.",recognized:{profile:"This is a Nostr account.",event:"This is a Nostr post.",address:"This is an article or the like on Nostr.",page:"This is a web page.",relay:"This is a Nostr relay."},readAs:{profile:"Use the account instead",event:"Use the post instead",address:"Use the article instead",page:"Use the web page instead",relay:"Use it as a relay instead"},looking:"Looking up the name...",nameNotFound:"Couldn't find a Nostr account with this name. Try pasting the npub.",unknown:"Couldn't read this. You can paste an npub, note, nevent or naddr, or the address of a web page or relay.",secret:"That is a secret key. It was removed from the field and sent nowhere, but never paste it into any site. What you need is the public key, which starts with npub.",pageScope:"Which page are the Zaps for?",accountScope:"What are the Zaps for?",thisPage:"The address entered above",thisAccount:"The account entered above",eachPage:"Each page that has the code (for blogs)",eachPageHint:"Paste it once into a blog's template, and every article collects its own Zaps.",who:"Who receives the Zaps?",whoStart:"Leave this empty for an account or a post, and its owner receives the Zaps. A web page always needs it.",whoOwner:"Leave this empty, and the owner receives the Zaps. Fill it in only if somebody else should.",whoNeeded:"Enter the account that receives the Zaps for this page.",whoRelay:"If this stays empty, the contact that the relay names is suggested.",relayNobody:"The relay doesn't say who runs it. Enter the account that receives the Zaps.",whoLabel:"Public key of the recipient (npub)",needed:"Required",optional:"Optional",notAccount:"This isn't an account. Enter an npub, or a name like name@domain.",checking:"Checking whether Zaps can be received...",ready:"Ready to receive Zaps.",notReady:"Zaps can't be received yet.",fixAddress:"The owner of this account can change that by adding a Lightning address that supports Zaps to their Nostr profile.",contact:"The relay names this account as its contact. Unless you make it the recipient, everyone who sends a Zap has to confirm it.",adopt:"Make this the recipient",otherAdmin:"This isn't the administrator that the relay names. Everyone who sends a Zap is told so, and has to confirm it.",unknownAdmin:"It couldn't be checked whether this account runs the relay. Everyone who sends a Zap is told so, and has to confirm it.",look:"How should it look?",shows:{list:"A list",row:"One row",button:"Button only"},showHints:{list:"Received Zaps are listed in the page itself.",row:"Pressing the Zaps opens the whole list in a dialog.",button:"Pressing it opens a dialog with the received Zaps and the form to send one."},label:"Text of the button",labelHint:(t,e)=>`Up to ${e} characters. If this stays empty, it says \u201C${t}\u201D.`,color:"Color of the button",colorHint:"Unless you choose one, it is black or white, whichever fits the page.",standard:"Reset",preview:"Preview",lightPage:"Light page",darkPage:"Dark page",sample:"This is an example. The real one appears here after steps 1 and 2.",resultWaiting:"The code and the link appear here after steps 1 and 2.",previewHint:"This is the real widget. A payment really arrives.",previewScope:"The preview and the link show Zaps for what you entered in step 1.",use:"Use it",code:"Put it on a site",codeHint:"Paste this once, anywhere that takes HTML.",copy:"Copy",copied:"Copied!",copyFailed:"Couldn't copy",link:"Share a link or QR code",linkHint:"Works without a site. It opens a page with a button to send a Zap, in the text and color that you chose.",openLink:"Open",saveQr:"Save the QR code",linkLabel:"Link",by:"Created by",ownZaps:"Zaps for anyzap",ownZapsHint:"They support the widget itself.",zapUs:"Zap anyzap",zapFor:"Zap for",recipient:"Who receives it",badLink:"This link isn't valid, or a part of it is missing. Ask whoever sent it to you.",makeYours:"Make your own link"},Qe=t=>({en:Rc,ja:Ac})[t];var Ar="#0f0f0f",Rr=["list","row","button"],Lc=300,Cc=2e3,Se=1024,ln=class{#e;#i;#t;#n;#o;#r=d("fieldset",{hidden:!0});#c=d("div",{class:"note",hidden:!0});#s=d("p",{class:"hint"});#a=d("input",{type:"color",value:Ar});#d=d("button",{type:"button",class:"link-button",hidden:!0});#l=d("span",{class:"hint"});#p=d("input",{type:"text",maxLength:an});#f;#m;#u;#h=d("div",{class:"stage-page"});#b;#w;#E=d("code");#v;#R=d("a",{class:"button",target:"_blank",rel:"noopener"});#L=d("p",{class:"hint",role:"status"});#T=d("div",{class:"qr"});element;#y;#g;#S=!1;#k=!1;#C=!1;#x="list";#A;#B="";#P;constructor(e,n){let i=this.#e=Qe(e);this.#i=n,this.#u=e,this.#t=new Je(i,X(e)),this.#v=d("input",{type:"text",readOnly:!0,label:i.linkLabel}),this.#n=new pt({text:i,label:i.whatLabel,placeholder:"npub1... / https://... / wss://...",onRead:o=>{this.#y=o,this.#C=!1,this.#k=!1,this.#Z(),this.#N()}}),this.#o=new pt({text:i,label:i.whoLabel,placeholder:"npub1... / name@domain",accountsOnly:!0,onRead:o=>{this.#g=o?.id,this.#S=!o&&this.#o.value.trim()!=="",this.#N()}}),this.#w=d("p",{class:"hint",hidden:!0},i.previewScope),this.#b=d("p",{class:"hint"}),this.#f=d("p",{class:"hint waiting"},i.resultWaiting),this.#m=this.#U(),this.element=d("div",{class:"setup"},d("div",{class:"steps"},pi("1",i.what,d("p",{class:"hint"},i.whatHint),this.#n.element,this.#r),pi("2",i.who,this.#s,this.#o.element,this.#t.element,this.#c),this.#H()),this.#z(),d("div",{class:"results"},d("h2",{class:"said"},i.use),this.#f,this.#m)),this.#N()}restore(e){this.#p.value=e.#p.value,this.#a.value=e.#a.value,this.#A=e.#A,this.#n.set(e.#n.value),this.#o.set(e.#o.value);for(let n of["kind","scope","page"]){let i=r=>[...r.element.querySelectorAll(`input[name="${n}"]`)],o=i(this)[i(e).findIndex(({checked:r})=>r)];o&&(o.checked=!0,o.dispatchEvent(new Event("change")))}e.#t.say("")}#H(){let{look:e,shows:n,label:i,color:o,colorHint:r,standard:s}=this.#e,a=mi("kind",Rr.map(l=>[n[l],l]),"list",l=>{this.#x=l,this.#N()});a.forEach((l,h)=>l.append(vr(Rr[h]))),this.#p.addEventListener("input",()=>this.#N()),this.#a.addEventListener("input",()=>{this.#A=this.#a.value,this.#N()});let c=()=>{this.#a.value=Ar,this.#A=void 0,this.#N()};return this.#d.textContent=s,this.#d.addEventListener("click",()=>{this.#a.focus(),c()}),pi("3",e,d("fieldset",{class:"kinds"},d("legend",{class:"said"},e),...a),this.#L,d("label",{class:"field"},d("span",{class:"field-label"},i),this.#p,this.#l),d("div",{class:"field"},d("label",{},d("span",{class:"field-label"},o),this.#a),this.#d,d("p",{class:"hint"},r)))}#z(){let{preview:e,lightPage:n,darkPage:i}=this.#e,o=mi("page",[[n,!1],[i,!0]],!0,r=>{this.#h.classList.toggle("is-light",!r)});return d("div",{class:"stage"},d("div",{class:"stage-inside"},d("div",{class:"stage-head"},d("h2",{},e),d("fieldset",{class:"pages"},d("legend",{class:"said"},e),...o)),this.#h,this.#b,this.#w))}#U(){let e=this.#e;return this.#v.addEventListener("focus",()=>this.#v.select()),this.#R.textContent=e.openLink,d("div",{hidden:!0},d("section",{},d("h3",{},e.code),d("p",{class:"hint"},e.codeHint),d("pre",{tabIndex:0},this.#E),this.#M("main-button",()=>this.#E.textContent??"")),d("section",{},d("h3",{},e.link),d("p",{class:"hint"},e.linkHint),d("div",{class:"field-row"},this.#v,this.#R),this.#M("main-button",()=>this.#v.value),this.#T,d("button",{type:"button",onclick:()=>this.#j()},e.saveQr)))}#M(e,n){let{copy:i,copied:o,copyFailed:r}=this.#e,s=d("button",{type:"button",class:e},i);return s.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(n()),s.textContent=o}catch{s.textContent=r}setTimeout(()=>s.textContent=i,Cc)}),s}#Z(){let{pageScope:e,accountScope:n,thisPage:i,thisAccount:o,eachPage:r,eachPageHint:s}=this.#e,a=this.#y?.type;if(this.#r.hidden=a!=="profile"&&a!=="page",this.#r.hidden)return;let c=a==="page",l=[[c?i:o,!1],[r,!0]];this.#r.replaceChildren(d("legend",{},c?e:n),...mi("scope",l,this.#C,h=>{this.#C=h,this.#N()}),d("p",{class:"hint"},s))}get#_(){return!this.#S&&(this.#g!==void 0||!this.#I)}get#I(){return this.#k||this.#y?.type==="page"}get#$(){let e=this.#y;if(!e||!this.#_)return;let n=this.#C&&e.type==="profile"?$(J(e.id)):void 0;return{id:e.id,npub:this.#g??n,relays:[],color:this.#A,perPage:this.#C,show:this.#x,label:cn(this.#p.value)}}#N(){this.#o.setNeed(this.#y&&this.#I),this.#s.textContent=this.#D(),this.#V();let{zap:e,zapShort:n}=X(this.#u);this.#L.textContent=this.#e.showHints[this.#x],this.#l.textContent=this.#e.labelHint(this.#x==="row"?n:e,an),this.#d.hidden=this.#A===void 0;let i=this.#$;if(this.#f.hidden=i!==void 0,this.#m.hidden=i===void 0,clearTimeout(this.#P),this.#b.textContent=i?this.#e.previewHint:this.#e.sample,!i){this.#w.hidden=!0,this.#h.replaceChildren(xr(this.#x,this.#u,cn(this.#p.value),this.#A));return}this.#w.hidden=!i.perPage,this.#E.textContent=Sr(i);let o=kr(this.#i,this.#O(i));o!==this.#v.value&&(this.#v.value=o,this.#R.href=o,this.#T.replaceChildren(Gt(o))),this.#P=setTimeout(()=>this.#q(i),Lc)}#D(){let{whoStart:e,whoNeeded:n,whoRelay:i,whoOwner:o,relayNobody:r}=this.#e;if(this.#k)return r;switch(this.#y?.type){case void 0:return e;case"page":return n;case"relay":return i;default:return o}}#O(e){return{...e,npub:this.#g}}#q(e){let n=this.#h.querySelector(re)??document.createElement(re),i={...mt({...this.#O(e),perPage:!1}),lang:this.#u};for(let r of n.getAttributeNames())r in i||n.removeAttribute(r);for(let[r,s]of Object.entries(i))n.getAttribute(r)!==s&&n.setAttribute(r,s);let o=e.label??"";n.textContent!==o&&(n.textContent=o),n.isConnected||this.#h.replaceChildren(n)}#V(){let e=this.#y,n=this.#_?e?.id??this.#g:void 0,i=n?`${n} ${this.#g??""}`:"";if(n||this.#t.say(""),i===this.#B||(this.#B=i,this.#c.hidden=!0,!n))return;let o=!1;this.#t.check(n,this.#g,[],{onDoubt:r=>{o=r==="contact";let{otherAdmin:s,unknownAdmin:a}=this.#e,c=r==="otherAdmin"?s:r==="unknownAdmin"?a:void 0;c&&(this.#c.replaceChildren(d("p",{},c)),this.#c.hidden=!1)},onNobody:()=>{this.#k=!0,this.#N()},onFound:r=>{o&&this.#W($(r))}})}#W(e){let{contact:n,adopt:i}=this.#e,o=()=>this.#o.set(e);this.#c.replaceChildren(d("p",{},n),d("button",{type:"button",onclick:o},i)),this.#c.hidden=!1}#j(){let e=this.#T.querySelector("svg");if(!e)return;let n=new Image;n.onload=()=>{let o=d("canvas",{width:Se,height:Se}),r=o.getContext("2d");r.fillStyle="#fff",r.fillRect(0,0,Se,Se),r.imageSmoothingEnabled=!1,r.drawImage(n,0,0,Se,Se),d("a",{href:o.toDataURL("image/png"),download:"zap-qr.png"}).click()};let i=e.cloneNode(!0);i.setAttribute("width",String(Se)),i.setAttribute("height",String(Se)),n.src=`data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(i))}`}};function pi(t,e,...n){return d("section",{},d("h2",{},d("span",{class:"number"},t),e),...n)}function mi(t,e,n,i){return e.map(([o,r])=>{let s=d("input",{type:"radio",name:t,checked:r===n});return s.addEventListener("change",()=>i(r)),d("label",{class:"choice"},s,d("span",{},o))})}function Lr(t,e,n){let i=Qe(t),o=Tr(e),r=d("p",{class:"make-yours"},d("a",{href:n.href},i.makeYours));if(!o)return{element:d("section",{class:"share"},d("p",{role:"alert"},i.badLink),r),close(){}};let{id:s,npub:a,relays:c}=o,l=new AbortController,{type:h,label:u,link:p}=ce(s),f=d("a",{class:"share-target",href:p,target:"_blank",rel:"noopener noreferrer"},u);(h==="event"||h==="address")&&Pc(o,f,l.signal);let m=new Je(i,X(t)),b=d("p",{class:"note",hidden:!0});m.check(s,a,c,{onDoubt:R=>{R!=="otherAdmin"&&R!=="unknownAdmin"||(b.textContent=X(t).doubts[R],b.hidden=!1)}});let y=document.createElement(re),_=mt({...o,perPage:!1,show:"list"});for(let[R,q]of Object.entries(_))y.setAttribute(R,q);return y.setAttribute("lang",t),y.textContent=o.label??"",{element:d("section",{class:"share"},d("h2",{},i.zapFor),f,d("h2",{},i.recipient),m.element,b,y,r),close(){l.abort()}}}function Pc({id:t,relays:e},n,i){let{eventId:o,address:r,relayHints:s}=qe(t),a=z(s,{publicOnly:!0}).slice(0,3),c=z([...e.length>0?e:G,...a]);new ve(ie().client,c,i).watch(o??r,h=>n.textContent=h.text)}var gi=document.querySelector("main"),et=gi.dataset.page==="share",dn=new URL(et?"../":"./",document.location.href.replace(/[?#].*/,"")),Cr="https://github.com/Lokuyow/anyzap",hn,un;function Pr(t){let e=Qe(t);document.documentElement.lang=t;let n=t==="ja"?"en":"ja",i={target:"_blank",rel:"noopener"};hn?.close(),hn=void 0;let o;if(et)hn=Lr(t,document.location.hash,dn),o=hn.element;else{let l=un;un=new ln(t,new URL("zap/",dn)),l&&un.restore(l),o=un.element}let r=d("img",{src:new URL("assets/icon.svg",dn).href,alt:"",width:26,height:26}),s=d("nav",{},d(et?"h1":"span",{class:"brand"},d("a",{href:dn.href},r,"anyzap")),d("button",{type:"button",class:"link-button",lang:n,onclick:()=>Pr(n)},e.otherLanguage)),a=et?d("header",{class:"slim"},s):d("header",{},s,d("h1",{},...e.headline.flatMap(Nc)),d("p",{},e.tagline));if(gi.replaceChildren(a,o),et)return;let c=document.createElement("any-zap");for(let[l,h]of Object.entries(Bc))c.setAttribute(l,h);c.setAttribute("lang",t),c.setAttribute("heading",e.ownZaps),c.textContent=e.zapUs,gi.append(d("div",{class:"own-zaps"},d("section",{},d("h2",{},e.ownZaps),d("p",{class:"hint"},e.ownZapsHint),c)),d("footer",{},d("p",{},d("a",{href:Cr,...i},e.source)," \u30FB ",d("a",{href:`${Cr}#readme`,...i},e.readme)),d("p",{},`${e.by} `,d("a",{href:"https://lokuyow.github.io/",...i},"Lokuyow"))))}function Nc(t){return[d("span",{},...t.flatMap((e,n)=>n>0?[d("wbr"),e]:[e]))," "]}var Bc={show:"row",target:"https://lokuyow.github.io/anyzap/",to:"npub1a3pvwe2p3v7mnjz6hle63r628wl9w567aw7u23fzqs062v5vqcqqu3sgh3"},Mc=Ue(void 0);Pr(Mc);et&&window.addEventListener("hashchange",()=>document.location.reload());})();
