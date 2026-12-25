/*! anyzap | MIT License | (c) 2024 Lokuyow | https://github.com/Lokuyow/anyzap
Includes parts of nostr-zap (MIT, (c) 2023 Sam Samskies) and nostr-components (MIT, (c) 2025 saiy2k), and the libraries named in THIRD_PARTY_LICENSES.txt */
"use strict";(()=>{function d(t,e={},...n){let o=document.createElement(t),{class:r,label:i,...s}=e;return r&&(o.className=r),i&&o.setAttribute("aria-label",i),Object.assign(o,s),o.append(...n.filter(a=>a!==void 0)),o}var uo=new Intl.NumberFormat(void 0,{numberingSystem:"latn"}),Si=uo.formatToParts(1e6).find(({type:t})=>t==="group")?.value??",",q=t=>uo.format(t);function fo(t){let e=t.normalize("NFKC").replaceAll(Si,"").replace(/\s/g,"");return/^\d+$/.test(e)?Number(e):NaN}var po=t=>q(Math.floor(t/1e3)),Ti=[["year",365*24*3600],["month",720*3600],["day",24*3600],["hour",3600],["minute",60]];function mo(t,e){let n=Math.max(0,Date.now()/1e3-t),[o,r]=Ti.find(([,s])=>n>=s)??["second",1];return new Intl.RelativeTimeFormat(e,{style:"short",numeric:"auto"}).format(o==="second"?0:-Math.floor(n/r),o)}function wt(t){if(t)try{let e=new URL(t);return e.protocol==="https:"||e.protocol==="http:"?e.href:void 0}catch{return}}function Pe(t,e){let n=e?.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i)?.[1];if(!n)return;let o=n.length===3?[...n].map(c=>c+c).join(""):n,[r,i,s]=[0,2,4].map(c=>parseInt(o.slice(c,c+2),16)),a=(r*299+i*587+s*114)/1e3<128;t.style.setProperty("--button",`#${o}`),t.style.setProperty("--on-button",a?"#fff":"#000"),t.style.setProperty("--bolt","currentColor")}var ie="any-zap",go=["target","to","relays","show","view","heading","color","theme","amount-colors","anonymous","lang"];function bo(t){return t.localName===ie?!1:t.hasAttribute("data-anyzap-target")?!0:t.hasAttribute("data-nzv-id")?!t.hasAttribute("data-zap-view-id"):t.hasAttribute("data-npub")&&!window.nostrZap}function xt(t){let e=t.localName===ie;if(!e&&!t.hasAttribute("data-anyzap-target"))return ki(t);let n=a=>yo(t,e?a:`data-anyzap-${a}`),o=n("target");if(!o)throw new Error("The element names nothing to zap");let r=n("view"),i=n("theme"),s=t.getAttribute(e?"anonymous":"data-anyzap-anonymous");return{target:o==="page"?Ri():o,to:n("to"),relays:n("relays")?.split(","),heading:n("heading"),view:Ai(r)?r:"list",amountColors:n("amount-colors")!=="false",anonymous:s!==null&&s!=="false",lang:n("lang"),color:n("color"),theme:i==="light"||i==="dark"?i:void 0}}function ki(t){let e=r=>yo(t,`data-${r}`),n=e("nzv-id"),o=n??e("naddr")??e("note-id")??e("npub");if(!o)throw new Error("The element names nothing to zap");return{target:o,to:e("npub"),relays:(e("relay-urls")??e("relays"))?.split(","),heading:e("title"),view:n?"list":"send",amountColors:e("zap-color-mode")?.toLowerCase()!=="false",anonymous:e("anon")==="true",color:e("button-color")}}var yo=(t,e)=>t.getAttribute(e)?.trim()||void 0,Ai=t=>t==="list"||t==="send";function Ri(){return[document.querySelector('link[rel="canonical"][href]')?.href,document.querySelector('meta[property="og:url"]')?.content].map(wt).find(e=>e!==void 0)??document.location.href}function sn(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"}function Be(t,e=""){if(!Number.isSafeInteger(t)||t<0){let n=e&&`"${e}" `;throw new Error(`${n}expected integer >= 0, got ${t}`)}}function H(t,e,n=""){let o=sn(t),r=t?.length,i=e!==void 0;if(!o||i&&r!==e){let s=n&&`"${n}" `,a=i?` of length ${e}`:"",c=o?`length=${r}`:`type=${typeof t}`;throw new Error(s+"expected Uint8Array"+a+", got "+c)}return t}function an(t,e=!0){if(t.destroyed)throw new Error("Hash instance has been destroyed");if(e&&t.finished)throw new Error("Hash#digest() has already been called")}function xo(t,e){H(t,void 0,"digestInto() output");let n=e.outputLen;if(t.length<n)throw new Error('"digestInto() output" expected to be of length >='+n)}function tt(...t){for(let e=0;e<t.length;e++)t[e].fill(0)}function vt(t){return new DataView(t.buffer,t.byteOffset,t.byteLength)}function te(t,e){return t<<32-e|t>>>e}var vo=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",Li=Array.from({length:256},(t,e)=>e.toString(16).padStart(2,"0"));function M(t){if(H(t),vo)return t.toHex();let e="";for(let n=0;n<t.length;n++)e+=Li[t[n]];return e}var le={_0:48,_9:57,A:65,F:70,a:97,f:102};function wo(t){if(t>=le._0&&t<=le._9)return t-le._0;if(t>=le.A&&t<=le.F)return t-(le.A-10);if(t>=le.a&&t<=le.f)return t-(le.a-10)}function I(t){if(typeof t!="string")throw new Error("hex string expected, got "+typeof t);if(vo)return Uint8Array.fromHex(t);let e=t.length,n=e/2;if(e%2)throw new Error("hex string expected, got unpadded hex of length "+e);let o=new Uint8Array(n);for(let r=0,i=0;r<n;r++,i+=2){let s=wo(t.charCodeAt(i)),a=wo(t.charCodeAt(i+1));if(s===void 0||a===void 0){let c=t[i]+t[i+1];throw new Error('hex string expected, got non-hex character "'+c+'" at index '+i)}o[r]=s*16+a}return o}function se(...t){let e=0;for(let o=0;o<t.length;o++){let r=t[o];H(r),e+=r.length}let n=new Uint8Array(e);for(let o=0,r=0;o<t.length;o++){let i=t[o];n.set(i,r),r+=i.length}return n}function Eo(t,e={}){let n=(r,i)=>t(i).update(r).digest(),o=t(void 0);return n.outputLen=o.outputLen,n.blockLen=o.blockLen,n.create=r=>t(r),Object.assign(n,e),Object.freeze(n)}function nt(t=32){let e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");return e.getRandomValues(new Uint8Array(t))}var So=t=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,t])});function Ro(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"}function Lo(t,e){return Array.isArray(e)?e.length===0?!0:t?e.every(n=>typeof n=="string"):e.every(n=>Number.isSafeInteger(n)):!1}function Ci(t){if(typeof t!="function")throw new Error("function expected");return!0}function rt(t,e){if(typeof e!="string")throw new Error(`${t}: string expected`);return!0}function Co(t){if(!Number.isSafeInteger(t))throw new Error(`invalid integer: ${t}`)}function cn(t){if(!Array.isArray(t))throw new Error("array expected")}function No(t,e){if(!Lo(!0,e))throw new Error(`${t}: array of strings expected`)}function Po(t,e){if(!Lo(!1,e))throw new Error(`${t}: array of numbers expected`)}function Ni(...t){let e=i=>i,n=(i,s)=>a=>i(s(a)),o=t.map(i=>i.encode).reduceRight(n,e),r=t.map(i=>i.decode).reduce(n,e);return{encode:o,decode:r}}function Pi(t){let e=typeof t=="string"?t.split(""):t,n=e.length;No("alphabet",e);let o=new Map(e.map((r,i)=>[r,i]));return{encode:r=>(cn(r),r.map(i=>{if(!Number.isSafeInteger(i)||i<0||i>=n)throw new Error(`alphabet.encode: digit index outside alphabet "${i}". Allowed: ${t}`);return e[i]})),decode:r=>(cn(r),r.map(i=>{rt("alphabet.decode",i);let s=o.get(i);if(s===void 0)throw new Error(`Unknown letter: "${i}". Allowed: ${t}`);return s}))}}function Bi(t=""){return rt("join",t),{encode:e=>(No("join.decode",e),e.join(t)),decode:e=>(rt("join.decode",e),e.split(t))}}var Bo=(t,e)=>e===0?t:Bo(e,t%e),St=(t,e)=>t+(e-Bo(t,e)),Et=(()=>{let t=[];for(let e=0;e<40;e++)t.push(2**e);return t})();function ln(t,e,n,o){if(cn(t),e<=0||e>32)throw new Error(`convertRadix2: wrong from=${e}`);if(n<=0||n>32)throw new Error(`convertRadix2: wrong to=${n}`);if(St(e,n)>32)throw new Error(`convertRadix2: carry overflow from=${e} to=${n} carryBits=${St(e,n)}`);let r=0,i=0,s=Et[e],a=Et[n]-1,c=[];for(let l of t){if(Co(l),l>=s)throw new Error(`convertRadix2: invalid data word=${l} from=${e}`);if(r=r<<e|l,i+e>32)throw new Error(`convertRadix2: carry overflow pos=${i} from=${e}`);for(i+=e;i>=n;i-=n)c.push((r>>i-n&a)>>>0);let h=Et[i];if(h===void 0)throw new Error("invalid carry");r&=h-1}if(r=r<<n-i&a,!o&&i>=e)throw new Error("Excess padding");if(!o&&r>0)throw new Error(`Non-zero padding: ${r}`);return o&&i>0&&c.push(r>>>0),c}function Mi(t,e=!1){if(Co(t),t<=0||t>32)throw new Error("radix2: bits should be in (0..32]");if(St(8,t)>32||St(t,8)>32)throw new Error("radix2: carry overflow");return{encode:n=>{if(!Ro(n))throw new Error("radix2.encode input should be Uint8Array");return ln(Array.from(n),8,t,!e)},decode:n=>(Po("radix2.decode",n),Uint8Array.from(ln(n,t,8,e)))}}function To(t){return Ci(t),function(...e){try{return t.apply(null,e)}catch{}}}var dn=Ni(Pi("qpzry9x8gf2tvdw0s3jn54khce6mua7l"),Bi("")),ko=[996825010,642813549,513874426,1027748829,705979059];function ot(t){let e=t>>25,n=(t&33554431)<<5;for(let o=0;o<ko.length;o++)(e>>o&1)===1&&(n^=ko[o]);return n}function Ao(t,e,n=1){let o=t.length,r=1;for(let i=0;i<o;i++){let s=t.charCodeAt(i);if(s<33||s>126)throw new Error(`Invalid prefix (${t})`);r=ot(r)^s>>5}r=ot(r);for(let i=0;i<o;i++)r=ot(r)^t.charCodeAt(i)&31;for(let i of e)r=ot(r)^i;for(let i=0;i<6;i++)r=ot(r);return r^=n,dn.encode(ln([r%Et[30]],30,5,!1))}function _i(t){let e=t==="bech32"?1:734539939,n=Mi(5),o=n.decode,r=n.encode,i=To(o);function s(u,f,p=90){rt("bech32.encode prefix",u),Ro(f)&&(f=Array.from(f)),Po("bech32.encode",f);let m=u.length;if(m===0)throw new TypeError(`Invalid prefix length ${m}`);let b=m+7+f.length;if(p!==!1&&b>p)throw new TypeError(`Length ${b} exceeds limit ${p}`);let y=u.toLowerCase(),P=Ao(y,f,e);return`${y}1${dn.encode(f)}${P}`}function a(u,f=90){rt("bech32.decode input",u);let p=u.length;if(p<8||f!==!1&&p>f)throw new TypeError(`invalid string length: ${p} (${u}). Expected (8..${f})`);let m=u.toLowerCase();if(u!==m&&u!==u.toUpperCase())throw new Error("String must be lowercase or uppercase");let b=m.lastIndexOf("1");if(b===0||b===-1)throw new Error('Letter "1" must be present between prefix and data only');let y=m.slice(0,b),P=m.slice(b+1);if(P.length<6)throw new Error("Data must be at least 6 characters long");let _=dn.decode(P).slice(0,-6),O=Ao(y,_,e);if(!P.endsWith(O))throw new Error(`Invalid checksum in ${u}: expected "${O}"`);return{prefix:y,words:_}}let c=To(a);function l(u){let{prefix:f,words:p}=a(u,!1);return{prefix:f,words:p,bytes:o(p)}}function h(u,f){return s(u,r(f))}return{encode:s,decode:a,encodeFromBytes:h,decodeToBytes:l,decodeUnsafe:c,fromWords:o,fromWordsUnsafe:i,toWords:r}}var ae=_i("bech32");var Tt=new TextDecoder("utf-8"),kt=new TextEncoder;var Mo=5e3;function Ii(t){let e=new Uint8Array(4);return e[0]=t>>24&255,e[1]=t>>16&255,e[2]=t>>8&255,e[3]=t&255,e}function _o(t){let{prefix:e,words:n}=ae.decode(t,Mo),o=new Uint8Array(ae.fromWords(n));switch(e){case"nprofile":{let r=hn(o);if(!r[0]?.[0])throw new Error("missing TLV 0 for nprofile");if(r[0][0].length!==32)throw new Error("TLV 0 should be 32 bytes");return{type:"nprofile",data:{pubkey:M(r[0][0]),relays:r[1]?r[1].map(i=>Tt.decode(i)):[]}}}case"nevent":{let r=hn(o);if(!r[0]?.[0])throw new Error("missing TLV 0 for nevent");if(r[0][0].length!==32)throw new Error("TLV 0 should be 32 bytes");if(r[2]&&r[2][0].length!==32)throw new Error("TLV 2 should be 32 bytes");if(r[3]&&r[3][0].length!==4)throw new Error("TLV 3 should be 4 bytes");return{type:"nevent",data:{id:M(r[0][0]),relays:r[1]?r[1].map(i=>Tt.decode(i)):[],author:r[2]?.[0]?M(r[2][0]):void 0,kind:r[3]?.[0]?parseInt(M(r[3][0]),16):void 0}}}case"naddr":{let r=hn(o);if(!r[0]?.[0])throw new Error("missing TLV 0 for naddr");if(!r[2]?.[0])throw new Error("missing TLV 2 for naddr");if(r[2][0].length!==32)throw new Error("TLV 2 should be 32 bytes");if(!r[3]?.[0])throw new Error("missing TLV 3 for naddr");if(r[3][0].length!==4)throw new Error("TLV 3 should be 4 bytes");return{type:"naddr",data:{identifier:Tt.decode(r[0][0]),pubkey:M(r[2][0]),kind:parseInt(M(r[3][0]),16),relays:r[1]?r[1].map(i=>Tt.decode(i)):[]}}}case"nsec":return{type:e,data:o};case"npub":case"note":return{type:e,data:M(o)};default:throw new Error(`unknown prefix ${e}`)}}function hn(t){let e={},n=t;for(;n.length>0;){if(n.length<2)throw new Error("not enough data to read TLV");let o=n[0],r=n[1],i=n.slice(2,2+r);if(n=n.slice(2+r),i.length<r)throw new Error(`not enough data to read on TLV ${o}`);e[o]=e[o]||[],e[o].push(i)}return e}function W(t){return Oi("npub",I(t))}function At(t,e){let n=ae.toWords(e);return ae.encode(t,n,Mo)}function Oi(t,e){return At(t,e)}function Io(t){let e=pn({0:[I(t.pubkey)],1:(t.relays||[]).map(n=>kt.encode(n))});return At("nprofile",e)}function un(t){let e;t.kind!==void 0&&(e=Ii(t.kind));let n=pn({0:[I(t.id)],1:(t.relays||[]).map(o=>kt.encode(o)),2:t.author?[I(t.author)]:[],3:e?[new Uint8Array(e)]:[]});return At("nevent",n)}function fn(t){let e=new ArrayBuffer(4);new DataView(e).setUint32(0,t.kind,!1);let n=pn({0:[kt.encode(t.identifier)],1:(t.relays||[]).map(o=>kt.encode(o)),2:[I(t.pubkey)],3:[new Uint8Array(e)]});return At("naddr",n)}function pn(t){let e=[];return Object.entries(t).reverse().forEach(([n,o])=>{o.forEach(r=>{if(r.length>255)throw new Error(`TLV ${n} value is too long (${r.length} bytes, max 255)`);let i=new Uint8Array(r.length+2);i.set([parseInt(n)],0),i.set([r.length],1),i.set(r,2),e.push(i)})}),se(...e)}var G=["wss://relay.damus.io","wss://nos.lol","wss://relay.ditto.pub"],Rt=["wss://purplepag.es","wss://directory.yabu.me","wss://relay.ditto.pub","wss://relay.damus.io"];var j=[21,100,200,500,1e3,2e3,5e3,1e4],mn=100,it=[[1e4,"zap-amount-10k"],[5e3,"zap-amount-5k"],[2e3,"zap-amount-2k"],[1e3,"zap-amount-1k"],[500,"zap-amount-500"],[200,"zap-amount-200"],[100,"zap-amount-100"]],Hi=5e3;function Me(t,e){let n=e?it.find(([o])=>t>=o)?.[1]:void 0;return[...n?[n]:[],...t>=Hi?["big"]:[]]}var Oo="lightning:",Ho=[["Strike","strike:lightning:"],["Cash App","https://cash.app/launch/lightning/"],["Muun","muun:"],["Blue Wallet","bluewallet:lightning:"],["Wallet of Satoshi","walletofsatoshi:lightning:"],["Zebedee","zebedee:lightning:"],["Zeus LN","zeusln:lightning:"],["Phoenix","phoenix://"],["Breez","breez:"],["Bitcoin Beach","bitcoinbeach://"],["Blixt","blixtwallet:lightning:"],["River","river://"]];function zo(t,e,n){return t&e^~t&n}function Uo(t,e,n){return t&e^t&n^e&n}var Lt=class{blockLen;outputLen;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(e,n,o,r){this.blockLen=e,this.outputLen=n,this.padOffset=o,this.isLE=r,this.buffer=new Uint8Array(e),this.view=vt(this.buffer)}update(e){an(this),H(e);let{view:n,buffer:o,blockLen:r}=this,i=e.length;for(let s=0;s<i;){let a=Math.min(r-this.pos,i-s);if(a===r){let c=vt(e);for(;r<=i-s;s+=r)this.process(c,s);continue}o.set(e.subarray(s,s+a),this.pos),this.pos+=a,s+=a,this.pos===r&&(this.process(n,0),this.pos=0)}return this.length+=e.length,this.roundClean(),this}digestInto(e){an(this),xo(e,this),this.finished=!0;let{buffer:n,view:o,blockLen:r,isLE:i}=this,{pos:s}=this;n[s++]=128,tt(this.buffer.subarray(s)),this.padOffset>r-s&&(this.process(o,0),s=0);for(let u=s;u<r;u++)n[u]=0;o.setBigUint64(r-8,BigInt(this.length*8),i),this.process(o,0);let a=vt(e),c=this.outputLen;if(c%4)throw new Error("_sha2: outputLen must be aligned to 32bit");let l=c/4,h=this.get();if(l>h.length)throw new Error("_sha2: outputLen bigger than state");for(let u=0;u<l;u++)a.setUint32(4*u,h[u],i)}digest(){let{buffer:e,outputLen:n}=this;this.digestInto(e);let o=e.slice(0,n);return this.destroy(),o}_cloneInto(e){e||=new this.constructor,e.set(...this.get());let{blockLen:n,buffer:o,length:r,finished:i,destroyed:s,pos:a}=this;return e.destroyed=s,e.finished=i,e.length=r,e.pos=a,r%n&&e.buffer.set(o),e}clone(){return this._cloneInto()}},de=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]);var zi=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),ge=new Uint32Array(64),gn=class extends Lt{constructor(e){super(64,e,8,!1)}get(){let{A:e,B:n,C:o,D:r,E:i,F:s,G:a,H:c}=this;return[e,n,o,r,i,s,a,c]}set(e,n,o,r,i,s,a,c){this.A=e|0,this.B=n|0,this.C=o|0,this.D=r|0,this.E=i|0,this.F=s|0,this.G=a|0,this.H=c|0}process(e,n){for(let u=0;u<16;u++,n+=4)ge[u]=e.getUint32(n,!1);for(let u=16;u<64;u++){let f=ge[u-15],p=ge[u-2],m=te(f,7)^te(f,18)^f>>>3,b=te(p,17)^te(p,19)^p>>>10;ge[u]=b+ge[u-7]+m+ge[u-16]|0}let{A:o,B:r,C:i,D:s,E:a,F:c,G:l,H:h}=this;for(let u=0;u<64;u++){let f=te(a,6)^te(a,11)^te(a,25),p=h+f+zo(a,c,l)+zi[u]+ge[u]|0,b=(te(o,2)^te(o,13)^te(o,22))+Uo(o,r,i)|0;h=l,l=c,c=a,a=s+p|0,s=i,i=r,r=o,o=p+b|0}o=o+this.A|0,r=r+this.B|0,i=i+this.C|0,s=s+this.D|0,a=a+this.E|0,c=c+this.F|0,l=l+this.G|0,h=h+this.H|0,this.set(o,r,i,s,a,c,l,h)}roundClean(){tt(ge)}destroy(){this.set(0,0,0,0,0,0,0,0),tt(this.buffer)}},bn=class extends gn{A=de[0]|0;B=de[1]|0;C=de[2]|0;D=de[3]|0;E=de[4]|0;F=de[5]|0;G=de[6]|0;H=de[7]|0;constructor(){super(32)}};var Se=Eo(()=>new bn,So(1));var wn=BigInt(0),yn=BigInt(1);function xn(t,e=""){if(typeof t!="boolean"){let n=e&&`"${e}" `;throw new Error(n+"expected boolean, got type="+typeof t)}return t}function Ui(t){if(typeof t=="bigint"){if(!Di(t))throw new Error("positive bigint expected, got "+t)}else Be(t);return t}function Zo(t){if(typeof t!="string")throw new Error("hex string expected, got "+typeof t);return t===""?wn:BigInt("0x"+t)}function _e(t){return Zo(M(t))}function vn(t){return Zo(M(Zi(H(t)).reverse()))}function Ct(t,e){Be(e),t=Ui(t);let n=I(t.toString(16).padStart(e*2,"0"));if(n.length!==e)throw new Error("number too large");return n}function En(t,e){return Ct(t,e).reverse()}function Zi(t){return Uint8Array.from(t)}function Do(t){return Uint8Array.from(t,(e,n)=>{let o=e.charCodeAt(0);if(e.length!==1||o>127)throw new Error(`string contains non-ASCII character "${t[n]}" with code ${o} at position ${n}`);return o})}var Di=t=>typeof t=="bigint"&&wn<=t;function Sn(t){let e;for(e=0;t>wn;t>>=yn,e+=1);return e}var Nt=t=>(yn<<BigInt(t))-yn;function Pt(t,e={},n={}){if(!t||typeof t!="object")throw new Error("expected valid options object");function o(i,s,a){let c=t[i];if(a&&c===void 0)return;let l=typeof c;if(l!==s||c===null)throw new Error(`param "${i}" is invalid: expected ${s}, got ${l}`)}let r=(i,s)=>Object.entries(i).forEach(([a,c])=>o(a,c,s));r(e,!1),r(n,!0)}function Tn(t){let e=new WeakMap;return(n,...o)=>{let r=e.get(n);if(r!==void 0)return r;let i=t(n,...o);return e.set(n,i),i}}var $=BigInt(0),Z=BigInt(1),Te=BigInt(2),Vo=BigInt(3),Wo=BigInt(4),jo=BigInt(5),$i=BigInt(7),Fo=BigInt(8),qi=BigInt(9),Ko=BigInt(16);function ne(t,e){let n=t%e;return n>=$?n:e+n}function F(t,e,n){let o=t;for(;e-- >$;)o*=o,o%=n;return o}function $o(t,e){if(t===$)throw new Error("invert: expected non-zero number");if(e<=$)throw new Error("invert: expected positive modulus, got "+e);let n=ne(t,e),o=e,r=$,i=Z,s=Z,a=$;for(;n!==$;){let l=o/n,h=o%n,u=r-s*l,f=i-a*l;o=n,n=h,r=s,i=a,s=u,a=f}if(o!==Z)throw new Error("invert: does not exist");return ne(r,e)}function An(t,e,n){if(!t.eql(t.sqr(e),n))throw new Error("Cannot find square root")}function Go(t,e){let n=(t.ORDER+Z)/Wo,o=t.pow(e,n);return An(t,o,e),o}function Vi(t,e){let n=(t.ORDER-jo)/Fo,o=t.mul(e,Te),r=t.pow(o,n),i=t.mul(e,r),s=t.mul(t.mul(i,Te),r),a=t.mul(i,t.sub(s,t.ONE));return An(t,a,e),a}function Wi(t){let e=Ie(t),n=Yo(t),o=n(e,e.neg(e.ONE)),r=n(e,o),i=n(e,e.neg(o)),s=(t+$i)/Ko;return(a,c)=>{let l=a.pow(c,s),h=a.mul(l,o),u=a.mul(l,r),f=a.mul(l,i),p=a.eql(a.sqr(h),c),m=a.eql(a.sqr(u),c);l=a.cmov(l,h,p),h=a.cmov(f,u,m);let b=a.eql(a.sqr(h),c),y=a.cmov(l,h,b);return An(a,y,c),y}}function Yo(t){if(t<Vo)throw new Error("sqrt is not defined for small field");let e=t-Z,n=0;for(;e%Te===$;)e/=Te,n++;let o=Te,r=Ie(t);for(;qo(r,o)===1;)if(o++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(n===1)return Go;let i=r.pow(o,e),s=(e+Z)/Te;return function(c,l){if(c.is0(l))return l;if(qo(c,l)!==1)throw new Error("Cannot find square root");let h=n,u=c.mul(c.ONE,i),f=c.pow(l,e),p=c.pow(l,s);for(;!c.eql(f,c.ONE);){if(c.is0(f))return c.ZERO;let m=1,b=c.sqr(f);for(;!c.eql(b,c.ONE);)if(m++,b=c.sqr(b),m===h)throw new Error("Cannot find square root");let y=Z<<BigInt(h-m-1),P=c.pow(u,y);h=m,u=c.sqr(P),f=c.mul(f,u),p=c.mul(p,P)}return p}}function ji(t){return t%Wo===Vo?Go:t%Fo===jo?Vi:t%Ko===qi?Wi(t):Yo(t)}var Fi=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function Xo(t){let e={ORDER:"bigint",BYTES:"number",BITS:"number"},n=Fi.reduce((o,r)=>(o[r]="function",o),e);return Pt(t,n),t}function Ki(t,e,n){if(n<$)throw new Error("invalid exponent, negatives unsupported");if(n===$)return t.ONE;if(n===Z)return e;let o=t.ONE,r=e;for(;n>$;)n&Z&&(o=t.mul(o,r)),r=t.sqr(r),n>>=Z;return o}function Rn(t,e,n=!1){let o=new Array(e.length).fill(n?t.ZERO:void 0),r=e.reduce((s,a,c)=>t.is0(a)?s:(o[c]=s,t.mul(s,a)),t.ONE),i=t.inv(r);return e.reduceRight((s,a,c)=>t.is0(a)?s:(o[c]=t.mul(s,o[c]),t.mul(s,a)),i),o}function qo(t,e){let n=(t.ORDER-Z)/Te,o=t.pow(e,n),r=t.eql(o,t.ONE),i=t.eql(o,t.ZERO),s=t.eql(o,t.neg(t.ONE));if(!r&&!i&&!s)throw new Error("invalid Legendre symbol result");return r?1:i?0:-1}function Gi(t,e){e!==void 0&&Be(e);let n=e!==void 0?e:t.toString(2).length,o=Math.ceil(n/8);return{nBitLength:n,nByteLength:o}}var kn=class{ORDER;BITS;BYTES;isLE;ZERO=$;ONE=Z;_lengths;_sqrt;_mod;constructor(e,n={}){if(e<=$)throw new Error("invalid field: expected ORDER > 0, got "+e);let o;this.isLE=!1,n!=null&&typeof n=="object"&&(typeof n.BITS=="number"&&(o=n.BITS),typeof n.sqrt=="function"&&(this.sqrt=n.sqrt),typeof n.isLE=="boolean"&&(this.isLE=n.isLE),n.allowedLengths&&(this._lengths=n.allowedLengths?.slice()),typeof n.modFromBytes=="boolean"&&(this._mod=n.modFromBytes));let{nBitLength:r,nByteLength:i}=Gi(e,o);if(i>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=e,this.BITS=r,this.BYTES=i,this._sqrt=void 0,Object.preventExtensions(this)}create(e){return ne(e,this.ORDER)}isValid(e){if(typeof e!="bigint")throw new Error("invalid field element: expected bigint, got "+typeof e);return $<=e&&e<this.ORDER}is0(e){return e===$}isValidNot0(e){return!this.is0(e)&&this.isValid(e)}isOdd(e){return(e&Z)===Z}neg(e){return ne(-e,this.ORDER)}eql(e,n){return e===n}sqr(e){return ne(e*e,this.ORDER)}add(e,n){return ne(e+n,this.ORDER)}sub(e,n){return ne(e-n,this.ORDER)}mul(e,n){return ne(e*n,this.ORDER)}pow(e,n){return Ki(this,e,n)}div(e,n){return ne(e*$o(n,this.ORDER),this.ORDER)}sqrN(e){return e*e}addN(e,n){return e+n}subN(e,n){return e-n}mulN(e,n){return e*n}inv(e){return $o(e,this.ORDER)}sqrt(e){return this._sqrt||(this._sqrt=ji(this.ORDER)),this._sqrt(this,e)}toBytes(e){return this.isLE?En(e,this.BYTES):Ct(e,this.BYTES)}fromBytes(e,n=!1){H(e);let{_lengths:o,BYTES:r,isLE:i,ORDER:s,_mod:a}=this;if(o){if(!o.includes(e.length)||e.length>r)throw new Error("Field.fromBytes: expected "+o+" bytes, got "+e.length);let l=new Uint8Array(r);l.set(e,i?0:l.length-e.length),e=l}if(e.length!==r)throw new Error("Field.fromBytes: expected "+r+" bytes, got "+e.length);let c=i?vn(e):_e(e);if(a&&(c=ne(c,s)),!n&&!this.isValid(c))throw new Error("invalid field element: outside of range 0..ORDER");return c}invertBatch(e){return Rn(this,e)}cmov(e,n,o){return o?n:e}};function Ie(t,e={}){return new kn(t,e)}function Jo(t){if(typeof t!="bigint")throw new Error("field order must be bigint");let e=t.toString(2).length;return Math.ceil(e/8)}function Yi(t){let e=Jo(t);return e+Math.ceil(e/2)}function Qo(t,e,n=!1){H(t);let o=t.length,r=Jo(e),i=Yi(e);if(o<16||o<i||o>1024)throw new Error("expected "+i+"-1024 bytes of input, got "+o);let s=n?vn(t):_e(t),a=ne(s,e-Z)+Z;return n?En(a,r):Ct(a,r)}var Oe=BigInt(0),ke=BigInt(1);function st(t,e){let n=e.negate();return t?n:e}function Pn(t,e){let n=Rn(t.Fp,e.map(o=>o.Z));return e.map((o,r)=>t.fromAffine(o.toAffine(n[r])))}function or(t,e){if(!Number.isSafeInteger(t)||t<=0||t>e)throw new Error("invalid window size, expected [1.."+e+"], got W="+t)}function Ln(t,e){or(t,e);let n=Math.ceil(e/t)+1,o=2**(t-1),r=2**t,i=Nt(t),s=BigInt(t);return{windows:n,windowSize:o,mask:i,maxNumber:r,shiftBy:s}}function er(t,e,n){let{windowSize:o,mask:r,maxNumber:i,shiftBy:s}=n,a=Number(t&r),c=t>>s;a>o&&(a-=i,c+=ke);let l=e*o,h=l+Math.abs(a)-1,u=a===0,f=a<0,p=e%2!==0;return{nextN:c,offset:h,isZero:u,isNeg:f,isNegF:p,offsetF:l}}var Cn=new WeakMap,rr=new WeakMap;function Nn(t){return rr.get(t)||1}function tr(t){if(t!==Oe)throw new Error("invalid wNAF")}var Bt=class{BASE;ZERO;Fn;bits;constructor(e,n){this.BASE=e.BASE,this.ZERO=e.ZERO,this.Fn=e.Fn,this.bits=n}_unsafeLadder(e,n,o=this.ZERO){let r=e;for(;n>Oe;)n&ke&&(o=o.add(r)),r=r.double(),n>>=ke;return o}precomputeWindow(e,n){let{windows:o,windowSize:r}=Ln(n,this.bits),i=[],s=e,a=s;for(let c=0;c<o;c++){a=s,i.push(a);for(let l=1;l<r;l++)a=a.add(s),i.push(a);s=a.double()}return i}wNAF(e,n,o){if(!this.Fn.isValid(o))throw new Error("invalid scalar");let r=this.ZERO,i=this.BASE,s=Ln(e,this.bits);for(let a=0;a<s.windows;a++){let{nextN:c,offset:l,isZero:h,isNeg:u,isNegF:f,offsetF:p}=er(o,a,s);o=c,h?i=i.add(st(f,n[p])):r=r.add(st(u,n[l]))}return tr(o),{p:r,f:i}}wNAFUnsafe(e,n,o,r=this.ZERO){let i=Ln(e,this.bits);for(let s=0;s<i.windows&&o!==Oe;s++){let{nextN:a,offset:c,isZero:l,isNeg:h}=er(o,s,i);if(o=a,!l){let u=n[c];r=r.add(h?u.negate():u)}}return tr(o),r}getPrecomputes(e,n,o){let r=Cn.get(n);return r||(r=this.precomputeWindow(n,e),e!==1&&(typeof o=="function"&&(r=o(r)),Cn.set(n,r))),r}cached(e,n,o){let r=Nn(e);return this.wNAF(r,this.getPrecomputes(r,e,o),n)}unsafe(e,n,o,r){let i=Nn(e);return i===1?this._unsafeLadder(e,n,r):this.wNAFUnsafe(i,this.getPrecomputes(i,e,o),n,r)}createCache(e,n){or(n,this.bits),rr.set(e,n),Cn.delete(e)}hasCache(e){return Nn(e)!==1}};function ir(t,e,n,o){let r=e,i=t.ZERO,s=t.ZERO;for(;n>Oe||o>Oe;)n&ke&&(i=i.add(r)),o&ke&&(s=s.add(r)),r=r.double(),n>>=ke,o>>=ke;return{p1:i,p2:s}}function nr(t,e,n){if(e){if(e.ORDER!==t)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return Xo(e),e}else return Ie(t,{isLE:n})}function sr(t,e,n={},o){if(o===void 0&&(o=t==="edwards"),!e||typeof e!="object")throw new Error(`expected valid ${t} CURVE object`);for(let c of["p","n","h"]){let l=e[c];if(!(typeof l=="bigint"&&l>Oe))throw new Error(`CURVE.${c} must be positive bigint`)}let r=nr(e.p,n.Fp,o),i=nr(e.n,n.Fn,o),a=["Gx","Gy","a",t==="weierstrass"?"b":"d"];for(let c of a)if(!r.isValid(e[c]))throw new Error(`CURVE.${c} must be valid field element of CURVE.Fp`);return e=Object.freeze(Object.assign({},e)),{CURVE:e,Fp:r,Fn:i}}function Bn(t,e){return function(o){let r=t(o);return{secretKey:r,publicKey:e(r)}}}var ar=(t,e)=>(t+(t>=0?e:-e)/Ji)/e;function Xi(t,e,n){let[[o,r],[i,s]]=e,a=ar(s*t,n),c=ar(-r*t,n),l=t-a*o-c*i,h=-a*r-c*s,u=l<at,f=h<at;u&&(l=-l),f&&(h=-h);let p=Nt(Math.ceil(Sn(n)/2))+_t;if(l<at||l>=p||h<at||h>=p)throw new Error("splitScalar (endomorphism): failed, k="+t);return{k1neg:u,k1:l,k2neg:f,k2:h}}var at=BigInt(0),_t=BigInt(1),Ji=BigInt(2),Mt=BigInt(3),Qi=BigInt(4);function cr(t,e={}){let n=sr("weierstrass",t,e),{Fp:o,Fn:r}=n,i=n.CURVE,{h:s,n:a}=i;Pt(e,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object"});let{endo:c}=e;if(c&&(!o.is0(i.a)||typeof c.beta!="bigint"||!Array.isArray(c.basises)))throw new Error('invalid endo: expected "beta": bigint and "basises": array');let l=ts(o,r);function h(){if(!o.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function u(R,g,w){let{x:v,y:E}=g.toAffine(),L=o.toBytes(v);if(xn(w,"isCompressed"),w){h();let k=!o.isOdd(E);return se(es(k),L)}else return se(Uint8Array.of(4),L,o.toBytes(E))}function f(R){H(R,void 0,"Point");let{publicKey:g,publicKeyUncompressed:w}=l,v=R.length,E=R[0],L=R.subarray(1);if(v===g&&(E===2||E===3)){let k=o.fromBytes(L);if(!o.isValid(k))throw new Error("bad point: is not on curve, wrong x");let S=b(k),x;try{x=o.sqrt(S)}catch(K){let z=K instanceof Error?": "+K.message:"";throw new Error("bad point: is not on curve, sqrt error"+z)}h();let T=o.isOdd(x);return(E&1)===1!==T&&(x=o.neg(x)),{x:k,y:x}}else if(v===w&&E===4){let k=o.BYTES,S=o.fromBytes(L.subarray(0,k)),x=o.fromBytes(L.subarray(k,k*2));if(!y(S,x))throw new Error("bad point: is not on curve");return{x:S,y:x}}else throw new Error(`bad point: got length ${v}, expected compressed=${g} or uncompressed=${w}`)}let p=e.toBytes||u,m=e.fromBytes||f;function b(R){let g=o.sqr(R),w=o.mul(g,R);return o.add(o.add(w,o.mul(R,i.a)),i.b)}function y(R,g){let w=o.sqr(g),v=b(R);return o.eql(w,v)}if(!y(i.Gx,i.Gy))throw new Error("bad curve params: generator point");let P=o.mul(o.pow(i.a,Mt),Qi),_=o.mul(o.sqr(i.b),BigInt(27));if(o.is0(o.add(P,_)))throw new Error("bad curve params: a or b");function O(R,g,w=!1){if(!o.isValid(g)||w&&o.is0(g))throw new Error(`bad point coordinate ${R}`);return g}function Ce(R){if(!(R instanceof B))throw new Error("Weierstrass Point expected")}function bt(R){if(!c||!c.basises)throw new Error("no endo");return Xi(R,c.basises,r.ORDER)}let yt=Tn((R,g)=>{let{X:w,Y:v,Z:E}=R;if(o.eql(E,o.ONE))return{x:w,y:v};let L=R.is0();g==null&&(g=L?o.ONE:o.inv(E));let k=o.mul(w,g),S=o.mul(v,g),x=o.mul(E,g);if(L)return{x:o.ZERO,y:o.ZERO};if(!o.eql(x,o.ONE))throw new Error("invZ was invalid");return{x:k,y:S}}),Ei=Tn(R=>{if(R.is0()){if(e.allowInfinityPoint&&!o.is0(R.Y))return;throw new Error("bad point: ZERO")}let{x:g,y:w}=R.toAffine();if(!o.isValid(g)||!o.isValid(w))throw new Error("bad point: x or y not field elements");if(!y(g,w))throw new Error("bad point: equation left != right");if(!R.isTorsionFree())throw new Error("bad point: not in prime-order subgroup");return!0});function lo(R,g,w,v,E){return w=new B(o.mul(w.X,R),w.Y,w.Z),g=st(v,g),w=st(E,w),g.add(w)}class B{static BASE=new B(i.Gx,i.Gy,o.ONE);static ZERO=new B(o.ZERO,o.ONE,o.ZERO);static Fp=o;static Fn=r;X;Y;Z;constructor(g,w,v){this.X=O("x",g),this.Y=O("y",w,!0),this.Z=O("z",v),Object.freeze(this)}static CURVE(){return i}static fromAffine(g){let{x:w,y:v}=g||{};if(!g||!o.isValid(w)||!o.isValid(v))throw new Error("invalid affine point");if(g instanceof B)throw new Error("projective point not allowed");return o.is0(w)&&o.is0(v)?B.ZERO:new B(w,v,o.ONE)}static fromBytes(g){let w=B.fromAffine(m(H(g,void 0,"point")));return w.assertValidity(),w}static fromHex(g){return B.fromBytes(I(g))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(g=8,w=!0){return et.createCache(this,g),w||this.multiply(Mt),this}assertValidity(){Ei(this)}hasEvenY(){let{y:g}=this.toAffine();if(!o.isOdd)throw new Error("Field doesn't support isOdd");return!o.isOdd(g)}equals(g){Ce(g);let{X:w,Y:v,Z:E}=this,{X:L,Y:k,Z:S}=g,x=o.eql(o.mul(w,S),o.mul(L,E)),T=o.eql(o.mul(v,S),o.mul(k,E));return x&&T}negate(){return new B(this.X,o.neg(this.Y),this.Z)}double(){let{a:g,b:w}=i,v=o.mul(w,Mt),{X:E,Y:L,Z:k}=this,S=o.ZERO,x=o.ZERO,T=o.ZERO,A=o.mul(E,E),K=o.mul(L,L),z=o.mul(k,k),C=o.mul(E,L);return C=o.add(C,C),T=o.mul(E,k),T=o.add(T,T),S=o.mul(g,T),x=o.mul(v,z),x=o.add(S,x),S=o.sub(K,x),x=o.add(K,x),x=o.mul(S,x),S=o.mul(C,S),T=o.mul(v,T),z=o.mul(g,z),C=o.sub(A,z),C=o.mul(g,C),C=o.add(C,T),T=o.add(A,A),A=o.add(T,A),A=o.add(A,z),A=o.mul(A,C),x=o.add(x,A),z=o.mul(L,k),z=o.add(z,z),A=o.mul(z,C),S=o.sub(S,A),T=o.mul(z,K),T=o.add(T,T),T=o.add(T,T),new B(S,x,T)}add(g){Ce(g);let{X:w,Y:v,Z:E}=this,{X:L,Y:k,Z:S}=g,x=o.ZERO,T=o.ZERO,A=o.ZERO,K=i.a,z=o.mul(i.b,Mt),C=o.mul(w,L),Q=o.mul(v,k),ee=o.mul(E,S),Ne=o.add(w,v),D=o.add(L,k);Ne=o.mul(Ne,D),D=o.add(C,Q),Ne=o.sub(Ne,D),D=o.add(w,E);let re=o.add(L,S);return D=o.mul(D,re),re=o.add(C,ee),D=o.sub(D,re),re=o.add(v,E),x=o.add(k,S),re=o.mul(re,x),x=o.add(Q,ee),re=o.sub(re,x),A=o.mul(K,D),x=o.mul(z,ee),A=o.add(x,A),x=o.sub(Q,A),A=o.add(Q,A),T=o.mul(x,A),Q=o.add(C,C),Q=o.add(Q,C),ee=o.mul(K,ee),D=o.mul(z,D),Q=o.add(Q,ee),ee=o.sub(C,ee),ee=o.mul(K,ee),D=o.add(D,ee),C=o.mul(Q,D),T=o.add(T,C),C=o.mul(re,D),x=o.mul(Ne,x),x=o.sub(x,C),C=o.mul(Ne,Q),A=o.mul(re,A),A=o.add(A,C),new B(x,T,A)}subtract(g){return this.add(g.negate())}is0(){return this.equals(B.ZERO)}multiply(g){let{endo:w}=e;if(!r.isValidNot0(g))throw new Error("invalid scalar: out of range");let v,E,L=k=>et.cached(this,k,S=>Pn(B,S));if(w){let{k1neg:k,k1:S,k2neg:x,k2:T}=bt(g),{p:A,f:K}=L(S),{p:z,f:C}=L(T);E=K.add(C),v=lo(w.beta,A,z,k,x)}else{let{p:k,f:S}=L(g);v=k,E=S}return Pn(B,[v,E])[0]}multiplyUnsafe(g){let{endo:w}=e,v=this;if(!r.isValid(g))throw new Error("invalid scalar: out of range");if(g===at||v.is0())return B.ZERO;if(g===_t)return v;if(et.hasCache(this))return this.multiply(g);if(w){let{k1neg:E,k1:L,k2neg:k,k2:S}=bt(g),{p1:x,p2:T}=ir(B,v,L,S);return lo(w.beta,x,T,E,k)}else return et.unsafe(v,g)}toAffine(g){return yt(this,g)}isTorsionFree(){let{isTorsionFree:g}=e;return s===_t?!0:g?g(B,this):et.unsafe(this,a).is0()}clearCofactor(){let{clearCofactor:g}=e;return s===_t?this:g?g(B,this):this.multiplyUnsafe(s)}isSmallOrder(){return this.multiplyUnsafe(s).is0()}toBytes(g=!0){return xn(g,"isCompressed"),this.assertValidity(),p(B,this,g)}toHex(g=!0){return M(this.toBytes(g))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}}let ho=r.BITS,et=new Bt(B,e.endo?Math.ceil(ho/2):ho);return B.BASE.precompute(8),B}function es(t){return Uint8Array.of(t?2:3)}function ts(t,e){return{secretKey:e.BYTES,publicKey:1+t.BYTES,publicKeyUncompressed:1+2*t.BYTES,publicKeyHasPrefix:!0,signature:2*e.BYTES}}var Ht={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},ns={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]},os=BigInt(0),Mn=BigInt(2);function rs(t){let e=Ht.p,n=BigInt(3),o=BigInt(6),r=BigInt(11),i=BigInt(22),s=BigInt(23),a=BigInt(44),c=BigInt(88),l=t*t*t%e,h=l*l*t%e,u=F(h,n,e)*h%e,f=F(u,n,e)*h%e,p=F(f,Mn,e)*l%e,m=F(p,r,e)*p%e,b=F(m,i,e)*m%e,y=F(b,a,e)*b%e,P=F(y,c,e)*y%e,_=F(P,a,e)*b%e,O=F(_,n,e)*h%e,Ce=F(O,s,e)*m%e,bt=F(Ce,o,e)*l%e,yt=F(bt,Mn,e);if(!It.eql(It.sqr(yt),t))throw new Error("Cannot find square root");return yt}var It=Ie(Ht.p,{sqrt:rs}),He=cr(Ht,{Fp:It,endo:ns});var lr={};function Ot(t,...e){let n=lr[t];if(n===void 0){let o=Se(Do(t));n=se(o,o),lr[t]=n}return Se(se(n,...e))}var In=t=>t.toBytes(!0).slice(1),On=t=>t%Mn===os;function _n(t){let{Fn:e,BASE:n}=He,o=e.fromBytes(t),r=n.multiply(o);return{scalar:On(r.y)?o:e.neg(o),bytes:In(r)}}function hr(t){let e=It;if(!e.isValidNot0(t))throw new Error("invalid x: Fail if x \u2265 p");let n=e.create(t*t),o=e.create(n*t+BigInt(7)),r=e.sqrt(o);On(r)||(r=e.neg(r));let i=He.fromAffine({x:t,y:r});return i.assertValidity(),i}var ct=_e;function ur(...t){return He.Fn.create(ct(Ot("BIP0340/challenge",...t)))}function dr(t){return _n(t).bytes}function is(t,e,n=nt(32)){let{Fn:o}=He,r=H(t,void 0,"message"),{bytes:i,scalar:s}=_n(e),a=H(n,32,"auxRand"),c=o.toBytes(s^ct(Ot("BIP0340/aux",a))),l=Ot("BIP0340/nonce",c,i,r),{bytes:h,scalar:u}=_n(l),f=ur(h,i,r),p=new Uint8Array(64);if(p.set(h,0),p.set(o.toBytes(o.create(u+f*s)),32),!fr(p,r,i))throw new Error("sign: Invalid signature produced");return p}function fr(t,e,n){let{Fp:o,Fn:r,BASE:i}=He,s=H(t,64,"signature"),a=H(e,void 0,"message"),c=H(n,32,"publicKey");try{let l=hr(ct(c)),h=ct(s.subarray(0,32));if(!o.isValidNot0(h))return!1;let u=ct(s.subarray(32,64));if(!r.isValidNot0(u))return!1;let f=ur(r.toBytes(h),In(l),a),p=i.multiplyUnsafe(u).add(l.multiplyUnsafe(r.neg(f))),{x:m,y:b}=p.toAffine();return!(p.is0()||!On(b)||m!==h)}catch{return!1}}var Y=(()=>{let n=(o=nt(48))=>Qo(o,Ht.n);return{keygen:Bn(n,dr),getPublicKey:dr,sign:is,verify:fr,Point:He,utils:{randomSecretKey:n,taggedHash:Ot,lift_x:hr,pointToBytes:In},lengths:{secretKey:32,publicKey:32,publicKeyHasPrefix:!1,signature:64,seed:48}}})();var cl=new TextDecoder("utf-8"),ss=new TextEncoder;function as(t){if(t.length!==64)return!1;for(let e=0;e<64;e++){let n=t.charCodeAt(e);if(isNaN(n)||n<48||n>102||n>57&&n<97)return!1}return!0}var ze=Symbol("verified"),cs=t=>t instanceof Object;function ls(t){if(!cs(t)||typeof t.kind!="number"||typeof t.content!="string"||typeof t.created_at!="number"||typeof t.pubkey!="string"||!as(t.pubkey)||!Array.isArray(t.tags))return!1;for(let e=0;e<t.tags.length;e++){let n=t.tags[e];if(!Array.isArray(n))return!1;for(let o=0;o<n.length;o++)if(typeof n[o]!="string")return!1}return!0}var ds=class{generateSecretKey(){return Y.utils.randomSecretKey()}getPublicKey(t){return M(Y.getPublicKey(t))}finalizeEvent(t,e){let n=t;return n.pubkey=M(Y.getPublicKey(e)),n.id=Hn(n),n.sig=M(Y.sign(I(Hn(n)),e)),n[ze]=!0,n}verifyEvent(t){if(typeof t[ze]=="boolean")return t[ze];try{let e=Hn(t);if(e!==t.id)return t[ze]=!1,!1;let n=Y.verify(I(t.sig),I(e),I(t.pubkey));return t[ze]=n,n}catch{return t[ze]=!1,!1}}};function hs(t){if(!ls(t))throw new Error("can't serialize event with wrong or missing properties");return JSON.stringify([0,t.pubkey,t.created_at,t.kind,t.tags,t.content])}function Hn(t){let e=Se(ss.encode(hs(t)));return M(e)}var zt=new ds,pr=zt.generateSecretKey,dl=zt.getPublicKey,mr=zt.finalizeEvent,zn=zt.verifyEvent;var us={titleTo:t=>`To ${t}`,close:"Close",back:"Back",zap:"Send a Zap",zapShort:"Zap",zapAmount:t=>`Send ${t} sats`,received:"Received Zaps",openList:"Open the list of Zaps",loading:"Loading...",empty:["No Zaps yet!","Send the first Zap!"],more:"Show more",showing:t=>`Showing ${t} Zaps`,noneVerified:"No Zaps could be verified yet.",openUnverified:"See the unverified Zaps",unreachable:"Couldn't reach the relays.",retry:"Try again",anonymousSender:"anonymous",nameless:"nameless",unverified:"unverified",unverifiedHint:"This can't be shown to come from the recipient's current wallet. It may be from a wallet they used before, for somebody else, or fake.",openPost:"Open the zapped post",sendTo:"To",you:"You",preview:"This is how it will look",amount:"Amount in sats",pickAmount:"Pick an amount",comment:"Comment (optional)",anonymous:"Zap anonymously",publicNamed:"Anyone will be able to see your name, the amount and your comment.",publicAnonymous:"Your name won't be shown. Anyone will be able to see the amount and your comment.",noExtension:"No Nostr extension was found, so this Zap will be anonymous.",split:t=>`This post asks to split Zaps between ${t} people. This Zap will go to the author alone.`,doubts:{contact:"The relay names this account as its contact. That may not be where its operator wants to receive money, so check who it is first.",otherAdmin:"This Zap goes to somebody other than the administrator that the relay names. Check who it is first.",unknownAdmin:"It couldn't be checked whether this account runs the relay. Check who it is first.",chosen:"Whoever placed this button chose the recipient, who may not be the owner of what you are zapping."},checkingRecipient:"Checking the recipient...",confirmContact:"Zap this account",gettingInvoice:"Getting an invoice...",wholeSats:"Enter a whole number of sats.",range:(t,e)=>`The recipient's wallet accepts ${t} to ${e} sats.`,payment:"Payment",payTo:t=>`to ${t}`,waiting:"Waiting for the payment... If you have paid already, you can close this. Don't pay again.",copy:"Copy invoice",copied:"Copied!",copyFailed:"Couldn't copy",browserWallet:"Pay with the browser wallet",browserWalletFailed:"The browser wallet didn't pay. You can pay with the QR code instead.",wallet:"Lightning wallet",defaultWallet:"Default wallet",openWallet:"Open wallet",sent:"Payment sent. Waiting for the Zap to arrive...",arrived:"Your Zap has arrived",errors:{noPost:"Couldn't find the post to zap on the relays.",noRecipient:"This page doesn't say who receives its Zaps, so there is nobody to zap.",relayUnreachable:"Couldn't read the relay's information, so there is nobody to zap.",noRelayContact:"The relay doesn't say whose it is, so there is nobody to zap.",noProfile:"Couldn't find the recipient's profile on the relays.",noAddress:"The recipient has no Lightning address, so they can't receive Zaps.",walletUnreachable:"Couldn't reach the recipient's Lightning wallet.",zapsUnsupported:"The recipient's wallet doesn't support Zaps.",walletInvalid:"The recipient's wallet sent an invalid answer.",walletRefused:"The recipient's wallet refused the request.",wrongAmount:"The recipient's wallet sent an invoice for a different amount, so it isn't shown.",notSigned:"The Zap wasn't signed. Try again, or send it anonymously.",badSignature:"The Nostr extension returned an invalid signature."},unknownError:"Something went wrong. Please try again."},fs={titleTo:t=>`${t} \u3078\u306EZap`,close:"\u9589\u3058\u308B",back:"\u623B\u308B",zap:"Zap\u3092\u9001\u308B",zapShort:"Zap",zapAmount:t=>`${t} sats\u3092\u9001\u308B`,received:"\u5C4A\u3044\u305FZap",openList:"Zap\u306E\u4E00\u89A7\u3092\u958B\u304F",loading:"\u8AAD\u307F\u8FBC\u307F\u4E2D...",empty:["\u307E\u3060Zap\u304C\u3042\u308A\u307E\u305B\u3093","\u6700\u521D\u306EZap\u3092\u9001\u308D\u3046\uFF01"],more:"\u3082\u3063\u3068\u898B\u308B",showing:t=>`${t}\u4EF6\u306EZap\u3092\u8868\u793A\u3057\u3066\u3044\u307E\u3059`,noneVerified:"\u78BA\u8A8D\u3067\u304D\u305FZap\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093\u3002",openUnverified:"\u672A\u78BA\u8A8D\u306EZap\u3092\u898B\u308B",unreachable:"\u30EA\u30EC\u30FC\u306B\u3064\u306A\u304C\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",retry:"\u3082\u3046\u4E00\u5EA6\u8A66\u3059",anonymousSender:"\u533F\u540D",nameless:"\u540D\u524D\u306A\u3057",unverified:"\u672A\u78BA\u8A8D",unverifiedHint:"\u53D7\u53D6\u4EBA\u304C\u4ECA\u4F7F\u3063\u3066\u3044\u308B\u30A6\u30A9\u30EC\u30C3\u30C8\u304B\u3089\u51FA\u305F\u3082\u306E\u3060\u3068\u78BA\u8A8D\u3067\u304D\u307E\u305B\u3093\u3002\u4EE5\u524D\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3084\u5225\u306E\u4EBA\u306B\u5C4A\u3044\u305F\u3082\u306E\u304B\u3001\u507D\u306EZap\u306E\u53EF\u80FD\u6027\u304C\u3042\u308A\u307E\u3059\u3002",openPost:"Zap\u3055\u308C\u305F\u6295\u7A3F\u3092\u958B\u304F",sendTo:"\u9001\u308A\u5148",you:"\u3042\u306A\u305F",preview:"\u3053\u3046\u8868\u793A\u3055\u308C\u307E\u3059",amount:"\u91D1\u984D\uFF08sats\uFF09",pickAmount:"\u91D1\u984D\u3092\u9078\u3076",comment:"\u30B3\u30E1\u30F3\u30C8\uFF08\u4EFB\u610F\uFF09",anonymous:"\u533F\u540D\u3067\u9001\u308B",publicNamed:"\u3042\u306A\u305F\u306E\u540D\u524D\u3001\u91D1\u984D\u3001\u30B3\u30E1\u30F3\u30C8\u306F\u8AB0\u3067\u3082\u898B\u3089\u308C\u307E\u3059\u3002",publicAnonymous:"\u540D\u524D\u306F\u51FA\u307E\u305B\u3093\u3002\u91D1\u984D\u3068\u30B3\u30E1\u30F3\u30C8\u306F\u8AB0\u3067\u3082\u898B\u3089\u308C\u307E\u3059\u3002",noExtension:"Nostr\u306E\u62E1\u5F35\u6A5F\u80FD\u304C\u898B\u3064\u304B\u3089\u306A\u3044\u305F\u3081\u3001\u533F\u540D\u306EZap\u306B\u306A\u308A\u307E\u3059\u3002",split:t=>`\u3053\u306E\u6295\u7A3F\u306FZap\u3092${t}\u4EBA\u3067\u5206\u3051\u308B\u8A2D\u5B9A\u3067\u3059\u304C\u3001\u3053\u306EZap\u306F\u6295\u7A3F\u8005\u3060\u3051\u306B\u5C4A\u304D\u307E\u3059\u3002`,doubts:{contact:"\u30EA\u30EC\u30FC\u304C\u9023\u7D61\u5148\u3068\u3057\u3066\u516C\u958B\u3057\u3066\u3044\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002\u904B\u55B6\u8005\u306E\u53D7\u53D6\u53E3\u3068\u306F\u9650\u3089\u306A\u3044\u306E\u3067\u3001\u5148\u306B\u8AB0\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304B\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",otherAdmin:"\u3053\u306EZap\u306F\u3001\u30EA\u30EC\u30FC\u304C\u516C\u958B\u3057\u3066\u3044\u308B\u7BA1\u7406\u8005\u3068\u306F\u5225\u306E\u4EBA\u306B\u5C4A\u304D\u307E\u3059\u3002\u5148\u306B\u8AB0\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304B\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",unknownAdmin:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u30EA\u30EC\u30FC\u306E\u7BA1\u7406\u8005\u304B\u3069\u3046\u304B\u3092\u78BA\u304B\u3081\u3089\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u5148\u306B\u8AB0\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304B\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",chosen:"\u53D7\u3051\u53D6\u308B\u4EBA\u306F\u3001\u3053\u306E\u30DC\u30BF\u30F3\u3092\u7F6E\u3044\u305F\u4EBA\u304C\u6C7A\u3081\u3066\u3044\u307E\u3059\u3002\u5B9B\u5148\u306E\u6301\u3061\u4E3B\u3068\u306F\u9650\u308A\u307E\u305B\u3093\u3002"},checkingRecipient:"\u53D7\u53D6\u4EBA\u3092\u78BA\u8A8D\u4E2D...",confirmContact:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u306B\u9001\u308B",gettingInvoice:"\u30A4\u30F3\u30DC\u30A4\u30B9\u3092\u53D6\u5F97\u4E2D...",wholeSats:"sats\u3092\u6574\u6570\u3067\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",range:(t,e)=>`\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304C\u53D7\u3051\u53D6\u308C\u308B\u306E\u306F${t}\u301C${e} sats\u3067\u3059\u3002`,payment:"\u652F\u6255\u3044",payTo:t=>`\u5B9B\u5148: ${t}`,waiting:"\u652F\u6255\u3044\u3092\u5F85\u3063\u3066\u3044\u307E\u3059... \u652F\u6255\u3044\u6E08\u307F\u306A\u3089\u9589\u3058\u3066\u304B\u307E\u3044\u307E\u305B\u3093\u3002\u3082\u3046\u4E00\u5EA6\u6255\u3046\u5FC5\u8981\u306F\u3042\u308A\u307E\u305B\u3093\u3002",copy:"\u30A4\u30F3\u30DC\u30A4\u30B9\u3092\u30B3\u30D4\u30FC",copied:"\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F",copyFailed:"\u30B3\u30D4\u30FC\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F",browserWallet:"\u30D6\u30E9\u30A6\u30B6\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3067\u6255\u3046",browserWalletFailed:"\u30D6\u30E9\u30A6\u30B6\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u3067\u306F\u652F\u6255\u308F\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002QR\u30B3\u30FC\u30C9\u3067\u3082\u652F\u6255\u3048\u307E\u3059\u3002",wallet:"\u30E9\u30A4\u30C8\u30CB\u30F3\u30B0\u30A6\u30A9\u30EC\u30C3\u30C8",defaultWallet:"\u6A19\u6E96\u306E\u30A6\u30A9\u30EC\u30C3\u30C8",openWallet:"\u30A6\u30A9\u30EC\u30C3\u30C8\u3092\u958B\u304F",sent:"\u652F\u6255\u3044\u307E\u3057\u305F\u3002Zap\u304C\u5C4A\u304F\u306E\u3092\u5F85\u3063\u3066\u3044\u307E\u3059...",arrived:"Zap\u304C\u5C4A\u304D\u307E\u3057\u305F",errors:{noPost:"Zap\u3059\u308B\u6295\u7A3F\u304C\u30EA\u30EC\u30FC\u306B\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",noRecipient:"\u3053\u306E\u30DA\u30FC\u30B8\u306B\u306FZap\u306E\u53D7\u53D6\u4EBA\u304C\u8A2D\u5B9A\u3055\u308C\u3066\u3044\u306A\u3044\u305F\u3081\u3001\u9001\u308A\u5148\u304C\u3042\u308A\u307E\u305B\u3093\u3002",relayUnreachable:"\u30EA\u30EC\u30FC\u306E\u60C5\u5831\u3092\u8AAD\u3081\u306A\u3044\u305F\u3081\u3001Zap\u306E\u9001\u308A\u5148\u304C\u5206\u304B\u308A\u307E\u305B\u3093\u3002",noRelayContact:"\u30EA\u30EC\u30FC\u304C\u7BA1\u7406\u8005\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u516C\u958B\u3057\u3066\u3044\u306A\u3044\u305F\u3081\u3001Zap\u306E\u9001\u308A\u5148\u304C\u3042\u308A\u307E\u305B\u3093\u3002",noProfile:"\u53D7\u53D6\u4EBA\u306E\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u304C\u30EA\u30EC\u30FC\u306B\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",noAddress:"\u53D7\u53D6\u4EBA\u304C\u30E9\u30A4\u30C8\u30CB\u30F3\u30B0\u30A2\u30C9\u30EC\u30B9\u3092\u8A2D\u5B9A\u3057\u3066\u3044\u306A\u3044\u305F\u3081\u3001Zap\u3092\u9001\u308C\u307E\u305B\u3093\u3002",walletUnreachable:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306B\u3064\u306A\u304C\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",zapsUnsupported:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306FZap\u306B\u5BFE\u5FDC\u3057\u3066\u3044\u307E\u305B\u3093\u3002",walletInvalid:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304B\u3089\u6B63\u3057\u3044\u5FDC\u7B54\u304C\u3042\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",walletRefused:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u306B\u65AD\u3089\u308C\u307E\u3057\u305F\u3002",wrongAmount:"\u53D7\u53D6\u4EBA\u306E\u30A6\u30A9\u30EC\u30C3\u30C8\u304B\u3089\u9055\u3046\u91D1\u984D\u306E\u30A4\u30F3\u30DC\u30A4\u30B9\u304C\u5C4A\u3044\u305F\u305F\u3081\u3001\u8868\u793A\u3057\u307E\u305B\u3093\u3002",notSigned:"\u7F72\u540D\u3055\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u8A66\u3059\u304B\u3001\u533F\u540D\u3067\u9001\u3063\u3066\u304F\u3060\u3055\u3044\u3002",badSignature:"Nostr\u306E\u62E1\u5F35\u6A5F\u80FD\u304B\u3089\u6B63\u3057\u3044\u7F72\u540D\u304C\u8FD4\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002"},unknownError:"\u3046\u307E\u304F\u3044\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u8A66\u3057\u3066\u304F\u3060\u3055\u3044\u3002"},ps={en:us,ja:fs};function Ue(t){let e=t?[t]:navigator.languages;for(let n of e){let o=n.toLowerCase().split("-")[0];if(o==="ja"||o==="en")return o}return"en"}var X=t=>ps[t];function lt(t,e){if(t.length<=e)return t;let n=[...t];return n.length>e?`${n.slice(0,e-1).join("")}\u2026`:t}var Ut=(t,e,n)=>t.length>e?`${t.slice(0,e-n-1)}\u2026${t.slice(-n)}`:t;function he(t,e){if(!(t instanceof N))return e.unknownError;let n=e.errors[t.code];return t.detail?`${n} (${t.detail})`:n}var N=class extends Error{code;detail;constructor(e,n){super(n?`${e}: ${n}`:e),this.code=e,this.detail=n}},ms=/^[0-9a-f]{64}$/i,gs=/^([a-z0-9._+-]+)@([a-z0-9-]+(?:\.[a-z0-9-]+)+(?::\d+)?)$/i,bs=90,ys=50,gr=t=>Ut(t,bs,ys);function Dn(t){let e=t.lud16?.match(gs);if(e){let[n,o,r]=e;return{url:`https://${r}/.well-known/lnurlp/${encodeURIComponent(o.toLowerCase())}`,label:gr(n)}}if(t.lud06)try{let{prefix:n,words:o}=ae.decode(t.lud06.toLowerCase(),2e3),r=new URL(new TextDecoder().decode(ae.fromWords(o)));if(n==="lnurl"&&r.protocol==="https:")return{url:r.href,label:gr(r.host)}}catch{}}var ws=t=>ae.encode("lnurl",ae.toWords(new TextEncoder().encode(t)),2e3),xs=300*1e3,Un=new Map;function br(t){let e=Un.get(t.url);if(e&&e.expiresAt>Date.now())return e.provider;let n=vs(t);return Un.set(t.url,{provider:n,expiresAt:Date.now()+xs}),n.catch(()=>Un.delete(t.url)),n}async function vs(t){let e=await wr(t.url),{callback:n,allowsNostr:o,nostrPubkey:r,minSendable:i,maxSendable:s,commentAllowed:a}=e;if(o!==!0||typeof r!="string"||!ms.test(r))throw new N("zapsUnsupported");if(typeof n!="string"||!Ts(n))throw new N("walletInvalid");return{label:t.label,lnurl:ws(t.url),callback:n,nostrPubkey:r.toLowerCase(),minMsats:Number(i)||1e3,maxMsats:Number(s)||1/0,commentAllowed:Number(a)||0}}async function yr(t,e,n){let o=new URL(t.callback);o.searchParams.set("amount",String(n)),o.searchParams.set("nostr",JSON.stringify(e)),o.searchParams.set("lnurl",t.lnurl);let r=e.content;r&&r.length<=t.commentAllowed&&o.searchParams.set("comment",r);let{pr:i}=await wr(o.href);if(typeof i!="string")throw new N("walletInvalid");if($n(i)!==n)throw new N("wrongAmount");return i}var Es=21e6*1e8*1e3;function $n(t){let e=Ss(t);return e!==void 0&&e<=Es?e:void 0}function Ss(t){let e=t.match(/^lnbc(\d+)([munp]?)1[02-9ac-hj-np-z]+$/i);if(!e)return;let n=BigInt(e[1]);switch(e[2].toLowerCase()){case"m":return Number(n*100000000n);case"u":return Number(n*100000n);case"n":return Number(n*100n);case"p":return n%10n===0n?Number(n/10n):void 0;default:return Number(n*100000000000n)}}function Ts(t){try{return new URL(t).protocol==="https:"}catch{return!1}}async function wr(t){let e;try{e=await(await fetch(t,{signal:AbortSignal.timeout(15e3),credentials:"omit"})).json()}catch{throw new N("walletUnreachable")}if(!e||typeof e!="object")throw new N("walletInvalid");let n=e;if(n.status==="ERROR")throw new N("walletRefused",typeof n.reason=="string"?n.reason.slice(0,200):void 0);return n}var V=(t,e)=>t.tags.find(n=>n[0]===e)?.[1];var ks=1440*60,Zt=({signer:t,recipient:e},n)=>t===n.signer&&e===n.pubkey;function xr(t){let{target:e,recipient:n,kind:o,msats:r,comment:i,relays:s,lnurl:a}=t,c=[["relays",...s],["amount",String(r)],["lnurl",a],["p",n]];return e.eventId&&c.push(["e",e.eventId]),e.address&&c.push(["a",e.address]),o!==void 0&&c.push(["k",String(o)]),{kind:9734,created_at:Math.floor(Date.now()/1e3),content:i,tags:c}}function vr(t){return mr({...t,tags:[...t.tags,["anon"]]},pr())}async function Er(t){let e;try{e=await window.nostr?.signEvent(t)}catch{}if(!e)throw new N("notSigned");let{id:n,pubkey:o,created_at:r,kind:i,tags:s,content:a,sig:c}=e,l={id:n,pubkey:o,created_at:r,kind:i,tags:s,content:a,sig:c};if(!(i===t.kind&&a===t.content&&JSON.stringify(s)===JSON.stringify(t.tags))||!zn(l))throw new N("badSignature");return l}function Sr(t,e){if(t.kind!==9735||t.created_at>Date.now()/1e3+ks)return;let n=V(t,"bolt11"),o=V(t,"description");if(!n||!o)return;let r=As(o);if(!r)return;let i=$n(n),s=V(r,"amount");if(!i||s!==void 0&&Number(s)!==i)return;let a=V(r,"e"),c=V(r,"a");if(e.type==="profile"&&V(r,"p")===e.pubkey||e.type==="event"&&a===e.eventId||e.address!==void 0&&c===e.address)return{id:t.id,createdAt:t.created_at,signer:t.pubkey,recipient:V(r,"p"),sender:r.tags.some(h=>h[0]==="anon")?void 0:r.pubkey,comment:r.content.trim(),msats:i,invoice:n.toLowerCase(),zappedEventId:a,zappedAddress:c}}function As(t){let e=t.replace(/[\u0000-\u001f]/g,n=>`\\u${n.charCodeAt(0).toString(16).padStart(4,"0")}`);for(let n of new Set([t,e]))try{let o=JSON.parse(n),r=typeof o=="string"?JSON.parse(o):o;if(r.kind===9734&&zn(r))return r}catch{}}function qn(t){let e=t.tags.filter(o=>o[0]==="zap"&&/^[0-9a-f]{64}$/.test(o[1]??"")),n=e.some(o=>o[3]);return e.filter(o=>!n||Number(o[3])>0).map(o=>({pubkey:o[1],relay:o[2]||void 0}))}var Rs=600,Ze=class{#e;#n;#t;#o;#c;#s=new Set;#r=new AbortController;#i=Math.floor(Date.now()/1e3);#l=1/0;#a=!1;#d;#f;constructor(e,n,o,r){this.#e=e,this.#n=n.then(i=>this.#t=i),this.#n.catch(()=>{}),this.#o=[{relays:o,hasAnswered:!1,isDone:!1}],this.#c=r}get#h(){return this.#o.flatMap(({relays:e})=>e)}addRelays(e){let n=this.#h,o=e.filter(i=>!n.includes(i));if(o.length===0||this.#r.signal.aborted)return!1;let r={relays:o,hasAnswered:!1,isDone:!1};return this.#o.push(r),this.#a&&this.#t&&this.#m(r,this.#t),this.#d&&this.listen(),!0}async loadMore(){this.#a=!0;let e=await this.#n,n=({until:o=1/0})=>o;for(;;){let o=this.#o.filter(({isDone:l})=>!l);if(o.length===0)return"end";let r=Math.max(...o.map(n));if(r<this.#l)return this.#l=r,"more";let i=o.filter(l=>n(l)===r),s=l=>Promise.all(l.map(h=>h.loading??this.#m(h,e))),a=await s(i),c=i.filter((l,h)=>!a[h]);if(c.length>0&&c.length===i.length){let l=await s(o.filter(f=>!i.includes(f))),h=c.some(({hasAnswered:f})=>f),u=this.#o.some(({hasAnswered:f})=>f);if(!l.some(Boolean)&&(h||!u))return"unreachable"}if(this.#r.signal.aborted)return"end";for(let l of c)l.isDone=!0}}#m(e,n){return e.loading=this.#p(e,n).finally(()=>e.loading=void 0),e.loading}async#p(e,{receiptFilter:n}){let{relays:o,until:r}=e,i=new Map,s=!1;if(!await this.#e.collect(o,{...n,limit:20,until:r},l=>{i.set(l.id,l.created_at),s=this.#u(l)||s},{timeoutMs:8e3,signal:this.#r.signal}))return!1;if(e.hasAnswered=!0,i.size<20)return e.isDone=!0,!0;let c=[...i.values()].sort((l,h)=>h-l)[19];return e.until=s||c!==r?c:c-1,!0}listen({reconnect:e=!1}={}){if(this.#r.signal.aborted)return;if(!this.#t){this.#n.then(()=>this.listen()).catch(()=>{});return}this.#d?.(),e&&!this.#o.some(({loading:o})=>o)&&this.#e.disconnect(this.#h);let n=this.#f?{kinds:[9735],"#p":[this.#f]}:this.#t.receiptFilter;this.#d=this.#e.subscribe(this.#h,{...n,since:this.#i-Rs},o=>this.#u(o))}expectFrom(e){e!==this.#f&&(this.#f=e,this.listen())}close(){this.#r.abort(),this.#d?.()}#u(e){if(!this.#t||this.#r.signal.aborted||this.#s.has(e.id))return!1;this.#s.add(e.id);let n=Sr(e,this.#t);if(!n)return!0;let o=`${n.signer} ${n.invoice}`;return this.#s.has(o)||this.#c(n),this.#s.add(o),!0}};async function Tr(t,e,n,o){return n.length===0||!await Cs(t,e,n,o)?G:n.some(r=>G.includes(r))?n:[...n,G[0]]}function Cs(t,e,n,o){let r={kinds:[9735],"#p":[e],limit:1};return new Promise(i=>{let s=n.map(async a=>{await t.collect([a],r,()=>{},{timeoutMs:3e3,signal:o})&&i(!0)});Promise.all(s).then(()=>i(!1))})}var Pl=new TextDecoder("utf-8"),Ns=new TextEncoder;function $e(t){try{t.indexOf("://")===-1&&(t="wss://"+t);let e=new URL(t);return e.protocol==="http:"?e.protocol="ws:":e.protocol==="https:"&&(e.protocol="wss:"),e.pathname=e.pathname.replace(/\/+/g,"/"),e.pathname.endsWith("/")&&(e.pathname=e.pathname.slice(0,-1)),(e.port==="80"&&e.protocol==="ws:"||e.port==="443"&&e.protocol==="wss:")&&(e.port=""),e.searchParams.sort(),e.hash="",e.toString()}catch{throw new Error(`Invalid URL: ${t}`)}}function Ps(t){if(t.length!==64)return!1;for(let e=0;e<64;e++){let n=t.charCodeAt(e);if(isNaN(n)||n<48||n>102||n>57&&n<97)return!1}return!0}var De=Symbol("verified"),Bs=t=>t instanceof Object;function Ms(t){if(!Bs(t)||typeof t.kind!="number"||typeof t.content!="string"||typeof t.created_at!="number"||typeof t.pubkey!="string"||!Ps(t.pubkey)||!Array.isArray(t.tags))return!1;for(let e=0;e<t.tags.length;e++){let n=t.tags[e];if(!Array.isArray(n))return!1;for(let o=0;o<n.length;o++)if(typeof n[o]!="string")return!1}return!0}var _s=class{generateSecretKey(){return Y.utils.randomSecretKey()}getPublicKey(t){return M(Y.getPublicKey(t))}finalizeEvent(t,e){let n=t;return n.pubkey=M(Y.getPublicKey(e)),n.id=Wn(n),n.sig=M(Y.sign(I(Wn(n)),e)),n[De]=!0,n}verifyEvent(t){if(typeof t[De]=="boolean")return t[De];try{let e=Wn(t);if(e!==t.id)return t[De]=!1,!1;let n=Y.verify(I(t.sig),I(e),I(t.pubkey));return t[De]=n,n}catch{return t[De]=!1,!1}}};function Is(t){if(!Ms(t))throw new Error("can't serialize event with wrong or missing properties");return JSON.stringify([0,t.pubkey,t.created_at,t.kind,t.tags,t.content])}function Wn(t){let e=Se(Ns.encode(Is(t)));return M(e)}var Dt=new _s,Ml=Dt.generateSecretKey,_l=Dt.getPublicKey,Il=Dt.finalizeEvent,Os=Dt.verifyEvent,Hs=22242;function zs(t,e){if(t.ids&&t.ids.indexOf(e.id)===-1||t.kinds&&t.kinds.indexOf(e.kind)===-1||t.authors&&t.authors.indexOf(e.pubkey)===-1)return!1;for(let n in t)if(n[0]==="#"){let o=n.slice(1),r=t[`#${o}`];if(r&&!e.tags.find(([i,s])=>i===n.slice(1)&&r.indexOf(s)!==-1))return!1}return!(t.since&&e.created_at<t.since||t.until&&e.created_at>t.until)}function Us(t,e){for(let n=0;n<t.length;n++)if(zs(t[n],e))return!0;return!1}function Zs(t,e){let n=e.length+3,o=t.indexOf(`"${e}":`)+n,r=t.slice(o).indexOf('"')+o+1;return t.slice(r,r+64)}function Ds(t){let e=t.slice(0,22).indexOf('"EVENT"');if(e===-1)return null;let n=t.slice(e+7+1).indexOf('"');if(n===-1)return null;let o=e+7+1+n,r=t.slice(o+1,80).indexOf('"');if(r===-1)return null;let i=o+1+r;return t.slice(o+1,i)}function $s(t,e){return{kind:Hs,created_at:Math.floor(Date.now()/1e3),tags:[["relay",t],["challenge",e]],content:""}}var jn=class extends Error{constructor(t,e){super(`Tried to send message '${t} on a closed connection to ${e}.`),this.name="SendingOnClosedConnection"}},kr=class{url;_connected=!1;onclose=null;onnotice=t=>console.debug(`NOTICE from ${this.url}: ${t}`);onauth;baseEoseTimeout=4400;publishTimeout=4400;pingFrequency=29e3;pingTimeout=2e4;resubscribeBackoff=[1e4,1e4,1e4,2e4,2e4,3e4,6e4];openSubs=new Map;enablePing;enableReconnect;idleTimeout=0;idleSince=Date.now();ongoingOperations=0;reconnectTimeoutHandle;pingIntervalHandle;reconnectAttempts=0;skipReconnection=!1;idleTimeoutHandle;connectionPromise;openCountRequests=new Map;openEventPublishes=new Map;ws;challenge;authPromise;serial=0;verifyEvent;_WebSocket;constructor(t,e){this.url=$e(t),this.verifyEvent=e.verifyEvent,this._WebSocket=e.websocketImplementation||WebSocket,this.enablePing=e.enablePing,this.enableReconnect=e.enableReconnect||!1,e.idleTimeout&&(this.idleTimeout=e.idleTimeout)}static async connect(t,e){let n=new kr(t,e);return await n.connect(e),n}closeAllSubscriptions(t){for(let[e,n]of this.openSubs)n.close(t);this.openSubs.clear();for(let[e,n]of this.openEventPublishes)n.reject(new Error(t));this.openEventPublishes.clear();for(let[e,n]of this.openCountRequests)n.reject(new Error(t));this.openCountRequests.clear()}get connected(){return this._connected}clearIdleTimeout(){this.idleTimeoutHandle&&(clearTimeout(this.idleTimeoutHandle),this.idleTimeoutHandle=void 0)}scheduleIdleClose(){this.clearIdleTimeout(),this.idleTimeout>0&&(this.idleTimeoutHandle=setTimeout(()=>{this.ongoingOperations===0&&this.idleSince&&this.close()},this.idleTimeout))}async reconnect(){let t=this.resubscribeBackoff[Math.min(this.reconnectAttempts,this.resubscribeBackoff.length-1)];this.reconnectAttempts++,this.reconnectTimeoutHandle=setTimeout(async()=>{try{await this.connect()}catch{}},t)}handleHardClose(t){this.ws&&(this.ws.onopen=null,this.ws.onerror=null,this.ws.onclose=null),this.pingIntervalHandle&&(clearInterval(this.pingIntervalHandle),this.pingIntervalHandle=void 0),this._connected=!1,this.connectionPromise=void 0,this.idleSince=void 0,this.clearIdleTimeout(),this.enableReconnect&&!this.skipReconnection?this.reconnect():(this.onclose?.(),this.closeAllSubscriptions(t))}async connect(t){let e;return this.connectionPromise?this.connectionPromise:(this.challenge=void 0,this.authPromise=void 0,this.skipReconnection=!1,this.connectionPromise=new Promise((n,o)=>{t?.timeout&&(e=setTimeout(()=>{o("connection timed out"),this.connectionPromise=void 0,this.reconnectAttempts===0&&(this.skipReconnection=!0),this.ws?.close?.(),this.handleHardClose("relay connection timed out")},t.timeout)),t?.abort&&(t.abort.onabort=o);try{this.ws=new this._WebSocket(this.url)}catch(r){clearTimeout(e),o(r);return}this.ws.onopen=()=>{this.reconnectTimeoutHandle&&(clearTimeout(this.reconnectTimeoutHandle),this.reconnectTimeoutHandle=void 0),clearTimeout(e),this._connected=!0;let r=this.reconnectAttempts>0;this.reconnectAttempts=0;for(let i of this.openSubs.values()){i.eosed=!1;let s=r?i.lastEmitted:void 0,a;if(s!==void 0){a=i.filters.map(l=>l.since),i.filters=i.filters.map(l=>({...l}));let c=Math.min(Math.floor(Date.now()/1e3),s);for(let l of i.filters)l.since=c}if(i.fire(),a)for(let c=0;c<i.filters.length;c++){let l=a[c];l===void 0?delete i.filters[c].since:i.filters[c].since=l}}this.enablePing&&(this.pingIntervalHandle=setInterval(()=>this.pingpong(),this.pingFrequency)),n()},this.ws.onerror=()=>{clearTimeout(e),o("connection failed"),this.connectionPromise=void 0,this.reconnectAttempts===0&&(this.skipReconnection=!0),this.ws?.close?.(),this.handleHardClose("relay connection failed")},this.ws.onclose=r=>{clearTimeout(e),o(r.message||"websocket closed"),this.handleHardClose("relay connection closed")},this.ws.onmessage=this._onmessage.bind(this)}),this.connectionPromise)}waitForPingPong(){return new Promise(t=>{this.ws.once("pong",()=>t(!0)),this.ws.ping()})}waitForDummyReq(){return new Promise((t,e)=>{if(!this.connectionPromise)return e(new Error(`no connection to ${this.url}, can't ping`));try{let n=this.subscribe([{ids:["aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"],limit:1}],{label:"<forced-ping>",oneose:()=>{t(!0),n.close()},onclose(){t(!0)},eoseTimeout:this.pingTimeout+1e3})}catch(n){e(n)}})}async pingpong(){this.ws?.readyState===1&&(await Promise.any([this.ws&&this.ws.ping&&this.ws.once?this.waitForPingPong():this.waitForDummyReq(),new Promise(e=>setTimeout(()=>e(!1),this.pingTimeout))])||this.ws?.readyState===this._WebSocket.OPEN&&this.ws?.close())}async send(t){if(!this.connectionPromise)throw new jn(t,this.url);this.connectionPromise.then(()=>{this.ws?.send(t)})}async auth(t){let e=this.challenge;if(!e)throw new Error("can't perform auth, no challenge was received");if(this.authPromise)return this.authPromise;let n=new Promise(async(o,r)=>{try{let i=await t($s(this.url,e)),s=setTimeout(()=>{let a=this.openEventPublishes.get(i.id);a&&(a.reject(new Error("auth timed out")),this.openEventPublishes.delete(i.id))},this.publishTimeout);this.openEventPublishes.set(i.id,{resolve:o,reject:r,timeout:s});try{await this.send('["AUTH",'+JSON.stringify(i)+"]")}catch(a){throw clearTimeout(s),this.openEventPublishes.delete(i.id),a}}catch(i){r(i)}});return n.catch(()=>{this.authPromise===n&&(this.authPromise=void 0)}),this.authPromise=n,n}async publish(t){this.idleSince=void 0,this.clearIdleTimeout(),this.ongoingOperations++;let e=new Promise((n,o)=>{let r=setTimeout(()=>{let i=this.openEventPublishes.get(t.id);i&&(i.reject(new Error("publish timed out")),this.openEventPublishes.delete(t.id))},this.publishTimeout);this.openEventPublishes.set(t.id,{resolve:n,reject:o,timeout:r})});try{await this.send('["EVENT",'+JSON.stringify(t)+"]")}catch(n){let o=this.openEventPublishes.get(t.id);o&&(o.reject(n),this.openEventPublishes.delete(t.id))}return this.ongoingOperations--,this.ongoingOperations===0&&(this.idleSince=Date.now(),this.scheduleIdleClose()),e}async count(t,e){return(await this.countWithHLL(t,e)).count}async countWithHLL(t,e){this.serial++;let n=e?.id||"count:"+this.serial,o=new Promise((r,i)=>{this.openCountRequests.set(n,{resolve:r,reject:i})});try{await this.send('["COUNT","'+n+'",'+JSON.stringify(t).substring(1))}catch(r){let i=this.openCountRequests.get(n);i&&(i.reject(r),this.openCountRequests.delete(n))}return o}subscribe(t,e){e.label!=="<forced-ping>"&&(this.idleSince=void 0,this.clearIdleTimeout(),this.ongoingOperations++);let n=this.prepareSubscription(t,e);return n.fire(),e.abort&&(e.abort.onabort=()=>n.close(String(e.abort.reason||"<aborted>"))),n}prepareSubscription(t,e){this.serial++;let n=e.id||(e.label?e.label+":":"sub:")+this.serial,o=new qs(this,n,t,e);return this.openSubs.set(n,o),o}close(){this.skipReconnection=!0,this.reconnectTimeoutHandle&&(clearTimeout(this.reconnectTimeoutHandle),this.reconnectTimeoutHandle=void 0),this.pingIntervalHandle&&(clearInterval(this.pingIntervalHandle),this.pingIntervalHandle=void 0),this.closeAllSubscriptions("relay connection closed by us"),this._connected=!1,this.connectionPromise=void 0,this.idleSince=void 0,this.clearIdleTimeout(),this.onclose?.(),this.ws&&(this.ws.onopen=null,this.ws.onerror=null,this.ws.onclose=null,this.ws.readyState!==this._WebSocket.CLOSING&&this.ws.readyState!==this._WebSocket.CLOSED&&this.ws.close())}_onmessage(t){let e=t.data;if(!e)return;let n=Ds(e);if(n){let o=this.openSubs.get(n);if(!o)return;let r=Zs(e,"id"),i=o.alreadyHaveEvent?.(r);if(o.receivedEvent?.(this,r),i)return}try{let o=JSON.parse(e);switch(o[0]){case"EVENT":{let r=this.openSubs.get(o[1]),i=o[2];Us(r.filters,i)&&this.verifyEvent(i,this.url)?((!r.lastEmitted||r.lastEmitted<i.created_at)&&(r.lastEmitted=i.created_at),r.onevent(i)):r.oninvalidevent?.(i);return}case"COUNT":{let r=o[1],i=o[2],s=this.openCountRequests.get(r);s&&(s.resolve(i),this.openCountRequests.delete(r));return}case"EOSE":{let r=this.openSubs.get(o[1]);if(!r)return;r.receivedEose();return}case"OK":{let r=o[1],i=o[2],s=o[3],a=this.openEventPublishes.get(r);a&&(clearTimeout(a.timeout),i?a.resolve(s):a.reject(new Error(s)),this.openEventPublishes.delete(r));return}case"CLOSED":{let r=o[1],i=this.openSubs.get(r);if(!i){let s=this.openCountRequests.get(r);s&&(s.reject(new Error(o[2])),this.openCountRequests.delete(r));return}i.closed=!0,i.close(o[2]);return}case"NOTICE":{this.onnotice(o[1]);return}case"AUTH":{this.challenge=o[1],this.onauth&&this.auth(this.onauth).catch(r=>{r instanceof jn||console.warn("automatic auth failed:",r)});return}default:{this.openSubs.get(o[1])?.oncustom?.(o);return}}}catch(o){try{let[r,i,s]=JSON.parse(e);console.warn(`[nostr] relay ${this.url} error processing message:`,o,s)}catch{console.warn(`[nostr] relay ${this.url} error processing message:`,o)}return}}},qs=class{relay;id;lastEmitted;closed=!1;eosed=!1;filters;alreadyHaveEvent;receivedEvent;onevent;oninvalidevent;oneose;onclose;oncustom;eoseTimeout;eoseTimeoutHandle;constructor(t,e,n,o){if(n.length===0)throw new Error("subscription can't be created with zero filters");this.relay=t,this.filters=n,this.id=e,this.alreadyHaveEvent=o.alreadyHaveEvent,this.receivedEvent=o.receivedEvent,this.eoseTimeout=o.eoseTimeout||t.baseEoseTimeout,this.oneose=o.oneose,this.onclose=o.onclose,this.oninvalidevent=o.oninvalidevent,this.onevent=o.onevent||(r=>{console.warn(`onevent() callback not defined for subscription '${this.id}' in relay ${this.relay.url}. event received:`,r)})}fire(){this.relay.send('["REQ","'+this.id+'",'+JSON.stringify(this.filters).substring(1)).catch(()=>{clearTimeout(this.eoseTimeoutHandle),this.close("relay connection closed")}),this.eoseTimeoutHandle=setTimeout(this.receivedEose.bind(this),this.eoseTimeout)}receivedEose(){this.eosed||(clearTimeout(this.eoseTimeoutHandle),this.eosed=!0,this.oneose?.())}close(t="closed by caller"){!this.closed&&this.relay.connected&&(this.relay.send('["CLOSE",'+JSON.stringify(this.id)+"]").catch(e=>{e instanceof jn||console.warn("sending CLOSE failed:",e)}),this.closed=!0),this.relay.openSubs.delete(this.id),this.id.startsWith("<forced-ping>")||(this.relay.ongoingOperations--,this.relay.ongoingOperations===0&&(this.relay.idleSince=Date.now(),this.relay.scheduleIdleClose())),this.onclose?.(t)}},ue=256,Vs=ue*2,Ol=new TextEncoder;function Ws(t,e){switch(e){case"reactions":return{"#e":[t],kinds:[7]};case"reposts":return{"#e":[t],kinds:[6]};case"quotes":return{"#q":[t],kinds:[1,1111]};case"replies":return{"#e":[t],kinds:[1]};case"comments":return{"#E":[t],kinds:[1111]};case"followers":return{"#p":[t],kinds:[3]}}}function js(){return new Uint8Array(ue)}function Fs(t){if(t.length!==Vs||!/^[0-9a-f]+$/.test(t))return;let e=new Uint8Array(ue);for(let n=0;n<ue;n++)e[n]=parseInt(t.slice(n*2,n*2+2),16);return e}function Ks(t){if(t.length!==ue)throw new Error(`invalid number of registers ${t.length}`);let e="";for(let n=0;n<ue;n++)e+=t[n].toString(16).padStart(2,"0");return e}function Gs(t,e){if(t.length===0&&(t=js()),t.length!==ue)throw new Error(`invalid number of registers ${t.length}`);if(e.length!==ue)throw new Error(`invalid number of registers ${e.length}`);for(let n=0;n<ue;n++)e[n]>t[n]&&(t[n]=e[n]);return t}var Ys=class{relays=new Map;seenOn=new Map;trackRelays=!1;verifyEvent;enablePing;enableReconnect;idleTimeout=2e4;automaticallyAuth;onRelayConnectionFailure;onRelayConnectionSuccess;allowConnectingToRelay;maxWaitForConnection;_WebSocket;constructor(t){this.verifyEvent=t.verifyEvent,this._WebSocket=t.websocketImplementation,this.enablePing=t.enablePing,this.enableReconnect=t.enableReconnect||!1,t.idleTimeout&&(this.idleTimeout=t.idleTimeout),this.automaticallyAuth=t.automaticallyAuth,this.onRelayConnectionFailure=t.onRelayConnectionFailure,this.onRelayConnectionSuccess=t.onRelayConnectionSuccess,this.allowConnectingToRelay=t.allowConnectingToRelay,this.maxWaitForConnection=t.maxWaitForConnection||3e3}async ensureRelay(t,e){t=$e(t);let n=this.relays.get(t);if(n||(n=new kr(t,{verifyEvent:this.verifyEvent,websocketImplementation:this._WebSocket,enablePing:this.enablePing,enableReconnect:this.enableReconnect,idleTimeout:this.idleTimeout}),n.onclose=()=>{this.relays.delete(t)},this.relays.set(t,n)),this.automaticallyAuth){let o=this.automaticallyAuth(t);o&&(n.onauth=o)}try{await n.connect({timeout:e?.connectionTimeout,abort:e?.abort})}catch(o){throw this.relays.delete(t),o}return n}close(t){t.map($e).forEach(e=>{this.relays.get(e)?.close(),this.relays.delete(e)})}subscribe(t,e,n){let o=[],r=[];for(let i=0;i<t.length;i++){let s=$e(t[i]);o.find(a=>a.url===s)||r.indexOf(s)===-1&&(r.push(s),o.push({url:s,filter:e}))}return this.subscribeMap(o,n)}subscribeMany(t,e,n){return this.subscribe(t,e,n)}subscribeMap(t,e){let n=new Map;for(let p of t){let{url:m,filter:b}=p;n.has(m)||n.set(m,[]),n.get(m).push(b)}let o=Array.from(n.entries()).map(([p,m])=>({url:p,filters:m}));this.trackRelays&&(e.receivedEvent=(p,m)=>{let b=this.seenOn.get(m);b||(b=new Set,this.seenOn.set(m,b)),b.add(p)});let r=new Set,i=[],s=[],a=p=>{s[p]||(s[p]=!0,s.filter(m=>m).length===o.length&&(e.oneose?.(),a=()=>{}))},c=[],l=(p,m,b)=>{c[p]||(a(p),c[p]={url:m,reason:b},c.filter(y=>y).length===o.length&&(e.onclose?.(c),l=()=>{}))},h=p=>e.alreadyHaveEvent?.(p)?!0:r.has(p),u=function(p){r.add(p.id),e.onevent?.call(this,p)},f=Promise.all(o.map(async({url:p,filters:m},b)=>{if(this.allowConnectingToRelay?.(p,["read",m])===!1){l(b,p,"connection skipped by allowConnectingToRelay");return}let y;try{y=await this.ensureRelay(p,{connectionTimeout:this.maxWaitForConnection<(e.maxWait||0)?Math.max(e.maxWait*.8,e.maxWait-1e3):this.maxWaitForConnection,abort:e.abort})}catch(_){this.onRelayConnectionFailure?.(p),l(b,p,_?.message||String(_));return}this.onRelayConnectionSuccess?.(p);let P=y.subscribe(m,{...e,oneose:()=>a(b),onclose:_=>{_.startsWith("auth-required: ")&&e.onauth?y.auth(e.onauth).then(()=>{y.subscribe(m,{...e,oneose:()=>a(b),onclose:O=>{l(b,p,O)},onevent:e.onevent&&u,alreadyHaveEvent:h,eoseTimeout:e.maxWait,abort:e.abort})}).catch(O=>{l(b,p,`auth was required and attempted, but failed with: ${O}`)}):l(b,p,_)},onevent:e.onevent&&u,alreadyHaveEvent:h,eoseTimeout:e.maxWait,abort:e.abort});i.push(P)}));return{async close(p){await f,i.forEach(m=>{m.close(p)})}}}subscribeEose(t,e,n){let o;return o=this.subscribe(t,e,{...n,oneose(){let r="closed automatically on eose";o?o.close(r):n.onclose?.(t.map(i=>({url:i,reason:r})))}}),o}subscribeManyEose(t,e,n){return this.subscribeEose(t,e,n)}async querySync(t,e,n){return new Promise(async o=>{let r=[];this.subscribeEose(t,e,{...n,onevent(i){r.push(i)},onclose(i){o(r)}})})}async get(t,e,n){e.limit=1;let o=await this.querySync(t,e,n);return o.sort((r,i)=>i.created_at-r.created_at),o[0]||null}async countMany(t,e,n,o){let r=Ws(e,n),i=[];for(let l=0;l<t.length;l++){let h=$e(t[l]);i.indexOf(h)===-1&&i.push(h)}let s=await Promise.all(i.map(async l=>{if(this.allowConnectingToRelay?.(l,["read",[r]])===!1)return null;let h;try{h=await this.ensureRelay(l,{connectionTimeout:this.maxWaitForConnection<(o?.maxWait||0)?Math.max(o.maxWait*.8,o.maxWait-1e3):this.maxWaitForConnection,abort:o?.abort})}catch{return this.onRelayConnectionFailure?.(l),null}return this.onRelayConnectionSuccess?.(l),h.countWithHLL([r],{id:o?.id}).catch(()=>null)})),a=0,c;for(let l of s){if(!l||(l.count>a&&(a=l.count),!l.hll||l.hll.length!==512))continue;let h=Fs(l.hll);h&&(c=Gs(c||new Uint8Array(0),h))}return c?{count:a,hll:Ks(c)}:{count:a}}publish(t,e,n){return t.map($e).map(async(o,r,i)=>{if(i.indexOf(o)!==r)return Promise.reject("duplicate url");if(this.allowConnectingToRelay?.(o,["write",e])===!1)return Promise.reject("connection skipped by allowConnectingToRelay");let s;try{s=await this.ensureRelay(o,{connectionTimeout:this.maxWaitForConnection<(n?.maxWait||0)?Math.max(n.maxWait*.8,n.maxWait-1e3):this.maxWaitForConnection,abort:n?.abort})}catch(a){return this.onRelayConnectionFailure?.(o),Promise.reject("connection failure: "+String(a))}return s.publish(e).catch(async a=>{if(a instanceof Error&&a.message.startsWith("auth-required: ")&&n?.onauth)return await s.auth(n.onauth),s.publish(e);throw a}).then(a=>{if(this.trackRelays){let c=this.seenOn.get(e.id);c||(c=new Set,this.seenOn.set(e.id,c)),c.add(s)}return a})})}listConnectionStatus(){let t=new Map;return this.relays.forEach((e,n)=>t.set(n,e.connected)),t}destroy(){this.relays.forEach(t=>t.close()),this.relays=new Map}pruneIdleRelays(t=1e4){let e=[];for(let[n,o]of this.relays)o.idleSince&&Date.now()-o.idleSince>=t&&(this.relays.delete(n),e.push(n),o.close());return e}},Ar;try{Ar=WebSocket}catch{}var Rr=class extends Ys{constructor(t){super({verifyEvent:Os,websocketImplementation:Ar,maxWaitForConnection:3e3,...t})}};function Lr(){let t=new Rr;return{collect(e,n,o,{timeoutMs:r,signal:i}){return e.length===0||i?.aborted?Promise.resolve(!1):new Promise(s=>{let a=new Set,c=[],l=0,h=!1,u=!1,f=b=>{if(!u){u=!0,clearTimeout(m),i?.removeEventListener("abort",p);for(let y of c)y.close();s(b)}},p=()=>f(!0),m=setTimeout(()=>f(h),r);i?.addEventListener("abort",p);for(let b of e){let y=!1;l++;let P=t.subscribe([b],n,{maxWait:r,alreadyHaveEvent:_=>a.has(_),onevent:_=>{u||(a.add(_.id),h=!0,o(_))},oneose:()=>queueMicrotask(()=>{h||=!y,--l===0&&f(h)}),onclose:()=>y=!0});c.push(P)}})},subscribe(e,n,o){let r=!1,i=t.subscribe(e,n,{onevent:s=>{r||o(s)}});return()=>{r=!0,i.close()}},disconnect(e){t.close(e)}}}var Xs=/^(localhost|.*\.(local|localhost|onion)|127\..*|10\..*|192\.168\..*|169\.254\..*|172\.(1[6-9]|2\d|3[01])\..*|\[.*\])$/;function U(t,{publicOnly:e=!1}={}){let n=new Set;for(let o of t){let r;try{r=new URL(o.trim())}catch{continue}r.protocol!=="wss:"&&(e||r.protocol!=="ws:")||e&&Xs.test(r.hostname)||(r.hash="",n.add(r.pathname==="/"&&!r.search?r.origin:r.href))}return[...n]}var Js=50,Qs=200,ea=300*1e3,ta=200,na=5,oa=12,ra=4;function Ae(t,e){return e?t.created_at!==e.created_at?t.created_at>e.created_at:t.id<e.id:!0}function ia(t){let e={};try{let r=JSON.parse(t.content);r&&typeof r=="object"&&(e=r)}catch{}let n=r=>{let i=e[r];return typeof i=="string"&&i.trim()?i.trim():void 0},o=n("display_name")??n("name");return{name:o&&lt(o.replace(/\s+/g," "),ta),picture:n("picture"),nip05:n("nip05"),lud16:n("lud16"),lud06:n("lud06")}}var Re=t=>Cr(t,"read").slice(0,na),Vt=t=>Cr(t,"write").slice(0,ra),Cr=(t,e)=>U(t.tags.filter(([n,o,r])=>n==="r"&&o&&r!==e).map(([,n])=>n),{publicOnly:!0});async function Nr(t,e,n,o){let r;return await t.collect(U(n),{kinds:[10002],authors:[e]},i=>{Ae(i,r)&&(r=i)},o),r}var $t=class{#e=new Map;add(e,n){let o=this.#e.get(e)??new Set;return this.#e.set(e,o.add(n)),()=>{o.delete(n),o.size===0&&this.#e.get(e)===o&&this.#e.delete(e)}}call(e,n){for(let o of[...this.#e.get(e)??[]])o(n)}},qt=class{#e;#n=new Map;#t=new Map;#o=new $t;#c=new $t;#s=new Map;#r=new Map;#i;constructor(e){this.#e=e}get(e){return this.#n.get(e)?.profile}watch(e,n){let o=this.#o.add(e,n),r=this.get(e);return r&&n(r),o}watchRelayList(e,n){let o=this.#c.add(e,n),r=this.#t.get(e);return r&&n(r),o}load(e,n,{force:o=!1}={}){let r=this.#s.get(e);if(r)return r;if(!o&&Date.now()-(this.#r.get(e)??-1/0)<ea)return Promise.resolve();let i=this.#i??=this.#l();i.pubkeys.add(e);for(let a of n)i.relays.add(a);let s=i.settled.finally(()=>{this.#s.delete(e),this.#r.set(e,Date.now())});return this.#s.set(e,s),s}#l(){let e={pubkeys:new Set,relays:new Set,settled:Promise.resolve()};return e.settled=new Promise(n=>setTimeout(n,Js)).then(()=>(this.#i=void 0,this.#a([...e.pubkeys],U([...Rt,...e.relays])))),e}async#a(e,n){let o=new Set,r=new Set,i=[],s,a=()=>{s=void 0;let c=new Map;for(let h of e){let u=this.#t.get(h);for(let f of u?Re(u):[])n.includes(f)||o.has(`${f} ${h}`)||c.set(f,[...c.get(f)??[],h])}let l=[...c].sort((h,u)=>u[1].length-h[1].length);for(let[h,u]of l)if(!(!r.has(h)&&r.size>=oa)){r.add(h);for(let f of u)o.add(`${h} ${f}`);i.push(this.#e.collect([h],{kinds:[0,10002],authors:u},f=>this.#d(f),{timeoutMs:8e3}))}};await this.#e.collect(n,{kinds:[0,10002],authors:e},c=>{this.#d(c),c.kind===10002&&(s??=setTimeout(a,Qs))},{timeoutMs:8e3}),clearTimeout(s),a(),await Promise.all(i)}#d(e){if(e.kind===10002){if(!Ae(e,this.#t.get(e.pubkey)))return;this.#t.set(e.pubkey,e),this.#c.call(e.pubkey,e);return}if(e.kind!==0||!Ae(e,this.#n.get(e.pubkey)?.event))return;let n=ia(e);this.#n.set(e.pubkey,{event:e,profile:n}),this.#o.call(e.pubkey,n)}};var sa=39735;function qe(t,e){let n=t.trim().replace(/^nostr:/i,"");if(/^https?:/i.test(n)){if(!e)throw new N("noRecipient");return Pr("page",da(n),e)}if(/^wss?:/i.test(n)){if(!e)throw new Error("The recipient of a relay has to be looked up first");return Pr("relay",Gn(n),e)}let o=_o(n),r={label:dt(n),link:`https://njump.me/${n}`},i=[9735];switch(o.type){case"npub":case"nprofile":{let s=o.type==="npub"?o.data:o.data.pubkey,a=o.type==="npub"?[]:o.data.relays??[],c={...r,type:"profile",pubkey:s,relayHints:a};if(!e||e===s)return{...c,receiptFilter:{kinds:i,"#p":[s]}};let l=`0:${s}:`;return{...c,address:l,receiptFilter:{kinds:i,"#a":[l]}}}case"note":return{...r,type:"event",eventId:o.data,relayHints:[],receiptFilter:{kinds:i,"#e":[o.data]}};case"nevent":{let{id:s,author:a,kind:c,relays:l=[]}=o.data;return{...r,type:"event",eventId:s,pubkey:a,kind:c,relayHints:l,receiptFilter:{kinds:i,"#e":[s]}}}case"naddr":{let{kind:s,pubkey:a,identifier:c,relays:l=[]}=o.data,h=`${s}:${a}:${c}`;return{...r,type:"address",pubkey:a,address:h,kind:s,relayHints:l,receiptFilter:{kinds:i,"#a":[h]}}}default:throw new Error(`Unsupported identifier: ${o.type}`)}}function Pr(t,e,n){let o=`${sa}:${n}:${e}`;return{...Fn(e),type:t,pubkey:n,address:o,url:e,relayHints:[],receiptFilter:{kinds:[9735],"#a":[o]}}}var aa=36,ca=24,Fn=t=>{let e=t.replace(/^\w+:\/\//,""),[n]=e.split(/[/?#]/,1);return{label:Ut(n,aa,ca)+la(e.slice(n.length)),link:`https://${e}`}};function la(t){try{let e=decodeURI(t);return/[\p{C}\p{Z}]/u.test(e)?t:e}catch{return t}}function ce(t){return/^wss?:/i.test(t.trim())?{type:"relay",...Fn(Gn(t.trim()))}:qe(t,"0".repeat(64))}async function Ve(t,e){return e||!/^wss?:/i.test(t.trim())?qe(t,e):{...qe(t,await Kn(Gn(t.trim()))),isContact:!0}}async function Kn(t,e=15e3){let n;try{n=await(await fetch(t.replace(/^wss:/,"https:"),{headers:{accept:"application/nostr+json"},signal:AbortSignal.timeout(e),credentials:"omit"})).json()}catch{throw new N("relayUnreachable")}let o=n?.pubkey;if(typeof o!="string"||!/^[0-9a-f]{64}$/i.test(o))throw new N("noRelayContact");return o.toLowerCase()}function J(t){let e=qe(t);if(e.type!=="profile"||!e.pubkey)throw new Error("Not an npub");return e.pubkey}function Br(t){let e=t.match(/^39735:[0-9a-f]{64}:((?:https|wss):\/\/.+)$/)?.[1];if(e)try{return Fn(new URL(e).href.replace(/\/$/,""))}catch{return}}function Gn(t){let e=new URL(t);if(e.protocol!=="wss:"&&e.protocol!=="ws:")throw new Error("Not a relay");return`wss://${e.host}${e.pathname.replace(/\/+/g,"/").replace(/\/$/,"")}`}function da(t){let e=new URL(t);if(e.protocol!=="https:"&&e.protocol!=="http:")throw new Error("Not a web page");if(/^((m|www|mobile)\.)?(x|twitter)\.com$/.test(e.hostname)){let[,a,c]=e.pathname.match(/^\/([^/]+)\/status\/(\d+)\/?$/)??[];if(a)return`https://x.com/${a.toLowerCase()}/status/${c}`}let n=ha(e);if(n&&/^[\w-]{11}$/.test(n))return`https://www.youtube.com/watch?v=${n}`;let o=e.hostname.replace(/^(?:(?:m|mobile)\.)+/,"")+(e.port&&`:${e.port}`),r=e.pathname.replace(/\/+/g,"/").replace(/\/$/,""),i=new URLSearchParams(e.search);for(let a of[...i.keys()])/^(utm_.*|fbclid|gclid|mc_cid)$/i.test(a)&&i.delete(a);i.sort();let s=i.toString();return`https://${o}${r}${s&&`?${s}`}`}function ha({hostname:t,pathname:e,searchParams:n}){if(t==="youtu.be")return e.split("/")[1];if(/^((www|m)\.)?youtube\.com$/.test(t))return e==="/watch"?n.get("v"):e.startsWith("/shorts/")?e.split("/")[2]:void 0}var dt=t=>t.length>20?`${t.slice(0,12)}...${t.slice(-4)}`:t;var ye=class{target;event;#e;#n;#t;#o;#c;#s;#r;#i;#l;#a;#d=!1;constructor(e){this.#e=e,this.#n=e.client,this.#t=e.listener,this.#o=e.signal,this.#o.addEventListener("abort",()=>this.#c?.()),this.#a=this.#f(e.force)}async settled(){let e=await this.#a;if(!this.#l)throw new N(this.#i?"walletUnreachable":"noAddress");return{target:this.target,pubkey:e,provider:await this.#l}}retry(){return this.#d?(this.#a=this.#f(!0),!0):!this.#r||!this.#i||this.#l?!1:(this.#p(this.#r,this.#s),!0)}#f(e){this.#d=!1;let n=this.#h(e);return n.catch(o=>{this.#d=!0,this.#w(o)}),n}async#h(e){let{profiles:n,pubkey:o,relays:r}=this.#e,i=this.target=await this.#e.target,s=U(i.relayHints,{publicOnly:!0}).slice(0,3),a=U([...r,...s]);i.isContact&&!this.#o.aborted&&this.#t.onDoubt?.("contact");let c=this.#u(i,a);o&&this.#t.onDoubt&&this.#m(i,o,c);let l=o,h=a;if(!l){let f=await c,p=f?qn(f):[],[m]=p;m&&p.length===1?(l=m.pubkey,m.relay&&(h=[...a,...U([m.relay],{publicOnly:!0})])):(l=f?.pubkey??(i.type==="event"?void 0:i.pubkey),p.length>1&&!this.#o.aborted&&this.#t.onSplit?.(p.length))}if(!l)throw new N("noPost");if(this.#o.aborted)return l;this.#c?.();let u=[n.watch(l,f=>{this.#s=l,this.#r=f,this.#t.onProfile?.(f,l),this.#p(f,l)}),n.watchRelayList(l,f=>this.#t.onRelayList?.(f,l))];if(this.#c=()=>u.forEach(f=>f()),await Promise.all([c,n.load(l,h,{force:e})]),!this.#r)throw new N("noProfile");if(!Dn(this.#r))throw new N("noAddress");return l}async#m(e,n,o){let r;if(e.type==="relay"){let i=await Kn(e.url,5e3).catch(()=>{});i!==n&&(r=i?"otherAdmin":"unknownAdmin")}else if(e.type==="page")r="chosen";else if(e.type==="event"||e.pubkey!==n){let i=await o;(i?[i,...qn(i)]:[]).some(a=>a.pubkey===n)||(r="chosen")}this.#o.aborted||this.#t.onDoubt?.(r)}#p(e,n){let o=Dn(e);if(o&&o.url===this.#i&&this.#l||(this.#i=o?.url,this.#l=void 0,this.#t.onProvider(void 0,n),!o))return;let r=br(o);this.#l=r,r.then(i=>{this.#l===r&&!this.#o.aborted&&this.#t.onProvider(i,n)},i=>{this.#l===r&&(this.#l=void 0,this.#w(i))})}async#u(e,n){let{type:o,eventId:r,address:i,kind:s,pubkey:a}=e;if(o!=="event"&&o!=="address")return;let c=r?{ids:[r]}:{kinds:[s],authors:[a],"#d":[i.split(":").slice(2).join(":")]};await this.#y(n,c);let l=this.#e.pubkey,h=l&&(!this.#t.onDoubt||o==="address"&&l===a);if(this.event||!a||h||this.#o.aborted)return this.event;let u=await Nr(this.#n,a,[...Rt,...n],{timeoutMs:3e3,signal:this.#o});return await this.#y(u?Re(u).filter(f=>!n.includes(f)):[],c),this.event}async#y(e,n){let o=new AbortController,r=()=>o.abort();this.#o.addEventListener("abort",r),await this.#n.collect(e,n,i=>{Ae(i,this.event)&&(this.event=i),n.ids&&r()},{timeoutMs:n.ids?8e3:3e3,signal:o.signal}),this.#o.removeEventListener("abort",r)}#w(e){this.#o.aborted||this.#t.onError?.(e)}};var fa=100,_r=300,we=class{#e;#n;#t;#o=new Map;#c=new Map;#s=new Set;constructor(e,n,o){this.#e=e,this.#n=n,this.#t=o}watch(e,n){let o=Br(e);if(o){n({text:o.label,url:o.link});return}let r=this.#c.get(e);if(r){r.push(n);let i=this.#o.get(e);i&&n(Ir(i));return}this.#c.set(e,[n]),this.#s.size===0&&setTimeout(()=>this.#r(),fa),this.#s.add(e)}addRelays(e){let n=e.filter(r=>!this.#n.includes(r));if(n.length===0||this.#t.aborted)return;this.#n=[...this.#n,...n];let o=[...this.#c.keys()].filter(r=>!this.#o.has(r)&&!this.#s.has(r));this.#i(o,n)}#r(){let e=[...this.#s];this.#s.clear(),this.#i(e,this.#n)}#i(e,n){let o={timeoutMs:8e3,signal:this.#t},r=e.filter(s=>/^[0-9a-f]{64}$/.test(s));r.length>0&&this.#e.collect(n,{ids:r},s=>this.#l(s.id,s),o);let i=e.map(s=>s.match(/^(\d+):([0-9a-f]{64}):(.*)$/s)).filter(s=>s!==null);if(i.length>0){let s=l=>[...new Set(i.map(h=>h[l]))],a={kinds:s(1).map(Number),authors:s(2),"#d":s(3)},c=l=>this.#l(`${l.kind}:${l.pubkey}:${V(l,"d")??""}`,l);this.#e.collect(n,a,c,o)}}#l(e,n){if(!(this.#t.aborted||!Ae(n,this.#o.get(e)))){this.#o.set(e,n);for(let o of this.#c.get(e)??[])o(Ir(n))}}};function Or(t){let[e,n,...o]=t.split(":");try{return`https://njump.me/${n?fn({kind:Number(e),pubkey:n,identifier:o.join(":")}):un({id:t})}`}catch{return}}function Ir(t){let{id:e,kind:n,pubkey:o}=t,r=V(t,"d"),s=n>=3e4&&n<4e4&&r!==void 0?fn({kind:n,pubkey:o,identifier:r}):un({id:e,kind:n,author:o});return{text:pa(t),url:`https://njump.me/${s}`}}function pa(t){if(t.kind===40)try{let{name:n}=JSON.parse(t.content);if(typeof n=="string")return lt(n,_r)}catch{}let e=t.kind===1?void 0:V(t,"title")??V(t,"name")??V(t,"alt");return lt(e||t.content,_r)||`kind ${t.kind}`}var Yn;function oe(){if(!Yn){let t=Lr();Yn={client:t,profiles:new qt(t)}}return Yn}var We=`/*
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

  & > a:first-child {
    display: block;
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
  flex: 1 1 90px;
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
  flex-shrink: 0;
  margin-left: auto;
  font-size: 22px;
  font-weight: 900;
  line-height: 1.15;
  letter-spacing: -0.01em;
  white-space: nowrap;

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
`;var Hr=`:host {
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

.pay-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 8px;

  & .zap-button {
    min-height: 48px;
    border-radius: 8px;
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
`;var ba=.18,ya=.4;function zr(t){if(!t.startsWith("rgb")){let l=d("span",{hidden:!0});l.style.color=`color-mix(in srgb, ${t}, ${t})`,document.documentElement.append(l),t=getComputedStyle(l).color.replace("color(srgb",""),l.remove()}let e=t.startsWith("rgb")?255:1,[n=0,o=0,r=0,i=1]=(t.match(/[\d.]+(?:e-?\d+)?/gi)??[]).map(Number),[s,a,c]=[n,o,r].map(l=>l/e).map(l=>l<=.04045?l/12.92:((l+.055)/1.055)**2.4);return{luminance:.2126*s+.7152*a+.0722*c,alpha:i}}function wa(t){for(let e=t;e;e=e.parentElement){let{backgroundColor:n,backgroundImage:o}=getComputedStyle(e);if(o!=="none")return;let{luminance:r,alpha:i}=zr(n);if(i>.5)return r}}function je(t){let e=zr(getComputedStyle(t).color).luminance;return e<=ba?"light":e>ya||e>(wa(t)??1)?"dark":"light"}function Wt(t){let e=d("span",{class:"theme-sensor"});return e.setAttribute("aria-hidden","true"),e.addEventListener("transitionend",t),e}var Ur="http://www.w3.org/2000/svg";function ht(t,e,n=!1){let o=document.createElementNS(Ur,"svg");o.setAttribute("class",`icon ${t}`),o.setAttribute("viewBox","0 0 24 24"),o.setAttribute("aria-hidden","true");let r=document.createElementNS(Ur,"path");return r.setAttribute("d",e),r.setAttribute(n?"fill":"stroke","none"),r.setAttribute(n?"stroke":"fill","currentColor"),n&&r.setAttribute("stroke-width","2.4"),o.append(r),o}var xe=()=>ht("bolt","M13.5 1.5 4 13.6h6.2L8.8 22.5 20 9.6h-7z"),Zr=()=>ht("cross","m5 5 14 14M19 5 5 19",!0),Dr=()=>ht("arrow-left","M20 12H5m7-7-7 7 7 7",!0),$r=()=>ht("chevron-down","m5 9 7 7 7-7",!0),qr=()=>ht("arrow-turn","M5 4v11h13m-5-5 5 5-5 5",!0);var Le=(t=>(t[t.Border=-1]="Border",t[t.Data=0]="Data",t[t.Function=1]="Function",t[t.Position=2]="Position",t[t.Timing=3]="Timing",t[t.Alignment=4]="Alignment",t))(Le||{}),xa=[0,1],Wr=[1,0],jr=[2,3],Fr=[3,2],va={L:xa,M:Wr,Q:jr,H:Fr},Ea=/^\d*$/,Sa=/^[A-Z0-9 $%*+./:-]*$/,Xn="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",to=1,no=40,Vr=3,Ta=3,jt=40,ka=10,Kr=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],Gr=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],Jn=class{constructor(e,n,o,r){if(this.version=e,this.ecc=n,e<to||e>no)throw new RangeError("Version value out of range");if(r<-1||r>7)throw new RangeError("Mask value out of range");this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let a=0;a<this.size;a++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let s=this.addEccAndInterleave(o);if(this.drawCodewords(s),r===-1){let a=1e9;for(let c=0;c<8;c++){this.applyMask(c),this.drawFormatBits(c);let l=this.getPenaltyScore();l<a&&(r=c,a=l),this.applyMask(c)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,n){return e>=0&&e<this.size&&n>=0&&n<this.size&&this.modules[n][e]}drawFunctionPatterns(){for(let o=0;o<this.size;o++)this.setFunctionModule(6,o,o%2===0,Le.Timing),this.setFunctionModule(o,6,o%2===0,Le.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),n=e.length;for(let o=0;o<n;o++)for(let r=0;r<n;r++)o===0&&r===0||o===0&&r===n-1||o===n-1&&r===0||this.drawAlignmentPattern(e[o],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let n=this.ecc[1]<<3|e,o=n;for(let i=0;i<10;i++)o=o<<1^(o>>>9)*1335;let r=(n<<10|o)^21522;for(let i=0;i<=5;i++)this.setFunctionModule(8,i,fe(r,i));this.setFunctionModule(8,7,fe(r,6)),this.setFunctionModule(8,8,fe(r,7)),this.setFunctionModule(7,8,fe(r,8));for(let i=9;i<15;i++)this.setFunctionModule(14-i,8,fe(r,i));for(let i=0;i<8;i++)this.setFunctionModule(this.size-1-i,8,fe(r,i));for(let i=8;i<15;i++)this.setFunctionModule(8,this.size-15+i,fe(r,i));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let o=0;o<12;o++)e=e<<1^(e>>>11)*7973;let n=this.version<<12|e;for(let o=0;o<18;o++){let r=fe(n,o),i=this.size-11+o%3,s=Math.floor(o/3);this.setFunctionModule(i,s,r),this.setFunctionModule(s,i,r)}}drawFinderPattern(e,n){for(let o=-4;o<=4;o++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(o)),s=e+r,a=n+o;s>=0&&s<this.size&&a>=0&&a<this.size&&this.setFunctionModule(s,a,i!==2&&i!==4,Le.Position)}}drawAlignmentPattern(e,n){for(let o=-2;o<=2;o++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,n+o,Math.max(Math.abs(r),Math.abs(o))!==1,Le.Alignment)}setFunctionModule(e,n,o,r=Le.Function){this.modules[n][e]=o,this.types[n][e]=r}addEccAndInterleave(e){let n=this.version,o=this.ecc;if(e.length!==Ft(n,o))throw new RangeError("Invalid argument");let r=Gr[o[0]][n],i=Kr[o[0]][n],s=Math.floor(Qn(n)/8),a=r-s%r,c=Math.floor(s/r),l=[],h=_a(i);for(let f=0,p=0;f<r;f++){let m=e.slice(p,p+c-i+(f<a?0:1));p+=m.length;let b=Ia(m,h);f<a&&m.push(0),l.push(m.concat(b))}let u=[];for(let f=0;f<l[0].length;f++)l.forEach((p,m)=>{(f!==c-i||m>=a)&&u.push(p[f])});return u}drawCodewords(e){if(e.length!==Math.floor(Qn(this.version)/8))throw new RangeError("Invalid argument");let n=0;for(let o=this.size-1;o>=1;o-=2){o===6&&(o=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let s=o-i,c=(o+1&2)===0?this.size-1-r:r;!this.types[c][s]&&n<e.length*8&&(this.modules[c][s]=fe(e[n>>>3],7-(n&7)),n++)}}}applyMask(e){if(e<0||e>7)throw new RangeError("Mask value out of range");for(let n=0;n<this.size;n++)for(let o=0;o<this.size;o++){let r;switch(e){case 0:r=(o+n)%2===0;break;case 1:r=n%2===0;break;case 2:r=o%3===0;break;case 3:r=(o+n)%3===0;break;case 4:r=(Math.floor(o/3)+Math.floor(n/2))%2===0;break;case 5:r=o*n%2+o*n%3===0;break;case 6:r=(o*n%2+o*n%3)%2===0;break;case 7:r=((o+n)%2+o*n%3)%2===0;break;default:throw new Error("Unreachable")}!this.types[n][o]&&r&&(this.modules[n][o]=!this.modules[n][o])}}getPenaltyScore(){let e=0;for(let i=0;i<this.size;i++){let s=!1,a=0,c=[0,0,0,0,0,0,0];for(let l=0;l<this.size;l++)this.modules[i][l]===s?(a++,a===5?e+=Vr:a>5&&e++):(this.finderPenaltyAddHistory(a,c),s||(e+=this.finderPenaltyCountPatterns(c)*jt),s=this.modules[i][l],a=1);e+=this.finderPenaltyTerminateAndCount(s,a,c)*jt}for(let i=0;i<this.size;i++){let s=!1,a=0,c=[0,0,0,0,0,0,0];for(let l=0;l<this.size;l++)this.modules[l][i]===s?(a++,a===5?e+=Vr:a>5&&e++):(this.finderPenaltyAddHistory(a,c),s||(e+=this.finderPenaltyCountPatterns(c)*jt),s=this.modules[l][i],a=1);e+=this.finderPenaltyTerminateAndCount(s,a,c)*jt}for(let i=0;i<this.size-1;i++)for(let s=0;s<this.size-1;s++){let a=this.modules[i][s];a===this.modules[i][s+1]&&a===this.modules[i+1][s]&&a===this.modules[i+1][s+1]&&(e+=Ta)}let n=0;for(let i of this.modules)n=i.reduce((s,a)=>s+(a?1:0),n);let o=this.size*this.size,r=Math.ceil(Math.abs(n*20-o*10)/o)-1;return e+=r*ka,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,n=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,o=[6];for(let r=this.size-7;o.length<e;r-=n)o.splice(1,0,r);return o}}finderPenaltyCountPatterns(e){let n=e[1],o=n>0&&e[2]===n&&e[3]===n*3&&e[4]===n&&e[5]===n;return(o&&e[0]>=n*4&&e[6]>=n?1:0)+(o&&e[6]>=n*4&&e[0]>=n?1:0)}finderPenaltyTerminateAndCount(e,n,o){return e&&(this.finderPenaltyAddHistory(n,o),n=0),n+=this.size,this.finderPenaltyAddHistory(n,o),this.finderPenaltyCountPatterns(o)}finderPenaltyAddHistory(e,n){n[0]===0&&(e+=this.size),n.pop(),n.unshift(e)}};function pe(t,e,n){if(e<0||e>31||t>>>e)throw new RangeError("Value out of range");for(let o=e-1;o>=0;o--)n.push(t>>>o&1)}function fe(t,e){return(t>>>e&1)!==0}var ut=class{constructor(e,n,o){if(this.mode=e,this.numChars=n,this.bitData=o,n<0)throw new RangeError("Invalid argument");this.bitData=o.slice()}getData(){return this.bitData.slice()}},Aa=[1,10,12,14],Ra=[2,9,11,13],La=[4,8,16,16];function Yr(t,e){return t[Math.floor((e+7)/17)+1]}function Xr(t){let e=[];for(let n of t)pe(n,8,e);return new ut(La,t.length,e)}function Ca(t){if(!Jr(t))throw new RangeError("String contains non-numeric characters");let e=[];for(let n=0;n<t.length;){let o=Math.min(t.length-n,3);pe(Number.parseInt(t.substring(n,n+o),10),o*3+1,e),n+=o}return new ut(Aa,t.length,e)}function Na(t){if(!Qr(t))throw new RangeError("String contains unencodable characters in alphanumeric mode");let e=[],n;for(n=0;n+2<=t.length;n+=2){let o=Xn.indexOf(t.charAt(n))*45;o+=Xn.indexOf(t.charAt(n+1)),pe(o,11,e)}return n<t.length&&pe(Xn.indexOf(t.charAt(n)),6,e),new ut(Ra,t.length,e)}function Pa(t){return t===""?[]:Jr(t)?[Ca(t)]:Qr(t)?[Na(t)]:[Xr(Ma(t))]}function Jr(t){return Ea.test(t)}function Qr(t){return Sa.test(t)}function Ba(t,e){let n=0;for(let o of t){let r=Yr(o.mode,e);if(o.numChars>=1<<r)return Number.POSITIVE_INFINITY;n+=4+r+o.bitData.length}return n}function Ma(t){t=encodeURI(t);let e=[];for(let n=0;n<t.length;n++)t.charAt(n)!=="%"?e.push(t.charCodeAt(n)):(e.push(Number.parseInt(t.substring(n+1,n+3),16)),n+=2);return e}function Qn(t){if(t<to||t>no)throw new RangeError("Version number out of range");let e=(16*t+128)*t+64;if(t>=2){let n=Math.floor(t/7)+2;e-=(25*n-10)*n-55,t>=7&&(e-=36)}return e}function Ft(t,e){return Math.floor(Qn(t)/8)-Kr[e[0]][t]*Gr[e[0]][t]}function _a(t){if(t<1||t>255)throw new RangeError("Degree out of range");let e=[];for(let o=0;o<t-1;o++)e.push(0);e.push(1);let n=1;for(let o=0;o<t;o++){for(let r=0;r<e.length;r++)e[r]=eo(e[r],n),r+1<e.length&&(e[r]^=e[r+1]);n=eo(n,2)}return e}function Ia(t,e){let n=e.map(o=>0);for(let o of t){let r=o^n.shift();n.push(0),e.forEach((i,s)=>n[s]^=eo(i,r))}return n}function eo(t,e){if(t>>>8||e>>>8)throw new RangeError("Byte out of range");let n=0;for(let o=7;o>=0;o--)n=n<<1^(n>>>7)*285,n^=(e>>>o&1)*t;return n}function Oa(t,e,n=1,o=40,r=-1,i=!0){if(!(to<=n&&n<=o&&o<=no)||r<-1||r>7)throw new RangeError("Invalid value");let s,a;for(s=n;;s++){let u=Ft(s,e)*8,f=Ba(t,s);if(f<=u){a=f;break}if(s>=o)throw new RangeError("Data too long")}for(let u of[Wr,jr,Fr])i&&a<=Ft(s,u)*8&&(e=u);let c=[];for(let u of t){pe(u.mode[0],4,c),pe(u.numChars,Yr(u.mode,s),c);for(let f of u.getData())c.push(f)}let l=Ft(s,e)*8;pe(0,Math.min(4,l-c.length),c),pe(0,(8-c.length%8)%8,c);for(let u=236;c.length<l;u^=253)pe(u,8,c);let h=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((u,f)=>h[f>>>3]|=u<<7-(f&7)),new Jn(s,e,h,r)}function ei(t,e){let{ecc:n="L",boostEcc:o=!1,minVersion:r=1,maxVersion:i=40,maskPattern:s=-1,border:a=1}=e||{},c=typeof t=="string"?Pa(t):Array.isArray(t)?[Xr(t)]:void 0;if(!c)throw new Error(`uqr only supports encoding string and binary data, but got: ${typeof t}`);let l=Oa(c,va[n],r,i,s,o),h=Ha({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},a);return e?.invert&&(h.data=h.data.map(u=>u.map(f=>!f))),e?.onEncoded?.(h),h}function Ha(t,e=1){if(!e)return t;let{size:n}=t,o=n+e*2;t.size=o,t.data.forEach(i=>{for(let s=0;s<e;s++)i.unshift(!1),i.push(!1)});for(let i=0;i<e;i++)t.data.unshift(Array.from({length:o},s=>!1)),t.data.push(Array.from({length:o},s=>!1));let r=Le.Border;t.types.forEach(i=>{for(let s=0;s<e;s++)i.unshift(r),i.push(r)});for(let i=0;i<e;i++)t.types.unshift(Array.from({length:o},s=>r)),t.types.push(Array.from({length:o},s=>r));return t}function Kt(t){let{data:e,size:n}=ei(t,{border:2}),o=e.flatMap((a,c)=>a.map((l,h)=>l?`M${h} ${c}h1v1h-1z`:"")).join(""),r="http://www.w3.org/2000/svg",i=document.createElementNS(r,"svg");i.setAttribute("viewBox",`0 0 ${n} ${n}`),i.setAttribute("shape-rendering","crispEdges");let s=document.createElementNS(r,"path");return s.setAttribute("d",o),i.append(s),i}var ti="anyzap.wallet",Gt=class{#e=d("span",{class:"number"});#n=d("div",{class:"payee"});#t=d("div",{},this.#n,d("div",{class:"amount"},this.#e,d("small",{}," sats")));#o=d("div",{class:"qr",onclick:()=>this.#p()});#c=d("button",{type:"button",class:"secondary-button",onclick:()=>this.#p()});#s=d("button",{type:"button",class:"secondary-button",onclick:()=>this.#u()});#r=d("select",{name:"wallet"});#i=d("a",{class:"zap-button"});#l=d("p",{class:"status",role:"status"});#a;#d;#f;#h;element=d("div",{class:"invoice-view"},this.#t,this.#o,this.#l,d("div",{class:"pay-row"},this.#r,this.#i),this.#c,this.#s);constructor(e,n,o){this.#a=e,this.#d=n,this.#f=o,this.#o.setAttribute("aria-hidden","true"),this.#s.textContent=e.browserWallet,this.#i.textContent=e.openWallet;let r=[[e.defaultWallet,Oo],...Ho];this.#r.append(...r.map(([s,a])=>d("option",{value:a},s))),this.#r.setAttribute("aria-label",e.wallet);let i=za(ti);r.some(([,s])=>s===i)&&(this.#r.value=i),this.#r.addEventListener("change",()=>this.#m()),this.#i.addEventListener("click",()=>Ua(ti,this.#r.value))}show(e){this.#h=e;let n=e.msats/1e3;this.#e.textContent=q(n),this.#t.className=["card due",...Me(n,this.#d)].join(" "),this.#n.textContent=this.#a.payTo(e.payee),this.#o.replaceChildren(Kt(`lightning:${e.bolt11}`.toUpperCase())),this.#c.textContent=this.#a.copy,this.#l.textContent=this.#a.waiting,this.#s.hidden=!window.webln,this.#m(),window.webln&&this.#u()}clear(){this.#h=void 0}#m(){this.#i.href=this.#r.value+(this.#h?.bolt11??""),this.#i.target=this.#r.value.startsWith("https:")?"_blank":"",this.#i.rel="noopener noreferrer"}async#p(){if(this.#h){try{await navigator.clipboard.writeText(this.#h.bolt11),this.#c.textContent=this.#a.copied}catch{this.#c.textContent=this.#a.copyFailed}setTimeout(()=>this.#c.textContent=this.#a.copy,2e3)}}async#u(){let{webln:e}=window,n=this.#h;if(!(!e||!n||this.#s.disabled)){this.#s.disabled=!0;try{if(await e.enable(),n!==this.#h)return;await e.sendPayment(n.bolt11),n===this.#h&&this.#f()}catch{n===this.#h&&(this.#l.textContent=this.#a.browserWalletFailed)}finally{this.#s.disabled=!1}}}};function za(t){try{return localStorage.getItem(t)}catch{return null}}function Ua(t,e){try{localStorage.setItem(t,e)}catch{}}var Za=/^(?:([\w.+-]+)@)?([\w_-]+(\.[\w_-]+)+)$/;var ni;try{ni=fetch}catch{}async function oi(t){let e=t.match(Za);if(!e)return null;let[,n="_",o]=e;try{let r=`https://${o}/.well-known/nostr.json?name=${n}`,i=await ni(r,{redirect:"manual"});if(i.status!==200)throw Error("Wrong response code");let s=await i.json(),a=s.names[n];return a?{pubkey:a,relays:s.relays?.[a]}:null}catch{return null}}var ft='data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path fill="%23b9bcc2" d="M0 0h48v48H0z"/><circle cx="24" cy="19" r="8" fill="%23fff"/><path d="M8 48c0-13 8-19 16-19s16 6 16 19z" fill="%23fff"/></svg>%0A';function me(t){let e=d("img",{class:"avatar",src:ft,alt:"",width:t,height:t,loading:"lazy",referrerPolicy:"no-referrer"});return e.addEventListener("error",()=>{e.src!==ft&&(e.src=ft)}),e}function ve(t,e){t.src=wt(e)??ft}var Fe=class{receipt;element;#e;#n;constructor(e,n){this.receipt=e,this.#e=n;let{sender:o,comment:r,msats:i,createdAt:s}=e,{text:a,language:c}=n,l=me(44),h=o?$a(ri(o),l):l,u=d(o?"a":"span",{class:"sender-name"}),f=d("span",{class:"sender-id"});o?(h.tabIndex=-1,h.setAttribute("aria-hidden","true"),Object.assign(u,{href:ri(o),target:"_blank",rel:"noopener noreferrer"}),this.#o(o,l,u,f)):u.textContent=a.anonymousSender;let p=new Date(s*1e3),m=d("time",{dateTime:p.toISOString(),title:p.toLocaleString()},mo(s,c));this.#n=d("span",{class:"unverified",title:a.unverifiedHint,hidden:!0},a.unverified),this.element=d("li",{class:"card"},d("div",{class:"card-top"},h,d("div",{class:"sender"},u,d("div",{class:"sender-details"},m,this.#n,f)),d("div",{class:"amount"},d("span",{class:"number"},q(Math.floor(i/1e3))),d("small",{}," sats"))),r?d("p",{class:"comment"},r):void 0,this.#t())}setVerified(e){this.#n.hidden=e!==!1,this.element.className=["card",...e?Me(this.receipt.msats/1e3,this.#e.amountColors):[],...e===!1?["is-unverified"]:[]].join(" ")}#t(){let{references:e,text:n}=this.#e,o=this.receipt.zappedAddress??this.receipt.zappedEventId;if(!e||!o)return;let r=d("span",{},n.openPost),i=d("a",{class:"reference",target:"_blank",rel:"noopener noreferrer"},qr(),r),s=({text:c,url:l})=>{i.href=l,r.textContent=c},a=Or(o);return a&&(i.href=a),e.watch(o,s),i}#o(e,n,o,r){let{profiles:i,relays:s,signal:a,text:c,checkNames:l}=this.#e;o.classList.add("skeleton"),o.textContent="...";let h=p=>{o.classList.remove("skeleton"),o.textContent=p??c.nameless,o.title=p??"",p||(r.textContent=dt(W(e)))},u,f=i.watch(e,p=>{r.textContent="",h(p.name),ve(n,p.picture);let{nip05:m}=p;u=m,l&&qa(m,e).then(b=>{b&&m===u&&(r.textContent=b)})});a.addEventListener("abort",f),i.load(e,s).then(()=>{i.get(e)||h(void 0)})}},ri=t=>`https://njump.me/${Io({pubkey:t})}`;function $a(t,e){return d("a",{href:t,target:"_blank",rel:"noopener noreferrer"},e)}async function qa(t,e){return t&&(await oi(t).catch(()=>null))?.pubkey===e?t.replace(/^_@/,"@"):void 0}var Yt=class{#e;#n=[];#t=d("li",{class:"list-end"});#o;#c;#s="";#r=!1;#i=!1;element=d("ul",{class:"cards dialog-list",tabIndex:0},this.#t);constructor(e){this.#e=e,this.element.setAttribute("aria-label",e.text.received),this.element.setAttribute("role","list"),this.#o=new IntersectionObserver(n=>{n.some(o=>o.isIntersecting)&&this.#a()},{root:this.element,rootMargin:"400px"}),e.signal.addEventListener("abort",()=>this.#o.disconnect())}start(){this.#a()}resume(){this.#r?this.#i=!0:this.#a()}add(e){let n=new Fe(e,this.#e),o=this.#n.findIndex(({receipt:r})=>r.createdAt<e.createdAt);o===-1&&(o=this.#n.length),this.element.insertBefore(n.element,this.#n[o]?.element??this.#t),this.#n.splice(o,0,n),this.#l(n),this.#t.classList.contains("empty")&&this.#d("nothing")}setPayee(e){this.#c=e,this.#n.forEach(n=>this.#l(n))}#l(e){let n=this.#c;e.setVerified(n===void 0?void 0:n!==null&&Zt(e.receipt,n))}highlight(e){let n=this.#n.find(({receipt:{id:o}})=>o===e.id);n&&(n.element.classList.add("just-arrived"),n.element.scrollIntoView({block:"nearest"}))}async#a(){if(this.#r)return;this.#r=!0,this.#i=!1,this.#o.unobserve(this.#t),this.#d("loading");let e=await this.#e.feed.loadMore().catch(n=>(this.#s=he(n,this.#e.text),"failed"));if(this.#r=!1,!this.#e.signal.aborted){if(this.#i)return this.#a();e==="more"?this.#o.observe(this.#t):e==="unreachable"?this.#d("unreachable"):e==="failed"?this.#d("failed"):this.#d(this.#n.length===0?"empty":"nothing")}}#d(e){let{text:n}=this.#e;this.#t.className=`list-end ${e}`,this.#t.hidden=e==="nothing";let o={loading:[d("div",{class:"loading-spinner",role:"img",label:n.loading})],nothing:[],failed:[d("div",{role:"alert"},this.#s)],empty:n.empty.map(r=>d("div",{},r)),unreachable:[d("div",{role:"alert"},n.unreachable),d("button",{type:"button",class:"secondary-button",onclick:()=>{this.#a()}},n.retry)]};this.#t.replaceChildren(...o[e])}};var Xt=class{#e;#n=d("span",{});input=d("input",{type:"text",name:"amount",inputMode:"numeric",autocomplete:"off",maxLength:14});element;constructor(e,n){this.#e=n;let{input:o}=this;o.setAttribute("aria-label",e),this.#n.setAttribute("aria-hidden","true"),this.element=d("label",{class:"sats"},d("span",{class:"typed"},this.#n,o),d("small",{},"sats")),o.addEventListener("input",r=>{r.isComposing||this.#t(),this.#o(),n()}),o.addEventListener("compositionend",()=>{this.#t(),this.#o(),n()})}get sats(){return fo(this.input.value)}set sats(e){this.input.value=q(e),this.#o(),this.#e()}#t(){let{input:e}=this,{sats:n}=this;if(Number.isNaN(n))return;let o=(e.value.slice(e.selectionEnd??e.value.length).normalize("NFKC").match(/\d/g)??[]).length,r=q(n);if(r===e.value)return;let i=r.length;for(let s=o;s>0&&i>0;i--)/\d/.test(r[i-1])&&s--;e.value=r,e.setSelectionRange(i,i)}#o(){this.#n.textContent=this.input.value,this.element.classList.toggle("is-long",this.input.value.length>7)}};var Va=8;function Wa(t){let e=j.findIndex(r=>t<r);if(e===0)return 0;if(e===-1)return j.length-1;let[n,o]=[j[e-1],j[e]];return e-1+Math.log(t/n)/Math.log(o/n)}var ja=t=>t>=1e3?`${t/1e3}k`:String(t),Jt=class{#e;#n;#t;#o=d("span",{class:"knob"});element;constructor(e,n,o){this.#e=o,this.#n=n,this.#t=j.map(r=>{let i=d("input",{type:"radio",name:"scale",value:String(r),label:`${q(r)} sats`});return i.addEventListener("change",()=>o(r)),i}),this.element=d("fieldset",{class:"scale"},d("legend",{class:"said"},e),...this.#t.map((r,i)=>d("label",{class:`stop ${this.#c(j[i])}`},r,d("span",{},ja(j[i])))),this.#o),this.#s()}show(e){this.#t.forEach((n,o)=>n.checked=j[o]===e),this.#o.hidden=!(e>0),!this.#o.hidden&&(this.#o.className=`knob ${this.#c(e)}`,this.#o.style.setProperty("--at",String(Wa(e))))}#c(e){return this.#n&&it.find(([n])=>e>=n)?.[1]||""}#s(){let{element:e}=this,n,o=!1;e.addEventListener("pointerdown",r=>{n=r.isPrimary&&r.button===0?r.clientX:void 0,o=!1}),e.addEventListener("pointermove",r=>{if(n===void 0||!r.isPrimary)return;if(r.buttons===0)return void(n=void 0);if(!o&&Math.abs(r.clientX-n)<Va)return;o=!0,e.setPointerCapture(r.pointerId);let{left:i,width:s}=e.getBoundingClientRect(),a=Math.floor((r.clientX-i)/s*j.length),c=j[Math.min(Math.max(a,0),j.length-1)];this.#t[j.indexOf(c)].checked||this.#e(c)});for(let r of["pointerup","pointercancel"])e.addEventListener(r,()=>{n=void 0,setTimeout(()=>o=!1)});e.addEventListener("click",r=>{o&&r.detail>0&&r.preventDefault()},{capture:!0})}};var Qt=class{#e;#n;#t=me(40);#o=d("a",{class:"recipient-name skeleton",target:"_blank",rel:"noopener noreferrer"},"...");#c=d("div",{class:"recipient-address"});recipient;#s=d("b");#r;#i=d("textarea",{class:"comment",name:"comment",rows:2,maxLength:300});#l;#a;#d=d("input",{type:"checkbox",name:"anonymous"});#f=d("label",{class:"check",hidden:!0},this.#d);#h=d("input",{type:"checkbox",name:"confirm"});#m=d("div",{class:"consent",hidden:!0});#p;#u=d("p",{class:"error",role:"alert"});#y=d("span");#w=d("button",{type:"submit",class:"zap-button wide",disabled:!0},xe(),this.#y);#E=d("p",{hidden:!0});#k=d("p",{hidden:!0});#v=d("p",{role:"status"});#N;#R=!1;#b;#g=!1;#S=!1;#T=!1;element;constructor(e){this.#e=e;let n=this.#n=e.text;this.recipient=d("div",{class:"recipient"},this.#t,d("div",{},d("small",{},n.sendTo),this.#o,this.#c)),this.#r=new Xt(n.amount,()=>this.#C()),this.#a=new Jt(n.pickAmount,e.amountColors,o=>{this.#T=!0,this.#r.sats=o}),this.#i.placeholder=n.comment,this.#i.setAttribute("aria-label",n.comment),this.#l=d("div",{class:"card draft"},d("div",{class:"card-top"},d("div",{class:"you"},me(36),d("div",{},this.#s,d("span",{},n.preview))),this.#r.element),this.#i),this.#f.append(n.anonymous),this.#d.checked=e.anonymous,this.#d.addEventListener("change",()=>this.#C()),this.#h.addEventListener("change",()=>this.#C()),this.#i.addEventListener("input",()=>this.#B()),this.#p=d("div",{class:"fields"},this.#l,this.#a.element,this.#f,this.#m),this.element=d("form",{class:"send-view",noValidate:!0},e.about,this.#p,this.#u,this.#w,d("div",{class:"fine"},this.#k,this.#E,this.#v)),this.element.addEventListener("input",()=>this.#T=!0),this.element.addEventListener("submit",o=>{o.preventDefault(),this.#L()}),this.#r.sats=mn,this.refresh()}async#L(){if(this.#w.disabled)return;let e=this.#x();e&&(this.#g=!0,this.#u.textContent="",this.#C(),await this.#e.onSubmit(e),this.#g=!1,this.#C(),this.#u.textContent&&this.#w.focus())}refresh(){let e=!!window.nostr;e===this.#S||this.#g||(this.#S=e,e&&this.#T&&(this.#d.checked=!0),this.#f.hidden=!e,this.#C())}reset(){this.#r.sats=mn,this.#i.value="",this.#i.style.height="",this.#T=!1}setProfile(e,n){this.#o.href=`https://njump.me/${n}`,this.#o.classList.remove("skeleton"),this.#o.textContent=e.name??this.#n.nameless,this.#o.title=e.name??"",ve(this.#t,e.picture)}setProvider(e){this.#b=e,this.#c.textContent=e?.label??"",e&&(this.#u.textContent=""),this.#C()}showSplit(e){this.#k.textContent=this.#n.split(e),this.#k.hidden=!1}awaitCheck(){this.#R=!0,this.#C()}setDoubt(e){let{doubts:n,confirmContact:o}=this.#n;this.#R=!1,e!==this.#N&&(this.#h.checked=!1),this.#N=e;let r=e==="chosen";if(this.#E.hidden=!r,this.#E.textContent=r?n.chosen:"",this.#m.hidden=!e||r,e&&!r){let i=d("label",{class:"check"},this.#h,o);this.#m.replaceChildren(d("p",{},n[e]),i)}this.#C()}focus(){return window.matchMedia("(hover: hover) and (pointer: fine)").matches?(this.#r.input.select(),this.#r.input.focus(),!0):!1}showError(e){this.#o.classList.remove("skeleton"),this.#o.textContent==="..."&&(this.#o.textContent=""),this.#u.textContent=e}clearError(){this.#u.textContent=""}#x(){let{sats:e}=this.#r,{minMsats:n,maxMsats:o}=this.#b??{minMsats:1e3,maxMsats:1/0};if(!Number.isInteger(e)||!Number.isSafeInteger(e*1e3)||e<1){this.showError(this.#n.wholeSats);return}if(e*1e3<n||e*1e3>o){let r=q(Math.ceil(n/1e3)),i=q(Math.floor(o/1e3));this.showError(this.#n.range(r,i));return}return{msats:e*1e3,comment:this.#i.value.trim(),anonymous:this.#A}}get#A(){return!this.#S||this.#d.checked}#B(){this.#i.clientWidth!==0&&(this.#i.style.height="auto",this.#i.style.height=`${this.#i.scrollHeight}px`)}#C(){let{sats:e}=this.#r;this.#a.show(e),this.#l.className=["card draft",...Me(e,this.#e.amountColors)].join(" "),this.#B();let n=!this.#m.hidden&&!this.#h.checked;this.#w.disabled=this.#g||!this.#b||this.#R||n,this.#w.classList.toggle("busy",this.#g),this.#p.inert=this.#g;let{gettingInvoice:o,checkingRecipient:r,zapAmount:i,zap:s,publicNamed:a,publicAnonymous:c,noExtension:l}=this.#n;this.#s.textContent=this.#A?this.#n.anonymousSender:this.#n.you;let h=this.#A?c:a,u=this.#S?h:`${l} ${h}`;this.#v.textContent!==u&&(this.#v.textContent=u);let f=e>0?i(q(e)):s,p=this.#R&&this.#b!==void 0;this.#y.textContent=this.#g?o:p?r:f}};var en={isShownByPage:!1},Ke=class{#e=new AbortController;#n=d("div");#t;#o=d("button",{type:"button",class:"back-button"},Dr());#c=d("button",{type:"button",class:"zap-button wide"},xe());#s=d("h2",{id:"title"});#r=d("p",{class:"notice",role:"status"});#i;#l;#a;#d;#f;#h;#m;#p;#u;#y;#w;#E;#k;#v=0;constructor(e,{place:n=document.body,onReceipt:o}={}){let{client:r,profiles:i}=oe(),{signal:s}=this.#e,a=Ue(e.lang),c=this.#a=X(a),l=e.to?J(e.to):void 0,h=ce(e.target),u=Ve(e.target,l),f=U(e.relays??[]);this.#d=f.length>0?f:G,this.#f=Promise.resolve(this.#d);let p=e.amountColors??!0;this.#h=new Ze(r,u,this.#d,y=>{this.#L(y),o?.(y)});let m=h.type==="profile"?new we(r,this.#d,s):void 0;this.#p=new Yt({feed:this.#h,profiles:i,relays:this.#d,references:m,checkNames:!0,amountColors:p,text:c,language:a,signal:s}),this.#u=new Qt({text:c,anonymous:e.anonymous??!1,amountColors:p,about:this.#N(e.heading,h,l!==void 0),onSubmit:y=>this.#T(y)}),l&&this.#u.awaitCheck(),this.#y=new Gt(c,p,()=>{this.#b("list"),this.#u.reset(),this.#g(c.sent),this.#x()}),this.#m=new ye({client:r,profiles:i,target:u,pubkey:l,relays:this.#d,force:!0,signal:s,listener:{onProfile:(y,P)=>this.#u.setProfile(y,W(P)),onProvider:(y,P)=>{this.#u.setProvider(y),this.#p.setPayee(y&&{pubkey:P,signer:y.nostrPubkey})},onRelayList:(y,P)=>{if(f.length>0)return;let _=Vt(y);this.#f=Tr(r,P,_,s),this.#h.addRelays(_)&&this.#p.resume(),m?.addRelays(Re(y))},onSplit:y=>this.#u.showSplit(y),onDoubt:y=>this.#u.setDoubt(y==="chosen"&&en.isShownByPage?void 0:y),onError:y=>{this.#u.showError(he(y,c)),this.#u.setProvider(void 0),this.#p.setPayee(null)}}}),this.#i={list:d("div",{class:"view"},this.#p.element,d("div",{class:"footer"},this.#c)),send:d("div",{class:"view"},this.#u.element),invoice:d("div",{class:"view"},this.#y.element)};for(let y of Object.values(this.#i))y.tabIndex=-1;let b=c.titleTo(h.label);this.#l={list:{title:e.heading?.trim()||c.received,below:d("p",{class:"zapped"},ii(h))},send:{title:b,isHidden:!0,below:this.#u.recipient},invoice:{title:c.payment,below:d("p",{class:"zapped"},b)}},this.#t=this.#R(e.theme??je(n),a),Pe(this.#t,e.color),this.#b(e.view??"list"),this.#E=setInterval(()=>this.#u.refresh(),300),document.body.append(this.#n),this.#t.showModal(),this.#x(),this.#p.start(),this.#h.listen()}close(){this.#t.close()}#N(e,n,o){let r=e?.trim(),i=n.type==="profile"&&!o;if(!(!r&&i))return d("div",{class:"about"},r?d("strong",{},r):void 0,i?void 0:d("p",{class:"zapped"},ii(n,this.#a.titleTo(n.label))))}#R(e,n){let o=d("button",{type:"button",class:"close-button",label:this.#a.close},Zr());this.#o.setAttribute("aria-label",this.#a.back),this.#c.append(this.#a.zap);let r=d("dialog",{class:`look dialog ${e}`,lang:n},d("header",{},this.#o,d("div",{class:"heading"},this.#s,...Object.values(this.#l).map(({below:l})=>l)),o),this.#r,...Object.values(this.#i));r.setAttribute("aria-labelledby","title"),this.#n.attachShadow({mode:"open"}).append(d("style",{},We+Hr),r);let{signal:i}=this.#e;o.addEventListener("click",()=>this.close()),this.#o.addEventListener("click",()=>{this.#v++,this.#b(this.#i.invoice.hidden?"list":"send"),this.#x()}),this.#c.addEventListener("click",()=>{this.#m.retry()&&this.#u.clearError(),this.#b("send"),this.#x()});let s=performance.now(),a=!1;r.addEventListener("pointerdown",l=>{a=l.target===r&&performance.now()-s>500}),r.addEventListener("click",l=>{l.target===r&&a&&this.close()}),r.addEventListener("close",()=>this.#A()),window.addEventListener("popstate",()=>this.close(),{signal:i});let c=0;return document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?c=Date.now():this.#h.listen({reconnect:Date.now()-c>3e3})},{signal:i}),r}#b(e){for(let[r,i]of Object.entries(this.#i))i.hidden=r!==e;for(let[r,{below:i}]of Object.entries(this.#l))i.hidden=r!==e;let{title:n,isHidden:o}=this.#l[e];this.#s.textContent=n,this.#s.className=`dialog-title${o?" said":""}`,this.#t.classList.toggle("is-list",e==="list"),this.#o.hidden=e==="list",e!=="list"&&this.#g(""),e!=="invoice"&&this.#y.clear()}#g(e){this.#r.textContent=e}#S(e){this.#w=e,clearInterval(this.#k),this.#h.expectFrom(e?.recipient),e&&(this.#k=setInterval(()=>this.#h.listen(),1e4))}async#T({msats:e,comment:n,anonymous:o}){let r=++this.#v,i=()=>r!==this.#v||this.#e.signal.aborted;try{let{target:s,pubkey:a,provider:c}=await this.#m.settled(),l=await this.#f;if(i())return;let h=xr({target:s,recipient:a,kind:this.#m.event?.kind??s.kind,msats:e,comment:n,relays:l,lnurl:c.lnurl}),u=o?vr(h):await Er(h);if(i())return;let f=await yr(c,u,e);if(i())return;this.#S({bolt11:f.toLowerCase(),providerKey:c.nostrPubkey,recipient:a}),this.#b("invoice"),this.#y.show({bolt11:f,msats:e,payee:c.label}),this.#x()}catch(s){i()||this.#u.showError(he(s,this.#a))}}#L(e){this.#p.add(e);let n=this.#w;!n||e.invoice!==n.bolt11||e.signer!==n.providerKey||(this.#S(void 0),this.#b("list"),this.#u.reset(),this.#g(this.#a.arrived),this.#p.highlight(e),this.#x())}#x(){!this.#i.send.hidden&&this.#u.focus()||(this.#i.list.hidden?Object.values(this.#i).find(e=>!e.hidden)?.focus():this.#p.element.focus())}#A(){clearInterval(this.#k),clearInterval(this.#E),this.#y.clear(),this.#e.abort(),this.#h.close(),this.#n.remove()}};function ii({label:t,link:e},n=t){return d("a",{href:e,target:"_blank",rel:"noopener noreferrer",title:t},n)}var tn=`/* The widget in somebody else's page. It takes that page's font and text color. */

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

.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  height: auto;
  min-height: 110px;
  padding: 12px 16px;
  border-radius: 6px;
  background: var(--plain);
  font-weight: 700;
  text-align: center;
  overflow-wrap: anywhere;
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
`;var Ge=class{#e;#n=new Map;#t=d("ul",{class:"cards",hidden:!0});#o=d("div",{class:"waiting"},d("span"),d("span"));#c=d("p",{hidden:!0});#s=d("span");#r=$r();#i=d("button",{type:"button",class:"more",hidden:!0,onclick:()=>this.#m()},this.#s,this.#r);#l;#a=d("p",{class:"said",role:"status"});element;#d=5;#f;#h;constructor(e){this.#e=e;let{text:n}=e.card;this.#t.setAttribute("aria-label",n.received),this.#t.setAttribute("role","list"),this.#l=d("button",{type:"button",class:"more quiet",hidden:!0,onclick:()=>e.onOpen()},n.openUnverified),this.element=d("div",{},this.#t,this.#o,d("div",{class:"list-foot"},this.#c,this.#i,this.#l),this.#a)}get limit(){return this.#d}update(e){this.#f=e;let{text:n}=this.#e.card,{verified:o,hasUnverified:r,state:i,failure:s}=e,a=o.slice(0,this.#d);this.#p(a);let c=i==="unreachable"||i==="failed",l=i==="unreachable"?n.unreachable:i==="failed"?s:"";if(this.#t.hidden=a.length===0,this.#o.hidden=a.length>0,i==="loading")this.#o.className="waiting",this.#o.replaceChildren(d("span"),d("span"));else{this.#o.className="empty";let m=c?[l]:r?[n.noneVerified]:n.empty;this.#o.replaceChildren(...a.length>0?[]:m.map(b=>d("div",{},b)))}this.#c.hidden=!c||a.length===0,this.#c.textContent=this.#c.hidden?"":l;let h=i==="loading",u=this.#i.matches(":focus"),f=i==="unreachable";if(h||(this.#i.hidden=!(f||i==="more"||o.length>a.length)),this.#i.setAttribute("aria-disabled",String(h)),this.#s.textContent=h?n.loading:f?n.retry:n.more,this.#r.toggleAttribute("hidden",h||f),this.#l.hidden=!r||!this.#i.hidden&&a.length>0,h||this.#h===void 0)return;let p=this.#t.children[this.#h];this.#h=void 0,this.#a.textContent=n.showing(a.length),u&&this.#i.hidden&&(p?.querySelector("a")??this.#l).focus()}#m(){let e=this.#f;if(!e||e.state==="loading")return;this.#h=this.#t.childElementCount;let{verified:n,state:o}=e;if(o==="unreachable")return this.#e.onMore();this.#d=Math.min(this.#d,n.length)+10,n.length>this.#d||o==="end"?this.update(e):this.#e.onMore()}#p(e){let n=e.map(o=>this.#n.get(o.id)??this.#u(o));for(let[o,{element:r}]of n.entries()){let i=this.#t.children[o];i!==r&&this.#t.insertBefore(r,i??null)}for(;this.#t.childElementCount>n.length;)this.#t.lastElementChild.remove()}#u(e){let n=new Fe(e,this.#e.card);return n.setVerified(!0),this.#n.set(e.id,n),n}};var Ye=class{limit=10;element;#e;#n=new Map;constructor(e,n){this.#e=e,this.element=d("button",{type:"button",class:"supporters",hidden:!0,onclick:n})}update({verified:e}){this.element.replaceChildren(...e.slice(0,this.limit).map(n=>this.#t(n)),d("span",{class:"said"},this.#e.text.openList)),this.element.hidden=e.length===0}#t({id:e,sender:n,msats:o}){let r=this.#n.get(e);if(r)return r;let{profiles:i,relays:s,amountColors:a,text:c,signal:l}=this.#e,h=me(24),u=a&&it.find(([m])=>o/1e3>=m)?.[1],f=d("span",{class:`chip ${u||""}`},h,po(o),d("span",{class:"said"}," sats")),p=m=>{h.alt=m,f.title=m};if(p(n?c.nameless:c.anonymousSender),n){let m=i.watch(n,b=>{p(b.name??c.nameless),ve(h,b.picture)});l.addEventListener("abort",m),i.load(n,s)}return this.#n.set(e,f),f}};function si(){customElements.get(ie)||customElements.define(ie,class extends HTMLElement{static observedAttributes=go;#e;#n=!1;connectedCallback(){this.#t()}open(t){return this.#n&&this.#o(),this.#e?.open(t)}disconnectedCallback(){this.#t()}attributeChangedCallback(){this.#t()}#t(){this.#n||(this.#n=!0,queueMicrotask(()=>{this.#n&&this.#o()}))}#o(){if(this.#n=!1,this.#e?.close(),this.#e=void 0,!!this.isConnected)try{let t=this.shadowRoot??this.attachShadow({mode:"open"});this.#e=new oo(this,t,xt(this))}catch(t){console.error("[anyzap]",t)}}})}var oo=class{#e;#n;#t;#o;#c=new AbortController;#s;#r;#i;#l;#a;#d=[];#f;#h=()=>{};#m=new Promise(e=>this.#h=e);#p="loading";#u="";#y=!1;#w;#E=!1;constructor(e,n,o){this.#e=e,this.#n=o,this.#t=Ue(o.lang);let r=this.#o=X(this.#t),i=U(o.relays??[]);this.#i=i.length>0,this.#r=this.#i?i:G;let s=e.getAttribute("show"),a=s==="row",c=this.#v(a?r.zapShort:r.zap,s==="button"?o.view:"send"),l=()=>{this.open("list")},h=d("div",{lang:this.#t});s==="button"?h.append(c):a?(this.#s=new Ye(this.#N(),l),h.append(d("div",{class:"row"},this.#s.element,c))):(this.#s=new Ge({card:this.#N(),onMore:()=>{this.#S()},onOpen:l}),h.append(d("div",{class:"list-head"},d("strong",{},r.received),c),this.#s.element));let u=()=>h.className=`look ${this.#k}${o.theme?" is-named":""}`;u(),h.append(Wt(u)),Pe(h,o.color),n.replaceChildren(d("style",{},We+tn),h),this.#s&&this.#R()}close(){this.#c.abort()}open(e=this.#n.view){return new Ke({...this.#n,view:e},{place:this.#e,onReceipt:n=>this.#T(n)})}get#k(){return this.#n.theme??je(this.#e)}#v(e,n){let o=d("slot"),r=d("span",{},e),i=xe(),s=()=>{let a=this.#e.textContent?.trim();r.hidden=!!a,i.toggleAttribute("hidden",!!a?.includes("\u26A1"))};return o.addEventListener("slotchange",s),s(),d("button",{type:"button",class:"zap-button",onclick:()=>{this.open(n)}},i,r,o)}#N(){let{client:e,profiles:n}=oe(),{signal:o}=this.#c;return ce(this.#n.target).type==="profile"&&(this.#l=new we(e,this.#r,o)),{profiles:n,relays:this.#r,references:this.#l,checkNames:!1,amountColors:this.#n.amountColors??!0,text:this.#o,language:this.#t,signal:o}}#R(){let e=new IntersectionObserver(n=>{n.some(o=>o.isIntersecting)&&(e.disconnect(),this.#b())},{rootMargin:"200px"});e.observe(this.#e),this.#c.signal.addEventListener("abort",()=>e.disconnect())}#b(){let{client:e,profiles:n}=oe(),{signal:o}=this.#c,{target:r,to:i}=this.#n,s=i?J(i):void 0,a=Ve(r,s),c=this.#a=new Ze(e,a,this.#r,l=>this.#T(l));o.addEventListener("abort",()=>c.close()),new ye({client:e,profiles:n,target:a,pubkey:s,relays:this.#r,force:!1,signal:o,listener:{onProvider:(l,h)=>{l&&this.#g({pubkey:h,signer:l.nostrPubkey})},onRelayList:l=>{this.#i||(this.#l?.addRelays(Re(l)),c.addRelays(Vt(l))&&(this.#p==="loading"?this.#E=!0:this.#S()))},onError:()=>this.#g(null)}}),this.#S()}#g(e){this.#f=e,this.#h(),this.#x()}async#S(){let e=this.#a,{signal:n}=this.#c;if(!e)return;this.#p="loading",this.#x();let o="more";for(let r=0;r<3&&this.#L.length<=this.#s.limit;r++){if(this.#E=!1,o=await e.loadMore().catch(i=>(this.#u=he(i,this.#o),"failed")),this.#d.length>0&&await this.#m,n.aborted)return;if(!this.#E&&(o!=="more"||!this.#f))break}this.#p=o==="end"&&this.#E?"more":o,this.#y=!0,this.#x()}#T(e){this.#c.signal.aborted||this.#d.some(({id:n})=>n===e.id)||(this.#d.push(e),this.#d.sort((n,o)=>o.createdAt-n.createdAt),this.#x())}get#L(){let e=this.#f;return e?this.#d.filter(n=>Zt(n,e)):[]}#x(){let e=this.#L;if(!this.#y){if(e.length===0||this.#w)return;this.#w=setTimeout(()=>{this.#y=!0,this.#x()},1500),this.#c.signal.addEventListener("abort",()=>clearTimeout(this.#w));return}this.#s?.update({verified:e,hasUnverified:this.#f!==void 0&&e.length<this.#d.length,state:this.#p,failure:this.#u})}};var ai=Symbol.for("anyzap");function oc(t){let e=t.composedPath().find(n=>n instanceof Element&&bo(n));if(e)try{new Ke(xt(e),{place:e.parentElement??document.body}),t.preventDefault()}catch(n){console.error("[anyzap]",n)}}function rc(){if(typeof document>"u")return;let t=document;t[ai]||(t[ai]=!0,document.addEventListener("click",oc,{capture:!0}),si())}rc();var ic=/(?:npub|nprofile|note|nevent|naddr)1[02-9ac-hj-np-z]{20,}/i,ci=String.raw`(?:[\p{L}\p{N}-]+\.)+[\p{L}\p{N}-]{2,}(?::\d+)?`,sc=new RegExp(`^${ci}(?:[/?#]\\S*)?$`,"u"),ac=new RegExp(`^([\\w.+-]+)@(${ci})$`,"u");function li(t){let e=t.trim();if(/(?:nsec|ncryptsec)1/i.test(e))return"secret";let n=/^https?:/i.test(e)?e:sc.test(e)?`https://${e}`:void 0;if(n){let i=nn(n);if(!i)return"unknown";let s=e.match(ic)?.[0],a=s&&nn(s);if(a)return{...a,other:i};let c=new URL(n),l=c.pathname==="/"&&!c.search?nn(`wss://${c.host}`):void 0;return{...i,other:l}}let[,o,r]=e.match(ac)??[];return o&&r?{name:o,domain:r}:nn(e)??"unknown"}function nn(t){try{let{type:e}=ce(t);return{id:t.replace(/^nostr:/i,""),type:e}}catch{return}}async function di(t,e,n){let o=new URL(`https://${e}/.well-known/nostr.json`);o.searchParams.set("name",t.toLowerCase());try{let r=await fetch(o,{signal:n,credentials:"omit"}),{names:i}=await r.json(),s=i?.[t.toLowerCase()]??i?.[t];return typeof s=="string"&&/^[0-9a-f]{64}$/i.test(s)?s.toLowerCase():void 0}catch{return}}var cc=300,lc=[0,300,1e3,3e3],pt=class{#e;#n;#t;#o=d("span",{class:"need",hidden:!0});#c=d("span");#s=d("button",{type:"button",class:"link-button",hidden:!0});element;#r;#i;constructor(e){this.#e=e;let{text:n,label:o,placeholder:r}=e;this.#n=d("input",{type:"text",placeholder:r,autocomplete:"off",autocapitalize:"off",spellcheck:!1}),this.#t=d("button",{type:"button",hidden:!0,onclick:()=>this.#l()},n.mine),this.element=d("div",{class:"field"},d("label",{},d("span",{class:"field-label"},o,this.#o),this.#n),this.#t,d("p",{class:"status",role:"status"},this.#c," ",this.#s)),this.#n.addEventListener("input",()=>{clearTimeout(this.#r),this.#r=setTimeout(()=>this.#d(),cc)});for(let i of lc)setTimeout(()=>this.#t.hidden=!window.nostr?.getPublicKey,i)}setNeed(e){let{needed:n,optional:o}=this.#e.text;this.#o.hidden=e===void 0,this.#o.textContent=e?n:o,this.#o.classList.toggle("is-needed",e===!0),this.#n.setAttribute("aria-required",String(e===!0))}get value(){return this.#n.value}set(e){this.#n.value=e,this.#d()}async#l(){try{this.set(W(await window.nostr.getPublicKey()))}catch{this.#a(this.#e.text.noKey,"bad")}}#a(e,n=""){this.#c.textContent=e,this.#c.className=n,this.#s.hidden=!0}#d(){clearTimeout(this.#r),this.#i?.abort();let{text:e,accountsOnly:n,onRead:o}=this.#e;if(!this.#n.value.trim()){this.#a(""),o(void 0);return}let r=li(this.#n.value);r==="secret"?(this.#n.value="",this.#a(e.secret,"bad"),o(void 0)):r==="unknown"?(this.#a(n?e.notAccount:e.unknown,"bad"),o(void 0)):"name"in r?this.#f(r.name,r.domain):this.#h(r,r.other)}async#f(e,n){let{text:o,onRead:r}=this.#e,{signal:i}=this.#i=new AbortController;this.#a(o.looking),r(void 0);let s=await di(e,n,i);i.aborted||(s?this.#h({id:W(s),type:"profile"}):this.#a(o.nameNotFound,"bad"))}#h(e,n){let{text:o,accountsOnly:r,onRead:i}=this.#e;if(r){if(e.type!=="profile"){this.#a(o.notAccount,"bad"),i(void 0);return}this.#a(""),i({...e,id:W(J(e.id))});return}this.#a(o.recognized[e.type],"good"),n&&(this.#s.textContent=o.readAs[n.type],this.#s.onclick=()=>this.#h(n,e),this.#s.hidden=!1),i(e)}};var Xe=class{#e;#n;#t=me(44);#o=d("a",{class:"person-name",target:"_blank",rel:"noopener noreferrer"});#c=d("div",{class:"person-id"});#s=d("div",{class:"person-id"});#r=d("div",{class:"person",hidden:!0},this.#t,d("div",{},this.#o,this.#s,this.#c));#i=d("p",{class:"status",role:"status"});element=d("div",{},this.#r,this.#i);#l;constructor(e,n){this.#e=e,this.#n=n}say(e){this.#l?.abort(),this.#r.hidden=!0,this.#a("",e)}check(e,n,o,r={}){this.#l?.abort();let i=this.#l=new AbortController,{signal:s}=i,{client:a,profiles:c}=oe(),l=n?J(n):void 0,h;this.#r.hidden=!0,this.#s.textContent="",this.#a("",this.#e.checking),new ye({client:a,profiles:c,target:Ve(e,l),pubkey:l,relays:o.length>0?o:G,force:!0,signal:s,listener:{onProfile:(u,f)=>{let p=W(f);this.#o.textContent=u.name??this.#n.nameless,this.#o.title=u.name??"",this.#o.href=`https://njump.me/${p}`,this.#c.textContent=dt(p),ve(this.#t,u.picture),this.#r.hidden=!1,h!==f&&(h=f,r.onFound?.(f))},onProvider:u=>{this.#s.textContent=u?.label??"",u?this.#a("good",this.#e.ready):this.#a("",this.#e.checking)},onDoubt:u=>r.onDoubt?.(u),onError:u=>{let{notReady:f,fixAddress:p}=this.#e,m=u instanceof N&&["noAddress","zapsUnsupported"].includes(u.code);this.#a("bad",[f,he(u,this.#n),m?p:""].join(" ")),u instanceof N&&["noRelayContact","relayUnreachable"].includes(u.code)&&r.onNobody?.()}}})}#a(e,n){this.#i.className=`status ${e}`,this.#i.textContent=n}};var hi="http://www.w3.org/2000/svg",dc={ja:[[1e4,"\u3053\u306E\u8A18\u4E8B\u306E\u304A\u304B\u3052\u3067\u52D5\u304D\u307E\u3057\u305F\u3002\u7D9A\u304D\u3082\u697D\u3057\u307F\u306B\u3057\u3066\u3044\u307E\u3059\uFF01"],[1e3,"\u30B3\u30FC\u30D2\u30FC\u4EE3\u306B\u3069\u3046\u305E"],[21,"\u8AAD\u307F\u3084\u3059\u304B\u3063\u305F\u3067\u3059"]],en:[[1e4,"This got mine working at last. Looking forward to the next part!"],[1e3,"Have a coffee on me"],[21,"Easy to follow"]]};function ui(t,e,n,o){let r=X(e),i={profiles:oe().profiles,relays:[],checkNames:!1,amountColors:!0,text:r,language:e,signal:new AbortController().signal},s=dc[e].map(([f,p],m)=>({id:String(m),createdAt:Math.floor(Date.now()/1e3)-60*(3+m*50),signer:"",comment:p,msats:f*1e3,invoice:"",recipient:""})),a=t==="row"?r.zapShort:r.zap,c=d("span",{class:"zap-button"},xe(),n||a),l=d("div",{});if(t==="button")l.append(c);else{let f=t==="row"?new Ye(i,()=>{}):new Ge({card:i,onMore(){},onOpen(){}});f.update({verified:s,hasUnverified:!1,state:"end",failure:""});let p=t==="list"?d("div",{class:"list-head"},d("strong",{},r.received),c):void 0;l.append(...p?[p,f.element]:[d("div",{class:"row"},f.element,c)])}let h=d("div",{class:"sample"});h.inert=!0;let u=()=>l.className=`look ${h.isConnected?je(h):"dark"}`;return u(),requestAnimationFrame(u),l.append(Wt(u)),Pe(l,o),h.attachShadow({mode:"open"}).append(d("style",{},We+tn),l),h}function fi(t){let e=document.createElementNS(hi,"svg");e.setAttribute("viewBox","0 0 72 48"),e.setAttribute("aria-hidden","true");let n={list:[[8,6,56,10,"#d00000"],[8,19,56,10,"#ffb300"],[8,32,56,10,"#1565c0"]],row:[[3,18,16,12,"#d00000"],[22,18,16,12,"#ffb300"],[43,18,26,12,"#0f0f0f"]],button:[[20,17,32,14,"#0f0f0f"]]};for(let[o,r,i,s,a]of n[t]){let c=document.createElementNS(hi,"rect");for(let[l,h]of Object.entries({x:o,y:r,width:i,height:s,fill:a,rx:2}))c.setAttribute(l,String(h));e.append(c)}return e}var hc=8,uc="https://cdn.jsdelivr.net/npm/anyzap@1";function mt(t){let{id:e,npub:n,relays:o,color:r,perPage:i,show:s}=t;return{target:i?"page":e,...n&&{to:n},...o.length>0&&{relays:o.join(",")},...s!=="list"&&{show:s},...r&&{color:r}}}function mi(t){return[`<any-zap
${Object.entries(mt(t)).map(([n,o])=>`  ${n}="${pi(o)}"`).join(`
`)}>${pi(t.label)}</any-zap>`,`<script src="${uc}" async><\/script>`].join(`
`)}var pi=t=>t.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function gi(t,{id:e,npub:n,relays:o,color:r}){let i=new URLSearchParams({target:e});n&&i.set("to",n),o.length>0&&i.set("relays",o.join(",")),r&&i.set("color",r.slice(1));let s=new URL(t);return s.hash=i.toString().replaceAll("%3A",":").replaceAll("%2F","/").replaceAll("%2C",","),s.href}function bi(t){let e=new URLSearchParams(t.replace(/^#/,"")),n=e.get("target")??"",o=e.get("to")??void 0;try{let{type:i}=ce(n);if(o===void 0&&i==="page")return;o!==void 0&&J(o)}catch{return}let r=e.get("color")??"";return{id:n,npub:o,relays:U((e.get("relays")??"").split(","),{publicOnly:!0}).slice(0,hc),color:/^[0-9a-f]{6}$/i.test(r)?`#${r}`:void 0}}var fc={otherLanguage:"English",headline:["\u3042\u306A\u305F\u306E\u30DA\u30FC\u30B8\u306B\u3001","Zap\u304C\u5C4A\u304F\u5834\u6240\u3092\u3002"],tagline:"\u9078\u3076\u3060\u3051\u3067\u3001\u8CBC\u308B\u30B3\u30FC\u30C9\u304B\u3001\u914D\u308C\u308B\u30EA\u30F3\u30AF\u304C\u3067\u304D\u307E\u3059\u3002\u30ED\u30B0\u30A4\u30F3\u3082\u3001Nostr\u3078\u306E\u6295\u7A3F\u3082\u8981\u308A\u307E\u305B\u3093\u3002",source:"GitHub\u3067\u898B\u308B",readme:"\u8A73\u3057\u3044\u4F7F\u3044\u65B9",what:"\u4F55\u306BZap\u3067\u304D\u308B\u3088\u3046\u306B\u3057\u307E\u3059\u304B\uFF1F",whatHint:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3001\u6295\u7A3F\u3001\u8A18\u4E8B\u3001Web\u30DA\u30FC\u30B8\u3001\u30EA\u30EC\u30FC\u306E\u3069\u308C\u3067\u3082\u3001ID\u304BURL\u3092\u305D\u306E\u307E\u307E\u8CBC\u3063\u3066\u304F\u3060\u3055\u3044\u3002",whatLabel:"\u5BFE\u8C61\u306EID\u304BURL",mine:"\u62E1\u5F35\u6A5F\u80FD\u304B\u3089\u81EA\u5206\u306E\u516C\u958B\u9375\u3092\u5165\u308C\u308B",noKey:"\u62E1\u5F35\u6A5F\u80FD\u304B\u3089\u516C\u958B\u9375\u3092\u8AAD\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002",recognized:{profile:"Nostr\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002",event:"Nostr\u306E\u6295\u7A3F\u3067\u3059\u3002",address:"Nostr\u306E\u8A18\u4E8B\u306A\u3069\u3067\u3059\u3002",page:"Web\u30DA\u30FC\u30B8\u3067\u3059\u3002",relay:"Nostr\u306E\u30EA\u30EC\u30FC\u3067\u3059\u3002"},readAs:{profile:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3068\u3057\u3066\u6271\u3046",event:"\u6295\u7A3F\u3068\u3057\u3066\u6271\u3046",address:"\u8A18\u4E8B\u3068\u3057\u3066\u6271\u3046",page:"Web\u30DA\u30FC\u30B8\u3068\u3057\u3066\u6271\u3046",relay:"\u30EA\u30EC\u30FC\u3068\u3057\u3066\u6271\u3046"},looking:"\u540D\u524D\u3092\u8ABF\u3079\u3066\u3044\u307E\u3059...",nameNotFound:"\u3053\u306E\u540D\u524D\u306ENostr\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002npub\u3092\u8CBC\u3063\u3066\u307F\u3066\u304F\u3060\u3055\u3044\u3002",unknown:"\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002npub\u3001note\u3001nevent\u3001naddr\u3001Web\u30DA\u30FC\u30B8\u3084\u30EA\u30EC\u30FC\u306E\u30A2\u30C9\u30EC\u30B9\u3092\u8CBC\u308C\u307E\u3059\u3002",secret:"\u305D\u308C\u306F\u79D8\u5BC6\u9375\u3067\u3059\u3002\u5165\u529B\u6B04\u304B\u3089\u6D88\u3057\u307E\u3057\u305F\u3002\u3069\u3053\u306B\u3082\u9001\u3063\u3066\u3044\u307E\u305B\u3093\u304C\u3001\u79D8\u5BC6\u9375\u306F\u3069\u306E\u30B5\u30A4\u30C8\u306B\u3082\u8CBC\u3089\u306A\u3044\u3067\u304F\u3060\u3055\u3044\u3002\u4F7F\u3046\u306E\u306Fnpub\u3067\u59CB\u307E\u308B\u516C\u958B\u9375\u3067\u3059\u3002",pageScope:"\u3069\u306E\u30DA\u30FC\u30B8\u3078\u306EZap\u306B\u3057\u307E\u3059\u304B\uFF1F",accountScope:"\u4F55\u3078\u306EZap\u306B\u3057\u307E\u3059\u304B\uFF1F",thisPage:"\u4E0A\u306B\u5165\u308C\u305FURL",thisAccount:"\u4E0A\u306B\u5165\u308C\u305F\u30A2\u30AB\u30A6\u30F3\u30C8",eachPage:"\u30B3\u30FC\u30C9\u3092\u8CBC\u3063\u305F\u305D\u308C\u305E\u308C\u306E\u30DA\u30FC\u30B8\uFF08\u30D6\u30ED\u30B0\u5411\u3051\uFF09",eachPageHint:"\u30D6\u30ED\u30B0\u306E\u30C6\u30F3\u30D7\u30EC\u30FC\u30C8\u306B1\u56DE\u8CBC\u308C\u3070\u3001\u8A18\u4E8B\u3054\u3068\u306B\u96C6\u307E\u308A\u307E\u3059\u3002",who:"\u3060\u308C\u304C\u53D7\u3051\u53D6\u308A\u307E\u3059\u304B\uFF1F",whoStart:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3084\u6295\u7A3F\u3078\u306EZap\u306A\u3089\u3001\u7A7A\u306E\u307E\u307E\u3067\u6301\u3061\u4E3B\u306B\u5C4A\u304D\u307E\u3059\u3002Web\u30DA\u30FC\u30B8\u306E\u5834\u5408\u306F\u5FC5\u305A\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoOwner:"\u7A7A\u306E\u307E\u307E\u306A\u3089\u3001\u5BFE\u8C61\u306E\u6301\u3061\u4E3B\u306B\u5C4A\u304D\u307E\u3059\u3002\u5225\u306E\u4EBA\u304C\u53D7\u3051\u53D6\u308B\u3068\u304D\u3060\u3051\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoNeeded:"\u3053\u306E\u30DA\u30FC\u30B8\u3078\u306EZap\u3092\u53D7\u3051\u53D6\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoRelay:"\u7A7A\u306E\u307E\u307E\u306A\u3089\u3001\u30EA\u30EC\u30FC\u304C\u516C\u958B\u3057\u3066\u3044\u308B\u9023\u7D61\u5148\u304C\u5019\u88DC\u306B\u306A\u308A\u307E\u3059\u3002",relayNobody:"\u30EA\u30EC\u30FC\u304B\u3089\u306F\u7BA1\u7406\u8005\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u5206\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002Zap\u3092\u53D7\u3051\u53D6\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",whoLabel:"\u53D7\u3051\u53D6\u308B\u4EBA\u306E\u516C\u958B\u9375\uFF08npub\uFF09",needed:"\u5FC5\u9808",optional:"\u4EFB\u610F",notAccount:"\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002npub\u304B\u3001\u540D\u524D@\u30C9\u30E1\u30A4\u30F3\u306E\u5F62\u3067\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",checking:"Zap\u3092\u53D7\u3051\u53D6\u308C\u308B\u304B\u78BA\u8A8D\u3057\u3066\u3044\u307E\u3059...",ready:"Zap\u3092\u53D7\u3051\u53D6\u308C\u307E\u3059\u3002",notReady:"\u3053\u306E\u307E\u307E\u3067\u306FZap\u3092\u53D7\u3051\u53D6\u308C\u307E\u305B\u3093\u3002",fixAddress:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u306E\u6301\u3061\u4E3B\u304C\u3001\u81EA\u5206\u306ENostr\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u306BZap\u5BFE\u5FDC\u306ELightning\u30A2\u30C9\u30EC\u30B9\u3092\u8A2D\u5B9A\u3059\u308B\u3068\u3001\u53D7\u3051\u53D6\u308C\u308B\u3088\u3046\u306B\u306A\u308A\u307E\u3059\u3002",contact:"\u30EA\u30EC\u30FC\u304C\u9023\u7D61\u5148\u3068\u3057\u3066\u516C\u958B\u3057\u3066\u3044\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002\u53D7\u53D6\u4EBA\u306B\u3057\u306A\u3044\u5834\u5408\u3001\u9001\u308B\u4EBA\u306B\u6BCE\u56DE\u78BA\u8A8D\u3057\u3066\u3082\u3089\u3044\u307E\u3059\u3002",adopt:"\u3053\u306E\u4EBA\u3092\u53D7\u53D6\u4EBA\u306B\u3059\u308B",otherAdmin:"\u30EA\u30EC\u30FC\u304C\u516C\u958B\u3057\u3066\u3044\u308B\u7BA1\u7406\u8005\u3068\u306F\u5225\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u3059\u3002\u9001\u308B\u4EBA\u306B\u306F\u305D\u306E\u3053\u3068\u3092\u4F1D\u3048\u3001\u78BA\u8A8D\u3057\u3066\u3082\u3089\u3044\u307E\u3059\u3002",unknownAdmin:"\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u30EA\u30EC\u30FC\u306E\u7BA1\u7406\u8005\u304B\u3069\u3046\u304B\u3092\u78BA\u304B\u3081\u3089\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u9001\u308B\u4EBA\u306B\u306F\u305D\u306E\u3053\u3068\u3092\u4F1D\u3048\u3001\u78BA\u8A8D\u3057\u3066\u3082\u3089\u3044\u307E\u3059\u3002",look:"\u3069\u3046\u898B\u305B\u307E\u3059\u304B\uFF1F",shows:{list:"\u7E26\u306E\u4E00\u89A7",row:"1\u884C\u306B\u4E26\u3079\u308B",button:"\u30DC\u30BF\u30F3\u3060\u3051"},label:"\u30DC\u30BF\u30F3\u306E\u6587\u5B57",labelHint:t=>`\u7A7A\u306E\u307E\u307E\u306A\u3089\u300C${t}\u300D\u306B\u306A\u308A\u307E\u3059\u3002`,color:"\u30DC\u30BF\u30F3\u306E\u8272",colorHint:"\u9078\u3070\u306A\u3051\u308C\u3070\u3001\u8CBC\u3063\u305F\u30DA\u30FC\u30B8\u306B\u5408\u308F\u305B\u3066\u9ED2\u304B\u767D\u306B\u306A\u308A\u307E\u3059\u3002",standard:"\u6A19\u6E96\u306B\u623B\u3059",preview:"\u30D7\u30EC\u30D3\u30E5\u30FC",lightPage:"\u660E\u308B\u3044\u30DA\u30FC\u30B8",darkPage:"\u6697\u3044\u30DA\u30FC\u30B8",sample:"\u898B\u672C\u3067\u3059\u30021\u30682\u304C\u6C7A\u307E\u308B\u3068\u3001\u3053\u3053\u306B\u672C\u7269\u304C\u51FA\u307E\u3059\u3002",resultWaiting:"1\u30682\u304C\u6C7A\u307E\u308B\u3068\u3001\u3053\u3053\u306B\u30B3\u30FC\u30C9\u3068\u30EA\u30F3\u30AF\u304C\u51FA\u307E\u3059\u3002",previewHint:"\u672C\u7269\u306E\u30A6\u30A3\u30B8\u30A7\u30C3\u30C8\u3067\u3059\u3002\u652F\u6255\u3046\u3068\u5B9F\u969B\u306B\u5C4A\u304D\u307E\u3059\u3002",previewScope:"\u30D7\u30EC\u30D3\u30E5\u30FC\u3068\u30EA\u30F3\u30AF\u306F\u30011\u3067\u5165\u308C\u305F\u3082\u306E\u5B9B\u3066\u306EZap\u3092\u8868\u793A\u3057\u307E\u3059\u3002",use:"\u4F7F\u3046",code:"\u30B5\u30A4\u30C8\u306B\u8CBC\u308B",codeHint:"HTML\u3092\u8CBC\u308C\u308B\u5834\u6240\u306B\u3001\u3053\u306E\u307E\u307E1\u56DE\u8CBC\u3063\u3066\u304F\u3060\u3055\u3044\u3002",copy:"\u30B3\u30D4\u30FC",copied:"\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F",copyFailed:"\u30B3\u30D4\u30FC\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F",link:"\u30EA\u30F3\u30AF\u304BQR\u3067\u914D\u308B",linkHint:"\u30B5\u30A4\u30C8\u304C\u306A\u304F\u3066\u3082\u4F7F\u3048\u307E\u3059\u3002\u958B\u304F\u3068Zap\u3092\u9001\u308C\u307E\u3059\u3002\u30EA\u30F3\u30AF\u3067\u958B\u304F\u753B\u9762\u306B\u30DC\u30BF\u30F3\u306E\u6587\u5B57\u306F\u5165\u308A\u307E\u305B\u3093\u3002",openLink:"\u958B\u304F",saveQr:"QR\u3092\u753B\u50CF\u3067\u4FDD\u5B58",linkLabel:"\u30EA\u30F3\u30AF",based:"\u9001\u308B\u90E8\u5206\u306FSamSamskies\u3055\u3093\u306Enostr-zap\u3092\u3082\u3068\u306B\u3057\u3066\u3044\u307E\u3059\u3002",by:"\u4F5C\u3063\u305F\u4EBA:",sponsor:"\u4F5C\u8005\u3092\u5FDC\u63F4\u3059\u308B",zapFor:"Zap\u306E\u5B9B\u5148",recipient:"\u53D7\u3051\u53D6\u308B\u4EBA",chosen:"\u53D7\u3051\u53D6\u308B\u4EBA\u306F\u3001\u3053\u306E\u30EA\u30F3\u30AF\u3092\u4F5C\u3063\u305F\u4EBA\u304C\u6C7A\u3081\u3066\u3044\u307E\u3059\u3002\u5B9B\u5148\u306E\u6301\u3061\u4E3B\u3068\u306F\u9650\u3089\u306A\u3044\u306E\u3067\u3001\u9001\u308B\u524D\u306B\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",badLink:"\u3053\u306E\u30EA\u30F3\u30AF\u306F\u6B63\u3057\u304F\u306A\u3044\u304B\u3001\u9014\u4E2D\u3067\u5207\u308C\u3066\u3044\u307E\u3059\u3002\u9001\u3063\u3066\u304F\u308C\u305F\u4EBA\u306B\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",makeYours:"\u81EA\u5206\u306E\u30EA\u30F3\u30AF\u3092\u4F5C\u308B"},pc={otherLanguage:"\u65E5\u672C\u8A9E",headline:["A place for Zaps,","on your own page."],tagline:"Choose here, and get code for a site or a link to share. There is nothing to sign in to, and nothing to publish on Nostr.",source:"View on GitHub",readme:"Documentation",what:"What should people zap?",whatHint:"An account, a post, an article, a web page or a relay. Paste its ID or address as it is.",whatLabel:"ID or address of the target",mine:"Fill in my npub from the extension",noKey:"Couldn't read your public key from the extension.",recognized:{profile:"This is a Nostr account.",event:"This is a Nostr post.",address:"This is an article or the like on Nostr.",page:"This is a web page.",relay:"This is a Nostr relay."},readAs:{profile:"Use the account instead",event:"Use the post instead",address:"Use the article instead",page:"Use the web page instead",relay:"Use it as a relay instead"},looking:"Looking up the name...",nameNotFound:"Couldn't find a Nostr account with this name. Try pasting the npub.",unknown:"Couldn't read this. You can paste an npub, note, nevent or naddr, or the address of a web page or relay.",secret:"That is a secret key. It was removed from the field and sent nowhere, but never paste it into any site. What you need is the public key, which starts with npub.",pageScope:"Which page are the Zaps for?",accountScope:"What are the Zaps for?",thisPage:"The address entered above",thisAccount:"The account entered above",eachPage:"Each page that has the code (for blogs)",eachPageHint:"Paste it once into a blog's template, and every article collects its own Zaps.",who:"Who receives the Zaps?",whoStart:"Leave this empty for an account or a post, and its owner receives the Zaps. A web page always needs it.",whoOwner:"Leave this empty, and the owner receives the Zaps. Fill it in only if somebody else should.",whoNeeded:"Enter the account that receives the Zaps for this page.",whoRelay:"If this stays empty, the contact that the relay names is suggested.",relayNobody:"The relay doesn't say who runs it. Enter the account that receives the Zaps.",whoLabel:"Public key of the recipient (npub)",needed:"Required",optional:"Optional",notAccount:"This isn't an account. Enter an npub, or a name like name@domain.",checking:"Checking whether Zaps can be received...",ready:"Ready to receive Zaps.",notReady:"Zaps can't be received yet.",fixAddress:"The owner of this account can change that by adding a Lightning address that supports Zaps to their Nostr profile.",contact:"The relay names this account as its contact. Unless you make it the recipient, everyone who sends a Zap has to confirm it.",adopt:"Make this the recipient",otherAdmin:"This isn't the administrator that the relay names. Everyone who sends a Zap is told so, and has to confirm it.",unknownAdmin:"It couldn't be checked whether this account runs the relay. Everyone who sends a Zap is told so, and has to confirm it.",look:"How should it look?",shows:{list:"A list",row:"One row",button:"Button only"},label:"Text of the button",labelHint:t=>`If this stays empty, it says \u201C${t}\u201D.`,color:"Color of the button",colorHint:"Unless you choose one, it is black or white, whichever fits the page.",standard:"Reset",preview:"Preview",lightPage:"Light page",darkPage:"Dark page",sample:"This is an example. The real one appears here after steps 1 and 2.",resultWaiting:"The code and the link appear here after steps 1 and 2.",previewHint:"This is the real widget. A payment really arrives.",previewScope:"The preview and the link show Zaps for what you entered in step 1.",use:"Use it",code:"Put it on a site",codeHint:"Paste this once, anywhere that takes HTML.",copy:"Copy",copied:"Copied!",copyFailed:"Couldn't copy",link:"Share a link or QR code",linkHint:"Works without a site. It opens a page to send a Zap, without the text of the button.",openLink:"Open",saveQr:"Save the QR code",linkLabel:"Link",based:"The sending part is based on nostr-zap by SamSamskies.",by:"Created by",sponsor:"Support the author",zapFor:"Zap for",recipient:"Who receives it",chosen:"Whoever made this link chose the recipient. That may not be the owner of what you are zapping, so check before you send.",badLink:"This link isn't valid, or a part of it is missing. Ask whoever sent it to you.",makeYours:"Make your own link"},Je=t=>({en:pc,ja:fc})[t];var yi="#0f0f0f",wi=["list","row","button"],mc=300,gc=2e3,Ee=1024,on=class{#e;#n;#t;#o;#c;#s=d("fieldset",{hidden:!0});#r=d("div",{class:"note",hidden:!0});#i=d("p",{class:"hint"});#l=d("input",{type:"color",value:yi});#a=d("button",{type:"button",class:"link-button",hidden:!0});#d=d("span",{class:"hint"});#f=d("input",{type:"text",maxLength:60});#h;#m;#p;#u=d("div",{class:"stage"});#y=d("div",{});#w;#E;#k=d("code");#v;#N=d("a",{class:"button",target:"_blank",rel:"noopener"});#R=d("div",{class:"qr"});element;#b;#g;#S=!1;#T=!1;#L=!1;#x="list";#A;#B="";#C;constructor(e,n){let o=this.#e=Je(e);this.#n=n,this.#p=e,this.#t=new Xe(o,X(e)),this.#v=d("input",{type:"text",readOnly:!0,label:o.linkLabel}),this.#o=new pt({text:o,label:o.whatLabel,placeholder:"npub1... / https://... / wss://...",onRead:r=>{this.#b=r,this.#L=!1,this.#T=!1,this.#Z(),this.#P()}}),this.#c=new pt({text:o,label:o.whoLabel,placeholder:"npub1... / name@domain",accountsOnly:!0,onRead:r=>{this.#g=r?.id,this.#S=!r&&this.#c.value.trim()!=="",this.#P()}}),this.#E=d("p",{class:"hint",hidden:!0},o.previewScope),this.#w=d("p",{class:"hint"}),this.#h=d("p",{class:"hint waiting"},o.resultWaiting),this.#m=this.#U(),this.element=d("div",{class:"setup"},d("div",{class:"steps"},ro("1",o.what,d("p",{class:"hint"},o.whatHint),this.#o.element,this.#s),ro("2",o.who,this.#i,this.#c.element,this.#t.element,this.#r),this.#H()),this.#z(),d("div",{class:"results"},d("h2",{class:"said"},o.use),this.#h,this.#m)),this.#P()}restore(e){this.#f.value=e.#f.value,this.#l.value=e.#l.value,this.#A=e.#A,this.#o.set(e.#o.value),this.#c.set(e.#c.value);for(let n of["kind","scope","page"]){let o=i=>[...i.element.querySelectorAll(`input[name="${n}"]`)],r=o(this)[o(e).findIndex(({checked:i})=>i)];r&&(r.checked=!0,r.dispatchEvent(new Event("change")))}e.#t.say("")}#H(){let{look:e,shows:n,label:o,color:r,colorHint:i,standard:s}=this.#e,a=io("kind",wi.map(l=>[n[l],l]),"list",l=>{this.#x=l,this.#P()});a.forEach((l,h)=>l.append(fi(wi[h]))),this.#f.addEventListener("input",()=>this.#P()),this.#l.addEventListener("input",()=>{this.#A=this.#l.value,this.#P()});let c=()=>{this.#l.value=yi,this.#A=void 0,this.#P()};return this.#a.textContent=s,this.#a.addEventListener("click",()=>{this.#l.focus(),c()}),ro("3",e,d("fieldset",{class:"kinds"},d("legend",{class:"said"},e),...a),d("label",{class:"field"},d("span",{class:"field-label"},o),this.#f,this.#d),d("div",{class:"field"},d("label",{},d("span",{class:"field-label"},r),this.#l),this.#a,d("p",{class:"hint"},i)))}#z(){let{preview:e,lightPage:n,darkPage:o}=this.#e,r=io("page",[[n,!1],[o,!0]],!0,i=>{this.#u.classList.toggle("is-light",!i)});return this.#u.append(d("div",{class:"stage-inside"},d("div",{class:"stage-head"},d("h2",{},e),d("fieldset",{class:"pages"},d("legend",{class:"said"},e),...r)),this.#y,this.#w,this.#E)),this.#u}#U(){let e=this.#e;return this.#v.addEventListener("focus",()=>this.#v.select()),this.#N.textContent=e.openLink,d("div",{hidden:!0},d("section",{},d("h3",{},e.code),d("p",{class:"hint"},e.codeHint),d("pre",{tabIndex:0},this.#k),this.#M("main-button",()=>this.#k.textContent??"")),d("section",{},d("h3",{},e.link),d("p",{class:"hint"},e.linkHint),d("div",{class:"field-row"},this.#v,this.#N),this.#M("main-button",()=>this.#v.value),this.#R,d("button",{type:"button",onclick:()=>this.#j()},e.saveQr)))}#M(e,n){let{copy:o,copied:r,copyFailed:i}=this.#e,s=d("button",{type:"button",class:e},o);return s.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(n()),s.textContent=r}catch{s.textContent=i}setTimeout(()=>s.textContent=o,gc)}),s}#Z(){let{pageScope:e,accountScope:n,thisPage:o,thisAccount:r,eachPage:i,eachPageHint:s}=this.#e,a=this.#b?.type;if(this.#s.hidden=a!=="profile"&&a!=="page",this.#s.hidden)return;let c=a==="page",l=[[c?o:r,!1],[i,!0]];this.#s.replaceChildren(d("legend",{},c?e:n),...io("scope",l,this.#L,h=>{this.#L=h,this.#P()}),d("p",{class:"hint"},s))}get#_(){return!this.#S&&(this.#g!==void 0||!this.#I)}get#I(){return this.#T||this.#b?.type==="page"}get#D(){let e=this.#b;if(!e||!this.#_)return;let n=this.#L&&e.type==="profile"?W(J(e.id)):void 0;return{id:e.id,npub:this.#g??n,relays:[],color:this.#A,perPage:this.#L,show:this.#x,label:this.#f.value.trim()}}#P(){this.#c.setNeed(this.#b&&this.#I),this.#i.textContent=this.#$(),this.#V();let{zap:e,zapShort:n}=X(this.#p);this.#d.textContent=this.#e.labelHint(this.#x==="row"?n:e),this.#a.hidden=this.#A===void 0;let o=this.#D;if(this.#h.hidden=o!==void 0,this.#m.hidden=o===void 0,clearTimeout(this.#C),this.#w.textContent=o?this.#e.previewHint:this.#e.sample,!o){this.#E.hidden=!0,this.#y.replaceChildren(ui(this.#x,this.#p,this.#f.value.trim(),this.#A));return}this.#E.hidden=!o.perPage,this.#k.textContent=mi(o);let r=gi(this.#n,this.#O(o));r!==this.#v.value&&(this.#v.value=r,this.#N.href=r,this.#R.replaceChildren(Kt(r))),this.#C=setTimeout(()=>this.#q(o),mc)}#$(){let{whoStart:e,whoNeeded:n,whoRelay:o,whoOwner:r,relayNobody:i}=this.#e;if(this.#T)return i;switch(this.#b?.type){case void 0:return e;case"page":return n;case"relay":return o;default:return r}}#O(e){return{...e,npub:this.#g}}#q(e){let n=this.#y.querySelector(ie)??document.createElement(ie),o={...mt({...this.#O(e),perPage:!1}),lang:this.#p};for(let r of n.getAttributeNames())r in o||n.removeAttribute(r);for(let[r,i]of Object.entries(o))n.getAttribute(r)!==i&&n.setAttribute(r,i);n.textContent!==e.label&&(n.textContent=e.label),n.isConnected||this.#y.replaceChildren(n)}#V(){let e=this.#b,n=this.#_?e?.id??this.#g:void 0,o=n?`${n} ${this.#g??""}`:"";if(n||this.#t.say(""),o===this.#B||(this.#B=o,this.#r.hidden=!0,!n))return;let r=!1;this.#t.check(n,this.#g,[],{onDoubt:i=>{r=i==="contact";let{otherAdmin:s,unknownAdmin:a}=this.#e,c=i==="otherAdmin"?s:i==="unknownAdmin"?a:void 0;c&&(this.#r.replaceChildren(d("p",{},c)),this.#r.hidden=!1)},onNobody:()=>{this.#T=!0,this.#P()},onFound:i=>{r&&this.#W(W(i))}})}#W(e){let{contact:n,adopt:o}=this.#e,r=()=>this.#c.set(e);this.#r.replaceChildren(d("p",{},n),d("button",{type:"button",onclick:r},o)),this.#r.hidden=!1}#j(){let e=this.#R.querySelector("svg");if(!e)return;let n=new Image;n.onload=()=>{let r=d("canvas",{width:Ee,height:Ee}),i=r.getContext("2d");i.fillStyle="#fff",i.fillRect(0,0,Ee,Ee),i.imageSmoothingEnabled=!1,i.drawImage(n,0,0,Ee,Ee),d("a",{href:r.toDataURL("image/png"),download:"zap-qr.png"}).click()};let o=e.cloneNode(!0);o.setAttribute("width",String(Ee)),o.setAttribute("height",String(Ee)),n.src=`data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(o))}`}};function ro(t,e,...n){return d("section",{},d("h2",{},d("span",{class:"number"},t),e),...n)}function io(t,e,n,o){return e.map(([r,i])=>{let s=d("input",{type:"radio",name:t,checked:i===n});return s.addEventListener("change",()=>o(i)),d("label",{class:"choice"},s,d("span",{},r))})}function xi(t,e,n){let o=Je(t),r=bi(e),i=d("p",{class:"make-yours"},d("a",{href:n.href},o.makeYours));if(!r)return{element:d("section",{class:"share"},d("p",{role:"alert"},o.badLink),i),start(){},close(){}};let{id:s,npub:a,relays:c}=r,l=new AbortController,{type:h,label:u,link:f}=ce(s),p=d("a",{class:"share-target",href:f,target:"_blank",rel:"noopener noreferrer"},u);(h==="event"||h==="address")&&bc(r,p,l.signal);let m=new Xe(o,X(t)),b=d("p",{class:"note",hidden:!a||h==="relay"},a?o.chosen:"");m.check(s,a,c,{onDoubt:O=>{a&&((O==="otherAdmin"||O==="unknownAdmin")&&(b.textContent=X(t).doubts[O]),b.hidden=!O)}}),en.isShownByPage=!0;let y=document.createElement(ie),P=mt({...r,perPage:!1,show:"list",label:""});for(let[O,Ce]of Object.entries(P))y.setAttribute(O,Ce);y.setAttribute("lang",t);let _;return{element:d("section",{class:"share"},d("h2",{},o.zapFor),p,d("h2",{},o.recipient),m.element,b,y,i),start(){a||(_=y.open("send"))},close(){en.isShownByPage=!1,l.abort(),_?.close()}}}function bc({id:t,relays:e},n,o){let{eventId:r,address:i,relayHints:s}=qe(t),a=U(s,{publicOnly:!0}).slice(0,3),c=U([...e.length>0?e:G,...a]);new we(oe().client,c,o).watch(r??i,h=>n.textContent=h.text)}var ao=document.querySelector("main"),Qe=ao.dataset.page==="share",so=new URL(Qe?"../":"./",document.location.href.replace(/[?#].*/,"")),vi="https://github.com/Lokuyow/anyzap",gt,rn;function co(t){let e=Je(t);document.documentElement.lang=t;let n=t==="ja"?"en":"ja",o={target:"_blank",rel:"noopener"};gt?.close(),gt=void 0;let r;if(Qe)gt=xi(t,document.location.hash,so),r=gt.element;else{let h=rn;rn=new on(t,new URL("zap/",so)),h&&rn.restore(h),r=rn.element}let i=d("nav",{},d(Qe?"h1":"span",{class:"brand"},d("a",{href:so.href},"anyzap")),d("button",{type:"button",class:"link-button",lang:n,onclick:()=>co(n)},e.otherLanguage)),[s,a]=e.headline,c=Qe?d("header",{class:"slim"},i):d("header",{},i,d("h1",{},d("span",{},s)," ",d("span",{},a)),d("p",{},e.tagline));if(ao.replaceChildren(c,r),gt?.start(),Qe)return;let l=document.createElement("any-zap");for(let[h,u]of Object.entries(yc))l.setAttribute(h,u);l.setAttribute("lang",t),l.textContent=e.sponsor,ao.append(d("footer",{},d("p",{},d("a",{href:vi,...o},e.source)," \u30FB ",d("a",{href:`${vi}#readme`,...o},e.readme)),d("p",{},`${e.by} `,d("a",{href:"https://lokuyow.github.io/",...o},"Lokuyow")),d("p",{},d("a",{href:"https://github.com/SamSamskies/nostr-zap",...o},e.based)),l))}var yc={show:"row",target:"nevent1qqs87qxnhzxnyh2mhaw5wq3h5dr79xhfnd2xnhataxvjc20rcrjq8cck4glgv",to:"npub1a3pvwe2p3v7mnjz6hle63r628wl9w567aw7u23fzqs062v5vqcqqu3sgh3",heading:"Thanks for the Zaps!",relays:"wss://relay.damus.io,wss://nos.lol,wss://nostr.bitcoiner.social,wss://relay.nostr.wirednet.jp,wss://yabu.me"},wc=Ue(void 0);co(wc);Qe&&window.addEventListener("hashchange",()=>co(document.documentElement.lang));})();
