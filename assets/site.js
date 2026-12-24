/*! anyzap | MIT License | (c) 2024 Lokuyow | https://github.com/Lokuyow/anyzap
Includes parts of nostr-zap (MIT, (c) 2023 Sam Samskies) and nostr-components (MIT, (c) 2025 saiy2k), and the libraries named in THIRD_PARTY_LICENSES.txt */
"use strict";(()=>{function d(t,e={},...n){let r=document.createElement(t),{class:o,label:i,...s}=e;return o&&(r.className=o),i&&r.setAttribute("aria-label",i),Object.assign(r,s),r.append(...n.filter(a=>a!==void 0)),r}var Wo=new Intl.NumberFormat,fe=t=>Wo.format(t),at=t=>fe(Math.floor(t/1e3)),Vo=[["year",365*24*3600],["month",720*3600],["day",24*3600],["hour",3600],["minute",60]];function Dn(t,e){let n=Math.max(0,Date.now()/1e3-t),[r,o]=Vo.find(([,s])=>n>=s)??["second",1];return new Intl.RelativeTimeFormat(e,{style:"short",numeric:"auto"}).format(r==="second"?0:-Math.floor(n/o),r)}function ct(t){if(t)try{let e=new URL(t);return e.protocol==="https:"||e.protocol==="http:"?e.href:void 0}catch{return}}function lt(t,e){let n=e?.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i)?.[1];if(!n)return;let r=n.length===3?[...n].map(c=>c+c).join(""):n,[o,i,s]=[0,2,4].map(c=>parseInt(r.slice(c,c+2),16)),a=(o*299+i*587+s*114)/1e3<128;t.style.setProperty("--accent",`#${r}`),t.style.setProperty("--on-accent",a?"#fff":"#000")}var ne="any-zap",qn=["target","to","relays","show","view","heading","color","amount-colors","anonymous","lang"];function Wn(t){return t.localName===ne?!1:t.hasAttribute("data-anyzap-target")?!0:t.hasAttribute("data-nzv-id")?!t.hasAttribute("data-zap-view-id"):t.hasAttribute("data-npub")&&!window.nostrZap}function dt(t){let e=t.localName===ne;if(!e&&!t.hasAttribute("data-anyzap-target"))return jo(t);let n=s=>Vn(t,e?s:`data-anyzap-${s}`),r=n("target");if(!r)throw new Error("The element names nothing to zap");let o=n("view"),i=t.getAttribute(e?"anonymous":"data-anyzap-anonymous");return{target:r==="page"?Ko():r,to:n("to"),relays:n("relays")?.split(","),heading:n("heading"),view:Fo(o)?o:"list",amountColors:n("amount-colors")!=="false",anonymous:i!==null&&i!=="false",lang:n("lang"),color:n("color")}}function jo(t){let e=o=>Vn(t,`data-${o}`),n=e("nzv-id"),r=n??e("naddr")??e("note-id")??e("npub");if(!r)throw new Error("The element names nothing to zap");return{target:r,to:e("npub"),relays:(e("relay-urls")??e("relays"))?.split(","),heading:e("title"),view:n?"list":"send",amountColors:e("zap-color-mode")?.toLowerCase()!=="false",anonymous:e("anon")==="true",color:e("button-color")}}var Vn=(t,e)=>t.getAttribute(e)?.trim()||void 0,Fo=t=>t==="list"||t==="send";function Ko(){return[document.querySelector('link[rel="canonical"][href]')?.href,document.querySelector('meta[property="og:url"]')?.content].map(ct).find(e=>e!==void 0)??document.location.href}function Dt(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"}function Ce(t,e=""){if(!Number.isSafeInteger(t)||t<0){let n=e&&`"${e}" `;throw new Error(`${n}expected integer >= 0, got ${t}`)}}function M(t,e,n=""){let r=Dt(t),o=t?.length,i=e!==void 0;if(!r||i&&o!==e){let s=n&&`"${n}" `,a=i?` of length ${e}`:"",c=r?`length=${o}`:`type=${typeof t}`;throw new Error(s+"expected Uint8Array"+a+", got "+c)}return t}function qt(t,e=!0){if(t.destroyed)throw new Error("Hash instance has been destroyed");if(e&&t.finished)throw new Error("Hash#digest() has already been called")}function Fn(t,e){M(t,void 0,"digestInto() output");let n=e.outputLen;if(t.length<n)throw new Error('"digestInto() output" expected to be of length >='+n)}function je(...t){for(let e=0;e<t.length;e++)t[e].fill(0)}function ut(t){return new DataView(t.buffer,t.byteOffset,t.byteLength)}function X(t,e){return t<<32-e|t>>>e}var Kn=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",Yo=Array.from({length:256},(t,e)=>e.toString(16).padStart(2,"0"));function N(t){if(M(t),Kn)return t.toHex();let e="";for(let n=0;n<t.length;n++)e+=Yo[t[n]];return e}var ae={_0:48,_9:57,A:65,F:70,a:97,f:102};function jn(t){if(t>=ae._0&&t<=ae._9)return t-ae._0;if(t>=ae.A&&t<=ae.F)return t-(ae.A-10);if(t>=ae.a&&t<=ae.f)return t-(ae.a-10)}function _(t){if(typeof t!="string")throw new Error("hex string expected, got "+typeof t);if(Kn)return Uint8Array.fromHex(t);let e=t.length,n=e/2;if(e%2)throw new Error("hex string expected, got unpadded hex of length "+e);let r=new Uint8Array(n);for(let o=0,i=0;o<n;o++,i+=2){let s=jn(t.charCodeAt(i)),a=jn(t.charCodeAt(i+1));if(s===void 0||a===void 0){let c=t[i]+t[i+1];throw new Error('hex string expected, got non-hex character "'+c+'" at index '+i)}r[o]=s*16+a}return r}function re(...t){let e=0;for(let r=0;r<t.length;r++){let o=t[r];M(o),e+=o.length}let n=new Uint8Array(e);for(let r=0,o=0;r<t.length;r++){let i=t[r];n.set(i,o),o+=i.length}return n}function Yn(t,e={}){let n=(o,i)=>t(i).update(o).digest(),r=t(void 0);return n.outputLen=r.outputLen,n.blockLen=r.blockLen,n.create=o=>t(o),Object.assign(n,e),Object.freeze(n)}function Fe(t=32){let e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");return e.getRandomValues(new Uint8Array(t))}var Gn=t=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,t])});function er(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"}function tr(t,e){return Array.isArray(e)?e.length===0?!0:t?e.every(n=>typeof n=="string"):e.every(n=>Number.isSafeInteger(n)):!1}function Go(t){if(typeof t!="function")throw new Error("function expected");return!0}function Ye(t,e){if(typeof e!="string")throw new Error(`${t}: string expected`);return!0}function nr(t){if(!Number.isSafeInteger(t))throw new Error(`invalid integer: ${t}`)}function Wt(t){if(!Array.isArray(t))throw new Error("array expected")}function rr(t,e){if(!tr(!0,e))throw new Error(`${t}: array of strings expected`)}function or(t,e){if(!tr(!1,e))throw new Error(`${t}: array of numbers expected`)}function Xo(...t){let e=i=>i,n=(i,s)=>a=>i(s(a)),r=t.map(i=>i.encode).reduceRight(n,e),o=t.map(i=>i.decode).reduce(n,e);return{encode:r,decode:o}}function Jo(t){let e=typeof t=="string"?t.split(""):t,n=e.length;rr("alphabet",e);let r=new Map(e.map((o,i)=>[o,i]));return{encode:o=>(Wt(o),o.map(i=>{if(!Number.isSafeInteger(i)||i<0||i>=n)throw new Error(`alphabet.encode: digit index outside alphabet "${i}". Allowed: ${t}`);return e[i]})),decode:o=>(Wt(o),o.map(i=>{Ye("alphabet.decode",i);let s=r.get(i);if(s===void 0)throw new Error(`Unknown letter: "${i}". Allowed: ${t}`);return s}))}}function Qo(t=""){return Ye("join",t),{encode:e=>(rr("join.decode",e),e.join(t)),decode:e=>(Ye("join.decode",e),e.split(t))}}var ir=(t,e)=>e===0?t:ir(e,t%e),ft=(t,e)=>t+(e-ir(t,e)),ht=(()=>{let t=[];for(let e=0;e<40;e++)t.push(2**e);return t})();function Vt(t,e,n,r){if(Wt(t),e<=0||e>32)throw new Error(`convertRadix2: wrong from=${e}`);if(n<=0||n>32)throw new Error(`convertRadix2: wrong to=${n}`);if(ft(e,n)>32)throw new Error(`convertRadix2: carry overflow from=${e} to=${n} carryBits=${ft(e,n)}`);let o=0,i=0,s=ht[e],a=ht[n]-1,c=[];for(let l of t){if(nr(l),l>=s)throw new Error(`convertRadix2: invalid data word=${l} from=${e}`);if(o=o<<e|l,i+e>32)throw new Error(`convertRadix2: carry overflow pos=${i} from=${e}`);for(i+=e;i>=n;i-=n)c.push((o>>i-n&a)>>>0);let f=ht[i];if(f===void 0)throw new Error("invalid carry");o&=f-1}if(o=o<<n-i&a,!r&&i>=e)throw new Error("Excess padding");if(!r&&o>0)throw new Error(`Non-zero padding: ${o}`);return r&&i>0&&c.push(o>>>0),c}function ei(t,e=!1){if(nr(t),t<=0||t>32)throw new Error("radix2: bits should be in (0..32]");if(ft(8,t)>32||ft(t,8)>32)throw new Error("radix2: carry overflow");return{encode:n=>{if(!er(n))throw new Error("radix2.encode input should be Uint8Array");return Vt(Array.from(n),8,t,!e)},decode:n=>(or("radix2.decode",n),Uint8Array.from(Vt(n,t,8,e)))}}function Xn(t){return Go(t),function(...e){try{return t.apply(null,e)}catch{}}}var jt=Xo(Jo("qpzry9x8gf2tvdw0s3jn54khce6mua7l"),Qo("")),Jn=[996825010,642813549,513874426,1027748829,705979059];function Ke(t){let e=t>>25,n=(t&33554431)<<5;for(let r=0;r<Jn.length;r++)(e>>r&1)===1&&(n^=Jn[r]);return n}function Qn(t,e,n=1){let r=t.length,o=1;for(let i=0;i<r;i++){let s=t.charCodeAt(i);if(s<33||s>126)throw new Error(`Invalid prefix (${t})`);o=Ke(o)^s>>5}o=Ke(o);for(let i=0;i<r;i++)o=Ke(o)^t.charCodeAt(i)&31;for(let i of e)o=Ke(o)^i;for(let i=0;i<6;i++)o=Ke(o);return o^=n,jt.encode(Vt([o%ht[30]],30,5,!1))}function ti(t){let e=t==="bech32"?1:734539939,n=ei(5),r=n.decode,o=n.encode,i=Xn(r);function s(u,h,p=90){Ye("bech32.encode prefix",u),er(h)&&(h=Array.from(h)),or("bech32.encode",h);let g=u.length;if(g===0)throw new TypeError(`Invalid prefix length ${g}`);let b=g+7+h.length;if(p!==!1&&b>p)throw new TypeError(`Length ${b} exceeds limit ${p}`);let k=u.toLowerCase(),O=Qn(k,h,e);return`${k}1${jt.encode(h)}${O}`}function a(u,h=90){Ye("bech32.decode input",u);let p=u.length;if(p<8||h!==!1&&p>h)throw new TypeError(`invalid string length: ${p} (${u}). Expected (8..${h})`);let g=u.toLowerCase();if(u!==g&&u!==u.toUpperCase())throw new Error("String must be lowercase or uppercase");let b=g.lastIndexOf("1");if(b===0||b===-1)throw new Error('Letter "1" must be present between prefix and data only');let k=g.slice(0,b),O=g.slice(b+1);if(O.length<6)throw new Error("Data must be at least 6 characters long");let H=jt.decode(O).slice(0,-6),I=Qn(k,H,e);if(!O.endsWith(I))throw new Error(`Invalid checksum in ${u}: expected "${I}"`);return{prefix:k,words:H}}let c=Xn(a);function l(u){let{prefix:h,words:p}=a(u,!1);return{prefix:h,words:p,bytes:r(p)}}function f(u,h){return s(u,o(h))}return{encode:s,decode:a,encodeFromBytes:f,decodeToBytes:l,decodeUnsafe:c,fromWords:r,fromWordsUnsafe:i,toWords:o}}var oe=ti("bech32");var pt=new TextDecoder("utf-8"),mt=new TextEncoder;var sr=5e3;function ni(t){let e=new Uint8Array(4);return e[0]=t>>24&255,e[1]=t>>16&255,e[2]=t>>8&255,e[3]=t&255,e}function ar(t){let{prefix:e,words:n}=oe.decode(t,sr),r=new Uint8Array(oe.fromWords(n));switch(e){case"nprofile":{let o=Ft(r);if(!o[0]?.[0])throw new Error("missing TLV 0 for nprofile");if(o[0][0].length!==32)throw new Error("TLV 0 should be 32 bytes");return{type:"nprofile",data:{pubkey:N(o[0][0]),relays:o[1]?o[1].map(i=>pt.decode(i)):[]}}}case"nevent":{let o=Ft(r);if(!o[0]?.[0])throw new Error("missing TLV 0 for nevent");if(o[0][0].length!==32)throw new Error("TLV 0 should be 32 bytes");if(o[2]&&o[2][0].length!==32)throw new Error("TLV 2 should be 32 bytes");if(o[3]&&o[3][0].length!==4)throw new Error("TLV 3 should be 4 bytes");return{type:"nevent",data:{id:N(o[0][0]),relays:o[1]?o[1].map(i=>pt.decode(i)):[],author:o[2]?.[0]?N(o[2][0]):void 0,kind:o[3]?.[0]?parseInt(N(o[3][0]),16):void 0}}}case"naddr":{let o=Ft(r);if(!o[0]?.[0])throw new Error("missing TLV 0 for naddr");if(!o[2]?.[0])throw new Error("missing TLV 2 for naddr");if(o[2][0].length!==32)throw new Error("TLV 2 should be 32 bytes");if(!o[3]?.[0])throw new Error("missing TLV 3 for naddr");if(o[3][0].length!==4)throw new Error("TLV 3 should be 4 bytes");return{type:"naddr",data:{identifier:pt.decode(o[0][0]),pubkey:N(o[2][0]),kind:parseInt(N(o[3][0]),16),relays:o[1]?o[1].map(i=>pt.decode(i)):[]}}}case"nsec":return{type:e,data:r};case"npub":case"note":return{type:e,data:N(r)};default:throw new Error(`unknown prefix ${e}`)}}function Ft(t){let e={},n=t;for(;n.length>0;){if(n.length<2)throw new Error("not enough data to read TLV");let r=n[0],o=n[1],i=n.slice(2,2+o);if(n=n.slice(2+o),i.length<o)throw new Error(`not enough data to read on TLV ${r}`);e[r]=e[r]||[],e[r].push(i)}return e}function W(t){return ri("npub",_(t))}function gt(t,e){let n=oe.toWords(e);return oe.encode(t,n,sr)}function ri(t,e){return gt(t,e)}function cr(t){let e=Kt({0:[_(t.pubkey)],1:(t.relays||[]).map(n=>mt.encode(n))});return gt("nprofile",e)}function lr(t){let e;t.kind!==void 0&&(e=ni(t.kind));let n=Kt({0:[_(t.id)],1:(t.relays||[]).map(r=>mt.encode(r)),2:t.author?[_(t.author)]:[],3:e?[new Uint8Array(e)]:[]});return gt("nevent",n)}function dr(t){let e=new ArrayBuffer(4);new DataView(e).setUint32(0,t.kind,!1);let n=Kt({0:[mt.encode(t.identifier)],1:(t.relays||[]).map(r=>mt.encode(r)),2:[_(t.pubkey)],3:[new Uint8Array(e)]});return gt("naddr",n)}function Kt(t){let e=[];return Object.entries(t).reverse().forEach(([n,r])=>{r.forEach(o=>{if(o.length>255)throw new Error(`TLV ${n} value is too long (${o.length} bytes, max 255)`);let i=new Uint8Array(o.length+2);i.set([parseInt(n)],0),i.set([o.length],1),i.set(o,2),e.push(i)})}),re(...e)}var J=["wss://relay.damus.io","wss://nos.lol","wss://relay.ditto.pub"],bt=["wss://purplepag.es","wss://directory.yabu.me","wss://relay.ditto.pub","wss://relay.damus.io"];var Yt=[21,100,500,1e3,5e3,1e4],Ge=[[1e4,"zap-amount-10k"],[5e3,"zap-amount-5k"],[2e3,"zap-amount-2k"],[1e3,"zap-amount-1k"],[500,"zap-amount-500"],[200,"zap-amount-200"],[100,"zap-amount-100"]],ur="lightning:",hr=[["Strike","strike:lightning:"],["Cash App","https://cash.app/launch/lightning/"],["Muun","muun:"],["Blue Wallet","bluewallet:lightning:"],["Wallet of Satoshi","walletofsatoshi:lightning:"],["Zebedee","zebedee:lightning:"],["Zeus LN","zeusln:lightning:"],["Phoenix","phoenix://"],["Breez","breez:"],["Bitcoin Beach","bitcoinbeach://"],["Blixt","blixtwallet:lightning:"],["River","river://"]];function fr(t,e,n){return t&e^~t&n}function pr(t,e,n){return t&e^t&n^e&n}var yt=class{blockLen;outputLen;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(e,n,r,o){this.blockLen=e,this.outputLen=n,this.padOffset=r,this.isLE=o,this.buffer=new Uint8Array(e),this.view=ut(this.buffer)}update(e){qt(this),M(e);let{view:n,buffer:r,blockLen:o}=this,i=e.length;for(let s=0;s<i;){let a=Math.min(o-this.pos,i-s);if(a===o){let c=ut(e);for(;o<=i-s;s+=o)this.process(c,s);continue}r.set(e.subarray(s,s+a),this.pos),this.pos+=a,s+=a,this.pos===o&&(this.process(n,0),this.pos=0)}return this.length+=e.length,this.roundClean(),this}digestInto(e){qt(this),Fn(e,this),this.finished=!0;let{buffer:n,view:r,blockLen:o,isLE:i}=this,{pos:s}=this;n[s++]=128,je(this.buffer.subarray(s)),this.padOffset>o-s&&(this.process(r,0),s=0);for(let u=s;u<o;u++)n[u]=0;r.setBigUint64(o-8,BigInt(this.length*8),i),this.process(r,0);let a=ut(e),c=this.outputLen;if(c%4)throw new Error("_sha2: outputLen must be aligned to 32bit");let l=c/4,f=this.get();if(l>f.length)throw new Error("_sha2: outputLen bigger than state");for(let u=0;u<l;u++)a.setUint32(4*u,f[u],i)}digest(){let{buffer:e,outputLen:n}=this;this.digestInto(e);let r=e.slice(0,n);return this.destroy(),r}_cloneInto(e){e||=new this.constructor,e.set(...this.get());let{blockLen:n,buffer:r,length:o,finished:i,destroyed:s,pos:a}=this;return e.destroyed=s,e.finished=i,e.length=o,e.pos=a,o%n&&e.buffer.set(r),e}clone(){return this._cloneInto()}},ce=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]);var oi=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),pe=new Uint32Array(64),Gt=class extends yt{constructor(e){super(64,e,8,!1)}get(){let{A:e,B:n,C:r,D:o,E:i,F:s,G:a,H:c}=this;return[e,n,r,o,i,s,a,c]}set(e,n,r,o,i,s,a,c){this.A=e|0,this.B=n|0,this.C=r|0,this.D=o|0,this.E=i|0,this.F=s|0,this.G=a|0,this.H=c|0}process(e,n){for(let u=0;u<16;u++,n+=4)pe[u]=e.getUint32(n,!1);for(let u=16;u<64;u++){let h=pe[u-15],p=pe[u-2],g=X(h,7)^X(h,18)^h>>>3,b=X(p,17)^X(p,19)^p>>>10;pe[u]=b+pe[u-7]+g+pe[u-16]|0}let{A:r,B:o,C:i,D:s,E:a,F:c,G:l,H:f}=this;for(let u=0;u<64;u++){let h=X(a,6)^X(a,11)^X(a,25),p=f+h+fr(a,c,l)+oi[u]+pe[u]|0,b=(X(r,2)^X(r,13)^X(r,22))+pr(r,o,i)|0;f=l,l=c,c=a,a=s+p|0,s=i,i=o,o=r,r=p+b|0}r=r+this.A|0,o=o+this.B|0,i=i+this.C|0,s=s+this.D|0,a=a+this.E|0,c=c+this.F|0,l=l+this.G|0,f=f+this.H|0,this.set(r,o,i,s,a,c,l,f)}roundClean(){je(pe)}destroy(){this.set(0,0,0,0,0,0,0,0),je(this.buffer)}},Xt=class extends Gt{A=ce[0]|0;B=ce[1]|0;C=ce[2]|0;D=ce[3]|0;E=ce[4]|0;F=ce[5]|0;G=ce[6]|0;H=ce[7]|0;constructor(){super(32)}};var Ee=Yn(()=>new Xt,Gn(1));var Qt=BigInt(0),Jt=BigInt(1);function en(t,e=""){if(typeof t!="boolean"){let n=e&&`"${e}" `;throw new Error(n+"expected boolean, got type="+typeof t)}return t}function ii(t){if(typeof t=="bigint"){if(!ai(t))throw new Error("positive bigint expected, got "+t)}else Ce(t);return t}function mr(t){if(typeof t!="string")throw new Error("hex string expected, got "+typeof t);return t===""?Qt:BigInt("0x"+t)}function Be(t){return mr(N(t))}function tn(t){return mr(N(si(M(t)).reverse()))}function wt(t,e){Ce(e),t=ii(t);let n=_(t.toString(16).padStart(e*2,"0"));if(n.length!==e)throw new Error("number too large");return n}function nn(t,e){return wt(t,e).reverse()}function si(t){return Uint8Array.from(t)}function gr(t){return Uint8Array.from(t,(e,n)=>{let r=e.charCodeAt(0);if(e.length!==1||r>127)throw new Error(`string contains non-ASCII character "${t[n]}" with code ${r} at position ${n}`);return r})}var ai=t=>typeof t=="bigint"&&Qt<=t;function rn(t){let e;for(e=0;t>Qt;t>>=Jt,e+=1);return e}var xt=t=>(Jt<<BigInt(t))-Jt;function vt(t,e={},n={}){if(!t||typeof t!="object")throw new Error("expected valid options object");function r(i,s,a){let c=t[i];if(a&&c===void 0)return;let l=typeof c;if(l!==s||c===null)throw new Error(`param "${i}" is invalid: expected ${s}, got ${l}`)}let o=(i,s)=>Object.entries(i).forEach(([a,c])=>r(a,c,s));o(e,!1),o(n,!0)}function on(t){let e=new WeakMap;return(n,...r)=>{let o=e.get(n);if(o!==void 0)return o;let i=t(n,...r);return e.set(n,i),i}}var D=BigInt(0),Z=BigInt(1),Se=BigInt(2),wr=BigInt(3),xr=BigInt(4),vr=BigInt(5),ci=BigInt(7),Er=BigInt(8),li=BigInt(9),Sr=BigInt(16);function Q(t,e){let n=t%e;return n>=D?n:e+n}function V(t,e,n){let r=t;for(;e-- >D;)r*=r,r%=n;return r}function br(t,e){if(t===D)throw new Error("invert: expected non-zero number");if(e<=D)throw new Error("invert: expected positive modulus, got "+e);let n=Q(t,e),r=e,o=D,i=Z,s=Z,a=D;for(;n!==D;){let l=r/n,f=r%n,u=o-s*l,h=i-a*l;r=n,n=f,o=s,i=a,s=u,a=h}if(r!==Z)throw new Error("invert: does not exist");return Q(o,e)}function an(t,e,n){if(!t.eql(t.sqr(e),n))throw new Error("Cannot find square root")}function Tr(t,e){let n=(t.ORDER+Z)/xr,r=t.pow(e,n);return an(t,r,e),r}function di(t,e){let n=(t.ORDER-vr)/Er,r=t.mul(e,Se),o=t.pow(r,n),i=t.mul(e,o),s=t.mul(t.mul(i,Se),o),a=t.mul(i,t.sub(s,t.ONE));return an(t,a,e),a}function ui(t){let e=Pe(t),n=kr(t),r=n(e,e.neg(e.ONE)),o=n(e,r),i=n(e,e.neg(r)),s=(t+ci)/Sr;return(a,c)=>{let l=a.pow(c,s),f=a.mul(l,r),u=a.mul(l,o),h=a.mul(l,i),p=a.eql(a.sqr(f),c),g=a.eql(a.sqr(u),c);l=a.cmov(l,f,p),f=a.cmov(h,u,g);let b=a.eql(a.sqr(f),c),k=a.cmov(l,f,b);return an(a,k,c),k}}function kr(t){if(t<wr)throw new Error("sqrt is not defined for small field");let e=t-Z,n=0;for(;e%Se===D;)e/=Se,n++;let r=Se,o=Pe(t);for(;yr(o,r)===1;)if(r++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(n===1)return Tr;let i=o.pow(r,e),s=(e+Z)/Se;return function(c,l){if(c.is0(l))return l;if(yr(c,l)!==1)throw new Error("Cannot find square root");let f=n,u=c.mul(c.ONE,i),h=c.pow(l,e),p=c.pow(l,s);for(;!c.eql(h,c.ONE);){if(c.is0(h))return c.ZERO;let g=1,b=c.sqr(h);for(;!c.eql(b,c.ONE);)if(g++,b=c.sqr(b),g===f)throw new Error("Cannot find square root");let k=Z<<BigInt(f-g-1),O=c.pow(u,k);f=g,u=c.sqr(O),h=c.mul(h,u),p=c.mul(p,O)}return p}}function hi(t){return t%xr===wr?Tr:t%Er===vr?di:t%Sr===li?ui(t):kr(t)}var fi=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function Rr(t){let e={ORDER:"bigint",BYTES:"number",BITS:"number"},n=fi.reduce((r,o)=>(r[o]="function",r),e);return vt(t,n),t}function pi(t,e,n){if(n<D)throw new Error("invalid exponent, negatives unsupported");if(n===D)return t.ONE;if(n===Z)return e;let r=t.ONE,o=e;for(;n>D;)n&Z&&(r=t.mul(r,o)),o=t.sqr(o),n>>=Z;return r}function cn(t,e,n=!1){let r=new Array(e.length).fill(n?t.ZERO:void 0),o=e.reduce((s,a,c)=>t.is0(a)?s:(r[c]=s,t.mul(s,a)),t.ONE),i=t.inv(o);return e.reduceRight((s,a,c)=>t.is0(a)?s:(r[c]=t.mul(s,r[c]),t.mul(s,a)),i),r}function yr(t,e){let n=(t.ORDER-Z)/Se,r=t.pow(e,n),o=t.eql(r,t.ONE),i=t.eql(r,t.ZERO),s=t.eql(r,t.neg(t.ONE));if(!o&&!i&&!s)throw new Error("invalid Legendre symbol result");return o?1:i?0:-1}function mi(t,e){e!==void 0&&Ce(e);let n=e!==void 0?e:t.toString(2).length,r=Math.ceil(n/8);return{nBitLength:n,nByteLength:r}}var sn=class{ORDER;BITS;BYTES;isLE;ZERO=D;ONE=Z;_lengths;_sqrt;_mod;constructor(e,n={}){if(e<=D)throw new Error("invalid field: expected ORDER > 0, got "+e);let r;this.isLE=!1,n!=null&&typeof n=="object"&&(typeof n.BITS=="number"&&(r=n.BITS),typeof n.sqrt=="function"&&(this.sqrt=n.sqrt),typeof n.isLE=="boolean"&&(this.isLE=n.isLE),n.allowedLengths&&(this._lengths=n.allowedLengths?.slice()),typeof n.modFromBytes=="boolean"&&(this._mod=n.modFromBytes));let{nBitLength:o,nByteLength:i}=mi(e,r);if(i>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=e,this.BITS=o,this.BYTES=i,this._sqrt=void 0,Object.preventExtensions(this)}create(e){return Q(e,this.ORDER)}isValid(e){if(typeof e!="bigint")throw new Error("invalid field element: expected bigint, got "+typeof e);return D<=e&&e<this.ORDER}is0(e){return e===D}isValidNot0(e){return!this.is0(e)&&this.isValid(e)}isOdd(e){return(e&Z)===Z}neg(e){return Q(-e,this.ORDER)}eql(e,n){return e===n}sqr(e){return Q(e*e,this.ORDER)}add(e,n){return Q(e+n,this.ORDER)}sub(e,n){return Q(e-n,this.ORDER)}mul(e,n){return Q(e*n,this.ORDER)}pow(e,n){return pi(this,e,n)}div(e,n){return Q(e*br(n,this.ORDER),this.ORDER)}sqrN(e){return e*e}addN(e,n){return e+n}subN(e,n){return e-n}mulN(e,n){return e*n}inv(e){return br(e,this.ORDER)}sqrt(e){return this._sqrt||(this._sqrt=hi(this.ORDER)),this._sqrt(this,e)}toBytes(e){return this.isLE?nn(e,this.BYTES):wt(e,this.BYTES)}fromBytes(e,n=!1){M(e);let{_lengths:r,BYTES:o,isLE:i,ORDER:s,_mod:a}=this;if(r){if(!r.includes(e.length)||e.length>o)throw new Error("Field.fromBytes: expected "+r+" bytes, got "+e.length);let l=new Uint8Array(o);l.set(e,i?0:l.length-e.length),e=l}if(e.length!==o)throw new Error("Field.fromBytes: expected "+o+" bytes, got "+e.length);let c=i?tn(e):Be(e);if(a&&(c=Q(c,s)),!n&&!this.isValid(c))throw new Error("invalid field element: outside of range 0..ORDER");return c}invertBatch(e){return cn(this,e)}cmov(e,n,r){return r?n:e}};function Pe(t,e={}){return new sn(t,e)}function Ar(t){if(typeof t!="bigint")throw new Error("field order must be bigint");let e=t.toString(2).length;return Math.ceil(e/8)}function gi(t){let e=Ar(t);return e+Math.ceil(e/2)}function Lr(t,e,n=!1){M(t);let r=t.length,o=Ar(e),i=gi(e);if(r<16||r<i||r>1024)throw new Error("expected "+i+"-1024 bytes of input, got "+r);let s=n?tn(t):Be(t),a=Q(s,e-Z)+Z;return n?nn(a,o):wt(a,o)}var Ne=BigInt(0),Te=BigInt(1);function Xe(t,e){let n=e.negate();return t?n:e}function hn(t,e){let n=cn(t.Fp,e.map(r=>r.Z));return e.map((r,o)=>t.fromAffine(r.toAffine(n[o])))}function Nr(t,e){if(!Number.isSafeInteger(t)||t<=0||t>e)throw new Error("invalid window size, expected [1.."+e+"], got W="+t)}function ln(t,e){Nr(t,e);let n=Math.ceil(e/t)+1,r=2**(t-1),o=2**t,i=xt(t),s=BigInt(t);return{windows:n,windowSize:r,mask:i,maxNumber:o,shiftBy:s}}function Cr(t,e,n){let{windowSize:r,mask:o,maxNumber:i,shiftBy:s}=n,a=Number(t&o),c=t>>s;a>r&&(a-=i,c+=Te);let l=e*r,f=l+Math.abs(a)-1,u=a===0,h=a<0,p=e%2!==0;return{nextN:c,offset:f,isZero:u,isNeg:h,isNegF:p,offsetF:l}}var dn=new WeakMap,Ir=new WeakMap;function un(t){return Ir.get(t)||1}function Br(t){if(t!==Ne)throw new Error("invalid wNAF")}var Et=class{BASE;ZERO;Fn;bits;constructor(e,n){this.BASE=e.BASE,this.ZERO=e.ZERO,this.Fn=e.Fn,this.bits=n}_unsafeLadder(e,n,r=this.ZERO){let o=e;for(;n>Ne;)n&Te&&(r=r.add(o)),o=o.double(),n>>=Te;return r}precomputeWindow(e,n){let{windows:r,windowSize:o}=ln(n,this.bits),i=[],s=e,a=s;for(let c=0;c<r;c++){a=s,i.push(a);for(let l=1;l<o;l++)a=a.add(s),i.push(a);s=a.double()}return i}wNAF(e,n,r){if(!this.Fn.isValid(r))throw new Error("invalid scalar");let o=this.ZERO,i=this.BASE,s=ln(e,this.bits);for(let a=0;a<s.windows;a++){let{nextN:c,offset:l,isZero:f,isNeg:u,isNegF:h,offsetF:p}=Cr(r,a,s);r=c,f?i=i.add(Xe(h,n[p])):o=o.add(Xe(u,n[l]))}return Br(r),{p:o,f:i}}wNAFUnsafe(e,n,r,o=this.ZERO){let i=ln(e,this.bits);for(let s=0;s<i.windows&&r!==Ne;s++){let{nextN:a,offset:c,isZero:l,isNeg:f}=Cr(r,s,i);if(r=a,!l){let u=n[c];o=o.add(f?u.negate():u)}}return Br(r),o}getPrecomputes(e,n,r){let o=dn.get(n);return o||(o=this.precomputeWindow(n,e),e!==1&&(typeof r=="function"&&(o=r(o)),dn.set(n,o))),o}cached(e,n,r){let o=un(e);return this.wNAF(o,this.getPrecomputes(o,e,r),n)}unsafe(e,n,r,o){let i=un(e);return i===1?this._unsafeLadder(e,n,o):this.wNAFUnsafe(i,this.getPrecomputes(i,e,r),n,o)}createCache(e,n){Nr(n,this.bits),Ir.set(e,n),dn.delete(e)}hasCache(e){return un(e)!==1}};function _r(t,e,n,r){let o=e,i=t.ZERO,s=t.ZERO;for(;n>Ne||r>Ne;)n&Te&&(i=i.add(o)),r&Te&&(s=s.add(o)),o=o.double(),n>>=Te,r>>=Te;return{p1:i,p2:s}}function Pr(t,e,n){if(e){if(e.ORDER!==t)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return Rr(e),e}else return Pe(t,{isLE:n})}function Or(t,e,n={},r){if(r===void 0&&(r=t==="edwards"),!e||typeof e!="object")throw new Error(`expected valid ${t} CURVE object`);for(let c of["p","n","h"]){let l=e[c];if(!(typeof l=="bigint"&&l>Ne))throw new Error(`CURVE.${c} must be positive bigint`)}let o=Pr(e.p,n.Fp,r),i=Pr(e.n,n.Fn,r),a=["Gx","Gy","a",t==="weierstrass"?"b":"d"];for(let c of a)if(!o.isValid(e[c]))throw new Error(`CURVE.${c} must be valid field element of CURVE.Fp`);return e=Object.freeze(Object.assign({},e)),{CURVE:e,Fp:o,Fn:i}}function fn(t,e){return function(r){let o=t(r);return{secretKey:o,publicKey:e(o)}}}var Mr=(t,e)=>(t+(t>=0?e:-e)/yi)/e;function bi(t,e,n){let[[r,o],[i,s]]=e,a=Mr(s*t,n),c=Mr(-o*t,n),l=t-a*r-c*i,f=-a*o-c*s,u=l<Je,h=f<Je;u&&(l=-l),h&&(f=-f);let p=xt(Math.ceil(rn(n)/2))+Tt;if(l<Je||l>=p||f<Je||f>=p)throw new Error("splitScalar (endomorphism): failed, k="+t);return{k1neg:u,k1:l,k2neg:h,k2:f}}var Je=BigInt(0),Tt=BigInt(1),yi=BigInt(2),St=BigInt(3),wi=BigInt(4);function Hr(t,e={}){let n=Or("weierstrass",t,e),{Fp:r,Fn:o}=n,i=n.CURVE,{h:s,n:a}=i;vt(e,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object"});let{endo:c}=e;if(c&&(!r.is0(i.a)||typeof c.beta!="bigint"||!Array.isArray(c.basises)))throw new Error('invalid endo: expected "beta": bigint and "basises": array');let l=vi(r,o);function f(){if(!r.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function u(A,m,y){let{x,y:v}=m.toAffine(),L=r.toBytes(x);if(en(y,"isCompressed"),y){f();let T=!r.isOdd(v);return re(xi(T),L)}else return re(Uint8Array.of(4),L,r.toBytes(v))}function h(A){M(A,void 0,"Point");let{publicKey:m,publicKeyUncompressed:y}=l,x=A.length,v=A[0],L=A.subarray(1);if(x===m&&(v===2||v===3)){let T=r.fromBytes(L);if(!r.isValid(T))throw new Error("bad point: is not on curve, wrong x");let E=b(T),w;try{w=r.sqrt(E)}catch(j){let z=j instanceof Error?": "+j.message:"";throw new Error("bad point: is not on curve, sqrt error"+z)}f();let S=r.isOdd(w);return(v&1)===1!==S&&(w=r.neg(w)),{x:T,y:w}}else if(x===y&&v===4){let T=r.BYTES,E=r.fromBytes(L.subarray(0,T)),w=r.fromBytes(L.subarray(T,T*2));if(!k(E,w))throw new Error("bad point: is not on curve");return{x:E,y:w}}else throw new Error(`bad point: got length ${x}, expected compressed=${m} or uncompressed=${y}`)}let p=e.toBytes||u,g=e.fromBytes||h;function b(A){let m=r.sqr(A),y=r.mul(m,A);return r.add(r.add(y,r.mul(A,i.a)),i.b)}function k(A,m){let y=r.sqr(m),x=b(A);return r.eql(y,x)}if(!k(i.Gx,i.Gy))throw new Error("bad curve params: generator point");let O=r.mul(r.pow(i.a,St),wi),H=r.mul(r.sqr(i.b),BigInt(27));if(r.is0(r.add(O,H)))throw new Error("bad curve params: a or b");function I(A,m,y=!1){if(!r.isValid(m)||y&&r.is0(m))throw new Error(`bad point coordinate ${A}`);return m}function ee(A){if(!(A instanceof P))throw new Error("Weierstrass Point expected")}function Ae(A){if(!c||!c.basises)throw new Error("no endo");return bi(A,c.basises,o.ORDER)}let he=on((A,m)=>{let{X:y,Y:x,Z:v}=A;if(r.eql(v,r.ONE))return{x:y,y:x};let L=A.is0();m==null&&(m=L?r.ONE:r.inv(v));let T=r.mul(y,m),E=r.mul(x,m),w=r.mul(v,m);if(L)return{x:r.ZERO,y:r.ZERO};if(!r.eql(w,r.ONE))throw new Error("invZ was invalid");return{x:T,y:E}}),qo=on(A=>{if(A.is0()){if(e.allowInfinityPoint&&!r.is0(A.Y))return;throw new Error("bad point: ZERO")}let{x:m,y}=A.toAffine();if(!r.isValid(m)||!r.isValid(y))throw new Error("bad point: x or y not field elements");if(!k(m,y))throw new Error("bad point: equation left != right");if(!A.isTorsionFree())throw new Error("bad point: not in prime-order subgroup");return!0});function Zn(A,m,y,x,v){return y=new P(r.mul(y.X,A),y.Y,y.Z),m=Xe(x,m),y=Xe(v,y),m.add(y)}class P{static BASE=new P(i.Gx,i.Gy,r.ONE);static ZERO=new P(r.ZERO,r.ONE,r.ZERO);static Fp=r;static Fn=o;X;Y;Z;constructor(m,y,x){this.X=I("x",m),this.Y=I("y",y,!0),this.Z=I("z",x),Object.freeze(this)}static CURVE(){return i}static fromAffine(m){let{x:y,y:x}=m||{};if(!m||!r.isValid(y)||!r.isValid(x))throw new Error("invalid affine point");if(m instanceof P)throw new Error("projective point not allowed");return r.is0(y)&&r.is0(x)?P.ZERO:new P(y,x,r.ONE)}static fromBytes(m){let y=P.fromAffine(g(M(m,void 0,"point")));return y.assertValidity(),y}static fromHex(m){return P.fromBytes(_(m))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(m=8,y=!0){return Ve.createCache(this,m),y||this.multiply(St),this}assertValidity(){qo(this)}hasEvenY(){let{y:m}=this.toAffine();if(!r.isOdd)throw new Error("Field doesn't support isOdd");return!r.isOdd(m)}equals(m){ee(m);let{X:y,Y:x,Z:v}=this,{X:L,Y:T,Z:E}=m,w=r.eql(r.mul(y,E),r.mul(L,v)),S=r.eql(r.mul(x,E),r.mul(T,v));return w&&S}negate(){return new P(this.X,r.neg(this.Y),this.Z)}double(){let{a:m,b:y}=i,x=r.mul(y,St),{X:v,Y:L,Z:T}=this,E=r.ZERO,w=r.ZERO,S=r.ZERO,R=r.mul(v,v),j=r.mul(L,L),z=r.mul(T,T),C=r.mul(v,L);return C=r.add(C,C),S=r.mul(v,T),S=r.add(S,S),E=r.mul(m,S),w=r.mul(x,z),w=r.add(E,w),E=r.sub(j,w),w=r.add(j,w),w=r.mul(E,w),E=r.mul(C,E),S=r.mul(x,S),z=r.mul(m,z),C=r.sub(R,z),C=r.mul(m,C),C=r.add(C,S),S=r.add(R,R),R=r.add(S,R),R=r.add(R,z),R=r.mul(R,C),w=r.add(w,R),z=r.mul(L,T),z=r.add(z,z),R=r.mul(z,C),E=r.sub(E,R),S=r.mul(z,j),S=r.add(S,S),S=r.add(S,S),new P(E,w,S)}add(m){ee(m);let{X:y,Y:x,Z:v}=this,{X:L,Y:T,Z:E}=m,w=r.ZERO,S=r.ZERO,R=r.ZERO,j=i.a,z=r.mul(i.b,St),C=r.mul(y,L),Y=r.mul(x,T),G=r.mul(v,E),Le=r.add(y,x),$=r.add(L,T);Le=r.mul(Le,$),$=r.add(C,Y),Le=r.sub(Le,$),$=r.add(y,v);let te=r.add(L,E);return $=r.mul($,te),te=r.add(C,G),$=r.sub($,te),te=r.add(x,v),w=r.add(T,E),te=r.mul(te,w),w=r.add(Y,G),te=r.sub(te,w),R=r.mul(j,$),w=r.mul(z,G),R=r.add(w,R),w=r.sub(Y,R),R=r.add(Y,R),S=r.mul(w,R),Y=r.add(C,C),Y=r.add(Y,C),G=r.mul(j,G),$=r.mul(z,$),Y=r.add(Y,G),G=r.sub(C,G),G=r.mul(j,G),$=r.add($,G),C=r.mul(Y,$),S=r.add(S,C),C=r.mul(te,$),w=r.mul(Le,w),w=r.sub(w,C),C=r.mul(Le,Y),R=r.mul(te,R),R=r.add(R,C),new P(w,S,R)}subtract(m){return this.add(m.negate())}is0(){return this.equals(P.ZERO)}multiply(m){let{endo:y}=e;if(!o.isValidNot0(m))throw new Error("invalid scalar: out of range");let x,v,L=T=>Ve.cached(this,T,E=>hn(P,E));if(y){let{k1neg:T,k1:E,k2neg:w,k2:S}=Ae(m),{p:R,f:j}=L(E),{p:z,f:C}=L(S);v=j.add(C),x=Zn(y.beta,R,z,T,w)}else{let{p:T,f:E}=L(m);x=T,v=E}return hn(P,[x,v])[0]}multiplyUnsafe(m){let{endo:y}=e,x=this;if(!o.isValid(m))throw new Error("invalid scalar: out of range");if(m===Je||x.is0())return P.ZERO;if(m===Tt)return x;if(Ve.hasCache(this))return this.multiply(m);if(y){let{k1neg:v,k1:L,k2neg:T,k2:E}=Ae(m),{p1:w,p2:S}=_r(P,x,L,E);return Zn(y.beta,w,S,v,T)}else return Ve.unsafe(x,m)}toAffine(m){return he(this,m)}isTorsionFree(){let{isTorsionFree:m}=e;return s===Tt?!0:m?m(P,this):Ve.unsafe(this,a).is0()}clearCofactor(){let{clearCofactor:m}=e;return s===Tt?this:m?m(P,this):this.multiplyUnsafe(s)}isSmallOrder(){return this.multiplyUnsafe(s).is0()}toBytes(m=!0){return en(m,"isCompressed"),this.assertValidity(),p(P,this,m)}toHex(m=!0){return N(this.toBytes(m))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}}let $n=o.BITS,Ve=new Et(P,e.endo?Math.ceil($n/2):$n);return P.BASE.precompute(8),P}function xi(t){return Uint8Array.of(t?2:3)}function vi(t,e){return{secretKey:e.BYTES,publicKey:1+t.BYTES,publicKeyUncompressed:1+2*t.BYTES,publicKeyHasPrefix:!0,signature:2*e.BYTES}}var At={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},Ei={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]},Si=BigInt(0),pn=BigInt(2);function Ti(t){let e=At.p,n=BigInt(3),r=BigInt(6),o=BigInt(11),i=BigInt(22),s=BigInt(23),a=BigInt(44),c=BigInt(88),l=t*t*t%e,f=l*l*t%e,u=V(f,n,e)*f%e,h=V(u,n,e)*f%e,p=V(h,pn,e)*l%e,g=V(p,o,e)*p%e,b=V(g,i,e)*g%e,k=V(b,a,e)*b%e,O=V(k,c,e)*k%e,H=V(O,a,e)*b%e,I=V(H,n,e)*f%e,ee=V(I,s,e)*g%e,Ae=V(ee,r,e)*l%e,he=V(Ae,pn,e);if(!kt.eql(kt.sqr(he),t))throw new Error("Cannot find square root");return he}var kt=Pe(At.p,{sqrt:Ti}),Ie=Hr(At,{Fp:kt,endo:Ei});var zr={};function Rt(t,...e){let n=zr[t];if(n===void 0){let r=Ee(gr(t));n=re(r,r),zr[t]=n}return Ee(re(n,...e))}var gn=t=>t.toBytes(!0).slice(1),bn=t=>t%pn===Si;function mn(t){let{Fn:e,BASE:n}=Ie,r=e.fromBytes(t),o=n.multiply(r);return{scalar:bn(o.y)?r:e.neg(r),bytes:gn(o)}}function Zr(t){let e=kt;if(!e.isValidNot0(t))throw new Error("invalid x: Fail if x \u2265 p");let n=e.create(t*t),r=e.create(n*t+BigInt(7)),o=e.sqrt(r);bn(o)||(o=e.neg(o));let i=Ie.fromAffine({x:t,y:o});return i.assertValidity(),i}var Qe=Be;function $r(...t){return Ie.Fn.create(Qe(Rt("BIP0340/challenge",...t)))}function Ur(t){return mn(t).bytes}function ki(t,e,n=Fe(32)){let{Fn:r}=Ie,o=M(t,void 0,"message"),{bytes:i,scalar:s}=mn(e),a=M(n,32,"auxRand"),c=r.toBytes(s^Qe(Rt("BIP0340/aux",a))),l=Rt("BIP0340/nonce",c,i,o),{bytes:f,scalar:u}=mn(l),h=$r(f,i,o),p=new Uint8Array(64);if(p.set(f,0),p.set(r.toBytes(r.create(u+h*s)),32),!Dr(p,o,i))throw new Error("sign: Invalid signature produced");return p}function Dr(t,e,n){let{Fp:r,Fn:o,BASE:i}=Ie,s=M(t,64,"signature"),a=M(e,void 0,"message"),c=M(n,32,"publicKey");try{let l=Zr(Qe(c)),f=Qe(s.subarray(0,32));if(!r.isValidNot0(f))return!1;let u=Qe(s.subarray(32,64));if(!o.isValidNot0(u))return!1;let h=$r(o.toBytes(f),gn(l),a),p=i.multiplyUnsafe(u).add(l.multiplyUnsafe(o.neg(h))),{x:g,y:b}=p.toAffine();return!(p.is0()||!bn(b)||g!==f)}catch{return!1}}var F=(()=>{let n=(r=Fe(48))=>Lr(r,At.n);return{keygen:fn(n,Ur),getPublicKey:Ur,sign:ki,verify:Dr,Point:Ie,utils:{randomSecretKey:n,taggedHash:Rt,lift_x:Zr,pointToBytes:gn},lengths:{secretKey:32,publicKey:32,publicKeyHasPrefix:!1,signature:64,seed:48}}})();var dc=new TextDecoder("utf-8"),Ri=new TextEncoder;function Ai(t){if(t.length!==64)return!1;for(let e=0;e<64;e++){let n=t.charCodeAt(e);if(isNaN(n)||n<48||n>102||n>57&&n<97)return!1}return!0}var _e=Symbol("verified"),Li=t=>t instanceof Object;function Ci(t){if(!Li(t)||typeof t.kind!="number"||typeof t.content!="string"||typeof t.created_at!="number"||typeof t.pubkey!="string"||!Ai(t.pubkey)||!Array.isArray(t.tags))return!1;for(let e=0;e<t.tags.length;e++){let n=t.tags[e];if(!Array.isArray(n))return!1;for(let r=0;r<n.length;r++)if(typeof n[r]!="string")return!1}return!0}var Bi=class{generateSecretKey(){return F.utils.randomSecretKey()}getPublicKey(t){return N(F.getPublicKey(t))}finalizeEvent(t,e){let n=t;return n.pubkey=N(F.getPublicKey(e)),n.id=yn(n),n.sig=N(F.sign(_(yn(n)),e)),n[_e]=!0,n}verifyEvent(t){if(typeof t[_e]=="boolean")return t[_e];try{let e=yn(t);if(e!==t.id)return t[_e]=!1,!1;let n=F.verify(_(t.sig),_(e),_(t.pubkey));return t[_e]=n,n}catch{return t[_e]=!1,!1}}};function Pi(t){if(!Ci(t))throw new Error("can't serialize event with wrong or missing properties");return JSON.stringify([0,t.pubkey,t.created_at,t.kind,t.tags,t.content])}function yn(t){let e=Ee(Ri.encode(Pi(t)));return N(e)}var Lt=new Bi,qr=Lt.generateSecretKey,hc=Lt.getPublicKey,Wr=Lt.finalizeEvent,wn=Lt.verifyEvent;var B=class extends Error{code;detail;constructor(e,n){super(n?`${e}: ${n}`:e),this.code=e,this.detail=n}},Ni=/^[0-9a-f]{64}$/i,Ii=/^([a-z0-9._+-]+)@([a-z0-9-]+(?:\.[a-z0-9-]+)+(?::\d+)?)$/i;function En(t){let e=t.lud16?.match(Ii);if(e){let[n,r,o]=e;return{url:`https://${o}/.well-known/lnurlp/${encodeURIComponent(r.toLowerCase())}`,label:n}}if(t.lud06)try{let{prefix:n,words:r}=oe.decode(t.lud06.toLowerCase(),2e3),o=new URL(new TextDecoder().decode(oe.fromWords(r)));if(n==="lnurl"&&o.protocol==="https:")return{url:o.href,label:o.host}}catch{}}var _i=t=>oe.encode("lnurl",oe.toWords(new TextEncoder().encode(t)),2e3),Oi=300*1e3,xn=new Map;function Vr(t){let e=xn.get(t.url);if(e&&e.expiresAt>Date.now())return e.provider;let n=Mi(t);return xn.set(t.url,{provider:n,expiresAt:Date.now()+Oi}),n.catch(()=>xn.delete(t.url)),n}async function Mi(t){let e=await Fr(t.url),{callback:n,allowsNostr:r,nostrPubkey:o,minSendable:i,maxSendable:s,commentAllowed:a}=e;if(r!==!0||typeof o!="string"||!Ni.test(o))throw new B("zapsUnsupported");if(typeof n!="string"||!Hi(n))throw new B("walletInvalid");return{label:t.label,lnurl:_i(t.url),callback:n,nostrPubkey:o.toLowerCase(),minMsats:Number(i)||1e3,maxMsats:Number(s)||1/0,commentAllowed:Number(a)||0}}async function jr(t,e,n){let r=new URL(t.callback);r.searchParams.set("amount",String(n)),r.searchParams.set("nostr",JSON.stringify(e)),r.searchParams.set("lnurl",t.lnurl);let o=e.content;o&&o.length<=t.commentAllowed&&r.searchParams.set("comment",o);let{pr:i}=await Fr(r.href);if(typeof i!="string")throw new B("walletInvalid");if(Sn(i)!==n)throw new B("wrongAmount");return i}function Sn(t){let e=t.match(/^lnbc(\d+)([munp]?)1[02-9ac-hj-np-z]+$/i);if(!e)return;let n=BigInt(e[1]);switch(e[2].toLowerCase()){case"m":return Number(n*100000000n);case"u":return Number(n*100000n);case"n":return Number(n*100n);case"p":return n%10n===0n?Number(n/10n):void 0;default:return Number(n*100000000000n)}}function Hi(t){try{return new URL(t).protocol==="https:"}catch{return!1}}async function Fr(t){let e;try{e=await(await fetch(t,{signal:AbortSignal.timeout(15e3),credentials:"omit"})).json()}catch{throw new B("walletUnreachable")}if(!e||typeof e!="object")throw new B("walletInvalid");let n=e;if(n.status==="ERROR")throw new B("walletRefused",typeof n.reason=="string"?n.reason.slice(0,200):void 0);return n}var q=(t,e)=>t.tags.find(n=>n[0]===e)?.[1];var zi=3600,Ct=({signer:t,recipient:e},n)=>t===n.signer&&e===n.pubkey;function Kr(t){let{target:e,recipient:n,kind:r,msats:o,comment:i,relays:s,lnurl:a}=t,c=[["relays",...s],["amount",String(o)],["lnurl",a],["p",n]];return e.eventId&&c.push(["e",e.eventId]),e.address&&c.push(["a",e.address]),r!==void 0&&c.push(["k",String(r)]),{kind:9734,created_at:Math.floor(Date.now()/1e3),content:i,tags:c}}function Yr(t){return Wr({...t,tags:[...t.tags,["anon"]]},qr())}async function Gr(t){let e;try{e=await window.nostr?.signEvent(t)}catch{}if(!e)throw new B("notSigned");let{id:n,pubkey:r,created_at:o,kind:i,tags:s,content:a,sig:c}=e,l={id:n,pubkey:r,created_at:o,kind:i,tags:s,content:a,sig:c};if(!(i===t.kind&&a===t.content&&JSON.stringify(s)===JSON.stringify(t.tags))||!wn(l))throw new B("badSignature");return l}function Xr(t,e){if(t.kind!==9735||t.created_at>Date.now()/1e3+zi)return;let n=q(t,"bolt11"),r=q(t,"description");if(!n||!r)return;let o=Ui(r);if(!o)return;let i=Sn(n),s=q(o,"amount");if(!i||s!==void 0&&Number(s)!==i)return;let a=q(o,"e"),c=q(o,"a");if(e.type==="profile"&&q(o,"p")===e.pubkey||e.type==="event"&&a===e.eventId||e.address!==void 0&&c===e.address)return{id:t.id,createdAt:t.created_at,signer:t.pubkey,recipient:q(o,"p"),sender:o.tags.some(f=>f[0]==="anon")?void 0:o.pubkey,comment:o.content.trim(),msats:i,invoice:n.toLowerCase(),zappedEventId:a,zappedAddress:c}}function Ui(t){let e=t.replace(/[\u0000-\u001f]/g,n=>`\\u${n.charCodeAt(0).toString(16).padStart(4,"0")}`);for(let n of new Set([t,e]))try{let r=JSON.parse(n),o=typeof r=="string"?JSON.parse(r):r;if(o.kind===9734&&wn(o))return o}catch{}}function Jr(t){let e=t.tags.filter(r=>r[0]==="zap"&&/^[0-9a-f]{64}$/.test(r[1]??"")),n=e.some(r=>r[3]);return e.filter(r=>!n||Number(r[3])>0).map(r=>({pubkey:r[1],relay:r[2]||void 0}))}var Oe=class{#e;#t;#n;#r;#o;#i=new Set;#s=new AbortController;#c=Math.floor(Date.now()/1e3);#a;#l=!1;#d;#h;constructor(e,n,r,o){this.#e=e,this.#t=n.then(i=>this.#n=i),this.#t.catch(()=>{}),this.#r=r,this.#o=o}async loadMore(){let{receiptFilter:e}=await this.#t,n=new Map,r=!1;this.#l=!0;let o=await this.#e.collect(this.#r,{...e,limit:20,until:this.#a},s=>{n.set(s.id,s.created_at),r=this.#u(s)||r},{timeoutMs:8e3,signal:this.#s.signal});if(this.#l=!1,!o)return"unreachable";if(n.size<20)return"end";let i=[...n.values()].sort((s,a)=>a-s)[19];return this.#a=r||i!==this.#a?i:i-1,"more"}listen({reconnect:e=!1}={}){if(this.#s.signal.aborted)return;if(!this.#n){this.#t.then(()=>this.listen()).catch(()=>{});return}this.#d?.(),e&&!this.#l&&this.#e.disconnect(this.#r);let n=this.#h?{kinds:[9735],"#p":[this.#h]}:this.#n.receiptFilter;this.#d=this.#e.subscribe(this.#r,{...n,since:this.#c-60},r=>this.#u(r))}expectFrom(e){e!==this.#h&&(this.#h=e,this.listen())}close(){this.#s.abort(),this.#d?.()}#u(e){if(!this.#n||this.#s.signal.aborted||this.#i.has(e.id))return!1;this.#i.add(e.id);let n=Xr(e,this.#n);if(!n)return!0;let r=`${n.signer} ${n.invoice}`;return this.#i.has(r)||this.#o(n),this.#i.add(r),!0}};var Lc=new TextDecoder("utf-8"),Zi=new TextEncoder;function He(t){try{t.indexOf("://")===-1&&(t="wss://"+t);let e=new URL(t);return e.protocol==="http:"?e.protocol="ws:":e.protocol==="https:"&&(e.protocol="wss:"),e.pathname=e.pathname.replace(/\/+/g,"/"),e.pathname.endsWith("/")&&(e.pathname=e.pathname.slice(0,-1)),(e.port==="80"&&e.protocol==="ws:"||e.port==="443"&&e.protocol==="wss:")&&(e.port=""),e.searchParams.sort(),e.hash="",e.toString()}catch{throw new Error(`Invalid URL: ${t}`)}}function $i(t){if(t.length!==64)return!1;for(let e=0;e<64;e++){let n=t.charCodeAt(e);if(isNaN(n)||n<48||n>102||n>57&&n<97)return!1}return!0}var Me=Symbol("verified"),Di=t=>t instanceof Object;function qi(t){if(!Di(t)||typeof t.kind!="number"||typeof t.content!="string"||typeof t.created_at!="number"||typeof t.pubkey!="string"||!$i(t.pubkey)||!Array.isArray(t.tags))return!1;for(let e=0;e<t.tags.length;e++){let n=t.tags[e];if(!Array.isArray(n))return!1;for(let r=0;r<n.length;r++)if(typeof n[r]!="string")return!1}return!0}var Wi=class{generateSecretKey(){return F.utils.randomSecretKey()}getPublicKey(t){return N(F.getPublicKey(t))}finalizeEvent(t,e){let n=t;return n.pubkey=N(F.getPublicKey(e)),n.id=kn(n),n.sig=N(F.sign(_(kn(n)),e)),n[Me]=!0,n}verifyEvent(t){if(typeof t[Me]=="boolean")return t[Me];try{let e=kn(t);if(e!==t.id)return t[Me]=!1,!1;let n=F.verify(_(t.sig),_(e),_(t.pubkey));return t[Me]=n,n}catch{return t[Me]=!1,!1}}};function Vi(t){if(!qi(t))throw new Error("can't serialize event with wrong or missing properties");return JSON.stringify([0,t.pubkey,t.created_at,t.kind,t.tags,t.content])}function kn(t){let e=Ee(Zi.encode(Vi(t)));return N(e)}var Bt=new Wi,Bc=Bt.generateSecretKey,Pc=Bt.getPublicKey,Nc=Bt.finalizeEvent,ji=Bt.verifyEvent,Fi=22242;function Ki(t,e){if(t.ids&&t.ids.indexOf(e.id)===-1||t.kinds&&t.kinds.indexOf(e.kind)===-1||t.authors&&t.authors.indexOf(e.pubkey)===-1)return!1;for(let n in t)if(n[0]==="#"){let r=n.slice(1),o=t[`#${r}`];if(o&&!e.tags.find(([i,s])=>i===n.slice(1)&&o.indexOf(s)!==-1))return!1}return!(t.since&&e.created_at<t.since||t.until&&e.created_at>t.until)}function Yi(t,e){for(let n=0;n<t.length;n++)if(Ki(t[n],e))return!0;return!1}function Gi(t,e){let n=e.length+3,r=t.indexOf(`"${e}":`)+n,o=t.slice(r).indexOf('"')+r+1;return t.slice(o,o+64)}function Xi(t){let e=t.slice(0,22).indexOf('"EVENT"');if(e===-1)return null;let n=t.slice(e+7+1).indexOf('"');if(n===-1)return null;let r=e+7+1+n,o=t.slice(r+1,80).indexOf('"');if(o===-1)return null;let i=r+1+o;return t.slice(r+1,i)}function Ji(t,e){return{kind:Fi,created_at:Math.floor(Date.now()/1e3),tags:[["relay",t],["challenge",e]],content:""}}var Rn=class extends Error{constructor(t,e){super(`Tried to send message '${t} on a closed connection to ${e}.`),this.name="SendingOnClosedConnection"}},Qr=class{url;_connected=!1;onclose=null;onnotice=t=>console.debug(`NOTICE from ${this.url}: ${t}`);onauth;baseEoseTimeout=4400;publishTimeout=4400;pingFrequency=29e3;pingTimeout=2e4;resubscribeBackoff=[1e4,1e4,1e4,2e4,2e4,3e4,6e4];openSubs=new Map;enablePing;enableReconnect;idleTimeout=0;idleSince=Date.now();ongoingOperations=0;reconnectTimeoutHandle;pingIntervalHandle;reconnectAttempts=0;skipReconnection=!1;idleTimeoutHandle;connectionPromise;openCountRequests=new Map;openEventPublishes=new Map;ws;challenge;authPromise;serial=0;verifyEvent;_WebSocket;constructor(t,e){this.url=He(t),this.verifyEvent=e.verifyEvent,this._WebSocket=e.websocketImplementation||WebSocket,this.enablePing=e.enablePing,this.enableReconnect=e.enableReconnect||!1,e.idleTimeout&&(this.idleTimeout=e.idleTimeout)}static async connect(t,e){let n=new Qr(t,e);return await n.connect(e),n}closeAllSubscriptions(t){for(let[e,n]of this.openSubs)n.close(t);this.openSubs.clear();for(let[e,n]of this.openEventPublishes)n.reject(new Error(t));this.openEventPublishes.clear();for(let[e,n]of this.openCountRequests)n.reject(new Error(t));this.openCountRequests.clear()}get connected(){return this._connected}clearIdleTimeout(){this.idleTimeoutHandle&&(clearTimeout(this.idleTimeoutHandle),this.idleTimeoutHandle=void 0)}scheduleIdleClose(){this.clearIdleTimeout(),this.idleTimeout>0&&(this.idleTimeoutHandle=setTimeout(()=>{this.ongoingOperations===0&&this.idleSince&&this.close()},this.idleTimeout))}async reconnect(){let t=this.resubscribeBackoff[Math.min(this.reconnectAttempts,this.resubscribeBackoff.length-1)];this.reconnectAttempts++,this.reconnectTimeoutHandle=setTimeout(async()=>{try{await this.connect()}catch{}},t)}handleHardClose(t){this.ws&&(this.ws.onopen=null,this.ws.onerror=null,this.ws.onclose=null),this.pingIntervalHandle&&(clearInterval(this.pingIntervalHandle),this.pingIntervalHandle=void 0),this._connected=!1,this.connectionPromise=void 0,this.idleSince=void 0,this.clearIdleTimeout(),this.enableReconnect&&!this.skipReconnection?this.reconnect():(this.onclose?.(),this.closeAllSubscriptions(t))}async connect(t){let e;return this.connectionPromise?this.connectionPromise:(this.challenge=void 0,this.authPromise=void 0,this.skipReconnection=!1,this.connectionPromise=new Promise((n,r)=>{t?.timeout&&(e=setTimeout(()=>{r("connection timed out"),this.connectionPromise=void 0,this.reconnectAttempts===0&&(this.skipReconnection=!0),this.ws?.close?.(),this.handleHardClose("relay connection timed out")},t.timeout)),t?.abort&&(t.abort.onabort=r);try{this.ws=new this._WebSocket(this.url)}catch(o){clearTimeout(e),r(o);return}this.ws.onopen=()=>{this.reconnectTimeoutHandle&&(clearTimeout(this.reconnectTimeoutHandle),this.reconnectTimeoutHandle=void 0),clearTimeout(e),this._connected=!0;let o=this.reconnectAttempts>0;this.reconnectAttempts=0;for(let i of this.openSubs.values()){i.eosed=!1;let s=o?i.lastEmitted:void 0,a;if(s!==void 0){a=i.filters.map(l=>l.since),i.filters=i.filters.map(l=>({...l}));let c=Math.min(Math.floor(Date.now()/1e3),s);for(let l of i.filters)l.since=c}if(i.fire(),a)for(let c=0;c<i.filters.length;c++){let l=a[c];l===void 0?delete i.filters[c].since:i.filters[c].since=l}}this.enablePing&&(this.pingIntervalHandle=setInterval(()=>this.pingpong(),this.pingFrequency)),n()},this.ws.onerror=()=>{clearTimeout(e),r("connection failed"),this.connectionPromise=void 0,this.reconnectAttempts===0&&(this.skipReconnection=!0),this.ws?.close?.(),this.handleHardClose("relay connection failed")},this.ws.onclose=o=>{clearTimeout(e),r(o.message||"websocket closed"),this.handleHardClose("relay connection closed")},this.ws.onmessage=this._onmessage.bind(this)}),this.connectionPromise)}waitForPingPong(){return new Promise(t=>{this.ws.once("pong",()=>t(!0)),this.ws.ping()})}waitForDummyReq(){return new Promise((t,e)=>{if(!this.connectionPromise)return e(new Error(`no connection to ${this.url}, can't ping`));try{let n=this.subscribe([{ids:["aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"],limit:1}],{label:"<forced-ping>",oneose:()=>{t(!0),n.close()},onclose(){t(!0)},eoseTimeout:this.pingTimeout+1e3})}catch(n){e(n)}})}async pingpong(){this.ws?.readyState===1&&(await Promise.any([this.ws&&this.ws.ping&&this.ws.once?this.waitForPingPong():this.waitForDummyReq(),new Promise(e=>setTimeout(()=>e(!1),this.pingTimeout))])||this.ws?.readyState===this._WebSocket.OPEN&&this.ws?.close())}async send(t){if(!this.connectionPromise)throw new Rn(t,this.url);this.connectionPromise.then(()=>{this.ws?.send(t)})}async auth(t){let e=this.challenge;if(!e)throw new Error("can't perform auth, no challenge was received");if(this.authPromise)return this.authPromise;let n=new Promise(async(r,o)=>{try{let i=await t(Ji(this.url,e)),s=setTimeout(()=>{let a=this.openEventPublishes.get(i.id);a&&(a.reject(new Error("auth timed out")),this.openEventPublishes.delete(i.id))},this.publishTimeout);this.openEventPublishes.set(i.id,{resolve:r,reject:o,timeout:s});try{await this.send('["AUTH",'+JSON.stringify(i)+"]")}catch(a){throw clearTimeout(s),this.openEventPublishes.delete(i.id),a}}catch(i){o(i)}});return n.catch(()=>{this.authPromise===n&&(this.authPromise=void 0)}),this.authPromise=n,n}async publish(t){this.idleSince=void 0,this.clearIdleTimeout(),this.ongoingOperations++;let e=new Promise((n,r)=>{let o=setTimeout(()=>{let i=this.openEventPublishes.get(t.id);i&&(i.reject(new Error("publish timed out")),this.openEventPublishes.delete(t.id))},this.publishTimeout);this.openEventPublishes.set(t.id,{resolve:n,reject:r,timeout:o})});try{await this.send('["EVENT",'+JSON.stringify(t)+"]")}catch(n){let r=this.openEventPublishes.get(t.id);r&&(r.reject(n),this.openEventPublishes.delete(t.id))}return this.ongoingOperations--,this.ongoingOperations===0&&(this.idleSince=Date.now(),this.scheduleIdleClose()),e}async count(t,e){return(await this.countWithHLL(t,e)).count}async countWithHLL(t,e){this.serial++;let n=e?.id||"count:"+this.serial,r=new Promise((o,i)=>{this.openCountRequests.set(n,{resolve:o,reject:i})});try{await this.send('["COUNT","'+n+'",'+JSON.stringify(t).substring(1))}catch(o){let i=this.openCountRequests.get(n);i&&(i.reject(o),this.openCountRequests.delete(n))}return r}subscribe(t,e){e.label!=="<forced-ping>"&&(this.idleSince=void 0,this.clearIdleTimeout(),this.ongoingOperations++);let n=this.prepareSubscription(t,e);return n.fire(),e.abort&&(e.abort.onabort=()=>n.close(String(e.abort.reason||"<aborted>"))),n}prepareSubscription(t,e){this.serial++;let n=e.id||(e.label?e.label+":":"sub:")+this.serial,r=new Qi(this,n,t,e);return this.openSubs.set(n,r),r}close(){this.skipReconnection=!0,this.reconnectTimeoutHandle&&(clearTimeout(this.reconnectTimeoutHandle),this.reconnectTimeoutHandle=void 0),this.pingIntervalHandle&&(clearInterval(this.pingIntervalHandle),this.pingIntervalHandle=void 0),this.closeAllSubscriptions("relay connection closed by us"),this._connected=!1,this.connectionPromise=void 0,this.idleSince=void 0,this.clearIdleTimeout(),this.onclose?.(),this.ws&&(this.ws.onopen=null,this.ws.onerror=null,this.ws.onclose=null,this.ws.readyState!==this._WebSocket.CLOSING&&this.ws.readyState!==this._WebSocket.CLOSED&&this.ws.close())}_onmessage(t){let e=t.data;if(!e)return;let n=Xi(e);if(n){let r=this.openSubs.get(n);if(!r)return;let o=Gi(e,"id"),i=r.alreadyHaveEvent?.(o);if(r.receivedEvent?.(this,o),i)return}try{let r=JSON.parse(e);switch(r[0]){case"EVENT":{let o=this.openSubs.get(r[1]),i=r[2];Yi(o.filters,i)&&this.verifyEvent(i,this.url)?((!o.lastEmitted||o.lastEmitted<i.created_at)&&(o.lastEmitted=i.created_at),o.onevent(i)):o.oninvalidevent?.(i);return}case"COUNT":{let o=r[1],i=r[2],s=this.openCountRequests.get(o);s&&(s.resolve(i),this.openCountRequests.delete(o));return}case"EOSE":{let o=this.openSubs.get(r[1]);if(!o)return;o.receivedEose();return}case"OK":{let o=r[1],i=r[2],s=r[3],a=this.openEventPublishes.get(o);a&&(clearTimeout(a.timeout),i?a.resolve(s):a.reject(new Error(s)),this.openEventPublishes.delete(o));return}case"CLOSED":{let o=r[1],i=this.openSubs.get(o);if(!i){let s=this.openCountRequests.get(o);s&&(s.reject(new Error(r[2])),this.openCountRequests.delete(o));return}i.closed=!0,i.close(r[2]);return}case"NOTICE":{this.onnotice(r[1]);return}case"AUTH":{this.challenge=r[1],this.onauth&&this.auth(this.onauth).catch(o=>{o instanceof Rn||console.warn("automatic auth failed:",o)});return}default:{this.openSubs.get(r[1])?.oncustom?.(r);return}}}catch(r){try{let[o,i,s]=JSON.parse(e);console.warn(`[nostr] relay ${this.url} error processing message:`,r,s)}catch{console.warn(`[nostr] relay ${this.url} error processing message:`,r)}return}}},Qi=class{relay;id;lastEmitted;closed=!1;eosed=!1;filters;alreadyHaveEvent;receivedEvent;onevent;oninvalidevent;oneose;onclose;oncustom;eoseTimeout;eoseTimeoutHandle;constructor(t,e,n,r){if(n.length===0)throw new Error("subscription can't be created with zero filters");this.relay=t,this.filters=n,this.id=e,this.alreadyHaveEvent=r.alreadyHaveEvent,this.receivedEvent=r.receivedEvent,this.eoseTimeout=r.eoseTimeout||t.baseEoseTimeout,this.oneose=r.oneose,this.onclose=r.onclose,this.oninvalidevent=r.oninvalidevent,this.onevent=r.onevent||(o=>{console.warn(`onevent() callback not defined for subscription '${this.id}' in relay ${this.relay.url}. event received:`,o)})}fire(){this.relay.send('["REQ","'+this.id+'",'+JSON.stringify(this.filters).substring(1)).catch(()=>{clearTimeout(this.eoseTimeoutHandle),this.close("relay connection closed")}),this.eoseTimeoutHandle=setTimeout(this.receivedEose.bind(this),this.eoseTimeout)}receivedEose(){this.eosed||(clearTimeout(this.eoseTimeoutHandle),this.eosed=!0,this.oneose?.())}close(t="closed by caller"){!this.closed&&this.relay.connected&&(this.relay.send('["CLOSE",'+JSON.stringify(this.id)+"]").catch(e=>{e instanceof Rn||console.warn("sending CLOSE failed:",e)}),this.closed=!0),this.relay.openSubs.delete(this.id),this.id.startsWith("<forced-ping>")||(this.relay.ongoingOperations--,this.relay.ongoingOperations===0&&(this.relay.idleSince=Date.now(),this.relay.scheduleIdleClose())),this.onclose?.(t)}},le=256,es=le*2,Ic=new TextEncoder;function ts(t,e){switch(e){case"reactions":return{"#e":[t],kinds:[7]};case"reposts":return{"#e":[t],kinds:[6]};case"quotes":return{"#q":[t],kinds:[1,1111]};case"replies":return{"#e":[t],kinds:[1]};case"comments":return{"#E":[t],kinds:[1111]};case"followers":return{"#p":[t],kinds:[3]}}}function ns(){return new Uint8Array(le)}function rs(t){if(t.length!==es||!/^[0-9a-f]+$/.test(t))return;let e=new Uint8Array(le);for(let n=0;n<le;n++)e[n]=parseInt(t.slice(n*2,n*2+2),16);return e}function os(t){if(t.length!==le)throw new Error(`invalid number of registers ${t.length}`);let e="";for(let n=0;n<le;n++)e+=t[n].toString(16).padStart(2,"0");return e}function is(t,e){if(t.length===0&&(t=ns()),t.length!==le)throw new Error(`invalid number of registers ${t.length}`);if(e.length!==le)throw new Error(`invalid number of registers ${e.length}`);for(let n=0;n<le;n++)e[n]>t[n]&&(t[n]=e[n]);return t}var ss=class{relays=new Map;seenOn=new Map;trackRelays=!1;verifyEvent;enablePing;enableReconnect;idleTimeout=2e4;automaticallyAuth;onRelayConnectionFailure;onRelayConnectionSuccess;allowConnectingToRelay;maxWaitForConnection;_WebSocket;constructor(t){this.verifyEvent=t.verifyEvent,this._WebSocket=t.websocketImplementation,this.enablePing=t.enablePing,this.enableReconnect=t.enableReconnect||!1,t.idleTimeout&&(this.idleTimeout=t.idleTimeout),this.automaticallyAuth=t.automaticallyAuth,this.onRelayConnectionFailure=t.onRelayConnectionFailure,this.onRelayConnectionSuccess=t.onRelayConnectionSuccess,this.allowConnectingToRelay=t.allowConnectingToRelay,this.maxWaitForConnection=t.maxWaitForConnection||3e3}async ensureRelay(t,e){t=He(t);let n=this.relays.get(t);if(n||(n=new Qr(t,{verifyEvent:this.verifyEvent,websocketImplementation:this._WebSocket,enablePing:this.enablePing,enableReconnect:this.enableReconnect,idleTimeout:this.idleTimeout}),n.onclose=()=>{this.relays.delete(t)},this.relays.set(t,n)),this.automaticallyAuth){let r=this.automaticallyAuth(t);r&&(n.onauth=r)}try{await n.connect({timeout:e?.connectionTimeout,abort:e?.abort})}catch(r){throw this.relays.delete(t),r}return n}close(t){t.map(He).forEach(e=>{this.relays.get(e)?.close(),this.relays.delete(e)})}subscribe(t,e,n){let r=[],o=[];for(let i=0;i<t.length;i++){let s=He(t[i]);r.find(a=>a.url===s)||o.indexOf(s)===-1&&(o.push(s),r.push({url:s,filter:e}))}return this.subscribeMap(r,n)}subscribeMany(t,e,n){return this.subscribe(t,e,n)}subscribeMap(t,e){let n=new Map;for(let p of t){let{url:g,filter:b}=p;n.has(g)||n.set(g,[]),n.get(g).push(b)}let r=Array.from(n.entries()).map(([p,g])=>({url:p,filters:g}));this.trackRelays&&(e.receivedEvent=(p,g)=>{let b=this.seenOn.get(g);b||(b=new Set,this.seenOn.set(g,b)),b.add(p)});let o=new Set,i=[],s=[],a=p=>{s[p]||(s[p]=!0,s.filter(g=>g).length===r.length&&(e.oneose?.(),a=()=>{}))},c=[],l=(p,g,b)=>{c[p]||(a(p),c[p]={url:g,reason:b},c.filter(k=>k).length===r.length&&(e.onclose?.(c),l=()=>{}))},f=p=>e.alreadyHaveEvent?.(p)?!0:o.has(p),u=function(p){o.add(p.id),e.onevent?.call(this,p)},h=Promise.all(r.map(async({url:p,filters:g},b)=>{if(this.allowConnectingToRelay?.(p,["read",g])===!1){l(b,p,"connection skipped by allowConnectingToRelay");return}let k;try{k=await this.ensureRelay(p,{connectionTimeout:this.maxWaitForConnection<(e.maxWait||0)?Math.max(e.maxWait*.8,e.maxWait-1e3):this.maxWaitForConnection,abort:e.abort})}catch(H){this.onRelayConnectionFailure?.(p),l(b,p,H?.message||String(H));return}this.onRelayConnectionSuccess?.(p);let O=k.subscribe(g,{...e,oneose:()=>a(b),onclose:H=>{H.startsWith("auth-required: ")&&e.onauth?k.auth(e.onauth).then(()=>{k.subscribe(g,{...e,oneose:()=>a(b),onclose:I=>{l(b,p,I)},onevent:e.onevent&&u,alreadyHaveEvent:f,eoseTimeout:e.maxWait,abort:e.abort})}).catch(I=>{l(b,p,`auth was required and attempted, but failed with: ${I}`)}):l(b,p,H)},onevent:e.onevent&&u,alreadyHaveEvent:f,eoseTimeout:e.maxWait,abort:e.abort});i.push(O)}));return{async close(p){await h,i.forEach(g=>{g.close(p)})}}}subscribeEose(t,e,n){let r;return r=this.subscribe(t,e,{...n,oneose(){let o="closed automatically on eose";r?r.close(o):n.onclose?.(t.map(i=>({url:i,reason:o})))}}),r}subscribeManyEose(t,e,n){return this.subscribeEose(t,e,n)}async querySync(t,e,n){return new Promise(async r=>{let o=[];this.subscribeEose(t,e,{...n,onevent(i){o.push(i)},onclose(i){r(o)}})})}async get(t,e,n){e.limit=1;let r=await this.querySync(t,e,n);return r.sort((o,i)=>i.created_at-o.created_at),r[0]||null}async countMany(t,e,n,r){let o=ts(e,n),i=[];for(let l=0;l<t.length;l++){let f=He(t[l]);i.indexOf(f)===-1&&i.push(f)}let s=await Promise.all(i.map(async l=>{if(this.allowConnectingToRelay?.(l,["read",[o]])===!1)return null;let f;try{f=await this.ensureRelay(l,{connectionTimeout:this.maxWaitForConnection<(r?.maxWait||0)?Math.max(r.maxWait*.8,r.maxWait-1e3):this.maxWaitForConnection,abort:r?.abort})}catch{return this.onRelayConnectionFailure?.(l),null}return this.onRelayConnectionSuccess?.(l),f.countWithHLL([o],{id:r?.id}).catch(()=>null)})),a=0,c;for(let l of s){if(!l||(l.count>a&&(a=l.count),!l.hll||l.hll.length!==512))continue;let f=rs(l.hll);f&&(c=is(c||new Uint8Array(0),f))}return c?{count:a,hll:os(c)}:{count:a}}publish(t,e,n){return t.map(He).map(async(r,o,i)=>{if(i.indexOf(r)!==o)return Promise.reject("duplicate url");if(this.allowConnectingToRelay?.(r,["write",e])===!1)return Promise.reject("connection skipped by allowConnectingToRelay");let s;try{s=await this.ensureRelay(r,{connectionTimeout:this.maxWaitForConnection<(n?.maxWait||0)?Math.max(n.maxWait*.8,n.maxWait-1e3):this.maxWaitForConnection,abort:n?.abort})}catch(a){return this.onRelayConnectionFailure?.(r),Promise.reject("connection failure: "+String(a))}return s.publish(e).catch(async a=>{if(a instanceof Error&&a.message.startsWith("auth-required: ")&&n?.onauth)return await s.auth(n.onauth),s.publish(e);throw a}).then(a=>{if(this.trackRelays){let c=this.seenOn.get(e.id);c||(c=new Set,this.seenOn.set(e.id,c)),c.add(s)}return a})})}listConnectionStatus(){let t=new Map;return this.relays.forEach((e,n)=>t.set(n,e.connected)),t}destroy(){this.relays.forEach(t=>t.close()),this.relays=new Map}pruneIdleRelays(t=1e4){let e=[];for(let[n,r]of this.relays)r.idleSince&&Date.now()-r.idleSince>=t&&(this.relays.delete(n),e.push(n),r.close());return e}},eo;try{eo=WebSocket}catch{}var to=class extends ss{constructor(t){super({verifyEvent:ji,websocketImplementation:eo,maxWaitForConnection:3e3,...t})}};function no(){let t=new to;return{collect(e,n,r,{timeoutMs:o,signal:i}){return e.length===0||i?.aborted?Promise.resolve(!1):new Promise(s=>{let a=!1,c,l=p=>{a||(a=!0,clearTimeout(u),i?.removeEventListener("abort",f),c?.close(),s(p))},f=()=>l(!0),u=setTimeout(()=>l(!0),o);i?.addEventListener("abort",f);let h=0;c=t.subscribe(e,n,{maxWait:o,onevent:p=>{a||r(p)},oneose:()=>queueMicrotask(()=>l(h===0)),onclose:p=>{h=p.length}}),a&&c.close()})},subscribe(e,n,r){let o=!1,i=t.subscribe(e,n,{onevent:s=>{o||r(s)}});return()=>{o=!0,i.close()}},disconnect(e){t.close(e)}}}var as=/^(localhost|.*\.(local|localhost|onion)|127\..*|10\..*|192\.168\..*|169\.254\..*|172\.(1[6-9]|2\d|3[01])\..*|\[.*\])$/;function U(t,{publicOnly:e=!1}={}){let n=new Set;for(let r of t){let o;try{o=new URL(r.trim())}catch{continue}o.protocol!=="wss:"&&(e||o.protocol!=="ws:")||e&&as.test(o.hostname)||(o.hash="",n.add(o.pathname==="/"&&!o.search?o.origin:o.href))}return[...n]}var cs=50,ls=200,ds=300*1e3,us=5,hs=12;function me(t,e){return e?t.created_at!==e.created_at?t.created_at>e.created_at:t.id<e.id:!0}function fs(t){let e={};try{let r=JSON.parse(t.content);r&&typeof r=="object"&&(e=r)}catch{}let n=r=>{let o=e[r];return typeof o=="string"&&o.trim()?o.trim():void 0};return{name:n("display_name")??n("name"),picture:n("picture"),nip05:n("nip05"),lud16:n("lud16"),lud06:n("lud06")}}var ps=t=>oo(t,"read").slice(0,us),ro=t=>oo(t,"write"),oo=(t,e)=>U(t.tags.filter(([n,r,o])=>n==="r"&&r&&o!==e).map(([,n])=>n),{publicOnly:!0}),Pt=class{#e;#t=new Map;#n=new Map;#r=new Map;#o=new Map;#i;constructor(e){this.#e=e}get(e){return this.#t.get(e)?.profile}watch(e,n){let r=this.#n.get(e)??new Set;this.#n.set(e,r.add(n));let o=this.get(e);return o&&n(o),()=>{r.delete(n),r.size===0&&this.#n.get(e)===r&&this.#n.delete(e)}}load(e,n,{force:r=!1}={}){let o=this.#r.get(e);if(o)return o;if(!r&&Date.now()-(this.#o.get(e)??-1/0)<ds)return Promise.resolve();let i=this.#i??=this.#s();i.pubkeys.add(e);for(let a of n)i.relays.add(a);let s=i.settled.finally(()=>{this.#r.delete(e),this.#o.set(e,Date.now())});return this.#r.set(e,s),s}#s(){let e={pubkeys:new Set,relays:new Set,settled:Promise.resolve()};return e.settled=new Promise(n=>setTimeout(n,cs)).then(()=>(this.#i=void 0,this.#c([...e.pubkeys],U([...bt,...e.relays])))),e}async#c(e,n){let r=new Map,o=new Set,i=new Set,s=[],a,c=()=>{a=void 0;let l=new Map;for(let u of r.values())for(let h of ps(u))n.includes(h)||o.has(`${h} ${u.pubkey}`)||l.set(h,[...l.get(h)??[],u.pubkey]);let f=[...l].sort((u,h)=>h[1].length-u[1].length);for(let[u,h]of f)if(!(!i.has(u)&&i.size>=hs)){i.add(u);for(let p of h)o.add(`${u} ${p}`);s.push(this.#e.collect([u],{kinds:[0],authors:h},p=>this.#a(p),{timeoutMs:8e3}))}};await this.#e.collect(n,{kinds:[0,10002],authors:e},l=>{l.kind===0?this.#a(l):l.kind===10002&&me(l,r.get(l.pubkey))&&(r.set(l.pubkey,l),a??=setTimeout(c,ls))},{timeoutMs:8e3}),a!==void 0&&(clearTimeout(a),c()),await Promise.all(s)}#a(e){if(e.kind!==0||!me(e,this.#t.get(e.pubkey)?.event))return;let n=fs(e);this.#t.set(e.pubkey,{event:e,profile:n});for(let r of[...this.#n.get(e.pubkey)??[]])r(n)}};var ge=class{target;event;#e;#t;#n;#r;#o;#i;#s;#c;#a;constructor(e){this.#e=e.client,this.#t=e.profiles,this.#n=e.listener,this.#r=e.signal,this.#a=this.#l(e.target,e.pubkey,e.relays,e.force),this.#a.catch(n=>this.#u(n))}async settled(){let e=await this.#a;if(!this.#c)throw new B(this.#s?"walletUnreachable":"noAddress");return{target:this.target,pubkey:e,provider:await this.#c}}retry(){this.#i&&!this.#c&&this.#d(this.#i,this.#o)}async#l(e,n,r,o){let i=this.target=await e,s=U(i.relayHints,{publicOnly:!0}).slice(0,3),a=U([...r,...s]);i.isContact&&!this.#r.aborted&&this.#n.onContact?.();let c=this.#h(i,a),l=n,f=a;if(!l){let h=await c,p=h?Jr(h):[],[g]=p;g&&p.length===1?(l=g.pubkey,g.relay&&(f=[...a,...U([g.relay],{publicOnly:!0})])):(l=h?.pubkey??(i.type==="event"?void 0:i.pubkey),p.length>1&&!this.#r.aborted&&this.#n.onSplit?.(p.length))}if(!l)throw new B("noPost");if(this.#r.aborted)return l;let u=this.#t.watch(l,h=>{this.#o=l,this.#i=h,this.#n.onProfile?.(h,l),this.#d(h,l)});if(this.#r.addEventListener("abort",u),await Promise.all([c,this.#t.load(l,f,{force:o})]),!this.#i)throw new B("noProfile");if(!En(this.#i))throw new B("noAddress");return l}#d(e,n){let r=En(e);if(r&&r.url===this.#s&&this.#c||(this.#s=r?.url,this.#c=void 0,this.#n.onProvider(void 0,n),!r))return;let o=Vr(r);this.#c=o,o.then(i=>{this.#c===o&&!this.#r.aborted&&this.#n.onProvider(i,n)},i=>{this.#c===o&&(this.#c=void 0,this.#u(i))})}async#h(e,n){let{type:r,eventId:o,address:i,kind:s,pubkey:a}=e;if(r!=="event"&&r!=="address")return;let c=new AbortController,l=()=>c.abort();this.#r.addEventListener("abort",l);let f=o?{ids:[o]}:{kinds:[s],authors:[a],"#d":[i.split(":").slice(2).join(":")]};return await this.#e.collect(n,f,u=>{me(u,this.event)&&(this.event=u),o&&l()},{timeoutMs:o?8e3:3e3,signal:c.signal}),this.#r.removeEventListener("abort",l),this.event}#u(e){this.#r.aborted||this.#n.onError?.(e)}};var gs=39735;function ze(t,e){let n=t.trim().replace(/^nostr:/i,"");if(/^https?:/i.test(n)){if(!e)throw new B("noRecipient");return io("page",ws(n),e)}if(/^wss?:/i.test(n)){if(!e)throw new Error("The recipient of a relay has to be looked up first");return io("relay",Ln(n),e)}let r=ar(n),o={label:et(n),link:`https://njump.me/${n}`},i=[9735];switch(r.type){case"npub":case"nprofile":{let s=r.type==="npub"?r.data:r.data.pubkey,a=r.type==="npub"?[]:r.data.relays??[];return{...o,type:"profile",pubkey:s,relayHints:a,receiptFilter:{kinds:i,"#p":[s]}}}case"note":return{...o,type:"event",eventId:r.data,relayHints:[],receiptFilter:{kinds:i,"#e":[r.data]}};case"nevent":{let{id:s,author:a,kind:c,relays:l=[]}=r.data;return{...o,type:"event",eventId:s,pubkey:a,kind:c,relayHints:l,receiptFilter:{kinds:i,"#e":[s]}}}case"naddr":{let{kind:s,pubkey:a,identifier:c,relays:l=[]}=r.data,f=`${s}:${a}:${c}`;return{...o,type:"address",pubkey:a,address:f,kind:s,relayHints:l,receiptFilter:{kinds:i,"#a":[f]}}}default:throw new Error(`Unsupported identifier: ${r.type}`)}}function io(t,e,n){let r=`${gs}:${n}:${e}`;return{...An(e),type:t,pubkey:n,address:r,relayHints:[],receiptFilter:{kinds:[9735],"#a":[r]}}}var An=t=>{let e=t.replace(/^\w+:\/\//,"");return{label:bs(e),link:`https://${e}`}};function bs(t){try{let e=decodeURI(t);return/[\p{C}\p{Z}]/u.test(e)?t:e}catch{return t}}function be(t){return/^wss?:/i.test(t.trim())?{type:"relay",...An(Ln(t.trim()))}:ze(t,"0".repeat(64))}async function Ue(t,e){return e||!/^wss?:/i.test(t.trim())?ze(t,e):{...ze(t,await ys(Ln(t.trim()))),isContact:!0}}async function ys(t){let e;try{e=await(await fetch(t.replace(/^wss:/,"https:"),{headers:{accept:"application/nostr+json"},signal:AbortSignal.timeout(15e3),credentials:"omit"})).json()}catch{throw new B("relayUnreachable")}let n=e?.pubkey;if(typeof n!="string"||!/^[0-9a-f]{64}$/i.test(n))throw new B("noRelayContact");return n.toLowerCase()}function K(t){let e=ze(t);if(e.type!=="profile"||!e.pubkey)throw new Error("Not an npub");return e.pubkey}function so(t){let e=t.match(/^39735:[0-9a-f]{64}:((?:https|wss):\/\/.+)$/)?.[1];return e&&URL.canParse(e)?An(new URL(e).href.replace(/\/$/,"")):void 0}function Ln(t){let e=new URL(t);if(e.protocol!=="wss:"&&e.protocol!=="ws:")throw new Error("Not a relay");return`wss://${e.host}${e.pathname.replace(/\/+/g,"/").replace(/\/$/,"")}`}function ws(t){let e=new URL(t);if(e.protocol!=="https:"&&e.protocol!=="http:")throw new Error("Not a web page");if(/^((m|www|mobile)\.)?(x|twitter)\.com$/.test(e.hostname)){let[,a,c]=e.pathname.match(/^\/([^/]+)\/status\/(\d+)\/?$/)??[];if(a)return`https://x.com/${a.toLowerCase()}/status/${c}`}let n=xs(e);if(n&&/^[\w-]{11}$/.test(n))return`https://www.youtube.com/watch?v=${n}`;let r=e.hostname.replace(/^(?:(?:m|mobile)\.)+/,"")+(e.port&&`:${e.port}`),o=e.pathname.replace(/\/+/g,"/").replace(/\/$/,""),i=new URLSearchParams(e.search);for(let a of[...i.keys()])/^(utm_.*|fbclid|gclid|mc_cid)$/i.test(a)&&i.delete(a);i.sort();let s=i.toString();return`https://${r}${o}${s&&`?${s}`}`}function xs({hostname:t,pathname:e,searchParams:n}){if(t==="youtu.be")return e.split("/")[1];if(/^((www|m)\.)?youtube\.com$/.test(t))return e==="/watch"?n.get("v"):e.startsWith("/shorts/")?e.split("/")[2]:void 0}var et=t=>t.length>20?`${t.slice(0,12)}...${t.slice(-4)}`:t;var vs=100,Ze=class{#e;#t;#n;#r=new Map;#o=new Map;#i=new Set;constructor(e,n,r){this.#e=e,this.#t=n,this.#n=r}watch(e,n){let r=so(e);if(r){n({text:r.label,url:r.link});return}let o=this.#o.get(e);if(o){o.push(n);let i=this.#r.get(e);i&&n(ao(i));return}this.#o.set(e,[n]),this.#i.size===0&&setTimeout(()=>this.#s(),vs),this.#i.add(e)}#s(){let e=[...this.#i];this.#i.clear();let n={timeoutMs:8e3,signal:this.#n},r=e.filter(i=>/^[0-9a-f]{64}$/.test(i));r.length>0&&this.#e.collect(this.#t,{ids:r},i=>this.#c(i.id,i),n);let o=e.map(i=>i.match(/^(\d+):([0-9a-f]{64}):(.*)$/s)).filter(i=>i!==null);if(o.length>0){let i=c=>[...new Set(o.map(l=>l[c]))],s={kinds:i(1).map(Number),authors:i(2),"#d":i(3)},a=c=>this.#c(`${c.kind}:${c.pubkey}:${q(c,"d")??""}`,c);this.#e.collect(this.#t,s,a,n)}}#c(e,n){if(!(this.#n.aborted||!me(n,this.#r.get(e)))){this.#r.set(e,n);for(let r of this.#o.get(e)??[])r(ao(n))}}};function ao(t){let{id:e,kind:n,pubkey:r}=t,o=q(t,"d"),s=n>=3e4&&n<4e4&&o!==void 0?dr({kind:n,pubkey:r,identifier:o}):lr({id:e,kind:n,author:r});return{text:Es(t),url:`https://njump.me/${s}`}}function Es(t){if(t.kind===40)try{let{name:n}=JSON.parse(t.content);if(typeof n=="string")return n}catch{}return(t.kind===1?void 0:q(t,"title")??q(t,"name")??q(t,"alt"))||t.content.slice(0,300)||`kind ${t.kind}`}var Cn;function se(){if(!Cn){let t=no();Cn={client:t,profiles:new Pt(t)}}return Cn}var Nt=`/* Colors by amount, for the list and for the supporters on the page */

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
`;var co=`:host {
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

  a {
    color: var(--text-faint);
    text-decoration: none;
  }

  a:hover {
    text-decoration: underline;
  }

  &.custom-title {
    font-size: 1rem;
    font-weight: 600;

    a {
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
  display: block;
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

  input {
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

  svg {
    display: block;
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
  }
}
`;var ks={titleTo:t=>`To ${t}`,close:"Close",back:"Back",zap:"Zap",zapAmount:t=>`Zap ${t} sats`,received:"Received Zaps",openList:"Open the list of Zaps",loading:"Loading...",empty:["No Zaps yet!","Send the first Zap!"],unreachable:"Couldn't reach the relays.",retry:"Try again",anonymousSender:"anonymous",nameless:"nameless",unverified:"unverified",unverifiedHint:"This can't be shown to come from the recipient's current wallet. It may be from a wallet they used before, for somebody else, or fake.",openPost:"Open the zapped post",amount:"Amount in sats",comment:"Comment (optional)",anonymous:"Zap anonymously",publicNamed:"Anyone will be able to see your name, the amount and your comment.",publicAnonymous:"Your name won't be shown. Anyone will be able to see the amount and your comment.",noExtension:"No Nostr extension was found, so this Zap will be anonymous.",split:t=>`This post asks to split Zaps between ${t} people. This Zap will go to the author alone.`,contact:"The relay names this account as its contact. That may not be where its operator wants to receive money, so check who it is first.",confirmContact:"Zap this account",gettingInvoice:"Getting an invoice...",wholeSats:"Enter a whole number of sats.",range:(t,e)=>`The recipient's wallet accepts ${t} to ${e} sats.`,payTo:t=>`to ${t}`,waiting:"Waiting for the payment... If you have paid already, you can close this. Don't pay again.",copy:"Copy invoice",copied:"Copied!",copyFailed:"Couldn't copy",browserWallet:"Pay with the browser wallet",browserWalletFailed:"The browser wallet didn't pay. You can pay with the QR code instead.",wallet:"Lightning wallet",defaultWallet:"Default wallet",openWallet:"Open wallet",sent:"Payment sent. Waiting for the Zap to arrive...",arrived:"Your Zap has arrived \u26A1",errors:{noPost:"Couldn't find the post to zap on the relays.",noRecipient:"This page doesn't say who receives its Zaps, so there is nobody to zap.",relayUnreachable:"Couldn't read the relay's information, so there is nobody to zap.",noRelayContact:"The relay doesn't say whose it is, so there is nobody to zap.",noProfile:"Couldn't find the recipient's profile on the relays.",noAddress:"The recipient has no Lightning address, so they can't receive Zaps.",walletUnreachable:"Couldn't reach the recipient's Lightning wallet.",zapsUnsupported:"The recipient's wallet doesn't support Zaps.",walletInvalid:"The recipient's wallet sent an invalid answer.",walletRefused:"The recipient's wallet refused the request.",wrongAmount:"The recipient's wallet sent an invoice for a different amount, so it isn't shown.",notSigned:"The Zap wasn't signed. Try again, or send it anonymously.",badSignature:"The Nostr extension returned an invalid signature."},unknownError:"Something went wrong. Please try again."},Rs={titleTo:t=>`${t} \u3078\u306EZap`,close:"\u9589\u3058\u308B",back:"\u623B\u308B",zap:"Zap",zapAmount:t=>`${t} sats\u3092Zap`,received:"\u5C4A\u3044\u305FZap",openList:"Zap\u306E\u4E00\u89A7\u3092\u958B\u304F",loading:"\u8AAD\u307F\u8FBC\u307F\u4E2D...",empty:["\u307E\u3060Zap\u304C\u3042\u308A\u307E\u305B\u3093","\u6700\u521D\u306EZap\u3092\u9001\u308D\u3046\uFF01"],unreachable:"\u30EA\u30EC\u30FC\u306B\u3064\u306A\u304C\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",retry:"\u3082\u3046\u4E00\u5EA6\u8A66\u3059",anonymousSender:"\u533F\u540D",nameless:"\u540D\u524D\u306A\u3057",unverified:"\u672A\u78BA\u8A8D",unverifiedHint:"\u53D7\u53D6\u4EBA\u304C\u4ECA\u4F7F\u3063\u3066\u3044\u308B\u30A6\u30A9\u30EC\u30C3\u30C8\u304B\u3089\u51FA\u305F\u3082\u306E\u3060\u3068\u78BA\u8A8D\u3067\u304D\u307E\u305B\u3093\u3002\u4EE5\u524D\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3084\u5225\u306E\u4EBA\u306B\u5C4A\u3044\u305F\u3082\u306E\u304B\u3001\u507D\u306EZap\u306E\u53EF\u80FD\u6027\u304C\u3042\u308A\u307E\u3059\u3002",openPost:"Zap\u3055\u308C\u305F\u6295\u7A3F\u3092\u958B\u304F",amount:"\u91D1\u984D\uFF08sats\uFF09",comment:"\u30B3\u30E1\u30F3\u30C8\uFF08\u4EFB\u610F\uFF09",anonymous:"\u533F\u540D\u3067Zap\u3059\u308B",publicNamed:"\u3042\u306A\u305F\u306E\u540D\u524D\u3001\u91D1\u984D\u3001\u30B3\u30E1\u30F3\u30C8\u306F\u8AB0\u3067\u3082\u898B\u3089\u308C\u307E\u3059\u3002",publicAnonymous:"\u540D\u524D\u306F\u51FA\u307E\u305B\u3093\u3002\u91D1\u984D\u3068\u30B3\u30E1\u30F3\u30C8\u306F\u8AB0\u3067\u3082\u898B\u3089\u308C\u307E\u3059\u3002",noExtension:"Nostr\u306E\u62E1\u5F35\u6A5F\u80FD\u304C\u898B\u3064\u304B\u3089\u306A\u3044\u305F\u3081\u3001\u533F\u540D\u306EZap\u306B\u306A\u308A\u307E\u3059\u3002",split:t=>`\u3053\u306E\u6295\u7A3F\u306FZap\u3092${t}\u4EBA\u3067\u5206\u3051\u308B\u8A2D\u5B9A\u3067\u3059\u304C\u3001\u3053\u306EZap\u306F\u6295\u7A3F\u8005\u3060\u3051\u306B\u5C4A\u304D\u307E\u3059\u3002`,contact:"\u30EA\u30EC\u30FC\u304C\u9023\u7D61\u5148\u3068\u3057\u3066\u516C\u958B\u3057\u3066\u3044\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002\u904B\u55B6\u8005\u306E\u53D7\u53D6\u53E3\u3068\u306F\u9650\u3089\u306A\u3044\u306E\u3067\u3001\u5148\u306B\u8AB0\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304B\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",confirmContact:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u306B\u9001\u308B",gettingInvoice:"\u30A4\u30F3\u30DC\u30A4\u30B9\u3092\u53D6\u5F97\u4E2D...",wholeSats:"sats\u3092\u6574\u6570\u3067\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",range:(t,e)=>`\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304C\u53D7\u3051\u53D6\u308C\u308B\u306E\u306F${t}\u301C${e} sats\u3067\u3059\u3002`,payTo:t=>`\u5B9B\u5148: ${t}`,waiting:"\u652F\u6255\u3044\u3092\u5F85\u3063\u3066\u3044\u307E\u3059... \u652F\u6255\u3044\u6E08\u307F\u306A\u3089\u9589\u3058\u3066\u304B\u307E\u3044\u307E\u305B\u3093\u3002\u3082\u3046\u4E00\u5EA6\u6255\u3046\u5FC5\u8981\u306F\u3042\u308A\u307E\u305B\u3093\u3002",copy:"\u30A4\u30F3\u30DC\u30A4\u30B9\u3092\u30B3\u30D4\u30FC",copied:"\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F",copyFailed:"\u30B3\u30D4\u30FC\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F",browserWallet:"\u30D6\u30E9\u30A6\u30B6\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3067\u6255\u3046",browserWalletFailed:"\u30D6\u30E9\u30A6\u30B6\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3067\u306F\u652F\u6255\u308F\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002QR\u30B3\u30FC\u30C9\u3067\u3082\u652F\u6255\u3048\u307E\u3059\u3002",wallet:"\u30E9\u30A4\u30C8\u30CB\u30F3\u30B0\u30A6\u30A9\u30EC\u30C3\u30C8",defaultWallet:"\u6A19\u6E96\u306E\u30A6\u30A9\u30EC\u30C3\u30C8",openWallet:"\u30A6\u30A9\u30EC\u30C3\u30C8\u3092\u958B\u304F",sent:"\u652F\u6255\u3044\u307E\u3057\u305F\u3002Zap\u304C\u5C4A\u304F\u306E\u3092\u5F85\u3063\u3066\u3044\u307E\u3059...",arrived:"Zap\u304C\u5C4A\u304D\u307E\u3057\u305F \u26A1",errors:{noPost:"Zap\u3059\u308B\u6295\u7A3F\u304C\u30EA\u30EC\u30FC\u306B\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",noRecipient:"\u3053\u306E\u30DA\u30FC\u30B8\u306B\u306FZap\u306E\u53D7\u53D6\u4EBA\u304C\u8A2D\u5B9A\u3055\u308C\u3066\u3044\u306A\u3044\u305F\u3081\u3001\u9001\u308A\u5148\u304C\u3042\u308A\u307E\u305B\u3093\u3002",relayUnreachable:"\u30EA\u30EC\u30FC\u306E\u60C5\u5831\u3092\u8AAD\u3081\u306A\u3044\u305F\u3081\u3001Zap\u306E\u9001\u308A\u5148\u304C\u5206\u304B\u308A\u307E\u305B\u3093\u3002",noRelayContact:"\u30EA\u30EC\u30FC\u304C\u7BA1\u7406\u8005\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u516C\u958B\u3057\u3066\u3044\u306A\u3044\u305F\u3081\u3001Zap\u306E\u9001\u308A\u5148\u304C\u3042\u308A\u307E\u305B\u3093\u3002",noProfile:"\u53D7\u53D6\u4EBA\u306E\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u304C\u30EA\u30EC\u30FC\u306B\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",noAddress:"\u53D7\u53D6\u4EBA\u304C\u30E9\u30A4\u30C8\u30CB\u30F3\u30B0\u30A2\u30C9\u30EC\u30B9\u3092\u8A2D\u5B9A\u3057\u3066\u3044\u306A\u3044\u305F\u3081\u3001Zap\u3092\u9001\u308C\u307E\u305B\u3093\u3002",walletUnreachable:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306B\u3064\u306A\u304C\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",zapsUnsupported:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306FZap\u306B\u5BFE\u5FDC\u3057\u3066\u3044\u307E\u305B\u3093\u3002",walletInvalid:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304B\u3089\u6B63\u3057\u3044\u5FDC\u7B54\u304C\u3042\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",walletRefused:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306B\u65AD\u3089\u308C\u307E\u3057\u305F\u3002",wrongAmount:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304B\u3089\u9055\u3046\u91D1\u984D\u306E\u30A4\u30F3\u30DC\u30A4\u30B9\u304C\u5C4A\u3044\u305F\u305F\u3081\u3001\u8868\u793A\u3057\u307E\u305B\u3093\u3002",notSigned:"\u7F72\u540D\u3055\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u8A66\u3059\u304B\u3001\u533F\u540D\u3067\u9001\u3063\u3066\u304F\u3060\u3055\u3044\u3002",badSignature:"Nostr\u306E\u62E1\u5F35\u6A5F\u80FD\u304B\u3089\u6B63\u3057\u3044\u7F72\u540D\u304C\u8FD4\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002"},unknownError:"\u3046\u307E\u304F\u3044\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u8A66\u3057\u3066\u304F\u3060\u3055\u3044\u3002"},As={en:ks,ja:Rs};function $e(t){let e=t?[t]:navigator.languages;for(let n of e){let r=n.toLowerCase().split("-")[0];if(r==="ja"||r==="en")return r}return"en"}var ye=t=>As[t];function ke(t,e){if(!(t instanceof B))return e.unknownError;let n=e.errors[t.code];return t.detail?`${n} (${t.detail})`:n}var Re=(t=>(t[t.Border=-1]="Border",t[t.Data=0]="Data",t[t.Function=1]="Function",t[t.Position=2]="Position",t[t.Timing=3]="Timing",t[t.Alignment=4]="Alignment",t))(Re||{}),Ls=[0,1],uo=[1,0],ho=[2,3],fo=[3,2],Cs={L:Ls,M:uo,Q:ho,H:fo},Bs=/^\d*$/,Ps=/^[A-Z0-9 $%*+./:-]*$/,Bn="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",_n=1,On=40,lo=3,Ns=3,It=40,Is=10,po=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],mo=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],Pn=class{constructor(e,n,r,o){if(this.version=e,this.ecc=n,e<_n||e>On)throw new RangeError("Version value out of range");if(o<-1||o>7)throw new RangeError("Mask value out of range");this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let a=0;a<this.size;a++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let s=this.addEccAndInterleave(r);if(this.drawCodewords(s),o===-1){let a=1e9;for(let c=0;c<8;c++){this.applyMask(c),this.drawFormatBits(c);let l=this.getPenaltyScore();l<a&&(o=c,a=l),this.applyMask(c)}}this.mask=o,this.applyMask(o),this.drawFormatBits(o)}size;mask;modules=[];types=[];getModule(e,n){return e>=0&&e<this.size&&n>=0&&n<this.size&&this.modules[n][e]}drawFunctionPatterns(){for(let r=0;r<this.size;r++)this.setFunctionModule(6,r,r%2===0,Re.Timing),this.setFunctionModule(r,6,r%2===0,Re.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),n=e.length;for(let r=0;r<n;r++)for(let o=0;o<n;o++)r===0&&o===0||r===0&&o===n-1||r===n-1&&o===0||this.drawAlignmentPattern(e[r],e[o]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let n=this.ecc[1]<<3|e,r=n;for(let i=0;i<10;i++)r=r<<1^(r>>>9)*1335;let o=(n<<10|r)^21522;for(let i=0;i<=5;i++)this.setFunctionModule(8,i,de(o,i));this.setFunctionModule(8,7,de(o,6)),this.setFunctionModule(8,8,de(o,7)),this.setFunctionModule(7,8,de(o,8));for(let i=9;i<15;i++)this.setFunctionModule(14-i,8,de(o,i));for(let i=0;i<8;i++)this.setFunctionModule(this.size-1-i,8,de(o,i));for(let i=8;i<15;i++)this.setFunctionModule(8,this.size-15+i,de(o,i));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let r=0;r<12;r++)e=e<<1^(e>>>11)*7973;let n=this.version<<12|e;for(let r=0;r<18;r++){let o=de(n,r),i=this.size-11+r%3,s=Math.floor(r/3);this.setFunctionModule(i,s,o),this.setFunctionModule(s,i,o)}}drawFinderPattern(e,n){for(let r=-4;r<=4;r++)for(let o=-4;o<=4;o++){let i=Math.max(Math.abs(o),Math.abs(r)),s=e+o,a=n+r;s>=0&&s<this.size&&a>=0&&a<this.size&&this.setFunctionModule(s,a,i!==2&&i!==4,Re.Position)}}drawAlignmentPattern(e,n){for(let r=-2;r<=2;r++)for(let o=-2;o<=2;o++)this.setFunctionModule(e+o,n+r,Math.max(Math.abs(o),Math.abs(r))!==1,Re.Alignment)}setFunctionModule(e,n,r,o=Re.Function){this.modules[n][e]=r,this.types[n][e]=o}addEccAndInterleave(e){let n=this.version,r=this.ecc;if(e.length!==_t(n,r))throw new RangeError("Invalid argument");let o=mo[r[0]][n],i=po[r[0]][n],s=Math.floor(Nn(n)/8),a=o-s%o,c=Math.floor(s/o),l=[],f=Ds(i);for(let h=0,p=0;h<o;h++){let g=e.slice(p,p+c-i+(h<a?0:1));p+=g.length;let b=qs(g,f);h<a&&g.push(0),l.push(g.concat(b))}let u=[];for(let h=0;h<l[0].length;h++)l.forEach((p,g)=>{(h!==c-i||g>=a)&&u.push(p[h])});return u}drawCodewords(e){if(e.length!==Math.floor(Nn(this.version)/8))throw new RangeError("Invalid argument");let n=0;for(let r=this.size-1;r>=1;r-=2){r===6&&(r=5);for(let o=0;o<this.size;o++)for(let i=0;i<2;i++){let s=r-i,c=(r+1&2)===0?this.size-1-o:o;!this.types[c][s]&&n<e.length*8&&(this.modules[c][s]=de(e[n>>>3],7-(n&7)),n++)}}}applyMask(e){if(e<0||e>7)throw new RangeError("Mask value out of range");for(let n=0;n<this.size;n++)for(let r=0;r<this.size;r++){let o;switch(e){case 0:o=(r+n)%2===0;break;case 1:o=n%2===0;break;case 2:o=r%3===0;break;case 3:o=(r+n)%3===0;break;case 4:o=(Math.floor(r/3)+Math.floor(n/2))%2===0;break;case 5:o=r*n%2+r*n%3===0;break;case 6:o=(r*n%2+r*n%3)%2===0;break;case 7:o=((r+n)%2+r*n%3)%2===0;break;default:throw new Error("Unreachable")}!this.types[n][r]&&o&&(this.modules[n][r]=!this.modules[n][r])}}getPenaltyScore(){let e=0;for(let i=0;i<this.size;i++){let s=!1,a=0,c=[0,0,0,0,0,0,0];for(let l=0;l<this.size;l++)this.modules[i][l]===s?(a++,a===5?e+=lo:a>5&&e++):(this.finderPenaltyAddHistory(a,c),s||(e+=this.finderPenaltyCountPatterns(c)*It),s=this.modules[i][l],a=1);e+=this.finderPenaltyTerminateAndCount(s,a,c)*It}for(let i=0;i<this.size;i++){let s=!1,a=0,c=[0,0,0,0,0,0,0];for(let l=0;l<this.size;l++)this.modules[l][i]===s?(a++,a===5?e+=lo:a>5&&e++):(this.finderPenaltyAddHistory(a,c),s||(e+=this.finderPenaltyCountPatterns(c)*It),s=this.modules[l][i],a=1);e+=this.finderPenaltyTerminateAndCount(s,a,c)*It}for(let i=0;i<this.size-1;i++)for(let s=0;s<this.size-1;s++){let a=this.modules[i][s];a===this.modules[i][s+1]&&a===this.modules[i+1][s]&&a===this.modules[i+1][s+1]&&(e+=Ns)}let n=0;for(let i of this.modules)n=i.reduce((s,a)=>s+(a?1:0),n);let r=this.size*this.size,o=Math.ceil(Math.abs(n*20-r*10)/r)-1;return e+=o*Is,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,n=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,r=[6];for(let o=this.size-7;r.length<e;o-=n)r.splice(1,0,o);return r}}finderPenaltyCountPatterns(e){let n=e[1],r=n>0&&e[2]===n&&e[3]===n*3&&e[4]===n&&e[5]===n;return(r&&e[0]>=n*4&&e[6]>=n?1:0)+(r&&e[6]>=n*4&&e[0]>=n?1:0)}finderPenaltyTerminateAndCount(e,n,r){return e&&(this.finderPenaltyAddHistory(n,r),n=0),n+=this.size,this.finderPenaltyAddHistory(n,r),this.finderPenaltyCountPatterns(r)}finderPenaltyAddHistory(e,n){n[0]===0&&(e+=this.size),n.pop(),n.unshift(e)}};function ue(t,e,n){if(e<0||e>31||t>>>e)throw new RangeError("Value out of range");for(let r=e-1;r>=0;r--)n.push(t>>>r&1)}function de(t,e){return(t>>>e&1)!==0}var tt=class{constructor(e,n,r){if(this.mode=e,this.numChars=n,this.bitData=r,n<0)throw new RangeError("Invalid argument");this.bitData=r.slice()}getData(){return this.bitData.slice()}},_s=[1,10,12,14],Os=[2,9,11,13],Ms=[4,8,16,16];function go(t,e){return t[Math.floor((e+7)/17)+1]}function bo(t){let e=[];for(let n of t)ue(n,8,e);return new tt(Ms,t.length,e)}function Hs(t){if(!yo(t))throw new RangeError("String contains non-numeric characters");let e=[];for(let n=0;n<t.length;){let r=Math.min(t.length-n,3);ue(Number.parseInt(t.substring(n,n+r),10),r*3+1,e),n+=r}return new tt(_s,t.length,e)}function zs(t){if(!wo(t))throw new RangeError("String contains unencodable characters in alphanumeric mode");let e=[],n;for(n=0;n+2<=t.length;n+=2){let r=Bn.indexOf(t.charAt(n))*45;r+=Bn.indexOf(t.charAt(n+1)),ue(r,11,e)}return n<t.length&&ue(Bn.indexOf(t.charAt(n)),6,e),new tt(Os,t.length,e)}function Us(t){return t===""?[]:yo(t)?[Hs(t)]:wo(t)?[zs(t)]:[bo($s(t))]}function yo(t){return Bs.test(t)}function wo(t){return Ps.test(t)}function Zs(t,e){let n=0;for(let r of t){let o=go(r.mode,e);if(r.numChars>=1<<o)return Number.POSITIVE_INFINITY;n+=4+o+r.bitData.length}return n}function $s(t){t=encodeURI(t);let e=[];for(let n=0;n<t.length;n++)t.charAt(n)!=="%"?e.push(t.charCodeAt(n)):(e.push(Number.parseInt(t.substring(n+1,n+3),16)),n+=2);return e}function Nn(t){if(t<_n||t>On)throw new RangeError("Version number out of range");let e=(16*t+128)*t+64;if(t>=2){let n=Math.floor(t/7)+2;e-=(25*n-10)*n-55,t>=7&&(e-=36)}return e}function _t(t,e){return Math.floor(Nn(t)/8)-po[e[0]][t]*mo[e[0]][t]}function Ds(t){if(t<1||t>255)throw new RangeError("Degree out of range");let e=[];for(let r=0;r<t-1;r++)e.push(0);e.push(1);let n=1;for(let r=0;r<t;r++){for(let o=0;o<e.length;o++)e[o]=In(e[o],n),o+1<e.length&&(e[o]^=e[o+1]);n=In(n,2)}return e}function qs(t,e){let n=e.map(r=>0);for(let r of t){let o=r^n.shift();n.push(0),e.forEach((i,s)=>n[s]^=In(i,o))}return n}function In(t,e){if(t>>>8||e>>>8)throw new RangeError("Byte out of range");let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(e>>>r&1)*t;return n}function Ws(t,e,n=1,r=40,o=-1,i=!0){if(!(_n<=n&&n<=r&&r<=On)||o<-1||o>7)throw new RangeError("Invalid value");let s,a;for(s=n;;s++){let u=_t(s,e)*8,h=Zs(t,s);if(h<=u){a=h;break}if(s>=r)throw new RangeError("Data too long")}for(let u of[uo,ho,fo])i&&a<=_t(s,u)*8&&(e=u);let c=[];for(let u of t){ue(u.mode[0],4,c),ue(u.numChars,go(u.mode,s),c);for(let h of u.getData())c.push(h)}let l=_t(s,e)*8;ue(0,Math.min(4,l-c.length),c),ue(0,(8-c.length%8)%8,c);for(let u=236;c.length<l;u^=253)ue(u,8,c);let f=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((u,h)=>f[h>>>3]|=u<<7-(h&7)),new Pn(s,e,f,o)}function xo(t,e){let{ecc:n="L",boostEcc:r=!1,minVersion:o=1,maxVersion:i=40,maskPattern:s=-1,border:a=1}=e||{},c=typeof t=="string"?Us(t):Array.isArray(t)?[bo(t)]:void 0;if(!c)throw new Error(`uqr only supports encoding string and binary data, but got: ${typeof t}`);let l=Ws(c,Cs[n],o,i,s,r),f=Vs({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},a);return e?.invert&&(f.data=f.data.map(u=>u.map(h=>!h))),e?.onEncoded?.(f),f}function Vs(t,e=1){if(!e)return t;let{size:n}=t,r=n+e*2;t.size=r,t.data.forEach(i=>{for(let s=0;s<e;s++)i.unshift(!1),i.push(!1)});for(let i=0;i<e;i++)t.data.unshift(Array.from({length:r},s=>!1)),t.data.push(Array.from({length:r},s=>!1));let o=Re.Border;t.types.forEach(i=>{for(let s=0;s<e;s++)i.unshift(o),i.push(o)});for(let i=0;i<e;i++)t.types.unshift(Array.from({length:r},s=>o)),t.types.push(Array.from({length:r},s=>o));return t}function Ot(t){let{data:e,size:n}=xo(t,{border:2}),r=e.flatMap((a,c)=>a.map((l,f)=>l?`M${f} ${c}h1v1h-1z`:"")).join(""),o="http://www.w3.org/2000/svg",i=document.createElementNS(o,"svg");i.setAttribute("viewBox",`0 0 ${n} ${n}`),i.setAttribute("shape-rendering","crispEdges");let s=document.createElementNS(o,"path");return s.setAttribute("d",r),i.append(s),i}var vo="anyzap.wallet",Mt=class{#e=d("div",{class:"invoice-amount"});#t=d("div",{class:"recipient-address"});#n=d("div",{class:"qr",onclick:()=>this.#u()});#r=d("button",{type:"button",class:"secondary-button",onclick:()=>this.#u()});#o=d("button",{type:"button",class:"secondary-button",onclick:()=>this.#p()});#i=d("select",{name:"wallet"});#s=d("a",{class:"primary-button"});#c=d("p",{class:"note",role:"status"});#a;#l;#d;element=d("div",{class:"invoice-view"},this.#e,this.#t,this.#n,this.#c,this.#r,this.#o,this.#i,this.#s);constructor(e,n){this.#a=e,this.#l=n,this.#n.setAttribute("aria-hidden","true"),this.#o.textContent=e.browserWallet,this.#s.textContent=e.openWallet;let r=[[e.defaultWallet,ur],...hr];this.#i.append(...r.map(([i,s])=>d("option",{value:s},i))),this.#i.setAttribute("aria-label",e.wallet);let o=js(vo);r.some(([,i])=>i===o)&&(this.#i.value=o),this.#i.addEventListener("change",()=>this.#h()),this.#s.addEventListener("click",()=>Fs(vo,this.#i.value))}show(e){this.#d=e,this.#e.textContent=`${at(e.msats)} sats`,this.#t.textContent=this.#a.payTo(e.payee),this.#n.replaceChildren(Ot(`lightning:${e.bolt11}`.toUpperCase())),this.#r.textContent=this.#a.copy,this.#c.textContent=this.#a.waiting,this.#o.hidden=!window.webln,this.#h(),window.webln&&this.#p()}clear(){this.#d=void 0}#h(){this.#s.href=this.#i.value+(this.#d?.bolt11??""),this.#s.target=this.#i.value.startsWith("https:")?"_blank":"",this.#s.rel="noopener noreferrer"}async#u(){if(this.#d){try{await navigator.clipboard.writeText(this.#d.bolt11),this.#r.textContent=this.#a.copied}catch{this.#r.textContent=this.#a.copyFailed}setTimeout(()=>this.#r.textContent=this.#a.copy,2e3)}}async#p(){let{webln:e}=window,n=this.#d;if(!(!e||!n||this.#o.disabled)){this.#o.disabled=!0;try{if(await e.enable(),n!==this.#d)return;await e.sendPayment(n.bolt11),n===this.#d&&this.#l()}catch{n===this.#d&&(this.#c.textContent=this.#a.browserWalletFailed)}finally{this.#o.disabled=!1}}}};function js(t){try{return localStorage.getItem(t)}catch{return null}}function Fs(t,e){try{localStorage.setItem(t,e)}catch{}}var Ks=/^(?:([\w.+-]+)@)?([\w_-]+(\.[\w_-]+)+)$/;var Eo;try{Eo=fetch}catch{}async function So(t){let e=t.match(Ks);if(!e)return null;let[,n="_",r]=e;try{let o=`https://${r}/.well-known/nostr.json?name=${n}`,i=await Eo(o,{redirect:"manual"});if(i.status!==200)throw Error("Wrong response code");let s=await i.json(),a=s.names[n];return a?{pubkey:a,relays:s.relays?.[a]}:null}catch{return null}}var To='data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="%23888">%0A    <path d="m560-120-57-57 144-143H200v-480h80v400h367L503-544l56-57 241 241-240 240Z" />%0A</svg>';var ko='data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="%23888">%0A    <path%0A        d="M440-280H280q-83 0-141.5-58.5T80-480q0-83 58.5-141.5T280-680h160v80H280q-50 0-85 35t-35 85q0 50 35 85t85 35h160v80ZM320-440v-80h320v80H320Zm200 160v-80h160q50 0 85-35t35-85q0-50-35-85t-85-35H520v-80h160q83 0 141.5 58.5T880-480q0 83-58.5 141.5T680-280H520Z" />%0A</svg>';var nt='data:image/svg+xml,<svg version="1.1" viewBox="0 0 206.33 206.33" xmlns="http://www.w3.org/2000/svg">%0A   <defs>%0A      <style>%0A         .cls-1 {%0A            fill: none;%0A         }%0A%0A         .cls-2 {%0A            fill: %23fff;%0A         }%0A%0A         .cls-3 {%0A            fill: %23666;%0A         }%0A      </style>%0A   </defs>%0A   <path class="cls-2"%0A      d="m206.33 134.39c0 20.71 0 31.07-3.53 42.22-4.43 12.17-14.02 21.76-26.19 26.19-11.15 3.53-21.5 3.53-42.22 3.53h-62.46c-20.71 0-31.06 0-42.21-3.53-12.17-4.43-21.76-14.02-26.19-26.19-3.53-11.15-3.53-21.5-3.53-42.22v-62.46c0-20.71 0-31.07 3.53-42.22 4.43-12.17 14.02-21.76 26.19-26.19 11.15-3.52 21.5-3.52 42.21-3.52h62.46c20.71 0 31.07 0 42.22 3.52 12.17 4.43 21.76 14.02 26.19 26.19 3.53 11.15 3.53 21.5 3.53 42.22z" />%0A   <path class="cls-3"%0A      d="m185.98 91.1v83.23c0 3.13-2.54 5.67-5.67 5.67h-68.04c-3.13 0-5.67-2.54-5.67-5.67v-15.5c0.31-19 2.32-37.2 6.54-45.48 2.53-4.98 6.7-7.69 11.49-9.14 9.05-2.72 24.93-0.86 31.67-1.18 0 0 20.36 0.81 20.36-10.72 0-9.28-9.1-8.55-9.1-8.55-10.03 0.26-17.67-0.42-22.62-2.37-8.29-3.26-8.57-9.24-8.6-11.24-0.41-23.1-34.47-25.87-64.48-20.14-32.81 6.24 0.36 53.27 0.36 116.05v8.38c-0.06 3.08-2.55 5.57-5.65 5.57h-33.69c-3.13 0-5.67-2.54-5.67-5.67v-143.95c0-3.13 2.54-5.67 5.67-5.67h31.67c3.13 0 5.67 2.54 5.67 5.67 0 4.65 5.23 7.24 9.01 4.53 11.39-8.16 26.01-12.51 42.37-12.51 36.65 0 64.36 21.36 64.36 68.69zm-60.84-16.89c0-6.7-5.43-12.13-12.13-12.13s-12.13 5.43-12.13 12.13 5.43 12.13 12.13 12.13 12.13-5.43 12.13-12.13z" />%0A</svg>';function we(t){let e=d("img",{class:"avatar",src:nt,alt:"",width:t,height:t,loading:"lazy",referrerPolicy:"no-referrer"});return e.addEventListener("error",()=>{e.src!==nt&&(e.src=nt)}),e}function xe(t,e){t.src=ct(e)??nt}var Js=1440*60,Ht=class{#e;#t=[];#n=d("li",{class:"list-end"});#r;#o;#i="";element=d("ul",{class:"dialog-zap-list",tabIndex:0},this.#n);constructor(e){this.#e=e,this.element.setAttribute("aria-label",e.text.received),this.#r=new IntersectionObserver(n=>{n.some(r=>r.isIntersecting)&&this.#c()},{root:this.element,rootMargin:"400px"}),e.signal.addEventListener("abort",()=>this.#r.disconnect())}start(){this.#c()}add(e){let n=this.#l(e),r=this.#t.findIndex(({receipt:o})=>o.createdAt<e.createdAt);r===-1&&(r=this.#t.length),this.element.insertBefore(n.element,this.#t[r]?.element??this.#n),this.#t.splice(r,0,n),this.#s(n),this.#n.classList.contains("empty")&&this.#a("nothing")}setPayee(e){this.#o=e,this.#t.forEach(n=>this.#s(n))}highlight(e){let n=this.#t.find(({receipt:{id:r}})=>r===e.id);n&&(n.element.classList.add("just-arrived"),n.element.scrollIntoView({block:"nearest"}))}#s({receipt:e,element:n,mark:r}){let o=!!(this.#o&&Ct(e,this.#o));r.hidden=o||this.#o===void 0;let i=e.msats/1e3;for(let[s,a]of Ge){let c=o&&this.#e.amountColors&&i>=s;n.classList.toggle(a,c&&!Ge.some(([l])=>l>s&&i>=l))}}async#c(){this.#r.unobserve(this.#n),this.#a("loading");let e=await this.#e.feed.loadMore().catch(n=>(this.#i=ke(n,this.#e.text),"failed"));this.#e.signal.aborted||(e==="more"?this.#r.observe(this.#n):e==="unreachable"?this.#a("unreachable"):e==="failed"?this.#a("failed"):this.#a(this.#t.length===0?"empty":"nothing"))}#a(e){let{text:n}=this.#e;this.#n.className=`list-end ${e}`,this.#n.hidden=e==="nothing";let r={loading:[d("div",{class:"loading-spinner",role:"img",label:n.loading})],nothing:[],failed:[d("div",{role:"alert"},this.#i)],empty:n.empty.map(o=>d("div",{},o)),unreachable:[d("div",{role:"alert"},n.unreachable),d("button",{type:"button",class:"secondary-button",onclick:()=>{this.#c()}},n.retry)]};this.#n.replaceChildren(...r[e])}#l(e){let{sender:n,comment:r,msats:o,createdAt:i}=e,{references:s,text:a,language:c}=this.#e,l=we(32),f=Date.now()/1e3-i<Js,u=d("div",{class:`sender-icon${f?" is-new":""}`}),h=d(n?"a":"span",{class:"sender-name"}),p=d("span",{class:"sender-id"});if(n){let I=`https://njump.me/${cr({pubkey:n})}`;Object.assign(h,{href:I,target:"_blank",rel:"noopener noreferrer"});let ee=Ro(I,l);ee.tabIndex=-1,ee.setAttribute("aria-hidden","true"),u.append(ee),this.#d(n,l,h,p)}else u.append(l),h.textContent=a.anonymousSender;let g=new Date(i*1e3),b=d("time",{dateTime:g.toISOString(),title:g.toLocaleString()},Dn(i,c)),k=d("span",{class:"unverified",title:a.unverifiedHint,hidden:!0},a.unverified),O=d("li",{class:"zap-list-item"},d("div",{class:`zap-sender${r?" with-comment":""}`},u,d("div",{class:"sender-info"},h,d("div",{class:"sender-details"},p,b,k)),d("div",{class:"zap-amount"},d("span",{class:"number"},fe(Math.floor(o/1e3)))," sats")),r?d("div",{class:"zap-details"},r):void 0),H=e.zappedAddress??e.zappedEventId;if(s&&H){let I;s.watch(H,({text:ee,url:Ae})=>{let he=d("div",{class:"zap-reference"},d("img",{src:To,alt:"",width:18,height:18}),d("div",{class:"reference-text"},ee),Ro(Ae,d("img",{src:ko,alt:a.openPost,width:20,height:20}),"reference-link"));I?I.replaceWith(he):O.append(he),I=he})}return{receipt:e,element:O,mark:k}}#d(e,n,r,o){let{profiles:i,relays:s,signal:a,text:c}=this.#e,l=et(W(e));o.textContent=l,r.classList.add("skeleton");let f=p=>{r.classList.remove("skeleton"),r.textContent=p??c.nameless},u,h=i.watch(e,p=>{f(p.name),xe(n,p.picture);let{nip05:g}=p;g!==u&&(u=g,o.textContent=l,Qs(g,e).then(b=>{b&&g===u&&(o.textContent=b)}))});a.addEventListener("abort",h),i.load(e,s).then(()=>{i.get(e)||f(void 0)})}};function Ro(t,e,n){return d("a",{href:t,target:"_blank",rel:"noopener noreferrer",class:n},e)}async function Qs(t,e){return t&&(await So(t).catch(()=>null))?.pubkey===e?t.replace(/^_@/,"@"):void 0}var zt=class{#e=we(56);#t=d("a",{class:"recipient-name skeleton",target:"_blank",rel:"noopener noreferrer"},"...");#n=d("div",{class:"recipient-address"});#r=Yt.map(e=>d("button",{type:"button",class:"preset",onclick:()=>this.#x(e)},fe(e)));#o=d("input",{type:"number",name:"amount",min:"1",step:"1",inputMode:"numeric"});#i=d("input",{type:"text",name:"comment",autocomplete:"off",maxLength:300});#s=d("input",{type:"checkbox",name:"anonymous"});#c=d("label",{class:"anonymous"},this.#s);#a=d("p",{role:"status"});#l=d("p",{class:"note",hidden:!0});#d=d("input",{type:"checkbox",name:"confirm"});#h=d("div",{class:"contact",hidden:!0});#u=d("p",{class:"error",role:"alert"});#p=d("button",{type:"submit",class:"primary-button",disabled:!0});#m;#w;#g=!1;#b=!1;element;constructor(e,n,r){this.#m=e;for(let[o,i]of[[this.#o,e.amount],[this.#i,e.comment]])o.placeholder=i,o.setAttribute("aria-label",i);this.#c.append(e.anonymous),this.#s.checked=n,this.#o.addEventListener("input",()=>this.#f()),this.#s.addEventListener("change",()=>this.#f()),this.#d.addEventListener("change",()=>this.#f()),this.element=d("form",{class:"send-view",noValidate:!0},d("div",{class:"recipient"},this.#e,d("div",{},this.#t,this.#n)),this.#h,d("div",{class:"presets"},...this.#r),this.#o,this.#i,d("div",{class:"public"},this.#a,this.#c),this.#l,this.#u,this.#p),this.element.addEventListener("submit",o=>{o.preventDefault();let i=this.#S();!i||this.#g||(this.#g=!0,this.#u.textContent="",this.#f(),r(i).finally(()=>{this.#g=!1,this.#f()}))}),this.refresh()}refresh(){this.#b=!!window.nostr,this.#c.hidden=!this.#b,this.#f()}reset(){this.#o.value="",this.#i.value="",this.#f()}setProfile(e,n){this.#t.href=`https://njump.me/${n}`,this.#t.classList.remove("skeleton"),this.#t.textContent=e.name??this.#m.nameless,xe(this.#e,e.picture)}setProvider(e){this.#w=e,this.#n.textContent=e?.label??"",e&&(this.#u.textContent=""),this.#f()}showSplit(e){this.#l.textContent=this.#m.split(e),this.#l.hidden=!1}askToConfirm(){let{contact:e,confirmContact:n}=this.#m;this.#h.replaceChildren(d("p",{},e),d("label",{class:"anonymous"},this.#d,n)),this.#h.hidden=!1,this.#f()}focus(){return window.matchMedia("(hover: hover) and (pointer: fine)").matches?(this.#o.focus(),!0):!1}showError(e){this.#t.classList.remove("skeleton"),this.#t.textContent==="..."&&(this.#t.textContent=""),this.#u.textContent=e}#x(e){this.#o.value=String(e),this.#f()}#S(){let e=this.#o.valueAsNumber,{minMsats:n,maxMsats:r}=this.#w??{minMsats:1e3,maxMsats:1/0};if(!Number.isInteger(e)||!Number.isSafeInteger(e*1e3)||e<1){this.showError(this.#m.wholeSats);return}if(e*1e3<n||e*1e3>r){let o=fe(Math.ceil(n/1e3)),i=fe(Math.floor(r/1e3));this.showError(this.#m.range(o,i));return}return{msats:e*1e3,comment:this.#i.value.trim(),anonymous:this.#y}}get#y(){return!this.#b||this.#s.checked}#f(){let e=this.#o.valueAsNumber;this.#r.forEach((f,u)=>{f.setAttribute("aria-pressed",String(Yt[u]===e))});let n=!this.#h.hidden&&!this.#d.checked;this.#p.disabled=this.#g||!this.#w||n,this.#p.classList.toggle("busy",this.#g);let{gettingInvoice:r,zapAmount:o,zap:i,publicNamed:s,publicAnonymous:a,noExtension:c}=this.#m,l=this.#y?a:s;this.#a.textContent=this.#b?l:`${c} ${l}`,this.#p.textContent=this.#g?r:e>0?o(fe(e)):i}};var De=class{#e=new AbortController;#t=d("div");#n;#r=d("button",{type:"button",class:"back-button"},"\u2190");#o=d("button",{type:"button",class:"primary-button"});#i=d("p",{class:"notice",role:"status"});#s;#c;#a;#l;#d;#h;#u;#p;#m;#w;#g=0;constructor(e,n){let{client:r,profiles:o}=se(),{signal:i}=this.#e,s=$e(e.lang),a=this.#c=ye(s),c=e.to?K(e.to):void 0,l=be(e.target),f=Ue(e.target,c),u=U(e.relays??[]);this.#a=u.length>0?u:J,this.#l=new Oe(r,f,this.#a,h=>{this.#R(h),n?.(h)}),this.#h=new Ht({feed:this.#l,profiles:o,relays:this.#a,references:l.type==="profile"?new Ze(r,this.#a,i):void 0,amountColors:e.amountColors??!0,text:a,language:s,signal:i}),this.#u=new zt(a,e.anonymous??!1,h=>this.#f(h)),this.#p=new Mt(a,()=>{this.#x("list"),this.#u.reset(),this.#S(a.sent),this.#v()}),this.#d=new ge({client:r,profiles:o,target:f,pubkey:c,relays:this.#a,force:!0,signal:i,listener:{onProfile:(h,p)=>this.#u.setProfile(h,W(p)),onProvider:(h,p)=>{this.#u.setProvider(h),this.#h.setPayee(h&&{pubkey:p,signer:h.nostrPubkey})},onSplit:h=>this.#u.showSplit(h),onContact:()=>this.#u.askToConfirm(),onError:h=>{this.#u.showError(ke(h,a)),this.#u.setProvider(void 0),this.#h.setPayee(null)}}}),this.#s={list:d("div",{class:"view"},this.#h.element,d("div",{class:"footer"},this.#o)),send:d("div",{class:"view"},this.#u.element),invoice:d("div",{class:"view"},this.#p.element)};for(let h of Object.values(this.#s))h.tabIndex=-1;this.#n=this.#b(e.heading,l,s),lt(this.#n,e.color),this.#x(e.view??"list"),document.body.append(this.#t),this.#n.showModal(),this.#v(),this.#h.start(),this.#l.listen()}close(){this.#n.close()}#b(e,{label:n,link:r},o){let i=e?.trim(),s=d("h2",{id:"title",class:`dialog-title${i?" custom-title":""}`},d("a",{href:r,target:"_blank",rel:"noopener noreferrer"},i||this.#c.titleTo(n))),a=d("button",{type:"button",class:"close-button"},"\u2715");a.setAttribute("aria-label",this.#c.close),this.#r.setAttribute("aria-label",this.#c.back),this.#o.textContent=`\u26A1 ${this.#c.zap}`;let c=d("dialog",{class:"dialog",lang:o},d("header",{},this.#r,s,a),this.#i,...Object.values(this.#s));c.setAttribute("aria-labelledby","title"),this.#t.attachShadow({mode:"open"}).append(d("style",{},Nt+co),c);let{signal:l}=this.#e;a.addEventListener("click",()=>this.close()),this.#r.addEventListener("click",()=>{this.#g++,this.#x(this.#s.invoice.hidden?"list":"send"),this.#v()}),this.#o.addEventListener("click",()=>{this.#d.retry(),this.#x("send"),this.#v()});let f=performance.now(),u=!1;c.addEventListener("pointerdown",p=>{u=p.target===c&&performance.now()-f>500}),c.addEventListener("click",p=>{p.target===c&&u&&this.close()}),c.addEventListener("close",()=>this.#T()),window.addEventListener("popstate",()=>this.close(),{signal:l});let h=0;return document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?h=Date.now():this.#l.listen({reconnect:Date.now()-h>3e3})},{signal:l}),c}#x(e){for(let[n,r]of Object.entries(this.#s))r.hidden=n!==e;this.#r.hidden=e==="list",e==="send"&&this.#u.refresh(),e!=="list"&&this.#S(""),e!=="invoice"&&this.#p.clear()}#S(e){this.#i.textContent=e}#y(e){this.#m=e,clearInterval(this.#w),this.#l.expectFrom(e?.recipient),e&&(this.#w=setInterval(()=>this.#l.listen(),1e4))}async#f({msats:e,comment:n,anonymous:r}){let o=++this.#g,i=()=>o!==this.#g||this.#e.signal.aborted;try{let{target:s,pubkey:a,provider:c}=await this.#d.settled();if(i())return;let l=Kr({target:s,recipient:a,kind:this.#d.event?.kind??s.kind,msats:e,comment:n,relays:this.#a,lnurl:c.lnurl}),f=r?Yr(l):await Gr(l);if(i())return;let u=await jr(c,f,e);if(i())return;this.#y({bolt11:u.toLowerCase(),providerKey:c.nostrPubkey,recipient:a}),this.#x("invoice"),this.#p.show({bolt11:u,msats:e,payee:c.label}),this.#v()}catch(s){i()||this.#u.showError(ke(s,this.#c))}}#R(e){this.#h.add(e);let n=this.#m;!n||e.invoice!==n.bolt11||e.signer!==n.providerKey||(this.#y(void 0),this.#x("list"),this.#u.reset(),this.#S(this.#c.arrived),this.#h.highlight(e),this.#v())}#v(){!this.#s.send.hidden&&this.#u.focus()||(this.#s.list.hidden?Object.values(this.#s).find(e=>!e.hidden)?.focus():this.#h.element.focus())}#T(){clearInterval(this.#w),this.#p.clear(),this.#e.abort(),this.#l.close(),this.#t.remove()}};var Ao=`/* Sits in somebody else's page, so it takes that page's font and text color. */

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
`;function Co(){customElements.get(ne)||customElements.define(ne,class extends HTMLElement{static observedAttributes=qn;#e;#t=!1;connectedCallback(){this.#n()}open(t){return this.#t&&this.#r(),this.#e?.open(t)}disconnectedCallback(){this.#n()}attributeChangedCallback(){this.#n()}#n(){this.#t||(this.#t=!0,queueMicrotask(()=>{this.#t&&this.#r()}))}#r(){if(this.#t=!1,this.#e?.close(),this.#e=void 0,!!this.isConnected)try{let t=this.shadowRoot??this.attachShadow({mode:"open"});this.#e=new Mn(this,t,dt(this))}catch(t){console.error("[anyzap]",t)}}})}var Mn=class{#e;#t;#n=new AbortController;#r;#o=[];#i=new Map;#s;#c;constructor(e,n,r){this.#e=r;let o=$e(r.lang);this.#t=ye(o);let i=U(r.relays??[]);this.#s=i.length>0?i:J,this.#r=d("button",{type:"button",class:"supporters",hidden:!0,onclick:()=>{this.open("list")}});let s=e.getAttribute("show")==="button",a=d("slot"),c=d("button",{type:"button",class:"zap-button",onclick:()=>{this.open(s?r.view:"send")}},a),l=d("span",{},`\u26A1 ${this.#t.zap}`),f=()=>l.hidden=!!e.textContent?.trim();a.addEventListener("slotchange",f),f(),c.append(l);let u=d("div",{class:"row",lang:o},this.#r,c);if(lt(u,r.color),n.replaceChildren(d("style",{},Nt+Ao),u),s)return;let h=new IntersectionObserver(p=>{p.some(g=>g.isIntersecting)&&(h.disconnect(),this.#a())},{rootMargin:"200px"});h.observe(e),this.#n.signal.addEventListener("abort",()=>h.disconnect())}close(){this.#n.abort()}open(e=this.#e.view){return new De({...this.#e,view:e},n=>this.#l(n))}#a(){let{client:e,profiles:n}=se(),{signal:r}=this.#n,{target:o,to:i}=this.#e,s=i?K(i):void 0,a=Ue(o,s);new ge({client:e,profiles:n,target:a,pubkey:s,relays:this.#s,force:!1,signal:r,listener:{onProvider:(l,f)=>{l&&(this.#c={pubkey:f,signer:l.nostrPubkey},this.#d())}}});let c=new Oe(e,a,this.#s,l=>this.#l(l));r.addEventListener("abort",()=>c.close()),c.loadMore().catch(()=>{})}#l(e){this.#n.signal.aborted||this.#o.some(({id:n})=>n===e.id)||(this.#o.push(e),this.#o.sort((n,r)=>r.createdAt-n.createdAt),this.#d())}#d(){let e=this.#c,n=e?this.#o.filter(r=>Ct(r,e)):[];this.#r.replaceChildren(...n.slice(0,10).map(r=>this.#h(r)),...n.length>10?[d("span",{class:"more"},"\u2026")]:[],d("span",{class:"hint"},this.#t.openList)),this.#r.hidden=n.length===0}#h(e){let n=this.#i.get(e.id);if(n)return n;let{sender:r,msats:o}=e,i=we(24),s=this.#e.amountColors===!1?void 0:Ge.find(([l])=>o/1e3>=l)?.[1],a=d("span",{class:`chip ${s??""}`},i,`${at(o)} sats`),c=l=>{i.alt=l,a.title=l};if(c(this.#t.anonymousSender),r){c(this.#t.nameless);let{profiles:l}=se(),f=l.watch(r,u=>{c(u.name??this.#t.nameless),xe(i,u.picture)});this.#n.signal.addEventListener("abort",f),l.load(r,this.#s)}return this.#i.set(e.id,a),a}};var Bo=Symbol.for("anyzap");function oa(t){return new De(t)}function ia(t){let e=t.composedPath().find(n=>n instanceof Element&&Wn(n));if(e)try{oa(dt(e)),t.preventDefault()}catch(n){console.error("[anyzap]",n)}}function sa(){if(typeof document>"u")return;let t=document;t[Bo]||(t[Bo]=!0,document.addEventListener("click",ia,{capture:!0}),Co())}sa();var aa=/(?:npub|nprofile|note|nevent|naddr)1[02-9ac-hj-np-z]{20,}/i,Po=String.raw`(?:[\p{L}\p{N}-]+\.)+[\p{L}\p{N}-]{2,}(?::\d+)?`,ca=new RegExp(`^${Po}(?:[/?#]\\S*)?$`,"u"),la=new RegExp(`^([\\w.+-]+)@(${Po})$`,"u");function No(t){let e=t.trim();if(/(?:nsec|ncryptsec)1/i.test(e))return"secret";let n=/^https?:/i.test(e)?e:ca.test(e)?`https://${e}`:void 0;if(n){let i=Ut(n);if(!i)return"unknown";let s=e.match(aa)?.[0],a=s&&Ut(s);if(a)return{...a,other:i};let c=new URL(n),l=c.pathname==="/"&&!c.search?Ut(`wss://${c.host}`):void 0;return{...i,other:l}}let[,r,o]=e.match(la)??[];return r&&o?{name:r,domain:o}:Ut(e)??"unknown"}function Ut(t){try{let{type:e}=be(t);return{id:t.replace(/^nostr:/i,""),type:e}}catch{return}}async function Io(t,e,n){let r=new URL(`https://${e}/.well-known/nostr.json`);r.searchParams.set("name",t.toLowerCase());try{let o=await fetch(r,{signal:n,credentials:"omit"}),{names:i}=await o.json(),s=i?.[t.toLowerCase()]??i?.[t];return typeof s=="string"&&/^[0-9a-f]{64}$/i.test(s)?s.toLowerCase():void 0}catch{return}}var da=300,ua=[0,300,1e3,3e3],rt=class{#e;#t;#n;#r=d("span",{class:"need",hidden:!0});#o=d("span");#i=d("button",{type:"button",class:"link-button",hidden:!0});element;#s;#c;constructor(e){this.#e=e;let{text:n,label:r,placeholder:o}=e;this.#t=d("input",{type:"text",placeholder:o,autocomplete:"off",autocapitalize:"off",spellcheck:!1}),this.#n=d("button",{type:"button",hidden:!0,onclick:()=>this.#a()},n.mine),this.element=d("div",{class:"field"},d("label",{},d("span",{class:"field-label"},r,this.#r),this.#t),this.#n,d("p",{class:"status",role:"status"},this.#o," ",this.#i)),this.#t.addEventListener("input",()=>{clearTimeout(this.#s),this.#s=setTimeout(()=>this.#d(),da)});for(let i of ua)setTimeout(()=>this.#n.hidden=!window.nostr?.getPublicKey,i)}setNeed(e){let{needed:n,optional:r}=this.#e.text;this.#r.hidden=e===void 0,this.#r.textContent=e?n:r,this.#r.classList.toggle("is-needed",e===!0),this.#t.setAttribute("aria-required",String(e===!0))}get value(){return this.#t.value}set(e){this.#t.value=e,this.#d()}async#a(){try{this.set(W(await window.nostr.getPublicKey()))}catch{this.#l(this.#e.text.noKey,"bad")}}#l(e,n=""){this.#o.textContent=e,this.#o.className=n,this.#i.hidden=!0}#d(){clearTimeout(this.#s),this.#c?.abort();let{text:e,accountsOnly:n,onRead:r}=this.#e;if(!this.#t.value.trim()){this.#l(""),r(void 0);return}let o=No(this.#t.value);o==="secret"?(this.#t.value="",this.#l(e.secret,"bad"),r(void 0)):o==="unknown"?(this.#l(n?e.notAccount:e.unknown,"bad"),r(void 0)):"name"in o?this.#h(o.name,o.domain):this.#u(o,o.other)}async#h(e,n){let{text:r,onRead:o}=this.#e,{signal:i}=this.#c=new AbortController;this.#l(r.looking),o(void 0);let s=await Io(e,n,i);i.aborted||(s?this.#u({id:W(s),type:"profile"}):this.#l(r.nameNotFound,"bad"))}#u(e,n){let{text:r,accountsOnly:o,onRead:i}=this.#e;if(o){if(e.type!=="profile"){this.#l(r.notAccount,"bad"),i(void 0);return}this.#l(""),i({...e,id:W(K(e.id))});return}this.#l(r.recognized[e.type],"good"),n&&(this.#i.textContent=r.readAs[n.type],this.#i.onclick=()=>this.#u(n,e),this.#i.hidden=!1),i(e)}};var ha=3,qe=class{#e;#t;#n=we(48);#r=d("a",{class:"person-name",target:"_blank",rel:"noopener noreferrer"});#o=d("div",{class:"person-id"});#i=d("div",{class:"person-id"});#s=d("div",{class:"person",hidden:!0},this.#n,d("div",{},this.#r,this.#i,this.#o));#c=d("p",{class:"status",role:"status"});element=d("div",{},this.#s,this.#c);#a;constructor(e,n){this.#e=e,this.#t=n}say(e){this.#a?.abort(),this.#s.hidden=!0,this.#l("",e)}check(e,n,r,o={}){this.#a?.abort();let i=this.#a=new AbortController,{signal:s}=i,{client:a,profiles:c}=se(),l=n?K(n):void 0,f;this.#s.hidden=!0,this.#i.textContent="",this.#l("",this.#e.checking),new ge({client:a,profiles:c,target:Ue(e,l),pubkey:l,relays:r.length>0?r:J,force:!0,signal:s,listener:{onProfile:(u,h)=>{let p=W(h);this.#r.textContent=u.name??this.#t.nameless,this.#r.href=`https://njump.me/${p}`,this.#o.textContent=et(p),xe(this.#n,u.picture),this.#s.hidden=!1,f!==h&&(f=h,o.onFound?.(h))},onProvider:u=>{this.#i.textContent=u?.label??"",u?this.#l("good",this.#e.ready):this.#l("",this.#e.checking)},onContact:()=>o.onContact?.(),onError:u=>{let{notReady:h,fixAddress:p}=this.#e,g=u instanceof B&&["noAddress","zapsUnsupported"].includes(u.code);this.#l("bad",[h,ke(u,this.#t),g?p:""].join(" ")),u instanceof B&&["noRelayContact","relayUnreachable"].includes(u.code)&&o.onNobody?.()}}})}#l(e,n){this.#c.className=`status ${e}`,this.#c.textContent=n}};async function _o(t,e){let n;await se().client.collect(U([...bt,...J]),{kinds:[10002],authors:[t]},o=>{me(o,n)&&(n=o)},{timeoutMs:8e3,signal:e});let r=(n?ro(n):[]).filter(o=>!J.includes(o));return r.length>0?[...J,...r.slice(0,ha)]:[]}var fa=8,pa="https://cdn.jsdelivr.net/npm/anyzap@1";function ot(t){let{id:e,npub:n,relays:r,color:o,perPage:i,supporters:s}=t;return{target:i?"page":e,...n&&{to:n},...r.length>0&&{relays:r.join(",")},...!s&&{show:"button"},...o&&{color:o}}}function Mo(t){return[`<any-zap
${Object.entries(ot(t)).map(([n,r])=>`  ${n}="${Oo(r)}"`).join(`
`)}>${Oo(t.label)}</any-zap>`,`<script src="${pa}" async><\/script>`].join(`
`)}var Oo=t=>t.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function Ho(t,{id:e,npub:n,relays:r,color:o}){let i=new URLSearchParams({target:e});n&&i.set("to",n),r.length>0&&i.set("relays",r.join(",")),o&&i.set("color",o.slice(1));let s=new URL(t);return s.hash=i.toString().replaceAll("%3A",":").replaceAll("%2F","/").replaceAll("%2C",","),s.href}function zo(t){let e=new URLSearchParams(t.replace(/^#/,"")),n=e.get("target")??"",r=e.get("to")??void 0;try{let{type:i}=be(n);if(r===void 0&&i==="page")return;r!==void 0&&K(r)}catch{return}let o=e.get("color")??"";return{id:n,npub:r,relays:U((e.get("relays")??"").split(","),{publicOnly:!0}).slice(0,fa),color:/^[0-9a-f]{6}$/i.test(o)?`#${o}`:void 0}}var ma={otherLanguage:"English",tagline:"Zap\u3092\u53D7\u3051\u53D6\u3063\u3066\u3001\u5FDC\u63F4\u3057\u3066\u304F\u308C\u305F\u4EBA\u3082\u898B\u305B\u3089\u308C\u308B\u30A6\u30A3\u30B8\u30A7\u30C3\u30C8\u3002\u753B\u9762\u3067\u9078\u3076\u3060\u3051\u3067\u3001\u30B5\u30A4\u30C8\u306B\u8CBC\u308B\u30B3\u30FC\u30C9\u304B\u30EA\u30F3\u30AF\u304C\u3067\u304D\u307E\u3059\u3002\u30ED\u30B0\u30A4\u30F3\u3082\u3001Nostr\u3078\u306E\u6295\u7A3F\u3082\u8981\u308A\u307E\u305B\u3093\u3002",source:"GitHub\u3067\u898B\u308B",readme:"\u8A73\u3057\u3044\u4F7F\u3044\u65B9",what:"1. \u4F55\u3078\u306EZap\u3092\u53D7\u3051\u53D6\u308A\u307E\u3059\u304B\uFF1F",whatHint:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3001\u6295\u7A3F\u3001\u8A18\u4E8B\u3001Web\u30DA\u30FC\u30B8\u3001\u30EA\u30EC\u30FC\u306E\u3069\u308C\u3067\u3082\u3001ID\u304BURL\u3092\u305D\u306E\u307E\u307E\u8CBC\u3063\u3066\u304F\u3060\u3055\u3044\u3002",whatLabel:"\u5BFE\u8C61\u306EID\u304BURL",mine:"\u81EA\u5206\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u4F7F\u3046",noKey:"\u62E1\u5F35\u6A5F\u80FD\u304B\u3089\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u8AAD\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002",recognized:{profile:"Nostr\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002",event:"Nostr\u306E\u6295\u7A3F\u3067\u3059\u3002",address:"Nostr\u306E\u8A18\u4E8B\u306A\u3069\u3067\u3059\u3002",page:"Web\u30DA\u30FC\u30B8\u3067\u3059\u3002",relay:"Nostr\u306E\u30EA\u30EC\u30FC\u3067\u3059\u3002"},readAs:{profile:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3068\u3057\u3066\u6271\u3046",event:"\u6295\u7A3F\u3068\u3057\u3066\u6271\u3046",address:"\u8A18\u4E8B\u3068\u3057\u3066\u6271\u3046",page:"Web\u30DA\u30FC\u30B8\u3068\u3057\u3066\u6271\u3046",relay:"\u30EA\u30EC\u30FC\u3068\u3057\u3066\u6271\u3046"},looking:"\u540D\u524D\u3092\u8ABF\u3079\u3066\u3044\u307E\u3059...",nameNotFound:"\u3053\u306E\u540D\u524D\u306ENostr\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002npub\u3092\u8CBC\u3063\u3066\u307F\u3066\u304F\u3060\u3055\u3044\u3002",unknown:"\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002npub\u3001note\u3001nevent\u3001naddr\u3001Web\u30DA\u30FC\u30B8\u3084\u30EA\u30EC\u30FC\u306E\u30A2\u30C9\u30EC\u30B9\u3092\u8CBC\u308C\u307E\u3059\u3002",secret:"\u305D\u308C\u306F\u79D8\u5BC6\u9375\u3067\u3059\u3002\u5165\u529B\u6B04\u304B\u3089\u6D88\u3057\u307E\u3057\u305F\u3002\u3069\u3053\u306B\u3082\u9001\u3063\u3066\u3044\u307E\u305B\u3093\u304C\u3001\u79D8\u5BC6\u9375\u306F\u3069\u306E\u30B5\u30A4\u30C8\u306B\u3082\u8CBC\u3089\u306A\u3044\u3067\u304F\u3060\u3055\u3044\u3002\u4F7F\u3046\u306E\u306Fnpub\u3067\u59CB\u307E\u308B\u516C\u958B\u9375\u3067\u3059\u3002",scope:"Zap\u3092\u3069\u3046\u6570\u3048\u307E\u3059\u304B\uFF1F",wholeAccount:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u5B9B\u3066\u3092\u5168\u90E8\u307E\u3068\u3081\u308B",thisPage:"\u3053\u306E\u30DA\u30FC\u30B8\u3060\u3051",eachPage:"\u30B3\u30FC\u30C9\u3092\u8CBC\u3063\u305F\u30DA\u30FC\u30B8\u3054\u3068\u306B\u5206\u3051\u308B",eachPageHint:"\u30D6\u30ED\u30B0\u306E\u30C6\u30F3\u30D7\u30EC\u30FC\u30C8\u306B1\u56DE\u8CBC\u308C\u3070\u3001\u8A18\u4E8B\u3054\u3068\u306B\u96C6\u307E\u308A\u307E\u3059\u3002",who:"2. \u3060\u308C\u304C\u53D7\u3051\u53D6\u308A\u307E\u3059\u304B\uFF1F",whoStart:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3084\u6295\u7A3F\u3078\u306EZap\u306A\u3089\u3001\u7A7A\u306E\u307E\u307E\u3067\u6301\u3061\u4E3B\u306B\u5C4A\u304D\u307E\u3059\u3002Web\u30DA\u30FC\u30B8\u306E\u5834\u5408\u306F\u5FC5\u305A\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoOwner:"\u7A7A\u306E\u307E\u307E\u306A\u3089\u3001\u5BFE\u8C61\u306E\u6301\u3061\u4E3B\u306B\u5C4A\u304D\u307E\u3059\u3002\u5225\u306E\u4EBA\u304C\u53D7\u3051\u53D6\u308B\u3068\u304D\u3060\u3051\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoNeeded:"\u3053\u306E\u30DA\u30FC\u30B8\u3078\u306EZap\u3092\u53D7\u3051\u53D6\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoRelay:"\u7A7A\u306E\u307E\u307E\u306A\u3089\u3001\u30EA\u30EC\u30FC\u304C\u516C\u958B\u3057\u3066\u3044\u308B\u9023\u7D61\u5148\u304C\u5019\u88DC\u306B\u306A\u308A\u307E\u3059\u3002",relayNobody:"\u30EA\u30EC\u30FC\u304B\u3089\u306F\u7BA1\u7406\u8005\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u5206\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002Zap\u3092\u53D7\u3051\u53D6\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoLabel:"\u53D7\u3051\u53D6\u308B\u4EBA\u306E\u516C\u958B\u9375\uFF08npub\uFF09",needed:"\u5FC5\u9808",optional:"\u4EFB\u610F",notAccount:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002npub\u304B\u3001\u540D\u524D@\u30C9\u30E1\u30A4\u30F3\u306E\u5F62\u3067\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",checking:"Zap\u3092\u53D7\u3051\u53D6\u308C\u308B\u304B\u78BA\u8A8D\u3057\u3066\u3044\u307E\u3059...",ready:"Zap\u3092\u53D7\u3051\u53D6\u308C\u307E\u3059\u3002",notReady:"\u3053\u306E\u307E\u307E\u3067\u306FZap\u3092\u53D7\u3051\u53D6\u308C\u307E\u305B\u3093\u3002",fixAddress:"Nostr\u306E\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u306B\u3001Zap\u306B\u5BFE\u5FDC\u3057\u305FLightning\u30A2\u30C9\u30EC\u30B9\u3092\u8A2D\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002",contact:"\u30EA\u30EC\u30FC\u304C\u9023\u7D61\u5148\u3068\u3057\u3066\u516C\u958B\u3057\u3066\u3044\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002\u53D7\u53D6\u4EBA\u306B\u3057\u306A\u3044\u5834\u5408\u3001\u9001\u308B\u4EBA\u306B\u6BCE\u56DE\u78BA\u8A8D\u3057\u3066\u3082\u3089\u3044\u307E\u3059\u3002",adopt:"\u3053\u306E\u4EBA\u3092\u53D7\u53D6\u4EBA\u306B\u3059\u308B",look:"3. \u898B\u305F\u76EE",withSupporters:"\u5FDC\u63F4\u3057\u305F\u4EBA\u3068\u30DC\u30BF\u30F3",buttonOnly:"\u30DC\u30BF\u30F3\u3060\u3051",label:"\u30DC\u30BF\u30F3\u306E\u6587\u5B57",color:"\u8272",standard:"\u5143\u306B\u623B\u3059",preview:"\u30D7\u30EC\u30D3\u30E5\u30FC",previewWaiting:"\u4E0A\u306E2\u3064\u304C\u6C7A\u307E\u308B\u3068\u3001\u3053\u3053\u3067\u52D5\u304D\u3092\u8A66\u305B\u307E\u3059\u3002",resultWaiting:"\u5BFE\u8C61\u3068\u53D7\u3051\u53D6\u308B\u4EBA\u304C\u6C7A\u307E\u308B\u3068\u3001\u3053\u3053\u306B\u30B3\u30FC\u30C9\u3068\u30EA\u30F3\u30AF\u304C\u51FA\u307E\u3059\u3002",previewHint:"\u672C\u7269\u306E\u30A6\u30A3\u30B8\u30A7\u30C3\u30C8\u3067\u3059\u3002\u652F\u6255\u3046\u3068\u5B9F\u969B\u306B\u5C4A\u304D\u307E\u3059\u3002",previewScope:"\u30D7\u30EC\u30D3\u30E5\u30FC\u3068\u30EA\u30F3\u30AF\u306F\u3001\u4E0A\u3067\u5165\u308C\u305F\u3082\u306E\u5B9B\u3066\u306EZap\u3092\u8868\u793A\u3057\u307E\u3059\u3002",code:"\u30B5\u30A4\u30C8\u306B\u8CBC\u308B",codeHint:"HTML\u3092\u8CBC\u308C\u308B\u5834\u6240\u306B\u3001\u3053\u306E\u307E\u307E1\u56DE\u8CBC\u3063\u3066\u304F\u3060\u3055\u3044\u3002",copy:"\u30B3\u30D4\u30FC",copied:"\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F",copyFailed:"\u30B3\u30D4\u30FC\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F",link:"\u30EA\u30F3\u30AF\u304BQR\u3067\u914D\u308B",linkHint:"\u30B5\u30A4\u30C8\u304C\u306A\u304F\u3066\u3082\u4F7F\u3048\u307E\u3059\u3002\u958B\u304F\u3068Zap\u3092\u9001\u308C\u307E\u3059\u3002\u30EA\u30F3\u30AF\u3067\u958B\u304F\u753B\u9762\u306B\u30DC\u30BF\u30F3\u306E\u6587\u5B57\u306F\u5165\u308A\u307E\u305B\u3093\u3002",openLink:"\u958B\u304F",saveQr:"QR\u3092\u753B\u50CF\u3067\u4FDD\u5B58",linkLabel:"\u30EA\u30F3\u30AF",based:"\u9001\u308B\u90E8\u5206\u306FSamSamskies\u3055\u3093\u306Enostr-zap\u3092\u3082\u3068\u306B\u3057\u3066\u3044\u307E\u3059\u3002",by:"\u4F5C\u3063\u305F\u4EBA:",sponsor:"\u26A1 \u4F5C\u8005\u3092\u5FDC\u63F4\u3059\u308B",zapFor:"Zap\u306E\u5B9B\u5148",recipient:"\u53D7\u3051\u53D6\u308B\u4EBA",chosen:"\u53D7\u3051\u53D6\u308B\u4EBA\u306F\u3001\u3053\u306E\u30EA\u30F3\u30AF\u3092\u4F5C\u3063\u305F\u4EBA\u304C\u6C7A\u3081\u3066\u3044\u307E\u3059\u3002\u5B9B\u5148\u306E\u6301\u3061\u4E3B\u3068\u306F\u9650\u3089\u306A\u3044\u306E\u3067\u3001\u9001\u308B\u524D\u306B\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",badLink:"\u3053\u306E\u30EA\u30F3\u30AF\u306F\u6B63\u3057\u304F\u306A\u3044\u304B\u3001\u9014\u4E2D\u3067\u5207\u308C\u3066\u3044\u307E\u3059\u3002\u9001\u3063\u3066\u304F\u308C\u305F\u4EBA\u306B\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",makeYours:"\u81EA\u5206\u306E\u30EA\u30F3\u30AF\u3092\u4F5C\u308B"},ga={otherLanguage:"\u65E5\u672C\u8A9E",tagline:"Receive Zaps, and show who supported you. Choose on this page, and get code for your site or a link to share. There is nothing to sign in to, and nothing to publish on Nostr.",source:"View on GitHub",readme:"Documentation",what:"1. What should people zap?",whatHint:"An account, a post, an article, a web page or a relay. Paste its ID or address as it is.",whatLabel:"ID or address of the target",mine:"Use my account",noKey:"Couldn't read your account from the extension.",recognized:{profile:"This is a Nostr account.",event:"This is a Nostr post.",address:"This is an article or the like on Nostr.",page:"This is a web page.",relay:"This is a Nostr relay."},readAs:{profile:"Use the account instead",event:"Use the post instead",address:"Use the article instead",page:"Use the web page instead",relay:"Use it as a relay instead"},looking:"Looking up the name...",nameNotFound:"Couldn't find a Nostr account with this name. Try pasting the npub.",unknown:"Couldn't read this. You can paste an npub, note, nevent or naddr, or the address of a web page or relay.",secret:"That is a secret key. It was removed from the field and sent nowhere, but never paste it into any site. What you need is the public key, which starts with npub.",scope:"How should Zaps be counted?",wholeAccount:"Everything sent to this account",thisPage:"For this page only",eachPage:"Separately for each page that has the code",eachPageHint:"Paste it once into your blog's template, and every article collects its own Zaps.",who:"2. Who receives the Zaps?",whoStart:"Leave this empty for an account or a post, and its owner receives the Zaps. A web page always needs it.",whoOwner:"Leave this empty, and the owner receives the Zaps. Fill it in only if somebody else should.",whoNeeded:"Enter the account that receives the Zaps for this page.",whoRelay:"If this stays empty, the contact that the relay names is suggested.",relayNobody:"The relay doesn't say who runs it. Enter the account that receives the Zaps.",whoLabel:"Public key of the recipient (npub)",needed:"Required",optional:"Optional",notAccount:"This isn't an account. Enter an npub, or a name like name@domain.",checking:"Checking whether Zaps can be received...",ready:"Ready to receive Zaps.",notReady:"Zaps can't be received yet.",fixAddress:"Add a Lightning address that supports Zaps to the Nostr profile.",contact:"The relay names this account as its contact. Unless you make it the recipient, everyone who sends a Zap has to confirm it.",adopt:"Make this the recipient",look:"3. Appearance",withSupporters:"Supporters and button",buttonOnly:"Button only",label:"Text of the button",color:"Color",standard:"Reset",preview:"Preview",previewWaiting:"You can try it here once the two steps above are done.",resultWaiting:"The code and the link appear here once the target and the recipient are set.",previewHint:"This is the real widget. A payment really arrives.",previewScope:"The preview and the link show Zaps for what you entered above.",code:"Put it on a site",codeHint:"Paste this once, anywhere that takes HTML.",copy:"Copy",copied:"Copied!",copyFailed:"Couldn't copy",link:"Share a link or QR code",linkHint:"Works without a site. It opens a page to send a Zap, without the text of the button.",openLink:"Open",saveQr:"Save the QR code",linkLabel:"Link",based:"The sending part is based on nostr-zap by SamSamskies.",by:"Created by",sponsor:"\u26A1 Support the author",zapFor:"Zap for",recipient:"Who receives it",chosen:"Whoever made this link chose the recipient. That may not be the owner of what you are zapping, so check before you send.",badLink:"This link isn't valid, or a part of it is missing. Ask whoever sent it to you.",makeYours:"Make your own link"},We=t=>({en:ga,ja:ma})[t];var Uo="#7f00ff",ba=300,ya=2e3,ve=1024,Zt=class{#e;#t;#n;#r;#o;#i=d("fieldset",{hidden:!0});#s=d("div",{class:"note",hidden:!0});#c=d("p",{class:"hint"});#a=d("input",{type:"color",value:Uo});#l=d("input",{type:"text",placeholder:"\u26A1 Zap",maxLength:60});#d;#h;#u;#p=d("div",{class:"stage"});#m;#w;#g=d("code");#b;#x=d("a",{class:"button",target:"_blank",rel:"noopener"});#S=d("div",{class:"qr"});element;#y;#f;#R=!1;#v=!1;#T=!1;#C=!0;#k;#A=[];#B="";#L;#P;constructor(e,n){let r=this.#e=We(e);this.#t=n,this.#u=e,this.#n=new qe(r,ye(e)),this.#b=d("input",{type:"text",readOnly:!0,label:r.linkLabel}),this.#r=new rt({text:r,label:r.whatLabel,placeholder:"npub1... / https://... / wss://...",onRead:o=>{this.#y=o,this.#T=!1,this.#v=!1,this.#z(),this.#E()}}),this.#o=new rt({text:r,label:r.whoLabel,placeholder:"npub1...",accountsOnly:!0,onRead:o=>{this.#f=o?.id,this.#R=!o&&this.#o.value.trim()!=="",this.#E()}}),this.#w=d("p",{class:"hint",hidden:!0},r.previewScope),this.#m=d("p",{class:"hint"}),this.#d=d("p",{class:"hint"},r.resultWaiting),this.#h=this.#H(),this.element=d("div",{class:"setup"},d("div",{class:"steps"},d("section",{},d("h2",{},r.what),d("p",{class:"hint"},r.whatHint),this.#r.element,this.#i),d("section",{},d("h2",{},r.who),this.#c,this.#o.element,this.#n.element,this.#s),this.#M()),d("div",{class:"results"},this.#d,this.#h)),this.#E()}restore(e){this.#l.value=e.#l.value,this.#a.value=e.#a.value,this.#k=e.#k,this.#r.set(e.#r.value),this.#o.set(e.#o.value);for(let n of["kind","scope"]){let r=i=>[...i.element.querySelectorAll(`input[name="${n}"]`)],o=r(this)[r(e).findIndex(({checked:i})=>i)];o&&(o.checked=!0,o.dispatchEvent(new Event("change")))}e.#L?.abort(),e.#n.say("")}#M(){let{look:e,withSupporters:n,buttonOnly:r,label:o,color:i,standard:s,preview:a}=this.#e,c=Zo("kind",[[n,!0],[r,!1]],!0,f=>{this.#C=f,this.#E()});this.#l.addEventListener("input",()=>this.#E()),this.#a.addEventListener("input",()=>{this.#k=this.#a.value,this.#E()});let l=()=>{this.#a.value=Uo,this.#k=void 0,this.#E()};return d("section",{},d("h2",{},e),...c,d("label",{class:"row"},d("span",{},o),this.#l),d("div",{class:"row"},d("label",{},d("span",{},i),this.#a),d("button",{type:"button",class:"link-button",onclick:l},s)),d("h3",{},a),this.#p,this.#m,this.#w)}#H(){let e=this.#e;return this.#b.addEventListener("focus",()=>this.#b.select()),this.#x.textContent=e.openLink,d("div",{hidden:!0},d("section",{},d("h2",{},e.code),d("p",{class:"hint"},e.codeHint),d("pre",{tabIndex:0},this.#g),this.#N("main-button",()=>this.#g.textContent??"")),d("section",{},d("h2",{},e.link),d("p",{class:"hint"},e.linkHint),d("div",{class:"field-row"},this.#b,this.#x),this.#N("main-button",()=>this.#b.value),this.#S,d("button",{type:"button",onclick:()=>this.#W()},e.saveQr)))}#N(e,n){let{copy:r,copied:o,copyFailed:i}=this.#e,s=d("button",{type:"button",class:e},r);return s.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(n()),s.textContent=o}catch{s.textContent=i}setTimeout(()=>s.textContent=r,ya)}),s}#z(){let{scope:e,wholeAccount:n,thisPage:r,eachPage:o,eachPageHint:i}=this.#e,s=this.#y?.type;if(this.#i.hidden=s!=="profile"&&s!=="page",this.#i.hidden)return;let a=[[s==="page"?r:n,!1],[o,!0]];this.#i.replaceChildren(d("legend",{},e),...Zo("scope",a,this.#T,c=>{this.#T=c,this.#E()}),d("p",{class:"hint"},i))}get#I(){return!this.#R&&(this.#f!==void 0||!this.#_)}get#_(){return this.#v||this.#y?.type==="page"}get#U(){let e=this.#y;if(!e||!this.#I)return;let n=this.#T&&e.type==="profile"?W(K(e.id)):void 0;return{id:e.id,npub:this.#f??n,relays:this.#A,color:this.#k,perPage:this.#T,supporters:this.#C,label:this.#l.value.trim()}}#E(){this.#o.setNeed(this.#y&&this.#_),this.#c.textContent=this.#Z(),this.#D();let e=this.#U;if(this.#d.hidden=e!==void 0,this.#h.hidden=e===void 0,clearTimeout(this.#P),this.#p.hidden=e===void 0,this.#m.textContent=e?this.#e.previewHint:this.#e.previewWaiting,!e){this.#w.hidden=!0,this.#p.replaceChildren();return}this.#w.hidden=!e.perPage,this.#g.textContent=Mo(e);let n=Ho(this.#t,this.#O(e));n!==this.#b.value&&(this.#b.value=n,this.#x.href=n,this.#S.replaceChildren(Ot(n))),this.#P=setTimeout(()=>this.#$(e),ba)}#Z(){let{whoStart:e,whoNeeded:n,whoRelay:r,whoOwner:o,relayNobody:i}=this.#e;if(this.#v)return i;switch(this.#y?.type){case void 0:return e;case"page":return n;case"relay":return r;default:return o}}#O(e){return{...e,npub:this.#f}}#$(e){let n=this.#p.querySelector(ne)??document.createElement(ne),r={...ot({...this.#O(e),perPage:!1}),lang:this.#u};for(let o of n.getAttributeNames())o in r||n.removeAttribute(o);for(let[o,i]of Object.entries(r))n.getAttribute(o)!==i&&n.setAttribute(o,i);n.textContent!==e.label&&(n.textContent=e.label),n.isConnected||this.#p.append(n)}#D(){let e=this.#y,n=this.#I?e?.id??this.#f:void 0,r=n?`${n} ${this.#f??""}`:"";if(n||this.#n.say(""),r===this.#B||(this.#B=r,this.#L?.abort(),this.#A=[],this.#s.hidden=!0,!n))return;let o=this.#L=new AbortController,i=!1;this.#n.check(n,this.#f,[],{onContact:()=>i=!0,onNobody:()=>{this.#v=!0,this.#E()},onFound:s=>{i&&this.#q(W(s)),_o(s,o.signal).then(a=>{o.signal.aborted||a.length===0||(this.#A=a,this.#E())})}})}#q(e){let{contact:n,adopt:r}=this.#e,o=()=>this.#o.set(e);this.#s.replaceChildren(d("p",{},n),d("button",{type:"button",onclick:o},r)),this.#s.hidden=!1}#W(){let e=this.#S.querySelector("svg");if(!e)return;let n=new Image;n.onload=()=>{let o=d("canvas",{width:ve,height:ve}),i=o.getContext("2d");i.fillStyle="#fff",i.fillRect(0,0,ve,ve),i.imageSmoothingEnabled=!1,i.drawImage(n,0,0,ve,ve),d("a",{href:o.toDataURL("image/png"),download:"zap-qr.png"}).click()};let r=e.cloneNode(!0);r.setAttribute("width",String(ve)),r.setAttribute("height",String(ve)),n.src=`data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(r))}`}};function Zo(t,e,n,r){return e.map(([o,i])=>{let s=d("input",{type:"radio",name:t,checked:i===n});return s.addEventListener("change",()=>r(i)),d("label",{class:"choice"},s,o)})}function $o(t,e,n){let r=We(t),o=zo(e),i=d("p",{},d("a",{href:n.href},r.makeYours));if(!o)return{element:d("section",{class:"share"},d("p",{role:"alert"},r.badLink),i),start(){},close(){}};let{id:s,npub:a,relays:c}=o,l=new AbortController,{type:f,label:u,link:h}=be(s),p=d("a",{class:"share-target",href:h,target:"_blank",rel:"noopener noreferrer"},u);(f==="event"||f==="address")&&wa(o,p,l.signal);let g=new qe(r,ye(t));g.check(s,a,c);let b=document.createElement(ne),k=ot({...o,perPage:!1,supporters:!0,label:""});for(let[H,I]of Object.entries(k))b.setAttribute(H,I);b.setAttribute("lang",t);let O;return{element:d("section",{class:"share"},d("h2",{},r.zapFor),p,d("h2",{},r.recipient),g.element,a?d("p",{class:"note"},r.chosen):void 0,b,i),start(){a||(O=b.open("send"))},close(){l.abort(),O?.close()}}}function wa({id:t,relays:e},n,r){let{eventId:o,address:i,relayHints:s}=ze(t),a=U(s,{publicOnly:!0}).slice(0,3),c=U([...e.length>0?e:J,...a]);new Ze(se().client,c,r).watch(o??i,f=>n.textContent=f.text)}var zn=document.querySelector("main"),st=zn.dataset.page==="share",Hn=new URL(st?"../":"./",document.location.href.replace(/[?#].*/,"")),Do="https://github.com/Lokuyow/anyzap",it,$t;function Un(t){let e=We(t);document.documentElement.lang=t;let n=t==="ja"?"en":"ja",r={target:"_blank",rel:"noopener"};it?.close(),it=void 0;let o;if(st)it=$o(t,document.location.hash,Hn),o=it.element;else{let s=$t;$t=new Zt(t,new URL("zap/",Hn)),s&&$t.restore(s),o=$t.element}if(zn.replaceChildren(d("header",{},d("h1",{},d("a",{href:Hn.href},"anyzap")),d("button",{type:"button",class:"link-button",lang:n,onclick:()=>Un(n)},e.otherLanguage)),...st?[]:[d("p",{class:"tagline"},e.tagline)],o),it?.start(),st)return;let i=document.createElement("any-zap");for(let[s,a]of Object.entries(xa))i.setAttribute(s,a);i.setAttribute("lang",t),i.textContent=e.sponsor,zn.append(d("footer",{},d("p",{},d("a",{href:Do,...r},e.source)," \u30FB ",d("a",{href:`${Do}#readme`,...r},e.readme)),d("p",{},`${e.by} `,d("a",{href:"https://lokuyow.github.io/",...r},"Lokuyow")),d("p",{},d("a",{href:"https://github.com/SamSamskies/nostr-zap",...r},e.based)),i))}var xa={target:"nevent1qqs87qxnhzxnyh2mhaw5wq3h5dr79xhfnd2xnhataxvjc20rcrjq8cck4glgv",to:"npub1a3pvwe2p3v7mnjz6hle63r628wl9w567aw7u23fzqs062v5vqcqqu3sgh3",heading:"Thanks for the Zaps!",relays:"wss://relay.damus.io,wss://nos.lol,wss://nostr.bitcoiner.social,wss://relay.nostr.wirednet.jp,wss://yabu.me"},va=$e(void 0);Un(va);st&&window.addEventListener("hashchange",()=>Un(document.documentElement.lang));})();
