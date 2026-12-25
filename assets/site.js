/*! anyzap | MIT License | (c) 2024 Lokuyow | https://github.com/Lokuyow/anyzap
Includes parts of nostr-components (MIT, (c) 2025 saiy2k), and the libraries named in THIRD_PARTY_LICENSES.txt */
"use strict";(()=>{function d(t,e={},...n){let o=document.createElement(t),{class:r,label:i,...s}=e;return r&&(o.className=r),i&&o.setAttribute("aria-label",i),Object.assign(o,s),o.append(...n.filter(a=>a!==void 0)),o}var wo=new Intl.NumberFormat(void 0,{numberingSystem:"latn"}),Ci=wo.formatToParts(1e6).find(({type:t})=>t==="group")?.value??",",q=t=>wo.format(t);function xo(t){let e=t.normalize("NFKC").replaceAll(Ci,"").replace(/\s/g,"");return/^\d+$/.test(e)?Number(e):NaN}var vo=t=>q(Math.floor(t/1e3)),Ni=[["year",365*24*3600],["month",720*3600],["day",24*3600],["hour",3600],["minute",60]];function Eo(t,e){let n=Math.max(0,Date.now()/1e3-t),[o,r]=Ni.find(([,s])=>n>=s)??["second",1];return new Intl.RelativeTimeFormat(e,{style:"short",numeric:"auto"}).format(o==="second"?0:-Math.floor(n/r),o)}function vt(t){if(t)try{let e=new URL(t);return e.protocol==="https:"||e.protocol==="http:"?e.href:void 0}catch{return}}function hn(t){let[e=0,n=0,o=0]=t.map(r=>r<=.04045?r/12.92:((r+.055)/1.055)**2.4);return .2126*e+.7152*n+.0722*o}var Pi=.179;function Me(t,e){let n=e?.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i)?.[1];if(!n)return;let o=n.length===3?[...n].map(i=>i+i).join(""):n,r=hn([0,2,4].map(i=>parseInt(o.slice(i,i+2),16)/255));t.style.setProperty("--button",`#${o}`),t.style.setProperty("--on-button",r>Pi?"#000":"#fff"),t.style.setProperty("--bolt","currentColor")}var ie="any-zap",ko=["target","to","relays","show","view","heading","color","theme","amount-colors","anonymous","lang"];function So(t){return t.localName===ie?!1:t.hasAttribute("data-anyzap-target")?!0:t.hasAttribute("data-nzv-id")?!t.hasAttribute("data-zap-view-id"):t.hasAttribute("data-npub")&&!window.nostrZap}function Et(t){let e=t.localName===ie;if(!e&&!t.hasAttribute("data-anyzap-target"))return Bi(t);let n=a=>To(t,e?a:`data-anyzap-${a}`),o=n("target");if(!o)throw new Error("The element names nothing to zap");let r=n("view"),i=n("theme"),s=t.getAttribute(e?"anonymous":"data-anyzap-anonymous");return{target:o==="page"?_i():o,to:n("to"),relays:n("relays")?.split(","),heading:n("heading"),view:Mi(r)?r:"list",amountColors:n("amount-colors")!=="false",anonymous:s!==null&&s!=="false",lang:n("lang"),color:n("color"),theme:i==="light"||i==="dark"?i:void 0}}function Bi(t){let e=r=>To(t,`data-${r}`),n=e("nzv-id"),o=n??e("naddr")??e("note-id")??e("npub");if(!o)throw new Error("The element names nothing to zap");return{target:o,to:e("npub"),relays:(e("relay-urls")??e("relays"))?.split(","),heading:e("title"),view:n?"list":"send",amountColors:e("zap-color-mode")?.toLowerCase()!=="false",anonymous:e("anon")==="true",color:e("button-color")}}var To=(t,e)=>t.getAttribute(e)?.trim()||void 0,Mi=t=>t==="list"||t==="send";function _i(){return[document.querySelector('link[rel="canonical"][href]')?.href,document.querySelector('meta[property="og:url"]')?.content].map(vt).find(e=>e!==void 0)??document.location.href}function un(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"}function _e(t,e=""){if(!Number.isSafeInteger(t)||t<0){let n=e&&`"${e}" `;throw new Error(`${n}expected integer >= 0, got ${t}`)}}function O(t,e,n=""){let o=un(t),r=t?.length,i=e!==void 0;if(!o||i&&r!==e){let s=n&&`"${n}" `,a=i?` of length ${e}`:"",c=o?`length=${r}`:`type=${typeof t}`;throw new Error(s+"expected Uint8Array"+a+", got "+c)}return t}function fn(t,e=!0){if(t.destroyed)throw new Error("Hash instance has been destroyed");if(e&&t.finished)throw new Error("Hash#digest() has already been called")}function Ro(t,e){O(t,void 0,"digestInto() output");let n=e.outputLen;if(t.length<n)throw new Error('"digestInto() output" expected to be of length >='+n)}function ot(...t){for(let e=0;e<t.length;e++)t[e].fill(0)}function kt(t){return new DataView(t.buffer,t.byteOffset,t.byteLength)}function te(t,e){return t<<32-e|t>>>e}var Lo=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",Ii=Array.from({length:256},(t,e)=>e.toString(16).padStart(2,"0"));function _(t){if(O(t),Lo)return t.toHex();let e="";for(let n=0;n<t.length;n++)e+=Ii[t[n]];return e}var de={_0:48,_9:57,A:65,F:70,a:97,f:102};function Ao(t){if(t>=de._0&&t<=de._9)return t-de._0;if(t>=de.A&&t<=de.F)return t-(de.A-10);if(t>=de.a&&t<=de.f)return t-(de.a-10)}function I(t){if(typeof t!="string")throw new Error("hex string expected, got "+typeof t);if(Lo)return Uint8Array.fromHex(t);let e=t.length,n=e/2;if(e%2)throw new Error("hex string expected, got unpadded hex of length "+e);let o=new Uint8Array(n);for(let r=0,i=0;r<n;r++,i+=2){let s=Ao(t.charCodeAt(i)),a=Ao(t.charCodeAt(i+1));if(s===void 0||a===void 0){let c=t[i]+t[i+1];throw new Error('hex string expected, got non-hex character "'+c+'" at index '+i)}o[r]=s*16+a}return o}function se(...t){let e=0;for(let o=0;o<t.length;o++){let r=t[o];O(r),e+=r.length}let n=new Uint8Array(e);for(let o=0,r=0;o<t.length;o++){let i=t[o];n.set(i,r),r+=i.length}return n}function Co(t,e={}){let n=(r,i)=>t(i).update(r).digest(),o=t(void 0);return n.outputLen=o.outputLen,n.blockLen=o.blockLen,n.create=r=>t(r),Object.assign(n,e),Object.freeze(n)}function rt(t=32){let e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");return e.getRandomValues(new Uint8Array(t))}var No=t=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,t])});function _o(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"}function Io(t,e){return Array.isArray(e)?e.length===0?!0:t?e.every(n=>typeof n=="string"):e.every(n=>Number.isSafeInteger(n)):!1}function Oi(t){if(typeof t!="function")throw new Error("function expected");return!0}function st(t,e){if(typeof e!="string")throw new Error(`${t}: string expected`);return!0}function Oo(t){if(!Number.isSafeInteger(t))throw new Error(`invalid integer: ${t}`)}function pn(t){if(!Array.isArray(t))throw new Error("array expected")}function Ho(t,e){if(!Io(!0,e))throw new Error(`${t}: array of strings expected`)}function zo(t,e){if(!Io(!1,e))throw new Error(`${t}: array of numbers expected`)}function Hi(...t){let e=i=>i,n=(i,s)=>a=>i(s(a)),o=t.map(i=>i.encode).reduceRight(n,e),r=t.map(i=>i.decode).reduce(n,e);return{encode:o,decode:r}}function zi(t){let e=typeof t=="string"?t.split(""):t,n=e.length;Ho("alphabet",e);let o=new Map(e.map((r,i)=>[r,i]));return{encode:r=>(pn(r),r.map(i=>{if(!Number.isSafeInteger(i)||i<0||i>=n)throw new Error(`alphabet.encode: digit index outside alphabet "${i}". Allowed: ${t}`);return e[i]})),decode:r=>(pn(r),r.map(i=>{st("alphabet.decode",i);let s=o.get(i);if(s===void 0)throw new Error(`Unknown letter: "${i}". Allowed: ${t}`);return s}))}}function Zi(t=""){return st("join",t),{encode:e=>(Ho("join.decode",e),e.join(t)),decode:e=>(st("join.decode",e),e.split(t))}}var Zo=(t,e)=>e===0?t:Zo(e,t%e),Tt=(t,e)=>t+(e-Zo(t,e)),St=(()=>{let t=[];for(let e=0;e<40;e++)t.push(2**e);return t})();function mn(t,e,n,o){if(pn(t),e<=0||e>32)throw new Error(`convertRadix2: wrong from=${e}`);if(n<=0||n>32)throw new Error(`convertRadix2: wrong to=${n}`);if(Tt(e,n)>32)throw new Error(`convertRadix2: carry overflow from=${e} to=${n} carryBits=${Tt(e,n)}`);let r=0,i=0,s=St[e],a=St[n]-1,c=[];for(let l of t){if(Oo(l),l>=s)throw new Error(`convertRadix2: invalid data word=${l} from=${e}`);if(r=r<<e|l,i+e>32)throw new Error(`convertRadix2: carry overflow pos=${i} from=${e}`);for(i+=e;i>=n;i-=n)c.push((r>>i-n&a)>>>0);let h=St[i];if(h===void 0)throw new Error("invalid carry");r&=h-1}if(r=r<<n-i&a,!o&&i>=e)throw new Error("Excess padding");if(!o&&r>0)throw new Error(`Non-zero padding: ${r}`);return o&&i>0&&c.push(r>>>0),c}function Ui(t,e=!1){if(Oo(t),t<=0||t>32)throw new Error("radix2: bits should be in (0..32]");if(Tt(8,t)>32||Tt(t,8)>32)throw new Error("radix2: carry overflow");return{encode:n=>{if(!_o(n))throw new Error("radix2.encode input should be Uint8Array");return mn(Array.from(n),8,t,!e)},decode:n=>(zo("radix2.decode",n),Uint8Array.from(mn(n,t,8,e)))}}function Po(t){return Oi(t),function(...e){try{return t.apply(null,e)}catch{}}}var gn=Hi(zi("qpzry9x8gf2tvdw0s3jn54khce6mua7l"),Zi("")),Bo=[996825010,642813549,513874426,1027748829,705979059];function it(t){let e=t>>25,n=(t&33554431)<<5;for(let o=0;o<Bo.length;o++)(e>>o&1)===1&&(n^=Bo[o]);return n}function Mo(t,e,n=1){let o=t.length,r=1;for(let i=0;i<o;i++){let s=t.charCodeAt(i);if(s<33||s>126)throw new Error(`Invalid prefix (${t})`);r=it(r)^s>>5}r=it(r);for(let i=0;i<o;i++)r=it(r)^t.charCodeAt(i)&31;for(let i of e)r=it(r)^i;for(let i=0;i<6;i++)r=it(r);return r^=n,gn.encode(mn([r%St[30]],30,5,!1))}function Di(t){let e=t==="bech32"?1:734539939,n=Ui(5),o=n.decode,r=n.encode,i=Po(o);function s(u,f,p=90){st("bech32.encode prefix",u),_o(f)&&(f=Array.from(f)),zo("bech32.encode",f);let m=u.length;if(m===0)throw new TypeError(`Invalid prefix length ${m}`);let b=m+7+f.length;if(p!==!1&&b>p)throw new TypeError(`Length ${b} exceeds limit ${p}`);let y=u.toLowerCase(),B=Mo(y,f,e);return`${y}1${gn.encode(f)}${B}`}function a(u,f=90){st("bech32.decode input",u);let p=u.length;if(p<8||f!==!1&&p>f)throw new TypeError(`invalid string length: ${p} (${u}). Expected (8..${f})`);let m=u.toLowerCase();if(u!==m&&u!==u.toUpperCase())throw new Error("String must be lowercase or uppercase");let b=m.lastIndexOf("1");if(b===0||b===-1)throw new Error('Letter "1" must be present between prefix and data only');let y=m.slice(0,b),B=m.slice(b+1);if(B.length<6)throw new Error("Data must be at least 6 characters long");let A=gn.decode(B).slice(0,-6),$=Mo(y,A,e);if(!B.endsWith($))throw new Error(`Invalid checksum in ${u}: expected "${$}"`);return{prefix:y,words:A}}let c=Po(a);function l(u){let{prefix:f,words:p}=a(u,!1);return{prefix:f,words:p,bytes:o(p)}}function h(u,f){return s(u,r(f))}return{encode:s,decode:a,encodeFromBytes:h,decodeToBytes:l,decodeUnsafe:c,fromWords:o,fromWordsUnsafe:i,toWords:r}}var ae=Di("bech32");var At=new TextDecoder("utf-8"),Rt=new TextEncoder;var Uo=5e3;function $i(t){let e=new Uint8Array(4);return e[0]=t>>24&255,e[1]=t>>16&255,e[2]=t>>8&255,e[3]=t&255,e}function Do(t){let{prefix:e,words:n}=ae.decode(t,Uo),o=new Uint8Array(ae.fromWords(n));switch(e){case"nprofile":{let r=bn(o);if(!r[0]?.[0])throw new Error("missing TLV 0 for nprofile");if(r[0][0].length!==32)throw new Error("TLV 0 should be 32 bytes");return{type:"nprofile",data:{pubkey:_(r[0][0]),relays:r[1]?r[1].map(i=>At.decode(i)):[]}}}case"nevent":{let r=bn(o);if(!r[0]?.[0])throw new Error("missing TLV 0 for nevent");if(r[0][0].length!==32)throw new Error("TLV 0 should be 32 bytes");if(r[2]&&r[2][0].length!==32)throw new Error("TLV 2 should be 32 bytes");if(r[3]&&r[3][0].length!==4)throw new Error("TLV 3 should be 4 bytes");return{type:"nevent",data:{id:_(r[0][0]),relays:r[1]?r[1].map(i=>At.decode(i)):[],author:r[2]?.[0]?_(r[2][0]):void 0,kind:r[3]?.[0]?parseInt(_(r[3][0]),16):void 0}}}case"naddr":{let r=bn(o);if(!r[0]?.[0])throw new Error("missing TLV 0 for naddr");if(!r[2]?.[0])throw new Error("missing TLV 2 for naddr");if(r[2][0].length!==32)throw new Error("TLV 2 should be 32 bytes");if(!r[3]?.[0])throw new Error("missing TLV 3 for naddr");if(r[3][0].length!==4)throw new Error("TLV 3 should be 4 bytes");return{type:"naddr",data:{identifier:At.decode(r[0][0]),pubkey:_(r[2][0]),kind:parseInt(_(r[3][0]),16),relays:r[1]?r[1].map(i=>At.decode(i)):[]}}}case"nsec":return{type:e,data:o};case"npub":case"note":return{type:e,data:_(o)};default:throw new Error(`unknown prefix ${e}`)}}function bn(t){let e={},n=t;for(;n.length>0;){if(n.length<2)throw new Error("not enough data to read TLV");let o=n[0],r=n[1],i=n.slice(2,2+r);if(n=n.slice(2+r),i.length<r)throw new Error(`not enough data to read on TLV ${o}`);e[o]=e[o]||[],e[o].push(i)}return e}function W(t){return qi("npub",I(t))}function Lt(t,e){let n=ae.toWords(e);return ae.encode(t,n,Uo)}function qi(t,e){return Lt(t,e)}function $o(t){let e=xn({0:[I(t.pubkey)],1:(t.relays||[]).map(n=>Rt.encode(n))});return Lt("nprofile",e)}function yn(t){let e;t.kind!==void 0&&(e=$i(t.kind));let n=xn({0:[I(t.id)],1:(t.relays||[]).map(o=>Rt.encode(o)),2:t.author?[I(t.author)]:[],3:e?[new Uint8Array(e)]:[]});return Lt("nevent",n)}function wn(t){let e=new ArrayBuffer(4);new DataView(e).setUint32(0,t.kind,!1);let n=xn({0:[Rt.encode(t.identifier)],1:(t.relays||[]).map(o=>Rt.encode(o)),2:[I(t.pubkey)],3:[new Uint8Array(e)]});return Lt("naddr",n)}function xn(t){let e=[];return Object.entries(t).reverse().forEach(([n,o])=>{o.forEach(r=>{if(r.length>255)throw new Error(`TLV ${n} value is too long (${r.length} bytes, max 255)`);let i=new Uint8Array(r.length+2);i.set([parseInt(n)],0),i.set([r.length],1),i.set(r,2),e.push(i)})}),se(...e)}var G=["wss://relay.damus.io","wss://nos.lol","wss://relay.ditto.pub"],Ct=["wss://purplepag.es","wss://directory.yabu.me","wss://relay.ditto.pub","wss://relay.damus.io"];var j=[21,100,200,500,1e3,2e3,5e3,1e4],vn=100,at=[[1e4,"zap-amount-10k"],[5e3,"zap-amount-5k"],[2e3,"zap-amount-2k"],[1e3,"zap-amount-1k"],[500,"zap-amount-500"],[200,"zap-amount-200"],[100,"zap-amount-100"]],Vi=5e3;function Ie(t,e){let n=e?at.find(([o])=>t>=o)?.[1]:void 0;return[...n?[n]:[],...t>=Vi?["big"]:[]]}var En="lightning:",kn=[["Blixt","blixtwallet:lightning:"],["BlueWallet","bluewallet:lightning:"],["Muun","muun:"],["Phoenix","phoenix:lightning:"],["ZEUS","zeusln:"]];function qo(t,e,n){return t&e^~t&n}function Vo(t,e,n){return t&e^t&n^e&n}var Nt=class{blockLen;outputLen;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(e,n,o,r){this.blockLen=e,this.outputLen=n,this.padOffset=o,this.isLE=r,this.buffer=new Uint8Array(e),this.view=kt(this.buffer)}update(e){fn(this),O(e);let{view:n,buffer:o,blockLen:r}=this,i=e.length;for(let s=0;s<i;){let a=Math.min(r-this.pos,i-s);if(a===r){let c=kt(e);for(;r<=i-s;s+=r)this.process(c,s);continue}o.set(e.subarray(s,s+a),this.pos),this.pos+=a,s+=a,this.pos===r&&(this.process(n,0),this.pos=0)}return this.length+=e.length,this.roundClean(),this}digestInto(e){fn(this),Ro(e,this),this.finished=!0;let{buffer:n,view:o,blockLen:r,isLE:i}=this,{pos:s}=this;n[s++]=128,ot(this.buffer.subarray(s)),this.padOffset>r-s&&(this.process(o,0),s=0);for(let u=s;u<r;u++)n[u]=0;o.setBigUint64(r-8,BigInt(this.length*8),i),this.process(o,0);let a=kt(e),c=this.outputLen;if(c%4)throw new Error("_sha2: outputLen must be aligned to 32bit");let l=c/4,h=this.get();if(l>h.length)throw new Error("_sha2: outputLen bigger than state");for(let u=0;u<l;u++)a.setUint32(4*u,h[u],i)}digest(){let{buffer:e,outputLen:n}=this;this.digestInto(e);let o=e.slice(0,n);return this.destroy(),o}_cloneInto(e){e||=new this.constructor,e.set(...this.get());let{blockLen:n,buffer:o,length:r,finished:i,destroyed:s,pos:a}=this;return e.destroyed=s,e.finished=i,e.length=r,e.pos=a,r%n&&e.buffer.set(o),e}clone(){return this._cloneInto()}},he=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]);var Wi=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),be=new Uint32Array(64),Sn=class extends Nt{constructor(e){super(64,e,8,!1)}get(){let{A:e,B:n,C:o,D:r,E:i,F:s,G:a,H:c}=this;return[e,n,o,r,i,s,a,c]}set(e,n,o,r,i,s,a,c){this.A=e|0,this.B=n|0,this.C=o|0,this.D=r|0,this.E=i|0,this.F=s|0,this.G=a|0,this.H=c|0}process(e,n){for(let u=0;u<16;u++,n+=4)be[u]=e.getUint32(n,!1);for(let u=16;u<64;u++){let f=be[u-15],p=be[u-2],m=te(f,7)^te(f,18)^f>>>3,b=te(p,17)^te(p,19)^p>>>10;be[u]=b+be[u-7]+m+be[u-16]|0}let{A:o,B:r,C:i,D:s,E:a,F:c,G:l,H:h}=this;for(let u=0;u<64;u++){let f=te(a,6)^te(a,11)^te(a,25),p=h+f+qo(a,c,l)+Wi[u]+be[u]|0,b=(te(o,2)^te(o,13)^te(o,22))+Vo(o,r,i)|0;h=l,l=c,c=a,a=s+p|0,s=i,i=r,r=o,o=p+b|0}o=o+this.A|0,r=r+this.B|0,i=i+this.C|0,s=s+this.D|0,a=a+this.E|0,c=c+this.F|0,l=l+this.G|0,h=h+this.H|0,this.set(o,r,i,s,a,c,l,h)}roundClean(){ot(be)}destroy(){this.set(0,0,0,0,0,0,0,0),ot(this.buffer)}},Tn=class extends Sn{A=he[0]|0;B=he[1]|0;C=he[2]|0;D=he[3]|0;E=he[4]|0;F=he[5]|0;G=he[6]|0;H=he[7]|0;constructor(){super(32)}};var Se=Co(()=>new Tn,No(1));var Rn=BigInt(0),An=BigInt(1);function Ln(t,e=""){if(typeof t!="boolean"){let n=e&&`"${e}" `;throw new Error(n+"expected boolean, got type="+typeof t)}return t}function ji(t){if(typeof t=="bigint"){if(!Ki(t))throw new Error("positive bigint expected, got "+t)}else _e(t);return t}function Wo(t){if(typeof t!="string")throw new Error("hex string expected, got "+typeof t);return t===""?Rn:BigInt("0x"+t)}function Oe(t){return Wo(_(t))}function Cn(t){return Wo(_(Fi(O(t)).reverse()))}function Pt(t,e){_e(e),t=ji(t);let n=I(t.toString(16).padStart(e*2,"0"));if(n.length!==e)throw new Error("number too large");return n}function Nn(t,e){return Pt(t,e).reverse()}function Fi(t){return Uint8Array.from(t)}function jo(t){return Uint8Array.from(t,(e,n)=>{let o=e.charCodeAt(0);if(e.length!==1||o>127)throw new Error(`string contains non-ASCII character "${t[n]}" with code ${o} at position ${n}`);return o})}var Ki=t=>typeof t=="bigint"&&Rn<=t;function Pn(t){let e;for(e=0;t>Rn;t>>=An,e+=1);return e}var Bt=t=>(An<<BigInt(t))-An;function Mt(t,e={},n={}){if(!t||typeof t!="object")throw new Error("expected valid options object");function o(i,s,a){let c=t[i];if(a&&c===void 0)return;let l=typeof c;if(l!==s||c===null)throw new Error(`param "${i}" is invalid: expected ${s}, got ${l}`)}let r=(i,s)=>Object.entries(i).forEach(([a,c])=>o(a,c,s));r(e,!1),r(n,!0)}function Bn(t){let e=new WeakMap;return(n,...o)=>{let r=e.get(n);if(r!==void 0)return r;let i=t(n,...o);return e.set(n,i),i}}var D=BigInt(0),Z=BigInt(1),Te=BigInt(2),Go=BigInt(3),Yo=BigInt(4),Xo=BigInt(5),Gi=BigInt(7),Jo=BigInt(8),Yi=BigInt(9),Qo=BigInt(16);function ne(t,e){let n=t%e;return n>=D?n:e+n}function F(t,e,n){let o=t;for(;e-- >D;)o*=o,o%=n;return o}function Fo(t,e){if(t===D)throw new Error("invert: expected non-zero number");if(e<=D)throw new Error("invert: expected positive modulus, got "+e);let n=ne(t,e),o=e,r=D,i=Z,s=Z,a=D;for(;n!==D;){let l=o/n,h=o%n,u=r-s*l,f=i-a*l;o=n,n=h,r=s,i=a,s=u,a=f}if(o!==Z)throw new Error("invert: does not exist");return ne(r,e)}function _n(t,e,n){if(!t.eql(t.sqr(e),n))throw new Error("Cannot find square root")}function er(t,e){let n=(t.ORDER+Z)/Yo,o=t.pow(e,n);return _n(t,o,e),o}function Xi(t,e){let n=(t.ORDER-Xo)/Jo,o=t.mul(e,Te),r=t.pow(o,n),i=t.mul(e,r),s=t.mul(t.mul(i,Te),r),a=t.mul(i,t.sub(s,t.ONE));return _n(t,a,e),a}function Ji(t){let e=He(t),n=tr(t),o=n(e,e.neg(e.ONE)),r=n(e,o),i=n(e,e.neg(o)),s=(t+Gi)/Qo;return(a,c)=>{let l=a.pow(c,s),h=a.mul(l,o),u=a.mul(l,r),f=a.mul(l,i),p=a.eql(a.sqr(h),c),m=a.eql(a.sqr(u),c);l=a.cmov(l,h,p),h=a.cmov(f,u,m);let b=a.eql(a.sqr(h),c),y=a.cmov(l,h,b);return _n(a,y,c),y}}function tr(t){if(t<Go)throw new Error("sqrt is not defined for small field");let e=t-Z,n=0;for(;e%Te===D;)e/=Te,n++;let o=Te,r=He(t);for(;Ko(r,o)===1;)if(o++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(n===1)return er;let i=r.pow(o,e),s=(e+Z)/Te;return function(c,l){if(c.is0(l))return l;if(Ko(c,l)!==1)throw new Error("Cannot find square root");let h=n,u=c.mul(c.ONE,i),f=c.pow(l,e),p=c.pow(l,s);for(;!c.eql(f,c.ONE);){if(c.is0(f))return c.ZERO;let m=1,b=c.sqr(f);for(;!c.eql(b,c.ONE);)if(m++,b=c.sqr(b),m===h)throw new Error("Cannot find square root");let y=Z<<BigInt(h-m-1),B=c.pow(u,y);h=m,u=c.sqr(B),f=c.mul(f,u),p=c.mul(p,B)}return p}}function Qi(t){return t%Yo===Go?er:t%Jo===Xo?Xi:t%Qo===Yi?Ji(t):tr(t)}var es=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function nr(t){let e={ORDER:"bigint",BYTES:"number",BITS:"number"},n=es.reduce((o,r)=>(o[r]="function",o),e);return Mt(t,n),t}function ts(t,e,n){if(n<D)throw new Error("invalid exponent, negatives unsupported");if(n===D)return t.ONE;if(n===Z)return e;let o=t.ONE,r=e;for(;n>D;)n&Z&&(o=t.mul(o,r)),r=t.sqr(r),n>>=Z;return o}function In(t,e,n=!1){let o=new Array(e.length).fill(n?t.ZERO:void 0),r=e.reduce((s,a,c)=>t.is0(a)?s:(o[c]=s,t.mul(s,a)),t.ONE),i=t.inv(r);return e.reduceRight((s,a,c)=>t.is0(a)?s:(o[c]=t.mul(s,o[c]),t.mul(s,a)),i),o}function Ko(t,e){let n=(t.ORDER-Z)/Te,o=t.pow(e,n),r=t.eql(o,t.ONE),i=t.eql(o,t.ZERO),s=t.eql(o,t.neg(t.ONE));if(!r&&!i&&!s)throw new Error("invalid Legendre symbol result");return r?1:i?0:-1}function ns(t,e){e!==void 0&&_e(e);let n=e!==void 0?e:t.toString(2).length,o=Math.ceil(n/8);return{nBitLength:n,nByteLength:o}}var Mn=class{ORDER;BITS;BYTES;isLE;ZERO=D;ONE=Z;_lengths;_sqrt;_mod;constructor(e,n={}){if(e<=D)throw new Error("invalid field: expected ORDER > 0, got "+e);let o;this.isLE=!1,n!=null&&typeof n=="object"&&(typeof n.BITS=="number"&&(o=n.BITS),typeof n.sqrt=="function"&&(this.sqrt=n.sqrt),typeof n.isLE=="boolean"&&(this.isLE=n.isLE),n.allowedLengths&&(this._lengths=n.allowedLengths?.slice()),typeof n.modFromBytes=="boolean"&&(this._mod=n.modFromBytes));let{nBitLength:r,nByteLength:i}=ns(e,o);if(i>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=e,this.BITS=r,this.BYTES=i,this._sqrt=void 0,Object.preventExtensions(this)}create(e){return ne(e,this.ORDER)}isValid(e){if(typeof e!="bigint")throw new Error("invalid field element: expected bigint, got "+typeof e);return D<=e&&e<this.ORDER}is0(e){return e===D}isValidNot0(e){return!this.is0(e)&&this.isValid(e)}isOdd(e){return(e&Z)===Z}neg(e){return ne(-e,this.ORDER)}eql(e,n){return e===n}sqr(e){return ne(e*e,this.ORDER)}add(e,n){return ne(e+n,this.ORDER)}sub(e,n){return ne(e-n,this.ORDER)}mul(e,n){return ne(e*n,this.ORDER)}pow(e,n){return ts(this,e,n)}div(e,n){return ne(e*Fo(n,this.ORDER),this.ORDER)}sqrN(e){return e*e}addN(e,n){return e+n}subN(e,n){return e-n}mulN(e,n){return e*n}inv(e){return Fo(e,this.ORDER)}sqrt(e){return this._sqrt||(this._sqrt=Qi(this.ORDER)),this._sqrt(this,e)}toBytes(e){return this.isLE?Nn(e,this.BYTES):Pt(e,this.BYTES)}fromBytes(e,n=!1){O(e);let{_lengths:o,BYTES:r,isLE:i,ORDER:s,_mod:a}=this;if(o){if(!o.includes(e.length)||e.length>r)throw new Error("Field.fromBytes: expected "+o+" bytes, got "+e.length);let l=new Uint8Array(r);l.set(e,i?0:l.length-e.length),e=l}if(e.length!==r)throw new Error("Field.fromBytes: expected "+r+" bytes, got "+e.length);let c=i?Cn(e):Oe(e);if(a&&(c=ne(c,s)),!n&&!this.isValid(c))throw new Error("invalid field element: outside of range 0..ORDER");return c}invertBatch(e){return In(this,e)}cmov(e,n,o){return o?n:e}};function He(t,e={}){return new Mn(t,e)}function or(t){if(typeof t!="bigint")throw new Error("field order must be bigint");let e=t.toString(2).length;return Math.ceil(e/8)}function os(t){let e=or(t);return e+Math.ceil(e/2)}function rr(t,e,n=!1){O(t);let o=t.length,r=or(e),i=os(e);if(o<16||o<i||o>1024)throw new Error("expected "+i+"-1024 bytes of input, got "+o);let s=n?Cn(t):Oe(t),a=ne(s,e-Z)+Z;return n?Nn(a,r):Pt(a,r)}var ze=BigInt(0),Ae=BigInt(1);function ct(t,e){let n=e.negate();return t?n:e}function Zn(t,e){let n=In(t.Fp,e.map(o=>o.Z));return e.map((o,r)=>t.fromAffine(o.toAffine(n[r])))}function cr(t,e){if(!Number.isSafeInteger(t)||t<=0||t>e)throw new Error("invalid window size, expected [1.."+e+"], got W="+t)}function On(t,e){cr(t,e);let n=Math.ceil(e/t)+1,o=2**(t-1),r=2**t,i=Bt(t),s=BigInt(t);return{windows:n,windowSize:o,mask:i,maxNumber:r,shiftBy:s}}function ir(t,e,n){let{windowSize:o,mask:r,maxNumber:i,shiftBy:s}=n,a=Number(t&r),c=t>>s;a>o&&(a-=i,c+=Ae);let l=e*o,h=l+Math.abs(a)-1,u=a===0,f=a<0,p=e%2!==0;return{nextN:c,offset:h,isZero:u,isNeg:f,isNegF:p,offsetF:l}}var Hn=new WeakMap,lr=new WeakMap;function zn(t){return lr.get(t)||1}function sr(t){if(t!==ze)throw new Error("invalid wNAF")}var _t=class{BASE;ZERO;Fn;bits;constructor(e,n){this.BASE=e.BASE,this.ZERO=e.ZERO,this.Fn=e.Fn,this.bits=n}_unsafeLadder(e,n,o=this.ZERO){let r=e;for(;n>ze;)n&Ae&&(o=o.add(r)),r=r.double(),n>>=Ae;return o}precomputeWindow(e,n){let{windows:o,windowSize:r}=On(n,this.bits),i=[],s=e,a=s;for(let c=0;c<o;c++){a=s,i.push(a);for(let l=1;l<r;l++)a=a.add(s),i.push(a);s=a.double()}return i}wNAF(e,n,o){if(!this.Fn.isValid(o))throw new Error("invalid scalar");let r=this.ZERO,i=this.BASE,s=On(e,this.bits);for(let a=0;a<s.windows;a++){let{nextN:c,offset:l,isZero:h,isNeg:u,isNegF:f,offsetF:p}=ir(o,a,s);o=c,h?i=i.add(ct(f,n[p])):r=r.add(ct(u,n[l]))}return sr(o),{p:r,f:i}}wNAFUnsafe(e,n,o,r=this.ZERO){let i=On(e,this.bits);for(let s=0;s<i.windows&&o!==ze;s++){let{nextN:a,offset:c,isZero:l,isNeg:h}=ir(o,s,i);if(o=a,!l){let u=n[c];r=r.add(h?u.negate():u)}}return sr(o),r}getPrecomputes(e,n,o){let r=Hn.get(n);return r||(r=this.precomputeWindow(n,e),e!==1&&(typeof o=="function"&&(r=o(r)),Hn.set(n,r))),r}cached(e,n,o){let r=zn(e);return this.wNAF(r,this.getPrecomputes(r,e,o),n)}unsafe(e,n,o,r){let i=zn(e);return i===1?this._unsafeLadder(e,n,r):this.wNAFUnsafe(i,this.getPrecomputes(i,e,o),n,r)}createCache(e,n){cr(n,this.bits),lr.set(e,n),Hn.delete(e)}hasCache(e){return zn(e)!==1}};function dr(t,e,n,o){let r=e,i=t.ZERO,s=t.ZERO;for(;n>ze||o>ze;)n&Ae&&(i=i.add(r)),o&Ae&&(s=s.add(r)),r=r.double(),n>>=Ae,o>>=Ae;return{p1:i,p2:s}}function ar(t,e,n){if(e){if(e.ORDER!==t)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return nr(e),e}else return He(t,{isLE:n})}function hr(t,e,n={},o){if(o===void 0&&(o=t==="edwards"),!e||typeof e!="object")throw new Error(`expected valid ${t} CURVE object`);for(let c of["p","n","h"]){let l=e[c];if(!(typeof l=="bigint"&&l>ze))throw new Error(`CURVE.${c} must be positive bigint`)}let r=ar(e.p,n.Fp,o),i=ar(e.n,n.Fn,o),a=["Gx","Gy","a",t==="weierstrass"?"b":"d"];for(let c of a)if(!r.isValid(e[c]))throw new Error(`CURVE.${c} must be valid field element of CURVE.Fp`);return e=Object.freeze(Object.assign({},e)),{CURVE:e,Fp:r,Fn:i}}function Un(t,e){return function(o){let r=t(o);return{secretKey:r,publicKey:e(r)}}}var ur=(t,e)=>(t+(t>=0?e:-e)/is)/e;function rs(t,e,n){let[[o,r],[i,s]]=e,a=ur(s*t,n),c=ur(-r*t,n),l=t-a*o-c*i,h=-a*r-c*s,u=l<lt,f=h<lt;u&&(l=-l),f&&(h=-h);let p=Bt(Math.ceil(Pn(n)/2))+Ot;if(l<lt||l>=p||h<lt||h>=p)throw new Error("splitScalar (endomorphism): failed, k="+t);return{k1neg:u,k1:l,k2neg:f,k2:h}}var lt=BigInt(0),Ot=BigInt(1),is=BigInt(2),It=BigInt(3),ss=BigInt(4);function fr(t,e={}){let n=hr("weierstrass",t,e),{Fp:o,Fn:r}=n,i=n.CURVE,{h:s,n:a}=i;Mt(e,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object"});let{endo:c}=e;if(c&&(!o.is0(i.a)||typeof c.beta!="bigint"||!Array.isArray(c.basises)))throw new Error('invalid endo: expected "beta": bigint and "basises": array');let l=cs(o,r);function h(){if(!o.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function u(L,g,w){let{x:v,y:E}=g.toAffine(),C=o.toBytes(v);if(Ln(w,"isCompressed"),w){h();let T=!o.isOdd(E);return se(as(T),C)}else return se(Uint8Array.of(4),C,o.toBytes(E))}function f(L){O(L,void 0,"Point");let{publicKey:g,publicKeyUncompressed:w}=l,v=L.length,E=L[0],C=L.subarray(1);if(v===g&&(E===2||E===3)){let T=o.fromBytes(C);if(!o.isValid(T))throw new Error("bad point: is not on curve, wrong x");let k=b(T),x;try{x=o.sqrt(k)}catch(K){let H=K instanceof Error?": "+K.message:"";throw new Error("bad point: is not on curve, sqrt error"+H)}h();let S=o.isOdd(x);return(E&1)===1!==S&&(x=o.neg(x)),{x:T,y:x}}else if(v===w&&E===4){let T=o.BYTES,k=o.fromBytes(C.subarray(0,T)),x=o.fromBytes(C.subarray(T,T*2));if(!y(k,x))throw new Error("bad point: is not on curve");return{x:k,y:x}}else throw new Error(`bad point: got length ${v}, expected compressed=${g} or uncompressed=${w}`)}let p=e.toBytes||u,m=e.fromBytes||f;function b(L){let g=o.sqr(L),w=o.mul(g,L);return o.add(o.add(w,o.mul(L,i.a)),i.b)}function y(L,g){let w=o.sqr(g),v=b(L);return o.eql(w,v)}if(!y(i.Gx,i.Gy))throw new Error("bad curve params: generator point");let B=o.mul(o.pow(i.a,It),ss),A=o.mul(o.sqr(i.b),BigInt(27));if(o.is0(o.add(B,A)))throw new Error("bad curve params: a or b");function $(L,g,w=!1){if(!o.isValid(g)||w&&o.is0(g))throw new Error(`bad point coordinate ${L}`);return g}function yt(L){if(!(L instanceof M))throw new Error("Weierstrass Point expected")}function wt(L){if(!c||!c.basises)throw new Error("no endo");return rs(L,c.basises,r.ORDER)}let xt=Bn((L,g)=>{let{X:w,Y:v,Z:E}=L;if(o.eql(E,o.ONE))return{x:w,y:v};let C=L.is0();g==null&&(g=C?o.ONE:o.inv(E));let T=o.mul(w,g),k=o.mul(v,g),x=o.mul(E,g);if(C)return{x:o.ZERO,y:o.ZERO};if(!o.eql(x,o.ONE))throw new Error("invZ was invalid");return{x:T,y:k}}),Li=Bn(L=>{if(L.is0()){if(e.allowInfinityPoint&&!o.is0(L.Y))return;throw new Error("bad point: ZERO")}let{x:g,y:w}=L.toAffine();if(!o.isValid(g)||!o.isValid(w))throw new Error("bad point: x or y not field elements");if(!y(g,w))throw new Error("bad point: equation left != right");if(!L.isTorsionFree())throw new Error("bad point: not in prime-order subgroup");return!0});function bo(L,g,w,v,E){return w=new M(o.mul(w.X,L),w.Y,w.Z),g=ct(v,g),w=ct(E,w),g.add(w)}class M{static BASE=new M(i.Gx,i.Gy,o.ONE);static ZERO=new M(o.ZERO,o.ONE,o.ZERO);static Fp=o;static Fn=r;X;Y;Z;constructor(g,w,v){this.X=$("x",g),this.Y=$("y",w,!0),this.Z=$("z",v),Object.freeze(this)}static CURVE(){return i}static fromAffine(g){let{x:w,y:v}=g||{};if(!g||!o.isValid(w)||!o.isValid(v))throw new Error("invalid affine point");if(g instanceof M)throw new Error("projective point not allowed");return o.is0(w)&&o.is0(v)?M.ZERO:new M(w,v,o.ONE)}static fromBytes(g){let w=M.fromAffine(m(O(g,void 0,"point")));return w.assertValidity(),w}static fromHex(g){return M.fromBytes(I(g))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(g=8,w=!0){return nt.createCache(this,g),w||this.multiply(It),this}assertValidity(){Li(this)}hasEvenY(){let{y:g}=this.toAffine();if(!o.isOdd)throw new Error("Field doesn't support isOdd");return!o.isOdd(g)}equals(g){yt(g);let{X:w,Y:v,Z:E}=this,{X:C,Y:T,Z:k}=g,x=o.eql(o.mul(w,k),o.mul(C,E)),S=o.eql(o.mul(v,k),o.mul(T,E));return x&&S}negate(){return new M(this.X,o.neg(this.Y),this.Z)}double(){let{a:g,b:w}=i,v=o.mul(w,It),{X:E,Y:C,Z:T}=this,k=o.ZERO,x=o.ZERO,S=o.ZERO,R=o.mul(E,E),K=o.mul(C,C),H=o.mul(T,T),N=o.mul(E,C);return N=o.add(N,N),S=o.mul(E,T),S=o.add(S,S),k=o.mul(g,S),x=o.mul(v,H),x=o.add(k,x),k=o.sub(K,x),x=o.add(K,x),x=o.mul(k,x),k=o.mul(N,k),S=o.mul(v,S),H=o.mul(g,H),N=o.sub(R,H),N=o.mul(g,N),N=o.add(N,S),S=o.add(R,R),R=o.add(S,R),R=o.add(R,H),R=o.mul(R,N),x=o.add(x,R),H=o.mul(C,T),H=o.add(H,H),R=o.mul(H,N),k=o.sub(k,R),S=o.mul(H,K),S=o.add(S,S),S=o.add(S,S),new M(k,x,S)}add(g){yt(g);let{X:w,Y:v,Z:E}=this,{X:C,Y:T,Z:k}=g,x=o.ZERO,S=o.ZERO,R=o.ZERO,K=i.a,H=o.mul(i.b,It),N=o.mul(w,C),Q=o.mul(v,T),ee=o.mul(E,k),Be=o.add(w,v),U=o.add(C,T);Be=o.mul(Be,U),U=o.add(N,Q),Be=o.sub(Be,U),U=o.add(w,E);let re=o.add(C,k);return U=o.mul(U,re),re=o.add(N,ee),U=o.sub(U,re),re=o.add(v,E),x=o.add(T,k),re=o.mul(re,x),x=o.add(Q,ee),re=o.sub(re,x),R=o.mul(K,U),x=o.mul(H,ee),R=o.add(x,R),x=o.sub(Q,R),R=o.add(Q,R),S=o.mul(x,R),Q=o.add(N,N),Q=o.add(Q,N),ee=o.mul(K,ee),U=o.mul(H,U),Q=o.add(Q,ee),ee=o.sub(N,ee),ee=o.mul(K,ee),U=o.add(U,ee),N=o.mul(Q,U),S=o.add(S,N),N=o.mul(re,U),x=o.mul(Be,x),x=o.sub(x,N),N=o.mul(Be,Q),R=o.mul(re,R),R=o.add(R,N),new M(x,S,R)}subtract(g){return this.add(g.negate())}is0(){return this.equals(M.ZERO)}multiply(g){let{endo:w}=e;if(!r.isValidNot0(g))throw new Error("invalid scalar: out of range");let v,E,C=T=>nt.cached(this,T,k=>Zn(M,k));if(w){let{k1neg:T,k1:k,k2neg:x,k2:S}=wt(g),{p:R,f:K}=C(k),{p:H,f:N}=C(S);E=K.add(N),v=bo(w.beta,R,H,T,x)}else{let{p:T,f:k}=C(g);v=T,E=k}return Zn(M,[v,E])[0]}multiplyUnsafe(g){let{endo:w}=e,v=this;if(!r.isValid(g))throw new Error("invalid scalar: out of range");if(g===lt||v.is0())return M.ZERO;if(g===Ot)return v;if(nt.hasCache(this))return this.multiply(g);if(w){let{k1neg:E,k1:C,k2neg:T,k2:k}=wt(g),{p1:x,p2:S}=dr(M,v,C,k);return bo(w.beta,x,S,E,T)}else return nt.unsafe(v,g)}toAffine(g){return xt(this,g)}isTorsionFree(){let{isTorsionFree:g}=e;return s===Ot?!0:g?g(M,this):nt.unsafe(this,a).is0()}clearCofactor(){let{clearCofactor:g}=e;return s===Ot?this:g?g(M,this):this.multiplyUnsafe(s)}isSmallOrder(){return this.multiplyUnsafe(s).is0()}toBytes(g=!0){return Ln(g,"isCompressed"),this.assertValidity(),p(M,this,g)}toHex(g=!0){return _(this.toBytes(g))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}}let yo=r.BITS,nt=new _t(M,e.endo?Math.ceil(yo/2):yo);return M.BASE.precompute(8),M}function as(t){return Uint8Array.of(t?2:3)}function cs(t,e){return{secretKey:e.BYTES,publicKey:1+t.BYTES,publicKeyUncompressed:1+2*t.BYTES,publicKeyHasPrefix:!0,signature:2*e.BYTES}}var Zt={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},ls={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]},ds=BigInt(0),Dn=BigInt(2);function hs(t){let e=Zt.p,n=BigInt(3),o=BigInt(6),r=BigInt(11),i=BigInt(22),s=BigInt(23),a=BigInt(44),c=BigInt(88),l=t*t*t%e,h=l*l*t%e,u=F(h,n,e)*h%e,f=F(u,n,e)*h%e,p=F(f,Dn,e)*l%e,m=F(p,r,e)*p%e,b=F(m,i,e)*m%e,y=F(b,a,e)*b%e,B=F(y,c,e)*y%e,A=F(B,a,e)*b%e,$=F(A,n,e)*h%e,yt=F($,s,e)*m%e,wt=F(yt,o,e)*l%e,xt=F(wt,Dn,e);if(!Ht.eql(Ht.sqr(xt),t))throw new Error("Cannot find square root");return xt}var Ht=He(Zt.p,{sqrt:hs}),Ze=fr(Zt,{Fp:Ht,endo:ls});var pr={};function zt(t,...e){let n=pr[t];if(n===void 0){let o=Se(jo(t));n=se(o,o),pr[t]=n}return Se(se(n,...e))}var qn=t=>t.toBytes(!0).slice(1),Vn=t=>t%Dn===ds;function $n(t){let{Fn:e,BASE:n}=Ze,o=e.fromBytes(t),r=n.multiply(o);return{scalar:Vn(r.y)?o:e.neg(o),bytes:qn(r)}}function gr(t){let e=Ht;if(!e.isValidNot0(t))throw new Error("invalid x: Fail if x \u2265 p");let n=e.create(t*t),o=e.create(n*t+BigInt(7)),r=e.sqrt(o);Vn(r)||(r=e.neg(r));let i=Ze.fromAffine({x:t,y:r});return i.assertValidity(),i}var dt=Oe;function br(...t){return Ze.Fn.create(dt(zt("BIP0340/challenge",...t)))}function mr(t){return $n(t).bytes}function us(t,e,n=rt(32)){let{Fn:o}=Ze,r=O(t,void 0,"message"),{bytes:i,scalar:s}=$n(e),a=O(n,32,"auxRand"),c=o.toBytes(s^dt(zt("BIP0340/aux",a))),l=zt("BIP0340/nonce",c,i,r),{bytes:h,scalar:u}=$n(l),f=br(h,i,r),p=new Uint8Array(64);if(p.set(h,0),p.set(o.toBytes(o.create(u+f*s)),32),!yr(p,r,i))throw new Error("sign: Invalid signature produced");return p}function yr(t,e,n){let{Fp:o,Fn:r,BASE:i}=Ze,s=O(t,64,"signature"),a=O(e,void 0,"message"),c=O(n,32,"publicKey");try{let l=gr(dt(c)),h=dt(s.subarray(0,32));if(!o.isValidNot0(h))return!1;let u=dt(s.subarray(32,64));if(!r.isValidNot0(u))return!1;let f=br(r.toBytes(h),qn(l),a),p=i.multiplyUnsafe(u).add(l.multiplyUnsafe(r.neg(f))),{x:m,y:b}=p.toAffine();return!(p.is0()||!Vn(b)||m!==h)}catch{return!1}}var Y=(()=>{let n=(o=rt(48))=>rr(o,Zt.n);return{keygen:Un(n,mr),getPublicKey:mr,sign:us,verify:yr,Point:Ze,utils:{randomSecretKey:n,taggedHash:zt,lift_x:gr,pointToBytes:qn},lengths:{secretKey:32,publicKey:32,publicKeyHasPrefix:!1,signature:64,seed:48}}})();var bl=new TextDecoder("utf-8"),fs=new TextEncoder;function ps(t){if(t.length!==64)return!1;for(let e=0;e<64;e++){let n=t.charCodeAt(e);if(isNaN(n)||n<48||n>102||n>57&&n<97)return!1}return!0}var Ue=Symbol("verified"),ms=t=>t instanceof Object;function gs(t){if(!ms(t)||typeof t.kind!="number"||typeof t.content!="string"||typeof t.created_at!="number"||typeof t.pubkey!="string"||!ps(t.pubkey)||!Array.isArray(t.tags))return!1;for(let e=0;e<t.tags.length;e++){let n=t.tags[e];if(!Array.isArray(n))return!1;for(let o=0;o<n.length;o++)if(typeof n[o]!="string")return!1}return!0}var bs=class{generateSecretKey(){return Y.utils.randomSecretKey()}getPublicKey(t){return _(Y.getPublicKey(t))}finalizeEvent(t,e){let n=t;return n.pubkey=_(Y.getPublicKey(e)),n.id=Wn(n),n.sig=_(Y.sign(I(Wn(n)),e)),n[Ue]=!0,n}verifyEvent(t){if(typeof t[Ue]=="boolean")return t[Ue];try{let e=Wn(t);if(e!==t.id)return t[Ue]=!1,!1;let n=Y.verify(I(t.sig),I(e),I(t.pubkey));return t[Ue]=n,n}catch{return t[Ue]=!1,!1}}};function ys(t){if(!gs(t))throw new Error("can't serialize event with wrong or missing properties");return JSON.stringify([0,t.pubkey,t.created_at,t.kind,t.tags,t.content])}function Wn(t){let e=Se(fs.encode(ys(t)));return _(e)}var Ut=new bs,wr=Ut.generateSecretKey,wl=Ut.getPublicKey,xr=Ut.finalizeEvent,jn=Ut.verifyEvent;var ws={titleTo:t=>`To ${t}`,close:"Close",back:"Back",zap:"Send a Zap",zapShort:"Zap",zapAmount:t=>`Send ${t} sats`,received:"Received Zaps",openList:"Open the list of Zaps",loading:"Loading...",empty:["No Zaps yet!","Send the first Zap!"],more:"Show more",showing:t=>`Showing ${t} Zaps`,noneVerified:"No Zaps could be verified yet.",openUnverified:"See the unverified Zaps",unreachable:"Couldn't reach the relays.",retry:"Try again",anonymousSender:"anonymous",nameless:"nameless",unverified:"unverified",unverifiedHint:"This can't be shown to come from the recipient's current wallet. It may be from a wallet they used before, for somebody else, or fake.",openPost:"Open the zapped post",sendTo:"To",you:"You",preview:"This is how it will look",amount:"Amount in sats",pickAmount:"Pick an amount",comment:"Comment (optional)",anonymous:"Zap anonymously",publicNamed:"Anyone will be able to see your name, the amount and your comment.",publicAnonymous:"Your name won't be shown. Anyone will be able to see the amount and your comment.",noExtension:"No Nostr extension was found, so this Zap will be anonymous.",split:t=>`This post asks to split Zaps between ${t} people. This Zap will go to the author alone.`,doubts:{contact:"The relay names this account as its contact. That may not be where its operator wants to receive money, so check who it is first.",otherAdmin:"This Zap goes to somebody other than the administrator that the relay names. Check who it is first.",unknownAdmin:"It couldn't be checked whether this account runs the relay. Check who it is first.",chosen:"Whoever placed this button chose the recipient, who may not be the owner of what you are zapping."},checkingRecipient:"Checking the recipient...",confirmContact:"Zap this account",gettingInvoice:"Getting an invoice...",wholeSats:"Enter a whole number of sats.",range:(t,e)=>`The recipient's wallet accepts ${t} to ${e} sats.`,payment:"Payment",payTo:t=>`to ${t}`,waiting:"Waiting for the payment... If you have paid already, you can close this. Don't pay again.",copy:"Copy invoice",copied:"Copied!",copyFailed:"Couldn't copy",browserWallet:"Pay with the browser wallet",browserWalletFailed:"The browser wallet didn't pay. You can pay with the QR code instead.",wallet:"Lightning wallet",defaultWallet:"Default wallet",otherWallet:"Another wallet",openWallet:"Open wallet",sent:"Payment sent. Waiting for the Zap to arrive...",arrived:"Your Zap has arrived",errors:{noPost:"Couldn't find the post to zap on the relays.",noRecipient:"This page doesn't say who receives its Zaps, so there is nobody to zap.",relayUnreachable:"Couldn't read the relay's information, so there is nobody to zap.",noRelayContact:"The relay doesn't say whose it is, so there is nobody to zap.",noProfile:"Couldn't find the recipient's profile on the relays.",noAddress:"The recipient has no Lightning address, so they can't receive Zaps.",walletUnreachable:"Couldn't reach the recipient's Lightning wallet.",zapsUnsupported:"The recipient's wallet doesn't support Zaps.",walletInvalid:"The recipient's wallet sent an invalid answer.",walletRefused:"The recipient's wallet refused the request.",wrongAmount:"The recipient's wallet sent an invoice for a different amount, so it isn't shown.",notSigned:"The Zap wasn't signed. Try again, or send it anonymously.",badSignature:"The Nostr extension returned an invalid signature."},unknownError:"Something went wrong. Please try again."},xs={titleTo:t=>`${t} \u3078\u306EZap`,close:"\u9589\u3058\u308B",back:"\u623B\u308B",zap:"Zap\u3092\u9001\u308B",zapShort:"Zap",zapAmount:t=>`${t} sats\u3092\u9001\u308B`,received:"\u5C4A\u3044\u305FZap",openList:"Zap\u306E\u4E00\u89A7\u3092\u958B\u304F",loading:"\u8AAD\u307F\u8FBC\u307F\u4E2D...",empty:["\u307E\u3060Zap\u304C\u3042\u308A\u307E\u305B\u3093","\u6700\u521D\u306EZap\u3092\u9001\u308D\u3046\uFF01"],more:"\u3082\u3063\u3068\u898B\u308B",showing:t=>`${t}\u4EF6\u306EZap\u3092\u8868\u793A\u3057\u3066\u3044\u307E\u3059`,noneVerified:"\u78BA\u8A8D\u3067\u304D\u305FZap\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093\u3002",openUnverified:"\u672A\u78BA\u8A8D\u306EZap\u3092\u898B\u308B",unreachable:"\u30EA\u30EC\u30FC\u306B\u3064\u306A\u304C\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",retry:"\u3082\u3046\u4E00\u5EA6\u8A66\u3059",anonymousSender:"\u533F\u540D",nameless:"\u540D\u524D\u306A\u3057",unverified:"\u672A\u78BA\u8A8D",unverifiedHint:"\u53D7\u53D6\u4EBA\u304C\u4ECA\u4F7F\u3063\u3066\u3044\u308B\u30A6\u30A9\u30EC\u30C3\u30C8\u304B\u3089\u51FA\u305F\u3082\u306E\u3060\u3068\u78BA\u8A8D\u3067\u304D\u307E\u305B\u3093\u3002\u4EE5\u524D\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3084\u5225\u306E\u4EBA\u306B\u5C4A\u3044\u305F\u3082\u306E\u304B\u3001\u507D\u306EZap\u306E\u53EF\u80FD\u6027\u304C\u3042\u308A\u307E\u3059\u3002",openPost:"Zap\u3055\u308C\u305F\u6295\u7A3F\u3092\u958B\u304F",sendTo:"\u9001\u308A\u5148",you:"\u3042\u306A\u305F",preview:"\u3053\u3046\u8868\u793A\u3055\u308C\u307E\u3059",amount:"\u91D1\u984D\uFF08sats\uFF09",pickAmount:"\u91D1\u984D\u3092\u9078\u3076",comment:"\u30B3\u30E1\u30F3\u30C8\uFF08\u4EFB\u610F\uFF09",anonymous:"\u533F\u540D\u3067\u9001\u308B",publicNamed:"\u3042\u306A\u305F\u306E\u540D\u524D\u3001\u91D1\u984D\u3001\u30B3\u30E1\u30F3\u30C8\u306F\u8AB0\u3067\u3082\u898B\u3089\u308C\u307E\u3059\u3002",publicAnonymous:"\u540D\u524D\u306F\u51FA\u307E\u305B\u3093\u3002\u91D1\u984D\u3068\u30B3\u30E1\u30F3\u30C8\u306F\u8AB0\u3067\u3082\u898B\u3089\u308C\u307E\u3059\u3002",noExtension:"Nostr\u306E\u62E1\u5F35\u6A5F\u80FD\u304C\u898B\u3064\u304B\u3089\u306A\u3044\u305F\u3081\u3001\u533F\u540D\u306EZap\u306B\u306A\u308A\u307E\u3059\u3002",split:t=>`\u3053\u306E\u6295\u7A3F\u306FZap\u3092${t}\u4EBA\u3067\u5206\u3051\u308B\u8A2D\u5B9A\u3067\u3059\u304C\u3001\u3053\u306EZap\u306F\u6295\u7A3F\u8005\u3060\u3051\u306B\u5C4A\u304D\u307E\u3059\u3002`,doubts:{contact:"\u30EA\u30EC\u30FC\u304C\u9023\u7D61\u5148\u3068\u3057\u3066\u516C\u958B\u3057\u3066\u3044\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002\u904B\u55B6\u8005\u306E\u53D7\u53D6\u53E3\u3068\u306F\u9650\u3089\u306A\u3044\u306E\u3067\u3001\u5148\u306B\u8AB0\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304B\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",otherAdmin:"\u3053\u306EZap\u306F\u3001\u30EA\u30EC\u30FC\u304C\u516C\u958B\u3057\u3066\u3044\u308B\u7BA1\u7406\u8005\u3068\u306F\u5225\u306E\u4EBA\u306B\u5C4A\u304D\u307E\u3059\u3002\u5148\u306B\u8AB0\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304B\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",unknownAdmin:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u30EA\u30EC\u30FC\u306E\u7BA1\u7406\u8005\u304B\u3069\u3046\u304B\u3092\u78BA\u304B\u3081\u3089\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u5148\u306B\u8AB0\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304B\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",chosen:"\u53D7\u3051\u53D6\u308B\u4EBA\u306F\u3001\u3053\u306E\u30DC\u30BF\u30F3\u3092\u7F6E\u3044\u305F\u4EBA\u304C\u6C7A\u3081\u3066\u3044\u307E\u3059\u3002\u5B9B\u5148\u306E\u6301\u3061\u4E3B\u3068\u306F\u9650\u308A\u307E\u305B\u3093\u3002"},checkingRecipient:"\u53D7\u53D6\u4EBA\u3092\u78BA\u8A8D\u4E2D...",confirmContact:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u306B\u9001\u308B",gettingInvoice:"\u30A4\u30F3\u30DC\u30A4\u30B9\u3092\u53D6\u5F97\u4E2D...",wholeSats:"sats\u3092\u6574\u6570\u3067\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",range:(t,e)=>`\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304C\u53D7\u3051\u53D6\u308C\u308B\u306E\u306F${t}\u301C${e} sats\u3067\u3059\u3002`,payment:"\u652F\u6255\u3044",payTo:t=>`\u5B9B\u5148: ${t}`,waiting:"\u652F\u6255\u3044\u3092\u5F85\u3063\u3066\u3044\u307E\u3059... \u652F\u6255\u3044\u6E08\u307F\u306A\u3089\u9589\u3058\u3066\u304B\u307E\u3044\u307E\u305B\u3093\u3002\u3082\u3046\u4E00\u5EA6\u6255\u3046\u5FC5\u8981\u306F\u3042\u308A\u307E\u305B\u3093\u3002",copy:"\u30A4\u30F3\u30DC\u30A4\u30B9\u3092\u30B3\u30D4\u30FC",copied:"\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F",copyFailed:"\u30B3\u30D4\u30FC\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F",browserWallet:"\u30D6\u30E9\u30A6\u30B6\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3067\u6255\u3046",browserWalletFailed:"\u30D6\u30E9\u30A6\u30B6\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3067\u306F\u652F\u6255\u308F\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002QR\u30B3\u30FC\u30C9\u3067\u3082\u652F\u6255\u3048\u307E\u3059\u3002",wallet:"\u30E9\u30A4\u30C8\u30CB\u30F3\u30B0\u30A6\u30A9\u30EC\u30C3\u30C8",defaultWallet:"\u6A19\u6E96\u306E\u30A6\u30A9\u30EC\u30C3\u30C8",otherWallet:"\u307B\u304B\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3092\u9078\u3076",openWallet:"\u30A6\u30A9\u30EC\u30C3\u30C8\u3092\u958B\u304F",sent:"\u652F\u6255\u3044\u307E\u3057\u305F\u3002Zap\u304C\u5C4A\u304F\u306E\u3092\u5F85\u3063\u3066\u3044\u307E\u3059...",arrived:"Zap\u304C\u5C4A\u304D\u307E\u3057\u305F",errors:{noPost:"Zap\u3059\u308B\u6295\u7A3F\u304C\u30EA\u30EC\u30FC\u306B\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",noRecipient:"\u3053\u306E\u30DA\u30FC\u30B8\u306B\u306FZap\u306E\u53D7\u53D6\u4EBA\u304C\u8A2D\u5B9A\u3055\u308C\u3066\u3044\u306A\u3044\u305F\u3081\u3001\u9001\u308A\u5148\u304C\u3042\u308A\u307E\u305B\u3093\u3002",relayUnreachable:"\u30EA\u30EC\u30FC\u306E\u60C5\u5831\u3092\u8AAD\u3081\u306A\u3044\u305F\u3081\u3001Zap\u306E\u9001\u308A\u5148\u304C\u5206\u304B\u308A\u307E\u305B\u3093\u3002",noRelayContact:"\u30EA\u30EC\u30FC\u304C\u7BA1\u7406\u8005\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u516C\u958B\u3057\u3066\u3044\u306A\u3044\u305F\u3081\u3001Zap\u306E\u9001\u308A\u5148\u304C\u3042\u308A\u307E\u305B\u3093\u3002",noProfile:"\u53D7\u53D6\u4EBA\u306E\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u304C\u30EA\u30EC\u30FC\u306B\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",noAddress:"\u53D7\u53D6\u4EBA\u304C\u30E9\u30A4\u30C8\u30CB\u30F3\u30B0\u30A2\u30C9\u30EC\u30B9\u3092\u8A2D\u5B9A\u3057\u3066\u3044\u306A\u3044\u305F\u3081\u3001Zap\u3092\u9001\u308C\u307E\u305B\u3093\u3002",walletUnreachable:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306B\u3064\u306A\u304C\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",zapsUnsupported:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306FZap\u306B\u5BFE\u5FDC\u3057\u3066\u3044\u307E\u305B\u3093\u3002",walletInvalid:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304B\u3089\u6B63\u3057\u3044\u5FDC\u7B54\u304C\u3042\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",walletRefused:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306B\u65AD\u3089\u308C\u307E\u3057\u305F\u3002",wrongAmount:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304B\u3089\u9055\u3046\u91D1\u984D\u306E\u30A4\u30F3\u30DC\u30A4\u30B9\u304C\u5C4A\u3044\u305F\u305F\u3081\u3001\u8868\u793A\u3057\u307E\u305B\u3093\u3002",notSigned:"\u7F72\u540D\u3055\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u8A66\u3059\u304B\u3001\u533F\u540D\u3067\u9001\u3063\u3066\u304F\u3060\u3055\u3044\u3002",badSignature:"Nostr\u306E\u62E1\u5F35\u6A5F\u80FD\u304B\u3089\u6B63\u3057\u3044\u7F72\u540D\u304C\u8FD4\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002"},unknownError:"\u3046\u307E\u304F\u3044\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u8A66\u3057\u3066\u304F\u3060\u3055\u3044\u3002"},vs={en:ws,ja:xs};function De(t){let e=t?[t]:navigator.languages;for(let n of e){let o=n.toLowerCase().split("-")[0];if(o==="ja"||o==="en")return o}return"en"}var X=t=>vs[t];function ht(t,e){if(t.length<=e)return t;let n=[...t];return n.length>e?`${n.slice(0,e-1).join("")}\u2026`:t}var Dt=(t,e,n)=>t.length>e?`${t.slice(0,e-n-1)}\u2026${t.slice(-n)}`:t;function ue(t,e){if(!(t instanceof P))return e.unknownError;let n=e.errors[t.code];return t.detail?`${n} (${t.detail})`:n}var P=class extends Error{code;detail;constructor(e,n){super(n?`${e}: ${n}`:e),this.code=e,this.detail=n}},Es=/^[0-9a-f]{64}$/i,ks=/^([a-z0-9._+-]+)@([a-z0-9-]+(?:\.[a-z0-9-]+)+(?::\d+)?)$/i,Ss=90,Ts=50,vr=t=>Dt(t,Ss,Ts);function Gn(t){let e=t.lud16?.match(ks);if(e){let[n,o,r]=e;return{url:`https://${r}/.well-known/lnurlp/${encodeURIComponent(o.toLowerCase())}`,label:vr(n)}}if(t.lud06)try{let{prefix:n,words:o}=ae.decode(t.lud06.toLowerCase(),2e3),r=new URL(new TextDecoder().decode(ae.fromWords(o)));if(n==="lnurl"&&r.protocol==="https:")return{url:r.href,label:vr(r.host)}}catch{}}var As=t=>ae.encode("lnurl",ae.toWords(new TextEncoder().encode(t)),2e3),Rs=300*1e3,Fn=new Map;function Er(t){let e=Fn.get(t.url);if(e&&e.expiresAt>Date.now())return e.provider;let n=Ls(t);return Fn.set(t.url,{provider:n,expiresAt:Date.now()+Rs}),n.catch(()=>Fn.delete(t.url)),n}async function Ls(t){let e=await Sr(t.url),{callback:n,allowsNostr:o,nostrPubkey:r,minSendable:i,maxSendable:s,commentAllowed:a}=e;if(o!==!0||typeof r!="string"||!Es.test(r))throw new P("zapsUnsupported");if(typeof n!="string"||!Ps(n))throw new P("walletInvalid");return{label:t.label,lnurl:As(t.url),callback:n,nostrPubkey:r.toLowerCase(),minMsats:Number(i)||1e3,maxMsats:Number(s)||1/0,commentAllowed:Number(a)||0}}async function kr(t,e,n){let o=new URL(t.callback);o.searchParams.set("amount",String(n)),o.searchParams.set("nostr",JSON.stringify(e)),o.searchParams.set("lnurl",t.lnurl);let r=e.content;r&&r.length<=t.commentAllowed&&o.searchParams.set("comment",r);let{pr:i}=await Sr(o.href);if(typeof i!="string")throw new P("walletInvalid");if(Yn(i)!==n)throw new P("wrongAmount");return i}var Cs=21e6*1e8*1e3;function Yn(t){let e=Ns(t);return e!==void 0&&e<=Cs?e:void 0}function Ns(t){let e=t.match(/^lnbc(\d+)([munp]?)1[02-9ac-hj-np-z]+$/i);if(!e)return;let n=BigInt(e[1]);switch(e[2].toLowerCase()){case"m":return Number(n*100000000n);case"u":return Number(n*100000n);case"n":return Number(n*100n);case"p":return n%10n===0n?Number(n/10n):void 0;default:return Number(n*100000000000n)}}function Ps(t){try{return new URL(t).protocol==="https:"}catch{return!1}}async function Sr(t){let e;try{e=await(await fetch(t,{signal:AbortSignal.timeout(15e3),credentials:"omit"})).json()}catch{throw new P("walletUnreachable")}if(!e||typeof e!="object")throw new P("walletInvalid");let n=e;if(n.status==="ERROR")throw new P("walletRefused",typeof n.reason=="string"?n.reason.slice(0,200):void 0);return n}var V=(t,e)=>t.tags.find(n=>n[0]===e)?.[1];var Bs=1440*60,$t=({signer:t,recipient:e},n)=>t===n.signer&&e===n.pubkey;function Tr(t){let{target:e,recipient:n,kind:o,msats:r,comment:i,relays:s,lnurl:a}=t,c=[["relays",...s],["amount",String(r)],["lnurl",a],["p",n]];return e.eventId&&c.push(["e",e.eventId]),e.address&&c.push(["a",e.address]),o!==void 0&&c.push(["k",String(o)]),{kind:9734,created_at:Math.floor(Date.now()/1e3),content:i,tags:c}}function Ar(t){return xr({...t,tags:[...t.tags,["anon"]]},wr())}async function Rr(t){let e;try{e=await window.nostr?.signEvent(t)}catch{}if(!e)throw new P("notSigned");let{id:n,pubkey:o,created_at:r,kind:i,tags:s,content:a,sig:c}=e,l={id:n,pubkey:o,created_at:r,kind:i,tags:s,content:a,sig:c};if(!(i===t.kind&&a===t.content&&JSON.stringify(s)===JSON.stringify(t.tags))||!jn(l))throw new P("badSignature");return l}function Lr(t,e){if(t.kind!==9735||t.created_at>Date.now()/1e3+Bs)return;let n=V(t,"bolt11"),o=V(t,"description");if(!n||!o)return;let r=Ms(o);if(!r)return;let i=Yn(n),s=V(r,"amount");if(!i||s!==void 0&&Number(s)!==i)return;let a=V(r,"e"),c=V(r,"a");if(e.type==="profile"&&V(r,"p")===e.pubkey||e.type==="event"&&a===e.eventId||e.address!==void 0&&c===e.address)return{id:t.id,createdAt:t.created_at,signer:t.pubkey,recipient:V(r,"p"),sender:r.tags.some(h=>h[0]==="anon")?void 0:r.pubkey,comment:r.content.trim(),msats:i,invoice:n.toLowerCase(),zappedEventId:a,zappedAddress:c}}function Ms(t){let e=t.replace(/[\u0000-\u001f]/g,n=>`\\u${n.charCodeAt(0).toString(16).padStart(4,"0")}`);for(let n of new Set([t,e]))try{let o=JSON.parse(n),r=typeof o=="string"?JSON.parse(o):o;if(r.kind===9734&&jn(r))return r}catch{}}function Xn(t){let e=t.tags.filter(o=>o[0]==="zap"&&/^[0-9a-f]{64}$/.test(o[1]??"")),n=e.some(o=>o[3]);return e.filter(o=>!n||Number(o[3])>0).map(o=>({pubkey:o[1],relay:o[2]||void 0}))}var _s=600,$e=class{#e;#o;#t;#n;#c;#s=new Set;#i=new AbortController;#r=Math.floor(Date.now()/1e3);#a=1/0;#d=!1;#l;#f;constructor(e,n,o,r){this.#e=e,this.#o=n.then(i=>this.#t=i),this.#o.catch(()=>{}),this.#n=[{relays:o,hasAnswered:!1,isDone:!1}],this.#c=r}get#u(){return this.#n.flatMap(({relays:e})=>e)}addRelays(e){let n=this.#u,o=e.filter(i=>!n.includes(i));if(o.length===0||this.#i.signal.aborted)return!1;let r={relays:o,hasAnswered:!1,isDone:!1};return this.#n.push(r),this.#d&&this.#t&&this.#m(r,this.#t),this.#l&&this.listen(),!0}async loadMore(){this.#d=!0;let e=await this.#o,n=({until:o=1/0})=>o;for(;;){let o=this.#n.filter(({isDone:l})=>!l);if(o.length===0)return"end";let r=Math.max(...o.map(n));if(r<this.#a)return this.#a=r,"more";let i=o.filter(l=>n(l)===r),s=l=>Promise.all(l.map(h=>h.loading??this.#m(h,e))),a=await s(i),c=i.filter((l,h)=>!a[h]);if(c.length>0&&c.length===i.length){let l=await s(o.filter(f=>!i.includes(f))),h=c.some(({hasAnswered:f})=>f),u=this.#n.some(({hasAnswered:f})=>f);if(!l.some(Boolean)&&(h||!u))return"unreachable"}if(this.#i.signal.aborted)return"end";for(let l of c)l.isDone=!0}}#m(e,n){return e.loading=this.#p(e,n).finally(()=>e.loading=void 0),e.loading}async#p(e,{receiptFilter:n}){let{relays:o,until:r}=e,i=new Map,s=!1;if(!await this.#e.collect(o,{...n,limit:20,until:r},l=>{i.set(l.id,l.created_at),s=this.#h(l)||s},{timeoutMs:8e3,signal:this.#i.signal}))return!1;if(e.hasAnswered=!0,i.size<20)return e.isDone=!0,!0;let c=[...i.values()].sort((l,h)=>h-l)[19];return e.until=s||c!==r?c:c-1,!0}listen({reconnect:e=!1}={}){if(this.#i.signal.aborted)return;if(!this.#t){this.#o.then(()=>this.listen()).catch(()=>{});return}this.#l?.(),e&&!this.#n.some(({loading:o})=>o)&&this.#e.disconnect(this.#u);let n=this.#f?{kinds:[9735],"#p":[this.#f]}:this.#t.receiptFilter;this.#l=this.#e.subscribe(this.#u,{...n,since:this.#r-_s},o=>this.#h(o))}expectFrom(e){e!==this.#f&&(this.#f=e,this.listen())}close(){this.#i.abort(),this.#l?.()}#h(e){if(!this.#t||this.#i.signal.aborted||this.#s.has(e.id))return!1;this.#s.add(e.id);let n=Lr(e,this.#t);if(!n)return!0;let o=`${n.signer} ${n.invoice}`;return this.#s.has(o)||this.#c(n),this.#s.add(o),!0}};async function Cr(t,e,n,o){return n.length===0||!await Os(t,e,n,o)?G:n.some(r=>G.includes(r))?n:[...n,G[0]]}function Os(t,e,n,o){let r={kinds:[9735],"#p":[e],limit:1};return new Promise(i=>{let s=n.map(async a=>{await t.collect([a],r,()=>{},{timeoutMs:3e3,signal:o})&&i(!0)});Promise.all(s).then(()=>i(!1))})}var Ul=new TextDecoder("utf-8"),Hs=new TextEncoder;function Ve(t){try{t.indexOf("://")===-1&&(t="wss://"+t);let e=new URL(t);return e.protocol==="http:"?e.protocol="ws:":e.protocol==="https:"&&(e.protocol="wss:"),e.pathname=e.pathname.replace(/\/+/g,"/"),e.pathname.endsWith("/")&&(e.pathname=e.pathname.slice(0,-1)),(e.port==="80"&&e.protocol==="ws:"||e.port==="443"&&e.protocol==="wss:")&&(e.port=""),e.searchParams.sort(),e.hash="",e.toString()}catch{throw new Error(`Invalid URL: ${t}`)}}function zs(t){if(t.length!==64)return!1;for(let e=0;e<64;e++){let n=t.charCodeAt(e);if(isNaN(n)||n<48||n>102||n>57&&n<97)return!1}return!0}var qe=Symbol("verified"),Zs=t=>t instanceof Object;function Us(t){if(!Zs(t)||typeof t.kind!="number"||typeof t.content!="string"||typeof t.created_at!="number"||typeof t.pubkey!="string"||!zs(t.pubkey)||!Array.isArray(t.tags))return!1;for(let e=0;e<t.tags.length;e++){let n=t.tags[e];if(!Array.isArray(n))return!1;for(let o=0;o<n.length;o++)if(typeof n[o]!="string")return!1}return!0}var Ds=class{generateSecretKey(){return Y.utils.randomSecretKey()}getPublicKey(t){return _(Y.getPublicKey(t))}finalizeEvent(t,e){let n=t;return n.pubkey=_(Y.getPublicKey(e)),n.id=Qn(n),n.sig=_(Y.sign(I(Qn(n)),e)),n[qe]=!0,n}verifyEvent(t){if(typeof t[qe]=="boolean")return t[qe];try{let e=Qn(t);if(e!==t.id)return t[qe]=!1,!1;let n=Y.verify(I(t.sig),I(e),I(t.pubkey));return t[qe]=n,n}catch{return t[qe]=!1,!1}}};function $s(t){if(!Us(t))throw new Error("can't serialize event with wrong or missing properties");return JSON.stringify([0,t.pubkey,t.created_at,t.kind,t.tags,t.content])}function Qn(t){let e=Se(Hs.encode($s(t)));return _(e)}var qt=new Ds,$l=qt.generateSecretKey,ql=qt.getPublicKey,Vl=qt.finalizeEvent,qs=qt.verifyEvent,Vs=22242;function Ws(t,e){if(t.ids&&t.ids.indexOf(e.id)===-1||t.kinds&&t.kinds.indexOf(e.kind)===-1||t.authors&&t.authors.indexOf(e.pubkey)===-1)return!1;for(let n in t)if(n[0]==="#"){let o=n.slice(1),r=t[`#${o}`];if(r&&!e.tags.find(([i,s])=>i===n.slice(1)&&r.indexOf(s)!==-1))return!1}return!(t.since&&e.created_at<t.since||t.until&&e.created_at>t.until)}function js(t,e){for(let n=0;n<t.length;n++)if(Ws(t[n],e))return!0;return!1}function Fs(t,e){let n=e.length+3,o=t.indexOf(`"${e}":`)+n,r=t.slice(o).indexOf('"')+o+1;return t.slice(r,r+64)}function Ks(t){let e=t.slice(0,22).indexOf('"EVENT"');if(e===-1)return null;let n=t.slice(e+7+1).indexOf('"');if(n===-1)return null;let o=e+7+1+n,r=t.slice(o+1,80).indexOf('"');if(r===-1)return null;let i=o+1+r;return t.slice(o+1,i)}function Gs(t,e){return{kind:Vs,created_at:Math.floor(Date.now()/1e3),tags:[["relay",t],["challenge",e]],content:""}}var eo=class extends Error{constructor(t,e){super(`Tried to send message '${t} on a closed connection to ${e}.`),this.name="SendingOnClosedConnection"}},Nr=class{url;_connected=!1;onclose=null;onnotice=t=>console.debug(`NOTICE from ${this.url}: ${t}`);onauth;baseEoseTimeout=4400;publishTimeout=4400;pingFrequency=29e3;pingTimeout=2e4;resubscribeBackoff=[1e4,1e4,1e4,2e4,2e4,3e4,6e4];openSubs=new Map;enablePing;enableReconnect;idleTimeout=0;idleSince=Date.now();ongoingOperations=0;reconnectTimeoutHandle;pingIntervalHandle;reconnectAttempts=0;skipReconnection=!1;idleTimeoutHandle;connectionPromise;openCountRequests=new Map;openEventPublishes=new Map;ws;challenge;authPromise;serial=0;verifyEvent;_WebSocket;constructor(t,e){this.url=Ve(t),this.verifyEvent=e.verifyEvent,this._WebSocket=e.websocketImplementation||WebSocket,this.enablePing=e.enablePing,this.enableReconnect=e.enableReconnect||!1,e.idleTimeout&&(this.idleTimeout=e.idleTimeout)}static async connect(t,e){let n=new Nr(t,e);return await n.connect(e),n}closeAllSubscriptions(t){for(let[e,n]of this.openSubs)n.close(t);this.openSubs.clear();for(let[e,n]of this.openEventPublishes)n.reject(new Error(t));this.openEventPublishes.clear();for(let[e,n]of this.openCountRequests)n.reject(new Error(t));this.openCountRequests.clear()}get connected(){return this._connected}clearIdleTimeout(){this.idleTimeoutHandle&&(clearTimeout(this.idleTimeoutHandle),this.idleTimeoutHandle=void 0)}scheduleIdleClose(){this.clearIdleTimeout(),this.idleTimeout>0&&(this.idleTimeoutHandle=setTimeout(()=>{this.ongoingOperations===0&&this.idleSince&&this.close()},this.idleTimeout))}async reconnect(){let t=this.resubscribeBackoff[Math.min(this.reconnectAttempts,this.resubscribeBackoff.length-1)];this.reconnectAttempts++,this.reconnectTimeoutHandle=setTimeout(async()=>{try{await this.connect()}catch{}},t)}handleHardClose(t){this.ws&&(this.ws.onopen=null,this.ws.onerror=null,this.ws.onclose=null),this.pingIntervalHandle&&(clearInterval(this.pingIntervalHandle),this.pingIntervalHandle=void 0),this._connected=!1,this.connectionPromise=void 0,this.idleSince=void 0,this.clearIdleTimeout(),this.enableReconnect&&!this.skipReconnection?this.reconnect():(this.onclose?.(),this.closeAllSubscriptions(t))}async connect(t){let e;return this.connectionPromise?this.connectionPromise:(this.challenge=void 0,this.authPromise=void 0,this.skipReconnection=!1,this.connectionPromise=new Promise((n,o)=>{t?.timeout&&(e=setTimeout(()=>{o("connection timed out"),this.connectionPromise=void 0,this.reconnectAttempts===0&&(this.skipReconnection=!0),this.ws?.close?.(),this.handleHardClose("relay connection timed out")},t.timeout)),t?.abort&&(t.abort.onabort=o);try{this.ws=new this._WebSocket(this.url)}catch(r){clearTimeout(e),o(r);return}this.ws.onopen=()=>{this.reconnectTimeoutHandle&&(clearTimeout(this.reconnectTimeoutHandle),this.reconnectTimeoutHandle=void 0),clearTimeout(e),this._connected=!0;let r=this.reconnectAttempts>0;this.reconnectAttempts=0;for(let i of this.openSubs.values()){i.eosed=!1;let s=r?i.lastEmitted:void 0,a;if(s!==void 0){a=i.filters.map(l=>l.since),i.filters=i.filters.map(l=>({...l}));let c=Math.min(Math.floor(Date.now()/1e3),s);for(let l of i.filters)l.since=c}if(i.fire(),a)for(let c=0;c<i.filters.length;c++){let l=a[c];l===void 0?delete i.filters[c].since:i.filters[c].since=l}}this.enablePing&&(this.pingIntervalHandle=setInterval(()=>this.pingpong(),this.pingFrequency)),n()},this.ws.onerror=()=>{clearTimeout(e),o("connection failed"),this.connectionPromise=void 0,this.reconnectAttempts===0&&(this.skipReconnection=!0),this.ws?.close?.(),this.handleHardClose("relay connection failed")},this.ws.onclose=r=>{clearTimeout(e),o(r.message||"websocket closed"),this.handleHardClose("relay connection closed")},this.ws.onmessage=this._onmessage.bind(this)}),this.connectionPromise)}waitForPingPong(){return new Promise(t=>{this.ws.once("pong",()=>t(!0)),this.ws.ping()})}waitForDummyReq(){return new Promise((t,e)=>{if(!this.connectionPromise)return e(new Error(`no connection to ${this.url}, can't ping`));try{let n=this.subscribe([{ids:["aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"],limit:1}],{label:"<forced-ping>",oneose:()=>{t(!0),n.close()},onclose(){t(!0)},eoseTimeout:this.pingTimeout+1e3})}catch(n){e(n)}})}async pingpong(){this.ws?.readyState===1&&(await Promise.any([this.ws&&this.ws.ping&&this.ws.once?this.waitForPingPong():this.waitForDummyReq(),new Promise(e=>setTimeout(()=>e(!1),this.pingTimeout))])||this.ws?.readyState===this._WebSocket.OPEN&&this.ws?.close())}async send(t){if(!this.connectionPromise)throw new eo(t,this.url);this.connectionPromise.then(()=>{this.ws?.send(t)})}async auth(t){let e=this.challenge;if(!e)throw new Error("can't perform auth, no challenge was received");if(this.authPromise)return this.authPromise;let n=new Promise(async(o,r)=>{try{let i=await t(Gs(this.url,e)),s=setTimeout(()=>{let a=this.openEventPublishes.get(i.id);a&&(a.reject(new Error("auth timed out")),this.openEventPublishes.delete(i.id))},this.publishTimeout);this.openEventPublishes.set(i.id,{resolve:o,reject:r,timeout:s});try{await this.send('["AUTH",'+JSON.stringify(i)+"]")}catch(a){throw clearTimeout(s),this.openEventPublishes.delete(i.id),a}}catch(i){r(i)}});return n.catch(()=>{this.authPromise===n&&(this.authPromise=void 0)}),this.authPromise=n,n}async publish(t){this.idleSince=void 0,this.clearIdleTimeout(),this.ongoingOperations++;let e=new Promise((n,o)=>{let r=setTimeout(()=>{let i=this.openEventPublishes.get(t.id);i&&(i.reject(new Error("publish timed out")),this.openEventPublishes.delete(t.id))},this.publishTimeout);this.openEventPublishes.set(t.id,{resolve:n,reject:o,timeout:r})});try{await this.send('["EVENT",'+JSON.stringify(t)+"]")}catch(n){let o=this.openEventPublishes.get(t.id);o&&(o.reject(n),this.openEventPublishes.delete(t.id))}return this.ongoingOperations--,this.ongoingOperations===0&&(this.idleSince=Date.now(),this.scheduleIdleClose()),e}async count(t,e){return(await this.countWithHLL(t,e)).count}async countWithHLL(t,e){this.serial++;let n=e?.id||"count:"+this.serial,o=new Promise((r,i)=>{this.openCountRequests.set(n,{resolve:r,reject:i})});try{await this.send('["COUNT","'+n+'",'+JSON.stringify(t).substring(1))}catch(r){let i=this.openCountRequests.get(n);i&&(i.reject(r),this.openCountRequests.delete(n))}return o}subscribe(t,e){e.label!=="<forced-ping>"&&(this.idleSince=void 0,this.clearIdleTimeout(),this.ongoingOperations++);let n=this.prepareSubscription(t,e);return n.fire(),e.abort&&(e.abort.onabort=()=>n.close(String(e.abort.reason||"<aborted>"))),n}prepareSubscription(t,e){this.serial++;let n=e.id||(e.label?e.label+":":"sub:")+this.serial,o=new Ys(this,n,t,e);return this.openSubs.set(n,o),o}close(){this.skipReconnection=!0,this.reconnectTimeoutHandle&&(clearTimeout(this.reconnectTimeoutHandle),this.reconnectTimeoutHandle=void 0),this.pingIntervalHandle&&(clearInterval(this.pingIntervalHandle),this.pingIntervalHandle=void 0),this.closeAllSubscriptions("relay connection closed by us"),this._connected=!1,this.connectionPromise=void 0,this.idleSince=void 0,this.clearIdleTimeout(),this.onclose?.(),this.ws&&(this.ws.onopen=null,this.ws.onerror=null,this.ws.onclose=null,this.ws.readyState!==this._WebSocket.CLOSING&&this.ws.readyState!==this._WebSocket.CLOSED&&this.ws.close())}_onmessage(t){let e=t.data;if(!e)return;let n=Ks(e);if(n){let o=this.openSubs.get(n);if(!o)return;let r=Fs(e,"id"),i=o.alreadyHaveEvent?.(r);if(o.receivedEvent?.(this,r),i)return}try{let o=JSON.parse(e);switch(o[0]){case"EVENT":{let r=this.openSubs.get(o[1]),i=o[2];js(r.filters,i)&&this.verifyEvent(i,this.url)?((!r.lastEmitted||r.lastEmitted<i.created_at)&&(r.lastEmitted=i.created_at),r.onevent(i)):r.oninvalidevent?.(i);return}case"COUNT":{let r=o[1],i=o[2],s=this.openCountRequests.get(r);s&&(s.resolve(i),this.openCountRequests.delete(r));return}case"EOSE":{let r=this.openSubs.get(o[1]);if(!r)return;r.receivedEose();return}case"OK":{let r=o[1],i=o[2],s=o[3],a=this.openEventPublishes.get(r);a&&(clearTimeout(a.timeout),i?a.resolve(s):a.reject(new Error(s)),this.openEventPublishes.delete(r));return}case"CLOSED":{let r=o[1],i=this.openSubs.get(r);if(!i){let s=this.openCountRequests.get(r);s&&(s.reject(new Error(o[2])),this.openCountRequests.delete(r));return}i.closed=!0,i.close(o[2]);return}case"NOTICE":{this.onnotice(o[1]);return}case"AUTH":{this.challenge=o[1],this.onauth&&this.auth(this.onauth).catch(r=>{r instanceof eo||console.warn("automatic auth failed:",r)});return}default:{this.openSubs.get(o[1])?.oncustom?.(o);return}}}catch(o){try{let[r,i,s]=JSON.parse(e);console.warn(`[nostr] relay ${this.url} error processing message:`,o,s)}catch{console.warn(`[nostr] relay ${this.url} error processing message:`,o)}return}}},Ys=class{relay;id;lastEmitted;closed=!1;eosed=!1;filters;alreadyHaveEvent;receivedEvent;onevent;oninvalidevent;oneose;onclose;oncustom;eoseTimeout;eoseTimeoutHandle;constructor(t,e,n,o){if(n.length===0)throw new Error("subscription can't be created with zero filters");this.relay=t,this.filters=n,this.id=e,this.alreadyHaveEvent=o.alreadyHaveEvent,this.receivedEvent=o.receivedEvent,this.eoseTimeout=o.eoseTimeout||t.baseEoseTimeout,this.oneose=o.oneose,this.onclose=o.onclose,this.oninvalidevent=o.oninvalidevent,this.onevent=o.onevent||(r=>{console.warn(`onevent() callback not defined for subscription '${this.id}' in relay ${this.relay.url}. event received:`,r)})}fire(){this.relay.send('["REQ","'+this.id+'",'+JSON.stringify(this.filters).substring(1)).catch(()=>{clearTimeout(this.eoseTimeoutHandle),this.close("relay connection closed")}),this.eoseTimeoutHandle=setTimeout(this.receivedEose.bind(this),this.eoseTimeout)}receivedEose(){this.eosed||(clearTimeout(this.eoseTimeoutHandle),this.eosed=!0,this.oneose?.())}close(t="closed by caller"){!this.closed&&this.relay.connected&&(this.relay.send('["CLOSE",'+JSON.stringify(this.id)+"]").catch(e=>{e instanceof eo||console.warn("sending CLOSE failed:",e)}),this.closed=!0),this.relay.openSubs.delete(this.id),this.id.startsWith("<forced-ping>")||(this.relay.ongoingOperations--,this.relay.ongoingOperations===0&&(this.relay.idleSince=Date.now(),this.relay.scheduleIdleClose())),this.onclose?.(t)}},fe=256,Xs=fe*2,Wl=new TextEncoder;function Js(t,e){switch(e){case"reactions":return{"#e":[t],kinds:[7]};case"reposts":return{"#e":[t],kinds:[6]};case"quotes":return{"#q":[t],kinds:[1,1111]};case"replies":return{"#e":[t],kinds:[1]};case"comments":return{"#E":[t],kinds:[1111]};case"followers":return{"#p":[t],kinds:[3]}}}function Qs(){return new Uint8Array(fe)}function ea(t){if(t.length!==Xs||!/^[0-9a-f]+$/.test(t))return;let e=new Uint8Array(fe);for(let n=0;n<fe;n++)e[n]=parseInt(t.slice(n*2,n*2+2),16);return e}function ta(t){if(t.length!==fe)throw new Error(`invalid number of registers ${t.length}`);let e="";for(let n=0;n<fe;n++)e+=t[n].toString(16).padStart(2,"0");return e}function na(t,e){if(t.length===0&&(t=Qs()),t.length!==fe)throw new Error(`invalid number of registers ${t.length}`);if(e.length!==fe)throw new Error(`invalid number of registers ${e.length}`);for(let n=0;n<fe;n++)e[n]>t[n]&&(t[n]=e[n]);return t}var oa=class{relays=new Map;seenOn=new Map;trackRelays=!1;verifyEvent;enablePing;enableReconnect;idleTimeout=2e4;automaticallyAuth;onRelayConnectionFailure;onRelayConnectionSuccess;allowConnectingToRelay;maxWaitForConnection;_WebSocket;constructor(t){this.verifyEvent=t.verifyEvent,this._WebSocket=t.websocketImplementation,this.enablePing=t.enablePing,this.enableReconnect=t.enableReconnect||!1,t.idleTimeout&&(this.idleTimeout=t.idleTimeout),this.automaticallyAuth=t.automaticallyAuth,this.onRelayConnectionFailure=t.onRelayConnectionFailure,this.onRelayConnectionSuccess=t.onRelayConnectionSuccess,this.allowConnectingToRelay=t.allowConnectingToRelay,this.maxWaitForConnection=t.maxWaitForConnection||3e3}async ensureRelay(t,e){t=Ve(t);let n=this.relays.get(t);if(n||(n=new Nr(t,{verifyEvent:this.verifyEvent,websocketImplementation:this._WebSocket,enablePing:this.enablePing,enableReconnect:this.enableReconnect,idleTimeout:this.idleTimeout}),n.onclose=()=>{this.relays.delete(t)},this.relays.set(t,n)),this.automaticallyAuth){let o=this.automaticallyAuth(t);o&&(n.onauth=o)}try{await n.connect({timeout:e?.connectionTimeout,abort:e?.abort})}catch(o){throw this.relays.delete(t),o}return n}close(t){t.map(Ve).forEach(e=>{this.relays.get(e)?.close(),this.relays.delete(e)})}subscribe(t,e,n){let o=[],r=[];for(let i=0;i<t.length;i++){let s=Ve(t[i]);o.find(a=>a.url===s)||r.indexOf(s)===-1&&(r.push(s),o.push({url:s,filter:e}))}return this.subscribeMap(o,n)}subscribeMany(t,e,n){return this.subscribe(t,e,n)}subscribeMap(t,e){let n=new Map;for(let p of t){let{url:m,filter:b}=p;n.has(m)||n.set(m,[]),n.get(m).push(b)}let o=Array.from(n.entries()).map(([p,m])=>({url:p,filters:m}));this.trackRelays&&(e.receivedEvent=(p,m)=>{let b=this.seenOn.get(m);b||(b=new Set,this.seenOn.set(m,b)),b.add(p)});let r=new Set,i=[],s=[],a=p=>{s[p]||(s[p]=!0,s.filter(m=>m).length===o.length&&(e.oneose?.(),a=()=>{}))},c=[],l=(p,m,b)=>{c[p]||(a(p),c[p]={url:m,reason:b},c.filter(y=>y).length===o.length&&(e.onclose?.(c),l=()=>{}))},h=p=>e.alreadyHaveEvent?.(p)?!0:r.has(p),u=function(p){r.add(p.id),e.onevent?.call(this,p)},f=Promise.all(o.map(async({url:p,filters:m},b)=>{if(this.allowConnectingToRelay?.(p,["read",m])===!1){l(b,p,"connection skipped by allowConnectingToRelay");return}let y;try{y=await this.ensureRelay(p,{connectionTimeout:this.maxWaitForConnection<(e.maxWait||0)?Math.max(e.maxWait*.8,e.maxWait-1e3):this.maxWaitForConnection,abort:e.abort})}catch(A){this.onRelayConnectionFailure?.(p),l(b,p,A?.message||String(A));return}this.onRelayConnectionSuccess?.(p);let B=y.subscribe(m,{...e,oneose:()=>a(b),onclose:A=>{A.startsWith("auth-required: ")&&e.onauth?y.auth(e.onauth).then(()=>{y.subscribe(m,{...e,oneose:()=>a(b),onclose:$=>{l(b,p,$)},onevent:e.onevent&&u,alreadyHaveEvent:h,eoseTimeout:e.maxWait,abort:e.abort})}).catch($=>{l(b,p,`auth was required and attempted, but failed with: ${$}`)}):l(b,p,A)},onevent:e.onevent&&u,alreadyHaveEvent:h,eoseTimeout:e.maxWait,abort:e.abort});i.push(B)}));return{async close(p){await f,i.forEach(m=>{m.close(p)})}}}subscribeEose(t,e,n){let o;return o=this.subscribe(t,e,{...n,oneose(){let r="closed automatically on eose";o?o.close(r):n.onclose?.(t.map(i=>({url:i,reason:r})))}}),o}subscribeManyEose(t,e,n){return this.subscribeEose(t,e,n)}async querySync(t,e,n){return new Promise(async o=>{let r=[];this.subscribeEose(t,e,{...n,onevent(i){r.push(i)},onclose(i){o(r)}})})}async get(t,e,n){e.limit=1;let o=await this.querySync(t,e,n);return o.sort((r,i)=>i.created_at-r.created_at),o[0]||null}async countMany(t,e,n,o){let r=Js(e,n),i=[];for(let l=0;l<t.length;l++){let h=Ve(t[l]);i.indexOf(h)===-1&&i.push(h)}let s=await Promise.all(i.map(async l=>{if(this.allowConnectingToRelay?.(l,["read",[r]])===!1)return null;let h;try{h=await this.ensureRelay(l,{connectionTimeout:this.maxWaitForConnection<(o?.maxWait||0)?Math.max(o.maxWait*.8,o.maxWait-1e3):this.maxWaitForConnection,abort:o?.abort})}catch{return this.onRelayConnectionFailure?.(l),null}return this.onRelayConnectionSuccess?.(l),h.countWithHLL([r],{id:o?.id}).catch(()=>null)})),a=0,c;for(let l of s){if(!l||(l.count>a&&(a=l.count),!l.hll||l.hll.length!==512))continue;let h=ea(l.hll);h&&(c=na(c||new Uint8Array(0),h))}return c?{count:a,hll:ta(c)}:{count:a}}publish(t,e,n){return t.map(Ve).map(async(o,r,i)=>{if(i.indexOf(o)!==r)return Promise.reject("duplicate url");if(this.allowConnectingToRelay?.(o,["write",e])===!1)return Promise.reject("connection skipped by allowConnectingToRelay");let s;try{s=await this.ensureRelay(o,{connectionTimeout:this.maxWaitForConnection<(n?.maxWait||0)?Math.max(n.maxWait*.8,n.maxWait-1e3):this.maxWaitForConnection,abort:n?.abort})}catch(a){return this.onRelayConnectionFailure?.(o),Promise.reject("connection failure: "+String(a))}return s.publish(e).catch(async a=>{if(a instanceof Error&&a.message.startsWith("auth-required: ")&&n?.onauth)return await s.auth(n.onauth),s.publish(e);throw a}).then(a=>{if(this.trackRelays){let c=this.seenOn.get(e.id);c||(c=new Set,this.seenOn.set(e.id,c)),c.add(s)}return a})})}listConnectionStatus(){let t=new Map;return this.relays.forEach((e,n)=>t.set(n,e.connected)),t}destroy(){this.relays.forEach(t=>t.close()),this.relays=new Map}pruneIdleRelays(t=1e4){let e=[];for(let[n,o]of this.relays)o.idleSince&&Date.now()-o.idleSince>=t&&(this.relays.delete(n),e.push(n),o.close());return e}},Pr;try{Pr=WebSocket}catch{}var Br=class extends oa{constructor(t){super({verifyEvent:qs,websocketImplementation:Pr,maxWaitForConnection:3e3,...t})}};function Mr(){let t=new Br;return{collect(e,n,o,{timeoutMs:r,signal:i}){return e.length===0||i?.aborted?Promise.resolve(!1):new Promise(s=>{let a=new Set,c=[],l=0,h=!1,u=!1,f=b=>{if(!u){u=!0,clearTimeout(m),i?.removeEventListener("abort",p);for(let y of c)y.close();s(b)}},p=()=>f(!0),m=setTimeout(()=>f(h),r);i?.addEventListener("abort",p);for(let b of e){let y=!1;l++;let B=t.subscribe([b],n,{maxWait:r,alreadyHaveEvent:A=>a.has(A),onevent:A=>{u||(a.add(A.id),h=!0,o(A))},oneose:()=>queueMicrotask(()=>{h||=!y,--l===0&&f(h)}),onclose:()=>y=!0});c.push(B)}})},subscribe(e,n,o){let r=!1,i=t.subscribe(e,n,{onevent:s=>{r||o(s)}});return()=>{r=!0,i.close()}},disconnect(e){t.close(e)}}}var ra=/^(localhost|.*\.(local|localhost|onion)|127\..*|10\..*|192\.168\..*|169\.254\..*|172\.(1[6-9]|2\d|3[01])\..*|\[.*\])$/;function z(t,{publicOnly:e=!1}={}){let n=new Set;for(let o of t){let r;try{r=new URL(o.trim())}catch{continue}r.protocol!=="wss:"&&(e||r.protocol!=="ws:")||e&&ra.test(r.hostname)||(r.hash="",n.add(r.pathname==="/"&&!r.search?r.origin:r.href))}return[...n]}var ia=50,sa=200,aa=300*1e3,ca=200,la=5,da=12,ha=4;function Re(t,e){return e?t.created_at!==e.created_at?t.created_at>e.created_at:t.id<e.id:!0}function ua(t){let e={};try{let r=JSON.parse(t.content);r&&typeof r=="object"&&(e=r)}catch{}let n=r=>{let i=e[r];return typeof i=="string"&&i.trim()?i.trim():void 0},o=n("display_name")??n("name");return{name:o&&ht(o.replace(/\s+/g," "),ca),picture:n("picture"),nip05:n("nip05"),lud16:n("lud16"),lud06:n("lud06")}}var Le=t=>_r(t,"read").slice(0,la),jt=t=>_r(t,"write").slice(0,ha),_r=(t,e)=>z(t.tags.filter(([n,o,r])=>n==="r"&&o&&r!==e).map(([,n])=>n),{publicOnly:!0});async function Ir(t,e,n,o){let r;return await t.collect(z(n),{kinds:[10002],authors:[e]},i=>{Re(i,r)&&(r=i)},o),r}var Vt=class{#e=new Map;add(e,n){let o=this.#e.get(e)??new Set;return this.#e.set(e,o.add(n)),()=>{o.delete(n),o.size===0&&this.#e.get(e)===o&&this.#e.delete(e)}}call(e,n){for(let o of[...this.#e.get(e)??[]])o(n)}},Wt=class{#e;#o=new Map;#t=new Map;#n=new Vt;#c=new Vt;#s=new Map;#i=new Map;#r;constructor(e){this.#e=e}get(e){return this.#o.get(e)?.profile}watch(e,n){let o=this.#n.add(e,n),r=this.get(e);return r&&n(r),o}watchRelayList(e,n){let o=this.#c.add(e,n),r=this.#t.get(e);return r&&n(r),o}load(e,n,{force:o=!1}={}){let r=this.#s.get(e);if(r)return r;if(!o&&Date.now()-(this.#i.get(e)??-1/0)<aa)return Promise.resolve();let i=this.#r??=this.#a();i.pubkeys.add(e);for(let a of n)i.relays.add(a);let s=i.settled.finally(()=>{this.#s.delete(e),this.#i.set(e,Date.now())});return this.#s.set(e,s),s}#a(){let e={pubkeys:new Set,relays:new Set,settled:Promise.resolve()};return e.settled=new Promise(n=>setTimeout(n,ia)).then(()=>(this.#r=void 0,this.#d([...e.pubkeys],z([...Ct,...e.relays])))),e}async#d(e,n){let o=new Set,r=new Set,i=[],s,a=()=>{s=void 0;let c=new Map;for(let h of e){let u=this.#t.get(h);for(let f of u?Le(u):[])n.includes(f)||o.has(`${f} ${h}`)||c.set(f,[...c.get(f)??[],h])}let l=[...c].sort((h,u)=>u[1].length-h[1].length);for(let[h,u]of l)if(!(!r.has(h)&&r.size>=da)){r.add(h);for(let f of u)o.add(`${h} ${f}`);i.push(this.#e.collect([h],{kinds:[0,10002],authors:u},f=>this.#l(f),{timeoutMs:8e3}))}};await this.#e.collect(n,{kinds:[0,10002],authors:e},c=>{this.#l(c),c.kind===10002&&(s??=setTimeout(a,sa))},{timeoutMs:8e3}),clearTimeout(s),a(),await Promise.all(i)}#l(e){if(e.kind===10002){if(!Re(e,this.#t.get(e.pubkey)))return;this.#t.set(e.pubkey,e),this.#c.call(e.pubkey,e);return}if(e.kind!==0||!Re(e,this.#o.get(e.pubkey)?.event))return;let n=ua(e);this.#o.set(e.pubkey,{event:e,profile:n}),this.#n.call(e.pubkey,n)}};var fa=39735;function We(t,e){let n=t.trim().replace(/^nostr:/i,"");if(/^https?:/i.test(n)){if(!e)throw new P("noRecipient");return Or("page",ba(n),e)}if(/^wss?:/i.test(n)){if(!e)throw new Error("The recipient of a relay has to be looked up first");return Or("relay",oo(n),e)}let o=Do(n),r={label:ut(n),link:`https://njump.me/${n}`},i=[9735];switch(o.type){case"npub":case"nprofile":{let s=o.type==="npub"?o.data:o.data.pubkey,a=o.type==="npub"?[]:o.data.relays??[],c={...r,type:"profile",pubkey:s,relayHints:a};if(!e||e===s)return{...c,receiptFilter:{kinds:i,"#p":[s]}};let l=`0:${s}:`;return{...c,address:l,receiptFilter:{kinds:i,"#a":[l]}}}case"note":return{...r,type:"event",eventId:o.data,relayHints:[],receiptFilter:{kinds:i,"#e":[o.data]}};case"nevent":{let{id:s,author:a,kind:c,relays:l=[]}=o.data;return{...r,type:"event",eventId:s,pubkey:a,kind:c,relayHints:l,receiptFilter:{kinds:i,"#e":[s]}}}case"naddr":{let{kind:s,pubkey:a,identifier:c,relays:l=[]}=o.data,h=`${s}:${a}:${c}`;return{...r,type:"address",pubkey:a,address:h,kind:s,relayHints:l,receiptFilter:{kinds:i,"#a":[h]}}}default:throw new Error(`Unsupported identifier: ${o.type}`)}}function Or(t,e,n){let o=`${fa}:${n}:${e}`;return{...to(e),type:t,pubkey:n,address:o,url:e,relayHints:[],receiptFilter:{kinds:[9735],"#a":[o]}}}var pa=36,ma=24,to=t=>{let e=t.replace(/^\w+:\/\//,""),[n]=e.split(/[/?#]/,1);return{label:Dt(n,pa,ma)+ga(e.slice(n.length)),link:`https://${e}`}};function ga(t){try{let e=decodeURI(t);return/[\p{C}\p{Z}]/u.test(e)?t:e}catch{return t}}function ce(t){return/^wss?:/i.test(t.trim())?{type:"relay",...to(oo(t.trim()))}:We(t,"0".repeat(64))}async function je(t,e){return e||!/^wss?:/i.test(t.trim())?We(t,e):{...We(t,await no(oo(t.trim()))),isContact:!0}}async function no(t,e=15e3){let n;try{n=await(await fetch(t.replace(/^wss:/,"https:"),{headers:{accept:"application/nostr+json"},signal:AbortSignal.timeout(e),credentials:"omit"})).json()}catch{throw new P("relayUnreachable")}let o=n?.pubkey;if(typeof o!="string"||!/^[0-9a-f]{64}$/i.test(o))throw new P("noRelayContact");return o.toLowerCase()}function J(t){let e=We(t);if(e.type!=="profile"||!e.pubkey)throw new Error("Not an npub");return e.pubkey}function Hr(t){let e=t.match(/^39735:[0-9a-f]{64}:((?:https|wss):\/\/.+)$/)?.[1];if(e)try{return to(new URL(e).href.replace(/\/$/,""))}catch{return}}function oo(t){let e=new URL(t);if(e.protocol!=="wss:"&&e.protocol!=="ws:")throw new Error("Not a relay");return`wss://${e.host}${e.pathname.replace(/\/+/g,"/").replace(/\/$/,"")}`}function ba(t){let e=new URL(t);if(e.protocol!=="https:"&&e.protocol!=="http:")throw new Error("Not a web page");if(/^((m|www|mobile)\.)?(x|twitter)\.com$/.test(e.hostname)){let[,a,c]=e.pathname.match(/^\/([^/]+)\/status\/(\d+)\/?$/)??[];if(a)return`https://x.com/${a.toLowerCase()}/status/${c}`}let n=ya(e);if(n&&/^[\w-]{11}$/.test(n))return`https://www.youtube.com/watch?v=${n}`;let o=e.hostname.replace(/^(?:(?:m|mobile)\.)+/,"")+(e.port&&`:${e.port}`),r=e.pathname.replace(/\/+/g,"/").replace(/\/$/,""),i=new URLSearchParams(e.search);for(let a of[...i.keys()])/^(utm_.*|fbclid|gclid|mc_cid)$/i.test(a)&&i.delete(a);i.sort();let s=i.toString();return`https://${o}${r}${s&&`?${s}`}`}function ya({hostname:t,pathname:e,searchParams:n}){if(t==="youtu.be")return e.split("/")[1];if(/^((www|m)\.)?youtube\.com$/.test(t))return e==="/watch"?n.get("v"):e.startsWith("/shorts/")?e.split("/")[2]:void 0}var ut=t=>t.length>20?`${t.slice(0,12)}...${t.slice(-4)}`:t;var we=class{target;event;#e;#o;#t;#n;#c;#s;#i;#r;#a;#d;#l=!1;constructor(e){this.#e=e,this.#o=e.client,this.#t=e.listener,this.#n=e.signal,this.#n.addEventListener("abort",()=>this.#c?.()),this.#d=this.#f(e.force)}async settled(){let e=await this.#d;if(!this.#a)throw new P(this.#r?"walletUnreachable":"noAddress");return{target:this.target,pubkey:e,provider:await this.#a}}retry(){return this.#l?(this.#d=this.#f(!0),!0):!this.#i||!this.#r||this.#a?!1:(this.#p(this.#i,this.#s),!0)}#f(e){this.#l=!1;let n=this.#u(e);return n.catch(o=>{this.#l=!0,this.#w(o)}),n}async#u(e){let{profiles:n,pubkey:o,relays:r}=this.#e,i=this.target=await this.#e.target,s=z(i.relayHints,{publicOnly:!0}).slice(0,3),a=z([...r,...s]);i.isContact&&!this.#n.aborted&&this.#t.onDoubt?.("contact");let c=this.#h(i,a);o&&this.#t.onDoubt&&this.#m(i,o,c);let l=o,h=a;if(!l){let f=await c,p=f?Xn(f):[],[m]=p;m&&p.length===1?(l=m.pubkey,m.relay&&(h=[...a,...z([m.relay],{publicOnly:!0})])):(l=f?.pubkey??(i.type==="event"?void 0:i.pubkey),p.length>1&&!this.#n.aborted&&this.#t.onSplit?.(p.length))}if(!l)throw new P("noPost");if(this.#n.aborted)return l;this.#c?.();let u=[n.watch(l,f=>{this.#s=l,this.#i=f,this.#t.onProfile?.(f,l),this.#p(f,l)}),n.watchRelayList(l,f=>this.#t.onRelayList?.(f,l))];if(this.#c=()=>u.forEach(f=>f()),await Promise.all([c,n.load(l,h,{force:e})]),!this.#i)throw new P("noProfile");if(!Gn(this.#i))throw new P("noAddress");return l}async#m(e,n,o){let r;if(e.type==="relay"){let i=await no(e.url,5e3).catch(()=>{});i!==n&&(r=i?"otherAdmin":"unknownAdmin")}else if(e.type==="page")r="chosen";else if(e.type==="event"||e.pubkey!==n){let i=await o;(i?[i,...Xn(i)]:[]).some(a=>a.pubkey===n)||(r="chosen")}this.#n.aborted||this.#t.onDoubt?.(r)}#p(e,n){let o=Gn(e);if(o&&o.url===this.#r&&this.#a||(this.#r=o?.url,this.#a=void 0,this.#t.onProvider(void 0,n),!o))return;let r=Er(o);this.#a=r,r.then(i=>{this.#a===r&&!this.#n.aborted&&this.#t.onProvider(i,n)},i=>{this.#a===r&&(this.#a=void 0,this.#w(i))})}async#h(e,n){let{type:o,eventId:r,address:i,kind:s,pubkey:a}=e;if(o!=="event"&&o!=="address")return;let c=r?{ids:[r]}:{kinds:[s],authors:[a],"#d":[i.split(":").slice(2).join(":")]};await this.#b(n,c);let l=this.#e.pubkey,h=l&&(!this.#t.onDoubt||o==="address"&&l===a);if(this.event||!a||h||this.#n.aborted)return this.event;let u=await Ir(this.#o,a,[...Ct,...n],{timeoutMs:3e3,signal:this.#n});return await this.#b(u?Le(u).filter(f=>!n.includes(f)):[],c),this.event}async#b(e,n){let o=new AbortController,r=()=>o.abort();this.#n.addEventListener("abort",r),await this.#o.collect(e,n,i=>{Re(i,this.event)&&(this.event=i),n.ids&&r()},{timeoutMs:n.ids?8e3:3e3,signal:o.signal}),this.#n.removeEventListener("abort",r)}#w(e){this.#n.aborted||this.#t.onError?.(e)}};var xa=100,Zr=300,xe=class{#e;#o;#t;#n=new Map;#c=new Map;#s=new Set;constructor(e,n,o){this.#e=e,this.#o=n,this.#t=o}watch(e,n){let o=Hr(e);if(o){n({text:o.label,url:o.link});return}let r=this.#c.get(e);if(r){r.push(n);let i=this.#n.get(e);i&&n(Ur(i));return}this.#c.set(e,[n]),this.#s.size===0&&setTimeout(()=>this.#i(),xa),this.#s.add(e)}addRelays(e){let n=e.filter(r=>!this.#o.includes(r));if(n.length===0||this.#t.aborted)return;this.#o=[...this.#o,...n];let o=[...this.#c.keys()].filter(r=>!this.#n.has(r)&&!this.#s.has(r));this.#r(o,n)}#i(){let e=[...this.#s];this.#s.clear(),this.#r(e,this.#o)}#r(e,n){let o={timeoutMs:8e3,signal:this.#t},r=e.filter(s=>/^[0-9a-f]{64}$/.test(s));r.length>0&&this.#e.collect(n,{ids:r},s=>this.#a(s.id,s),o);let i=e.map(s=>s.match(/^(\d+):([0-9a-f]{64}):(.*)$/s)).filter(s=>s!==null);if(i.length>0){let s=l=>[...new Set(i.map(h=>h[l]))],a={kinds:s(1).map(Number),authors:s(2),"#d":s(3)},c=l=>this.#a(`${l.kind}:${l.pubkey}:${V(l,"d")??""}`,l);this.#e.collect(n,a,c,o)}}#a(e,n){if(!(this.#t.aborted||!Re(n,this.#n.get(e)))){this.#n.set(e,n);for(let o of this.#c.get(e)??[])o(Ur(n))}}};function Dr(t){let[e,n,...o]=t.split(":");try{return`https://njump.me/${n?wn({kind:Number(e),pubkey:n,identifier:o.join(":")}):yn({id:t})}`}catch{return}}function Ur(t){let{id:e,kind:n,pubkey:o}=t,r=V(t,"d"),s=n>=3e4&&n<4e4&&r!==void 0?wn({kind:n,pubkey:o,identifier:r}):yn({id:e,kind:n,author:o});return{text:va(t),url:`https://njump.me/${s}`}}function va(t){if(t.kind===40)try{let{name:n}=JSON.parse(t.content);if(typeof n=="string")return ht(n,Zr)}catch{}let e=t.kind===1?void 0:V(t,"title")??V(t,"name")??V(t,"alt");return ht(e||t.content,Zr)||`kind ${t.kind}`}var ro;function oe(){if(!ro){let t=Mr();ro={client:t,profiles:new Wt(t)}}return ro}var Fe=`/*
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
`;var $r=`:host {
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

.view {
  display: flex;
  flex: 1;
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
  flex: 1;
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
    font-size: 18px;
    font-weight: 900;
  }

  & .waiting-bolt {
    width: 180px;
    margin-bottom: 20px;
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
  flex: 1;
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

    & b,
    & span {
      display: block;
    }

    & span {
      font-size: 12px;
      opacity: 0.9;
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
`;var Ft=`/* The little bolt where no Zap has arrived yet. Without animations, it looks at the spark. */

.waiting-bolt {
  display: block;
  flex-shrink: 0;
  overflow: visible;

  & .empty-card {
    fill: none;
    opacity: 0.4;
    stroke: currentColor;
    stroke-width: 1.6;

    & rect {
      stroke-dasharray: 5 4;
    }

    & path {
      stroke-linecap: round;
      stroke-width: 3;
    }
  }

  & .spark {
    fill: #ffb300;
  }

  & .skin {
    fill: #e62117;
    stroke: #e62117;
    stroke-linejoin: round;
    stroke-width: 12;
  }

  & .limb {
    fill: none;
    stroke: #b3001b;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-width: 4.8;
  }

  & .eyes,
  & .glints {
    fill: #fff;
  }

  & .pupils {
    fill: #0f0f0f;
  }

  & .mouth {
    fill: none;
    stroke: #0f0f0f;
    stroke-linecap: round;
    stroke-width: 1.8;
  }
}

/* The spark goes out, the bolt looks around for it, and hops when it comes back. */
.waiting-bolt {
  & :is(.hopper, .eyes, .pupils, .glints, .limb, .spark) {
    animation: 7s ease-in-out var(--loops, infinite);
  }

  & .hopper {
    transform-origin: 52px 72px;
    animation-name: bolt-hop;
  }

  & .eyes {
    transform-origin: 60px 39px;
    animation-name: bolt-blink;
  }

  & :is(.pupils, .glints) {
    animation-name: bolt-look;
  }

  & .left.arm {
    transform-origin: 40px 50px;
    animation-name: bolt-flap;
  }

  & .right.arm {
    transform-origin: 77px 44px;
    animation-name: bolt-reach;
  }

  & .left.leg {
    transform-origin: 47.5px 68px;
    animation-name: bolt-swing;
  }

  & .right.leg {
    transform-origin: 56.5px 66px;
    animation-name: bolt-swing-back;
  }

  & .spark {
    transform-origin: 103px 11px;
    animation-name: bolt-spark;
  }
}

@keyframes bolt-hop {
  0%,
  26%,
  52%,
  82%,
  100% {
    transform: none;
  }

  13%,
  39%,
  91% {
    transform: scale(1.012, 0.975);
  }

  63% {
    transform: scale(1.07, 0.88);
  }

  70% {
    transform: translateY(-11px) scale(0.95, 1.06);
  }

  76% {
    transform: scale(1.07, 0.9);
  }
}

@keyframes bolt-blink {
  0%,
  18%,
  21%,
  33%,
  36%,
  86%,
  89%,
  100% {
    transform: none;
  }

  19.5%,
  34.5%,
  87.5% {
    transform: scaleY(0.08);
  }
}

@keyframes bolt-look {
  0%,
  8%,
  67%,
  100% {
    transform: none;
  }

  13%,
  31% {
    transform: translate(-3.4px, 2.4px);
  }

  36%,
  50% {
    transform: translate(0.7px, 2.6px);
  }

  55%,
  58% {
    transform: translate(-3.4px, -0.6px);
  }
}

@keyframes bolt-flap {
  0%,
  62%,
  80%,
  100% {
    transform: none;
  }

  70% {
    transform: rotate(75deg);
  }
}

@keyframes bolt-reach {
  0%,
  8%,
  70%,
  100% {
    transform: none;
  }

  16%,
  60% {
    transform: rotate(62deg);
  }

  84%,
  92% {
    transform: rotate(14deg);
  }

  88% {
    transform: rotate(-8deg);
  }
}

@keyframes bolt-swing {
  0%,
  12%,
  36%,
  60%,
  100% {
    transform: none;
  }

  18%,
  42% {
    transform: rotate(20deg);
  }

  30%,
  54% {
    transform: rotate(-8deg);
  }

  70% {
    transform: rotate(16deg);
  }

  76% {
    transform: none;
  }
}

@keyframes bolt-swing-back {
  0%,
  12%,
  36%,
  60%,
  100% {
    transform: none;
  }

  18%,
  42% {
    transform: rotate(8deg);
  }

  30%,
  54% {
    transform: rotate(-20deg);
  }

  70% {
    transform: rotate(-16deg);
  }

  76% {
    transform: none;
  }
}

@keyframes bolt-spark {
  0%,
  67%,
  92%,
  100% {
    opacity: 1;
    transform: none;
  }

  8% {
    opacity: 0;
    transform: scale(0.1);
  }

  8.1%,
  52% {
    opacity: 0;
    transform: translate(-100px, 26px) scale(0.3);
  }

  55% {
    opacity: 1;
    transform: translate(-90px, 14px) scale(0.6) rotate(-90deg);
  }

  61% {
    transform: translate(-46px, -18px) scale(0.8) rotate(-45deg);
  }

  82% {
    transform: scale(1.25);
  }
}
`;var Ta=.18,Aa=.4;function qr(t){if(!t.startsWith("rgb")){let s=d("span",{hidden:!0});s.style.color=`color-mix(in srgb, ${t}, ${t})`,document.documentElement.append(s),t=getComputedStyle(s).color.replace("color(srgb",""),s.remove()}let e=t.startsWith("rgb")?255:1,[n=0,o=0,r=0,i=1]=(t.match(/[\d.]+(?:e-?\d+)?/gi)??[]).map(Number);return{luminance:hn([n,o,r].map(s=>s/e)),alpha:i}}function Ra(t){for(let e=t;e;e=e.parentElement){let{backgroundColor:n,backgroundImage:o}=getComputedStyle(e);if(o!=="none")return;let{luminance:r,alpha:i}=qr(n);if(i>.5)return r}}function Ke(t){let e=qr(getComputedStyle(t).color).luminance;return e<=Ta?"light":e>Aa||e>(Ra(t)??1)?"dark":"light"}function Kt(t){let e=d("span",{class:"theme-sensor"});return e.setAttribute("aria-hidden","true"),e.addEventListener("transitionend",t),e}var Vr="http://www.w3.org/2000/svg";function ft(t,e,n=!1){let o=document.createElementNS(Vr,"svg");o.setAttribute("class",`icon ${t}`),o.setAttribute("viewBox","0 0 24 24"),o.setAttribute("aria-hidden","true");let r=document.createElementNS(Vr,"path");return r.setAttribute("d",e),r.setAttribute(n?"fill":"stroke","none"),r.setAttribute(n?"stroke":"fill","currentColor"),n&&r.setAttribute("stroke-width","2.4"),o.append(r),o}var ve=()=>ft("bolt","M13.5 1.5 4 13.6h6.2L8.8 22.5 20 9.6h-7z"),Wr=()=>ft("cross","m5 5 14 14M19 5 5 19",!0),jr=()=>ft("arrow-left","M20 12H5m7-7-7 7 7 7",!0),Fr=()=>ft("chevron-down","m5 9 7 7 7-7",!0),Kr=()=>ft("arrow-turn","M5 4v11h13m-5-5 5 5-5 5",!0);var Ce=(t=>(t[t.Border=-1]="Border",t[t.Data=0]="Data",t[t.Function=1]="Function",t[t.Position=2]="Position",t[t.Timing=3]="Timing",t[t.Alignment=4]="Alignment",t))(Ce||{}),La=[0,1],Yr=[1,0],Xr=[2,3],Jr=[3,2],Ca={L:La,M:Yr,Q:Xr,H:Jr},Na=/^\d*$/,Pa=/^[A-Z0-9 $%*+./:-]*$/,io="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",lo=1,ho=40,Gr=3,Ba=3,Gt=40,Ma=10,Qr=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],ei=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],so=class{constructor(e,n,o,r){if(this.version=e,this.ecc=n,e<lo||e>ho)throw new RangeError("Version value out of range");if(r<-1||r>7)throw new RangeError("Mask value out of range");this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let a=0;a<this.size;a++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let s=this.addEccAndInterleave(o);if(this.drawCodewords(s),r===-1){let a=1e9;for(let c=0;c<8;c++){this.applyMask(c),this.drawFormatBits(c);let l=this.getPenaltyScore();l<a&&(r=c,a=l),this.applyMask(c)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,n){return e>=0&&e<this.size&&n>=0&&n<this.size&&this.modules[n][e]}drawFunctionPatterns(){for(let o=0;o<this.size;o++)this.setFunctionModule(6,o,o%2===0,Ce.Timing),this.setFunctionModule(o,6,o%2===0,Ce.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),n=e.length;for(let o=0;o<n;o++)for(let r=0;r<n;r++)o===0&&r===0||o===0&&r===n-1||o===n-1&&r===0||this.drawAlignmentPattern(e[o],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let n=this.ecc[1]<<3|e,o=n;for(let i=0;i<10;i++)o=o<<1^(o>>>9)*1335;let r=(n<<10|o)^21522;for(let i=0;i<=5;i++)this.setFunctionModule(8,i,pe(r,i));this.setFunctionModule(8,7,pe(r,6)),this.setFunctionModule(8,8,pe(r,7)),this.setFunctionModule(7,8,pe(r,8));for(let i=9;i<15;i++)this.setFunctionModule(14-i,8,pe(r,i));for(let i=0;i<8;i++)this.setFunctionModule(this.size-1-i,8,pe(r,i));for(let i=8;i<15;i++)this.setFunctionModule(8,this.size-15+i,pe(r,i));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let o=0;o<12;o++)e=e<<1^(e>>>11)*7973;let n=this.version<<12|e;for(let o=0;o<18;o++){let r=pe(n,o),i=this.size-11+o%3,s=Math.floor(o/3);this.setFunctionModule(i,s,r),this.setFunctionModule(s,i,r)}}drawFinderPattern(e,n){for(let o=-4;o<=4;o++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(o)),s=e+r,a=n+o;s>=0&&s<this.size&&a>=0&&a<this.size&&this.setFunctionModule(s,a,i!==2&&i!==4,Ce.Position)}}drawAlignmentPattern(e,n){for(let o=-2;o<=2;o++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,n+o,Math.max(Math.abs(r),Math.abs(o))!==1,Ce.Alignment)}setFunctionModule(e,n,o,r=Ce.Function){this.modules[n][e]=o,this.types[n][e]=r}addEccAndInterleave(e){let n=this.version,o=this.ecc;if(e.length!==Yt(n,o))throw new RangeError("Invalid argument");let r=ei[o[0]][n],i=Qr[o[0]][n],s=Math.floor(ao(n)/8),a=r-s%r,c=Math.floor(s/r),l=[],h=$a(i);for(let f=0,p=0;f<r;f++){let m=e.slice(p,p+c-i+(f<a?0:1));p+=m.length;let b=qa(m,h);f<a&&m.push(0),l.push(m.concat(b))}let u=[];for(let f=0;f<l[0].length;f++)l.forEach((p,m)=>{(f!==c-i||m>=a)&&u.push(p[f])});return u}drawCodewords(e){if(e.length!==Math.floor(ao(this.version)/8))throw new RangeError("Invalid argument");let n=0;for(let o=this.size-1;o>=1;o-=2){o===6&&(o=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let s=o-i,c=(o+1&2)===0?this.size-1-r:r;!this.types[c][s]&&n<e.length*8&&(this.modules[c][s]=pe(e[n>>>3],7-(n&7)),n++)}}}applyMask(e){if(e<0||e>7)throw new RangeError("Mask value out of range");for(let n=0;n<this.size;n++)for(let o=0;o<this.size;o++){let r;switch(e){case 0:r=(o+n)%2===0;break;case 1:r=n%2===0;break;case 2:r=o%3===0;break;case 3:r=(o+n)%3===0;break;case 4:r=(Math.floor(o/3)+Math.floor(n/2))%2===0;break;case 5:r=o*n%2+o*n%3===0;break;case 6:r=(o*n%2+o*n%3)%2===0;break;case 7:r=((o+n)%2+o*n%3)%2===0;break;default:throw new Error("Unreachable")}!this.types[n][o]&&r&&(this.modules[n][o]=!this.modules[n][o])}}getPenaltyScore(){let e=0;for(let i=0;i<this.size;i++){let s=!1,a=0,c=[0,0,0,0,0,0,0];for(let l=0;l<this.size;l++)this.modules[i][l]===s?(a++,a===5?e+=Gr:a>5&&e++):(this.finderPenaltyAddHistory(a,c),s||(e+=this.finderPenaltyCountPatterns(c)*Gt),s=this.modules[i][l],a=1);e+=this.finderPenaltyTerminateAndCount(s,a,c)*Gt}for(let i=0;i<this.size;i++){let s=!1,a=0,c=[0,0,0,0,0,0,0];for(let l=0;l<this.size;l++)this.modules[l][i]===s?(a++,a===5?e+=Gr:a>5&&e++):(this.finderPenaltyAddHistory(a,c),s||(e+=this.finderPenaltyCountPatterns(c)*Gt),s=this.modules[l][i],a=1);e+=this.finderPenaltyTerminateAndCount(s,a,c)*Gt}for(let i=0;i<this.size-1;i++)for(let s=0;s<this.size-1;s++){let a=this.modules[i][s];a===this.modules[i][s+1]&&a===this.modules[i+1][s]&&a===this.modules[i+1][s+1]&&(e+=Ba)}let n=0;for(let i of this.modules)n=i.reduce((s,a)=>s+(a?1:0),n);let o=this.size*this.size,r=Math.ceil(Math.abs(n*20-o*10)/o)-1;return e+=r*Ma,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,n=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,o=[6];for(let r=this.size-7;o.length<e;r-=n)o.splice(1,0,r);return o}}finderPenaltyCountPatterns(e){let n=e[1],o=n>0&&e[2]===n&&e[3]===n*3&&e[4]===n&&e[5]===n;return(o&&e[0]>=n*4&&e[6]>=n?1:0)+(o&&e[6]>=n*4&&e[0]>=n?1:0)}finderPenaltyTerminateAndCount(e,n,o){return e&&(this.finderPenaltyAddHistory(n,o),n=0),n+=this.size,this.finderPenaltyAddHistory(n,o),this.finderPenaltyCountPatterns(o)}finderPenaltyAddHistory(e,n){n[0]===0&&(e+=this.size),n.pop(),n.unshift(e)}};function me(t,e,n){if(e<0||e>31||t>>>e)throw new RangeError("Value out of range");for(let o=e-1;o>=0;o--)n.push(t>>>o&1)}function pe(t,e){return(t>>>e&1)!==0}var pt=class{constructor(e,n,o){if(this.mode=e,this.numChars=n,this.bitData=o,n<0)throw new RangeError("Invalid argument");this.bitData=o.slice()}getData(){return this.bitData.slice()}},_a=[1,10,12,14],Ia=[2,9,11,13],Oa=[4,8,16,16];function ti(t,e){return t[Math.floor((e+7)/17)+1]}function ni(t){let e=[];for(let n of t)me(n,8,e);return new pt(Oa,t.length,e)}function Ha(t){if(!oi(t))throw new RangeError("String contains non-numeric characters");let e=[];for(let n=0;n<t.length;){let o=Math.min(t.length-n,3);me(Number.parseInt(t.substring(n,n+o),10),o*3+1,e),n+=o}return new pt(_a,t.length,e)}function za(t){if(!ri(t))throw new RangeError("String contains unencodable characters in alphanumeric mode");let e=[],n;for(n=0;n+2<=t.length;n+=2){let o=io.indexOf(t.charAt(n))*45;o+=io.indexOf(t.charAt(n+1)),me(o,11,e)}return n<t.length&&me(io.indexOf(t.charAt(n)),6,e),new pt(Ia,t.length,e)}function Za(t){return t===""?[]:oi(t)?[Ha(t)]:ri(t)?[za(t)]:[ni(Da(t))]}function oi(t){return Na.test(t)}function ri(t){return Pa.test(t)}function Ua(t,e){let n=0;for(let o of t){let r=ti(o.mode,e);if(o.numChars>=1<<r)return Number.POSITIVE_INFINITY;n+=4+r+o.bitData.length}return n}function Da(t){t=encodeURI(t);let e=[];for(let n=0;n<t.length;n++)t.charAt(n)!=="%"?e.push(t.charCodeAt(n)):(e.push(Number.parseInt(t.substring(n+1,n+3),16)),n+=2);return e}function ao(t){if(t<lo||t>ho)throw new RangeError("Version number out of range");let e=(16*t+128)*t+64;if(t>=2){let n=Math.floor(t/7)+2;e-=(25*n-10)*n-55,t>=7&&(e-=36)}return e}function Yt(t,e){return Math.floor(ao(t)/8)-Qr[e[0]][t]*ei[e[0]][t]}function $a(t){if(t<1||t>255)throw new RangeError("Degree out of range");let e=[];for(let o=0;o<t-1;o++)e.push(0);e.push(1);let n=1;for(let o=0;o<t;o++){for(let r=0;r<e.length;r++)e[r]=co(e[r],n),r+1<e.length&&(e[r]^=e[r+1]);n=co(n,2)}return e}function qa(t,e){let n=e.map(o=>0);for(let o of t){let r=o^n.shift();n.push(0),e.forEach((i,s)=>n[s]^=co(i,r))}return n}function co(t,e){if(t>>>8||e>>>8)throw new RangeError("Byte out of range");let n=0;for(let o=7;o>=0;o--)n=n<<1^(n>>>7)*285,n^=(e>>>o&1)*t;return n}function Va(t,e,n=1,o=40,r=-1,i=!0){if(!(lo<=n&&n<=o&&o<=ho)||r<-1||r>7)throw new RangeError("Invalid value");let s,a;for(s=n;;s++){let u=Yt(s,e)*8,f=Ua(t,s);if(f<=u){a=f;break}if(s>=o)throw new RangeError("Data too long")}for(let u of[Yr,Xr,Jr])i&&a<=Yt(s,u)*8&&(e=u);let c=[];for(let u of t){me(u.mode[0],4,c),me(u.numChars,ti(u.mode,s),c);for(let f of u.getData())c.push(f)}let l=Yt(s,e)*8;me(0,Math.min(4,l-c.length),c),me(0,(8-c.length%8)%8,c);for(let u=236;c.length<l;u^=253)me(u,8,c);let h=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((u,f)=>h[f>>>3]|=u<<7-(f&7)),new so(s,e,h,r)}function ii(t,e){let{ecc:n="L",boostEcc:o=!1,minVersion:r=1,maxVersion:i=40,maskPattern:s=-1,border:a=1}=e||{},c=typeof t=="string"?Za(t):Array.isArray(t)?[ni(t)]:void 0;if(!c)throw new Error(`uqr only supports encoding string and binary data, but got: ${typeof t}`);let l=Va(c,Ca[n],r,i,s,o),h=Wa({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},a);return e?.invert&&(h.data=h.data.map(u=>u.map(f=>!f))),e?.onEncoded?.(h),h}function Wa(t,e=1){if(!e)return t;let{size:n}=t,o=n+e*2;t.size=o,t.data.forEach(i=>{for(let s=0;s<e;s++)i.unshift(!1),i.push(!1)});for(let i=0;i<e;i++)t.data.unshift(Array.from({length:o},s=>!1)),t.data.push(Array.from({length:o},s=>!1));let r=Ce.Border;t.types.forEach(i=>{for(let s=0;s<e;s++)i.unshift(r),i.push(r)});for(let i=0;i<e;i++)t.types.unshift(Array.from({length:o},s=>r)),t.types.push(Array.from({length:o},s=>r));return t}function Xt(t){let{data:e,size:n}=ii(t,{border:2}),o=e.flatMap((a,c)=>a.map((l,h)=>l?`M${h} ${c}h1v1h-1z`:"")).join(""),r="http://www.w3.org/2000/svg",i=document.createElementNS(r,"svg");i.setAttribute("viewBox",`0 0 ${n} ${n}`),i.setAttribute("shape-rendering","crispEdges");let s=document.createElementNS(r,"path");return s.setAttribute("d",o),i.append(s),i}var si="anyzap.wallet",Jt=class{#e=d("span",{class:"number"});#o=d("div",{class:"payee"});#t=d("div",{},this.#o,d("div",{class:"amount"},this.#e,d("small",{}," sats")));#n=d("div",{class:"qr",onclick:()=>this.#h()});#c=d("button",{type:"button",class:"secondary-button",onclick:()=>this.#h()});#s=d("button",{type:"button",class:"zap-button",onclick:()=>this.#b()});#i=d("option",{value:En});#r=d("select",{name:"wallet"},this.#i);#a=d("a");#d=d("p",{class:"status",role:"status"});#l;#f;#u;#m;element=d("div",{class:"invoice-view"},this.#t,this.#n,this.#d,this.#s,d("div",{class:"pay-row"},this.#r,this.#a),this.#c);constructor(e,n,o){this.#l=e,this.#f=n,this.#u=o,this.#n.setAttribute("aria-hidden","true"),this.#s.textContent=e.browserWallet,this.#a.textContent=e.openWallet,this.#r.append(...kn.map(([i,s])=>d("option",{value:s},i))),this.#r.setAttribute("aria-label",e.wallet);let r=ja(si);kn.some(([,i])=>i===r)&&(this.#r.value=r),this.#r.addEventListener("change",()=>this.#p()),this.#a.addEventListener("click",()=>Fa(si,this.#r.value)),this.#a.addEventListener("pointerenter",()=>this.#p()),this.#a.addEventListener("focus",()=>{this.#p(),this.#a.hidden&&this.#s.focus()})}show(e){this.#m=e;let n=e.msats/1e3;this.#e.textContent=q(n),this.#t.className=["card due",...Ie(n,this.#f)].join(" "),this.#o.textContent=this.#l.payTo(e.payee),this.#n.replaceChildren(Xt(`lightning:${e.bolt11}`.toUpperCase())),this.#c.textContent=this.#l.copy,this.#d.textContent=this.#l.waiting,this.#p()}clear(){this.#m=void 0}#p(){let e=!!window.webln;this.#s.hidden=!e,this.#i.textContent=e?this.#l.otherWallet:this.#l.defaultWallet,this.#a.hidden=e&&this.#r.value===En,this.#a.className=e?"secondary-button":"zap-button",this.#a.href=this.#r.value+(this.#m?.bolt11??"")}async#h(){if(this.#m){try{await navigator.clipboard.writeText(this.#m.bolt11),this.#c.textContent=this.#l.copied}catch{this.#c.textContent=this.#l.copyFailed}setTimeout(()=>this.#c.textContent=this.#l.copy,2e3)}}async#b(){let{webln:e}=window,n=this.#m;if(!(!e||!n)){this.#s.disabled=!0,this.#d.textContent=this.#l.waiting;try{if(await e.enable(),n!==this.#m)return;await e.sendPayment(n.bolt11),n===this.#m&&this.#u()}catch{n===this.#m&&(this.#d.textContent=this.#l.browserWalletFailed)}finally{this.#s.disabled=!1}}}};function ja(t){try{return localStorage.getItem(t)}catch{return null}}function Fa(t,e){try{localStorage.setItem(t,e)}catch{}}var Ka=/^(?:([\w.+-]+)@)?([\w_-]+(\.[\w_-]+)+)$/;var ai;try{ai=fetch}catch{}async function ci(t){let e=t.match(Ka);if(!e)return null;let[,n="_",o]=e;try{let r=`https://${o}/.well-known/nostr.json?name=${n}`,i=await ai(r,{redirect:"manual"});if(i.status!==200)throw Error("Wrong response code");let s=await i.json(),a=s.names[n];return a?{pubkey:a,relays:s.relays?.[a]}:null}catch{return null}}var mt='data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path fill="%23b9bcc2" d="M0 0h48v48H0z"/><circle cx="24" cy="19" r="8" fill="%23fff"/><path d="M8 48c0-13 8-19 16-19s16 6 16 19z" fill="%23fff"/></svg>%0A';function ge(t){let e=d("img",{class:"avatar",src:mt,alt:"",width:t,height:t,loading:"lazy",referrerPolicy:"no-referrer"});return e.addEventListener("error",()=>{e.src!==mt&&(e.src=mt)}),e}function Ee(t,e){t.src=vt(e)??mt}var Ge=class{receipt;element;#e;#o;constructor(e,n){this.receipt=e,this.#e=n;let{sender:o,comment:r,msats:i,createdAt:s}=e,{text:a,language:c}=n,l=ge(44),h=o?Ya(li(o),l):l,u=d(o?"a":"span",{class:"sender-name"}),f=d("span",{class:"sender-id"});o?(h.tabIndex=-1,h.setAttribute("aria-hidden","true"),Object.assign(u,{href:li(o),target:"_blank",rel:"noopener noreferrer"}),this.#n(o,l,u,f)):u.textContent=a.anonymousSender;let p=new Date(s*1e3),m=d("time",{dateTime:p.toISOString(),title:p.toLocaleString()},Eo(s,c));this.#o=d("span",{class:"unverified",title:a.unverifiedHint,hidden:!0},a.unverified),this.element=d("li",{class:"card"},d("div",{class:"card-top"},d("div",{class:"from"},h,d("div",{class:"sender"},u,d("div",{class:"sender-details"},m,this.#o,f))),d("div",{class:"amount"},d("span",{class:"number"},q(Math.floor(i/1e3))),d("small",{}," sats"))),r?d("p",{class:"comment"},r):void 0,this.#t())}setVerified(e){this.#o.hidden=e!==!1,this.element.className=["card",...e?Ie(this.receipt.msats/1e3,this.#e.amountColors):[],...e===!1?["is-unverified"]:[]].join(" ")}#t(){let{references:e,text:n}=this.#e,o=this.receipt.zappedAddress??this.receipt.zappedEventId;if(!e||!o)return;let r=d("span",{},n.openPost),i=d("a",{class:"reference",target:"_blank",rel:"noopener noreferrer"},Kr(),r),s=({text:c,url:l})=>{i.href=l,r.textContent=c},a=Dr(o);return a&&(i.href=a),e.watch(o,s),i}#n(e,n,o,r){let{profiles:i,relays:s,signal:a,text:c,checkNames:l}=this.#e;o.classList.add("skeleton"),o.textContent="...";let h=p=>{o.classList.remove("skeleton"),o.textContent=p??c.nameless,o.title=p??"",p||(r.textContent=ut(W(e)))},u,f=i.watch(e,p=>{r.textContent="",h(p.name),Ee(n,p.picture);let{nip05:m}=p;u=m,l&&Xa(m,e).then(b=>{b&&m===u&&(r.textContent=b)})});a.addEventListener("abort",f),i.load(e,s).then(()=>{i.get(e)||h(void 0)})}},li=t=>`https://njump.me/${$o({pubkey:t})}`;function Ya(t,e){return d("a",{href:t,target:"_blank",rel:"noopener noreferrer"},e)}async function Xa(t,e){return t&&(await ci(t).catch(()=>null))?.pubkey===e?t.replace(/^_@/,"@"):void 0}var Ja="http://www.w3.org/2000/svg";function le(t,e,...n){let o=document.createElementNS(Ja,t);for(let[r,i]of Object.entries(e))o.setAttribute(r,String(i));return o.append(...n),o}var Ne=(t,e)=>le("path",{class:t,d:e}),Pe=(t,e,n)=>le("circle",{cx:t,cy:e,r:n});function Qt(){return le("svg",{class:"waiting-bolt",viewBox:"0 0 120 100","aria-hidden":"true"},le("g",{class:"empty-card"},le("rect",{x:8,y:73,width:104,height:25,rx:5}),Pe(22,85.5,6),le("path",{d:"M83 85.5h17"})),Ne("spark","M103 3q1.2 6.8 8 8-6.8 1.2-8 8-1.2-6.8-8-8 6.8-1.2 8-8z"),le("g",{class:"hopper"},Ne("limb left arm","M40 50q-7 2-8 9"),Ne("limb right arm","M77 44q14 1 19-10"),Ne("skin","M64 13 35 48h17l-3 19 37-37H64z"),Ne("limb left leg","M47.5 68v12h-4"),Ne("limb right leg","M56.5 66v14h4"),le("g",{class:"eyes"},Pe(52.5,39,6.6),Pe(69,39,6.6),le("g",{class:"pupils"},Pe(54,37.8,3.9),Pe(70.5,37.8,3.9)),le("g",{class:"glints"},Pe(55.4,36.2,1.3),Pe(71.9,36.2,1.3))),Ne("mouth","M57.8 46.5q2.9 3.6 5.8 0")))}var en=class{#e;#o=[];#t=d("li",{class:"list-end"});#n;#c;#s="";#i=!1;#r=!1;element=d("ul",{class:"cards dialog-list",tabIndex:0},this.#t);constructor(e){this.#e=e,this.element.setAttribute("aria-label",e.text.received),this.element.setAttribute("role","list"),this.#n=new IntersectionObserver(n=>{n.some(o=>o.isIntersecting)&&this.#d()},{root:this.element,rootMargin:"400px"}),e.signal.addEventListener("abort",()=>this.#n.disconnect())}start(){this.#d()}resume(){this.#i?this.#r=!0:this.#d()}add(e){let n=new Ge(e,this.#e),o=this.#o.findIndex(({receipt:r})=>r.createdAt<e.createdAt);o===-1&&(o=this.#o.length),this.element.insertBefore(n.element,this.#o[o]?.element??this.#t),this.#o.splice(o,0,n),this.#a(n),this.#t.classList.contains("empty")&&this.#l("nothing")}setPayee(e){this.#c=e,this.#o.forEach(n=>this.#a(n))}#a(e){let n=this.#c;e.setVerified(n===void 0?void 0:n!==null&&$t(e.receipt,n))}highlight(e){let n=this.#o.find(({receipt:{id:o}})=>o===e.id);n&&(n.element.classList.add("just-arrived"),n.element.scrollIntoView({block:"nearest"}))}async#d(){if(this.#i)return;this.#i=!0,this.#r=!1,this.#n.unobserve(this.#t),this.#l("loading");let e=await this.#e.feed.loadMore().catch(n=>(this.#s=ue(n,this.#e.text),"failed"));if(this.#i=!1,!this.#e.signal.aborted){if(this.#r)return this.#d();e==="more"?this.#n.observe(this.#t):e==="unreachable"?this.#l("unreachable"):e==="failed"?this.#l("failed"):this.#l(this.#o.length===0?"empty":"nothing")}}#l(e){let{text:n}=this.#e;this.#t.className=`list-end ${e}`,this.#t.hidden=e==="nothing",this.element.classList.toggle("is-empty",e==="empty");let o={loading:[d("div",{class:"loading-spinner",role:"img",label:n.loading})],nothing:[],failed:[d("div",{role:"alert"},this.#s)],empty:[Qt(),...n.empty.map(r=>d("div",{},r))],unreachable:[d("div",{role:"alert"},n.unreachable),d("button",{type:"button",class:"secondary-button",onclick:()=>{this.#d()}},n.retry)]};this.#t.replaceChildren(...o[e])}};var tn=class{#e;#o=d("span",{});input=d("input",{type:"text",name:"amount",inputMode:"numeric",autocomplete:"off",maxLength:14});element;constructor(e,n){this.#e=n;let{input:o}=this;o.setAttribute("aria-label",e),this.#o.setAttribute("aria-hidden","true"),this.element=d("label",{class:"sats"},d("span",{class:"typed"},this.#o,o),d("small",{},"sats")),o.addEventListener("input",r=>{r.isComposing||this.#t(),this.#n(),n()}),o.addEventListener("compositionend",()=>{this.#t(),this.#n(),n()})}get sats(){return xo(this.input.value)}set sats(e){this.input.value=q(e),this.#n(),this.#e()}#t(){let{input:e}=this,{sats:n}=this;if(Number.isNaN(n))return;let o=(e.value.slice(e.selectionEnd??e.value.length).normalize("NFKC").match(/\d/g)??[]).length,r=q(n);if(r===e.value)return;let i=r.length;for(let s=o;s>0&&i>0;i--)/\d/.test(r[i-1])&&s--;e.value=r,e.setSelectionRange(i,i)}#n(){this.#o.textContent=this.input.value,this.element.classList.toggle("is-long",this.input.value.length>7)}};var Qa=8;function ec(t){let e=j.findIndex(r=>t<r);if(e===0)return 0;if(e===-1)return j.length-1;let[n,o]=[j[e-1],j[e]];return e-1+Math.log(t/n)/Math.log(o/n)}var tc=t=>t>=1e3?`${t/1e3}k`:String(t),nn=class{#e;#o;#t;#n=d("span",{class:"knob"});element;constructor(e,n,o){this.#e=o,this.#o=n,this.#t=j.map(r=>{let i=d("input",{type:"radio",name:"scale",value:String(r),label:`${q(r)} sats`});return i.addEventListener("change",()=>o(r)),i}),this.element=d("fieldset",{class:"scale"},d("legend",{class:"said"},e),...this.#t.map((r,i)=>d("label",{class:`stop ${this.#c(j[i])}`},r,d("span",{},tc(j[i])))),this.#n),this.#s()}show(e){this.#t.forEach((n,o)=>n.checked=j[o]===e),this.#n.hidden=!(e>0),!this.#n.hidden&&(this.#n.className=`knob ${this.#c(e)}`,this.#n.style.setProperty("--at",String(ec(e))))}#c(e){return this.#o&&at.find(([n])=>e>=n)?.[1]||""}#s(){let{element:e}=this,n,o=!1;e.addEventListener("pointerdown",r=>{n=r.isPrimary&&r.button===0?r.clientX:void 0,o=!1}),e.addEventListener("pointermove",r=>{if(n===void 0||!r.isPrimary)return;if(r.buttons===0)return void(n=void 0);if(!o&&Math.abs(r.clientX-n)<Qa)return;o=!0,e.setPointerCapture(r.pointerId);let{left:i,width:s}=e.getBoundingClientRect(),a=Math.floor((r.clientX-i)/s*j.length),c=j[Math.min(Math.max(a,0),j.length-1)];this.#t[j.indexOf(c)].checked||this.#e(c)});for(let r of["pointerup","pointercancel"])e.addEventListener(r,()=>{n=void 0,setTimeout(()=>o=!1)});e.addEventListener("click",r=>{o&&r.detail>0&&r.preventDefault()},{capture:!0})}};var on=class{#e;#o;#t=ge(40);#n=d("a",{class:"recipient-name skeleton",target:"_blank",rel:"noopener noreferrer"},"...");#c=d("div",{class:"recipient-address"});recipient;#s=d("b");#i;#r=d("textarea",{class:"comment",name:"comment",rows:2,maxLength:300});#a;#d;#l=d("input",{type:"checkbox",name:"anonymous"});#f=d("label",{class:"check",hidden:!0},this.#l);#u=d("input",{type:"checkbox",name:"confirm"});#m=d("div",{class:"consent",hidden:!0});#p;#h=d("p",{class:"error",role:"alert"});#b=d("span");#w=d("button",{type:"submit",class:"zap-button wide",disabled:!0},ve(),this.#b);#E=d("p",{hidden:!0});#v=d("p",{hidden:!0});#T=d("p",{role:"status"});#N;#R=!1;#y;#g=!1;#k=!1;#S=!1;element;constructor(e){this.#e=e;let n=this.#o=e.text;this.recipient=d("div",{class:"recipient"},this.#t,d("div",{},d("small",{},n.sendTo),this.#n,this.#c)),this.#i=new tn(n.amount,()=>this.#C()),this.#d=new nn(n.pickAmount,e.amountColors,o=>{this.#S=!0,this.#i.sats=o}),this.#r.placeholder=n.comment,this.#r.setAttribute("aria-label",n.comment),this.#a=d("div",{class:"card draft"},d("div",{class:"card-top"},d("div",{class:"you"},ge(36),d("div",{},this.#s,d("span",{},n.preview))),this.#i.element),this.#r),this.#f.append(n.anonymous),this.#l.checked=e.anonymous,this.#l.addEventListener("change",()=>this.#C()),this.#u.addEventListener("change",()=>this.#C()),this.#r.addEventListener("input",()=>this.#B()),this.#p=d("div",{class:"fields"},this.#a,this.#d.element,this.#f,this.#m),this.element=d("form",{class:"send-view",noValidate:!0},e.about,this.#p,this.#h,this.#w,d("div",{class:"fine"},this.#v,this.#E,this.#T)),this.element.addEventListener("input",()=>this.#S=!0),this.element.addEventListener("submit",o=>{o.preventDefault(),this.#L()}),this.#i.sats=vn,this.refresh()}async#L(){if(this.#w.disabled)return;let e=this.#x();e&&(this.#g=!0,this.#h.textContent="",this.#C(),await this.#e.onSubmit(e),this.#g=!1,this.#C(),this.#h.textContent&&this.#w.focus())}refresh(){let e=!!window.nostr;e===this.#k||this.#g||(this.#k=e,e&&this.#S&&(this.#l.checked=!0),this.#f.hidden=!e,this.#C())}reset(){this.#i.sats=vn,this.#r.value="",this.#r.style.height="",this.#S=!1}setProfile(e,n){this.#n.href=`https://njump.me/${n}`,this.#n.classList.remove("skeleton"),this.#n.textContent=e.name??this.#o.nameless,this.#n.title=e.name??"",Ee(this.#t,e.picture)}setProvider(e){this.#y=e,this.#c.textContent=e?.label??"",e&&(this.#h.textContent=""),this.#C()}showSplit(e){this.#v.textContent=this.#o.split(e),this.#v.hidden=!1}awaitCheck(){this.#R=!0,this.#C()}setDoubt(e){let{doubts:n,confirmContact:o}=this.#o;this.#R=!1,e!==this.#N&&(this.#u.checked=!1),this.#N=e;let r=e==="chosen";if(this.#E.hidden=!r,this.#E.textContent=r?n.chosen:"",this.#m.hidden=!e||r,e&&!r){let i=d("label",{class:"check"},this.#u,o);this.#m.replaceChildren(d("p",{},n[e]),i)}this.#C()}focus(){return window.matchMedia("(hover: hover) and (pointer: fine)").matches?(this.#i.input.select(),this.#i.input.focus(),!0):!1}showError(e){this.#n.classList.remove("skeleton"),this.#n.textContent==="..."&&(this.#n.textContent=""),this.#h.textContent=e}clearError(){this.#h.textContent=""}#x(){let{sats:e}=this.#i,{minMsats:n,maxMsats:o}=this.#y??{minMsats:1e3,maxMsats:1/0};if(!Number.isInteger(e)||!Number.isSafeInteger(e*1e3)||e<1){this.showError(this.#o.wholeSats);return}if(e*1e3<n||e*1e3>o){let r=q(Math.ceil(n/1e3)),i=q(Math.floor(o/1e3));this.showError(this.#o.range(r,i));return}return{msats:e*1e3,comment:this.#r.value.trim(),anonymous:this.#A}}get#A(){return!this.#k||this.#l.checked}#B(){this.#r.clientWidth!==0&&(this.#r.style.height="auto",this.#r.style.height=`${this.#r.scrollHeight}px`)}#C(){let{sats:e}=this.#i;this.#d.show(e),this.#a.className=["card draft",...Ie(e,this.#e.amountColors)].join(" "),this.#B();let n=!this.#m.hidden&&!this.#u.checked;this.#w.disabled=this.#g||!this.#y||this.#R||n,this.#w.classList.toggle("busy",this.#g),this.#p.inert=this.#g;let{gettingInvoice:o,checkingRecipient:r,zapAmount:i,zap:s,publicNamed:a,publicAnonymous:c,noExtension:l}=this.#o;this.#s.textContent=this.#A?this.#o.anonymousSender:this.#o.you;let h=this.#A?c:a,u=this.#k?h:`${l} ${h}`;this.#T.textContent!==u&&(this.#T.textContent=u);let f=e>0?i(q(e)):s,p=this.#R&&this.#y!==void 0;this.#b.textContent=this.#g?o:p?r:f}};var rn={isShownByPage:!1},Ye=class{#e=new AbortController;#o=d("div");#t;#n=d("button",{type:"button",class:"back-button"},jr());#c=d("button",{type:"button",class:"zap-button wide"},ve());#s=d("h2",{id:"title"});#i=d("p",{class:"notice",role:"status"});#r;#a;#d;#l;#f;#u;#m;#p;#h;#b;#w;#E;#v;#T=0;constructor(e,{place:n=document.body,onReceipt:o}={}){let{client:r,profiles:i}=oe(),{signal:s}=this.#e,a=De(e.lang),c=this.#d=X(a),l=e.to?J(e.to):void 0,h=ce(e.target),u=je(e.target,l),f=z(e.relays??[]);this.#l=f.length>0?f:G,this.#f=Promise.resolve(this.#l);let p=e.amountColors??!0;this.#u=new $e(r,u,this.#l,y=>{this.#L(y),o?.(y)});let m=h.type==="profile"?new xe(r,this.#l,s):void 0;this.#p=new en({feed:this.#u,profiles:i,relays:this.#l,references:m,checkNames:!0,amountColors:p,text:c,language:a,signal:s}),this.#h=new on({text:c,anonymous:e.anonymous??!1,amountColors:p,about:this.#N(e.heading,h,l!==void 0),onSubmit:y=>this.#S(y)}),l&&this.#h.awaitCheck(),this.#b=new Jt(c,p,()=>{this.#y("list"),this.#h.reset(),this.#g(c.sent),this.#x()}),this.#m=new we({client:r,profiles:i,target:u,pubkey:l,relays:this.#l,force:!0,signal:s,listener:{onProfile:(y,B)=>this.#h.setProfile(y,W(B)),onProvider:(y,B)=>{this.#h.setProvider(y),this.#p.setPayee(y&&{pubkey:B,signer:y.nostrPubkey})},onRelayList:(y,B)=>{if(f.length>0)return;let A=jt(y);this.#f=Cr(r,B,A,s),this.#u.addRelays(A)&&this.#p.resume(),m?.addRelays(Le(y))},onSplit:y=>this.#h.showSplit(y),onDoubt:y=>this.#h.setDoubt(y==="chosen"&&rn.isShownByPage?void 0:y),onError:y=>{this.#h.showError(ue(y,c)),this.#h.setProvider(void 0),this.#p.setPayee(null)}}}),this.#r={list:d("div",{class:"view"},this.#p.element,d("div",{class:"footer"},this.#c)),send:d("div",{class:"view"},this.#h.element),invoice:d("div",{class:"view"},this.#b.element)};for(let y of Object.values(this.#r))y.tabIndex=-1;let b=c.titleTo(h.label);this.#a={list:{title:e.heading?.trim()||c.received,below:d("p",{class:"zapped"},di(h))},send:{title:b,isHidden:!0,below:this.#h.recipient},invoice:{title:c.payment,below:d("p",{class:"zapped"},b)}},this.#t=this.#R(e.theme??Ke(n),a),Me(this.#t,e.color),this.#y(e.view??"list"),this.#E=setInterval(()=>this.#h.refresh(),300),document.body.append(this.#o),this.#t.showModal(),this.#x(),this.#p.start(),this.#u.listen()}close(){this.#t.close()}#N(e,n,o){let r=e?.trim(),i=n.type==="profile"&&!o;if(!(!r&&i))return d("div",{class:"about"},r?d("strong",{},r):void 0,i?void 0:d("p",{class:"zapped"},di(n,this.#d.titleTo(n.label))))}#R(e,n){let o=d("button",{type:"button",class:"close-button",label:this.#d.close},Wr());this.#n.setAttribute("aria-label",this.#d.back),this.#c.append(this.#d.zap);let r=d("dialog",{class:`look dialog ${e}`,lang:n},d("header",{},this.#n,d("div",{class:"heading"},this.#s,...Object.values(this.#a).map(({below:l})=>l)),o),this.#i,...Object.values(this.#r));r.setAttribute("aria-labelledby","title"),this.#o.attachShadow({mode:"open"}).append(d("style",{},Fe+Ft+$r),r);let{signal:i}=this.#e;o.addEventListener("click",()=>this.close()),this.#n.addEventListener("click",()=>{this.#T++,this.#y(this.#r.invoice.hidden?"list":"send"),this.#x()}),this.#c.addEventListener("click",()=>{this.#m.retry()&&this.#h.clearError(),this.#y("send"),this.#x()});let s=performance.now(),a=!1;r.addEventListener("pointerdown",l=>{a=l.target===r&&performance.now()-s>500}),r.addEventListener("click",l=>{l.target===r&&a&&this.close()}),r.addEventListener("close",()=>this.#A()),window.addEventListener("popstate",()=>this.close(),{signal:i});let c=0;return document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?c=Date.now():this.#u.listen({reconnect:Date.now()-c>3e3})},{signal:i}),r}#y(e){for(let[r,i]of Object.entries(this.#r))i.hidden=r!==e;for(let[r,{below:i}]of Object.entries(this.#a))i.hidden=r!==e;let{title:n,isHidden:o}=this.#a[e];this.#s.textContent=n,this.#s.className=`dialog-title${o?" said":""}`,this.#t.classList.toggle("is-list",e==="list"),this.#n.hidden=e==="list",e!=="list"&&this.#g(""),e!=="invoice"&&this.#b.clear()}#g(e){this.#i.textContent=e}#k(e){this.#w=e,clearInterval(this.#v),this.#u.expectFrom(e?.recipient),e&&(this.#v=setInterval(()=>this.#u.listen(),1e4))}async#S({msats:e,comment:n,anonymous:o}){let r=++this.#T,i=()=>r!==this.#T||this.#e.signal.aborted;try{let{target:s,pubkey:a,provider:c}=await this.#m.settled(),l=await this.#f;if(i())return;let h=Tr({target:s,recipient:a,kind:this.#m.event?.kind??s.kind,msats:e,comment:n,relays:l,lnurl:c.lnurl}),u=o?Ar(h):await Rr(h);if(i())return;let f=await kr(c,u,e);if(i())return;this.#k({bolt11:f.toLowerCase(),providerKey:c.nostrPubkey,recipient:a}),this.#y("invoice"),this.#b.show({bolt11:f,msats:e,payee:c.label}),this.#x()}catch(s){i()||this.#h.showError(ue(s,this.#d))}}#L(e){this.#p.add(e);let n=this.#w;!n||e.invoice!==n.bolt11||e.signer!==n.providerKey||(this.#k(void 0),this.#y("list"),this.#h.reset(),this.#g(this.#d.arrived),this.#p.highlight(e),this.#x())}#x(){!this.#r.send.hidden&&this.#h.focus()||(this.#r.list.hidden?Object.values(this.#r).find(e=>!e.hidden)?.focus():this.#p.element.focus())}#A(){clearInterval(this.#v),clearInterval(this.#E),this.#b.clear(),this.#e.abort(),this.#u.close(),this.#o.remove()}};function di({label:t,link:e},n=t){return d("a",{href:e,target:"_blank",rel:"noopener noreferrer",title:t},n)}var sn=`/* The widget in somebody else's page. It takes that page's font and text color. */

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

.empty .waiting-bolt {
  /* Somebody may be reading next to it, so it rests after a while. */
  --loops: 3;

  width: 103px;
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
`;var Xe=class{#e;#o=new Map;#t=d("ul",{class:"cards",hidden:!0});#n=d("div",{class:"waiting"},d("span"),d("span"));#c=d("p",{hidden:!0});#s=d("span");#i=Fr();#r=d("button",{type:"button",class:"more",hidden:!0,onclick:()=>this.#m()},this.#s,this.#i);#a;#d=d("p",{class:"said",role:"status"});element;#l=5;#f;#u;constructor(e){this.#e=e;let{text:n}=e.card;this.#t.setAttribute("aria-label",n.received),this.#t.setAttribute("role","list"),this.#a=d("button",{type:"button",class:"more quiet",hidden:!0,onclick:()=>e.onOpen()},n.openUnverified),this.element=d("div",{},this.#t,this.#n,d("div",{class:"list-foot"},this.#c,this.#r,this.#a),this.#d)}get limit(){return this.#l}update(e){this.#f=e;let{text:n}=this.#e.card,{verified:o,hasUnverified:r,state:i,failure:s}=e,a=o.slice(0,this.#l);this.#p(a);let c=i==="unreachable"||i==="failed",l=i==="unreachable"?n.unreachable:i==="failed"?s:"";this.#t.hidden=a.length===0,this.#n.hidden=a.length>0,i==="loading"?(this.#n.className="waiting",this.#n.replaceChildren(d("span"),d("span"))):a.length>0?this.#n.replaceChildren():c||r?(this.#n.className="message",this.#n.replaceChildren(c?l:n.noneVerified)):this.#n.className!=="empty"&&(this.#n.className="empty",this.#n.replaceChildren(Qt(),d("div",{},...n.empty.map(m=>d("div",{},m))))),this.#c.hidden=!c||a.length===0,this.#c.textContent=this.#c.hidden?"":l;let h=i==="loading",u=this.#r.matches(":focus"),f=i==="unreachable";if(h||(this.#r.hidden=!(f||i==="more"||o.length>a.length)),this.#r.setAttribute("aria-disabled",String(h)),this.#s.textContent=h?n.loading:f?n.retry:n.more,this.#i.toggleAttribute("hidden",h||f),this.#a.hidden=!r||!this.#r.hidden&&a.length>0,h||this.#u===void 0)return;let p=this.#t.children[this.#u];this.#u=void 0,this.#d.textContent=n.showing(a.length),u&&this.#r.hidden&&(p?.querySelector("a")??this.#a).focus()}#m(){let e=this.#f;if(!e||e.state==="loading")return;this.#u=this.#t.childElementCount;let{verified:n,state:o}=e;if(o==="unreachable")return this.#e.onMore();this.#l=Math.min(this.#l,n.length)+10,n.length>this.#l||o==="end"?this.update(e):this.#e.onMore()}#p(e){let n=e.map(o=>this.#o.get(o.id)??this.#h(o));for(let[o,{element:r}]of n.entries()){let i=this.#t.children[o];i!==r&&this.#t.insertBefore(r,i??null)}for(;this.#t.childElementCount>n.length;)this.#t.lastElementChild.remove()}#h(e){let n=new Ge(e,this.#e.card);return n.setVerified(!0),this.#o.set(e.id,n),n}};var Je=class{limit=10;element;#e;#o=new Map;constructor(e,n){this.#e=e,this.element=d("button",{type:"button",class:"supporters",hidden:!0,onclick:n})}update({verified:e}){this.element.replaceChildren(...e.slice(0,this.limit).map(n=>this.#t(n)),d("span",{class:"said"},this.#e.text.openList)),this.element.hidden=e.length===0}#t({id:e,sender:n,msats:o}){let r=this.#o.get(e);if(r)return r;let{profiles:i,relays:s,amountColors:a,text:c,signal:l}=this.#e,h=ge(24),u=a&&at.find(([m])=>o/1e3>=m)?.[1],f=d("span",{class:`chip ${u||""}`},h,vo(o),d("span",{class:"said"}," sats")),p=m=>{h.alt=m,f.title=m};if(p(n?c.nameless:c.anonymousSender),n){let m=i.watch(n,b=>{p(b.name??c.nameless),Ee(h,b.picture)});l.addEventListener("abort",m),i.load(n,s)}return this.#o.set(e,f),f}};function hi(){customElements.get(ie)||customElements.define(ie,class extends HTMLElement{static observedAttributes=ko;#e;#o=!1;connectedCallback(){this.#t()}open(t){return this.#o&&this.#n(),this.#e?.open(t)}disconnectedCallback(){this.#t()}attributeChangedCallback(){this.#t()}#t(){this.#o||(this.#o=!0,queueMicrotask(()=>{this.#o&&this.#n()}))}#n(){if(this.#o=!1,this.#e?.close(),this.#e=void 0,!!this.isConnected)try{let t=this.shadowRoot??this.attachShadow({mode:"open"});this.#e=new uo(this,t,Et(this))}catch(t){console.error("[anyzap]",t)}}})}var uo=class{#e;#o;#t;#n;#c=new AbortController;#s;#i;#r;#a;#d;#l=[];#f;#u=()=>{};#m=new Promise(e=>this.#u=e);#p="loading";#h="";#b=!1;#w;#E=!1;constructor(e,n,o){this.#e=e,this.#o=o,this.#t=De(o.lang);let r=this.#n=X(this.#t),i=z(o.relays??[]);this.#r=i.length>0,this.#i=this.#r?i:G;let s=e.getAttribute("show"),a=s==="row",c=this.#T(a?r.zapShort:r.zap,s==="button"?o.view:"send"),l=()=>{this.open("list")},h=d("div",{lang:this.#t});s==="button"?h.append(c):a?(this.#s=new Je(this.#N(),l),h.append(d("div",{class:"row"},this.#s.element,c))):(this.#s=new Xe({card:this.#N(),onMore:()=>{this.#k()},onOpen:l}),h.append(d("div",{class:"list-head"},d("strong",{},r.received),c),this.#s.element));let u=()=>h.className=`look ${this.#v}${o.theme?" is-named":""}`;u(),h.append(Kt(u)),Me(h,o.color),n.replaceChildren(d("style",{},Fe+Ft+sn),h),this.#s&&this.#R()}close(){this.#c.abort()}open(e=this.#o.view){return new Ye({...this.#o,view:e},{place:this.#e,onReceipt:n=>this.#S(n)})}get#v(){return this.#o.theme??Ke(this.#e)}#T(e,n){let o=d("slot"),r=d("span",{},e),i=ve(),s=()=>{let a=this.#e.textContent?.trim();r.hidden=!!a,i.toggleAttribute("hidden",!!a?.includes("\u26A1"))};return o.addEventListener("slotchange",s),s(),d("button",{type:"button",class:"zap-button",onclick:()=>{this.open(n)}},i,r,o)}#N(){let{client:e,profiles:n}=oe(),{signal:o}=this.#c;return ce(this.#o.target).type==="profile"&&(this.#a=new xe(e,this.#i,o)),{profiles:n,relays:this.#i,references:this.#a,checkNames:!1,amountColors:this.#o.amountColors??!0,text:this.#n,language:this.#t,signal:o}}#R(){let e=new IntersectionObserver(n=>{n.some(o=>o.isIntersecting)&&(e.disconnect(),this.#y())},{rootMargin:"200px"});e.observe(this.#e),this.#c.signal.addEventListener("abort",()=>e.disconnect())}#y(){let{client:e,profiles:n}=oe(),{signal:o}=this.#c,{target:r,to:i}=this.#o,s=i?J(i):void 0,a=je(r,s),c=this.#d=new $e(e,a,this.#i,l=>this.#S(l));o.addEventListener("abort",()=>c.close()),new we({client:e,profiles:n,target:a,pubkey:s,relays:this.#i,force:!1,signal:o,listener:{onProvider:(l,h)=>{l&&this.#g({pubkey:h,signer:l.nostrPubkey})},onRelayList:l=>{this.#r||(this.#a?.addRelays(Le(l)),c.addRelays(jt(l))&&(this.#p==="loading"?this.#E=!0:this.#k()))},onError:()=>this.#g(null)}}),this.#k()}#g(e){this.#f=e,this.#u(),this.#x()}async#k(){let e=this.#d,{signal:n}=this.#c;if(!e)return;this.#p="loading",this.#x();let o="more";for(let r=0;r<3&&this.#L.length<=this.#s.limit;r++){if(this.#E=!1,o=await e.loadMore().catch(i=>(this.#h=ue(i,this.#n),"failed")),this.#l.length>0&&await this.#m,n.aborted)return;if(!this.#E&&(o!=="more"||!this.#f))break}this.#p=o==="end"&&this.#E?"more":o,this.#b=!0,this.#x()}#S(e){this.#c.signal.aborted||this.#l.some(({id:n})=>n===e.id)||(this.#l.push(e),this.#l.sort((n,o)=>o.createdAt-n.createdAt),this.#x())}get#L(){let e=this.#f;return e?this.#l.filter(n=>$t(n,e)):[]}#x(){let e=this.#L;if(!this.#b){if(e.length===0||this.#w)return;this.#w=setTimeout(()=>{this.#b=!0,this.#x()},1500),this.#c.signal.addEventListener("abort",()=>clearTimeout(this.#w));return}this.#s?.update({verified:e,hasUnverified:this.#f!==void 0&&e.length<this.#l.length,state:this.#p,failure:this.#h})}};var ui=Symbol.for("anyzap");function uc(t){let e=t.composedPath().find(n=>n instanceof Element&&So(n));if(e)try{new Ye(Et(e),{place:e.parentElement??document.body}),t.preventDefault()}catch(n){console.error("[anyzap]",n)}}function fc(){if(typeof document>"u")return;let t=document;t[ui]||(t[ui]=!0,document.addEventListener("click",uc,{capture:!0}),hi())}fc();var pc=/(?:npub|nprofile|note|nevent|naddr)1[02-9ac-hj-np-z]{20,}/i,fi=String.raw`(?:[\p{L}\p{N}-]+\.)+[\p{L}\p{N}-]{2,}(?::\d+)?`,mc=new RegExp(`^${fi}(?:[/?#]\\S*)?$`,"u"),gc=new RegExp(`^([\\w.+-]+)@(${fi})$`,"u");function pi(t){let e=t.trim();if(/(?:nsec|ncryptsec)1/i.test(e))return"secret";let n=/^https?:/i.test(e)?e:mc.test(e)?`https://${e}`:void 0;if(n){let i=an(n);if(!i)return"unknown";let s=e.match(pc)?.[0],a=s&&an(s);if(a)return{...a,other:i};let c=new URL(n),l=c.pathname==="/"&&!c.search?an(`wss://${c.host}`):void 0;return{...i,other:l}}let[,o,r]=e.match(gc)??[];return o&&r?{name:o,domain:r}:an(e)??"unknown"}function an(t){try{let{type:e}=ce(t);return{id:t.replace(/^nostr:/i,""),type:e}}catch{return}}async function mi(t,e,n){let o=new URL(`https://${e}/.well-known/nostr.json`);o.searchParams.set("name",t.toLowerCase());try{let r=await fetch(o,{signal:n,credentials:"omit"}),{names:i}=await r.json(),s=i?.[t.toLowerCase()]??i?.[t];return typeof s=="string"&&/^[0-9a-f]{64}$/i.test(s)?s.toLowerCase():void 0}catch{return}}var bc=300,yc=[0,300,1e3,3e3],gt=class{#e;#o;#t;#n=d("span",{class:"need",hidden:!0});#c=d("span");#s=d("button",{type:"button",class:"link-button",hidden:!0});element;#i;#r;constructor(e){this.#e=e;let{text:n,label:o,placeholder:r}=e;this.#o=d("input",{type:"text",placeholder:r,autocomplete:"off",autocapitalize:"off",spellcheck:!1}),this.#t=d("button",{type:"button",hidden:!0,onclick:()=>this.#a()},n.mine),this.element=d("div",{class:"field"},d("label",{},d("span",{class:"field-label"},o,this.#n),this.#o),this.#t,d("p",{class:"status",role:"status"},this.#c," ",this.#s)),this.#o.addEventListener("input",()=>{clearTimeout(this.#i),this.#i=setTimeout(()=>this.#l(),bc)});for(let i of yc)setTimeout(()=>this.#t.hidden=!window.nostr?.getPublicKey,i)}setNeed(e){let{needed:n,optional:o}=this.#e.text;this.#n.hidden=e===void 0,this.#n.textContent=e?n:o,this.#n.classList.toggle("is-needed",e===!0),this.#o.setAttribute("aria-required",String(e===!0))}get value(){return this.#o.value}set(e){this.#o.value=e,this.#l()}async#a(){try{this.set(W(await window.nostr.getPublicKey()))}catch{this.#d(this.#e.text.noKey,"bad")}}#d(e,n=""){this.#c.textContent=e,this.#c.className=n,this.#s.hidden=!0}#l(){clearTimeout(this.#i),this.#r?.abort();let{text:e,accountsOnly:n,onRead:o}=this.#e;if(!this.#o.value.trim()){this.#d(""),o(void 0);return}let r=pi(this.#o.value);r==="secret"?(this.#o.value="",this.#d(e.secret,"bad"),o(void 0)):r==="unknown"?(this.#d(n?e.notAccount:e.unknown,"bad"),o(void 0)):"name"in r?this.#f(r.name,r.domain):this.#u(r,r.other)}async#f(e,n){let{text:o,onRead:r}=this.#e,{signal:i}=this.#r=new AbortController;this.#d(o.looking),r(void 0);let s=await mi(e,n,i);i.aborted||(s?this.#u({id:W(s),type:"profile"}):this.#d(o.nameNotFound,"bad"))}#u(e,n){let{text:o,accountsOnly:r,onRead:i}=this.#e;if(r){if(e.type!=="profile"){this.#d(o.notAccount,"bad"),i(void 0);return}this.#d(""),i({...e,id:W(J(e.id))});return}this.#d(o.recognized[e.type],"good"),n&&(this.#s.textContent=o.readAs[n.type],this.#s.onclick=()=>this.#u(n,e),this.#s.hidden=!1),i(e)}};var Qe=class{#e;#o;#t=ge(44);#n=d("a",{class:"person-name",target:"_blank",rel:"noopener noreferrer"});#c=d("div",{class:"person-id"});#s=d("div",{class:"person-id"});#i=d("div",{class:"person",hidden:!0},this.#t,d("div",{},this.#n,this.#s,this.#c));#r=d("p",{class:"status",role:"status"});element=d("div",{},this.#i,this.#r);#a;constructor(e,n){this.#e=e,this.#o=n}say(e){this.#a?.abort(),this.#i.hidden=!0,this.#d("",e)}check(e,n,o,r={}){this.#a?.abort();let i=this.#a=new AbortController,{signal:s}=i,{client:a,profiles:c}=oe(),l=n?J(n):void 0,h;this.#i.hidden=!0,this.#s.textContent="",this.#d("",this.#e.checking),new we({client:a,profiles:c,target:je(e,l),pubkey:l,relays:o.length>0?o:G,force:!0,signal:s,listener:{onProfile:(u,f)=>{let p=W(f);this.#n.textContent=u.name??this.#o.nameless,this.#n.title=u.name??"",this.#n.href=`https://njump.me/${p}`,this.#c.textContent=ut(p),Ee(this.#t,u.picture),this.#i.hidden=!1,h!==f&&(h=f,r.onFound?.(f))},onProvider:u=>{this.#s.textContent=u?.label??"",u?this.#d("good",this.#e.ready):this.#d("",this.#e.checking)},onDoubt:u=>r.onDoubt?.(u),onError:u=>{let{notReady:f,fixAddress:p}=this.#e,m=u instanceof P&&["noAddress","zapsUnsupported"].includes(u.code);this.#d("bad",[f,ue(u,this.#o),m?p:""].join(" ")),u instanceof P&&["noRelayContact","relayUnreachable"].includes(u.code)&&r.onNobody?.()}}})}#d(e,n){this.#r.className=`status ${e}`,this.#r.textContent=n}};var gi="http://www.w3.org/2000/svg",wc={ja:[[1e4,"\u3081\u3061\u3083\u304F\u3061\u3083\u52A9\u304B\u308A\u307E\u3057\u305F\uFF01"],[1e3,"\u3044\u3064\u3082\u898B\u3066\u307E\u3059\u3001\u5FDC\u63F4\u3057\u3066\u307E\u3059\uFF01"],[21,"\u30CA\u30A4\u30B9\u26A1"]],en:[[1e4,"This helped so much!"],[1e3,"Love your work, keep it up!"],[21,"Nice \u26A1"]]};function bi(t,e,n,o){let r=X(e),i={profiles:oe().profiles,relays:[],checkNames:!1,amountColors:!0,text:r,language:e,signal:new AbortController().signal},s=wc[e].map(([f,p],m)=>({id:String(m),createdAt:Math.floor(Date.now()/1e3)-60*(3+m*50),signer:"",comment:p,msats:f*1e3,invoice:"",recipient:""})),a=t==="row"?r.zapShort:r.zap,c=d("span",{class:"zap-button"},ve(),n||a),l=d("div",{});if(t==="button")l.append(c);else{let f=t==="row"?new Je(i,()=>{}):new Xe({card:i,onMore(){},onOpen(){}});f.update({verified:s,hasUnverified:!1,state:"end",failure:""});let p=t==="list"?d("div",{class:"list-head"},d("strong",{},r.received),c):void 0;l.append(...p?[p,f.element]:[d("div",{class:"row"},f.element,c)])}let h=d("div",{class:"sample"});h.inert=!0;let u=()=>l.className=`look ${h.isConnected?Ke(h):"dark"}`;return u(),requestAnimationFrame(u),l.append(Kt(u)),Me(l,o),h.attachShadow({mode:"open"}).append(d("style",{},Fe+sn),l),h}function yi(t){let e=document.createElementNS(gi,"svg");e.setAttribute("viewBox","0 0 72 48"),e.setAttribute("aria-hidden","true");let n={list:[[8,6,56,10,"#d00000"],[8,19,56,10,"#ffb300"],[8,32,56,10,"#1565c0"]],row:[[3,18,16,12,"#d00000"],[22,18,16,12,"#ffb300"],[43,18,26,12,"#0f0f0f"]],button:[[20,17,32,14,"#0f0f0f"]]};for(let[o,r,i,s,a]of n[t]){let c=document.createElementNS(gi,"rect");for(let[l,h]of Object.entries({x:o,y:r,width:i,height:s,fill:a,rx:2}))c.setAttribute(l,String(h));e.append(c)}return e}var xc=8,vc="https://cdn.jsdelivr.net/npm/anyzap@1";function bt(t){let{id:e,npub:n,relays:o,color:r,perPage:i,show:s}=t;return{target:i?"page":e,...n&&{to:n},...o.length>0&&{relays:o.join(",")},...s!=="list"&&{show:s},...r&&{color:r}}}function xi(t){return[`<any-zap
${Object.entries(bt(t)).map(([n,o])=>`  ${n}="${wi(o)}"`).join(`
`)}>${wi(t.label)}</any-zap>`,`<script src="${vc}" async><\/script>`].join(`
`)}var wi=t=>t.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function vi(t,{id:e,npub:n,relays:o,color:r}){let i=new URLSearchParams({target:e});n&&i.set("to",n),o.length>0&&i.set("relays",o.join(",")),r&&i.set("color",r.slice(1));let s=new URL(t);return s.hash=i.toString().replaceAll("%3A",":").replaceAll("%2F","/").replaceAll("%2C",","),s.href}function Ei(t){let e=new URLSearchParams(t.replace(/^#/,"")),n=e.get("target")??"",o=e.get("to")??void 0;try{let{type:i}=ce(n);if(o===void 0&&i==="page")return;o!==void 0&&J(o)}catch{return}let r=e.get("color")??"";return{id:n,npub:o,relays:z((e.get("relays")??"").split(","),{publicOnly:!0}).slice(0,xc),color:/^[0-9a-f]{6}$/i.test(r)?`#${r}`:void 0}}var Ec={otherLanguage:"English",headline:["\u4F55\u306B\u3067\u3082Zap\u3067\u304D\u308B","\u30DC\u30BF\u30F3\u3092\u4F5C\u308B\u3002"],tagline:"ID\u304BURL\u3092\u5165\u308C\u308B\u3068\u3001\u57CB\u3081\u8FBC\u307F\u30B3\u30FC\u30C9\u3068\u30EA\u30F3\u30AF\u304C\u3067\u304D\u307E\u3059\u3002\u30ED\u30B0\u30A4\u30F3\u4E0D\u8981\u3002",source:"GitHub\u3067\u898B\u308B",readme:"\u8A73\u3057\u3044\u4F7F\u3044\u65B9",what:"\u4F55\u306BZap\u3067\u304D\u308B\u3088\u3046\u306B\u3057\u307E\u3059\u304B\uFF1F",whatHint:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3001\u6295\u7A3F\u3001\u8A18\u4E8B\u3001Web\u30DA\u30FC\u30B8\u3001\u30EA\u30EC\u30FC\u306E\u3069\u308C\u3067\u3082\u3001ID\u304BURL\u3092\u305D\u306E\u307E\u307E\u8CBC\u3063\u3066\u304F\u3060\u3055\u3044\u3002",whatLabel:"\u5BFE\u8C61\u306EID\u304BURL",mine:"\u62E1\u5F35\u6A5F\u80FD\u304B\u3089\u81EA\u5206\u306E\u516C\u958B\u9375\u3092\u5165\u308C\u308B",noKey:"\u62E1\u5F35\u6A5F\u80FD\u304B\u3089\u516C\u958B\u9375\u3092\u8AAD\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002",recognized:{profile:"Nostr\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002",event:"Nostr\u306E\u6295\u7A3F\u3067\u3059\u3002",address:"Nostr\u306E\u8A18\u4E8B\u306A\u3069\u3067\u3059\u3002",page:"Web\u30DA\u30FC\u30B8\u3067\u3059\u3002",relay:"Nostr\u306E\u30EA\u30EC\u30FC\u3067\u3059\u3002"},readAs:{profile:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3068\u3057\u3066\u6271\u3046",event:"\u6295\u7A3F\u3068\u3057\u3066\u6271\u3046",address:"\u8A18\u4E8B\u3068\u3057\u3066\u6271\u3046",page:"Web\u30DA\u30FC\u30B8\u3068\u3057\u3066\u6271\u3046",relay:"\u30EA\u30EC\u30FC\u3068\u3057\u3066\u6271\u3046"},looking:"\u540D\u524D\u3092\u8ABF\u3079\u3066\u3044\u307E\u3059...",nameNotFound:"\u3053\u306E\u540D\u524D\u306ENostr\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002npub\u3092\u8CBC\u3063\u3066\u307F\u3066\u304F\u3060\u3055\u3044\u3002",unknown:"\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002npub\u3001note\u3001nevent\u3001naddr\u3001Web\u30DA\u30FC\u30B8\u3084\u30EA\u30EC\u30FC\u306E\u30A2\u30C9\u30EC\u30B9\u3092\u8CBC\u308C\u307E\u3059\u3002",secret:"\u305D\u308C\u306F\u79D8\u5BC6\u9375\u3067\u3059\u3002\u5165\u529B\u6B04\u304B\u3089\u6D88\u3057\u307E\u3057\u305F\u3002\u3069\u3053\u306B\u3082\u9001\u3063\u3066\u3044\u307E\u305B\u3093\u304C\u3001\u79D8\u5BC6\u9375\u306F\u3069\u306E\u30B5\u30A4\u30C8\u306B\u3082\u8CBC\u3089\u306A\u3044\u3067\u304F\u3060\u3055\u3044\u3002\u4F7F\u3046\u306E\u306Fnpub\u3067\u59CB\u307E\u308B\u516C\u958B\u9375\u3067\u3059\u3002",pageScope:"\u3069\u306E\u30DA\u30FC\u30B8\u3078\u306EZap\u306B\u3057\u307E\u3059\u304B\uFF1F",accountScope:"\u4F55\u3078\u306EZap\u306B\u3057\u307E\u3059\u304B\uFF1F",thisPage:"\u4E0A\u306B\u5165\u308C\u305FURL",thisAccount:"\u4E0A\u306B\u5165\u308C\u305F\u30A2\u30AB\u30A6\u30F3\u30C8",eachPage:"\u30B3\u30FC\u30C9\u3092\u8CBC\u3063\u305F\u305D\u308C\u305E\u308C\u306E\u30DA\u30FC\u30B8\uFF08\u30D6\u30ED\u30B0\u5411\u3051\uFF09",eachPageHint:"\u30D6\u30ED\u30B0\u306E\u30C6\u30F3\u30D7\u30EC\u30FC\u30C8\u306B1\u56DE\u8CBC\u308C\u3070\u3001\u8A18\u4E8B\u3054\u3068\u306B\u96C6\u307E\u308A\u307E\u3059\u3002",who:"\u3060\u308C\u304C\u53D7\u3051\u53D6\u308A\u307E\u3059\u304B\uFF1F",whoStart:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3084\u6295\u7A3F\u3078\u306EZap\u306A\u3089\u3001\u7A7A\u306E\u307E\u307E\u3067\u6301\u3061\u4E3B\u306B\u5C4A\u304D\u307E\u3059\u3002Web\u30DA\u30FC\u30B8\u306E\u5834\u5408\u306F\u5FC5\u305A\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoOwner:"\u7A7A\u306E\u307E\u307E\u306A\u3089\u3001\u5BFE\u8C61\u306E\u6301\u3061\u4E3B\u306B\u5C4A\u304D\u307E\u3059\u3002\u5225\u306E\u4EBA\u304C\u53D7\u3051\u53D6\u308B\u3068\u304D\u3060\u3051\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoNeeded:"\u3053\u306E\u30DA\u30FC\u30B8\u3078\u306EZap\u3092\u53D7\u3051\u53D6\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoRelay:"\u7A7A\u306E\u307E\u307E\u306A\u3089\u3001\u30EA\u30EC\u30FC\u304C\u516C\u958B\u3057\u3066\u3044\u308B\u9023\u7D61\u5148\u304C\u5019\u88DC\u306B\u306A\u308A\u307E\u3059\u3002",relayNobody:"\u30EA\u30EC\u30FC\u304B\u3089\u306F\u7BA1\u7406\u8005\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u5206\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002Zap\u3092\u53D7\u3051\u53D6\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoLabel:"\u53D7\u3051\u53D6\u308B\u4EBA\u306E\u516C\u958B\u9375\uFF08npub\uFF09",needed:"\u5FC5\u9808",optional:"\u4EFB\u610F",notAccount:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002npub\u304B\u3001\u540D\u524D@\u30C9\u30E1\u30A4\u30F3\u306E\u5F62\u3067\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",checking:"Zap\u3092\u53D7\u3051\u53D6\u308C\u308B\u304B\u78BA\u8A8D\u3057\u3066\u3044\u307E\u3059...",ready:"Zap\u3092\u53D7\u3051\u53D6\u308C\u307E\u3059\u3002",notReady:"\u3053\u306E\u307E\u307E\u3067\u306FZap\u3092\u53D7\u3051\u53D6\u308C\u307E\u305B\u3093\u3002",fixAddress:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u306E\u6301\u3061\u4E3B\u304C\u3001\u81EA\u5206\u306ENostr\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u306BZap\u5BFE\u5FDC\u306ELightning\u30A2\u30C9\u30EC\u30B9\u3092\u8A2D\u5B9A\u3059\u308B\u3068\u3001\u53D7\u3051\u53D6\u308C\u308B\u3088\u3046\u306B\u306A\u308A\u307E\u3059\u3002",contact:"\u30EA\u30EC\u30FC\u304C\u9023\u7D61\u5148\u3068\u3057\u3066\u516C\u958B\u3057\u3066\u3044\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002\u53D7\u53D6\u4EBA\u306B\u3057\u306A\u3044\u5834\u5408\u3001\u9001\u308B\u4EBA\u306B\u6BCE\u56DE\u78BA\u8A8D\u3057\u3066\u3082\u3089\u3044\u307E\u3059\u3002",adopt:"\u3053\u306E\u4EBA\u3092\u53D7\u53D6\u4EBA\u306B\u3059\u308B",otherAdmin:"\u30EA\u30EC\u30FC\u304C\u516C\u958B\u3057\u3066\u3044\u308B\u7BA1\u7406\u8005\u3068\u306F\u5225\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002\u9001\u308B\u4EBA\u306B\u306F\u305D\u306E\u3053\u3068\u3092\u4F1D\u3048\u3001\u78BA\u8A8D\u3057\u3066\u3082\u3089\u3044\u307E\u3059\u3002",unknownAdmin:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u30EA\u30EC\u30FC\u306E\u7BA1\u7406\u8005\u304B\u3069\u3046\u304B\u3092\u78BA\u304B\u3081\u3089\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u9001\u308B\u4EBA\u306B\u306F\u305D\u306E\u3053\u3068\u3092\u4F1D\u3048\u3001\u78BA\u8A8D\u3057\u3066\u3082\u3089\u3044\u307E\u3059\u3002",look:"\u3069\u3046\u898B\u305B\u307E\u3059\u304B\uFF1F",shows:{list:"\u7E26\u306E\u4E00\u89A7",row:"1\u884C\u306B\u4E26\u3079\u308B",button:"\u30DC\u30BF\u30F3\u3060\u3051"},showHints:{list:"\u5C4A\u3044\u305FZap\u304C\u3001\u30DA\u30FC\u30B8\u306E\u4E2D\u306B\u7E26\u306B\u4E26\u3073\u307E\u3059\u3002",row:"\u4E26\u3093\u3060Zap\u3092\u62BC\u3059\u3068\u3001\u4E00\u89A7\u304C\u30C0\u30A4\u30A2\u30ED\u30B0\u3067\u958B\u304D\u307E\u3059\u3002",button:"\u62BC\u3059\u3068\u3001\u5C4A\u3044\u305FZap\u306E\u4E00\u89A7\u3068\u9001\u308B\u753B\u9762\u304C\u30C0\u30A4\u30A2\u30ED\u30B0\u3067\u958B\u304D\u307E\u3059\u3002"},label:"\u30DC\u30BF\u30F3\u306E\u6587\u5B57",labelHint:t=>`\u7A7A\u306E\u307E\u307E\u306A\u3089\u300C${t}\u300D\u306B\u306A\u308A\u307E\u3059\u3002`,color:"\u30DC\u30BF\u30F3\u306E\u8272",colorHint:"\u9078\u3070\u306A\u3051\u308C\u3070\u3001\u8CBC\u3063\u305F\u30DA\u30FC\u30B8\u306B\u5408\u308F\u305B\u3066\u9ED2\u304B\u767D\u306B\u306A\u308A\u307E\u3059\u3002",standard:"\u6A19\u6E96\u306B\u623B\u3059",preview:"\u30D7\u30EC\u30D3\u30E5\u30FC",lightPage:"\u660E\u308B\u3044\u30DA\u30FC\u30B8",darkPage:"\u6697\u3044\u30DA\u30FC\u30B8",sample:"\u898B\u672C\u3067\u3059\u30021\u30682\u304C\u6C7A\u307E\u308B\u3068\u3001\u3053\u3053\u306B\u672C\u7269\u304C\u51FA\u307E\u3059\u3002",resultWaiting:"1\u30682\u304C\u6C7A\u307E\u308B\u3068\u3001\u3053\u3053\u306B\u30B3\u30FC\u30C9\u3068\u30EA\u30F3\u30AF\u304C\u51FA\u307E\u3059\u3002",previewHint:"\u672C\u7269\u306E\u30A6\u30A3\u30B8\u30A7\u30C3\u30C8\u3067\u3059\u3002\u652F\u6255\u3046\u3068\u5B9F\u969B\u306B\u5C4A\u304D\u307E\u3059\u3002",previewScope:"\u30D7\u30EC\u30D3\u30E5\u30FC\u3068\u30EA\u30F3\u30AF\u306F\u30011\u3067\u5165\u308C\u305F\u3082\u306E\u5B9B\u3066\u306EZap\u3092\u8868\u793A\u3057\u307E\u3059\u3002",use:"\u4F7F\u3046",code:"\u30B5\u30A4\u30C8\u306B\u8CBC\u308B",codeHint:"HTML\u3092\u8CBC\u308C\u308B\u5834\u6240\u306B\u3001\u3053\u306E\u307E\u307E1\u56DE\u8CBC\u3063\u3066\u304F\u3060\u3055\u3044\u3002",copy:"\u30B3\u30D4\u30FC",copied:"\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F",copyFailed:"\u30B3\u30D4\u30FC\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F",link:"\u30EA\u30F3\u30AF\u304BQR\u3067\u914D\u308B",linkHint:"\u30B5\u30A4\u30C8\u304C\u306A\u304F\u3066\u3082\u4F7F\u3048\u307E\u3059\u3002\u958B\u3044\u305F\u30DA\u30FC\u30B8\u306E\u300CZap\u3092\u9001\u308B\u300D\u304B\u3089\u9001\u308C\u307E\u3059\u3002\u30DC\u30BF\u30F3\u306E\u6587\u5B57\u306F\u53CD\u6620\u3055\u308C\u307E\u305B\u3093\u3002",openLink:"\u958B\u304F",saveQr:"QR\u3092\u753B\u50CF\u3067\u4FDD\u5B58",linkLabel:"\u30EA\u30F3\u30AF",by:"\u4F5C\u3063\u305F\u4EBA:",ownZaps:"anyzap\u306B\u5C4A\u3044\u305FZap",ownZapsHint:"\u3053\u306E\u30A6\u30A3\u30B8\u30A7\u30C3\u30C8\u305D\u306E\u3082\u306E\u3078\u306E\u5FDC\u63F4\u3067\u3059\u3002",zapUs:"anyzap\u306BZap\u3092\u9001\u308B",zapFor:"Zap\u306E\u5B9B\u5148",recipient:"\u53D7\u3051\u53D6\u308B\u4EBA",chosen:"\u53D7\u3051\u53D6\u308B\u4EBA\u306F\u3001\u3053\u306E\u30EA\u30F3\u30AF\u3092\u4F5C\u3063\u305F\u4EBA\u304C\u6C7A\u3081\u3066\u3044\u307E\u3059\u3002\u5B9B\u5148\u306E\u6301\u3061\u4E3B\u3068\u306F\u9650\u3089\u306A\u3044\u306E\u3067\u3001\u9001\u308B\u524D\u306B\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",badLink:"\u3053\u306E\u30EA\u30F3\u30AF\u306F\u6B63\u3057\u304F\u306A\u3044\u304B\u3001\u9014\u4E2D\u3067\u5207\u308C\u3066\u3044\u307E\u3059\u3002\u9001\u3063\u3066\u304F\u308C\u305F\u4EBA\u306B\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",makeYours:"\u81EA\u5206\u306E\u30EA\u30F3\u30AF\u3092\u4F5C\u308B"},kc={otherLanguage:"\u65E5\u672C\u8A9E",headline:["Make anything","zappable."],tagline:"Enter an ID or URL to get embed code and a link. No login.",source:"View on GitHub",readme:"Documentation",what:"What should people zap?",whatHint:"An account, a post, an article, a web page or a relay. Paste its ID or address as it is.",whatLabel:"ID or address of the target",mine:"Fill in my npub from the extension",noKey:"Couldn't read your public key from the extension.",recognized:{profile:"This is a Nostr account.",event:"This is a Nostr post.",address:"This is an article or the like on Nostr.",page:"This is a web page.",relay:"This is a Nostr relay."},readAs:{profile:"Use the account instead",event:"Use the post instead",address:"Use the article instead",page:"Use the web page instead",relay:"Use it as a relay instead"},looking:"Looking up the name...",nameNotFound:"Couldn't find a Nostr account with this name. Try pasting the npub.",unknown:"Couldn't read this. You can paste an npub, note, nevent or naddr, or the address of a web page or relay.",secret:"That is a secret key. It was removed from the field and sent nowhere, but never paste it into any site. What you need is the public key, which starts with npub.",pageScope:"Which page are the Zaps for?",accountScope:"What are the Zaps for?",thisPage:"The address entered above",thisAccount:"The account entered above",eachPage:"Each page that has the code (for blogs)",eachPageHint:"Paste it once into a blog's template, and every article collects its own Zaps.",who:"Who receives the Zaps?",whoStart:"Leave this empty for an account or a post, and its owner receives the Zaps. A web page always needs it.",whoOwner:"Leave this empty, and the owner receives the Zaps. Fill it in only if somebody else should.",whoNeeded:"Enter the account that receives the Zaps for this page.",whoRelay:"If this stays empty, the contact that the relay names is suggested.",relayNobody:"The relay doesn't say who runs it. Enter the account that receives the Zaps.",whoLabel:"Public key of the recipient (npub)",needed:"Required",optional:"Optional",notAccount:"This isn't an account. Enter an npub, or a name like name@domain.",checking:"Checking whether Zaps can be received...",ready:"Ready to receive Zaps.",notReady:"Zaps can't be received yet.",fixAddress:"The owner of this account can change that by adding a Lightning address that supports Zaps to their Nostr profile.",contact:"The relay names this account as its contact. Unless you make it the recipient, everyone who sends a Zap has to confirm it.",adopt:"Make this the recipient",otherAdmin:"This isn't the administrator that the relay names. Everyone who sends a Zap is told so, and has to confirm it.",unknownAdmin:"It couldn't be checked whether this account runs the relay. Everyone who sends a Zap is told so, and has to confirm it.",look:"How should it look?",shows:{list:"A list",row:"One row",button:"Button only"},showHints:{list:"Received Zaps are listed in the page itself.",row:"Pressing the Zaps opens the whole list in a dialog.",button:"Pressing it opens a dialog with the received Zaps and the form to send one."},label:"Text of the button",labelHint:t=>`If this stays empty, it says \u201C${t}\u201D.`,color:"Color of the button",colorHint:"Unless you choose one, it is black or white, whichever fits the page.",standard:"Reset",preview:"Preview",lightPage:"Light page",darkPage:"Dark page",sample:"This is an example. The real one appears here after steps 1 and 2.",resultWaiting:"The code and the link appear here after steps 1 and 2.",previewHint:"This is the real widget. A payment really arrives.",previewScope:"The preview and the link show Zaps for what you entered in step 1.",use:"Use it",code:"Put it on a site",codeHint:"Paste this once, anywhere that takes HTML.",copy:"Copy",copied:"Copied!",copyFailed:"Couldn't copy",link:"Share a link or QR code",linkHint:"Works without a site. It opens a page with a button to send a Zap. The text of your own button isn't used there.",openLink:"Open",saveQr:"Save the QR code",linkLabel:"Link",by:"Created by",ownZaps:"Zaps for anyzap",ownZapsHint:"They support the widget itself.",zapUs:"Zap anyzap",zapFor:"Zap for",recipient:"Who receives it",chosen:"Whoever made this link chose the recipient. That may not be the owner of what you are zapping, so check before you send.",badLink:"This link isn't valid, or a part of it is missing. Ask whoever sent it to you.",makeYours:"Make your own link"},et=t=>({en:kc,ja:Ec})[t];var ki="#0f0f0f",Si=["list","row","button"],Sc=300,Tc=2e3,ke=1024,cn=class{#e;#o;#t;#n;#c;#s=d("fieldset",{hidden:!0});#i=d("div",{class:"note",hidden:!0});#r=d("p",{class:"hint"});#a=d("input",{type:"color",value:ki});#d=d("button",{type:"button",class:"link-button",hidden:!0});#l=d("span",{class:"hint"});#f=d("input",{type:"text",maxLength:60});#u;#m;#p;#h=d("div",{class:"stage-page"});#b;#w;#E=d("code");#v;#T=d("a",{class:"button",target:"_blank",rel:"noopener"});#N=d("p",{class:"hint",role:"status"});#R=d("div",{class:"qr"});element;#y;#g;#k=!1;#S=!1;#L=!1;#x="list";#A;#B="";#C;constructor(e,n){let o=this.#e=et(e);this.#o=n,this.#p=e,this.#t=new Qe(o,X(e)),this.#v=d("input",{type:"text",readOnly:!0,label:o.linkLabel}),this.#n=new gt({text:o,label:o.whatLabel,placeholder:"npub1... / https://... / wss://...",onRead:r=>{this.#y=r,this.#L=!1,this.#S=!1,this.#U(),this.#P()}}),this.#c=new gt({text:o,label:o.whoLabel,placeholder:"npub1... / name@domain",accountsOnly:!0,onRead:r=>{this.#g=r?.id,this.#k=!r&&this.#c.value.trim()!=="",this.#P()}}),this.#w=d("p",{class:"hint",hidden:!0},o.previewScope),this.#b=d("p",{class:"hint"}),this.#u=d("p",{class:"hint waiting"},o.resultWaiting),this.#m=this.#Z(),this.element=d("div",{class:"setup"},d("div",{class:"steps"},fo("1",o.what,d("p",{class:"hint"},o.whatHint),this.#n.element,this.#s),fo("2",o.who,this.#r,this.#c.element,this.#t.element,this.#i),this.#H()),this.#z(),d("div",{class:"results"},d("h2",{class:"said"},o.use),this.#u,this.#m)),this.#P()}restore(e){this.#f.value=e.#f.value,this.#a.value=e.#a.value,this.#A=e.#A,this.#n.set(e.#n.value),this.#c.set(e.#c.value);for(let n of["kind","scope","page"]){let o=i=>[...i.element.querySelectorAll(`input[name="${n}"]`)],r=o(this)[o(e).findIndex(({checked:i})=>i)];r&&(r.checked=!0,r.dispatchEvent(new Event("change")))}e.#t.say("")}#H(){let{look:e,shows:n,label:o,color:r,colorHint:i,standard:s}=this.#e,a=po("kind",Si.map(l=>[n[l],l]),"list",l=>{this.#x=l,this.#P()});a.forEach((l,h)=>l.append(yi(Si[h]))),this.#f.addEventListener("input",()=>this.#P()),this.#a.addEventListener("input",()=>{this.#A=this.#a.value,this.#P()});let c=()=>{this.#a.value=ki,this.#A=void 0,this.#P()};return this.#d.textContent=s,this.#d.addEventListener("click",()=>{this.#a.focus(),c()}),fo("3",e,d("fieldset",{class:"kinds"},d("legend",{class:"said"},e),...a),this.#N,d("label",{class:"field"},d("span",{class:"field-label"},o),this.#f,this.#l),d("div",{class:"field"},d("label",{},d("span",{class:"field-label"},r),this.#a),this.#d,d("p",{class:"hint"},i)))}#z(){let{preview:e,lightPage:n,darkPage:o}=this.#e,r=po("page",[[n,!1],[o,!0]],!0,i=>{this.#h.classList.toggle("is-light",!i)});return d("div",{class:"stage"},d("div",{class:"stage-inside"},d("div",{class:"stage-head"},d("h2",{},e),d("fieldset",{class:"pages"},d("legend",{class:"said"},e),...r)),this.#h,this.#b,this.#w))}#Z(){let e=this.#e;return this.#v.addEventListener("focus",()=>this.#v.select()),this.#T.textContent=e.openLink,d("div",{hidden:!0},d("section",{},d("h3",{},e.code),d("p",{class:"hint"},e.codeHint),d("pre",{tabIndex:0},this.#E),this.#M("main-button",()=>this.#E.textContent??"")),d("section",{},d("h3",{},e.link),d("p",{class:"hint"},e.linkHint),d("div",{class:"field-row"},this.#v,this.#T),this.#M("main-button",()=>this.#v.value),this.#R,d("button",{type:"button",onclick:()=>this.#j()},e.saveQr)))}#M(e,n){let{copy:o,copied:r,copyFailed:i}=this.#e,s=d("button",{type:"button",class:e},o);return s.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(n()),s.textContent=r}catch{s.textContent=i}setTimeout(()=>s.textContent=o,Tc)}),s}#U(){let{pageScope:e,accountScope:n,thisPage:o,thisAccount:r,eachPage:i,eachPageHint:s}=this.#e,a=this.#y?.type;if(this.#s.hidden=a!=="profile"&&a!=="page",this.#s.hidden)return;let c=a==="page",l=[[c?o:r,!1],[i,!0]];this.#s.replaceChildren(d("legend",{},c?e:n),...po("scope",l,this.#L,h=>{this.#L=h,this.#P()}),d("p",{class:"hint"},s))}get#_(){return!this.#k&&(this.#g!==void 0||!this.#I)}get#I(){return this.#S||this.#y?.type==="page"}get#D(){let e=this.#y;if(!e||!this.#_)return;let n=this.#L&&e.type==="profile"?W(J(e.id)):void 0;return{id:e.id,npub:this.#g??n,relays:[],color:this.#A,perPage:this.#L,show:this.#x,label:this.#f.value.trim()}}#P(){this.#c.setNeed(this.#y&&this.#I),this.#r.textContent=this.#$(),this.#V();let{zap:e,zapShort:n}=X(this.#p);this.#N.textContent=this.#e.showHints[this.#x],this.#l.textContent=this.#e.labelHint(this.#x==="row"?n:e),this.#d.hidden=this.#A===void 0;let o=this.#D;if(this.#u.hidden=o!==void 0,this.#m.hidden=o===void 0,clearTimeout(this.#C),this.#b.textContent=o?this.#e.previewHint:this.#e.sample,!o){this.#w.hidden=!0,this.#h.replaceChildren(bi(this.#x,this.#p,this.#f.value.trim(),this.#A));return}this.#w.hidden=!o.perPage,this.#E.textContent=xi(o);let r=vi(this.#o,this.#O(o));r!==this.#v.value&&(this.#v.value=r,this.#T.href=r,this.#R.replaceChildren(Xt(r))),this.#C=setTimeout(()=>this.#q(o),Sc)}#$(){let{whoStart:e,whoNeeded:n,whoRelay:o,whoOwner:r,relayNobody:i}=this.#e;if(this.#S)return i;switch(this.#y?.type){case void 0:return e;case"page":return n;case"relay":return o;default:return r}}#O(e){return{...e,npub:this.#g}}#q(e){let n=this.#h.querySelector(ie)??document.createElement(ie),o={...bt({...this.#O(e),perPage:!1}),lang:this.#p};for(let r of n.getAttributeNames())r in o||n.removeAttribute(r);for(let[r,i]of Object.entries(o))n.getAttribute(r)!==i&&n.setAttribute(r,i);n.textContent!==e.label&&(n.textContent=e.label),n.isConnected||this.#h.replaceChildren(n)}#V(){let e=this.#y,n=this.#_?e?.id??this.#g:void 0,o=n?`${n} ${this.#g??""}`:"";if(n||this.#t.say(""),o===this.#B||(this.#B=o,this.#i.hidden=!0,!n))return;let r=!1;this.#t.check(n,this.#g,[],{onDoubt:i=>{r=i==="contact";let{otherAdmin:s,unknownAdmin:a}=this.#e,c=i==="otherAdmin"?s:i==="unknownAdmin"?a:void 0;c&&(this.#i.replaceChildren(d("p",{},c)),this.#i.hidden=!1)},onNobody:()=>{this.#S=!0,this.#P()},onFound:i=>{r&&this.#W(W(i))}})}#W(e){let{contact:n,adopt:o}=this.#e,r=()=>this.#c.set(e);this.#i.replaceChildren(d("p",{},n),d("button",{type:"button",onclick:r},o)),this.#i.hidden=!1}#j(){let e=this.#R.querySelector("svg");if(!e)return;let n=new Image;n.onload=()=>{let r=d("canvas",{width:ke,height:ke}),i=r.getContext("2d");i.fillStyle="#fff",i.fillRect(0,0,ke,ke),i.imageSmoothingEnabled=!1,i.drawImage(n,0,0,ke,ke),d("a",{href:r.toDataURL("image/png"),download:"zap-qr.png"}).click()};let o=e.cloneNode(!0);o.setAttribute("width",String(ke)),o.setAttribute("height",String(ke)),n.src=`data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(o))}`}};function fo(t,e,...n){return d("section",{},d("h2",{},d("span",{class:"number"},t),e),...n)}function po(t,e,n,o){return e.map(([r,i])=>{let s=d("input",{type:"radio",name:t,checked:i===n});return s.addEventListener("change",()=>o(i)),d("label",{class:"choice"},s,d("span",{},r))})}function Ti(t,e,n){let o=et(t),r=Ei(e),i=d("p",{class:"make-yours"},d("a",{href:n.href},o.makeYours));if(!r)return{element:d("section",{class:"share"},d("p",{role:"alert"},o.badLink),i),close(){}};let{id:s,npub:a,relays:c}=r,l=new AbortController,{type:h,label:u,link:f}=ce(s),p=d("a",{class:"share-target",href:f,target:"_blank",rel:"noopener noreferrer"},u);(h==="event"||h==="address")&&Ac(r,p,l.signal);let m=new Qe(o,X(t)),b=d("p",{class:"note",hidden:!a||h==="relay"},a?o.chosen:"");m.check(s,a,c,{onDoubt:A=>{a&&((A==="otherAdmin"||A==="unknownAdmin")&&(b.textContent=X(t).doubts[A]),b.hidden=!A)}}),rn.isShownByPage=!0;let y=document.createElement(ie),B=bt({...r,perPage:!1,show:"list",label:""});for(let[A,$]of Object.entries(B))y.setAttribute(A,$);return y.setAttribute("lang",t),{element:d("section",{class:"share"},d("h2",{},o.zapFor),p,d("h2",{},o.recipient),m.element,b,y,i),close(){rn.isShownByPage=!1,l.abort()}}}function Ac({id:t,relays:e},n,o){let{eventId:r,address:i,relayHints:s}=We(t),a=z(s,{publicOnly:!0}).slice(0,3),c=z([...e.length>0?e:G,...a]);new xe(oe().client,c,o).watch(r??i,h=>n.textContent=h.text)}var go=document.querySelector("main"),tt=go.dataset.page==="share",mo=new URL(tt?"../":"./",document.location.href.replace(/[?#].*/,"")),Ai="https://github.com/Lokuyow/anyzap",ln,dn;function Ri(t){let e=et(t);document.documentElement.lang=t;let n=t==="ja"?"en":"ja",o={target:"_blank",rel:"noopener"};ln?.close(),ln=void 0;let r;if(tt)ln=Ti(t,document.location.hash,mo),r=ln.element;else{let h=dn;dn=new cn(t,new URL("zap/",mo)),h&&dn.restore(h),r=dn.element}let i=d("nav",{},d(tt?"h1":"span",{class:"brand"},d("a",{href:mo.href},"anyzap")),d("button",{type:"button",class:"link-button",lang:n,onclick:()=>Ri(n)},e.otherLanguage)),[s,a]=e.headline,c=tt?d("header",{class:"slim"},i):d("header",{},i,d("h1",{},d("span",{},s)," ",d("span",{},a)),d("p",{},e.tagline));if(go.replaceChildren(c,r),tt)return;let l=document.createElement("any-zap");for(let[h,u]of Object.entries(Rc))l.setAttribute(h,u);l.setAttribute("lang",t),l.setAttribute("heading",e.ownZaps),l.textContent=e.zapUs,go.append(d("div",{class:"own-zaps"},d("section",{},d("h2",{},e.ownZaps),d("p",{class:"hint"},e.ownZapsHint),l)),d("footer",{},d("p",{},d("a",{href:Ai,...o},e.source)," \u30FB ",d("a",{href:`${Ai}#readme`,...o},e.readme)),d("p",{},`${e.by} `,d("a",{href:"https://lokuyow.github.io/",...o},"Lokuyow"))))}var Rc={show:"row",target:"https://lokuyow.github.io/anyzap/",to:"npub1a3pvwe2p3v7mnjz6hle63r628wl9w567aw7u23fzqs062v5vqcqqu3sgh3"},Lc=De(void 0);Ri(Lc);tt&&window.addEventListener("hashchange",()=>document.location.reload());})();
