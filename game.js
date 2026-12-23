(()=>{var im=Object.defineProperty;var sm=(n,t)=>{for(var e in t)im(n,e,{get:t[e],enumerable:!0})};function Vd(n){if(!("serviceWorker"in navigator)||!location.protocol.startsWith("http"))return()=>{};let t=navigator.serviceWorker,e=null,i=0,s=0,r=()=>{if(!(!s||!n())){try{if(+sessionStorage.getItem("dict-3d-tried")>=s)return;sessionStorage.setItem("dict-3d-tried",s)}catch{return}location.reload()}},a=()=>caches.keys().then(l=>{let c=Math.max(0,...l.map(h=>+(/^dict-3d-v(\d+)$/.exec(h)||[])[1]||0));c>7&&(s=c,r())}).catch(()=>{}),o=()=>{r(),e&&!document.hidden&&Date.now()-i>1e4&&(i=Date.now(),e.update().catch(()=>{}))};return t.addEventListener("controllerchange",a),document.addEventListener("visibilitychange",o),addEventListener("pageshow",o),t.register("sw.js").then(l=>{e=l,l.active&&!l.installing&&!l.waiting&&a()}).catch(()=>{}),o}var Wd=navigator.userAgent.includes("EduSemaiHubApp"),rm=matchMedia("(pointer: coarse)").matches,Li=0,la=!1,eh=0,aa=null,oa=()=>!1,ca=!1,Ro=!1,nh=()=>history.state&&history.state.back||0;function ih(){if(!(!aa||Wd||la))if(oa())Li&&(la=!0,history.go(-Li),clearTimeout(eh),eh=setTimeout(()=>{la=!1,Li=nh()},700));else for(;Li<8;)history.pushState({back:++Li},"")}function am(){Ro&&!document.fullscreenElement&&(Ro=!1,document.documentElement.requestFullscreen({navigationUI:"hide"}).catch(()=>{})),setTimeout(ih,30)}function Xd(){ca=!0,setTimeout(()=>{ca=!1},1500),document.exitFullscreen().catch(()=>{})}function qd(n){if(aa=n.back,oa=n.first||oa,Li=nh(),Wd){window.hubBack=()=>(aa(),!0);return}addEventListener("popstate",()=>{let t=Li;if(Li=nh(),la){la=!1,clearTimeout(eh);return}Li<t&&(aa(),oa()&&ih())});for(let t of["pointerup","click","keydown"])addEventListener(t,e=>{e.isTrusted&&(e.target.closest&&e.target.closest("[data-leave]")&&(Ro=!1),am())},!0);document.addEventListener("fullscreenchange",()=>{if(document.fullscreenElement){ca=!1;return}if(ca||!rm){ca=!1;return}setTimeout(()=>{document.hidden||document.fullscreenElement||(Ro=!0,aa(),oa()&&ih())},150)})}var Di=window.parent!==window&&window.name==="all-games",da=n=>window.parent.postMessage({allGames:n},"*"),ha=["../00-all-games/","../edusemaihub/"],ah="",ua=null;location.protocol.startsWith("http")?/\/\d\d-[^/]*\/[^/]*$/.test(location.pathname)||ha.reverse():ha.pop();function Zd(n){if(n>=ha.length)return;let t=new Image;t.onload=()=>{ah=ha[n],ua&&ua()},t.onerror=()=>Zd(n+1),t.src=ha[n]+"here.png"}Di||Zd(0);var sh=!1,$d=()=>{sh||(sh=!0,setTimeout(()=>{sh=!1},1500),Di?da("home"):location.href=ah+"index.html")};function Jd(n){ua=()=>{ua=null,n($d)},(Di||ah)&&ua()}var Yd='fill="none" stroke-linecap="round" stroke-linejoin="round"',om=n=>`<path d="${n}" ${Yd} stroke="#3a2413" stroke-width="19"/><path d="${n}" ${Yd} stroke="#fffaf0" stroke-width="9"/>`,Kd=n=>`<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="5" y="9" width="90" height="82" rx="15" fill="#4fa3c7" stroke="#3a2413" stroke-width="6"/>${om(n)}</svg>`,lm=Kd("M46 54 L24 75 M24 57 V75 H43 M54 46 L76 25 M57 25 H76 V43"),cm=Kd("M22 77 L43 57 M25 57 H43 V75 M78 23 L57 43 M57 25 V43 H75"),Io=!!document.fullscreenElement,Po=Di||!!document.fullscreenEnabled,Co=[],hm=()=>{if(Di)return da("screen");document.fullscreenElement?Xd():document.documentElement.requestFullscreen().catch(()=>{})};function oh(){Co=Co.filter(n=>n.fresh||n.b.isConnected);for(let n of Co){let t=Io?n.small:n.big,e=n.b.querySelector("i");if(e&&(e.innerHTML=Io?cm:lm),n.b.setAttribute("aria-label",t.replace(/<[^>]+>/g," ")),n.b.hidden=!Po,n.b.style.display=Po?"":"none",n.names){let i=n.b.querySelector("."+n.names);i||(i=document.createElement("span"),i.className=n.names,n.b.append(i)),i.innerHTML=t}}}function Qd(n,{big:t="Full screen",small:e="Small screen",names:i=""}={}){if(!Po)return null;let s={b:n(hm),big:t,small:e,names:i,fresh:!0};return Co.push(s),oh(),setTimeout(()=>{s.fresh=!1},1e3),s.b}document.addEventListener("fullscreenchange",()=>{Di||(Io=!!document.fullscreenElement,oh())});addEventListener("message",n=>{if(!(!Di||n.source!==window.parent||!n.data)){if(n.data.allGames==="back"){da("heard"),rh()?$d():jd();return}n.data.allGames==="state"&&(Io=!!n.data.full,Po=!!n.data.can,oh())}});var rh=()=>!!document.querySelector(".layer.title");function jd(){let n=[...document.querySelectorAll(".layer [data-back]"),...document.querySelectorAll(".layer .corner.l button")].find(t=>t.getClientRects().length&&!t.disabled);n&&n.click()}if(Di)for(let n of["pointerup","click","keydown"])addEventListener(n,t=>{t.isTrusted&&da("touch")},!0);else qd({back:()=>{rh()||jd()},first:rh});Di&&da("hello");var zf=0,Yh=1,Hf=2;var ks=1,Gf=2,Br=3,fs=0,tn=1,Ze=2,zs=0,kr=1,Zh=2,$h=3,Jh=4,Vf=5;var Hs=100,Wf=101,Xf=102,qf=103,Yf=104,Zf=200,$f=201,Jf=202,Kf=203,Kh=204,Qh=205,Qf=206,jf=207,t0=208,e0=209,n0=210,i0=211,s0=212,r0=213,a0=214,ul=0,dl=1,fl=2,vr=3,pl=4,ml=5,gl=6,xl=7,jh=0,o0=1,l0=2,bi=0,tu=1,eu=2,nu=3,iu=4,su=5,ru=6,au=7;var ou=300,Vi=301,ps=302,no=303,io=304,Mr=1e3,pi=1001,_l=1002,Le=1003,ql=1004;var lu=1005;var wn=1006,c0=1007;var Gs=1008;var Dn=1009,cu=1010,hu=1011,zr=1012,Yl=1013,ii=1014,Rn=1015,si=1016,Zl=1017,$l=1018,Vs=1020,uu=35902,du=35899,fu=1021,pu=1022,ri=1023,gi=1026,Si=1027,Hr=1028,Jl=1029,ms=1030,Kl=1031;var Ql=1033,so=33776,ro=33777,ao=33778,oo=33779,jl=35840,tc=35841,ec=35842,nc=35843,ic=36196,sc=37492,rc=37496,ac=37488,oc=37489,lo=37490,lc=37491,cc=37808,hc=37809,uc=37810,dc=37811,fc=37812,pc=37813,mc=37814,gc=37815,xc=37816,_c=37817,yc=37818,vc=37819,Mc=37820,bc=37821,Sc=36492,Ec=36494,wc=36495,Tc=36283,Ac=36284,co=36285,Rc=36286;var wa=2300,yl=2301,cl=2302,Fh=2303,Oh=2400,Bh=2401,kh=2402;var h0=3200;var Cc=0,u0=1,Wi="",hn="srgb",Ta="srgb-linear",Aa="linear",be="srgb";var hl=7680,mu=7681;var gu=517;var d0=519,f0=512,p0=513,m0=514,xu=515,g0=516,x0=517,_u=518,yu=519,vu=35044;var Mu="300 es",qn=2e3,br=2001;function um(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var dm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(dm.Float16Array=Float16Array);function fm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ra(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function _0(){let n=Ra("canvas");return n.style.display="block",n}var tf={},Sr=null;function Ca(...n){let t="THREE."+n.shift();Sr?Sr("log",t,...n):console.log(t,...n)}function y0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Zt(...n){n=y0(n);let t="THREE."+n.shift();if(Sr)Sr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Vt(...n){n=y0(n);let t="THREE."+n.shift();if(Sr)Sr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function mi(...n){let t=n.join(" ");t in tf||(tf[t]=!0,Zt(...n))}function v0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var M0={[ul]:ul,[fl]:gl,[pl]:pl,[vr]:ml,[dl]:dl,[gl]:fl,[xl]:xl,[ml]:vr},xi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var lh=Math.PI/180,vl=180/Math.PI;function gs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]+"-"+xn[t&255]+xn[t>>8&255]+"-"+xn[t>>16&15|64]+xn[t>>24&255]+"-"+xn[e&63|128]+xn[e>>8&255]+"-"+xn[e>>16&255]+xn[e>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function oe(n,t,e){return Math.max(t,Math.min(e,n))}function pm(n,t){return(n%t+t)%t}function ch(n,t,e){return(1-e)*n+e*t}function Ic(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Pc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function b0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Pc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function S0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Pc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Au=class Au{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Au.prototype.isVector2=!0;var st=Au,Ge=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(f!==_||l!==u||c!==d||h!==p){let g=l*u+c*d+h*p+f*_;g<0&&(u=-u,d=-d,p=-p,_=-_,g=-g);let x=1-o;if(g<.9995){let M=Math.acos(g),b=Math.sin(M);x=Math.sin(x*M)/b,o=Math.sin(o*M)/b,l=l*x+u*o,c=c*x+d*o,h=h*x+p*o,f=f*x+_*o}else{l=l*x+u*o,c=c*x+d*o,h=h*x+p*o,f=f*x+_*o;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-o*d,t[e+2]=c*p+h*d+o*u-l*f,t[e+3]=h*p-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),u=l(i/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ru=class Ru{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ef.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ef.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return hh.copy(this).projectOnVector(t),this.sub(hh)}reflect(t){return this.sub(hh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ru.prototype.isVector3=!0;var L=Ru,hh=new L,ef=new Ge,Cu=class Cu{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],p=i[8],_=s[0],g=s[3],x=s[6],M=s[1],b=s[4],v=s[7],T=s[2],S=s[5],m=s[8];return r[0]=a*_+o*M+l*T,r[3]=a*g+o*b+l*S,r[6]=a*x+o*v+l*m,r[1]=c*_+h*M+f*T,r[4]=c*g+h*b+f*S,r[7]=c*x+h*v+f*m,r[2]=u*_+d*M+p*T,r[5]=u*g+d*b+p*S,r[8]=u*x+d*v+p*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=e*f+i*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=f*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uh.makeScale(t,e)),this}rotate(t){return mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uh.makeRotation(-t)),this}translate(t,e){return mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Cu.prototype.isMatrix3=!0;var Kt=Cu,uh=new Kt,nf=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sf=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mm(){let n={enabled:!0,workingColorSpace:Ta,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===be&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===be&&(s.r=yr(s.r),s.g=yr(s.g),s.b=yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wi?Aa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ta]:{primaries:t,whitePoint:i,transfer:Aa,toXYZ:nf,fromXYZ:sf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:t,whitePoint:i,transfer:be,toXYZ:nf,fromXYZ:sf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),n}var fe=mm();function ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function yr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var er,Ml=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{er===void 0&&(er=Ra("canvas")),er.width=t.width,er.height=t.height;let s=er.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=er}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ra("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ki(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ki(e[i]/255)*255):e[i]=ki(e[i]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gm=0,Er=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=gs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(dh(s[a].image)):r.push(dh(s[a]))}else r=dh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function dh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ml.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var xm=0,fh=new L,Tn=class n extends xi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=pi,s=pi,r=wn,a=Gs,o=ri,l=Dn,c=n.DEFAULT_ANISOTROPY,h=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=gs(),this.name="",this.source=new Er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fh).x}get height(){return this.source.getSize(fh).y}get depth(){return this.source.getSize(fh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ou)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mr:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case _l:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mr:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case _l:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=ou;Tn.DEFAULT_ANISOTROPY=1;var Iu=class Iu{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=oe(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],_=l[2],g=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,v=(d+1)/2,T=(x+1)/2,S=(h+u)/4,m=(f+_)/4,y=(p+g)/4;return b>v&&b>T?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=S/i,r=m/i):v>T?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=S/s,r=y/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=m/r,s=y/r),this.set(i,s,r,e),this}let M=Math.sqrt((g-p)*(g-p)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(f-_)/M,this.z=(u-h)/M,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Iu.prototype.isVector4=!0;var we=Iu,bl=class extends xi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Tn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Er(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends bl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ia=class extends Tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Le,this.minFilter=Le,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sl=class extends Tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Le,this.minFilter=Le,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Xl=class Xl{constructor(t,e,i,s,r,a,o,l,c,h,f,u,d,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,f,u,d,p,_,g)}set(t,e,i,s,r,a,o,l,c,h,f,u,d,p,_,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=u,x[3]=d,x[7]=p,x[11]=_,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/nr.setFromMatrixColumn(t,0).length(),r=1/nr.setFromMatrixColumn(t,1).length(),a=1/nr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,p=o*h,_=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,_=c*f;e[0]=u+_*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,_=c*f;e[0]=u-_*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,p=o*h,_=o*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-u*f,e[8]=p*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-_*f}else if(t.order==="XZY"){let u=a*l,d=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=a*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_m,t,ym)}lookAt(t,e,i){let s=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),ns.crossVectors(i,On),ns.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),ns.crossVectors(i,On)),ns.normalize(),Lo.crossVectors(On,ns),s[0]=ns.x,s[4]=Lo.x,s[8]=On.x,s[1]=ns.y,s[5]=Lo.y,s[9]=On.y,s[2]=ns.z,s[6]=Lo.z,s[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],p=i[2],_=i[6],g=i[10],x=i[14],M=i[3],b=i[7],v=i[11],T=i[15],S=s[0],m=s[4],y=s[8],C=s[12],A=s[1],N=s[5],z=s[9],I=s[13],F=s[2],D=s[6],H=s[10],k=s[14],$=s[3],X=s[7],j=s[11],lt=s[15];return r[0]=a*S+o*A+l*F+c*$,r[4]=a*m+o*N+l*D+c*X,r[8]=a*y+o*z+l*H+c*j,r[12]=a*C+o*I+l*k+c*lt,r[1]=h*S+f*A+u*F+d*$,r[5]=h*m+f*N+u*D+d*X,r[9]=h*y+f*z+u*H+d*j,r[13]=h*C+f*I+u*k+d*lt,r[2]=p*S+_*A+g*F+x*$,r[6]=p*m+_*N+g*D+x*X,r[10]=p*y+_*z+g*H+x*j,r[14]=p*C+_*I+g*k+x*lt,r[3]=M*S+b*A+v*F+T*$,r[7]=M*m+b*N+v*D+T*X,r[11]=M*y+b*z+v*H+T*j,r[15]=M*C+b*I+v*k+T*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],_=t[7],g=t[11],x=t[15],M=l*d-c*u,b=o*d-c*f,v=o*u-l*f,T=a*d-c*h,S=a*u-l*h,m=a*f-o*h;return e*(_*M-g*b+x*v)-i*(p*M-g*T+x*S)+s*(p*b-_*T+x*m)-r*(p*v-_*S+g*m)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],_=t[13],g=t[14],x=t[15],M=e*o-i*a,b=e*l-s*a,v=e*c-r*a,T=i*l-s*o,S=i*c-r*o,m=s*c-r*l,y=h*_-f*p,C=h*g-u*p,A=h*x-d*p,N=f*g-u*_,z=f*x-d*_,I=u*x-d*g,F=M*I-b*z+v*N+T*A-S*C+m*y;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/F;return t[0]=(o*I-l*z+c*N)*D,t[1]=(s*z-i*I-r*N)*D,t[2]=(_*m-g*S+x*T)*D,t[3]=(u*S-f*m-d*T)*D,t[4]=(l*A-a*I-c*C)*D,t[5]=(e*I-s*A+r*C)*D,t[6]=(g*v-p*m-x*b)*D,t[7]=(h*m-u*v+d*b)*D,t[8]=(a*z-o*A+c*y)*D,t[9]=(i*A-e*z-r*y)*D,t[10]=(p*S-_*v+x*M)*D,t[11]=(f*v-h*S-d*M)*D,t[12]=(o*C-a*N-l*y)*D,t[13]=(e*N-i*C+s*y)*D,t[14]=(_*b-p*T-g*M)*D,t[15]=(h*T-f*b+u*M)*D,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,_=a*h,g=a*f,x=o*f,M=l*c,b=l*h,v=l*f,T=i.x,S=i.y,m=i.z;return s[0]=(1-(_+x))*T,s[1]=(d+v)*T,s[2]=(p-b)*T,s[3]=0,s[4]=(d-v)*S,s[5]=(1-(u+x))*S,s[6]=(g+M)*S,s[7]=0,s[8]=(p+b)*m,s[9]=(g-M)*m,s[10]=(1-(u+_))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=nr.set(s[0],s[1],s[2]).length(),o=nr.set(s[4],s[5],s[6]).length(),l=nr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Kn.copy(this);let c=1/a,h=1/o,f=1/l;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=f,Kn.elements[9]*=f,Kn.elements[10]*=f,e.setFromRotationMatrix(Kn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=qn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===qn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===br)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=qn,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===qn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===br)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Xl.prototype.isMatrix4=!0;var ee=Xl,nr=new L,Kn=new ee,_m=new L(0,0,0),ym=new L(1,1,1),ns=new L,Lo=new L,On=new L,rf=new ee,af=new Ge,Ln=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return rf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return af.setFromEuler(this),this.setFromQuaternion(af,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var wr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},vm=0,of=new L,ir=new Ge,Ni=new ee,Do=new L,fa=new L,Mm=new L,bm=new Ge,lf=new L(1,0,0),cf=new L(0,1,0),hf=new L(0,0,1),uf={type:"added"},Sm={type:"removed"},sr={type:"childadded",child:null},ph={type:"childremoved",child:null},mh=!0,gh=!0,je=class n extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new L,e=new Ln,i=new Ge,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new Kt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=mh,this.matrixWorldAutoUpdate=gh,this.matrixWorldNeedsUpdate=!1,this.layers=new wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.multiply(ir),this}rotateOnWorldAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.premultiply(ir),this}rotateX(t){return this.rotateOnAxis(lf,t)}rotateY(t){return this.rotateOnAxis(cf,t)}rotateZ(t){return this.rotateOnAxis(hf,t)}translateOnAxis(t,e){return of.copy(t).applyQuaternion(this.quaternion),this.position.add(of.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lf,t)}translateY(t){return this.translateOnAxis(cf,t)}translateZ(t){return this.translateOnAxis(hf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Do.copy(t):Do.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(fa,Do,this.up):Ni.lookAt(Do,fa,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),ir.setFromRotationMatrix(Ni),this.quaternion.premultiply(ir.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Vt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uf),sr.child=t,this.dispatchEvent(sr),sr.child=null):Vt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sm),ph.child=t,this.dispatchEvent(ph),ph.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uf),sr.child=t,this.dispatchEvent(sr),sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,t,Mm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,bm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gh=t}};je.DEFAULT_UP=new L(0,1,0);var se=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},Em={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,i),x=this._getHandJoint(c,_);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Em)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new se;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},E0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function xh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ot=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=fe.workingColorSpace){if(t=pm(t,1),e=oe(e,0,1),i=oe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=xh(a,r,t+1/3),this.g=xh(a,r,t),this.b=xh(a,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=hn){function i(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){let i=E0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}copyLinearToSRGB(t){return this.r=yr(t.r),this.g=yr(t.g),this.b=yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return fe.workingToColorSpace(_n.copy(this),t),Math.round(oe(_n.r*255,0,255))*65536+Math.round(oe(_n.g*255,0,255))*256+Math.round(oe(_n.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(_n.copy(this),e);let i=_n.r,s=_n.g,r=_n.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(_n.copy(this),e),t.r=_n.r,t.g=_n.g,t.b=_n.b,t}getStyle(t=hn){fe.workingToColorSpace(_n.copy(this),t);let e=_n.r,i=_n.g,s=_n.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(Ss),Qn.s===0&&(Qn.h=Ss.h),Ss.s===0&&(Ss.h=Qn.h);let i=ch(Qn.h,Ss.h,e),s=ch(Qn.s,Ss.s,e),r=ch(Qn.l,Ss.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new Ot;Ot.NAMES=E0;var Pa=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ot(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ar=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},jn=new L,Ui=new L,_h=new L,Fi=new L,rr=new L,ar=new L,df=new L,yh=new L,vh=new L,Mh=new L,bh=new we,Sh=new we,Eh=new we,Rr=class n{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),jn.subVectors(t,e),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){jn.subVectors(s,e),Ui.subVectors(i,e),_h.subVectors(t,e);let a=jn.dot(jn),o=jn.dot(Ui),l=jn.dot(_h),c=Ui.dot(Ui),h=Ui.dot(_h),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fi.x),l.addScaledVector(a,Fi.y),l.addScaledVector(o,Fi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return bh.setScalar(0),Sh.setScalar(0),Eh.setScalar(0),bh.fromBufferAttribute(t,e),Sh.fromBufferAttribute(t,i),Eh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(bh,r.x),a.addScaledVector(Sh,r.y),a.addScaledVector(Eh,r.z),a}static isFrontFacing(t,e,i,s){return jn.subVectors(i,e),Ui.subVectors(t,e),jn.cross(Ui).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),jn.cross(Ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;rr.subVectors(s,i),ar.subVectors(r,i),yh.subVectors(t,i);let l=rr.dot(yh),c=ar.dot(yh);if(l<=0&&c<=0)return e.copy(i);vh.subVectors(t,s);let h=rr.dot(vh),f=ar.dot(vh);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(rr,a);Mh.subVectors(t,r);let d=rr.dot(Mh),p=ar.dot(Mh);if(p>=0&&d<=p)return e.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(ar,o);let g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return df.subVectors(r,s),o=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(df,o);let x=1/(g+_+u);return a=_*x,o=u*x,e.copy(i).addScaledVector(rr,a).addScaledVector(ar,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},An=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ti):ti.fromBufferAttribute(r,a),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),No.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),No.copy(i.boundingBox)),No.applyMatrix4(t.matrixWorld),this.union(No)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(pa),Uo.subVectors(this.max,pa),or.subVectors(t.a,pa),lr.subVectors(t.b,pa),cr.subVectors(t.c,pa),!wh(wm,or,lr,cr,Uo)))return!1;is.subVectors(lr,or),ss.subVectors(cr,lr),Es.subVectors(or,cr);let e=[0,-is.z,is.y,0,-ss.z,ss.y,0,-Es.z,Es.y,is.z,0,-is.x,ss.z,0,-ss.x,Es.z,0,-Es.x,-is.y,is.x,0,-ss.y,ss.x,0,-Es.y,Es.x,0];return wh(e,or,lr,cr,Uo)?(Fo.crossVectors(is,ss),e=[Fo.x,Fo.y,Fo.z],wh(e,or,lr,cr,Uo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Oi=[new L,new L,new L,new L,new L,new L,new L,new L],ti=new L,No=new An,or=new L,lr=new L,cr=new L,is=new L,ss=new L,Es=new L,pa=new L,Uo=new L,Fo=new L,ws=new L,wm=[1,0,0,0,1,0,0,0,1];function wh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ws.fromArray(n,r);let o=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),l=t.dot(ws),c=e.dot(ws),h=i.dot(ws);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ye=new L,Oo=new st,Tm=0,un=class extends xi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=vu,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=t!==void 0?Pc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Oo.fromBufferAttribute(this,e),Oo.applyMatrix3(t),this.setXY(e,Oo.x,Oo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):b0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):S0(t,this.array)}};var Cr=class extends un{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ir=class extends un{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ht=class extends un{constructor(t,e,i){super(new Float32Array(t),e,i)}},Am=new An,ma=new L,Th=new L,as=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Am.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ma.subVectors(t,this.center);let e=ma.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ma,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Th.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ma.copy(t.center).add(Th)),this.expandByPoint(ma.copy(t.center).sub(Th))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Rm=0,Xn=new ee,Ah=new je,hr=new L,Bn=new An,ga=new An,di=new L,Bo=new L,ko=new L,Re=class n extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(um(t)?Ir:Cr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,i){return Xn.makeTranslation(t,e,i),this.applyMatrix4(Xn),this}scale(t,e,i){return Xn.makeScale(t,e,i),this.applyMatrix4(Xn),this}lookAt(t){return Ah.lookAt(t),Ah.updateMatrix(),this.applyMatrix4(Ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ht(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Bo.addVectors(this.boundingBox.min,Bn.min),ko.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(Bo),this.boundingBox.expandByPoint(ko)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ga.setFromBufferAttribute(o),this.morphTargetsRelative?(Bo.addVectors(Bn.min,ga.min),ko.addVectors(Bn.max,ga.max),Bn.expandByPoint(Bo),Bn.expandByPoint(ko)):(Bn.expandByPoint(ga.min),Bn.expandByPoint(ga.max))}Bn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)di.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(di));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)di.fromBufferAttribute(o,c),l&&(hr.fromBufferAttribute(t,c),di.add(hr)),s=Math.max(s,i.distanceToSquared(di))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new un(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new L,l[C]=new L;let h=new L,f=new L,u=new L,d=new st,p=new st,_=new st,g=new L,x=new L;function M(C,A,N){c[C]=c[A]=c[N]=1,h.fromBufferAttribute(i,C),f.fromBufferAttribute(i,A),u.fromBufferAttribute(i,N),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),_.fromBufferAttribute(r,N),f.sub(h),u.sub(h),p.sub(d),_.sub(d);let z=1/(p.x*_.y-_.x*p.y);isFinite(z)&&(g.copy(f).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(z),x.copy(u).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(z),o[C].add(g),o[A].add(g),o[N].add(g),l[C].add(x),l[A].add(x),l[N].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,A=b.length;C<A;++C){let N=b[C],z=N.start,I=N.count;for(let F=z,D=Math.min(t.count,z+I);F<D;F+=3)M(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let v=new L,T=new L,S=new L,m=new L;function y(C){S.fromBufferAttribute(s,C),m.copy(S);let A=o[C];v.copy(A),v.sub(S.multiplyScalar(S.dot(A))).normalize(),v.lengthSq()===0&&(Math.abs(m.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(m,v).normalize()),T.crossVectors(m,A);let z=T.dot(l[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,z)}for(let C=0,A=i.count;C<A;++C)c[C]&&y(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new un(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,f=new L;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)di.fromBufferAttribute(t,e),di.normalize(),t.setXYZ(e,di.x,di.y,di.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let x=0;x<h;x++)u[p++]=c[d++]}return new un(u,h,f)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},La=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=vu,this.updateRanges=[],this.version=0,this.uuid=gs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ff(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ff(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function ff(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=gs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var En=new L,Pr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Pc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)En.fromBufferAttribute(this,e),En.applyMatrix4(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)En.fromBufferAttribute(this,e),En.applyNormalMatrix(t),this.setXYZ(e,En.x,En.y,En.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)En.fromBufferAttribute(this,e),En.transformDirection(t),this.setXYZ(e,En.x,En.y,En.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ca("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new un(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ca("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):b0(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):S0(t,this.data.array)}},Rh=new L,Cm=new L,Im=new Kt,ei=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Rh.subVectors(i,e).cross(Cm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Rh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Im.getNormalMatrix(t),s=this.coplanarPoint(Rh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Pm=0,zi=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=gs(),this.name="",this.type="Material",this.blending=kr,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kh,this.blendDst=Qh,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=d0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hl,this.stencilZFail=hl,this.stencilZPass=hl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ei().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new st().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},os=class extends zi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ur,xa=new L,dr=new L,fr=new L,pr=new st,_a=new st,w0=new ee,zo=new L,ya=new L,Ho=new L,pf=new st,Ch=new st,mf=new st,Cs=class extends je{constructor(t=new os){if(super(),this.isSprite=!0,this.type="Sprite",ur===void 0){ur=new Re;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new La(e,5);ur.setIndex([0,1,2,0,2,3]),ur.setAttribute("position",new Pr(i,3,0,!1)),ur.setAttribute("uv",new Pr(i,2,3,!1))}this.geometry=ur,this.material=t,this.center=new st(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Vt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),dr.setFromMatrixScale(this.matrixWorld),w0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),fr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&dr.multiplyScalar(-fr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Go(zo.set(-.5,-.5,0),fr,a,dr,s,r),Go(ya.set(.5,-.5,0),fr,a,dr,s,r),Go(Ho.set(.5,.5,0),fr,a,dr,s,r),pf.set(0,0),Ch.set(1,0),mf.set(1,1);let o=t.ray.intersectTriangle(zo,ya,Ho,!1,xa);if(o===null&&(Go(ya.set(-.5,.5,0),fr,a,dr,s,r),Ch.set(0,1),o=t.ray.intersectTriangle(zo,Ho,ya,!1,xa),o===null))return;let l=t.ray.origin.distanceTo(xa);l<t.near||l>t.far||e.push({distance:l,point:xa.clone(),uv:Rr.getInterpolation(xa,zo,ya,Ho,pf,Ch,mf,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Go(n,t,e,i,s,r){pr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(_a.x=r*pr.x-s*pr.y,_a.y=s*pr.x+r*pr.y):_a.copy(pr),n.copy(t),n.x+=_a.x,n.y+=_a.y,n.applyMatrix4(w0)}var Bi=new L,Ih=new L,Vo=new L,Wo=new L,Da=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ih.copy(t).add(e).multiplyScalar(.5),Vo.copy(e).sub(t).normalize(),Wo.copy(this.origin).sub(Ih);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Vo),o=Wo.dot(this.direction),l=-Wo.dot(Vo),c=Wo.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let _=1/h;f*=_,u*=_,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ih).addScaledVector(Vo,u),d}intersectSphere(t,e){if(t.radius<0)return null;Bi.subVectors(t.center,this.origin);let i=Bi.dot(this.direction),s=Bi.dot(Bi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,p=e.x-a.x,_=e.y-a.y,g=e.z-a.z,x=i.x-a.x,M=i.y-a.y,b=i.z-a.z,v=Math.abs(l),T=Math.abs(c),S=Math.abs(h),m,y,C,A,N,z,I,F,D,H,k,$;if(v>=T&&v>=S?(C=l,z=f,D=p,$=x,l>=0?(m=c,y=h,A=u,N=d,I=_,F=g,H=M,k=b):(m=h,y=c,A=d,N=u,I=g,F=_,H=b,k=M)):T>=S?(C=c,z=u,D=_,$=M,c>=0?(m=h,y=l,A=d,N=f,I=g,F=p,H=b,k=x):(m=l,y=h,A=f,N=d,I=p,F=g,H=x,k=b)):(C=h,z=d,D=g,$=b,h>=0?(m=l,y=c,A=f,N=u,I=p,F=_,H=x,k=M):(m=c,y=l,A=u,N=f,I=_,F=p,H=M,k=x)),C===0)return null;let X=m/C,j=y/C,lt=1/C,xt=A-X*z,Bt=N-j*z,Z=I-X*D,ct=F-j*D,ht=H-X*$,Dt=k-j*$,Mt=ht*ct-Dt*Z,zt=xt*Dt-Bt*ht,Ce=Z*Bt-ct*xt;if(s){if(Mt<0||zt<0||Ce<0)return null}else if((Mt<0||zt<0||Ce<0)&&(Mt>0||zt>0||Ce>0))return null;let Wt=Mt+zt+Ce;if(Wt===0)return null;let ae=lt*(Mt*z+zt*D+Ce*$);return(Wt>0?ae<0:ae>0)?null:this.at(ae/Wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ln=class extends zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},gf=new ee,Ts=new Da,Xo=new as,xf=new L,qo=new L,Yo=new L,Zo=new L,_f=new L,yf=new L,vf=new L,$o=new st,Jo=new st,Ko=new st,Ph=new we,Qo=new we,Mf=new L,jo=new L,ge=class extends je{constructor(t=new Re,e=new ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Qo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Ph.fromBufferAttribute(a[c],e),o?Qo.addScaledVector(Ph,f):Qo.addScaledVector(Ph.sub(i),f))}i.add(Qo)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xo.copy(i.boundingSphere),Xo.applyMatrix4(r),Ts.copy(t.ray).recast(t.near),!(Xo.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(Xo,xf)===null||Ts.origin.distanceToSquared(xf)>(t.far-t.near)**2))&&(gf.copy(r).invert(),Ts.copy(t.ray).applyMatrix4(gf),!(i.boundingBox!==null&&Ts.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ts)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let g=u[p],x=a[g.materialIndex],M=Math.max(g.start,d.start),b=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let v=M,T=b;v<T;v+=3){let S=o.getX(v),m=o.getX(v+1),y=o.getX(v+2);s=tl(this,x,t,i,c,h,f,S,m,y),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let g=p,x=_;g<x;g+=3){let M=o.getX(g),b=o.getX(g+1),v=o.getX(g+2);s=tl(this,a,t,i,c,h,f,M,b,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let g=u[p],x=a[g.materialIndex],M=Math.max(g.start,d.start),b=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=M,T=b;v<T;v+=3){let S=v,m=v+1,y=v+2;s=tl(this,x,t,i,c,h,f,S,m,y),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=p,x=_;g<x;g+=3){let M=g,b=g+1,v=g+2;s=tl(this,a,t,i,c,h,f,M,b,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Lm(n,t,e,i,s,r,a,o){let l;if(t.side===tn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===fs,o),l===null)return null;jo.copy(o),jo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(jo);return c<e.near||c>e.far?null:{distance:c,point:jo.clone(),object:n}}function tl(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,qo),n.getVertexAttribute("position",l,Yo),n.getVertexAttribute("position",c,Zo);let h=Lm(n,t,e,i,qo,Yo,Zo,Mf);if(h){let f=new L;Rr.getBarycoord(Mf,qo,Yo,Zo,f),s&&(n.getVertexAttribute("uv",o,$o),n.getVertexAttribute("uv",l,Jo),n.getVertexAttribute("uv",c,Ko),h.uv=new st().addScaledVector($o,f.x).addScaledVector(Jo,f.y).addScaledVector(Ko,f.z)),r&&(n.getVertexAttribute("uv1",o,$o),n.getVertexAttribute("uv1",l,Jo),n.getVertexAttribute("uv1",c,Ko),h.uv1=new st().addScaledVector($o,f.x).addScaledVector(Jo,f.y).addScaledVector(Ko,f.z)),a&&(n.getVertexAttribute("normal",o,_f),n.getVertexAttribute("normal",l,yf),n.getVertexAttribute("normal",c,vf),h.normal=new L().addScaledVector(_f,f.x).addScaledVector(yf,f.y).addScaledVector(vf,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new L,materialIndex:0};Rr.getNormal(qo,Yo,Zo,u.normal),h.face=u,h.barycoord=f}return h}var Is=class extends Tn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Le,h=Le,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Lr=class extends un{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},mr=new ee,bf=new ee,el=[],Sf=new An,Dm=new ee,va=new ge,Ma=new as,Ps=class extends ge{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Lr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Dm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new An),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,mr),Sf.copy(t.boundingBox).applyMatrix4(mr),this.boundingBox.union(Sf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new as),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,mr),Ma.copy(t.boundingSphere).applyMatrix4(mr),this.boundingSphere.union(Ma)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(va.geometry=this.geometry,va.material=this.material,va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ma.copy(this.boundingSphere),Ma.applyMatrix4(i),t.ray.intersectsSphere(Ma)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,mr),bf.multiplyMatrices(i,mr),va.matrixWorld=bf,va.raycast(t,el);for(let a=0,o=el.length;a<o;a++){let l=el[a];l.instanceId=r,l.object=this,e.push(l)}el.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Is(new Float32Array(s*this.count),s,this.count,Hr,Rn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},As=new as,Nm=new st(.5,.5),nl=new L,ls=class{constructor(t=new ei,e=new ei,i=new ei,s=new ei,r=new ei,a=new ei){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=qn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],_=r[9],g=r[10],x=r[11],M=r[12],b=r[13],v=r[14],T=r[15];if(s[0].setComponents(c-a,d-h,x-p,T-M).normalize(),s[1].setComponents(c+a,d+h,x+p,T+M).normalize(),s[2].setComponents(c+o,d+f,x+_,T+b).normalize(),s[3].setComponents(c-o,d-f,x-_,T-b).normalize(),i)s[4].setComponents(l,u,g,v).normalize(),s[5].setComponents(c-l,d-u,x-g,T-v).normalize();else if(s[4].setComponents(c-l,d-u,x-g,T-v).normalize(),e===qn)s[5].setComponents(c+l,d+u,x+g,T+v).normalize();else if(e===br)s[5].setComponents(l,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(t){As.center.set(0,0,0);let e=Nm.distanceTo(t.center);return As.radius=.7071067811865476+e,As.applyMatrix4(t.matrixWorld),this.intersectsSphere(As)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(nl.x=s.normal.x>0?t.max.x:t.min.x,nl.y=s.normal.y>0?t.max.y:t.min.y,nl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(nl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ef=new ee,El=class n{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ef.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ls),i[s].setFromProjectionMatrix(Ef,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ls),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Na=class extends Tn{constructor(t=[],e=Vi,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ls=class extends Tn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class extends Tn{constructor(t,e,i=ii,s,r,a,o=Le,l=Le,c,h=gi,f=1){if(h!==gi&&h!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Er(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ua=class extends Hi{constructor(t,e=ii,i=Vi,s,r,a=Le,o=Le,l,c=gi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Fa=class extends Tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},_i=class n extends Re{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(f,2));function p(_,g,x,M,b,v,T,S,m,y,C){let A=v/m,N=T/y,z=v/2,I=T/2,F=S/2,D=m+1,H=y+1,k=0,$=0,X=new L;for(let j=0;j<H;j++){let lt=j*N-I;for(let xt=0;xt<D;xt++){let Bt=xt*A-z;X[_]=Bt*M,X[g]=lt*b,X[x]=F,c.push(X.x,X.y,X.z),X[_]=0,X[g]=0,X[x]=S>0?1:-1,h.push(X.x,X.y,X.z),f.push(xt/m),f.push(1-j/y),k+=1}}for(let j=0;j<y;j++)for(let lt=0;lt<m;lt++){let xt=u+lt+D*j,Bt=u+lt+D*(j+1),Z=u+(lt+1)+D*(j+1),ct=u+(lt+1)+D*j;l.push(xt,Bt,ct),l.push(Bt,Z,ct),$+=6}o.addGroup(d,$,C),d+=$,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Oa=class n extends Re{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,p=i*2+r,_=s+1,g=new L,x=new L;for(let M=0;M<=p;M++){let b=0,v=0,T=0,S=0;if(M<=i){let C=M/i,A=C*Math.PI/2;v=-h-t*Math.cos(A),T=t*Math.sin(A),S=-t*Math.cos(A),b=C*f}else if(M<=i+r){let C=(M-i)/r;v=-h+C*e,T=t,S=0,b=f+C*u}else{let C=(M-i-r)/i,A=C*Math.PI/2;v=h+t*Math.sin(A),T=t*Math.cos(A),S=t*Math.sin(A),b=f+u+C*f}let m=Math.max(0,Math.min(1,b/d)),y=0;M===0?y=-.5/s:M===p&&(y=.5/s);for(let C=0;C<=s;C++){let A=C/s,N=A*Math.PI*2,z=Math.sin(N),I=Math.cos(N);x.x=-T*I,x.y=v,x.z=T*z,o.push(x.x,x.y,x.z),g.set(-T*I,S,T*z),g.normalize(),l.push(g.x,g.y,g.z),c.push(A+y,m)}if(M>0){let C=(M-1)*_;for(let A=0;A<s;A++){let N=C+A,z=C+A+1,I=M*_+A,F=M*_+A+1;a.push(N,z,I),a.push(z,F,I)}}}this.setIndex(a),this.setAttribute("position",new Ht(o,3)),this.setAttribute("normal",new Ht(l,3)),this.setAttribute("uv",new Ht(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ba=class n extends Re{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,h=new st;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=i+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ht(a,3)),this.setAttribute("normal",new Ht(o,3)),this.setAttribute("uv",new Ht(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},yi=class n extends Re{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,_=[],g=i/2,x=0;M(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ht(f,3)),this.setAttribute("normal",new Ht(u,3)),this.setAttribute("uv",new Ht(d,2));function M(){let v=new L,T=new L,S=0,m=(e-t)/i;for(let y=0;y<=r;y++){let C=[],A=y/r,N=A*(e-t)+t;for(let z=0;z<=s;z++){let I=z/s,F=I*l+o,D=Math.sin(F),H=Math.cos(F);T.x=N*D,T.y=-A*i+g,T.z=N*H,f.push(T.x,T.y,T.z),v.set(D,m,H).normalize(),u.push(v.x,v.y,v.z),d.push(I,1-A),C.push(p++)}_.push(C)}for(let y=0;y<s;y++)for(let C=0;C<r;C++){let A=_[C][y],N=_[C+1][y],z=_[C+1][y+1],I=_[C][y+1];(t>0||C!==0)&&(h.push(A,N,I),S+=3),(e>0||C!==r-1)&&(h.push(N,z,I),S+=3)}c.addGroup(x,S,0),x+=S}function b(v){let T=p,S=new st,m=new L,y=0,C=v===!0?t:e,A=v===!0?1:-1;for(let z=1;z<=s;z++)f.push(0,g*A,0),u.push(0,A,0),d.push(.5,.5),p++;let N=p;for(let z=0;z<=s;z++){let F=z/s*l+o,D=Math.cos(F),H=Math.sin(F);m.x=C*H,m.y=g*A,m.z=C*D,f.push(m.x,m.y,m.z),u.push(0,A,0),S.x=D*.5+.5,S.y=H*.5*A+.5,d.push(S.x,S.y),p++}for(let z=0;z<s;z++){let I=T+z,F=N+z;v===!0?h.push(F,F+1,I):h.push(F+1,F,I),y+=3}c.addGroup(x,y,v===!0?1:2),x+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ka=class n extends yi{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},za=class n extends Re{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Ht(r,3)),this.setAttribute("normal",new Ht(r.slice(),3)),this.setAttribute("uv",new Ht(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let b=new L,v=new L,T=new L;for(let S=0;S<e.length;S+=3)d(e[S+0],b),d(e[S+1],v),d(e[S+2],T),l(b,v,T,M)}function l(M,b,v,T){let S=T+1,m=[];for(let y=0;y<=S;y++){m[y]=[];let C=M.clone().lerp(v,y/S),A=b.clone().lerp(v,y/S),N=S-y;for(let z=0;z<=N;z++)z===0&&y===S?m[y][z]=C:m[y][z]=C.clone().lerp(A,z/N)}for(let y=0;y<S;y++)for(let C=0;C<2*(S-y)-1;C++){let A=Math.floor(C/2);C%2===0?(u(m[y][A+1]),u(m[y+1][A]),u(m[y][A])):(u(m[y][A+1]),u(m[y+1][A+1]),u(m[y+1][A]))}}function c(M){let b=new L;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(M),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function h(){let M=new L;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];let v=g(M)/2/Math.PI+.5,T=x(M)/Math.PI+.5;a.push(v,1-T)}p(),f()}function f(){for(let M=0;M<a.length;M+=6){let b=a[M+0],v=a[M+2],T=a[M+4],S=Math.max(b,v,T),m=Math.min(b,v,T);S>.9&&m<.1&&(b<.2&&(a[M+0]+=1),v<.2&&(a[M+2]+=1),T<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function d(M,b){let v=M*3;b.x=t[v+0],b.y=t[v+1],b.z=t[v+2]}function p(){let M=new L,b=new L,v=new L,T=new L,S=new st,m=new st,y=new st;for(let C=0,A=0;C<r.length;C+=9,A+=6){M.set(r[C+0],r[C+1],r[C+2]),b.set(r[C+3],r[C+4],r[C+5]),v.set(r[C+6],r[C+7],r[C+8]),S.set(a[A+0],a[A+1]),m.set(a[A+2],a[A+3]),y.set(a[A+4],a[A+5]),T.copy(M).add(b).add(v).divideScalar(3);let N=g(T);_(S,A+0,M,N),_(m,A+2,b,N),_(y,A+4,v,N)}}function _(M,b,v,T){T<0&&M.x===1&&(a[b]=M.x-1),v.x===0&&v.z===0&&(a[b]=T/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function x(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new st:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new L,s=[],r=[],a=[],o=new L,l=new ee;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(oe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(oe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Dr=class extends zn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new st){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},wl=class extends Dr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function bu(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var wf=new L,Tf=new L,Lh=new bu,Dh=new bu,Nh=new bu,ni=class extends zn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Tf.subVectors(s[0],s[1]).add(s[0]),c=Tf);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(wf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=wf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),Lh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,_,g),Dh.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,_,g),Nh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(Lh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Dh.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Nh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(Lh.calc(l),Dh.calc(l),Nh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Af(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Um(n,t){let e=1-n;return e*e*t}function Fm(n,t){return 2*(1-n)*n*t}function Om(n,t){return n*n*t}function Sa(n,t,e,i){return Um(n,t)+Fm(n,e)+Om(n,i)}function Bm(n,t){let e=1-n;return e*e*e*t}function km(n,t){let e=1-n;return 3*e*e*n*t}function zm(n,t){return 3*(1-n)*n*n*t}function Hm(n,t){return n*n*n*t}function Ea(n,t,e,i,s){return Bm(n,t)+km(n,e)+zm(n,i)+Hm(n,s)}var Ha=class extends zn{constructor(t=new st,e=new st,i=new st,s=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new st){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ea(t,s.x,r.x,a.x,o.x),Ea(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Tl=class extends zn{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ea(t,s.x,r.x,a.x,o.x),Ea(t,s.y,r.y,a.y,o.y),Ea(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ga=class extends zn{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Al=class extends zn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Va=class extends zn{constructor(t=new st,e=new st,i=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new st){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Sa(t,s.x,r.x,a.x),Sa(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wa=class extends zn{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Sa(t,s.x,r.x,a.x),Sa(t,s.y,r.y,a.y),Sa(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xa=class extends zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(Af(o,l.x,c.x,h.x,f.x),Af(o,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new st().fromArray(s))}return this}},Rl=Object.freeze({__proto__:null,ArcCurve:wl,CatmullRomCurve3:ni,CubicBezierCurve:Ha,CubicBezierCurve3:Tl,EllipseCurve:Dr,LineCurve:Ga,LineCurve3:Al,QuadraticBezierCurve:Va,QuadraticBezierCurve3:Wa,SplineCurve:Xa}),Cl=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Rl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},qa=class extends Cl{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ga(this.currentPoint.clone(),new st(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Va(this.currentPoint.clone(),new st(t,e),new st(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Ha(this.currentPoint.clone(),new st(t,e),new st(i,s),new st(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Xa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Dr(t,e,i,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ds=class extends qa{constructor(t){super(t),this.uuid=gs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new qa().fromJSON(s))}return this}};function Gm(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=T0(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Ym(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,f=l;for(let u=e;u<s;u+=e){let d=n[u],p=n[u+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Ya(r,a,e,o,l,c,0),a}function T0(n,t,e,i,s){let r;if(s===sg(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Rf(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Rf(a/i|0,n[a],n[a+1],r);return r&&Nr(r,r.next)&&($a(r),r=r.next),r}function Ns(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Nr(e,e.next)||Oe(e.prev,e,e.next)===0)){if($a(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ya(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Qm(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Wm(n,i,s,r):Vm(n)){t.push(l.i,n.i,c.i),$a(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Xm(Ns(n),t),Ya(n,t,e,i,s,r,2)):a===2&&qm(n,t,e,i,s,r):Ya(Ns(n),t,e,i,s,r,1);break}}}function Vm(n){let t=n.prev,e=n,i=n.next;if(Oe(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&ba(s,o,r,l,a,c,p.x,p.y)&&Oe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Wm(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Oe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(h,f,u),_=Math.max(o,l,c),g=Math.max(h,f,u),x=zh(d,p,t,e,i),M=zh(_,g,t,e,i),b=n.prevZ,v=n.nextZ;for(;b&&b.z>=x&&v&&v.z<=M;){if(b.x>=d&&b.x<=_&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&ba(o,h,l,f,c,u,b.x,b.y)&&Oe(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=d&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&ba(o,h,l,f,c,u,v.x,v.y)&&Oe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=x;){if(b.x>=d&&b.x<=_&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&ba(o,h,l,f,c,u,b.x,b.y)&&Oe(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=M;){if(v.x>=d&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&ba(o,h,l,f,c,u,v.x,v.y)&&Oe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Xm(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Nr(i,s)&&R0(i,e,e.next,s)&&Za(i,s)&&Za(s,i)&&(t.push(i.i,e.i,s.i),$a(e),$a(e.next),e=n=s),e=e.next}while(e!==n);return Ns(e)}function qm(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&eg(a,o)){let l=C0(a,o);a=Ns(a,a.next),l=Ns(l,l.next),Ya(a,t,e,i,s,r,0),Ya(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Ym(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=T0(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(tg(c))}s.sort(Zm);for(let r=0;r<s.length;r++)e=$m(s[r],e);return e}function Zm(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function $m(n,t){let e=Jm(n,t);if(!e)return t;let i=C0(e,n);return Ns(i,i.next),Ns(e,e.next)}function Jm(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Nr(n,e))return e;do{if(Nr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&A0(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);Za(e,n)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&Km(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function Km(n,t){return Oe(n.prev,n,t.prev)<0&&Oe(t.next,n,n.next)<0}function Qm(n,t,e,i){let s=n;do s.z===0&&(s.z=zh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,jm(s)}function jm(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function zh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function tg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function A0(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function ba(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&A0(n,t,e,i,s,r,a,o)}function eg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!ng(n,t)&&(Za(n,t)&&Za(t,n)&&ig(n,t)&&(Oe(n.prev,n,t.prev)||Oe(n,t.prev,t))||Nr(n,t)&&Oe(n.prev,n,n.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Nr(n,t){return n.x===t.x&&n.y===t.y}function R0(n,t,e,i){let s=sl(Oe(n,t,e)),r=sl(Oe(n,t,i)),a=sl(Oe(e,i,n)),o=sl(Oe(e,i,t));return!!(s!==r&&a!==o||s===0&&il(n,e,t)||r===0&&il(n,i,t)||a===0&&il(e,n,i)||o===0&&il(e,t,i))}function il(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function sl(n){return n>0?1:n<0?-1:0}function ng(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&R0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Za(n,t){return Oe(n.prev,n,n.next)<0?Oe(n,t,n.next)>=0&&Oe(n,n.prev,t)>=0:Oe(n,t,n.prev)<0||Oe(n,n.next,t)<0}function ig(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function C0(n,t){let e=Hh(n.i,n.x,n.y),i=Hh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Rf(n,t,e,i){let s=Hh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function $a(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Hh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sg(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Gh=class{static triangulate(t,e,i=2){return Gm(t,e,i)}},Rs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Cf(t),If(i,t);let a=t.length;e.forEach(Cf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,If(i,e[l]);let o=Gh.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Cf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function If(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ur=class n extends Re{constructor(t=new Ds([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Ht(s,3)),this.setAttribute("uv",new Ht(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:rg,b,v=!1,T,S,m,y;if(x){b=x.getSpacedPoints(h),v=!0,u=!1;let nt=x.isCatmullRomCurve3?x.closed:!1;T=x.computeFrenetFrames(h,nt),S=new L,m=new L,y=new L}u||(g=0,d=0,p=0,_=0);let C=o.extractPoints(c),A=C.shape,N=C.holes;!Rs.isClockWise(A)&&(A=A.reverse());for(let nt=0,mt=N.length;nt<mt;nt++){let dt=N[nt];Rs.isClockWise(dt)&&(N[nt]=dt.reverse())}function I(nt){let dt=10000000000000001e-36,Ct=nt[0];for(let bt=1;bt<=nt.length;bt++){let Qt=bt%nt.length,Ft=nt[Qt],le=Ft.x-Ct.x,ue=Ft.y-Ct.y,ve=le*le+ue*ue,B=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(Ct.x),Math.abs(Ct.y)),Xe=dt*B*B;if(ve<=Xe){nt.splice(Qt,1),bt--;continue}Ct=Ft}}I(A),N.forEach(I);let F=N.length,D=A;for(let nt=0;nt<F;nt++){let mt=N[nt];A=A.concat(mt)}function H(nt,mt,dt){return mt||Vt("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(mt,dt)}let k=A.length;function $(nt,mt,dt){let Ct,bt,Qt,Ft=nt.x-mt.x,le=nt.y-mt.y,ue=dt.x-nt.x,ve=dt.y-nt.y,B=Ft*Ft+le*le,Xe=Ft*ve-le*ue;if(Math.abs(Xe)>Number.EPSILON){let ce=Math.sqrt(B),Se=Math.sqrt(ue*ue+ve*ve),ft=mt.x-le/ce,ze=mt.y+Ft/ce,Xt=dt.x-ve/Se,Jt=dt.y+ue/Se,P=((Xt-ft)*ve-(Jt-ze)*ue)/(Ft*ve-le*ue);Ct=ft+Ft*P-nt.x,bt=ze+le*P-nt.y;let E=Ct*Ct+bt*bt;if(E<=2)return new st(Ct,bt);Qt=Math.sqrt(E/2)}else{let ce=!1;Ft>Number.EPSILON?ue>Number.EPSILON&&(ce=!0):Ft<-Number.EPSILON?ue<-Number.EPSILON&&(ce=!0):Math.sign(le)===Math.sign(ve)&&(ce=!0),ce?(Ct=-le,bt=Ft,Qt=Math.sqrt(B)):(Ct=Ft,bt=le,Qt=Math.sqrt(B/2))}return new st(Ct/Qt,bt/Qt)}let X=[];for(let nt=0,mt=D.length,dt=mt-1,Ct=nt+1;nt<mt;nt++,dt++,Ct++)dt===mt&&(dt=0),Ct===mt&&(Ct=0),X[nt]=$(D[nt],D[dt],D[Ct]);let j=[],lt,xt=X.concat();for(let nt=0,mt=F;nt<mt;nt++){let dt=N[nt];lt=[];for(let Ct=0,bt=dt.length,Qt=bt-1,Ft=Ct+1;Ct<bt;Ct++,Qt++,Ft++)Qt===bt&&(Qt=0),Ft===bt&&(Ft=0),lt[Ct]=$(dt[Ct],dt[Qt],dt[Ft]);j.push(lt),xt=xt.concat(lt)}let Bt;if(g===0)Bt=Rs.triangulateShape(D,N);else{let nt=[],mt=[];for(let dt=0;dt<g;dt++){let Ct=dt/g,bt=d*Math.cos(Ct*Math.PI/2),Qt=p*Math.sin(Ct*Math.PI/2)+_;for(let Ft=0,le=D.length;Ft<le;Ft++){let ue=H(D[Ft],X[Ft],Qt);zt(ue.x,ue.y,-bt),Ct===0&&nt.push(ue)}for(let Ft=0,le=F;Ft<le;Ft++){let ue=N[Ft];lt=j[Ft];let ve=[];for(let B=0,Xe=ue.length;B<Xe;B++){let ce=H(ue[B],lt[B],Qt);zt(ce.x,ce.y,-bt),Ct===0&&ve.push(ce)}Ct===0&&mt.push(ve)}}Bt=Rs.triangulateShape(nt,mt)}let Z=Bt.length,ct=p+_;for(let nt=0;nt<k;nt++){let mt=u?H(A[nt],xt[nt],ct):A[nt];v?(m.copy(T.normals[0]).multiplyScalar(mt.x),S.copy(T.binormals[0]).multiplyScalar(mt.y),y.copy(b[0]).add(m).add(S),zt(y.x,y.y,y.z)):zt(mt.x,mt.y,0)}for(let nt=1;nt<=h;nt++)for(let mt=0;mt<k;mt++){let dt=u?H(A[mt],xt[mt],ct):A[mt];v?(m.copy(T.normals[nt]).multiplyScalar(dt.x),S.copy(T.binormals[nt]).multiplyScalar(dt.y),y.copy(b[nt]).add(m).add(S),zt(y.x,y.y,y.z)):zt(dt.x,dt.y,f/h*nt)}for(let nt=g-1;nt>=0;nt--){let mt=nt/g,dt=d*Math.cos(mt*Math.PI/2),Ct=p*Math.sin(mt*Math.PI/2)+_;for(let bt=0,Qt=D.length;bt<Qt;bt++){let Ft=H(D[bt],X[bt],Ct);zt(Ft.x,Ft.y,f+dt)}for(let bt=0,Qt=N.length;bt<Qt;bt++){let Ft=N[bt];lt=j[bt];for(let le=0,ue=Ft.length;le<ue;le++){let ve=H(Ft[le],lt[le],Ct);v?zt(ve.x,ve.y+b[h-1].y,b[h-1].x+dt):zt(ve.x,ve.y,f+dt)}}}ht(),Dt();function ht(){let nt=s.length/3;if(u){let mt=0,dt=k*mt;for(let Ct=0;Ct<Z;Ct++){let bt=Bt[Ct];Ce(bt[2]+dt,bt[1]+dt,bt[0]+dt)}mt=h+g*2,dt=k*mt;for(let Ct=0;Ct<Z;Ct++){let bt=Bt[Ct];Ce(bt[0]+dt,bt[1]+dt,bt[2]+dt)}}else{for(let mt=0;mt<Z;mt++){let dt=Bt[mt];Ce(dt[2],dt[1],dt[0])}for(let mt=0;mt<Z;mt++){let dt=Bt[mt];Ce(dt[0]+k*h,dt[1]+k*h,dt[2]+k*h)}}i.addGroup(nt,s.length/3-nt,0)}function Dt(){let nt=s.length/3,mt=0;Mt(D,mt),mt+=D.length;for(let dt=0,Ct=N.length;dt<Ct;dt++){let bt=N[dt];Mt(bt,mt),mt+=bt.length}i.addGroup(nt,s.length/3-nt,1)}function Mt(nt,mt){let dt=nt.length;for(;--dt>=0;){let Ct=dt,bt=dt-1;bt<0&&(bt=nt.length-1);for(let Qt=0,Ft=h+g*2;Qt<Ft;Qt++){let le=k*Qt,ue=k*(Qt+1),ve=mt+Ct+le,B=mt+bt+le,Xe=mt+bt+ue,ce=mt+Ct+ue;Wt(ve,B,Xe,ce)}}}function zt(nt,mt,dt){l.push(nt),l.push(mt),l.push(dt)}function Ce(nt,mt,dt){ae(nt),ae(mt),ae(dt);let Ct=s.length/3,bt=M.generateTopUV(i,s,Ct-3,Ct-2,Ct-1);xe(bt[0]),xe(bt[1]),xe(bt[2])}function Wt(nt,mt,dt,Ct){ae(nt),ae(mt),ae(Ct),ae(mt),ae(dt),ae(Ct);let bt=s.length/3,Qt=M.generateSideWallUV(i,s,bt-6,bt-3,bt-2,bt-1);xe(Qt[0]),xe(Qt[1]),xe(Qt[3]),xe(Qt[1]),xe(Qt[2]),xe(Qt[3])}function ae(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function xe(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return ag(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Rl[s.type]().fromJSON(s)),new n(i,t.options)}},rg={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new st(r,a),new st(o,l),new st(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],_=t[r*3],g=t[r*3+1],x=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new st(a,1-l),new st(c,1-f),new st(u,1-p),new st(_,1-x)]:[new st(o,1-l),new st(h,1-f),new st(d,1-p),new st(g,1-x)]}};function ag(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Us=class n extends za{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Gi=class n extends Re{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=oe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new L,u=new st,d=new L,p=new L,_=new L,g=0,x=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,d.x=x*1,d.y=-g,d.z=x*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,d.x=x*1,d.y=-g,d.z=x*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(p)}for(let M=0;M<=e;M++){let b=i+M*h*s,v=Math.sin(b),T=Math.cos(b);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*v,f.y=t[S].y,f.z=t[S].x*T,a.push(f.x,f.y,f.z),u.x=M/e,u.y=S/(t.length-1),o.push(u.x,u.y);let m=l[3*S+0]*v,y=l[3*S+1],C=l[3*S+0]*T;c.push(m,y,C)}}for(let M=0;M<e;M++)for(let b=0;b<t.length-1;b++){let v=b+M*t.length,T=v,S=v+t.length,m=v+t.length+1,y=v+1;r.push(T,S,y),r.push(m,y,S)}this.setIndex(r),this.setAttribute("position",new Ht(a,3)),this.setAttribute("uv",new Ht(o,2)),this.setAttribute("normal",new Ht(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},Fr=class n extends za{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},vi=class n extends Re{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],p=[],_=[],g=[];for(let x=0;x<h;x++){let M=x*u-a;for(let b=0;b<c;b++){let v=b*f-r;p.push(v,-M,0),_.push(0,0,1),g.push(b/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let M=0;M<o;M++){let b=M+c*x,v=M+c*(x+1),T=M+1+c*(x+1),S=M+1+c*x;d.push(b,v,S),d.push(v,T,S)}this.setIndex(d),this.setAttribute("position",new Ht(p,3)),this.setAttribute("normal",new Ht(_,3)),this.setAttribute("uv",new Ht(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ja=class n extends Re{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new L,p=new st;for(let _=0;_<=s;_++){for(let g=0;g<=i;g++){let x=r+g/i*a;d.x=f*Math.cos(x),d.y=f*Math.sin(x),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let _=0;_<s;_++){let g=_*(i+1);for(let x=0;x<i;x++){let M=x+g,b=M,v=M+i+1,T=M+i+2,S=M+1;o.push(b,v,S),o.push(v,T,S)}}this.setIndex(o),this.setAttribute("position",new Ht(l,3)),this.setAttribute("normal",new Ht(c,3)),this.setAttribute("uv",new Ht(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var De=class n extends Re{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new L,u=new L,d=[],p=[],_=[],g=[];for(let x=0;x<=i;x++){let M=[],b=x/i,v=a+b*o,T=t*Math.cos(v),S=Math.sqrt(t*t-T*T),m=0;x===0&&a===0?m=.5/e:x===i&&l===Math.PI&&(m=-.5/e);for(let y=0;y<=e;y++){let C=y/e,A=s+C*r;f.x=-S*Math.cos(A),f.y=T,f.z=S*Math.sin(A),p.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),g.push(C+m,1-b),M.push(c++)}h.push(M)}for(let x=0;x<i;x++)for(let M=0;M<e;M++){let b=h[x][M+1],v=h[x][M],T=h[x+1][M],S=h[x+1][M+1];(x!==0||a>0)&&d.push(b,v,S),(x!==i-1||l<Math.PI)&&d.push(v,T,S)}this.setIndex(d),this.setAttribute("position",new Ht(p,3)),this.setAttribute("normal",new Ht(_,3)),this.setAttribute("uv",new Ht(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Fs=class n extends Re{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new L,d=new L,p=new L;for(let _=0;_<=i;_++){let g=a+_/i*o;for(let x=0;x<=s;x++){let M=x/s*r;d.x=(t+e*Math.cos(g))*Math.cos(M),d.y=(t+e*Math.cos(g))*Math.sin(M),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(x/s),f.push(_/i)}}for(let _=1;_<=i;_++)for(let g=1;g<=s;g++){let x=(s+1)*_+g-1,M=(s+1)*(_-1)+g-1,b=(s+1)*(_-1)+g,v=(s+1)*_+g;l.push(x,M,v),l.push(M,b,v)}this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var cs=class n extends Re{constructor(t=new Wa(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new st,h=new L,f=[],u=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Ht(f,3)),this.setAttribute("normal",new Ht(u,3)),this.setAttribute("uv",new Ht(d,2));function _(){for(let b=0;b<e;b++)g(b);g(r===!1?e:0),M(),x()}function g(b){h=t.getPointAt(b/e,h);let v=a.normals[b],T=a.binormals[b];for(let S=0;S<=s;S++){let m=S/s*Math.PI*2,y=Math.sin(m),C=-Math.cos(m);l.x=C*v.x+y*T.x,l.y=C*v.y+y*T.y,l.z=C*v.z+y*T.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,f.push(o.x,o.y,o.z)}}function x(){for(let b=1;b<=e;b++)for(let v=1;v<=s;v++){let T=(s+1)*(b-1)+(v-1),S=(s+1)*b+(v-1),m=(s+1)*b+v,y=(s+1)*(b-1)+v;p.push(T,S,y),p.push(S,m,y)}}function M(){for(let b=0;b<=e;b++)for(let v=0;v<=s;v++)c.x=b/e,c.y=v/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Rl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ws(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Pf(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Pf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function vn(n){let t={};for(let e=0;e<n.length;e++){let i=Ws(n[e]);for(let s in i)t[s]=i[s]}return t}function Pf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function og(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Su(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var I0={clone:Ws,merge:vn},lg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yn=class extends zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lg,this.fragmentShader=cg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ws(t.uniforms),this.uniformsGroups=og(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ot().setHex(s.value);break;case"v2":this.uniforms[i].value=new st().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new we().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ee().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Il=class extends Yn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Mi=class extends zi{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ot(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cc,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Pl=class extends zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=h0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ll=class extends zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function gr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function rl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var hs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Dl=class extends hs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oh,endingEnd:Oh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bh:r=t,o=2*e-i;break;case kh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Bh:a=t,l=2*i-e;break;case kh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),_=p*p,g=_*p,x=-u*g+2*u*_-u*p,M=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*p+1,b=(-1-d)*g+(1.5+d)*_+.5*p,v=d*g-d*_;for(let T=0;T!==o;++T)r[T]=x*a[h+T]+M*a[c+T]+b*a[l+T]+v*a[f+T];return r}},Nl=class extends hs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Ul=class extends hs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fl=class extends hs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(i-e)/(s-e),_=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*_+a[l+g]*p;return r}let u=o*2,d=t-1;for(let p=0;p!==o;++p){let _=a[c+p],g=a[l+p],x=d*u+p*2,M=f[x],b=f[x+1],v=t*u+p*2,T=h[v],S=h[v+1],m=ug(i,e,M,T,s);r[p]=P0(m,_,b,S,g)}return r}};function P0(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function hg(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function ug(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=P0(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=hg(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Hn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=gr(e,this.TimeBufferType),this.values=gr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:gr(t.times,Array),values:gr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),rl(t.settings)&&(i.settings={inTangents:gr(t.settings.inTangents,Array),outTangents:gr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case wa:e=this.InterpolantFactoryMethodDiscrete;break;case yl:e=this.InterpolantFactoryMethodLinear;break;case cl:e=this.InterpolantFactoryMethodSmooth;break;case Fh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Zt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wa;case this.InterpolantFactoryMethodLinear:return yl;case this.InterpolantFactoryMethodSmooth:return cl;case this.InterpolantFactoryMethodBezier:return Fh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;rl(this.settings)&&(Lf(this.settings.inTangents,t),Lf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;rl(this.settings)&&(Df(this.settings.inTangents,t),Df(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Vt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Vt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Vt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Vt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&fm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Vt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===cl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*i,u=f-i,d=f+i;for(let p=0;p!==i;++p){let _=e[f+p];if(_!==e[u+p]||_!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,u=a*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,rl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Lf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Df(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=yl;var us=class extends Hn{constructor(t,e,i){super(t,e,i)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=wa;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var Ol=class extends Hn{constructor(t,e,i,s){super(t,e,i,s)}};Ol.prototype.ValueTypeName="color";var Bl=class extends Hn{constructor(t,e,i,s){super(t,e,i,s)}};Bl.prototype.ValueTypeName="number";var kl=class extends hs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ge.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ka=class extends Hn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new kl(this.times,this.values,this.getValueSize(),t)}};Ka.prototype.ValueTypeName="quaternion";Ka.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Hn{constructor(t,e,i){super(t,e,i)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=wa;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var zl=class extends Hn{constructor(t,e,i,s){super(t,e,i,s)}};zl.prototype.ValueTypeName="vector";var Hl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},L0=new Hl,Gl=class{constructor(t){this.manager=t!==void 0?t:L0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qa=class extends je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Os=class extends Qa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Uh=new ee,Nf=new L,Uf=new L,Vl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ls,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Nf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nf),Uf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Uf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Uh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Uh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===br||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Uh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},al=new L,ol=new Ge,fi=new L,ja=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(al,ol,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(al,ol,fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(al,ol,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(al,ol,fi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},rs=new L,Ff=new st,Of=new st,yn=class extends ja{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(lh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vl*2*Math.atan(Math.tan(lh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rs.x,rs.y).multiplyScalar(-t/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(rs.x,rs.y).multiplyScalar(-t/rs.z)}getViewSize(t,e){return this.getViewBounds(t,Ff,Of),e.subVectors(Of,Ff)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(lh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var to=class extends ja{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vh=class extends Vl{constructor(){super(new to(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bs=class extends Qa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new Vh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var xr=-90,_r=1,Or=class extends je{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(xr,_r,t,e);s.layers=this.layers,this.add(s);let r=new yn(xr,_r,t,e);r.layers=this.layers,this.add(r);let a=new yn(xr,_r,t,e);a.layers=this.layers,this.add(a);let o=new yn(xr,_r,t,e);o.layers=this.layers,this.add(o);let l=new yn(xr,_r,t,e);l.layers=this.layers,this.add(l);let c=new yn(xr,_r,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===br)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Wl=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Eu="\\[\\]\\.:\\/",dg=new RegExp("["+Eu+"]","g"),wu="[^"+Eu+"]",fg="[^"+Eu.replace("\\.","")+"]",pg=/((?:WC+[\/:])*)/.source.replace("WC",wu),mg=/(WCOD+)?/.source.replace("WCOD",fg),gg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wu),xg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wu),_g=new RegExp("^"+pg+mg+gg+xg+"$"),yg=["material","materials","bones","map"],ll=["__proto__","constructor","prototype"],Wh=class{constructor(t,e,i){let s=i||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Pe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dg,"")}static parseTrackName(t){let e=_g.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);yg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ll.includes(i)||ll.includes(e.objectIndex)||ll.includes(s)||ll.includes(r)){Vt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Vt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Vt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=Wh;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var WM=new Float32Array(1);var Bf=new ee,eo=class{constructor(t,e,i=0,s=1/0){this.ray=new Da(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new wr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Vt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Bf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bf),this}intersectObject(t,e=!0,i=[]){return Xh(t,this,i,e),i.sort(kf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Xh(t[s],this,i,e);return i.sort(kf),i}};function kf(n,t){return n.distance-t.distance}function Xh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Xh(r[a],t,e,!0)}}var Pu=class Pu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Pu.prototype.isMatrix2=!0;var qh=Pu;function Tu(n,t,e,i){let s=vg(i);switch(e){case fu:return n*t;case Hr:return n*t/s.components*s.byteLength;case Jl:return n*t/s.components*s.byteLength;case ms:return n*t*2/s.components*s.byteLength;case Kl:return n*t*2/s.components*s.byteLength;case pu:return n*t*3/s.components*s.byteLength;case ri:return n*t*4/s.components*s.byteLength;case Ql:return n*t*4/s.components*s.byteLength;case so:case ro:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ao:case oo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tc:case nc:return Math.max(n,16)*Math.max(t,8)/4;case jl:case ec:return Math.max(n,8)*Math.max(t,8)/2;case ic:case sc:case ac:case oc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case rc:case lo:case lc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case cc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case uc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case dc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case fc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case pc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case mc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case gc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case xc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case _c:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case yc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case vc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Mc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case bc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Sc:case Ec:case wc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Tc:case Ac:return Math.ceil(n/4)*Math.ceil(t/4)*8;case co:case Rc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vg(n){switch(n){case Dn:case cu:return{byteLength:1,components:1};case zr:case hu:case si:return{byteLength:2,components:1};case Zl:case $l:return{byteLength:2,components:4};case ii:case Yl:case Rn:return{byteLength:4,components:1};case uu:case du:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function tp(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Tg(n){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let f=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let _=u[d],g=u[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,_=u.length;p<_;p++){let g=u[p];n.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Ag=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Cg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ig=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Ng=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ug=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Fg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Og=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,zg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Hg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Jg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Kg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Qg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ex=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ix=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,rx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ax=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ox=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,cx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ux=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,px=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,_x=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,yx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ex=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,wx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Tx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ax=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Cx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Px=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ux=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Fx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ox=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Vx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Xx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,qx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$x=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Jx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,t_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,n_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,s_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,r_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,a_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,c_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,h_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,u_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,d_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,p_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,g_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,x_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,__=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,v_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,M_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,b_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,S_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,E_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,w_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,D_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,N_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,U_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,F_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,k_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,z_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,H_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,G_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,V_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,W_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,X_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,q_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Y_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Z_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,J_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,K_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Q_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,j_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,e1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,n1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,i1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,s1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,r1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,re={alphahash_fragment:Ag,alphahash_pars_fragment:Rg,alphamap_fragment:Cg,alphamap_pars_fragment:Ig,alphatest_fragment:Pg,alphatest_pars_fragment:Lg,aomap_fragment:Dg,aomap_pars_fragment:Ng,batching_pars_vertex:Ug,batching_vertex:Fg,begin_vertex:Og,beginnormal_vertex:Bg,bsdfs:kg,iridescence_fragment:zg,bumpmap_pars_fragment:Hg,clipping_planes_fragment:Gg,clipping_planes_pars_fragment:Vg,clipping_planes_pars_vertex:Wg,clipping_planes_vertex:Xg,color_fragment:qg,color_pars_fragment:Yg,color_pars_vertex:Zg,color_vertex:$g,common:Jg,defaultnormal_vertex:Kg,displacementmap_pars_vertex:Qg,displacementmap_vertex:jg,emissivemap_fragment:tx,emissivemap_pars_fragment:ex,colorspace_fragment:nx,colorspace_pars_fragment:ix,envmap_fragment:sx,envmap_common_pars_fragment:rx,envmap_pars_fragment:ax,envmap_pars_vertex:ox,envmap_physical_pars_fragment:_x,envmap_vertex:lx,fog_vertex:cx,fog_pars_vertex:hx,fog_fragment:ux,fog_pars_fragment:dx,gradientmap_pars_fragment:fx,lightmap_pars_fragment:px,lights_lambert_fragment:mx,lights_lambert_pars_fragment:gx,lights_pars_begin:xx,lights_toon_fragment:yx,lights_toon_pars_fragment:vx,lights_phong_fragment:Mx,lights_phong_pars_fragment:bx,lights_physical_fragment:Sx,lights_physical_pars_fragment:Ex,lights_fragment_begin:wx,lights_fragment_maps:Tx,lights_fragment_end:Ax,lightprobes_pars_fragment:Rx,logdepthbuf_fragment:Cx,logdepthbuf_pars_fragment:Ix,logdepthbuf_pars_vertex:Px,logdepthbuf_vertex:Lx,map_fragment:Dx,map_pars_fragment:Nx,map_particle_fragment:Ux,map_particle_pars_fragment:Fx,metalnessmap_fragment:Ox,metalnessmap_pars_fragment:Bx,morphinstance_vertex:kx,morphcolor_vertex:zx,morphnormal_vertex:Hx,morphtarget_pars_vertex:Gx,morphtarget_vertex:Vx,normal_fragment_begin:Wx,normal_fragment_maps:Xx,normal_pars_fragment:qx,normal_pars_vertex:Yx,normal_vertex:Zx,normalmap_pars_fragment:$x,clearcoat_normal_fragment_begin:Jx,clearcoat_normal_fragment_maps:Kx,clearcoat_pars_fragment:Qx,iridescence_pars_fragment:jx,opaque_fragment:t_,packing:e_,premultiplied_alpha_fragment:n_,project_vertex:i_,dithering_fragment:s_,dithering_pars_fragment:r_,roughnessmap_fragment:a_,roughnessmap_pars_fragment:o_,shadowmap_pars_fragment:l_,shadowmap_pars_vertex:c_,shadowmap_vertex:h_,shadowmask_pars_fragment:u_,skinbase_vertex:d_,skinning_pars_vertex:f_,skinning_vertex:p_,skinnormal_vertex:m_,specularmap_fragment:g_,specularmap_pars_fragment:x_,tonemapping_fragment:__,tonemapping_pars_fragment:y_,transmission_fragment:v_,transmission_pars_fragment:M_,uv_pars_fragment:b_,uv_pars_vertex:S_,uv_vertex:E_,worldpos_vertex:w_,background_vert:T_,background_frag:A_,backgroundCube_vert:R_,backgroundCube_frag:C_,cube_vert:I_,cube_frag:P_,depth_vert:L_,depth_frag:D_,distance_vert:N_,distance_frag:U_,equirect_vert:F_,equirect_frag:O_,linedashed_vert:B_,linedashed_frag:k_,meshbasic_vert:z_,meshbasic_frag:H_,meshlambert_vert:G_,meshlambert_frag:V_,meshmatcap_vert:W_,meshmatcap_frag:X_,meshnormal_vert:q_,meshnormal_frag:Y_,meshphong_vert:Z_,meshphong_frag:$_,meshphysical_vert:J_,meshphysical_frag:K_,meshtoon_vert:Q_,meshtoon_frag:j_,points_vert:t1,points_frag:e1,shadow_vert:n1,shadow_frag:i1,sprite_vert:s1,sprite_frag:r1},fo=class extends kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Na(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new _i(5,5,5),r=new Yn({name:"CubemapFromEquirect",uniforms:Ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:zs});r.uniforms.tEquirect.value=e;let a=new ge(s,r),o=e.minFilter;return e.minFilter===Gs&&(e.minFilter=wn),new Or(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Nc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Or(1,10,null),this._boxMesh=new ge(new _i(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Vi||t.mapping===ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=N0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=D0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=N0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=D0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Uc(n,t,e){return new fo(n,{minFilter:Gs,generateMipmaps:t,type:si,colorSpace:Ta,depthBuffer:e})}function Vr(n,t,e){return new Yn({name:n,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:tn,blending:zs,depthTest:!1,depthWrite:!1})}function D0(n){return Vr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function N0(n){return Vr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var a1=256,U0=256,o1=512,Nu=class{constructor(t){this._cubeMapGenerator=new Nc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ic(6/r),16),a1),o=Math.min(2*a,U0),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Uc(a,!1,!1),i.texture.minFilter=wn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=l1());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Vi||t.mapping===ps?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ic(s),U0),o1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Uc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function l1(){return Vr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var At={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},wi={basic:{uniforms:vn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:vn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:vn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:vn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:vn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Ot(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:vn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:vn([At.points,At.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:vn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:vn([At.common,At.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:vn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:vn([At.sprite,At.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:vn([At.common,At.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:vn([At.lights,At.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};wi.physical={uniforms:vn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Lc={r:0,b:0,g:0},c1=new ee,ep=new Kt;ep.set(-1,0,0,0,1,0,0,0,1);function h1(n,t,e,i,s,r){let a=new Ot(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function _(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let m=S.mapping;(m===Vi||m===ps||m===no||m===io)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(T):S=t.get(S)}return S}function g(T){let S=T.background,m=d.get(T);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},d.set(T,m));let y=T.backgroundBlurriness;if(m.texture!==S||m.version!==S.pmremVersion||m.blurriness!==y){let C=S.image;if(!(C&&(S.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new Nu(n)),m.renderTarget=p.fromTexture(S,y,m.renderTarget),m.texture!==S&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),S.addEventListener("dispose",m.onTextureDispose),m.texture=S),m.version=S.pmremVersion,m.blurriness=y}return m.renderTarget.texture}function x(T){let S=!1,m=_(T);m===null?b(a,o):m&&m.isColor&&(b(m,1),S=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(T,S){let m=_(S);m&&m.isCubeTexture?(c===void 0&&(c=new ge(new _i(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:Ws(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(c1.makeRotationFromEuler(S.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ep),c.material.toneMapped=fe.getTransfer(m.colorSpace)!==be,(h!==m||f!==m.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=m,f=m.version,u=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new ge(new vi(2,2),new Yn({name:"BackgroundMaterial",uniforms:Ws(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=fe.getTransfer(m.colorSpace)!==be,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||f!==m.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=m,f=m.version,u=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function b(T,S){T.getRGB(Lc,Su(n)),e.buffers.color.setClear(Lc.r,Lc.g,Lc.b,S,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),o=S,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,b(a,o)},render:x,addToRenderList:M,dispose:v}}function u1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(N,z,I,F,D){let H=!1,k=f(N,F,I,z);r!==k&&(r=k,c(r.object)),H=d(N,F,I,D),H&&p(N,F,I,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,v(N,z,I,F),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function h(N){return n.deleteVertexArray(N)}function f(N,z,I,F){let D=F.wireframe===!0,H=i[z.id];H===void 0&&(H={},i[z.id]=H);let k=N.isInstancedMesh===!0?N.id:0,$=H[k];$===void 0&&($={},H[k]=$);let X=$[I.id];X===void 0&&(X={},$[I.id]=X);let j=X[D];return j===void 0&&(j=u(l()),X[D]=j),j}function u(N){let z=[],I=[],F=[];for(let D=0;D<e;D++)z[D]=0,I[D]=0,F[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:I,attributeDivisors:F,object:N,attributes:{},index:null}}function d(N,z,I,F){let D=r.attributes,H=z.attributes,k=0,$=I.getAttributes();for(let X in $)if($[X].location>=0){let lt=D[X],xt=H[X];if(xt===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(xt=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(xt=N.instanceColor)),lt===void 0||lt.attribute!==xt||xt&&lt.data!==xt.data)return!0;k++}return r.attributesNum!==k||r.index!==F}function p(N,z,I,F){let D={},H=z.attributes,k=0,$=I.getAttributes();for(let X in $)if($[X].location>=0){let lt=H[X];lt===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(lt=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(lt=N.instanceColor));let xt={};xt.attribute=lt,lt&&lt.data&&(xt.data=lt.data),D[X]=xt,k++}r.attributes=D,r.attributesNum=k,r.index=F}function _(){let N=r.newAttributes;for(let z=0,I=N.length;z<I;z++)N[z]=0}function g(N){x(N,0)}function x(N,z){let I=r.newAttributes,F=r.enabledAttributes,D=r.attributeDivisors;I[N]=1,F[N]===0&&(n.enableVertexAttribArray(N),F[N]=1),D[N]!==z&&(n.vertexAttribDivisor(N,z),D[N]=z)}function M(){let N=r.newAttributes,z=r.enabledAttributes;for(let I=0,F=z.length;I<F;I++)z[I]!==N[I]&&(n.disableVertexAttribArray(I),z[I]=0)}function b(N,z,I,F,D,H,k){k===!0?n.vertexAttribIPointer(N,z,I,D,H):n.vertexAttribPointer(N,z,I,F,D,H)}function v(N,z,I,F){_();let D=F.attributes,H=I.getAttributes(),k=z.defaultAttributeValues;for(let $ in H){let X=H[$];if(X.location>=0){let j=D[$];if(j===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(j=N.instanceColor)),j!==void 0){let lt=j.normalized,xt=j.itemSize,Bt=t.get(j);if(Bt===void 0)continue;let Z=Bt.buffer,ct=Bt.type,ht=Bt.bytesPerElement,Dt=ct===n.INT||ct===n.UNSIGNED_INT||j.gpuType===Yl;if(j.isInterleavedBufferAttribute){let Mt=j.data,zt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Ce=j.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Wt=0;Wt<X.locationSize;Wt++)x(X.location+Wt,Mt.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Wt=0;Wt<X.locationSize;Wt++)g(X.location+Wt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Wt=0;Wt<X.locationSize;Wt++)b(X.location+Wt,xt/X.locationSize,ct,lt,zt*ht,(Ce+xt/X.locationSize*Wt)*ht,Dt)}else{if(j.isInstancedBufferAttribute){for(let Mt=0;Mt<X.locationSize;Mt++)x(X.location+Mt,j.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Mt=0;Mt<X.locationSize;Mt++)g(X.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Mt=0;Mt<X.locationSize;Mt++)b(X.location+Mt,xt/X.locationSize,ct,lt,xt*ht,xt/X.locationSize*Mt*ht,Dt)}}else if(k!==void 0){let lt=k[$];if(lt!==void 0)switch(lt.length){case 2:n.vertexAttrib2fv(X.location,lt);break;case 3:n.vertexAttrib3fv(X.location,lt);break;case 4:n.vertexAttrib4fv(X.location,lt);break;default:n.vertexAttrib1fv(X.location,lt)}}}}M()}function T(){C();for(let N in i){let z=i[N];for(let I in z){let F=z[I];for(let D in F){let H=F[D];for(let k in H)h(H[k].object),delete H[k];delete F[D]}}delete i[N]}}function S(N){if(i[N.id]===void 0)return;let z=i[N.id];for(let I in z){let F=z[I];for(let D in F){let H=F[D];for(let k in H)h(H[k].object),delete H[k];delete F[D]}}delete i[N.id]}function m(N){for(let z in i){let I=i[z];for(let F in I){let D=I[F];if(D[N.id]===void 0)continue;let H=D[N.id];for(let k in H)h(H[k].object),delete H[k];delete D[N.id]}}}function y(N){for(let z in i){let I=i[z],F=N.isInstancedMesh===!0?N.id:0,D=I[F];if(D!==void 0){for(let H in D){let k=D[H];for(let $ in k)h(k[$].object),delete k[$];delete D[H]}delete I[F],Object.keys(I).length===0&&delete i[z]}}}function C(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function d1(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function f1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==ri&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let y=m===si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Dn&&m!==Rn&&!y&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:v,maxSamples:T,samples:S}}function p1(n){let t=this,e=null,i=0,s=!1,r=!1,a=new ei,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,x=n.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let M=r?0:i,b=M*4,v=x.clippingState||null;l.value=v,v=h(p,u,b,d);for(let T=0;T!==b;++T)v[T]=e[T];x.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,p){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=l.value,p!==!0||g===null){let x=d+_*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<x)&&(g=new Float32Array(x));for(let b=0,v=d;b!==_;++b,v+=4)a.copy(f[b]).applyMatrix4(M,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var F0=256,m1=3,g1=20,np=256,ip=16,x1=3,_1=new L,y1=new Ot,Fc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Nc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=_1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(y1));let g=new Or(i,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(F0,Ic(t))}_fromTexture(t,e){t.mapping===Vi||t.mapping===ps?this._setSize(t.image.length===0?F0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Uc(t,!1,!1),i=Math.log2(t)-m1;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Uc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=v1(),this._integrationMaterial=M1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ip);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-x1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(np*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=b1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function v1(){return Vr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${np}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function M1(){return Vr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ip}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function b1(){return Vr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${g1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function S1(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===no||d===io)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new fo(p.height);return _.fromEquirectangularTexture(n,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===no||d===io,_=d===Vi||d===ps;if(p||_){let g=e.get(u),x=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return i===null&&(i=new Fc(n)),g=p?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let M=u.image;return p&&M&&M.height>0||_&&M&&l(M)?(i===null&&(i=new Fc(n)),g=p?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,d){return d===no?u.mapping=Vi:d===io&&(u.mapping=ps),u}function l(u){let d=0,p=6;for(let _=0;_<p;_++)u[_]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function E1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&mi("WebGLRenderer: "+i+" extension not supported."),s}}}function w1(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let g in _)t.update(_[g],n.ARRAY_BUFFER)}function f(p){let _=p.index,g=p.attributes.position,x=0;if(g===void 0)return;let M=_!==null?_.count:g.count-1,b=g.count>=65535?Ir:Cr,v=new b(Math.ceil(M/3)*6,1),T=v.array;if(_!==null){let m=_.array;x=_.version;for(let y=0,C=0;y<M;y+=3){let A=m[y+0],N=m[y+1],z=m[y+2];T[C++]=A,T[C++]=N,T[C++]=N,T[C++]=z,T[C++]=z,T[C++]=A}}else{x=g.version;for(let m=0,y=0;m<M;m+=3){let C=m+0,A=m+1,N=m+2;T[y++]=C,T[y++]=A,T[y++]=A,T[y++]=N,T[y++]=N,T[y++]=C}}v.version=x;let S=r.get(p);S&&t.remove(S),r.set(p,v)}function u(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function T1(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*a),e.update(u,i,1)}function c(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*a,d),e.update(u,i,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let _=0;for(let g=0;g<d;g++)_+=u[g];e.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function A1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Vt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function R1(n,t,e){let i=new WeakMap,s=new we;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let C=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),_===!0&&(b=3);let v=o.attributes.position.count*b,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*T*4*f),m=new Ia(S,v,T,f);m.type=Rn,m.needsUpdate=!0;let y=b*4;for(let A=0;A<f;A++){let N=g[A],z=x[A],I=M[A],F=v*T*4*A;for(let D=0;D<N.count;D++){let H=D*y;d===!0&&(s.fromBufferAttribute(N,D),S[F+H+0]=s.x,S[F+H+1]=s.y,S[F+H+2]=s.z,S[F+H+3]=0),p===!0&&(s.fromBufferAttribute(z,D),S[F+H+4]=s.x,S[F+H+5]=s.y,S[F+H+6]=s.z,S[F+H+7]=0),_===!0&&(s.fromBufferAttribute(I,D),S[F+H+8]=s.x,S[F+H+9]=s.y,S[F+H+10]=s.z,S[F+H+11]=I.itemSize===4?s.w:1)}}u={count:f,texture:m,size:new st(v,T)},i.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function C1(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var I1={[tu]:"LINEAR_TONE_MAPPING",[eu]:"REINHARD_TONE_MAPPING",[nu]:"CINEON_TONE_MAPPING",[iu]:"ACES_FILMIC_TONE_MAPPING",[ru]:"AGX_TONE_MAPPING",[au]:"NEUTRAL_TONE_MAPPING",[su]:"CUSTOM_TONE_MAPPING"};function P1(n,t,e,i,s,r){let a=new kn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Re;h.setAttribute("position",new Ht([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ht([0,2,0,0,2,0],2));let f=new Il({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new ge(h,f),d=new to(-1,1,1,-1,0,1),p=null,_=null,g=!1,x,M=null,b=[],v=!1,T=performance.now();this.setSize=function(S,m){a.setSize(S,m),o!==null&&o.setSize(S,m),l!==null&&l.setSize(S,m);for(let y=0;y<b.length;y++){let C=b[y];C.setSize&&C.setSize(S,m)}},this.setEffects=function(S){b=S,v=b.length>0&&b[0].isRenderPass===!0;let m=a.width,y=a.height;b.length>0&&o===null&&(o=new kn(m,y,{type:si,depthBuffer:!1,stencilBuffer:!1}),l=new kn(m,y,{type:si,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&b.some(A=>A.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Hi(m,y),r===!0&&(c.format=Si,c.type=Vs)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let A=0;A<b.length;A++){let N=b[A];N.setSize&&N.setSize(m,y),C&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(S,m){if(g||S.toneMapping===bi&&b.length===0)return!1;if(M=m,m!==null){let y=m.width,C=m.height;(a.width!==y||a.height!==C)&&this.setSize(y,C)}return v===!1&&S.setRenderTarget(a),x=S.toneMapping,S.toneMapping=bi,!0},this.hasRenderPass=function(){return v},this.end=function(S){S.toneMapping=x,g=!0;let m=performance.now(),y=(m-T)/1e3;T=m;let C=a,A=o;for(let N=0;N<b.length;N++){let z=b[N];z.enabled!==!1&&(z.render(S,A,C,y),z.needsSwap!==!1&&(C=A,A=A===o?l:o))}if(p!==S.outputColorSpace||_!==S.toneMapping){p=S.outputColorSpace,_=S.toneMapping,f.defines={},fe.getTransfer(p)===be&&(f.defines.SRGB_TRANSFER="");let N=I1[_];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(M),S.render(u,d),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var sp=new Tn,rp=new Hi(1,1),ap=new Ua(1),op=new Ia,lp=new Sl,cp=new Na,O0=[],B0=[],k0=new Float32Array(16),z0=new Float32Array(9),H0=new Float32Array(4);function Wr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=O0[s];if(r===void 0&&(r=new Float32Array(s),O0[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function en(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function nn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Oc(n,t){let e=B0[t];e===void 0&&(e=new Int32Array(t),B0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function L1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function D1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2fv(this.addr,t),nn(e,t)}}function N1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;n.uniform3fv(this.addr,t),nn(e,t)}}function U1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4fv(this.addr,t),nn(e,t)}}function F1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;H0.set(i),n.uniformMatrix2fv(this.addr,!1,H0),nn(e,i)}}function O1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;z0.set(i),n.uniformMatrix3fv(this.addr,!1,z0),nn(e,i)}}function B1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;k0.set(i),n.uniformMatrix4fv(this.addr,!1,k0),nn(e,i)}}function k1(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function z1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2iv(this.addr,t),nn(e,t)}}function H1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3iv(this.addr,t),nn(e,t)}}function G1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4iv(this.addr,t),nn(e,t)}}function V1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function W1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2uiv(this.addr,t),nn(e,t)}}function X1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3uiv(this.addr,t),nn(e,t)}}function q1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4uiv(this.addr,t),nn(e,t)}}function Bc(n){return n.version===0&&(n.compareFunction=yu,n.needsUpdate=!0),n}function Y1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Bc(rp):r=sp,e.setTexture2D(t||r,s)}function Z1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||lp,s)}function $1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Bc(ap):r=cp,e.setTextureCube(t||r,s)}function J1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||op,s)}function K1(n){switch(n){case 5126:return L1;case 35664:return D1;case 35665:return N1;case 35666:return U1;case 35674:return F1;case 35675:return O1;case 35676:return B1;case 5124:case 35670:return k1;case 35667:case 35671:return z1;case 35668:case 35672:return H1;case 35669:case 35673:return G1;case 5125:return V1;case 36294:return W1;case 36295:return X1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return Z1;case 35680:case 36300:case 36308:case 36293:return $1;case 36289:case 36303:case 36311:case 36292:return J1}}function Q1(n,t){n.uniform1fv(this.addr,t)}function j1(n,t){let e=Wr(t,this.size,2);n.uniform2fv(this.addr,e)}function ty(n,t){let e=Wr(t,this.size,3);n.uniform3fv(this.addr,e)}function ey(n,t){let e=Wr(t,this.size,4);n.uniform4fv(this.addr,e)}function ny(n,t){let e=Wr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function iy(n,t){let e=Wr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function sy(n,t){let e=Wr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function ry(n,t){n.uniform1iv(this.addr,t)}function ay(n,t){n.uniform2iv(this.addr,t)}function oy(n,t){n.uniform3iv(this.addr,t)}function ly(n,t){n.uniform4iv(this.addr,t)}function cy(n,t){n.uniform1uiv(this.addr,t)}function hy(n,t){n.uniform2uiv(this.addr,t)}function uy(n,t){n.uniform3uiv(this.addr,t)}function dy(n,t){n.uniform4uiv(this.addr,t)}function fy(n,t,e){let i=this.cache,s=t.length,r=Oc(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Bc(rp):a=sp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function py(n,t,e){let i=this.cache,s=t.length,r=Oc(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||lp,r[a])}function my(n,t,e){let i=this.cache,s=t.length,r=Oc(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Bc(ap):a=cp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function gy(n,t,e){let i=this.cache,s=t.length,r=Oc(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||op,r[a])}function xy(n){switch(n){case 5126:return Q1;case 35664:return j1;case 35665:return ty;case 35666:return ey;case 35674:return ny;case 35675:return iy;case 35676:return sy;case 5124:case 35670:return ry;case 35667:case 35671:return ay;case 35668:case 35672:return oy;case 35669:case 35673:return ly;case 5125:return cy;case 36294:return hy;case 36295:return uy;case 36296:return dy;case 35678:case 36198:case 36298:case 36306:case 35682:return fy;case 35679:case 36299:case 36307:return py;case 35680:case 36300:case 36308:case 36293:return my;case 36289:case 36303:case 36311:case 36292:return gy}}var Uu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=K1(e.type)}},Fu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xy(e.type)}},Ou=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Lu=/(\w+)(\])?(\[|\.)?/g;function G0(n,t){n.seq.push(t),n.map[t.id]=t}function _y(n,t,e){let i=n.name,s=i.length;for(Lu.lastIndex=0;;){let r=Lu.exec(i),a=Lu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){G0(e,c===void 0?new Uu(o,n,t):new Fu(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new Ou(o),G0(e,f)),e=f}}}var Gr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);_y(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function V0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var yy=37297,vy=0;function My(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var W0=new Kt;function by(n){fe._getMatrix(W0,fe.workingColorSpace,n);let t=`mat3( ${W0.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(n)){case Aa:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function X0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+My(n.getShaderSource(t),o)}else return r}function Sy(n,t){let e=by(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ey={[tu]:"Linear",[eu]:"Reinhard",[nu]:"Cineon",[iu]:"ACESFilmic",[ru]:"AgX",[au]:"Neutral",[su]:"Custom"};function wy(n,t){let e=Ey[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Dc=new L;function Ty(){fe.getLuminanceCoefficients(Dc);let n=Dc.x.toFixed(4),t=Dc.y.toFixed(4),e=Dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ay(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uo).join(`
`)}function Ry(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Cy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function uo(n){return n!==""}function q0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Y0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Iy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bu(n){return n.replace(Iy,Py)}function Py(n,t){let e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Bu(e)}var Ly=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Z0(n){return n.replace(Ly,Dy)}function Dy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $0(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Ny={[ks]:"SHADOWMAP_TYPE_PCF",[Br]:"SHADOWMAP_TYPE_VSM"};function Uy(n){return Ny[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Fy={[ps]:"ENVMAP_MODE_REFRACTION"};function Oy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Fy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var By={[jh]:"ENVMAP_BLENDING_MULTIPLY",[o0]:"ENVMAP_BLENDING_MIX",[l0]:"ENVMAP_BLENDING_ADD"};function ky(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":By[n.combine]||"ENVMAP_BLENDING_NONE"}function zy(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Uy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Oy(e),f=ky(e),u=Ay(e),d=Ry(r),p=s.createProgram(),_,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(uo).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(uo).join(`
`),g.length>0&&(g+=`
`)):(_=[$0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uo).join(`
`),g=[$0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?re.tonemapping_pars_fragment:"",e.toneMapping!==bi?wy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,Sy("linearToOutputTexel",e.outputColorSpace),Ty(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(uo).join(`
`)),a=Bu(a),a=q0(a,e),a=Y0(a,e),o=Bu(o),o=q0(o,e),o=Y0(o,e),a=Z0(a),o=Z0(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===Mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=x+_+a,b=x+g+o,v=V0(s,s.VERTEX_SHADER,M),T=V0(s,s.FRAGMENT_SHADER,b);s.attachShader(p,v),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(A){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",z=s.getShaderInfoLog(v)||"",I=s.getShaderInfoLog(T)||"",F=N.trim(),D=z.trim(),H=I.trim(),k=!0,$=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,v,T);else{let X=X0(s,v,"vertex"),j=X0(s,T,"fragment");Vt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+X+`
`+j)}else F!==""?Zt("WebGLProgram: Program Info Log:",F):(D===""||H==="")&&($=!1);$&&(A.diagnostics={runnable:k,programLog:F,vertexShader:{log:D,prefix:_},fragmentShader:{log:H,prefix:g}})}s.deleteShader(v),s.deleteShader(T),m=new Gr(s,p),y=Cy(s,p)}let m;this.getUniforms=function(){return m===void 0&&S(this),m};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,yy)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=T,this}var Hy=0,ku=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new zu(t),e.set(t,i)),i}},zu=class{constructor(t){this.id=Hy++,this.code=t,this.usedTimes=0}};function Gy(n){return n===ms||n===lo||n===co}function Vy(n,t,e,i,s,r){let a=new wr,o=new ku,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(m){return l.add(m),m===0?"uv":`uv${m}`}function p(m,y,C,A,N,z){let I=A.fog,F=N.geometry,D=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?A.environment:null,H=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,k=t.get(m.envMap||D,H),$=u[m.type],X=i.precision;m.precision!==null&&(X=i.getMaxPrecision(m.precision),X!==m.precision&&Zt("WebGLProgram.getParameters:",m.precision,"not supported, using",X,"instead."));let j=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,lt=j!==void 0?j.length:0,xt=0;F.morphAttributes.position!==void 0&&(xt=1),F.morphAttributes.normal!==void 0&&(xt=2),F.morphAttributes.color!==void 0&&(xt=3);let Bt,Z,ct,ht;if($){let Tt=wi[$];Bt=Tt.vertexShader,Z=Tt.fragmentShader}else{Bt=m.vertexShader,Z=m.fragmentShader;let Tt=o.getVertexShaderStage(m),ie=o.getFragmentShaderStage(m);o.update(m,Tt,ie),ct=Tt.id,ht=ie.id}let Dt=n.getRenderTarget(),Mt=n.state.buffers.depth.getReversed(),zt=N.isInstancedMesh===!0,Ce=N.isBatchedMesh===!0,Wt=!!m.map,ae=!!m.matcap,xe=!!k,nt=xe&&k.isPMREMTexture===!0,mt=!!m.aoMap,dt=!!m.lightMap,Ct=!!m.bumpMap&&m.wireframe===!1,bt=!!m.normalMap,Qt=!!m.displacementMap,Ft=!!m.emissiveMap,le=!!m.metalnessMap,ue=!!m.roughnessMap,ve=m.anisotropy>0,B=m.clearcoat>0,Xe=m.diffuseRoughness>0,ce=m.dispersion>0,Se=m.retroreflectivity>0,ft=m.iridescence>0,ze=m.sheen>0,Xt=m.transmission>0,Jt=ve&&!!m.anisotropyMap,P=B&&!!m.clearcoatMap,E=B&&!!m.clearcoatNormalMap,V=B&&!!m.clearcoatRoughnessMap,rt=Xe&&!!m.diffuseRoughnessMap,tt=ft&&!!m.iridescenceMap,pt=ft&&!!m.iridescenceThicknessMap,_t=ze&&!!m.sheenColorMap,K=ze&&!!m.sheenRoughnessMap,Q=!!m.specularMap,gt=!!m.specularColorMap,It=!!m.specularIntensityMap,U=Xt&&!!m.transmissionMap,J=Xt&&!!m.thicknessMap,at=!!m.gradientMap,ut=!!m.alphaMap,St=m.alphaTest>0,wt=!!m.alphaHash,Yt=!!m.extensions,ot=bi;m.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(ot=n.toneMapping);let ne=nt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ut={shaderID:$,shaderType:m.type,shaderName:m.name,vertexShader:Bt,fragmentShader:Z,defines:m.defines,customVertexShaderID:ct,customFragmentShaderID:ht,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:X,batching:Ce,batchingColor:Ce&&N._colorsTexture!==null,instancing:zt,instancingColor:zt&&N.instanceColor!==null,instancingMorph:zt&&N.morphTexture!==null,outputColorSpace:Dt===null?n.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Wt,matcap:ae,envMap:xe,envMapMode:xe&&k.mapping,envMapPMREM:nt,envMapMaxLod:nt?ne.length-1:null,envMapSize:nt?ne[0].width:null,aoMap:mt,lightMap:dt,bumpMap:Ct,normalMap:bt,displacementMap:Qt,emissiveMap:Ft,normalMapObjectSpace:bt&&m.normalMapType===u0,normalMapTangentSpace:bt&&m.normalMapType===Cc,packedNormalMap:bt&&m.normalMapType===Cc&&Gy(m.normalMap.format),metalnessMap:le,roughnessMap:ue,anisotropy:ve,anisotropyMap:Jt,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:V,diffuseRoughness:Xe,diffuseRoughnessMap:rt,dispersion:ce,retroreflection:Se,iridescence:ft,iridescenceMap:tt,iridescenceThicknessMap:pt,sheen:ze,sheenColorMap:_t,sheenRoughnessMap:K,specularMap:Q,specularColorMap:gt,specularIntensityMap:It,transmission:Xt,transmissionMap:U,thicknessMap:J,gradientMap:at,opaque:m.transparent===!1&&m.blending===kr&&m.alphaToCoverage===!1,alphaMap:ut,alphaTest:St,alphaHash:wt,combine:m.combine,mapUv:Wt&&d(m.map.channel),aoMapUv:mt&&d(m.aoMap.channel),lightMapUv:dt&&d(m.lightMap.channel),bumpMapUv:Ct&&d(m.bumpMap.channel),normalMapUv:bt&&d(m.normalMap.channel),displacementMapUv:Qt&&d(m.displacementMap.channel),emissiveMapUv:Ft&&d(m.emissiveMap.channel),metalnessMapUv:le&&d(m.metalnessMap.channel),roughnessMapUv:ue&&d(m.roughnessMap.channel),anisotropyMapUv:Jt&&d(m.anisotropyMap.channel),clearcoatMapUv:P&&d(m.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&d(m.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&d(m.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&d(m.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&d(m.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(m.sheenRoughnessMap.channel),specularMapUv:Q&&d(m.specularMap.channel),specularColorMapUv:gt&&d(m.specularColorMap.channel),specularIntensityMapUv:It&&d(m.specularIntensityMap.channel),transmissionMapUv:U&&d(m.transmissionMap.channel),thicknessMapUv:J&&d(m.thicknessMap.channel),alphaMapUv:ut&&d(m.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(bt||ve),vertexNormals:!!F.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!F.attributes.uv&&(Wt||ut),fog:!!I,useFog:m.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||F.attributes.normal===void 0&&bt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Mt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:xt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:ot,decodeVideoTexture:Wt&&m.map.isVideoTexture===!0&&fe.getTransfer(m.map.colorSpace)===be,decodeVideoTextureEmissive:Ft&&m.emissiveMap.isVideoTexture===!0&&fe.getTransfer(m.emissiveMap.colorSpace)===be,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ze,flipSided:m.side===tn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Yt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&m.extensions.multiDraw===!0||Ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ut.vertexUv1s=l.has(1),Ut.vertexUv2s=l.has(2),Ut.vertexUv3s=l.has(3),l.clear(),Ut}function _(m){let y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(let C in m.defines)y.push(C),y.push(m.defines[C]);return m.isRawShaderMaterial===!1&&(g(y,m),x(y,m)),y.push(m.customProgramCacheKey),y.join()}function g(m,y){m.push(y.precision),m.push(y.outputColorSpace),m.push(y.envMapMode),m.push(y.envMapPMREM),m.push(y.envMapMaxLod),m.push(y.envMapSize),m.push(y.mapUv),m.push(y.alphaMapUv),m.push(y.lightMapUv),m.push(y.aoMapUv),m.push(y.bumpMapUv),m.push(y.normalMapUv),m.push(y.displacementMapUv),m.push(y.emissiveMapUv),m.push(y.metalnessMapUv),m.push(y.roughnessMapUv),m.push(y.anisotropyMapUv),m.push(y.clearcoatMapUv),m.push(y.clearcoatNormalMapUv),m.push(y.clearcoatRoughnessMapUv),m.push(y.diffuseRoughnessMapUv),m.push(y.iridescenceMapUv),m.push(y.iridescenceThicknessMapUv),m.push(y.sheenColorMapUv),m.push(y.sheenRoughnessMapUv),m.push(y.specularMapUv),m.push(y.specularColorMapUv),m.push(y.specularIntensityMapUv),m.push(y.transmissionMapUv),m.push(y.thicknessMapUv),m.push(y.combine),m.push(y.fogExp2),m.push(y.sizeAttenuation),m.push(y.morphTargetsCount),m.push(y.numSunLights),m.push(y.numDirLights),m.push(y.numPointLights),m.push(y.numSpotLights),m.push(y.numSpotLightMaps),m.push(y.numHemiLights),m.push(y.numRectAreaLights),m.push(y.numSunLightShadows),m.push(y.numDirLightShadows),m.push(y.numPointLightShadows),m.push(y.numSpotLightShadows),m.push(y.numSpotLightShadowsWithMaps),m.push(y.numLightProbeGrids),m.push(y.shadowMapType),m.push(y.toneMapping),m.push(y.numClippingPlanes),m.push(y.numClipIntersection),m.push(y.depthPacking)}function x(m,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function M(m){let y=u[m.type],C;if(y){let A=wi[y];C=I0.clone(A.uniforms)}else C=m.uniforms;return C}function b(m,y){let C=h.get(y);return C!==void 0?++C.usedTimes:(C=new zy(n,y,m,s),c.push(C),h.set(y,C)),C}function v(m){if(--m.usedTimes===0){let y=c.indexOf(m);c[y]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function T(m){o.remove(m)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:M,acquireProgram:b,releaseProgram:v,releaseShaderCache:T,programs:c,dispose:S}}function Wy(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Xy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function J0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function K0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,_,g,x){let M=n[t];return M===void 0?(M={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:g,group:x},n[t]=M):(M.id=u.id,M.object=u,M.geometry=d,M.material=p,M.materialVariant=a(u),M.groupOrder=_,M.renderOrder=u.renderOrder,M.z=g,M.group=x),t++,M}function l(u,d,p,_,g,x,M){M.reversedDepth===!0&&(g=-g);let b=o(u,d,p,_,g,x);p.transmission>0?i.push(b):p.transparent===!0?s.push(b):e.push(b)}function c(u,d,p,_,g,x){let M=o(u,d,p,_,g,x);p.transmission>0?i.unshift(M):p.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,d){e.length>1&&e.sort(u||Xy),i.length>1&&i.sort(d||J0),s.length>1&&s.sort(d||J0)}function f(){for(let u=t,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function qy(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new K0,n.set(i,[a])):s>=r.length?(a=new K0,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Yy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Ot};break;case"SpotLight":e={position:new L,direction:new L,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function Zy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var $y=0;function Jy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ky(n){let t=new Yy,e=Zy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new ee,a=new ee;function o(c){let h=0,f=0,u=0,d=0,p=0,_=0,g=0,x=0,M=0,b=0,v=0,T=0,S=0,m=0,y=0,C=0;c.sort(Jy);for(let N=0,z=c.length;N<z;N++){let I=c[N],F=I.color,D=I.intensity,H=I.distance,k=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ms?k=I.shadow.map.texture:k=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=F.r*D,f+=F.g*D,u+=F.b*D;else if(I.isSunLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,j=e.get(I);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[p]=j,i.sunShadowMap[p]=k;let lt=X.getViewportCount();for(let xt=0;xt<lt;xt++)i.sunShadowMatrix[_+xt]=X.getMatrix(xt),i.sunShadowCascade[_+xt]=X._cascadeData[xt];_+=lt,p++}i.sun[d]=$,d++}else if(I.isDirectionalLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,j=e.get(I);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,i.directionalShadow[g]=j,i.directionalShadowMap[g]=k,i.directionalShadowMatrix[g]=I.shadow.matrix,T++}i.directional[g]=$,g++}else if(I.isSpotLight){let $=t.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(F).multiplyScalar(D),$.distance=H,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,i.spot[M]=$;let X=I.shadow;if(I.map&&(i.spotLightMap[y]=I.map,y++,X.updateMatrices(I),I.castShadow&&C++),i.spotLightMatrix[M]=X.matrix,I.castShadow){let j=e.get(I);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,i.spotShadow[M]=j,i.spotShadowMap[M]=k,m++}M++}else if(I.isRectAreaLight){let $=t.get(I);$.color.copy(F).multiplyScalar(D),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),i.rectArea[b]=$,b++}else if(I.isPointLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){let X=I.shadow,j=e.get(I);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,j.shadowCameraNear=X.camera.near,j.shadowCameraFar=X.camera.far,i.pointShadow[x]=j,i.pointShadowMap[x]=k,i.pointShadowMatrix[x]=I.shadow.matrix,S++}i.point[x]=$,x++}else if(I.isHemisphereLight){let $=t.get(I);$.skyColor.copy(I.color).multiplyScalar(D),$.groundColor.copy(I.groundColor).multiplyScalar(D),i.hemi[v]=$,v++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=At.LTC_FLOAT_1,i.rectAreaLTC2=At.LTC_FLOAT_2):(i.rectAreaLTC1=At.LTC_HALF_1,i.rectAreaLTC2=At.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let A=i.hash;(A.sunLength!==d||A.directionalLength!==g||A.pointLength!==x||A.spotLength!==M||A.rectAreaLength!==b||A.hemiLength!==v||A.numSunShadows!==p||A.numDirectionalShadows!==T||A.numPointShadows!==S||A.numSpotShadows!==m||A.numSpotMaps!==y)&&(i.sun.length=d,i.directional.length=g,i.spot.length=M,i.rectArea.length=b,i.point.length=x,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+y-C,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=C,A.sunLength=d,A.directionalLength=g,A.pointLength=x,A.spotLength=M,A.rectAreaLength=b,A.hemiLength=v,A.numSunShadows=p,A.numDirectionalShadows=T,A.numPointShadows=S,A.numSpotShadows=m,A.numSpotMaps=y,i.version=$y++)}function l(c,h){let f=0,u=0,d=0,p=0,_=0,g=0,x=h.matrixWorldInverse;for(let M=0,b=c.length;M<b;M++){let v=c[M];if(v.isSunLight){let T=i.sun[f];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(x),f++}else if(v.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),u++}else if(v.isSpotLight){let T=i.spot[p];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),p++}else if(v.isRectAreaLight){let T=i.rectArea[_];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(x),a.identity(),r.copy(v.matrixWorld),r.premultiply(x),a.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let T=i.point[d];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(x),d++}else if(v.isHemisphereLight){let T=i.hemi[g];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:i}}function Q0(n){let t=new Ky(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){i.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Qy(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Q0(n),t.set(s,[o])):r>=a.length?(o=new Q0(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var jy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ev=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],nv=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],j0=new ee,ho=new L,Du=new L;function iv(n,t,e){let i=new ls,s=new st,r=new st,a=new we,o=new Pl,l=new Ll,c={},h=e.maxTextureSize,f={[fs]:tn,[tn]:fs,[Ze]:Ze},u=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:jy,fragmentShader:tv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Re;p.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ge(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ks;let x=this.type;this.render=function(S,m,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Gf&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ks);let C=n.getRenderTarget(),A=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),z=n.state;z.setBlending(zs),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let I=x!==this.type;I&&m.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(D=>D.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,D=S.length;F<D;F++){let H=S[F],k=H.shadow;if(k===void 0){Zt("WebGLShadowMap:",H,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let $=k.getFrameExtents();s.multiply($),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,k.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=X,k.map===null||I===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Br){if(H.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new kn(s.x,s.y,{format:ms,type:si,minFilter:wn,magFilter:wn,generateMipmaps:!1}),k.map.texture.name=H.name+".shadowMap",k.map.depthTexture=new Hi(s.x,s.y,Rn),k.map.depthTexture.name=H.name+".shadowMapDepth",k.map.depthTexture.format=gi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Le,k.map.depthTexture.magFilter=Le}else H.isPointLight?(k.map=new fo(s.x),k.map.depthTexture=new Ua(s.x,ii)):(k.map=new kn(s.x,s.y),k.map.depthTexture=new Hi(s.x,s.y,ii)),k.map.depthTexture.name=H.name+".shadowMap",k.map.depthTexture.format=gi,this.type===ks?(k.map.depthTexture.compareFunction=X?_u:xu,k.map.depthTexture.minFilter=wn,k.map.depthTexture.magFilter=wn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Le,k.map.depthTexture.magFilter=Le);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let j=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();H.isPointLight!==!0&&k.updateMatrices(H,y);let lt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:y.layers;for(let xt=0;xt<j;xt++){let Bt=k.getCamera(xt);if(H.isPointLight){let Z=k.camera,ct=k.matrix,ht=H.distance||Z.far;ht!==Z.far&&(Z.far=ht,Z.updateProjectionMatrix()),ho.setFromMatrixPosition(H.matrixWorld),Z.position.copy(ho),Du.copy(Z.position),Du.add(ev[xt]),Z.up.copy(nv[xt]),Z.lookAt(Du),Z.updateMatrixWorld(),ct.makeTranslation(-ho.x,-ho.y,-ho.z),j0.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),k._frustum.setFromProjectionMatrix(j0,Z.coordinateSystem,Z.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,xt),n.clear();else{xt===0&&(n.setRenderTarget(k.map),n.clear());let Z=k.getViewport(xt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),z.viewport(a)}i=k.getFrustum(xt),v(m,y,Bt,H,lt,this.type)}k.isPointLightShadow!==!0&&this.type===Br&&M(k,y),k.needsUpdate=!1}x=this.type,g.needsUpdate=!1,n.setRenderTarget(C,A,N)};function M(S,m){let y=t.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new kn(s.x,s.y,{format:ms,type:si}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(m,null,y,u,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(m,null,y,d,_,null)}function b(S,m,y,C){let A=null,N=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)A=N;else if(A=y.isPointLight===!0?l:o,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let z=A.uuid,I=m.uuid,F=c[z];F===void 0&&(F={},c[z]=F);let D=F[I];D===void 0&&(D=A.clone(),F[I]=D,m.addEventListener("dispose",T)),A=D}if(A.visible=m.visible,A.wireframe=m.wireframe,C===Br?A.side=m.shadowSide!==null?m.shadowSide:m.side:A.side=m.shadowSide!==null?m.shadowSide:f[m.side],A.alphaMap=m.alphaMap,A.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,A.map=m.map,A.clipShadows=m.clipShadows,A.clippingPlanes=m.clippingPlanes,A.clipIntersection=m.clipIntersection,A.displacementMap=m.displacementMap,A.displacementScale=m.displacementScale,A.displacementBias=m.displacementBias,A.wireframeLinewidth=m.wireframeLinewidth,A.linewidth=m.linewidth,y.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let z=n.properties.get(A);z.light=y}return A}function v(S,m,y,C,A,N){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===Br)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);let F=t.update(S),D=S.material;if(Array.isArray(D)){let H=F.groups;for(let k=0,$=H.length;k<$;k++){let X=H[k],j=D[X.materialIndex];if(j&&j.visible){let lt=b(S,j,C,N);S.onBeforeShadow(n,S,m,y,F,lt,X),n.renderBufferDirect(y,null,F,lt,S,X),S.onAfterShadow(n,S,m,y,F,lt,X)}}}else if(D.visible){let H=b(S,D,C,N);S.onBeforeShadow(n,S,m,y,F,H,null),n.renderBufferDirect(y,null,F,H,S,null),S.onAfterShadow(n,S,m,y,F,H,null)}}let I=S.children;for(let F=0,D=I.length;F<D;F++)v(I[F],m,y,C,A,N)}function T(S){S.target.removeEventListener("dispose",T);for(let y in c){let C=c[y],A=S.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function sv(n,t){function e(){let U=!1,J=new we,at=null,ut=new we(0,0,0,0);return{setMask:function(St){at!==St&&!U&&(n.colorMask(St,St,St,St),at=St)},setLocked:function(St){U=St},setClear:function(St,wt,Yt,ot,ne){ne===!0&&(St*=ot,wt*=ot,Yt*=ot),J.set(St,wt,Yt,ot),ut.equals(J)===!1&&(n.clearColor(St,wt,Yt,ot),ut.copy(J))},reset:function(){U=!1,at=null,ut.set(-1,0,0,0)}}}function i(){let U=!1,J=!1,at=null,ut=null,St=null;return{setReversed:function(wt){if(J!==wt){let Yt=t.get("EXT_clip_control");wt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),J=wt;let ot=St;St=null,this.setClear(ot)}},getReversed:function(){return J},setTest:function(wt){wt?Mt(n.DEPTH_TEST):zt(n.DEPTH_TEST)},setMask:function(wt){at!==wt&&!U&&(n.depthMask(wt),at=wt)},setFunc:function(wt){if(J&&(wt=M0[wt]),ut!==wt){switch(wt){case ul:n.depthFunc(n.NEVER);break;case dl:n.depthFunc(n.ALWAYS);break;case fl:n.depthFunc(n.LESS);break;case vr:n.depthFunc(n.LEQUAL);break;case pl:n.depthFunc(n.EQUAL);break;case ml:n.depthFunc(n.GEQUAL);break;case gl:n.depthFunc(n.GREATER);break;case xl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ut=wt}},setLocked:function(wt){U=wt},setClear:function(wt){St!==wt&&(St=wt,J&&(wt=1-wt),n.clearDepth(wt))},reset:function(){U=!1,at=null,ut=null,St=null,J=!1}}}function s(){let U=!1,J=null,at=null,ut=null,St=null,wt=null,Yt=null,ot=null,ne=null;return{setTest:function(Ut){U||(Ut?Mt(n.STENCIL_TEST):zt(n.STENCIL_TEST))},setMask:function(Ut){J!==Ut&&!U&&(n.stencilMask(Ut),J=Ut)},setFunc:function(Ut,Tt,ie){(at!==Ut||ut!==Tt||St!==ie)&&(n.stencilFunc(Ut,Tt,ie),at=Ut,ut=Tt,St=ie)},setOp:function(Ut,Tt,ie){(wt!==Ut||Yt!==Tt||ot!==ie)&&(n.stencilOp(Ut,Tt,ie),wt=Ut,Yt=Tt,ot=ie)},setLocked:function(Ut){U=Ut},setClear:function(Ut){ne!==Ut&&(n.clearStencil(Ut),ne=Ut)},reset:function(){U=!1,J=null,at=null,ut=null,St=null,wt=null,Yt=null,ot=null,ne=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],_=null,g=!1,x=null,M=null,b=null,v=null,T=null,S=null,m=null,y=new Ot(0,0,0),C=0,A=!1,N=null,z=null,I=null,F=null,D=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,$=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(X)[1]),k=$>=1):X.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),k=$>=2);let j=null,lt={},xt=n.getParameter(n.SCISSOR_BOX),Bt=n.getParameter(n.VIEWPORT),Z=new we().fromArray(xt),ct=new we().fromArray(Bt);function ht(U,J,at,ut){let St=new Uint8Array(4),wt=n.createTexture();n.bindTexture(U,wt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Yt=0;Yt<at;Yt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,ut,0,n.RGBA,n.UNSIGNED_BYTE,St):n.texImage2D(J+Yt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,St);return wt}let Dt={};Dt[n.TEXTURE_2D]=ht(n.TEXTURE_2D,n.TEXTURE_2D,1),Dt[n.TEXTURE_CUBE_MAP]=ht(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[n.TEXTURE_2D_ARRAY]=ht(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Dt[n.TEXTURE_3D]=ht(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(n.DEPTH_TEST),a.setFunc(vr),bt(!1),Qt(Yh),Mt(n.CULL_FACE),dt(zs);function Mt(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function zt(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Ce(U,J){return U===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===J&&u[n.READ_FRAMEBUFFER]===J?!1:(n.bindFramebuffer(n.FRAMEBUFFER,J),u[n.DRAW_FRAMEBUFFER]=J,u[n.READ_FRAMEBUFFER]=J,!0):u[U]===J?!1:(n.bindFramebuffer(U,J),u[U]=J,!0)}function Wt(U){return U===n.FRAMEBUFFER&&(U=n.DRAW_FRAMEBUFFER),u[U]||null}function ae(U,J){let at=p,ut=!1;if(U){at=d.get(J),at===void 0&&(at=[],d.set(J,at));let St=U.textures;if(at.length!==St.length||at[0]!==n.COLOR_ATTACHMENT0){for(let wt=0,Yt=St.length;wt<Yt;wt++)at[wt]=n.COLOR_ATTACHMENT0+wt;at.length=St.length,ut=!0}}else at[0]!==n.BACK&&(at[0]=n.BACK,ut=!0);ut&&n.drawBuffers(at)}function xe(U){return _!==U?(n.useProgram(U),_=U,!0):!1}let nt={[Hs]:n.FUNC_ADD,[Wf]:n.FUNC_SUBTRACT,[Xf]:n.FUNC_REVERSE_SUBTRACT};nt[qf]=n.MIN,nt[Yf]=n.MAX;let mt={[Zf]:n.ZERO,[$f]:n.ONE,[Jf]:n.SRC_COLOR,[Kh]:n.SRC_ALPHA,[n0]:n.SRC_ALPHA_SATURATE,[t0]:n.DST_COLOR,[Qf]:n.DST_ALPHA,[Kf]:n.ONE_MINUS_SRC_COLOR,[Qh]:n.ONE_MINUS_SRC_ALPHA,[e0]:n.ONE_MINUS_DST_COLOR,[jf]:n.ONE_MINUS_DST_ALPHA,[i0]:n.CONSTANT_COLOR,[s0]:n.ONE_MINUS_CONSTANT_COLOR,[r0]:n.CONSTANT_ALPHA,[a0]:n.ONE_MINUS_CONSTANT_ALPHA};function dt(U,J,at,ut,St,wt,Yt,ot,ne,Ut){if(U===zs){g===!0&&(zt(n.BLEND),g=!1);return}if(g===!1&&(Mt(n.BLEND),g=!0),U!==Vf){if(U!==x||Ut!==A){if((M!==Hs||T!==Hs)&&(n.blendEquation(n.FUNC_ADD),M=Hs,T=Hs),Ut)switch(U){case kr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zh:n.blendFunc(n.ONE,n.ONE);break;case $h:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Vt("WebGLState: Invalid blending: ",U);break}else switch(U){case kr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case $h:Vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jh:Vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Vt("WebGLState: Invalid blending: ",U);break}b=null,v=null,S=null,m=null,y.set(0,0,0),C=0,x=U,A=Ut}return}St=St||J,wt=wt||at,Yt=Yt||ut,(J!==M||St!==T)&&(n.blendEquationSeparate(nt[J],nt[St]),M=J,T=St),(at!==b||ut!==v||wt!==S||Yt!==m)&&(n.blendFuncSeparate(mt[at],mt[ut],mt[wt],mt[Yt]),b=at,v=ut,S=wt,m=Yt),(ot.equals(y)===!1||ne!==C)&&(n.blendColor(ot.r,ot.g,ot.b,ne),y.copy(ot),C=ne),x=U,A=!1}function Ct(U,J){U.side===Ze?zt(n.CULL_FACE):Mt(n.CULL_FACE);let at=U.side===tn;J&&(at=!at),bt(at),U.blending===kr&&U.transparent===!1?dt(zs):dt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let ut=U.stencilWrite;o.setTest(ut),ut&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),le(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Mt(n.SAMPLE_ALPHA_TO_COVERAGE):zt(n.SAMPLE_ALPHA_TO_COVERAGE)}function bt(U){N!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),N=U)}function Qt(U){U!==zf?(Mt(n.CULL_FACE),U!==z&&(U===Yh?n.cullFace(n.BACK):U===Hf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):zt(n.CULL_FACE),z=U}function Ft(U){U!==I&&(k&&n.lineWidth(U),I=U)}function le(U,J,at){U?(Mt(n.POLYGON_OFFSET_FILL),(F!==J||D!==at)&&(F=J,D=at,a.getReversed()&&(J=-J,at=-at),n.polygonOffset(J,at))):zt(n.POLYGON_OFFSET_FILL)}function ue(U){U?Mt(n.SCISSOR_TEST):zt(n.SCISSOR_TEST)}function ve(U){U===void 0&&(U=n.TEXTURE0+H-1),j!==U&&(n.activeTexture(U),j=U)}function B(U,J,at){at===void 0&&(j===null?at=n.TEXTURE0+H-1:at=j);let ut=lt[at];ut===void 0&&(ut={type:void 0,texture:void 0},lt[at]=ut),(ut.type!==U||ut.texture!==J)&&(j!==at&&(n.activeTexture(at),j=at),n.bindTexture(U,J||Dt[U]),ut.type=U,ut.texture=J)}function Xe(){let U=lt[j];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ce(){try{n.compressedTexImage2D(...arguments)}catch(U){Vt("WebGLState:",U)}}function Se(){try{n.compressedTexImage3D(...arguments)}catch(U){Vt("WebGLState:",U)}}function ft(){try{n.texSubImage2D(...arguments)}catch(U){Vt("WebGLState:",U)}}function ze(){try{n.texSubImage3D(...arguments)}catch(U){Vt("WebGLState:",U)}}function Xt(){try{n.compressedTexSubImage2D(...arguments)}catch(U){Vt("WebGLState:",U)}}function Jt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){Vt("WebGLState:",U)}}function P(){try{n.texStorage2D(...arguments)}catch(U){Vt("WebGLState:",U)}}function E(){try{n.texStorage3D(...arguments)}catch(U){Vt("WebGLState:",U)}}function V(){try{n.texImage2D(...arguments)}catch(U){Vt("WebGLState:",U)}}function rt(){try{n.texImage3D(...arguments)}catch(U){Vt("WebGLState:",U)}}function tt(U){return f[U]!==void 0?f[U]:n.getParameter(U)}function pt(U,J){f[U]!==J&&(n.pixelStorei(U,J),f[U]=J)}function _t(U){Z.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Z.copy(U))}function K(U){ct.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),ct.copy(U))}function Q(U,J){let at=c.get(J);at===void 0&&(at=new WeakMap,c.set(J,at));let ut=at.get(U);ut===void 0&&(ut=n.getUniformBlockIndex(J,U.name),n.uniformBlockBinding(J,ut,ut),at.set(U,ut))}function gt(U,J,at){let St=c.get(J).get(U);l[St]!==at&&(n.bindBufferBase(n.UNIFORM_BUFFER,St,at),l[St]=at)}function It(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},j=null,lt={},u={},l={},d=new WeakMap,p=[],_=null,g=!1,x=null,M=null,b=null,v=null,T=null,S=null,m=null,y=new Ot(0,0,0),C=0,A=!1,N=null,z=null,I=null,F=null,D=null,Z.set(0,0,n.canvas.width,n.canvas.height),ct.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Mt,disable:zt,bindFramebuffer:Ce,getBoundFramebuffer:Wt,drawBuffers:ae,useProgram:xe,setBlending:dt,setMaterial:Ct,setFlipSided:bt,setCullFace:Qt,setLineWidth:Ft,setPolygonOffset:le,setScissorTest:ue,activeTexture:ve,bindTexture:B,unbindTexture:Xe,compressedTexImage2D:ce,compressedTexImage3D:Se,texImage2D:V,texImage3D:rt,pixelStorei:pt,getParameter:tt,updateUBOMapping:Q,uniformBlockBinding:gt,texStorage2D:P,texStorage3D:E,texSubImage2D:ft,texSubImage3D:ze,compressedTexSubImage2D:Xt,compressedTexSubImage3D:Jt,scissor:_t,viewport:K,reset:It}}function rv(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,_=new FinalizationRegistry(P=>p.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,E){return g?new OffscreenCanvas(P,E):Ra("canvas")}function M(P,E,V){let rt=1,tt=Jt(P);if((tt.width>V||tt.height>V)&&(rt=V/Math.max(tt.width,tt.height)),rt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let pt=Math.floor(rt*tt.width),_t=Math.floor(rt*tt.height);u===void 0&&(u=x(pt,_t));let K=E?x(pt,_t):u;return K.width=pt,K.height=_t,K.getContext("2d").drawImage(P,0,0,pt,_t),Zt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+pt+"x"+_t+")."),K}else return"data"in P&&Zt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),P;return P}function b(P){return P.type===Rn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function v(P){n.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(P,E,V,rt,tt,pt=!1){if(P!==null){if(n[P]!==void 0)return n[P];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let _t;rt&&(_t=t.get("EXT_texture_norm16"),_t||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=E;if(E===n.RED&&(V===n.FLOAT&&(K=n.R32F),V===n.HALF_FLOAT&&(K=n.R16F),V===n.UNSIGNED_BYTE&&(K=n.R8),V===n.UNSIGNED_SHORT&&_t&&(K=_t.R16_EXT),V===n.SHORT&&_t&&(K=_t.R16_SNORM_EXT)),E===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.R8UI),V===n.UNSIGNED_SHORT&&(K=n.R16UI),V===n.UNSIGNED_INT&&(K=n.R32UI),V===n.BYTE&&(K=n.R8I),V===n.SHORT&&(K=n.R16I),V===n.INT&&(K=n.R32I)),E===n.RG&&(V===n.FLOAT&&(K=n.RG32F),V===n.HALF_FLOAT&&(K=n.RG16F),V===n.UNSIGNED_BYTE&&(K=n.RG8),V===n.UNSIGNED_SHORT&&_t&&(K=_t.RG16_EXT),V===n.SHORT&&_t&&(K=_t.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RG8UI),V===n.UNSIGNED_SHORT&&(K=n.RG16UI),V===n.UNSIGNED_INT&&(K=n.RG32UI),V===n.BYTE&&(K=n.RG8I),V===n.SHORT&&(K=n.RG16I),V===n.INT&&(K=n.RG32I)),E===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RGB8UI),V===n.UNSIGNED_SHORT&&(K=n.RGB16UI),V===n.UNSIGNED_INT&&(K=n.RGB32UI),V===n.BYTE&&(K=n.RGB8I),V===n.SHORT&&(K=n.RGB16I),V===n.INT&&(K=n.RGB32I)),E===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),V===n.UNSIGNED_INT&&(K=n.RGBA32UI),V===n.BYTE&&(K=n.RGBA8I),V===n.SHORT&&(K=n.RGBA16I),V===n.INT&&(K=n.RGBA32I)),E===n.RGB&&(V===n.UNSIGNED_SHORT&&_t&&(K=_t.RGB16_EXT),V===n.SHORT&&_t&&(K=_t.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),E===n.RGBA){let Q=pt?Aa:fe.getTransfer(tt);V===n.FLOAT&&(K=n.RGBA32F),V===n.HALF_FLOAT&&(K=n.RGBA16F),V===n.UNSIGNED_BYTE&&(K=Q===be?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&_t&&(K=_t.RGBA16_EXT),V===n.SHORT&&_t&&(K=_t.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function m(P,E){let V;return P?E===null||E===ii||E===Vs?V=n.DEPTH24_STENCIL8:E===Rn?V=n.DEPTH32F_STENCIL8:E===zr&&(V=n.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ii||E===Vs?V=n.DEPTH_COMPONENT24:E===Rn?V=n.DEPTH_COMPONENT32F:E===zr&&(V=n.DEPTH_COMPONENT16),V}function y(P,E){return b(P)===!0||P.isFramebufferTexture&&P.minFilter!==Le&&P.minFilter!==wn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function C(P){let E=new WeakRef(P);i.get(P).__ref=E,p.add(E),_.register(P,E,E)}function A(P){let E=i.get(P).__ref;E!==void 0&&(p.delete(E),_.unregister(E))}function N(P){I(P.target)}function z(P){F(P.target)}function I(P){P.removeEventListener("dispose",N),A(P),H(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&f.delete(P)}function F(P){P.removeEventListener("dispose",z),A(P),$(P)}function D(){for(let P of p){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?F(E):I(E))}p.clear(),f.clear()}function H(P){let E=i.get(P);if(E.__webglInit===void 0)return;let V=P.source,rt=d.get(V);if(rt){let tt=rt[E.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&k(P),Object.keys(rt).length===0&&d.delete(V)}i.remove(P)}function k(P){let E=i.get(P);n.deleteTexture(E.__webglTexture);let V=P.source,rt=d.get(V);delete rt[E.__cacheKey],a.memory.textures--}function $(P){let E=i.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let V=P.depthTexture;if(V&&V.renderTarget===P&&I(V),P.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(E.__webglFramebuffer[tt]))for(let pt=0;pt<E.__webglFramebuffer[tt].length;pt++)n.deleteFramebuffer(E.__webglFramebuffer[tt][pt]);else n.deleteFramebuffer(E.__webglFramebuffer[tt]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[tt])}else{if(Array.isArray(E.__webglFramebuffer))for(let tt=0;tt<E.__webglFramebuffer.length;tt++)n.deleteFramebuffer(E.__webglFramebuffer[tt]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let tt=0;tt<E.__webglColorRenderbuffer.length;tt++)E.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[tt]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let rt=P.textures;for(let tt=0,pt=rt.length;tt<pt;tt++){let _t=i.get(rt[tt]);_t.__webglTexture&&(n.deleteTexture(_t.__webglTexture),a.memory.textures--),i.remove(rt[tt])}i.remove(P)}let X=0;function j(){X=0}function lt(){return X}function xt(P){X=P}function Bt(){let P=X;return P>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,P}function Z(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function ct(P,E){let V=i.get(P);if(P.isVideoTexture&&ze(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){let rt=P.image;if(rt===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(V,P,E);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+E)}function ht(P,E){let V=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){dt(V,P,E);return}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+E)}function Dt(P,E){let V=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){dt(V,P,E);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+E)}function Mt(P,E){let V=i.get(P);if(P.version>0&&V.__version!==P.version){Ct(V,P,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+E)}let zt={[Mr]:n.REPEAT,[pi]:n.CLAMP_TO_EDGE,[_l]:n.MIRRORED_REPEAT},Ce={[Le]:n.NEAREST,[ql]:n.NEAREST_MIPMAP_NEAREST,[lu]:n.NEAREST_MIPMAP_LINEAR,[wn]:n.LINEAR,[c0]:n.LINEAR_MIPMAP_NEAREST,[Gs]:n.LINEAR_MIPMAP_LINEAR},Wt={[f0]:n.NEVER,[yu]:n.ALWAYS,[p0]:n.LESS,[xu]:n.LEQUAL,[m0]:n.EQUAL,[_u]:n.GEQUAL,[g0]:n.GREATER,[x0]:n.NOTEQUAL};function ae(P,E){let V=E.magFilter,rt=E.minFilter;if(E.type===Rn&&E.format!==gi&&E.format!==Si&&t.has("OES_texture_float_linear")===!1&&((V!==Le||rt!==Le&&rt!==ql)&&mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Le,rt=rt!==Le&&rt!==wn&&E.mipmaps.length>0?ql:Le),n.texParameteri(P,n.TEXTURE_WRAP_S,zt[E.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,zt[E.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,zt[E.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Ce[V]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Ce[rt]),E.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Wt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Le||E.minFilter!==lu&&E.minFilter!==Gs||E.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function xe(P,E){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",N),C(E));let rt=E.source,tt=d.get(rt);tt===void 0&&(tt={},d.set(rt,tt));let pt=Z(E);if(pt!==P.__cacheKey){tt[pt]===void 0&&(tt[pt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),tt[pt].usedTimes++;let _t=tt[P.__cacheKey];_t!==void 0&&(tt[P.__cacheKey].usedTimes--,_t.usedTimes===0&&k(E)),P.__cacheKey=pt,P.__webglTexture=tt[pt].texture}return V}function nt(P,E,V){return Math.floor(Math.floor(P/V)/E)}function mt(P,E,V,rt){let pt=P.updateRanges;if(pt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,V,rt,E.data);else{pt.sort((It,U)=>It.start-U.start);let _t=0;for(let It=1;It<pt.length;It++){let U=pt[_t],J=pt[It],at=U.start+U.count,ut=nt(J.start,E.width,4),St=nt(U.start,E.width,4);J.start<=at+1&&ut===St&&nt(J.start+J.count-1,E.width,4)===ut?U.count=Math.max(U.count,J.start+J.count-U.start):(++_t,pt[_t]=J)}pt.length=_t+1;let K=e.getParameter(n.UNPACK_ROW_LENGTH),Q=e.getParameter(n.UNPACK_SKIP_PIXELS),gt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let It=0,U=pt.length;It<U;It++){let J=pt[It],at=Math.floor(J.start/4),ut=Math.ceil(J.count/4),St=at%E.width,wt=Math.floor(at/E.width),Yt=ut,ot=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,St),e.pixelStorei(n.UNPACK_SKIP_ROWS,wt),e.texSubImage2D(n.TEXTURE_2D,0,St,wt,Yt,ot,V,rt,E.data)}P.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,K),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(n.UNPACK_SKIP_ROWS,gt)}}function dt(P,E,V){let rt=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(rt=n.TEXTURE_3D);let tt=xe(P,E),pt=E.source;e.bindTexture(rt,P.__webglTexture,n.TEXTURE0+V);let _t=i.get(pt);if(pt.version!==_t.__version||tt===!0){if(e.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ot=fe.getPrimaries(fe.workingColorSpace),ne=E.colorSpace===Wi?null:fe.getPrimaries(E.colorSpace),Ut=E.colorSpace===Wi||ot===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut)}e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let Q=M(E.image,!1,s.maxTextureSize);Q=Xt(E,Q);let gt=r.convert(E.format,E.colorSpace),It=r.convert(E.type),U=S(E.internalFormat,gt,It,E.normalized,E.colorSpace,E.isVideoTexture);ae(rt,E);let J,at=E.mipmaps,ut=E.isVideoTexture!==!0,St=_t.__version===void 0||tt===!0,wt=pt.dataReady,Yt=y(E,Q);if(E.isDepthTexture)U=m(E.format===Si,E.type),St&&(ut?e.texStorage2D(n.TEXTURE_2D,1,U,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,U,Q.width,Q.height,0,gt,It,null));else if(E.isDataTexture)if(at.length>0){ut&&St&&e.texStorage2D(n.TEXTURE_2D,Yt,U,at[0].width,at[0].height);for(let ot=0,ne=at.length;ot<ne;ot++)J=at[ot],ut?wt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,J.width,J.height,gt,It,J.data):e.texImage2D(n.TEXTURE_2D,ot,U,J.width,J.height,0,gt,It,J.data);E.generateMipmaps=!1}else ut?(St&&e.texStorage2D(n.TEXTURE_2D,Yt,U,Q.width,Q.height),wt&&mt(E,Q,gt,It)):e.texImage2D(n.TEXTURE_2D,0,U,Q.width,Q.height,0,gt,It,Q.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ut&&St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Yt,U,at[0].width,at[0].height,Q.depth);for(let ot=0,ne=at.length;ot<ne;ot++)if(J=at[ot],E.format!==ri)if(gt!==null)if(ut){if(wt)if(E.layerUpdates.size>0){let Ut=Tu(J.width,J.height,E.format,E.type);for(let Tt of E.layerUpdates){let ie=J.data.subarray(Tt*Ut/J.data.BYTES_PER_ELEMENT,(Tt+1)*Ut/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,Tt,J.width,J.height,1,gt,ie)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,J.width,J.height,Q.depth,gt,J.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ot,U,J.width,J.height,Q.depth,0,J.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?wt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,J.width,J.height,Q.depth,gt,It,J.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ot,U,J.width,J.height,Q.depth,0,gt,It,J.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ut&&St&&e.texStorage2D(n.TEXTURE_2D,Yt,U,at[0].width,at[0].height);for(let ot=0,ne=at.length;ot<ne;ot++)J=at[ot],E.format!==ri?gt!==null?ut?wt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ot,0,0,J.width,J.height,gt,J.data):e.compressedTexImage2D(n.TEXTURE_2D,ot,U,J.width,J.height,0,J.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?wt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,J.width,J.height,gt,It,J.data):e.texImage2D(n.TEXTURE_2D,ot,U,J.width,J.height,0,gt,It,J.data)}else if(E.isDataArrayTexture)if(ut){if(St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Yt,U,Q.width,Q.height,Q.depth),wt)if(E.layerUpdates.size>0){let ot=Tu(Q.width,Q.height,E.format,E.type);for(let ne of E.layerUpdates){let Ut=Q.data.subarray(ne*ot/Q.data.BYTES_PER_ELEMENT,(ne+1)*ot/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ne,Q.width,Q.height,1,gt,It,Ut)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,gt,It,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,U,Q.width,Q.height,Q.depth,0,gt,It,Q.data);else if(E.isData3DTexture)ut?(St&&e.texStorage3D(n.TEXTURE_3D,Yt,U,Q.width,Q.height,Q.depth),wt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,gt,It,Q.data)):e.texImage3D(n.TEXTURE_3D,0,U,Q.width,Q.height,Q.depth,0,gt,It,Q.data);else if(E.isFramebufferTexture){if(St)if(ut)e.texStorage2D(n.TEXTURE_2D,Yt,U,Q.width,Q.height);else{let ot=Q.width,ne=Q.height;for(let Ut=0;Ut<Yt;Ut++)e.texImage2D(n.TEXTURE_2D,Ut,U,ot,ne,0,gt,It,null),ot>>=1,ne>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ot=n.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==ot){ot.appendChild(Q),f.add(E),ot.onpaint=ie=>{let qe=ie.changedElements;for(let $n of f)qe.includes($n.image)&&($n.needsUpdate=!0)},ot.requestPaint();return}let ne;try{ne=ot.getElementImageDefaultSize(Q)}catch(ie){if(ie.name!=="InvalidStateError")throw ie;ot.requestPaint();return}let Ut=Math.ceil(ne.width),Tt=Math.ceil(ne.height);if(Ut===0||Tt===0)return;(St||P.__width!==Ut||P.__height!==Tt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ut,Tt,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=Ut,P.__height=Tt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:Ut,height:Tt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(at.length>0){if(ut&&St){let ot=Jt(at[0]);e.texStorage2D(n.TEXTURE_2D,Yt,U,ot.width,ot.height)}for(let ot=0,ne=at.length;ot<ne;ot++)J=at[ot],ut?wt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,gt,It,J):e.texImage2D(n.TEXTURE_2D,ot,U,gt,It,J);E.generateMipmaps=!1}else if(ut){if(St){let ot=Jt(Q);e.texStorage2D(n.TEXTURE_2D,Yt,U,ot.width,ot.height)}wt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,gt,It,Q)}else e.texImage2D(n.TEXTURE_2D,0,U,gt,It,Q);b(E)&&E.mipmapsAutoUpdate===!0&&v(rt),_t.__version=pt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Ct(P,E,V){if(E.image.length!==6)return;let rt=xe(P,E),tt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+V);let pt=i.get(tt);if(tt.version!==pt.__version||rt===!0){e.activeTexture(n.TEXTURE0+V);let _t=fe.getPrimaries(fe.workingColorSpace),K=E.colorSpace===Wi?null:fe.getPrimaries(E.colorSpace),Q=E.colorSpace===Wi||_t===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let gt=E.isCompressedTexture||E.image[0].isCompressedTexture,It=E.image[0]&&E.image[0].isDataTexture,U=[];for(let Tt=0;Tt<6;Tt++)!gt&&!It?U[Tt]=M(E.image[Tt],!0,s.maxCubemapSize):U[Tt]=It?E.image[Tt].image:E.image[Tt],U[Tt]=Xt(E,U[Tt]);let J=U[0],at=r.convert(E.format,E.colorSpace),ut=r.convert(E.type),St=S(E.internalFormat,at,ut,E.normalized,E.colorSpace),wt=E.isVideoTexture!==!0,Yt=pt.__version===void 0||rt===!0,ot=tt.dataReady,ne=y(E,J);ae(n.TEXTURE_CUBE_MAP,E);let Ut;if(E.isDepthTexture){if(St=m(E.format===Si,E.type),Yt)if(wt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,St,J.width,J.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,St,J.width,J.height,0,at,ut,null)}else if(gt){wt&&Yt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ne,St,J.width,J.height);for(let Tt=0;Tt<6;Tt++){Ut=U[Tt].mipmaps;for(let ie=0;ie<Ut.length;ie++){let qe=Ut[ie];E.format!==ri?at!==null?wt?ot&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ie,0,0,qe.width,qe.height,at,qe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ie,St,qe.width,qe.height,0,qe.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ie,0,0,qe.width,qe.height,at,ut,qe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ie,St,qe.width,qe.height,0,at,ut,qe.data)}}}else{if(Ut=E.mipmaps,wt&&Yt){Ut.length>0&&ne++;let Tt=Jt(U[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ne,St,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(It){wt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,U[Tt].width,U[Tt].height,at,ut,U[Tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,St,U[Tt].width,U[Tt].height,0,at,ut,U[Tt].data);for(let ie=0;ie<Ut.length;ie++){let $n=Ut[ie].image[Tt].image;wt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ie+1,0,0,$n.width,$n.height,at,ut,$n.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ie+1,St,$n.width,$n.height,0,at,ut,$n.data)}}else{wt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,at,ut,U[Tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,St,at,ut,U[Tt]);for(let ie=0;ie<Ut.length;ie++){let qe=Ut[ie];wt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ie+1,0,0,at,ut,qe.image[Tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ie+1,St,at,ut,qe.image[Tt])}}}b(E)&&E.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),pt.__version=tt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function bt(P,E,V,rt,tt,pt){let _t=r.convert(V.format,V.colorSpace),K=r.convert(V.type),Q=S(V.internalFormat,_t,K,V.normalized,V.colorSpace),gt=i.get(E),It=i.get(V);if(It.__renderTarget=E,!gt.__hasExternalTextures){let U=Math.max(1,E.width>>pt),J=Math.max(1,E.height>>pt);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,pt,Q,U,J,E.depth,0,_t,K,null):e.texImage2D(tt,pt,Q,U,J,0,_t,K,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),ft(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,tt,It.__webglTexture,0,Se(E)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,tt,It.__webglTexture,pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Qt(P,E,V){if(n.bindRenderbuffer(n.RENDERBUFFER,P),E.depthBuffer){let rt=E.depthTexture,tt=rt&&rt.isDepthTexture?rt.type:null,pt=m(E.stencilBuffer,tt),_t=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ft(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(E),pt,E.width,E.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(E),pt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,pt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,P)}else{let rt=E.textures;for(let tt=0;tt<rt.length;tt++){let pt=rt[tt],_t=r.convert(pt.format,pt.colorSpace),K=r.convert(pt.type),Q=S(pt.internalFormat,_t,K,pt.normalized,pt.colorSpace);ft(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(E),Q,E.width,E.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(E),Q,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Q,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ft(P,E,V){let rt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(E.depthTexture);tt.__renderTarget=E;let pt=rt?E.depthTexture.image[0]:E.depthTexture.image;(!tt.__webglTexture||pt.width!==E.width||pt.height!==E.height)&&(pt.width=E.width,pt.height=E.height,E.depthTexture.needsUpdate=!0),rt?Mt(E.depthTexture,0):ct(E.depthTexture,0);let _t=tt.__webglTexture,K=Se(E),Q=rt?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,gt=E.depthTexture.format===Si?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===gi)ft(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,Q,_t,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,gt,Q,_t,0);else if(E.depthTexture.format===Si)ft(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,Q,_t,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,gt,Q,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function le(P){let E=i.get(P),V=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let rt=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),rt){let tt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,rt.removeEventListener("dispose",tt)};rt.addEventListener("dispose",tt),E.__depthDisposeCallback=tt}E.__boundDepthTexture=rt}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(V)for(let rt=0;rt<6;rt++)Ft(E.__webglFramebuffer[rt],P,rt);else P.texture.mipmaps.length>0?Ft(E.__webglFramebuffer[0],P,0):Ft(E.__webglFramebuffer,P,0);else if(V){E.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[rt]),E.__webglDepthbuffer[rt]===void 0)E.__webglDepthbuffer[rt]=n.createRenderbuffer(),Qt(E.__webglDepthbuffer[rt],P,!1);else{let tt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=E.__webglDepthbuffer[rt];n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,pt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Qt(E.__webglDepthbuffer,P,!1);else{let tt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,pt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(P,E,V){let rt=i.get(P);E!==void 0&&bt(rt.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&le(P)}function ve(P){let E=P.texture,V=i.get(P),rt=i.get(E);P.addEventListener("dispose",z),C(P);let tt=P.textures,pt=P.isWebGLCubeRenderTarget===!0,_t=tt.length>1;if(_t||(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=E.version,a.memory.textures++),pt){V.__webglFramebuffer=[];for(let K=0;K<6;K++)if(E.mipmaps.length>0){V.__webglFramebuffer[K]=[];for(let Q=0;Q<E.mipmaps.length;Q++)V.__webglFramebuffer[K][Q]=n.createFramebuffer()}else V.__webglFramebuffer[K]=n.createFramebuffer()}else{if(E.mipmaps.length>0){V.__webglFramebuffer=[];for(let K=0;K<E.mipmaps.length;K++)V.__webglFramebuffer[K]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(_t)for(let K=0,Q=tt.length;K<Q;K++){let gt=i.get(tt[K]);gt.__webglTexture===void 0&&(gt.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&ft(P)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let K=0;K<tt.length;K++){let Q=tt[K];V.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[K]);let gt=r.convert(Q.format,Q.colorSpace),It=r.convert(Q.type),U=S(Q.internalFormat,gt,It,Q.normalized,Q.colorSpace,P.isXRRenderTarget===!0),J=Se(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,U,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,V.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Qt(V.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pt){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),ae(n.TEXTURE_CUBE_MAP,E);for(let K=0;K<6;K++)if(E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)bt(V.__webglFramebuffer[K][Q],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else bt(V.__webglFramebuffer[K],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);b(E)?v(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let K=0,Q=tt.length;K<Q;K++){let gt=tt[K],It=i.get(gt),U=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(U=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(U,It.__webglTexture),ae(U,gt),bt(V.__webglFramebuffer,P,gt,n.COLOR_ATTACHMENT0+K,U,0),b(gt)&&v(U)}e.unbindTexture()}else{let K=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(K=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(K,rt.__webglTexture),ae(K,E),E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)bt(V.__webglFramebuffer[Q],P,E,n.COLOR_ATTACHMENT0,K,Q);else bt(V.__webglFramebuffer,P,E,n.COLOR_ATTACHMENT0,K,0);b(E)?v(K):E.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&le(P)}function B(P){let E=P.textures;for(let V=0,rt=E.length;V<rt;V++){let tt=E[V];if(b(tt)&&tt.mipmapsAutoUpdate===!0){let pt=T(P),_t=i.get(tt).__webglTexture;e.bindTexture(pt,_t),v(pt),e.unbindTexture()}}}let Xe=[];function ce(P){if(P.samples>0){if(ft(P)===!1){let E=P.textures,V=P.width,rt=P.height,tt=n.COLOR_BUFFER_BIT,pt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=i.get(P),K=E.length>1;if(K)for(let gt=0;gt<E.length;gt++)e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let gt=0;gt<E.length;gt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_t.__webglColorRenderbuffer[gt]);let It=i.get(E[gt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,It,0)}n.blitFramebuffer(0,0,V,rt,0,0,V,rt,tt,n.NEAREST),l===!0&&(Xe.length=0,Xe.push(n.COLOR_ATTACHMENT0+gt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Xe.push(pt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Xe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let gt=0;gt<E.length;gt++){e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,_t.__webglColorRenderbuffer[gt]);let It=i.get(E[gt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,It,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Se(P){return Math.min(s.maxSamples,P.samples)}function ft(P){let E=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ze(P){let E=a.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Xt(P,E){let V=P.colorSpace,rt=P.format,tt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==Ta&&V!==Wi&&(fe.getTransfer(V)===be?(rt!==ri||tt!==Dn)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Vt("WebGLTextures: Unsupported texture color space:",V)),E}function Jt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Bt,this.resetTextureUnits=j,this.getTextureUnits=lt,this.setTextureUnits=xt,this.setTexture2D=ct,this.setTexture2DArray=ht,this.setTexture3D=Dt,this.setTextureCube=Mt,this.rebindTextures=ue,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=ft,this.dispose=D}function av(n,t){function e(i,s=Wi){let r,a=fe.getTransfer(s);if(i===Dn)return n.UNSIGNED_BYTE;if(i===Zl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$l)return n.UNSIGNED_SHORT_5_5_5_1;if(i===uu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===du)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===cu)return n.BYTE;if(i===hu)return n.SHORT;if(i===zr)return n.UNSIGNED_SHORT;if(i===Yl)return n.INT;if(i===ii)return n.UNSIGNED_INT;if(i===Rn)return n.FLOAT;if(i===si)return n.HALF_FLOAT;if(i===fu)return n.ALPHA;if(i===pu)return n.RGB;if(i===ri)return n.RGBA;if(i===gi)return n.DEPTH_COMPONENT;if(i===Si)return n.DEPTH_STENCIL;if(i===Hr)return n.RED;if(i===Jl)return n.RED_INTEGER;if(i===ms)return n.RG;if(i===Kl)return n.RG_INTEGER;if(i===Ql)return n.RGBA_INTEGER;if(i===so||i===ro||i===ao||i===oo)if(a===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===so)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===so)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jl||i===tc||i===ec||i===nc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ic||i===sc||i===rc||i===ac||i===oc||i===lo||i===lc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ic||i===sc)return a===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===rc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ac)return r.COMPRESSED_R11_EAC;if(i===oc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===lo)return r.COMPRESSED_RG11_EAC;if(i===lc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===cc||i===hc||i===uc||i===dc||i===fc||i===pc||i===mc||i===gc||i===xc||i===_c||i===yc||i===vc||i===Mc||i===bc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===cc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===hc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===uc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===dc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===pc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===mc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_c)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Mc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sc||i===Ec||i===wc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Sc)return a===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Tc||i===Ac||i===co||i===Rc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Tc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var ov=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Hu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Fa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Yn({vertexShader:ov,fragmentShader:lv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ge(new vi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gu=class extends xi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,_=typeof XRWebGLBinding<"u",g=new Hu,x={},M=e.getContextAttributes(),b=null,v=null,T=[],S=[],m=new st,y=null,C=null,A=new yn;A.viewport=new we;let N=new yn;N.viewport=new we;let z=[A,N],I=new Wl,F=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ct=T[Z];return ct===void 0&&(ct=new Tr,T[Z]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(Z){let ct=T[Z];return ct===void 0&&(ct=new Tr,T[Z]=ct),ct.getGripSpace()},this.getHand=function(Z){let ct=T[Z];return ct===void 0&&(ct=new Tr,T[Z]=ct),ct.getHandSpace()};function H(Z){let ct=S.indexOf(Z.inputSource);if(ct===-1)return;let ht=T[ct];ht!==void 0&&(ht.update(Z.inputSource,Z.frame,c||a),ht.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",$);for(let Z=0;Z<T.length;Z++){let ct=S[Z];ct!==null&&(S[Z]=null,T[Z].disconnect(ct))}F=null,D=null,g.reset();for(let Z in x)delete x[Z];if(t.setRenderTarget(b),d=null,u=null,f=null,s=null,v=null,Bt.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(m.width,m.height,!1),C!==null){let Z=C.camera;Z.fov=C.fov,Z.zoom=C.zoom,Z.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",k),s.addEventListener("inputsourceschange",$),M.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,Dt=null,Mt=null;M.depth&&(Mt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=M.stencil?Si:gi,Dt=M.stencil?Vs:ii);let zt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(zt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new kn(u.textureWidth,u.textureHeight,{format:ri,type:Dn,depthTexture:new Hi(u.textureWidth,u.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ht={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new kn(d.framebufferWidth,d.framebufferHeight,{format:ri,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Bt.setContext(s),Bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(Z){for(let ct=0;ct<Z.removed.length;ct++){let ht=Z.removed[ct],Dt=S.indexOf(ht);Dt>=0&&(S[Dt]=null,T[Dt].disconnect(ht))}for(let ct=0;ct<Z.added.length;ct++){let ht=Z.added[ct],Dt=S.indexOf(ht);if(Dt===-1){for(let zt=0;zt<T.length;zt++)if(zt>=S.length){S.push(ht),Dt=zt;break}else if(S[zt]===null){S[zt]=ht,Dt=zt;break}if(Dt===-1)break}let Mt=T[Dt];Mt&&Mt.connect(ht)}}function X(Z,ct){ct===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ct.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ct=Z.near,ht=Z.far;g.texture!==null&&(g.depthNear>0&&(ct=g.depthNear),g.depthFar>0&&(ht=g.depthFar)),I.near=N.near=A.near=ct,I.far=N.far=A.far=ht,(F!==I.near||D!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,D=I.far),I.layers.mask=Z.layers.mask|6,A.layers.mask=I.layers.mask&-5,N.layers.mask=I.layers.mask&-3;let Dt=Z.parent,Mt=I.cameras;X(I,Dt);for(let zt=0;zt<Mt.length;zt++)X(Mt[zt],Dt);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&Z.isPerspectiveCamera&&(C={camera:Z,fov:Z.fov,zoom:Z.zoom}),j(Z,I,Dt)};function j(Z,ct,ht){ht===null?Z.matrix.copy(ct.matrixWorld):(Z.matrix.copy(ht.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ct.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ct.projectionMatrix),Z.projectionMatrixInverse.copy(ct.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=vl*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(Z){return x[Z]};let lt=null;function xt(Z,ct){if(h=ct.getViewerPose(c||a),p=ct,h!==null){let ht=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Dt=!1;ht.length!==I.cameras.length&&(I.cameras.length=0,Dt=!0);for(let Wt=0;Wt<ht.length;Wt++){let ae=ht[Wt],xe=null;if(d!==null)xe=d.getViewport(ae);else{let mt=f.getViewSubImage(u,ae);xe=mt.viewport,Wt===0&&(t.setRenderTargetTextures(v,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(v))}let nt=z[Wt];nt===void 0&&(nt=new yn,nt.layers.enable(Wt),nt.viewport=new we,z[Wt]=nt),nt.matrix.fromArray(ae.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(ae.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(xe.x,xe.y,xe.width,xe.height),Wt===0&&(I.matrix.copy(nt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Dt===!0&&I.cameras.push(nt)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();let Wt=f.getDepthInformation(ht[0]);Wt&&Wt.isValid&&Wt.texture&&g.init(Wt,s.renderState)}if(Mt&&Mt.includes("camera-access")&&_){t.state.unbindTexture(),f=i.getBinding();for(let Wt=0;Wt<ht.length;Wt++){let ae=ht[Wt].camera;if(ae){let xe=x[ae];xe||(xe=new Fa,x[ae]=xe);let nt=f.getCameraImage(ae);xe.sourceTexture=nt}}}}for(let ht=0;ht<T.length;ht++){let Dt=S[ht],Mt=T[ht];Dt!==null&&Mt!==void 0&&Mt.update(Dt,ct,c||a)}lt&&lt(Z,ct),ct.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ct}),p=null}let Bt=new tp;Bt.setAnimationLoop(xt),this.setAnimationLoop=function(Z){lt=Z},this.dispose=function(){}}},cv=new ee,hp=new Kt;hp.set(-1,0,0,0,1,0,0,0,1);function hv(n,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function i(g,x){x.color.getRGB(g.fogColor.value,Su(n)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,M,b,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),f(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),u(g,x),x.isMeshPhysicalMaterial&&d(g,x,v)):x.isMeshMatcapMaterial?(r(g,x),p(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),_(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,M,b):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===tn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===tn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let M=t.get(x),b=M.envMap,v=M.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(cv.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(hp),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,M,b){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*M,g.scale.value=b*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function f(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function u(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function d(g,x,M){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===tn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,x){x.matcap&&(g.matcap.value=x.matcap)}function _(g,x){let M=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function uv(n,t,e,i){let s={},r={};function a(M,b){let v=b.program;i.uniformBlockBinding(M,v,s[M.id])}function o(M,b){let v=s[M.id];v===void 0&&(p(M),v=l(M),s[M.id]=v,M.addEventListener("dispose",g));let T=b.program;i.updateUBOMapping(M,T);let S=t.render.frame;r[M.id]!==S&&(c(M),r[M.id]=S)}function l(M){let b=n.createBuffer(),v=M.__size,T=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,v,T),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(M){let b=s[M.id],v=M.uniforms,T=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let S=0,m=v.length;S<m;S++){let y=v[S];if(Array.isArray(y))for(let C=0,A=y.length;C<A;C++)h(y[C],S,C,T);else h(y,S,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,b,v,T){if(u(M,b,v,T)===!0){let S=M.__offset,m=M.value;if(Array.isArray(m)){let y=0;for(let C=0;C<m.length;C++){let A=m[C],N=_(A,!0);f(A,M.__data,y),y+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(m,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,M.__data)}}function f(M,b,v){typeof M=="number"||typeof M=="boolean"?b[v]=M:M.isMatrix3?(b[v]=M.elements[0],b[v+1]=M.elements[1],b[v+2]=M.elements[2],b[v+3]=0,b[v+4]=M.elements[3],b[v+5]=M.elements[4],b[v+6]=M.elements[5],b[v+7]=0,b[v+8]=M.elements[6],b[v+9]=M.elements[7],b[v+10]=M.elements[8],b[v+11]=0):ArrayBuffer.isView(M)?b.set(M.subarray(0,b.length-v),v):M.toArray(b,v)}function u(M,b,v,T){let S=M.value,m=b+"_"+v;if(Array.isArray(S)){T[m]===void 0&&(T[m]=[]);let y=T[m],C=!1;for(let A=0;A<S.length;A++)d(S[A],y,A)===!0&&(C=!0);return C}return d(S,T,m)}function d(M,b,v){if(b[v]===void 0)return typeof M=="number"||typeof M=="boolean"?b[v]=M:ArrayBuffer.isView(M)?b[v]=M.slice():b[v]=M.clone(),!0;{let T=b[v];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return b[v]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function p(M){let b=M.uniforms,v=0,T=16;for(let m=0,y=b.length;m<y;m++){let C=Array.isArray(b[m])?b[m]:[b[m]];for(let A=0,N=C.length;A<N;A++){let z=C[A],I=Array.isArray(z.value)?z.value:[z.value],F=Array.isArray(b[m])||Array.isArray(z.value),D=v;for(let k=0,$=I.length;k<$;k++){let X=I[k],j=_(X,F),lt=v%T,xt=lt%j.boundary,Bt=lt+xt;v+=xt,Bt!==0&&T-Bt<j.storage&&(v+=T-Bt),k===0&&(D=v),v+=j.storage}let H=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new H((v-D)/Float32Array.BYTES_PER_ELEMENT),z.__offset=D}}let S=v%T;return S>0&&(v+=T-S),M.__size=v,M.__cache={},this}function _(M,b){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=16,v.storage=48):M.isMatrix4?(v.boundary=16,v.storage=64):M.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(v.boundary=16,v.storage=M.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",M),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(M){let b=M.target;b.removeEventListener("dispose",g),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function x(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:x}}var dv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ei=null;function fv(){return Ei===null&&(Ei=new Is(dv,16,16,ms,si),Ei.name="DFG_LUT",Ei.minFilter=wn,Ei.magFilter=wn,Ei.wrapS=pi,Ei.wrapT=pi,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}var po=class{constructor(t={}){let{canvas:e=_0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Dn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let _=d,g=new Set([Ql,Kl,Jl]),x=new Set([Dn,ii,zr,Vs,Zl,$l]),M=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,m=[],y=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,N=!1,z=null,I=null,F=null,D=null;this._outputColorSpace=hn;let H=0,k=0,$=null,X=-1,j=null,lt=new we,xt=new we,Bt=null,Z=new Ot(0),ct=0,ht=e.width,Dt=e.height,Mt=1,zt=null,Ce=null,Wt=new we(0,0,ht,Dt),ae=new we(0,0,ht,Dt),xe=!1,nt=new ls,mt=new El,dt=!1,Ct=!1,bt=new ee,Qt=new L,Ft=new we,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ue=!1;function ve(){return $===null?Mt:1}let B=i;function Xe(w,O){return e.getContext(w,O)}let ce,Se,ft,ze,Xt,Jt,P,E,V,rt,tt,pt,_t,K,Q,gt,It,U,J,at,ut,St,wt;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),B===null){let O="webgl2";if(B=Xe(O,w),B===null)throw Xe(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(w){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Vt("WebGLRenderer: "+w.message),w}function Yt(){ce=new E1(B),ce.init(),ut=new av(B,ce),Se=new f1(B,ce,t,ut),ft=new sv(B,ce),Se.reversedDepthBuffer&&u&&ft.buffers.depth.setReversed(!0),I=B.createFramebuffer(),F=B.createFramebuffer(),D=B.createFramebuffer(),ze=new A1(B),Xt=new Wy,Jt=new rv(B,ce,ft,Xt,Se,ut,ze),P=new S1(A),E=new Tg(B),St=new u1(B,E),V=new w1(B,E,ze,St),rt=new C1(B,V,E,St,ze),U=new R1(B,Se,Jt),Q=new p1(Xt),tt=new Vy(A,P,ce,Se,St,Q),pt=new hv(A,Xt),_t=new qy,K=new Qy(ce),It=new h1(A,P,ft,rt,p,l),gt=new iv(A,rt,Se),wt=new uv(B,ze,Se,ft),J=new d1(B,ce,ze),at=new T1(B,ce,ze),ze.programs=tt.programs,A.capabilities=Se,A.extensions=ce,A.properties=Xt,A.renderLists=_t,A.shadowMap=gt,A.state=ft,A.info=ze}_!==Dn&&(C=new P1(_,e.width,e.height,o,s,r));let ot=new Gu(A,B);this.xr=ot,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=ce.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ce.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(w){w===void 0||w===Mt||(Mt=w,this.setSize(ht,Dt,!1))},this.getSize=function(w){return w.set(ht,Dt)},this.setSize=function(w,O,Y=!0){if(ot.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=w,Dt=O,e.width=Math.floor(w*Mt),e.height=Math.floor(O*Mt),Y===!0&&(e.style.width=w+"px",e.style.height=O+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(ht*Mt,Dt*Mt).floor()},this.setDrawingBufferSize=function(w,O,Y){ht=w,Dt=O,Mt=Y,e.width=Math.floor(w*Y),e.height=Math.floor(O*Y),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(_===Dn){Vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(lt)},this.getViewport=function(w){return w.copy(Wt)},this.setViewport=function(w,O,Y,W){w.isVector4?Wt.set(w.x,w.y,w.z,w.w):Wt.set(w,O,Y,W),ft.viewport(lt.copy(Wt).multiplyScalar(ve()).round())},this.getScissor=function(w){return w.copy(ae)},this.setScissor=function(w,O,Y,W){w.isVector4?ae.set(w.x,w.y,w.z,w.w):ae.set(w,O,Y,W),ft.scissor(xt.copy(ae).multiplyScalar(ve()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(w){ft.setScissorTest(xe=w)},this.setOpaqueSort=function(w){zt=w},this.setTransparentSort=function(w){Ce=w},this.getClearColor=function(w){return w.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,Y=!0){let W=0;if(w){let q=!1;if($!==null){let yt=$.texture.format;q=g.has(yt)}if(q){let yt=$.texture.type,Pt=x.has(yt),vt=It.getClearColor(),Rt=It.getClearAlpha(),kt=vt.r,$t=vt.g,de=vt.b;Pt?(M[0]=kt,M[1]=$t,M[2]=de,M[3]=Rt,B.clearBufferuiv(B.COLOR,0,M)):(b[0]=kt,b[1]=$t,b[2]=de,b[3]=Rt,B.clearBufferiv(B.COLOR,0,b))}else W|=B.COLOR_BUFFER_BIT}O&&(W|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),z=w},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),C!==null&&C.dispose(),It.dispose(),_t.dispose(),K.dispose(),Jt.dispose(),Xt.dispose(),P.dispose(),rt.dispose(),V.dispose(),St.dispose(),wt.dispose(),tt.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Dd),ot.removeEventListener("sessionend",Nd),vs.stop()};function ne(w){w.preventDefault(),Ca("WebGLRenderer: Context Lost."),N=!0}function Ut(){Ca("WebGLRenderer: Context Restored."),N=!1;let w=ze.autoReset,O=gt.enabled,Y=gt.autoUpdate,W=gt.needsUpdate,q=gt.type;Yt(),ze.autoReset=w,gt.enabled=O,gt.autoUpdate=Y,gt.needsUpdate=W,gt.type=q}function Tt(w){Vt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ie(w){let O=w.target;O.removeEventListener("dispose",ie),qe(O)}function qe(w){$n(w),Xt.remove(w)}function $n(w){let O=Xt.get(w).programs;O!==void 0&&(O.forEach(function(Y){tt.releaseProgram(Y)}),(w.isShaderMaterial||w.isNodeMaterial)&&tt.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,Y,W,q,yt){O===null&&(O=le);let Pt=q.isMesh&&q.matrixWorld.determinantAffine()<0,vt=tm(w,O,Y,W,q);ft.setMaterial(W,Pt);let Rt=Y.index,kt=1;if(W.wireframe===!0){if(Rt=V.getWireframeAttribute(Y),Rt===void 0)return;kt=2}let $t=Y.drawRange,de=Y.attributes.position,Nt=$t.start*kt,he=($t.start+$t.count)*kt;yt!==null&&(Nt=Math.max(Nt,yt.start*kt),he=Math.min(he,(yt.start+yt.count)*kt)),Rt!==null?(Nt=Math.max(Nt,0),he=Math.min(he,Rt.count)):de!=null&&(Nt=Math.max(Nt,0),he=Math.min(he,de.count));let He=he-Nt;if(He<0||He===1/0)return;St.setup(q,W,vt,Y,Rt);let Ae,Ee=J;if(Rt!==null&&(Ae=E.get(Rt),Ee=at,Ee.setIndex(Ae)),q.isMesh)W.wireframe===!0?(ft.setLineWidth(W.wireframeLinewidth*ve()),Ee.setMode(B.LINES)):Ee.setMode(B.TRIANGLES);else if(q.isLine){let mn=W.linewidth;mn===void 0&&(mn=1),ft.setLineWidth(mn*ve()),q.isLineSegments?Ee.setMode(B.LINES):q.isLineLoop?Ee.setMode(B.LINE_LOOP):Ee.setMode(B.LINE_STRIP)}else q.isPoints?Ee.setMode(B.POINTS):q.isSprite&&Ee.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))Ee.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let mn=q._multiDrawStarts,Lt=q._multiDrawCounts,Sn=q._multiDrawCount,Me=Rt?E.get(Rt).bytesPerElement:1,Ms=Xt.get(W).currentProgram.getUniforms();for(let gn=0;gn<Sn;gn++)Ms.setValue(B,"_gl_DrawID",gn),Ee.render(mn[gn]/Me,Lt[gn])}else if(q.isInstancedMesh)Ee.renderInstances(Nt,He,q.count);else if(Y.isInstancedBufferGeometry){let mn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Lt=Math.min(Y.instanceCount,mn);Ee.renderInstances(Nt,He,Lt)}else Ee.render(Nt,He)};function Ld(w,O,Y,W){z!==null&&w.isNodeMaterial&&z.setObject(W,w),dt===!0&&Q.setState(w,Y,!1),w.transparent===!0&&w.side===Ze&&w.forceSinglePass===!1?(w.side=tn,w.needsUpdate=!0,ra(w,O,W),w.side=fs,w.needsUpdate=!0,ra(w,O,W),w.side=Ze):ra(w,O,W)}this.compile=function(w,O,Y=null){Y===null&&(Y=w),z!==null&&z.renderStart(w,O,Y),S=K.get(Y),S.init(O),y.push(S),Y.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),w!==Y&&w.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),S.setupLights(),z!==null&&z.updateLights(S.state.lightsArray),Ct=this.localClippingEnabled,dt=Q.init(this.clippingPlanes,Ct),dt===!0&&Q.setGlobalState(this.clippingPlanes,O),z!==null&&gt.render(S.state.shadowsArray,Y,O);let W=new Set;return w.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let yt=q.material;if(yt)if(Array.isArray(yt))for(let Pt=0;Pt<yt.length;Pt++){let vt=yt[Pt];Ld(vt,Y,O,q),W.add(vt)}else Ld(yt,Y,O,q),W.add(yt)}),S=y.pop(),z!==null&&z.renderEnd(),W},this.compileAsync=function(w,O,Y=null){let W=this.compile(w,O,Y);return new Promise(q=>{function yt(){if(W.forEach(function(Pt){let Rt=Xt.get(Pt).currentProgram;(Rt===void 0||Rt.isReady())&&W.delete(Pt)}),W.size===0){q(w);return}setTimeout(yt,10)}ce.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let jc=null;function Qp(w){jc&&jc(w)}function Dd(){vs.stop()}function Nd(){vs.start()}let vs=new tp;vs.setAnimationLoop(Qp),typeof self<"u"&&vs.setContext(self),this.setAnimationLoop=function(w){jc=w,ot.setAnimationLoop(w),w===null?vs.stop():vs.start()},ot.addEventListener("sessionstart",Dd),ot.addEventListener("sessionend",Nd),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){Vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;z!==null&&z.renderStart(w,O);let Y=ot.enabled===!0&&ot.isPresenting===!0,W=C!==null&&($===null||Y)&&C.begin(A,$);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(O),O=ot.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,O,$),S=K.get(w,y.length),S.init(O),S.state.textureUnits=Jt.getTextureUnits(),y.push(S),bt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?mt.setFromArrayCamera(O):nt.setFromProjectionMatrix(bt,qn,O.reversedDepth),Ct=this.localClippingEnabled,dt=Q.init(this.clippingPlanes,Ct),T=_t.get(w,m.length),T.init(),m.push(T),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Pt=A.xr.getDepthSensingMesh();Pt!==null&&th(Pt,O,-1/0,A.sortObjects)}th(w,O,0,A.sortObjects),T.finish(),z!==null&&z.updateLights(S.state.lightsArray),A.sortObjects===!0&&T.sort(zt,Ce),ue=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,ue&&It.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),dt===!0&&Q.beginShadows();let q=S.state.shadowsArray;if(gt.render(q,w,O),dt===!0&&Q.endShadows(),(W&&C.hasRenderPass())===!1){let Pt=T.opaque,vt=T.transmissive;if(S.setupLights(),O.isArrayCamera){let Rt=O.cameras;if(vt.length>0)for(let kt=0,$t=Rt.length;kt<$t;kt++){let de=Rt[kt];Fd(Pt,vt,w,de)}ue&&It.render(w);for(let kt=0,$t=Rt.length;kt<$t;kt++){let de=Rt[kt];Ud(T,w,de,de.viewport)}}else vt.length>0&&Fd(Pt,vt,w,O),ue&&It.render(w),Ud(T,w,O)}$!==null&&k===0&&(Jt.updateMultisampleRenderTarget($),Jt.updateRenderTargetMipmap($)),W&&C.end(A),w.isScene===!0&&w.onAfterRender(A,w,O),St.resetDefaultState(),X=-1,j=null,y.pop(),y.length>0?(S=y[y.length-1],Jt.setTextureUnits(S.state.textureUnits),dt===!0&&Q.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,m.pop(),m.length>0?T=m[m.length-1]:T=null,z!==null&&z.renderEnd()};function th(w,O,Y,W){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){let Pt=O.isArrayCamera?mt:nt;if(!w.frustumCulled||w.intersectsFrustum(Pt)){W&&Ft.setFromMatrixPosition(w.matrixWorld).applyMatrix4(bt);let vt=rt.update(w),Rt=w.material;Rt.visible&&T.push(w,vt,Rt,Y,Ft.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let Pt=O.isArrayCamera?mt:nt;if(!w.frustumCulled||w.intersectsFrustum(Pt)){let vt=rt.update(w),Rt=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ft.copy(w.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Ft.copy(vt.boundingSphere.center)),Ft.applyMatrix4(w.matrixWorld).applyMatrix4(bt)),Array.isArray(Rt)){let kt=vt.groups;for(let $t=0,de=kt.length;$t<de;$t++){let Nt=kt[$t],he=Rt[Nt.materialIndex];he&&he.visible&&T.push(w,vt,he,Y,Ft.z,Nt,O)}}else Rt.visible&&T.push(w,vt,Rt,Y,Ft.z,null,O)}}}let yt=w.children;for(let Pt=0,vt=yt.length;Pt<vt;Pt++)th(yt[Pt],O,Y,W)}function Ud(w,O,Y,W){let{opaque:q,transmissive:yt,transparent:Pt}=w;S.setupLightsView(Y),dt===!0&&Q.setGlobalState(A.clippingPlanes,Y),W&&ft.viewport(lt.copy(W)),q.length>0&&To(q,O,Y),yt.length>0&&To(yt,O,Y),Pt.length>0&&To(Pt,O,Y),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Fd(w,O,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let Nt=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new kn(1,1,{generateMipmaps:!0,type:Nt?si:Dn,minFilter:Gs,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let yt=S.state.transmissionRenderTarget[W.id],Pt=W.viewport||lt;yt.setSize(Pt.z*A.transmissionResolutionScale,Pt.w*A.transmissionResolutionScale);let vt=A.getRenderTarget(),Rt=A.getActiveCubeFace(),kt=A.getActiveMipmapLevel();A.setRenderTarget(yt),A.getClearColor(Z),ct=A.getClearAlpha(),ct<1&&A.setClearColor(16777215,.5),A.clear(),ue&&It.render(Y);let $t=A.toneMapping;A.toneMapping=bi;let de=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),dt===!0&&Q.setGlobalState(A.clippingPlanes,W),To(w,Y,W),Jt.updateMultisampleRenderTarget(yt),Jt.updateRenderTargetMipmap(yt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let he=0,He=O.length;he<He;he++){let Ae=O[he],{object:Ee,geometry:mn,material:Lt,group:Sn}=Ae;if(Lt.side===Ze&&Ee.layers.test(W.layers)){let Me=Lt.side;Lt.side=tn,Lt.needsUpdate=!0,Od(Ee,Y,W,mn,Lt,Sn),Lt.side=Me,Lt.needsUpdate=!0,Nt=!0}}Nt===!0&&(Jt.updateMultisampleRenderTarget(yt),Jt.updateRenderTargetMipmap(yt))}A.setRenderTarget(vt,Rt,kt),A.setClearColor(Z,ct),de!==void 0&&(W.viewport=de),A.toneMapping=$t}function To(w,O,Y){let W=O.isScene===!0?O.overrideMaterial:null;for(let q=0,yt=w.length;q<yt;q++){let Pt=w[q],{object:vt,geometry:Rt,group:kt}=Pt,$t=Pt.material;$t.allowOverride===!0&&W!==null&&($t=W),vt.layers.test(Y.layers)&&Od(vt,O,Y,Rt,$t,kt)}}function Od(w,O,Y,W,q,yt){z!==null&&q.isNodeMaterial&&z.setObject(w,q),w.onBeforeRender(A,O,Y,W,q,yt),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),q.onBeforeRender(A,O,Y,W,w,yt),q.transparent===!0&&q.side===Ze&&q.forceSinglePass===!1?(q.side=tn,q.needsUpdate=!0,A.renderBufferDirect(Y,O,W,q,w,yt),q.side=fs,q.needsUpdate=!0,A.renderBufferDirect(Y,O,W,q,w,yt),q.side=Ze):A.renderBufferDirect(Y,O,W,q,w,yt),w.onAfterRender(A,O,Y,W,q,yt)}function Bd(w){let O=0;for(let Y of w)Y.texture!==null&&O++;return O}function ra(w,O,Y){O.isScene!==!0&&(O=le);let W=Xt.get(w),q=S.state.lights,yt=S.state.shadowsArray,Pt=q.state.version,vt=tt.getParameters(w,q.state,yt,O,Y,S.state.lightProbeGridArray),Rt=tt.getProgramCacheKey(vt),kt=W.programs;W.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let $t=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;W.envMap=P.get(w.envMap||W.environment,$t),W.envMapRotation=W.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,kt===void 0&&(w.addEventListener("dispose",ie),kt=new Map,W.programs=kt,W.programVariants=new Map);let de=kt.get(Rt);if(de!==void 0){if(W.currentProgram===de&&W.lightsStateVersion===Pt)return zd(w,vt),de}else vt.uniforms=tt.getUniforms(w),z!==null&&w.isNodeMaterial&&z.build(w,Y,vt),w.onBeforeCompile(vt,A),de=tt.acquireProgram(vt,Rt),kt.set(Rt,de),W.uniforms=vt.uniforms;let Nt=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Nt.clippingPlanes=Q.uniform),zd(w,vt),W.needsLights=nm(w),W.lightsStateVersion=Pt,W.needsLights&&(Nt.ambientLightColor.value=q.state.ambient,Nt.sunLights.value=q.state.sun,Nt.sunLightShadows.value=q.state.sunShadow,Nt.directionalLights.value=q.state.directional,Nt.directionalLightShadows.value=q.state.directionalShadow,Nt.spotLights.value=q.state.spot,Nt.spotLightShadows.value=q.state.spotShadow,Nt.rectAreaLights.value=q.state.rectArea,Nt.ltc_1.value=q.state.rectAreaLTC1,Nt.ltc_2.value=q.state.rectAreaLTC2,Nt.pointLights.value=q.state.point,Nt.pointLightShadows.value=q.state.pointShadow,Nt.hemisphereLights.value=q.state.hemi,Nt.sunShadowMatrix.value=q.state.sunShadowMatrix,Nt.sunShadowCascade.value=q.state.sunShadowCascade,Nt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Nt.spotLightMatrix.value=q.state.spotLightMatrix,Nt.spotLightMap.value=q.state.spotLightMap,Nt.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=Bd(S.state.lightProbeGridArray),W.currentProgram=de,W.uniformsList=null,de}function jp(w,O,Y,W,q){let yt=Xt.get(w),Pt=yt.currentProgram.id+","+W+","+q,vt=yt.programVariants.get(Pt);return vt===void 0?(vt=ra(w,O,Y),yt.programVariants.set(Pt,vt)):(yt.currentProgram=vt,yt.uniformsList=null,yt.outputColorSpace=W,yt.toneMapping=q),vt}function kd(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=Gr.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function zd(w,O){let Y=Xt.get(w);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function tm(w,O,Y,W,q){O.isScene!==!0&&(O=le),Jt.resetTextureUnits();let yt=O.fog,Pt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,vt=$===null?A.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:fe.workingColorSpace,Rt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,kt=P.get(W.envMap||Pt,Rt),$t=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,de=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Nt=!!Y.morphAttributes.position,he=!!Y.morphAttributes.normal,He=!!Y.morphAttributes.color,Ae=bi;W.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ae=A.toneMapping);let Ee=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,mn=Ee!==void 0?Ee.length:0,Lt=Xt.get(W),Sn=S.state.lights;if(dt===!0&&(Ct===!0||w!==j)){let Ie=w===j&&W.id===X;Q.setState(W,w,Ie)}let Me=!1,Ms=!1;W.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==Sn.state.version||q.isBatchedMesh&&Lt.batching===!1||!q.isBatchedMesh&&Lt.batching===!0||q.isBatchedMesh&&Lt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Lt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Lt.instancing===!1||!q.isInstancedMesh&&Lt.instancing===!0||q.isSkinnedMesh&&Lt.skinning===!1||!q.isSkinnedMesh&&Lt.skinning===!0||q.isInstancedMesh&&Lt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Lt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Lt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Lt.instancingMorph===!1&&q.morphTexture!==null||Lt.envMap!==kt||W.fog===!0&&Lt.fog!==yt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==Q.numPlanes||Lt.numIntersection!==Q.numIntersection)||Lt.vertexAlphas!==$t||Lt.vertexTangents!==de||Lt.morphTargets!==Nt||Lt.morphNormals!==he||Lt.morphColors!==He||Lt.morphTargetsCount!==mn||Lt.numLightProbeGrids!==Bd(S.state.lightProbeGridArray)?Me=!0:(Lt.outputColorSpace!==vt||Lt.toneMapping!==Ae)&&(Ms=!0):(Me=!0,Lt.__version=W.version);let gn=Lt.currentProgram;(Me===!0||Ms===!0)&&(gn=Ms===!0?jp(W,O,q,vt,Ae):ra(W,O,q),z&&W.isNodeMaterial&&z.onUpdateProgram(W,gn,Lt));let Ao=!1,es=!1,bs=!1,_e=gn.getUniforms(),on=Lt.uniforms;if(ft.useProgram(gn.program)&&(Ao=!0,es=!0,bs=!0),W.id!==X&&(X=W.id,es=!0),Ao||j!==w){ft.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),_e.setValue(B,"projectionMatrix",w.projectionMatrix),_e.setValue(B,"viewMatrix",w.matrixWorldInverse);let Qe=_e.map.cameraPosition;Qe!==void 0&&Qe.setValue(B,Qt.setFromMatrixPosition(w.matrixWorld)),Se.logarithmicDepthBuffer&&_e.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&_e.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),j!==w&&(j=w,es=!0,bs=!0)}if(Lt.needsLights&&(Sn.state.sunShadowMap.length>0&&_e.setValue(B,"sunShadowMap",Sn.state.sunShadowMap,Jt),Sn.state.directionalShadowMap.length>0&&_e.setValue(B,"directionalShadowMap",Sn.state.directionalShadowMap,Jt),Sn.state.spotShadowMap.length>0&&_e.setValue(B,"spotShadowMap",Sn.state.spotShadowMap,Jt),Sn.state.pointShadowMap.length>0&&_e.setValue(B,"pointShadowMap",Sn.state.pointShadowMap,Jt)),q.isSkinnedMesh){_e.setOptional(B,q,"bindMatrix"),_e.setOptional(B,q,"bindMatrixInverse");let Ie=q.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),_e.setValue(B,"boneTexture",Ie.boneTexture,Jt))}q.isBatchedMesh&&(_e.setOptional(B,q,"batchingTexture"),_e.setValue(B,"batchingTexture",q._matricesTexture,Jt),_e.setOptional(B,q,"batchingIdTexture"),_e.setValue(B,"batchingIdTexture",q._indirectTexture,Jt),_e.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&_e.setValue(B,"batchingColorTexture",q._colorsTexture,Jt));let Jn=Y.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&U.update(q,Y,gn),(es||Lt.receiveShadow!==q.receiveShadow)&&(Lt.receiveShadow=q.receiveShadow,_e.setValue(B,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(on.envMapIntensity.value=O.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=fv()),es){if(_e.setValue(B,"toneMappingExposure",A.toneMappingExposure),Lt.needsLights&&em(on,bs),yt&&W.fog===!0&&pt.refreshFogUniforms(on,yt),pt.refreshMaterialUniforms(on,W,Mt,Dt,S.state.transmissionRenderTarget[w.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let Ie=v,Qe=0;for(let ui of S.state.lightProbeGridArray)ui.texture!==null&&(Ie.textures[Qe]=ui.texture,Ie.min[Qe]=ui.boundingBox.min,Ie.max[Qe]=ui.boundingBox.max,Ie.resolution[Qe]=ui.resolution,Ie.intensity[Qe]=ui.intensity,Qe++);for(let ui in Ie)Ie[ui].length=Qe;on.probesSH.value=Ie.textures,on.probesMin.value=Ie.min,on.probesMax.value=Ie.max,on.probesResolution.value=Ie.resolution,on.probesIntensity.value=Ie.intensity}Gr.upload(B,kd(Lt),on,Jt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Gr.upload(B,kd(Lt),on,Jt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&_e.setValue(B,"center",q.center),_e.setValue(B,"modelViewMatrix",q.modelViewMatrix),_e.setValue(B,"normalMatrix",q.normalMatrix),_e.setValue(B,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let Ie=W.uniformsGroups;for(let Qe=0,ui=Ie.length;Qe<ui;Qe++){let Gd=Ie[Qe];wt.update(Gd,gn),wt.bind(Gd,gn)}}return gn}function em(w,O){w.ambientLightColor.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function nm(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(w,O,Y){let W=Xt.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Xt.get(w.texture).__webglTexture=O,Xt.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let Y=Xt.get(w);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,Y=0){$=w,H=O,k=Y;let W=null,q=!1,yt=!1;if(w){let vt=Xt.get(w);if(vt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(B.FRAMEBUFFER,vt.__webglFramebuffer),lt.copy(w.viewport),xt.copy(w.scissor),Bt=w.scissorTest,ft.viewport(lt),ft.scissor(xt),ft.setScissorTest(Bt),X=-1;return}else if(vt.__webglFramebuffer===void 0)Jt.setupRenderTarget(w);else if(vt.__hasExternalTextures)Jt.rebindTextures(w,Xt.get(w.texture).__webglTexture,Xt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let $t=w.depthTexture;if(vt.__boundDepthTexture!==$t){if($t!==null&&Xt.has($t)&&(w.width!==$t.image.width||w.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(w)}}let Rt=w.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(yt=!0);let kt=Xt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(kt[O])?W=kt[O][Y]:W=kt[O],q=!0):w.samples>0&&Jt.useMultisampledRTT(w)===!1?W=Xt.get(w).__webglMultisampledFramebuffer:Array.isArray(kt)?W=kt[Y]:W=kt,lt.copy(w.viewport),xt.copy(w.scissor),Bt=w.scissorTest}else lt.copy(Wt).multiplyScalar(Mt).round(),xt.copy(ae).multiplyScalar(Mt).round(),Bt=xe;if(Y!==0&&(W=I),ft.bindFramebuffer(B.FRAMEBUFFER,W)&&ft.drawBuffers(w,W),ft.viewport(lt),ft.scissor(xt),ft.setScissorTest(Bt),q){let vt=Xt.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,vt.__webglTexture,Y)}else if(yt){let vt=O;for(let Rt=0;Rt<w.textures.length;Rt++){let kt=Xt.get(w.textures[Rt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Rt,kt.__webglTexture,Y,vt)}}else if(w!==null&&Y!==0){let vt=Xt.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,vt.__webglTexture,Y)}X=-1};function Hd(w){let O=Xt.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=Se.textureFormatReadable(w.format),O.__typeReadable=Se.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,Y,W,q,yt,Pt,vt=0){if(!(w&&w.isWebGLRenderTarget)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Xt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pt!==void 0&&(Rt=Rt[Pt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt){let kt=ft.getBoundFramebuffer(B.READ_FRAMEBUFFER);ft.bindFramebuffer(B.READ_FRAMEBUFFER,Rt);try{let $t=w.textures[vt],de=$t.format,Nt=$t.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+vt);let he=Hd($t);if(he.__formatReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(he.__typeReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-W&&Y>=0&&Y<=w.height-q&&B.readPixels(O,Y,W,q,ut.convert(de),ut.convert(Nt),yt)}finally{ft.bindFramebuffer(B.READ_FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(w,O,Y,W,q,yt,Pt,vt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Xt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pt!==void 0&&(Rt=Rt[Pt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt)if(O>=0&&O<=w.width-W&&Y>=0&&Y<=w.height-q){let kt=ft.getBoundFramebuffer(B.READ_FRAMEBUFFER);ft.bindFramebuffer(B.READ_FRAMEBUFFER,Rt);let $t=w.textures[vt],de=$t.format,Nt=$t.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+vt);let he=Hd($t);if(he.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(he.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let He=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,He),B.bufferData(B.PIXEL_PACK_BUFFER,yt.byteLength,B.STREAM_READ),B.readPixels(O,Y,W,q,ut.convert(de),ut.convert(Nt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(B.READ_FRAMEBUFFER,kt);let Ae=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await v0(B,Ae,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,He),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,yt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(He),B.deleteSync(Ae),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,Y=0){let W=Math.pow(2,-Y),q=Math.floor(w.image.width*W),yt=Math.floor(w.image.height*W),Pt=O!==null?O.x:0,vt=O!==null?O.y:0;Jt.setTexture2D(w,0),ft.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,Y,0,0,Pt,vt,q,yt),ft.unbindTexture()},this.copyTextureToTexture=function(w,O,Y=null,W=null,q=0,yt=0){let Pt,vt,Rt,kt,$t,de,Nt,he,He,Ae=w.isCompressedTexture?w.mipmaps[yt]:w.image;if(Y!==null)Pt=Y.max.x-Y.min.x,vt=Y.max.y-Y.min.y,Rt=Y.isBox3?Y.max.z-Y.min.z:1,kt=Y.min.x,$t=Y.min.y,de=Y.isBox3?Y.min.z:0;else{let _e=Math.pow(2,-q);Pt=Math.floor(w.width*_e),vt=Math.floor(w.height*_e),w.isDataArrayTexture?Rt=Ae.depth:w.isData3DTexture?Rt=Math.floor(Ae.depth*_e):Rt=1,kt=0,$t=0,de=0}W!==null?(Nt=W.x,he=W.y,He=W.z):(Nt=0,he=0,He=0);let Ee=ut.convert(O.format),mn=ut.convert(O.type),Lt;O.isData3DTexture?(Jt.setTexture3D(O,0),Lt=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Jt.setTexture2DArray(O,0),Lt=B.TEXTURE_2D_ARRAY):(Jt.setTexture2D(O,0),Lt=B.TEXTURE_2D),ft.activeTexture(B.TEXTURE0),ft.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),ft.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ft.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let Sn=ft.getParameter(B.UNPACK_ROW_LENGTH),Me=ft.getParameter(B.UNPACK_IMAGE_HEIGHT),Ms=ft.getParameter(B.UNPACK_SKIP_PIXELS),gn=ft.getParameter(B.UNPACK_SKIP_ROWS),Ao=ft.getParameter(B.UNPACK_SKIP_IMAGES);ft.pixelStorei(B.UNPACK_ROW_LENGTH,Ae.width),ft.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ae.height),ft.pixelStorei(B.UNPACK_SKIP_PIXELS,kt),ft.pixelStorei(B.UNPACK_SKIP_ROWS,$t),ft.pixelStorei(B.UNPACK_SKIP_IMAGES,de);let es=w.isDataArrayTexture||w.isData3DTexture,bs=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let _e=Xt.get(w),on=Xt.get(O),Jn=Xt.get(_e.__renderTarget),Ie=Xt.get(on.__renderTarget);ft.bindFramebuffer(B.READ_FRAMEBUFFER,Jn.__webglFramebuffer),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Qe=0;Qe<Rt;Qe++)es&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Xt.get(w).__webglTexture,q,de+Qe),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Xt.get(O).__webglTexture,yt,He+Qe)),B.blitFramebuffer(kt,$t,kt+Pt,$t+vt,Nt,he,Nt+Pt,he+vt,B.DEPTH_BUFFER_BIT,B.NEAREST);ft.bindFramebuffer(B.READ_FRAMEBUFFER,null),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||w.isRenderTargetTexture||Xt.has(w)){let _e=Xt.get(w),on=Xt.get(O);ft.bindFramebuffer(B.READ_FRAMEBUFFER,F),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,D);for(let Jn=0;Jn<Rt;Jn++)es?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,_e.__webglTexture,q,de+Jn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,_e.__webglTexture,q),bs?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,on.__webglTexture,yt,He+Jn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,on.__webglTexture,yt),q!==0?B.blitFramebuffer(kt,$t,kt+Pt,$t+vt,Nt,he,Nt+Pt,he+vt,B.COLOR_BUFFER_BIT,B.NEAREST):bs?B.copyTexSubImage3D(Lt,yt,Nt,he,He+Jn,kt,$t,Pt,vt):B.copyTexSubImage2D(Lt,yt,Nt,he,kt,$t,Pt,vt);ft.bindFramebuffer(B.READ_FRAMEBUFFER,null),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else bs?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Lt,yt,Nt,he,He,Pt,vt,Rt,Ee,mn,Ae.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Lt,yt,Nt,he,He,Ae.width,Ae.height,Rt,Ee,Ae.data):B.texSubImage3D(Lt,yt,Nt,he,He,Pt,vt,Rt,Ee,mn,Ae):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,yt,Nt,he,Pt,vt,Ee,mn,Ae.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,yt,Nt,he,Ae.width,Ae.height,Ee,Ae.data):B.texSubImage2D(B.TEXTURE_2D,yt,Nt,he,Pt,vt,Ee,mn,Ae);ft.pixelStorei(B.UNPACK_ROW_LENGTH,Sn),ft.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Me),ft.pixelStorei(B.UNPACK_SKIP_PIXELS,Ms),ft.pixelStorei(B.UNPACK_SKIP_ROWS,gn),ft.pixelStorei(B.UNPACK_SKIP_IMAGES,Ao),yt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Lt),ft.unbindTexture()},this.initRenderTarget=function(w){Xt.get(w).__webglFramebuffer===void 0&&Jt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Jt.setTextureCube(w,0):w.isData3DTexture?Jt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Jt.setTexture2DArray(w,0):Jt.setTexture2D(w,0),ft.unbindTexture()},this.resetState=function(){H=0,k=0,$=null,ft.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};function ai(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Re;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let f=n[h],u=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,f=[];for(let u=0;u<n.length;++u){let d=n[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=n[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=up(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let _=0;_<a[h].length;++_)d.push(a[h][_][u]);let p=up(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function up(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Rn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new un(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){let _=h.getComponent(u,p);o.setComponent(u+f,p,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var pv=new Float64Array(1),H2=new Int32Array(pv.buffer);var G={outline:3810323,skin:14063978,skinDark:11563338,hair:3351580,hairLight:4863787,bark:12156991,barkDark:9395498,barkLight:13869148,leaf:6265402,leafDark:4158e3,leafLight:10274387,bamboo:13673818,bambooDark:10648120,bambooLight:15321990,rope:11108683,stone:10197648,stoneDark:7697774,stoneLight:12434350,soil:10119746,soilDark:8016434,sand:14269830,grass:8827466,grassDark:6262840,white:16775920,cream:16180930,black:2760988,red:14241852,orange:15501876,yellow:16107068,green:5941064,blue:4163781,sky:9425126,purple:9069237,pink:15769768,metal:11844802,metalDark:8358546},Xs=new Is(new Uint8Array([150,205,255,255]),4,1,Hr);Xs.minFilter=Xs.magFilter=Le;Xs.needsUpdate=!0;var qu=Xs,Yu=new Mi({vertexColors:!0,gradientMap:Xs}),Ti=new Mi({vertexColors:!0,gradientMap:Xs,side:Ze}),Ai=(n,t={})=>new Mi({color:n,gradientMap:Xs,...t}),pp=!1,Vu=new Map;function mo(n=.02,t=G.outline,e=!1){let i=n+"_"+t+e;if(!Vu.has(i)){let s=new ln({color:t,side:tn,vertexColors:e});s.onBeforeCompile=r=>{r.uniforms.uW={value:n},r.vertexShader=`uniform float uW;
attribute vec3 hullN;
`+r.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + hullN * uW;")},s.customProgramCacheKey=()=>"hull",Vu.set(i,s)}return Vu.get(i)}function mp(n){let t=n.attributes.position,e=n.attributes.normal,i=new Map,s=a=>`${Math.round(t.getX(a)*500)},${Math.round(t.getY(a)*500)},${Math.round(t.getZ(a)*500)}`;for(let a=0;a<t.count;a++){let o=s(a),l=i.get(o)||[0,0,0];l[0]+=e.getX(a),l[1]+=e.getY(a),l[2]+=e.getZ(a),i.set(o,l)}let r=new Float32Array(t.count*3);for(let a=0;a<t.count;a++){let o=i.get(s(a)),l=Math.hypot(...o)||1;r[a*3]=o[0]/l,r[a*3+1]=o[1]/l,r[a*3+2]=o[2]/l}n.setAttribute("hullN",new un(r,3))}var Wu=new ee,mv=new Ge,gv=new Ln,xv=new L,dp=new L,Xu=new Ot,fp=new Ot,Et=class{constructor(){this.parts=[]}add(t,e=16777215,{p:i=[0,0,0],r:s=[0,0,0],s:r=1,top:a=null,m:o=null,flat:l=!1}={}){let c=t.index?t.toNonIndexed():t.clone();for(let u of Object.keys(c.attributes))u!=="position"&&u!=="normal"&&c.deleteAttribute(u);dp.set(...typeof r=="number"?[r,r,r]:r),Wu.compose(xv.set(...i),mv.setFromEuler(gv.set(...s)),dp),o&&Wu.premultiply(o),c.applyMatrix4(Wu),l&&c.computeVertexNormals();let h=c.attributes.position.count,f=new Float32Array(h*3);Xu.set(e),a!=null&&(fp.set(a),c.computeBoundingBox());for(let u=0;u<h;u++){let d=Xu;if(a!=null){let{min:p,max:_}=c.boundingBox;d=Xu.clone().lerp(fp,(c.attributes.position.getY(u)-p.y)/(_.y-p.y||1))}f[u*3]=d.r,f[u*3+1]=d.g,f[u*3+2]=d.b}return c.setAttribute("color",new un(f,3)),this.parts.push(c),this}geometry(){let t=ai(this.parts);return this.parts.forEach(e=>e.dispose()),t}build({outline:t=.02,shadow:e=!0,material:i=Yu,outlineColor:s}={}){let r=this.geometry(),a=new ge(r,i);if(a.castShadow=e,a.receiveShadow=e,t&&(a.userData.hull=t,mp(r),pp||s)){let o=new ge(r,mo(t,s));o.raycast=()=>{},a.add(o)}return a}},_v=9071966;function Xr(n,t=1){let e=[];pp||n.traverse(i=>{i.isMesh&&i.userData.hull&&!i.userData.edge&&e.push(i)});for(let i of e){i.userData.edge=!0,i.geometry.attributes.hullN||mp(i.geometry);let s=new ge(i.geometry,mo(+(i.userData.hull*t).toFixed(4),_v,!0));s.raycast=()=>{},i.add(s)}return n}var R={box:(n,t,e)=>new _i(n,t,e),rbox:(n,t,e,i=.08)=>{let s=new Ds,r=-n/2+i,a=-t/2+i,o=n-2*i,l=t-2*i;s.moveTo(r,a),s.lineTo(r+o,a),s.lineTo(r+o,a+l),s.lineTo(r,a+l),s.closePath();let c=new Ur(s,{depth:Math.max(.001,e-2*i),bevelEnabled:!0,bevelThickness:i,bevelSize:i,bevelSegments:3});return c.translate(0,0,-(e-2*i)/2),c},ball:(n=1,t=16)=>new De(n,t,Math.max(4,t*.7|0)),rock:(n=1,t=1,e=1)=>{let i=new Us(n,e),s=i.attributes.position;for(let r=0;r<s.count;r++){let a=.82+.3*yv(s.getX(r)+t,s.getY(r),s.getZ(r));s.setXYZ(r,s.getX(r)*a,s.getY(r)*a,s.getZ(r)*a)}return i.computeVertexNormals(),i},cyl:(n,t,e,i=16)=>new yi(n,t,e,i),cone:(n,t,e=16)=>new ka(n,t,e),torus:(n,t,e=24,i=Math.PI*2)=>new Fs(n,t,8,e,i),capsule:(n,t,e=12)=>new Oa(n,t,6,e),lathe:(n,t=20)=>new Gi(n.map(e=>new st(e[0],e[1])),t),tube:(n,t=.05,e=24,i=!1,s=8)=>new cs(new ni(n.map(r=>new L(...r)),i),e,t,s,i),slab:(n,t=.1,e=0)=>{let i=new Ur(new Ds(n.map(s=>new st(s[0],s[1]))),{depth:t,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelSegments:2});return i.translate(0,0,-t/2),i}};function $e(n){let t=n>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function yv(n,t,e){let i=Math.sin(Math.round(n*97)*12.9898+Math.round(t*97)*78.233+Math.round(e*97)*37.719)*43758.5453;return i-Math.floor(i)}function qr(n,t){let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,a=s*s*(3-2*s),o=r*r*(3-2*r),l=(c,h)=>{let f=Math.sin(c*127.1+h*311.7)*43758.5453;return f-Math.floor(f)};return(l(e,i)*(1-a)+l(e+1,i)*a)*(1-o)+(l(e,i+1)*(1-a)+l(e+1,i+1)*a)*o}var Nn=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Ne=(n,t,e)=>n+(t-n)*e,Zn=(n,t,e)=>{let i=Nn((e-n)/(t-n));return i*i*(3-2*i)};function Xi(n,t,e,{repeat:i=null,srgb:s=!0}={}){let r=document.createElement("canvas");r.width=n,r.height=t,e(r.getContext("2d"),n,t);let a=new Ls(r);return s&&(a.colorSpace=hn),a.anisotropy=4,i&&(a.wrapS=a.wrapT=Mr,a.repeat.set(...i)),a}var kc={value:0},Be={farm:[-19,3],home:[-11.5,-15],forest:[8.5,-18],school:[20,-1],road:[1,14]},zc=(n,t)=>Math.hypot(n/1.12,(t+1)/(t>-1?1:1.05));function Gn(n,t){let e=zc(n,t),i=Zn(24,4,t);return .16*qr(n*.3,t*.3)*Zn(6,12,e)+Zn(27,62,e)*17*(.6+.8*qr(n*.09+3,t*.09))*i}var Zu=(n,t)=>![...Object.values(Be),[0,0]].some(([e,i])=>Math.abs(n-e)<8.6&&t>i-4.8&&t<i+21),Yr=(n,t,[e,i],[s,r])=>{let a=s-e,o=r-i,l=Math.min(1,Math.max(0,((n-e)*a+(t-i)*o)/(a*a+o*o)));return Math.hypot(n-e-a*l,t-i-o*l)};var Ue=(n,t,e,i={})=>({x:n,z:t,s:e,y:0,turn:0,...i}),cn=(n,t,e,i,s={})=>({x:n,y:t,z:e,s:i,turn:0,front:!0,...s}),gp={mud:Ue(-3.5,-.85,2),tub:Ue(.1,-.9,1.25),pig:Ue(-3.9,-2.4,1.6),hen:Ue(-1.3,-2.9,1.25,{y:.24}),cat:cn(1.25,.72,-2.95,1.25),hat:cn(3.75,1.62,-2.9,1.05),dog:Ue(-3.8,1.3,1.5,{turn:.35}),yam:Ue(3.9,-.5,1.15,{y:.2}),rat:Ue(3,1.9,.95,{turn:.2}),pot:cn(-3.3,.5,-2.5,1.1),pan:cn(-5.1,.42,-1.5,1.15),cup:cn(-.85,.78,-3,.8),jug:cn(.65,.78,-3,1),tin:Ue(-2.6,1.7,.75,{turn:.3}),fan:Ue(2.15,-1.5,1.7),rug:Ue(-.4,-.7,2.2),bed:Ue(4,-2.2,2.1),mop:Ue(3.7,1.2,1.6),bin:Ue(-3.9,1.2,1.4),cub:Ue(-3,-.6,1.7),bat:cn(-2.55,1.5,-2.8,1.3,{fly:.12}),web:cn(.3,.75,-3.1,1.7),bug:cn(2.7,.62,-2.8,1.05),log:Ue(4.1,-.7,1.8),rod:Ue(-4.5,1.9,1.7,{turn:2.9}),net:Ue(3.1,1.8,1.5),ten:cn(-2.9,.95,-3.45,1.2),map:cn(.2,.75,-3.3,1.5),cap:cn(-.95,1.3,-3.2,.85),bag:cn(2.7,.72,-2.8,1.15),pen:cn(4.2,.72,-2.8,.95),pad:cn(3.6,.44,.7,1),pin:cn(-5.35,1,-1.9,.85),kid:Ue(-3.9,.3,1.4),car:Ue(.3,-.5,2),bus:Ue(-3.2,-1.2,2.5),van:Ue(3.3,.9,2.2),mum:Ue(-.9,-3.1,1.75),dad:Ue(.7,-3.1,1.8),hut:Ue(4.5,-3,2.3),jet:cn(-3.6,1.75,-3.2,1.9,{fly:.1}),sun:cn(2.45,1.1,-3.5,1.45,{fly:.08})};function xp(){let n=new se,t=new Et,e=(u,d,p,_)=>[Be[u][0]+d,Gn(Be[u][0]+d,Be[u][1]+_)+p,Be[u][1]+_],i="farm",s=(u,d,p,_,g,x={})=>t.add(u,d,{...x,p:e(i,p,_,g)}),r=(u,d,p,_,g,x=12156991)=>{s(R.rbox(p,.12,_,.04),x,u,g-.06,d,{top:14460773});for(let M of[-1,1])for(let b of[-1,1])s(R.cyl(.055,.065,g-.1,7),G.bambooDark,u+M*(p/2-.15),(g-.1)/2,d+b*(_/2-.13));s(R.cyl(.04,.04,p-.3,6),G.bamboo,u,g*.4,d+_/2-.13,{r:[0,0,Math.PI/2]})},a=(u,d,p=1,_=6)=>{for(let g=0;g<_;g++){let x=g/_*6.283;s(R.ball(.2*p,8),[G.leaf,G.leafLight,G.leafDark][g%3],u+Math.cos(x)*.17*p,.13*p,d+Math.sin(x)*.17*p,{s:[1,.35,.6],r:[0,-x,.6]})}},o=(u,d,p,_,g,x)=>{s(R.cyl(1,1,.04,30),g,u,.03,d,{s:[p,1,_]}),s(R.cyl(1,1,.04,30),x,u,.045,d,{s:[p*.86,1,_*.82]})};s(R.lathe([[.45,0],[.72,.08],[.78,.26],[.55,.2],[0,.17]],18),13212229,-1.3,0,-2.9,{top:15781752});for(let u=0;u<14;u++){let d=u*.45;s(R.cyl(.015,.015,.4,4),15980170,-1.3+Math.cos(d)*.72,.2,-2.9+Math.sin(d)*.72,{r:[1.2,-d,.6]})}s(R.rbox(1.45,.7,.9,.1),14726229,1.25,.36,-2.95,{top:16111754});for(let u of[-.35,.35])s(R.box(.06,.74,.94),10119732,1.25+u,.36,-2.95);s(R.cyl(.055,.07,1.9,7),G.barkDark,3.75,.8,-3),s(R.cyl(.045,.045,1.7,7),G.barkDark,3.75,1.02,-3,{r:[0,0,Math.PI/2]}),s(R.cyl(.24,.4,.75,10),13194556,3.75,.85,-3);for(let u of[-1,1])s(R.cyl(.14,.17,.6,9),13194556,3.75+u*.45,1.02,-3,{r:[0,0,u*Math.PI/2]}),s(R.cone(.13,.28,7),15781752,3.75+u*.85,1.02,-3,{r:[0,0,u*Math.PI/2]});s(R.ball(.3,16),15784356,3.75,1.46,-2.97);for(let u of[-1,1])s(R.ball(.04,8),G.outline,3.75+u*.1,1.49,-2.68);s(R.tube([[-.1,.03,0],[0,-.03,.02],[.1,.03,0]],.014,8),G.outline,3.75,1.37,-2.68);for(let u of[-.9,-.1])s(R.capsule(.3,2.2),9067062,4.1,0,u,{r:[0,0,Math.PI/2],s:[1,1,1]});for(let[u,d]of[[2.9,-.95],[5.2,-.95],[5.3,-.05],[2.8,-.05]])a(u,d,1.1);s(R.lathe([[.36,0],[.5,.2],[.47,.55],[.24,.78],[.32,.95]],14),14269830,4.1,0,1.75,{top:15719598});for(let u=0;u<12;u++)s(R.ball(.045,6),16775920,3.5+u%4*.09,.05,2+(u/4|0)*.09);s(R.lathe([[.34,0],[.4,.18],[.32,.18],[.3,.08],[0,.08]],16),5215160,-2.6,0,1.9),s(R.ball(.26,10),10115632,-2.6,.12,1.9,{s:[1,.35,1]}),i="home";for(let[u,d,p]of[[-3.3,-2.5,1],[-5.1,-1.5,.84]]){for(let _=0;_<3;_++){let g=_*2.094+.52;s(R.rock(.3*p,_+3,1),G.stoneDark,u+Math.cos(g)*.45,.2*p,d+Math.sin(g)*.45,{top:G.stoneLight,flat:!0})}for(let _=0;_<4;_++)s(R.cyl(.06,.07,1.2*p,7),8015658,u,.1,d,{r:[Math.PI/2,_*.8,0]});for(let[_,g,x]of[[-.15,.5,16747050],[.17,.42,16756782],[0,.36,16773280]])s(R.cone(.13,g*p,7),x,u+_,g*p/2+.05,d+.27)}r(-.1,-3.05,3,.95,.78),s(R.box(2.7,.04,1.7),14923872,4,.03,-2.1);for(let u=0;u<6;u++)s(R.box(.12,.05,1.72),13199690,2.85+u*.46,.035,-2.1);for(let u of[2.75,5.25])s(R.cyl(.06,.07,2.3,7),G.bambooDark,u,1.1,-3.1);s(R.rbox(3.1,.1,1.1,.04),13148770,4,2.25,-3,{r:[.25,0,0],top:15124872}),s(R.lathe([[.3,0],[.4,.55],[.35,.55],[.28,.1],[0,.1]],16),4163781,4.9,0,1.3),s(R.cyl(.36,.36,.03,16),14087157,4.9,.48,1.3),o(3.9,1.7,.85,.36,11131100,13233390);for(let[u,d,p]of[[-3.1,2.05,14723132],[-4.9,1.9,13199690]])s(R.rock(.14,u*3,0),p,u,.1,d,{flat:!0});i="forest";let l=(u,d,p,_)=>{s(R.cyl(_*.8,_,p,9),9071176,u,p/2,d,{top:11570272});for(let g=0;g<4;g++)s(R.cone(_*.6,.6,5),8019006,u+Math.cos(g*1.57)*_*.9,.22,d+Math.sin(g*1.57)*_*.9)};l(-3.9,-3.2,5.2,.32),s(R.tube([[-3.9,2,0],[-3.2,2.7,.1],[-2.3,2.85,.2],[-1.6,2.75,.2]],.1,14),9071176,0,0,-3.2);for(let u of[-1.7,-2.3,-3])for(let d=0;d<4;d++)s(R.ball(.26,8),d%2?G.leaf:G.leafDark,u+(d-1.5)*.17,2.9+d%2*.12,-3,{s:[1,.45,.7],r:[0,0,(d-1.5)*.4]});l(-.75,-3.25,4.6,.2),l(1.35,-3.25,4.6,.2),s(R.cyl(.05,.07,.6,7),G.leafDark,2.7,.3,-2.8),s(R.ball(.85,18),G.leafLight,2.7,.56,-2.75,{s:[1.05,.1,.78]}),s(R.ball(.7,14),G.leaf,3.55,.36,-3.15,{s:[1,.12,.7],r:[0,0,-.25]}),s(R.ball(.7,14),G.leaf,1.95,.3,-3.1,{s:[1,.12,.7],r:[0,0,.25]}),o(-5.6,2.3,1.5,.95,10127968,5223352),o(4.6,2.2,1.5,.85,10127968,5223352);for(let[u,d]of[[-6.2,2.5],[5.2,2.4],[4.5,1.9]])s(R.cyl(.2,.2,.04,12),G.leafLight,u,.08,d);for(let[u,d]of[[-6.6,1.5],[5.9,1.5]])for(let p=0;p<4;p++)s(R.cyl(.02,.025,1,5),G.leafDark,u+p*.12,.5,d,{r:[0,0,(p-1.5)*.12]}),s(R.capsule(.05,.16),8014372,u+p*.12-(p-1.5)*.06,.95,d);i="school",s(R.rbox(3.1,1.75,.14,.05),9395498,-2.9,1.55,-3.85),s(R.box(2.8,1.45,.1),3104586,-2.9,1.55,-3.78),s(R.box(2.6,.07,.24),12156991,-2.9,.82,-3.6);for(let u of[-1.3,1.3])s(R.cyl(.06,.07,1.4,7),G.bambooDark,-2.9+u,.6,-3.9);for(let u of[-1,1])s(R.cyl(.05,.06,2.1,7),G.bambooDark,.2+u*.9,1,-3.45);s(R.cyl(.05,.05,2,7),G.bamboo,.2,2.02,-3.45,{r:[0,0,Math.PI/2]}),s(R.cyl(.05,.05,2,7),G.bamboo,.2,.72,-3.4,{r:[0,0,Math.PI/2]}),s(R.cyl(.05,.07,1.3,7),G.bambooDark,-.95,.65,-3.25),s(R.ball(.2,12),G.bamboo,-.95,1.28,-3.25),r(3.45,-2.85,3.3,.95,.72),r(3.6,.65,1.7,.85,.42,11104303),s(R.rbox(.9,.05,.9,.02),13199690,3.6,.42,.65);for(let u of[-1,1])s(R.cyl(.05,.06,2,7),G.bambooDark,-5.35+u*.55,.95,-2.15);s(R.rbox(1.4,1.1,.1,.04),9395498,-5.35,1.4,-2.1),s(R.box(1.24,.94,.1),14460773,-5.35,1.4,-2.07),s(R.box(.4,.3,.02),16775920,-5.65,1.62,-2),s(R.box(.34,.4,.02),12575722,-5,1.2,-2),s(R.ball(.24,16),16107068,-2.9,.24,.9),s(R.torus(.24,.02,20),14241852,-2.9,.24,.9,{r:[.4,.3,0]}),n.add(t.build({outline:.014,material:Ti})),t=new Et;let c=n.userData.road=new se;n.add(c),i="road",s(R.rbox(3.3,.14,.55,.05),G.barkLight,0,.5,-3.95);for(let u of[-1,1])s(R.cyl(.06,.07,2.5,7),G.bambooDark,u*1.65,1.2,-4.2),s(R.box(.12,.45,.45),G.barkDark,u*1.2,.22,-3.95);s(R.rbox(3.8,.12,1.3,.05),13199690,0,2.5,-4.1,{r:[.14,0,0]}),s(R.cyl(.045,.055,1.7,7),15786688,-1.95,.85,-2.5),s(R.rbox(.62,.62,.07,.05),4163781,-1.95,1.75,-2.5),s(R.rbox(.38,.22,.06,.04),16767050,-1.95,1.78,-2.45);for(let u of[-1,1])s(R.ball(.05,8),16775920,-1.95+u*.1,1.64,-2.45,{s:[1,1,.5]});for(let u=0;u<6;u++)s(R.ball(.09,8),[16761402,16747098,16167872][u%3],3.35+(u>2?1.6:0)+u%3*.28,.16,-2.1);c.add(t.build({outline:.014,material:Ti}));let h=new Et;for(let[u,d,p,_]of[[-3.7,1.55,-3.9,1],[2.6,1,-3.95,.8]])for(let[g,x]of[[-.75,.32],[-.3,.48],[.25,.42],[.75,.28]])h.add(R.ball(x*_,14),16777215,{p:e("road",u+g*_,d,p),s:[1,.7,.6]});let f=h.build({outline:0,shadow:!1,material:Ai(16777215,{vertexColors:!0,transparent:!0,opacity:.92})});return c.add(f),n}function _p(n,t=.05,e=!0){return n.onBeforeCompile=i=>{i.uniforms.uT=kc,i.vertexShader=`uniform float uT;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      { ${e?"vec3 ip=instanceMatrix[3].xyz;":"vec3 ip=modelMatrix[3].xyz;"} float k=max(0.,position.y)*${t.toFixed(3)};
        transformed.x+=k*sin(uT*1.5+ip.x*.7+ip.z+position.x*1.3); transformed.z+=k*.6*sin(uT*1.1+ip.z*.9+position.z*1.7); }`),i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_begin>",`vec3 normal = normalize( vNormal );
vec3 nonPerturbedNormal = normal;`)},n.customProgramCacheKey=()=>"windy"+t+e,n}function qs(n,t,e,i,s,{seg:r=5,notch:a=0,yaw:o=0,pitch:l=.6,y:c=0,twist:h=0}={}){let f=[],u=[],d=[],p=new Ot(i),_=new Ot(s),g=new Ot;for(let b=0;b<=r;b++){let v=b/r,T=l-e*v*v,S=n*v,m=S*Math.cos(T*.85),y=c+S*Math.sin(T)*.9,C=t*Math.pow(Math.sin(Math.PI*Math.min(1,.12+v*.88)),.75)*(b===r?.05:1);a&&b%2&&(C*=1-a),g.copy(p).lerp(_,v*.9);for(let A of[-1,0,1]){f.push(m,y-Math.abs(A)*C*.25,A*C);let N=A?1:1.18;u.push(Math.min(1,g.r*N),Math.min(1,g.g*N),Math.min(1,g.b*N))}if(b){let A=(b-1)*3;d.push(A,A+3,A+1,A+1,A+3,A+4,A+1,A+4,A+2,A+2,A+4,A+5)}}let x=new Re;x.setAttribute("position",new Ht(f,3)),x.setAttribute("color",new Ht(u,3)),x.setIndex(d),h&&x.rotateX(h),x.rotateY(o),x.computeVertexNormals();let M=x.attributes.normal;for(let b=0;b<M.count;b++){let v=M.getY(b)<0?-1:1;M.setXYZ(b,M.getX(b)*v*.6,Math.abs(M.getY(b))+.5,M.getZ(b)*v*.6+.2)}return x=x.toNonIndexed(),x}var Zr=n=>n.geometry(),go={fern(){let n=$e(2),t=[];for(let e=0;e<11;e++)t.push(qs(1+n()*.35,.17,1.5+n()*.5,4028972,9224266,{seg:9,notch:.55,yaw:e*.571+n()*.3,pitch:1+n()*.25}));return ai(t)},grass(){let n=$e(3),t=[];for(let e=0;e<8;e++)t.push(qs(.4+n()*.3,.035,.7,5212720,11063130,{seg:3,yaw:n()*6.28,pitch:1.2+n()*.25}));return ai(t)},broad(){let n=$e(5),t=[];for(let e=0;e<9;e++)t.push(qs(.75+n()*.3,.26,1.2,3107636,7319108,{seg:5,yaw:e*.72,pitch:.85+n()*.4}));return ai(t)},crop(){let n=$e(15),t=[];for(let e=0;e<6;e++)t.push(qs(.7+n()*.3,.26,1.2,4160820,8830796,{seg:2,yaw:e*1.05,pitch:.95+n()*.3}));return ai(t)},banana(){let n=$e(6),t=[],e=new Et;e.add(R.cyl(.11,.18,1.7,9),9083466,{p:[0,.85,0],top:10138962}),e.add(R.cyl(.185,.2,.5,9),8018484,{p:[0,.25,0]}),t.push(Zr(e));for(let i=0;i<9;i++)t.push(qs(1.5+n()*.5,.3,1.5+n()*.6,4887093,10473554,{seg:8,notch:.12,yaw:i*.7+n()*.3,pitch:.95+n()*.5,y:1.62}));return t.forEach(i=>{delete i.attributes.uv}),ai(t)},palm(){let n=$e(7),t=[],e=new Et;for(let i=0;i<9;i++)e.add(R.cyl(.115-i*.004,.14-i*.004,.5,8),i%2?9729098:11044698,{p:[Math.sin(i*.16)*.35,.25+i*.47,0]});t.push(Zr(e));for(let i=0;i<13;i++){let s=qs(1.9+n()*.4,.27,2+n()*.6,4162610,9619276,{seg:11,notch:.6,yaw:i*.483,pitch:.9+n()*.45,y:0});s.translate(.35,4.3,0),t.push(s)}return ai(t)},bamboo(){let n=$e(8),t=[],e=new Et;for(let i=0;i<7;i++){let s=n()*6.28,r=.1+n()*.42,a=Math.cos(s)*r,o=Math.sin(s)*r,l=[a*.16,o*.16],c=9+n()*3|0,h=[8824894,10139722,7903800][i%3];for(let f=0;f<c;f++){let u=f*.55;if(e.add(R.cyl(.062,.066,.53,6),h,{p:[a+l[0]*u,u+.27,o+l[1]*u]}),e.add(R.cyl(.076,.076,.045,5),12832638,{p:[a+l[0]*u,u+.54,o+l[1]*u]}),f>4)for(let d=0;d<3;d++){let p=qs(.7+n()*.35,.065,1.2,5936687,11129176,{seg:3,yaw:n()*6.28,pitch:.5+n()*.4});p.translate(a+l[0]*u,u+.5,o+l[1]*u),t.push(p)}}}return t.push(Zr(e)),ai(t)}};function Hc(n,t,e){let i=$e(n),s=[],r=[],a=[],o=[],l=new Ot(3107381),c=new Ot(10932308),h=new Ot,f=new Ge,u=new L,d=new L,p=new L(0,0,1),_=9,g=-9;t.forEach(M=>{_=Math.min(_,M[1]-M[3]),g=Math.max(g,M[1]+M[3])}),t.forEach(([M,b,v,T])=>{for(let S=0;S<e;S++){let m=1-2*(S+.5)/e,y=Math.sqrt(1-m*m),C=S*2.39996+n;d.set(Math.cos(C)*y,m,Math.sin(C)*y),f.setFromUnitVectors(p,u.copy(d).add(new L(i()-.5,i()-.5,i()-.5).multiplyScalar(.9)).normalize());let A=T*(.62+i()*.25),N=i()*6.28,z=Math.cos(N)*A,I=Math.sin(N)*A,F=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]];for(let[D,H]of F){u.set(D*z-H*I,D*I+H*z,0).applyQuaternion(f).addScaledVector(d,T*.72);let k=b+u.y;s.push(M+u.x,k,v+u.z),r.push(d.x,d.y*.9+.35,d.z),a.push((D+1)/2,(H+1)/2),h.copy(l).lerp(c,Math.pow(Nn((k-_)/(g-_)),1.2)),o.push(h.r,h.g,h.b)}}});let x=new Re;return x.setAttribute("position",new Ht(s,3)),x.setAttribute("normal",new Ht(r,3)),x.setAttribute("uv",new Ht(a,2)),x.setAttribute("color",new Ht(o,3)),x}var yp=()=>{let n=$e(21);return Xi(128,128,t=>{t.clearRect(0,0,128,128);for(let e=0;e<46;e++){let i=n()*6.28,s=Math.sqrt(n())*46,r=190+n()*65|0;t.fillStyle=`rgb(${r},${r},${r})`,t.save(),t.translate(64+Math.cos(i)*s,64+Math.sin(i)*s),t.rotate(i+n()*1.4),t.beginPath(),t.moveTo(-14,0),t.quadraticCurveTo(0,-9,15,0),t.quadraticCurveTo(0,9,-14,0),t.fill(),t.restore()}})};function qi(n,t,e,{shadow:i=!1,tint:s=.15}={}){let r=new Ps(n,t,e.length),a=new je,o=new Ot,l=$e(e.length+7);return e.forEach(([c,h,f=1,u=l()*6.28,d=null,p=1],_)=>{a.position.set(c,d??Gn(c,h)-.04,h),a.rotation.set(0,u,0),a.scale.set(f,f*p,f),a.updateMatrix(),r.setMatrixAt(_,a.matrix);let g=1-s+l()*s*2;o.setRGB(g*(.96+l()*.1),g,g*(.9+l()*.12)),r.setColorAt(_,o)}),r.castShadow=i,r.receiveShadow=!1,r.frustumCulled=!1,r.raycast=()=>{},r}var $u;function vv(){if($u)return $u;let n=$e(31),t=Xi(512,256,(s,r,a)=>{s.fillStyle="#b08d62",s.fillRect(0,0,r,a);let o=["#c9a573","#b99668","#d6bd92","#a98458","#cbb798","#bfa27a"];for(let l=0;l<4;l++)for(let c=-1;c<7;c++){let h=c*82+l%2*38,f=l*64;s.fillStyle=o[n()*6|0],s.fillRect(h,f,80,62);for(let u=0;u<9;u++)s.fillStyle=`rgba(70,42,20,${.16+n()*.16})`,s.fillRect(h,f+5+u*7,80,1.6),s.fillStyle="rgba(255,240,210,.18)",s.fillRect(h,f+7+u*7,80,1.6);s.strokeStyle="rgba(70,40,18,.55)",s.lineWidth=2,s.strokeRect(h,f,80,62)}}),e=Xi(256,256,(s,r,a)=>{s.fillStyle="#b99a62",s.fillRect(0,0,r,a);let o=["#d9bd84","#a88750","#cfae72","#8f7040","#e4cd98"];for(let l=0;l<1500;l++){s.strokeStyle=o[n()*5|0],s.globalAlpha=.7,s.lineWidth=1+n()*1.8;let c=n()*r,h=n()*a;s.beginPath(),s.moveTo(c,h),s.lineTo(c+(n()-.5)*7,h+24+n()*24),s.stroke()}s.globalAlpha=1;for(let l=0;l<4;l++){let c=s.createLinearGradient(0,l*64+44,0,l*64+64);c.addColorStop(0,"rgba(70,45,15,0)"),c.addColorStop(1,"rgba(70,45,15,.5)"),s.fillStyle=c,s.fillRect(0,l*64+44,r,20)}},{repeat:[1,1]}),i=Xi(256,128,(s,r,a)=>{for(let o=0;o<32;o++)s.fillStyle=o%2?"#a9b6b8":"#d5dedd",s.fillRect(o*8,0,8,a);for(let o=0;o<26;o++)s.fillStyle=`rgba(150,84,46,${.1+n()*.25})`,s.fillRect(n()*r,n()*a,10+n()*40,8+n()*40)},{repeat:[1,1]});return $u={wall:Ai(16777215,{map:t}),thatch:Ai(16777215,{map:e,side:Ze}),zinc:Ai(16777215,{map:i,side:Ze}),dark:Ai(3810842)}}function $r({w:n=3,d:t=2.4,h:e=1.5,stilt:i=1.1,roof:s="thatch",porch:r=!0,ladder:a=!0}={}){let o=vv(),l=new se,c=new Et,h=$e(n*31+t*7),f=r?1:0,u=(D,H,k,$,X=.075,j=10123852)=>c.add(R.cyl(X,X*1.1,$-k,8),j,{p:[D,(k+$)/2,H],top:12031583}),d=t/2+f;for(let D of[-n/2+.1,0,n/2-.1])for(let H of[-t/2+.1,t/2,...r?[d-.06]:[]])u(D,H,-.6,i);c.add(R.cyl(.05,.05,Math.hypot(n*.5,i),6),11044954,{p:[-n*.27,i*.5,d-.02],r:[0,0,Math.atan2(n*.5,i)]}),c.add(R.cyl(.05,.05,Math.hypot(n*.5,i),6),11044954,{p:[n/2-.1,i*.5,0],r:[Math.atan2(t*.7,i),0,0]});let p=Math.round((n+.3)/.16);for(let D=0;D<p;D++)c.add(R.cyl(.07,.07,t+f+.25,6),D%3?G.bamboo:G.bambooLight,{p:[-n/2-.1+D*.16,i+.03,f/2],r:[Math.PI/2,0,0]});for(let D of[-n/2,n/2])for(let H of[-t/2,t/2])u(D,H,i,i+e+.1,.07,9202752);if(r){for(let D of[-n/2,-n*.12,n/2])u(D,d-.05,i,D===-n*.12?i+.55:i+e*.9,.055,11767122);for(let D of[.3,.55]){c.add(R.cyl(.035,.035,n*.38,6),G.bamboo,{p:[-n*.31,i+D,d-.05],r:[0,0,Math.PI/2]});for(let H of[-1,1])c.add(R.cyl(.035,.035,f,6),G.bamboo,{p:[H*n/2,i+D,t/2+f/2],r:[Math.PI/2,0,0]})}for(let D=0;D<6;D++)c.add(R.cyl(.025,.025,.55,5),G.bambooLight,{p:[-n/2+.12+D*n*.068,i+.28,d-.05]})}if(a){let D=n*.17,H=i+.5,k=.5;for(let $ of[-.24,.24])c.add(R.cyl(.045,.045,H/Math.cos(k)+.1,6),11569744,{p:[D+$,i/2,d+.32],r:[-k,0,0]});for(let $=0;$<5;$++){let X=($+.6)/5;c.add(R.cyl(.035,.035,.56,6),G.bambooLight,{p:[D,i*X,d+.32+(.5-X)*i*Math.tan(k)],r:[0,0,Math.PI/2]})}}let _=c.build({outline:.014});l.add(_);let g=new _i(n,e,t),x=g.attributes.uv;for(let D=8;D<0;D++)x.setX(D,x.getX(D));let M=new ge(g,o.wall);M.position.y=i+e/2+.08,M.castShadow=M.receiveShadow=!0,l.add(M);let b=new Et;b.add(R.box(.62,e*.8,.05),3482394,{p:[n*.17,i+e*.4+.1,t/2+.01]}),b.add(R.box(.6,.46,.05),3482394,{p:[-n*.28,i+e*.62,t/2+.01]}),b.add(R.box(.05,.46,.6),3482394,{p:[n/2+.01,i+e*.62,0]}),b.add(R.box(.05,.46,.6),3482394,{p:[-n/2-.01,i+e*.62,0]});for(let D of[-1,1])b.add(R.box(.07,e*.84,.09),9202752,{p:[n*.17+D*.34,i+e*.42+.1,t/2+.03]});b.add(R.box(.75,.07,.09),9202752,{p:[n*.17,i+e*.86,t/2+.03]}),b.add(R.box(.62,.45,.04),13215091,{p:[-n*.28,i+e*.82,t/2+.2],r:[-1,0,0]}),l.add(b.build({outline:0}));let v=n+.9,T=s==="zinc"?.5:1.25,S=-t/2-.45,m=f*.25,y=d+.4,C=i+e-.05,A=C+T+(s==="zinc"?.15:.1),N=[],z=s==="thatch"?5:1;for(let[D,H]of[[y,1],[S,-1]])for(let k=0;k<z;k++){let $=s==="thatch"?22:1,X=k/z,j=(k+1.22)/z,lt=new vi(1,1,$,1),xt=lt.attributes.position,Bt=lt.attributes.uv;for(let Z=0;Z<xt.count;Z++){let ct=xt.getY(Z)<0,ht=ct&&s==="thatch"?h()*.1:0,Dt=ct?Math.min(j+ht,1.12+ht):X,Mt=xt.getX(Z)*(v-.12*(1-Dt));xt.setXYZ(Z,Mt,Ne(A,C,Dt)+(z-k)*.008+(ct?.05:0),Ne(m,D,Dt)),Bt.setXY(Z,Mt*.5+k*.3,ct?0:.5)}if(H<0){let Z=lt.index;for(let ct=0;ct<Z.count;ct+=3){let ht=Z.getX(ct);Z.setX(ct,Z.getX(ct+1)),Z.setX(ct+1,ht)}}lt.computeVertexNormals(),N.push(lt)}let I=new ge(ai(N),s==="zinc"?o.zinc:o.thatch);I.castShadow=!0,l.add(I);let F=new Et;if(s==="thatch"){F.add(R.cyl(.13,.13,v+.05,8),11570516,{p:[0,A+.04,m],r:[0,0,Math.PI/2]});for(let D=0;D<6;D++)for(let H of[-1,1])F.add(R.cyl(.03,.03,.7,5),9400384,{p:[-v/2+.3+D*(v-.6)/5,A+.1,m+H*.1],r:[H*.8,0,0]})}else for(let D=0;D<3;D++)F.add(R.cyl(.05,.05,t+f+.8,6),10123852,{p:[-n*.4+D*n*.4,C+.08,f/2],r:[Math.PI/2,0,0]});for(let D of[-1,1])F.add(R.slab([[-t/2,0],[t/2+.05,0],[-m,(A-C)*.86]],.06),12096607,{p:[D*n/2,C+.1,0],r:[0,-Math.PI/2,0],s:[-1,1,1]});return l.add(F.build({outline:s==="thatch"?.012:0,material:Ti})),l}function Ju(n=.3,t=.34,e=!0){let i=new Et,s=7;for(let r=0;r<s;r++){let a=r/(s-1),o=n*(.72+.28*Math.sin(a*1.9)),l=16;for(let c=0;c<l;c++){let h=(c+r%2*.5)/l*6.283;i.add(R.rbox(o*.43,t/s*1.05,.04,.012),(c+r)%2?13211472:14727279,{p:[Math.cos(h)*o,t*(a*.92+.05),Math.sin(h)*o],r:[0,-h+Math.PI/2,0]})}}return i.add(R.torus(n*.99,.035,24),11895875,{p:[0,t,0],r:[Math.PI/2,0,0]}),i.add(R.torus(n*.73,.03,20),11041340,{p:[0,.02,0],r:[Math.PI/2,0,0]}),i.add(R.cyl(n*.8,n*.72,.03,16),e?9069104:13673818,{p:[0,e?.05:t,0]}),i.build({outline:.012})}function vp(){let n=new se,t=new Et;for(let i=0;i<9;i++){let s=i/9*6.283;t.add(R.rock(.14,i,0),i%2?G.stone:G.stoneDark,{p:[Math.cos(s)*.45,.06,Math.sin(s)*.45],flat:!0})}for(let i=0;i<4;i++)t.add(R.cyl(.05,.06,.75,7),7030054,{p:[0,.13,0],r:[1.25,i*.8,0]});for(let i of[-1,1])t.add(R.cyl(.035,.045,1.4,6),8017458,{p:[i*.8,.6,.18],r:[-.28,0,0]}),t.add(R.cyl(.035,.045,1.4,6),8017458,{p:[i*.8,.6,-.18],r:[.28,0,0]});t.add(R.cyl(.03,.03,1.8,6),9398844,{p:[0,1.18,0],r:[0,0,Math.PI/2]}),n.add(t.build({outline:.012}));let e=[[16742942,.24,.62],[16756782,.17,.46],[16773280,.09,.28]].map(([i,s,r])=>{let a=new Gi([[0,0],[s,r*.22],[s*.72,r*.5],[0,r]].map(l=>new st(...l)),8),o=new ge(a,new ln({color:i}));return o.position.y=.1,n.add(o),o});return n.userData.tick=i=>e.forEach((s,r)=>{s.scale.set(1+.12*Math.sin(i*9+r*2),1+.22*Math.sin(i*11+r*1.7),1+.12*Math.cos(i*8+r)),s.rotation.y=i*(1+r*.4)}),n}function Mp(){let n=new se,t=new Et;for(let e of[-1,1])t.add(R.cyl(.04,.05,1.7,6),10123852,{p:[e*1.1,.8,.22],r:[-.27,0,0]}),t.add(R.cyl(.04,.05,1.7,6),10123852,{p:[e*1.1,.8,-.22],r:[.27,0,0]});return t.add(R.cyl(.03,.03,2.5,6),G.bamboo,{p:[0,1.52,0],r:[0,0,Math.PI/2]}),n.add(t.build({outline:.01})),[[-.72,13199690],[-.25,15057514],[.24,7182986],[.74,11950682]].forEach(([e,i])=>{let s=new ge(new vi(.4,.62,3,3).translate(0,-.31,0),Ai(i,{side:Ze}));s.position.set(e,1.52,.02),s.castShadow=!0,n.add(s)}),n.userData.tick=e=>n.children.slice(1).forEach((i,s)=>{i.rotation.x=.12*Math.sin(e*1.6+s)}),n}function bp(){let n=new se,t=$e(17),e=Xi(256,128,i=>{i.clearRect(0,0,256,128);for(let s=0;s<26;s++){let r=40+t()*176,a=1-Math.abs(r-128)/128,o=12+a*30*t()+8,l=i.createRadialGradient(r,92-a*40*t(),0,r,92-a*40*t(),o);l.addColorStop(0,"rgba(255,255,255,.95)"),l.addColorStop(.7,"rgba(255,255,255,.75)"),l.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=l,i.beginPath(),i.arc(r,90-a*34*t(),o,0,7),i.fill()}});for(let i=0;i<9;i++){let s=new Cs(new os({map:e,transparent:!0,depthWrite:!1,fog:!1,opacity:.92}));s.position.set(-70+i*17,27+t()*20,-88-t()*6);let r=20+t()*18;s.scale.set(r,r*.5,1),s.raycast=()=>{},n.add(s)}return n.userData.tick=(i,s)=>n.children.forEach(r=>{r.position.x+=s*.25,r.position.x>90&&(r.position.x=-90)}),n}var Ku=(n,t,e=1)=>Object.values(Be).some(([i,s])=>Math.hypot((n-i)/7.6,(t-s)/4.7)<e)||Math.hypot(n,t)<5*e;function Mv(){let e=[],i=[],s=[],r=[],a=T=>new Ot(T),o=new Ot,l=a(10729552),c=a(8363586),h=a(6261306),f=a(14925180),u=a(12618325),d=a(7115840),p=a(10470490),_=a(9075276),g=(T,S,m)=>{let y=T*2-1;return Math.sign(y)*Math.pow(Math.abs(y),1.35)*(y<0?S:m)};for(let T=0;T<=150;T++)for(let S=0;S<=170;S++){let m=g(S/170,90,90),y=g(T/150,88,62),C=(qr(m*.8,y*.8)-.5)*1.1;o.copy(l).lerp(c,qr(m*.35,y*.35)).lerp(h,Zn(22,40,zc(m,y))*.75);let A=Zn(5.4,4.2,Math.hypot(m,y)+C);for(let z in Be){let I=Be[z];z!=="road"&&(A=Math.max(A,Zn(1.5,.8,Yr(m,y,[0,0],I)+C*.5)));let F=Math.hypot((m-I[0])/7.4,(y-I[1])/4.5)+C*.08;z==="forest"?o.lerp(d,Zn(1.1,.8,F)*.7):A=Math.max(A,Zn(1.05,.88,F))}A=Math.max(A,Zn(1.5,.8,Yr(m,y,[0,0],Be.road)+C*.5)),o.lerp(f,A*.86);let N=Math.abs(y-13.4-.9*Math.sin(m*.12));o.lerp(u,Zn(2.9,2.3,N+C*.4)*.8),Math.abs(N-1.1)<.22&&o.lerp(_,.25),y>20.5&&Math.abs(m)<46&&(o.lerp(p,.75),(Math.abs((m+100)%9-4.5)>4||Math.abs((y-20.5)%6-3)>2.6)&&o.lerp(_,.55)),e.push(m,Gn(m,y),y),s.push(m*.16,y*.16),i.push(o.r,o.g,o.b)}for(let T=0;T<150;T++)for(let S=0;S<170;S++){let m=T*171+S,y=m+1,C=m+170+1,A=C+1;r.push(m,C,y,y,C,A)}let x=new Re;x.setAttribute("position",new Ht(e,3)),x.setAttribute("color",new Ht(i,3)),x.setAttribute("uv",new Ht(s,2)),x.setIndex(r),x.computeVertexNormals();let M=$e(4),b=Xi(256,256,T=>{T.fillStyle="#f4f4f4",T.fillRect(0,0,256,256);for(let S=0;S<520;S++){let m=208+M()*47|0;T.fillStyle=`rgba(${m},${m},${m-12},.55)`;let y=M()*256,C=M()*256;for(let A of[0,-256,256])for(let N of[0,-256,256])T.beginPath(),T.ellipse(y+A,C+N,4+S%9,2+S%4,S%7*.45,0,7),T.fill()}},{repeat:[1,1]}),v=new ge(x,new Mi({vertexColors:!0,map:b,gradientMap:qu}));return v.receiveShadow=!0,v}function bv(){let n=new se,t=$e(77),e=(m,y)=>_p(new Mi({vertexColors:!0,gradientMap:qu,side:Ze,...m}),y),i=e({},.05),s=e({},.012),r=e({map:yp(),alphaTest:.45},.012),a=[Hc(1,[[0,0,0,1.6],[1.4,-.5,.3,1.1],[-1.3,-.4,-.3,1.2],[.2,.2,1.2,1],[.1,.9,-.3,1]],22),Hc(2,[[0,0,0,1.4],[.9,.9,0,1],[-.9,.6,.4,1],[0,1.6,0,.8]],24)],o=Hc(3,[[0,.5,0,.8],[.7,.3,.2,.55],[-.6,.35,.2,.6]],18),l=new Et;l.add(R.cyl(.14,.28,5,8),10125408,{p:[0,2.5,0],top:12625016});let c=[],[h,f]=Be.forest;[[-8,-4.6],[-5.6,-6.2],[-2.8,-5.6],[.2,-6.6],[3,-5.7],[5.8,-6.3],[8.4,-4.8],[-9.8,-6.6],[10,-7]].forEach(([m,y],C)=>c.push([h+m,f+y,1+C%3*.14]));for(let m=0;m<2600&&c.length<240;m++){let y=-74+t()*148,C=-72+t()*88;zc(y,C)<21||!Zu(y,C)||C>9&&Math.abs(y)<34||c.some(N=>Math.hypot(N[0]-y,N[1]-C)<2.5)||c.push([y,C,.9+t()*.6])}let u=m=>.85+m%5*.09;n.add(qi(Zr(l),Yu,c.map(([m,y,C],A)=>[m,y,C,A,null,u(A)]))),[0,1].forEach(m=>n.add(qi(a[m],r,c.map((y,C)=>[y,C]).filter(y=>y[1]%2===m).map(([[y,C,A],N])=>[y,C,A*1.12,N*1.7,Gn(y,C)+5*A*u(N),.9]),{tint:.18,shadow:!0})));let d=[];for(let m=0;m<1500&&d.length<170;m++){let y=-50+t()*100,C=-46+t()*62;Ku(y,C,1.32)||!Zu(y,C)||Yr(y,C,[-50,13.4],[50,13.4])<4||d.push([y,C,.8+t()*1.1])}n.add(qi(o,r,d,{tint:.18}));let p={bamboo:[[-27.5,-2.5,1.1],[-3.2,-21,1.1],[28.6,-6.6,1.1],[-20.5,-20.6,1.15],[10.6,7.6,.8]],banana:[[-25.6,-2.6,1.2],[-13.4,-2.6,1.05],[-18.6,-20.2,1.2],[-4.8,-20,1.2],[13.2,-6.6,1.1],[27,-6.4,1.2],[-7.4,8.8,1.05]],palm:[[-10.6,9.2,1.1],[-23.6,-4.8,1.1],[27.6,-8,1.15],[-2.4,-23.4,1.2],[12.6,8.8,1]],fern:[],broad:[]};for(let[m,y]of[[-7.6,-2.6],[-6.4,-4],[-3.6,-4.4],[0,-4.5],[3.6,-4.3],[6.6,-3.9],[7.8,-2.4],[-7.9,.2],[8,.4]])p[Math.abs(m)>5?"broad":"fern"].push([h+m,f+y,.8+t()*.35]);for(let m=0;m<900&&p.fern.length+p.broad.length<90;m++){let y=-34+t()*68,C=-32+t()*42;!Ku(y,C,1.25)&&Object.values(Be).every(A=>Yr(y,C,[0,0],A)>1.9)&&p[m%2?"fern":"broad"].push([y,C,.55+t()*.5])}for(let m of["bamboo","palm"])n.add(qi(go[m](),s,p[m],{shadow:!0,tint:.08}));for(let m of["banana","fern","broad"])n.add(qi(go[m](),i,p[m],{shadow:!0,tint:.1}));let _=[],g=[];for(let m=0;m<3e3&&_.length<520;m++){let y=-34+t()*68,C=-30+t()*49;Ku(y,C,1.02)||Object.values(Be).some(A=>Yr(y,C,[0,0],A)<1.5)||Math.abs(C-13.4)<3||(m%5?_:g).push([y,C,.7+t()*.8])}let x=qi(go.grass(),i,_,{tint:.14});x.userData.small=!0,n.add(x);let M=[];for(let m=-45;m<45;m+=1.05)for(let y=21.4;y<40;y+=1.2)Math.abs((m+100)%9-4.5)<3.9&&Math.abs((y-20.5)%6-3)<2.5&&M.push([m+t()*.2,y+t()*.2,.75]);let b=qi(go.grass(),i,M,{tint:.12});b.userData.small=!0,n.add(b);let v=new Et;v.add(R.cyl(.012,.012,.3,4),5933626,{p:[0,.15,0]});for(let m=0;m<5;m++)v.add(new Fr(.055,1),16777215,{p:[Math.cos(m*1.256)*.055,.31,Math.sin(m*1.256)*.055],s:[1,.5,1]});v.add(new Fr(.035,0),G.yellow,{p:[0,.33,0]});let T=qi(Zr(v),i,g),S=[16763304,16774872,16752512,16769146].map(m=>new Ot(m));return g.forEach((m,y)=>T.setColorAt(y,S[y%4])),T.userData.small=!0,n.add(T),n}function Sv(){let n=new Et,t=(i,s,r)=>[Be[i][0]+s,0,Be[i][1]+r],e=(i,s,[r,,a],o,l={})=>n.add(i,s,{...l,p:[r,Gn(r,a)+o,a]});for(let i=0;i<=14;i++)e(R.cyl(.06,.07,1.1,7),i%2?G.bamboo:G.bambooDark,t("farm",-7.4+i*1.06,-4.1),.5);for(let i of[.45,.85])e(R.cyl(.045,.045,15,7),G.bambooLight,t("farm",0,-4.02),i,{r:[0,0,Math.PI/2]});for(let[i,s]of[[6.6,1],[7.6,.7]])e(R.lathe([[.95*s,0],[1*s,.5*s],[.6*s,1.2*s],[.08,1.6*s]],14),13212229,t("farm",i,-3.2),0,{top:15781752});for(let[i,s,r]of[[-7,-2.9,1],[-7.7,-2.2,.75]])e(R.lathe([[.2*r,0],[.46*r,.3*r],[.4*r,.7*r],[.22*r,.85*r],[.28*r,.95*r]],16),11032634,t("home",i,s),0,{top:13666906});for(let i=0;i<9;i++)e(R.cyl(.11,.11,1,7),i%2?10119740:12159570,t("home",7.2+i%3*.23-(i/3|0)*0,-2.9),.12+(i/3|0)*.21,{r:[Math.PI/2,0,0]});for(let[i,s,r]of[[-7.4,1.6,.7],[7.7,-1.2,.8],[-8.3,.9,.45],[8.5,1.6,.5]])e(R.rock(1,r*10,2),G.stoneDark,t("forest",i,s),r*.25,{s:[r*1.1,r*.8,r],top:G.stoneLight,flat:!0});for(let[i,s,r]of[[-6.9,2.4,1],[-6.5,2.7,.7],[7.3,.1,.9]])e(R.cyl(.06*r,.09*r,.3*r,8),16180930,t("forest",i,s),.15*r),e(new De(.23*r,14,8,0,6.3,0,1.6),14241852,t("forest",i,s),.26*r,{top:15764058});return e(R.cyl(.05,.07,5,8),15786688,t("school",7.6,-3.7),2.5),e(R.cyl(.06,.08,2,7),G.barkDark,t("road",6.4,-3.7),1),e(R.slab([[-.7,-.2],[.5,-.2],[.8,0],[.5,.2],[-.7,.2]],.09),G.barkLight,t("road",6.5,-3.62),1.65),e(R.slab([[.7,-.2],[-.5,-.2],[-.8,0],[-.5,.2],[.7,.2]],.09),14723132,t("road",6.3,-3.6),1.2),n.build({outline:.016,material:Ti})}function Sp(n){let t=new se,e=[];n.fog=new Pa(16310198,20,90),n.background=new Ot(16310198);let i=new ge(new De(200,24,16),new Yn({side:tn,depthWrite:!1,fog:!1,vertexShader:"varying float h; void main(){ h=normalize(position).y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying float h; void main(){ vec3 c=mix(vec3(1.,.87,.66),vec3(.98,.76,.55),smoothstep(-.02,.1,h)); c=mix(c,vec3(.52,.76,.86),smoothstep(.08,.42,h)); gl_FragColor=vec4(c,1.); }"}));i.raycast=()=>{},t.add(i),t.add(new Os(16773340,11569744,1.7));let s=new Bs(16766362,2.75),r=new L(-13,14,9);s.castShadow=!0,s.shadow.mapSize.set(1536,1536),Object.assign(s.shadow.camera,{left:-17,right:17,top:15,bottom:-14,near:1,far:60}),s.shadow.bias=-6e-4,s.shadow.normalBias=.05,t.add(s,s.target);let a=(b,v)=>{s.target.position.set(b,0,v),s.position.copy(s.target.position).add(r)};a(0,0);let o=xp();t.add(Mv(),bv(),Sv(),o);let l=bp();t.add(l),e.push(l.userData.tick);let c=(b,v,T,S=0,m=1)=>(b.position.set(v,Gn(v,T),T),b.rotation.y=S,b.scale.setScalar(m),t.add(b),b.userData.tick&&e.push(b.userData.tick),b),h=(b,v,T)=>[Be[b][0]+v,Be[b][1]+T];c($r({w:3.4,d:2.4,h:1.5,stilt:.9,roof:"zinc"}),...h("farm",-1.5,-7),.12,1.05),c($r({w:4.4,d:2.8,h:1.7,stilt:1}),...h("home",0,-7),0,1.15),c(Mp(),...h("home",6.2,-4.4),-.1,1.2),c($r({w:6,d:2.8,h:1.7,stilt:.7,roof:"zinc"}),...h("school",1.6,-7.2),-.04,1.1),c($r({w:3,d:2.2,h:1.4,stilt:.8}),-7.2,4.6,.5,.9),[[-30,-14,.5,"thatch"],[31,-15,-.5,"zinc"],[-1.5,-31,0,"thatch"],[-24,-27,.3,"zinc"],[22,-27,-.3,"thatch"]].forEach(([b,v,T,S])=>c($r({w:2.8,d:2.1,h:1.35,stilt:1.1,roof:S,porch:!1,ladder:!1}),b,v,T,1.15));let f=new ge(new vi(1.3,.8,8,2).translate(.65,0,0),Ai(15033916,{side:Ze}));f.position.set(Be.school[0]+7.65,4.5,Be.school[1]-3.7),t.add(f);let u=f.geometry.attributes.position;e.push(b=>{for(let v=0;v<u.count;v++)u.setZ(v,Math.sin(u.getX(v)*4-b*5)*.12*u.getX(v));u.needsUpdate=!0});let d=c(vp(),0,-2.4,.3,1.1);c(Ju(.34,.36),-2.4,-2.9),c(Ju(.26,.5),-1.9,-3.4,1);let p=Xi(64,64,b=>{let v=b.createRadialGradient(32,32,0,32,32,32);v.addColorStop(0,"rgba(255,255,255,.8)"),v.addColorStop(1,"rgba(255,255,255,0)"),b.fillStyle=v,b.fillRect(0,0,64,64)}),_=Array.from({length:6},()=>{let b=new Cs(new os({map:p,transparent:!0,depthWrite:!1}));return b.raycast=()=>{},t.add(b),b});e.push(b=>_.forEach((v,T)=>{let S=(b*.16+T/6)%1;v.position.set(d.position.x+.5*S*Math.sin(T+b*.3),.9+S*3.6,d.position.z),v.scale.setScalar(.4+S*1.3),v.material.opacity=.34*Math.sin(S*3.14)}));let g=new Ba(.09,8);g.scale(1,1.3,1),g.translate(.09,0,0);let x=new L,M=[16761402,16747098,16777215].map((b,v)=>{let T=new se,S=new ln({color:b,side:Ze}),m=new ge(g,S),y=new ge(g,S);return y.scale.x=-1,T.add(m,y),T.rotation.x=-1,t.add(T),{g:T,a:m,b:y,i:v}});return e.push(b=>M.forEach(({g:v,a:T,b:S,i:m})=>{v.position.set(x.x+[-5,5.6,.5][m]+Math.sin(b*.4+m*2)*1.6,1.3+Math.sin(b*.9+m)*.4,x.z+[-2.4,-1,-4][m]+Math.cos(b*.33+m)*1.1),v.rotation.y=b*.4+m;let y=Math.abs(Math.sin(b*11+m));T.rotation.y=-y*1.2,S.rotation.y=y*1.2})),n.add(t),{sun:s,road:o.userData.road,light:(b,v)=>{x.set(b,0,v),a(b,v)},lite:()=>t.traverse(b=>{b.userData.small&&(b.visible=!1)}),far:b=>{n.fog.near=b+9,n.fog.far=b*1.25+72},tick:(b,v)=>{kc.value=b,e.forEach(T=>T(b,v))}}}function Ep(){let n=new se,t=new se;n.add(t);let e=12745276,i=9392936,s=16773334,r=2758672,a=new Et,o=(d,p,_,g)=>a.add(R.ball(1,30),d,{p,s:_,r:g});o(e,[0,.6,-.08],[.25,.25,.4]),o(s,[0,.47,-.04],[.19,.17,.33]),o(s,[0,.72,-.48],[.06,.1,.06]),o(i,[0,.77,-.46],[.06,.09,.05]),a.add(R.capsule(.12,.2),e,{p:[0,.82,.27],r:[.5,0,0]}),o(s,[0,.74,.37],[.085,.16,.05],[.45,0,0]),t.add(a.build({outline:.012}));let l=new se;l.position.set(0,1.02,.36);let c=new Et,h=(d,p,_,g)=>c.add(R.ball(1,18),d,{p,s:_,r:g});h(e,[0,.1,0],[.23,.21,.23]),h(s,[0,.03,.2],[.13,.1,.16]),h(r,[0,.075,.35],[.055,.04,.03]);for(let d of[-1,1])h(e,[d*.2,.31,-.06],[.085,.17,.05],[0,0,-d*.5]),h(15771018,[d*.202,.3,-.025],[.05,.12,.035],[0,0,-d*.5]),h(r,[d*.135,.13,.155],[.062,.078,.05]),h(16777215,[d*.125,.163,.202],[.02,.024,.012]),h(15768186,[d*.165,.03,.14],[.04,.025,.03]);let f=c.build({outline:.007});f.receiveShadow=!1,l.add(f),t.add(l);let u=[[-.086,.17],[.086,.17],[-.086,-.26],[.086,-.26]].map(([d,p])=>{let _=new Et;_.add(R.cyl(.05,.034,.42,8),e,{p:[0,-.2,0]}),_.add(R.cyl(.04,.05,.08,8),r,{p:[0,-.42,.01]});let g=new se;return g.add(_.build({outline:.009})),g.position.set(d,.46,p),t.add(g),g});return n.scale.setScalar(1.25),n.userData={run:!1,hop:0,tick(d,p){let _=n.userData,g=Math.min(1,p*14),x=Math.sin(d*16);u.forEach((M,b)=>{let v=_.run?x*(b%3?-.8:.8):0;M.rotation.x+=(v-M.rotation.x)*g}),_.hop=Math.max(0,_.hop-p),t.position.y=_.run?Math.abs(Math.cos(d*16))*.09:_.hop?Math.abs(Math.sin(d*8))*.35:0,l.rotation.x=Math.sin(d*1.7)*.06,l.rotation.z=Math.sin(d*.9)*.1}},n.traverse(d=>{d.userData.hull&&(d.castShadow=!0)}),Xr(n,1.3)}var ju=384,wp=288;function Ev(n,{girl:t,adult:e,moustache:i},s,r){n.clearRect(0,0,ju,wp);let a=ju/2,o=146,l=74,c=e?22:30,h=e?28:41,f=r||s==="happy";for(let d of[-1,1]){let p=a+d*l;n.lineCap="round",n.lineJoin="round",n.strokeStyle="#3b281c",n.lineWidth=t?5:8,n.beginPath();let _=s==="wow"?-10:s==="think"?d*5:0;if(n.moveTo(p-25,o-60+_+(d<0?3:-4)),n.quadraticCurveTo(p,o-74+_,p+25,o-60+_+(d<0?-4:3)),n.stroke(),f)n.strokeStyle="#2c1c14",n.lineWidth=8,n.beginPath(),s==="happy"?(n.moveTo(p-25,o+12),n.quadraticCurveTo(p,o-24,p+25,o+12)):(n.moveTo(p-25,o+4),n.quadraticCurveTo(p,o+18,p+25,o+4)),n.stroke();else{n.fillStyle="#fffdf8",n.beginPath(),n.ellipse(p,o,c,h,0,0,7),n.fill();let g=n.createLinearGradient(0,o-h,0,o+h);g.addColorStop(0,"#24140d"),g.addColorStop(.55,"#4f2f1c"),g.addColorStop(1,"#9a6236"),n.fillStyle=g,n.beginPath(),n.ellipse(p-d*3,o+2,c*.8,h*.86,0,0,7),n.fill(),n.fillStyle="#1a0e09",n.beginPath(),n.ellipse(p-d*3,o,c*.4,h*.45,0,0,7),n.fill(),n.fillStyle="#fff",n.beginPath(),n.ellipse(p-d*3-8,o-14,8.5,10.5,0,0,7),n.fill(),n.beginPath(),n.arc(p-d*3+9,o+15,4.5,0,7),n.fill(),n.strokeStyle="#2c1c14",n.lineWidth=t?9:7,n.beginPath(),n.moveTo(p-c-1,o-12),n.quadraticCurveTo(p,o-h-13,p+c+1,o-12),n.stroke(),t&&(n.lineWidth=5,n.beginPath(),n.moveTo(p+d*c,o-14),n.lineTo(p+d*(c+11),o-24),n.moveTo(p+d*(c+1),o-6),n.lineTo(p+d*(c+12),o-11),n.stroke())}n.fillStyle=`rgba(236,110,86,${t?.42:.26})`,n.beginPath(),n.ellipse(a+d*108,o+56,25,14,0,0,7),n.fill()}n.strokeStyle="rgba(110,60,34,.75)",n.lineWidth=5,n.beginPath(),n.moveTo(a-6,o+44),n.quadraticCurveTo(a,o+50,a+6,o+44),n.stroke();let u=o+78;if(s==="happy"||s==="talk"){let d=s==="happy"?26:16;n.fillStyle="#7c2a20",n.beginPath(),n.moveTo(a-30,u-8),n.quadraticCurveTo(a,u-1,a+30,u-8),n.quadraticCurveTo(a+22,u+d,a,u+d),n.quadraticCurveTo(a-22,u+d,a-30,u-8),n.fill(),n.save(),n.clip(),n.fillStyle="#fffaf2",n.fillRect(a-30,u-12,60,13),n.fillStyle="#e2736a",n.beginPath(),n.ellipse(a,u+d,16,9,0,0,7),n.fill(),n.restore(),n.strokeStyle="#4b2318",n.lineWidth=4,n.stroke()}else if(s==="wow")n.fillStyle="#7c2a20",n.beginPath(),n.ellipse(a,u+2,10,13,0,0,7),n.fill();else{n.strokeStyle="#5b2c1d",n.lineWidth=6,n.beginPath();let d=s==="think"?10:21;n.moveTo(a-d,u-4),n.quadraticCurveTo(a,u+(s==="think"?-4:13),a+d,u-4),n.stroke()}i&&(n.fillStyle="#2e2019",n.beginPath(),n.moveTo(a,o+58),n.quadraticCurveTo(a+26,o+52,a+40,o+74),n.quadraticCurveTo(a+18,o+74,a,o+67),n.quadraticCurveTo(a-18,o+74,a-40,o+74),n.quadraticCurveTo(a-26,o+52,a,o+58),n.fill())}function Jr(n,t,e,i,{seg:s=22,tear:r=.05,depth:a=.8,seed:o=1,slit:l=!1}={}){let c=new yi(t,n,i-e,s,4,!0),h=c.attributes.position,f=$e(o),u=Array.from({length:s},()=>f());for(let d=0;d<h.count;d++){let p=d%(s+1)%s,_=(h.getY(d)+(i-e)/2)/(i-e),g=1+(p%2?.05:-.02)*(1-_),x=h.getY(d);_<.02&&(x+=u[p]*r+(l&&p%5===0?.09:0)),h.setXYZ(d,h.getX(d)*g,x+(e+i)/2,h.getZ(d)*g*a)}return c.computeVertexNormals(),c}function Qu(n,t,e,i=.034,s=26){let r=new ni(t.map(c=>new L(...c)),e),a=new Ge,o=new ee,l=new L(1,0,0);for(let c=0;c<s;c++){let h=(c+.5)/s,f=r.getPointAt(h),u=r.getTangentAt(h);a.setFromUnitVectors(l,u);for(let d of[-1,1])o.compose(f,a,new L(1,1,1)),n.add(R.ball(i,6),(c+(d>0?1:0))%2?G.leaf:G.leafLight,{p:[0,d*i*.55,0],r:[0,0,d*.7],s:[1.45,.75,.75],m:o})}}var wv=(n,t,e=1,i=16238899)=>{for(let s=0;s<5;s++){let r=s*1.2566;n.add(R.ball(.052*e,6),i,{p:[Math.cos(r)*.058*e,Math.sin(r)*.058*e,0],r:[0,0,r],s:[1.15,.8,.42],m:t})}n.add(R.ball(.028*e,8),15239714,{p:[0,0,.022*e],m:t})};function Ys(n={}){let{girl:t=!1,adult:e=!1,moustache:i=!1,baby:s=!1}=n,r=new se,a=new se;r.add(a);let o=t?5:3,l=new Et;l.add(R.capsule(.15,.2),G.skin,{p:[0,.62,0],s:[1,1,.8]}),l.add(R.cyl(.062,.075,.14,12),G.skin,{p:[0,.87,0]}),t?(l.add(Jr(.285,.18,.17,.5,{seed:4,tear:.05}),G.barkDark,{top:G.bark}),l.add(Jr(.255,.165,.34,.57,{seed:9,tear:.07,slit:!0}),G.bark,{top:G.barkLight}),l.add(Jr(.172,.155,.5,.83,{seed:2,tear:0}),G.bark,{top:G.barkLight})):(l.add(Jr(.25,.165,.38,.56,{seed:7,tear:.07,slit:!0}),G.barkDark,{top:G.bark}),l.add(Jr(.176,.165,.5,.83,{seed:2,tear:0}),G.bark,{top:G.barkLight}),l.add(R.ball(.17,14),G.barkDark,{p:[0,.42,0],s:[1,.55,.85]})),l.add(R.ball(.165,14),G.barkLight,{p:[0,.775,0],s:[1.08,.5,.82]}),l.add(R.box(.012,.24,.02),G.barkDark,{p:[0,.68,.135]});let c=(I,F,D)=>Array.from({length:12},(H,k)=>[Math.cos(k/12*6.283)*I,F,Math.sin(k/12*6.283)*I*D]);if(Qu(l,c(.196,.525,.84),!0,.036,24),!t){Qu(l,[[.165,.83,.03],[.1,.76,.145],[0,.67,.165],[-.1,.58,.155],[-.18,.53,.06],[-.13,.62,-.13],[0,.72,-.155],[.12,.81,-.1]],!0,.031,34);for(let I of[-1,0,1])l.add(R.ball(.05,8),G.leaf,{p:[I*.045,.445,.185],s:[.55,1.3,.3],r:[0,0,I*.35]})}for(let I=0;I<17;I++){let F=I/16,D=Ne(-1.35,1.35,F);l.add(R.ball(I===8?.026:.018,6),I%2?8014372:14265186,{p:[Math.sin(D)*.108,.865-Math.cos(D)*.105,.09+Math.cos(D)*.062]})}if(s){l.add(R.ball(.15,14),13199690,{p:[.05,.64,.2],s:[1.25,.8,.75],r:[0,0,.35]}),l.add(R.ball(.1,14),G.skin,{p:[.15,.74,.25]}),l.add(R.ball(.102,12),G.hair,{p:[.16,.765,.235]});for(let I of[-1,1])l.add(R.ball(.013,6),G.black,{p:[.148+I*.035,.73,.345],s:[1.2,.5,.6]})}a.add(l.build({outline:.011,material:Ti}));let h=[-1,1].map(I=>{let F=new Et;F.add(R.capsule(.056,.2),G.skin,{p:[0,-.2,0]}),F.add(R.ball(.075,12),G.skin,{p:[0,-.355,.04],s:[.82,.5,1.4]});for(let H=0;H<4;H++)F.add(R.ball(.02,6),G.skin,{p:[(H-1.5)*.03,-.368,.137-Math.abs(H-1)*.008]});t||F.add(Jr(.112,.105,-.17,.06,{seed:5,tear:.03,depth:1,seg:12}),G.barkDark,{top:G.bark});let D=new se;return D.add(F.build({outline:.011,material:Ti})),D.position.set(I*.088,.39,0),a.add(D),D}),f=[-1,1].map(I=>{let F=new Et;F.add(R.capsule(.047,.24),G.skin,{p:[0,-.15,0]}),F.add(R.ball(.055,10),G.skin,{p:[0,-.335,.004],s:[.85,1.05,.7]}),F.add(R.capsule(.016,.03,5),G.skin,{p:[-I*.04,-.325,.03],r:[.3,0,-I*.7]});for(let H=0;H<3;H++)F.add(R.capsule(.0165,.035,6),G.skin,{p:[(H-1)*.027,-.39,.004]});(I>0||t)&&Qu(F,c(.054,-.1,1),!0,.017,10);let D=new se;return D.add(F.build({outline:.011})),D.position.set(I*.168,.79,0),D.rotation.z=I*.5,a.add(D),D}),u=new se;u.position.y=.92,a.add(u);let d=.335,p=.29,_=new Et;_.add(R.ball(d,26),G.skin,{p:[0,p,0],s:[1,.93,.94]}),_.add(R.ball(d*.72,18),G.skin,{p:[0,p-.13,.045],s:[1.08,.78,.98]});for(let I of[-1,1])_.add(R.ball(.07,12),G.skin,{p:[I*.332,p-.03,-.01],s:[.5,1,.8]}),_.add(R.ball(.04,8),G.skinDark,{p:[I*.352,p-.03,.012],s:[.4,1,.8]});u.add(_.build({outline:.012}));let g=document.createElement("canvas");g.width=ju,g.height=wp;let x=g.getContext("2d"),M=new Ls(g);M.colorSpace=hn,M.anisotropy=4;let b=new De(d*1.012,24,18,Math.PI/2-.92,1.84,.98,1.36),v=new ge(b,new ln({map:M,transparent:!0,depthWrite:!1}));v.position.set(0,p,.012),v.scale.set(1,.95,.97),v.raycast=()=>{},u.add(v);let T=$e(o*7),S=new Et,m=(I,F,D,H,k=.96,$=0)=>{let X=new L(...I).normalize(),j=X.clone().multiplyScalar(d*k),lt=X.clone();lt.y-=$,lt.normalize();let xt=new Ge().setFromUnitVectors(new L(0,1,0),lt),Bt=new ee().compose(new L(j.x,j.y*.96+p,j.z*.96),xt,new L(1,1,1));S.add(new De(1,6,5),H,{s:[D,F,D*.7],m:Bt,flat:!0})};S.add(new De(d*1.05,16,10,0,Math.PI*2,0,1.52),G.hair,{p:[0,p+.012,-.018],r:[-.3,0,0],s:[1.01,.98,1],flat:!0,top:G.hairLight});let y=()=>T()<.4?G.hairLight:G.hair;if(t){let I=e?0:1;for(let F=0;F<3;F++)for(let D=0;D<15;D++){let H=Math.PI-.32+D/14*(Math.PI+.64),k=Math.sin(D*1.9+F)*.02,$=d*(1.02+F*.03);!I&&F>0||S.add(new De(1,6,5),y(),{p:[Math.cos(H)*$+k,p-.06-F*.145,Math.sin(H)*$*.92-.015],s:[.078,.135,.062],r:[0,-H,k*6],flat:!0})}for(let F of[-1,1])for(let D=0;D<5;D++){let H=1.57-F*(.14+D*.25);m([Math.cos(H),.78-D*.11,Math.sin(H)],.12,.066,D%2?G.hair:G.hairLight,1.02,1+D*.12)}for(let F=0;F<16;F++){let D=T()*6.283;m([Math.cos(D)*.6,.85,Math.sin(D)*.6-.1],.1,.1,y(),.95,.9)}e&&S.add(new De(.15,9,7),G.hair,{p:[0,p+.31,-.14],flat:!0,top:G.hairLight})}else{for(let I=0;I<34;I++){let F=T()*6.283,D=.35+T()*.65,H=Math.sqrt(1-Math.min(1,D*D));m([Math.cos(F)*H,D,Math.sin(F)*H-.05],.11+T()*.045,.085,y(),.98,.5*(1-D))}for(let I=0;I<12;I++){let F=Math.PI+.35+I/11*(Math.PI-.7);m([Math.cos(F),-.1-T()*.12,Math.sin(F)],.13,.075,y(),.98,1.6)}if(e||[[-.62,.58,.72],[-.3,.68,.86],[.02,.72,.88],[.34,.66,.84],[.64,.56,.7]].forEach((I,F)=>m(I,.125,.07,F%2?G.hair:G.hairLight,1.03,1.35)),!e)for(let I of[-1,1])m([I*.95,.12,.36],.11,.05,G.hair,1,2.6)}u.add(S.build({outline:.012}));let C=new Et,A=-.13;if(t)for(let F=0;F<30;F++){let D=F/30*6.283,H=p+.205+Math.sin(D)*-.012,k=new ee().compose(new L(Math.cos(D)*.35,H,Math.sin(D)*.335-.01),new Ge().setFromEuler(new Ln(0,-D+Math.PI/2,0)),new L(1,1,1));C.add(R.ball(.07,6),[G.leaf,G.leafDark,G.leafLight][F%3],{p:[0,F%2?.025:-.02,.012],r:[.3,0,(F%2?1:-1)*.75],s:[1.15,.5,.28],m:k}),F%4===1&&(!e||F<16)&&(k.multiply(new ee().makeTranslation(0,.006,.045)),wv(C,k,1.25,e?15895949:16238899))}else{for(let F=0;F<34;F++){let D=F/34*6.283,H=Math.cos(D),k=Math.sin(D),$=p+.168+k*A*.3;C.add(R.box(.074,.088,.022),F%2?15125387:13806950,{p:[H*.367,$,k*.352-.006],r:[0,-D+Math.PI/2,0]});for(let X of[-1,1])C.add(R.box(.078,.008,.012),10253624,{p:[H*.38,$,k*.365-.006],r:[0,-D+Math.PI/2,X*.7]})}for(let F of[-.047,.047])C.add(R.torus(.366,.011,34),11832392,{p:[0,p+.168+F,-.006],r:[Math.PI/2-A*.82,0,0],s:[1,.96,1]})}u.add(C.build({outline:.008})),e&&(u.scale.setScalar(.8),a.scale.set(1.08,1.22,1.08),u.scale.y=.8/1.13),r.traverse(I=>{I.isMesh&&(I.castShadow=I!==v&&!!I.userData.hull)}),u.traverse(I=>{I.isMesh&&(I.receiveShadow=!1)});let N={look:"smile",blink:!1,nextBlink:1+T()*2,pose:"idle",t0:0,talk:0},z=()=>{Ev(x,{girl:t,adult:e,moustache:i},N.look,N.blink),M.needsUpdate=!0};return z(),r.userData={arms:f,legs:h,head:u,body:a,look(I){N.look!==I&&(N.look=I,z())},pose(I){N.pose=I,N.t0=N.t},get poseName(){return N.pose},say(I){N.talk=I},tick(I,F){N.t=I;let D=I-N.t0,H=t?1.3:0;if(I>N.nextBlink&&(N.blink=!N.blink,N.nextBlink=I+(N.blink?.13:1.8+Math.random()*2.8),z()),N.talk>0){N.talk-=F;let ht=Math.floor(I*7)%2===0;N.look!=="happy"&&r.userData.look(ht&&N.talk>0?"talk":"smile")}let k=Math.sin(I*2.1+H);a.position.y=0;let $=[0,0],X=[-.42-k*.03,.42+k*.03],j=k*.02,lt=Math.sin(I*.8+H)*.05,xt=[0,0],Bt=0,Z=1+k*.006;if(N.pose==="hold"&&($=[-1.15+k*.03,-1.15-k*.03],X=[.12,-.12],j+=.12),N.pose==="basket"&&($=[-.95,-.95],X=[.18,-.18]),N.pose==="sit"&&(xt=[-1.35+.12*Math.sin(I*2.2),-1.35-.12*Math.sin(I*2.2)],$=[-.95,-.95],X=[.2,-.2]),N.pose==="sitcheer"&&(xt=[-1.35,-1.35],X=[-2.6+.25*Math.sin(I*13),2.6-.25*Math.sin(I*13)],Bt=.05*Math.abs(Math.sin(I*7))),N.pose==="wave"&&(X[1]=2.45+.35*Math.sin(I*9),lt+=.08),N.pose==="cheer"){let ht=Math.abs(Math.sin(D*6.2));Bt=ht*.2,X=[-2.55+.2*Math.sin(I*12),2.55-.2*Math.sin(I*12)],xt=[-.3*ht,.25*ht],Z=.96+ht*.07}if(N.pose==="pull"){let ht=Math.sin(Math.min(1,D*1.6)*Math.PI);$=[-1.15-ht*.5,-1.15-ht*.5],X=[.12,-.12],a.rotation.x=-ht*.18}else a.rotation.x*=.85;if(N.pose==="walk"){let ht=Math.sin(I*13);xt=[ht*.75,-ht*.75],$=[-ht*.7,ht*.7],X=[-.22,.22],Bt=Math.abs(Math.cos(I*13))*.05,lt=Math.sin(I*6.5)*.04}N.pose==="carry"&&($=[0,0],X=[-2.72,2.72],j=-.12,Bt=.015*Math.sin(I*4));let ct=Math.min(1,F*(N.pose==="walk"?22:11));f.forEach((ht,Dt)=>{ht.rotation.x+=($[Dt]-ht.rotation.x)*ct,ht.rotation.z+=(X[Dt]-ht.rotation.z)*ct}),h.forEach((ht,Dt)=>{ht.rotation.x+=(xt[Dt]-ht.rotation.x)*ct}),u.rotation.x+=(j-u.rotation.x)*ct,u.rotation.z+=(lt-u.rotation.z)*ct,a.position.y=Bt,a.scale.y=(e?1.22:1)*Z}},Xr(r,1.3)}var xo={dad:()=>{let n=Ys({adult:!0,moustache:!0});n.userData.look("happy");let t=new se,e=Ys({});return e.scale.setScalar(.62),e.position.set(.52,0,.12),e.userData.look("happy"),e.userData.arms[0].rotation.z=-1.5,e.userData.arms[1].rotation.z=2.3,n.position.x=-.12,n.userData.arms[1].rotation.z=.62,t.add(n,e),t},mum:()=>Ys({adult:!0,girl:!0,baby:!0}),kid:()=>{let n=new se,t=Ys({});return t.userData.look("happy"),t.userData.arms[1].rotation.z=2.4,t.userData.arms[0].rotation.z=-2.4,n.add(t),n}};function td(n=10354554){let t=new se,e=new ln({color:n,transparent:!0,depthTest:!1,fog:!1}),i=[0,1].map(()=>{let s=new ge(new Ja(.86,1,40),e.clone());return s.rotation.x=-Math.PI/2,s.renderOrder=2,s.raycast=()=>{},t.add(s),s});return t.visible=!1,t.userData.tick=s=>{t.visible&&i.forEach((r,a)=>{let o=(s*.75+a*.5)%1;r.scale.setScalar(.75+o*.65),r.material.opacity=1-o})},t}function Tp(n,t=160){let e=new Us(.06,0),i=new Ps(e,new ln({fog:!1}),t),s=Array.from({length:t},()=>({life:0})),r=new je,a=new Ot;i.frustumCulled=!1,i.raycast=()=>{};for(let c=0;c<t;c++)r.scale.setScalar(0),r.updateMatrix(),i.setMatrixAt(c,r.matrix),i.setColorAt(c,a.set(16777215));n.add(i);let o=0,l=(c,h,f,u,d,{up:p=3,out:_=1.6,life:g=.8,grav:x=8,size:M=1}={})=>{for(let b=0;b<u;b++){let v=s[o],T=Math.random()*6.283,S=Math.random()*_;Object.assign(v,{x:c,y:h,z:f,vx:Math.cos(T)*S,vz:Math.sin(T)*S,vy:p*(.45+Math.random()*.7),life:g,max:g,grav:x,size:M*(.6+Math.random()*.8)}),i.setColorAt(o,a.set(d[b%d.length])),o=(o+1)%t}i.instanceColor.needsUpdate=!0};return{drops:(c,h,f=22,u=1)=>l(c,.1,h,f,[16777215,13498354,10479330],{up:3*u,out:1.6*u,size:1.05*u}),stars:(c,h,f,u=34)=>l(c,h,f,u,[16767050,16773808,16751194,10478186,16777215],{up:3.4,out:2.4,life:1.15,grav:4.5,size:1.5}),tick:c=>{s.forEach((h,f)=>{h.life<=0&&h.dead||(h.life-=c,h.life>0?(h.dead=!1,h.vy-=h.grav*c,h.x+=h.vx*c,h.y+=h.vy*c,h.z+=h.vz*c,r.position.set(h.x,h.y,h.z),r.rotation.set(h.life*5,f,0),r.scale.setScalar(h.size*Math.min(1,h.life/h.max*1.8))):(h.dead=!0,r.scale.setScalar(0)),r.updateMatrix(),i.setMatrixAt(f,r.matrix))}),i.instanceMatrix.needsUpdate=!0}}}var et=Math.PI,Yi=n=>new L(...n),Ap=new L(0,1,0),ye=1905938;function te(n,t=0,e=0){let i=n.geometry();i.rotateY(t),i.rotateX(e),i.computeBoundingBox();let s=i.boundingBox.getSize(new L),r=1/Math.max(s.x,s.y,s.z);i.scale(r,r,r);let a=new Et;return a.parts=[i],a.build({outline:.018})}var Un=(n,t=n)=>{let e=t<.07?8:t<.15?11:t<.3?14:18;return new De(n,e,Math.round(e*.65))},it=(n,t,e,i,s)=>n.add(Un(1,Math.max(...i)),t,{p:e,s:i,r:s});function jt(n,t,e,i,s,r=i,a=i<.03?5:8){let o=Yi(e).sub(Yi(t)),l=o.length(),c=new Ge().setFromUnitVectors(Ap,o.normalize()),h=new ee().compose(Yi(t).add(Yi(e)).multiplyScalar(.5),c,new L(1,1,1));n.add(R.cyl(r,i,l,a),s,{m:h})}function sn(n,t,e,i,s,r=i){jt(n,t,e,i,s,r,i<.06?7:12),n.add(Un(i),s,{p:t}),n.add(Un(r),s,{p:e})}function Ri(n,t,e,i,s=.09,r=0){let a=new ee().makeRotationY(r).setPosition(t,e,i);n.add(new De(s,12,8),ye,{s:[.92,1.1,.6],m:a}),n.add(new De(s*.36,6,4),16777215,{p:[s*.3,s*.42,s*.58],m:a})}function Cn(n,t,e,i){let s=new Et;i(s);let r=new ee().compose(Yi(t),new Ge().setFromEuler(new Ln(...e)),new L(1,1,1));for(let a of s.parts)a.applyMatrix4(r),n.parts.push(a)}var pe=(n,t,e=24,i=et*2)=>new Fs(n,t,t<.04?5:8,e,i),Kr=(n,t,e=.1)=>R.slab([[-n/2,0],[n/2,0],[0,t]],e,.035);function Gc(n,t,e,i,s){n.add(R.cyl(s,s,s*.6,18),ye,{p:[t,e,i],r:[et/2,0,0]}),n.add(R.cyl(s*.45,s*.45,s*.68,14),G.metal,{p:[t,e,i],r:[et/2,0,0]})}function Tv(){let n=new Et,t=15903035,e=12084765,i=G.white;it(n,t,[0,.42,-.05],[.36,.45,.34]),it(n,i,[0,.4,.2],[.2,.3,.12]);for(let r of[-1,1]){sn(n,[r*.13,.4,.24],[r*.14,.07,.34],.085,t),it(n,i,[r*.14,.06,.38],[.11,.07,.12]),it(n,t,[r*.3,.2,0],[.17,.2,.25]),Cn(n,[r*.27,1.27,.02],[0,0,-r*.3],a=>{a.add(Kr(.32,.34),t),a.add(Kr(.17,.2,.04),G.pink,{p:[0,.04,.085]})}),Ri(n,r*.18,1.04,.43,.105,r*.25);for(let a of[-1,1])jt(n,[r*.2,.89+a*.025,.49],[r*.53,.9+a*.075,.45],.008,9067058);it(n,i,[r*.085,.86,.43],[.12,.095,.09])}it(n,t,[0,1.02,.08],[.48,.4,.4]),it(n,G.pink,[0,.915,.525],[.055,.04,.035]);for(let r of[-.14,0,.14])it(n,e,[r*.9,1.33,.355],[.028,.1,.045],[-.7,0,0]);let s=[[.1,.15,-.35],[.55,.18,-.3],[.68,.55,-.2],[.58,.86,-.15],[.72,1.02,-.12]];n.add(R.tube(s,.095,24),t),it(n,e,s[4],[.11,.11,.11]);for(let r of[.45,.62])n.add(pe(.335,.028,24,et*.5),e,{p:[0,r,-.05],r:[et/2,0,-et*.25-et/2]});return te(n,-.22)}function Av(){let n=new Et,t=7031438,e=4862312,i=9069237;for(let s of[-1,1]){let r=[[.18,.2],[.5,.55],[1.08,.5],[.96,.2],[.93,-.15],[.76,.02],[.62,-.28],[.46,-.04],[.24,-.22]];n.add(R.slab(r.map(a=>[a[0]*s,a[1]]),.07,.015),e,{p:[0,.75,-.05]}),jt(n,[s*.2,.95,0],[s*.52,1.3,0],.04,i),jt(n,[s*.52,1.3,0],[s*1.07,1.25,0],.04,i,.022),jt(n,[s*.52,1.3,.01],[s*.62,.49,.01],.022,i),jt(n,[s*.52,1.3,.01],[s*.93,.62,.01],.022,i),Cn(n,[s*.24,1.12,.05],[0,0,-s*.38],a=>{a.add(Kr(.28,.45),t),a.add(Kr(.14,.27,.04),G.pink,{p:[0,.05,.085]})}),Ri(n,s*.14,1,.33,.1,s*.2),n.add(R.cone(.035,.09,8),G.white,{p:[s*.065,.79,.355],r:[et,0,0]}),sn(n,[s*.13,.45,.02],[s*.14,.28,.06],.055,e)}return it(n,t,[0,.66,0],[.27,.32,.24]),it(n,11900627,[0,.62,.18],[.16,.2,.09]),it(n,t,[0,.98,.05],[.38,.32,.31]),it(n,G.pink,[0,.89,.36],[.06,.045,.04]),n.add(pe(.085,.018,12,et),ye,{p:[0,.855,.34],r:[0,0,et]}),te(n)}function Rv(){let n=new Et,t=10133672,e=14211290,i=15768224;it(n,t,[-.12,.4,0],[.55,.34,.32],[0,0,.12],22),it(n,e,[-.05,.27,.03],[.4,.2,.31]),it(n,t,[.42,.58,.02],[.3,.27,.27]),n.add(R.cone(.21,.42,18),t,{p:[.72,.52,.02],r:[0,0,-et/2-.18]}),it(n,i,[.935,.485,.02],[.065,.065,.065]);for(let r of[-1,1]){Cn(n,[.3,.88,r*.22],[r*.2,.55,0],a=>{it(a,t,[0,0,0],[.23,.24,.06]),it(a,i,[0,-.01,.045],[.16,.17,.035])}),Ri(n,.57,.66,.02+r*.215,.085,r>0?.45:et-.45);for(let a of[-.09,.07])jt(n,[.76,.5,r*.1],[.82,.5+a,r*.45],.014,ye);it(n,i,[.3,.08,r*.2],[.13,.06,.09]),it(n,i,[-.33,.08,r*.23],[.15,.065,.1]),it(n,t,[-.35,.3,r*.22],[.25,.24,.15])}let s=[[-.6,.34,0],[-.95,.13,.1],[-1.18,.18,.25],[-1.25,.5,.2],[-1.05,.75,.12],[-.85,.7,.1]];return n.add(R.tube(s,.05,40),i),n.add(Un(.05),i,{p:s[5]}),te(n,-.35)}function Cv(){let n=new Et,t=16774884,e=15390126,i=G.red;it(n,t,[-.05,.6,0],[.5,.39,.36],[0,0,.08],24),it(n,t,[.25,.76,0],[.29,.33,.28]),it(n,t,[.35,1.08,0],[.26,.26,.24]);for(let[s,r,a]of[[.35,.36,0],[.75,.32,.09],[.02,.3,-.09]])it(n,s>.3?t:e,[-.45-Math.cos(s)*.12,.76+Math.sin(s)*.18,a],[r,.12,.09],[0,0,et-s]);for(let[s,r,a]of[[.24,1.33,.085],[.36,1.39,.105],[.48,1.32,.08]])it(n,i,[s,r,0],[a,a*1.1,.065]);n.add(R.cone(.1,.24,14),G.orange,{p:[.67,1.06,0],r:[0,0,-et/2-.1]}),it(n,i,[.55,.92,0],[.065,.12,.06]);for(let s of[-1,1]){Ri(n,.46,1.14,s*.205,.075,s>0?.4:et-.4),it(n,e,[-.08,.62,s*.33],[.3,.2,.09],[0,0,-.12]);for(let r of[0,1])it(n,e,[-.3,.57-r*.09,s*.32],[.17,.06,.07],[0,0,-.25]);jt(n,[.02,.32,s*.14],[.04,.05,s*.14],.045,G.orange);for(let r of[-.5,0,.5])sn(n,[.04,.045,s*.14],[.04+Math.cos(r)*.2,.035,s*.14+Math.sin(r)*.16],.032,G.orange)}return te(n,-.45)}function Iv(){let n=new Et,t=16162990,e=14710154,i=11027804;it(n,t,[-.22,.55,0],[.62,.45,.44]),it(n,t,[.32,.72,.02],[.42,.4,.4]),Cn(n,[.68,.64,.05],[0,et/2,0],r=>{r.add(R.cyl(.19,.2,.2,24),e,{r:[et/2,0,0],s:[1,1,.82]});for(let a of[-.07,.07])it(r,i,[a,0,.11],[.038,.062,.025])});for(let r of[-1,1]){Ri(n,.65,.86,.02+r*.19,.075,r>0?.75:et-.75),Cn(n,[.32,1.03,r*.25],[r*.55,et/2,0],a=>{a.add(Kr(.27,.3),t),a.add(Kr(.14,.18,.04),e,{p:[0,.04,.085]})});for(let a of[-.55,.18])sn(n,[a,.35,r*.24],[a,.09,r*.25],.11,t),n.add(R.cyl(.11,.115,.08,14),i,{p:[a,.05,r*.25]})}let s=[];for(let r=0;r<=20;r++){let a=r/20,o=a*et*3.4;s.push([-.82-a*.2,.7+Math.sin(o)*.12+a*.06,Math.cos(o)*.11])}return n.add(R.tube(s,.035,48),e),te(n,-.6)}function Pv(){let n=new Et,t=11036730,e=6108704,i=15981748;it(n,t,[0,.45,-.08],[.37,.47,.35]),it(n,i,[0,.45,.18],[.22,.32,.12]);for(let s of[-1,1])sn(n,[s*.16,.45,.22],[s*.17,.07,.33],.1,t),it(n,i,[s*.17,.065,.39],[.13,.08,.14]),it(n,t,[s*.33,.2,-.02],[.18,.21,.27]),it(n,e,[s*.53,1.02,.03],[.15,.37,.12],[0,0,s*.28]),Ri(n,s*.18,1.19,.46,.095,s*.25),it(n,e,[s*.19,1.33,.43],[.09,.028,.04],[0,0,s*.2]);return it(n,t,[0,1.13,.1],[.46,.42,.4]),it(n,i,[0,.97,.45],[.25,.18,.24]),it(n,ye,[0,1.07,.685],[.105,.072,.06]),jt(n,[0,1.03,.69],[0,.93,.685],.014,ye),it(n,15229038,[0,.82,.58],[.09,.14,.05],[-.25,0,0]),it(n,G.red,[0,.77,.08],[.31,.065,.31]),it(n,G.yellow,[0,.69,.39],[.075,.075,.04]),sn(n,[.2,.25,-.35],[.62,.62,-.3],.1,t,.055),te(n,-.22)}function Lv(){let n=new Et;n.add(new De(.6,26,10,0,et*2,0,et/2),14826286,{p:[0,.25,-.1],s:[1,.85,1.1]}),it(n,ye,[0,.26,-.1],[.56,.09,.62]);let e=(s,r)=>.25+.51*Math.sqrt(Math.max(0,1-(s/.6)**2-((r+.1)/.66)**2)),i=[];for(let s=0;s<=10;s++){let r=-.76+s*.13;i.push([0,e(0,r)+.005,r])}n.add(R.tube(i,.022,18,!1,6),ye);for(let s of[-1,1])for(let[r,a,o]of[[.26,.2,.11],[.4,-.18,.12],[.2,-.46,.11]]){let l=new L(r/.36,(e(r,a)-.25)/.2601,(a+.1)/.4356).normalize();l.x*=s;let c=new Ge().setFromUnitVectors(Ap,l),h=new ee().compose(Yi([s*r,e(r,a),a]),c,Yi([1,1,1]));n.add(Un(o),ye,{s:[1,.22,1],m:h})}it(n,ye,[0,.42,.55],[.34,.28,.24]);for(let s of[-1,1]){it(n,G.white,[s*.14,.49,.755],[.11,.125,.05],[0,s*.3,0]),Ri(n,s*.135,.48,.8,.075,s*.3),n.add(R.tube([[s*.12,.65,.57],[s*.2,.92,.62],[s*.36,1,.68]],.025,14),ye),n.add(Un(.06),ye,{p:[s*.36,1,.68]});for(let[r,a]of[[.25,.25],[-.1,0],[-.45,-.22]])sn(n,[s*.45,.25,r],[s*.73,.2,r+a*.6],.045,ye),sn(n,[s*.73,.2,r+a*.6],[s*.84,.035,r+a],.04,ye)}return n.add(pe(.09,.018,12,et),G.white,{p:[0,.35,.79],r:[0,0,et]}),te(n,-.3,.3)}function Dv(){let n=new Et,t=15254116,e=12819010;n.add(R.lathe([[.01,.09],[.45,.1],[.8,.04],[1,.07],[1.02,.11],[.98,.13],[.78,.11],[.47,.17],[.45,.45],[.38,.6],[.22,.68],[.001,.7]],36),t);for(let[i,s]of[[.99,.125],[.82,.11],[.64,.14]])n.add(pe(i,.016,40),e,{p:[0,s,0],r:[et/2,0,0]});n.add(pe(.34,.014,32),e,{p:[0,.632,0],r:[et/2,0,0]}),n.add(R.cyl(.467,.485,.17,36),G.red,{p:[0,.265,0]});for(let i of[-1,1])it(n,G.red,[i*.14,.27,.5],[.14,.085,.045],[0,0,i*.3]),n.add(R.slab([[-.05,0],[.05,0],[.08,-.25],[0,-.19],[-.08,-.25]],.035),G.red,{p:[i*.07,.25,.53],r:[-.75,0,i*.35]});return it(n,11875626,[0,.27,.525],[.06,.07,.04]),te(n,0,.12)}function Nv(){let n=new Et,t=3114704,e=2056092,i=G.yellow;n.add(R.rbox(.9,1.05,.46,.2),t,{p:[0,.54,0]}),n.add(R.rbox(.68,.46,.22,.09),i,{p:[0,.34,.27]}),n.add(R.box(.56,.04,.02),ye,{p:[0,.47,.39]}),n.add(R.box(.05,.13,.04),G.metal,{p:[.19,.41,.405]}),n.add(pe(.36,.022,24,et),ye,{p:[0,.72,.24],s:[1,.55,1]}),n.add(R.box(.05,.14,.04),G.metal,{p:[-.24,.81,.265]}),n.add(pe(.17,.055,16,et),e,{p:[0,1.06,-.04]});for(let s of[-1,1])n.add(R.rbox(.18,.42,.3,.07),e,{p:[s*.5,.31,0]}),n.add(R.tube([[s*.3,1.02,-.2],[s*.56,.88,-.22],[s*.62,.55,-.18],[s*.45,.14,-.2]],.065,20),e);return te(n,-.45)}function Uv(){let n=new Et,t=4870232,e=11187388;n.add(R.lathe([[.001,0],[.56,0],[.7,.2],[.65,.21],[.54,.07],[.001,.07]],40),t),n.add(pe(.675,.032,40),e,{p:[0,.21,0],r:[et/2,0,0]});let i=[];for(let s=0;s<32;s++){let r=s/32*et*2,a=.33+.055*Math.sin(r*4+.6)+.025*Math.sin(r*3);i.push([Math.cos(r)*a,Math.sin(r)*a])}return n.add(R.slab(i,.03,.012),G.white,{p:[0,.095,0],r:[-et/2,0,0]}),it(n,16757278,[.02,.12,.02],[.165,.12,.165]),it(n,16777215,[-.035,.228,.06],[.04,.015,.03]),jt(n,[.64,.15,0],[.86,.2,0],.055,e),sn(n,[.86,.2,0],[1.46,.32,0],.085,9064232,.1),n.add(pe(.045,.018,12),e,{p:[1.42,.405,0],r:[et/2,0,0]}),te(n,-.45,.6)}function Fv(){let n=new Et,t=16245678,e=15125644,i=9424868,s=7319111,r=.56,a=.38,o=Math.sin(a)*r/2;[-1,0,1].forEach(h=>{Cn(n,[h*r*(1+Math.cos(a))/2,.6,h?o:0],[0,-h*a,0],f=>{f.add(R.box(r+.01,1.15,.05),h?e:t),f.add(R.box(r-(h?.07:0),1,.02),i,{p:[-h*.02,0,.03]});let u=(d,p,_)=>f.add(R.slab(d,.02),p,{p:[0,0,_]});h===-1&&u([[-.19,.4],[.08,.44],[.2,.24],[.05,.1],[.14,-.06],[-.04,-.14],[-.2,.06]],s,.048),h===0&&u([[-.2,-.16],[.04,-.08],[.2,-.2],[.18,-.42],[-.06,-.45],[-.22,-.34]],s,.048),h===1&&u([[-.12,.34],[.14,.4],[.2,.14],[.06,-.02],[-.16,.1]],s,.048)})});let l=[[-.6,.62],[-.48,.45],[-.3,.34],[-.14,.4],[0,.55],[.13,.71],[.3,.8],[.46,.74]],c=h=>Math.max(0,(Math.abs(h)-r/2)*Math.tan(a))+.08;for(let h=0;h<l.length-1;h++){let f=l[h],u=l[h+1],d=p=>{let _=f[0]+(u[0]-f[0])*p;return[_,f[1]+(u[1]-f[1])*p,c(_)]};jt(n,d(.15),d(.7),.022,7027228)}for(let h of[et/4,-et/4])n.add(R.box(.3,.075,.03),G.red,{p:[.6,.77,c(.6)+.025],r:[0,-a,h]});return it(n,G.orange,[-.61,.63,c(-.61)],[.06,.06,.03]),te(n,0,-.18)}function Ov(){let n=new Et,t=3124894,e=12577525,i=[[-1,.25],[1,.25],[1.03,.6],[.82,.72],[.55,1.14],[.4,1.2],[-.92,1.2],[-1.02,1.05]];n.add(R.slab(i,.72,.07),t);for(let s of[-1,1]){let r=s*.435;n.add(R.slab([[.28,.75],[.74,.75],[.5,1.11],[.28,1.11]],.025),e,{p:[0,0,r]});for(let a of[-.2,-.68])n.add(R.rbox(.4,.36,.03,.012),e,{p:[a,.93,r]});n.add(R.box(1.95,.08,.025),G.white,{p:[0,.58,r]}),n.add(R.box(.025,.42,.02),2060134,{p:[.22,.48,r+s*.012]}),n.add(R.box(.14,.04,.03),ye,{p:[.08,.68,r+s*.01]});for(let a of[-.62,.62])Gc(n,a,.25,s*.43,.25);it(n,16773280,[1.07,.46,s*.26],[.05,.09,.11]),it(n,G.red,[-1.07,.55,s*.29],[.035,.1,.07])}return n.add(R.box(.03,.42,.62),e,{p:[.75,.96,0],r:[0,0,.58]}),n.add(R.rbox(.16,.14,.88,.04),G.metal,{p:[1.02,.29,0]}),n.add(R.rbox(.16,.14,.88,.04),G.metal,{p:[-1.02,.29,0]}),te(n,-.45)}function Bv(){let n=new Et,t=9322344,e=6957644,i=16226860,s=[[.001,-.75],[.07,-.7],[.2,-.52],[.31,-.2],[.33,.12],[.27,.42],[.14,.62],[.04,.75],[.001,.77]],r=(a,o,l=1)=>{Cn(n,a,o,c=>{c.add(R.lathe(s,20),t,{s:l});for(let[h,f,u]of[[-.3,.3,.295],[.15,-.5,.33],[.4,.8,.275],[-.05,1.2,.33]])it(c,e,[Math.sin(f)*u*l,h*l,Math.cos(f)*u*l],[.07*l,.02*l,.035*l],[0,f,0])})};return r([-.05,.62,-.28],[0,0,et/2-.25]),r([-.3,.3,.18],[0,.3,et/2+.05]),Cn(n,[.55,.34,.36],[0,-1.05,.12],a=>{a.add(R.lathe([[.001,-.55],[.1,-.5],[.24,-.32],[.32,0]],24),t,{r:[0,0,-et/2]}),Cn(a,[0,0,0],[0,0,0],o=>{o.add(R.cyl(.32,.32,.04,28),t,{r:[0,0,et/2]}),o.add(R.cyl(.27,.27,.04,28),i,{p:[.02,0,0],r:[0,0,et/2]}),o.add(pe(.15,.016,24),16761690,{p:[.043,0,0],r:[0,et/2,0]})})}),sn(n,[.66,.77,-.45],[.92,.85,-.45],.04,e,.025),te(n,-.15,.12)}function kv(){let n=new Et,t=11036719,e=8210976;n.add(R.rbox(1.6,.18,.95,.04),t,{p:[0,.3,0]}),n.add(R.rbox(1.52,.2,.87,.08),G.white,{p:[.01,.47,0]}),n.add(R.rbox(1,.16,.97,.07),G.red,{p:[.29,.56,0]}),n.add(R.rbox(.17,.19,.99,.06),G.cream,{p:[-.21,.57,0]});for(let i of[.08,.42,.72])n.add(R.box(.08,.02,.95),G.yellow,{p:[i,.645,0]});n.add(R.rbox(.36,.19,.66,.09),9358832,{p:[-.53,.66,0],r:[0,0,.14]});for(let i of[-.47,.47])n.add(R.rbox(.14,1.04,.14,.04),e,{p:[-.84,.52,i]}),n.add(Un(.095),t,{p:[-.84,1.08,i]}),n.add(R.rbox(.14,.66,.14,.04),e,{p:[.82,.33,i]}),n.add(Un(.085),t,{p:[.82,.69,i]});return n.add(R.rbox(.09,.56,.86,.03),t,{p:[-.84,.66,0]}),n.add(R.rbox(.09,.28,.86,.03),t,{p:[.82,.36,0]}),te(n,-.6)}function zv(){let n=new Et,t=2388944,e=1460876;n.add(R.cone(.035,.11,14),ye,{p:[0,.055,0],r:[et,0,0]}),n.add(R.cyl(.13,.035,.27,24),G.metal,{p:[0,.245,0]}),n.add(R.cyl(.14,.14,.34,24),e,{p:[0,.55,0]});for(let s of[.46,.55,.64])n.add(pe(.14,.016,24),ye,{p:[0,s,0],r:[et/2,0,0]});n.add(R.cyl(.13,.13,.86,24),t,{p:[0,1.13,0]}),n.add(R.cyl(.15,.15,.4,24),e,{p:[0,1.75,0]}),n.add(R.cyl(.152,.152,.06,24),G.metal,{p:[0,1.57,0]}),n.add(R.cyl(.07,.07,.17,16),G.metal,{p:[0,2.02,0]}),n.add(R.rbox(.09,.1,.14,.025),e,{p:[.15,1.9,0]}),n.add(R.rbox(.065,.68,.1,.022),e,{p:[.22,1.6,0]}),n.add(Un(.05),e,{p:[.2,1.3,0]});let i=n.geometry();return i.rotateZ(-.75),n.parts=[i],te(n)}function Hv(){let n=new Et,t=10116908,e=14702639,i=16775920,s=.6,r=.78;return Cn(n,[.25,1.25,0],[.38,0,-.25],o=>{o.add(pe(s,.055,40),e,{r:[et/2,0,0]});let l=(f,u)=>{let d=s*Math.cos(f*et/2*.86);return[Math.cos(u)*d,-r*Math.sin(f*et/2),Math.sin(u)*d]},c=12,h=4;for(let f=0;f<h;f++)for(let u=0;u<c;u++){let d=u/c*et*2,p=f/h,_=(f+1)/h,g=et/c;jt(o,l(p,d+f*g),l(_,d+(f+1)*g),.019,i,.019,5),jt(o,l(p,d+f*g),l(_,d+(f-1)*g),.019,i,.019,5)}for(let f=0;f<c;f++){let u=et/c*h,d=f/c*et*2+u,p=d+et*2/c;jt(o,l(1,d),l(1,p),.019,i,.019,5)}}),sn(n,[-.3,1.1,.02],[-1.05,.1,.25],.07,t,.065),sn(n,[-.87,.34,.195],[-1.08,.06,.26],.095,3114704),te(n)}function Gv(){let n=new Et,t=9067052,e=16777215,i=[0,1,0],s=8,r=(o,l,c=0)=>{let h=o/s*et*2+et/8;return[i[0]+Math.cos(h)*l,i[1]+Math.sin(h)*l,c]};n.add(R.cyl(.92,.92,.04,s),3428459,{p:[0,1,-.08],r:[et/2,0,0],s:1});for(let o=0;o<s;o++){jt(n,i,r(o,.94),.018,e,.018,6);for(let f of[.28,.5,.72]){let u=r(o,f),d=r(o+1,f),p=[(u[0]+d[0])/2*.92,1+((u[1]+d[1])/2-1)*.92,0];jt(n,u,p,.018,e,.018,6),jt(n,p,d,.018,e,.018,6)}let l=r(o,.98),c=r(o+1,.98),h=[(c[0]-l[0])*.1,(c[1]-l[1])*.1];jt(n,[l[0]-h[0],l[1]-h[1],o%2*.03],[c[0]+h[0],c[1]+h[1],o%2*.03],.055,t),o%3===0&&it(n,G.leaf,[l[0]*1.08,1+(l[1]-1)*1.08,.06],[.14,.07,.03],[0,0,o/s*et*2+.9])}let a=[.12,.82,.12];jt(n,[a[0],1.7,.03],[a[0],a[1],.1],.015,e),it(n,3877450,a,[.18,.17,.13]);for(let o of[-1,1]){Ri(n,a[0]+o*.065,a[1]+.02,a[2]+.125,.05),it(n,G.white,[a[0]+o*.065,a[1]+.02,a[2]+.11],[.062,.07,.03]);for(let[l,c]of[[.09,.22],[.03,.07],[-.04,-.09],[-.1,-.23]]){let h=[a[0]+o*.27,a[1]+l+(c>0?.09:.02),a[2]];sn(n,[a[0]+o*.12,a[1]+l,a[2]],h,.022,ye),sn(n,h,[a[0]+o*.36,a[1]+c,a[2]],.022,ye)}}return te(n)}function Vv(){let n=new Et,t=G.skin,e=3108800,i=2051984,s=new ni([[-.22,1.34,0],[-.07,1.1,0],[.04,.83,0],[0,.58,0],[-.09,.36,0],[-.11,.2,0]].map(Yi)),r=[.23,.2,.155,.17,.115,.125],a=30,o=16,l=new cs(s,a,1,o),c=l.attributes.position,h=new L;for(let f=0;f<=a;f++){let u=s.getPointAt(f/a),d=f/a*5,p=Math.min(4,d|0),_=r[p]+(r[p+1]-r[p])*(d-p);for(let g=0;g<=o;g++){let x=f*(o+1)+g;h.fromBufferAttribute(c,x).sub(u).multiplyScalar(_).add(u),c.setXYZ(x,h.x,h.y,h.z)}}l.computeVertexNormals(),n.add(l,t),it(n,t,[.1,.13,0],[.36,.13,.18]),it(n,t,[-.13,.17,0],[.14,.17,.14]);for(let f=0;f<4;f++)it(n,t,[.5-f*.05,.1-f*.008,.15-f*.1],[.095-f*.009,.085-f*.007,.052]);return jt(n,[-.32,1.5,0],[-.11,1.18,0],.29,e,.26,20),jt(n,[-.125,1.2,0],[-.085,1.14,0],.278,i,.278,20),n.add(Un(.29),e,{p:[-.32,1.5,0]}),te(n,-.4)}function Wv(n,t,e,i){for(let[s,r]of i)for(let[a,o,l]of[[.16,0,e],[.115,.075,t]]){let c=s.map(h=>[h[0],h[1],o]);if(n.add(R.tube(c,a,r?32:28,r,12),l),!r)for(let h of[c[0],c[c.length-1]])n.add(Un(a,.14),l,{p:h})}}function Xv(){let n=new Et;return Wv(n,16763436,14711580,[[[[-.82,1.15],[-.65,1.3],[-.53,1.42]],!1],[[[-.53,1.42],[-.53,1],[-.53,.6],[-.53,.18]],!1],[[[.3,1.42],[.58,1.22],[.66,.8],[.58,.38],[.3,.18],[.02,.38],[-.06,.8],[.02,1.22]],!0]]),te(n,-.2)}function qv(){let n=new Et,t=16251388,e=G.red,i=2842506;n.add(R.lathe([[.001,-1.1],[.09,-1.05],[.2,-.65],[.26,-.2],[.26,.55],[.22,.82],[.13,.99],[.001,1.06]],28),t,{r:[0,0,-et/2]});for(let s=-.45;s<.55;s+=.19)for(let r of[-1,1])it(n,i,[s,.08,r*.252],[.055,.065,.025]);it(n,i,[.8,.13,0],[.13,.085,.2],[0,0,-.35]);for(let s of[-1,1]){let r=(a,o,l)=>n.add(R.slab(a.map(c=>[c[0],c[1]*s]),.06,.015),o,{p:[0,l,0],r:[et/2,0,0]});r([[.35,.18],[-.35,1.2],[-.62,1.2],[-.25,.18]],e,-.07),r([[-.68,.1],[-1,.56],[-1.14,.56],[-1,.1]],e,.06),jt(n,[-.2,-.22,s*.52],[.2,-.22,s*.52],.12,G.metal,.13,18),it(n,ye,[.205,-.22,s*.52],[.02,.095,.095])}return n.add(R.slab([[-.62,.15],[-.98,.78],[-1.2,.78],[-1.06,.1]],.07,.015),e),n.add(R.box(1.55,.04,.53),4163781,{p:[-.02,-.04,0]}),te(n,-.6,.22)}function Yv(){let n=new Et,t=14233919,e=10231088;n.add(R.slab([[-.85,.12],[-.4,.2],[0,.17],[.4,.2],[.85,.12],[.5,-.22],[0,-.33],[-.5,-.22]],.1),7148834),n.add(R.slab([[-.62,.14],[0,.11],[.62,.14],[.5,-.03],[-.5,-.03]],.06),G.white,{p:[0,0,.08]});for(let s of[-.3,0,.3])n.add(R.box(.016,.13,.02),13616316,{p:[s,.055,.115]});let i=(s,r,a,o)=>{let l=new ni(s.map(p=>Yi([p[0],p[1],o]))),c=36,h=12,f=new cs(l,c,r,h),u=f.attributes.position,d=new L;for(let p=0;p<=c;p++){let _=l.getPointAt(p/c),g=.3+.7*Math.pow(Math.sin(et*(.04+.92*p/c)),.6);for(let x=0;x<=h;x++){let M=p*(h+1)+x;d.fromBufferAttribute(u,M).sub(_).multiplyScalar(g).add(_),u.setXYZ(M,d.x,d.y,d.z)}}f.computeVertexNormals(),n.add(f,a);for(let p of[0,1])it(n,a,l.getPoint(p).toArray(),[r*.45,r*.45,r*.45])};i([[-.9,.17],[-.6,.3],[-.27,.4],[0,.26],[.27,.4],[.6,.3],[.9,.17]],.16,t,.09),i([[-.88,.12],[-.55,-.2],[0,-.38],[.55,-.2],[.88,.12]],.22,t,.08);for(let s of[-1,1])it(n,e,[s*.93,.19,.08],[.06,.05,.05]);return it(n,16755120,[-.24,-.39,.255],[.14,.05,.025],[0,0,-.1]),it(n,16755120,[-.33,.42,.23],[.09,.033,.02],[0,0,.3]),te(n)}function Zv(){let n=new Et,t=15021359;n.add(R.cone(.055,.62,16),G.metal,{p:[0,.31,0],r:[et,0,0]}),n.add(R.cyl(.055,.055,.3,16),G.metal,{p:[0,.76,0]}),n.add(R.lathe([[.001,.86],[.28,.87],[.3,.93],[.26,.98],[.14,1.04],[.13,1.18],[.2,1.27],[.001,1.28]],28),t),n.add(Un(.36),t,{p:[0,1.52,0]}),it(n,16777215,[-.13,1.65,.3],[.08,.1,.04],[-.35,-.4,0]);let e=n.geometry();return e.rotateZ(-.6),e.rotateX(.2),n.parts=[e],te(n)}function $v(){let n=new Et,t=12174283,e=8819356,i=3112912;n.add(R.cyl(.52,.52,.84,36),t,{p:[0,.42,0]});for(let a of[.03,.1,.74,.81])n.add(pe(.525,.024,36),e,{p:[0,a,0],r:[et/2,0,0]});n.add(R.cyl(.535,.535,.55,36),i,{p:[0,.42,0]}),n.add(pe(.51,.028,36),G.white,{p:[0,.845,0],r:[et/2,0,0]}),n.add(R.cyl(.48,.48,.02,36),5661292,{p:[0,.845,0]});let s=[];for(let a=0;a<=20;a++){let o=a/20*et*2;s.push([.07+Math.cos(o)*.25,Math.sin(o)*.15])}let r=(a,o,l)=>{let c=R.slab(a,.02),h=c.attributes.position;for(let f=0;f<h.count;f++){let u=h.getX(f)/.535,d=l+h.getZ(f);h.setXYZ(f,Math.sin(u)*d,h.getY(f)+.42,Math.cos(u)*d)}c.computeVertexNormals(),n.add(c,o)};for(let a=-.18;a<.32;a+=.05){let o=l=>.16*Math.sqrt(Math.max(0,1-((l-.07)/.25)**2));r([[a,-o(a)],[a+.051,-o(a+.051)],[a+.051,o(a+.051)],[a,o(a)]],16767050,.552)}for(let a=-.32;a<-.14;a+=.045){let o=l=>.025+(-.14-l)*.75;r([[a,-o(a)],[a+.046,-o(a+.046)],[a+.046,o(a+.046)],[a,o(a)]],16767050,.552)}return it(n,ye,[.35,.46,.47],[.035,.04,.025],[0,.6,0]),Cn(n,[0,.86,-.49],[-.35,0,0],a=>{a.add(R.cyl(.49,.49,.045,36),t,{p:[0,.47,0],r:[et/2,0,0]});for(let o of[.44,.28])a.add(pe(o,.02,32),e,{p:[0,.47,.035]});a.add(pe(.09,.028,16),e,{p:[0,.75,.06]})}),te(n,-.12)}function Jv(){let n=new Et,t=4168266,e=2846262,i=5223514,s=new yi(.64,.5,1.2,4,1,!1,et/4);n.add(s,t,{p:[0,.74,0],flat:!0}),n.add(R.rbox(1.02,.12,1.02,.04),e,{p:[0,1.34,0]}),n.add(R.box(.8,.05,.8),ye,{p:[0,1.4,0]}),Cn(n,[0,1.45,-.5],[-.3,0,0],r=>{r.add(R.rbox(1.06,.13,1.08,.05),i,{p:[0,.03,.53]}),r.add(R.rbox(.76,.08,.76,.03),t,{p:[0,.12,.54]}),r.add(R.rbox(.45,.08,.09,.03),e,{p:[0,.02,1.11]})});for(let r of[-.27,0,.27])jt(n,[r*.85,.24,.375],[r,1.18,.455],.04,e);for(let r of[-1,1])Gc(n,r*.42,.18,-.36,.18);return n.add(R.rbox(.56,.09,.12,.03),e,{p:[0,1.36,-.6]}),te(n,-.45)}function Kv(){let n=new Et,t=14701626,e=11023394,i=9081498;n.add(R.lathe([[.001,0],[.56,0],[.66,.07],[.7,.2],[.7,.7],[.001,.7]],36),t),n.add(pe(.7,.042,40),G.metal,{p:[0,.7,0],r:[et/2,0,0]}),n.add(R.lathe([[.72,.73],[.7,.78],[.5,.9],[.22,.97],[.001,.98]],36),t),n.add(pe(.715,.028,40),i,{p:[0,.755,0],r:[et/2,0,0]}),n.add(R.cyl(.07,.1,.11,16),ye,{p:[0,1.01,0]}),it(n,ye,[0,1.11,0],[.17,.09,.17]);for(let s of[-1,1])n.add(pe(.17,.06,18,et),ye,{p:[s*.69,.52,0],r:[et/2,0,-s*et/2]});for(let s of[.18,.27])n.add(pe(.705,.02,40),e,{p:[0,s,0],r:[et/2,0,0]});return te(n,-.12)}function Qv(){let n=new Et,t=9065512,e=6371610,i=15781002,s=12157504;jt(n,[-.8,.4,0],[.8,.4,0],.4,t,.4,24);for(let r of[-1,1]){jt(n,[r*.79,.4,0],[r*.83,.4,0],.355,i,.355,28);for(let a of[.26,.16,.06])n.add(pe(a,.018,28),s,{p:[r*.833,.4,0],r:[0,et/2,0]})}for(let r=0;r<9;r++){let a=r/9*et*2+.2,o=.4+Math.sin(a)*.395,l=Math.cos(a)*.395,c=(r*4%9-4)*.07;jt(n,[c-.33,o,l],[c+.33,o,l],.028,e)}jt(n,[-.15,.7,0],[-.28,.98,.08],.11,t,.09,14),jt(n,[-.278,.975,.078],[-.29,1,.085],.075,i,.075,14),jt(n,[.3,.75,.05],[.52,1.05,.12],.03,e);for(let[r,a,o]of[[.66,1.1,.25],[.44,1.15,1.9]])it(n,G.leaf,[r,a,.13],[.18,.09,.035],[0,0,o]);return te(n,-.65)}function jv(){let n=new Et,t=11561514,e=2829104,i=2771562,s=[[-.95,.12,0],[-.45,.68,0],[.05,1.18,0],[.45,1.45,0],[.8,1.52,0],[1.02,1.36,0]],r=[.055,.048,.04,.034,.03];for(let a=0;a<s.length-1;a++)sn(n,s[a],s[a+1],r[a],t);return sn(n,[-1.02,.04,0],[-.68,.42,0],.085,e),jt(n,[-.48,.64,0],[-.34,.51,0],.035,e),n.add(R.cyl(.2,.2,.14,24),G.red,{p:[-.29,.45,.02],r:[et/2,0,0]}),n.add(R.cyl(.11,.11,.17,18),G.metal,{p:[-.29,.45,.02],r:[et/2,0,0]}),sn(n,[-.29,.45,.13],[-.14,.33,.14],.028,e),n.add(Un(.055),e,{p:[-.14,.33,.15]}),jt(n,[1.02,1.36,0],[1.02,.36,0],.016,i),it(n,G.red,[1.02,.74,0],[.13,.15,.13]),it(n,G.white,[1.02,.66,0],[.133,.09,.133]),n.add(pe(.11,.028,18,et*1.35),5661292,{p:[.91,.26,0],r:[0,0,et*.82]}),jt(n,[1.02,.37,0],[1.02,.25,0],.028,5661292),te(n)}function tM(){let n=new Et,t=[16050898,14865328,16775398];jt(n,[0,.62,0],[0,2.1,0],.055,3114704),n.add(Un(.075),2056090,{p:[0,2.1,0]}),jt(n,[0,.5,0],[0,.72,0],.13,G.red,.09),jt(n,[-.24,.52,0],[.24,.52,0],.1,G.red);for(let e=0;e<2;e++)for(let i=0;i<9;i++){let s=(i-4)/4,r=e?.1:-.08;n.add(R.tube([[s*.24,.52,r*.6],[s*.4,.4,r*1.8],[s*.52,.16,r*2.2],[s*.62+.03*(i%2),.03,r*2.6]],.062,8,!1,6),t[(i+e)%3])}return te(n,.35)}function eM(){let n=new Et,t=16766514,e=16226846;n.add(R.cyl(.58,.58,.24,40),t,{r:[et/2,0,0]}),it(n,t,[0,0,.09],[.55,.55,.16]);for(let i=0;i<10;i++){let s=i/10*et*2+et/2;n.add(R.slab([[-.14,0],[.14,0],[.025,.34],[-.025,.34]],.1,.035),e,{p:[Math.cos(s)*.68,Math.sin(s)*.68,0],r:[0,0,s-et/2]})}for(let i of[-1,1])Ri(n,i*.19,.11,.235,.085,i*.15),it(n,16218218,[i*.33,-.09,.2],[.09,.06,.04],[0,i*.5,0]);return n.add(pe(.19,.033,20,et),9059094,{p:[0,-.07,.25],r:[.2,0,et]}),te(n)}function nM(){let n=new Et,t=16761631,e=12577525;n.add(R.rbox(2.2,.92,.82,.13),t,{p:[0,.75,0]}),n.add(R.rbox(.42,.45,.8,.09),t,{p:[1.2,.52,0]}),n.add(R.rbox(1.9,.12,.7,.05),G.white,{p:[-.05,1.23,0]});for(let i of[-1,1]){let s=i*.415;for(let r of[-.84,-.46,-.08,.3])n.add(R.rbox(.3,.32,.03,.012),e,{p:[r,.93,s]});n.add(R.rbox(.3,.72,.03,.012),e,{p:[.77,.74,s]}),n.add(R.box(.025,.72,.025),ye,{p:[.77,.74,s+i*.018]});for(let r of[.66,.48])n.add(R.box(1.65,.05,.025),ye,{p:[-.27,r,s]});for(let r of[-.65,.8])Gc(n,r,.27,i*.42,.27);it(n,16774320,[1.41,.52,i*.24],[.035,.08,.09]),it(n,G.red,[-1.1,.55,i*.27],[.03,.09,.07])}return n.add(R.box(.03,.4,.64),e,{p:[1.105,.94,0]}),n.add(R.rbox(.14,.13,.86,.04),ye,{p:[1.39,.31,0]}),n.add(R.rbox(.14,.13,.86,.04),ye,{p:[-1.11,.31,0]}),te(n,-.45)}function iM(){let n=new Et,t=3119064,e=G.white;n.add(R.lathe([[.001,0],[.4,0],[.47,.06],[.52,1],[.49,1.04],[.45,1],[.42,.8],[.001,.8]],36),t),n.add(pe(.485,.035,36),e,{p:[0,1.015,0],r:[et/2,0,0]}),n.add(R.cyl(.445,.445,.05,36),9062946,{p:[0,.905,0]}),n.add(pe(.3,.085,24,et*1.15),t,{p:[.5,.54,0],r:[0,0,-et*.575]});for(let i of[-1,1])it(n,e,[i*.085,.57,.49],[.11,.11,.035]);return n.add(R.slab([[-.19,.545],[.19,.545],[0,.32]],.05),e,{p:[0,0,.482]}),te(n,-.15,.2)}function sM(){let n=new Et,t=G.bamboo,e=G.bambooDark,i=12947260,s=10119720;for(let r of[-.6,.6])for(let a of[-.42,.42])jt(n,[r,0,a],[r,.6,a],.065,e);n.add(R.box(1.5,.12,1.1),e,{p:[0,.6,0]}),n.add(R.box(1.28,.64,.86),t,{p:[0,.98,-.02]});for(let r=-.62;r<=.63;r+=.155)jt(n,[r,.67,.42],[r,1.3,.42],.035,G.bambooLight);n.add(R.box(.36,.52,.06),4860948,{p:[-.05,.92,.45]}),n.add(R.box(.24,.22,.05),4860948,{p:[.41,1.05,.45]});for(let r of[-1,1])Cn(n,[0,1.92,0],[r*.78,0,0],a=>{a.add(R.box(1.66,.11,.92),i,{p:[0,0,r*.45]});for(let[o,l]of[[.34,s],[.62,s],[.9,s]])a.add(R.box(1.7,.05,.09),l,{p:[0,.065,r*o]});for(let o=-.76;o<.8;o+=.19)a.add(R.cone(.085,.17,6),s,{p:[o,0,r*.97],r:[r*et/2,0,0]})});for(let r of[-.6,.6])n.add(R.slab([[-.45,0],[.45,0],[0,.56]],.06),t,{p:[r,1.3,-.01],r:[0,et/2,0]});jt(n,[-.88,1.94,0],[.88,1.94,0],.07,s);for(let r of[-.27,.17])jt(n,[r,0,.95],[r,.7,.54],.042,G.bambooLight);for(let r=1;r<=4;r++){let a=r/4.6;jt(n,[-.27,.7*a,.95-.41*a],[.17,.7*a,.95-.41*a],.035,G.bambooLight)}return te(n,-.45)}function rM(){let n=new Et,t=14659686,e=11961404,i=11555375,s=a=>{let o=a/.75;return Math.abs(o)>=1?.001:.36*Math.sqrt(1-Math.pow(Math.abs(o),2.6))*(1-.25*Math.exp(-o*o*14))},r=[];for(let a=0;a<=28;a++){let o=-.75*Math.cos(a/28*et);r.push([Math.max(.001,s(o)),o])}return Cn(n,[-.3,.75,-.12],[0,0,-.55],a=>{a.add(R.lathe(r,20),t);for(let o of[-.55,-.38,-.2,0,.2,.38,.55])a.add(pe(s(o),.015,20),e,{p:[0,o,0],r:[et/2,0,0]});for(let o=0;o<8;o++){let l=o/8*et*2,c=[];for(let h=-.72;h<=.73;h+=.12)c.push([Math.sin(l)*s(h),h,Math.cos(l)*s(h)]);a.add(R.tube(c,.015,14,!1,4),e)}}),Cn(n,[.33,.3,.34],[-.45,0,1.15],a=>{let o=new Gi(r.map(l=>new st(l[0],l[1])),20,et/2,et);a.add(o,t,{s:[1,1,.75]}),a.add(R.slab(r.map(l=>[l[0],l[1]]).concat(r.slice().reverse().map(l=>[-l[0],l[1]])),.03),16178340);for(let l of[-.33,.33])it(a,i,[0,l,.07],[.215,.29,.17]);for(let l of[-.33,.33])it(a,14715490,[-.07,l+.08,.232],[.035,.08,.015])}),te(n)}function aM(){let n=new Et,t=8014892,e=6240288;for(let[i,s,r]of[[0,0,.7],[.55,.12,.45],[-.55,.1,.48],[.2,-.3,.45],[-.2,.32,.45]])it(n,t,[i,.02,s],[r,.07,r*.78]);for(let[i,s,r]of[[.05,0,.5],[.5,.14,.24],[-.5,.08,.27]])it(n,e,[i,.055,s],[r,.055,r*.7]);it(n,12159586,[-.15,.1,-.12],[.2,.02,.06],[0,.3,0]);for(let[i,s,r,a]of[[.2,.2,.1,.16],[.05,.16,-.05,.13],[-.35,.13,.15,.1],[.62,.34,0,.055],[-.62,.3,0,.05],[.35,.48,.05,.045],[-.2,.42,.1,.05]])it(n,t,[i,s,r],[a,a,a]);for(let i of[-1,1])it(n,4860440,[.45+i*.09,.09,.32],[.05,.04,.11],[0,.2,0]);return te(n)}function oM(){let n=new Et,t=12880456,e=16;for(let i=0;i<e;i++){let s=i/e*et*2;n.add(R.rbox(.3,.72,.09,.03),i%2?t:11367476,{p:[Math.cos(s)*.72,.36,Math.sin(s)*.72],r:[0,et/2-s,0]})}for(let i of[.16,.54])n.add(pe(.77,.035,34),G.metalDark,{p:[0,i,0],r:[et/2,0,0]});n.add(R.cyl(.68,.68,.04,30),7325405,{p:[0,.56,0]}),n.add(pe(.4,.018,28),15268863,{p:[.05,.585,0],r:[et/2,0,0]});for(let i of[-1,1])n.add(pe(.17,.045,18,et),9067052,{p:[i*.8,.66,0],r:[0,et/2,0]});for(let[i,s,r]of[[-.35,.3,.15],[-.18,.4,.11],[-.44,.12,.1],[.3,-.25,.12]])it(n,16777215,[i,.62,s],[r,r,r]);return te(n,0,.12)}function lM(){let n=new Et,t=15775290,e=G.white;n.add(R.lathe([[.001,0],[.42,0],[.55,.2],[.56,.5],[.4,.85],[.34,1.05],[.44,1.28],[.39,1.26],[.29,1.05],[.001,1]],32),t),n.add(R.cone(.17,.42,12),t,{p:[-.42,1.2,0],r:[0,0,.95],s:[1,1,.8]}),n.add(R.tube([[.36,1.15,0],[.75,1.12,0],[.86,.75,0],[.5,.38,0]],.075,18,!1,8),14259498),n.add(R.cyl(.32,.32,.03,24),9427178,{p:[0,1.1,0]});for(let i=0;i<9;i++){let s=i/9*et*2;it(n,i%2?e:15033916,[Math.cos(s)*.555,.38,Math.sin(s)*.555],[.07,.07,.07])}return te(n,.2,.12)}function cM(){let n=new Et,t=3843760,e=15660276;n.add(R.cyl(.36,.44,.09,24),t,{p:[0,.045,0]}),jt(n,[0,.05,0],[0,.85,0],.055,G.metal),n.add(R.capsule(.15,.22),t,{p:[0,1.25,-.16],r:[et/2,0,0]}),jt(n,[0,.8,0],[0,1.2,-.1],.08,t);for(let i=0;i<3;i++){let s=i*2.094+.5;n.add(R.ball(1,14),8376552,{p:[Math.cos(s)*.27,1.25+Math.sin(s)*.27,.1],s:[.27,.17,.03],r:[.25,0,s]})}n.add(pe(.6,.045,36),t,{p:[0,1.25,.12]}),n.add(pe(.36,.014,30),e,{p:[0,1.25,.2]});for(let i=0;i<12;i++){let s=i/12*et*2;jt(n,[Math.cos(s)*.1,1.25+Math.sin(s)*.1,.22],[Math.cos(s)*.59,1.25+Math.sin(s)*.59,.14],.014,e)}it(n,G.red,[0,1.25,.23],[.12,.12,.06]);for(let i=0;i<3;i++)it(n,[G.red,G.yellow,e][i],[(i-1)*.12,.1,.3],[.04,.03,.04]);return te(n,.25)}function hM(){let n=new Et;[13191482,15775290,3116943,16180930,13191482,16180930,3116943,15775290,13191482].forEach((e,i)=>n.add(R.box(.2,.05,1.15),e,{p:[(i-4)*.2,.03,0]}));for(let e=-1;e<=1;e++)n.add(R.box(.24,.03,.24),16180930,{p:[e*.5,.062,0],r:[0,et/4,0]}),n.add(R.box(.13,.03,.13),13191482,{p:[e*.5,.074,0],r:[0,et/4,0]});for(let e of[-1,1])for(let i=0;i<9;i++)n.add(R.cyl(.02,.026,.17,5),16180930,{p:[e*.97,.025,(i-4)*.13],r:[0,0,et/2]});return te(n)}function uM(){let n=new Et,t=3812392,e=14263401,i=16103498;it(n,t,[0,.45,-.04],[.42,.46,.38]),n.add(pe(.17,.05,18,et),i,{p:[0,.64,.33],r:[-.25,0,et]});for(let s of[-1,1])sn(n,[s*.28,.18,.12],[s*.36,.1,.42],.14,t,.13),it(n,e,[s*.37,.12,.54],[.09,.1,.03]),sn(n,[s*.36,.66,.06],[s*.46,.36,.28],.115,t,.1);it(n,t,[0,1.1,.04],[.42,.37,.36]),it(n,e,[0,1,.33],[.23,.17,.17]),it(n,ye,[0,1.07,.49],[.085,.06,.05]),n.add(R.tube([[-.08,.94,.47],[0,.91,.49],[.08,.94,.47]],.014,8,!1,5),ye);for(let s of[-1,1])it(n,t,[s*.33,1.38,0],[.13,.13,.07]),it(n,e,[s*.33,1.38,.05],[.075,.075,.04]),it(n,G.white,[s*.17,1.16,.335],[.085,.095,.05]),Ri(n,s*.165,1.16,.375,.062,s*.25),it(n,15239794,[s*.29,1.01,.27],[.05,.032,.03]);return te(n)}function dM(){let n=new Et,t=5216826,e=3832368,i=15691658;n.add(R.tube([[0,0,0],[.05,.4,0],[-.03,.8,0],[0,1.1,0]],.06,16,!1,8),t);for(let s of[-1,1])it(n,s>0?t:7321160,[s*.32,.38+(s>0?.14:0),.05],[.34,.055,.16],[.35,0,s*.6]);n.add(R.lathe([[.001,0],[.22,.08],[.32,.32],[.26,.6],[.1,.86],[.001,.95]],22),i,{p:[0,1.08,0],top:16757693});for(let s=0;s<3;s++){let r=s*2.094;n.add(R.tube([[Math.cos(r)*.32,1.42,Math.sin(r)*.32],[Math.cos(r+.6)*.27,1.68,Math.sin(r+.6)*.27],[Math.cos(r+1.3)*.08,1.96,Math.sin(r+1.3)*.08]],.025,12,!1,5),13191274)}for(let s=0;s<5;s++){let r=s*1.257+.3;it(n,s%2?t:e,[Math.cos(r)*.25,1.24,Math.sin(r)*.25],[.1,.24,.05],[Math.sin(r)*.35,et/2-r,-Math.cos(r)*.35])}return te(n)}function fM(){let n=new Et,t=14239034,e=G.white;return n.add(new De(.6,26,14,0,et*2,0,et/2),t,{s:[1,.92,1.05]}),n.add(new De(.612,12,12,et*.25,et*.5,.12,et/2-.14),e,{s:[1,.92,1.05]}),it(n,11875114,[0,.03,.72],[.55,.055,.5],[.16,0,0]),it(n,t,[0,.065,.72],[.54,.045,.49],[.16,0,0]),it(n,e,[0,.56,0],[.075,.05,.075]),n.add(pe(.605,.025,34),11875114,{p:[0,.02,0],r:[et/2,0,0],s:[1,1.05,1]}),it(n,3108784,[0,.3,.575],[.15,.15,.05],[-.4,0,0]),te(n,.5,.15)}function pM(){let n=new Et,t=.06;n.add(R.rbox(1,1.3,.1,.03),3112888,{p:[0,.65,-.02]}),n.add(R.box(.9,1.12,.08),16776692,{p:[0,.6,.03]});for(let e=0;e<6;e++)n.add(pe(.065,.02,14),G.metalDark,{p:[(e-2.5)*.155,1.26,0],r:[0,et/2,0]});for(let e=0;e<4;e++)n.add(R.box(e===3?.42:.7,.028,.02),9418968,{p:[e===3?-.14:0,1-e*.14,.075]});n.add(pe(.13,.022,20),15695164,{p:[.2,.28,.075]});for(let e=0;e<8;e++){let i=e*et/4;jt(n,[.2+Math.cos(i)*.17,.28+Math.sin(i)*.17,.075],[.2+Math.cos(i)*.235,.28+Math.sin(i)*.235,.075],.014,15695164)}return n.add(R.box(.3,.25,.09),3112888,{p:[0,.03,-.2],r:[.9,0,0]}),te(n,.15,-.14)}function mM(){let n=new Et,t=14237743,e=G.white,i=10476778;n.add(R.rbox(2.1,.42,.95,.12),t,{p:[0,.48,0]}),n.add(R.slab([[-.72,0],[.62,0],[.34,.46],[-.52,.46]],.72,.05),t,{p:[0,.68,0]});for(let s of[-1,1])n.add(R.slab([[-.56,0],[-.08,0],[-.08,.3],[-.42,.3]],.03),i,{p:[0,.76,s*.415]}),n.add(R.slab([[0,0],[.45,0],[.26,.3],[0,.3]],.03),i,{p:[0,.76,s*.415]}),n.add(R.box(1.9,.09,.02),e,{p:[0,.5,s*.48]}),n.add(R.box(.14,.04,.04),G.metal,{p:[-.12,.62,s*.48]});n.add(R.box(.03,.34,.62),i,{p:[.53,.93,0],r:[0,0,.54]});for(let s of[-.62,.62])for(let r of[-.42,.42])Gc(n,s,.25,r,.25);for(let s of[-1,1])it(n,16773280,[1.04,.52,s*.31],[.05,.09,.1]),it(n,9051928,[-1.04,.52,s*.31],[.04,.07,.09]);return n.add(R.box(.08,.1,.9),G.metal,{p:[1.05,.33,0]}),te(n,-.45,.06)}function gM(){let n=new Et;n.add(new De(.62,28,14,0,et*2,0,et/2),13202988,{p:[0,.16,0],s:[1.05,.82,1.05],top:15377486}),n.add(R.cyl(.65,.56,.18,30),15978378,{p:[0,.09,0]});for(let t=0;t<20;t++){let e=t*2.4,i=.1+t/20*.95,s=Math.cos(i),r=Math.sin(i);it(n,16774095,[Math.cos(e)*r*.655,.16+s*.512,Math.sin(e)*r*.655],[.045,.022,.028],[.3,e,0])}return n.add(R.cyl(.86,.72,.06,32),16777215,{p:[0,-.03,0]}),n.add(pe(.84,.025,34),4163781,{p:[0,0,0],r:[et/2,0,0]}),te(n,0,.14)}var xM={mud:aM,tub:oM,jug:lM,fan:cM,rug:hM,cub:uM,bud:dM,cap:fM,pad:pM,car:mM,bun:gM,cat:Tv,bat:Av,rat:Rv,hat:Dv,bag:Nv,pan:Uv,map:Fv,van:Ov,yam:Bv,hen:Cv,bed:kv,pen:zv,net:Hv,web:Gv,leg:Vv,ten:Xv,jet:qv,pig:Iv,lip:Yv,pin:Zv,tin:$v,bin:Jv,dog:Pv,pot:Kv,log:Qv,rod:jv,mop:tM,sun:eM,bus:nM,cup:iM,bug:Lv,hut:sM,nut:rM};function Rp(n){let t=xM[n](),e=new An().setFromObject(t,!0),i=e.getSize(new L),s=e.getCenter(new L),r=1/Math.max(i.x,i.y,i.z),a=new se;a.add(t),t.position.set(-s.x,-e.min.y,-s.z),a.scale.setScalar(r);let o=new se;return o.add(a),o.name=n,Xr(o)}var Ci=[{id:"farm",name:"Farm",show:"hen",words:["hen","cat","dog","pig","rat","yam","hat","mud","tub"]},{id:"home",name:"Home",show:"pot",words:["pan","pot","cup","bed","mop","bin","tin","jug","fan","rug"]},{id:"forest",name:"Forest",show:"bug",words:["bug","web","bat","net","rod","log","cub"]},{id:"school",name:"School",show:"bag",words:["bag","pen","map","ten","pin","kid","cap","pad"]},{id:"road",name:"Road",show:"bus",words:["bus","van","jet","mum","dad","sun","hut","car"]}],Zs=Ci.flatMap(n=>n.words),Cp=[..."abcdefghijklmnopqrstuvwxyz"];if(new Set(Zs).size!==Zs.length||Zs.some(n=>n!=="car"&&!/^[bcdfghjklmnprstvwyz][aeiou][bcdfgklmnpstvz]$/.test(n)))throw new Error("not a simple CVC word");var Je='stroke="#3a2413" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"',Mn=(n,t="0 0 100 100")=>`<svg viewBox="${t}" aria-hidden="true">${n}</svg>`,$s={play:Mn('<g stroke-linejoin="round" stroke-linecap="round"><path d="M30 25 L72 50 L30 75 Z" fill="#3a2413" stroke="#3a2413" stroke-width="26"/><path d="M30 25 L72 50 L30 75 Z" fill="#fffaf0" stroke="#fffaf0" stroke-width="10"/></g>'),next:Mn('<g stroke-linejoin="round" stroke-linecap="round"><path d="M16 41 H51 V24 L83 50 L51 76 V59 H16 Z" fill="#3a2413" stroke="#3a2413" stroke-width="20"/><path d="M16 41 H51 V24 L83 50 L51 76 V59 H16 Z" fill="#fffaf0" stroke="#fffaf0" stroke-width="5"/></g>'),again:Mn(`<path d="M76 58 A28 28 0 1 1 67 29" fill="none" stroke="#3a2413" stroke-width="21" stroke-linecap="round"/><path d="M76 58 A28 28 0 1 1 67 29" fill="none" stroke="#fffaf0" stroke-width="11" stroke-linecap="round"/><path d="M58 38 L88 40 L80 11 Z" fill="#fffaf0" ${Je}/>`),home:Mn(`<path d="M22 82 V46 H78 V82 Z" fill="#d9ad66" ${Je}/><path d="M42 82 V58 H58 V82" fill="#5b3a20" ${Je}/><path d="M8 51 L50 14 L92 51 L80 55 L50 32 L20 55 Z" fill="#fffaf0" ${Je}/>`),ear:Mn(`<path d="M27 45 C24 12 76 8 75 42 C74 60 60 60 59 76 C57 94 34 94 33 76" fill="#d59a6c" ${Je}/><path d="M39 46 C38 28 62 26 61 43 C60 54 49 53 50 64" fill="none" ${Je}/>`),on:Mn(`<path d="M12 38 H30 L52 18 V82 L30 62 H12 Z" fill="#fffaf0" ${Je}/><path d="M64 36 Q74 50 64 64 M76 25 Q94 50 76 75" fill="none" stroke="#fffaf0" stroke-width="8" stroke-linecap="round"/>`),off:Mn(`<path d="M12 38 H30 L52 18 V82 L30 62 H12 Z" fill="#fffaf0" ${Je}/><path d="M66 38 L88 62 M88 38 L66 62" stroke="#ffd2c4" stroke-width="9" stroke-linecap="round"/>`),full:Mn('<path d="M18 38 V18 H38 M62 18 H82 V38 M82 62 V82 H62 M38 82 H18 V62" fill="none" stroke="#fffaf0" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>'),lock:Mn(`<path d="M32 46 V32 a18 18 0 0 1 36 0 V46" fill="none" stroke="#3a2413" stroke-width="17"/><path d="M32 46 V32 a18 18 0 0 1 36 0 V46" fill="none" stroke="#e8dcc0" stroke-width="8"/><rect x="20" y="44" width="60" height="44" rx="10" fill="#e0a83c" ${Je}/><circle cx="50" cy="62" r="6" fill="#3a2413"/><path d="M50 62 V74" ${Je}/>`),star:Mn(`<path d="M50 8 L62 37 L93 39 L69 59 L77 90 L50 73 L23 90 L31 59 L7 39 L38 37 Z" fill="var(--c,#ffc933)" ${Je}/>`),fish:Mn(`<path d="M66 50 L94 28 Q86 50 94 72 Z" fill="var(--f,#ef7d3c)" ${Je}/><path d="M6 52 Q32 14 72 50 Q32 88 6 52 Z" fill="var(--b,#c9d6c0)" ${Je}/><circle cx="26" cy="46" r="5" fill="#3a2413"/>`),bubu:Mn(`<path d="M16 50 L30 32 Q60 16 82 20 V80 Q60 84 30 68 Z" fill="#dcb26a" ${Je}/><path d="M30 34 V66 M46 26 V74 M63 22 V78 M20 50 H80 M30 40 Q56 30 80 34 M30 60 Q56 70 80 66" fill="none" stroke="#8a5d28" stroke-width="3.5"/><ellipse cx="83" cy="50" rx="9" ry="31" fill="#6b4526" ${Je}/><path d="M34 30 Q52 -6 68 20" fill="none" ${Je}/>`),basket:Mn(`<path d="M22 46 Q50 -14 78 46" fill="none" stroke="#3a2413" stroke-width="13"/><path d="M22 46 Q50 -14 78 46" fill="none" stroke="#c18b45" stroke-width="5"/><path d="M12 46 H88 L78 88 H22 Z" fill="#dcb26a" ${Je}/><path d="M17 60 H83 M20 74 H80 M34 46 L38 88 M50 46 V88 M66 46 L62 88" stroke="#8a5d28" stroke-width="3.5"/>`),hand:Mn('<path d="M36 12 C44 6 51 11 51 20 V46 C55 41 62 42 64 48 C69 44 76 46 77 53 C83 50 89 54 88 62 C88 82 80 95 59 95 C42 95 35 85 26 71 C20 62 13 57 17 50 C22 44 30 49 34 55 V20 Z" fill="#c98a5c" stroke="#fffaf0" stroke-width="10" stroke-linejoin="round"/><path d="M36 12 C44 6 51 11 51 20 V46 C55 41 62 42 64 48 C69 44 76 46 77 53 C83 50 89 54 88 62 C88 82 80 95 59 95 C42 95 35 85 26 71 C20 62 13 57 17 50 C22 44 30 49 34 55 V20 C34 16 34 14 36 12 Z" fill="#c98a5c" stroke="#3a2413" stroke-width="4.5" stroke-linejoin="round"/>'),book:Mn(`<path d="M50 26 Q30 12 8 20 V80 Q30 72 50 86 Q70 72 92 80 V20 Q70 12 50 26 Z" fill="#fffaf0" ${Je}/><path d="M50 26 V86" ${Je}/><path d="M19 36 Q30 33 40 39 M19 51 Q30 48 40 54 M60 39 Q70 33 81 36 M60 54 Q70 48 81 51" fill="none" stroke="#c98a4a" stroke-width="5" stroke-linecap="round"/>`),find:Mn(`<path d="M62 62 L86 86" stroke="#3a2413" stroke-width="21" stroke-linecap="round"/><path d="M62 62 L86 86" stroke="#fffaf0" stroke-width="10" stroke-linecap="round"/><circle cx="42" cy="42" r="28" fill="#bfe9e4" ${Je}/><path d="M26 40 Q29 28 41 26" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`)};var dd={};sm(dd,{blend:()=>hd,debug:()=>vM,fx:()=>dn,hush:()=>ea,isMuted:()=>_o,mute:()=>ud,sound:()=>Js,start:()=>ta,word:()=>Zi});var me,Qr,jr,Pp,ad,od=!1,Lp=null,ed=null,Ii={ph:{},w:{}},sd=[],_M=n=>{let t=atob(n),e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i);return e.buffer},nd=n=>new Promise((t,e)=>me.decodeAudioData(_M(n),t,e));function Ip(n,t){let e=n.getChannelData(0),i=n.sampleRate,s=Math.max(1,i*.005|0),r=0;for(let d=0;d<e.length;d++)r=Math.max(r,Math.abs(e[d]));let a=d=>{let p=0;for(let _=d;_<d+s&&_<e.length;_++)p=Math.max(p,Math.abs(e[_]));return p>r*(t?.03:.012)},o=0,l=e.length-s;for(;o<l&&!a(o);)o+=s;for(;l>o&&!a(l);)l-=s;o=Math.max(0,o-i*.01|0),l=Math.min(e.length,l+i*.03|0);let c=me.createBuffer(1,Math.max(1,l-o),i),h=c.getChannelData(0),f=r?Math.min(.85/r,t?5:1.5):1,u=i*.006;for(let d=0;d<h.length;d++)h[d]=e[o+d]*f*Math.min(1,d/u,(h.length-1-d)/(u*3));return c}function ta(n){if(ed)return me.state!=="running"&&me.resume(),ed;me=new(window.AudioContext||window.webkitAudioContext),me.resume();let t=(s,r)=>{let a=me.createGain();return a.gain.value=s,a.connect(r),a};Qr=t(od?0:1,me.destination),jr=t(1e-4,Qr),Pp=t(.88,Qr),ad=t(.5,Qr);let e=window.FT_SOUNDS,i=[];for(let s in e.ph)i.push(nd(e.ph[s]).then(r=>{Ii.ph[s]=Ip(r,e.own.ph.includes(s))}));for(let s in e.w)i.push(nd(e.w[s]).then(r=>{Ii.w[s]=e.own.w.includes(s)?Ip(r,!0):r}));return n||nd(e.music.d).then(s=>{Ii.music=s;let r=Lp=me.createBufferSource();r.buffer=s,r.loop=!0,r.loopStart=e.music.start,r.loopEnd=e.music.start+e.music.len,r.connect(jr),r.start(0,r.loopStart),jr.gain.setTargetAtTime(rd,me.currentTime,1.2)}).catch(()=>{}),document.addEventListener("visibilitychange",()=>{document.hidden?me.suspend():me.resume()}),ed=Promise.all(i)}var rd=.34;function ld(n){if(!Lp)return;let t=me.currentTime,e=jr.gain;e.cancelScheduledValues(t),e.setTargetAtTime(rd*.16,t,.05),e.setTargetAtTime(rd,t+n+.35,.5)}function ea(){if(!me)return;let n=me.currentTime;sd.forEach(({s:t,g:e})=>{try{e.gain.setTargetAtTime(0,n,.006),t.stop(n+.04)}catch{}}),sd=[]}function cd(n,t=0){if(!n)return 0;let e=me.createBufferSource(),i=me.createGain();return e.buffer=n,e.connect(i),i.connect(Pp),e.start(me.currentTime+t),sd.push({s:e,g:i}),n.duration}function Js(n){if(!me)return 0;ea();let t=cd(Ii.ph[n]);return ld(t),t}function Zi(n){if(!me)return 0;ea();let t=cd(Ii.w[n],.05);return ld(t),t}function hd(n){if(!me)return{steps:[],total:0};ea();let t=[],e=.05;for(let i of[.28,.02]){for(let[s,r]of[...n].entries()){let a=cd(Ii.ph[r],e);t.push({i:s,at:e,len:a}),e+=a+i}e+=.35}return ld(e),{steps:t,total:e}}function ud(n){od=n,Qr&&Qr.gain.setTargetAtTime(n?0:1,me.currentTime,.03)}var _o=()=>od;function oi(n,t,e,i,{type:s="sine",to:r=n,mod:a=0}={}){let o=me.currentTime+t,l=me.createOscillator(),c=me.createGain();l.type=s,l.frequency.setValueAtTime(n,o),l.frequency.exponentialRampToValueAtTime(r,o+e),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(i,o+.008),c.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(c),c.connect(ad),l.start(o),l.stop(o+e+.02),a&&oi(n*2.76,t,e*.35,i*.3)}var Vc;function id(n,t,e,i,s){if(!Vc){Vc=me.createBuffer(1,me.sampleRate,me.sampleRate);let c=Vc.getChannelData(0);for(let h=0;h<c.length;h++)c[h]=Math.random()*2-1}let r=me.currentTime+n,a=me.createBufferSource(),o=me.createBiquadFilter(),l=me.createGain();a.buffer=Vc,a.loop=!0,o.type="bandpass",o.Q.value=.8,o.frequency.setValueAtTime(i,r),o.frequency.exponentialRampToValueAtTime(s,r+t),l.gain.setValueAtTime(e,r),l.gain.exponentialRampToValueAtTime(1e-4,r+t),a.connect(o),o.connect(l),l.connect(ad),a.start(r),a.stop(r+t)}var yM={tap:()=>oi(392,0,.14,.4,{mod:1}),splash:()=>{id(0,.35,.45,1800,500),oi(420,.02,.12,.2,{to:900}),oi(520,.13,.1,.14,{to:1150})},small:()=>{id(0,.16,.2,1500,800),oi(600,0,.08,.14,{to:1100})},in:()=>{id(0,.25,.3,900,400),[294,370].forEach((n,t)=>oi(n,.1+t*.08,.25,.4,{mod:1}))},yes:()=>[587,740,880,1175].forEach((n,t)=>oi(n,t*.09,.4,.34,{mod:1})),no:()=>{oi(294,0,.2,.3,{mod:1}),oi(247,.15,.28,.3,{mod:1})},star:()=>[880,1175,1480].forEach((n,t)=>oi(n,t*.06,.4,.26,{mod:1})),win:()=>[[294,0],[370,.14],[440,.28],[587,.42],[440,.62],[587,.76],[740,.76],[880,.76]].forEach(([n,t])=>oi(n,t,.6,.32,{mod:1}))};function dn(n){me&&me.state==="running"&&yM[n]()}var vM=()=>({state:me&&me.state,ph:Object.fromEntries(Object.entries(Ii.ph).map(([n,t])=>[n,+t.duration.toFixed(2)])),w:Object.keys(Ii.w).length,music:Ii.music&&Ii.music.duration,musicGain:jr&&jr.gain.value});var Md=location.search==="?test",bd=(n,t)=>{if(Md)return t;try{return JSON.parse(localStorage.getItem("kampung3d-"+n))??t}catch{return t}},Sd=(n,t)=>{if(!Md)try{localStorage.setItem("kampung3d-"+n,JSON.stringify(t))}catch{}},vo=Object.assign({},bd("stars",{})),js=new Set([].concat(bd("book",[])).filter(n=>Zs.includes(n))),qc=bd("hero","girl")==="boy"?"boy":"girl",Ks=(n,t=document)=>t.querySelector(n),Fp=Ks("#ui");function Te(n,t="",e="",i=Fp){let s=document.createElement(n);return s.className=t,s.innerHTML=e,i&&i.append(s),s}function We(n,t,e,i,s,r=e){let a=Te("button",n,(t?`<i>${$s[t]}</i>`:"")+(e?`<span>${e}</span>`:""),i);return a.setAttribute("aria-label",r),a.addEventListener("click",o=>{ta(),hi=0,s(o,a)}),a}var Fn=null,Op=()=>{};function ia(n){return Fn&&Fn.remove(),Fn=Te("div","layer "+n),Fp.prepend(Fn),n==="title"&&(Te("div","ver","v"+7,Fn),Op()),Fn}var Bp=Ks("#view"),li=new po({canvas:Bp,antialias:!0,stencil:!0,powerPreference:"high-performance"});li.shadowMap.enabled=!0;li.shadowMap.type=ks;var yo=Math.min(devicePixelRatio||1,2),ci=new Ar,bn=new yn(34,1,.5,420),ji=Sp(ci),Qs=Tp(ci),Vn={boy:Ys({}),girl:Ys({girl:!0})},ke=Ep(),fn=td(16773754),tr=td(16777215);for(let n of Object.values(Vn))n.scale.setScalar(1.36),ci.add(n);ci.add(ke,fn,tr);tr.scale.setScalar(.45);var Gt=Vn[qc],Ke=0,Ki=[],hi=0,Ve=(n,t)=>{let e={end:Ke+n,fn:t};return Ki.push(e),e},bM={io:n=>n*n*(3-2*n),out:n=>1-(1-n)**3,line:n=>n},Jc=(n,t,e,i="io")=>{let s={start:Ke,end:Ke+n,sec:n,step:t,fn:e,ease:bM[i]};return Ki.push(s),t(0),s},xd=n=>{n&&(Ki=Ki.filter(t=>!n.includes(t)))};function SM(){for(let n of Ki.slice())if(Ki.includes(n)&&(n.step&&n.step(n.ease(Nn((Ke-n.start)/n.sec))),Ke>=n.end)){let t=Ki.indexOf(n);t>=0&&Ki.splice(t,1),n.fn&&n.fn()}}var an=0,Fe="title",In=null,qt=null,kp={title:()=>({t:[0,Ne(2,1.9,an),.5],w:Ne(12,7,an),h:7.4,d:[.04,.2,1]}),map:()=>({t:[.4,0,Ne(-3.2,1,an)],w:Ne(58,53,an),h:47,d:[0,1.05,1]}),play:()=>{let[n,t]=qt.at,e=Ne(.42,.45,an);return{t:[n+(Gt.position.x-n)*e,.4,t+(Gt.position.z-t)*.35+Ne(innerHeight<430?-2.4:-1.5,-.6,an)],w:Ne(13.4,8.5,an),h:9,d:[0,Ne(.62,.92,an),1]}},spell:()=>({t:[Gt.position.x,Ne(1.3,1.1,an),Gt.position.z],w:5.6,h:Ne(7.7,10.4,an),d:[0,.2,1]}),camp:()=>({t:[0,1.5,.4],w:Ne(8,5.8,an),h:6,d:[.05,.2,1]})};function EM(){let n=kp[Fe](),t=Ne(33,46,an),e=Math.tan(t*Math.PI/360);return{t:new L(...n.t),d:new L(...n.d).normalize(),dist:Math.max(n.h/2/e,n.w/2/(e*bn.aspect)),fov:t}}function Kc(n,t){let e=EM();(!In||t)&&(In={t:e.t.clone(),d:e.d.clone(),dist:e.dist,fov:e.fov});let i=1-Math.exp(-n*3);In.t.lerp(e.t,i),In.d.lerp(e.d,i).normalize(),In.dist+=(e.dist-In.dist)*i,In.fov+=(e.fov-In.fov)*i,bn.position.copy(In.t).addScaledVector(In.d,In.dist),bn.lookAt(In.t),Math.abs(bn.fov-In.fov)>.01&&(bn.fov=In.fov,bn.updateProjectionMatrix()),ji.far(In.dist)}var Qi=(n,t,e,i=0)=>{n.position.set(t,Gn(t,e),e),n.rotation.y=i};function ys(){ji.road.visible=Fe!=="title"&&Fe!=="camp";let n=Vn[qc==="girl"?"boy":"girl"];if(Gt=Vn[qc],Fe==="title"||Fe==="camp"){let t=Fe==="camp"?1.5:Ne(2.6,1.55,an);Qi(Vn.boy,-t,.9,.18),Qi(Vn.girl,t,.9,-.18),Fe==="camp"?Qi(ke,0,1.3,.1):Qi(ke,Ne(-4.5,0,an),Ne(1.1,.4,an),Ne(.4,0,an)),fn.visible=Fe==="title",fn.userData.on=Gt,ji.light(0,0)}n.visible=Fe!=="play"&&Fe!=="spell"}function zp(){let n=innerWidth,t=innerHeight;li.setPixelRatio(yo),li.setSize(n,t,!1),bn.aspect=n/t,an=Nn((1.3-bn.aspect)/.7),bn.updateProjectionMatrix(),qt||ys(),Kc(0,!0)}var _s=null,Ed=5.6,Yc=(n,t,e)=>{let i=((t-n.rotation.y+Math.PI)%6.2832+6.2832)%6.2832-Math.PI;n.rotation.y+=i*e};function Hp(n,t,e,i){let s=Math.hypot(n-Gt.position.x,t-Gt.position.z);_s={x:n,z:t,thing:e,done:i,end:Ke+s/Ed+2.2},Gt.userData.pose("walk"),tr.visible=!e,tr.position.set(n,Gn(n,t)+.05,t)}function Dp(n,t,e,i,s,r,a=Ed){let o=e-n.position.x,l=i-n.position.z,c=Math.hypot(o,l);if(c<=s)return!0;let h=o/c,f=l/c;if(qt)for(let p of qt.things){if(p===r||!p.parent||p.userData.gone)continue;let _=n.position.x-p.position.x,g=n.position.z-p.position.z,x=Math.hypot(_,g)||.01,M=1.25;if(x<M&&Math.hypot(e-p.position.x,i-p.position.z)>.5){let b=(M-x)/M*2.6,v=Math.sign(_*f-g*h)||1;h+=_/x*b+g/x*b*-v*.7,f+=g/x*b+_/x*b*v*.7}}let u=Math.hypot(h,f)||1,d=Math.min(a*t,c-s+.01);return n.position.x+=h/u*d,n.position.z+=f/u*d,n.position.y=Gn(n.position.x,n.position.z),Yc(n,Math.atan2(h,f),Math.min(1,t*12)),!1}function wM(n){if(_s){let t=_s;(Dp(Gt,n,t.x,t.z,t.thing&&!t.thing.userData.h.front?.85+t.thing.userData.s*.42:.15,t.thing)||Ke>t.end)&&(_s=null,tr.visible=!1,Gt.userData.pose("idle"),t.thing&&(Gt.rotation.y=Math.atan2(t.thing.position.x-Gt.position.x,t.thing.position.z-Gt.position.z)),t.done&&t.done())}else qt&&["look","find"].includes(qt.phase)&&hi>.5&&Yc(Gt,0,n*4);if(qt){let t=qt.guide,e=t&&t.position.x>qt.at[0]+.5?-1:1,i=t?t.position.x+1.6*e:Gt.position.x+1.35,s=t?t.position.z+.3:Gt.position.z+.35,r=Math.hypot(i-ke.position.x,s-ke.position.z),a=ke.userData;r>(a.run?.1:.7)?a.run=!Dp(ke,n,i,s,.1,t,Math.max(Ed*.9,r*2.2)):a.run=!1,a.run||(Yc(ke,t?-.9*e:0,n*6),t&&!a.hop&&(a.hop=.8))}else ke.userData.run=!1}var Pn=Te("div","say"),fd=Te("div","hand",$s.hand);Pn.setAttribute("role","status");var Ji=null,Gp=0;function Wn(n,t=4.5,e=ke){Ji=n?e:null,Gp=Ke+t,Pn.classList.toggle("on",!!n),n&&(Pn.innerHTML=n,Pn.classList.add("side"),Pn.wide=Pn.offsetWidth)}var pd=new L,Pi=n=>(pd.copy(n).project(bn),[(pd.x+1)/2*innerWidth,(1-pd.y)/2*innerHeight]),_d=null,Vp=0,pn=(n,t=3)=>{_d=n,Vp=t,hi=0},ts=n=>()=>{if(!n.isConnected)return null;let t=n.getBoundingClientRect();return[t.left+t.width*.62,t.top+t.height*.62]},wd=n=>()=>{if(!n.parent)return null;let t=Pi(new L(n.position.x,n.userData.y+n.userData.s*.4,n.position.z));return[Nn(t[0],30,innerWidth-60),Nn(t[1],60,innerHeight-90)]};function TM(){if(Ji&&Ke>Gp&&Wn(null),Ji){let e=Pn.offsetWidth,i=Pn.offsetHeight,s=Fn&&Ks(".bar",Fn),r=s?s.getBoundingClientRect().bottom+6:8,a=Pi(new L(Ji.position.x,Ji===ke?2:2.75,Ji.position.z)),o=a[1];if(Ji===ke)for(let p of Object.values(Vn)){if(!p.visible)continue;let _=Pi(new L(p.position.x,Fe==="spell"?2.2:2.75,p.position.z));Math.abs(_[0]-a[0])<e/2+40&&(o=Math.min(o,_[1]))}let l=Nn(a[0]-e/2,8,innerWidth-e-8);if(o-=i+14,Fe==="spell"){let p=Pi(new L(Gt.position.x,3.7,Gt.position.z)),_=Pi(new L(Gt.position.x+.85,2.9,Gt.position.z));p[1]-i-12>=r?o=p[1]-i-12:(l=Math.min(_[0],innerWidth-e-8),o=Math.min(a[1]-i-14,_[1]-i*.4))}let c=Pi(new L(ke.position.x+.75,.4,ke.position.z)),h=Fn&&Ks(".tiles",Fn),f=Fe==="play"&&Ji===ke&&c[0]+Pn.wide+30<innerWidth&&!(h&&c[1]+i*.6>h.getBoundingClientRect().top);Pn.classList.toggle("side",f),f&&(l=c[0]+14,o=c[1]-i*.5,Pn.style.setProperty("--ty","50%"));let u=Pi(new L(ke.position.x,0,ke.position.z+.4))[1]+18,d=!f&&Fe==="play"&&Ji===ke&&u+i+8<(h?h.getBoundingClientRect().top:innerHeight);Pn.classList.toggle("under",d),d&&(o=u),o=Math.max(r,o),Pn.style.transform=`translate(${l|0}px,${o|0}px)`,Pn.style.setProperty("--tail",Nn((a[0]-l)/e*100,14,86)+"%")}let n=_d&&hi>Vp?_d():null;if(fd.classList.toggle("on",!!n),n){let e=Math.abs(Math.sin(Ke*3.4));fd.style.transform=`translate(${n[0]-fd.offsetWidth*.4+e*7}px,${n[1]-6+e*12}px) rotate(-14deg)`}let t=Mo&&Ks("h2",Fn).getBoundingClientRect().bottom+10;if(Mo){let e=Mo.map(({b:i,at:s})=>{let r=Pi(new L(s[0],1,s[1])),a=innerHeight/2;return{b:i,w:i.offsetWidth+10,h:i.offsetHeight+14,x:r[0],y:a+(r[1]-a)*Ne(1,1.9,an)}});for(let i=0;i<40;i++){for(let s of e)s.x=Nn(s.x,s.w/2,innerWidth-s.w/2),s.y=Nn(s.y,t+s.h/2,innerHeight-s.h/2-4);for(let s of e)for(let r of e){if(s===r)continue;let a=(s.w+r.w)/2-Math.abs(s.x-r.x),o=(s.h+r.h)/2-Math.abs(s.y-r.y);if(!(a<=0||o<=0))if(a<o){let l=s.x<r.x?-1:1;s.x+=l*a/2,r.x-=l*a/2}else{let l=s.y<r.y?-1:1;s.y+=l*o/2,r.y-=l*o/2}}}for(let i of e)i.b.style.left=i.x-i.w/2+5+"px",i.b.style.top=i.y-i.h/2+5+"px"}}var Wc={},Xc={},Wp={rug:1.05,mud:.75},rn=null,Mo=null;function AM(n){let t=xo[n](),e=new se,i=new An().setFromObject(t),s=1/(i.max.y-i.min.y);return t.scale.setScalar(s*1.12),t.position.y=-i.min.y*s,e.add(t),e}var Xp=n=>xo[n]?AM(n):Rp(n);function Td(n){if(Wc[n])return Wc[n];if(!rn){rn=new po({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),rn.setSize(200,200,!1),rn.sc=new Ar,rn.sc.add(new Os(16774374,10127962,1.7));let i=new Bs(16773328,2.4);i.position.set(3,6,5),rn.sc.add(i),rn.cam=new yn(22,1,.1,20)}let t=Xp(n);t.rotation.x=Wp[n]||0,rn.sc.add(t);let e=new An().setFromObject(t).getCenter(new L);return rn.cam.position.set(e.x,e.y+.75,e.z+3.2),rn.cam.lookAt(e),rn.render(rn.sc,rn.cam),Wc[n]=rn.domElement.toDataURL(),rn.sc.remove(t),t.traverse(i=>i.geometry&&i.geometry.dispose()),Wc[n]}var Ad=()=>{rn&&(rn.dispose(),rn.forceContextLoss(),rn=null)},Zc=[.062,.1].map((n,t)=>{let e=mo(n,t?16763194:16774048);return e.transparent=!0,e.depthWrite=!1,e}),yd=mo(.019,66051);Object.assign(yd,{transparent:!0,colorWrite:!1,depthWrite:!1,depthTest:!1,stencilWrite:!0,stencilRef:1,stencilZPass:mu});for(let n of Zc)Object.assign(n,{stencilWrite:!0,stencilRef:1,stencilFunc:gu});function RM(n){if(n.userData.glow)return;let t=n.userData.glow=[],e=[];n.traverse(i=>{i.userData.hull&&e.push(i)});for(let i of e)[yd,...Zc].forEach(s=>{let r=new ge(i.geometry,s);r.raycast=()=>{},r.renderOrder=s===yd?1:2,i.add(r),t.push(r)})}function CM(n,t){let e=gp[n],i=new se,s=new se,r=Xc[n]||(Xc[n]=Xp(n));r.scale.setScalar(1),r.rotation.y=0,RM(r),s.add(r),s.scale.setScalar(e.s),s.position.y=e.y,s.rotation.y=e.turn,i.add(s);let a=new ge(new De(Math.max(.8,e.s*.6),8,6),new ln({visible:!1}));return a.position.y=e.y+e.s*.4,a.userData.owner=i,i.add(a),i.userData={w:n,hold:s,hit:a,y:e.y,s:e.s,h:e,seed:e.x+e.z},Qi(i,t[0]+e.x,t[1]+e.z),ci.add(i),i}function vd(n){let t=n.userData;t.hop||(t.hop=!0,Jc(.75,e=>{t.hold.position.y=t.y+Math.abs(Math.sin(e*6.28))*.5*(1-e*.4),t.hold.rotation.y=t.h.turn+e*6.283},()=>{t.hop=!1,t.hold.rotation.y=t.h.turn,t.hold.position.y=t.y},"line"))}function So(n){We("btn round small",_o()?"off":"on","",n,(t,e)=>{ud(!_o()),Ks("i",e).innerHTML=$s[_o()?"off":"on"]},"Sound")}function sa(){Ki=[],ea(),Wn(null),pn(null),_s=null,Mo=null,fn.visible=tr.visible=!1,qt&&(qt.things.forEach(n=>ci.remove(n)),qt=null);for(let n of Object.values(Vn))n.userData.pose("idle"),n.userData.look("smile")}var Qc=(n,t)=>(We("btn round small","home","",Te("div","corner l","",n),t,"Home"),Te("div","corner r","",n));function Eo(){sa(),Fe="title",ys(),Gt.userData.pose("wave");let n=ia("title");Te("div","logo",'<h1><img src="logo.png" alt="Kampung Word Explorer" draggable="false"></h1>',n),Jd(s=>{n.isConnected&&We("btn round small","home","",Te("div","corner l","",n),()=>{dn("tap"),s()},"All games")});let t=Te("div","menu","",n),e=We("btn go","play","Play",t,()=>{dn("yes"),na()});We("btn","ear","Letter sounds",t,qp);let i=Te("div","corner r","",n);We("btn round small","book","",i,()=>wo(0,Eo),"My book"),So(i),Qd(s=>We("btn round small","full","",i,s,"Full screen")),pn(ts(e),2.5)}function IM(n){qc=n,Sd("hero",n),ta(),dn("tap");for(let t of Object.values(Vn))t.userData.pose("idle");ys(),Gt.userData.pose("cheer"),Gt.userData.look("happy"),Ve(1.1,()=>{Gt.userData.pose("wave"),Gt.userData.look("smile")})}function qp(){sa(),Fe="title",ys(),fn.visible=!1;let n=ia("board");Te("h2","","Tap a letter. Listen!",n);let t=Te("div","letters","",n),e=0,i=Cp.map(s=>We(`letter ${"aeiou".includes(s)?"v":""}`,null,s,t,(r,a)=>{let o=++e;ta().then(()=>{if(!(o!==e||!a.isConnected)){for(let l of t.children)l.classList.remove("lit");a.classList.add("lit","heard"),Ve(Math.max(.45,Js(s)),()=>{o===e&&a.classList.remove("lit")})}}),pn(null)},"letter "+s))[0];So(Qc(n,Eo)),pn(ts(i),2)}var PM=n=>[0,1,2].map(t=>$s.star.replace("<svg",`<svg style="--c:${t<n?"#ffc933":"#d8cba6"}"`)).join("");function na(){sa(),Fe="map",ys(),Qi(ke,.2,1.5);let n=ia("map");Te("h2","","Where to go?",n);let t=Ci.find(s=>!vo[s.id])||Ci[Math.random()*Ci.length|0],e;Mo=Ci.map((s,r)=>{let a=We("sign "+(s===t?"now":""),null,"",n,()=>{dn("tap"),Rd(r)},s.name);return a.innerHTML=`<img alt="" src="${Td(s.show)}"><b>${s.name}</b><div class="st">${PM(vo[s.id]||0)}</div>`,s===t&&(e=a),{b:a,at:Be[s.id]}}),Ad();let i=Qc(n,Eo);We("btn round small","book","",i,()=>wo(0,na),"My book"),So(i),pn(ts(e),2.5)}function wo(n,t){dn("small"),sa(),Fe="title",ys(),fn.visible=!1;let e=Ci[n],i=ia("board"),s=Ci.length;Te("h2","",`My book: ${js.size} of ${Zs.length}`,i);let r=Te("div","bookrow","",i),a=c=>wo((n+c+s)%s,t);We("btn round flip","next","",r,()=>a(-1),"Page before");let o=Te("div","book",`<h3>${e.name}</h3>`,r);We("btn round","next","",r,()=>a(1),"Next page");let l=Te("div","pics","",o);e.words.forEach(c=>{if(!js.has(c))return Te("div","got none","",l);let h=We("got",null,"",l,()=>Zi(c),c);h.innerHTML=`<img alt="" src="${Td(c)}"><span>${c}</span>`}),Ad(),So(Qc(i,t))}var bo=n=>{n=n.slice();for(let t=n.length-1;t>0;t--){let e=Math.random()*(t+1)|0;[n[t],n[e]]=[n[e],n[t]]}return n};function Rd(n){sa();let t=Ci[n],e=Be[t.id],i=an>.5;Fe="play",qt={i:n,p:t,at:e,things:[],words:bo(bo(t.words).sort((r,a)=>js.has(r)-js.has(a)).slice(0,5)),n:0,slips:0,seen:new Set,phase:"look",guide:null},Qi(Gt,e[0],e[1]+3.9),Qi(ke,e[0]+1.4,e[1]+4.2),ys(),ji.light(...e),qt.things=t.words.map((r,a)=>{let o=CM(r,e);return o.scale.setScalar(.01),Ve(.7+a*.09,()=>Jc(.4,l=>o.scale.setScalar(Math.max(.01,l*(1+.5*Math.sin(l*3.14)))))),o});let s=ia("play");So(Qc(s,na)),qt.bar=Te("div","bar",qt.words.map(()=>`<i>${$s.star}</i>`).join(""),s),qt.dock=Te("div","dock","",s),Ve(1.6,()=>{qt.phase==="look"&&!qt.seen.size&&(Wn("Tap a thing!",7),pn(wd(qt.things.reduce((r,a)=>a.position.z>r.position.z?a:r)),.4))})}function Cd(n,t,e){let i=qt,s=Te("div","tiles","",t);return i.tiles=[...n].map((r,a)=>{let o=We(`tile ${"aeiou".includes(r)?"v":""} ${e?"empty":""}`,null,e?"":r,s,()=>{o.classList.contains("empty")||(Id(),Js(r),o.classList.add("lit"),Ve(.5,()=>o.classList.remove("lit")))},"letter "+(e?a+1:r));return o}),s}function Id(){xd(qt.lit),qt.lit=null,qt.tiles.forEach(n=>n.classList.remove("lit"))}function Pd(n){let t=qt;Id();let e=hd(n),i=t.tiles;return t.lit=e.steps.flatMap(s=>[Ve(s.at,()=>i[s.i].classList.add("lit")),Ve(s.at+s.len+.03,()=>i[s.i].classList.remove("lit"))]),e.total}function Yp(n){let t=qt,e=n.userData.w;if(!["look","find"].includes(t.phase)||n.userData.gone)return;hi=0,pn(null),dn("small"),fn.visible=!0,fn.userData.on=n;let i=n.userData.h.front;Hp(n.position.x,n.position.z+(i?1.3:0),n,()=>{t===qt&&(fn.visible=!1,t.phase==="look"?LM(n,e):DM(n,e))})}function LM(n,t){let e=qt;vd(n),Zi(t),Qs.stars(n.position.x,1.2,n.position.z,10),e.seen.add(t),Wn(null),e.dock.innerHTML="",Cd(t,e.dock);let i=e.things.find(s=>!e.seen.has(s.userData.w));if(e.seen.size>=3){let s=We("btn go","find","Find",e.dock,()=>{s.disabled=!0,dn("yes"),Zp()});e.seen.size===3&&Wn("Good! Tap Find.",5),pn(ts(s),i?5:1.5)}else pn(wd(i),3.5)}function Zp(){let n=qt;n.phase="find",n.word=n.words[n.n],n.miss=0,n.slip=!1,n.guide=null,_s=null,Fe="play",Gt.userData.pose("idle"),Gt.userData.look("smile"),n.dock.innerHTML="",Cd(n.word,n.dock);let t=We("btn round","ear","",n.dock,()=>{Pd(n.word)},"Hear the letters");n.dock.prepend(t),Wn(n.n?"Now find this!":"Read. Find it!",6),pn(ts(n.tiles[0]),3.5)}function DM(n,t){let e=qt;if(t!==e.word){e.miss++,e.slip=!0,vd(n),Gt.userData.look("think");let s=Zi(t);Wn(`No. This is <b>${t}</b>.`,3),Ve(1.6,()=>Gt.userData.look("smile")),Ve(s+1,()=>{e===qt&&e.phase==="find"&&!_s&&Pd(e.word)}),e.miss>=2?Ve(1.2,()=>{e.phase==="find"&&(e.guide=e.things.find(r=>r.userData.w===e.word),Wn("Come with me!",4),pn(wd(e.guide),2))}):pn(ts(e.tiles[0]),5);return}e.phase="found",e.guide=null,Id();let i=Zi(t);Gt.userData.look("happy"),Gt.userData.pose("cheer"),Wn(`Yes! <b>${t}</b>!`,2.4,Gt),Qs.stars(n.position.x,1.4,n.position.z,34),Ve(i+.1,()=>dn("yes")),pn(null),vd(n),Ve(1.9,()=>NM(n))}function NM(n){let t=qt,e=n.userData,i=!!xo[e.w];t.dock.innerHTML="",Fe="spell",e.gone=!0,Gt.userData.pose(i?"idle":"carry");let s=e.hold.getWorldPosition(new L),r=e.s,a=i?r:1.25,o=Gt.position.x,l=Math.max(Gt.position.z,n.position.z+1.2),c=Gt.rotation.y;t.held=n,Jc(.8,h=>{Qi(Gt,o,Ne(Gt.position.z,l,h)),Yc(Gt,0,h);let f=i?new L(o-1.35,0,l):new L(o,2.3,l),u=s.clone().lerp(f,h);n.worldToLocal(u),e.hold.position.copy(u),e.hold.scale.setScalar(Ne(r,a,h)),e.hold.rotation.x=(Wp[e.w]||0)*h},()=>FM(n));for(let h of t.things)h!==n&&h.position.z>l-.5&&Math.hypot(h.position.x-o,h.position.z-l)<2.6&&(h.visible=!1)}function UM(n){let t=new Set([...n,"q","x"]);(t.has("c")||t.has("k"))&&(t.add("c"),t.add("k"));let e=bo([..."aeiou"].filter(s=>!t.has(s)))[0],i=bo([..."bcdfghjklmnprstvwyz"].filter(s=>!t.has(s))).slice(0,2);return bo([...n,e,...i])}function FM(n){let t=qt,e=t.word;t.phase="spell",t.at3=0,t.bad=0,Gt.userData.look("smile"),t.dock.innerHTML="",t.dock.classList.add("tall");let i=Te("div","line","",t.dock);We("btn round","ear","",i,()=>{Zi(e)},"Hear the word"),Cd(e,i,!0).classList.add("slots");let r=Te("div","blocks","",t.dock);t.blocks=UM(e).map((a,o)=>{let l=We(`block ${"aeiou".includes(a)?"v":""}`,null,a,r,()=>OM(a,l),"block "+a);return l.style.animationDelay=o*.05+"s",l}),Wn(t.n?"Spell it!":"Now spell it!",4),Zi(e),t.tiles[0].classList.add("next"),pn(()=>{let a=t.blocks.find(o=>!o.disabled&&o.innerText.trim()===e[t.at3]);return a?ts(a)():null},t.n?7:4)}function OM(n,t){let e=qt;if(e.phase!=="spell"||t.disabled)return;let i=e.word,s=e.at3;if(n!==i[s]){e.bad++,e.slip=!0,Js(n),t.classList.remove("shake"),t.offsetWidth,t.classList.add("shake"),Gt.userData.look("think"),Ve(.9,()=>{e.phase==="spell"&&Gt.userData.look("smile")}),Wn(e.bad>1?"Look at my hand.":"Not this one. Listen!",2.5),xd(e.again),e.again=[Ve(1,()=>{e.phase==="spell"&&(Js(i[e.at3]),hi=Math.max(hi,e.bad>1?99:0))})];return}xd(e.again),Js(n),t.disabled=!0,t.classList.add("used"),e.bad=0,e.at3++;let r=e.tiles[s];if(r.classList.remove("empty","next"),r.innerHTML=`<span>${n}</span>`,r.setAttribute("aria-label","letter "+n),e.at3<3){e.tiles[e.at3].classList.add("next");return}e.phase="done",pn(null),Wn(null),e.slip&&e.slips++,Ve(.7,()=>{let a=Pd(i);Ve(a,()=>{let o=Zi(i);Gt.userData.pose(xo[i]?"cheer":"carry"),Gt.userData.look("happy"),e.tiles.forEach(l=>l.classList.add("lit")),Wn(`${i}!`,2,Gt),Qs.stars(Gt.position.x,2.4,Gt.position.z,34),Ve(o+.1,()=>dn("yes")),Ve(o+.9,()=>BM())})})}function BM(){let n=qt,t=n.held,e=t.userData;js.add(n.word),Sd("book",[...js]),n.bar.children[n.n].classList.add("on"),n.dock.classList.remove("tall"),n.dock.innerHTML="";let i=Te("div","newpic",`<img alt="" src="${Td(n.word)}"><span>${n.word}</span>`,n.dock);Ad(),dn("star"),Jc(.35,r=>e.hold.scale.setScalar(Math.max(.01,1.25*(1-r))),()=>{e.hold.visible=!1}),Gt.userData.pose("cheer");let s=We("btn go","next","",n.dock,()=>{if(s.disabled=!0,dn("tap"),n.n++,n.n>=n.words.length)return $p();e.hold.position.set(0,e.y,0),e.hold.rotation.x=0,e.hold.scale.setScalar(e.s),e.hold.visible=!0,e.gone=!1,n.things.forEach(r=>{r.visible=!0}),Zp()},"Next");pn(ts(s),3)}function $p(){let{i:n,p:t,slips:e}=qt,i=e<=1?3:e<=3?2:1;vo[t.id]=Math.max(vo[t.id]||0,i),Sd("stars",vo),sa(),Fe="camp",ys();for(let o of Object.values(Vn))o.userData.pose("cheer"),o.userData.look("happy");ke.userData.hop=6,Kc(0,!0),dn("win");let s=ia("end"),r=Te("div","stars",$s.star.repeat(3),s),a=Te("div","row","",s);[...r.children].slice(0,i).forEach((o,l)=>Ve(.5+l*.4,()=>{o.classList.add("on"),dn("star")})),Qs.stars(0,2.6,.6,60),Ve(.9,()=>Qs.stars(-1.4,2.9,.6,40)),Ve(1.6,()=>Qs.stars(1.4,2.9,.6,40)),Ve(1.4,()=>{We("btn round","again","",a,()=>{dn("tap"),Rd(n)},"Again"),We("btn round","book","",a,()=>wo(n,na),"My book");let o=We("btn go","next","Next",a,()=>{dn("tap"),na()});o.dataset.back="",pn(ts(o),2.5)})}var $i=new eo,Np=new st,Jp={};for(let n in Vn){let t=Jp[n]=new ge(new De(.85,8,6),new ln({visible:!1}));t.position.y=.75,t.userData.kid=n,Vn[n].add(t)}Bp.addEventListener("pointerdown",n=>{if(hi=Math.min(hi,.5),Np.set(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),$i.setFromCamera(Np,bn),Fe==="title"&&Fn.classList.contains("title")){let s=$i.intersectObjects(Object.values(Jp))[0];s&&IM(s.object.userData.kid);return}if(!qt||!["look","find"].includes(qt.phase))return;ta();let t=s=>{let r=Pi(s.getWorldPosition(new L));return Math.hypot(r[0]-n.clientX,r[1]-n.clientY)},e=$i.intersectObjects(qt.things.filter(s=>s.visible).map(s=>s.userData.hit)).map(s=>s.object).sort((s,r)=>t(s)-t(r))[0];if(e)return Yp(e.userData.owner);let i=-$i.ray.origin.y/$i.ray.direction.y;i>0&&(fn.visible=!1,Hp(Nn($i.ray.origin.x+$i.ray.direction.x*i,qt.at[0]-7,qt.at[0]+7),Nn($i.ray.origin.z+$i.ray.direction.z*i,qt.at[1]-3.6,qt.at[1]+4.6)))});addEventListener("contextmenu",n=>n.preventDefault());addEventListener("keydown",()=>{hi=0});addEventListener("resize",zp);var Up=0,md=0,gd=0;function $c(n){Ke+=n,hi+=n,SM(),wM(n),ji.tick(Ke,n);for(let i of Object.values(Vn))i.userData.tick(Ke,n);ke.userData.tick(Ke,n),Qs.tick(n),fn.userData.tick(Ke),tr.userData.tick(Ke),qt&&ji.light(Gt.position.x,Gt.position.z),Kc(n),fn.visible&&fn.userData.on&&fn.position.set(fn.userData.on.position.x,fn.userData.on.position.y+.08,fn.userData.on.position.z);let t=qt&&["look","find"].includes(qt.phase),e=.5+.5*Math.sin(Ke*3.6);if(Zc[0].opacity=.65+.35*e,Zc[1].opacity=.12+.5*e,qt)for(let i of qt.things){let s=i.userData;for(let r of Xc[s.w].userData.glow)r.visible=t;!s.hop&&!s.gone?(s.hold.rotation.y=s.h.turn+Math.sin(Ke*.9+s.seed)*.16,s.h.fly&&(s.hold.position.y=s.y+Math.sin(Ke*1.8+s.seed)*s.h.fly)):s.gone&&qt.phase==="spell"&&(s.hold.rotation.y=Math.sin(Ke*1.3)*.4)}TM()}function Kp(n){requestAnimationFrame(Kp);let t=(n-Up)/1e3||0;Up=n,$c(Math.min(t,.05)),li.render(ci,bn),t<.5&&++gd>60&&(md+=t>.03?1:0,gd>150&&(md>45&&(yo>.8?(yo=Math.max(.75,yo-.35),li.setPixelRatio(yo),li.setSize(innerWidth,innerHeight,!1)):ji.sun.castShadow?ji.sun.castShadow=!1:ji.lite()),gd=60,md=0))}document.fonts.load("700 40px Readable").catch(()=>{}).then(()=>{zp(),Eo(),$c(.016),li.render(ci,bn),requestAnimationFrame(Kp);let n=Ks("#load");n.style.opacity=0,setTimeout(()=>n.remove(),600)});Md&&(window.__ft={VIEWS:kp,step:n=>{for(let t=0;t<n;t+=.03)$c(.03);li.render(ci,bn)},snap:()=>{Kc(0,!0),$c(.01),li.render(ci,bn)},info:()=>li.info.render,get game(){return qt},get view(){return Fe},get walk(){return _s},A:dd,tapThing:Yp,start:Rd,finish:$p,map:na,title:Eo,practice:qp,openBook:wo,book:js,project:Pi,get me(){return Gt},kancil:ke,ALL_WORDS:Zs,PLACES:Ci,bubble:Pn,scene:ci,cam:bn});Op=Vd(()=>!!Fn&&Fn.classList.contains("title"));})();
